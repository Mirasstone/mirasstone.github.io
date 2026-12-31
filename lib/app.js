var nm=Object.defineProperty;var im=(n,t)=>{for(var e in t)nm(n,e,{get:t[e],enumerable:!0})};var Yf=0,Nh=1,$f=2;var Da=1,El=2,Ir=3,us=0,cn=1,Kn=2,Ns=0,Pr=1,Uh=2,Fh=3,Oh=4,Zf=5;var Us=100,Jf=101,Kf=102,Qf=103,jf=104,td=200,ed=201,nd=202,id=203,Bh=204,kh=205,sd=206,rd=207,ad=208,od=209,ld=210,cd=211,hd=212,ud=213,fd=214,Xo=0,qo=1,Yo=2,mr=3,$o=4,Zo=5,Jo=6,Ko=7,zh=0,dd=1,pd=2,Ti=0,Gh=1,Vh=2,Hh=3,Wh=4,Xh=5,qh=6,Na=7;var Yh=300,Xi=301,fs=302,Ua=303,Fa=304,Qo=1e3,xi=1001,jo=1002,Xe=1003,Cl=1004;var $h=1005;var Sn=1006,md=1007;var Fs=1008;var Cn=1009,Zh=1010,Jh=1011,Lr=1012,Rl=1013,li=1014,Bn=1015,ci=1016,Il=1017,Pl=1018,Os=1020,Kh=35902,Qh=35899,jh=1021,tu=1022,hi=1023,vi=1026,Ai=1027,Ll=1028,Dl=1029,ds=1030,Nl=1031;var Ul=1033,Oa=33776,Ba=33777,ka=33778,za=33779,Fl=35840,Ol=35841,Bl=35842,kl=35843,zl=36196,Gl=37492,Vl=37496,Hl=37488,Wl=37489,Ga=37490,Xl=37491,ql=37808,Yl=37809,$l=37810,Zl=37811,Jl=37812,Kl=37813,Ql=37814,jl=37815,tc=37816,ec=37817,nc=37818,ic=37819,sc=37820,rc=37821,ac=36492,oc=36494,lc=36495,cc=36283,hc=36284,Va=36285,uc=36286;var ea=2300,tl=2301,Ho=2302,bh=2303,wh=2400,Th=2401,Ah=2402;var gd=3200;var fc=0,_d=1,qi="",vn="srgb",na="srgb-linear",ia="linear",we="srgb";var Wo=7680;var xd=519,yd=512,vd=513,Md=514,eu=515,Sd=516,bd=517,nu=518,iu=519,wd=35044;var su="300 es",Yn=2e3,gr=2001;function sm(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var rm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(rm.Float16Array=Float16Array);function am(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function sa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Td(){let n=sa("canvas");return n.style.display="block",n}var uf={},_r=null;function ru(...n){let t="THREE."+n.shift();_r?_r("log",t,...n):console.log(t,...n)}function Ad(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Kt(...n){n=Ad(n);let t="THREE."+n.shift();if(_r)_r("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Zt(...n){n=Ad(n);let t="THREE."+n.shift();if(_r)_r("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function $n(...n){let t=n.join(" ");t in uf||(uf[t]=!0,Kt(...n))}function Ed(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Cd={[Xo]:Xo,[Yo]:Jo,[$o]:$o,[mr]:Zo,[qo]:qo,[Jo]:Yo,[Ko]:Ko,[Zo]:mr},Mi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Jc=Math.PI/180,el=180/Math.PI;function Dr(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(mn[n&255]+mn[n>>8&255]+mn[n>>16&255]+mn[n>>24&255]+"-"+mn[t&255]+mn[t>>8&255]+"-"+mn[t>>16&15|64]+mn[t>>24&255]+"-"+mn[e&63|128]+mn[e>>8&255]+"-"+mn[e>>16&255]+mn[e>>24&255]+mn[i&255]+mn[i>>8&255]+mn[i>>16&255]+mn[i>>24&255]).toLowerCase()}function fe(n,t,e){return Math.max(t,Math.min(e,n))}function om(n,t){return(n%t+t)%t}function Kc(n,t,e){return(1-e)*n+e*t}function dc(n){return Math.pow(2,Math.floor(Math.log2(n)))}function au(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function lm(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=au(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function cm(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=au(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var dt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(fe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(fe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Si=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],f=i[s+3],u=r[a+0],d=r[a+1],_=r[a+2],x=r[a+3];if(f!==x||l!==u||c!==d||h!==_){let p=l*u+c*d+h*_+f*x;p<0&&(u=-u,d=-d,_=-_,x=-x,p=-p);let g=1-o;if(p<.9995){let S=Math.acos(p),T=Math.sin(S);g=Math.sin(g*S)/T,o=Math.sin(o*S)/T,l=l*g+u*o,c=c*g+d*o,h=h*g+_*o,f=f*g+x*o}else{l=l*g+u*o,c=c*g+d*o,h=h*g+_*o,f=f*g+x*o;let S=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=S,c*=S,h*=S,f*=S}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],f=r[a],u=r[a+1],d=r[a+2],_=r[a+3];return t[e]=o*_+h*f+l*d-c*u,t[e+1]=l*_+h*u+c*f-o*d,t[e+2]=c*_+h*d+o*u-l*f,t[e+3]=h*_-o*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),f=o(r/2),u=l(i/2),d=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*d*_,this._y=c*d*f-u*h*_,this._z=c*h*_+u*d*f,this._w=c*h*f-u*d*_;break;case"YXZ":this._x=u*h*f+c*d*_,this._y=c*d*f-u*h*_,this._z=c*h*_-u*d*f,this._w=c*h*f+u*d*_;break;case"ZXY":this._x=u*h*f-c*d*_,this._y=c*d*f+u*h*_,this._z=c*h*_+u*d*f,this._w=c*h*f-u*d*_;break;case"ZYX":this._x=u*h*f-c*d*_,this._y=c*d*f+u*h*_,this._z=c*h*_-u*d*f,this._w=c*h*f+u*d*_;break;case"YZX":this._x=u*h*f+c*d*_,this._y=c*d*f+u*h*_,this._z=c*h*_-u*d*f,this._w=c*h*f-u*d*_;break;case"XZY":this._x=u*h*f-c*d*_,this._y=c*d*f-u*h*_,this._z=c*h*_+u*d*f,this._w=c*h*f+u*d*_;break;default:Kt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=i+o+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(i>o&&i>f){let d=2*Math.sqrt(1+i-o-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-i-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-i-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(fe(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ff.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ff.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),f=2*(r*i-a*e);return this.x=e+l*c+a*f-o*h,this.y=i+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(fe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Qc.copy(this).projectOnVector(t),this.sub(Qc)}reflect(t){return this.sub(Qc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(fe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Qc=new F,ff=new Si,ne=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],f=i[7],u=i[2],d=i[5],_=i[8],x=s[0],p=s[3],g=s[6],S=s[1],T=s[4],w=s[7],A=s[2],b=s[5],m=s[8];return r[0]=a*x+o*S+l*A,r[3]=a*p+o*T+l*b,r[6]=a*g+o*w+l*m,r[1]=c*x+h*S+f*A,r[4]=c*p+h*T+f*b,r[7]=c*g+h*w+f*m,r[2]=u*x+d*S+_*A,r[5]=u*p+d*T+_*b,r[8]=u*g+d*w+_*m,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,u=o*l-h*r,d=c*r-a*l,_=e*f+i*u+s*d;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/_;return t[0]=f*x,t[1]=(s*c-h*i)*x,t[2]=(o*i-s*a)*x,t[3]=u*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=d*x,t[7]=(i*l-c*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return $n("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(jc.makeScale(t,e)),this}rotate(t){return $n("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(jc.makeRotation(-t)),this}translate(t,e){return $n("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(jc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},jc=new ne,df=new ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pf=new ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function hm(){let n={enabled:!0,workingColorSpace:na,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===we&&(s.r=zi(s.r),s.g=zi(s.g),s.b=zi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===we&&(s.r=pr(s.r),s.g=pr(s.g),s.b=pr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===qi?ia:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[na]:{primaries:t,whitePoint:i,transfer:ia,toXYZ:df,fromXYZ:pf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:vn},outputColorSpaceConfig:{drawingBufferColorSpace:vn}},[vn]:{primaries:t,whitePoint:i,transfer:we,toXYZ:df,fromXYZ:pf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:vn}}}),n}var _e=hm();function zi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function pr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var tr,nl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{tr===void 0&&(tr=sa("canvas")),tr.width=t.width,tr.height=t.height;let s=tr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=tr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=sa("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=zi(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(zi(e[i]/255)*255):e[i]=zi(e[i]);return{data:e,width:t.width,height:t.height}}else return Kt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},um=0,xr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:um++}),this.uuid=Dr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(th(s[a].image)):r.push(th(s[a]))}else r=th(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function th(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?nl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Kt("Texture: Unable to serialize Texture."),{})}var fm=0,eh=new F,bn=class n extends Mi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=xi,s=xi,r=Sn,a=Fs,o=hi,l=Cn,c=n.DEFAULT_ANISOTROPY,h=qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fm++}),this.uuid=Dr(),this.name="",this.source=new xr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new dt(0,0),this.repeat=new dt(1,1),this.center=new dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ne,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(eh).x}get height(){return this.source.getSize(eh).y}get depth(){return this.source.getSize(eh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Kt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Kt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Yh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Qo:t.x=t.x-Math.floor(t.x);break;case xi:t.x=t.x<0?0:1;break;case jo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Qo:t.y=t.y-Math.floor(t.y);break;case xi:t.y=t.y<0?0:1;break;case jo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};bn.DEFAULT_IMAGE=null;bn.DEFAULT_MAPPING=Yh;bn.DEFAULT_ANISOTROPY=1;var De=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=fe(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],_=l[9],x=l[2],p=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(_-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(_+p)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(c+1)/2,w=(d+1)/2,A=(g+1)/2,b=(h+u)/4,m=(f+x)/4,y=(_+p)/4;return T>w&&T>A?T<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(T),s=b/i,r=m/i):w>A?w<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),i=b/s,r=y/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=m/r,s=y/r),this.set(i,s,r,e),this}let S=Math.sqrt((p-_)*(p-_)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(S)<.001&&(S=1),this.x=(p-_)/S,this.y=(f-x)/S,this.z=(u-h)/S,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this.w=fe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this.w=fe(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(fe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},il=class extends Mi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Sn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new De(0,0,t,e),this.scissorTest=!1,this.viewport=new De(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new bn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Sn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new xr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Un=class extends il{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ra=class extends bn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Xe,this.minFilter=Xe,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var sl=class extends bn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Xe,this.minFilter=Xe,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ee=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,a,o,l,c,h,f,u,d,_,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,f,u,d,_,x,p)}set(t,e,i,s,r,a,o,l,c,h,f,u,d,_,x,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=f,g[14]=u,g[3]=d,g[7]=_,g[11]=x,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/er.setFromMatrixColumn(t,0).length(),r=1/er.setFromMatrixColumn(t,1).length(),a=1/er.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*h,d=a*f,_=o*h,x=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+_*c,e[5]=u-x*c,e[9]=-o*l,e[2]=x-u*c,e[6]=_+d*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,_=c*h,x=c*f;e[0]=u+x*o,e[4]=_*o-d,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=d*o-_,e[6]=x+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,_=c*h,x=c*f;e[0]=u-x*o,e[4]=-a*f,e[8]=_+d*o,e[1]=d+_*o,e[5]=a*h,e[9]=x-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,d=a*f,_=o*h,x=o*f;e[0]=l*h,e[4]=_*c-d,e[8]=u*c+x,e[1]=l*f,e[5]=x*c+u,e[9]=d*c-_,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,d=a*c,_=o*l,x=o*c;e[0]=l*h,e[4]=x-u*f,e[8]=_*f+d,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*f+_,e[10]=u-x*f}else if(t.order==="XZY"){let u=a*l,d=a*c,_=o*l,x=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+x,e[5]=a*h,e[9]=d*f-_,e[2]=_*f-d,e[6]=o*h,e[10]=x*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(dm,t,pm)}lookAt(t,e,i){let s=this.elements;return Ln.subVectors(t,e),Ln.lengthSq()===0&&(Ln.z=1),Ln.normalize(),ts.crossVectors(i,Ln),ts.lengthSq()===0&&(Math.abs(i.z)===1?Ln.x+=1e-4:Ln.z+=1e-4,Ln.normalize(),ts.crossVectors(i,Ln)),ts.normalize(),mo.crossVectors(Ln,ts),s[0]=ts.x,s[4]=mo.x,s[8]=Ln.x,s[1]=ts.y,s[5]=mo.y,s[9]=Ln.y,s[2]=ts.z,s[6]=mo.z,s[10]=Ln.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],f=i[5],u=i[9],d=i[13],_=i[2],x=i[6],p=i[10],g=i[14],S=i[3],T=i[7],w=i[11],A=i[15],b=s[0],m=s[4],y=s[8],R=s[12],C=s[1],D=s[5],U=s[9],P=s[13],O=s[2],z=s[6],Y=s[10],W=s[14],tt=s[3],Z=s[7],it=s[11],gt=s[15];return r[0]=a*b+o*C+l*O+c*tt,r[4]=a*m+o*D+l*z+c*Z,r[8]=a*y+o*U+l*Y+c*it,r[12]=a*R+o*P+l*W+c*gt,r[1]=h*b+f*C+u*O+d*tt,r[5]=h*m+f*D+u*z+d*Z,r[9]=h*y+f*U+u*Y+d*it,r[13]=h*R+f*P+u*W+d*gt,r[2]=_*b+x*C+p*O+g*tt,r[6]=_*m+x*D+p*z+g*Z,r[10]=_*y+x*U+p*Y+g*it,r[14]=_*R+x*P+p*W+g*gt,r[3]=S*b+T*C+w*O+A*tt,r[7]=S*m+T*D+w*z+A*Z,r[11]=S*y+T*U+w*Y+A*it,r[15]=S*R+T*P+w*W+A*gt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],_=t[3],x=t[7],p=t[11],g=t[15],S=l*d-c*u,T=o*d-c*f,w=o*u-l*f,A=a*d-c*h,b=a*u-l*h,m=a*f-o*h;return e*(x*S-p*T+g*w)-i*(_*S-p*A+g*b)+s*(_*T-x*A+g*m)-r*(_*w-x*b+p*m)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],_=t[12],x=t[13],p=t[14],g=t[15],S=e*o-i*a,T=e*l-s*a,w=e*c-r*a,A=i*l-s*o,b=i*c-r*o,m=s*c-r*l,y=h*x-f*_,R=h*p-u*_,C=h*g-d*_,D=f*p-u*x,U=f*g-d*x,P=u*g-d*p,O=S*P-T*U+w*D+A*C-b*R+m*y;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/O;return t[0]=(o*P-l*U+c*D)*z,t[1]=(s*U-i*P-r*D)*z,t[2]=(x*m-p*b+g*A)*z,t[3]=(u*b-f*m-d*A)*z,t[4]=(l*C-a*P-c*R)*z,t[5]=(e*P-s*C+r*R)*z,t[6]=(p*w-_*m-g*T)*z,t[7]=(h*m-u*w+d*T)*z,t[8]=(a*U-o*C+c*y)*z,t[9]=(i*C-e*U-r*y)*z,t[10]=(_*b-x*w+g*S)*z,t[11]=(f*w-h*b-d*S)*z,t[12]=(o*R-a*D-l*y)*z,t[13]=(e*D-i*R+s*y)*z,t[14]=(x*T-_*A-p*S)*z,t[15]=(h*A-f*T+u*S)*z,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,u=r*c,d=r*h,_=r*f,x=a*h,p=a*f,g=o*f,S=l*c,T=l*h,w=l*f,A=i.x,b=i.y,m=i.z;return s[0]=(1-(x+g))*A,s[1]=(d+w)*A,s[2]=(_-T)*A,s[3]=0,s[4]=(d-w)*b,s[5]=(1-(u+g))*b,s[6]=(p+S)*b,s[7]=0,s[8]=(_+T)*m,s[9]=(p-S)*m,s[10]=(1-(u+x))*m,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=er.set(s[0],s[1],s[2]).length(),o=er.set(s[4],s[5],s[6]).length(),l=er.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ii.copy(this);let c=1/a,h=1/o,f=1/l;return ii.elements[0]*=c,ii.elements[1]*=c,ii.elements[2]*=c,ii.elements[4]*=h,ii.elements[5]*=h,ii.elements[6]*=h,ii.elements[8]*=f,ii.elements[9]*=f,ii.elements[10]*=f,e.setFromRotationMatrix(ii),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=Yn,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s),_,x;if(l)_=r/(a-r),x=a*r/(a-r);else if(o===Yn)_=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===gr)_=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Yn,l=!1){let c=this.elements,h=2/(e-t),f=2/(i-s),u=-(e+t)/(e-t),d=-(i+s)/(i-s),_,x;if(l)_=1/(a-r),x=a/(a-r);else if(o===Yn)_=-2/(a-r),x=-(a+r)/(a-r);else if(o===gr)_=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=_,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},er=new F,ii=new Ee,dm=new F(0,0,0),pm=new F(1,1,1),ts=new F,mo=new F,Ln=new F,mf=new Ee,gf=new Si,Gi=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(fe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-fe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(fe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-fe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(fe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-fe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Kt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return mf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(mf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return gf.setFromEuler(this),this.setFromQuaternion(gf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Gi.DEFAULT_ORDER="XYZ";var yr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},mm=0,_f=new F,nr=new Si,Ui=new Ee,go=new F,qr=new F,gm=new F,_m=new Si,xf=new F(1,0,0),yf=new F(0,1,0),vf=new F(0,0,1),Mf={type:"added"},xm={type:"removed"},ir={type:"childadded",child:null},nh={type:"childremoved",child:null},ih=!0,sh=!0,ln=class n extends Mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mm++}),this.uuid=Dr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new F,e=new Gi,i=new Si,s=new F(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ee},normalMatrix:{value:new ne}}),this.matrix=new Ee,this.matrixWorld=new Ee,this.matrixAutoUpdate=ih,this.matrixWorldAutoUpdate=sh,this.matrixWorldNeedsUpdate=!1,this.layers=new yr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return nr.setFromAxisAngle(t,e),this.quaternion.multiply(nr),this}rotateOnWorldAxis(t,e){return nr.setFromAxisAngle(t,e),this.quaternion.premultiply(nr),this}rotateX(t){return this.rotateOnAxis(xf,t)}rotateY(t){return this.rotateOnAxis(yf,t)}rotateZ(t){return this.rotateOnAxis(vf,t)}translateOnAxis(t,e){return _f.copy(t).applyQuaternion(this.quaternion),this.position.add(_f.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(xf,t)}translateY(t){return this.translateOnAxis(yf,t)}translateZ(t){return this.translateOnAxis(vf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ui.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?go.copy(t):go.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),qr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ui.lookAt(qr,go,this.up):Ui.lookAt(go,qr,this.up),this.quaternion.setFromRotationMatrix(Ui),s&&(Ui.extractRotation(s.matrixWorld),nr.setFromRotationMatrix(Ui),this.quaternion.premultiply(nr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Zt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Mf),ir.child=t,this.dispatchEvent(ir),ir.child=null):Zt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(xm),nh.child=t,this.dispatchEvent(nh),nh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ui.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ui.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ui),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Mf),ir.child=t,this.dispatchEvent(ir),ir.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qr,t,gm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qr,_m,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),d=a(t.animations),_=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),_.length>0&&(i.nodes=_)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return $n('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ih}static set DEFAULT_MATRIX_AUTO_UPDATE(t){$n('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ih=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return $n('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),sh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){$n('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),sh=t}};ln.DEFAULT_UP=new F(0,1,0);var Ge=class extends ln{constructor(){super(),this.isGroup=!0,this.type="Group"}},ym={type:"move"},vr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ge,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ge,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ge,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,i),g=this._getHandJoint(c,x);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,_=.005;c.inputState.pinching&&u>d+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ym)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ge;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Rd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},si={h:0,s:0,l:0},bs={h:0,s:0,l:0};function rh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var re=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=vn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,_e.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=_e.workingColorSpace){return this.r=t,this.g=e,this.b=i,_e.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=_e.workingColorSpace){if(t=om(t,1),e=fe(e,0,1),i=fe(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=rh(a,r,t+1/3),this.g=rh(a,r,t),this.b=rh(a,r,t-1/3)}return _e.colorSpaceToWorking(this,s),this}setStyle(t,e=vn){function i(r){r!==void 0&&parseFloat(r)<1&&Kt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Kt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Kt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=vn){let i=Rd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Kt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=zi(t.r),this.g=zi(t.g),this.b=zi(t.b),this}copyLinearToSRGB(t){return this.r=pr(t.r),this.g=pr(t.g),this.b=pr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=vn){return _e.workingToColorSpace(gn.copy(this),t),Math.round(fe(gn.r*255,0,255))*65536+Math.round(fe(gn.g*255,0,255))*256+Math.round(fe(gn.b*255,0,255))}getHexString(t=vn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=_e.workingColorSpace){_e.workingToColorSpace(gn.copy(this),e);let i=gn.r,s=gn.g,r=gn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=_e.workingColorSpace){return _e.workingToColorSpace(gn.copy(this),e),t.r=gn.r,t.g=gn.g,t.b=gn.b,t}getStyle(t=vn){_e.workingToColorSpace(gn.copy(this),t);let e=gn.r,i=gn.g,s=gn.b;return t!==vn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(si),this.setHSL(si.h+t,si.s+e,si.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(si),t.getHSL(bs),si.s===0&&(si.h=bs.h),bs.s===0&&(bs.h=si.h);let i=Kc(si.h,bs.h,e),s=Kc(si.s,bs.s,e),r=Kc(si.l,bs.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},gn=new re;re.NAMES=Rd;var Mr=class extends ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gi,this.environmentIntensity=1,this.environmentRotation=new Gi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ri=new F,Fi=new F,ah=new F,Oi=new F,sr=new F,rr=new F,Sf=new F,oh=new F,lh=new F,ch=new F,hh=new De,uh=new De,fh=new De,aa=class n{constructor(t=new F,e=new F,i=new F){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),ri.subVectors(t,e),s.cross(ri);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){ri.subVectors(s,e),Fi.subVectors(i,e),ah.subVectors(t,e);let a=ri.dot(ri),o=ri.dot(Fi),l=ri.dot(ah),c=Fi.dot(Fi),h=Fi.dot(ah),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-o*h)*u,_=(a*h-o*l)*u;return r.set(1-d-_,_,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Oi)===null?!1:Oi.x>=0&&Oi.y>=0&&Oi.x+Oi.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,Oi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Oi.x),l.addScaledVector(a,Oi.y),l.addScaledVector(o,Oi.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return hh.setScalar(0),uh.setScalar(0),fh.setScalar(0),hh.fromBufferAttribute(t,e),uh.fromBufferAttribute(t,i),fh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(hh,r.x),a.addScaledVector(uh,r.y),a.addScaledVector(fh,r.z),a}static isFrontFacing(t,e,i,s){return ri.subVectors(i,e),Fi.subVectors(t,e),ri.cross(Fi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ri.subVectors(this.c,this.b),Fi.subVectors(this.a,this.b),ri.cross(Fi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;sr.subVectors(s,i),rr.subVectors(r,i),oh.subVectors(t,i);let l=sr.dot(oh),c=rr.dot(oh);if(l<=0&&c<=0)return e.copy(i);lh.subVectors(t,s);let h=sr.dot(lh),f=rr.dot(lh);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(sr,a);ch.subVectors(t,r);let d=sr.dot(ch),_=rr.dot(ch);if(_>=0&&d<=_)return e.copy(r);let x=d*c-l*_;if(x<=0&&c>=0&&_<=0)return o=c/(c-_),e.copy(i).addScaledVector(rr,o);let p=h*_-d*f;if(p<=0&&f-h>=0&&d-_>=0)return Sf.subVectors(r,s),o=(f-h)/(f-h+(d-_)),e.copy(s).addScaledVector(Sf,o);let g=1/(p+x+u);return a=x*g,o=u*g,e.copy(i).addScaledVector(sr,a).addScaledVector(rr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},bi=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ai.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ai.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=ai.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ai):ai.fromBufferAttribute(r,a),ai.applyMatrix4(t.matrixWorld),this.expandByPoint(ai);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),_o.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),_o.copy(i.boundingBox)),_o.applyMatrix4(t.matrixWorld),this.union(_o)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ai),ai.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Yr),xo.subVectors(this.max,Yr),ar.subVectors(t.a,Yr),or.subVectors(t.b,Yr),lr.subVectors(t.c,Yr),!dh(vm,ar,or,lr,xo)))return!1;es.subVectors(or,ar),ns.subVectors(lr,or),ws.subVectors(ar,lr);let e=[0,-es.z,es.y,0,-ns.z,ns.y,0,-ws.z,ws.y,es.z,0,-es.x,ns.z,0,-ns.x,ws.z,0,-ws.x,-es.y,es.x,0,-ns.y,ns.x,0,-ws.y,ws.x,0];return dh(e,ar,or,lr,xo)?(yo.crossVectors(es,ns),e=[yo.x,yo.y,yo.z],dh(e,ar,or,lr,xo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ai).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ai).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Bi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Bi=[new F,new F,new F,new F,new F,new F,new F,new F],ai=new F,_o=new bi,ar=new F,or=new F,lr=new F,es=new F,ns=new F,ws=new F,Yr=new F,xo=new F,yo=new F,Ts=new F,vm=[1,0,0,0,1,0,0,0,1];function dh(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Ts.fromArray(n,r);let o=s.x*Math.abs(Ts.x)+s.y*Math.abs(Ts.y)+s.z*Math.abs(Ts.z),l=t.dot(Ts),c=e.dot(Ts),h=i.dot(Ts);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Je=new F,vo=new dt,Mm=0,oi=class extends Mi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Mm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=wd,this.updateRanges=[],this.gpuType=Bn,this.version=0,this._normalizationScale=t!==void 0?au(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)vo.fromBufferAttribute(this,e),vo.applyMatrix3(t),this.setXY(e,vo.x,vo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix3(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix4(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Je.fromBufferAttribute(this,e),Je.applyNormalMatrix(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Je.fromBufferAttribute(this,e),Je.transformDirection(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):lm(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):cm(t,this.array)}};var oa=class extends oi{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var la=class extends oi{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ye=class extends oi{constructor(t,e,i){super(new Float32Array(t),e,i)}},Sm=new bi,$r=new F,ph=new F,ss=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Sm.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;$r.subVectors(t,this.center);let e=$r.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector($r,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ph.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint($r.copy(t.center).add(ph)),this.expandByPoint($r.copy(t.center).sub(ph))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},bm=0,qn=new Ee,mh=new ln,cr=new F,Dn=new bi,Zr=new bi,gi=new F,Mo=new F,So=new F,_n=class n extends Mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bm++}),this.uuid=Dr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(sm(t)?la:oa)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ne().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return qn.makeRotationFromQuaternion(t),this.applyMatrix4(qn),this}rotateX(t){return qn.makeRotationX(t),this.applyMatrix4(qn),this}rotateY(t){return qn.makeRotationY(t),this.applyMatrix4(qn),this}rotateZ(t){return qn.makeRotationZ(t),this.applyMatrix4(qn),this}translate(t,e,i){return qn.makeTranslation(t,e,i),this.applyMatrix4(qn),this}scale(t,e,i){return qn.makeScale(t,e,i),this.applyMatrix4(qn),this}lookAt(t){return mh.lookAt(t),mh.updateMatrix(),this.applyMatrix4(mh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(cr).negate(),this.translate(cr.x,cr.y,cr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ye(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Kt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Zt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Dn.setFromBufferAttribute(r),this.morphTargetsRelative?(Mo.addVectors(this.boundingBox.min,Dn.min),So.addVectors(this.boundingBox.max,Dn.max),this.boundingBox.expandByPoint(Mo),this.boundingBox.expandByPoint(So)):(this.boundingBox.expandByPoint(Dn.min),this.boundingBox.expandByPoint(Dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Zt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ss);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Zt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let i=this.boundingSphere.center;if(Dn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Zr.setFromBufferAttribute(o),this.morphTargetsRelative?(Mo.addVectors(Dn.min,Zr.min),So.addVectors(Dn.max,Zr.max),Dn.expandByPoint(Mo),Dn.expandByPoint(So)):(Dn.expandByPoint(Zr.min),Dn.expandByPoint(Zr.max))}Dn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)gi.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(gi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)gi.fromBufferAttribute(o,c),l&&(cr.fromBufferAttribute(t,c),gi.add(cr)),s=Math.max(s,i.distanceToSquared(gi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Zt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Zt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new oi(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let R=0;R<i.count;R++)o[R]=new F,l[R]=new F;let h=new F,f=new F,u=new F,d=new dt,_=new dt,x=new dt,p=new F,g=new F;function S(R,C,D){c[R]=c[C]=c[D]=1,h.fromBufferAttribute(i,R),f.fromBufferAttribute(i,C),u.fromBufferAttribute(i,D),d.fromBufferAttribute(r,R),_.fromBufferAttribute(r,C),x.fromBufferAttribute(r,D),f.sub(h),u.sub(h),_.sub(d),x.sub(d);let U=1/(_.x*x.y-x.x*_.y);isFinite(U)&&(p.copy(f).multiplyScalar(x.y).addScaledVector(u,-_.y).multiplyScalar(U),g.copy(u).multiplyScalar(_.x).addScaledVector(f,-x.x).multiplyScalar(U),o[R].add(p),o[C].add(p),o[D].add(p),l[R].add(g),l[C].add(g),l[D].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let R=0,C=T.length;R<C;++R){let D=T[R],U=D.start,P=D.count;for(let O=U,z=Math.min(t.count,U+P);O<z;O+=3)S(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let w=new F,A=new F,b=new F,m=new F;function y(R){b.fromBufferAttribute(s,R),m.copy(b);let C=o[R];w.copy(C),w.sub(b.multiplyScalar(b.dot(C))).normalize(),w.lengthSq()===0&&(Math.abs(m.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(m,w).normalize()),A.crossVectors(m,C);let U=A.dot(l[R])<0?-1:1;a.setXYZW(R,w.x,w.y,w.z,U)}for(let R=0,C=i.count;R<C;++R)c[R]&&y(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new oi(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let s=new F,r=new F,a=new F,o=new F,l=new F,c=new F,h=new F,f=new F;if(t)for(let u=0,d=t.count;u<d;u+=3){let _=t.getX(u+0),x=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,p),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(i,_),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,p),o.add(h),l.add(h),c.add(h),i.setXYZ(_,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)gi.fromBufferAttribute(t,e),gi.normalize(),t.setXYZ(e,gi.x,gi.y,gi.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),d=0,_=0;for(let x=0,p=l.length;x<p;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*h;for(let g=0;g<h;g++)u[_++]=c[d++]}return new oi(u,h,f)}if(this.index===null)return Kt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,i);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var gh=new F,wm=new F,Tm=new ne,Nn=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=gh.subVectors(i,e).cross(wm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(gh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Tm.getNormalMatrix(t),s=this.coplanarPoint(gh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Am=0,Vi=class extends Mi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Am++}),this.uuid=Dr(),this.name="",this.type="Material",this.blending=Pr,this.side=us,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Bh,this.blendDst=kh,this.blendEquation=Us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new re(0,0,0),this.blendAlpha=0,this.depthFunc=mr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wo,this.stencilZFail=Wo,this.stencilZPass=Wo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Kt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Kt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new re().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Nn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new dt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new dt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ki=new F,_h=new F,bo=new F,wo=new F,ca=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ki)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ki.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ki.copy(this.origin).addScaledVector(this.direction,e),ki.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){_h.copy(t).add(e).multiplyScalar(.5),bo.copy(e).sub(t).normalize(),wo.copy(this.origin).sub(_h);let r=t.distanceTo(e)*.5,a=-this.direction.dot(bo),o=wo.dot(this.direction),l=-wo.dot(bo),c=wo.lengthSq(),h=Math.abs(1-a*a),f,u,d,_;if(h>0)if(f=a*l-o,u=a*o-l,_=r*h,f>=0)if(u>=-_)if(u<=_){let x=1/h;f*=x,u*=x,d=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u<=-_?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=_?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(_h).addScaledVector(bo,u),d}intersectSphere(t,e){if(t.radius<0)return null;ki.subVectors(t.center,this.origin);let i=ki.dot(this.direction),s=ki.dot(ki)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ki)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=t.x-a.x,u=t.y-a.y,d=t.z-a.z,_=e.x-a.x,x=e.y-a.y,p=e.z-a.z,g=i.x-a.x,S=i.y-a.y,T=i.z-a.z,w=Math.abs(l),A=Math.abs(c),b=Math.abs(h),m,y,R,C,D,U,P,O,z,Y,W,tt;if(w>=A&&w>=b?(R=l,U=f,z=_,tt=g,l>=0?(m=c,y=h,C=u,D=d,P=x,O=p,Y=S,W=T):(m=h,y=c,C=d,D=u,P=p,O=x,Y=T,W=S)):A>=b?(R=c,U=u,z=x,tt=S,c>=0?(m=h,y=l,C=d,D=f,P=p,O=_,Y=T,W=g):(m=l,y=h,C=f,D=d,P=_,O=p,Y=g,W=T)):(R=h,U=d,z=p,tt=T,h>=0?(m=l,y=c,C=f,D=u,P=_,O=x,Y=g,W=S):(m=c,y=l,C=u,D=f,P=x,O=_,Y=S,W=g)),R===0)return null;let Z=m/R,it=y/R,gt=1/R,It=C-Z*U,ee=D-it*U,Q=P-Z*z,Et=O-it*z,Lt=Y-Z*tt,Gt=W-it*tt,mt=Lt*Et-Gt*Q,Nt=It*Gt-ee*Lt,me=Q*ee-Et*It;if(s){if(mt<0||Nt<0||me<0)return null}else if((mt<0||Nt<0||me<0)&&(mt>0||Nt>0||me>0))return null;let Wt=mt+Nt+me;if(Wt===0)return null;let se=gt*(mt*U+Nt*z+me*tt);return(Wt>0?se<0:se>0)?null:this.at(se/Wt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Zn=class extends Vi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gi,this.combine=zh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},bf=new Ee,As=new ca,To=new ss,wf=new F,Ao=new F,Eo=new F,Co=new F,Tf=new F,Af=new F,Ef=new F,Ro=new dt,Io=new dt,Po=new dt,xh=new De,Lo=new De,Cf=new F,Do=new F,rn=class extends ln{constructor(t=new _n,e=new Zn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Lo.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=l[c];f!==0&&(xh.fromBufferAttribute(a[c],e),o?Lo.addScaledVector(xh,f):Lo.addScaledVector(xh.sub(i),f))}i.add(Lo)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),To.copy(i.boundingSphere),To.applyMatrix4(r),As.copy(t.ray).recast(t.near),!(To.containsPoint(As.origin)===!1&&(As.intersectSphere(To,wf)===null||As.origin.distanceToSquared(wf)>(t.far-t.near)**2))&&(bf.copy(r).invert(),As.copy(t.ray).applyMatrix4(bf),!(i.boundingBox!==null&&As.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,As)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,x=u.length;_<x;_++){let p=u[_],g=a[p.materialIndex],S=Math.max(p.start,d.start),T=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let w=S,A=T;w<A;w+=3){let b=o.getX(w),m=o.getX(w+1),y=o.getX(w+2);s=No(this,g,t,i,c,h,f,b,m,y),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let _=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let p=_,g=x;p<g;p+=3){let S=o.getX(p),T=o.getX(p+1),w=o.getX(p+2);s=No(this,a,t,i,c,h,f,S,T,w),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,x=u.length;_<x;_++){let p=u[_],g=a[p.materialIndex],S=Math.max(p.start,d.start),T=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let w=S,A=T;w<A;w+=3){let b=w,m=w+1,y=w+2;s=No(this,g,t,i,c,h,f,b,m,y),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let _=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let p=_,g=x;p<g;p+=3){let S=p,T=p+1,w=p+2;s=No(this,a,t,i,c,h,f,S,T,w),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Em(n,t,e,i,s,r,a,o){let l;if(t.side===cn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===us,o),l===null)return null;Do.copy(o),Do.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Do);return c<e.near||c>e.far?null:{distance:c,point:Do.clone(),object:n}}function No(n,t,e,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,Ao),n.getVertexAttribute("position",l,Eo),n.getVertexAttribute("position",c,Co);let h=Em(n,t,e,i,Ao,Eo,Co,Cf);if(h){let f=new F;aa.getBarycoord(Cf,Ao,Eo,Co,f),s&&(n.getVertexAttribute("uv",o,Ro),n.getVertexAttribute("uv",l,Io),n.getVertexAttribute("uv",c,Po),h.uv=new dt().addScaledVector(Ro,f.x).addScaledVector(Io,f.y).addScaledVector(Po,f.z)),r&&(n.getVertexAttribute("uv1",o,Ro),n.getVertexAttribute("uv1",l,Io),n.getVertexAttribute("uv1",c,Po),h.uv1=new dt().addScaledVector(Ro,f.x).addScaledVector(Io,f.y).addScaledVector(Po,f.z)),a&&(n.getVertexAttribute("normal",o,Tf),n.getVertexAttribute("normal",l,Af),n.getVertexAttribute("normal",c,Ef),h.normal=new F().addScaledVector(Tf,f.x).addScaledVector(Af,f.y).addScaledVector(Ef,f.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new F,materialIndex:0};aa.getNormal(Ao,Eo,Co,u.normal),h.face=u,h.barycoord=f}return h}var ha=class extends bn{constructor(t=null,e=1,i=1,s,r,a,o,l,c=Xe,h=Xe,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ua=class extends oi{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},hr=new Ee,Rf=new Ee,Uo=[],If=new bi,Cm=new Ee,Jr=new rn,Kr=new ss,Sr=class extends rn{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ua(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Cm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new bi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,hr),If.copy(t.boundingBox).applyMatrix4(hr),this.boundingBox.union(If)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ss),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,hr),Kr.copy(t.boundingSphere).applyMatrix4(hr),this.boundingSphere.union(Kr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Jr.geometry=this.geometry,Jr.material=this.material,Jr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Kr.copy(this.boundingSphere),Kr.applyMatrix4(i),t.ray.intersectsSphere(Kr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,hr),Rf.multiplyMatrices(i,hr),Jr.matrixWorld=Rf,Jr.raycast(t,Uo);for(let a=0,o=Uo.length;a<o;a++){let l=Uo[a];l.instanceId=r,l.object=this,e.push(l)}Uo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ua(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new ha(new Float32Array(s*this.count),s,this.count,Ll,Bn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Es=new ss,Rm=new dt(.5,.5),Fo=new F,rs=class{constructor(t=new Nn,e=new Nn,i=new Nn,s=new Nn,r=new Nn,a=new Nn){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Yn,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],_=r[8],x=r[9],p=r[10],g=r[11],S=r[12],T=r[13],w=r[14],A=r[15];if(s[0].setComponents(c-a,d-h,g-_,A-S).normalize(),s[1].setComponents(c+a,d+h,g+_,A+S).normalize(),s[2].setComponents(c+o,d+f,g+x,A+T).normalize(),s[3].setComponents(c-o,d-f,g-x,A-T).normalize(),i)s[4].setComponents(l,u,p,w).normalize(),s[5].setComponents(c-l,d-u,g-p,A-w).normalize();else if(s[4].setComponents(c-l,d-u,g-p,A-w).normalize(),e===Yn)s[5].setComponents(c+l,d+u,g+p,A+w).normalize();else if(e===gr)s[5].setComponents(l,u,p,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Es.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Es.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Es)}intersectsSprite(t){Es.center.set(0,0,0);let e=Rm.distanceTo(t.center);return Es.radius=.7071067811865476+e,Es.applyMatrix4(t.matrixWorld),this.intersectsSphere(Es)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Fo.x=s.normal.x>0?t.max.x:t.min.x,Fo.y=s.normal.y>0?t.max.y:t.min.y,Fo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Fo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Pf=new Ee,rl=class n{constructor(){this.coordinateSystem=Yn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Pf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new rs),i[s].setFromProjectionMatrix(Pf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new rs),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var fa=class extends bn{constructor(t=[],e=Xi,i,s,r,a,o,l,c,h){super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},da=class extends bn{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Hi=class extends bn{constructor(t,e,i=li,s,r,a,o=Xe,l=Xe,c,h=vi,f=1){if(h!==vi&&h!==Ai)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new xr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},pa=class extends Hi{constructor(t,e=li,i=Xi,s,r,a=Xe,o=Xe,l,c=vi){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ma=class extends bn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Jn=class n extends _n{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,d=0;_("z","y","x",-1,-1,i,e,t,a,r,0),_("z","y","x",1,-1,i,e,-t,a,r,1),_("x","z","y",1,1,t,i,e,s,a,2),_("x","z","y",1,-1,t,i,-e,s,a,3),_("x","y","z",1,-1,t,e,i,s,r,4),_("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ye(c,3)),this.setAttribute("normal",new ye(h,3)),this.setAttribute("uv",new ye(f,2));function _(x,p,g,S,T,w,A,b,m,y,R){let C=w/m,D=A/y,U=w/2,P=A/2,O=b/2,z=m+1,Y=y+1,W=0,tt=0,Z=new F;for(let it=0;it<Y;it++){let gt=it*D-P;for(let It=0;It<z;It++){let ee=It*C-U;Z[x]=ee*S,Z[p]=gt*T,Z[g]=O,c.push(Z.x,Z.y,Z.z),Z[x]=0,Z[p]=0,Z[g]=b>0?1:-1,h.push(Z.x,Z.y,Z.z),f.push(It/m),f.push(1-it/y),W+=1}}for(let it=0;it<y;it++)for(let gt=0;gt<m;gt++){let It=u+gt+z*it,ee=u+gt+z*(it+1),Q=u+(gt+1)+z*(it+1),Et=u+(gt+1)+z*it;l.push(It,ee,Et),l.push(ee,Q,Et),tt+=6}o.addGroup(d,tt,R),d+=tt,u+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var as=class n extends _n{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new F,h=new dt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let d=i+f/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new ye(a,3)),this.setAttribute("normal",new ye(o,3)),this.setAttribute("uv",new ye(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Cs=class n extends _n{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],_=0,x=[],p=i/2,g=0;S(),a===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new ye(f,3)),this.setAttribute("normal",new ye(u,3)),this.setAttribute("uv",new ye(d,2));function S(){let w=new F,A=new F,b=0,m=(e-t)/i;for(let y=0;y<=r;y++){let R=[],C=y/r,D=C*(e-t)+t;for(let U=0;U<=s;U++){let P=U/s,O=P*l+o,z=Math.sin(O),Y=Math.cos(O);A.x=D*z,A.y=-C*i+p,A.z=D*Y,f.push(A.x,A.y,A.z),w.set(z,m,Y).normalize(),u.push(w.x,w.y,w.z),d.push(P,1-C),R.push(_++)}x.push(R)}for(let y=0;y<s;y++)for(let R=0;R<r;R++){let C=x[R][y],D=x[R+1][y],U=x[R+1][y+1],P=x[R][y+1];(t>0||R!==0)&&(h.push(C,D,P),b+=3),(e>0||R!==r-1)&&(h.push(D,U,P),b+=3)}c.addGroup(g,b,0),g+=b}function T(w){let A=_,b=new dt,m=new F,y=0,R=w===!0?t:e,C=w===!0?1:-1;for(let U=1;U<=s;U++)f.push(0,p*C,0),u.push(0,C,0),d.push(.5,.5),_++;let D=_;for(let U=0;U<=s;U++){let O=U/s*l+o,z=Math.cos(O),Y=Math.sin(O);m.x=R*Y,m.y=p*C,m.z=R*z,f.push(m.x,m.y,m.z),u.push(0,C,0),b.x=z*.5+.5,b.y=Y*.5*C+.5,d.push(b.x,b.y),_++}for(let U=0;U<s;U++){let P=A+U,O=D+U;w===!0?h.push(O,O+1,P):h.push(O+1,O,P),y+=3}c.addGroup(g,y,w===!0?1:2),g+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ga=class n extends Cs{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Fn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Kt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],u=i[s+1]-h,d=(a-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new dt:new F);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new F,s=[],r=[],a=[],o=new F,l=new Ee;for(let d=0;d<=t;d++){let _=d/t;s[d]=this.getTangentAt(_,new F)}r[0]=new F,a[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),u<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let _=Math.acos(fe(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,_))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(fe(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let _=1;_<=t;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],d*_)),a[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},br=class extends Fn{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new dt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},al=class extends br{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function ou(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+f)+(l-o)/f;u*=h,d*=h,s(a,o,u,d)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var Lf=new F,Df=new F,yh=new ou,vh=new ou,Mh=new ou,Rs=class extends Fn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new F){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Df.subVectors(s[0],s[1]).add(s[0]),c=Df);let f=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Lf.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Lf),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,_=Math.pow(c.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(u),d),p=Math.pow(u.distanceToSquared(h),d);x<1e-4&&(x=1),_<1e-4&&(_=x),p<1e-4&&(p=x),yh.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,_,x,p),vh.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,_,x,p),Mh.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,_,x,p)}else this.curveType==="catmullrom"&&(yh.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),vh.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),Mh.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return i.set(yh.calc(l),vh.calc(l),Mh.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new F().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Nf(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function Im(n,t){let e=1-n;return e*e*t}function Pm(n,t){return 2*(1-n)*n*t}function Lm(n,t){return n*n*t}function jr(n,t,e,i){return Im(n,t)+Pm(n,e)+Lm(n,i)}function Dm(n,t){let e=1-n;return e*e*e*t}function Nm(n,t){let e=1-n;return 3*e*e*n*t}function Um(n,t){return 3*(1-n)*n*n*t}function Fm(n,t){return n*n*n*t}function ta(n,t,e,i,s){return Dm(n,t)+Nm(n,e)+Um(n,i)+Fm(n,s)}var _a=class extends Fn{constructor(t=new dt,e=new dt,i=new dt,s=new dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new dt){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ta(t,s.x,r.x,a.x,o.x),ta(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ol=class extends Fn{constructor(t=new F,e=new F,i=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new F){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ta(t,s.x,r.x,a.x,o.x),ta(t,s.y,r.y,a.y,o.y),ta(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},xa=class extends Fn{constructor(t=new dt,e=new dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new dt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ll=class extends Fn{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ya=class extends Fn{constructor(t=new dt,e=new dt,i=new dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new dt){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(jr(t,s.x,r.x,a.x),jr(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},va=class extends Fn{constructor(t=new F,e=new F,i=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new F){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(jr(t,s.x,r.x,a.x),jr(t,s.y,r.y,a.y),jr(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ma=class extends Fn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new dt){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return i.set(Nf(o,l.x,c.x,h.x,f.x),Nf(o,l.y,c.y,h.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new dt().fromArray(s))}return this}},cl=Object.freeze({__proto__:null,ArcCurve:al,CatmullRomCurve3:Rs,CubicBezierCurve:_a,CubicBezierCurve3:ol,EllipseCurve:br,LineCurve:xa,LineCurve3:ll,QuadraticBezierCurve:ya,QuadraticBezierCurve3:va,SplineCurve:Ma}),hl=class extends Fn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new cl[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new cl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},os=class extends hl{constructor(t){super(),this.type="Path",this.currentPoint=new dt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new xa(this.currentPoint.clone(),new dt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new ya(this.currentPoint.clone(),new dt(t,e),new dt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let o=new _a(this.currentPoint.clone(),new dt(t,e),new dt(i,s),new dt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Ma(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,a,o,l),this}absellipse(t,e,i,s,r,a,o,l){let c=new br(t,e,i,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Wi=class extends os{constructor(t){super(t),this.uuid=Dr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new os().fromJSON(s))}return this}};function Om(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Id(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=Vm(n,t,r,e)),n.length>80*e){o=n[0],l=n[1];let h=o,f=l;for(let u=e;u<s;u+=e){let d=n[u],_=n[u+1];d<o&&(o=d),_<l&&(l=_),d>h&&(h=d),_>f&&(f=_)}c=Math.max(h-o,f-l),c=c!==0?32767/c:0}return Sa(r,a,e,o,l,c,0),a}function Id(n,t,e,i,s){let r;if(s===jm(n,t,e,i)>0)for(let a=t;a<e;a+=i)r=Uf(a/i|0,n[a],n[a+1],r);else for(let a=e-i;a>=t;a-=i)r=Uf(a/i|0,n[a],n[a+1],r);return r&&wr(r,r.next)&&(wa(r),r=r.next),r}function Is(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(wr(e,e.next)||We(e.prev,e,e.next)===0)){if(wa(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Sa(n,t,e,i,s,r,a){if(!n)return;!a&&r&&Ym(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?km(n,i,s,r):Bm(n)){t.push(l.i,n.i,c.i),wa(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=zm(Is(n),t),Sa(n,t,e,i,s,r,2)):a===2&&Gm(n,t,e,i,s,r):Sa(Is(n),t,e,i,s,r,1);break}}}function Bm(n){let t=n.prev,e=n,i=n.next;if(We(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,h=Math.min(s,r,a),f=Math.min(o,l,c),u=Math.max(s,r,a),d=Math.max(o,l,c),_=i.next;for(;_!==t;){if(_.x>=h&&_.x<=u&&_.y>=f&&_.y<=d&&Qr(s,o,r,l,a,c,_.x,_.y)&&We(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function km(n,t,e,i){let s=n.prev,r=n,a=n.next;if(We(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,f=r.y,u=a.y,d=Math.min(o,l,c),_=Math.min(h,f,u),x=Math.max(o,l,c),p=Math.max(h,f,u),g=Eh(d,_,t,e,i),S=Eh(x,p,t,e,i),T=n.prevZ,w=n.nextZ;for(;T&&T.z>=g&&w&&w.z<=S;){if(T.x>=d&&T.x<=x&&T.y>=_&&T.y<=p&&T!==s&&T!==a&&Qr(o,h,l,f,c,u,T.x,T.y)&&We(T.prev,T,T.next)>=0||(T=T.prevZ,w.x>=d&&w.x<=x&&w.y>=_&&w.y<=p&&w!==s&&w!==a&&Qr(o,h,l,f,c,u,w.x,w.y)&&We(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;T&&T.z>=g;){if(T.x>=d&&T.x<=x&&T.y>=_&&T.y<=p&&T!==s&&T!==a&&Qr(o,h,l,f,c,u,T.x,T.y)&&We(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;w&&w.z<=S;){if(w.x>=d&&w.x<=x&&w.y>=_&&w.y<=p&&w!==s&&w!==a&&Qr(o,h,l,f,c,u,w.x,w.y)&&We(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function zm(n,t){let e=n;do{let i=e.prev,s=e.next.next;!wr(i,s)&&Ld(i,e,e.next,s)&&ba(i,s)&&ba(s,i)&&(t.push(i.i,e.i,s.i),wa(e),wa(e.next),e=n=s),e=e.next}while(e!==n);return Is(e)}function Gm(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Jm(a,o)){let l=Dd(a,o);a=Is(a,a.next),l=Is(l,l.next),Sa(a,t,e,i,s,r,0),Sa(l,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function Vm(n,t,e,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:n.length,c=Id(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Zm(c))}s.sort(Hm);for(let r=0;r<s.length;r++)e=Wm(s[r],e);return e}function Hm(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function Wm(n,t){let e=Xm(n,t);if(!e)return t;let i=Dd(e,n);return Is(i,i.next),Is(e,e.next)}function Xm(n,t){let e=t,i=n.x,s=n.y,r=-1/0,a;if(wr(n,e))return e;do{if(wr(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=i&&f>r&&(r=f,a=e.x<e.next.x?e:e.next,f===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&Pd(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let f=Math.abs(s-e.y)/(i-e.x);ba(e,n)&&(f<h||f===h&&(e.x>a.x||e.x===a.x&&qm(a,e)))&&(a=e,h=f)}e=e.next}while(e!==o);return a}function qm(n,t){return We(n.prev,n,t.prev)<0&&We(t.next,n,n.next)<0}function Ym(n,t,e,i){let s=n;do s.z===0&&(s.z=Eh(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,$m(s)}function $m(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,e*=2}while(t>1);return n}function Eh(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Zm(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Pd(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function Qr(n,t,e,i,s,r,a,o){return!(n===a&&t===o)&&Pd(n,t,e,i,s,r,a,o)}function Jm(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Km(n,t)&&(ba(n,t)&&ba(t,n)&&Qm(n,t)&&(We(n.prev,n,t.prev)||We(n,t.prev,t))||wr(n,t)&&We(n.prev,n,n.next)>0&&We(t.prev,t,t.next)>0)}function We(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function wr(n,t){return n.x===t.x&&n.y===t.y}function Ld(n,t,e,i){let s=Bo(We(n,t,e)),r=Bo(We(n,t,i)),a=Bo(We(e,i,n)),o=Bo(We(e,i,t));return!!(s!==r&&a!==o||s===0&&Oo(n,e,t)||r===0&&Oo(n,i,t)||a===0&&Oo(e,n,i)||o===0&&Oo(e,t,i))}function Oo(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Bo(n){return n>0?1:n<0?-1:0}function Km(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Ld(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function ba(n,t){return We(n.prev,n,n.next)<0?We(n,t,n.next)>=0&&We(n,n.prev,t)>=0:We(n,t,n.prev)<0||We(n,n.next,t)<0}function Qm(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Dd(n,t){let e=Ch(n.i,n.x,n.y),i=Ch(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Uf(n,t,e,i){let s=Ch(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function wa(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Ch(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function jm(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Rh=class{static triangulate(t,e,i=2){return Om(t,e,i)}},yi=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Ff(t),Of(i,t);let a=t.length;e.forEach(Ff);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Of(i,e[l]);let o=Rh.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Ff(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Of(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Tr=class n extends _n{constructor(t=new Wi([new dt(.5,.5),new dt(-.5,.5),new dt(-.5,-.5),new dt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new ye(s,3)),this.setAttribute("uv",new ye(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,_=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,S=e.UVGenerator!==void 0?e.UVGenerator:t0,T,w=!1,A,b,m,y;if(g){T=g.getSpacedPoints(h),w=!0,u=!1;let et=g.isCatmullRomCurve3?g.closed:!1;A=g.computeFrenetFrames(h,et),b=new F,m=new F,y=new F}u||(p=0,d=0,_=0,x=0);let R=o.extractPoints(c),C=R.shape,D=R.holes;!yi.isClockWise(C)&&(C=C.reverse());for(let et=0,ct=D.length;et<ct;et++){let ut=D[et];yi.isClockWise(ut)&&(D[et]=ut.reverse())}function P(et){let ut=10000000000000001e-36,Pt=et[0];for(let xt=1;xt<=et.length;xt++){let qt=xt%et.length,zt=et[qt],ce=zt.x-Pt.x,he=zt.y-Pt.y,ae=ce*ce+he*he,N=Math.max(Math.abs(zt.x),Math.abs(zt.y),Math.abs(Pt.x),Math.abs(Pt.y)),Ve=ut*N*N;if(ae<=Ve){et.splice(qt,1),xt--;continue}Pt=zt}}P(C),D.forEach(P);let O=D.length,z=C;for(let et=0;et<O;et++){let ct=D[et];C=C.concat(ct)}function Y(et,ct,ut){return ct||Zt("ExtrudeGeometry: vec does not exist"),et.clone().addScaledVector(ct,ut)}let W=C.length;function tt(et,ct,ut){let Pt,xt,qt,zt=et.x-ct.x,ce=et.y-ct.y,he=ut.x-et.x,ae=ut.y-et.y,N=zt*zt+ce*ce,Ve=zt*ae-ce*he;if(Math.abs(Ve)>Number.EPSILON){let oe=Math.sqrt(N),Te=Math.sqrt(he*he+ae*ae),ft=ct.x-ce/oe,Ae=ct.y+zt/oe,Bt=ut.x-ae/Te,Jt=ut.y+he/Te,E=((Bt-ft)*ae-(Jt-Ae)*he)/(zt*ae-ce*he);Pt=ft+zt*E-et.x,xt=Ae+ce*E-et.y;let v=Pt*Pt+xt*xt;if(v<=2)return new dt(Pt,xt);qt=Math.sqrt(v/2)}else{let oe=!1;zt>Number.EPSILON?he>Number.EPSILON&&(oe=!0):zt<-Number.EPSILON?he<-Number.EPSILON&&(oe=!0):Math.sign(ce)===Math.sign(ae)&&(oe=!0),oe?(Pt=-ce,xt=zt,qt=Math.sqrt(N)):(Pt=zt,xt=ce,qt=Math.sqrt(N/2))}return new dt(Pt/qt,xt/qt)}let Z=[];for(let et=0,ct=z.length,ut=ct-1,Pt=et+1;et<ct;et++,ut++,Pt++)ut===ct&&(ut=0),Pt===ct&&(Pt=0),Z[et]=tt(z[et],z[ut],z[Pt]);let it=[],gt,It=Z.concat();for(let et=0,ct=O;et<ct;et++){let ut=D[et];gt=[];for(let Pt=0,xt=ut.length,qt=xt-1,zt=Pt+1;Pt<xt;Pt++,qt++,zt++)qt===xt&&(qt=0),zt===xt&&(zt=0),gt[Pt]=tt(ut[Pt],ut[qt],ut[zt]);it.push(gt),It=It.concat(gt)}let ee;if(p===0)ee=yi.triangulateShape(z,D);else{let et=[],ct=[];for(let ut=0;ut<p;ut++){let Pt=ut/p,xt=d*Math.cos(Pt*Math.PI/2),qt=_*Math.sin(Pt*Math.PI/2)+x;for(let zt=0,ce=z.length;zt<ce;zt++){let he=Y(z[zt],Z[zt],qt);Nt(he.x,he.y,-xt),Pt===0&&et.push(he)}for(let zt=0,ce=O;zt<ce;zt++){let he=D[zt];gt=it[zt];let ae=[];for(let N=0,Ve=he.length;N<Ve;N++){let oe=Y(he[N],gt[N],qt);Nt(oe.x,oe.y,-xt),Pt===0&&ae.push(oe)}Pt===0&&ct.push(ae)}}ee=yi.triangulateShape(et,ct)}let Q=ee.length,Et=_+x;for(let et=0;et<W;et++){let ct=u?Y(C[et],It[et],Et):C[et];w?(m.copy(A.normals[0]).multiplyScalar(ct.x),b.copy(A.binormals[0]).multiplyScalar(ct.y),y.copy(T[0]).add(m).add(b),Nt(y.x,y.y,y.z)):Nt(ct.x,ct.y,0)}for(let et=1;et<=h;et++)for(let ct=0;ct<W;ct++){let ut=u?Y(C[ct],It[ct],Et):C[ct];w?(m.copy(A.normals[et]).multiplyScalar(ut.x),b.copy(A.binormals[et]).multiplyScalar(ut.y),y.copy(T[et]).add(m).add(b),Nt(y.x,y.y,y.z)):Nt(ut.x,ut.y,f/h*et)}for(let et=p-1;et>=0;et--){let ct=et/p,ut=d*Math.cos(ct*Math.PI/2),Pt=_*Math.sin(ct*Math.PI/2)+x;for(let xt=0,qt=z.length;xt<qt;xt++){let zt=Y(z[xt],Z[xt],Pt);Nt(zt.x,zt.y,f+ut)}for(let xt=0,qt=D.length;xt<qt;xt++){let zt=D[xt];gt=it[xt];for(let ce=0,he=zt.length;ce<he;ce++){let ae=Y(zt[ce],gt[ce],Pt);w?Nt(ae.x,ae.y+T[h-1].y,T[h-1].x+ut):Nt(ae.x,ae.y,f+ut)}}}Lt(),Gt();function Lt(){let et=s.length/3;if(u){let ct=0,ut=W*ct;for(let Pt=0;Pt<Q;Pt++){let xt=ee[Pt];me(xt[2]+ut,xt[1]+ut,xt[0]+ut)}ct=h+p*2,ut=W*ct;for(let Pt=0;Pt<Q;Pt++){let xt=ee[Pt];me(xt[0]+ut,xt[1]+ut,xt[2]+ut)}}else{for(let ct=0;ct<Q;ct++){let ut=ee[ct];me(ut[2],ut[1],ut[0])}for(let ct=0;ct<Q;ct++){let ut=ee[ct];me(ut[0]+W*h,ut[1]+W*h,ut[2]+W*h)}}i.addGroup(et,s.length/3-et,0)}function Gt(){let et=s.length/3,ct=0;mt(z,ct),ct+=z.length;for(let ut=0,Pt=D.length;ut<Pt;ut++){let xt=D[ut];mt(xt,ct),ct+=xt.length}i.addGroup(et,s.length/3-et,1)}function mt(et,ct){let ut=et.length;for(;--ut>=0;){let Pt=ut,xt=ut-1;xt<0&&(xt=et.length-1);for(let qt=0,zt=h+p*2;qt<zt;qt++){let ce=W*qt,he=W*(qt+1),ae=ct+Pt+ce,N=ct+xt+ce,Ve=ct+xt+he,oe=ct+Pt+he;Wt(ae,N,Ve,oe)}}}function Nt(et,ct,ut){l.push(et),l.push(ct),l.push(ut)}function me(et,ct,ut){se(et),se(ct),se(ut);let Pt=s.length/3,xt=S.generateTopUV(i,s,Pt-3,Pt-2,Pt-1);de(xt[0]),de(xt[1]),de(xt[2])}function Wt(et,ct,ut,Pt){se(et),se(ct),se(Pt),se(ct),se(ut),se(Pt);let xt=s.length/3,qt=S.generateSideWallUV(i,s,xt-6,xt-3,xt-2,xt-1);de(qt[0]),de(qt[1]),de(qt[3]),de(qt[1]),de(qt[2]),de(qt[3])}function se(et){s.push(l[et*3+0]),s.push(l[et*3+1]),s.push(l[et*3+2])}function de(et){r.push(et.x),r.push(et.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return e0(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new cl[s.type]().fromJSON(s)),new n(i,t.options)}},t0={generateTopUV:function(n,t,e,i,s){let r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new dt(r,a),new dt(o,l),new dt(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],f=t[i*3+2],u=t[s*3],d=t[s*3+1],_=t[s*3+2],x=t[r*3],p=t[r*3+1],g=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new dt(a,1-l),new dt(c,1-f),new dt(u,1-_),new dt(x,1-g)]:[new dt(o,1-l),new dt(h,1-f),new dt(d,1-_),new dt(p,1-g)]}};function e0(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var wn=class n extends _n{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,f=t/o,u=e/l,d=[],_=[],x=[],p=[];for(let g=0;g<h;g++){let S=g*u-a;for(let T=0;T<c;T++){let w=T*f-r;_.push(w,-S,0),x.push(0,0,1),p.push(T/o),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let S=0;S<o;S++){let T=S+c*g,w=S+c*(g+1),A=S+1+c*(g+1),b=S+1+c*g;d.push(T,w,b),d.push(w,A,b)}this.setIndex(d),this.setAttribute("position",new ye(_,3)),this.setAttribute("normal",new ye(x,3)),this.setAttribute("uv",new ye(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Ps=class n extends _n{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],h=[],f=t,u=(e-t)/s,d=new F,_=new dt;for(let x=0;x<=s;x++){for(let p=0;p<=i;p++){let g=r+p/i*a;d.x=f*Math.cos(g),d.y=f*Math.sin(g),l.push(d.x,d.y,d.z),c.push(0,0,1),_.x=(d.x/e+1)/2,_.y=(d.y/e+1)/2,h.push(_.x,_.y)}f+=u}for(let x=0;x<s;x++){let p=x*(i+1);for(let g=0;g<i;g++){let S=g+p,T=S,w=S+i+1,A=S+i+2,b=S+1;o.push(T,w,b),o.push(w,A,b)}}this.setIndex(o),this.setAttribute("position",new ye(l,3)),this.setAttribute("normal",new ye(c,3)),this.setAttribute("uv",new ye(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Ta=class n extends _n{constructor(t=new Wi([new dt(0,.5),new dt(-.5,-.5),new dt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new ye(s,3)),this.setAttribute("normal",new ye(r,3)),this.setAttribute("uv",new ye(a,2));function c(h){let f=s.length/3,u=h.extractPoints(e),d=u.shape,_=u.holes;yi.isClockWise(d)===!1&&(d=d.reverse());for(let p=0,g=_.length;p<g;p++){let S=_[p];yi.isClockWise(S)===!0&&(_[p]=S.reverse())}let x=yi.triangulateShape(d,_);for(let p=0,g=_.length;p<g;p++){let S=_[p];d=d.concat(S)}for(let p=0,g=d.length;p<g;p++){let S=d[p];s.push(S.x,S.y,0),r.push(0,0,1),a.push(S.x,S.y)}for(let p=0,g=x.length;p<g;p++){let S=x[p],T=S[0]+f,w=S[1]+f,A=S[2]+f;i.push(T,w,A),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return n0(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];i.push(a)}return new n(i,t.curveSegments)}};function n0(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var Ar=class n extends _n{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new F,u=new F,d=[],_=[],x=[],p=[];for(let g=0;g<=i;g++){let S=[],T=g/i,w=a+T*o,A=t*Math.cos(w),b=Math.sqrt(t*t-A*A),m=0;g===0&&a===0?m=.5/e:g===i&&l===Math.PI&&(m=-.5/e);for(let y=0;y<=e;y++){let R=y/e,C=s+R*r;f.x=-b*Math.cos(C),f.y=A,f.z=b*Math.sin(C),_.push(f.x,f.y,f.z),u.copy(f).normalize(),x.push(u.x,u.y,u.z),p.push(R+m,1-T),S.push(c++)}h.push(S)}for(let g=0;g<i;g++)for(let S=0;S<e;S++){let T=h[g][S+1],w=h[g][S],A=h[g+1][S],b=h[g+1][S+1];(g!==0||a>0)&&d.push(T,w,b),(g!==i-1||l<Math.PI)&&d.push(w,A,b)}this.setIndex(d),this.setAttribute("position",new ye(_,3)),this.setAttribute("normal",new ye(x,3)),this.setAttribute("uv",new ye(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Er=class n extends _n{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],f=[],u=new F,d=new F,_=new F;for(let x=0;x<=i;x++){let p=a+x/i*o;for(let g=0;g<=s;g++){let S=g/s*r;d.x=(t+e*Math.cos(p))*Math.cos(S),d.y=(t+e*Math.cos(p))*Math.sin(S),d.z=e*Math.sin(p),c.push(d.x,d.y,d.z),u.x=t*Math.cos(S),u.y=t*Math.sin(S),_.subVectors(d,u).normalize(),h.push(_.x,_.y,_.z),f.push(g/s),f.push(x/i)}}for(let x=1;x<=i;x++)for(let p=1;p<=s;p++){let g=(s+1)*x+p-1,S=(s+1)*(x-1)+p-1,T=(s+1)*(x-1)+p,w=(s+1)*x+p;l.push(g,S,w),l.push(S,T,w)}this.setIndex(l),this.setAttribute("position",new ye(c,3)),this.setAttribute("normal",new ye(h,3)),this.setAttribute("uv",new ye(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Cr=class n extends _n{constructor(t=new va(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new F,l=new F,c=new dt,h=new F,f=[],u=[],d=[],_=[];x(),this.setIndex(_),this.setAttribute("position",new ye(f,3)),this.setAttribute("normal",new ye(u,3)),this.setAttribute("uv",new ye(d,2));function x(){for(let T=0;T<e;T++)p(T);p(r===!1?e:0),S(),g()}function p(T){h=t.getPointAt(T/e,h);let w=a.normals[T],A=a.binormals[T];for(let b=0;b<=s;b++){let m=b/s*Math.PI*2,y=Math.sin(m),R=-Math.cos(m);l.x=R*w.x+y*A.x,l.y=R*w.y+y*A.y,l.z=R*w.z+y*A.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,f.push(o.x,o.y,o.z)}}function g(){for(let T=1;T<=e;T++)for(let w=1;w<=s;w++){let A=(s+1)*(T-1)+(w-1),b=(s+1)*T+(w-1),m=(s+1)*T+w,y=(s+1)*(T-1)+w;_.push(A,b,y),_.push(b,m,y)}}function S(){for(let T=0;T<=e;T++)for(let w=0;w<=s;w++)c.x=T/e,c.y=w/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new cl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Aa=class extends Vi{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new re(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function Bs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Bf(s))s.isRenderTargetTexture?(Kt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Bf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function xn(n){let t={};for(let e=0;e<n.length;e++){let i=Bs(n[e]);for(let s in i)t[s]=i[s]}return t}function Bf(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function i0(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function lu(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:_e.workingColorSpace}var Nd={clone:Bs,merge:xn},s0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,r0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,wi=class extends Vi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=s0,this.fragmentShader=r0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Bs(t.uniforms),this.uniformsGroups=i0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new re().setHex(s.value);break;case"v2":this.uniforms[i].value=new dt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new F().fromArray(s.value);break;case"v4":this.uniforms[i].value=new De().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ne().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Ee().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ul=class extends wi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},fl=class extends Vi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fc,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ls=class extends fl{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new dt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new re(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new re(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new re(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return fe(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return $n('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){$n('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var dl=class extends Vi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},pl=class extends Vi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ur(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function ko(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var ls=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ml=class extends ls{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:wh,endingEnd:wh}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Th:r=t,o=2*e-i;break;case Ah:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Th:a=t,l=2*i-e;break;case Ah:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,_=(i-e)/(s-e),x=_*_,p=x*_,g=-u*p+2*u*x-u*_,S=(1+u)*p+(-1.5-2*u)*x+(-.5+u)*_+1,T=(-1-d)*p+(1.5+d)*x+.5*_,w=d*p-d*x;for(let A=0;A!==o;++A)r[A]=g*a[h+A]+S*a[c+A]+T*a[l+A]+w*a[f+A];return r}},gl=class extends ls{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},_l=class extends ls{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},xl=class extends ls{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let _=(i-e)/(s-e),x=1-_;for(let p=0;p!==o;++p)r[p]=a[c+p]*x+a[l+p]*_;return r}let u=o*2,d=t-1;for(let _=0;_!==o;++_){let x=a[c+_],p=a[l+_],g=d*u+_*2,S=f[g],T=f[g+1],w=t*u+_*2,A=h[w],b=h[w+1],m=o0(i,e,S,A,s);r[_]=Ud(m,x,T,b,p)}return r}};function Ud(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function a0(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function o0(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=Ud(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=a0(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var On=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ur(e,this.TimeBufferType),this.values=ur(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:ur(t.times,Array),values:ur(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),ko(t.settings)&&(i.settings={inTangents:ur(t.settings.inTangents,Array),outTangents:ur(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new _l(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new gl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ml(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new xl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ea:e=this.InterpolantFactoryMethodDiscrete;break;case tl:e=this.InterpolantFactoryMethodLinear;break;case Ho:e=this.InterpolantFactoryMethodSmooth;break;case bh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Kt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ea;case this.InterpolantFactoryMethodLinear:return tl;case this.InterpolantFactoryMethodSmooth:return Ho;case this.InterpolantFactoryMethodBezier:return bh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;ko(this.settings)&&(kf(this.settings.inTangents,t),kf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;ko(this.settings)&&(zf(this.settings.inTangents,t),zf(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Zt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Zt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Zt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Zt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&am(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Zt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ho,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*i,u=f-i,d=f+i;for(let _=0;_!==i;++_){let x=e[f+_];if(x!==e[u+_]||x!==e[d+_]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*i,u=a*i;for(let d=0;d!==i;++d)e[u+d]=e[f+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,ko(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function kf(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function zf(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}On.prototype.ValueTypeName="";On.prototype.TimeBufferType=Float32Array;On.prototype.ValueBufferType=Float32Array;On.prototype.DefaultInterpolation=tl;var cs=class extends On{constructor(t,e,i){super(t,e,i)}};cs.prototype.ValueTypeName="bool";cs.prototype.ValueBufferType=Array;cs.prototype.DefaultInterpolation=ea;cs.prototype.InterpolantFactoryMethodLinear=void 0;cs.prototype.InterpolantFactoryMethodSmooth=void 0;var yl=class extends On{constructor(t,e,i,s){super(t,e,i,s)}};yl.prototype.ValueTypeName="color";var vl=class extends On{constructor(t,e,i,s){super(t,e,i,s)}};vl.prototype.ValueTypeName="number";var Ml=class extends ls{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Si.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ea=class extends On{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Ml(this.times,this.values,this.getValueSize(),t)}};Ea.prototype.ValueTypeName="quaternion";Ea.prototype.InterpolantFactoryMethodSmooth=void 0;var hs=class extends On{constructor(t,e,i){super(t,e,i)}};hs.prototype.ValueTypeName="string";hs.prototype.ValueBufferType=Array;hs.prototype.DefaultInterpolation=ea;hs.prototype.InterpolantFactoryMethodLinear=void 0;hs.prototype.InterpolantFactoryMethodSmooth=void 0;var Sl=class extends On{constructor(t,e,i,s){super(t,e,i,s)}};Sl.prototype.ValueTypeName="vector";var bl=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],_=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Fd=new bl,wl=class{constructor(t){this.manager=t!==void 0?t:Fd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};wl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ca=class extends ln{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new re(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ra=class extends Ca{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.groundColor=new re(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Sh=new Ee,Gf=new F,Vf=new F,Tl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new dt(512,512),this.mapType=Cn,this.map=null,this.mapPass=null,this.matrix=new Ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rs,this._frameExtents=new dt(1,1),this._viewportCount=1,this._viewports=[new De(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Gf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Gf),Vf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Vf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Sh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Sh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===gr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Sh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},zo=new F,Go=new Si,_i=new F,Ia=class extends ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ee,this.projectionMatrix=new Ee,this.projectionMatrixInverse=new Ee,this.coordinateSystem=Yn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(zo,Go,_i),_i.x===1&&_i.y===1&&_i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(zo,Go,_i.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(zo,Go,_i),_i.x===1&&_i.y===1&&_i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(zo,Go,_i.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},is=new F,Hf=new dt,Wf=new dt,Mn=class extends Ia{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=el*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Jc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return el*2*Math.atan(Math.tan(Jc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){is.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(is.x,is.y).multiplyScalar(-t/is.z),is.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(is.x,is.y).multiplyScalar(-t/is.z)}getViewSize(t,e){return this.getViewBounds(t,Hf,Wf),e.subVectors(Wf,Hf)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Jc*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Pa=class extends Ia{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ih=class extends Tl{constructor(){super(new Pa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},La=class extends Ca{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.target=new ln,this.shadow=new Ih}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var fr=-90,dr=1,Rr=class extends ln{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Mn(fr,dr,t,e);s.layers=this.layers,this.add(s);let r=new Mn(fr,dr,t,e);r.layers=this.layers,this.add(r);let a=new Mn(fr,dr,t,e);a.layers=this.layers,this.add(a);let o=new Mn(fr,dr,t,e);o.layers=this.layers,this.add(o);let l=new Mn(fr,dr,t,e);l.layers=this.layers,this.add(l);let c=new Mn(fr,dr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Yn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===gr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=_,i.texture.needsPMREMUpdate=!0}},Al=class extends Mn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var cu="\\[\\]\\.:\\/",l0=new RegExp("["+cu+"]","g"),hu="[^"+cu+"]",c0="[^"+cu.replace("\\.","")+"]",h0=/((?:WC+[\/:])*)/.source.replace("WC",hu),u0=/(WCOD+)?/.source.replace("WCOD",c0),f0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hu),d0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hu),p0=new RegExp("^"+h0+u0+f0+d0+"$"),m0=["material","materials","bones","map"],Vo=["__proto__","constructor","prototype"],Ph=class{constructor(t,e,i){let s=i||Be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Be=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(l0,"")}static parseTrackName(t){let e=p0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);m0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Kt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Vo.includes(i)||Vo.includes(e.objectIndex)||Vo.includes(s)||Vo.includes(r)){Zt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Zt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Zt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Zt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Zt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Zt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Zt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Zt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Be.Composite=Ph;Be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Be.prototype.GetterByBindingType=[Be.prototype._getValue_direct,Be.prototype._getValue_array,Be.prototype._getValue_arrayElement,Be.prototype._getValue_toArray];Be.prototype.SetterByBindingTypeAndVersioning=[[Be.prototype._setValue_direct,Be.prototype._setValue_direct_setNeedsUpdate,Be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_array,Be.prototype._setValue_array_setNeedsUpdate,Be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_arrayElement,Be.prototype._setValue_arrayElement_setNeedsUpdate,Be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_fromArray,Be.prototype._setValue_fromArray_setNeedsUpdate,Be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var qv=new Float32Array(1);var Xf=new Ee,Ds=class{constructor(t,e,i=0,s=1/0){this.ray=new ca(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new yr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Zt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Xf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Xf),this}intersectObject(t,e=!0,i=[]){return Lh(t,this,i,e),i.sort(qf),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Lh(t[s],this,i,e);return i.sort(qf),i}};function qf(n,t){return n.distance-t.distance}function Lh(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)Lh(r[a],t,e,!0)}}var Dh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};function uu(n,t,e,i){let s=g0(i);switch(e){case jh:return n*t;case Ll:return n*t/s.components*s.byteLength;case Dl:return n*t/s.components*s.byteLength;case ds:return n*t*2/s.components*s.byteLength;case Nl:return n*t*2/s.components*s.byteLength;case tu:return n*t*3/s.components*s.byteLength;case hi:return n*t*4/s.components*s.byteLength;case Ul:return n*t*4/s.components*s.byteLength;case Oa:case Ba:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ka:case za:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ol:case kl:return Math.max(n,16)*Math.max(t,8)/4;case Fl:case Bl:return Math.max(n,8)*Math.max(t,8)/2;case zl:case Gl:case Hl:case Wl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Vl:case Ga:case Xl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ql:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Yl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case $l:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Zl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Jl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Kl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Ql:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case jl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case tc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case ec:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case nc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case ic:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case sc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case rc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case ac:case oc:case lc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case cc:case hc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Va:case uc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function g0(n){switch(n){case Cn:case Zh:return{byteLength:1,components:1};case Lr:case Jh:case ci:return{byteLength:2,components:1};case Il:case Pl:return{byteLength:2,components:4};case li:case Rl:case Bn:return{byteLength:4,components:1};case Kh:case Qh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Kt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function sp(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function x0(n){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,u=h.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,h,f),l.onUploadCallback();let _;if(h instanceof Float32Array)_=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)_=n.HALF_FLOAT;else if(h instanceof Uint16Array)_=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)_=n.SHORT;else if(h instanceof Uint32Array)_=n.UNSIGNED_INT;else if(h instanceof Int32Array)_=n.INT;else if(h instanceof Int8Array)_=n.BYTE;else if(h instanceof Uint8Array)_=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)_=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:_,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,h){let f=c.array,u=c.updateRanges;if(n.bindBuffer(h,l),u.length===0)n.bufferSubData(h,0,f);else{u.sort(s);let d=0;for(let _=1;_<u.length;_++){let x=u[d],p=u[_];p.start<=x.start+x.count+1?x.count=Math.max(x.count,p.start+p.count-x.start):(++d,u[d]=p)}u.length=d+1;for(let _=0,x=u.length;_<x;_++){let p=u[_];n.bufferSubData(h,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var y0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,v0=`#ifdef USE_ALPHAHASH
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
#endif`,M0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,S0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,b0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,w0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,T0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,A0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,E0=`#ifdef USE_BATCHING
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
#endif`,C0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,R0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,I0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,P0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,L0=`#ifdef USE_IRIDESCENCE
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
#endif`,D0=`#ifdef USE_BUMPMAP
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
#endif`,N0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,U0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,F0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,O0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,B0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,k0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,z0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,G0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,V0=`#define PI 3.141592653589793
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
} // validated`,H0=`vec3 transformedNormal = objectNormal;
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
#endif`,W0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,X0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,q0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Y0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$0="gl_FragColor = linearToOutputTexel( gl_FragColor );",Z0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,J0=`#ifdef USE_ENVMAP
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
#endif`,K0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Q0=`#ifdef USE_ENVMAP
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
#endif`,j0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,tg=`#ifdef USE_ENVMAP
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
#endif`,eg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ng=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ig=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,sg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,rg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,ag=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,og=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,cg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,hg=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,ug=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,fg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,dg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,pg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,mg=`PhysicalMaterial material;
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
#endif`,gg=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,_g=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,xg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,yg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vg=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,Mg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Sg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Tg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ag=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Eg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Cg=`#if defined( USE_POINTS_UV )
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
#endif`,Rg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ig=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Pg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Lg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Dg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ng=`#ifdef USE_MORPHTARGETS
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
#endif`,Ug=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Og=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Bg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Gg=`#ifdef USE_NORMALMAP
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
#endif`,Vg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Hg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Wg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Xg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Yg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$g=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Zg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Jg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Kg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Qg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,jg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,t_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,e_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,n_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,i_=`float getShadowMask() {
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
}`,s_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,r_=`#ifdef USE_SKINNING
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
#endif`,a_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,o_=`#ifdef USE_SKINNING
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
#endif`,l_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,c_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,h_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,u_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,f_=`#ifdef USE_TRANSMISSION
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
#endif`,d_=`#ifdef USE_TRANSMISSION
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
#endif`,p_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,m_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,g_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,__=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,x_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,y_=`uniform sampler2D t2D;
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
}`,v_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,M_=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,S_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,b_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w_=`#include <common>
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
}`,T_=`#if DEPTH_PACKING == 3200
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
}`,A_=`#define DISTANCE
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
}`,E_=`#define DISTANCE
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
}`,C_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,R_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,I_=`uniform float scale;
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
}`,P_=`uniform vec3 diffuse;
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
}`,L_=`#include <common>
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
}`,D_=`uniform vec3 diffuse;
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
}`,N_=`#define LAMBERT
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
}`,U_=`#define LAMBERT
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
}`,F_=`#define MATCAP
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
}`,O_=`#define MATCAP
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
}`,B_=`#define NORMAL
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
}`,k_=`#define NORMAL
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
}`,z_=`#define PHONG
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
}`,G_=`#define PHONG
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
}`,V_=`#define STANDARD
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
}`,H_=`#define STANDARD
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
}`,W_=`#define TOON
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
}`,X_=`#define TOON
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
}`,q_=`uniform float size;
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
}`,Y_=`uniform vec3 diffuse;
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
}`,$_=`#include <common>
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
}`,Z_=`uniform vec3 color;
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
}`,J_=`uniform float rotation;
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
}`,K_=`uniform vec3 diffuse;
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
}`,ue={alphahash_fragment:y0,alphahash_pars_fragment:v0,alphamap_fragment:M0,alphamap_pars_fragment:S0,alphatest_fragment:b0,alphatest_pars_fragment:w0,aomap_fragment:T0,aomap_pars_fragment:A0,batching_pars_vertex:E0,batching_vertex:C0,begin_vertex:R0,beginnormal_vertex:I0,bsdfs:P0,iridescence_fragment:L0,bumpmap_pars_fragment:D0,clipping_planes_fragment:N0,clipping_planes_pars_fragment:U0,clipping_planes_pars_vertex:F0,clipping_planes_vertex:O0,color_fragment:B0,color_pars_fragment:k0,color_pars_vertex:z0,color_vertex:G0,common:V0,defaultnormal_vertex:H0,displacementmap_pars_vertex:W0,displacementmap_vertex:X0,emissivemap_fragment:q0,emissivemap_pars_fragment:Y0,colorspace_fragment:$0,colorspace_pars_fragment:Z0,envmap_fragment:J0,envmap_common_pars_fragment:K0,envmap_pars_fragment:Q0,envmap_pars_vertex:j0,envmap_physical_pars_fragment:hg,envmap_vertex:tg,fog_vertex:eg,fog_pars_vertex:ng,fog_fragment:ig,fog_pars_fragment:sg,gradientmap_pars_fragment:rg,lightmap_pars_fragment:ag,lights_lambert_fragment:og,lights_lambert_pars_fragment:lg,lights_pars_begin:cg,lights_toon_fragment:ug,lights_toon_pars_fragment:fg,lights_phong_fragment:dg,lights_phong_pars_fragment:pg,lights_physical_fragment:mg,lights_physical_pars_fragment:gg,lights_fragment_begin:_g,lights_fragment_maps:xg,lights_fragment_end:yg,lightprobes_pars_fragment:vg,logdepthbuf_fragment:Mg,logdepthbuf_pars_fragment:Sg,logdepthbuf_pars_vertex:bg,logdepthbuf_vertex:wg,map_fragment:Tg,map_pars_fragment:Ag,map_particle_fragment:Eg,map_particle_pars_fragment:Cg,metalnessmap_fragment:Rg,metalnessmap_pars_fragment:Ig,morphinstance_vertex:Pg,morphcolor_vertex:Lg,morphnormal_vertex:Dg,morphtarget_pars_vertex:Ng,morphtarget_vertex:Ug,normal_fragment_begin:Fg,normal_fragment_maps:Og,normal_pars_fragment:Bg,normal_pars_vertex:kg,normal_vertex:zg,normalmap_pars_fragment:Gg,clearcoat_normal_fragment_begin:Vg,clearcoat_normal_fragment_maps:Hg,clearcoat_pars_fragment:Wg,iridescence_pars_fragment:Xg,opaque_fragment:qg,packing:Yg,premultiplied_alpha_fragment:$g,project_vertex:Zg,dithering_fragment:Jg,dithering_pars_fragment:Kg,roughnessmap_fragment:Qg,roughnessmap_pars_fragment:jg,shadowmap_pars_fragment:t_,shadowmap_pars_vertex:e_,shadowmap_vertex:n_,shadowmask_pars_fragment:i_,skinbase_vertex:s_,skinning_pars_vertex:r_,skinning_vertex:a_,skinnormal_vertex:o_,specularmap_fragment:l_,specularmap_pars_fragment:c_,tonemapping_fragment:h_,tonemapping_pars_fragment:u_,transmission_fragment:f_,transmission_pars_fragment:d_,uv_pars_fragment:p_,uv_pars_vertex:m_,uv_vertex:g_,worldpos_vertex:__,background_vert:x_,background_frag:y_,backgroundCube_vert:v_,backgroundCube_frag:M_,cube_vert:S_,cube_frag:b_,depth_vert:w_,depth_frag:T_,distance_vert:A_,distance_frag:E_,equirect_vert:C_,equirect_frag:R_,linedashed_vert:I_,linedashed_frag:P_,meshbasic_vert:L_,meshbasic_frag:D_,meshlambert_vert:N_,meshlambert_frag:U_,meshmatcap_vert:F_,meshmatcap_frag:O_,meshnormal_vert:B_,meshnormal_frag:k_,meshphong_vert:z_,meshphong_frag:G_,meshphysical_vert:V_,meshphysical_frag:H_,meshtoon_vert:W_,meshtoon_frag:X_,points_vert:q_,points_frag:Y_,shadow_vert:$_,shadow_frag:Z_,sprite_vert:J_,sprite_frag:K_},Xa=class extends Un{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new fa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Jn(5,5,5),r=new wi({name:"CubemapFromEquirect",uniforms:Bs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:cn,blending:Ns});r.uniforms.tEquirect.value=e;let a=new rn(s,r),o=e.minFilter;return e.minFilter===Fs&&(e.minFilter=Sn),new Rr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},gc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Rr(1,10,null),this._boxMesh=new rn(new Jn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Xi||t.mapping===fs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bd(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Od(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Od(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function _c(n,t,e){return new Xa(n,{minFilter:Fs,generateMipmaps:t,type:ci,colorSpace:na,depthBuffer:e})}function Fr(n,t,e){return new wi({name:n,uniforms:t,vertexShader:ue.cube_vert,fragmentShader:e,side:cn,blending:Ns,depthTest:!1,depthWrite:!1})}function Od(n){return Fr(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Bd(n){return Fr(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Q_=256,kd=256,j_=512,pu=class{constructor(t){this._cubeMapGenerator=new gc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(dc(6/r),16),Q_),o=Math.min(2*a,kd),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=_c(a,!1,!1),i.texture.minFilter=Sn);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=tx());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Xi||t.mapping===fs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(dc(s),kd),j_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=_c(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function tx(){return Fr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Ct={common:{diffuse:{value:new re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ne}},envmap:{envMap:{value:null},envMapRotation:{value:new ne},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ne},normalScale:{value:new dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new re(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0},uvTransform:{value:new ne}},sprite:{diffuse:{value:new re(16777215)},opacity:{value:1},center:{value:new dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}}},Ci={basic:{uniforms:xn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.fog]),vertexShader:ue.meshbasic_vert,fragmentShader:ue.meshbasic_frag},lambert:{uniforms:xn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new re(0)},envMapIntensity:{value:1}}]),vertexShader:ue.meshlambert_vert,fragmentShader:ue.meshlambert_frag},phong:{uniforms:xn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new re(0)},specular:{value:new re(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ue.meshphong_vert,fragmentShader:ue.meshphong_frag},standard:{uniforms:xn([Ct.common,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.roughnessmap,Ct.metalnessmap,Ct.fog,Ct.lights,{emissive:{value:new re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag},toon:{uniforms:xn([Ct.common,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.gradientmap,Ct.fog,Ct.lights,{emissive:{value:new re(0)}}]),vertexShader:ue.meshtoon_vert,fragmentShader:ue.meshtoon_frag},matcap:{uniforms:xn([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,{matcap:{value:null}}]),vertexShader:ue.meshmatcap_vert,fragmentShader:ue.meshmatcap_frag},points:{uniforms:xn([Ct.points,Ct.fog]),vertexShader:ue.points_vert,fragmentShader:ue.points_frag},dashed:{uniforms:xn([Ct.common,Ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ue.linedashed_vert,fragmentShader:ue.linedashed_frag},depth:{uniforms:xn([Ct.common,Ct.displacementmap]),vertexShader:ue.depth_vert,fragmentShader:ue.depth_frag},normal:{uniforms:xn([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,{opacity:{value:1}}]),vertexShader:ue.meshnormal_vert,fragmentShader:ue.meshnormal_frag},sprite:{uniforms:xn([Ct.sprite,Ct.fog]),vertexShader:ue.sprite_vert,fragmentShader:ue.sprite_frag},background:{uniforms:{uvTransform:{value:new ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ue.background_vert,fragmentShader:ue.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ne}},vertexShader:ue.backgroundCube_vert,fragmentShader:ue.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ue.cube_vert,fragmentShader:ue.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ue.equirect_vert,fragmentShader:ue.equirect_frag},distance:{uniforms:xn([Ct.common,Ct.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ue.distance_vert,fragmentShader:ue.distance_frag},shadow:{uniforms:xn([Ct.lights,Ct.fog,{color:{value:new re(0)},opacity:{value:1}}]),vertexShader:ue.shadow_vert,fragmentShader:ue.shadow_frag}};Ci.physical={uniforms:xn([Ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ne},clearcoatNormalScale:{value:new dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ne},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ne},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ne},sheen:{value:0},sheenColor:{value:new re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ne},transmissionSamplerSize:{value:new dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ne},attenuationDistance:{value:0},attenuationColor:{value:new re(0)},specularColor:{value:new re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ne},anisotropyVector:{value:new dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ne}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag};var pc={r:0,b:0,g:0},ex=new Ee,rp=new ne;rp.set(-1,0,0,0,1,0,0,0,1);function nx(n,t,e,i,s,r){let a=new re(0),o=s===!0?0:1,l,c,h=null,f=0,u=null,d=new WeakMap,_=null;function x(A){let b=A.isScene===!0?A.background:null;if(b&&b.isTexture){let m=b.mapping;(m===Xi||m===fs||m===Ua||m===Fa)&&A.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=p(A):b=t.get(b)}return b}function p(A){let b=A.background,m=d.get(A);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},d.set(A,m));let y=A.backgroundBlurriness;if(m.texture!==b||m.version!==b.pmremVersion||m.blurriness!==y){let R=b.image;if(!(R&&(b.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;_===null&&(_=new pu(n)),m.renderTarget=_.fromTexture(b,y,m.renderTarget),m.texture!==b&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),b.addEventListener("dispose",m.onTextureDispose),m.texture=b),m.version=b.pmremVersion,m.blurriness=y}return m.renderTarget.texture}function g(A){let b=!1,m=x(A);m===null?T(a,o):m&&m.isColor&&(T(m,1),b=!0);let y=n.xr.getEnvironmentBlendMode();y==="additive"?e.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function S(A,b){let m=x(b);m&&m.isCubeTexture?(c===void 0&&(c=new rn(new Jn(1,1,1),new wi({name:"BackgroundCubeMaterial",uniforms:Bs(Ci.backgroundCube.uniforms),vertexShader:Ci.backgroundCube.vertexShader,fragmentShader:Ci.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,R,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=m,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ex.makeRotationFromEuler(b.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(rp),c.material.toneMapped=_e.getTransfer(m.colorSpace)!==we,(h!==m||f!==m.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=m,f=m.version,u=n.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new rn(new wn(2,2),new wi({name:"BackgroundMaterial",uniforms:Bs(Ci.background.uniforms),vertexShader:Ci.background.vertexShader,fragmentShader:Ci.background.fragmentShader,side:us,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=_e.getTransfer(m.colorSpace)!==we,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),(h!==m||f!==m.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=m,f=m.version,u=n.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function T(A,b){A.getRGB(pc,lu(n)),e.buffers.color.setClear(pc.r,pc.g,pc.b,b,r)}function w(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return a},setClearColor:function(A,b=1){a.set(A),o=b,T(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,T(a,o)},render:g,addToRenderList:S,dispose:w}}function ix(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(D,U,P,O,z){let Y=!1,W=f(D,O,P,U);r!==W&&(r=W,c(r.object)),Y=d(D,O,P,z),Y&&_(D,O,P,z),z!==null&&t.update(z,n.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,w(D,U,P,O),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return n.createVertexArray()}function c(D){return n.bindVertexArray(D)}function h(D){return n.deleteVertexArray(D)}function f(D,U,P,O){let z=O.wireframe===!0,Y=i[U.id];Y===void 0&&(Y={},i[U.id]=Y);let W=D.isInstancedMesh===!0?D.id:0,tt=Y[W];tt===void 0&&(tt={},Y[W]=tt);let Z=tt[P.id];Z===void 0&&(Z={},tt[P.id]=Z);let it=Z[z];return it===void 0&&(it=u(l()),Z[z]=it),it}function u(D){let U=[],P=[],O=[];for(let z=0;z<e;z++)U[z]=0,P[z]=0,O[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:P,attributeDivisors:O,object:D,attributes:{},index:null}}function d(D,U,P,O){let z=r.attributes,Y=U.attributes,W=0,tt=P.getAttributes();for(let Z in tt)if(tt[Z].location>=0){let gt=z[Z],It=Y[Z];if(It===void 0&&(Z==="instanceMatrix"&&D.instanceMatrix&&(It=D.instanceMatrix),Z==="instanceColor"&&D.instanceColor&&(It=D.instanceColor)),gt===void 0||gt.attribute!==It||It&&gt.data!==It.data)return!0;W++}return r.attributesNum!==W||r.index!==O}function _(D,U,P,O){let z={},Y=U.attributes,W=0,tt=P.getAttributes();for(let Z in tt)if(tt[Z].location>=0){let gt=Y[Z];gt===void 0&&(Z==="instanceMatrix"&&D.instanceMatrix&&(gt=D.instanceMatrix),Z==="instanceColor"&&D.instanceColor&&(gt=D.instanceColor));let It={};It.attribute=gt,gt&&gt.data&&(It.data=gt.data),z[Z]=It,W++}r.attributes=z,r.attributesNum=W,r.index=O}function x(){let D=r.newAttributes;for(let U=0,P=D.length;U<P;U++)D[U]=0}function p(D){g(D,0)}function g(D,U){let P=r.newAttributes,O=r.enabledAttributes,z=r.attributeDivisors;P[D]=1,O[D]===0&&(n.enableVertexAttribArray(D),O[D]=1),z[D]!==U&&(n.vertexAttribDivisor(D,U),z[D]=U)}function S(){let D=r.newAttributes,U=r.enabledAttributes;for(let P=0,O=U.length;P<O;P++)U[P]!==D[P]&&(n.disableVertexAttribArray(P),U[P]=0)}function T(D,U,P,O,z,Y,W){W===!0?n.vertexAttribIPointer(D,U,P,z,Y):n.vertexAttribPointer(D,U,P,O,z,Y)}function w(D,U,P,O){x();let z=O.attributes,Y=P.getAttributes(),W=U.defaultAttributeValues;for(let tt in Y){let Z=Y[tt];if(Z.location>=0){let it=z[tt];if(it===void 0&&(tt==="instanceMatrix"&&D.instanceMatrix&&(it=D.instanceMatrix),tt==="instanceColor"&&D.instanceColor&&(it=D.instanceColor)),it!==void 0){let gt=it.normalized,It=it.itemSize,ee=t.get(it);if(ee===void 0)continue;let Q=ee.buffer,Et=ee.type,Lt=ee.bytesPerElement,Gt=Et===n.INT||Et===n.UNSIGNED_INT||it.gpuType===Rl;if(it.isInterleavedBufferAttribute){let mt=it.data,Nt=mt.isInterleavedBuffer===!0?mt.stride:mt.itemSize,me=it.offset;if(mt.isInstancedInterleavedBuffer||mt.isInstancedBufferAttribute){for(let Wt=0;Wt<Z.locationSize;Wt++)g(Z.location+Wt,mt.meshPerAttribute);D.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let Wt=0;Wt<Z.locationSize;Wt++)p(Z.location+Wt);n.bindBuffer(n.ARRAY_BUFFER,Q);for(let Wt=0;Wt<Z.locationSize;Wt++)T(Z.location+Wt,It/Z.locationSize,Et,gt,Nt*Lt,(me+It/Z.locationSize*Wt)*Lt,Gt)}else{if(it.isInstancedBufferAttribute){for(let mt=0;mt<Z.locationSize;mt++)g(Z.location+mt,it.meshPerAttribute);D.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let mt=0;mt<Z.locationSize;mt++)p(Z.location+mt);n.bindBuffer(n.ARRAY_BUFFER,Q);for(let mt=0;mt<Z.locationSize;mt++)T(Z.location+mt,It/Z.locationSize,Et,gt,It*Lt,It/Z.locationSize*mt*Lt,Gt)}}else if(W!==void 0){let gt=W[tt];if(gt!==void 0)switch(gt.length){case 2:n.vertexAttrib2fv(Z.location,gt);break;case 3:n.vertexAttrib3fv(Z.location,gt);break;case 4:n.vertexAttrib4fv(Z.location,gt);break;default:n.vertexAttrib1fv(Z.location,gt)}}}}S()}function A(){R();for(let D in i){let U=i[D];for(let P in U){let O=U[P];for(let z in O){let Y=O[z];for(let W in Y)h(Y[W].object),delete Y[W];delete O[z]}}delete i[D]}}function b(D){if(i[D.id]===void 0)return;let U=i[D.id];for(let P in U){let O=U[P];for(let z in O){let Y=O[z];for(let W in Y)h(Y[W].object),delete Y[W];delete O[z]}}delete i[D.id]}function m(D){for(let U in i){let P=i[U];for(let O in P){let z=P[O];if(z[D.id]===void 0)continue;let Y=z[D.id];for(let W in Y)h(Y[W].object),delete Y[W];delete z[D.id]}}}function y(D){for(let U in i){let P=i[U],O=D.isInstancedMesh===!0?D.id:0,z=P[O];if(z!==void 0){for(let Y in z){let W=z[Y];for(let tt in W)h(W[tt].object),delete W[tt];delete z[Y]}delete P[O],Object.keys(P).length===0&&delete i[U]}}}function R(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:C,dispose:A,releaseStatesOfGeometry:b,releaseStatesOfObject:y,releaseStatesOfProgram:m,initAttributes:x,enableAttribute:p,disableUnusedAttributes:S}}function sx(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];e.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function rx(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let m=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(m){return!(m!==hi&&i.convert(m)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(m){let y=m===ci&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(m!==Cn&&m!==Bn&&!y&&i.convert(m)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Kt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Kt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Kt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),w=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),b=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:_,maxTextureSize:x,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:S,maxVaryings:T,maxFragmentUniforms:w,maxSamples:A,samples:b}}function ax(n){let t=this,e=null,i=0,s=!1,r=!1,a=new Nn,o=new ne,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||i!==0||s;return s=u,i=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let _=f.clippingPlanes,x=f.clipIntersection,p=f.clipShadows,g=n.get(f);if(!s||_===null||_.length===0||r&&!p)r?h(null):c();else{let S=r?0:i,T=S*4,w=g.clippingState||null;l.value=w,w=h(_,u,T,d);for(let A=0;A!==T;++A)w[A]=e[A];g.clippingState=w,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,u,d,_){let x=f!==null?f.length:0,p=null;if(x!==0){if(p=l.value,_!==!0||p===null){let g=d+x*4,S=u.matrixWorldInverse;o.getNormalMatrix(S),(p===null||p.length<g)&&(p=new Float32Array(g));for(let T=0,w=d;T!==x;++T,w+=4)a.copy(f[T]).applyMatrix4(S,o),a.normal.toArray(p,w),p[w+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}var zd=256,ox=3,lx=20,ap=256,op=16,cx=3,hx=new F,ux=new re,Ur=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new gc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=hx}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,_=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(ux));let p=new Rr(i,s,h);return p.position.copy(o),p.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=_,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(zd,dc(t))}_fromTexture(t,e){t.mapping===Xi||t.mapping===fs?this._setSize(t.image.length===0?zd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=_c(t,!1,!1),i=Math.log2(t)-ox;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=_c(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=fx(),this._integrationMaterial=dx());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/op);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-cx)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(ap*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=px());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function fx(){return Fr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ap}u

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
	`)}function dx(){return Fr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:op}},`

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
	`)}function px(){return Fr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${lx}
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
	`)}function mx(n){let t=new WeakMap,e=new WeakMap,i=null;function s(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===Ua||d===Fa)if(t.has(u)){let _=t.get(u).texture;return o(_,u.mapping)}else{let _=u.image;if(_&&_.height>0){let x=new Xa(_.height);return x.fromEquirectangularTexture(n,u),t.set(u,x),u.addEventListener("dispose",c),o(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,_=d===Ua||d===Fa,x=d===Xi||d===fs;if(_||x){let p=e.get(u),g=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return i===null&&(i=new Ur(n)),p=_?i.fromEquirectangular(u,p):i.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{let S=u.image;return _&&S&&S.height>0||x&&S&&l(S)?(i===null&&(i=new Ur(n)),p=_?i.fromEquirectangular(u):i.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function o(u,d){return d===Ua?u.mapping=Xi:d===Fa&&(u.mapping=fs),u}function l(u){let d=0,_=6;for(let x=0;x<_;x++)u[x]!==void 0&&d++;return d===_}function c(u){let d=u.target;d.removeEventListener("dispose",c);let _=t.get(d);_!==void 0&&(t.delete(d),_.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let _=e.get(d);_!==void 0&&(e.delete(d),_.dispose())}function f(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function gx(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&$n("WebGLRenderer: "+i+" extension not supported."),s}}}function _x(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){l(_.target)}function l(_){_.index!==null&&t.remove(_.index);for(let p in _.attributes)t.remove(_.attributes[p]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);let x=r.get(_);x&&(t.remove(x),r.delete(_)),i.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function c(_,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(_){let x=_.attributes;for(let p in x)t.update(x[p],n.ARRAY_BUFFER)}function f(_){let x=_.index,p=_.attributes.position,g=0;if(p===void 0)return;let S=x!==null?x.count:p.count-1,T=p.count>=65535?la:oa,w=new T(Math.ceil(S/3)*6,1),A=w.array;if(x!==null){let m=x.array;g=x.version;for(let y=0,R=0;y<S;y+=3){let C=m[y+0],D=m[y+1],U=m[y+2];A[R++]=C,A[R++]=D,A[R++]=D,A[R++]=U,A[R++]=U,A[R++]=C}}else{g=p.version;for(let m=0,y=0;m<S;m+=3){let R=m+0,C=m+1,D=m+2;A[y++]=R,A[y++]=C,A[y++]=C,A[y++]=D,A[y++]=D,A[y++]=R}}w.version=g;let b=r.get(_);b&&t.remove(b),r.set(_,w)}function u(_){let x=r.get(_);if(x){let p=_.index;p!==null&&x.version<p.version&&f(_)}else f(_);return r.get(_)}function d(){for(let _ in s){let x=s[_].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function xx(n,t,e){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){n.drawElements(i,u,r,f*a),e.update(u,i,1)}function c(f,u,d){d!==0&&(n.drawElementsInstanced(i,u,r,f*a,d),e.update(u,i,d))}function h(f,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,f,0,d);let x=0;for(let p=0;p<d;p++)x+=u[p];e.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function yx(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:Zt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function vx(n,t,e){let i=new WeakMap,s=new De;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==f){let R=function(){m.dispose(),i.delete(o),o.removeEventListener("dispose",R)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],T=0;d===!0&&(T=1),_===!0&&(T=2),x===!0&&(T=3);let w=o.attributes.position.count*T,A=1;w>t.maxTextureSize&&(A=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let b=new Float32Array(w*A*4*f),m=new ra(b,w,A,f);m.type=Bn,m.needsUpdate=!0;let y=T*4;for(let C=0;C<f;C++){let D=p[C],U=g[C],P=S[C],O=w*A*4*C;for(let z=0;z<D.count;z++){let Y=z*y;d===!0&&(s.fromBufferAttribute(D,z),b[O+Y+0]=s.x,b[O+Y+1]=s.y,b[O+Y+2]=s.z,b[O+Y+3]=0),_===!0&&(s.fromBufferAttribute(U,z),b[O+Y+4]=s.x,b[O+Y+5]=s.y,b[O+Y+6]=s.z,b[O+Y+7]=0),x===!0&&(s.fromBufferAttribute(P,z),b[O+Y+8]=s.x,b[O+Y+9]=s.y,b[O+Y+10]=s.z,b[O+Y+11]=P.itemSize===4?s.w:1)}}u={count:f,texture:m,size:new dt(w,A)},i.set(o,u),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let _=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function Mx(n,t,e,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Sx={[Gh]:"LINEAR_TONE_MAPPING",[Vh]:"REINHARD_TONE_MAPPING",[Hh]:"CINEON_TONE_MAPPING",[Wh]:"ACES_FILMIC_TONE_MAPPING",[qh]:"AGX_TONE_MAPPING",[Na]:"NEUTRAL_TONE_MAPPING",[Xh]:"CUSTOM_TONE_MAPPING"};function bx(n,t,e,i,s,r){let a=new Un(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new _n;h.setAttribute("position",new ye([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ye([0,2,0,0,2,0],2));let f=new ul({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new rn(h,f),d=new Pa(-1,1,1,-1,0,1),_=null,x=null,p=!1,g,S=null,T=[],w=!1,A=performance.now();this.setSize=function(b,m){a.setSize(b,m),o!==null&&o.setSize(b,m),l!==null&&l.setSize(b,m);for(let y=0;y<T.length;y++){let R=T[y];R.setSize&&R.setSize(b,m)}},this.setEffects=function(b){T=b,w=T.length>0&&T[0].isRenderPass===!0;let m=a.width,y=a.height;T.length>0&&o===null&&(o=new Un(m,y,{type:ci,depthBuffer:!1,stencilBuffer:!1}),l=new Un(m,y,{type:ci,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&T.some(C=>C.needsDepthTexture===!0);R!==(a.depthTexture!==null)&&(R===!0&&c===null&&(c=new Hi(m,y),r===!0&&(c.format=Ai,c.type=Os)),a.dispose(),a.depthTexture=R?c:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R);for(let C=0;C<T.length;C++){let D=T[C];D.setSize&&D.setSize(m,y),R&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(b,m){if(p||b.toneMapping===Ti&&T.length===0)return!1;if(S=m,m!==null){let y=m.width,R=m.height;(a.width!==y||a.height!==R)&&this.setSize(y,R)}return w===!1&&b.setRenderTarget(a),g=b.toneMapping,b.toneMapping=Ti,!0},this.hasRenderPass=function(){return w},this.end=function(b){b.toneMapping=g,p=!0;let m=performance.now(),y=(m-A)/1e3;A=m;let R=a,C=o;for(let D=0;D<T.length;D++){let U=T[D];U.enabled!==!1&&(U.render(b,C,R,y),U.needsSwap!==!1&&(R=C,C=C===o?l:o))}if(_!==b.outputColorSpace||x!==b.toneMapping){_=b.outputColorSpace,x=b.toneMapping,f.defines={},_e.getTransfer(_)===we&&(f.defines.SRGB_TRANSFER="");let D=Sx[x];D&&(f.defines[D]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=R.texture,b.setRenderTarget(S),b.render(u,d),S=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var lp=new bn,cp=new Hi(1,1),hp=new pa(1),up=new ra,fp=new sl,dp=new fa,Gd=[],Vd=[],Hd=new Float32Array(16),Wd=new Float32Array(9),Xd=new Float32Array(4);function Or(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Gd[s];if(r===void 0&&(r=new Float32Array(s),Gd[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Qe(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function je(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function yc(n,t){let e=Vd[t];e===void 0&&(e=new Int32Array(t),Vd[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function wx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Tx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;n.uniform2fv(this.addr,t),je(e,t)}}function Ax(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Qe(e,t))return;n.uniform3fv(this.addr,t),je(e,t)}}function Ex(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;n.uniform4fv(this.addr,t),je(e,t)}}function Cx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Qe(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),je(e,t)}else{if(Qe(e,i))return;Xd.set(i),n.uniformMatrix2fv(this.addr,!1,Xd),je(e,i)}}function Rx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Qe(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),je(e,t)}else{if(Qe(e,i))return;Wd.set(i),n.uniformMatrix3fv(this.addr,!1,Wd),je(e,i)}}function Ix(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Qe(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),je(e,t)}else{if(Qe(e,i))return;Hd.set(i),n.uniformMatrix4fv(this.addr,!1,Hd),je(e,i)}}function Px(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Lx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;n.uniform2iv(this.addr,t),je(e,t)}}function Dx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;n.uniform3iv(this.addr,t),je(e,t)}}function Nx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;n.uniform4iv(this.addr,t),je(e,t)}}function Ux(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Fx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;n.uniform2uiv(this.addr,t),je(e,t)}}function Ox(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;n.uniform3uiv(this.addr,t),je(e,t)}}function Bx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;n.uniform4uiv(this.addr,t),je(e,t)}}function vc(n){return n.version===0&&(n.compareFunction=iu,n.needsUpdate=!0),n}function kx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=vc(cp):r=lp,e.setTexture2D(t||r,s)}function zx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||fp,s)}function Gx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=vc(hp):r=dp,e.setTextureCube(t||r,s)}function Vx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||up,s)}function Hx(n){switch(n){case 5126:return wx;case 35664:return Tx;case 35665:return Ax;case 35666:return Ex;case 35674:return Cx;case 35675:return Rx;case 35676:return Ix;case 5124:case 35670:return Px;case 35667:case 35671:return Lx;case 35668:case 35672:return Dx;case 35669:case 35673:return Nx;case 5125:return Ux;case 36294:return Fx;case 36295:return Ox;case 36296:return Bx;case 35678:case 36198:case 36298:case 36306:case 35682:return kx;case 35679:case 36299:case 36307:return zx;case 35680:case 36300:case 36308:case 36293:return Gx;case 36289:case 36303:case 36311:case 36292:return Vx}}function Wx(n,t){n.uniform1fv(this.addr,t)}function Xx(n,t){let e=Or(t,this.size,2);n.uniform2fv(this.addr,e)}function qx(n,t){let e=Or(t,this.size,3);n.uniform3fv(this.addr,e)}function Yx(n,t){let e=Or(t,this.size,4);n.uniform4fv(this.addr,e)}function $x(n,t){let e=Or(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Zx(n,t){let e=Or(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Jx(n,t){let e=Or(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Kx(n,t){n.uniform1iv(this.addr,t)}function Qx(n,t){n.uniform2iv(this.addr,t)}function jx(n,t){n.uniform3iv(this.addr,t)}function ty(n,t){n.uniform4iv(this.addr,t)}function ey(n,t){n.uniform1uiv(this.addr,t)}function ny(n,t){n.uniform2uiv(this.addr,t)}function iy(n,t){n.uniform3uiv(this.addr,t)}function sy(n,t){n.uniform4uiv(this.addr,t)}function ry(n,t,e){let i=this.cache,s=t.length,r=yc(e,s);Qe(i,r)||(n.uniform1iv(this.addr,r),je(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=vc(cp):a=lp;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function ay(n,t,e){let i=this.cache,s=t.length,r=yc(e,s);Qe(i,r)||(n.uniform1iv(this.addr,r),je(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||fp,r[a])}function oy(n,t,e){let i=this.cache,s=t.length,r=yc(e,s);Qe(i,r)||(n.uniform1iv(this.addr,r),je(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=vc(hp):a=dp;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function ly(n,t,e){let i=this.cache,s=t.length,r=yc(e,s);Qe(i,r)||(n.uniform1iv(this.addr,r),je(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||up,r[a])}function cy(n){switch(n){case 5126:return Wx;case 35664:return Xx;case 35665:return qx;case 35666:return Yx;case 35674:return $x;case 35675:return Zx;case 35676:return Jx;case 5124:case 35670:return Kx;case 35667:case 35671:return Qx;case 35668:case 35672:return jx;case 35669:case 35673:return ty;case 5125:return ey;case 36294:return ny;case 36295:return iy;case 36296:return sy;case 35678:case 36198:case 36298:case 36306:case 35682:return ry;case 35679:case 36299:case 36307:return ay;case 35680:case 36300:case 36308:case 36293:return oy;case 36289:case 36303:case 36311:case 36292:return ly}}var mu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Hx(e.type)}},gu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=cy(e.type)}},_u=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},fu=/(\w+)(\])?(\[|\.)?/g;function qd(n,t){n.seq.push(t),n.map[t.id]=t}function hy(n,t,e){let i=n.name,s=i.length;for(fu.lastIndex=0;;){let r=fu.exec(i),a=fu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){qd(e,c===void 0?new mu(o,n,t):new gu(o,n,t));break}else{let f=e.map[o];f===void 0&&(f=new _u(o),qd(e,f)),e=f}}}var Nr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);hy(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function Yd(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var uy=37297,fy=0;function dy(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var $d=new ne;function py(n){_e._getMatrix($d,_e.workingColorSpace,n);let t=`mat3( ${$d.elements.map(e=>e.toFixed(4))} )`;switch(_e.getTransfer(n)){case ia:return[t,"LinearTransferOETF"];case we:return[t,"sRGBTransferOETF"];default:return Kt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Zd(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+dy(n.getShaderSource(t),o)}else return r}function my(n,t){let e=py(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var gy={[Gh]:"Linear",[Vh]:"Reinhard",[Hh]:"Cineon",[Wh]:"ACESFilmic",[qh]:"AgX",[Na]:"Neutral",[Xh]:"Custom"};function _y(n,t){let e=gy[t];return e===void 0?(Kt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var mc=new F;function xy(){_e.getLuminanceCoefficients(mc);let n=mc.x.toFixed(4),t=mc.y.toFixed(4),e=mc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function yy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wa).join(`
`)}function vy(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function My(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Wa(n){return n!==""}function Jd(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Kd(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Sy=/^[ \t]*#include +<([\w\d./]+)>/gm;function xu(n){return n.replace(Sy,by)}function by(n,t){let e=ue[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return xu(e)}var wy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qd(n){return n.replace(wy,Ty)}function Ty(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function jd(n){let t=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Ay={[Da]:"SHADOWMAP_TYPE_PCF",[Ir]:"SHADOWMAP_TYPE_VSM"};function Ey(n){return Ay[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Cy={[fs]:"ENVMAP_MODE_REFRACTION"};function Ry(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Cy[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Iy={[zh]:"ENVMAP_BLENDING_MULTIPLY",[dd]:"ENVMAP_BLENDING_MIX",[pd]:"ENVMAP_BLENDING_ADD"};function Py(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Iy[n.combine]||"ENVMAP_BLENDING_NONE"}function Ly(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Ey(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Ry(e),f=Py(e),u=yy(e),d=vy(r),_=s.createProgram(),x,p,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Wa).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Wa).join(`
`),p.length>0&&(p+=`
`)):(x=[jd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wa).join(`
`),p=[jd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ti?"#define TONE_MAPPING":"",e.toneMapping!==Ti?ue.tonemapping_pars_fragment:"",e.toneMapping!==Ti?_y("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ue.colorspace_pars_fragment,my("linearToOutputTexel",e.outputColorSpace),xy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Wa).join(`
`)),a=xu(a),a=Jd(a,e),a=Kd(a,e),o=xu(o),o=Jd(o,e),o=Kd(o,e),a=Qd(a),o=Qd(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",e.glslVersion===su?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===su?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let S=g+x+a,T=g+p+o,w=Yd(s,s.VERTEX_SHADER,S),A=Yd(s,s.FRAGMENT_SHADER,T);s.attachShader(_,w),s.attachShader(_,A),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function b(C){if(n.debug.checkShaderErrors){let D=s.getProgramInfoLog(_)||"",U=s.getShaderInfoLog(w)||"",P=s.getShaderInfoLog(A)||"",O=D.trim(),z=U.trim(),Y=P.trim(),W=!0,tt=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(W=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,w,A);else{let Z=Zd(s,w,"vertex"),it=Zd(s,A,"fragment");Zt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+O+`
`+Z+`
`+it)}else O!==""?Kt("WebGLProgram: Program Info Log:",O):(z===""||Y==="")&&(tt=!1);tt&&(C.diagnostics={runnable:W,programLog:O,vertexShader:{log:z,prefix:x},fragmentShader:{log:Y,prefix:p}})}s.deleteShader(w),s.deleteShader(A),m=new Nr(s,_),y=My(s,_)}let m;this.getUniforms=function(){return m===void 0&&b(this),m};let y;this.getAttributes=function(){return y===void 0&&b(this),y};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(_,uy)),R},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=fy++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=w,this.fragmentShader=A,this}var Dy=0,yu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new vu(t),e.set(t,i)),i}},vu=class{constructor(t){this.id=Dy++,this.code=t,this.usedTimes=0}};function Ny(n){return n===ds||n===Ga||n===Va}function Uy(n,t,e,i,s,r){let a=new yr,o=new yu,l=new Set,c=[],h=new Map,f=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(m){return l.add(m),m===0?"uv":`uv${m}`}function _(m,y,R,C,D,U){let P=C.fog,O=D.geometry,z=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?C.environment:null,Y=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,W=t.get(m.envMap||z,Y),tt=u[m.type],Z=i.precision;m.precision!==null&&(Z=i.getMaxPrecision(m.precision),Z!==m.precision&&Kt("WebGLProgram.getParameters:",m.precision,"not supported, using",Z,"instead."));let it=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,gt=it!==void 0?it.length:0,It=0;O.morphAttributes.position!==void 0&&(It=1),O.morphAttributes.normal!==void 0&&(It=2),O.morphAttributes.color!==void 0&&(It=3);let ee,Q,Et,Lt;if(tt){let At=Ci[tt];ee=At.vertexShader,Q=At.fragmentShader}else{ee=m.vertexShader,Q=m.fragmentShader;let At=o.getVertexShaderStage(m),te=o.getFragmentShaderStage(m);o.update(m,At,te),Et=At.id,Lt=te.id}let Gt=n.getRenderTarget(),mt=n.state.buffers.depth.getReversed(),Nt=D.isInstancedMesh===!0,me=D.isBatchedMesh===!0,Wt=!!m.map,se=!!m.matcap,de=!!W,et=de&&W.isPMREMTexture===!0,ct=!!m.aoMap,ut=!!m.lightMap,Pt=!!m.bumpMap&&m.wireframe===!1,xt=!!m.normalMap,qt=!!m.displacementMap,zt=!!m.emissiveMap,ce=!!m.metalnessMap,he=!!m.roughnessMap,ae=m.anisotropy>0,N=m.clearcoat>0,Ve=m.diffuseRoughness>0,oe=m.dispersion>0,Te=m.retroreflectivity>0,ft=m.iridescence>0,Ae=m.sheen>0,Bt=m.transmission>0,Jt=ae&&!!m.anisotropyMap,E=N&&!!m.clearcoatMap,v=N&&!!m.clearcoatNormalMap,V=N&&!!m.clearcoatRoughnessMap,ot=Ve&&!!m.diffuseRoughnessMap,nt=ft&&!!m.iridescenceMap,_t=ft&&!!m.iridescenceThicknessMap,St=Ae&&!!m.sheenColorMap,j=Ae&&!!m.sheenRoughnessMap,$=!!m.specularMap,yt=!!m.specularColorMap,Dt=!!m.specularIntensityMap,I=Bt&&!!m.transmissionMap,K=Bt&&!!m.thicknessMap,at=!!m.gradientMap,lt=!!m.alphaMap,Tt=m.alphaTest>0,vt=!!m.alphaHash,Yt=!!m.extensions,st=Ti;m.toneMapped&&(Gt===null||Gt.isXRRenderTarget===!0)&&(st=n.toneMapping);let $t=et?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,Ot={shaderID:tt,shaderType:m.type,shaderName:m.name,vertexShader:ee,fragmentShader:Q,defines:m.defines,customVertexShaderID:Et,customFragmentShaderID:Lt,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:Z,batching:me,batchingColor:me&&D._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&D.instanceColor!==null,instancingMorph:Nt&&D.morphTexture!==null,outputColorSpace:Gt===null?n.outputColorSpace:Gt.isXRRenderTarget===!0?Gt.texture.colorSpace:_e.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:Wt,matcap:se,envMap:de,envMapMode:de&&W.mapping,envMapPMREM:et,envMapMaxLod:et?$t.length-1:null,envMapSize:et?$t[0].width:null,aoMap:ct,lightMap:ut,bumpMap:Pt,normalMap:xt,displacementMap:qt,emissiveMap:zt,normalMapObjectSpace:xt&&m.normalMapType===_d,normalMapTangentSpace:xt&&m.normalMapType===fc,packedNormalMap:xt&&m.normalMapType===fc&&Ny(m.normalMap.format),metalnessMap:ce,roughnessMap:he,anisotropy:ae,anisotropyMap:Jt,clearcoat:N,clearcoatMap:E,clearcoatNormalMap:v,clearcoatRoughnessMap:V,diffuseRoughness:Ve,diffuseRoughnessMap:ot,dispersion:oe,retroreflection:Te,iridescence:ft,iridescenceMap:nt,iridescenceThicknessMap:_t,sheen:Ae,sheenColorMap:St,sheenRoughnessMap:j,specularMap:$,specularColorMap:yt,specularIntensityMap:Dt,transmission:Bt,transmissionMap:I,thicknessMap:K,gradientMap:at,opaque:m.transparent===!1&&m.blending===Pr&&m.alphaToCoverage===!1,alphaMap:lt,alphaTest:Tt,alphaHash:vt,combine:m.combine,mapUv:Wt&&d(m.map.channel),aoMapUv:ct&&d(m.aoMap.channel),lightMapUv:ut&&d(m.lightMap.channel),bumpMapUv:Pt&&d(m.bumpMap.channel),normalMapUv:xt&&d(m.normalMap.channel),displacementMapUv:qt&&d(m.displacementMap.channel),emissiveMapUv:zt&&d(m.emissiveMap.channel),metalnessMapUv:ce&&d(m.metalnessMap.channel),roughnessMapUv:he&&d(m.roughnessMap.channel),anisotropyMapUv:Jt&&d(m.anisotropyMap.channel),clearcoatMapUv:E&&d(m.clearcoatMap.channel),clearcoatNormalMapUv:v&&d(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&d(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ot&&d(m.diffuseRoughnessMap.channel),iridescenceMapUv:nt&&d(m.iridescenceMap.channel),iridescenceThicknessMapUv:_t&&d(m.iridescenceThicknessMap.channel),sheenColorMapUv:St&&d(m.sheenColorMap.channel),sheenRoughnessMapUv:j&&d(m.sheenRoughnessMap.channel),specularMapUv:$&&d(m.specularMap.channel),specularColorMapUv:yt&&d(m.specularColorMap.channel),specularIntensityMapUv:Dt&&d(m.specularIntensityMap.channel),transmissionMapUv:I&&d(m.transmissionMap.channel),thicknessMapUv:K&&d(m.thicknessMap.channel),alphaMapUv:lt&&d(m.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(xt||ae),vertexNormals:!!O.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!O.attributes.uv&&(Wt||lt),fog:!!P,useFog:m.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||O.attributes.normal===void 0&&xt===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:mt,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:gt,morphTextureStride:It,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(At=>At.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:st,decodeVideoTexture:Wt&&m.map.isVideoTexture===!0&&_e.getTransfer(m.map.colorSpace)===we,decodeVideoTextureEmissive:zt&&m.emissiveMap.isVideoTexture===!0&&_e.getTransfer(m.emissiveMap.colorSpace)===we,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Kn,flipSided:m.side===cn,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Yt&&m.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Yt&&m.extensions.multiDraw===!0||me)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Ot.vertexUv1s=l.has(1),Ot.vertexUv2s=l.has(2),Ot.vertexUv3s=l.has(3),l.clear(),Ot}function x(m){let y=[];if(m.shaderID?y.push(m.shaderID):(y.push(m.customVertexShaderID),y.push(m.customFragmentShaderID)),m.defines!==void 0)for(let R in m.defines)y.push(R),y.push(m.defines[R]);return m.isRawShaderMaterial===!1&&(p(y,m),g(y,m)),y.push(m.customProgramCacheKey),y.join()}function p(m,y){m.push(y.precision),m.push(y.outputColorSpace),m.push(y.envMapMode),m.push(y.envMapPMREM),m.push(y.envMapMaxLod),m.push(y.envMapSize),m.push(y.mapUv),m.push(y.alphaMapUv),m.push(y.lightMapUv),m.push(y.aoMapUv),m.push(y.bumpMapUv),m.push(y.normalMapUv),m.push(y.displacementMapUv),m.push(y.emissiveMapUv),m.push(y.metalnessMapUv),m.push(y.roughnessMapUv),m.push(y.anisotropyMapUv),m.push(y.clearcoatMapUv),m.push(y.clearcoatNormalMapUv),m.push(y.clearcoatRoughnessMapUv),m.push(y.diffuseRoughnessMapUv),m.push(y.iridescenceMapUv),m.push(y.iridescenceThicknessMapUv),m.push(y.sheenColorMapUv),m.push(y.sheenRoughnessMapUv),m.push(y.specularMapUv),m.push(y.specularColorMapUv),m.push(y.specularIntensityMapUv),m.push(y.transmissionMapUv),m.push(y.thicknessMapUv),m.push(y.combine),m.push(y.fogExp2),m.push(y.sizeAttenuation),m.push(y.morphTargetsCount),m.push(y.numSunLights),m.push(y.numDirLights),m.push(y.numPointLights),m.push(y.numSpotLights),m.push(y.numSpotLightMaps),m.push(y.numHemiLights),m.push(y.numRectAreaLights),m.push(y.numSunLightShadows),m.push(y.numDirLightShadows),m.push(y.numPointLightShadows),m.push(y.numSpotLightShadows),m.push(y.numSpotLightShadowsWithMaps),m.push(y.numLightProbeGrids),m.push(y.shadowMapType),m.push(y.toneMapping),m.push(y.numClippingPlanes),m.push(y.numClipIntersection),m.push(y.depthPacking)}function g(m,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),m.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),m.push(a.mask)}function S(m){let y=u[m.type],R;if(y){let C=Ci[y];R=Nd.clone(C.uniforms)}else R=m.uniforms;return R}function T(m,y){let R=h.get(y);return R!==void 0?++R.usedTimes:(R=new Ly(n,y,m,s),c.push(R),h.set(y,R)),R}function w(m){if(--m.usedTimes===0){let y=c.indexOf(m);c[y]=c[c.length-1],c.pop(),h.delete(m.cacheKey),m.destroy()}}function A(m){o.remove(m)}function b(){o.dispose()}return{getParameters:_,getProgramCacheKey:x,getUniforms:S,acquireProgram:T,releaseProgram:w,releaseShaderCache:A,programs:c,dispose:b}}function Fy(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Oy(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function tp(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function ep(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,_,x,p,g){let S=n[t];return S===void 0?(S={id:u.id,object:u,geometry:d,material:_,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:p,group:g},n[t]=S):(S.id=u.id,S.object=u,S.geometry=d,S.material=_,S.materialVariant=a(u),S.groupOrder=x,S.renderOrder=u.renderOrder,S.z=p,S.group=g),t++,S}function l(u,d,_,x,p,g,S){S.reversedDepth===!0&&(p=-p);let T=o(u,d,_,x,p,g);_.transmission>0?i.push(T):_.transparent===!0?s.push(T):e.push(T)}function c(u,d,_,x,p,g){let S=o(u,d,_,x,p,g);_.transmission>0?i.unshift(S):_.transparent===!0?s.unshift(S):e.unshift(S)}function h(u,d){e.length>1&&e.sort(u||Oy),i.length>1&&i.sort(d||tp),s.length>1&&s.sort(d||tp)}function f(){for(let u=t,d=n.length;u<d;u++){let _=n[u];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function By(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new ep,n.set(i,[a])):s>=r.length?(a=new ep,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function ky(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new F,color:new re};break;case"SpotLight":e={position:new F,direction:new F,color:new re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new re,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new re,groundColor:new re};break;case"RectAreaLight":e={color:new re,position:new F,halfWidth:new F,halfHeight:new F};break}return n[t.id]=e,e}}}function zy(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Gy=0;function Vy(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Hy(n){let t=new ky,e=zy(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new F,r=new Ee,a=new Ee;function o(c){let h=0,f=0,u=0,d=0,_=0,x=0,p=0,g=0,S=0,T=0,w=0,A=0,b=0,m=0,y=0,R=0;c.sort(Vy);for(let D=0,U=c.length;D<U;D++){let P=c[D],O=P.color,z=P.intensity,Y=P.distance,W=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===ds?W=P.shadow.map.texture:W=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=O.r*z,f+=O.g*z,u+=O.b*z;else if(P.isSunLight){let tt=t.get(P);if(tt.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let Z=P.shadow,it=e.get(P);it.shadowIntensity=Z.intensity,it.shadowBias=Z.bias,it.shadowNormalBias=Z.normalBias,it.shadowRadius=Z.radius,it.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),i.sunShadow[_]=it,i.sunShadowMap[_]=W;let gt=Z.getViewportCount();for(let It=0;It<gt;It++)i.sunShadowMatrix[x+It]=Z.getMatrix(It),i.sunShadowCascade[x+It]=Z._cascadeData[It];x+=gt,_++}i.sun[d]=tt,d++}else if(P.isDirectionalLight){let tt=t.get(P);if(tt.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let Z=P.shadow,it=e.get(P);it.shadowIntensity=Z.intensity,it.shadowBias=Z.bias,it.shadowNormalBias=Z.normalBias,it.shadowRadius=Z.radius,it.shadowMapSize=Z.mapSize,i.directionalShadow[p]=it,i.directionalShadowMap[p]=W,i.directionalShadowMatrix[p]=P.shadow.matrix,A++}i.directional[p]=tt,p++}else if(P.isSpotLight){let tt=t.get(P);tt.position.setFromMatrixPosition(P.matrixWorld),tt.color.copy(O).multiplyScalar(z),tt.distance=Y,tt.coneCos=Math.cos(P.angle),tt.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),tt.decay=P.decay,i.spot[S]=tt;let Z=P.shadow;if(P.map&&(i.spotLightMap[y]=P.map,y++,Z.updateMatrices(P),P.castShadow&&R++),i.spotLightMatrix[S]=Z.matrix,P.castShadow){let it=e.get(P);it.shadowIntensity=Z.intensity,it.shadowBias=Z.bias,it.shadowNormalBias=Z.normalBias,it.shadowRadius=Z.radius,it.shadowMapSize=Z.mapSize,i.spotShadow[S]=it,i.spotShadowMap[S]=W,m++}S++}else if(P.isRectAreaLight){let tt=t.get(P);tt.color.copy(O).multiplyScalar(z),tt.halfWidth.set(P.width*.5,0,0),tt.halfHeight.set(0,P.height*.5,0),i.rectArea[T]=tt,T++}else if(P.isPointLight){let tt=t.get(P);if(tt.color.copy(P.color).multiplyScalar(P.intensity),tt.distance=P.distance,tt.decay=P.decay,P.castShadow){let Z=P.shadow,it=e.get(P);it.shadowIntensity=Z.intensity,it.shadowBias=Z.bias,it.shadowNormalBias=Z.normalBias,it.shadowRadius=Z.radius,it.shadowMapSize=Z.mapSize,it.shadowCameraNear=Z.camera.near,it.shadowCameraFar=Z.camera.far,i.pointShadow[g]=it,i.pointShadowMap[g]=W,i.pointShadowMatrix[g]=P.shadow.matrix,b++}i.point[g]=tt,g++}else if(P.isHemisphereLight){let tt=t.get(P);tt.skyColor.copy(P.color).multiplyScalar(z),tt.groundColor.copy(P.groundColor).multiplyScalar(z),i.hemi[w]=tt,w++}}T>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ct.LTC_FLOAT_1,i.rectAreaLTC2=Ct.LTC_FLOAT_2):(i.rectAreaLTC1=Ct.LTC_HALF_1,i.rectAreaLTC2=Ct.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let C=i.hash;(C.sunLength!==d||C.directionalLength!==p||C.pointLength!==g||C.spotLength!==S||C.rectAreaLength!==T||C.hemiLength!==w||C.numSunShadows!==_||C.numDirectionalShadows!==A||C.numPointShadows!==b||C.numSpotShadows!==m||C.numSpotMaps!==y)&&(i.sun.length=d,i.directional.length=p,i.spot.length=S,i.rectArea.length=T,i.point.length=g,i.hemi.length=w,i.sunShadow.length=_,i.sunShadowMap.length=_,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=b,i.pointShadowMap.length=b,i.pointShadowMatrix.length=b,i.spotShadow.length=m,i.spotShadowMap.length=m,i.spotLightMatrix.length=m+y-R,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=R,C.sunLength=d,C.directionalLength=p,C.pointLength=g,C.spotLength=S,C.rectAreaLength=T,C.hemiLength=w,C.numSunShadows=_,C.numDirectionalShadows=A,C.numPointShadows=b,C.numSpotShadows=m,C.numSpotMaps=y,i.version=Gy++)}function l(c,h){let f=0,u=0,d=0,_=0,x=0,p=0,g=h.matrixWorldInverse;for(let S=0,T=c.length;S<T;S++){let w=c[S];if(w.isSunLight){let A=i.sun[f];A.direction.setFromMatrixPosition(w.matrixWorld),A.direction.transformDirection(g),f++}else if(w.isDirectionalLight){let A=i.directional[u];A.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),u++}else if(w.isSpotLight){let A=i.spot[_];A.position.setFromMatrixPosition(w.matrixWorld),A.position.applyMatrix4(g),A.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),_++}else if(w.isRectAreaLight){let A=i.rectArea[x];A.position.setFromMatrixPosition(w.matrixWorld),A.position.applyMatrix4(g),a.identity(),r.copy(w.matrixWorld),r.premultiply(g),a.extractRotation(r),A.halfWidth.set(w.width*.5,0,0),A.halfHeight.set(0,w.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),x++}else if(w.isPointLight){let A=i.point[d];A.position.setFromMatrixPosition(w.matrixWorld),A.position.applyMatrix4(g),d++}else if(w.isHemisphereLight){let A=i.hemi[p];A.direction.setFromMatrixPosition(w.matrixWorld),A.direction.transformDirection(g),p++}}}return{setup:o,setupView:l,state:i}}function np(n){let t=new Hy(n),e=[],i=[],s=[];function r(f){h.camera=f,e.length=0,i.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){i.push(f)}function l(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Wy(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new np(n),t.set(s,[o])):r>=a.length?(o=new np(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Xy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,qy=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Yy=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],$y=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],ip=new Ee,Ha=new F,du=new F;function Zy(n,t,e){let i=new rs,s=new dt,r=new dt,a=new De,o=new dl,l=new pl,c={},h=e.maxTextureSize,f={[us]:cn,[cn]:us,[Kn]:Kn},u=new wi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new dt},radius:{value:4}},vertexShader:Xy,fragmentShader:qy}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let _=new _n;_.setAttribute("position",new oi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new rn(_,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Da;let g=this.type;this.render=function(b,m,y){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;this.type===El&&(Kt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Da);let R=n.getRenderTarget(),C=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),U=n.state;U.setBlending(Ns),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let P=g!==this.type;P&&m.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(z=>z.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,z=b.length;O<z;O++){let Y=b[O],W=Y.shadow;if(W===void 0){Kt("WebGLShadowMap:",Y,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let tt=W.getFrameExtents();s.multiply(tt),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/tt.x),s.x=r.x*tt.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/tt.y),s.y=r.y*tt.y,W.mapSize.y=r.y));let Z=n.state.buffers.depth.getReversed();if(W.camera._reversedDepth=Z,W.map===null||P===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===Ir){if(Y.isPointLight){Kt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new Un(s.x,s.y,{format:ds,type:ci,minFilter:Sn,magFilter:Sn,generateMipmaps:!1}),W.map.texture.name=Y.name+".shadowMap",W.map.depthTexture=new Hi(s.x,s.y,Bn),W.map.depthTexture.name=Y.name+".shadowMapDepth",W.map.depthTexture.format=vi,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Xe,W.map.depthTexture.magFilter=Xe}else Y.isPointLight?(W.map=new Xa(s.x),W.map.depthTexture=new pa(s.x,li)):(W.map=new Un(s.x,s.y),W.map.depthTexture=new Hi(s.x,s.y,li)),W.map.depthTexture.name=Y.name+".shadowMap",W.map.depthTexture.format=vi,this.type===Da?(W.map.depthTexture.compareFunction=Z?nu:eu,W.map.depthTexture.minFilter=Sn,W.map.depthTexture.magFilter=Sn):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Xe,W.map.depthTexture.magFilter=Xe);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==s.x||W.map.height!==s.y)&&W.map.setSize(s.x,s.y);let it=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();Y.isPointLight!==!0&&W.updateMatrices(Y,y);let gt=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:y.layers;for(let It=0;It<it;It++){let ee=W.getCamera(It);if(Y.isPointLight){let Q=W.camera,Et=W.matrix,Lt=Y.distance||Q.far;Lt!==Q.far&&(Q.far=Lt,Q.updateProjectionMatrix()),Ha.setFromMatrixPosition(Y.matrixWorld),Q.position.copy(Ha),du.copy(Q.position),du.add(Yy[It]),Q.up.copy($y[It]),Q.lookAt(du),Q.updateMatrixWorld(),Et.makeTranslation(-Ha.x,-Ha.y,-Ha.z),ip.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),W._frustum.setFromProjectionMatrix(ip,Q.coordinateSystem,Q.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)n.setRenderTarget(W.map,It),n.clear();else{It===0&&(n.setRenderTarget(W.map),n.clear());let Q=W.getViewport(It);a.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),U.viewport(a)}i=W.getFrustum(It),w(m,y,ee,Y,gt,this.type)}W.isPointLightShadow!==!0&&this.type===Ir&&S(W,y),W.needsUpdate=!1}g=this.type,p.needsUpdate=!1,n.setRenderTarget(R,C,D)};function S(b,m){let y=t.update(x);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null?b.mapPass=new Un(s.x,s.y,{format:ds,type:ci}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(m,null,y,u,x,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(m,null,y,d,x,null)}function T(b,m,y,R){let C=null,D=y.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(D!==void 0)C=D;else if(C=y.isPointLight===!0?l:o,n.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let U=C.uuid,P=m.uuid,O=c[U];O===void 0&&(O={},c[U]=O);let z=O[P];z===void 0&&(z=C.clone(),O[P]=z,m.addEventListener("dispose",A)),C=z}if(C.visible=m.visible,C.wireframe=m.wireframe,R===Ir?C.side=m.shadowSide!==null?m.shadowSide:m.side:C.side=m.shadowSide!==null?m.shadowSide:f[m.side],C.alphaMap=m.alphaMap,C.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,C.map=m.map,C.clipShadows=m.clipShadows,C.clippingPlanes=m.clippingPlanes,C.clipIntersection=m.clipIntersection,C.displacementMap=m.displacementMap,C.displacementScale=m.displacementScale,C.displacementBias=m.displacementBias,C.wireframeLinewidth=m.wireframeLinewidth,C.linewidth=m.linewidth,y.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let U=n.properties.get(C);U.light=y}return C}function w(b,m,y,R,C,D){if(b.visible===!1)return;if(b.layers.test(C)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&D===Ir)&&(!b.frustumCulled||b.intersectsFrustum(i))){b.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,b.matrixWorld);let O=t.update(b),z=b.material;if(Array.isArray(z)){let Y=O.groups;for(let W=0,tt=Y.length;W<tt;W++){let Z=Y[W],it=z[Z.materialIndex];if(it&&it.visible){let gt=T(b,it,R,D);b.onBeforeShadow(n,b,m,y,O,gt,Z),n.renderBufferDirect(y,null,O,gt,b,Z),b.onAfterShadow(n,b,m,y,O,gt,Z)}}}else if(z.visible){let Y=T(b,z,R,D);b.onBeforeShadow(n,b,m,y,O,Y,null),n.renderBufferDirect(y,null,O,Y,b,null),b.onAfterShadow(n,b,m,y,O,Y,null)}}let P=b.children;for(let O=0,z=P.length;O<z;O++)w(P[O],m,y,R,C,D)}function A(b){b.target.removeEventListener("dispose",A);for(let y in c){let R=c[y],C=b.target.uuid;C in R&&(R[C].dispose(),delete R[C])}}}function Jy(n,t){function e(){let I=!1,K=new De,at=null,lt=new De(0,0,0,0);return{setMask:function(Tt){at!==Tt&&!I&&(n.colorMask(Tt,Tt,Tt,Tt),at=Tt)},setLocked:function(Tt){I=Tt},setClear:function(Tt,vt,Yt,st,$t){$t===!0&&(Tt*=st,vt*=st,Yt*=st),K.set(Tt,vt,Yt,st),lt.equals(K)===!1&&(n.clearColor(Tt,vt,Yt,st),lt.copy(K))},reset:function(){I=!1,at=null,lt.set(-1,0,0,0)}}}function i(){let I=!1,K=!1,at=null,lt=null,Tt=null;return{setReversed:function(vt){if(K!==vt){let Yt=t.get("EXT_clip_control");vt?Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.ZERO_TO_ONE_EXT):Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.NEGATIVE_ONE_TO_ONE_EXT),K=vt;let st=Tt;Tt=null,this.setClear(st)}},getReversed:function(){return K},setTest:function(vt){vt?mt(n.DEPTH_TEST):Nt(n.DEPTH_TEST)},setMask:function(vt){at!==vt&&!I&&(n.depthMask(vt),at=vt)},setFunc:function(vt){if(K&&(vt=Cd[vt]),lt!==vt){switch(vt){case Xo:n.depthFunc(n.NEVER);break;case qo:n.depthFunc(n.ALWAYS);break;case Yo:n.depthFunc(n.LESS);break;case mr:n.depthFunc(n.LEQUAL);break;case $o:n.depthFunc(n.EQUAL);break;case Zo:n.depthFunc(n.GEQUAL);break;case Jo:n.depthFunc(n.GREATER);break;case Ko:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}lt=vt}},setLocked:function(vt){I=vt},setClear:function(vt){Tt!==vt&&(Tt=vt,K&&(vt=1-vt),n.clearDepth(vt))},reset:function(){I=!1,at=null,lt=null,Tt=null,K=!1}}}function s(){let I=!1,K=null,at=null,lt=null,Tt=null,vt=null,Yt=null,st=null,$t=null;return{setTest:function(Ot){I||(Ot?mt(n.STENCIL_TEST):Nt(n.STENCIL_TEST))},setMask:function(Ot){K!==Ot&&!I&&(n.stencilMask(Ot),K=Ot)},setFunc:function(Ot,At,te){(at!==Ot||lt!==At||Tt!==te)&&(n.stencilFunc(Ot,At,te),at=Ot,lt=At,Tt=te)},setOp:function(Ot,At,te){(vt!==Ot||Yt!==At||st!==te)&&(n.stencilOp(Ot,At,te),vt=Ot,Yt=At,st=te)},setLocked:function(Ot){I=Ot},setClear:function(Ot){$t!==Ot&&(n.clearStencil(Ot),$t=Ot)},reset:function(){I=!1,K=null,at=null,lt=null,Tt=null,vt=null,Yt=null,st=null,$t=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,_=[],x=null,p=!1,g=null,S=null,T=null,w=null,A=null,b=null,m=null,y=new re(0,0,0),R=0,C=!1,D=null,U=null,P=null,O=null,z=null,Y=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,tt=0,Z=n.getParameter(n.VERSION);Z.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(Z)[1]),W=tt>=1):Z.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),W=tt>=2);let it=null,gt={},It=n.getParameter(n.SCISSOR_BOX),ee=n.getParameter(n.VIEWPORT),Q=new De().fromArray(It),Et=new De().fromArray(ee);function Lt(I,K,at,lt){let Tt=new Uint8Array(4),vt=n.createTexture();n.bindTexture(I,vt),n.texParameteri(I,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(I,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Yt=0;Yt<at;Yt++)I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY?n.texImage3D(K,0,n.RGBA,1,1,lt,0,n.RGBA,n.UNSIGNED_BYTE,Tt):n.texImage2D(K+Yt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Tt);return vt}let Gt={};Gt[n.TEXTURE_2D]=Lt(n.TEXTURE_2D,n.TEXTURE_2D,1),Gt[n.TEXTURE_CUBE_MAP]=Lt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Gt[n.TEXTURE_2D_ARRAY]=Lt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Gt[n.TEXTURE_3D]=Lt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),mt(n.DEPTH_TEST),a.setFunc(mr),xt(!1),qt(Nh),mt(n.CULL_FACE),ut(Ns);function mt(I){h[I]!==!0&&(n.enable(I),h[I]=!0)}function Nt(I){h[I]!==!1&&(n.disable(I),h[I]=!1)}function me(I,K){return I===n.FRAMEBUFFER?u[n.DRAW_FRAMEBUFFER]===K&&u[n.READ_FRAMEBUFFER]===K?!1:(n.bindFramebuffer(n.FRAMEBUFFER,K),u[n.DRAW_FRAMEBUFFER]=K,u[n.READ_FRAMEBUFFER]=K,!0):u[I]===K?!1:(n.bindFramebuffer(I,K),u[I]=K,!0)}function Wt(I){return I===n.FRAMEBUFFER&&(I=n.DRAW_FRAMEBUFFER),u[I]||null}function se(I,K){let at=_,lt=!1;if(I){at=d.get(K),at===void 0&&(at=[],d.set(K,at));let Tt=I.textures;if(at.length!==Tt.length||at[0]!==n.COLOR_ATTACHMENT0){for(let vt=0,Yt=Tt.length;vt<Yt;vt++)at[vt]=n.COLOR_ATTACHMENT0+vt;at.length=Tt.length,lt=!0}}else at[0]!==n.BACK&&(at[0]=n.BACK,lt=!0);lt&&n.drawBuffers(at)}function de(I){return x!==I?(n.useProgram(I),x=I,!0):!1}let et={[Us]:n.FUNC_ADD,[Jf]:n.FUNC_SUBTRACT,[Kf]:n.FUNC_REVERSE_SUBTRACT};et[Qf]=n.MIN,et[jf]=n.MAX;let ct={[td]:n.ZERO,[ed]:n.ONE,[nd]:n.SRC_COLOR,[Bh]:n.SRC_ALPHA,[ld]:n.SRC_ALPHA_SATURATE,[ad]:n.DST_COLOR,[sd]:n.DST_ALPHA,[id]:n.ONE_MINUS_SRC_COLOR,[kh]:n.ONE_MINUS_SRC_ALPHA,[od]:n.ONE_MINUS_DST_COLOR,[rd]:n.ONE_MINUS_DST_ALPHA,[cd]:n.CONSTANT_COLOR,[hd]:n.ONE_MINUS_CONSTANT_COLOR,[ud]:n.CONSTANT_ALPHA,[fd]:n.ONE_MINUS_CONSTANT_ALPHA};function ut(I,K,at,lt,Tt,vt,Yt,st,$t,Ot){if(I===Ns){p===!0&&(Nt(n.BLEND),p=!1);return}if(p===!1&&(mt(n.BLEND),p=!0),I!==Zf){if(I!==g||Ot!==C){if((S!==Us||A!==Us)&&(n.blendEquation(n.FUNC_ADD),S=Us,A=Us),Ot)switch(I){case Pr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Uh:n.blendFunc(n.ONE,n.ONE);break;case Fh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Oh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Zt("WebGLState: Invalid blending: ",I);break}else switch(I){case Pr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Uh:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Fh:Zt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Oh:Zt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Zt("WebGLState: Invalid blending: ",I);break}T=null,w=null,b=null,m=null,y.set(0,0,0),R=0,g=I,C=Ot}return}Tt=Tt||K,vt=vt||at,Yt=Yt||lt,(K!==S||Tt!==A)&&(n.blendEquationSeparate(et[K],et[Tt]),S=K,A=Tt),(at!==T||lt!==w||vt!==b||Yt!==m)&&(n.blendFuncSeparate(ct[at],ct[lt],ct[vt],ct[Yt]),T=at,w=lt,b=vt,m=Yt),(st.equals(y)===!1||$t!==R)&&(n.blendColor(st.r,st.g,st.b,$t),y.copy(st),R=$t),g=I,C=!1}function Pt(I,K){I.side===Kn?Nt(n.CULL_FACE):mt(n.CULL_FACE);let at=I.side===cn;K&&(at=!at),xt(at),I.blending===Pr&&I.transparent===!1?ut(Ns):ut(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let lt=I.stencilWrite;o.setTest(lt),lt&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),ce(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?mt(n.SAMPLE_ALPHA_TO_COVERAGE):Nt(n.SAMPLE_ALPHA_TO_COVERAGE)}function xt(I){D!==I&&(I?n.frontFace(n.CW):n.frontFace(n.CCW),D=I)}function qt(I){I!==Yf?(mt(n.CULL_FACE),I!==U&&(I===Nh?n.cullFace(n.BACK):I===$f?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Nt(n.CULL_FACE),U=I}function zt(I){I!==P&&(W&&n.lineWidth(I),P=I)}function ce(I,K,at){I?(mt(n.POLYGON_OFFSET_FILL),(O!==K||z!==at)&&(O=K,z=at,a.getReversed()&&(K=-K,at=-at),n.polygonOffset(K,at))):Nt(n.POLYGON_OFFSET_FILL)}function he(I){I?mt(n.SCISSOR_TEST):Nt(n.SCISSOR_TEST)}function ae(I){I===void 0&&(I=n.TEXTURE0+Y-1),it!==I&&(n.activeTexture(I),it=I)}function N(I,K,at){at===void 0&&(it===null?at=n.TEXTURE0+Y-1:at=it);let lt=gt[at];lt===void 0&&(lt={type:void 0,texture:void 0},gt[at]=lt),(lt.type!==I||lt.texture!==K)&&(it!==at&&(n.activeTexture(at),it=at),n.bindTexture(I,K||Gt[I]),lt.type=I,lt.texture=K)}function Ve(){let I=gt[it];I!==void 0&&I.type!==void 0&&(n.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function oe(){try{n.compressedTexImage2D(...arguments)}catch(I){Zt("WebGLState:",I)}}function Te(){try{n.compressedTexImage3D(...arguments)}catch(I){Zt("WebGLState:",I)}}function ft(){try{n.texSubImage2D(...arguments)}catch(I){Zt("WebGLState:",I)}}function Ae(){try{n.texSubImage3D(...arguments)}catch(I){Zt("WebGLState:",I)}}function Bt(){try{n.compressedTexSubImage2D(...arguments)}catch(I){Zt("WebGLState:",I)}}function Jt(){try{n.compressedTexSubImage3D(...arguments)}catch(I){Zt("WebGLState:",I)}}function E(){try{n.texStorage2D(...arguments)}catch(I){Zt("WebGLState:",I)}}function v(){try{n.texStorage3D(...arguments)}catch(I){Zt("WebGLState:",I)}}function V(){try{n.texImage2D(...arguments)}catch(I){Zt("WebGLState:",I)}}function ot(){try{n.texImage3D(...arguments)}catch(I){Zt("WebGLState:",I)}}function nt(I){return f[I]!==void 0?f[I]:n.getParameter(I)}function _t(I,K){f[I]!==K&&(n.pixelStorei(I,K),f[I]=K)}function St(I){Q.equals(I)===!1&&(n.scissor(I.x,I.y,I.z,I.w),Q.copy(I))}function j(I){Et.equals(I)===!1&&(n.viewport(I.x,I.y,I.z,I.w),Et.copy(I))}function $(I,K){let at=c.get(K);at===void 0&&(at=new WeakMap,c.set(K,at));let lt=at.get(I);lt===void 0&&(lt=n.getUniformBlockIndex(K,I.name),n.uniformBlockBinding(K,lt,lt),at.set(I,lt))}function yt(I,K,at){let Tt=c.get(K).get(I);l[Tt]!==at&&(n.bindBufferBase(n.UNIFORM_BUFFER,Tt,at),l[Tt]=at)}function Dt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},f={},it=null,gt={},u={},l={},d=new WeakMap,_=[],x=null,p=!1,g=null,S=null,T=null,w=null,A=null,b=null,m=null,y=new re(0,0,0),R=0,C=!1,D=null,U=null,P=null,O=null,z=null,Q.set(0,0,n.canvas.width,n.canvas.height),Et.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:mt,disable:Nt,bindFramebuffer:me,getBoundFramebuffer:Wt,drawBuffers:se,useProgram:de,setBlending:ut,setMaterial:Pt,setFlipSided:xt,setCullFace:qt,setLineWidth:zt,setPolygonOffset:ce,setScissorTest:he,activeTexture:ae,bindTexture:N,unbindTexture:Ve,compressedTexImage2D:oe,compressedTexImage3D:Te,texImage2D:V,texImage3D:ot,pixelStorei:_t,getParameter:nt,updateUBOMapping:$,uniformBlockBinding:yt,texStorage2D:E,texStorage3D:v,texSubImage2D:ft,texSubImage3D:Ae,compressedTexSubImage2D:Bt,compressedTexSubImage3D:Jt,scissor:St,viewport:j,reset:Dt}}function Ky(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new dt,h=new WeakMap,f=new Set,u,d=new WeakMap,_=new Set,x=new FinalizationRegistry(E=>_.delete(E)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,v){return p?new OffscreenCanvas(E,v):sa("canvas")}function S(E,v,V){let ot=1,nt=Jt(E);if((nt.width>V||nt.height>V)&&(ot=V/Math.max(nt.width,nt.height)),ot<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let _t=Math.floor(ot*nt.width),St=Math.floor(ot*nt.height);u===void 0&&(u=g(_t,St));let j=v?g(_t,St):u;return j.width=_t,j.height=St,j.getContext("2d").drawImage(E,0,0,_t,St),Kt("WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+_t+"x"+St+")."),j}else return"data"in E&&Kt("WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),E;return E}function T(E){return E.type===Bn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:E.generateMipmaps}function w(E){n.generateMipmap(E)}function A(E){return E.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?n.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(E,v,V,ot,nt,_t=!1){if(E!==null){if(n[E]!==void 0)return n[E];Kt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let St;ot&&(St=t.get("EXT_texture_norm16"),St||Kt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=v;if(v===n.RED&&(V===n.FLOAT&&(j=n.R32F),V===n.HALF_FLOAT&&(j=n.R16F),V===n.UNSIGNED_BYTE&&(j=n.R8),V===n.UNSIGNED_SHORT&&St&&(j=St.R16_EXT),V===n.SHORT&&St&&(j=St.R16_SNORM_EXT)),v===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(j=n.R8UI),V===n.UNSIGNED_SHORT&&(j=n.R16UI),V===n.UNSIGNED_INT&&(j=n.R32UI),V===n.BYTE&&(j=n.R8I),V===n.SHORT&&(j=n.R16I),V===n.INT&&(j=n.R32I)),v===n.RG&&(V===n.FLOAT&&(j=n.RG32F),V===n.HALF_FLOAT&&(j=n.RG16F),V===n.UNSIGNED_BYTE&&(j=n.RG8),V===n.UNSIGNED_SHORT&&St&&(j=St.RG16_EXT),V===n.SHORT&&St&&(j=St.RG16_SNORM_EXT)),v===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(j=n.RG8UI),V===n.UNSIGNED_SHORT&&(j=n.RG16UI),V===n.UNSIGNED_INT&&(j=n.RG32UI),V===n.BYTE&&(j=n.RG8I),V===n.SHORT&&(j=n.RG16I),V===n.INT&&(j=n.RG32I)),v===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&(j=n.RGB8UI),V===n.UNSIGNED_SHORT&&(j=n.RGB16UI),V===n.UNSIGNED_INT&&(j=n.RGB32UI),V===n.BYTE&&(j=n.RGB8I),V===n.SHORT&&(j=n.RGB16I),V===n.INT&&(j=n.RGB32I)),v===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),V===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),V===n.UNSIGNED_INT&&(j=n.RGBA32UI),V===n.BYTE&&(j=n.RGBA8I),V===n.SHORT&&(j=n.RGBA16I),V===n.INT&&(j=n.RGBA32I)),v===n.RGB&&(V===n.UNSIGNED_SHORT&&St&&(j=St.RGB16_EXT),V===n.SHORT&&St&&(j=St.RGB16_SNORM_EXT),V===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),V===n.UNSIGNED_INT_10F_11F_11F_REV&&(j=n.R11F_G11F_B10F)),v===n.RGBA){let $=_t?ia:_e.getTransfer(nt);V===n.FLOAT&&(j=n.RGBA32F),V===n.HALF_FLOAT&&(j=n.RGBA16F),V===n.UNSIGNED_BYTE&&(j=$===we?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT&&St&&(j=St.RGBA16_EXT),V===n.SHORT&&St&&(j=St.RGBA16_SNORM_EXT),V===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function m(E,v){let V;return E?v===null||v===li||v===Os?V=n.DEPTH24_STENCIL8:v===Bn?V=n.DEPTH32F_STENCIL8:v===Lr&&(V=n.DEPTH24_STENCIL8,Kt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===li||v===Os?V=n.DEPTH_COMPONENT24:v===Bn?V=n.DEPTH_COMPONENT32F:v===Lr&&(V=n.DEPTH_COMPONENT16),V}function y(E,v){return T(E)===!0||E.isFramebufferTexture&&E.minFilter!==Xe&&E.minFilter!==Sn?Math.log2(Math.max(v.width,v.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?v.mipmaps.length:1}function R(E){let v=new WeakRef(E);i.get(E).__ref=v,_.add(v),x.register(E,v,v)}function C(E){let v=i.get(E).__ref;v!==void 0&&(_.delete(v),x.unregister(v))}function D(E){P(E.target)}function U(E){O(E.target)}function P(E){E.removeEventListener("dispose",D),C(E),Y(E),E.isVideoTexture&&h.delete(E),E.isHTMLTexture&&f.delete(E)}function O(E){E.removeEventListener("dispose",U),C(E),tt(E)}function z(){for(let E of _){let v=E.deref();v!==void 0&&(v.isRenderTarget===!0?O(v):P(v))}_.clear(),f.clear()}function Y(E){let v=i.get(E);if(v.__webglInit===void 0)return;let V=E.source,ot=d.get(V);if(ot){let nt=ot[v.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&W(E),Object.keys(ot).length===0&&d.delete(V)}i.remove(E)}function W(E){let v=i.get(E);n.deleteTexture(v.__webglTexture);let V=E.source,ot=d.get(V);delete ot[v.__cacheKey],a.memory.textures--}function tt(E){let v=i.get(E);v.__depthDisposeCallback&&v.__depthDisposeCallback();let V=E.depthTexture;if(V&&V.renderTarget===E&&P(V),E.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(v.__webglFramebuffer[nt]))for(let _t=0;_t<v.__webglFramebuffer[nt].length;_t++)n.deleteFramebuffer(v.__webglFramebuffer[nt][_t]);else n.deleteFramebuffer(v.__webglFramebuffer[nt]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[nt])}else{if(Array.isArray(v.__webglFramebuffer))for(let nt=0;nt<v.__webglFramebuffer.length;nt++)n.deleteFramebuffer(v.__webglFramebuffer[nt]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let nt=0;nt<v.__webglColorRenderbuffer.length;nt++)v.__webglColorRenderbuffer[nt]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[nt]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let ot=E.textures;for(let nt=0,_t=ot.length;nt<_t;nt++){let St=i.get(ot[nt]);St.__webglTexture&&(n.deleteTexture(St.__webglTexture),a.memory.textures--),i.remove(ot[nt])}i.remove(E)}let Z=0;function it(){Z=0}function gt(){return Z}function It(E){Z=E}function ee(){let E=Z;return E>=s.maxTextures&&Kt("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),Z+=1,E}function Q(E){let v=[];return v.push(E.wrapS),v.push(E.wrapT),v.push(E.wrapR||0),v.push(E.magFilter),v.push(E.minFilter),v.push(E.anisotropy),v.push(E.internalFormat),v.push(E.format),v.push(E.type),v.push(E.generateMipmaps),v.push(E.mipmapsAutoUpdate),v.push(E.premultiplyAlpha),v.push(E.flipY),v.push(E.unpackAlignment),v.push(E.colorSpace),v.join()}function Et(E,v){let V=i.get(E);if(E.isVideoTexture&&Ae(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&V.__version!==E.version){let ot=E.image;if(ot===null)Kt("WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)Kt("WebGLRenderer: Texture marked for update but image is incomplete");else{ut(V,E,v);return}}else E.isExternalTexture&&(V.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+v)}function Lt(E,v){let V=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&V.__version!==E.version){ut(V,E,v);return}else E.isExternalTexture&&(V.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+v)}function Gt(E,v){let V=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&V.__version!==E.version){ut(V,E,v);return}e.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+v)}function mt(E,v){let V=i.get(E);if(E.version>0&&V.__version!==E.version){Pt(V,E,v);return}e.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+v)}let Nt={[Qo]:n.REPEAT,[xi]:n.CLAMP_TO_EDGE,[jo]:n.MIRRORED_REPEAT},me={[Xe]:n.NEAREST,[Cl]:n.NEAREST_MIPMAP_NEAREST,[$h]:n.NEAREST_MIPMAP_LINEAR,[Sn]:n.LINEAR,[md]:n.LINEAR_MIPMAP_NEAREST,[Fs]:n.LINEAR_MIPMAP_LINEAR},Wt={[yd]:n.NEVER,[iu]:n.ALWAYS,[vd]:n.LESS,[eu]:n.LEQUAL,[Md]:n.EQUAL,[nu]:n.GEQUAL,[Sd]:n.GREATER,[bd]:n.NOTEQUAL};function se(E,v){let V=v.magFilter,ot=v.minFilter;if(v.type===Bn&&v.format!==vi&&v.format!==Ai&&t.has("OES_texture_float_linear")===!1&&((V!==Xe||ot!==Xe&&ot!==Cl)&&$n("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),V=Xe,ot=ot!==Xe&&ot!==Sn&&v.mipmaps.length>0?Cl:Xe),n.texParameteri(E,n.TEXTURE_WRAP_S,Nt[v.wrapS]),n.texParameteri(E,n.TEXTURE_WRAP_T,Nt[v.wrapT]),(E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY)&&n.texParameteri(E,n.TEXTURE_WRAP_R,Nt[v.wrapR]),n.texParameteri(E,n.TEXTURE_MAG_FILTER,me[V]),n.texParameteri(E,n.TEXTURE_MIN_FILTER,me[ot]),v.compareFunction&&(n.texParameteri(E,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(E,n.TEXTURE_COMPARE_FUNC,Wt[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Xe||v.minFilter!==$h&&v.minFilter!==Fs||v.type===Bn&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){let nt=t.get("EXT_texture_filter_anisotropic");n.texParameterf(E,nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function de(E,v){let V=!1;E.__webglInit===void 0&&(E.__webglInit=!0,v.addEventListener("dispose",D),R(v));let ot=v.source,nt=d.get(ot);nt===void 0&&(nt={},d.set(ot,nt));let _t=Q(v);if(_t!==E.__cacheKey){nt[_t]===void 0&&(nt[_t]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,V=!0),nt[_t].usedTimes++;let St=nt[E.__cacheKey];St!==void 0&&(nt[E.__cacheKey].usedTimes--,St.usedTimes===0&&W(v)),E.__cacheKey=_t,E.__webglTexture=nt[_t].texture}return V}function et(E,v,V){return Math.floor(Math.floor(E/V)/v)}function ct(E,v,V,ot){let _t=E.updateRanges;if(_t.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,v.width,v.height,V,ot,v.data);else{_t.sort((Dt,I)=>Dt.start-I.start);let St=0;for(let Dt=1;Dt<_t.length;Dt++){let I=_t[St],K=_t[Dt],at=I.start+I.count,lt=et(K.start,v.width,4),Tt=et(I.start,v.width,4);K.start<=at+1&&lt===Tt&&et(K.start+K.count-1,v.width,4)===lt?I.count=Math.max(I.count,K.start+K.count-I.start):(++St,_t[St]=K)}_t.length=St+1;let j=e.getParameter(n.UNPACK_ROW_LENGTH),$=e.getParameter(n.UNPACK_SKIP_PIXELS),yt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,v.width);for(let Dt=0,I=_t.length;Dt<I;Dt++){let K=_t[Dt],at=Math.floor(K.start/4),lt=Math.ceil(K.count/4),Tt=at%v.width,vt=Math.floor(at/v.width),Yt=lt,st=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,Tt),e.pixelStorei(n.UNPACK_SKIP_ROWS,vt),e.texSubImage2D(n.TEXTURE_2D,0,Tt,vt,Yt,st,V,ot,v.data)}E.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,j),e.pixelStorei(n.UNPACK_SKIP_PIXELS,$),e.pixelStorei(n.UNPACK_SKIP_ROWS,yt)}}function ut(E,v,V){let ot=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(ot=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(ot=n.TEXTURE_3D);let nt=de(E,v),_t=v.source;e.bindTexture(ot,E.__webglTexture,n.TEXTURE0+V);let St=i.get(_t);if(_t.version!==St.__version||nt===!0){if(e.activeTexture(n.TEXTURE0+V),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let st=_e.getPrimaries(_e.workingColorSpace),$t=v.colorSpace===qi?null:_e.getPrimaries(v.colorSpace),Ot=v.colorSpace===qi||st===$t?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot)}e.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment);let $=S(v.image,!1,s.maxTextureSize);$=Bt(v,$);let yt=r.convert(v.format,v.colorSpace),Dt=r.convert(v.type),I=b(v.internalFormat,yt,Dt,v.normalized,v.colorSpace,v.isVideoTexture);se(ot,v);let K,at=v.mipmaps,lt=v.isVideoTexture!==!0,Tt=St.__version===void 0||nt===!0,vt=_t.dataReady,Yt=y(v,$);if(v.isDepthTexture)I=m(v.format===Ai,v.type),Tt&&(lt?e.texStorage2D(n.TEXTURE_2D,1,I,$.width,$.height):e.texImage2D(n.TEXTURE_2D,0,I,$.width,$.height,0,yt,Dt,null));else if(v.isDataTexture)if(at.length>0){lt&&Tt&&e.texStorage2D(n.TEXTURE_2D,Yt,I,at[0].width,at[0].height);for(let st=0,$t=at.length;st<$t;st++)K=at[st],lt?vt&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,K.width,K.height,yt,Dt,K.data):e.texImage2D(n.TEXTURE_2D,st,I,K.width,K.height,0,yt,Dt,K.data);v.generateMipmaps=!1}else lt?(Tt&&e.texStorage2D(n.TEXTURE_2D,Yt,I,$.width,$.height),vt&&ct(v,$,yt,Dt)):e.texImage2D(n.TEXTURE_2D,0,I,$.width,$.height,0,yt,Dt,$.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){lt&&Tt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Yt,I,at[0].width,at[0].height,$.depth);for(let st=0,$t=at.length;st<$t;st++)if(K=at[st],v.format!==hi)if(yt!==null)if(lt){if(vt)if(v.layerUpdates.size>0){let Ot=uu(K.width,K.height,v.format,v.type);for(let At of v.layerUpdates){let te=K.data.subarray(At*Ot/K.data.BYTES_PER_ELEMENT,(At+1)*Ot/K.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,At,K.width,K.height,1,yt,te)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,0,K.width,K.height,$.depth,yt,K.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,st,I,K.width,K.height,$.depth,0,K.data,0,0);else Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else lt?vt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,0,K.width,K.height,$.depth,yt,Dt,K.data):e.texImage3D(n.TEXTURE_2D_ARRAY,st,I,K.width,K.height,$.depth,0,yt,Dt,K.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{lt&&Tt&&e.texStorage2D(n.TEXTURE_2D,Yt,I,at[0].width,at[0].height);for(let st=0,$t=at.length;st<$t;st++)K=at[st],v.format!==hi?yt!==null?lt?vt&&e.compressedTexSubImage2D(n.TEXTURE_2D,st,0,0,K.width,K.height,yt,K.data):e.compressedTexImage2D(n.TEXTURE_2D,st,I,K.width,K.height,0,K.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):lt?vt&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,K.width,K.height,yt,Dt,K.data):e.texImage2D(n.TEXTURE_2D,st,I,K.width,K.height,0,yt,Dt,K.data)}else if(v.isDataArrayTexture)if(lt){if(Tt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Yt,I,$.width,$.height,$.depth),vt)if(v.layerUpdates.size>0){let st=uu($.width,$.height,v.format,v.type);for(let $t of v.layerUpdates){let Ot=$.data.subarray($t*st/$.data.BYTES_PER_ELEMENT,($t+1)*st/$.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,$t,$.width,$.height,1,yt,Dt,Ot)}v.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,yt,Dt,$.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,I,$.width,$.height,$.depth,0,yt,Dt,$.data);else if(v.isData3DTexture)lt?(Tt&&e.texStorage3D(n.TEXTURE_3D,Yt,I,$.width,$.height,$.depth),vt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,yt,Dt,$.data)):e.texImage3D(n.TEXTURE_3D,0,I,$.width,$.height,$.depth,0,yt,Dt,$.data);else if(v.isFramebufferTexture){if(Tt)if(lt)e.texStorage2D(n.TEXTURE_2D,Yt,I,$.width,$.height);else{let st=$.width,$t=$.height;for(let Ot=0;Ot<Yt;Ot++)e.texImage2D(n.TEXTURE_2D,Ot,I,st,$t,0,yt,Dt,null),st>>=1,$t>>=1}}else if(v.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let st=n.canvas;if(st.getAttribute("content")!=="drawable"&&st.setAttribute("content","drawable"),$.hasAttribute("drawable")||$.setAttribute("drawable",""),$.parentNode!==st){st.appendChild($),f.add(v),st.onpaint=te=>{let Ie=te.changedElements;for(let en of f)Ie.includes(en.image)&&(en.needsUpdate=!0)},st.requestPaint();return}let $t;try{$t=st.getElementImageDefaultSize($)}catch(te){if(te.name!=="InvalidStateError")throw te;st.requestPaint();return}let Ot=Math.ceil($t.width),At=Math.ceil($t.height);if(Ot===0||At===0)return;(Tt||E.__width!==Ot||E.__height!==At)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Ot,At,0,n.RGBA,n.UNSIGNED_BYTE,null),E.__width=Ot,E.__height=At),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,$,{width:Ot,height:At}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(at.length>0){if(lt&&Tt){let st=Jt(at[0]);e.texStorage2D(n.TEXTURE_2D,Yt,I,st.width,st.height)}for(let st=0,$t=at.length;st<$t;st++)K=at[st],lt?vt&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,yt,Dt,K):e.texImage2D(n.TEXTURE_2D,st,I,yt,Dt,K);v.generateMipmaps=!1}else if(lt){if(Tt){let st=Jt($);e.texStorage2D(n.TEXTURE_2D,Yt,I,st.width,st.height)}vt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,yt,Dt,$)}else e.texImage2D(n.TEXTURE_2D,0,I,yt,Dt,$);T(v)&&v.mipmapsAutoUpdate===!0&&w(ot),St.__version=_t.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function Pt(E,v,V){if(v.image.length!==6)return;let ot=de(E,v),nt=v.source;e.bindTexture(n.TEXTURE_CUBE_MAP,E.__webglTexture,n.TEXTURE0+V);let _t=i.get(nt);if(nt.version!==_t.__version||ot===!0){e.activeTexture(n.TEXTURE0+V);let St=_e.getPrimaries(_e.workingColorSpace),j=v.colorSpace===qi?null:_e.getPrimaries(v.colorSpace),$=v.colorSpace===qi||St===j?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let yt=v.isCompressedTexture||v.image[0].isCompressedTexture,Dt=v.image[0]&&v.image[0].isDataTexture,I=[];for(let At=0;At<6;At++)!yt&&!Dt?I[At]=S(v.image[At],!0,s.maxCubemapSize):I[At]=Dt?v.image[At].image:v.image[At],I[At]=Bt(v,I[At]);let K=I[0],at=r.convert(v.format,v.colorSpace),lt=r.convert(v.type),Tt=b(v.internalFormat,at,lt,v.normalized,v.colorSpace),vt=v.isVideoTexture!==!0,Yt=_t.__version===void 0||ot===!0,st=nt.dataReady,$t=y(v,K);se(n.TEXTURE_CUBE_MAP,v);let Ot;if(v.isDepthTexture){if(Tt=m(v.format===Ai,v.type),Yt)if(vt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,Tt,K.width,K.height);else for(let At=0;At<6;At++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,Tt,K.width,K.height,0,at,lt,null)}else if(yt){vt&&Yt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,$t,Tt,K.width,K.height);for(let At=0;At<6;At++){Ot=I[At].mipmaps;for(let te=0;te<Ot.length;te++){let Ie=Ot[te];v.format!==hi?at!==null?vt?st&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,te,0,0,Ie.width,Ie.height,at,Ie.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,te,Tt,Ie.width,Ie.height,0,Ie.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):vt?st&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,te,0,0,Ie.width,Ie.height,at,lt,Ie.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,te,Tt,Ie.width,Ie.height,0,at,lt,Ie.data)}}}else{if(Ot=v.mipmaps,vt&&Yt){Ot.length>0&&$t++;let At=Jt(I[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,$t,Tt,At.width,At.height)}for(let At=0;At<6;At++)if(Dt){vt?st&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,I[At].width,I[At].height,at,lt,I[At].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,Tt,I[At].width,I[At].height,0,at,lt,I[At].data);for(let te=0;te<Ot.length;te++){let en=Ot[te].image[At].image;vt?st&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,te+1,0,0,en.width,en.height,at,lt,en.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,te+1,Tt,en.width,en.height,0,at,lt,en.data)}}else{vt?st&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,at,lt,I[At]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,Tt,at,lt,I[At]);for(let te=0;te<Ot.length;te++){let Ie=Ot[te];vt?st&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,te+1,0,0,at,lt,Ie.image[At]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,te+1,Tt,at,lt,Ie.image[At])}}}T(v)&&v.mipmapsAutoUpdate===!0&&w(n.TEXTURE_CUBE_MAP),_t.__version=nt.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function xt(E,v,V,ot,nt,_t){let St=r.convert(V.format,V.colorSpace),j=r.convert(V.type),$=b(V.internalFormat,St,j,V.normalized,V.colorSpace),yt=i.get(v),Dt=i.get(V);if(Dt.__renderTarget=v,!yt.__hasExternalTextures){let I=Math.max(1,v.width>>_t),K=Math.max(1,v.height>>_t);nt===n.TEXTURE_3D||nt===n.TEXTURE_2D_ARRAY?e.texImage3D(nt,_t,$,I,K,v.depth,0,St,j,null):e.texImage2D(nt,_t,$,I,K,0,St,j,null)}e.bindFramebuffer(n.FRAMEBUFFER,E),ft(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ot,nt,Dt.__webglTexture,0,Te(v)):(nt===n.TEXTURE_2D||nt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ot,nt,Dt.__webglTexture,_t),e.bindFramebuffer(n.FRAMEBUFFER,null)}function qt(E,v,V){if(n.bindRenderbuffer(n.RENDERBUFFER,E),v.depthBuffer){let ot=v.depthTexture,nt=ot&&ot.isDepthTexture?ot.type:null,_t=m(v.stencilBuffer,nt),St=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ft(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Te(v),_t,v.width,v.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,Te(v),_t,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,_t,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,St,n.RENDERBUFFER,E)}else{let ot=v.textures;for(let nt=0;nt<ot.length;nt++){let _t=ot[nt],St=r.convert(_t.format,_t.colorSpace),j=r.convert(_t.type),$=b(_t.internalFormat,St,j,_t.normalized,_t.colorSpace);ft(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Te(v),$,v.width,v.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,Te(v),$,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,$,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function zt(E,v,V){let ot=v.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,E),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let nt=i.get(v.depthTexture);nt.__renderTarget=v;let _t=ot?v.depthTexture.image[0]:v.depthTexture.image;(!nt.__webglTexture||_t.width!==v.width||_t.height!==v.height)&&(_t.width=v.width,_t.height=v.height,v.depthTexture.needsUpdate=!0),ot?mt(v.depthTexture,0):Et(v.depthTexture,0);let St=nt.__webglTexture,j=Te(v),$=ot?n.TEXTURE_CUBE_MAP_POSITIVE_X+V:n.TEXTURE_2D,yt=v.depthTexture.format===Ai?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(v.depthTexture.format===vi)ft(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,yt,$,St,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,yt,$,St,0);else if(v.depthTexture.format===Ai)ft(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,yt,$,St,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,yt,$,St,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ce(E){let v=i.get(E),V=E.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==E.depthTexture){let ot=E.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),ot){let nt=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,ot.removeEventListener("dispose",nt)};ot.addEventListener("dispose",nt),v.__depthDisposeCallback=nt}v.__boundDepthTexture=ot}if(E.depthTexture&&!v.__autoAllocateDepthBuffer)if(V)for(let ot=0;ot<6;ot++)zt(v.__webglFramebuffer[ot],E,ot);else E.texture.mipmaps.length>0?zt(v.__webglFramebuffer[0],E,0):zt(v.__webglFramebuffer,E,0);else if(V){v.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[ot]),v.__webglDepthbuffer[ot]===void 0)v.__webglDepthbuffer[ot]=n.createRenderbuffer(),qt(v.__webglDepthbuffer[ot],E,!1);else{let nt=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_t=v.__webglDepthbuffer[ot];n.bindRenderbuffer(n.RENDERBUFFER,_t),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,_t)}}else if(E.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),qt(v.__webglDepthbuffer,E,!1);else{let nt=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_t=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,_t),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,_t)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function he(E,v,V){let ot=i.get(E);v!==void 0&&xt(ot.__webglFramebuffer,E,E.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&ce(E)}function ae(E){let v=E.texture,V=i.get(E),ot=i.get(v);E.addEventListener("dispose",U),R(E);let nt=E.textures,_t=E.isWebGLCubeRenderTarget===!0,St=nt.length>1;if(St||(ot.__webglTexture===void 0&&(ot.__webglTexture=n.createTexture()),ot.__version=v.version,a.memory.textures++),_t){V.__webglFramebuffer=[];for(let j=0;j<6;j++)if(v.mipmaps.length>0){V.__webglFramebuffer[j]=[];for(let $=0;$<v.mipmaps.length;$++)V.__webglFramebuffer[j][$]=n.createFramebuffer()}else V.__webglFramebuffer[j]=n.createFramebuffer()}else{if(v.mipmaps.length>0){V.__webglFramebuffer=[];for(let j=0;j<v.mipmaps.length;j++)V.__webglFramebuffer[j]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(St)for(let j=0,$=nt.length;j<$;j++){let yt=i.get(nt[j]);yt.__webglTexture===void 0&&(yt.__webglTexture=n.createTexture(),a.memory.textures++)}if(E.samples>0&&ft(E)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let j=0;j<nt.length;j++){let $=nt[j];V.__webglColorRenderbuffer[j]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[j]);let yt=r.convert($.format,$.colorSpace),Dt=r.convert($.type),I=b($.internalFormat,yt,Dt,$.normalized,$.colorSpace,E.isXRRenderTarget===!0),K=Te(E);n.renderbufferStorageMultisample(n.RENDERBUFFER,K,I,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+j,n.RENDERBUFFER,V.__webglColorRenderbuffer[j])}n.bindRenderbuffer(n.RENDERBUFFER,null),E.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),qt(V.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(_t){e.bindTexture(n.TEXTURE_CUBE_MAP,ot.__webglTexture),se(n.TEXTURE_CUBE_MAP,v);for(let j=0;j<6;j++)if(v.mipmaps.length>0)for(let $=0;$<v.mipmaps.length;$++)xt(V.__webglFramebuffer[j][$],E,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,$);else xt(V.__webglFramebuffer[j],E,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);T(v)?w(n.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}else if(St){for(let j=0,$=nt.length;j<$;j++){let yt=nt[j],Dt=i.get(yt),I=n.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(I=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(I,Dt.__webglTexture),se(I,yt),xt(V.__webglFramebuffer,E,yt,n.COLOR_ATTACHMENT0+j,I,0),T(yt)&&w(I)}e.unbindTexture()}else{let j=n.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(j=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(j,ot.__webglTexture),se(j,v),v.mipmaps.length>0)for(let $=0;$<v.mipmaps.length;$++)xt(V.__webglFramebuffer[$],E,v,n.COLOR_ATTACHMENT0,j,$);else xt(V.__webglFramebuffer,E,v,n.COLOR_ATTACHMENT0,j,0);T(v)?w(j):v.mipmaps.length>0&&n.texParameteri(j,n.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}E.depthBuffer&&ce(E)}function N(E){let v=E.textures;for(let V=0,ot=v.length;V<ot;V++){let nt=v[V];if(T(nt)&&nt.mipmapsAutoUpdate===!0){let _t=A(E),St=i.get(nt).__webglTexture;e.bindTexture(_t,St),w(_t),e.unbindTexture()}}}let Ve=[];function oe(E){if(E.samples>0){if(ft(E)===!1){let v=E.textures,V=E.width,ot=E.height,nt=n.COLOR_BUFFER_BIT,_t=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,St=i.get(E),j=v.length>1;if(j)for(let yt=0;yt<v.length;yt++)e.bindFramebuffer(n.FRAMEBUFFER,St.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+yt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,St.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+yt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,St.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let yt=0;yt<v.length;yt++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(nt|=n.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(nt|=n.STENCIL_BUFFER_BIT)),j){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,St.__webglColorRenderbuffer[yt]);let Dt=i.get(v[yt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Dt,0)}n.blitFramebuffer(0,0,V,ot,0,0,V,ot,nt,n.NEAREST),l===!0&&(Ve.length=0,Ve.push(n.COLOR_ATTACHMENT0+yt),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&Ve.push(_t),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ve))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),j)for(let yt=0;yt<v.length;yt++){e.bindFramebuffer(n.FRAMEBUFFER,St.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+yt,n.RENDERBUFFER,St.__webglColorRenderbuffer[yt]);let Dt=i.get(v[yt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,St.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+yt,n.TEXTURE_2D,Dt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let v=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function Te(E){return Math.min(s.maxSamples,E.samples)}function ft(E){let v=i.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Ae(E){let v=a.render.frame;h.get(E)!==v&&(h.set(E,v),E.update())}function Bt(E,v){let V=E.colorSpace,ot=E.format,nt=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||V!==na&&V!==qi&&(_e.getTransfer(V)===we?(ot!==hi||nt!==Cn)&&Kt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Zt("WebGLTextures: Unsupported texture color space:",V)),v}function Jt(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=ee,this.resetTextureUnits=it,this.getTextureUnits=gt,this.setTextureUnits=It,this.setTexture2D=Et,this.setTexture2DArray=Lt,this.setTexture3D=Gt,this.setTextureCube=mt,this.rebindTextures=he,this.setupRenderTarget=ae,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=oe,this.setupDepthRenderbuffer=ce,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=ft,this.dispose=z}function Qy(n,t){function e(i,s=qi){let r,a=_e.getTransfer(s);if(i===Cn)return n.UNSIGNED_BYTE;if(i===Il)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Pl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Kh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Qh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Zh)return n.BYTE;if(i===Jh)return n.SHORT;if(i===Lr)return n.UNSIGNED_SHORT;if(i===Rl)return n.INT;if(i===li)return n.UNSIGNED_INT;if(i===Bn)return n.FLOAT;if(i===ci)return n.HALF_FLOAT;if(i===jh)return n.ALPHA;if(i===tu)return n.RGB;if(i===hi)return n.RGBA;if(i===vi)return n.DEPTH_COMPONENT;if(i===Ai)return n.DEPTH_STENCIL;if(i===Ll)return n.RED;if(i===Dl)return n.RED_INTEGER;if(i===ds)return n.RG;if(i===Nl)return n.RG_INTEGER;if(i===Ul)return n.RGBA_INTEGER;if(i===Oa||i===Ba||i===ka||i===za)if(a===we)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Oa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Oa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ba)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ka)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===za)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Fl||i===Ol||i===Bl||i===kl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Fl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ol)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Bl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===kl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===zl||i===Gl||i===Vl||i===Hl||i===Wl||i===Ga||i===Xl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===zl||i===Gl)return a===we?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Vl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Hl)return r.COMPRESSED_R11_EAC;if(i===Wl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ga)return r.COMPRESSED_RG11_EAC;if(i===Xl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ql||i===Yl||i===$l||i===Zl||i===Jl||i===Kl||i===Ql||i===jl||i===tc||i===ec||i===nc||i===ic||i===sc||i===rc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ql)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Yl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===$l)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Zl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Jl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Kl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ql)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===jl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===tc)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ec)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===nc)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ic)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===sc)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===rc)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ac||i===oc||i===lc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===ac)return a===we?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===oc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===lc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===cc||i===hc||i===Va||i===uc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===cc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===hc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Va)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===uc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Os?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var jy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,tv=`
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

}`,Mu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new ma(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new wi({vertexShader:jy,fragmentShader:tv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new rn(new wn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Su=class extends Mi{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,_=null,x=typeof XRWebGLBinding<"u",p=new Mu,g={},S=e.getContextAttributes(),T=null,w=null,A=[],b=[],m=new dt,y=null,R=null,C=new Mn;C.viewport=new De;let D=new Mn;D.viewport=new De;let U=[C,D],P=new Al,O=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let Et=A[Q];return Et===void 0&&(Et=new vr,A[Q]=Et),Et.getTargetRaySpace()},this.getControllerGrip=function(Q){let Et=A[Q];return Et===void 0&&(Et=new vr,A[Q]=Et),Et.getGripSpace()},this.getHand=function(Q){let Et=A[Q];return Et===void 0&&(Et=new vr,A[Q]=Et),Et.getHandSpace()};function Y(Q){let Et=b.indexOf(Q.inputSource);if(Et===-1)return;let Lt=A[Et];Lt!==void 0&&(Lt.update(Q.inputSource,Q.frame,c||a),Lt.dispatchEvent({type:Q.type,data:Q.inputSource}))}function W(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",tt);for(let Q=0;Q<A.length;Q++){let Et=b[Q];Et!==null&&(b[Q]=null,A[Q].disconnect(Et))}O=null,z=null,p.reset();for(let Q in g)delete g[Q];if(t.setRenderTarget(T),d=null,u=null,f=null,s=null,w=null,ee.stop(),i.isPresenting=!1,t.setPixelRatio(y),t.setSize(m.width,m.height,!1),R!==null){let Q=R.camera;Q.fov=R.fov,Q.zoom=R.zoom,Q.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,i.isPresenting===!0&&Kt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,i.isPresenting===!0&&Kt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",W),s.addEventListener("inputsourceschange",tt),S.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(m),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Lt=null,Gt=null,mt=null;S.depth&&(mt=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Lt=S.stencil?Ai:vi,Gt=S.stencil?Os:li);let Nt={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Nt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),w=new Un(u.textureWidth,u.textureHeight,{format:hi,type:Cn,depthTexture:new Hi(u.textureWidth,u.textureHeight,Gt,void 0,void 0,void 0,void 0,void 0,void 0,Lt),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Lt={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Lt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),w=new Un(d.framebufferWidth,d.framebufferHeight,{format:hi,type:Cn,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ee.setContext(s),ee.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function tt(Q){for(let Et=0;Et<Q.removed.length;Et++){let Lt=Q.removed[Et],Gt=b.indexOf(Lt);Gt>=0&&(b[Gt]=null,A[Gt].disconnect(Lt))}for(let Et=0;Et<Q.added.length;Et++){let Lt=Q.added[Et],Gt=b.indexOf(Lt);if(Gt===-1){for(let Nt=0;Nt<A.length;Nt++)if(Nt>=b.length){b.push(Lt),Gt=Nt;break}else if(b[Nt]===null){b[Nt]=Lt,Gt=Nt;break}if(Gt===-1)break}let mt=A[Gt];mt&&mt.connect(Lt)}}function Z(Q,Et){Et===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(Et.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let Et=Q.near,Lt=Q.far;p.texture!==null&&(p.depthNear>0&&(Et=p.depthNear),p.depthFar>0&&(Lt=p.depthFar)),P.near=D.near=C.near=Et,P.far=D.far=C.far=Lt,(O!==P.near||z!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),O=P.near,z=P.far),P.layers.mask=Q.layers.mask|6,C.layers.mask=P.layers.mask&-5,D.layers.mask=P.layers.mask&-3;let Gt=Q.parent,mt=P.cameras;Z(P,Gt);for(let Nt=0;Nt<mt.length;Nt++)Z(mt[Nt],Gt);P.projectionMatrix.copy(C.projectionMatrix),P.projectionMatrixInverse.copy(C.projectionMatrixInverse),R===null&&Q.isPerspectiveCamera&&(R={camera:Q,fov:Q.fov,zoom:Q.zoom}),it(Q,P,Gt)};function it(Q,Et,Lt){Lt===null?Q.matrix.copy(Et.matrixWorld):(Q.matrix.copy(Lt.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(Et.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(Et.projectionMatrix),Q.projectionMatrixInverse.copy(Et.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=el*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(Q){l=Q,u!==null&&(u.fixedFoveation=Q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Q)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(P)},this.getCameraTexture=function(Q){return g[Q]};let gt=null;function It(Q,Et){if(h=Et.getViewerPose(c||a),_=Et,h!==null){let Lt=h.views;d!==null&&(t.setRenderTargetFramebuffer(w,d.framebuffer),t.setRenderTarget(w));let Gt=!1;Lt.length!==P.cameras.length&&(P.cameras.length=0,Gt=!0);for(let Wt=0;Wt<Lt.length;Wt++){let se=Lt[Wt],de=null;if(d!==null)de=d.getViewport(se);else{let ct=f.getViewSubImage(u,se);de=ct.viewport,Wt===0&&(t.setRenderTargetTextures(w,ct.colorTexture,ct.depthStencilTexture),t.setRenderTarget(w))}let et=U[Wt];et===void 0&&(et=new Mn,et.layers.enable(Wt),et.viewport=new De,U[Wt]=et),et.matrix.fromArray(se.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray(se.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set(de.x,de.y,de.width,de.height),Wt===0&&(P.matrix.copy(et.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Gt===!0&&P.cameras.push(et)}let mt=s.enabledFeatures;if(mt&&mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=i.getBinding();let Wt=f.getDepthInformation(Lt[0]);Wt&&Wt.isValid&&Wt.texture&&p.init(Wt,s.renderState)}if(mt&&mt.includes("camera-access")&&x){t.state.unbindTexture(),f=i.getBinding();for(let Wt=0;Wt<Lt.length;Wt++){let se=Lt[Wt].camera;if(se){let de=g[se];de||(de=new ma,g[se]=de);let et=f.getCameraImage(se);de.sourceTexture=et}}}}for(let Lt=0;Lt<A.length;Lt++){let Gt=b[Lt],mt=A[Lt];Gt!==null&&mt!==void 0&&mt.update(Gt,Et,c||a)}gt&&gt(Q,Et),Et.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Et}),_=null}let ee=new sp;ee.setAnimationLoop(It),this.setAnimationLoop=function(Q){gt=Q},this.dispose=function(){}}},ev=new Ee,pp=new ne;pp.set(-1,0,0,0,1,0,0,0,1);function nv(n,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function i(p,g){g.color.getRGB(p.fogColor.value,lu(n)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,S,T,w){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),f(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),u(p,g),g.isMeshPhysicalMaterial&&d(p,g,w)):g.isMeshMatcapMaterial?(r(p,g),_(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),x(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?l(p,g,S,T):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===cn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===cn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let S=t.get(g),T=S.envMap,w=S.envMapRotation;T&&(p.envMap.value=T,p.envMapRotation.value.setFromMatrix4(ev.makeRotationFromEuler(w)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(pp),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,S,T){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*S,p.scale.value=T*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function f(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function u(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function d(p,g,S){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===cn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=S.texture,p.transmissionSamplerSize.value.set(S.width,S.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function _(p,g){g.matcap&&(p.matcap.value=g.matcap)}function x(p,g){let S=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(S.matrixWorld),p.nearDistance.value=S.shadow.camera.near,p.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function iv(n,t,e,i){let s={},r={};function a(S,T){let w=T.program;i.uniformBlockBinding(S,w,s[S.id])}function o(S,T){let w=s[S.id];w===void 0&&(_(S),w=l(S),s[S.id]=w,S.addEventListener("dispose",p));let A=T.program;i.updateUBOMapping(S,A);let b=t.render.frame;r[S.id]!==b&&(c(S),r[S.id]=b)}function l(S){let T=n.createBuffer(),w=S.__size,A=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,T),n.bufferData(n.UNIFORM_BUFFER,w,A),n.bindBuffer(n.UNIFORM_BUFFER,null),T}function c(S){let T=s[S.id],w=S.uniforms,A=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,T);for(let b=0,m=w.length;b<m;b++){let y=w[b];if(Array.isArray(y))for(let R=0,C=y.length;R<C;R++)h(y[R],b,R,A);else h(y,b,0,A)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(S,T,w,A){if(u(S,T,w,A)===!0){let b=S.__offset,m=S.value;if(Array.isArray(m)){let y=0;for(let R=0;R<m.length;R++){let C=m[R],D=x(C,!0);f(C,S.__data,y),y+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else f(m,S.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,b,S.__data)}}function f(S,T,w){typeof S=="number"||typeof S=="boolean"?T[w]=S:S.isMatrix3?(T[w]=S.elements[0],T[w+1]=S.elements[1],T[w+2]=S.elements[2],T[w+3]=0,T[w+4]=S.elements[3],T[w+5]=S.elements[4],T[w+6]=S.elements[5],T[w+7]=0,T[w+8]=S.elements[6],T[w+9]=S.elements[7],T[w+10]=S.elements[8],T[w+11]=0):ArrayBuffer.isView(S)?T.set(S.subarray(0,T.length-w),w):S.toArray(T,w)}function u(S,T,w,A){let b=S.value,m=T+"_"+w;if(Array.isArray(b)){A[m]===void 0&&(A[m]=[]);let y=A[m],R=!1;for(let C=0;C<b.length;C++)d(b[C],y,C)===!0&&(R=!0);return R}return d(b,A,m)}function d(S,T,w){if(T[w]===void 0)return typeof S=="number"||typeof S=="boolean"?T[w]=S:ArrayBuffer.isView(S)?T[w]=S.slice():T[w]=S.clone(),!0;{let A=T[w];if(typeof S=="number"||typeof S=="boolean"){if(A!==S)return T[w]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(A.equals(S)===!1)return A.copy(S),!0}}return!1}function _(S){let T=S.uniforms,w=0,A=16;for(let m=0,y=T.length;m<y;m++){let R=Array.isArray(T[m])?T[m]:[T[m]];for(let C=0,D=R.length;C<D;C++){let U=R[C],P=Array.isArray(U.value)?U.value:[U.value],O=Array.isArray(T[m])||Array.isArray(U.value),z=w;for(let W=0,tt=P.length;W<tt;W++){let Z=P[W],it=x(Z,O),gt=w%A,It=gt%it.boundary,ee=gt+It;w+=It,ee!==0&&A-ee<it.storage&&(w+=A-ee),W===0&&(z=w),w+=it.storage}let Y=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new Y((w-z)/Float32Array.BYTES_PER_ELEMENT),U.__offset=z}}let b=w%A;return b>0&&(w+=A-b),S.__size=w,S.__cache={},this}function x(S,T){let w={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(w.boundary=4,w.storage=4):S.isVector2?(w.boundary=8,w.storage=8):S.isVector3||S.isColor?(w.boundary=16,w.storage=12):S.isVector4?(w.boundary=16,w.storage=16):S.isMatrix3?(w.boundary=16,w.storage=48):S.isMatrix4?(w.boundary=16,w.storage=64):S.isTexture?Kt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(w.boundary=16,w.storage=S.byteLength):Kt("WebGLRenderer: Unsupported uniform value type.",S),T===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function p(S){let T=S.target;T.removeEventListener("dispose",p),n.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function g(){for(let S in s)n.deleteBuffer(s[S]);s={},r={}}return{bind:a,update:o,dispose:g}}var sv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ei=null;function rv(){return Ei===null&&(Ei=new ha(sv,16,16,ds,ci),Ei.name="DFG_LUT",Ei.minFilter=Sn,Ei.magFilter=Sn,Ei.wrapS=xi,Ei.wrapT=xi,Ei.generateMipmaps=!1,Ei.needsUpdate=!0),Ei}var xc=class{constructor(t={}){let{canvas:e=Td(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Cn}=t;this.isWebGLRenderer=!0;let _;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=i.getContextAttributes().alpha}else _=a;let x=d,p=new Set([Ul,Nl,Dl]),g=new Set([Cn,li,Lr,Os,Il,Pl]),S=new Uint32Array(4),T=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,b=null,m=[],y=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,D=!1,U=null,P=null,O=null,z=null;this._outputColorSpace=vn;let Y=0,W=0,tt=null,Z=-1,it=null,gt=new De,It=new De,ee=null,Q=new re(0),Et=0,Lt=e.width,Gt=e.height,mt=1,Nt=null,me=null,Wt=new De(0,0,Lt,Gt),se=new De(0,0,Lt,Gt),de=!1,et=new rs,ct=new rl,ut=!1,Pt=!1,xt=new Ee,qt=new F,zt=new De,ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},he=!1;function ae(){return tt===null?mt:1}let N=i;function Ve(M,L){return e.getContext(M,L)}let oe,Te,ft,Ae,Bt,Jt,E,v,V,ot,nt,_t,St,j,$,yt,Dt,I,K,at,lt,Tt,vt;try{let M={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",$t,!1),e.addEventListener("webglcontextrestored",Ot,!1),e.addEventListener("webglcontextcreationerror",At,!1),N===null){let L="webgl2";if(N=Ve(L,M),N===null)throw Ve(L)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Yt()}catch(M){throw e.removeEventListener("webglcontextlost",$t,!1),e.removeEventListener("webglcontextrestored",Ot,!1),e.removeEventListener("webglcontextcreationerror",At,!1),Zt("WebGLRenderer: "+M.message),M}function Yt(){oe=new gx(N),oe.init(),lt=new Qy(N,oe),Te=new rx(N,oe,t,lt),ft=new Jy(N,oe),Te.reversedDepthBuffer&&u&&ft.buffers.depth.setReversed(!0),P=N.createFramebuffer(),O=N.createFramebuffer(),z=N.createFramebuffer(),Ae=new yx(N),Bt=new Fy,Jt=new Ky(N,oe,ft,Bt,Te,lt,Ae),E=new mx(C),v=new x0(N),Tt=new ix(N,v),V=new _x(N,v,Ae,Tt),ot=new Mx(N,V,v,Tt,Ae),I=new vx(N,Te,Jt),$=new ax(Bt),nt=new Uy(C,E,oe,Te,Tt,$),_t=new nv(C,Bt),St=new By,j=new Wy(oe),Dt=new nx(C,E,ft,ot,_,l),yt=new Zy(C,ot,Te),vt=new iv(N,Ae,Te,ft),K=new sx(N,oe,Ae),at=new xx(N,oe,Ae),Ae.programs=nt.programs,C.capabilities=Te,C.extensions=oe,C.properties=Bt,C.renderLists=St,C.shadowMap=yt,C.state=ft,C.info=Ae}x!==Cn&&(R=new bx(x,e.width,e.height,o,s,r));let st=new Su(C,N);this.xr=st,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let M=oe.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=oe.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return mt},this.setPixelRatio=function(M){M===void 0||M===mt||(mt=M,this.setSize(Lt,Gt,!1))},this.getSize=function(M){return M.set(Lt,Gt)},this.setSize=function(M,L,q=!0){if(st.isPresenting){Kt("WebGLRenderer: Can't change size while VR device is presenting.");return}Lt=M,Gt=L,e.width=Math.floor(M*mt),e.height=Math.floor(L*mt),q===!0&&(e.style.width=M+"px",e.style.height=L+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,M,L)},this.getDrawingBufferSize=function(M){return M.set(Lt*mt,Gt*mt).floor()},this.setDrawingBufferSize=function(M,L,q){Lt=M,Gt=L,mt=q,e.width=Math.floor(M*q),e.height=Math.floor(L*q),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,M,L)},this.setEffects=function(M){if(x===Cn){Zt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let L=0;L<M.length;L++)if(M[L].isOutputPass===!0){Kt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(gt)},this.getViewport=function(M){return M.copy(Wt)},this.setViewport=function(M,L,q,H){M.isVector4?Wt.set(M.x,M.y,M.z,M.w):Wt.set(M,L,q,H),ft.viewport(gt.copy(Wt).multiplyScalar(ae()).round())},this.getScissor=function(M){return M.copy(se)},this.setScissor=function(M,L,q,H){M.isVector4?se.set(M.x,M.y,M.z,M.w):se.set(M,L,q,H),ft.scissor(It.copy(se).multiplyScalar(ae()).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(M){ft.setScissorTest(de=M)},this.setOpaqueSort=function(M){Nt=M},this.setTransparentSort=function(M){me=M},this.getClearColor=function(M){return M.copy(Dt.getClearColor())},this.setClearColor=function(){Dt.setClearColor(...arguments)},this.getClearAlpha=function(){return Dt.getClearAlpha()},this.setClearAlpha=function(){Dt.setClearAlpha(...arguments)},this.clear=function(M=!0,L=!0,q=!0){let H=0;if(M){let X=!1;if(tt!==null){let bt=tt.texture.format;X=p.has(bt)}if(X){let bt=tt.texture.type,Ut=g.has(bt),wt=Dt.getClearColor(),Rt=Dt.getClearAlpha(),Xt=wt.r,Qt=wt.g,ge=wt.b;Ut?(S[0]=Xt,S[1]=Qt,S[2]=ge,S[3]=Rt,N.clearBufferuiv(N.COLOR,0,S)):(T[0]=Xt,T[1]=Qt,T[2]=ge,T[3]=Rt,N.clearBufferiv(N.COLOR,0,T))}else H|=N.COLOR_BUFFER_BIT}L&&(H|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(H|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&N.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),U=M},this.dispose=function(){e.removeEventListener("webglcontextlost",$t,!1),e.removeEventListener("webglcontextrestored",Ot,!1),e.removeEventListener("webglcontextcreationerror",At,!1),R!==null&&R.dispose(),Dt.dispose(),St.dispose(),j.dispose(),Jt.dispose(),Bt.dispose(),E.dispose(),ot.dispose(),V.dispose(),Tt.dispose(),vt.dispose(),nt.dispose(),st.dispose(),st.removeEventListener("sessionstart",js),st.removeEventListener("sessionend",uo),Fe.stop()};function $t(M){M.preventDefault(),ru("WebGLRenderer: Context Lost."),D=!0}function Ot(){ru("WebGLRenderer: Context Restored."),D=!1;let M=Ae.autoReset,L=yt.enabled,q=yt.autoUpdate,H=yt.needsUpdate,X=yt.type;Yt(),Ae.autoReset=M,yt.enabled=L,yt.autoUpdate=q,yt.needsUpdate=H,yt.type=X}function At(M){Zt("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function te(M){let L=M.target;L.removeEventListener("dispose",te),Ie(L)}function Ie(M){en(M),Bt.remove(M)}function en(M){let L=Bt.get(M).programs;L!==void 0&&(L.forEach(function(q){nt.releaseProgram(q)}),(M.isShaderMaterial||M.isNodeMaterial)&&nt.releaseShaderCache(M))}this.renderBufferDirect=function(M,L,q,H,X,bt){L===null&&(L=ce);let Ut=X.isMesh&&X.matrixWorld.determinantAffine()<0,wt=Pe(M,L,q,H,X);ft.setMaterial(H,Ut);let Rt=q.index,Xt=1;if(H.wireframe===!0){if(Rt=V.getWireframeAttribute(q),Rt===void 0)return;Xt=2}let Qt=q.drawRange,ge=q.attributes.position,kt=Qt.start*Xt,pe=(Qt.start+Qt.count)*Xt;bt!==null&&(kt=Math.max(kt,bt.start*Xt),pe=Math.min(pe,(bt.start+bt.count)*Xt)),Rt!==null?(kt=Math.max(kt,0),pe=Math.min(pe,Rt.count)):ge!=null&&(kt=Math.max(kt,0),pe=Math.min(pe,ge.count));let Ye=pe-kt;if(Ye<0||Ye===1/0)return;Tt.setup(X,H,wt,q,Rt);let Le,Ce=K;if(Rt!==null&&(Le=v.get(Rt),Ce=at,Ce.setIndex(Le)),X.isMesh)H.wireframe===!0?(ft.setLineWidth(H.wireframeLinewidth*ae()),Ce.setMode(N.LINES)):Ce.setMode(N.TRIANGLES);else if(X.isLine){let dn=H.linewidth;dn===void 0&&(dn=1),ft.setLineWidth(dn*ae()),X.isLineSegments?Ce.setMode(N.LINES):X.isLineLoop?Ce.setMode(N.LINE_LOOP):Ce.setMode(N.LINE_STRIP)}else X.isPoints?Ce.setMode(N.POINTS):X.isSprite&&Ce.setMode(N.TRIANGLES);if(X.isBatchedMesh)if(oe.get("WEBGL_multi_draw"))Ce.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let dn=X._multiDrawStarts,Ft=X._multiDrawCounts,yn=X._multiDrawCount,Me=Rt?v.get(Rt).bytesPerElement:1,Ms=Bt.get(H).currentProgram.getUniforms();for(let pn=0;pn<yn;pn++)Ms.setValue(N,"_gl_DrawID",pn),Ce.render(dn[pn]/Me,Ft[pn])}else if(X.isInstancedMesh)Ce.renderInstances(kt,Ye,X.count);else if(q.isInstancedBufferGeometry){let dn=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Ft=Math.min(q.instanceCount,dn);Ce.renderInstances(kt,Ye,Ft)}else Ce.render(kt,Ye)};function Qi(M,L,q,H){U!==null&&M.isNodeMaterial&&U.setObject(H,M),ut===!0&&$.setState(M,q,!1),M.transparent===!0&&M.side===Kn&&M.forceSinglePass===!1?(M.side=cn,M.needsUpdate=!0,pt(M,L,H),M.side=us,M.needsUpdate=!0,pt(M,L,H),M.side=Kn):pt(M,L,H)}this.compile=function(M,L,q=null){q===null&&(q=M),U!==null&&U.renderStart(M,L,q),b=j.get(q),b.init(L),y.push(b),q.traverseVisible(function(X){X.isLight&&X.layers.test(L.layers)&&(b.pushLight(X),X.castShadow&&b.pushShadow(X))}),M!==q&&M.traverseVisible(function(X){X.isLight&&X.layers.test(L.layers)&&(b.pushLight(X),X.castShadow&&b.pushShadow(X))}),b.setupLights(),U!==null&&U.updateLights(b.state.lightsArray),Pt=this.localClippingEnabled,ut=$.init(this.clippingPlanes,Pt),ut===!0&&$.setGlobalState(this.clippingPlanes,L),U!==null&&yt.render(b.state.shadowsArray,q,L);let H=new Set;return M.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let bt=X.material;if(bt)if(Array.isArray(bt))for(let Ut=0;Ut<bt.length;Ut++){let wt=bt[Ut];Qi(wt,q,L,X),H.add(wt)}else Qi(bt,q,L,X),H.add(bt)}),b=y.pop(),U!==null&&U.renderEnd(),H},this.compileAsync=function(M,L,q=null){let H=this.compile(M,L,q);return new Promise(X=>{function bt(){if(H.forEach(function(Ut){let Rt=Bt.get(Ut).currentProgram;(Rt===void 0||Rt.isReady())&&H.delete(Ut)}),H.size===0){X(M);return}setTimeout(bt,10)}oe.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let Ni=null;function Xr(M){Ni&&Ni(M)}function js(){Fe.stop()}function uo(){Fe.start()}let Fe=new sp;Fe.setAnimationLoop(Xr),typeof self<"u"&&Fe.setContext(self),this.setAnimationLoop=function(M){Ni=M,st.setAnimationLoop(M),M===null?Fe.stop():Fe.start()},st.addEventListener("sessionstart",js),st.addEventListener("sessionend",uo),this.render=function(M,L){if(L!==void 0&&L.isCamera!==!0){Zt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;U!==null&&U.renderStart(M,L);let q=st.enabled===!0&&st.isPresenting===!0,H=R!==null&&(tt===null||q)&&R.begin(C,tt);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(st.cameraAutoUpdate===!0&&st.updateCamera(L),L=st.getCamera()),M.isScene===!0&&M.onBeforeRender(C,M,L,tt),b=j.get(M,y.length),b.init(L),b.state.textureUnits=Jt.getTextureUnits(),y.push(b),xt.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera?ct.setFromArrayCamera(L):et.setFromProjectionMatrix(xt,Yn,L.reversedDepth),Pt=this.localClippingEnabled,ut=$.init(this.clippingPlanes,Pt),A=St.get(M,m.length),A.init(),m.push(A),this.info.render.frame++,st.enabled===!0&&st.isPresenting===!0){let Ut=C.xr.getDepthSensingMesh();Ut!==null&&fo(Ut,L,-1/0,C.sortObjects)}fo(M,L,0,C.sortObjects),A.finish(),U!==null&&U.updateLights(b.state.lightsArray),C.sortObjects===!0&&A.sort(Nt,me),he=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,he&&Dt.addToRenderList(A,M),this.info.autoReset===!0&&this.info.reset(),ut===!0&&$.beginShadows();let X=b.state.shadowsArray;if(yt.render(X,M,L),ut===!0&&$.endShadows(),(H&&R.hasRenderPass())===!1){let Ut=A.opaque,wt=A.transmissive;if(b.setupLights(),L.isArrayCamera){let Rt=L.cameras;if(wt.length>0)for(let Xt=0,Qt=Rt.length;Xt<Qt;Xt++){let ge=Rt[Xt];B(Ut,wt,M,ge)}he&&Dt.render(M);for(let Xt=0,Qt=Rt.length;Xt<Qt;Xt++){let ge=Rt[Xt];Xn(A,M,ge,ge.viewport)}}else wt.length>0&&B(Ut,wt,M,L),he&&Dt.render(M),Xn(A,M,L)}tt!==null&&W===0&&(Jt.updateMultisampleRenderTarget(tt),Jt.updateRenderTargetMipmap(tt)),H&&R.end(C),M.isScene===!0&&M.onAfterRender(C,M,L),Tt.resetDefaultState(),Z=-1,it=null,y.pop(),y.length>0?(b=y[y.length-1],Jt.setTextureUnits(b.state.textureUnits),ut===!0&&$.setGlobalState(C.clippingPlanes,b.state.camera)):b=null,m.pop(),m.length>0?A=m[m.length-1]:A=null,U!==null&&U.renderEnd()};function fo(M,L,q,H){if(M.visible===!1)return;if(M.layers.test(L.layers)){if(M.isGroup)q=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(L);else if(M.isLight)b.pushLight(M),M.castShadow&&b.pushShadow(M);else if(M.isSprite){let Ut=L.isArrayCamera?ct:et;if(!M.frustumCulled||M.intersectsFrustum(Ut)){H&&zt.setFromMatrixPosition(M.matrixWorld).applyMatrix4(xt);let wt=ot.update(M),Rt=M.material;Rt.visible&&A.push(M,wt,Rt,q,zt.z,null,L)}}else if(M.isMesh||M.isLine||M.isPoints){let Ut=L.isArrayCamera?ct:et;if(!M.frustumCulled||M.intersectsFrustum(Ut)){let wt=ot.update(M),Rt=M.material;if(H&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),zt.copy(M.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),zt.copy(wt.boundingSphere.center)),zt.applyMatrix4(M.matrixWorld).applyMatrix4(xt)),Array.isArray(Rt)){let Xt=wt.groups;for(let Qt=0,ge=Xt.length;Qt<ge;Qt++){let kt=Xt[Qt],pe=Rt[kt.materialIndex];pe&&pe.visible&&A.push(M,wt,pe,q,zt.z,kt,L)}}else Rt.visible&&A.push(M,wt,Rt,q,zt.z,null,L)}}}let bt=M.children;for(let Ut=0,wt=bt.length;Ut<wt;Ut++)fo(bt[Ut],L,q,H)}function Xn(M,L,q,H){let{opaque:X,transmissive:bt,transparent:Ut}=M;b.setupLightsView(q),ut===!0&&$.setGlobalState(C.clippingPlanes,q),H&&ft.viewport(gt.copy(H)),X.length>0&&k(X,L,q),bt.length>0&&k(bt,L,q),Ut.length>0&&k(Ut,L,q),ft.buffers.depth.setTest(!0),ft.buffers.depth.setMask(!0),ft.buffers.color.setMask(!0),ft.setPolygonOffset(!1)}function B(M,L,q,H){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[H.id]===void 0){let kt=oe.has("EXT_color_buffer_half_float")||oe.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[H.id]=new Un(1,1,{generateMipmaps:!0,type:kt?ci:Cn,minFilter:Fs,samples:Math.max(4,Te.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:_e.workingColorSpace})}let bt=b.state.transmissionRenderTarget[H.id],Ut=H.viewport||gt;bt.setSize(Ut.z*C.transmissionResolutionScale,Ut.w*C.transmissionResolutionScale);let wt=C.getRenderTarget(),Rt=C.getActiveCubeFace(),Xt=C.getActiveMipmapLevel();C.setRenderTarget(bt),C.getClearColor(Q),Et=C.getClearAlpha(),Et<1&&C.setClearColor(16777215,.5),C.clear(),he&&Dt.render(q);let Qt=C.toneMapping;C.toneMapping=Ti;let ge=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),b.setupLightsView(H),ut===!0&&$.setGlobalState(C.clippingPlanes,H),k(M,q,H),Jt.updateMultisampleRenderTarget(bt),Jt.updateRenderTargetMipmap(bt),oe.has("WEBGL_multisampled_render_to_texture")===!1){let kt=!1;for(let pe=0,Ye=L.length;pe<Ye;pe++){let Le=L[pe],{object:Ce,geometry:dn,material:Ft,group:yn}=Le;if(Ft.side===Kn&&Ce.layers.test(H.layers)){let Me=Ft.side;Ft.side=cn,Ft.needsUpdate=!0,J(Ce,q,H,dn,Ft,yn),Ft.side=Me,Ft.needsUpdate=!0,kt=!0}}kt===!0&&(Jt.updateMultisampleRenderTarget(bt),Jt.updateRenderTargetMipmap(bt))}C.setRenderTarget(wt,Rt,Xt),C.setClearColor(Q,Et),ge!==void 0&&(H.viewport=ge),C.toneMapping=Qt}function k(M,L,q){let H=L.isScene===!0?L.overrideMaterial:null;for(let X=0,bt=M.length;X<bt;X++){let Ut=M[X],{object:wt,geometry:Rt,group:Xt}=Ut,Qt=Ut.material;Qt.allowOverride===!0&&H!==null&&(Qt=H),wt.layers.test(q.layers)&&J(wt,L,q,Rt,Qt,Xt)}}function J(M,L,q,H,X,bt){U!==null&&X.isNodeMaterial&&U.setObject(M,X),M.onBeforeRender(C,L,q,H,X,bt),M.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),X.onBeforeRender(C,L,q,H,M,bt),X.transparent===!0&&X.side===Kn&&X.forceSinglePass===!1?(X.side=cn,X.needsUpdate=!0,C.renderBufferDirect(q,L,H,X,M,bt),X.side=us,X.needsUpdate=!0,C.renderBufferDirect(q,L,H,X,M,bt),X.side=Kn):C.renderBufferDirect(q,L,H,X,M,bt),M.onAfterRender(C,L,q,H,X,bt)}function rt(M){let L=0;for(let q of M)q.texture!==null&&L++;return L}function pt(M,L,q){L.isScene!==!0&&(L=ce);let H=Bt.get(M),X=b.state.lights,bt=b.state.shadowsArray,Ut=X.state.version,wt=nt.getParameters(M,X.state,bt,L,q,b.state.lightProbeGridArray),Rt=nt.getProgramCacheKey(wt),Xt=H.programs;H.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?L.environment:null,H.fog=L.fog;let Qt=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;H.envMap=E.get(M.envMap||H.environment,Qt),H.envMapRotation=H.environment!==null&&M.envMap===null?L.environmentRotation:M.envMapRotation,Xt===void 0&&(M.addEventListener("dispose",te),Xt=new Map,H.programs=Xt,H.programVariants=new Map);let ge=Xt.get(Rt);if(ge!==void 0){if(H.currentProgram===ge&&H.lightsStateVersion===Ut)return Ht(M,wt),ge}else wt.uniforms=nt.getUniforms(M),U!==null&&M.isNodeMaterial&&U.build(M,q,wt),M.onBeforeCompile(wt,C),ge=nt.acquireProgram(wt,Rt),Xt.set(Rt,ge),H.uniforms=wt.uniforms;let kt=H.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(kt.clippingPlanes=$.uniform),Ht(M,wt),H.needsLights=He(M),H.lightsStateVersion=Ut,H.needsLights&&(kt.ambientLightColor.value=X.state.ambient,kt.sunLights.value=X.state.sun,kt.sunLightShadows.value=X.state.sunShadow,kt.directionalLights.value=X.state.directional,kt.directionalLightShadows.value=X.state.directionalShadow,kt.spotLights.value=X.state.spot,kt.spotLightShadows.value=X.state.spotShadow,kt.rectAreaLights.value=X.state.rectArea,kt.ltc_1.value=X.state.rectAreaLTC1,kt.ltc_2.value=X.state.rectAreaLTC2,kt.pointLights.value=X.state.point,kt.pointLightShadows.value=X.state.pointShadow,kt.hemisphereLights.value=X.state.hemi,kt.sunShadowMatrix.value=X.state.sunShadowMatrix,kt.sunShadowCascade.value=X.state.sunShadowCascade,kt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,kt.spotLightMatrix.value=X.state.spotLightMatrix,kt.spotLightMap.value=X.state.spotLightMap,kt.pointShadowMatrix.value=X.state.pointShadowMatrix),H.numLightProbeGrids=rt(b.state.lightProbeGridArray),H.currentProgram=ge,H.uniformsList=null,ge}function Mt(M,L,q,H,X){let bt=Bt.get(M),Ut=bt.currentProgram.id+","+H+","+X,wt=bt.programVariants.get(Ut);return wt===void 0?(wt=pt(M,L,q),bt.programVariants.set(Ut,wt)):(bt.currentProgram=wt,bt.uniformsList=null,bt.outputColorSpace=H,bt.toneMapping=X),wt}function Vt(M){if(M.uniformsList===null){let L=M.currentProgram.getUniforms();M.uniformsList=Nr.seqWithValue(L.seq,M.uniforms)}return M.uniformsList}function Ht(M,L){let q=Bt.get(M);q.outputColorSpace=L.outputColorSpace,q.batching=L.batching,q.batchingColor=L.batchingColor,q.instancing=L.instancing,q.instancingColor=L.instancingColor,q.instancingMorph=L.instancingMorph,q.skinning=L.skinning,q.morphTargets=L.morphTargets,q.morphNormals=L.morphNormals,q.morphColors=L.morphColors,q.morphTargetsCount=L.morphTargetsCount,q.numClippingPlanes=L.numClippingPlanes,q.numIntersection=L.numClipIntersection,q.vertexAlphas=L.vertexAlphas,q.vertexTangents=L.vertexTangents,q.toneMapping=L.toneMapping}function Pe(M,L,q,H,X){L.isScene!==!0&&(L=ce),Jt.resetTextureUnits();let bt=L.fog,Ut=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?L.environment:null,wt=tt===null?C.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:_e.workingColorSpace,Rt=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Xt=E.get(H.envMap||Ut,Rt),Qt=H.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,ge=!!q.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),kt=!!q.morphAttributes.position,pe=!!q.morphAttributes.normal,Ye=!!q.morphAttributes.color,Le=Ti;H.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(Le=C.toneMapping);let Ce=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,dn=Ce!==void 0?Ce.length:0,Ft=Bt.get(H),yn=b.state.lights;if(ut===!0&&(Pt===!0||M!==it)){let Oe=M===it&&H.id===Z;$.setState(H,M,Oe)}let Me=!1,Ms=!1;H.version===Ft.__version?Ft.needsLights&&Ft.lightsStateVersion!==yn.state.version||X.isBatchedMesh&&Ft.batching===!1||!X.isBatchedMesh&&Ft.batching===!0||X.isBatchedMesh&&Ft.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Ft.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Ft.instancing===!1||!X.isInstancedMesh&&Ft.instancing===!0||X.isSkinnedMesh&&Ft.skinning===!1||!X.isSkinnedMesh&&Ft.skinning===!0||X.isInstancedMesh&&Ft.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ft.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ft.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ft.instancingMorph===!1&&X.morphTexture!==null||Ft.envMap!==Xt||H.fog===!0&&Ft.fog!==bt||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==$.numPlanes||Ft.numIntersection!==$.numIntersection)||Ft.vertexAlphas!==Qt||Ft.vertexTangents!==ge||Ft.morphTargets!==kt||Ft.morphNormals!==pe||Ft.morphColors!==Ye||Ft.morphTargetsCount!==dn||Ft.numLightProbeGrids!==rt(b.state.lightProbeGridArray)?Me=!0:(Ft.outputColorSpace!==wt||Ft.toneMapping!==Le)&&(Ms=!0):(Me=!0,Ft.__version=H.version);let pn=Ft.currentProgram;(Me===!0||Ms===!0)&&(pn=Ms===!0?Mt(H,L,X,wt,Le):pt(H,L,X),U&&H.isNodeMaterial&&U.onUpdateProgram(H,pn,Ft));let po=!1,ji=!1,Ss=!1,ve=pn.getUniforms(),sn=Ft.uniforms;if(ft.useProgram(pn.program)&&(po=!0,ji=!0,Ss=!0),H.id!==Z&&(Z=H.id,ji=!0),po||it!==M){ft.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),ve.setValue(N,"projectionMatrix",M.projectionMatrix),ve.setValue(N,"viewMatrix",M.matrixWorldInverse);let Ke=ve.map.cameraPosition;Ke!==void 0&&Ke.setValue(N,qt.setFromMatrixPosition(M.matrixWorld)),Te.logarithmicDepthBuffer&&ve.setValue(N,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&ve.setValue(N,"isOrthographic",M.isOrthographicCamera===!0),it!==M&&(it=M,ji=!0,Ss=!0)}if(Ft.needsLights&&(yn.state.sunShadowMap.length>0&&ve.setValue(N,"sunShadowMap",yn.state.sunShadowMap,Jt),yn.state.directionalShadowMap.length>0&&ve.setValue(N,"directionalShadowMap",yn.state.directionalShadowMap,Jt),yn.state.spotShadowMap.length>0&&ve.setValue(N,"spotShadowMap",yn.state.spotShadowMap,Jt),yn.state.pointShadowMap.length>0&&ve.setValue(N,"pointShadowMap",yn.state.pointShadowMap,Jt)),X.isSkinnedMesh){ve.setOptional(N,X,"bindMatrix"),ve.setOptional(N,X,"bindMatrixInverse");let Oe=X.skeleton;Oe&&(Oe.boneTexture===null&&Oe.computeBoneTexture(),ve.setValue(N,"boneTexture",Oe.boneTexture,Jt))}X.isBatchedMesh&&(ve.setOptional(N,X,"batchingTexture"),ve.setValue(N,"batchingTexture",X._matricesTexture,Jt),ve.setOptional(N,X,"batchingIdTexture"),ve.setValue(N,"batchingIdTexture",X._indirectTexture,Jt),ve.setOptional(N,X,"batchingColorTexture"),X._colorsTexture!==null&&ve.setValue(N,"batchingColorTexture",X._colorsTexture,Jt));let ni=q.morphAttributes;if((ni.position!==void 0||ni.normal!==void 0||ni.color!==void 0)&&I.update(X,q,pn),(ji||Ft.receiveShadow!==X.receiveShadow)&&(Ft.receiveShadow=X.receiveShadow,ve.setValue(N,"receiveShadow",X.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&L.environment!==null&&(sn.envMapIntensity.value=L.environmentIntensity),sn.dfgLUT!==void 0&&(sn.dfgLUT.value=rv()),ji){if(ve.setValue(N,"toneMappingExposure",C.toneMappingExposure),Ft.needsLights&&be(sn,Ss),bt&&H.fog===!0&&_t.refreshFogUniforms(sn,bt),_t.refreshMaterialUniforms(sn,H,mt,Gt,b.state.transmissionRenderTarget[M.id]),Ft.needsLights&&Ft.numLightProbeGrids>0){let Oe=w,Ke=0;for(let mi of b.state.lightProbeGridArray)mi.texture!==null&&(Oe.textures[Ke]=mi.texture,Oe.min[Ke]=mi.boundingBox.min,Oe.max[Ke]=mi.boundingBox.max,Oe.resolution[Ke]=mi.resolution,Oe.intensity[Ke]=mi.intensity,Ke++);for(let mi in Oe)Oe[mi].length=Ke;sn.probesSH.value=Oe.textures,sn.probesMin.value=Oe.min,sn.probesMax.value=Oe.max,sn.probesResolution.value=Oe.resolution,sn.probesIntensity.value=Oe.intensity}Nr.upload(N,Vt(Ft),sn,Jt)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Nr.upload(N,Vt(Ft),sn,Jt),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&ve.setValue(N,"center",X.center),ve.setValue(N,"modelViewMatrix",X.modelViewMatrix),ve.setValue(N,"normalMatrix",X.normalMatrix),ve.setValue(N,"modelMatrix",X.matrixWorld),H.uniformsGroups!==void 0){let Oe=H.uniformsGroups;for(let Ke=0,mi=Oe.length;Ke<mi;Ke++){let hf=Oe[Ke];vt.update(hf,pn),vt.bind(hf,pn)}}return pn}function be(M,L){M.ambientLightColor.needsUpdate=L,M.sunLights.needsUpdate=L,M.sunLightShadows.needsUpdate=L,M.directionalLights.needsUpdate=L,M.directionalLightShadows.needsUpdate=L,M.pointLights.needsUpdate=L,M.pointLightShadows.needsUpdate=L,M.spotLights.needsUpdate=L,M.spotLightShadows.needsUpdate=L,M.rectAreaLights.needsUpdate=L,M.hemisphereLights.needsUpdate=L}function He(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return tt},this.setRenderTargetTextures=function(M,L,q){let H=Bt.get(M);H.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Bt.get(M.texture).__webglTexture=L,Bt.get(M.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:q,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,L){let q=Bt.get(M);q.__webglFramebuffer=L,q.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(M,L=0,q=0){tt=M,Y=L,W=q;let H=null,X=!1,bt=!1;if(M){let wt=Bt.get(M);if(wt.__useDefaultFramebuffer!==void 0){ft.bindFramebuffer(N.FRAMEBUFFER,wt.__webglFramebuffer),gt.copy(M.viewport),It.copy(M.scissor),ee=M.scissorTest,ft.viewport(gt),ft.scissor(It),ft.setScissorTest(ee),Z=-1;return}else if(wt.__webglFramebuffer===void 0)Jt.setupRenderTarget(M);else if(wt.__hasExternalTextures)Jt.rebindTextures(M,Bt.get(M.texture).__webglTexture,Bt.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Qt=M.depthTexture;if(wt.__boundDepthTexture!==Qt){if(Qt!==null&&Bt.has(Qt)&&(M.width!==Qt.image.width||M.height!==Qt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Jt.setupDepthRenderbuffer(M)}}let Rt=M.texture;(Rt.isData3DTexture||Rt.isDataArrayTexture||Rt.isCompressedArrayTexture)&&(bt=!0);let Xt=Bt.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Xt[L])?H=Xt[L][q]:H=Xt[L],X=!0):M.samples>0&&Jt.useMultisampledRTT(M)===!1?H=Bt.get(M).__webglMultisampledFramebuffer:Array.isArray(Xt)?H=Xt[q]:H=Xt,gt.copy(M.viewport),It.copy(M.scissor),ee=M.scissorTest}else gt.copy(Wt).multiplyScalar(mt).round(),It.copy(se).multiplyScalar(mt).round(),ee=de;if(q!==0&&(H=P),ft.bindFramebuffer(N.FRAMEBUFFER,H)&&ft.drawBuffers(M,H),ft.viewport(gt),ft.scissor(It),ft.setScissorTest(ee),X){let wt=Bt.get(M.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+L,wt.__webglTexture,q)}else if(bt){let wt=L;for(let Rt=0;Rt<M.textures.length;Rt++){let Xt=Bt.get(M.textures[Rt]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Rt,Xt.__webglTexture,q,wt)}}else if(M!==null&&q!==0){let wt=Bt.get(M.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,wt.__webglTexture,q)}Z=-1};function nn(M){let L=Bt.get(M);return(L.__readFormat!==M.format||L.__readType!==M.type)&&(L.__readFormat=M.format,L.__readType=M.type,L.__formatReadable=Te.textureFormatReadable(M.format),L.__typeReadable=Te.textureTypeReadable(M.type)),L}this.readRenderTargetPixels=function(M,L,q,H,X,bt,Ut,wt=0){if(!(M&&M.isWebGLRenderTarget)){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=Bt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ut!==void 0&&(Rt=Rt[Ut]),Array.isArray(Rt)&&(Rt=Rt[0]),Rt){let Xt=ft.getBoundFramebuffer(N.READ_FRAMEBUFFER);ft.bindFramebuffer(N.READ_FRAMEBUFFER,Rt);try{let Qt=M.textures[wt],ge=Qt.format,kt=Qt.type;M.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+wt);let pe=nn(Qt);if(pe.__formatReadable===!1){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(pe.__typeReadable===!1){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=M.width-H&&q>=0&&q<=M.height-X&&N.readPixels(L,q,H,X,lt.convert(ge),lt.convert(kt),bt)}finally{ft.bindFramebuffer(N.READ_FRAMEBUFFER,Xt)}}},this.readRenderTargetPixelsAsync=async function(M,L,q,H,X,bt,Ut,wt=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=Bt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ut!==void 0&&(Rt=Rt[Ut]),Array.isArray(Rt)&&(Rt=Rt[0]),Rt)if(L>=0&&L<=M.width-H&&q>=0&&q<=M.height-X){let Xt=ft.getBoundFramebuffer(N.READ_FRAMEBUFFER);ft.bindFramebuffer(N.READ_FRAMEBUFFER,Rt);let Qt=M.textures[wt],ge=Qt.format,kt=Qt.type;M.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+wt);let pe=nn(Qt);if(pe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(pe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ye=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Ye),N.bufferData(N.PIXEL_PACK_BUFFER,bt.byteLength,N.STREAM_READ),N.readPixels(L,q,H,X,lt.convert(ge),lt.convert(kt),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),ft.bindFramebuffer(N.READ_FRAMEBUFFER,Xt);let Le=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Ed(N,Le,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Ye),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,bt),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(Ye),N.deleteSync(Le),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,L=null,q=0){let H=Math.pow(2,-q),X=Math.floor(M.image.width*H),bt=Math.floor(M.image.height*H),Ut=L!==null?L.x:0,wt=L!==null?L.y:0;Jt.setTexture2D(M,0),ft.activeTexture(N.TEXTURE0),N.copyTexSubImage2D(N.TEXTURE_2D,q,0,0,Ut,wt,X,bt),ft.unbindTexture()},this.copyTextureToTexture=function(M,L,q=null,H=null,X=0,bt=0){let Ut,wt,Rt,Xt,Qt,ge,kt,pe,Ye,Le=M.isCompressedTexture?M.mipmaps[bt]:M.image;if(q!==null)Ut=q.max.x-q.min.x,wt=q.max.y-q.min.y,Rt=q.isBox3?q.max.z-q.min.z:1,Xt=q.min.x,Qt=q.min.y,ge=q.isBox3?q.min.z:0;else{let ve=Math.pow(2,-X);Ut=Math.floor(M.width*ve),wt=Math.floor(M.height*ve),M.isDataArrayTexture?Rt=Le.depth:M.isData3DTexture?Rt=Math.floor(Le.depth*ve):Rt=1,Xt=0,Qt=0,ge=0}H!==null?(kt=H.x,pe=H.y,Ye=H.z):(kt=0,pe=0,Ye=0);let Ce=lt.convert(L.format),dn=lt.convert(L.type),Ft;L.isData3DTexture?(Jt.setTexture3D(L,0),Ft=N.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(Jt.setTexture2DArray(L,0),Ft=N.TEXTURE_2D_ARRAY):(Jt.setTexture2D(L,0),Ft=N.TEXTURE_2D),ft.activeTexture(N.TEXTURE0),ft.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,L.flipY),ft.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),ft.pixelStorei(N.UNPACK_ALIGNMENT,L.unpackAlignment);let yn=ft.getParameter(N.UNPACK_ROW_LENGTH),Me=ft.getParameter(N.UNPACK_IMAGE_HEIGHT),Ms=ft.getParameter(N.UNPACK_SKIP_PIXELS),pn=ft.getParameter(N.UNPACK_SKIP_ROWS),po=ft.getParameter(N.UNPACK_SKIP_IMAGES);ft.pixelStorei(N.UNPACK_ROW_LENGTH,Le.width),ft.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Le.height),ft.pixelStorei(N.UNPACK_SKIP_PIXELS,Xt),ft.pixelStorei(N.UNPACK_SKIP_ROWS,Qt),ft.pixelStorei(N.UNPACK_SKIP_IMAGES,ge);let ji=M.isDataArrayTexture||M.isData3DTexture,Ss=L.isDataArrayTexture||L.isData3DTexture;if(M.isDepthTexture){let ve=Bt.get(M),sn=Bt.get(L),ni=Bt.get(ve.__renderTarget),Oe=Bt.get(sn.__renderTarget);ft.bindFramebuffer(N.READ_FRAMEBUFFER,ni.__webglFramebuffer),ft.bindFramebuffer(N.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer);for(let Ke=0;Ke<Rt;Ke++)ji&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Bt.get(M).__webglTexture,X,ge+Ke),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Bt.get(L).__webglTexture,bt,Ye+Ke)),N.blitFramebuffer(Xt,Qt,Xt+Ut,Qt+wt,kt,pe,kt+Ut,pe+wt,N.DEPTH_BUFFER_BIT,N.NEAREST);ft.bindFramebuffer(N.READ_FRAMEBUFFER,null),ft.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(X!==0||M.isRenderTargetTexture||Bt.has(M)){let ve=Bt.get(M),sn=Bt.get(L);ft.bindFramebuffer(N.READ_FRAMEBUFFER,O),ft.bindFramebuffer(N.DRAW_FRAMEBUFFER,z);for(let ni=0;ni<Rt;ni++)ji?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ve.__webglTexture,X,ge+ni):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ve.__webglTexture,X),Ss?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,sn.__webglTexture,bt,Ye+ni):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,sn.__webglTexture,bt),X!==0?N.blitFramebuffer(Xt,Qt,Xt+Ut,Qt+wt,kt,pe,kt+Ut,pe+wt,N.COLOR_BUFFER_BIT,N.NEAREST):Ss?N.copyTexSubImage3D(Ft,bt,kt,pe,Ye+ni,Xt,Qt,Ut,wt):N.copyTexSubImage2D(Ft,bt,kt,pe,Xt,Qt,Ut,wt);ft.bindFramebuffer(N.READ_FRAMEBUFFER,null),ft.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Ss?M.isDataTexture||M.isData3DTexture?N.texSubImage3D(Ft,bt,kt,pe,Ye,Ut,wt,Rt,Ce,dn,Le.data):L.isCompressedArrayTexture?N.compressedTexSubImage3D(Ft,bt,kt,pe,Ye,Le.width,Le.height,Rt,Ce,Le.data):N.texSubImage3D(Ft,bt,kt,pe,Ye,Ut,wt,Rt,Ce,dn,Le):M.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,bt,kt,pe,Ut,wt,Ce,dn,Le.data):M.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,bt,kt,pe,Le.width,Le.height,Ce,Le.data):N.texSubImage2D(N.TEXTURE_2D,bt,kt,pe,Ut,wt,Ce,dn,Le);ft.pixelStorei(N.UNPACK_ROW_LENGTH,yn),ft.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Me),ft.pixelStorei(N.UNPACK_SKIP_PIXELS,Ms),ft.pixelStorei(N.UNPACK_SKIP_ROWS,pn),ft.pixelStorei(N.UNPACK_SKIP_IMAGES,po),bt===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0&&N.generateMipmap(Ft),ft.unbindTexture()},this.initRenderTarget=function(M){Bt.get(M).__webglFramebuffer===void 0&&Jt.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Jt.setTextureCube(M,0):M.isData3DTexture?Jt.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Jt.setTexture2DArray(M,0):Jt.setTexture2D(M,0),ft.unbindTexture()},this.resetState=function(){Y=0,W=0,tt=null,ft.reset(),Tt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=_e._getDrawingBufferColorSpace(t),e.unpackColorSpace=_e._getUnpackColorSpace()}};var qa=new F;function Qn(n,t,e,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;qa.copy(t),qa[i]=0,qa.normalize();let c=.5*a/(a+o),h=1-qa.angleTo(n)/l;return Math.sign(qa[e])===1?h*c:o/(a+o)+c+c*(1-h)}var Mc=class n extends Jn{constructor(t=1,e=1,i=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new F,c=new F,h=new F(t,e,i).divideScalar(2).subScalar(r),f=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,_=f.length/6,x=new F,p=.5/a;for(let g=0,S=0;g<f.length;g+=3,S+=2)switch(l.fromArray(f,g),c.copy(l),c.x-=Math.sign(c.x)*p,c.y-=Math.sign(c.y)*p,c.z-=Math.sign(c.z)*p,c.normalize(),f[g+0]=h.x*Math.sign(l.x)+c.x*r,f[g+1]=h.y*Math.sign(l.y)+c.y*r,f[g+2]=h.z*Math.sign(l.z)+c.z*r,u[g+0]=c.x,u[g+1]=c.y,u[g+2]=c.z,Math.floor(g/_)){case 0:x.set(1,0,0),d[S+0]=Qn(x,c,"z","y",r,i),d[S+1]=1-Qn(x,c,"y","z",r,e);break;case 1:x.set(-1,0,0),d[S+0]=1-Qn(x,c,"z","y",r,i),d[S+1]=1-Qn(x,c,"y","z",r,e);break;case 2:x.set(0,1,0),d[S+0]=1-Qn(x,c,"x","z",r,t),d[S+1]=Qn(x,c,"z","x",r,i);break;case 3:x.set(0,-1,0),d[S+0]=1-Qn(x,c,"x","z",r,t),d[S+1]=1-Qn(x,c,"z","x",r,i);break;case 4:x.set(0,0,1),d[S+0]=1-Qn(x,c,"x","y",r,t),d[S+1]=1-Qn(x,c,"y","x",r,e);break;case 5:x.set(0,0,-1),d[S+0]=Qn(x,c,"x","y",r,t),d[S+1]=1-Qn(x,c,"y","x",r,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};var le=Math.PI*2,G=384,yp=()=>{let n=document.createElement("canvas");return n.width=n.height=768,[n,n.getContext("2d")]},vp=n=>{let t=n%2147483646+1;return()=>(t=t*16807%2147483647)/2147483647},ov=n=>{let t=7;for(let e of n)t=(t*31+e.charCodeAt(0))%2147483629;return t},Br=n=>{let t=parseInt(n.slice(1),16);return(.3*(t>>16)+.59*(t>>8&255)+.11*(t&255))/255},mp=[[["#ffc53a","#e5332a","#ff8a1f","#fff3dc","#2a0f0a"],"#c8301f"],[["#12264f","#ffcf4a","#3f7be0","#f4ecd8","#0a142c"],"#1d3f86"],[["#f7b2c4","#d81e5b","#7a1f6b","#fff1ec","#3a0c2e"],"#a81c55"],[["#0f7c74","#ffd166","#f25c3b","#f6f1e4","#06302e"],"#0f6a63"],[["#f2e3c2","#d9531e","#5a2d1a","#fffaf0","#2b140b"],"#b1481a"],[["#3a1d7a","#ff4fa0","#25d0d8","#ffe9f6","#160a36"],"#4a2596"],[["#bfe0d4","#1f6f5c","#f2a81d","#fffdf2","#0e322b"],"#1e6a56"],[["#1b1a22","#ff6a2b","#ffc53a","#fbeedb","#08080c"],"#2b2430"],[["#8fc3ee","#1f4fd0","#ff5a4d","#ffffff","#0b1d52"],"#1f52b8"],[["#b9281f","#f7d9a8","#1f2a44","#fff6e6","#3b0806"],"#8f1f1a"],[["#cfe05a","#2f7a3a","#f25c8a","#fdfbe8","#12331a"],"#2f6b34"],[["#e9d6ff","#6a35d8","#ff8a3a","#ffffff","#22104f"],"#5a33b8"],[["#ff8f5a","#7a1638","#ffd89a","#fff4e4","#33071a"],"#9c2a3f"],[["#2f3e46","#e9c46a","#84a98c","#f1efe3","#141c20"],"#3a5560"]],lv={"United States":["#1f3f8a","#d62839","#ffffff"],Canada:["#ffffff","#d62420","#d62420"],Mexico:["#0b7a4b","#d0202e","#ffffff"],Cuba:["#1a3fa0","#d0202e","#ffffff"],Jamaica:["#0b8a43","#ffd21f","#111111"],"Dominican Republic":["#12307c","#d0202e","#ffffff"],"Puerto Rico":["#ed2939","#1f5fc4","#ffffff"],Colombia:["#ffd21f","#1a3fa0","#d0202e"],Brazil:["#0b9a48","#ffdf1f","#1a3fa0"],Argentina:["#7cb9ea","#f7b72a","#ffffff"],Chile:["#1a3fa0","#d62a1f","#ffffff"],Peru:["#d91e2e","#ffffff","#d91e2e"],Uruguay:["#ffffff","#2f74d0","#f7b72a"],"United Kingdom":["#14297a","#cf1b2f","#ffffff"],Ireland:["#169b56","#ff8a3a","#ffffff"],France:["#1c3fa8","#ed2f3f","#ffffff"],Belgium:["#111111","#f7d32a","#ed2f3f"],Netherlands:["#21468b","#c8202f","#ff7a1a"],Germany:["#111111","#dd1f1f","#ffce1f"],Austria:["#ed2939","#ffffff","#ed2939"],Switzerland:["#da291c","#ffffff","#ffffff"],Spain:["#c8161d","#f7bf1f","#f7bf1f"],Portugal:["#0b6b3a","#e02020","#ffe11f"],Italy:["#0b9246","#ce2b37","#ffffff"],Greece:["#0d5eaf","#ffffff","#ffffff"],Serbia:["#0c4076","#c6363c","#ffffff"],Romania:["#12307c","#fcd116","#ce1126"],Moldova:["#0f4aae","#ffd200","#cc092f"],Bulgaria:["#0b966e","#d62612","#ffffff"],Hungary:["#477050","#ce2939","#ffffff"],Czechia:["#11457e","#d7141a","#ffffff"],Poland:["#ffffff","#dc143c","#dc143c"],Ukraine:["#1f63c8","#ffd61f","#ffd61f"],Estonia:["#3a8fd8","#111111","#ffffff"],Finland:["#ffffff","#123f86","#123f86"],Sweden:["#0f5aa8","#fecc1f","#fecc1f"],Norway:["#c21a33","#12306a","#ffffff"],Denmark:["#c8102e","#ffffff","#ffffff"],Iceland:["#0f4a96","#dc1e35","#ffffff"],Armenia:["#d90012","#1f3fa8","#f2a81f"],Turkey:["#e30a17","#ffffff","#ffffff"],Israel:["#ffffff","#1f4fc0","#1f4fc0"],Lebanon:["#ffffff","#0b9a55","#ed1c24"],Egypt:["#ce1126","#111111","#e0b030"],Algeria:["#0b6b3a","#d21034","#ffffff"],Morocco:["#c1272d","#0b6b3a","#0b6b3a"],Mali:["#14b53a","#fcd116","#ce1126"],Senegal:["#0b8a43","#fdef42","#e31b23"],Nigeria:["#0b8a50","#ffffff","#ffffff"],Ghana:["#cf0921","#fcd20f","#0b6b3f"],Cameroon:["#0b7a5e","#ce1126","#fcd116"],"Cape Verde":["#12309a","#f7d116","#cf2027"],Ethiopia:["#0b9a38","#fcdd09","#da121a"],Kenya:["#111111","#bb1a1a","#0b7a3a"],Angola:["#cc092f","#111111","#ffcb00"],"South Africa":["#0b7a4d","#ffb612","#de3831"],India:["#ff9933","#138808","#1a2f9a"],Pakistan:["#0a5a28","#ffffff","#ffffff"],Iran:["#239f40","#da0000","#ffffff"],Mongolia:["#c4272f","#1f5fc0","#f9cf02"],Taiwan:["#fe1a1a","#12209a","#ffffff"],Japan:["#fffaf2","#bc002d","#bc002d"],"South Korea":["#ffffff","#cd2e3a","#1247a0"],Thailand:["#2d2a6a","#d5202f","#ffffff"],Vietnam:["#da251d","#ffe11f","#ffe11f"],Indonesia:["#ed1c24","#ffffff","#ffffff"],Malaysia:["#0f1f7a","#ffcc1f","#cc0f1f"],Philippines:["#1238a8","#ce1126","#fcd116"],Australia:["#12207c","#e4002b","#ffcd1f"],"New Zealand":["#12207c","#cc142b","#ffffff"]},Re=(n,t)=>{n.fillStyle=t,n.fillRect(0,0,768,768)},ke=(n,t,e,i,s)=>{n.fillStyle=s,n.beginPath(),n.arc(t,e,i,0,le),n.fill()},Tn=(n,t,e)=>{n.fillStyle=e,n.beginPath(),t.forEach(i=>n.lineTo(...i)),n.closePath(),n.fill()},ks=(n,t,e,i,s,r=0)=>{n.save(),n.translate(t,e),n.rotate(r),n.scale(i,i),n.fillStyle=s,n.beginPath(),n.moveTo(0,.92),n.bezierCurveTo(-1.5,-.1,-.95,-1.1,0,-.42),n.bezierCurveTo(.95,-1.1,1.5,-.1,0,.92),n.fill(),n.restore()},ps=(n,t,e,i,s,r=5,a=.42,o=0)=>{let l=[];for(let c=0;c<r*2;c++){let h=c%2?i*a:i,f=o-Math.PI/2+c*Math.PI/r;l.push([t+Math.cos(f)*h,e+Math.sin(f)*h])}Tn(n,l,s)},gp=(n,t,e,i,s,r=1)=>{n.strokeStyle=s,n.lineWidth=i*.055,n.lineCap="round",n.beginPath(),n.moveTo(t,e),n.quadraticCurveTo(t+r*i*.05,e-i*.55,t+r*i*.22,e-i),n.stroke();let a=t+r*i*.22,o=e-i;n.fillStyle=s;for(let[l,c]of[[-2.9,.52],[-2.35,.5],[-1.75,.4],[-1.2,.44],[-.6,.52],[-.1,.48],[.4,.34],[2.8,.34]]){let h=a+Math.cos(l)*i*c,f=o+Math.sin(l)*i*c*.7+i*.12;n.beginPath(),n.moveTo(a,o),n.quadraticCurveTo((a+h)/2,Math.min(o,f)-i*.16,h,f),n.quadraticCurveTo((a+h)/2,Math.min(o,f)-i*.02,a,o+i*.03),n.fill()}},wc={heart(n,t,e){Re(n,t[0]);let i=7;for(let s=0;s<i;s++)ks(n,G,G+26,420-s*52,t[[1,3,2,1,3,2,1][s]]);for(let s=0;s<9;s++){let r=e()*le;ks(n,G+Math.cos(r)*340,G+Math.sin(r)*340,16+e()*20,t[s%2?3:2],e()-.5)}},hearts(n,t,e){Re(n,t[0]);let i=9;for(let s=0;s<i;s++){let r=s/i*le;ks(n,G+Math.cos(r)*258,G+Math.sin(r)*258,82,t[s%2?1:2],r+Math.PI/2),ks(n,G+Math.cos(r)*262,G+Math.sin(r)*262,44,t[3],r+Math.PI/2)}},lovers(n,t,e){Re(n,t[1]);for(let i=0;i<9;i++)for(let s=0;s<9;s++)ks(n,i*92+s%2*46,s*84+30,26,t[2]);ks(n,G,G+30,330,t[3]),ks(n,G,G+30,285,t[0])},rise(n,t,e){Re(n,t[0]);for(let i=0;i<13;i++){let s=Math.PI+i/13*Math.PI,r=Math.PI/26;i%2===0&&Tn(n,[[G,470],[G+Math.cos(s)*700,470+Math.sin(s)*700],[G+Math.cos(s+r*2)*700,470+Math.sin(s+r*2)*700]],t[2])}ke(n,G,470,238,t[1]),ke(n,G,470,190,t[3]);for(let i=0;i<6;i++){n.fillStyle=t[[4,1,2,4,3,2][i]],n.beginPath(),n.moveTo(0,768);for(let s=0;s<=768;s+=8)n.lineTo(s,486+i*46+Math.sin(s*.016+i*1.9)*12);n.lineTo(768,768),n.fill()}},star(n,t,e){Re(n,t[0]),ps(n,G,G,400,t[2],16,.62),ps(n,G,G,330,t[1],16,.7,.2),ps(n,G,G,262,t[3],16,.78)},umbrella(n,t,e){wc.rain(n,[t[0],t[1],t[0],t[3],t[4]],e),n.fillStyle=t[0],n.fillRect(120,60,540,250);let i=8;for(let s=0;s<i;s++){let r=Math.PI+s/i*Math.PI,a=Math.PI+(s+1)/i*Math.PI;n.fillStyle=t[s%2?3:1],n.beginPath(),n.moveTo(G,96),n.quadraticCurveTo(G+Math.cos(r)*300,110+(1+Math.sin(r))*100,G+Math.cos(r)*330,372),n.quadraticCurveTo(G+(Math.cos(r)+Math.cos(a))*165,322,G+Math.cos(a)*330,372),n.quadraticCurveTo(G+Math.cos(a)*300,110+(1+Math.sin(a))*100,G,96),n.fill()}n.strokeStyle=t[4],n.lineWidth=16,n.lineCap="round",n.beginPath(),n.moveTo(G,80),n.lineTo(G,610),n.arc(G+40,610,40,Math.PI,0,!0),n.stroke()},moon(n,t,e){Re(n,t[4]);for(let s=0;s<60;s++)ke(n,e()*768,e()*520,1+e()*3,t[3]);ke(n,G,330,232,t[3]),ke(n,G,330,208,t[1]);for(let[s,r,a]of[[300,190,26],[470,230,36],[430,420,22],[270,440,30]])ke(n,s,r,a,t[2]);let i=(s,r,a)=>{n.fillStyle=a,n.beginPath(),n.moveTo(0,768);for(let o=0;o<=768;o+=32)n.lineTo(o,s-Math.abs(Math.sin(o*.011+r))*150);n.lineTo(768,768),n.fill()};i(600,1,t[0]),i(680,2.2,t[2]),i(748,.4,t[4])},ball(n,t,e){Re(n,t[0]);for(let i=0;i<20;i++){let s=i/20*le;i%2&&Tn(n,[[G,G],[G+Math.cos(s)*500,G+Math.sin(s)*500],[G+Math.cos(s+.31)*500,G+Math.sin(s+.31)*500]],t[2])}ke(n,G,G,268,t[4]);for(let i=-7;i<7;i++){let s=i/7,r=(i+1)/7,a=Math.sqrt(Math.max(0,1-((s+r)/2)**2))*262;for(let o=-8;o<8;o++){let l=Math.sin(o/8*Math.PI/2)*a,c=Math.sin((o+1)/8*Math.PI/2)*a,h=e();n.fillStyle=h>.8?t[3]:h>.5?t[1]:h>.25?t[2]:t[0],n.fillRect(G+l+2,G+s*262+2,c-l-4,33)}}ps(n,260,230,76,t[3],4,.13),ps(n,560,500,50,t[3],4,.13)},sun(n,t,e){Re(n,t[0]);let i=14+(e()*4|0)*2;for(let s=0;s<i;s++){let r=s/i*le,a=le/i*.5;Tn(n,[[G+Math.cos(r-a*.5)*150,G+Math.sin(r-a*.5)*150],[G+Math.cos(r-a*.5)*420,G+Math.sin(r-a*.5)*420],[G+Math.cos(r+a*.5)*420,G+Math.sin(r+a*.5)*420],[G+Math.cos(r+a*.5)*150,G+Math.sin(r+a*.5)*150]],t[s%2?1:2])}ke(n,G,G,236,t[1]),ke(n,G,G,212,t[3]),ke(n,G,G,188,t[2])},night(n,t,e){let i=n.createLinearGradient(0,0,0,768);i.addColorStop(0,t[4]),i.addColorStop(1,t[0]),Re(n,i);for(let r=0;r<46;r++){let a=e()*le,o=150+e()*225;r%6?ke(n,G+Math.cos(a)*o,G+Math.sin(a)*o,1.5+e()*3.5,t[3]):ps(n,G+Math.cos(a)*o,G+Math.sin(a)*o,10+e()*12,t[1],4,.3)}ke(n,545,190,92,t[1]),n.save(),n.globalCompositeOperation="source-atop",ke(n,508,168,82,t[4]),n.restore();let s=-10;for(;s<768;){let r=34+e()*46,a=70+e()*130;n.fillStyle=t[4],n.fillRect(s,768-a-40,r,a+40),n.fillStyle=t[1];for(let o=0;o<3;o++)for(let l=0;l<7;l++)e()<.4&&n.fillRect(s+7+o*r/3.4,768-a-28+l*22,6,9);s+=r+4}},rain(n,t,e){Re(n,t[0]),n.lineCap="round";for(let i=0;i<90;i++){let s=e()*820-20,r=190+e()*600,a=22+e()*46;n.strokeStyle=t[i%3?3:1],n.globalAlpha=.9,n.lineWidth=4+e()*5,n.beginPath(),n.moveTo(s,r),n.lineTo(s-a*.32,r+a),n.stroke()}n.globalAlpha=1;for(let[i,s,r,a]of[[220,170,88,2],[330,120,112,2],[460,130,104,2],[570,178,84,2],[260,205,70,3],[370,190,84,3],[490,205,74,3]])ke(n,i,s,r,t[a]);n.fillStyle=t[3],n.fillRect(215,200,330,78)},fire(n,t,e){Re(n,t[4]);for(let[i,s,r]of[[1,t[1],0],[.74,t[2],.13],[.5,t[3],.26]]){n.fillStyle=s,n.beginPath();let a=13;for(let o=0;o<=a;o++){let l=o/a*le+r,c=(o+.5)/a*le+r,h=384-190*i*(.72+.5*Math.abs(Math.sin(o*5.3+1)));o||n.moveTo(G+Math.cos(l)*400,G+Math.sin(l)*400),n.quadraticCurveTo(G+Math.cos(l+.12)*(h+70),G+Math.sin(l+.12)*(h+70),G+Math.cos(c-.1)*h,G+Math.sin(c-.1)*h),n.quadraticCurveTo(G+Math.cos(c+.16)*(h+90),G+Math.sin(c+.16)*(h+90),G+Math.cos(l+le/a)*400,G+Math.sin(l+le/a)*400)}n.arc(G,G,420,0,le),n.fill("evenodd")}},disco(n,t,e){Re(n,t[4]);for(let i=384,s=0;i>120;s++){let r=22+30*(i-110)/280,a=Math.round(le*i/(r*1.12));for(let o=0;o<a;o++){let l=o/a*le+s*.07,c=le/a*.46,h=.5+.5*Math.sin(l*2+s*.9+e()*.9),f=h>.86?t[3]:h>.62?t[1]:h>.32?t[2]:t[0];Tn(n,[[G+Math.cos(l-c)*i,G+Math.sin(l-c)*i],[G+Math.cos(l+c)*i,G+Math.sin(l+c)*i],[G+Math.cos(l+c)*(i-r+5),G+Math.sin(l+c)*(i-r+5)],[G+Math.cos(l-c)*(i-r+5),G+Math.sin(l-c)*(i-r+5)]],f)}i-=r}ps(n,215,190,70,t[3],4,.13),ps(n,590,540,48,t[3],4,.13)},road(n,t,e){Re(n,t[0]),ke(n,G,330,230,t[1]);for(let s=0;s<6;s++)n.fillStyle=t[0],n.fillRect(0,210+s*30,768,3+s*2.4);let i=(s,r,a,o)=>{n.fillStyle=o,n.beginPath(),n.moveTo(0,768);for(let l=0;l<=768;l+=12)n.lineTo(l,s+Math.sin(l*a+r)*34);n.lineTo(768,768),n.fill()};i(430,e()*6,.01,t[2]),i(500,e()*6,.013,t[4]),Tn(n,[[G-26,470],[G+26,470],[G+260,768],[G-260,768]],t[4]),Tn(n,[[G-22,470],[G+22,470],[G+236,768],[G-236,768]],"#2b2b30");for(let s=0;s<6;s++){let r=(s/6)**1.6,a=((s+.5)/6)**1.6;Tn(n,[[G-2-r*12,470+r*300],[G+2+r*12,470+r*300],[G+2+a*12,470+a*300],[G-2-a*12,470+a*300]],t[3])}},eye(n,t,e){Re(n,t[0]);for(let i=0;i<26;i++){let s=i/26*le;n.strokeStyle=t[4],n.lineWidth=11,n.lineCap="round",n.beginPath(),n.moveTo(G+Math.cos(s)*372,G+Math.sin(s)*270),n.lineTo(G+Math.cos(s)*430,G+Math.sin(s)*350),n.stroke()}n.fillStyle=t[3],n.beginPath(),n.moveTo(8,G),n.quadraticCurveTo(G,0,760,G),n.quadraticCurveTo(G,768,8,G),n.fill(),n.strokeStyle=t[4],n.lineWidth=16,n.stroke(),ke(n,G,G,190,t[1]);for(let i=0;i<40;i++){let s=i/40*le;n.strokeStyle=t[i%2?2:4],n.lineWidth=5,n.beginPath(),n.moveTo(G+Math.cos(s)*140,G+Math.sin(s)*140),n.lineTo(G+Math.cos(s)*184,G+Math.sin(s)*184),n.stroke()}},beach(n,t,e){Re(n,t[0]),ke(n,G,330,215,t[1]),ke(n,G,330,176,t[2]);for(let i=0;i<6;i++){n.fillStyle=i%2?t[3]:t[[2,1,4][i/2|0]],n.beginPath(),n.moveTo(0,768);for(let s=0;s<=768;s+=8)n.lineTo(s,500+i*42+Math.sin(s*.024+i*1.4)*16);n.lineTo(768,768),n.fill()}gp(n,150,590,370,t[4],1),gp(n,640,560,300,t[4],-1)},flower(n,t,e){Re(n,t[0]);let i=7+(e()*4|0);for(let[s,r,a,o,l]of[[250,150,96,t[2],.5],[220,150,84,t[1],0],[180,96,44,t[3],0]])for(let c=0;c<i;c++){let h=(c+l)/i*le;n.save(),n.translate(G+Math.cos(h)*s,G+Math.sin(h)*s),n.rotate(h),n.fillStyle=o,n.beginPath(),n.ellipse(0,0,r,a*8/i,0,0,le),n.fill(),n.restore()}},bolt(n,t,e){Re(n,t[0]);let i=9;for(let s=0;s<i;s++){let r=s/i*le+.2;n.save(),n.translate(G,G),n.rotate(r),Tn(n,[[120,-20],[262,-52],[232,-6],[420,-34],[250,62],[276,14],[120,34]],t[s%2?1:2]),Tn(n,[[150,-10],[240,-30],[212,4],[350,-10],[262,36],[280,6],[150,18]],t[3]),n.restore()}},op(n,t,e){Re(n,t[3]);let i=24,s=8;for(let r=0;r<s;r++)for(let a=0;a<i;a++)if((a+r)%2){let o=400*(1-r/s)**1.25+20,l=400*(1-(r+1)/s)**1.25+20,c=a/i*le+r*.16,h=c+le/i,f=c+.16,u=h+.16;Tn(n,[[G+Math.cos(c)*o,G+Math.sin(c)*o],[G+Math.cos(h)*o,G+Math.sin(h)*o],[G+Math.cos(u)*l,G+Math.sin(u)*l],[G+Math.cos(f)*l,G+Math.sin(f)*l]],t[r%3===0?1:4])}},planet(n,t,e){Re(n,t[4]);for(let i=0;i<70;i++)ke(n,e()*768,e()*768,1+e()*3.4,t[i%4?3:1]);ke(n,G,G,236,t[1]),n.save(),n.beginPath(),n.arc(G,G,236,0,le),n.clip();for(let i=0;i<6;i++)n.fillStyle=t[i%2?2:0],n.beginPath(),n.ellipse(G,190+i*80,280,18+e()*16,-.16,0,le),n.fill();n.restore(),n.lineWidth=24;for(let[i,s]of[[372,t[2]],[334,t[3]]])n.strokeStyle=s,n.beginPath(),n.ellipse(G,G,i,i*.3,-.42,-.35,Math.PI+.35),n.stroke();ke(n,640,150,34,t[2])},crown(n,t,e){Re(n,t[0]);for(let i=0;i<18;i++){let s=i/18*le;n.save(),n.translate(G,G),n.rotate(s),Tn(n,[[215,0],[262,-30],[400,0],[262,30]],t[i%2?1:2]),Tn(n,[[232,0],[264,-14],[330,0],[264,14]],t[3]),n.restore()}Tn(n,[[190,300],[150,96],[272,196],[384,60],[496,196],[618,96],[578,300]],t[1]);for(let[i,s]of[[150,92],[384,54],[618,92]])ke(n,i,s,22,t[3])},spiral(n,t,e){Re(n,t[3]);let i=5+(e()*3|0),s=2.2+e()*1.6;for(let r=0;r<i;r++){n.fillStyle=t[[1,2,4,1,2,0,4,1][r]],n.beginPath();for(let a=0;a<=60;a++){let o=90+a*5.4,l=r/i*le+a/60*s;n.lineTo(G+Math.cos(l)*o,G+Math.sin(l)*o)}for(let a=60;a>=0;a--){let o=90+a*5.4,l=(r+.55)/i*le+a/60*s;n.lineTo(G+Math.cos(l)*o,G+Math.sin(l)*o)}n.fill()}},grid(n,t,e){let i=n.createLinearGradient(0,0,0,470);i.addColorStop(0,t[4]),i.addColorStop(1,t[0]),Re(n,i);let s=n.createLinearGradient(0,130,0,470);s.addColorStop(0,t[2]),s.addColorStop(1,t[1]),ke(n,G,350,240,s),n.fillStyle=t[0];for(let r=0;r<6;r++)n.fillRect(100,340+r*24,568,3+r*2.6);n.fillStyle=t[4],n.fillRect(0,484,768,300),n.strokeStyle=t[2],n.lineWidth=3.5;for(let r=-16;r<=16;r++)n.beginPath(),n.moveTo(G+r*24,484),n.lineTo(G+r*130,768),n.stroke();for(let r=0;r<9;r++){let a=484+284*(r/8)**1.9;n.beginPath(),n.moveTo(0,a),n.lineTo(768,a),n.stroke()}},memphis(n,t,e){Re(n,t[0]),n.lineCap="round";for(let i=0;i<34;i++){let s=i*2.4,r=150+i/34*225,a=t[[1,2,3,4][i%4]];n.save(),n.translate(G+Math.cos(s)*r,G+Math.sin(s)*r),n.rotate(e()*6),n.fillStyle=n.strokeStyle=a,n.lineWidth=13;let o=i%5;if(o===0){n.beginPath();for(let l=0;l<5;l++)n.lineTo(l*24-48,l%2?17:-17);n.stroke()}else if(o===1)Tn(n,[[0,-36],[34,26],[-34,26]],a);else if(o===2)n.beginPath(),n.arc(0,0,25,0,le),n.stroke();else if(o===3)n.fillRect(-26,-26,52,52);else for(let l=0;l<9;l++)ke(n,l%3*18-18,(l/3|0)*18-18,5,a);n.restore()}},waves(n,t,e){Re(n,t[0]);let i=e()*6;for(let s=0;s<16;s++){n.fillStyle=t[[1,3,2,4,0][s%5]],n.beginPath(),n.moveTo(0,768);for(let r=0;r<=768;r+=8)n.lineTo(r,20+s*48+Math.sin(r*.0105+i+s*.42)*46+Math.sin(r*.024+s)*12);n.lineTo(768,768),n.fill()}},splat(n,t,e){Re(n,t[3]);for(let i=0;i<300;i++){let s=e()*le,r=120+e()*270,a=t[[1,2,4,1,0][i%5]];n.save(),n.translate(G,G),n.rotate(s),n.fillStyle=a,n.beginPath(),n.ellipse(r,0,6+e()**3*78,2+e()**2*15,0,0,le),n.fill(),n.restore()}},rings(n,t,e){Re(n,t[4]);let i=9;for(let s=0;s<i;s++)ke(n,G+(e()-.5)*26,G+(e()-.5)*26,390-s*30,t[[1,3,2,0,1,4,3,2,1][s]])},blocks(n,t,e){Re(n,t[0]);for(let i=0;i<6;i++)for(let s=0;s<6;s++){let r=i*128,a=s*128,o=e()*6|0;if(n.fillStyle=t[e()*5|0],n.fillRect(r,a,128,128),n.fillStyle=t[e()*5|0],n.beginPath(),o<4){let l=r+(o&1)*128,c=a+(o>>1)*128;n.moveTo(l,c),n.arc(l,c,128,[0,1,3,2][o]*Math.PI/2,([0,1,3,2][o]+1)*Math.PI/2)}else o===4?n.arc(r+64,a+64,46,0,le):(n.moveTo(r,a),n.lineTo(r+128,a),n.lineTo(r,a+128));n.fill()}}},cv=[["rain",/\b(rain|raindrops|umbrella|tears?|cry|crying|river|water|waterfalls|storm|riders|bridge)\b/],["fire",/\b(fire|hot|burn|flame|hell|herre|sweat|disturbia|heat)\b/],["night",/\b(night|nights|moon|midnight|dreams?|dreaming|sleep|nightcall|lights?|tonight|dark|after hours|whisper|monday|christmas|silent)\b/],["disco",/\b(danc\w*|disco|groove|freak|queen|funk|party|boogie|twist|feeling|yeah|macarena|dynamite|mirror)\b/],["beach",/\b(beach|california|surfin|island|despacito|sea|ocean|bay|vibrations|havana|summer|kokomo|usa|africa)\b/],["road",/\b(road|drive|car|highway|run|ride|home|leaving|train|truckin|town|walk|walking|streets?|country|alabama|hotel|america\w*)\b/],["heart",/\b(love|loves|loving|lover|heart|hearts|baby|kiss|kisses|mine|belong|romance|valentine|darling|marry|always|swear|together|hold|honey)\b/],["flower",/\b(flowers?|roses?|girl|girls|woman|lady|sugar|sweet|candy|orchid|bloom|garden|beautiful|pretty|redbone)\b/],["sun",/\b(sun|sunshine|sunflower|sunday|morning|day|days|happy|good|shine|smile|wonderful|golden|summertime|joy|lovely)\b/],["eye",/\b(eyes?|look|see|watch|face|bad guy|private|vision|tiger)\b/],["bolt",/\b(power|stronger|thunder|shock|electric|jump|believer|rock|lose|gym|kill|collapse|champions?|roar|crazy|toxic|flash|venus)\b/],["planet",/\b(world|heaven|sky|stars?|space|planet|earth|universe|rocket|angel|imagine|halo|fly|2525|telstar)\b/],["crown",/\b(king|royals?|money|gold|diamonds?|rich|prince|crown|jewel|material|god's)\b/],["op",/\b(roll|abc|crazy|spin|round|turn|hey|mind|boy)\b/]],_p={40:["sun","rings","waves","op"],50:["rings","op","spiral","blocks"],60:["spiral","flower","op","waves","rings"],70:["waves","spiral","sun","rings"],80:["grid","memphis","bolt","blocks"],90:["memphis","splat","blocks","op"],0:["splat","planet","rings","blocks"],10:["blocks","waves","splat","spiral"],20:["spiral","splat","blocks","planet"]},hv={"That summer":"beach","Night drive":"road",Rain:"rain",Party:"disco",Gym:"bolt"},uv={night:[1,5,7,13,11],rain:[1,8,13,6,11,5],fire:[0,7,12],beach:[0,12,8,3,2],heart:[2,9,12,11,0,5,8,10],sun:[0,4,6,8,3,12,10],road:[12,4,7,5,0,3],disco:[5,7,11,1,3,2,12],grid:[5,11,7,2]},bu={heart:["heart","hearts","lovers"],sun:["sun","rise","star"],night:["night","moon"],disco:["disco","ball"]},wu=new Map;function zs(n){let t=n.t+"|"+(n.a||"")+"|"+(n.country||"");if(wu.has(t))return wu.get(t);let e=ov(t),i=n.y||1990,s=i<1950?40:Math.floor(i/10)%10*10,r=(n.t||"").toLowerCase(),a=cv.find(d=>d[1].test(r))?.[0];a||(a=hv[n.n]||_p[s][e%_p[s].length]);let o=uv[a];bu[a]&&(a=bu[a][(e>>5)%bu[a].length]),/umbrella/.test(r)&&(a="umbrella");let l=o?o[(e>>3)%o.length]:(e>>3)%mp.length,[c,h]=mp[l],f=n.country&&lv[n.country];if(f){let d=f.find(p=>Br(p)>.7)||"#fff6e6",_=f.find(p=>Br(p)<.25)||"#17161a";c=[f[0],f[1],f[2]===f[1]?d===f[1]?f[0]:d:f[2],d,_];let x=[...f].filter(p=>Br(p)<.52).sort((p,g)=>xp(g)-xp(p))[0]||"#8c2a2a";h=fv(x,"#1a1210",Br(x)>.4?.3:.16)}let u={m:a,P:c,page:h,h:e};return wu.set(t,u),u}var Tu=n=>[1,3,5].map(t=>parseInt(n.slice(t,t+2),16)),xp=n=>{let t=Tu(n);return Math.max(...t)-Math.min(...t)},fv=(n,t,e)=>{let i=Tu(n),s=Tu(t);return"#"+i.map((r,a)=>Math.round(r+(s[a]-r)*e).toString(16).padStart(2,"0")).join("")};function Mp(n){let[t,e]=yp(),{m:i,P:s,h:r}=zs(n);e.beginPath(),e.arc(G,G,384,0,le),e.clip(),wc[i](e,s,vp(r));let a=Br(s[4])<.35?s[4]:"#17161a";e.strokeStyle=a,e.lineWidth=62,e.beginPath(),e.arc(G,G,353,0,le),e.stroke(),e.fillStyle=Br(s[3])>.5?s[3]:"#fff6e6",e.textAlign="center",e.textBaseline="middle";let o=(n.country?`${n.country}  \u2605  ${n.t}  \u2605  `:`${n.t}  \u2605  ${(n.a||"").split(/ featuring | with /)[0]}  \u2605  `).toUpperCase();e.font="35px 'Bowlby One'";let l=e.measureText(o).width,c=le*350,h=Math.max(1,Math.round(c/l)),f=Math.min(1.12,c/(l*h)),u=o.repeat(h);c/(l*h)<1&&(e.font=`${35*Math.max(.5,c/(l*h))}px 'Bowlby One'`);let d=c/e.measureText(u).width,_=-Math.PI/2;for(let x of u){let p=e.measureText(x).width*d/350;e.save(),e.translate(G+Math.cos(_+p/2)*352,G+Math.sin(_+p/2)*352),e.rotate(_+p/2+Math.PI/2),e.fillText(x,0,0),e.restore(),_+=p}e.lineWidth=1;for(let x=136;x<322;x+=3)e.strokeStyle=x%2?"rgba(0,0,0,.13)":"rgba(255,255,255,.07)",e.beginPath(),e.arc(G,G,x,0,le),e.stroke();for(let x of[322,268,218,172])e.strokeStyle="rgba(0,0,0,.30)",e.lineWidth=2.5,e.beginPath(),e.arc(G,G,x,0,le),e.stroke();return t}var i1=Object.keys(wc),Sp=(n,t)=>{let{m:e,P:i,h:s}=zs(t);return wc[e](n,i,vp(s)),i};function bp(n){let[t,e]=yp();e.beginPath(),e.arc(G,G,384,0,le),e.clip(),e.fillStyle="#111",e.fillRect(0,0,768,768),e.drawImage(n,0,0,768,768),e.lineWidth=1;for(let i=142;i<366;i+=3)e.strokeStyle=i%2?"rgba(0,0,0,.12)":"rgba(255,255,255,.06)",e.beginPath(),e.arc(G,G,i,0,le),e.stroke();for(let i of[366,318,262,206,142])e.strokeStyle="rgba(0,0,0,.28)",e.lineWidth=2.5,e.beginPath(),e.arc(G,G,i,0,le),e.stroke();return e.strokeStyle="#0d0c0e",e.lineWidth=16,e.beginPath(),e.arc(G,G,377,0,le),e.stroke(),e.strokeStyle="rgba(255,255,255,.35)",e.lineWidth=2,e.beginPath(),e.arc(G,G,15,0,le),e.stroke(),e.fillStyle="#141316",e.beginPath(),e.arc(G,G,10,0,le),e.fill(),t}var dv=n=>{let t=n.map(e=>e<=.04?e/12.92:((e+.055)/1.055)**2.4);return .2126*t[0]+.7152*t[1]+.0722*t[2]},Sc=(n,t,e)=>{let i=t*Math.min(e,1-e),s=r=>{let a=(r+n/30)%12;return e-i*Math.max(-1,Math.min(a-3,9-a,1))};return[s(0),s(8),s(4)]},bc=n=>"#"+n.map(t=>Math.round(Math.max(0,Math.min(1,t))*255).toString(16).padStart(2,"0")).join("");function Au(n){let t=document.createElement("canvas");t.width=t.height=40;let e=t.getContext("2d",{willReadFrequently:!0});e.drawImage(n,0,0,40,40);let i=e.getImageData(0,0,40,40).data,s=24,r=Array.from({length:s},()=>({x:0,y:0,w:0,s:0,n:0})),a=0,o=0,l=0;for(let A=0;A<i.length;A+=4){let b=i[A]/255,m=i[A+1]/255,y=i[A+2]/255,R=Math.max(b,m,y),C=Math.min(b,m,y),D=R-C,U=(R+C)/2;if(o+=U,D<.045||R<.07)continue;let P=R===b?(m-y)/D%6:R===m?(y-b)/D+2:(b-m)/D+4;P=(P+6)%6;let O=D/(1-Math.abs(2*U-1)+.02),z=Math.pow(D,1.15)*Math.pow(R,.4),Y=r[Math.floor(P/6*s)%s];Y.x+=Math.cos(P*Math.PI/3)*z,Y.y+=Math.sin(P*Math.PI/3)*z,Y.w+=z,Y.s+=Math.min(1,O)*z,Y.n++,a+=z,l+=D}o/=1600,l/=1600;let c=.2+.27*Math.min(1,o*1.35);if(l<.022||a<9){let A=.15+o*.22,b=Sc(28,.06,A),m=Sc(28,.07,A+.1);return{a:bc(b),b:bc(m)}}let h=A=>{let b=null;for(let m=0;m<s;m++){if(A!=null&&Math.abs((m-A+s*1.5)%s-s/2)<3.2)continue;let y=[m,(m+1)%s,(m+s-1)%s],R=r[m].w+.6*(r[y[1]].w+r[y[2]].w);(!b||R>b.w)&&(b={i:m,w:R,x:y.reduce((C,D)=>C+r[D].x,0),y:y.reduce((C,D)=>C+r[D].y,0),s:y.reduce((C,D)=>C+r[D].s,0)/(y.reduce((C,D)=>C+r[D].w,0)||1)})}return b},f=A=>(Math.atan2(A.y,A.x)/Math.PI*180+360)%360,u=h(),d=h(u.i),_=A=>A>8&&A<48;_(f(u))&&u.s<.62&&d&&!_(f(d))&&d.w>u.w*.42&&([u,d]=[d,u]);let x=Math.min(1,l/.16),p=A=>Math.min(.8,Math.max(.16+.22*x,A.s*(.8+.25*x))),g=(A,b,m,y)=>{let R=Sc(A,b,m);for(;dv(R)>y&&m>.1;)R=Sc(A,b,m-=.008);return R},S=g(f(u),p(u),c+.04*x,.125),w=d&&d.w>u.w*.16?g(f(d),p(d)*.9,c+.13,.2):g(f(u),p(u)*.92,c+.13,.2);return{a:bc(S),b:bc(w)}}var Tp=n=>n.im?bp(n.im):Mp(n),pv={40:["#1d2b45","#ead9ac","#b5382a","#d99a3c"],50:["#f3e6c8","#e4572e","#2a9d8f","#1f2a44","#f2b134"],60:["#f6c026","#e5332a","#2b2f77","#f7efe0","#e86fa0"],70:["#f2dfb8","#d9531e","#f2a81d","#5a2d1a","#8c2f1b"],80:["#1b1036","#ff2e88","#23d5d5","#ffd23f","#6a35ff"],90:["#0f7c74","#ffce2e","#ef4a5d","#3d2b8f","#f6f1e4"],0:["#dfe6ec","#2a62d9","#10192b","#9bd13c","#ff7a1a"],10:["#f5b7a5","#26324a","#f26457","#fbeee3","#4fa3a5"],20:["#c9f04d","#141414","#7d5cff","#ff8fc7","#f2f0ea"]};var mv=n=>{let t=Math.floor(n/10)%10*10;return n<1950?40:t};var Ac=n=>{let t=n%2147483646+1;return()=>(t=t*16807%2147483647)/2147483647},gv=n=>[...n].reduce((t,e)=>(t*31+e.charCodeAt(0))%2147483629,7),Cc=(n,t=n)=>{let e=document.createElement("canvas");return e.width=n,e.height=t,[e,e.getContext("2d")]},kr=n=>{let t=parseInt(n.slice(1),16);return(.3*(t>>16)+.59*(t>>8&255)+.11*(t&255))/255};function zr(n,t,e,i,s,r=3){let a=t.split(" ");for(let o=i;o>16;o-=3){n.font=s.replace("$",o);let l=[""];for(let c of a){let h=(l.at(-1)+" "+c).trim();n.measureText(h).width>e&&l.at(-1)?l.push(c):l[l.length-1]=h}if(l.length<=r&&l.every(c=>n.measureText(c).width<=e))return[o,l]}return[16,[t]]}var _v={rays(n,t,e){n.fillStyle=t[0],n.fillRect(0,0,640,640);let i=320,s=430,r=22;for(let a=0;a<r;a++){n.fillStyle=a%2?t[2]:t[3],n.globalAlpha=.9,n.beginPath(),n.moveTo(i,s);let o=a/r*Math.PI*2,l=(a+.5)/r*Math.PI*2;n.lineTo(i+Math.cos(o)*900,s+Math.sin(o)*900),n.lineTo(i+Math.cos(l)*900,s+Math.sin(l)*900),n.fill()}n.globalAlpha=1,n.fillStyle=t[1],n.beginPath(),n.arc(i,s,150,0,7),n.fill(),n.fillStyle=t[0],n.beginPath(),n.arc(i,s,58,0,7),n.fill()},atom(n,t,e){n.fillStyle=t[0],n.fillRect(0,0,640,640);for(let i=0;i<9;i++){let s=e()*640,r=230+e()*400,a=60+e()*90,o=e()*6;n.save(),n.translate(s,r),n.rotate(o),n.fillStyle=t[1+i%4],n.beginPath(),n.moveTo(-a,-a*.35),n.quadraticCurveTo(0,-a*.95,a,-a*.35),n.quadraticCurveTo(a*.42,-a*.05,a*.2,a*.85),n.quadraticCurveTo(-a*.05,a*.95,-a*.18,a*.7),n.quadraticCurveTo(-a*.25,0,-a,-a*.35),n.fill(),n.restore()}n.strokeStyle=t[3],n.lineWidth=5;for(let i=0;i<5;i++){let s=60+e()*520,r=250+e()*330;for(let a=0;a<8;a++){let o=a/8*6.283;n.beginPath(),n.moveTo(s,r),n.lineTo(s+Math.cos(o)*42,r+Math.sin(o)*42),n.stroke(),n.fillStyle=t[3],n.beginPath(),n.arc(s+Math.cos(o)*42,r+Math.sin(o)*42,7,0,7),n.fill()}}},target(n,t,e){n.fillStyle=t[0],n.fillRect(0,0,640,640);let i=150+e()*340,s=400;for(let r=9;r>0;r--)n.fillStyle=t[1+r%(t.length-1)],n.beginPath(),n.arc(i,s,r*46,0,7),n.fill()},waves(n,t,e){n.fillStyle=t[1],n.fillRect(0,0,640,640);let i=.008+e()*.006,s=e()*6;for(let r=0;r<13;r++){n.fillStyle=t[r%t.length],n.beginPath(),n.moveTo(0,640);for(let a=0;a<=640;a+=8)n.lineTo(a,170+r*40+Math.sin(a*i+s+r*.35)*(46-r*1.5)+Math.sin(a*i*2.3+r)*12);n.lineTo(640,640),n.fill()}},stripes(n,t,e){n.fillStyle=t[0],n.fillRect(0,0,640,640);let i=e()<.5?1:-1;n.lineCap="butt",[t[3],t[4],t[1],t[2]].forEach((s,r)=>{n.strokeStyle=s,n.lineWidth=42,n.beginPath();let a=r*42,o=i>0?0:640;n.moveTo(o,610-a),n.lineTo(o+i*210,610-a),n.arc(o+i*210,400-a-0,210,Math.PI/2,i>0?0:Math.PI,i>0),n.lineTo(o+i*420,-20),n.stroke()})},grid(n,t,e){let i=n.createLinearGradient(0,0,0,430);i.addColorStop(0,t[0]),i.addColorStop(1,t[4]),n.fillStyle=i,n.fillRect(0,0,640,640);let s=n.createLinearGradient(0,180,0,430);s.addColorStop(0,t[3]),s.addColorStop(1,t[1]),n.save(),n.beginPath(),n.rect(0,0,640,430),n.clip(),n.fillStyle=s,n.beginPath(),n.arc(320,410,190,0,7),n.fill(),n.fillStyle=t[4];for(let r=0;r<6;r++)n.fillRect(0,300+r*24,640,3+r*2.2);n.restore(),n.fillStyle=t[0],n.fillRect(0,430,640,210),n.strokeStyle=t[2],n.lineWidth=2.5;for(let r=-14;r<=14;r++)n.beginPath(),n.moveTo(320+r*22,430),n.lineTo(320+r*150,640),n.stroke();for(let r=0;r<9;r++){let a=430+210*(r/8)**1.9;n.beginPath(),n.moveTo(0,a),n.lineTo(640,a),n.stroke()}},memphis(n,t,e){n.fillStyle=t[0],n.fillRect(0,0,640,640),n.lineCap="round";for(let i=0;i<26;i++){let s=e()*640,r=190+e()*450,a=t[1+i%(t.length-1)];n.save(),n.translate(s,r),n.rotate(e()*6),n.fillStyle=n.strokeStyle=a,n.lineWidth=13;let o=i%4;if(o===0){n.beginPath();for(let l=0;l<5;l++)n.lineTo(l*26-52,l%2?18:-18);n.stroke()}else if(o===1)n.beginPath(),n.moveTo(0,-38),n.lineTo(36,26),n.lineTo(-36,26),n.fill();else if(o===2)n.beginPath(),n.arc(0,0,30,0,7),n.stroke();else for(let l=0;l<3;l++)for(let c=0;c<3;c++)n.beginPath(),n.arc(l*20-20,c*20-20,5,0,7),n.fill();n.restore()}},bubbles(n,t,e){let i=n.createLinearGradient(0,0,640,640);i.addColorStop(0,t[0]),i.addColorStop(1,t[1]),n.fillStyle=i,n.fillRect(0,0,640,640);for(let s=0;s<15;s++){let r=e()*640,a=220+e()*420,o=26+e()*92,l=n.createRadialGradient(r-o*.35,a-o*.4,o*.05,r,a,o),c=t[1+s%4];l.addColorStop(0,"#ffffff"),l.addColorStop(.25,c),l.addColorStop(1,t[2]),n.fillStyle=l,n.beginPath(),n.arc(r,a,o,0,7),n.fill()}},blocks(n,t,e){n.fillStyle=t[0],n.fillRect(0,0,640,640);for(let i=0;i<5;i++)for(let s=0;s<4;s++){let r=i*128,a=128+s*128,o=e()*5|0;n.fillStyle=t[e()*t.length|0],n.fillRect(r,a,128,128),n.fillStyle=t[e()*t.length|0],n.beginPath(),o<2?(n.arc(r+(o?128:0),a+128,128,o?Math.PI:-Math.PI/2,o?Math.PI*1.5:0),n.lineTo(r+(o?128:0),a+128)):o===2?n.arc(r+64,a+64,46,0,7):(n.moveTo(r,a),n.lineTo(r+128,a),n.lineTo(r,a+128)),n.fill()}},mesh(n,t,e){n.fillStyle=t[4]||t[0],n.fillRect(0,0,640,640),n.filter="blur(60px)";for(let i=0;i<8;i++)n.fillStyle=t[[0,2,3,0,2,3,1,0][i]%t.length],n.beginPath(),n.ellipse(e()*640,120+e()*520,110+e()*130,90+e()*120,e()*6,0,7),n.fill();n.filter="none"}},wp={40:["rays","target"],50:["atom","rays","target"],60:["target","waves","blocks"],70:["stripes","waves","stripes"],80:["grid","memphis","grid"],90:["memphis","waves","bubbles"],0:["bubbles","blocks","mesh"],10:["blocks","mesh","stripes"],20:["mesh","blocks","target"]};function Tc(n,t){let e=Ac(t);n.globalAlpha=.055;for(let s=0;s<2600;s++)n.fillStyle=e()<.5?"#fff":"#000",n.fillRect(e()*640,e()*640,1+e()*2.2,1+e()*2.2);n.globalAlpha=.07,n.strokeStyle="#fff",n.lineWidth=9,n.beginPath(),n.arc(320,324,292,0,7),n.stroke(),n.globalAlpha=.1,n.strokeStyle="#000",n.lineWidth=3,n.beginPath(),n.arc(320,324,298,0,7),n.stroke(),n.globalAlpha=1;let i=n.createLinearGradient(0,0,640,0);i.addColorStop(0,"rgba(0,0,0,.24)"),i.addColorStop(.02,"rgba(255,255,255,.16)"),i.addColorStop(.05,"rgba(0,0,0,0)"),i.addColorStop(.97,"rgba(0,0,0,0)"),i.addColorStop(1,"rgba(0,0,0,.16)"),n.fillStyle=i,n.fillRect(0,0,640,640)}var Gs="$px 'Bowlby One'",Ec="700 $px H";function Ya(n,t){let[e,i]=Cc(640),s=gv(n.t+(n.a||"")),r=Ac(s);if(n.im)return i.drawImage(n.im,0,0,640,640),Tc(i,s),e;if(n.region){let d=zs(n).P,_=[d[0],d[1],d[2]===d[0]?d[1]:d[2]];i.fillStyle=_[0],i.fillRect(0,0,640,640),i.fillStyle=_[2],i.beginPath(),i.arc(320,420,196,0,7),i.fill(),i.strokeStyle=_[1],i.globalAlpha=.55,i.lineWidth=7;for(let g=1;g<4;g++)i.beginPath(),i.arc(320,420,196+g*26,0,7),i.stroke();if(i.globalAlpha=1,t?.naturalWidth){let S=520*t.naturalHeight/t.naturalWidth;i.shadowColor="rgba(0,0,0,.4)",i.shadowBlur=26,i.shadowOffsetY=14,i.drawImage(t,320-520/2,604-S,520,S),i.shadowColor="transparent",i.shadowBlur=i.shadowOffsetY=0}i.fillStyle=Math.abs(kr(_[0])-kr(_[1]))>.25?_[1]:kr(_[0])>.5?"#1b1b1f":"#fff",i.textAlign="center",i.textBaseline="alphabetic";let[x,p]=zr(i,n.country,580,104,Gs,2);return p.forEach((g,S)=>i.fillText(g,320,36+x*.92+S*x*.95)),Tc(i,s),e}let a=mv(n.y),o=pv[a];if(n.year){_v[wp[a][n.y%wp[a].length]](i,o,Ac(n.y*7919));let[d]=zr(i,String(n.y),560,230,Gs,1);return i.font=Gs.replace("$",d),i.textAlign="center",i.textBaseline="middle",i.lineJoin="round",i.lineWidth=34,i.strokeStyle=(kr(o[0])>.5,"#1b1b1f"),i.strokeText(n.y,320,210),i.fillStyle="#fff7e6",i.fillText(n.y,320,210),Tc(i,s),e}i.save(),i.translate(0,34),i.scale(640/768,640/768),Sp(i,n),i.restore();let[l,c]=zr(i,n.t,556,112,Gs,3),h=c.length*l*.98+74;i.fillStyle="#fff7e6",i.fillRect(0,0,640,h+34),i.fillStyle="#17161a",i.textAlign="left",i.textBaseline="alphabetic",i.font=Gs.replace("$",l),c.forEach((d,_)=>i.fillText(d,38,28+l*.86+_*l*.98));let[f,u]=zr(i,n.a||"",556,34,Ec,1);return i.font=Ec.replace("$",f),i.fillText(u.join(" "),40,h+6),Tc(i,s),e}function Ap(n){let[t,e]=Cc(512),i=n.blank?null:zs(n),s=i?i.P:[],r=n.blank?"#fff7e6":/sun|star|planet|flower|rise|eye|moon/.test(i.m)?s[1]:kr(s[3])>.6&&!/op|spiral|splat/.test(i.m)?s[3]:s[1],a=kr(r)>.55?"#17161a":"#fff7e6";if(e.fillStyle=r,e.beginPath(),e.arc(256,256,256,0,7),e.fill(),e.strokeStyle=a,e.globalAlpha=.55,e.lineWidth=3,e.beginPath(),e.arc(256,256,238,0,7),e.stroke(),e.beginPath(),e.arc(256,256,60,0,7),e.stroke(),e.globalAlpha=1,e.fillStyle=a,e.textAlign="center",e.textBaseline="middle",n.blank)e.font="250px 'Bowlby One'",e.fillStyle="#d8322a",e.fillText("?",256,122),e.font="700 30px H",e.fillStyle="#17161a",e.fillText("YOUR BIRTHDAY",256,372),e.fillText("SIDE A",256,414);else{let[o,l]=zr(e,n.t,330,58,Gs,2);e.font=Gs.replace("$",o),l.forEach((f,u)=>e.fillText(f,256,128+(u-(l.length-1)/2)*o));let[c,h]=zr(e,n.a||"",330,32,Ec,2);e.font=Ec.replace("$",c),h.forEach((f,u)=>e.fillText(f,256,364+u*c*1.1)),e.font="700 24px H",e.fillText("SIDE A",110,256),e.fillText(String(n.y||""),402,256)}return e.globalCompositeOperation="destination-out",e.beginPath(),e.arc(256,256,11,0,7),e.fill(),t}function Ep(n,t){let e=n.getContext("2d"),i=n.width,s=n.height;e.fillStyle="#fbf3df",e.fillRect(0,0,i,s),e.fillStyle="#d8322a",e.fillRect(0,s*.82,i,s*.06),e.fillStyle="#f2a81d",e.fillRect(0,s*.88,i,s*.06),e.fillStyle="#1f8a7d",e.fillRect(0,s*.94,i,s*.06),e.strokeStyle="rgba(30,60,140,.35)",e.lineWidth=2.5;for(let a of[.225,.765])e.beginPath(),e.moveTo(i*.15,s*a),e.lineTo(i*.95,s*a),e.stroke();e.fillStyle="#d8322a",e.font="92px 'Bowlby One'",e.textAlign="center",e.textBaseline="middle",e.fillText("A",i*.08,s*.19),e.fillStyle="#1b2a6b",e.textAlign="left",e.textBaseline="alphabetic";let r=(a,o,l)=>{let c=l;do e.font=c+"px 'Permanent Marker'",c-=3;while(e.measureText(a).width>i*.78&&c>20);e.save(),e.translate(i*.16,s*o),e.rotate(-.008),e.fillText(a,0,-8),e.restore()};r(t.to?"for "+t.to:"for ...",.225,92),r(t.from?"from "+t.from:"from ...",.765,58)}function Eu(n=1024,t=512,e="#5b3420",i="#2f180d"){let[s,r]=Cc(n,t),a=Ac(5);r.fillStyle=e,r.fillRect(0,0,n,t);for(let o=0;o<520;o++){let l=a()*t,c=3+a()*9,h=.003+a()*.004,f=a()*6;r.strokeStyle=a()<.6?i:"#8a5533",r.globalAlpha=.05+a()*.2,r.lineWidth=.6+a()*2.4,r.beginPath();for(let u=0;u<=n;u+=16)r.lineTo(u,l+Math.sin(u*h+f)*c+Math.sin(u*.021+f*2)*1.2);r.stroke()}return r.globalAlpha=1,s}var Rc=Cc;var Se=(n,t,e)=>new F(n,t,e),$a=(n,t=0,e=1)=>Math.max(t,Math.min(e,n)),ui=n=>(n=$a(n),n*n*n*(n*(n*6-15)+10)),ze=(n,t,e)=>n+(t-n)*e,Cu=16,Vs=-16;function Cp(n,t={}){let e=new xc({canvas:n,alpha:!0,antialias:!0,powerPreference:"high-performance"});e.setClearColor(0,0),e.toneMapping=Na,e.toneMappingExposure=t.exp??1,e.shadowMap.enabled=!0,e.shadowMap.type=El;let i=new Mr,s=new Mn(26,1,1.5,70);{let B=new Mr,k=new rn(new Ar(20,24,16),new Zn({color:"#4a3d38",side:cn}));B.add(k);let J=(rt,pt,Mt,Vt,Ht,Pe)=>{let be=new rn(new wn(rt,pt),new Zn({color:new re(Pe,Pe*.96,Pe*.9),side:Kn}));be.position.set(Mt,Vt,Ht),be.lookAt(0,0,0),B.add(be)};J(11,5,-7,11,-5,9),J(3,12,13,5,3,5),J(14,2,0,6,14,2.2),J(3,9,-14,3,4,3),i.environment=new Ur(e).fromScene(B,.015).texture,i.environmentIntensity=t.env??.75}let r=new La(t.sun||"#fff1dc",t.sunI??2.6);r.castShadow=!0,r.shadow.mapSize.set(1536,1536),r.shadow.radius=7,r.shadow.bias=-4e-4,r.shadow.normalBias=.02;let a=r.shadow.camera;a.left=a.bottom=-8.5,a.right=a.top=8.5,a.near=1,a.far=26,i.add(r,r.target,new Ra("#fff6ea","#6a4032",.55));let o=new rn(new wn(90,40).rotateX(-Math.PI/2),new Aa({opacity:t.shadow??.34,color:t.sh||"#1a0503"}));o.receiveShadow=!0,i.add(o);let l=(B,k=1)=>{let J=new da(B);return k&&(J.colorSpace=vn),J.anisotropy=8,J},c=B=>new Ls({roughness:.5,...B}),h=(B,k,J,rt=0,pt=0,Mt=0,Vt=3)=>{let Ht=new rn(k,J);return Ht.position.set(rt,pt,Mt),Ht.castShadow=!!(Vt&1),Ht.receiveShadow=!!(Vt&2),B.add(Ht),Ht},f=(B,k,J,rt=64)=>new Cs(B,k,J,rt),u=(B,k,J,rt,pt=5)=>new Mc(B,k,J,pt,rt),d={chrome:c({color:"#e9e6e0",metalness:1,roughness:.16}),alu:c({color:"#cfcac2",metalness:1,roughness:.34}),black:c({color:"#141315",roughness:.55}),rubber:c({color:"#1c1b1d",roughness:.9}),cream:c({color:t.top||"#f3e8d2",roughness:.38,clearcoat:.5,clearcoatRoughness:.25}),red:c({color:t.accent||"#d8322a",roughness:.35,clearcoat:.6}),wood:t.body?c({color:t.body,roughness:t.bodyR??.32,clearcoat:.8,clearcoatRoughness:.12}):c({map:l(Eu(1024,512,t.w1,t.w2)),roughness:.42,clearcoat:.55,clearcoatRoughness:.22}),glow:new Zn({color:"#ffb45a"})},_=(()=>{let[B,k]=Rc(256),J=k.createImageData(256,256);for(let rt=0;rt<65536;rt++){let pt=rt%256-127.5,Mt=(rt>>8)-127.5,Vt=Math.hypot(pt,Mt)||1,Ht=-Mt/Vt,Pe=pt/Vt;J.data.set([127.5+127.5*Ht,127.5-127.5*Pe,255,255],rt*4)}return k.putImageData(J,0,0),l(B,0)})(),x=(()=>{let[B,k]=Rc(1024);k.fillStyle="#707070",k.fillRect(0,0,1024,1024);let J=9,rt=()=>(J=J*16807%2147483647)/2147483647;for(let pt=180;pt<506;pt+=1.6){let Mt=82+rt()*66|0;k.strokeStyle=`rgb(${Mt},${Mt},${Mt})`,k.lineWidth=1.5,k.beginPath(),k.arc(512,512,pt,0,7),k.stroke()}for(let pt of[500,432,366,300,236,184])k.strokeStyle="#2c2c2c",k.lineWidth=5,k.beginPath(),k.arc(512,512,pt,0,7),k.stroke();return l(B,0)})(),p=c({color:t.vinyl||"#0c0b0d",roughness:.62,roughnessMap:x,anisotropy:.92,anisotropyMap:_,clearcoat:.35,clearcoatRoughness:.18,specularIntensity:1});function g(){let B=new Ge,k=h(B,f(1.5,1.5,.022,96),t.vinyl?p:d.black),J=p.clone(),rt=h(B,new as(1.497,128).rotateX(-Math.PI/2),J,0,.0118,0,2),pt=h(B,new as(.52,64).rotateX(-Math.PI/2),c({roughness:.6}),0,.0135,0,2),Mt=h(B,new as(1.497,128).rotateX(Math.PI/2),p,0,-.0118,0,0);return B.tex=Vt=>{if(pt.material.map!==Vt){let Ht=!pt.material.map;pt.material.map=Vt,Ht&&(pt.material.needsUpdate=!0)}},B.set=Vt=>{B.o=Vt,pt.visible=!Vt.im,Vt.im||B.tex(b(Vt));let Ht=Vt.blank||!(Vt.im||Vt.noart)?null:w(Vt);if(J.map!==Ht){let Pe=!J.map!=!Ht;J.map=J.emissiveMap=Ht,J.color.set(Ht?"#ffffff":"#0c0b0d"),J.emissive.set(Ht?"#ffffff":"#000000"),J.emissiveIntensity=.16,Pe&&(J.needsUpdate=!0)}},B}let S=B=>B.im?B.im.src:[B.t,B.a,B.country].join("|"),T=new Map,w=B=>{let k=S(B),J=T.get(k);if(J)T.delete(k);else if(J=l(Tp(B)),T.size>34){let[rt,pt]=T.entries().next().value;T.delete(rt),setTimeout(()=>pt.dispose(),4e3)}return T.set(k,J),J},A=new Map,b=B=>{let k=B.blank?"?":[B.t,B.a,B.y,B.region].join("|"),J=A.get(k);if(J)A.delete(k);else if(J=l(Ap(B)),A.size>34){let[rt,pt]=A.entries().next().value;A.delete(rt),setTimeout(()=>pt.dispose(),4e3)}return A.set(k,J),J},m=B=>A.has([B.t,B.a,B.y,B.region].join("|"))&&(!(B.im||B.noart)||T.has(S(B))),y=new Ge;i.add(y),h(y,u(4.9,.52,3.7,.12),d.wood,0,.42,0),h(y,u(4.66,.1,3.46,.045),d.cream,0,.7,0);for(let B of[-1.95,1.95])for(let k of[-1.35,1.35])h(y,f(.26,.22,.17),d.black,B,.085,k);let R=Se(-.52,.75,0),C=new Ge;C.position.copy(R),y.add(C),h(y,f(1.62,1.62,.03,96),d.black,R.x,.757,R.z),h(C,f(1.56,1.58,.13,128),d.alu,0,.075,0);{let k=new Sr(new Jn(.03,.032,.012),d.black,240),J=new ln;for(let rt=0;rt<2;rt++)for(let pt=0;pt<120;pt++){let Mt=pt/120*6.2832;J.position.set(Math.cos(Mt)*1.575,.055+rt*.045,Math.sin(Mt)*1.575),J.rotation.y=-Mt+Math.PI/2,J.updateMatrix(),k.setMatrixAt(rt*120+pt,J.matrix)}C.add(k)}h(C,f(1.5,1.5,.02,96),d.rubber,0,.147,0),h(C,f(.028,.035,.16,24),d.chrome,0,.22,0);let D=.172,U=g();U.position.y=D,C.add(U),U.set({blank:1});let P=Se(1.62,.75,-1.08),O=new Ge;O.position.copy(P),y.add(O),h(y,f(.4,.42,.07),d.alu,P.x,.78,P.z),h(y,f(.27,.29,.22),d.chrome,P.x,.9,P.z);let z=new Ge;z.position.y=.4,O.add(z),h(O,u(.2,.22,.3,.04),d.black,0,.37,0);let Y=2.36,W=[Se(0,0,-.55),Se(0,0,0),Se(0,0,.9),Se(-.07,0,1.45),Se(.05,-.015,1.95),Se(0,-.03,Y-.16)];h(z,new Cr(new Rs(W),60,.036,14),d.chrome),h(z,f(.155,.155,.34,40).rotateX(Math.PI/2),d.alu,0,0,-.62),h(z,f(.158,.158,.05,40).rotateX(Math.PI/2),d.black,0,0,-.5);let tt=new Ge;tt.position.set(0,-.045,Y-.06),tt.rotation.y=-.38,z.add(tt),h(tt,u(.17,.035,.4,.012),d.black,0,.02,0),h(tt,u(.13,.11,.24,.015),d.red,0,-.05,.05),h(tt,new Er(.075,.012,8,20,Math.PI*1.1).rotateY(Math.PI/2),d.chrome,.13,.05,.12),h(tt,new ga(.012,.06,8).rotateX(Math.PI),d.chrome,0,-.13,.14),h(y,f(.03,.03,.3,16),d.chrome,2.02,.86,.15),h(y,u(.16,.06,.09,.02),d.black,2.02,1.02,.15);let Z=Math.hypot(R.x-P.x,R.z-P.z),it=Math.atan2(R.x-P.x,R.z-P.z),gt=B=>it+Math.acos($a((Y*Y+Z*Z-B*B)/(2*Y*Z),-1,1)),It=gt(1.5)+.27,ee=h(y,f(.17,.18,.09,40),d.alu,-2.05,.79,1.42),Q=h(y,f(.028,.028,.02,16),new Zn({color:"#ff5a3c"}),-1.74,.755,1.48);h(y,u(.07,.012,.95,.005),d.black,2.08,.753,1.02);let Et=h(y,u(.2,.07,.12,.02),d.alu,2.08,.79,1),Lt=h(y,new wn(4.9,3.7).rotateX(-Math.PI/2),new Zn({transparent:!0,opacity:0}),0,.8,0,0);Lt.visible=!1;let Gt=(B=3.12)=>{let k=c({roughness:.62,clearcoat:.22,clearcoatRoughness:.4}),J=c({color:"#efe6d2",roughness:.8}),rt=c({color:"#e6dcc6",roughness:.8}),pt=new rn(new Jn(B,B,.045),[J,J,J,J,k,rt]);return pt.castShadow=pt.receiveShadow=!0,pt.pic=Mt=>{k.map?.dispose(),k.map=k.emissiveMap=l(Mt),k.emissive.set("#ffffff"),k.emissiveIntensity=.24,k.needsUpdate=!0},pt},mt=Gt(),Nt=g();mt.visible=Nt.visible=!1,i.add(mt,Nt);let me=new Ge;me.position.x=Cu,i.add(me);let Wt=t.bin?c({map:l(Eu(1024,512,...t.bin)),roughness:.55,clearcoat:.2}):d.wood;h(me,u(3.9,1.15,.14,.03),Wt,0,.62,1.95),h(me,u(3.9,1.7,.14,.03),Wt,0,.9,-2.6);for(let B of[-1,1])h(me,u(.14,1.3,4.6,.03),Wt,B*1.88,.7,-.32);h(me,u(3.8,.1,4.5,.02),Wt,0,.1,-.32);let se=26,de=Array.from({length:se},()=>{let B=Gt(3.12);return me.add(B),B.key=null,B}),et=[],ct=0,ut=-1,Pt=0,xt=null,qt=new Map,zt=B=>(qt.has(B)||(qt.size>90&&qt.delete(qt.keys().next().value),qt.set(B,xt(et[B]))),qt.get(B));function ce(){let B=Math.floor(ct)-7;for(let k=0;k<se;k++){let J=B+((k-B)%se+se)%se,rt=de[k];if(J<0||J>=et.length){rt.visible=!1,rt.key=null;continue}rt.visible=!0,rt.key!==J&&(rt.key=J,rt.pic(zt(J)));let pt=J-ct,Mt=ui(-pt),Vt=Math.max(0,pt),Ht=ze(1.05-Vt*.165,1.62,Mt),Pe=ze(-.2-Math.min(Vt,6)*.012,1.18,Mt),be=ze(1.72,.62,Mt)-Math.max(0,-pt-1)*.03;pt<-1&&(Ht+=Math.max(pt+1,-4)*.02);let He=J===ut?ui(Pt):0;rt.rotation.x=ze(Pe,-.06,He),rt.position.set(0,ze(be,3,He),ze(Ht,1.75,He)),rt.visible=!(J===ut&&Pt>1.001)}}let he=new Ge;i.add(he);let ae=t.look==="wall"?24:13,N=[];if(t.look==="arc"||t.look==="stack")for(let B=0;B<ae;B++){let k=g();k.key=null,he.add(k),N.push(k)}else if(t.look==="wall")for(let B=0;B<ae;B++){let k=Gt(2.05);k.key=null,he.add(k),N.push(k)}let Ve=null,oe={p:Se(0,4.2,-1.3),r:Math.PI/2-.16,s:1.16},Te=(B,k,J,rt)=>Se(ze(ze(B.x,k.x,rt),ze(k.x,J.x,rt),rt),ze(ze(B.y,k.y,rt),ze(k.y,J.y,rt),rt),ze(ze(B.z,k.z,rt),ze(k.z,J.z,rt),rt)),ft=g();ft.visible=!1,i.add(ft);function Ae(B){if(!N.length)return;let k=et.length,J=ae>>1,rt=Math.round(ct);if(!k)return;let pt=Math.abs(ct-Ae.p||0)>.09&&Math.abs(ct-Ae.p)<1.5?(Ae.f=(Ae.f||0)+1)%3?0:1:2;if(Ae.p=ct,t.look==="arc"){let Mt=N.map((Vt,Ht)=>{let Pe=rt-J+((Ht-(rt-J))%ae+ae)%ae,be=et[Pe];return{d:Vt,it:be,a:Math.abs(Pe-ct)}}).filter(Vt=>Vt.it&&Vt.a<5.5&&(Vt.d.key!==Vt.it||Vt.d.st!==!!(Vt.it.im||Vt.it.noart))).sort((Vt,Ht)=>Vt.a-Ht.a);for(let{d:Vt,it:Ht}of Mt)(m(Ht)||pt-- >0)&&(Vt.key=Ht,Vt.st=!!(Ht.im||Ht.noart),Vt.set(Ht));pt=0}if(t.look==="wall"){N.forEach((Mt,Vt)=>{let Ht=Vt%8,Pe=Vt/8|0,be=((rt+(Ht-1)*3+Pe-1)%k+k)%k;Mt.key!==be&&(Mt.key=be,Mt.pic(xt(et[be])));let He=be===(rt%k+k)%k,nn=ct-rt;Mt.position.set((Ht-2)*2.32-nn*.7,6.95-Pe*2.26,-2.9+(He?.75:0)),Mt.rotation.set(He?-.04:0,He?.1*Math.sin(B):0,0),Mt.scale.setScalar(He?1.16:1)});return}N.forEach((Mt,Vt)=>{let Ht=rt-J+((Vt-(rt-J))%ae+ae)%ae,Pe=t.loop===!1?Ht:(Ht%k+k)%k,be=Ht-ct,He=Math.abs(be),nn=et[Pe];if(!nn){Mt.visible=!1,Mt.key=null;return}if((Mt.key!==nn||Mt.st!==!!(nn.im||nn.noart))&&(m(nn)||pt-- >0)&&(Mt.key=nn,Mt.st=!!(nn.im||nn.noart),Mt.set(nn)),Mt.idx=Pe,t.look==="arc"){let M=be*.37,L=ui(1-He);Mt.position.set(Math.sin(M)*9.4-Math.max(0,-be)*1.2,4.05+L*.15+Math.sin(B*.9+Ht)*.04+Math.max(0,-be)*5.2,Math.cos(M)*9.4-11.6+L*.9),Mt.rotation.set(Math.PI/2-.16,0,0),Mt.rotation.order="YXZ",Mt.rotation.y=M*.9+(1-L)*Math.sign(be)*.22,Mt.scale.setScalar(1+L*.16),Mt.visible=be>(en?-.75:-1.4)&&be<5&&nn!==Ve}else{let M=ui(1-He);Mt.position.set(R.x+Math.sin(Ht*1.7)*.16*(1-M)+M*0,2.15+(be+1)*.98+(be>0?.28:0),R.z),Mt.rotation.set(.16+Math.sin(Ht*2.1+B*.5)*.05,Math.sin(Ht*2.3+B*.4)*.22,Math.cos(Ht*1.3+B*.6)*.06),Mt.visible=be>-.97&&be<6,be<0&&(Mt.position.y=ze(2.15+.98,R.y+D,ui(-be)))}})}let Bt=new Ge;Bt.position.set(Vs,1.55,2),i.add(Bt);let Jt=c({color:"#26262b",roughness:.34,clearcoat:.5}),E=new Ge;Bt.add(E);let v=(B,k,J,rt)=>{let pt=new os;pt.absarc(k,J,rt,0,6.2832,!0),B.holes.push(pt)};{let B=new Wi,k=1.9,J=1.2,rt=.12;B.moveTo(-k+rt,-J),B.lineTo(k-rt,-J),B.quadraticCurveTo(k,-J,k,-J+rt),B.lineTo(k,J-rt),B.quadraticCurveTo(k,J,k-rt,J),B.lineTo(-k+rt,J),B.quadraticCurveTo(-k,J,-k,J-rt),B.lineTo(-k,-J+rt),B.quadraticCurveTo(-k,-J,-k+rt,-J),v(B,-.8,.18,.2),v(B,.8,.18,.2),h(E,new Tr(B,{depth:.3,bevelEnabled:!0,bevelSize:.025,bevelThickness:.025,bevelSegments:3,curveSegments:32}).translate(0,0,-.15),Jt)}let V=Rc(1200,640)[0],ot=l(V),nt=(()=>{let B=new Wi,k=1.68,J=.86;B.moveTo(-k,-J),B.lineTo(k,-J),B.lineTo(k,J),B.lineTo(-k,J);let rt=new os;rt.moveTo(-1.16,-.3),rt.lineTo(-1.16,.34),rt.lineTo(1.16,.34),rt.lineTo(1.16,-.3),B.holes.push(rt);let pt=new Ta(B,4),Mt=pt.attributes.position,Vt=pt.attributes.uv;for(let Ht=0;Ht<Mt.count;Ht++)Vt.setXY(Ht,(Mt.getX(Ht)+k)/(2*k),(Mt.getY(Ht)+J)/(2*J));return pt})(),_t=h(E,nt,c({map:ot,roughness:.75,emissive:"#ffffff",emissiveMap:ot,emissiveIntensity:.22}),0,.16,.186,2);h(E,new wn(2.36,.68),c({color:"#0c0c0f",roughness:.3}),0,.18,.177,2);let St=[-1,1].map(B=>{let k=new Ge;k.position.set(B*.8,.18,.192),E.add(k);let J=h(k,new Ps(.23,.5,48),c({color:"#3a2016",roughness:.35,clearcoat:.6}),0,0,-.0105,0),rt=new Ge;k.add(rt),h(rt,new Ps(.15,.235,40),c({color:"#f4ecdc",roughness:.45}),0,0,.002,2);for(let pt=0;pt<6;pt++){let Mt=pt*Math.PI/3;h(rt,new Jn(.07,.035,.03),c({color:"#f4ecdc"}),Math.cos(Mt)*.135,Math.sin(Mt)*.135,.002,0).rotation.z=Mt}return{g:k,pack:J,hub:rt,s:B}}),j=h(E,new wn(2.32,.64),new Ls({color:"#fff",roughness:.08,transparent:!0,opacity:.1,clearcoat:1}),0,.18,.205,0);{let B=new Wi;B.moveTo(-1.32,-1.2),B.lineTo(1.32,-1.2),B.lineTo(1.18,-.8),B.lineTo(-1.18,-.8),h(E,new Tr(B,{depth:.07,bevelEnabled:!0,bevelSize:.02,bevelThickness:.02,bevelSegments:2}).translate(0,0,.15),Jt);for(let[k,J]of[[-1.74,1.05],[1.74,1.05],[-1.74,-1.05],[1.74,-1.05],[0,-.93]]){let rt=h(E,f(.055,.055,.02,20).rotateX(Math.PI/2),d.alu,k,J,J===-.93?.245:.178,2)}}let $=new Ge;$.position.set(Vs+0,0,-1.6),i.add($),h($,u(7.6,3.9,1.7,.22,7),c({color:"#f0e9da",metalness:.25,roughness:.34,clearcoat:.4}),0,2.15,0);for(let B of[-1,1]){h($,u(.5,.25,.9,.08),d.rubber,B*2.9,.12,0);let k=new Ge;k.position.set(B*2.72,2.05,.86),$.add(k),h(k,new Er(.92,.05,14,64),d.chrome),h(k,new as(.9,48),c({color:"#111013",roughness:.95}),0,0,.005,2);let J=new Sr(new Cs(.022,.022,.02,8).rotateX(Math.PI/2),d.black,420),rt=new ln,pt=0;for(let Mt=0;Mt<.86;Mt+=.072){let Vt=Math.max(1,Math.round(Mt*6.283/.075));for(let Ht=0;Ht<Vt&&pt<420;Ht++){let Pe=Ht/Vt*6.283;rt.position.set(Math.cos(Pe)*Mt,Math.sin(Pe)*Mt,.02),rt.updateMatrix(),J.setMatrixAt(pt++,rt.matrix)}}J.count=pt,J.material=c({color:"#5b5650",metalness:.8,roughness:.4}),k.add(J),k.cone=h(k,new Ar(.26,24,16,0,6.283,0,1.2).rotateX(Math.PI/2),d.alu,0,0,-.1,2),$["s"+B]=k}h($,u(3,2.15,.1,.08),d.black,0,2.28,.84,2);let yt=h($,new wn(2.72,1.86),c({color:"#050506",roughness:.8}),0,2.28,.895,2),Dt=[-1,1].map(B=>{let k=new Ge;k.position.set(B*.68,3.68,.86),$.add(k),h(k,u(1.05,.46,.05,.04),d.black,0,0,0,2),h(k,new wn(.95,.38),new Zn({color:"#ffd79a"}),0,0,.03,0);let J=new Ge;return J.position.set(0,-.2,.036),k.add(J),h(J,new wn(.012,.34).translate(0,.17,0),new Zn({color:"#d8322a"}),0,0,0,0),J}),I=[0,1,2,3,4].map(B=>h($,u(.5,.22,.4,.04),B===1?d.red:d.black,(B-2)*.56,.92,.86));{let B=new Rs([Se(-3.3,3.9,0),Se(-3.3,4.75,0),Se(-2.7,5,0),Se(2.7,5,0),Se(3.3,4.75,0),Se(3.3,3.9,0)]);h($,new Cr(B,60,.1,16),d.chrome)}let K=h($,new wn(2.9,2.05),new Ls({color:"#cfe4ee",roughness:.05,transparent:!0,opacity:.13,clearcoat:1,metalness:.1}),0,2.28,1.36,0),at={hero:null,deck:{p:Se(.35,6.6,8.6),l:Se(-.05,.72,.1)},bin:{p:Se(Cu,4.7,11.2),l:Se(Cu,1.75,.6)},tape:{p:Se(Vs,2.7,13.6),l:Se(Vs,1.72,1.2)},box:{p:Se(Vs,3.7,15.6),l:Se(Vs,2.35,0)}};t.cam&&(at.deck.p.set(...t.cam[0]),at.deck.l.set(...t.cam[1])),t.look==="bin"&&(me.position.set(-.9,0,-.6),y.position.set(4.15,0,1.5),y.rotation.y=-.12);let lt="deck",Tt=null,vt=1,Yt=1.4,st=at.deck.p.clone(),$t=at.deck.l.clone(),Ot=Se(),At=Se(),te=1,Ie=1,en=!1,Qi=0,Ni=0,Xr=0,js=0,uo=()=>{let B=te/Ie;en=te<820||B<1.05,s.aspect=B,s.fov=en?(t.fov||26)*Math.max(B<.62?0:1.62,$a(1.02/B,1,2)*.92):t.fov||26,s.updateProjectionMatrix()},Fe={spin:0,rate:0,arm:It,armUp:1,prog:0,cas:0,reel:0,level:0,tapeProg:0,box:0},fo=1,Xn={st:Fe,REST:It,armA:gt,deck:y,bin:me,box:$,tape:Bt,onDeck:U,fly:Nt,show:mt,cam:s,keys:I,V:Se,size(B,k,J){te=B,Ie=k,e.setPixelRatio(J),e.setSize(B,k,!1),uo()},get mobile(){return en},go(B,k=1.4){lt===B&&vt>=1||(Ot.copy(st),At.copy($t),lt=B,vt=0,Yt=k)},get at(){return lt},pointer(B,k){Xr=B,js=k},fill(B,k,J=0){et=B,xt=k,qt.clear(),de.forEach(rt=>rt.key=null),ct=J,ut=-1,Pt=0,ce()},refresh(B){qt.delete(B),de.forEach(k=>{k.key===B&&(k.key=null)})},get cur(){return ct},set cur(B){ct=B},pick(B,k){ut=B,Pt=k},warm(B){for(let k of B)if(!m(k))return b(k),e.initTexture(w(k)),!1;return!0},write(B){Ep(V,B),ot.needsUpdate=!0},list(B){et=B,N.forEach(k=>k.key=null)},away(B){Ve=B},fresh(B){for(let k of[U,Nt])k.o===B&&k.set(B)},cover(B,k){B&&mt.pic(B),mt.visible=k>.01;let J=ui(k);mt.position.set(-.05,4.1+(1-J)*1.6,-1.55),mt.rotation.set(-.12,.2+(1-J)*1.3,-.035),mt.scale.setScalar(.92*(.4+.6*J))},ready(){let B=[mt,ft,Nt,U],k=B.map(pt=>pt.visible),J=B.map(pt=>pt.position.clone()),rt=[];B.forEach(pt=>{pt.visible=!0,pt.position.set(0,2.6,0),pt.traverse(Mt=>{rt.push([Mt,Mt.frustumCulled]),Mt.frustumCulled=!1})}),e.compile(i,s),e.render(i,s),B.forEach((pt,Mt)=>{pt.visible=k[Mt],pt.position.copy(J[Mt])}),rt.forEach(([pt,Mt])=>pt.frustumCulled=Mt)},drop(B,k){Nt.visible=k<1,U.visible=k>=1||U.keep,k<=0&&Nt.set(B);let J=ui(k),rt=Se(R.x,.75+D,R.z);Nt.position.copy(Te(oe.p,Se(.3,5.2,3.2),rt,J)),Nt.rotation.set(ze(oe.r,0,ui(k*1.35)),k*2.2*(1-k),0),Nt.scale.setScalar(ze(oe.s,1,J)),k>=1&&(U.set(B),U.visible=!0)},leave(B,k){ft.visible=k>0&&k<1,k<=0&&(ft.set(B),U.visible=!1);let J=ui(k);ft.position.set(R.x+J*J*9,.75+D+J*4.6,R.z+J*.6),ft.rotation.set(J*.9,J*3,-J*.7)},hit(B,k){let J=new Ds;J.setFromCamera(new dt(B,k),s);let rt=null;for(let pt of N){if(!pt.visible)continue;let Mt=J.intersectObject(pt,!0)[0];Mt&&(!rt||Mt.distance<rt.h)&&(rt={h:Mt.distance,i:pt.idx})}return rt?rt.i:null},ray(B,k,J){let rt=new Ds;return rt.setFromCamera(new dt(B,k),s),rt.intersectObject(J,!0)[0]},platter:C,cas:E,sleeveArt:Ya,platAngle(B,k){let J=new Ds;J.setFromCamera(new dt(B,k),s);let rt=new Nn(Se(0,1,0),-(R.y+D)),pt=J.ray.intersectPlane(rt,Se());if(!pt)return null;let Mt=pt.x-R.x,Vt=pt.z-R.z;return{r:Math.hypot(Mt,Vt),a:Math.atan2(Vt,Mt)}},frame(B,k){vt=Math.min(1,vt+B/Yt);let J=ui(vt),rt=at[lt];vt<1?(st.lerpVectors(Ot,rt.p,J),$t.lerpVectors(At,rt.l,J),st.y+=Math.sin(Math.PI*J)*.8):(st.copy(rt.p),$t.copy(rt.l));let pt=en?0:t.ox!=null&&lt==="deck"?t.ox:lt==="deck"?-.205:lt==="bin"?-.2:lt==="tape"?-.215:-.2,Mt=en?lt==="deck"?-.085:lt==="tape"?-.2:-.17:t.oy||0;Qi+=(pt-Qi)*Math.min(1,B*3.2),Ni+=(Mt-Ni)*Math.min(1,B*3.2),Xn.inited||(Qi=pt,Ni=Mt,Xn.inited=1),Xn.shot&&(st.set(...Xn.shot.p),$t.set(...Xn.shot.l),Qi=Xn.shot.ox||0,Ni=Xn.shot.oy||0),s.position.set(st.x+Xr*.22,st.y-js*.14,st.z),s.lookAt($t),s.setViewOffset(te,Ie,Qi*te,Ni*Ie,te,Ie);let Vt=lt==="deck"||vt<1?$t.x:rt.l.x;r.target.position.set(Vt,0,0),r.position.set(Vt-5.2,10.5,4.2),y.visible=Math.abs($t.x)<11,me.visible=t.look==="bin"||$t.x>5,Bt.visible=$.visible=$t.x<-5,Fe.spin+=Fe.rate*B*3.4907,C.rotation.y=-Fe.spin,U.rotation.set(.0075,0,.004);let Ht=Math.sin(Fe.spin)*.004,Pe=Xn.shot?.arm,be=Pe!=null?0:Fe.armUp;if(O.rotation.y=Pe??Fe.arm,z.rotation.x=.012-be*.075+Ht*(1-Fe.armUp),Q.material.color.set(Fe.rate>.05?"#ff5a3c":"#5a2018"),Ae(k),t.look==="stack"&&lt==="deck"&&(he.position.y=-.05),me.visible&&ce(),Bt.visible){let He=ui(Fe.cas);Bt.position.set(Vs,ze(1.62,2.28,He)+Math.sin(k*1.1)*.03*(1-He),ze(2.6,-.5,He)),Bt.rotation.set(ze(-.1,0,He)+js*.05*(1-He),ze(-.16,0,He)+Xr*.18*(1-He)+Math.sin(k*.7)*.03*(1-He),0),Bt.scale.setScalar(ze(.98,.7,He)),Fe.reel+=B*Fe.rate*1.9;let nn=$a(Fe.tapeProg);St.forEach(L=>{L.hub.rotation.z=-Fe.reel*(L.s<0?1:1.3);let q=Math.sqrt(ze(.23*.23,.5*.5,L.s<0?1-nn*.75:.25+nn*.75));L.pack.geometry.dispose(),L.pack.geometry=new Ps(.23,Math.min(q,.56),48)}),K.position.y=2.28,Dt.forEach((L,q)=>{L.rotation.z=ze(.85,-.65,$a(Fe.level*(q?1.05:.95)))}),I[1].position.y=.92-(Fe.rate>.05?.07:0);let M=1+Fe.level*.05;$.s1.cone.scale.setScalar(M),$["s-1"].cone.scale.setScalar(M)}window.__skip||e.render(i,s)}};return Xn}var Fu={};im(Fu,{click:()=>no,ctx:()=>Uc,flick:()=>Ws,hand:()=>Oc,level:()=>eo,load:()=>ja,needle:()=>Ii,put:()=>to,seam:()=>Lp,shchu:()=>Fc,spin:()=>Pi,state:()=>_s,thump:()=>Bc,tick:()=>Uu,unlock:()=>kn,volume:()=>Lu});var jt=null,Pc,Za,Ja,Ka,hn=null,Ri=null,Pp=null,ms=0,xv=0,jn=0,Qa=0,Pu=.28,gs=1,$i,Hs=!1,Gr=new Map,Ru,Uc=()=>jt;function kn(){if(jt){jt.resume();return}jt=new(window.AudioContext||window.webkitAudioContext),$i=jt.createGain(),$i.gain.value=Iu;let n=jt.createBiquadFilter(),t=jt.createBiquadFilter(),e=jt.createDynamicsCompressor();n.type="highshelf",n.frequency.value=7200,n.gain.value=-3.5,t.type="lowshelf",t.frequency.value=150,t.gain.value=2.2,Pc=jt.createGain(),Ka=jt.createAnalyser(),Ka.fftSize=512,Pc.connect(n).connect(t).connect(e).connect($i).connect(jt.destination),e.connect(Ka);let i=jt.sampleRate*4;Ru=jt.createBuffer(1,i,jt.sampleRate);let s=Ru.getChannelData(0),r=0;for(let a=0;a<i;a++)if(r=r*.985+(Math.random()*2-1)*.015,s[a]=r*.16,Math.random()<35e-5){let o=(.12+Math.random()**3*.75)*(Math.random()<.5?1:-1);for(let l=0;l<40&&a+l<i;l++)s[a+l]+=o*Math.exp(-l/5)}Za=jt.createBufferSource(),Za.buffer=Ru,Za.loop=!0,Ja=jt.createGain(),Ja.gain.value=0,Za.connect(Ja).connect($i),Za.start()}var Iu=.64,Lu=n=>{Iu=n*n,$i&&$i.gain.setTargetAtTime(Iu,jt.currentTime,.03)},Rp=1;function Lp(n){if(n._seam)return n._seam;let t=n.sampleRate,e=n.length,i=[...Array(n.numberOfChannels)].map((b,m)=>n.getChannelData(m)),s=Math.round(t/100),r=Math.floor(e/s),a=[new Float32Array(r),new Float32Array(r),new Float32Array(r)],o=0,l=0,c=1-Math.exp(-6.283*160/t),h=1-Math.exp(-6.283*2400/t);for(let b=0;b<r;b++){let m=0,y=0,R=0;for(let C=b*s,D=C+s;C<D;C++){let U=i.length>1?(i[0][C]+i[1][C])*.5:i[0][C];o+=(U-o)*c,l+=(U-l)*h,m+=o*o,y+=(l-o)**2,R+=(U-l)**2}a[0][b]=Math.log(1e-6+m/s),a[1][b]=Math.log(1e-6+y/s),a[2][b]=Math.log(1e-6+R/s)}let f=320,u=Rp*100,d=a.map(b=>{let m=new Float32Array(r);for(let y=1;y<r;y++)m[y]=Math.max(-1.5,Math.min(1.5,b[y]-b[y-1]));return m}),_=b=>{let m=0;for(let y of[...a,...d]){let R=0,C=0;for(let O=0;O<f;O++)R+=y[u+O],C+=y[b+O];R/=f,C/=f;let D=0,U=1e-6,P=1e-6;for(let O=0;O<f;O++){let z=y[u+O]-R,Y=y[b+O]-C;D+=z*Y,U+=z*z,P+=Y*Y}m+=D/Math.sqrt(U*P)}return m/6},x={v:-9,L:Math.round((n.duration-2)*100)};for(let b=Math.round(Math.min(12,n.duration*.4)*100);b+f<r-25;b++){let m=_(b)+.1*b/r;m>x.v&&(x={v:m,L:b})}let p=x.L*s,g=-9,S=Math.round(t*.22),T=Rp*t|0,w=i[0];for(let b=-Math.round(t*.014);b<=t*.014;b+=4){let m=x.L*s+b,y=0,R=1e-6,C=1e-6;for(let U=0;U<S;U+=6){let P=w[T+U],O=w[m+U];y+=P*O,R+=P*P,C+=O*O}let D=y/Math.sqrt(R*C);D>g&&(g=D,p=m)}let A=Math.round(t*.09);for(let b of i)for(let m=0;m<A;m++){let y=(m+1)/A,R=p-A+m,C=T-A+m;b[R]=b[R]*Math.cos(y*Math.PI/2)+b[C]*Math.sin(y*Math.PI/2)}return n._seam={s:T/t,e:p/t,v:x.v}}async function ja(n){return window.__film?jt.createBuffer(1,jt.sampleRate*30,jt.sampleRate):(Gr.has(n)||(Gr.size>12&&Gr.delete(Gr.keys().next().value),Gr.set(n,fetch(n).then(t=>t.arrayBuffer()).then(t=>jt.decodeAudioData(t)))),Gr.get(n))}var yv=n=>{let t=jt.createBuffer(n.numberOfChannels,n.length,n.sampleRate);for(let e=0;e<n.numberOfChannels;e++)t.copyToChannel(n.getChannelData(e).slice().reverse(),e);return t};function Du(){if(hn){hn.onended=null;try{hn.stop()}catch{}hn.disconnect(),hn=null}}function Nu(){Du(),Ri&&(hn=jt.createBufferSource(),hn.buffer=gs>0?Ri:Pp||=yv(Ri),hn.playbackRate.value=Math.max(.001,Math.abs(jn)),gs>0&&Yi&&(hn.loop=!0,hn.loopStart=Yi.s,hn.loopEnd=Yi.e),hn.connect(Pc),hn.start(0,Math.max(0,Math.min(Ri.duration-.02,gs>0?ms:Ri.duration-ms))))}var Yi=null,Lc=1,Dc=0;function to(n,t=1){Du(),Ri=n,Pp=null,ms=0,Dc=0,Lc=t,Yi=t>1&&!window.__film?Lp(n):null,gs=1,Hs=!1}var Ic=null;function Fc(n=.42){if(!jt)return;if(!Ic){let r=jt.sampleRate;Ic=jt.createBuffer(1,r,jt.sampleRate);let a=Ic.getChannelData(0);for(let o=0;o<r;o++)a[o]=Math.random()*2-1}let t=jt.currentTime,e=jt.createBufferSource(),i=jt.createBiquadFilter(),s=jt.createGain();e.buffer=Ic,i.type="bandpass",i.Q.value=.9,i.frequency.setValueAtTime(5200,t),i.frequency.exponentialRampToValueAtTime(2600,t+n*.55),i.frequency.exponentialRampToValueAtTime(420,t+n),s.gain.setValueAtTime(0,t),s.gain.linearRampToValueAtTime(.3,t+n*.42),s.gain.linearRampToValueAtTime(.34,t+n*.75),s.gain.linearRampToValueAtTime(0,t+n),e.connect(i).connect(s).connect($i),e.start(t),e.stop(t+n+.02)}function Ii(n){if(jt)if(Hs=n,Ja.gain.setTargetAtTime(n?.5:0,jt.currentTime,.04),n){Bc(.28),xv=jt.currentTime;let t=Pc.gain,e=jt.currentTime;t.cancelScheduledValues(e),t.setValueAtTime(.04,e),t.linearRampToValueAtTime(.45,e+.3),t.linearRampToValueAtTime(1,e+1),Nu()}else Du()}var Pi=(n,t=.28)=>{Qa=n,Pu=t};function Oc(n){jn=Qa=Math.max(-4,Math.min(4,n)),Pu=.02;let t=n<0?-1:1;t!==gs&&Hs&&(gs=t,Nu())}function Uu(n){return jt?(jn+=(Qa-jn)*Math.min(1,n/Pu),Math.abs(jn)<.002&&!Qa&&(jn=0),gs<0&&jn>=0&&Qa>0&&(gs=1,Hs&&Nu()),Hs&&Ri&&(ms=Math.max(0,ms+jn*n),Yi&&ms>=Yi.e&&(ms-=Yi.e-Yi.s,Dc++,Dc>=Lc-1&&(Yi=null,hn&&(hn.loop=!1))),hn&&(hn.playbackRate.value=Math.max(.001,Math.abs(jn))),Ja.gain.value=.5*Math.min(1,Math.abs(jn))),jn):0}var _s=()=>{let n=Ri?._seam,t=n&&Lc>1?n.e-n.s:0;return{rate:jn,pos:ms+Dc*t,len:(Ri?Ri.duration:30)+(Lc-1)*t,on:Hs}},Ip=new Uint8Array(256);function eo(){if(window.__film)return window.__lv||0;if(!Ka||!Hs)return 0;Ka.getByteTimeDomainData(Ip);let n=0;for(let t of Ip)n+=(t-128)**2;return Math.min(1,Math.sqrt(n/256)/42)}function Nc(n,t,e,i,s=0){if(!jt)return;let r=jt.createBufferSource(),a=jt.createGain(),o=jt.createBiquadFilter(),l=jt.currentTime+s,c=jt.createBuffer(1,jt.sampleRate*i|0,jt.sampleRate),h=c.getChannelData(0);for(let f=0;f<h.length;f++)h[f]=Math.random()*2-1;r.buffer=c,o.type="bandpass",o.frequency.value=n,o.Q.value=t,a.gain.setValueAtTime(e,l),a.gain.exponentialRampToValueAtTime(8e-4,l+i),r.connect(o).connect(a).connect($i),r.start(l)}var Bc=(n=.5)=>{if(!jt)return;let t=jt.createOscillator(),e=jt.createGain(),i=jt.currentTime;t.frequency.setValueAtTime(120,i),t.frequency.exponentialRampToValueAtTime(42,i+.12),e.gain.setValueAtTime(n,i),e.gain.exponentialRampToValueAtTime(.001,i+.22),t.connect(e).connect($i),t.start(i),t.stop(i+.25),Nc(2400,.8,n*.5,.05)},Ws=(n=1)=>Nc(1500+Math.random()*900,.7,.1*n,.06),no=()=>{Nc(3200,1.2,.35,.025),Nc(420,1,.4,.06,.012)};var io=(n,t=0,e=1)=>Math.max(t,Math.min(e,n)),Dp=n=>(n=io(n),n*n*(3-2*n)),Zi=(n,t)=>{let e=document.createElement("div");return e.className=n,t?.append(e),e};function Np(n,t){let i=Zi("sc",n),s=[...Array(17)].map(()=>{let f=Zi("sl",i),u=Zi("hg",f),d=Zi("d",u),_=Zi("di",d),x=Zi("f",u),p=Zi("sh",u),g=Zi("e",f),S=document.createElement("i"),T=document.createElement("b"),w=document.createElement("span");g.append(S,T,w);let A=Zi("w",x);return{e:f,h:u,d,di:_,f:x,sh:p,s:g,n:S,t:T,a:w,w:A,i:-1,o:null,im:0,out:0}}),r=!1,a=0,o=300,l=0,c=0,h={get on(){return r},set(f){r=f,document.body.classList.toggle("stack",f),a=0,l=0,f&&s.forEach(u=>{u.i=-1,u.o=null})},grow(){a=0,l=0},get full(){return r&&a>.4},frame(f,u,d,_,x){if(!r)return;a+=f;let p=innerWidth,g=innerHeight,S=p<820||p/g<1.05;o=S?Math.min(p*.6,g*.29):Math.min(g*.42,p*.25)*(window.__big||1),i.style.left=S?"46%":"52.5%",i.style.top=S?"56%":"48%",n.style.setProperty("--s",o+"px"),i.style.perspective=o*2.35+"px";let T=Math.abs(u-c)/Math.max(f,.001);c=u;let w=T<1.6&&a>.45?1:0;l+=(w-l)*Math.min(1,f*(w?7:16));let A=o*.088,b=o*.37,m=Math.round(u)-8;for(let y=m;y<m+17;y++){let R=s[(y%17+17)%17],C=d[y];if(!C){R.i!==y&&(R.i=y,R.o=null),R.e.style.display="none";continue}(R.o!==C||R.i!==y)&&(R.i=y,R.o=C,R.im=0,R.out=0,R.up=null,R.e.style.display="",R.n.textContent=t.tag(C),R.t.textContent=C.t,R.a.textContent=C.a,R.w.textContent=C.t,R.f.style.backgroundImage=R.di.style.backgroundImage="",R.e.dataset.i=y,R.r=(y*7919%13-6)*.01),!R.im&&C.im&&(R.im=1,R.f.style.backgroundImage=`linear-gradient(115deg,rgba(255,255,255,.13),transparent 34%,transparent 70%,rgba(0,0,0,.16)),url("${C.im.src}")`,R.di.style.backgroundImage=`url("${C.im.src}")`,R.w.textContent="",R.s.style.setProperty("--c",C.col?.a||"")),!C.im&&C.art&&t.dress(C);let D=y-u,U=Math.abs(D),P=D>=0,O=Dp(1-U*1.25)*l,z=io((a-.04*U)/.42),Y=(1-(1-(1-z)**3))*g*1.1,W=_===C;R.out+=((W?.62:O>.6?.16:0)-R.out)*Math.min(1,f*7);let tt=b*U,Z=U<1?o*.5+o*.31*U:o*.81+b*1.02*(U-1),it=(tt+(Z-tt)*l)*(P?-1:1)-Y,gt=-o*.2*Math.max(0,U-.4)**1.25+o*.06*(1-io(U));R.up!==P&&(R.up=P,R.h.style.top=P?"0":"calc(var(--s) * -1)",R.h.style.transformOrigin=P?"50% 0":"50% 100%",R.s.style.top=P?"calc(var(--s) * -.088)":"0"),R.e.style.transform=`translate3d(${R.r*o*(1-O)}px,${it}px,${gt}px)`,R.h.style.transform=`rotateX(${(P?-90:90)*(1-O)}deg)`,R.e.style.opacity=io(1-(U-5.2)/1.8),R.e.classList.toggle("up",O>.5),R.sh.style.opacity=(P?.34:.1)*(1-O)+.05*Math.min(4,U)*(1-O),R.s.style.opacity=1-Dp(O*1.6-.2),R.d.style.transform=`translate3d(${R.out*100}%,0,-3px)`,R.out>.02&&(R.di.style.transform=`rotate(${W?x:0}rad)`),R.d.style.visibility=R.out>.02&&O>.3?"":"hidden"}}};return n.addEventListener("click",f=>{let u=f.target.closest?.(".sl");u&&!h.moved&&t.pick(+u.dataset.i)}),h}function Up(n,t){let e=n.querySelector(".scr"),i=n.querySelector(".ls"),s=n.querySelector("input"),r=n.querySelector(".pic"),a=r.querySelector(".di"),o=r.querySelector(".f"),l=n.querySelector(".no"),c=null,h=null,f=0,u=0,d=null,_=!1,x=-1,p=()=>{i.textContent="",c=t.list().map(S=>{let T=document.createElement("button"),w=document.createElement("i"),A=document.createElement("b"),b=document.createElement("span");if(w.textContent=S.y,A.textContent=S.t,b.textContent=S.a,T.append(w,A,b),S.mine!=null){let m=document.createElement("em");m.textContent=S.mine,T.append(m),T.className="me"}return T.onpointerenter=T.onfocus=()=>{h&&h.b.classList.remove("hot"),h=S,T.classList.add("hot"),t.dress(S)},T.onclick=()=>t.pick(S),S.b=T,S.k=(S.t+" "+S.a+" "+S.y+(S.mine!=null?" my birthday":"")).toLowerCase(),i.append(T),S})},g=()=>{let S=s.value.trim().toLowerCase().split(/\s+/),T=0;for(let w of c){let A=S.every(b=>w.k.includes(b));w.b.hidden=!A,T+=A}l.hidden=T>0,e.scrollTop=0};return s.oninput=g,n.addEventListener("pointermove",S=>{u=S.clientY}),{get on(){return _},get hot(){return _?h:null},set(S,T){if(_=S,document.body.classList.toggle("songs",S),!S)return;s.value="",h=d=null,r.style.opacity=0,p(),l.hidden=!0;let w=c.find(A=>A.mine!=null)||null;if(e.scrollTop=0,T){let A=c.find(b=>b.t===T.t&&b.a===T.a);A&&(A.b.classList.add("now"),A.b.scrollIntoView({block:"center"}))}else w&&w.b.scrollIntoView({block:"center"})},frame(S,T){if(!_)return;h&&h.im&&d!==h&&(d=h,o.style.backgroundImage=a.style.backgroundImage=`url("${h.im.src}")`,r.style.opacity=1,r.animate?.([{scale:".9",rotate:"-5deg"},{scale:"1",rotate:"0deg"}],{duration:260,easing:"cubic-bezier(.2,1.5,.4,1)"}));let w=innerWidth<820||innerWidth/innerHeight<1.05;if(w&&e.scrollTop!==x){x=e.scrollTop;let b=document.elementFromPoint(innerWidth*.4,innerHeight*.4)?.closest?.(".ls button");b&&b!==h?.b&&b.onpointerenter()}f+=(u-f)*Math.min(1,S*9);let A=r.offsetHeight;r.style.transform=w?"":`translateY(${io(f-A/2,90,innerHeight-A-30)}px)`,a.style.transform=`rotate(${T*1.6}rad)`}}}var ht=n=>document.getElementById(n),In=(n,t=0,e=1)=>Math.max(t,Math.min(e,n)),ys=n=>new Promise(t=>setTimeout(t,n)),fi=await(await fetch("data/site.json")).json(),Mv={look:"arc",loop:!1,cam:[[0,4.6,16.4],[0,2.75,0]],ox:-.13,fov:27,top:"#f3e8d2",accent:"#ff5a2c"},ie=Cp(ht("gl"),Mv),Ne=ie.st,Xp=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],Vu=["January","February","March","April","May","June","July","August","September","October","November","December"];await Promise.all(["80px 'Bowlby One'","700 30px H","60px 'Permanent Marker'"].map(n=>document.fonts.load(n,"Aa").catch(()=>0)));var vs=()=>innerWidth<820||innerWidth/innerHeight<1.05,Ju=Date.UTC(1940,0,1),Hc=864e5,Fp=n=>Math.round((Date.UTC(...n)-Ju)/Hc),Hu=n=>{let t=new Date(Ju+n*Hc);return`${Xp[t.getUTCMonth()]} ${t.getUTCDate()}, ${t.getUTCFullYear()}`},Sv=n=>{let t=new Date(Ju+n*Hc),e=t.getUTCFullYear();return e+(t-Date.UTC(e,0,1))/Hc/365.25},bv=n=>{let t=0,e=fi.runs.length-1;for(;t<e;){let i=t+e+1>>1;fi.runs[i][0]<=n?t=i:e=i-1}return t},Ku=n=>{let[t,e,i,s]=fi.songs[n];return{t,a:e,id:i,art:s}},qp=n=>`No. 1 for ${n} week${n>1?"s":""}`,Op={0:"the day you were born",5:"childhood",6:"childhood",7:"childhood",8:"childhood",9:"childhood",10:"childhood",11:"childhood",12:"childhood",13:"your first teenage year",16:"first love",18:"graduation"},Rn=null,oo=()=>{let[n,t,e]=Rn,i=Fp([new Date().getFullYear(),new Date().getMonth(),new Date().getDate()]),s=[];for(let r=0;r<110;r++){let a=t===1&&e===29&&new Date(Date.UTC(n+r,1,29)).getUTCMonth()!==1?28:e,o=Fp([n+r,t,a]);if(o>i)break;let l=fi.runs[bv(o)];s.push({...Ku(l[1]),y:n+r,n:`${Hu(o)}, ${Op[r]||"you turned "+r}`,s:qp(fi.total[l[1]]),x:r,age:r})}if(s.length>1){let r=s.at(-1);Op[r.age]||(r.n=r.n.replace(/, you turned.*/,", your last birthday"))}return s},qc=fi.runs.map(([n,t,e])=>({...Ku(t),y:+Hu(n).slice(-4),n:Hu(n),s:qp(e),x:Sv(n)})),wv=fi.month.map(([n,t,e],i,s)=>({...Ku(t),y:e,n:`${Vu[n-1]} ${e}`,s:`The biggest ${Vu[n-1]} song of the ${Math.floor(e/10)*10}s`,x:n-1+s.slice(0,i).filter(r=>r[0]===n).length/s.filter(r=>r[0]===n).length})),Yp=[...new Set(fi.mood.map(n=>n[0]))].sort((n,t)=>["Sunday kitchen","Night drive","That summer"].indexOf(t)-["Sunday kitchen","Night drive","That summer"].indexOf(n)),Tv=Yp.flatMap((n,t)=>{let e=fi.mood.filter(i=>i[0]===n);return e.map(([,i,s,r,a,o],l)=>({t:i,a:s,y:r,id:a,art:o,n,s:String(r),x:t+l/e.length}))}),Bp=fi.world.map(([n,t,e,i,s,r,a],o)=>({country:n,t,a:e,y:i,region:s,id:r,art:a,n,s:String(i),x:o})),Gn={life:{step:74,tick:1,name:n=>n%1?"":n===0?"Born":n,big:n=>n===0||n===5||n===10||n===16||n===18||n%5===0,L:[]},mood:{L:Tv,step:170,tick:8,name:n=>Yp[n]},month:{L:wv,step:150,tick:8,name:n=>Xp[n]},year:{L:qc,step:22,tick:1,name:n=>n%5?"":n,big:n=>n%5===0},world:{L:Bp,step:185,tick:5,name:n=>Bp[n]?.country}},Vn="life",xe=0,Ki=0,$e=null;var En=!0,Ue=null,Hn=0,Ze=[],on="room",qe=null,Pn=()=>En?$p:Gn[Vn].L,$p=qc.filter((n,t)=>t%9===4).reverse();try{Ze=JSON.parse(localStorage.tape||"[]").slice(0,5)}catch{}var Vr=ht("t");function Av(){let n=vs(),t=innerWidth*(n?.9:.365)+2,e=innerHeight*(n?.2:En&&Vn==="life"?.46:.36);Vr.style.fontSize="";let i=parseFloat(getComputedStyle(Vr).fontSize);for(;(Vr.scrollWidth>t||Vr.offsetHeight>e)&&i>20;)Vr.style.fontSize=(i-=2)+"px"}var $s=(n,t,e,i)=>{let s=[n,t,e,i].join("|");$s.k!==s&&($s.k=s,ht("n").textContent=n,Vr.textContent=t,ht("a").textContent=e,ht("s").textContent=i||"",Av())},di=()=>Pn()[In(Math.round(xe),0,Pn().length-1)];function Js(){if(document.body.classList.toggle("hero",En&&on==="room"),document.body.classList.toggle("life",Vn==="life"),on!=="room")return;if(En)return $s("",window.__hero||"What was No.\xA01 the day you were born?","","");let n=di();if(!n)return;$s(n.n,n.t,n.a,n.s);let t=Ue===n;ht("play").textContent=t?"Stop":"Play",ht("add").textContent=Ze.some(i=>i.t===n.t&&i.a===n.a)?"On the tape":Ze.length>=5?"Tape is full":"+ Tape";let e=ht("full");e.hidden=!(t&&n.url),n.url&&(e.href=n.url)}var ei=n=>{let t=ht("toast");t.textContent=n,t.classList.add("on"),clearTimeout(ei.t),ei.t=setTimeout(()=>t.classList.remove("on"),2600)},Ev=0,Qu=n=>{let t=Pn(),e=In(Math.floor(n),0,t.length-1),i=Math.min(t.length-1,e+1),s=t[e]?.x??0,r=t[i]?.x??s;return s+(r-s)*In(n-e)},Zp=n=>{let t=Pn(),e=0;for(let i=0;i<t.length;i++)Math.abs(t[i].x-n)<Math.abs(t[e].x-n)&&(e=i);return e};function Cv(){let n=ht("dial");if(En||on!=="room"){n.style.opacity=0;return}n.style.opacity=1;let t=n.getContext("2d"),e=n.clientWidth,i=n.clientHeight,s=Math.min(2,devicePixelRatio);(n.width!==Math.round(e*s)||n.height!==Math.round(i*s))&&(n.width=e*s,n.height=i*s),t.setTransform(s,0,0,s,0,0),t.clearRect(0,0,e,i);let r=Gn[Vn],a=r.step*(innerWidth<820?.72:1),o=Qu(xe),l=r.tick,c=r.L,h=Math.floor(c[0].x),f=Math.ceil(c.at(-1).x+(l>1?.9:0));Ev=o,t.textAlign="center";let u=Math.max(h*l,Math.floor((o-e/2/a)*l)),d=Math.min(f*l,Math.ceil((o+e/2/a)*l)),_=Math.min(21,i*.2);for(let x=u;x<=d;x++){let p=x/l,g=e/2+(p-o)*a,S=l>1?x%l===0:r.big(x),T=Math.max(0,1-Math.abs(g-e/2)/(e*.53));t.globalAlpha=T,t.fillStyle="#fff3dc",t.fillRect(g-1,i*.52,2,S?i*.24:i*.13);let w=l>1?x%l===0?r.name(x/l):"":r.name(x);if(w!==""&&w!=null&&(l>1||Vn==="year"||a>50)){let A=l>1?Math.floor(o+.02)===x/l:Math.abs(x-o)<.5;t.font=`${A?800:600} ${_}px H`,t.fillText(w,(l>1&&Vn!=="world",g),i*.38)}}t.globalAlpha=1,t.fillStyle="#ffc53a",t.fillRect(e/2-2,i*.44,4,i*.46),t.beginPath(),t.arc(e/2,i*.92,6,0,7),t.fill()}var kp=/19\d\d\s*[-–]\s*\d\d|greatest|best of|essential|\bhits\b|collection|anthology|number ones|ultimate|now that|definitive|very best|platinum|years|jukebox|legends|playlist/i,kc=n=>n.normalize("NFKD").toLowerCase().replace(/&/g,"and").replace(/[^a-z0-9]+/g," ").trim(),Wu=async(n,t)=>(await(await fetch(`https://itunes.apple.com/${n}?`+new URLSearchParams(t))).json()).results||[];async function lo(n){if(window.__film)return"x";if(n.src)return n.src;let t;if(n.id&&(t=(await Wu("lookup",{id:n.id}))[0]),!t?.previewUrl){let e=n.a.split(/ (?:featuring|feat\.?|with|and|&|x) |,/i)[0];t=(await Wu("search",{term:`${n.t.replace(/\(.*?\)/g,"")} ${e}`,entity:"song",limit:40})).filter(s=>s.previewUrl&&!/karaoke|tribute|made famous|cover/i.test(s.trackName+s.collectionName)).map(s=>({q:s,k:(kc(s.artistName).includes(kc(e))?2:0)+(kc(s.trackName).startsWith(kc(n.t.replace(/\(.*?\)/g,"")))?1:0)+(kp.test(s.collectionName||"")&&!kp.test(n.t)?-.5:0)+(/^various/i.test(s.collectionArtistName||"")?-.4:0)+(n.y&&Math.abs(+(s.releaseDate||"0").slice(0,4)-n.y)<=1?.3:0)+(/remix|live|karaoke/i.test(s.trackName)?-.6:0)})).sort((s,r)=>r.k-s.k)[0],t=t&&t.k>=1.4?t.q:null}return t?(n.id=t.trackId,n.url=t.trackViewUrl,n.art||(n.art=t.artworkUrl100),n.src=t.previewUrl):null}var so=new Map,Rv=n=>n.startsWith("http")?n.replace(/\/\d+x\d+bb\.\w+$/,"/600x600bb.jpg"):`https://is1-ssl.mzstatic.com/image/thumb/${n}/600x600bb.jpg`,Iv=n=>(so.has(n)||so.set(n,new Promise(t=>{let e=new Image;e.crossOrigin="anonymous",e.onload=()=>t(e),e.onerror=()=>{so.delete(n),t(null)},e.src=n})),so.get(n)),zc=[];async function Ks(n,t){if(!(!n||n.im||n.noart)){if(n.wait)return n.wait;if(!(n.later>performance.now()&&!t))return n.wait=(async()=>{if(!n.art){let i=Date.now();if(zc=zc.filter(s=>i-s<6e4),zc.length>14&&!t){n.wait=null;return}zc.push(i),await lo(n).catch(()=>0)}let e=n.art&&await Iv(Rv(n.art));if(e){try{await e.decode()}catch{}n.im=e,n.col=Au(e)}else(n.miss=(n.miss||0)+1)>3?n.noart=!0:n.later=performance.now()+2500*n.miss;n.wait=null,ie.fresh(n)})()}}var Gc=0;function Xu(n){let t=Pn(),e=Math.round(xe),i=Math.abs(xe-(Xu.p??xe))/Math.max(n,.001)>7;if(Xu.p=xe,i){Gc=0;return}Gc+=n;for(let s=0;s<7;s++){let r=t[e+[0,1,2,3,4,-1,5][s]];!r||r.im||r.noart||r.wait||(r.art||Gc>.35&&s<4)&&Ks(r,s===0&&Gc>.5)}}var zn=(n,t)=>new Promise(e=>{let i=performance.now()/1e3;zn.L.add(s=>{let r=In((s-i)/n);if(t(r),r>=1)return e(),!0})});zn.L=new Set;var ju=n=>n*n*(3-2*n),qu=(n,t)=>{let e=Ne.arm;return zn(t,i=>Ne.arm=e+(n-e)*ju(i))},Yu=0,Pv={},Lv=n=>n?Pv[n]||=new Promise(t=>{let e=new Image;e.onload=()=>t(e),e.onerror=()=>t(null),e.src=`things/house_${n}_p.webp`}):null,Ys=async(n,t=.7)=>{if(n){if(await Ks(n,!0),Ue!==n)return;let e=Ya(n,n.im?null:await Lv(n.region));if(Ue!==n)return;ie.cover(e,0),Yu=1,xs=0}else Yu=0},xs=0,Dv=n=>{let t=Yu&&Ue&&on==="room"&&Math.abs(Pn().indexOf(Ue)-xe)<.55;xs!==(t?1:0)&&(xs=t?Math.min(1,xs+n/.7):Math.max(0,xs-n/.22),ie.cover(null,xs))},ti=0;async function Wr(n){let t=++ti;if(!Ue&&Ne.armUp>=1)return;Ii(!1),zn(.2,i=>Ne.armUp=Math.max(Ne.armUp,i)),Pi(0,.5);let e=Ue;return Ue=null,Ys(null),setTimeout(()=>{Ue||ie.away(null)},200),Js.k=0,Hn=0,await qu(ie.REST,n?.45:.8),e}async function Nv(n){kn();let t=++ti;Hn=1,Ue=n,Js(),Ii(!1),Ys(null);let e=lo(n).then(s=>s&&ja(s)).catch(()=>null);ie.deckHas=n,ie.leave({blank:1},1),ie.onDeck.set(n),ie.onDeck.visible=!0,ie.away(n),Ne.arm=ie.armA(1.43),Ne.armUp=1,Ws(1.2),Pi(1,.5);let i=await Promise.race([e,ys(9e3)]);if(t===ti){if(!i){ei("No free preview of this one."),Hn=0,Pi(0,.6),Ue=null,ie.away(null);return}to(i,4),Fc(.36),await ys(340),t===ti&&(Ne.armUp=0,Ii(!0),Hn=0,Ys(n))}}async function co(n){if(!n)return;if(fn.on)return Nv(n);kn();let t=++ti,e=ie.deckHas,i=Ue;Hn=1,Ue=n,Js(),Ii(!1),Ys(null);let s=lo(n).then(o=>o&&ja(o)).catch(()=>null);Ne.prog=0;let r=Ne.armUp;if(zn(.18,o=>Ne.armUp=Math.max(r,o)),Math.abs(Ne.arm-ie.REST)>.02&&await qu(ie.REST,.5),t!==ti||(e&&e!==n?(ie.leave(e,0),Ws(1.4),zn(.7,o=>ie.leave(e,o)),await ys(160)):e===n||(ie.leave({blank:1},0),zn(.7,o=>ie.leave({blank:1},o))),t!==ti)||(e!==n?(ie.away(n),ie.drop(n,0),setTimeout(()=>t===ti&&Ys(n),420),await zn(1.05,o=>ie.drop(n,o)),Bc(.25),ie.deckHas=n):Ys(n),t!==ti))return;Pi(1,.45);let a=await Promise.race([s,ys(9e3)]);if(t===ti){if(!a){ei("No free preview of this one."),Hn=0,Pi(0,.6),Ue=null,Ys(null),ie.away(null);return}to(a,4),await qu(ie.armA(1.43),.8),t===ti&&(Fc(.36),await zn(.34,o=>Ne.armUp=1-ju(o)),t===ti&&(Ii(!0),Hn=0))}}async function Uv(){let n=Pn(),t=n.indexOf(Ue);if(await Wr(),t<0||on!=="room"||Math.abs(t-xe)>.6)return;let e=t+1>ho()?0:t+1;await pi(e,.45),!Ue&&on==="room"&&n===Pn()&&Math.round(xe)===e&&co(n[e])}var fn=Np(ht("tower"),{dress:n=>Ks(n),tag:n=>Vn==="life"?n.age===0?"Born":String(n.age):Vn==="year"?String(n.y):n.n.replace(/ \d{4}$/,""),pick:n=>n===Math.round(xe)?ht("play").click():pi(n,.4)}),$u=new Map;fi.runs.forEach(([n,t],e)=>{$u.has(t)||$u.set(t,e)});var Wn=Up(ht("all"),{dress:n=>{n.src0&&Ks(n.src0,!0).then(()=>{n.im=n.src0.im,n.col=n.src0.col})},list:()=>{let n=new Map;if(Rn)for(let t of oo()){let e=t.t+"|"+t.a;n.set(e,[...n.get(e)||[],t.age])}return[...$u].map(([t,e])=>{let i=qc[e],s=n.get(i.t+"|"+i.a);return{t:i.t,a:i.a,y:i.y,src0:i,im:i.im,col:i.col,i:e,mine:s?s[0]===0?"the day you were born":"you turned "+s.join(", "):null}})},pick:n=>{Qs(!1),Di("year",n.i),co(di())}}),Jp=()=>{let n=Pn(),t=Math.round(Ki);for(let e=0;e<26;e++)for(let i of[t+e,t-e]){let s=n[i];s&&s.art&&!s.im&&Ks(s)}},Yc=n=>{n&&setTimeout(Jp,60),Wn.on&&Qs(!1),fn.set(n),ht("bs").classList.toggle("on",n),ht("bs").textContent=n?"Player":"Stack"},Qs=n=>{Wn.set(n,Ue),ht("bl").classList.toggle("on",n),ht("bl").textContent=n?"Close":"All songs"};ht("bs").onclick=()=>{kn(),Ws(1),ro(()=>{on!=="room"&&Di("mood"),Yc(!fn.on)},di())};ht("bl").onclick=()=>lf(()=>{kn(),Ws(1),ro(()=>Qs(!Wn.on),Wn.hot||di())},"Let me in");var tf=matchMedia("(prefers-reduced-motion: reduce)").matches||!!window.__hd,ro=(n,t)=>{let e=ht("wipe");if(tf||!e.animate||ro.on)return n();ro.on=1,e.style.backgroundImage=t?.im?`url("${t.im.src}")`:"",e.style.visibility="visible";let i=Math.random()<.5?-1:1,s=innerWidth+Math.max(innerWidth,innerHeight)*1.6,r=a=>`translateX(${i*a*s*.56}px) rotate(${i*a*110}deg)`;setTimeout(n,300),e.animate([{transform:r(-1)},{transform:r(0),offset:.46,easing:"ease-out"},{transform:r(0),offset:.56,easing:"ease-in"},{transform:r(1)}],{duration:620,easing:"ease-out"}).onfinish=()=>{e.style.visibility="hidden",ro.on=0}},Fv=n=>{let t=ht("slam");if(tf||!t.animate)return;t.textContent=n,t.style.fontSize="100px";let e=document.createRange();e.selectNodeContents(t);let i=e.getBoundingClientRect().width;t.style.fontSize=Math.min(innerHeight*.42,100*innerWidth*.9/i)+"px",t.animate([{opacity:0,transform:"scale(1.5) rotate(-3deg)"},{opacity:1,transform:"scale(1) rotate(0)",offset:.14},{opacity:1,transform:"scale(1.02)",offset:.62},{opacity:0,transform:"scale(1.05)"}],{duration:1150,easing:"cubic-bezier(.2,.9,.3,1)"})},Xs=0,Ou=.2,Ov=n=>{if(tf)return;let t=Ue&&!Hn?eo():0;if(t>Ou*1.12&&t>.16&&Xs<.25&&(Xs=1),Ou+=(t-Ou)*Math.min(1,n*1.6),Xs>.002){Xs*=Math.exp(-n*9);let e=(1+Xs*.016).toFixed(4);Zs.style.transform=fn.on?"":`scale(${e})`,ht("tower").style.transform=fn.on?`scale(${e})`:""}else Xs&&(Xs=0,Zs.style.transform=ht("tower").style.transform="")},ho=()=>Pn().length-1;function pi(n,t=.5){return n=In(n,0,ho()),$e={a:xe,b:n,s:performance.now()/1e3,d:t*(1+Math.min(1.6,Math.log10(1+Math.abs(n-xe))*.8))},Ki=n,ys($e.d*1e3+30)}var ao=n=>{En=!1,pi(Math.round(Ki)+n,.35)};function Di(n,t=0){Wn.on&&Qs(!1),fn.grow(),fn.on&&setTimeout(Jp,60),on="room",ie.go("deck"),qe=null,Wc(),En=n==="life"&&!Rn,Vn=n,n==="life"&&Rn&&(Gn.life.L=oo()),xs&&(xs=0,ie.cover(null,0)),ie.list(Pn()),xe=Ki=In(t,0,Math.max(0,ho())),$e=null,document.querySelectorAll("[data-b]").forEach(e=>e.classList.toggle("on",e.dataset.b===n)),document.body.classList.remove("taping"),$s.k=0,Js()}async function Kp(n,t=!0,e=1.5){if(Rn=n,kn(),Gn.life.L=oo(),!Gn.life.L.length)return Rn=null,ei("Pick a day after July 27, 1940.");Di("life",Gn.life.L.length-1),Gn.life.L.forEach(i=>i.art&&Ks(i));try{history.replaceState(null,"","#b="+[n[0],n[1]+1,n[2]].join("-"))}catch{}await ys(250),await pi(0,e),t&&(Fv(di().t),co(di()))}var Bv=n=>btoa(String.fromCharCode(...new TextEncoder().encode(n))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,""),kv=n=>new TextDecoder().decode(Uint8Array.from(atob(n.replace(/-/g,"+").replace(/_/g,"/")),t=>t.charCodeAt(0))),ef=()=>{try{localStorage.tape=JSON.stringify(Ze.map(({t:n,a:t,id:e})=>({t:n,a:t,id:e})))}catch{}ht("tc").textContent=Ze.length||""},nf=()=>ie.write(qe?{to:qe.a,from:qe.b}:{to:ht("to").value.trim(),from:ht("fr").value.trim()});function $c(){Wr(!0),Wn.on&&Qs(!1),fn.on&&Yc(!1),on="tape",En=!1,ie.go("tape"),document.body.classList.add("taping"),document.querySelectorAll("[data-b]").forEach(n=>n.classList.toggle("on",n.dataset.b==="tape")),Hr(),nf()}function Hr(){let n=qe?qe.s:Ze;ht("list").innerHTML="",n.forEach((t,e)=>{let i=document.createElement("li"),s=document.createElement("b"),r=document.createElement("span");if(s.textContent=t.t||"Song "+(e+1),r.textContent=t.a||"",i.append(s,r),!qe){let a=document.createElement("button");a.textContent="\xD7",a.ariaLabel="Take off",a.onclick=()=>{Ze.splice(e,1),ef(),Hr()},i.append(a)}i.classList.toggle("now",tn.i===e&&tn.on),ht("list").append(i)}),ht("th").textContent=qe?`${qe.b||"A friend"} made you a tape.`:Ze.length?"Your mixtape.":"Make a mixtape.",ht("tp").textContent=qe?"Side A. Put it in and listen.":Ze.length?`${Ze.length} of 5 songs. Write the names, send the link.`:"Browse the records and press + Tape. Five songs fit.",ht("form").hidden=!!qe,ht("send").hidden=!!qe||!Ze.length,ht("mine").hidden=!qe,ht("listen").hidden=!n.length,ht("listen").textContent=tn.on?"Stop":"Listen",ht("back").hidden=!!qe||!!Ze.length}var tn={on:!1,i:-1,k:0};async function Wc(){if(!tn.on)return;tn.k++,tn.on=!1,tn.i=-1,Ii(!1),Pi(0,.3),no();let n=Ne.cas;on==="tape"&&(ie.go("tape",1),Hr()),await zn(.7,t=>Ne.cas=n*(1-ju(t)))}async function Qp(){if(tn.on)return Wc();kn(),await Wr(!0);let n=qe?qe.s:Ze,t=++tn.k;if(tn.on=!0,Hr(),ie.go("box",1.1),await zn(1.1,e=>Ne.cas=e),t===tn.k){no(),await ys(250);for(let e=0;e<n.length;e++){tn.i=e,Hr();let i=await lo(n[e]).catch(()=>null),s=i&&await ja(i).catch(()=>null);if(t!==tn.k)return;if(s){for(to(s,2),Pi(1,.15),Ii(!0);t===tn.k&&_s().pos<_s().len-.15;)Ne.tapeProg=(e+_s().pos/_s().len)/n.length,await ys(80);if(t!==tn.k)return;Ii(!1)}}Wc()}}var jp=async(n,t)=>{try{if(navigator.share&&vs())return await navigator.share({title:t,url:n});await navigator.clipboard.writeText(n),ei("Link copied. Send it.")}catch{prompt("Copy the link",n)}},Zc=()=>location.origin+location.pathname;ht("send").onclick=async()=>{for(let n of Ze)n.id||await lo(n).catch(()=>0);jp(Zc()+"#t="+Bv(JSON.stringify({a:ht("to").value.trim(),b:ht("fr").value.trim(),s:Ze.filter(n=>n.id).map(n=>n.id)})),"A mixtape for you")};ht("listen").onclick=Qp;ht("mine").onclick=()=>{qe=null,history.replaceState(null,"",Zc()),Di("mood")};ht("back").onclick=()=>Di("mood");ht("to").oninput=ht("fr").oninput=nf;ht("add").onclick=()=>{let n=di();if(!n||Ze.some(t=>t.t===n.t&&t.a===n.a))return $c();if(Ze.length>=5)return ei("Five songs is the limit.");Ze.push({t:n.t,a:n.a,id:n.id}),ef(),no(),$s.k=0,Js(),ei(`On your tape: ${Ze.length} of 5`)};ht("share").onclick=()=>{let n=di();jp(Zc()+(Vn==="life"&&Rn?"#b="+[Rn[0],Rn[1]+1,Rn[2]].join("-"):`#s=${Vn}.${Math.round(xe)}`),n.t)};ht("play").onclick=()=>{let n=di();Ue===n?Wr():co(n)};ht("nx").onclick=()=>ao(1);ht("pv").onclick=()=>ao(-1);var An=.8,tm=.8;try{An=localStorage.vol!=null?In(+localStorage.vol):.8}catch{}var Ji=n=>{An=In(n),An>.02&&(tm=An),Lu(An),ht("vr").value=Math.round(An*100),ht("vr").style.setProperty("--p",An*100+"%"),ht("vol").classList.toggle("off",An<.02),ht("vol").classList.toggle("low",An>=.02&&An<.5);try{localStorage.vol=An.toFixed(2)}catch{}};Ji(An);ht("vr").oninput=n=>{kn(),Ji(n.target.value/100)};ht("vb").onclick=()=>{if(kn(),vs()&&!ht("vol").classList.contains("open")){ht("vol").classList.add("open"),clearTimeout(Ji.t),Ji.t=setTimeout(()=>ht("vol").classList.remove("open"),4500);return}Ji(An<.02?tm:0)};ht("vr").onpointerup=()=>{clearTimeout(Ji.t),Ji.t=setTimeout(()=>ht("vol").classList.remove("open"),1800)};var sf=[216,50,31],zp=n=>[1,3,5].map(t=>parseInt(n.slice(t,t+2),16)),Bu=sf.slice(),ku=sf.map(n=>n+(255-n)*.16),Gp="";function zv(n){let t=Wn.hot?.col?Wn.hot:on==="room"&&!En?di():null,e=t&&(t.col||(t.noart?{a:zs(t).page,b:null}:null));if(t&&!e)return;let i=t?zp(e.a):sf,s=t&&e.b?zp(e.b):i.map(l=>l+(255-l)*.16),r=Math.min(1,n*(window.__bgk||($e&&$e.d>1?1.1:3.2)));Bu=Bu.map((l,c)=>l+(i[c]-l)*r),ku=ku.map((l,c)=>l+(s[c]-l)*r);let a=`rgb(${Bu.map(Math.round)})`,o=`rgb(${ku.map(Math.round)})`;if(a+o!==Gp){Gp=a+o;let l=document.documentElement.style;l.setProperty("--bg",a),l.setProperty("--bg2",o)}}document.querySelectorAll("[data-b]").forEach(n=>n.onclick=()=>lf(()=>{kn(),n.dataset.b==="tape"?$c():Di(n.dataset.b,n.dataset.b==="year"?qc.length-1:0)},"Let me in"));ht("again").onclick=()=>{Wr(!0),fn.on&&Yc(!1),Rn=null;try{history.replaceState(null,"",Zc())}catch{}Di("life")};Vu.forEach((n,t)=>ht("bm").append(new Option(n,t)));for(let n=1;n<32;n++)ht("bd").append(new Option(n,n));for(let n=new Date().getFullYear();n>1940;n--)ht("by").append(new Option(n,n));ht("bf").onsubmit=n=>{n.preventDefault();let t=+ht("by").value,e=ht("bm").value,i=+ht("bd").value;if(!t||e===""||!i)return ei("Pick the month, the day and the year.");let s=new Date(Date.UTC(t,+e,i));if(s.getUTCMonth()!==+e)return ei("There is no such day.");if(s>new Date)return ei("That day is still ahead.");lf(()=>Kp([t,+e,i]))};var un=null,Zs=ht("gl"),rf=n=>[n.clientX/innerWidth*2-1,1-n.clientY/innerHeight*2];Zs.onpointerdown=n=>{if(Uc()&&kn(),Zs.setPointerCapture(n.pointerId),on!=="room")return;let t=ie.platAngle(...rf(n));if(Ue&&!Hn&&t&&t.r<1.5&&Ne.armUp<.1){un={scratch:1,a:t.a,t:performance.now(),r:0},Oc(0);return}un={x:n.clientX,g:xe,m:0}};Zs.onpointermove=n=>{if(ie.pointer(n.clientX/innerWidth*2-1,n.clientY/innerHeight*2-1),!!un){if(un.scratch){let t=ie.platAngle(...rf(n));if(!t)return;let e=t.a-un.a;e>Math.PI&&(e-=6.2832),e<-Math.PI&&(e+=6.2832);let i=performance.now(),s=Math.max(4,i-un.t)/1e3;un.r=un.r*.4+e/s/3.4907*.6,Oc(un.r),un.a=t.a,un.t=i;return}un.m+=Math.abs(n.movementX||0)+Math.abs(n.movementY||0),un.m>6&&($e=null,xe=In(un.g-(n.clientX-un.x)/(vs()?120:210),-.3,ho()+.3),Ki=Math.round(xe))}};Zs.onpointerup=Zs.onpointercancel=n=>{let t=un;if(un=null,!t)return;if(t.scratch)return Pi(1,.25);if(t.m>6)return pi(Math.round(xe),.3);if(n.type==="pointercancel")return;let e=ie.hit(...rf(n));if(e!=null){if(En)return ht("bm").focus();e===Math.round(xe)?ht("play").click():pi(e,.4)}};var Vc=0;addEventListener("wheel",n=>{if(on!=="room"||En||Wn.on)return;fn.on?Vc-=n.deltaY*(n.deltaMode?30:1):Vc+=(Math.abs(n.deltaX)>Math.abs(n.deltaY)?n.deltaX:n.deltaY)*(n.deltaMode?30:1);let t=Math.trunc(Vc/70);t&&(Vc-=t*70,pi(Math.round(Ki)+t,.28))},{passive:!0});addEventListener("keydown",n=>{if(n.key==="Escape"&&Wn.on)return Qs(!1);if(!(/INPUT|SELECT/.test(n.target.tagName)||on!=="room"||En||Wn.on)){if(fn.on&&/ArrowUp|ArrowDown/.test(n.key))return n.preventDefault(),ao(n.key==="ArrowUp"?1:-1);n.key==="ArrowRight"&&ao(1),n.key==="ArrowLeft"&&ao(-1),n.key==="ArrowUp"&&Ji(An+.05),n.key==="ArrowDown"&&Ji(An-.05),n.key===" "&&(n.preventDefault(),ht("play").click())}});var Xc=ht("dial"),Li=null;Xc.onpointerdown=n=>{Xc.setPointerCapture(n.pointerId),Li={x:n.clientX,v:Qu(xe),m:0}};Xc.onpointermove=n=>{if(!Li)return;let t=Gn[Vn].step*(innerWidth<820?.72:1),e=n.clientX-Li.x;if(Li.m=Math.max(Li.m,Math.abs(e)),Li.m>4){let i=Pn(),s=In(Li.v-e/t,i[0].x,i.at(-1).x),r=Zp(s),a=i[r].x<=s?Math.min(i.length-1,r+1):Math.max(0,r-1),o=i[a].x===i[r].x?0:In((s-i[r].x)/(i[a].x-i[r].x));$e=null,xe=r+(a-r)*o,Ki=Math.round(xe)}};Xc.onpointerup=n=>{if(!Li)return;let t=Li.m;if(Li=null,t>4)pi(Math.round(xe),.25);else{let e=Gn[Vn].step*(innerWidth<820?.72:1);pi(Zp(Qu(xe)+(n.clientX-innerWidth/2)/e),.5)}};var Gv=(()=>{let n=document.createElement("canvas"),t=240;n.width=n.height=t;let e=n.getContext("2d"),i=e.createImageData(t,t);for(let h=0;h<i.data.length;h+=4){let f=Math.random()<.5?0:255;i.data[h]=i.data[h+1]=i.data[h+2]=f,i.data[h+3]=60+Math.random()*195}e.putImageData(i,0,0);let s=ht("gr");s.style.backgroundImage=`url(${n.toDataURL()})`;let r=ht("du"),a=r.getContext("2d"),o=-1,l=[],c=matchMedia("(prefers-reduced-motion: reduce)").matches;return h=>{let f=Math.floor(h*11);if(f===o||c&&o>=0)return;o=f,s.style.backgroundPosition=`${Math.random()*t|0}px ${Math.random()*t|0}px`,r.width!==innerWidth||r.height!==innerHeight?(r.width=innerWidth,r.height=innerHeight):l.length&&a.clearRect(0,0,r.width,r.height);let u=Ue||tn.on;l=l.filter(d=>d.n-- >0),Math.random()<(u?.2:.07)&&l.push({n:Math.random()*2|0,x:Math.random(),y:Math.random(),r:.8+Math.random()*2.4,h:Math.random()<.28,a:Math.random()*6}),a.lineCap="round";for(let d of l){a.fillStyle=a.strokeStyle="rgba(255,246,226,.62)";let _=d.x*r.width,x=d.y*r.height;a.beginPath(),d.h?(a.lineWidth=1.3,a.moveTo(_,x),a.bezierCurveTo(_+Math.cos(d.a)*26,x+Math.sin(d.a)*26,_+Math.cos(d.a+1.2)*44,x+Math.sin(d.a+1.2)*38,_+Math.cos(d.a+.5)*68,x+Math.sin(d.a+.5)*60),a.stroke()):(a.ellipse(_,x,d.r,d.r*.7,d.a,0,7),a.fill())}}})(),qs=ht("bw").firstElementChild,an={o:null,l:[],i:0,t:-9,avg:.2,hot:!1};function Vv(n,t){let e=on==="room"?Ue&&!Hn&&_s().on?Ue:null:tn.on&&tn.i>=0?(qe?qe.s:Ze)[tn.i]:null,i=eo();if(e!==an.o&&(an.o=e,an.i=0,e)){let o=l=>(l||"").replace(/\(.*?\)/g,"").replace(/[^\p{L}\p{N}'’.&\- ]/gu," ").split(/\s+/).filter(Boolean);an.l=[...o(e.t),...o((e.a||"").split(/ featuring | with /)[0]),...e.y?[String(e.y)]:[],...e.country?o(e.country):/^No\. 1/.test(e.s||"")?["No. 1"]:[]]}an.avg+=(i-an.avg)*Math.min(1,t*1.6);let s=i>Math.max(.16,an.avg*1.12);if(e&&an.l.length&&(window.__bw&&window.__bw!==qs.textContent||s&&!an.hot&&n-an.t>.36||n-an.t>1.1)){qs.textContent=window.__bw||an.l[an.i++%an.l.length],an.t=n,qs.style.fontSize="100px";let o=vs()||document.body.classList.contains("cine"),l=innerWidth*(o?.94:.62),c=Math.min(l/(qs.offsetWidth||1)*100,innerHeight*.46);qs.style.fontSize=c+"px"}an.hot=i>an.avg*1.02;let r=n-an.t,a=e||r<.5?Math.min(1,r*14)*Math.max(0,1-Math.max(0,r-.3)/(e?.9:.3)):0;qs.style.opacity=(.2*a).toFixed(3),a>0&&(qs.style.transform=`translate(-50%,-50%) scale(${(1+.02*r-.16*Math.exp(-r*16)).toFixed(4)})`)}{let n=ht("tower"),t=null;n.onpointerdown=i=>{En||(t={y:i.clientY,g:xe,m:0},fn.moved=!1)},addEventListener("pointermove",i=>{t&&(t.m=Math.max(t.m,Math.abs(i.clientY-t.y)),t.m>7&&(fn.moved=!0,$e=null,xe=In(t.g+(i.clientY-t.y)/(vs()?46:74),-.3,ho()+.3),Ki=Math.round(xe)))});let e=()=>{if(!t)return;let i=t.m;t=null,i>7&&pi(Math.round(xe),.3)};addEventListener("pointerup",e),addEventListener("pointercancel",e)}var Zu=1,zu=0,Gu=0,af=()=>{ie.size(innerWidth,innerHeight,Math.min(devicePixelRatio,vs()?2:1.5)*Zu),$s.k=0,Js()};addEventListener("resize",af);ie.list(Pn());ie.onDeck.set({blank:1});nf();ef();xe=Ki=2;af();ie.cover(Ya({t:" ",a:""}),0);ie.ready();var Vp=performance.now(),Hp=2;(function n(){let t=performance.now(),e=Math.min(.05,(t-Vp)/1e3),i=t/1e3;if(Vp=t,window.__hd||(zu+=e,++Gu>50&&(zu/Gu>.025&&Zu>.62&&(Zu*=.85,af()),zu=Gu=0)),$e){let o=In((i-$e.s)/$e.d),l=o<.5?8*o**4:1-(-2*o+2)**4/2;xe=$e.a+($e.b-$e.a)*(Math.abs($e.b-$e.a)<4?1-(1-o)**3:l),o>=1&&(xe=$e.b,$e=null)}En&&on==="room"&&(xe=i*.22%Math.max(1,$p.length-6)+1);let s=Math.round(xe);s!==Hp&&(Hp=s,En||Ws($e&&Math.abs($e.b-$e.a)>20?.6:1));for(let o of zn.L)o(i)&&zn.L.delete(o);let r=Uu(e),a=_s();Ne.rate=Uc()?r:.5,Ue&&!Hn&&on==="room"&&(Ne.arm=ie.armA(1.43-.8*In(a.pos/a.len)),a.pos>=a.len-.06&&Uv()),Ne.level+=(eo()-Ne.level)*Math.min(1,e*9),ie.cur=xe,Js(),Cv(),Xu(e),zv(e),Dv(e),Gv(i),Vv(i,e),Ov(e),fn.frame(e,xe,Pn(),Ue,Ne.spin),Wn.frame(e,i),!fn.on||!fn.full?ie.frame(e,i):Ne.spin+=Ne.rate*e*3.4907,requestAnimationFrame(n)})();var Wp="",of=null,Hv=()=>{try{return!!window.__film||!!window.__hd||!!localStorage.inside}catch{return!0}},em=()=>{try{localStorage.inside="1"}catch{}};function lf(n,t="Play my song"){if(Hv())return n();of=n,ht("ge").textContent="",ht("gf").querySelector(".y").textContent=t,Wp&&(ht("gp").href=Wp,ht("gp").hidden=!1),ht("gate").hidden=!1,vs()||ht("gl2").focus()}var cf=()=>{ht("gate").hidden=!0,of=null};ht("gk").onclick=cf;ht("gate").onkeydown=n=>{n.stopPropagation(),n.key==="Escape"&&cf()};ht("gf").onsubmit=n=>{if(n.preventDefault(),!/^(https?:\/\/)?(www\.|mobile\.)?(x|twitter)\.com\/\w{1,20}\/status\/\d{5,25}([/?#].*)?$/i.test(ht("gl2").value.trim())){ht("ge").textContent="That is not a link to a post on X. It looks like x.com/name/status/123.",ht("gl2").focus();return}em(),kn();let t=of;cf(),t?.()};async function Wv(){let n=location.hash,t;if(/^#[bst]=/.test(n)&&em(),t=n.match(/^#b=(\d+)-(\d+)-(\d+)/)){let e=[+t[1],+t[2]-1,+t[3]];ht("by").value=e[0],ht("bm").value=e[1],ht("bd").value=e[2],Rn=e,Gn.life.L=oo(),Gn.life.L.length?Di("life",0):Rn=null}else if(t=n.match(/^#s=(\w+)\.(\d+)/))Gn[t[1]]&&t[1]!=="life"&&Di(t[1],+t[2]);else if(t=n.match(/^#t=(.+)/))try{let e=JSON.parse(kv(t[1]));qe={a:String(e.a||"").slice(0,18),b:String(e.b||"").slice(0,18),s:e.s.slice(0,5).map(s=>({id:+s,t:"",a:""}))},$c();let i=await Wu("lookup",{id:qe.s.map(s=>s.id).join()});for(let s of qe.s){let r=i.find(a=>a.trackId===s.id);r&&Object.assign(s,{t:r.trackName,a:r.artistName,src:r.previewUrl,url:r.trackViewUrl})}Hr()}catch{qe=null,ei("This tape is damaged.")}}Wv();window.__w3=1;window.__app={setStack:Yc,setAll:Qs,stack:fn,all:Wn,birthday:Kp,setBand:Di,play:co,stop:Wr,to:pi,cur:di,G:ie,Au:Fu,showTape:$c,playTape:Qp,stopTape:Wc,tape:Ze,dress:Ks,lists:Gn,life:oo,setBorn:n=>{Rn=n},pics:so,get pos(){return xe},get playing(){return Ue},get busy(){return Hn},st:Ne};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
