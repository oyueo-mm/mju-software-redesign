(()=>{var Wc=0,al=1,Jc=2;var Us=1,Yc=2,$i=3,ei=0,Te=1,nn=2,On=0,ts=1,Cn=2,ol=3,ll=4,Xc=5;var gi=100,Kc=101,qc=102,Zc=103,jc=104,$c=200,tA=201,eA=202,nA=203,cl=204,Al=205,iA=206,sA=207,rA=208,aA=209,oA=210,lA=211,cA=212,AA=213,hA=214,Gr=0,Vr=1,Hr=2,Oi=3,Wr=4,Jr=5,Yr=6,Xr=7,hl=0,uA=1,fA=2,En=0,Fs=1,Ls=2,Ns=3,Os=4,ks=5,Qs=6,zs=7;var ul=300,kn=301,ni=302,Gs=303,Vs=304,Kr=1e3,gn=1001,qr=1002,he=1003,Ma=1004;var fl=1005;var ke=1006,dA=1007;var xi=1008;var Ze=1009,dl=1010,pl=1011,es=1012,Sa=1013,hn=1014,Qe=1015,Be=1016,ya=1017,wa=1018,vi=1020,ml=35902,gl=35899,xl=1021,vl=1022,un=1023,_n=1026,bn=1027,Ca=1028,Ea=1029,ii=1030,ba=1031;var Ta=1033,Hs=33776,Ws=33777,Js=33778,Ys=33779,Ba=35840,Ia=35841,Ra=35842,Da=35843,Pa=36196,Ua=37492,Fa=37496,La=37488,Na=37489,Xs=37490,Oa=37491,ka=37808,Qa=37809,za=37810,Ga=37811,Va=37812,Ha=37813,Wa=37814,Ja=37815,Ya=37816,Xa=37817,Ka=37818,qa=37819,Za=37820,ja=37821,$a=36492,to=36494,eo=36495,no=36283,io=36284,Ks=36285,so=36286;var ms=2300,Zr=2301,Qr=2302,jo=2303,$o=2400,tl=2401,el=2402;var pA=3200;var _l=0,mA=1,Qn="",Xe="srgb",gs="srgb-linear",xs="linear",jt="srgb";var zr=7680;var gA=519,xA=512,vA=513,_A=514,Ml=515,MA=516,SA=517,Sl=518,yl=519,yA=35044,wl=35048;var Cl="300 es",en=2e3,vs=2001;function Ph(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Uh={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Uh.Float16Array=Float16Array);function Fh(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function _s(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function wA(){let i=_s("canvas");return i.style.display="block",i}var hc={},ki=null;function El(...i){let t="THREE."+i.shift();ki?ki("log",t,...i):console.log(t,...i)}function CA(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Lt(...i){i=CA(i);let t="THREE."+i.shift();if(ki)ki("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ft(...i){i=CA(i);let t="THREE."+i.shift();if(ki)ki("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function xn(...i){let t=i.join(" ");t in hc||(hc[t]=!0,Lt(...i))}function EA(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var bA={[Gr]:Gr,[Hr]:Yr,[Wr]:Wr,[Oi]:Jr,[Vr]:Vr,[Yr]:Hr,[Xr]:Xr,[Jr]:Oi},Mn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Pe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var To=Math.PI/180,jr=180/Math.PI;function qs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Pe[i&255]+Pe[i>>8&255]+Pe[i>>16&255]+Pe[i>>24&255]+"-"+Pe[t&255]+Pe[t>>8&255]+"-"+Pe[t>>16&15|64]+Pe[t>>24&255]+"-"+Pe[e&63|128]+Pe[e>>8&255]+"-"+Pe[e>>16&255]+Pe[e>>24&255]+Pe[n&255]+Pe[n>>8&255]+Pe[n>>16&255]+Pe[n>>24&255]).toLowerCase()}function qt(i,t,e){return Math.max(t,Math.min(e,i))}function Lh(i,t){return(i%t+t)%t}function Bo(i,t,e){return(1-e)*i+e*t}function ro(i){return Math.pow(2,Math.floor(Math.log2(i)))}function bl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Nh(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=bl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Oh(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=bl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Dl=class Dl{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Dl.prototype.isVector2=!0;var Dt=Dl,Sn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],A=n[s+2],f=n[s+3],h=r[a+0],g=r[a+1],m=r[a+2],_=r[a+3];if(f!==_||l!==h||c!==g||A!==m){let u=l*h+c*g+A*m+f*_;u<0&&(h=-h,g=-g,m=-m,_=-_,u=-u);let p=1-o;if(u<.9995){let y=Math.acos(u),B=Math.sin(y);p=Math.sin(p*y)/B,o=Math.sin(o*y)/B,l=l*p+h*o,c=c*p+g*o,A=A*p+m*o,f=f*p+_*o}else{l=l*p+h*o,c=c*p+g*o,A=A*p+m*o,f=f*p+_*o;let y=1/Math.sqrt(l*l+c*c+A*A+f*f);l*=y,c*=y,A*=y,f*=y}}t[e]=l,t[e+1]=c,t[e+2]=A,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],A=n[s+3],f=r[a],h=r[a+1],g=r[a+2],m=r[a+3];return t[e]=o*m+A*f+l*g-c*h,t[e+1]=l*m+A*h+c*f-o*g,t[e+2]=c*m+A*g+o*h-l*f,t[e+3]=A*m-o*f-l*h-c*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),A=o(s/2),f=o(r/2),h=l(n/2),g=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=h*A*f+c*g*m,this._y=c*g*f-h*A*m,this._z=c*A*m+h*g*f,this._w=c*A*f-h*g*m;break;case"YXZ":this._x=h*A*f+c*g*m,this._y=c*g*f-h*A*m,this._z=c*A*m-h*g*f,this._w=c*A*f+h*g*m;break;case"ZXY":this._x=h*A*f-c*g*m,this._y=c*g*f+h*A*m,this._z=c*A*m+h*g*f,this._w=c*A*f-h*g*m;break;case"ZYX":this._x=h*A*f-c*g*m,this._y=c*g*f+h*A*m,this._z=c*A*m-h*g*f,this._w=c*A*f+h*g*m;break;case"YZX":this._x=h*A*f+c*g*m,this._y=c*g*f+h*A*m,this._z=c*A*m-h*g*f,this._w=c*A*f-h*g*m;break;case"XZY":this._x=h*A*f-c*g*m,this._y=c*g*f-h*A*m,this._z=c*A*m+h*g*f,this._w=c*A*f+h*g*m;break;default:Lt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],A=e[6],f=e[10],h=n+o+f;if(h>0){let g=.5/Math.sqrt(h+1);this._w=.25/g,this._x=(A-l)*g,this._y=(r-c)*g,this._z=(a-s)*g}else if(n>o&&n>f){let g=2*Math.sqrt(1+n-o-f);this._w=(A-l)/g,this._x=.25*g,this._y=(s+a)/g,this._z=(r+c)/g}else if(o>f){let g=2*Math.sqrt(1+o-n-f);this._w=(r-c)/g,this._x=(s+a)/g,this._y=.25*g,this._z=(l+A)/g}else{let g=2*Math.sqrt(1+f-n-o);this._w=(a-s)/g,this._x=(r+c)/g,this._y=(l+A)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(qt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,A=e._w;return this._x=n*A+a*o+s*c-r*l,this._y=s*A+a*l+r*o-n*c,this._z=r*A+a*c+n*l-s*o,this._w=a*A-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),A=Math.sin(c);l=Math.sin(l*c)/A,e=Math.sin(e*c)/A,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Pl=class Pl{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(uc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(uc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),A=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*A,this.y=n+l*A+o*c-r*f,this.z=s+l*f+r*A-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this.z=qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this.z=qt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Io.copy(this).projectOnVector(t),this.sub(Io)}reflect(t){return this.sub(Io.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Pl.prototype.isVector3=!0;var z=Pl,Io=new z,uc=new Sn,Ul=class Ul{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let A=this.elements;return A[0]=t,A[1]=s,A[2]=o,A[3]=e,A[4]=r,A[5]=l,A[6]=n,A[7]=a,A[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],A=n[4],f=n[7],h=n[2],g=n[5],m=n[8],_=s[0],u=s[3],p=s[6],y=s[1],B=s[4],C=s[7],E=s[2],M=s[5],d=s[8];return r[0]=a*_+o*y+l*E,r[3]=a*u+o*B+l*M,r[6]=a*p+o*C+l*d,r[1]=c*_+A*y+f*E,r[4]=c*u+A*B+f*M,r[7]=c*p+A*C+f*d,r[2]=h*_+g*y+m*E,r[5]=h*u+g*B+m*M,r[8]=h*p+g*C+m*d,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],A=t[8];return e*a*A-e*o*c-n*r*A+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],A=t[8],f=A*a-o*c,h=o*l-A*r,g=c*r-a*l,m=e*f+n*h+s*g;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return t[0]=f*_,t[1]=(s*c-A*n)*_,t[2]=(o*n-s*a)*_,t[3]=h*_,t[4]=(A*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=g*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return xn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ro.makeScale(t,e)),this}rotate(t){return xn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ro.makeRotation(-t)),this}translate(t,e){return xn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ro.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Ul.prototype.isMatrix3=!0;var Qt=Ul,Ro=new Qt,fc=new Qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),dc=new Qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function kh(){let i={enabled:!0,workingColorSpace:gs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===jt&&(s.r=Fn(s.r),s.g=Fn(s.g),s.b=Fn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===jt&&(s.r=Ni(s.r),s.g=Ni(s.g),s.b=Ni(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Qn?xs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[gs]:{primaries:t,whitePoint:n,transfer:xs,toXYZ:fc,fromXYZ:dc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Xe},outputColorSpaceConfig:{drawingBufferColorSpace:Xe}},[Xe]:{primaries:t,whitePoint:n,transfer:jt,toXYZ:fc,fromXYZ:dc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Xe}}}),i}var Yt=kh();function Fn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ni(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var yi,$r=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{yi===void 0&&(yi=_s("canvas")),yi.width=t.width,yi.height=t.height;let s=yi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=yi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=_s("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Fn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Fn(e[n]/255)*255):e[n]=Fn(e[n]);return{data:e,width:t.width,height:t.height}}else return Lt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Qh=0,Qi=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Qh++}),this.uuid=qs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Do(s[a].image)):r.push(Do(s[a]))}else r=Do(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Do(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?$r.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Lt("Texture: Unable to serialize Texture."),{})}var zh=0,Po=new z,He=class i extends Mn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=gn,s=gn,r=ke,a=xi,o=un,l=Ze,c=i.DEFAULT_ANISOTROPY,A=Qn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zh++}),this.uuid=qs(),this.name="",this.source=new Qi(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Dt(0,0),this.repeat=new Dt(1,1),this.center=new Dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=A,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Po).x}get height(){return this.source.getSize(Po).y}get depth(){return this.source.getSize(Po).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Lt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Lt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ul)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Kr:t.x=t.x-Math.floor(t.x);break;case gn:t.x=t.x<0?0:1;break;case qr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Kr:t.y=t.y-Math.floor(t.y);break;case gn:t.y=t.y<0?0:1;break;case qr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};He.DEFAULT_IMAGE=null;He.DEFAULT_MAPPING=ul;He.DEFAULT_ANISOTROPY=1;var Fl=class Fl{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=qt(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],A=l[4],f=l[8],h=l[1],g=l[5],m=l[9],_=l[2],u=l[6],p=l[10];if(Math.abs(A-h)<.01&&Math.abs(f-_)<.01&&Math.abs(m-u)<.01){if(Math.abs(A+h)<.1&&Math.abs(f+_)<.1&&Math.abs(m+u)<.1&&Math.abs(c+g+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let B=(c+1)/2,C=(g+1)/2,E=(p+1)/2,M=(A+h)/4,d=(f+_)/4,S=(m+u)/4;return B>C&&B>E?B<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(B),s=M/n,r=d/n):C>E?C<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(C),n=M/s,r=S/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=d/r,s=S/r),this.set(n,s,r,e),this}let y=Math.sqrt((u-m)*(u-m)+(f-_)*(f-_)+(h-A)*(h-A));return Math.abs(y)<.001&&(y=1),this.x=(u-m)/y,this.y=(f-_)/y,this.z=(h-A)/y,this.w=Math.acos((c+g+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this.z=qt(this.z,t.z,e.z),this.w=qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this.z=qt(this.z,t,e),this.w=qt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Fl.prototype.isVector4=!0;var ne=Fl,ta=class extends Mn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ke,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ne(0,0,t,e),this.scissorTest=!1,this.viewport=new ne(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new He({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ke,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Qi(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Se=class extends ta{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ms=class extends He{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=he,this.minFilter=he,this.wrapR=gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ea=class extends He{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=he,this.minFilter=he,this.wrapR=gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var _a=class _a{constructor(t,e,n,s,r,a,o,l,c,A,f,h,g,m,_,u){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,A,f,h,g,m,_,u)}set(t,e,n,s,r,a,o,l,c,A,f,h,g,m,_,u){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=A,p[10]=f,p[14]=h,p[3]=g,p[7]=m,p[11]=_,p[15]=u,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new _a().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/wi.setFromMatrixColumn(t,0).length(),r=1/wi.setFromMatrixColumn(t,1).length(),a=1/wi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),A=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let h=a*A,g=a*f,m=o*A,_=o*f;e[0]=l*A,e[4]=-l*f,e[8]=c,e[1]=g+m*c,e[5]=h-_*c,e[9]=-o*l,e[2]=_-h*c,e[6]=m+g*c,e[10]=a*l}else if(t.order==="YXZ"){let h=l*A,g=l*f,m=c*A,_=c*f;e[0]=h+_*o,e[4]=m*o-g,e[8]=a*c,e[1]=a*f,e[5]=a*A,e[9]=-o,e[2]=g*o-m,e[6]=_+h*o,e[10]=a*l}else if(t.order==="ZXY"){let h=l*A,g=l*f,m=c*A,_=c*f;e[0]=h-_*o,e[4]=-a*f,e[8]=m+g*o,e[1]=g+m*o,e[5]=a*A,e[9]=_-h*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let h=a*A,g=a*f,m=o*A,_=o*f;e[0]=l*A,e[4]=m*c-g,e[8]=h*c+_,e[1]=l*f,e[5]=_*c+h,e[9]=g*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let h=a*l,g=a*c,m=o*l,_=o*c;e[0]=l*A,e[4]=_-h*f,e[8]=m*f+g,e[1]=f,e[5]=a*A,e[9]=-o*A,e[2]=-c*A,e[6]=g*f+m,e[10]=h-_*f}else if(t.order==="XZY"){let h=a*l,g=a*c,m=o*l,_=o*c;e[0]=l*A,e[4]=-f,e[8]=c*A,e[1]=h*f+_,e[5]=a*A,e[9]=g*f-m,e[2]=m*f-g,e[6]=o*A,e[10]=_*f+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Gh,t,Vh)}lookAt(t,e,n){let s=this.elements;return Je.subVectors(t,e),Je.lengthSq()===0&&(Je.z=1),Je.normalize(),Wn.crossVectors(n,Je),Wn.lengthSq()===0&&(Math.abs(n.z)===1?Je.x+=1e-4:Je.z+=1e-4,Je.normalize(),Wn.crossVectors(n,Je)),Wn.normalize(),Ar.crossVectors(Je,Wn),s[0]=Wn.x,s[4]=Ar.x,s[8]=Je.x,s[1]=Wn.y,s[5]=Ar.y,s[9]=Je.y,s[2]=Wn.z,s[6]=Ar.z,s[10]=Je.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],A=n[1],f=n[5],h=n[9],g=n[13],m=n[2],_=n[6],u=n[10],p=n[14],y=n[3],B=n[7],C=n[11],E=n[15],M=s[0],d=s[4],S=s[8],U=s[12],T=s[1],F=s[5],H=s[9],D=s[13],R=s[2],Q=s[6],Y=s[10],G=s[14],tt=s[3],N=s[7],$=s[11],W=s[15];return r[0]=a*M+o*T+l*R+c*tt,r[4]=a*d+o*F+l*Q+c*N,r[8]=a*S+o*H+l*Y+c*$,r[12]=a*U+o*D+l*G+c*W,r[1]=A*M+f*T+h*R+g*tt,r[5]=A*d+f*F+h*Q+g*N,r[9]=A*S+f*H+h*Y+g*$,r[13]=A*U+f*D+h*G+g*W,r[2]=m*M+_*T+u*R+p*tt,r[6]=m*d+_*F+u*Q+p*N,r[10]=m*S+_*H+u*Y+p*$,r[14]=m*U+_*D+u*G+p*W,r[3]=y*M+B*T+C*R+E*tt,r[7]=y*d+B*F+C*Q+E*N,r[11]=y*S+B*H+C*Y+E*$,r[15]=y*U+B*D+C*G+E*W,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],A=t[2],f=t[6],h=t[10],g=t[14],m=t[3],_=t[7],u=t[11],p=t[15],y=l*g-c*h,B=o*g-c*f,C=o*h-l*f,E=a*g-c*A,M=a*h-l*A,d=a*f-o*A;return e*(_*y-u*B+p*C)-n*(m*y-u*E+p*M)+s*(m*B-_*E+p*d)-r*(m*C-_*M+u*d)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],A=t[10];return e*(a*A-o*c)-n*(r*A-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],A=t[8],f=t[9],h=t[10],g=t[11],m=t[12],_=t[13],u=t[14],p=t[15],y=e*o-n*a,B=e*l-s*a,C=e*c-r*a,E=n*l-s*o,M=n*c-r*o,d=s*c-r*l,S=A*_-f*m,U=A*u-h*m,T=A*p-g*m,F=f*u-h*_,H=f*p-g*_,D=h*p-g*u,R=y*D-B*H+C*F+E*T-M*U+d*S;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Q=1/R;return t[0]=(o*D-l*H+c*F)*Q,t[1]=(s*H-n*D-r*F)*Q,t[2]=(_*d-u*M+p*E)*Q,t[3]=(h*M-f*d-g*E)*Q,t[4]=(l*T-a*D-c*U)*Q,t[5]=(e*D-s*T+r*U)*Q,t[6]=(u*C-m*d-p*B)*Q,t[7]=(A*d-h*C+g*B)*Q,t[8]=(a*H-o*T+c*S)*Q,t[9]=(n*T-e*H-r*S)*Q,t[10]=(m*M-_*C+p*y)*Q,t[11]=(f*C-A*M-g*y)*Q,t[12]=(o*U-a*F-l*S)*Q,t[13]=(e*F-n*U+s*S)*Q,t[14]=(_*B-m*E-u*y)*Q,t[15]=(A*E-f*B+h*y)*Q,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,A=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,A*o+n,A*l-s*a,0,c*l-s*o,A*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,A=a+a,f=o+o,h=r*c,g=r*A,m=r*f,_=a*A,u=a*f,p=o*f,y=l*c,B=l*A,C=l*f,E=n.x,M=n.y,d=n.z;return s[0]=(1-(_+p))*E,s[1]=(g+C)*E,s[2]=(m-B)*E,s[3]=0,s[4]=(g-C)*M,s[5]=(1-(h+p))*M,s[6]=(u+y)*M,s[7]=0,s[8]=(m+B)*d,s[9]=(u-y)*d,s[10]=(1-(h+_))*d,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=wi.set(s[0],s[1],s[2]).length(),o=wi.set(s[4],s[5],s[6]).length(),l=wi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),on.copy(this);let c=1/a,A=1/o,f=1/l;return on.elements[0]*=c,on.elements[1]*=c,on.elements[2]*=c,on.elements[4]*=A,on.elements[5]*=A,on.elements[6]*=A,on.elements[8]*=f,on.elements[9]*=f,on.elements[10]*=f,e.setFromRotationMatrix(on),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=en,l=!1){let c=this.elements,A=2*r/(e-t),f=2*r/(n-s),h=(e+t)/(e-t),g=(n+s)/(n-s),m,_;if(l)m=r/(a-r),_=a*r/(a-r);else if(o===en)m=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===vs)m=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=A,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=g,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=en,l=!1){let c=this.elements,A=2/(e-t),f=2/(n-s),h=-(e+t)/(e-t),g=-(n+s)/(n-s),m,_;if(l)m=1/(a-r),_=a/(a-r);else if(o===en)m=-2/(a-r),_=-(a+r)/(a-r);else if(o===vs)m=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=A,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=g,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};_a.prototype.isMatrix4=!0;var ee=_a,wi=new z,on=new ee,Gh=new z(0,0,0),Vh=new z(1,1,1),Wn=new z,Ar=new z,Je=new z,pc=new ee,mc=new Sn,Kn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],A=s[9],f=s[2],h=s[6],g=s[10];switch(e){case"XYZ":this._y=Math.asin(qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-A,g),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-qt(A,-1,1)),Math.abs(A)<.9999999?(this._y=Math.atan2(o,g),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,g),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-qt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,g),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(qt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-A,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,g));break;case"XZY":this._z=Math.asin(-qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-A,g),this._y=0);break;default:Lt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return pc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(pc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return mc.setFromEuler(this),this.setFromQuaternion(mc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Kn.DEFAULT_ORDER="XYZ";var zi=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Hh=0,gc=new z,Ci=new Sn,In=new ee,hr=new z,cs=new z,Wh=new z,Jh=new Sn,xc=new z(1,0,0),vc=new z(0,1,0),_c=new z(0,0,1),Mc={type:"added"},Yh={type:"removed"},Ei={type:"childadded",child:null},Uo={type:"childremoved",child:null},Fo=!0,Lo=!0,We=class i extends Mn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hh++}),this.uuid=qs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new z,e=new Kn,n=new Sn,s=new z(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ee},normalMatrix:{value:new Qt}}),this.matrix=new ee,this.matrixWorld=new ee,this.matrixAutoUpdate=Fo,this.matrixWorldAutoUpdate=Lo,this.matrixWorldNeedsUpdate=!1,this.layers=new zi,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ci.setFromAxisAngle(t,e),this.quaternion.multiply(Ci),this}rotateOnWorldAxis(t,e){return Ci.setFromAxisAngle(t,e),this.quaternion.premultiply(Ci),this}rotateX(t){return this.rotateOnAxis(xc,t)}rotateY(t){return this.rotateOnAxis(vc,t)}rotateZ(t){return this.rotateOnAxis(_c,t)}translateOnAxis(t,e){return gc.copy(t).applyQuaternion(this.quaternion),this.position.add(gc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(xc,t)}translateY(t){return this.translateOnAxis(vc,t)}translateZ(t){return this.translateOnAxis(_c,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(In.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?hr.copy(t):hr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),cs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?In.lookAt(cs,hr,this.up):In.lookAt(hr,cs,this.up),this.quaternion.setFromRotationMatrix(In),s&&(In.extractRotation(s.matrixWorld),Ci.setFromRotationMatrix(In),this.quaternion.premultiply(Ci.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ft("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Mc),Ei.child=t,this.dispatchEvent(Ei),Ei.child=null):Ft("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Yh),Uo.child=t,this.dispatchEvent(Uo),Uo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),In.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),In.multiply(t.parent.matrixWorld)),t.applyMatrix4(In),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Mc),Ei.child=t,this.dispatchEvent(Ei),Ei.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cs,t,Wh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cs,Jh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,A=l.length;c<A;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),A=a(t.images),f=a(t.shapes),h=a(t.skeletons),g=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),A.length>0&&(n.images=A),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),g.length>0&&(n.animations=g),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let A=o[c];delete A.metadata,l.push(A)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return xn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Fo}static set DEFAULT_MATRIX_AUTO_UPDATE(t){xn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Fo=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return xn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Lo}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){xn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Lo=t}};We.DEFAULT_UP=new z(0,1,0);var vn=class extends We{constructor(){super(),this.isGroup=!0,this.type="Group"}},Xh={type:"move"},Gi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let u=e.getJointPose(_,n),p=this._getHandJoint(c,_);u!==null&&(p.matrix.fromArray(u.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=u.radius),p.visible=u!==null}let A=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=A.position.distanceTo(f.position),g=.02,m=.005;c.inputState.pinching&&h>g+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=g-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Xh)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new vn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},TA={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ln={h:0,s:0,l:0},ci={h:0,s:0,l:0};function No(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var It=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Xe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Yt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Yt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Yt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Yt.workingColorSpace){if(t=Lh(t,1),e=qt(e,0,1),n=qt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=No(a,r,t+1/3),this.g=No(a,r,t),this.b=No(a,r,t-1/3)}return Yt.colorSpaceToWorking(this,s),this}setStyle(t,e=Xe){function n(r){r!==void 0&&parseFloat(r)<1&&Lt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Lt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Lt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Xe){let n=TA[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Lt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Fn(t.r),this.g=Fn(t.g),this.b=Fn(t.b),this}copyLinearToSRGB(t){return this.r=Ni(t.r),this.g=Ni(t.g),this.b=Ni(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Xe){return Yt.workingToColorSpace(Ue.copy(this),t),Math.round(qt(Ue.r*255,0,255))*65536+Math.round(qt(Ue.g*255,0,255))*256+Math.round(qt(Ue.b*255,0,255))}getHexString(t=Xe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Yt.workingColorSpace){Yt.workingToColorSpace(Ue.copy(this),e);let n=Ue.r,s=Ue.g,r=Ue.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,A=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=A<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=A,t}getRGB(t,e=Yt.workingColorSpace){return Yt.workingToColorSpace(Ue.copy(this),e),t.r=Ue.r,t.g=Ue.g,t.b=Ue.b,t}getStyle(t=Xe){Yt.workingToColorSpace(Ue.copy(this),t);let e=Ue.r,n=Ue.g,s=Ue.b;return t!==Xe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ln),this.setHSL(ln.h+t,ln.s+e,ln.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ln),t.getHSL(ci),ln.s===0&&(ln.h=ci.h),ci.s===0&&(ci.h=ln.h);let n=Bo(ln.h,ci.h,e),s=Bo(ln.s,ci.s,e),r=Bo(ln.l,ci.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ue=new It;It.NAMES=TA;var Ss=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new It(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Vi=class extends We{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Kn,this.environmentIntensity=1,this.environmentRotation=new Kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},cn=new z,Rn=new z,Oo=new z,Dn=new z,bi=new z,Ti=new z,Sc=new z,ko=new z,Qo=new z,zo=new z,Go=new ne,Vo=new ne,Ho=new ne,ys=class i{constructor(t=new z,e=new z,n=new z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),cn.subVectors(t,e),s.cross(cn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){cn.subVectors(s,e),Rn.subVectors(n,e),Oo.subVectors(t,e);let a=cn.dot(cn),o=cn.dot(Rn),l=cn.dot(Oo),c=Rn.dot(Rn),A=Rn.dot(Oo),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let h=1/f,g=(c*l-o*A)*h,m=(a*A-o*l)*h;return r.set(1-g-m,m,g)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Dn)===null?!1:Dn.x>=0&&Dn.y>=0&&Dn.x+Dn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Dn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Dn.x),l.addScaledVector(a,Dn.y),l.addScaledVector(o,Dn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Go.setScalar(0),Vo.setScalar(0),Ho.setScalar(0),Go.fromBufferAttribute(t,e),Vo.fromBufferAttribute(t,n),Ho.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Go,r.x),a.addScaledVector(Vo,r.y),a.addScaledVector(Ho,r.z),a}static isFrontFacing(t,e,n,s){return cn.subVectors(n,e),Rn.subVectors(t,e),cn.cross(Rn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return cn.subVectors(this.c,this.b),Rn.subVectors(this.a,this.b),cn.cross(Rn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;bi.subVectors(s,n),Ti.subVectors(r,n),ko.subVectors(t,n);let l=bi.dot(ko),c=Ti.dot(ko);if(l<=0&&c<=0)return e.copy(n);Qo.subVectors(t,s);let A=bi.dot(Qo),f=Ti.dot(Qo);if(A>=0&&f<=A)return e.copy(s);let h=l*f-A*c;if(h<=0&&l>=0&&A<=0&&l-A>0)return a=l/(l-A),e.copy(n).addScaledVector(bi,a);zo.subVectors(t,r);let g=bi.dot(zo),m=Ti.dot(zo);if(m>=0&&g<=m)return e.copy(r);let _=g*c-l*m;if(_<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(Ti,o);let u=A*m-g*f;if(u<=0&&f-A>=0&&g-m>=0)return Sc.subVectors(r,s),o=(f-A)/(f-A+(g-m)),e.copy(s).addScaledVector(Sc,o);let p=1/(u+_+h);return a=_*p,o=h*p,e.copy(n).addScaledVector(bi,a).addScaledVector(Ti,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},yn=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(An.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(An.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=An.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,An):An.fromBufferAttribute(r,a),An.applyMatrix4(t.matrixWorld),this.expandByPoint(An);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ur.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ur.copy(n.boundingBox)),ur.applyMatrix4(t.matrixWorld),this.union(ur)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,An),An.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(As),fr.subVectors(this.max,As),Bi.subVectors(t.a,As),Ii.subVectors(t.b,As),Ri.subVectors(t.c,As),!Wo(Kh,Bi,Ii,Ri,fr)))return!1;Jn.subVectors(Ii,Bi),Yn.subVectors(Ri,Ii),Ai.subVectors(Bi,Ri);let e=[0,-Jn.z,Jn.y,0,-Yn.z,Yn.y,0,-Ai.z,Ai.y,Jn.z,0,-Jn.x,Yn.z,0,-Yn.x,Ai.z,0,-Ai.x,-Jn.y,Jn.x,0,-Yn.y,Yn.x,0,-Ai.y,Ai.x,0];return Wo(e,Bi,Ii,Ri,fr)?(dr.crossVectors(Jn,Yn),e=[dr.x,dr.y,dr.z],Wo(e,Bi,Ii,Ri,fr)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,An).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(An).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Pn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Pn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Pn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Pn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Pn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Pn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Pn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Pn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Pn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Pn=[new z,new z,new z,new z,new z,new z,new z,new z],An=new z,ur=new yn,Bi=new z,Ii=new z,Ri=new z,Jn=new z,Yn=new z,Ai=new z,As=new z,fr=new z,dr=new z,hi=new z,Kh=[1,0,0,0,1,0,0,0,1];function Wo(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){hi.fromArray(i,r);let o=s.x*Math.abs(hi.x)+s.y*Math.abs(hi.y)+s.z*Math.abs(hi.z),l=t.dot(hi),c=e.dot(hi),A=n.dot(hi);if(Math.max(-Math.max(l,c,A),Math.min(l,c,A))>o)return!1}return!0}var xe=new z,pr=new Dt,qh=0,Ee=class extends Mn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:qh++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=yA,this.updateRanges=[],this.gpuType=Qe,this.version=0,this._normalizationScale=t!==void 0?bl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)pr.fromBufferAttribute(this,e),pr.applyMatrix3(t),this.setXY(e,pr.x,pr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)xe.fromBufferAttribute(this,e),xe.applyMatrix3(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)xe.fromBufferAttribute(this,e),xe.applyMatrix4(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)xe.fromBufferAttribute(this,e),xe.applyNormalMatrix(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)xe.fromBufferAttribute(this,e),xe.transformDirection(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Nh(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Oh(t,this.array)}};var Hi=class extends Ee{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Wi=class extends Ee{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var oe=class extends Ee{constructor(t,e,n){super(new Float32Array(t),e,n)}},Zh=new yn,hs=new z,Jo=new z,wn=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Zh.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;hs.subVectors(t,this.center);let e=hs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(hs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Jo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(hs.copy(t.center).add(Jo)),this.expandByPoint(hs.copy(t.center).sub(Jo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},jh=0,tn=new ee,Yo=new We,Di=new z,Ye=new yn,us=new yn,pn=new z,mr=new z,gr=new z,ve=class i extends Mn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jh++}),this.uuid=qs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ph(t)?Wi:Hi)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return tn.makeRotationFromQuaternion(t),this.applyMatrix4(tn),this}rotateX(t){return tn.makeRotationX(t),this.applyMatrix4(tn),this}rotateY(t){return tn.makeRotationY(t),this.applyMatrix4(tn),this}rotateZ(t){return tn.makeRotationZ(t),this.applyMatrix4(tn),this}translate(t,e,n){return tn.makeTranslation(t,e,n),this.applyMatrix4(tn),this}scale(t,e,n){return tn.makeScale(t,e,n),this.applyMatrix4(tn),this}lookAt(t){return Yo.lookAt(t),Yo.updateMatrix(),this.applyMatrix4(Yo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Di).negate(),this.translate(Di.x,Di.y,Di.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new oe(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Lt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ft("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ye.setFromBufferAttribute(r),this.morphTargetsRelative?(mr.addVectors(this.boundingBox.min,Ye.min),gr.addVectors(this.boundingBox.max,Ye.max),this.boundingBox.expandByPoint(mr),this.boundingBox.expandByPoint(gr)):(this.boundingBox.expandByPoint(Ye.min),this.boundingBox.expandByPoint(Ye.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ft('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ft("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let n=this.boundingSphere.center;if(Ye.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];us.setFromBufferAttribute(o),this.morphTargetsRelative?(mr.addVectors(Ye.min,us.min),gr.addVectors(Ye.max,us.max),Ye.expandByPoint(mr),Ye.expandByPoint(gr)):(Ye.expandByPoint(us.min),Ye.expandByPoint(us.max))}Ye.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)pn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(pn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,A=o.count;c<A;c++)pn.fromBufferAttribute(o,c),l&&(Di.fromBufferAttribute(t,c),pn.add(Di)),s=Math.max(s,n.distanceToSquared(pn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ft('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ft("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ee(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let U=0;U<n.count;U++)o[U]=new z,l[U]=new z;let A=new z,f=new z,h=new z,g=new Dt,m=new Dt,_=new Dt,u=new z,p=new z;function y(U,T,F){c[U]=c[T]=c[F]=1,A.fromBufferAttribute(n,U),f.fromBufferAttribute(n,T),h.fromBufferAttribute(n,F),g.fromBufferAttribute(r,U),m.fromBufferAttribute(r,T),_.fromBufferAttribute(r,F),f.sub(A),h.sub(A),m.sub(g),_.sub(g);let H=1/(m.x*_.y-_.x*m.y);isFinite(H)&&(u.copy(f).multiplyScalar(_.y).addScaledVector(h,-m.y).multiplyScalar(H),p.copy(h).multiplyScalar(m.x).addScaledVector(f,-_.x).multiplyScalar(H),o[U].add(u),o[T].add(u),o[F].add(u),l[U].add(p),l[T].add(p),l[F].add(p))}let B=this.groups;B.length===0&&(B=[{start:0,count:t.count}]);for(let U=0,T=B.length;U<T;++U){let F=B[U],H=F.start,D=F.count;for(let R=H,Q=Math.min(t.count,H+D);R<Q;R+=3)y(t.getX(R+0),t.getX(R+1),t.getX(R+2))}let C=new z,E=new z,M=new z,d=new z;function S(U){M.fromBufferAttribute(s,U),d.copy(M);let T=o[U];C.copy(T),C.sub(M.multiplyScalar(M.dot(T))).normalize(),C.lengthSq()===0&&(Math.abs(d.x)<.9?C.set(1,0,0):C.set(0,1,0),C.crossVectors(d,C).normalize()),E.crossVectors(d,T);let H=E.dot(l[U])<0?-1:1;a.setXYZW(U,C.x,C.y,C.z,H)}for(let U=0,T=n.count;U<T;++U)c[U]&&S(U);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ee(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,g=n.count;h<g;h++)n.setXYZ(h,0,0,0);let s=new z,r=new z,a=new z,o=new z,l=new z,c=new z,A=new z,f=new z;if(t)for(let h=0,g=t.count;h<g;h+=3){let m=t.getX(h+0),_=t.getX(h+1),u=t.getX(h+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,u),A.subVectors(a,r),f.subVectors(s,r),A.cross(f),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,u),o.add(A),l.add(A),c.add(A),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(u,c.x,c.y,c.z)}else for(let h=0,g=e.count;h<g;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),A.subVectors(a,r),f.subVectors(s,r),A.cross(f),n.setXYZ(h+0,A.x,A.y,A.z),n.setXYZ(h+1,A.x,A.y,A.z),n.setXYZ(h+2,A.x,A.y,A.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)pn.fromBufferAttribute(t,e),pn.normalize(),t.setXYZ(e,pn.x,pn.y,pn.z)}toNonIndexed(){function t(o,l){let c=o.array,A=o.itemSize,f=o.normalized,h=new c.constructor(l.length*A),g=0,m=0;for(let _=0,u=l.length;_<u;_++){o.isInterleavedBufferAttribute?g=l[_]*o.data.stride+o.offset:g=l[_]*A;for(let p=0;p<A;p++)h[m++]=c[g++]}return new Ee(h,A,f)}if(this.index===null)return Lt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let A=0,f=c.length;A<f;A++){let h=c[A],g=t(h,n);l.push(g)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],A=[];for(let f=0,h=c.length;f<h;f++){let g=c[f];A.push(g.toJSON(t.data))}A.length>0&&(s[l]=A,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let A=s[c];this.setAttribute(c,A.clone(e))}let r=t.morphAttributes;for(let c in r){let A=[],f=r[c];for(let h=0,g=f.length;h<g;h++)A.push(f[h].clone(e));this.morphAttributes[c]=A}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,A=a.length;c<A;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Xo=new z,$h=new z,tu=new Qt,Ke=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Xo.subVectors(n,e).cross($h.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Xo),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||tu.getNormalMatrix(t),s=this.coplanarPoint(Xo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},eu=0,Ln=class extends Mn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:eu++}),this.uuid=qs(),this.name="",this.type="Material",this.blending=ts,this.side=ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=cl,this.blendDst=Al,this.blendEquation=gi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new It(0,0,0),this.blendAlpha=0,this.depthFunc=Oi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gA,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zr,this.stencilZFail=zr,this.stencilZPass=zr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Lt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Lt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new It().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Ke().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Dt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Dt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Un=new z,Ko=new z,xr=new z,vr=new z,di=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Un)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Un.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Un.copy(this.origin).addScaledVector(this.direction,e),Un.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ko.copy(t).add(e).multiplyScalar(.5),xr.copy(e).sub(t).normalize(),vr.copy(this.origin).sub(Ko);let r=t.distanceTo(e)*.5,a=-this.direction.dot(xr),o=vr.dot(this.direction),l=-vr.dot(xr),c=vr.lengthSq(),A=Math.abs(1-a*a),f,h,g,m;if(A>0)if(f=a*l-o,h=a*o-l,m=r*A,f>=0)if(h>=-m)if(h<=m){let _=1/A;f*=_,h*=_,g=f*(f+a*h+2*o)+h*(a*f+h+2*l)+c}else h=r,f=Math.max(0,-(a*h+o)),g=-f*f+h*(h+2*l)+c;else h=-r,f=Math.max(0,-(a*h+o)),g=-f*f+h*(h+2*l)+c;else h<=-m?(f=Math.max(0,-(-a*r+o)),h=f>0?-r:Math.min(Math.max(-r,-l),r),g=-f*f+h*(h+2*l)+c):h<=m?(f=0,h=Math.min(Math.max(-r,-l),r),g=h*(h+2*l)+c):(f=Math.max(0,-(a*r+o)),h=f>0?r:Math.min(Math.max(-r,-l),r),g=-f*f+h*(h+2*l)+c);else h=a>0?-r:r,f=Math.max(0,-(a*h+o)),g=-f*f+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Ko).addScaledVector(xr,h),g}intersectSphere(t,e){if(t.radius<0)return null;Un.subVectors(t.center,this.origin);let n=Un.dot(this.direction),s=Un.dot(Un)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,A=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),A>=0?(r=(t.min.y-h.y)*A,a=(t.max.y-h.y)*A):(r=(t.max.y-h.y)*A,a=(t.min.y-h.y)*A),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-h.z)*f,l=(t.max.z-h.z)*f):(o=(t.max.z-h.z)*f,l=(t.min.z-h.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Un)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,A=o.z,f=t.x-a.x,h=t.y-a.y,g=t.z-a.z,m=e.x-a.x,_=e.y-a.y,u=e.z-a.z,p=n.x-a.x,y=n.y-a.y,B=n.z-a.z,C=Math.abs(l),E=Math.abs(c),M=Math.abs(A),d,S,U,T,F,H,D,R,Q,Y,G,tt;if(C>=E&&C>=M?(U=l,H=f,Q=m,tt=p,l>=0?(d=c,S=A,T=h,F=g,D=_,R=u,Y=y,G=B):(d=A,S=c,T=g,F=h,D=u,R=_,Y=B,G=y)):E>=M?(U=c,H=h,Q=_,tt=y,c>=0?(d=A,S=l,T=g,F=f,D=u,R=m,Y=B,G=p):(d=l,S=A,T=f,F=g,D=m,R=u,Y=p,G=B)):(U=A,H=g,Q=u,tt=B,A>=0?(d=l,S=c,T=f,F=h,D=m,R=_,Y=p,G=y):(d=c,S=l,T=h,F=f,D=_,R=m,Y=y,G=p)),U===0)return null;let N=d/U,$=S/U,W=1/U,it=T-N*H,Z=F-$*H,L=D-N*Q,X=R-$*Q,ot=Y-N*tt,gt=G-$*tt,nt=ot*X-gt*L,Bt=it*gt-Z*ot,Xt=L*Z-X*it;if(s){if(nt<0||Bt<0||Xt<0)return null}else if((nt<0||Bt<0||Xt<0)&&(nt>0||Bt>0||Xt>0))return null;let yt=nt+Bt+Xt;if(yt===0)return null;let Pt=W*(nt*H+Bt*Q+Xt*tt);return(yt>0?Pt<0:Pt>0)?null:this.at(Pt/yt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},qn=class extends Ln{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.combine=hl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},yc=new ee,ui=new di,_r=new wn,wc=new z,Mr=new z,Sr=new z,yr=new z,Cc=new z,Ec=new z,bc=new z,wr=new Dt,Cr=new Dt,Er=new Dt,qo=new ne,br=new ne,Tc=new z,Tr=new z,be=class extends We{constructor(t=new ve,e=new qn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){br.setScalar(0);for(let c=0,A=a.length;c<A;c++){let f=l[c];f!==0&&(qo.fromBufferAttribute(a[c],e),o?br.addScaledVector(qo,f):br.addScaledVector(qo.sub(n),f))}n.add(br)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),_r.copy(n.boundingSphere),_r.applyMatrix4(r),ui.copy(t.ray).recast(t.near),!(_r.containsPoint(ui.origin)===!1&&(ui.intersectSphere(_r,wc)===null||ui.origin.distanceToSquared(wc)>(t.far-t.near)**2))&&(yc.copy(r).invert(),ui.copy(t.ray).applyMatrix4(yc),!(n.boundingBox!==null&&ui.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ui)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,A=r.attributes.uv1,f=r.attributes.normal,h=r.groups,g=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,_=h.length;m<_;m++){let u=h[m],p=a[u.materialIndex],y=Math.max(u.start,g.start),B=Math.min(o.count,Math.min(u.start+u.count,g.start+g.count));for(let C=y,E=B;C<E;C+=3){let M=o.getX(C),d=o.getX(C+1),S=o.getX(C+2);s=Br(this,p,t,n,c,A,f,M,d,S),s&&(s.faceIndex=Math.floor(C/3),s.face.materialIndex=u.materialIndex,e.push(s))}}else{let m=Math.max(0,g.start),_=Math.min(o.count,g.start+g.count);for(let u=m,p=_;u<p;u+=3){let y=o.getX(u),B=o.getX(u+1),C=o.getX(u+2);s=Br(this,a,t,n,c,A,f,y,B,C),s&&(s.faceIndex=Math.floor(u/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,_=h.length;m<_;m++){let u=h[m],p=a[u.materialIndex],y=Math.max(u.start,g.start),B=Math.min(l.count,Math.min(u.start+u.count,g.start+g.count));for(let C=y,E=B;C<E;C+=3){let M=C,d=C+1,S=C+2;s=Br(this,p,t,n,c,A,f,M,d,S),s&&(s.faceIndex=Math.floor(C/3),s.face.materialIndex=u.materialIndex,e.push(s))}}else{let m=Math.max(0,g.start),_=Math.min(l.count,g.start+g.count);for(let u=m,p=_;u<p;u+=3){let y=u,B=u+1,C=u+2;s=Br(this,a,t,n,c,A,f,y,B,C),s&&(s.faceIndex=Math.floor(u/3),e.push(s))}}}};function nu(i,t,e,n,s,r,a,o){let l;if(t.side===Te?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===ei,o),l===null)return null;Tr.copy(o),Tr.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Tr);return c<e.near||c>e.far?null:{distance:c,point:Tr.clone(),object:i}}function Br(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Mr),i.getVertexAttribute("position",l,Sr),i.getVertexAttribute("position",c,yr);let A=nu(i,t,e,n,Mr,Sr,yr,Tc);if(A){let f=new z;ys.getBarycoord(Tc,Mr,Sr,yr,f),s&&(i.getVertexAttribute("uv",o,wr),i.getVertexAttribute("uv",l,Cr),i.getVertexAttribute("uv",c,Er),A.uv=new Dt().addScaledVector(wr,f.x).addScaledVector(Cr,f.y).addScaledVector(Er,f.z)),r&&(i.getVertexAttribute("uv1",o,wr),i.getVertexAttribute("uv1",l,Cr),i.getVertexAttribute("uv1",c,Er),A.uv1=new Dt().addScaledVector(wr,f.x).addScaledVector(Cr,f.y).addScaledVector(Er,f.z)),a&&(i.getVertexAttribute("normal",o,Cc),i.getVertexAttribute("normal",l,Ec),i.getVertexAttribute("normal",c,bc),A.normal=new z().addScaledVector(Cc,f.x).addScaledVector(Ec,f.y).addScaledVector(bc,f.z),A.normal.dot(n.direction)>0&&A.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new z,materialIndex:0};ys.getNormal(Mr,Sr,yr,h.normal),A.face=h,A.barycoord=f}return A}var ws=class extends He{constructor(t=null,e=1,n=1,s,r,a,o,l,c=he,A=he,f,h){super(null,a,o,l,c,A,s,r,f,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ji=class extends Ee{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Pi=new ee,Bc=new ee,Ir=[],Ic=new yn,iu=new ee,fs=new be,ds=new wn,Cs=class extends be{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ji(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,iu)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new yn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Pi),Ic.copy(t.boundingBox).applyMatrix4(Pi),this.boundingBox.union(Ic)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new wn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Pi),ds.copy(t.boundingSphere).applyMatrix4(Pi),this.boundingSphere.union(ds)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(fs.geometry=this.geometry,fs.material=this.material,fs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ds.copy(this.boundingSphere),ds.applyMatrix4(n),t.ray.intersectsSphere(ds)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Pi),Bc.multiplyMatrices(n,Pi),fs.matrixWorld=Bc,fs.raycast(t,Ir);for(let a=0,o=Ir.length;a<o;a++){let l=Ir[a];l.instanceId=r,l.object=this,e.push(l)}Ir.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ji(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ws(new Float32Array(s*this.count),s,this.count,Ca,Qe));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},fi=new wn,su=new Dt(.5,.5),Rr=new z,pi=class{constructor(t=new Ke,e=new Ke,n=new Ke,s=new Ke,r=new Ke,a=new Ke){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=en,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],A=r[4],f=r[5],h=r[6],g=r[7],m=r[8],_=r[9],u=r[10],p=r[11],y=r[12],B=r[13],C=r[14],E=r[15];if(s[0].setComponents(c-a,g-A,p-m,E-y).normalize(),s[1].setComponents(c+a,g+A,p+m,E+y).normalize(),s[2].setComponents(c+o,g+f,p+_,E+B).normalize(),s[3].setComponents(c-o,g-f,p-_,E-B).normalize(),n)s[4].setComponents(l,h,u,C).normalize(),s[5].setComponents(c-l,g-h,p-u,E-C).normalize();else if(s[4].setComponents(c-l,g-h,p-u,E-C).normalize(),e===en)s[5].setComponents(c+l,g+h,p+u,E+C).normalize();else if(e===vs)s[5].setComponents(l,h,u,C).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),fi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),fi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(fi)}intersectsSprite(t){fi.center.set(0,0,0);let e=su.distanceTo(t.center);return fi.radius=.7071067811865476+e,fi.applyMatrix4(t.matrixWorld),this.intersectsSphere(fi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Rr.x=s.normal.x>0?t.max.x:t.min.x,Rr.y=s.normal.y>0?t.max.y:t.min.y,Rr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Rr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Rc=new ee,na=class i{constructor(){this.coordinateSystem=en,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Rc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new pi),n[s].setFromProjectionMatrix(Rc,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new pi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Yi=class extends Ln{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new It(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ia=new z,sa=new z,Dc=new ee,ps=new di,Dr=new wn,Zo=new z,Pc=new z,ra=class extends We{constructor(t=new ve,e=new Yi){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)ia.fromBufferAttribute(e,s-1),sa.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=ia.distanceTo(sa);t.setAttribute("lineDistance",new oe(n,1))}else Lt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Dr.copy(n.boundingSphere),Dr.applyMatrix4(s),Dr.radius+=r,t.ray.intersectsSphere(Dr)===!1)return;Dc.copy(s).invert(),ps.copy(t.ray).applyMatrix4(Dc);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,A=n.index,h=n.attributes.position;if(A!==null){let g=Math.max(0,a.start),m=Math.min(A.count,a.start+a.count);for(let _=g,u=m-1;_<u;_+=c){let p=A.getX(_),y=A.getX(_+1),B=Pr(this,t,ps,l,p,y,_);B&&e.push(B)}if(this.isLineLoop){let _=A.getX(m-1),u=A.getX(g),p=Pr(this,t,ps,l,_,u,m-1);p&&e.push(p)}}else{let g=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let _=g,u=m-1;_<u;_+=c){let p=Pr(this,t,ps,l,_,_+1,_);p&&e.push(p)}if(this.isLineLoop){let _=Pr(this,t,ps,l,m-1,g,m-1);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Pr(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(ia.fromBufferAttribute(o,s),sa.fromBufferAttribute(o,r),e.distanceSqToSegment(ia,sa,Zo,Pc)>n)return;Zo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Zo);if(!(c<t.near||c>t.far))return{distance:c,point:Pc.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Uc=new z,Fc=new z,Es=class extends ra{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Uc.fromBufferAttribute(e,s),Fc.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Uc.distanceTo(Fc);t.setAttribute("lineDistance",new oe(n,1))}else Lt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var aa=class extends Ln{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new It(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Lc=new ee,nl=new di,Ur=new wn,Fr=new z,Xi=class extends We{constructor(t=new ve,e=new aa){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ur.copy(n.boundingSphere),Ur.applyMatrix4(s),Ur.radius+=r,t.ray.intersectsSphere(Ur)===!1)return;Lc.copy(s).invert(),nl.copy(t.ray).applyMatrix4(Lc);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let h=Math.max(0,a.start),g=Math.min(c.count,a.start+a.count);for(let m=h,_=g;m<_;m++){let u=c.getX(m);Fr.fromBufferAttribute(f,u),Nc(Fr,u,l,s,t,e,this)}}else{let h=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let m=h,_=g;m<_;m++)Fr.fromBufferAttribute(f,m),Nc(Fr,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Nc(i,t,e,n,s,r,a){let o=nl.distanceSqToPoint(i);if(o<e){let l=new z;nl.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var bs=class extends He{constructor(t=[],e=kn,n,s,r,a,o,l,c,A){super(t,e,n,s,r,a,o,l,c,A),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var Nn=class extends He{constructor(t,e,n=hn,s,r,a,o=he,l=he,c,A=_n,f=1){if(A!==_n&&A!==bn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:f};super(h,s,r,a,o,l,A,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Qi(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ts=class extends Nn{constructor(t,e=hn,n=kn,s,r,a=he,o=he,l,c=_n){let A={width:t,height:t,depth:1},f=[A,A,A,A,A,A];super(t,t,e,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Bs=class extends He{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Zn=class i extends ve{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],A=[],f=[],h=0,g=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new oe(c,3)),this.setAttribute("normal",new oe(A,3)),this.setAttribute("uv",new oe(f,2));function m(_,u,p,y,B,C,E,M,d,S,U){let T=C/d,F=E/S,H=C/2,D=E/2,R=M/2,Q=d+1,Y=S+1,G=0,tt=0,N=new z;for(let $=0;$<Y;$++){let W=$*F-D;for(let it=0;it<Q;it++){let Z=it*T-H;N[_]=Z*y,N[u]=W*B,N[p]=R,c.push(N.x,N.y,N.z),N[_]=0,N[u]=0,N[p]=M>0?1:-1,A.push(N.x,N.y,N.z),f.push(it/d),f.push(1-$/S),G+=1}}for(let $=0;$<S;$++)for(let W=0;W<d;W++){let it=h+W+Q*$,Z=h+W+Q*($+1),L=h+(W+1)+Q*($+1),X=h+(W+1)+Q*$;l.push(it,Z,X),l.push(Z,L,X),tt+=6}o.addGroup(g,tt,U),g+=tt,h+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Is=class i extends ve{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,A=l+1,f=t/o,h=e/l,g=[],m=[],_=[],u=[];for(let p=0;p<A;p++){let y=p*h-a;for(let B=0;B<c;B++){let C=B*f-r;m.push(C,-y,0),_.push(0,0,1),u.push(B/o),u.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<o;y++){let B=y+c*p,C=y+c*(p+1),E=y+1+c*(p+1),M=y+1+c*p;g.push(B,C,M),g.push(C,E,M)}this.setIndex(g),this.setAttribute("position",new oe(m,3)),this.setAttribute("normal",new oe(_,3)),this.setAttribute("uv",new oe(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ki=class i extends ve{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,A=[],f=new z,h=new z,g=[],m=[],_=[],u=[];for(let p=0;p<=n;p++){let y=[],B=p/n,C=a+B*o,E=t*Math.cos(C),M=Math.sqrt(t*t-E*E),d=0;p===0&&a===0?d=.5/e:p===n&&l===Math.PI&&(d=-.5/e);for(let S=0;S<=e;S++){let U=S/e,T=s+U*r;f.x=-M*Math.cos(T),f.y=E,f.z=M*Math.sin(T),m.push(f.x,f.y,f.z),h.copy(f).normalize(),_.push(h.x,h.y,h.z),u.push(U+d,1-B),y.push(c++)}A.push(y)}for(let p=0;p<n;p++)for(let y=0;y<e;y++){let B=A[p][y+1],C=A[p][y],E=A[p+1][y],M=A[p+1][y+1];(p!==0||a>0)&&g.push(B,C,M),(p!==n-1||l<Math.PI)&&g.push(C,E,M)}this.setIndex(g),this.setAttribute("position",new oe(m,3)),this.setAttribute("normal",new oe(_,3)),this.setAttribute("uv",new oe(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function _i(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Oc(s))s.isRenderTargetTexture?(Lt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Oc(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Fe(i){let t={};for(let e=0;e<i.length;e++){let n=_i(i[e]);for(let s in n)t[s]=n[s]}return t}function Oc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function ru(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Tl(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Yt.workingColorSpace}var zn={clone:_i,merge:Fe},au=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ou=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ue=class extends Ln{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=au,this.fragmentShader=ou,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=_i(t.uniforms),this.uniformsGroups=ru(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new It().setHex(s.value);break;case"v2":this.uniforms[n].value=new Dt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new z().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ne().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Qt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ee().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},qi=class extends ue{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var oa=class extends Ln{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=pA,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},la=class extends Ln{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ui(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Lr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var jn=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ca=class extends jn{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$o,endingEnd:$o}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case tl:r=t,o=2*e-n;break;case el:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case tl:a=t,l=2*n-e;break;case el:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,A=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*A,this._offsetNext=a*A}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,A=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,g=this._weightNext,m=(n-e)/(s-e),_=m*m,u=_*m,p=-h*u+2*h*_-h*m,y=(1+h)*u+(-1.5-2*h)*_+(-.5+h)*m+1,B=(-1-g)*u+(1.5+g)*_+.5*m,C=g*u-g*_;for(let E=0;E!==o;++E)r[E]=p*a[A+E]+y*a[c+E]+B*a[l+E]+C*a[f+E];return r}},Aa=class extends jn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,A=(n-e)/(s-e),f=1-A;for(let h=0;h!==o;++h)r[h]=a[c+h]*f+a[l+h]*A;return r}},ha=class extends jn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ua=class extends jn{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,A=this.inTangents,f=this.outTangents;if(!A||!f){let m=(n-e)/(s-e),_=1-m;for(let u=0;u!==o;++u)r[u]=a[c+u]*_+a[l+u]*m;return r}let h=o*2,g=t-1;for(let m=0;m!==o;++m){let _=a[c+m],u=a[l+m],p=g*h+m*2,y=f[p],B=f[p+1],C=t*h+m*2,E=A[C],M=A[C+1],d=cu(n,e,y,E,s);r[m]=BA(d,_,B,M,u)}return r}};function BA(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function lu(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function cu(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=BA(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=lu(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var qe=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ui(e,this.TimeBufferType),this.values=Ui(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ui(t.times,Array),values:Ui(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Lr(t.settings)&&(n.settings={inTangents:Ui(t.settings.inTangents,Array),outTangents:Ui(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ha(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Aa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ca(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ua(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ms:e=this.InterpolantFactoryMethodDiscrete;break;case Zr:e=this.InterpolantFactoryMethodLinear;break;case Qr:e=this.InterpolantFactoryMethodSmooth;break;case jo:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Lt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ms;case this.InterpolantFactoryMethodLinear:return Zr;case this.InterpolantFactoryMethodSmooth:return Qr;case this.InterpolantFactoryMethodBezier:return jo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Lr(this.settings)&&(kc(this.settings.inTangents,t),kc(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Lr(this.settings)&&(Qc(this.settings.inTangents,t),Qc(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ft("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ft("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ft("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Ft("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Fh(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ft("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Qr,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],A=t[o+1];if(c!==A&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*n,h=f-n,g=f+n;for(let m=0;m!==n;++m){let _=e[f+m];if(_!==e[h+m]||_!==e[g+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,h=a*n;for(let g=0;g!==n;++g)e[h+g]=e[f+g]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Lr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function kc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Qc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}qe.prototype.ValueTypeName="";qe.prototype.TimeBufferType=Float32Array;qe.prototype.ValueBufferType=Float32Array;qe.prototype.DefaultInterpolation=Zr;var $n=class extends qe{constructor(t,e,n){super(t,e,n)}};$n.prototype.ValueTypeName="bool";$n.prototype.ValueBufferType=Array;$n.prototype.DefaultInterpolation=ms;$n.prototype.InterpolantFactoryMethodLinear=void 0;$n.prototype.InterpolantFactoryMethodSmooth=void 0;var fa=class extends qe{constructor(t,e,n,s){super(t,e,n,s)}};fa.prototype.ValueTypeName="color";var da=class extends qe{constructor(t,e,n,s){super(t,e,n,s)}};da.prototype.ValueTypeName="number";var pa=class extends jn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let A=c+o;c!==A;c+=4)Sn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Rs=class extends qe{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new pa(this.times,this.values,this.getValueSize(),t)}};Rs.prototype.ValueTypeName="quaternion";Rs.prototype.InterpolantFactoryMethodSmooth=void 0;var ti=class extends qe{constructor(t,e,n){super(t,e,n)}};ti.prototype.ValueTypeName="string";ti.prototype.ValueBufferType=Array;ti.prototype.DefaultInterpolation=ms;ti.prototype.InterpolantFactoryMethodLinear=void 0;ti.prototype.InterpolantFactoryMethodSmooth=void 0;var ma=class extends qe{constructor(t,e,n,s){super(t,e,n,s)}};ma.prototype.ValueTypeName="vector";var ga=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(A){o++,r===!1&&s.onStart!==void 0&&s.onStart(A,a,o),r=!0},this.itemEnd=function(A){a++,s.onProgress!==void 0&&s.onProgress(A,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(A){s.onError!==void 0&&s.onError(A)},this.resolveURL=function(A){return A=A.normalize("NFC"),l?l(A):A},this.setURLModifier=function(A){return l=A,this},this.addHandler=function(A,f){return c.push(A,f),this},this.removeHandler=function(A){let f=c.indexOf(A);return f!==-1&&c.splice(f,2),this},this.getHandler=function(A){for(let f=0,h=c.length;f<h;f+=2){let g=c[f],m=c[f+1];if(g.global&&(g.lastIndex=0),g.test(A))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},IA=new ga,xa=class{constructor(t){this.manager=t!==void 0?t:IA,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};xa.DEFAULT_MATERIAL_NAME="__DEFAULT";var Nr=new z,Or=new Sn,mn=new z,mi=class extends We{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ee,this.projectionMatrix=new ee,this.projectionMatrixInverse=new ee,this.coordinateSystem=en,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Nr,Or,mn),mn.x===1&&mn.y===1&&mn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Nr,Or,mn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Nr,Or,mn),mn.x===1&&mn.y===1&&mn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Nr,Or,mn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Xn=new z,zc=new Dt,Gc=new Dt,Oe=class extends mi{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=jr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(To*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return jr*2*Math.atan(Math.tan(To*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Xn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Xn.x,Xn.y).multiplyScalar(-t/Xn.z),Xn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Xn.x,Xn.y).multiplyScalar(-t/Xn.z)}getViewSize(t,e){return this.getViewBounds(t,zc,Gc),e.subVectors(Gc,zc)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(To*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Zi=class extends mi{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,A=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=A*this.view.offsetY,l=o-A*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Fi=-90,Li=1,ji=class extends We{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Oe(Fi,Li,t,e);s.layers=this.layers,this.add(s);let r=new Oe(Fi,Li,t,e);r.layers=this.layers,this.add(r);let a=new Oe(Fi,Li,t,e);a.layers=this.layers,this.add(a);let o=new Oe(Fi,Li,t,e);o.layers=this.layers,this.add(o);let l=new Oe(Fi,Li,t,e);l.layers=this.layers,this.add(l);let c=new Oe(Fi,Li,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===en)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===vs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,A]=this.children,f=t.getRenderTarget(),h=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let u=!1;t.isWebGLRenderer===!0?u=t.state.buffers.depth.getReversed():u=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,A),t.setRenderTarget(f,h,g),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},va=class extends Oe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Ds=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=Au.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Au(){this._document.hidden===!1&&this.reset()}var Bl="\\[\\]\\.:\\/",hu=new RegExp("["+Bl+"]","g"),Il="[^"+Bl+"]",uu="[^"+Bl.replace("\\.","")+"]",fu=/((?:WC+[\/:])*)/.source.replace("WC",Il),du=/(WCOD+)?/.source.replace("WCOD",uu),pu=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Il),mu=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Il),gu=new RegExp("^"+fu+du+pu+mu+"$"),xu=["material","materials","bones","map"],kr=["__proto__","constructor","prototype"],il=class{constructor(t,e,n){let s=n||ae.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ae=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(hu,"")}static parseTrackName(t){let e=gu.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);xu.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Lt("PropertyBinding: No target node found for track: "+this.path+".");return}if(kr.includes(n)||kr.includes(e.objectIndex)||kr.includes(s)||kr.includes(r)){Ft("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ft("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ft("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let A=0;A<t.length;A++)if(t[A].name===c){c=A;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ft("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ft("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Ft("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Ft("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Ft("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ae.Composite=il;ae.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ae.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ae.prototype.GetterByBindingType=[ae.prototype._getValue_direct,ae.prototype._getValue_array,ae.prototype._getValue_arrayElement,ae.prototype._getValue_toArray];ae.prototype.SetterByBindingTypeAndVersioning=[[ae.prototype._setValue_direct,ae.prototype._setValue_direct_setNeedsUpdate,ae.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ae.prototype._setValue_array,ae.prototype._setValue_array_setNeedsUpdate,ae.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ae.prototype._setValue_arrayElement,ae.prototype._setValue_arrayElement_setNeedsUpdate,ae.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ae.prototype._setValue_fromArray,ae.prototype._setValue_fromArray_setNeedsUpdate,ae.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Lg=new Float32Array(1);var Vc=new ee,Ps=class{constructor(t,e,n=0,s=1/0){this.ray=new di(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new zi,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Ft("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Vc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Vc),this}intersectObject(t,e=!0,n=[]){return sl(t,this,n,e),n.sort(Hc),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)sl(t[s],this,n,e);return n.sort(Hc),n}};function Hc(i,t){return i.distance-t.distance}function sl(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)sl(r[a],t,e,!0)}}var Ll=class Ll{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Ll.prototype.isMatrix2=!0;var rl=Ll;function Rl(i,t,e,n){let s=vu(n);switch(e){case xl:return i*t;case Ca:return i*t/s.components*s.byteLength;case Ea:return i*t/s.components*s.byteLength;case ii:return i*t*2/s.components*s.byteLength;case ba:return i*t*2/s.components*s.byteLength;case vl:return i*t*3/s.components*s.byteLength;case un:return i*t*4/s.components*s.byteLength;case Ta:return i*t*4/s.components*s.byteLength;case Hs:case Ws:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Js:case Ys:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ia:case Da:return Math.max(i,16)*Math.max(t,8)/4;case Ba:case Ra:return Math.max(i,8)*Math.max(t,8)/2;case Pa:case Ua:case La:case Na:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Fa:case Xs:case Oa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ka:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Qa:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case za:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ga:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Va:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ha:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Wa:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ja:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ya:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Xa:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ka:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case qa:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Za:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ja:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case $a:case to:case eo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case no:case io:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ks:case so:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function vu(i){switch(i){case Ze:case dl:return{byteLength:1,components:1};case es:case pl:case Be:return{byteLength:2,components:1};case ya:case wa:return{byteLength:2,components:4};case hn:case Sa:case Qe:return{byteLength:4,components:1};case ml:case gl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Lt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function jA(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function bu(i){let t=new WeakMap;function e(l,c){let A=l.array,f=l.usage,h=A.byteLength,g=i.createBuffer();i.bindBuffer(c,g),i.bufferData(c,A,f),l.onUploadCallback();let m;if(A instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&A instanceof Float16Array)m=i.HALF_FLOAT;else if(A instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(A instanceof Int16Array)m=i.SHORT;else if(A instanceof Uint32Array)m=i.UNSIGNED_INT;else if(A instanceof Int32Array)m=i.INT;else if(A instanceof Int8Array)m=i.BYTE;else if(A instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(A instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+A);return{buffer:g,type:m,bytesPerElement:A.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,A){let f=c.array,h=c.updateRanges;if(i.bindBuffer(A,l),h.length===0)i.bufferSubData(A,0,f);else{h.sort(s);let g=0;for(let m=1;m<h.length;m++){let _=h[g],u=h[m];u.start<=_.start+_.count+1?_.count=Math.max(_.count,u.start+u.count-_.start):(++g,h[g]=u)}h.length=g+1;for(let m=0,_=h.length;m<_;m++){let u=h[m];i.bufferSubData(A,u.start*f.BYTES_PER_ELEMENT,f,u.start,u.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let A=t.get(l);if(A===void 0)t.set(l,e(l,c));else if(A.version<l.version){if(A.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(A.buffer,l,c),A.version=l.version}}return{get:r,remove:a,update:o}}var Tu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Bu=`#ifdef USE_ALPHAHASH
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
#endif`,Iu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ru=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Du=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Pu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Uu=`#ifdef USE_AOMAP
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
#endif`,Fu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Lu=`#ifdef USE_BATCHING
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
#endif`,Nu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ou=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ku=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Qu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,zu=`#ifdef USE_IRIDESCENCE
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
#endif`,Gu=`#ifdef USE_BUMPMAP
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
#endif`,Vu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Hu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ju=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Yu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Xu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ku=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,qu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Zu=`#define PI 3.141592653589793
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
} // validated`,ju=`vec3 transformedNormal = objectNormal;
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
#endif`,$u=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,tf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ef=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,nf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,sf="gl_FragColor = linearToOutputTexel( gl_FragColor );",rf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,af=`#ifdef USE_ENVMAP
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
#endif`,of=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,lf=`#ifdef USE_ENVMAP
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
#endif`,cf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Af=`#ifdef USE_ENVMAP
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
#endif`,hf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,uf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ff=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,df=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,pf=`#ifdef USE_GRADIENTMAP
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
}`,mf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,gf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,xf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,vf=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,_f=`#ifdef USE_ANISOTROPY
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
#endif`,Mf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Sf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,yf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,wf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Cf=`PhysicalMaterial material;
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
#endif`,Ef=`uniform sampler2D dfgLUT;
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
}`,bf=`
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
#endif`,Tf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Bf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,If=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Rf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Df=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Uf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ff=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Lf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Nf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Of=`#if defined( USE_POINTS_UV )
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
#endif`,kf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Gf=`#if defined( USE_MORPHCOLORS )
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
#endif`,Vf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hf=`#ifdef USE_MORPHTARGETS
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
#endif`,Wf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Yf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Xf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Zf=`#ifdef USE_NORMALMAP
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
#endif`,jf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$f=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,td=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ed=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,nd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,id=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,sd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,rd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ad=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,od=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ld=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,cd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ad=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ud=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,fd=`float getShadowMask() {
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
}`,dd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,pd=`#ifdef USE_SKINNING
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
#endif`,md=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,gd=`#ifdef USE_SKINNING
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
#endif`,xd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,vd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_d=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Md=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Sd=`#ifdef USE_TRANSMISSION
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
#endif`,yd=`#ifdef USE_TRANSMISSION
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
#endif`,wd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ed=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Td=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Bd=`uniform sampler2D t2D;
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
}`,Id=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rd=`uniform float backgroundBlurriness;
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
}`,Dd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pd=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ud=`#include <common>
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
}`,Fd=`#if DEPTH_PACKING == 3200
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
}`,Ld=`#define DISTANCE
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
}`,Nd=`#define DISTANCE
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
}`,Od=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,kd=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qd=`uniform float scale;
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
}`,zd=`uniform vec3 diffuse;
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
}`,Gd=`#include <common>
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
}`,Vd=`uniform vec3 diffuse;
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
}`,Hd=`#define LAMBERT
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
}`,Wd=`#define LAMBERT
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
}`,Jd=`#define MATCAP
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
}`,Yd=`#define MATCAP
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
}`,Xd=`#define NORMAL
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
}`,Kd=`#define NORMAL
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
}`,qd=`#define PHONG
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
}`,Zd=`#define PHONG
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
}`,jd=`#define STANDARD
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
}`,$d=`#define STANDARD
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
}`,tp=`#define TOON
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
}`,ep=`#define TOON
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
}`,np=`uniform float size;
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
}`,ip=`uniform vec3 diffuse;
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
}`,sp=`#include <common>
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
}`,rp=`uniform vec3 color;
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
}`,ap=`uniform float rotation;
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
}`,op=`uniform vec3 diffuse;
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
}`,Ht={alphahash_fragment:Tu,alphahash_pars_fragment:Bu,alphamap_fragment:Iu,alphamap_pars_fragment:Ru,alphatest_fragment:Du,alphatest_pars_fragment:Pu,aomap_fragment:Uu,aomap_pars_fragment:Fu,batching_pars_vertex:Lu,batching_vertex:Nu,begin_vertex:Ou,beginnormal_vertex:ku,bsdfs:Qu,iridescence_fragment:zu,bumpmap_pars_fragment:Gu,clipping_planes_fragment:Vu,clipping_planes_pars_fragment:Hu,clipping_planes_pars_vertex:Wu,clipping_planes_vertex:Ju,color_fragment:Yu,color_pars_fragment:Xu,color_pars_vertex:Ku,color_vertex:qu,common:Zu,defaultnormal_vertex:ju,displacementmap_pars_vertex:$u,displacementmap_vertex:tf,emissivemap_fragment:ef,emissivemap_pars_fragment:nf,colorspace_fragment:sf,colorspace_pars_fragment:rf,envmap_fragment:af,envmap_common_pars_fragment:of,envmap_pars_fragment:lf,envmap_pars_vertex:cf,envmap_physical_pars_fragment:_f,envmap_vertex:Af,fog_vertex:hf,fog_pars_vertex:uf,fog_fragment:ff,fog_pars_fragment:df,gradientmap_pars_fragment:pf,lightmap_pars_fragment:mf,lights_lambert_fragment:gf,lights_lambert_pars_fragment:xf,lights_pars_begin:vf,lights_toon_fragment:Mf,lights_toon_pars_fragment:Sf,lights_phong_fragment:yf,lights_phong_pars_fragment:wf,lights_physical_fragment:Cf,lights_physical_pars_fragment:Ef,lights_fragment_begin:bf,lights_fragment_maps:Tf,lights_fragment_end:Bf,lightprobes_pars_fragment:If,logdepthbuf_fragment:Rf,logdepthbuf_pars_fragment:Df,logdepthbuf_pars_vertex:Pf,logdepthbuf_vertex:Uf,map_fragment:Ff,map_pars_fragment:Lf,map_particle_fragment:Nf,map_particle_pars_fragment:Of,metalnessmap_fragment:kf,metalnessmap_pars_fragment:Qf,morphinstance_vertex:zf,morphcolor_vertex:Gf,morphnormal_vertex:Vf,morphtarget_pars_vertex:Hf,morphtarget_vertex:Wf,normal_fragment_begin:Jf,normal_fragment_maps:Yf,normal_pars_fragment:Xf,normal_pars_vertex:Kf,normal_vertex:qf,normalmap_pars_fragment:Zf,clearcoat_normal_fragment_begin:jf,clearcoat_normal_fragment_maps:$f,clearcoat_pars_fragment:td,iridescence_pars_fragment:ed,opaque_fragment:nd,packing:id,premultiplied_alpha_fragment:sd,project_vertex:rd,dithering_fragment:ad,dithering_pars_fragment:od,roughnessmap_fragment:ld,roughnessmap_pars_fragment:cd,shadowmap_pars_fragment:Ad,shadowmap_pars_vertex:hd,shadowmap_vertex:ud,shadowmask_pars_fragment:fd,skinbase_vertex:dd,skinning_pars_vertex:pd,skinning_vertex:md,skinnormal_vertex:gd,specularmap_fragment:xd,specularmap_pars_fragment:vd,tonemapping_fragment:_d,tonemapping_pars_fragment:Md,transmission_fragment:Sd,transmission_pars_fragment:yd,uv_pars_fragment:wd,uv_pars_vertex:Cd,uv_vertex:Ed,worldpos_vertex:bd,background_vert:Td,background_frag:Bd,backgroundCube_vert:Id,backgroundCube_frag:Rd,cube_vert:Dd,cube_frag:Pd,depth_vert:Ud,depth_frag:Fd,distance_vert:Ld,distance_frag:Nd,equirect_vert:Od,equirect_frag:kd,linedashed_vert:Qd,linedashed_frag:zd,meshbasic_vert:Gd,meshbasic_frag:Vd,meshlambert_vert:Hd,meshlambert_frag:Wd,meshmatcap_vert:Jd,meshmatcap_frag:Yd,meshnormal_vert:Xd,meshnormal_frag:Kd,meshphong_vert:qd,meshphong_frag:Zd,meshphysical_vert:jd,meshphysical_frag:$d,meshtoon_vert:tp,meshtoon_frag:ep,points_vert:np,points_frag:ip,shadow_vert:sp,shadow_frag:rp,sprite_vert:ap,sprite_frag:op},$s=class extends Se{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new bs(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Zn(5,5,5),r=new ue({name:"CubemapFromEquirect",uniforms:_i(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Te,blending:On});r.uniforms.tEquirect.value=e;let a=new be(s,r),o=e.minFilter;return e.minFilter===xi&&(e.minFilter=ke),new ji(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},lo=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new ji(1,10,null),this._boxMesh=new be(new Zn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===kn||t.mapping===ni?(this._cubemapMaterial===null&&(this._cubemapMaterial=DA(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=RA(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=DA(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=RA(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function co(i,t,e){return new $s(i,{minFilter:xi,generateMipmaps:t,type:Be,colorSpace:gs,depthBuffer:e})}function is(i,t,e){return new ue({name:i,uniforms:t,vertexShader:Ht.cube_vert,fragmentShader:e,side:Te,blending:On,depthTest:!1,depthWrite:!1})}function RA(i){return is(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function DA(i){return is(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var lp=256,PA=256,cp=512,kl=class{constructor(t){this._cubeMapGenerator=new lo(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(ro(6/r),16),lp),o=Math.min(2*a,PA),l=2/o,c=2/a,A=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=co(a,!1,!1),n.texture.minFilter=ke);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Ap());let h=this._blurMaterial.uniforms;return h.envMap.value=f.texture,h.falloff.value=-.5/(A*A),h.level.value=Math.log2(f.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*A/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===kn||t.mapping===ni?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(ro(s),PA),cp);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=co(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Ap(){return is("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var _t={common:{diffuse:{value:new It(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},envMapRotation:{value:new Qt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new Dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new It(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new It(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new It(16777215)},opacity:{value:1},center:{value:new Dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},Bn={basic:{uniforms:Fe([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.fog]),vertexShader:Ht.meshbasic_vert,fragmentShader:Ht.meshbasic_frag},lambert:{uniforms:Fe([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new It(0)},envMapIntensity:{value:1}}]),vertexShader:Ht.meshlambert_vert,fragmentShader:Ht.meshlambert_frag},phong:{uniforms:Fe([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new It(0)},specular:{value:new It(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ht.meshphong_vert,fragmentShader:Ht.meshphong_frag},standard:{uniforms:Fe([_t.common,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.roughnessmap,_t.metalnessmap,_t.fog,_t.lights,{emissive:{value:new It(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag},toon:{uniforms:Fe([_t.common,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.gradientmap,_t.fog,_t.lights,{emissive:{value:new It(0)}}]),vertexShader:Ht.meshtoon_vert,fragmentShader:Ht.meshtoon_frag},matcap:{uniforms:Fe([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,{matcap:{value:null}}]),vertexShader:Ht.meshmatcap_vert,fragmentShader:Ht.meshmatcap_frag},points:{uniforms:Fe([_t.points,_t.fog]),vertexShader:Ht.points_vert,fragmentShader:Ht.points_frag},dashed:{uniforms:Fe([_t.common,_t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ht.linedashed_vert,fragmentShader:Ht.linedashed_frag},depth:{uniforms:Fe([_t.common,_t.displacementmap]),vertexShader:Ht.depth_vert,fragmentShader:Ht.depth_frag},normal:{uniforms:Fe([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,{opacity:{value:1}}]),vertexShader:Ht.meshnormal_vert,fragmentShader:Ht.meshnormal_frag},sprite:{uniforms:Fe([_t.sprite,_t.fog]),vertexShader:Ht.sprite_vert,fragmentShader:Ht.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ht.background_vert,fragmentShader:Ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qt}},vertexShader:Ht.backgroundCube_vert,fragmentShader:Ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ht.cube_vert,fragmentShader:Ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ht.equirect_vert,fragmentShader:Ht.equirect_frag},distance:{uniforms:Fe([_t.common,_t.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ht.distance_vert,fragmentShader:Ht.distance_frag},shadow:{uniforms:Fe([_t.lights,_t.fog,{color:{value:new It(0)},opacity:{value:1}}]),vertexShader:Ht.shadow_vert,fragmentShader:Ht.shadow_frag}};Bn.physical={uniforms:Fe([Bn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new Dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Qt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new It(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new Dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new It(0)},specularColor:{value:new It(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new Dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag};var ao={r:0,b:0,g:0},hp=new ee,$A=new Qt;$A.set(-1,0,0,0,1,0,0,0,1);function up(i,t,e,n,s,r){let a=new It(0),o=s===!0?0:1,l,c,A=null,f=0,h=null,g=new WeakMap,m=null;function _(E){let M=E.isScene===!0?E.background:null;if(M&&M.isTexture){let d=M.mapping;(d===kn||d===ni||d===Gs||d===Vs)&&E.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=u(E):M=t.get(M)}return M}function u(E){let M=E.background,d=g.get(E);d===void 0&&(d={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){d.texture.removeEventListener("dispose",d.onTextureDispose),d.texture=null,d.renderTarget.dispose(),d.renderTarget=null}},g.set(E,d));let S=E.backgroundBlurriness;if(d.texture!==M||d.version!==M.pmremVersion||d.blurriness!==S){let U=M.image;if(!(U&&(M.isCubeTexture===!0?U.length===6&&U.includes(void 0)===!1:U.height>0)))return null;m===null&&(m=new kl(i)),d.renderTarget=m.fromTexture(M,S,d.renderTarget),d.texture!==M&&(d.texture!==null&&d.texture.removeEventListener("dispose",d.onTextureDispose),M.addEventListener("dispose",d.onTextureDispose),d.texture=M),d.version=M.pmremVersion,d.blurriness=S}return d.renderTarget.texture}function p(E){let M=!1,d=_(E);d===null?B(a,o):d&&d.isColor&&(B(d,1),M=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(E,M){let d=_(M);d&&d.isCubeTexture?(c===void 0&&(c=new be(new Zn(1,1,1),new ue({name:"BackgroundCubeMaterial",uniforms:_i(Bn.backgroundCube.uniforms),vertexShader:Bn.backgroundCube.vertexShader,fragmentShader:Bn.backgroundCube.fragmentShader,side:Te,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,U,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=d,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(hp.makeRotationFromEuler(M.backgroundRotation)).transpose(),d.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply($A),c.material.toneMapped=Yt.getTransfer(d.colorSpace)!==jt,(A!==d||f!==d.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,A=d,f=d.version,h=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):d&&d.isTexture&&(l===void 0&&(l=new be(new Is(2,2),new ue({name:"BackgroundMaterial",uniforms:_i(Bn.background.uniforms),vertexShader:Bn.background.vertexShader,fragmentShader:Bn.background.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=d,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Yt.getTransfer(d.colorSpace)!==jt,d.matrixAutoUpdate===!0&&d.updateMatrix(),l.material.uniforms.uvTransform.value.copy(d.matrix),(A!==d||f!==d.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,A=d,f=d.version,h=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function B(E,M){E.getRGB(ao,Tl(i)),e.buffers.color.setClear(ao.r,ao.g,ao.b,M,r)}function C(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),g=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(E,M=1){a.set(E),o=M,B(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,B(a,o)},render:p,addToRenderList:y,dispose:C}}function fp(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(F,H,D,R,Q){let Y=!1,G=f(F,R,D,H);r!==G&&(r=G,c(r.object)),Y=g(F,R,D,Q),Y&&m(F,R,D,Q),Q!==null&&t.update(Q,i.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,C(F,H,D,R),Q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(Q).buffer))}function l(){return i.createVertexArray()}function c(F){return i.bindVertexArray(F)}function A(F){return i.deleteVertexArray(F)}function f(F,H,D,R){let Q=R.wireframe===!0,Y=n[H.id];Y===void 0&&(Y={},n[H.id]=Y);let G=F.isInstancedMesh===!0?F.id:0,tt=Y[G];tt===void 0&&(tt={},Y[G]=tt);let N=tt[D.id];N===void 0&&(N={},tt[D.id]=N);let $=N[Q];return $===void 0&&($=h(l()),N[Q]=$),$}function h(F){let H=[],D=[],R=[];for(let Q=0;Q<e;Q++)H[Q]=0,D[Q]=0,R[Q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:D,attributeDivisors:R,object:F,attributes:{},index:null}}function g(F,H,D,R){let Q=r.attributes,Y=H.attributes,G=0,tt=D.getAttributes();for(let N in tt)if(tt[N].location>=0){let W=Q[N],it=Y[N];if(it===void 0&&(N==="instanceMatrix"&&F.instanceMatrix&&(it=F.instanceMatrix),N==="instanceColor"&&F.instanceColor&&(it=F.instanceColor)),W===void 0||W.attribute!==it||it&&W.data!==it.data)return!0;G++}return r.attributesNum!==G||r.index!==R}function m(F,H,D,R){let Q={},Y=H.attributes,G=0,tt=D.getAttributes();for(let N in tt)if(tt[N].location>=0){let W=Y[N];W===void 0&&(N==="instanceMatrix"&&F.instanceMatrix&&(W=F.instanceMatrix),N==="instanceColor"&&F.instanceColor&&(W=F.instanceColor));let it={};it.attribute=W,W&&W.data&&(it.data=W.data),Q[N]=it,G++}r.attributes=Q,r.attributesNum=G,r.index=R}function _(){let F=r.newAttributes;for(let H=0,D=F.length;H<D;H++)F[H]=0}function u(F){p(F,0)}function p(F,H){let D=r.newAttributes,R=r.enabledAttributes,Q=r.attributeDivisors;D[F]=1,R[F]===0&&(i.enableVertexAttribArray(F),R[F]=1),Q[F]!==H&&(i.vertexAttribDivisor(F,H),Q[F]=H)}function y(){let F=r.newAttributes,H=r.enabledAttributes;for(let D=0,R=H.length;D<R;D++)H[D]!==F[D]&&(i.disableVertexAttribArray(D),H[D]=0)}function B(F,H,D,R,Q,Y,G){G===!0?i.vertexAttribIPointer(F,H,D,Q,Y):i.vertexAttribPointer(F,H,D,R,Q,Y)}function C(F,H,D,R){_();let Q=R.attributes,Y=D.getAttributes(),G=H.defaultAttributeValues;for(let tt in Y){let N=Y[tt];if(N.location>=0){let $=Q[tt];if($===void 0&&(tt==="instanceMatrix"&&F.instanceMatrix&&($=F.instanceMatrix),tt==="instanceColor"&&F.instanceColor&&($=F.instanceColor)),$!==void 0){let W=$.normalized,it=$.itemSize,Z=t.get($);if(Z===void 0)continue;let L=Z.buffer,X=Z.type,ot=Z.bytesPerElement,gt=X===i.INT||X===i.UNSIGNED_INT||$.gpuType===Sa;if($.isInterleavedBufferAttribute){let nt=$.data,Bt=nt.isInterleavedBuffer===!0?nt.stride:nt.itemSize,Xt=$.offset;if(nt.isInstancedInterleavedBuffer||nt.isInstancedBufferAttribute){for(let yt=0;yt<N.locationSize;yt++)p(N.location+yt,nt.meshPerAttribute);F.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let yt=0;yt<N.locationSize;yt++)u(N.location+yt);i.bindBuffer(i.ARRAY_BUFFER,L);for(let yt=0;yt<N.locationSize;yt++)B(N.location+yt,it/N.locationSize,X,W,Bt*ot,(Xt+it/N.locationSize*yt)*ot,gt)}else{if($.isInstancedBufferAttribute){for(let nt=0;nt<N.locationSize;nt++)p(N.location+nt,$.meshPerAttribute);F.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let nt=0;nt<N.locationSize;nt++)u(N.location+nt);i.bindBuffer(i.ARRAY_BUFFER,L);for(let nt=0;nt<N.locationSize;nt++)B(N.location+nt,it/N.locationSize,X,W,it*ot,it/N.locationSize*nt*ot,gt)}}else if(G!==void 0){let W=G[tt];if(W!==void 0)switch(W.length){case 2:i.vertexAttrib2fv(N.location,W);break;case 3:i.vertexAttrib3fv(N.location,W);break;case 4:i.vertexAttrib4fv(N.location,W);break;default:i.vertexAttrib1fv(N.location,W)}}}}y()}function E(){U();for(let F in n){let H=n[F];for(let D in H){let R=H[D];for(let Q in R){let Y=R[Q];for(let G in Y)A(Y[G].object),delete Y[G];delete R[Q]}}delete n[F]}}function M(F){if(n[F.id]===void 0)return;let H=n[F.id];for(let D in H){let R=H[D];for(let Q in R){let Y=R[Q];for(let G in Y)A(Y[G].object),delete Y[G];delete R[Q]}}delete n[F.id]}function d(F){for(let H in n){let D=n[H];for(let R in D){let Q=D[R];if(Q[F.id]===void 0)continue;let Y=Q[F.id];for(let G in Y)A(Y[G].object),delete Y[G];delete Q[F.id]}}}function S(F){for(let H in n){let D=n[H],R=F.isInstancedMesh===!0?F.id:0,Q=D[R];if(Q!==void 0){for(let Y in Q){let G=Q[Y];for(let tt in G)A(G[tt].object),delete G[tt];delete Q[Y]}delete D[R],Object.keys(D).length===0&&delete n[H]}}}function U(){T(),a=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:U,resetDefaultState:T,dispose:E,releaseStatesOfGeometry:M,releaseStatesOfObject:S,releaseStatesOfProgram:d,initAttributes:_,enableAttribute:u,disableUnusedAttributes:y}}function dp(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,A){A!==0&&(i.drawArraysInstanced(n,l,c,A),e.update(c,n,A))}function o(l,c,A){if(A===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,A);let h=0;for(let g=0;g<A;g++)h+=c[g];e.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function pp(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let d=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(d){return!(d!==un&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(d){let S=d===Be&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(d!==Ze&&d!==Qe&&!S&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(d){if(d==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",A=l(c);A!==c&&(Lt("WebGLRenderer:",c,"not supported, using",A,"instead."),c=A);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Lt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Lt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),u=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),B=i.getParameter(i.MAX_VARYING_VECTORS),C=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:g,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:u,maxAttributes:p,maxVertexUniforms:y,maxVaryings:B,maxFragmentUniforms:C,maxSamples:E,samples:M}}function mp(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Ke,o=new Qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let g=f.length!==0||h||n!==0||s;return s=h,n=f.length,g},this.beginShadows=function(){r=!0,A(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){e=A(f,h,0)},this.setState=function(f,h,g){let m=f.clippingPlanes,_=f.clipIntersection,u=f.clipShadows,p=i.get(f);if(!s||m===null||m.length===0||r&&!u)r?A(null):c();else{let y=r?0:n,B=y*4,C=p.clippingState||null;l.value=C,C=A(m,h,B,g);for(let E=0;E!==B;++E)C[E]=e[E];p.clippingState=C,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function A(f,h,g,m){let _=f!==null?f.length:0,u=null;if(_!==0){if(u=l.value,m!==!0||u===null){let p=g+_*4,y=h.matrixWorldInverse;o.getNormalMatrix(y),(u===null||u.length<p)&&(u=new Float32Array(p));for(let B=0,C=g;B!==_;++B,C+=4)a.copy(f[B]).applyMatrix4(y,o),a.normal.toArray(u,C),u[C+3]=a.constant}l.value=u,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,u}}var UA=256,gp=3,xp=20,th=256,eh=16,vp=3,_p=new z,Mp=new It,Ao=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new lo(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=_p}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),A=this._getSourceTarget(!0);e>0&&(A.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,h=l.autoClearColor,g=l.autoClearDepth,m=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(Mp));let u=new ji(n,s,A);return u.position.copy(o),u.update(l,t),l.autoClear=f,l.autoClearColor=h,l.autoClearDepth=g,l.autoClearStencil=m,t.background=_,e>0&&(A.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(UA,ro(t))}_fromTexture(t,e){t.mapping===kn||t.mapping===ni?this._setSize(t.image.length===0?UA:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=co(t,!1,!1),n=Math.log2(t)-gp;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=co(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Sp(),this._integrationMaterial=yp());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/eh);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-vp)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(th*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=wp());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Sp(){return is("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${th}u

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
	`)}function yp(){return is("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:eh}},`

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
	`)}function wp(){return is("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${xp}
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
	`)}function Cp(i){let t=new WeakMap,e=new WeakMap,n=null;function s(h,g=!1){return h==null?null:g?a(h):r(h)}function r(h){if(h&&h.isTexture){let g=h.mapping;if(g===Gs||g===Vs)if(t.has(h)){let m=t.get(h).texture;return o(m,h.mapping)}else{let m=h.image;if(m&&m.height>0){let _=new $s(m.height);return _.fromEquirectangularTexture(i,h),t.set(h,_),h.addEventListener("dispose",c),o(_.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let g=h.mapping,m=g===Gs||g===Vs,_=g===kn||g===ni;if(m||_){let u=e.get(h),p=u!==void 0?u.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p)return n===null&&(n=new Ao(i)),u=m?n.fromEquirectangular(h,u):n.fromCubemap(h,u),u.texture.pmremVersion=h.pmremVersion,e.set(h,u),u.texture;if(u!==void 0)return u.texture;{let y=h.image;return m&&y&&y.height>0||_&&y&&l(y)?(n===null&&(n=new Ao(i)),u=m?n.fromEquirectangular(h):n.fromCubemap(h),u.texture.pmremVersion=h.pmremVersion,e.set(h,u),h.addEventListener("dispose",A),u.texture):null}}}return h}function o(h,g){return g===Gs?h.mapping=kn:g===Vs&&(h.mapping=ni),h}function l(h){let g=0,m=6;for(let _=0;_<m;_++)h[_]!==void 0&&g++;return g===m}function c(h){let g=h.target;g.removeEventListener("dispose",c);let m=t.get(g);m!==void 0&&(t.delete(g),m.dispose())}function A(h){let g=h.target;g.removeEventListener("dispose",A);let m=e.get(g);m!==void 0&&(e.delete(g),m.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Ep(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&xn("WebGLRenderer: "+n+" extension not supported."),s}}}function bp(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let u in m.attributes)t.remove(m.attributes[u]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let _=r.get(m);_&&(t.remove(_),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function A(m){let _=m.attributes;for(let u in _)t.update(_[u],i.ARRAY_BUFFER)}function f(m){let _=m.index,u=m.attributes.position,p=0;if(u===void 0)return;let y=_!==null?_.count:u.count-1,B=u.count>=65535?Wi:Hi,C=new B(Math.ceil(y/3)*6,1),E=C.array;if(_!==null){let d=_.array;p=_.version;for(let S=0,U=0;S<y;S+=3){let T=d[S+0],F=d[S+1],H=d[S+2];E[U++]=T,E[U++]=F,E[U++]=F,E[U++]=H,E[U++]=H,E[U++]=T}}else{p=u.version;for(let d=0,S=0;d<y;d+=3){let U=d+0,T=d+1,F=d+2;E[S++]=U,E[S++]=T,E[S++]=T,E[S++]=F,E[S++]=F,E[S++]=U}}C.version=p;let M=r.get(m);M&&t.remove(M),r.set(m,C)}function h(m){let _=r.get(m);if(_){let u=m.index;u!==null&&_.version<u.version&&f(m)}else f(m);return r.get(m)}function g(){for(let m in s){let _=s[m].deref();_!==void 0&&l(_)}}return{get:c,update:A,getWireframeAttribute:h,dispose:g}}function Tp(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,h){i.drawElements(n,h,r,f*a),e.update(h,n,1)}function c(f,h,g){g!==0&&(i.drawElementsInstanced(n,h,r,f*a,g),e.update(h,n,g))}function A(f,h,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,f,0,g);let _=0;for(let u=0;u<g;u++)_+=h[u];e.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=A}function Bp(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Ft("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Ip(i,t,e){let n=new WeakMap,s=new ne;function r(a,o,l){let c=a.morphTargetInfluences,A=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=A!==void 0?A.length:0,h=n.get(o);if(h===void 0||h.count!==f){let U=function(){d.dispose(),n.delete(o),o.removeEventListener("dispose",U)};h!==void 0&&h.texture.dispose();let g=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,u=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],B=0;g===!0&&(B=1),m===!0&&(B=2),_===!0&&(B=3);let C=o.attributes.position.count*B,E=1;C>t.maxTextureSize&&(E=Math.ceil(C/t.maxTextureSize),C=t.maxTextureSize);let M=new Float32Array(C*E*4*f),d=new Ms(M,C,E,f);d.type=Qe,d.needsUpdate=!0;let S=B*4;for(let T=0;T<f;T++){let F=u[T],H=p[T],D=y[T],R=C*E*4*T;for(let Q=0;Q<F.count;Q++){let Y=Q*S;g===!0&&(s.fromBufferAttribute(F,Q),M[R+Y+0]=s.x,M[R+Y+1]=s.y,M[R+Y+2]=s.z,M[R+Y+3]=0),m===!0&&(s.fromBufferAttribute(H,Q),M[R+Y+4]=s.x,M[R+Y+5]=s.y,M[R+Y+6]=s.z,M[R+Y+7]=0),_===!0&&(s.fromBufferAttribute(D,Q),M[R+Y+8]=s.x,M[R+Y+9]=s.y,M[R+Y+10]=s.z,M[R+Y+11]=D.itemSize===4?s.w:1)}}h={count:f,texture:d,size:new Dt(C,E)},n.set(o,h),o.addEventListener("dispose",U)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let g=0;for(let _=0;_<c.length;_++)g+=c[_];let m=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function Rp(i,t,e,n,s){let r=new WeakMap;function a(c){let A=s.render.frame,f=c.geometry,h=t.get(c,f);if(r.get(h)!==A&&(t.update(h),r.set(h,A)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==A&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,A))),c.isSkinnedMesh){let g=c.skeleton;r.get(g)!==A&&(g.update(),r.set(g,A))}return h}function o(){r=new WeakMap}function l(c){let A=c.target;A.removeEventListener("dispose",l),n.releaseStatesOfObject(A),e.remove(A.instanceMatrix),A.instanceColor!==null&&e.remove(A.instanceColor)}return{update:a,dispose:o}}var Dp={[Fs]:"LINEAR_TONE_MAPPING",[Ls]:"REINHARD_TONE_MAPPING",[Ns]:"CINEON_TONE_MAPPING",[Os]:"ACES_FILMIC_TONE_MAPPING",[Qs]:"AGX_TONE_MAPPING",[zs]:"NEUTRAL_TONE_MAPPING",[ks]:"CUSTOM_TONE_MAPPING"};function Pp(i,t,e,n,s,r){let a=new Se(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,A=new ve;A.setAttribute("position",new oe([-1,3,0,-1,-1,0,3,-1,0],3)),A.setAttribute("uv",new oe([0,2,0,0,2,0],2));let f=new qi({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new be(A,f),g=new Zi(-1,1,1,-1,0,1),m=null,_=null,u=!1,p,y=null,B=[],C=!1,E=performance.now();this.setSize=function(M,d){a.setSize(M,d),o!==null&&o.setSize(M,d),l!==null&&l.setSize(M,d);for(let S=0;S<B.length;S++){let U=B[S];U.setSize&&U.setSize(M,d)}},this.setEffects=function(M){B=M,C=B.length>0&&B[0].isRenderPass===!0;let d=a.width,S=a.height;B.length>0&&o===null&&(o=new Se(d,S,{type:Be,depthBuffer:!1,stencilBuffer:!1}),l=new Se(d,S,{type:Be,depthBuffer:!1,stencilBuffer:!1}));let U=s===!0&&B.some(T=>T.needsDepthTexture===!0);U!==(a.depthTexture!==null)&&(U===!0&&c===null&&(c=new Nn(d,S),r===!0&&(c.format=bn,c.type=vi)),a.dispose(),a.depthTexture=U?c:null,a.resolveDepthBuffer=U,a.storeMultisampledDepthBuffer=U);for(let T=0;T<B.length;T++){let F=B[T];F.setSize&&F.setSize(d,S),U&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(c)}},this.begin=function(M,d){if(u||M.toneMapping===En&&B.length===0)return!1;if(y=d,d!==null){let S=d.width,U=d.height;(a.width!==S||a.height!==U)&&this.setSize(S,U)}return C===!1&&M.setRenderTarget(a),p=M.toneMapping,M.toneMapping=En,!0},this.hasRenderPass=function(){return C},this.end=function(M){M.toneMapping=p,u=!0;let d=performance.now(),S=(d-E)/1e3;E=d;let U=a,T=o;for(let F=0;F<B.length;F++){let H=B[F];H.enabled!==!1&&(H.render(M,T,U,S),H.needsSwap!==!1&&(U=T,T=T===o?l:o))}if(m!==M.outputColorSpace||_!==M.toneMapping){m=M.outputColorSpace,_=M.toneMapping,f.defines={},Yt.getTransfer(m)===jt&&(f.defines.SRGB_TRANSFER="");let F=Dp[_];F&&(f.defines[F]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=U.texture,M.setRenderTarget(y),M.render(h,g),y=null,u=!1},this.isCompositing=function(){return u},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),A.dispose(),f.dispose()}}var nh=new He,ih=new Nn(1,1),sh=new Ts(1),rh=new Ms,ah=new ea,oh=new bs,FA=[],LA=[],NA=new Float32Array(16),OA=new Float32Array(9),kA=new Float32Array(4);function ss(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=FA[s];if(r===void 0&&(r=new Float32Array(s),FA[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function ye(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function we(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ho(i,t){let e=LA[t];e===void 0&&(e=new Int32Array(t),LA[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Up(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Fp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ye(e,t))return;i.uniform2fv(this.addr,t),we(e,t)}}function Lp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ye(e,t))return;i.uniform3fv(this.addr,t),we(e,t)}}function Np(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ye(e,t))return;i.uniform4fv(this.addr,t),we(e,t)}}function Op(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ye(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),we(e,t)}else{if(ye(e,n))return;kA.set(n),i.uniformMatrix2fv(this.addr,!1,kA),we(e,n)}}function kp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ye(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),we(e,t)}else{if(ye(e,n))return;OA.set(n),i.uniformMatrix3fv(this.addr,!1,OA),we(e,n)}}function Qp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ye(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),we(e,t)}else{if(ye(e,n))return;NA.set(n),i.uniformMatrix4fv(this.addr,!1,NA),we(e,n)}}function zp(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Gp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ye(e,t))return;i.uniform2iv(this.addr,t),we(e,t)}}function Vp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ye(e,t))return;i.uniform3iv(this.addr,t),we(e,t)}}function Hp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ye(e,t))return;i.uniform4iv(this.addr,t),we(e,t)}}function Wp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Jp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ye(e,t))return;i.uniform2uiv(this.addr,t),we(e,t)}}function Yp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ye(e,t))return;i.uniform3uiv(this.addr,t),we(e,t)}}function Xp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ye(e,t))return;i.uniform4uiv(this.addr,t),we(e,t)}}function uo(i){return i.version===0&&(i.compareFunction=yl,i.needsUpdate=!0),i}function Kp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=uo(ih):r=nh,e.setTexture2D(t||r,s)}function qp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||ah,s)}function Zp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=uo(sh):r=oh,e.setTextureCube(t||r,s)}function jp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||rh,s)}function $p(i){switch(i){case 5126:return Up;case 35664:return Fp;case 35665:return Lp;case 35666:return Np;case 35674:return Op;case 35675:return kp;case 35676:return Qp;case 5124:case 35670:return zp;case 35667:case 35671:return Gp;case 35668:case 35672:return Vp;case 35669:case 35673:return Hp;case 5125:return Wp;case 36294:return Jp;case 36295:return Yp;case 36296:return Xp;case 35678:case 36198:case 36298:case 36306:case 35682:return Kp;case 35679:case 36299:case 36307:return qp;case 35680:case 36300:case 36308:case 36293:return Zp;case 36289:case 36303:case 36311:case 36292:return jp}}function tm(i,t){i.uniform1fv(this.addr,t)}function em(i,t){let e=ss(t,this.size,2);i.uniform2fv(this.addr,e)}function nm(i,t){let e=ss(t,this.size,3);i.uniform3fv(this.addr,e)}function im(i,t){let e=ss(t,this.size,4);i.uniform4fv(this.addr,e)}function sm(i,t){let e=ss(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function rm(i,t){let e=ss(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function am(i,t){let e=ss(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function om(i,t){i.uniform1iv(this.addr,t)}function lm(i,t){i.uniform2iv(this.addr,t)}function cm(i,t){i.uniform3iv(this.addr,t)}function Am(i,t){i.uniform4iv(this.addr,t)}function hm(i,t){i.uniform1uiv(this.addr,t)}function um(i,t){i.uniform2uiv(this.addr,t)}function fm(i,t){i.uniform3uiv(this.addr,t)}function dm(i,t){i.uniform4uiv(this.addr,t)}function pm(i,t,e){let n=this.cache,s=t.length,r=ho(e,s);ye(n,r)||(i.uniform1iv(this.addr,r),we(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=uo(ih):a=nh;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function mm(i,t,e){let n=this.cache,s=t.length,r=ho(e,s);ye(n,r)||(i.uniform1iv(this.addr,r),we(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||ah,r[a])}function gm(i,t,e){let n=this.cache,s=t.length,r=ho(e,s);ye(n,r)||(i.uniform1iv(this.addr,r),we(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=uo(sh):a=oh;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function xm(i,t,e){let n=this.cache,s=t.length,r=ho(e,s);ye(n,r)||(i.uniform1iv(this.addr,r),we(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||rh,r[a])}function vm(i){switch(i){case 5126:return tm;case 35664:return em;case 35665:return nm;case 35666:return im;case 35674:return sm;case 35675:return rm;case 35676:return am;case 5124:case 35670:return om;case 35667:case 35671:return lm;case 35668:case 35672:return cm;case 35669:case 35673:return Am;case 5125:return hm;case 36294:return um;case 36295:return fm;case 36296:return dm;case 35678:case 36198:case 36298:case 36306:case 35682:return pm;case 35679:case 36299:case 36307:return mm;case 35680:case 36300:case 36308:case 36293:return gm;case 36289:case 36303:case 36311:case 36292:return xm}}var Ql=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=$p(e.type)}},zl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=vm(e.type)}},Gl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Nl=/(\w+)(\])?(\[|\.)?/g;function QA(i,t){i.seq.push(t),i.map[t.id]=t}function _m(i,t,e){let n=i.name,s=n.length;for(Nl.lastIndex=0;;){let r=Nl.exec(n),a=Nl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){QA(e,c===void 0?new Ql(o,i,t):new zl(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new Gl(o),QA(e,f)),e=f}}}var ns=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);_m(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function zA(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Mm=37297,Sm=0;function ym(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var GA=new Qt;function wm(i){Yt._getMatrix(GA,Yt.workingColorSpace,i);let t=`mat3( ${GA.elements.map(e=>e.toFixed(4))} )`;switch(Yt.getTransfer(i)){case xs:return[t,"LinearTransferOETF"];case jt:return[t,"sRGBTransferOETF"];default:return Lt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function VA(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+ym(i.getShaderSource(t),o)}else return r}function Cm(i,t){let e=wm(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Em={[Fs]:"Linear",[Ls]:"Reinhard",[Ns]:"Cineon",[Os]:"ACESFilmic",[Qs]:"AgX",[zs]:"Neutral",[ks]:"Custom"};function bm(i,t){let e=Em[t];return e===void 0?(Lt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var oo=new z;function Tm(){Yt.getLuminanceCoefficients(oo);let i=oo.x.toFixed(4),t=oo.y.toFixed(4),e=oo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Bm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(js).join(`
`)}function Im(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Rm(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function js(i){return i!==""}function HA(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function WA(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Dm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vl(i){return i.replace(Dm,Pm)}function Pm(i,t){let e=Ht[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Vl(e)}var Um=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function JA(i){return i.replace(Um,Fm)}function Fm(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function YA(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Lm={[Us]:"SHADOWMAP_TYPE_PCF",[$i]:"SHADOWMAP_TYPE_VSM"};function Nm(i){return Lm[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Om={[ni]:"ENVMAP_MODE_REFRACTION"};function km(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Om[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Qm={[hl]:"ENVMAP_BLENDING_MULTIPLY",[uA]:"ENVMAP_BLENDING_MIX",[fA]:"ENVMAP_BLENDING_ADD"};function zm(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Qm[i.combine]||"ENVMAP_BLENDING_NONE"}function Gm(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Nm(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",A=km(e),f=zm(e),h=Bm(e),g=Im(r),m=s.createProgram(),_,u,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(js).join(`
`),_.length>0&&(_+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(js).join(`
`),u.length>0&&(u+=`
`)):(_=[YA(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+A:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(js).join(`
`),u=[YA(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+A:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==En?"#define TONE_MAPPING":"",e.toneMapping!==En?Ht.tonemapping_pars_fragment:"",e.toneMapping!==En?bm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ht.colorspace_pars_fragment,Cm("linearToOutputTexel",e.outputColorSpace),Tm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(js).join(`
`)),a=Vl(a),a=HA(a,e),a=WA(a,e),o=Vl(o),o=HA(o,e),o=WA(o,e),a=JA(a),o=JA(o),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,_=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,u=["#define varying in",e.glslVersion===Cl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Cl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let y=p+_+a,B=p+u+o,C=zA(s,s.VERTEX_SHADER,y),E=zA(s,s.FRAGMENT_SHADER,B);s.attachShader(m,C),s.attachShader(m,E),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function M(T){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(m)||"",H=s.getShaderInfoLog(C)||"",D=s.getShaderInfoLog(E)||"",R=F.trim(),Q=H.trim(),Y=D.trim(),G=!0,tt=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,C,E);else{let N=VA(s,C,"vertex"),$=VA(s,E,"fragment");Ft("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+R+`
`+N+`
`+$)}else R!==""?Lt("WebGLProgram: Program Info Log:",R):(Q===""||Y==="")&&(tt=!1);tt&&(T.diagnostics={runnable:G,programLog:R,vertexShader:{log:Q,prefix:_},fragmentShader:{log:Y,prefix:u}})}s.deleteShader(C),s.deleteShader(E),d=new ns(s,m),S=Rm(s,m)}let d;this.getUniforms=function(){return d===void 0&&M(this),d};let S;this.getAttributes=function(){return S===void 0&&M(this),S};let U=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(m,Mm)),U},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Sm++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=C,this.fragmentShader=E,this}var Vm=0,Hl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Wl(t),e.set(t,n)),n}},Wl=class{constructor(t){this.id=Vm++,this.code=t,this.usedTimes=0}};function Hm(i){return i===ii||i===Xs||i===Ks}function Wm(i,t,e,n,s,r){let a=new zi,o=new Hl,l=new Set,c=[],A=new Map,f=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(d){return l.add(d),d===0?"uv":`uv${d}`}function m(d,S,U,T,F,H){let D=T.fog,R=F.geometry,Q=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?T.environment:null,Y=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,G=t.get(d.envMap||Q,Y),tt=h[d.type],N=n.precision;d.precision!==null&&(N=n.getMaxPrecision(d.precision),N!==d.precision&&Lt("WebGLProgram.getParameters:",d.precision,"not supported, using",N,"instead."));let $=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,W=$!==void 0?$.length:0,it=0;R.morphAttributes.position!==void 0&&(it=1),R.morphAttributes.normal!==void 0&&(it=2),R.morphAttributes.color!==void 0&&(it=3);let Z,L,X,ot;if(tt){let vt=Bn[tt];Z=vt.vertexShader,L=vt.fragmentShader}else{Z=d.vertexShader,L=d.fragmentShader;let vt=o.getVertexShaderStage(d),Vt=o.getFragmentShaderStage(d);o.update(d,vt,Vt),X=vt.id,ot=Vt.id}let gt=i.getRenderTarget(),nt=i.state.buffers.depth.getReversed(),Bt=F.isInstancedMesh===!0,Xt=F.isBatchedMesh===!0,yt=!!d.map,Pt=!!d.matcap,lt=!!G,St=lt&&G.isPMREMTexture===!0,Ut=!!d.aoMap,Wt=!!d.lightMap,fe=!!d.bumpMap&&d.wireframe===!1,te=!!d.normalMap,me=!!d.displacementMap,le=!!d.emissiveMap,Le=!!d.metalnessMap,Ge=!!d.roughnessMap,Ve=d.anisotropy>0,P=d.clearcoat>0,$e=d.diffuseRoughness>0,ce=d.dispersion>0,Ae=d.retroreflectivity>0,ut=d.iridescence>0,_e=d.sheen>0,Nt=d.transmission>0,zt=Ve&&!!d.anisotropyMap,w=P&&!!d.clearcoatMap,x=P&&!!d.clearcoatNormalMap,O=P&&!!d.clearcoatRoughnessMap,st=$e&&!!d.diffuseRoughnessMap,et=ut&&!!d.iridescenceMap,At=ut&&!!d.iridescenceThicknessMap,ft=_e&&!!d.sheenColorMap,q=_e&&!!d.sheenRoughnessMap,j=!!d.specularMap,ht=!!d.specularColorMap,wt=!!d.specularIntensityMap,b=Nt&&!!d.transmissionMap,K=Nt&&!!d.thicknessMap,rt=!!d.gradientMap,ct=!!d.alphaMap,mt=d.alphaTest>0,xt=!!d.alphaHash,Ot=!!d.extensions,at=En;d.toneMapped&&(gt===null||gt.isXRRenderTarget===!0)&&(at=i.toneMapping);let Gt=St?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Tt={shaderID:tt,shaderType:d.type,shaderName:d.name,vertexShader:Z,fragmentShader:L,defines:d.defines,customVertexShaderID:X,customFragmentShaderID:ot,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:N,batching:Xt,batchingColor:Xt&&F._colorsTexture!==null,instancing:Bt,instancingColor:Bt&&F.instanceColor!==null,instancingMorph:Bt&&F.morphTexture!==null,outputColorSpace:gt===null?i.outputColorSpace:gt.isXRRenderTarget===!0?gt.texture.colorSpace:Yt.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:yt,matcap:Pt,envMap:lt,envMapMode:lt&&G.mapping,envMapPMREM:St,envMapMaxLod:St?Gt.length-1:null,envMapSize:St?Gt[0].width:null,aoMap:Ut,lightMap:Wt,bumpMap:fe,normalMap:te,displacementMap:me,emissiveMap:le,normalMapObjectSpace:te&&d.normalMapType===mA,normalMapTangentSpace:te&&d.normalMapType===_l,packedNormalMap:te&&d.normalMapType===_l&&Hm(d.normalMap.format),metalnessMap:Le,roughnessMap:Ge,anisotropy:Ve,anisotropyMap:zt,clearcoat:P,clearcoatMap:w,clearcoatNormalMap:x,clearcoatRoughnessMap:O,diffuseRoughness:$e,diffuseRoughnessMap:st,dispersion:ce,retroreflection:Ae,iridescence:ut,iridescenceMap:et,iridescenceThicknessMap:At,sheen:_e,sheenColorMap:ft,sheenRoughnessMap:q,specularMap:j,specularColorMap:ht,specularIntensityMap:wt,transmission:Nt,transmissionMap:b,thicknessMap:K,gradientMap:rt,opaque:d.transparent===!1&&d.blending===ts&&d.alphaToCoverage===!1,alphaMap:ct,alphaTest:mt,alphaHash:xt,combine:d.combine,mapUv:yt&&g(d.map.channel),aoMapUv:Ut&&g(d.aoMap.channel),lightMapUv:Wt&&g(d.lightMap.channel),bumpMapUv:fe&&g(d.bumpMap.channel),normalMapUv:te&&g(d.normalMap.channel),displacementMapUv:me&&g(d.displacementMap.channel),emissiveMapUv:le&&g(d.emissiveMap.channel),metalnessMapUv:Le&&g(d.metalnessMap.channel),roughnessMapUv:Ge&&g(d.roughnessMap.channel),anisotropyMapUv:zt&&g(d.anisotropyMap.channel),clearcoatMapUv:w&&g(d.clearcoatMap.channel),clearcoatNormalMapUv:x&&g(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:O&&g(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:st&&g(d.diffuseRoughnessMap.channel),iridescenceMapUv:et&&g(d.iridescenceMap.channel),iridescenceThicknessMapUv:At&&g(d.iridescenceThicknessMap.channel),sheenColorMapUv:ft&&g(d.sheenColorMap.channel),sheenRoughnessMapUv:q&&g(d.sheenRoughnessMap.channel),specularMapUv:j&&g(d.specularMap.channel),specularColorMapUv:ht&&g(d.specularColorMap.channel),specularIntensityMapUv:wt&&g(d.specularIntensityMap.channel),transmissionMapUv:b&&g(d.transmissionMap.channel),thicknessMapUv:K&&g(d.thicknessMap.channel),alphaMapUv:ct&&g(d.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(te||Ve),vertexNormals:!!R.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!R.attributes.uv&&(yt||ct),fog:!!D,useFog:d.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||R.attributes.normal===void 0&&te===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:nt,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:it,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:H.filter(vt=>vt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:d.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:at,decodeVideoTexture:yt&&d.map.isVideoTexture===!0&&Yt.getTransfer(d.map.colorSpace)===jt,decodeVideoTextureEmissive:le&&d.emissiveMap.isVideoTexture===!0&&Yt.getTransfer(d.emissiveMap.colorSpace)===jt,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===nn,flipSided:d.side===Te,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:Ot&&d.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ot&&d.extensions.multiDraw===!0||Xt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return Tt.vertexUv1s=l.has(1),Tt.vertexUv2s=l.has(2),Tt.vertexUv3s=l.has(3),l.clear(),Tt}function _(d){let S=[];if(d.shaderID?S.push(d.shaderID):(S.push(d.customVertexShaderID),S.push(d.customFragmentShaderID)),d.defines!==void 0)for(let U in d.defines)S.push(U),S.push(d.defines[U]);return d.isRawShaderMaterial===!1&&(u(S,d),p(S,d)),S.push(d.customProgramCacheKey),S.join()}function u(d,S){d.push(S.precision),d.push(S.outputColorSpace),d.push(S.envMapMode),d.push(S.envMapPMREM),d.push(S.envMapMaxLod),d.push(S.envMapSize),d.push(S.mapUv),d.push(S.alphaMapUv),d.push(S.lightMapUv),d.push(S.aoMapUv),d.push(S.bumpMapUv),d.push(S.normalMapUv),d.push(S.displacementMapUv),d.push(S.emissiveMapUv),d.push(S.metalnessMapUv),d.push(S.roughnessMapUv),d.push(S.anisotropyMapUv),d.push(S.clearcoatMapUv),d.push(S.clearcoatNormalMapUv),d.push(S.clearcoatRoughnessMapUv),d.push(S.diffuseRoughnessMapUv),d.push(S.iridescenceMapUv),d.push(S.iridescenceThicknessMapUv),d.push(S.sheenColorMapUv),d.push(S.sheenRoughnessMapUv),d.push(S.specularMapUv),d.push(S.specularColorMapUv),d.push(S.specularIntensityMapUv),d.push(S.transmissionMapUv),d.push(S.thicknessMapUv),d.push(S.combine),d.push(S.fogExp2),d.push(S.sizeAttenuation),d.push(S.morphTargetsCount),d.push(S.numSunLights),d.push(S.numDirLights),d.push(S.numPointLights),d.push(S.numSpotLights),d.push(S.numSpotLightMaps),d.push(S.numHemiLights),d.push(S.numRectAreaLights),d.push(S.numSunLightShadows),d.push(S.numDirLightShadows),d.push(S.numPointLightShadows),d.push(S.numSpotLightShadows),d.push(S.numSpotLightShadowsWithMaps),d.push(S.numLightProbeGrids),d.push(S.shadowMapType),d.push(S.toneMapping),d.push(S.numClippingPlanes),d.push(S.numClipIntersection),d.push(S.depthPacking)}function p(d,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),d.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),d.push(a.mask)}function y(d){let S=h[d.type],U;if(S){let T=Bn[S];U=zn.clone(T.uniforms)}else U=d.uniforms;return U}function B(d,S){let U=A.get(S);return U!==void 0?++U.usedTimes:(U=new Gm(i,S,d,s),c.push(U),A.set(S,U)),U}function C(d){if(--d.usedTimes===0){let S=c.indexOf(d);c[S]=c[c.length-1],c.pop(),A.delete(d.cacheKey),d.destroy()}}function E(d){o.remove(d)}function M(){o.dispose()}return{getParameters:m,getProgramCacheKey:_,getUniforms:y,acquireProgram:B,releaseProgram:C,releaseShaderCache:E,programs:c,dispose:M}}function Jm(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Ym(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function XA(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function KA(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(h){let g=0;return h.isInstancedMesh&&(g+=2),h.isSkinnedMesh&&(g+=1),g}function o(h,g,m,_,u,p){let y=i[t];return y===void 0?(y={id:h.id,object:h,geometry:g,material:m,materialVariant:a(h),groupOrder:_,renderOrder:h.renderOrder,z:u,group:p},i[t]=y):(y.id=h.id,y.object=h,y.geometry=g,y.material=m,y.materialVariant=a(h),y.groupOrder=_,y.renderOrder=h.renderOrder,y.z=u,y.group=p),t++,y}function l(h,g,m,_,u,p,y){y.reversedDepth===!0&&(u=-u);let B=o(h,g,m,_,u,p);m.transmission>0?n.push(B):m.transparent===!0?s.push(B):e.push(B)}function c(h,g,m,_,u,p){let y=o(h,g,m,_,u,p);m.transmission>0?n.unshift(y):m.transparent===!0?s.unshift(y):e.unshift(y)}function A(h,g){e.length>1&&e.sort(h||Ym),n.length>1&&n.sort(g||XA),s.length>1&&s.sort(g||XA)}function f(){for(let h=t,g=i.length;h<g;h++){let m=i[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:A}}function Xm(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new KA,i.set(n,[a])):s>=r.length?(a=new KA,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Km(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new z,color:new It};break;case"SpotLight":e={position:new z,direction:new z,color:new It,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new It,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new It,groundColor:new It};break;case"RectAreaLight":e={color:new It,position:new z,halfWidth:new z,halfHeight:new z};break}return i[t.id]=e,e}}}function qm(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Zm=0;function jm(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function $m(i){let t=new Km,e=qm(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new z,r=new ee,a=new ee;function o(c){let A=0,f=0,h=0,g=0,m=0,_=0,u=0,p=0,y=0,B=0,C=0,E=0,M=0,d=0,S=0,U=0;c.sort(jm);for(let F=0,H=c.length;F<H;F++){let D=c[F],R=D.color,Q=D.intensity,Y=D.distance,G=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===ii?G=D.shadow.map.texture:G=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)A+=R.r*Q,f+=R.g*Q,h+=R.b*Q;else if(D.isSunLight){let tt=t.get(D);if(tt.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let N=D.shadow,$=e.get(D);$.shadowIntensity=N.intensity,$.shadowBias=N.bias,$.shadowNormalBias=N.normalBias,$.shadowRadius=N.radius,$.shadowMapSize.copy(N.mapSize).multiply(N.getFrameExtents()),n.sunShadow[m]=$,n.sunShadowMap[m]=G;let W=N.getViewportCount();for(let it=0;it<W;it++)n.sunShadowMatrix[_+it]=N.getMatrix(it),n.sunShadowCascade[_+it]=N._cascadeData[it];_+=W,m++}n.sun[g]=tt,g++}else if(D.isDirectionalLight){let tt=t.get(D);if(tt.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let N=D.shadow,$=e.get(D);$.shadowIntensity=N.intensity,$.shadowBias=N.bias,$.shadowNormalBias=N.normalBias,$.shadowRadius=N.radius,$.shadowMapSize=N.mapSize,n.directionalShadow[u]=$,n.directionalShadowMap[u]=G,n.directionalShadowMatrix[u]=D.shadow.matrix,E++}n.directional[u]=tt,u++}else if(D.isSpotLight){let tt=t.get(D);tt.position.setFromMatrixPosition(D.matrixWorld),tt.color.copy(R).multiplyScalar(Q),tt.distance=Y,tt.coneCos=Math.cos(D.angle),tt.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),tt.decay=D.decay,n.spot[y]=tt;let N=D.shadow;if(D.map&&(n.spotLightMap[S]=D.map,S++,N.updateMatrices(D),D.castShadow&&U++),n.spotLightMatrix[y]=N.matrix,D.castShadow){let $=e.get(D);$.shadowIntensity=N.intensity,$.shadowBias=N.bias,$.shadowNormalBias=N.normalBias,$.shadowRadius=N.radius,$.shadowMapSize=N.mapSize,n.spotShadow[y]=$,n.spotShadowMap[y]=G,d++}y++}else if(D.isRectAreaLight){let tt=t.get(D);tt.color.copy(R).multiplyScalar(Q),tt.halfWidth.set(D.width*.5,0,0),tt.halfHeight.set(0,D.height*.5,0),n.rectArea[B]=tt,B++}else if(D.isPointLight){let tt=t.get(D);if(tt.color.copy(D.color).multiplyScalar(D.intensity),tt.distance=D.distance,tt.decay=D.decay,D.castShadow){let N=D.shadow,$=e.get(D);$.shadowIntensity=N.intensity,$.shadowBias=N.bias,$.shadowNormalBias=N.normalBias,$.shadowRadius=N.radius,$.shadowMapSize=N.mapSize,$.shadowCameraNear=N.camera.near,$.shadowCameraFar=N.camera.far,n.pointShadow[p]=$,n.pointShadowMap[p]=G,n.pointShadowMatrix[p]=D.shadow.matrix,M++}n.point[p]=tt,p++}else if(D.isHemisphereLight){let tt=t.get(D);tt.skyColor.copy(D.color).multiplyScalar(Q),tt.groundColor.copy(D.groundColor).multiplyScalar(Q),n.hemi[C]=tt,C++}}B>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_t.LTC_FLOAT_1,n.rectAreaLTC2=_t.LTC_FLOAT_2):(n.rectAreaLTC1=_t.LTC_HALF_1,n.rectAreaLTC2=_t.LTC_HALF_2)),n.ambient[0]=A,n.ambient[1]=f,n.ambient[2]=h;let T=n.hash;(T.sunLength!==g||T.directionalLength!==u||T.pointLength!==p||T.spotLength!==y||T.rectAreaLength!==B||T.hemiLength!==C||T.numSunShadows!==m||T.numDirectionalShadows!==E||T.numPointShadows!==M||T.numSpotShadows!==d||T.numSpotMaps!==S)&&(n.sun.length=g,n.directional.length=u,n.spot.length=y,n.rectArea.length=B,n.point.length=p,n.hemi.length=C,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=d,n.spotShadowMap.length=d,n.spotLightMatrix.length=d+S-U,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=U,T.sunLength=g,T.directionalLength=u,T.pointLength=p,T.spotLength=y,T.rectAreaLength=B,T.hemiLength=C,T.numSunShadows=m,T.numDirectionalShadows=E,T.numPointShadows=M,T.numSpotShadows=d,T.numSpotMaps=S,n.version=Zm++)}function l(c,A){let f=0,h=0,g=0,m=0,_=0,u=0,p=A.matrixWorldInverse;for(let y=0,B=c.length;y<B;y++){let C=c[y];if(C.isSunLight){let E=n.sun[f];E.direction.setFromMatrixPosition(C.matrixWorld),E.direction.transformDirection(p),f++}else if(C.isDirectionalLight){let E=n.directional[h];E.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),h++}else if(C.isSpotLight){let E=n.spot[m];E.position.setFromMatrixPosition(C.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),m++}else if(C.isRectAreaLight){let E=n.rectArea[_];E.position.setFromMatrixPosition(C.matrixWorld),E.position.applyMatrix4(p),a.identity(),r.copy(C.matrixWorld),r.premultiply(p),a.extractRotation(r),E.halfWidth.set(C.width*.5,0,0),E.halfHeight.set(0,C.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),_++}else if(C.isPointLight){let E=n.point[g];E.position.setFromMatrixPosition(C.matrixWorld),E.position.applyMatrix4(p),g++}else if(C.isHemisphereLight){let E=n.hemi[u];E.direction.setFromMatrixPosition(C.matrixWorld),E.direction.transformDirection(p),u++}}}return{setup:o,setupView:l,state:n}}function qA(i){let t=new $m(i),e=[],n=[],s=[];function r(f){A.camera=f,e.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){n.push(f)}function l(){t.setup(e),s.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function c(f){t.setupView(e,f)}let A={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:A,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function tg(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new qA(i),t.set(s,[o])):r>=a.length?(o=new qA(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var eg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ng=`uniform sampler2D shadow_pass;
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
}`,ig=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],sg=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],ZA=new ee,Zs=new z,Ol=new z;function rg(i,t,e){let n=new pi,s=new Dt,r=new Dt,a=new ne,o=new oa,l=new la,c={},A=e.maxTextureSize,f={[ei]:Te,[Te]:ei,[nn]:nn},h=new ue({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Dt},radius:{value:4}},vertexShader:eg,fragmentShader:ng}),g=h.clone();g.defines.HORIZONTAL_PASS=1;let m=new ve;m.setAttribute("position",new Ee(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new be(m,h),u=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Us;let p=this.type;this.render=function(M,d,S){if(u.enabled===!1||u.autoUpdate===!1&&u.needsUpdate===!1||M.length===0)return;this.type===Yc&&(Lt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Us);let U=i.getRenderTarget(),T=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),H=i.state;H.setBlending(On),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let D=p!==this.type;D&&d.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(Q=>Q.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,Q=M.length;R<Q;R++){let Y=M[R],G=Y.shadow;if(G===void 0){Lt("WebGLShadowMap:",Y,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let tt=G.getFrameExtents();s.multiply(tt),r.copy(G.mapSize),(s.x>A||s.y>A)&&(s.x>A&&(r.x=Math.floor(A/tt.x),s.x=r.x*tt.x,G.mapSize.x=r.x),s.y>A&&(r.y=Math.floor(A/tt.y),s.y=r.y*tt.y,G.mapSize.y=r.y));let N=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=N,G.map===null||D===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===$i){if(Y.isPointLight){Lt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Se(s.x,s.y,{format:ii,type:Be,minFilter:ke,magFilter:ke,generateMipmaps:!1}),G.map.texture.name=Y.name+".shadowMap",G.map.depthTexture=new Nn(s.x,s.y,Qe),G.map.depthTexture.name=Y.name+".shadowMapDepth",G.map.depthTexture.format=_n,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=he,G.map.depthTexture.magFilter=he}else Y.isPointLight?(G.map=new $s(s.x),G.map.depthTexture=new Ts(s.x,hn)):(G.map=new Se(s.x,s.y),G.map.depthTexture=new Nn(s.x,s.y,hn)),G.map.depthTexture.name=Y.name+".shadowMap",G.map.depthTexture.format=_n,this.type===Us?(G.map.depthTexture.compareFunction=N?Sl:Ml,G.map.depthTexture.minFilter=ke,G.map.depthTexture.magFilter=ke):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=he,G.map.depthTexture.magFilter=he);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let $=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();Y.isPointLight!==!0&&G.updateMatrices(Y,S);let W=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:S.layers;for(let it=0;it<$;it++){let Z=G.getCamera(it);if(Y.isPointLight){let L=G.camera,X=G.matrix,ot=Y.distance||L.far;ot!==L.far&&(L.far=ot,L.updateProjectionMatrix()),Zs.setFromMatrixPosition(Y.matrixWorld),L.position.copy(Zs),Ol.copy(L.position),Ol.add(ig[it]),L.up.copy(sg[it]),L.lookAt(Ol),L.updateMatrixWorld(),X.makeTranslation(-Zs.x,-Zs.y,-Zs.z),ZA.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),G._frustum.setFromProjectionMatrix(ZA,L.coordinateSystem,L.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,it),i.clear();else{it===0&&(i.setRenderTarget(G.map),i.clear());let L=G.getViewport(it);a.set(r.x*L.x,r.y*L.y,r.x*L.z,r.y*L.w),H.viewport(a)}n=G.getFrustum(it),C(d,S,Z,Y,W,this.type)}G.isPointLightShadow!==!0&&this.type===$i&&y(G,S),G.needsUpdate=!1}p=this.type,u.needsUpdate=!1,i.setRenderTarget(U,T,F)};function y(M,d){let S=t.update(_);h.defines.VSM_SAMPLES!==M.blurSamples&&(h.defines.VSM_SAMPLES=M.blurSamples,g.defines.VSM_SAMPLES=M.blurSamples,h.needsUpdate=!0,g.needsUpdate=!0),M.mapPass===null?M.mapPass=new Se(s.x,s.y,{format:ii,type:Be}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),h.uniforms.shadow_pass.value=M.map.depthTexture,h.uniforms.resolution.value.set(M.map.width,M.map.height),h.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(d,null,S,h,_,null),g.uniforms.shadow_pass.value=M.mapPass.texture,g.uniforms.resolution.value.set(M.map.width,M.map.height),g.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(d,null,S,g,_,null)}function B(M,d,S,U){let T=null,F=S.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(F!==void 0)T=F;else if(T=S.isPointLight===!0?l:o,i.localClippingEnabled&&d.clipShadows===!0&&Array.isArray(d.clippingPlanes)&&d.clippingPlanes.length!==0||d.displacementMap&&d.displacementScale!==0||d.alphaMap&&d.alphaTest>0||d.map&&d.alphaTest>0||d.alphaToCoverage===!0){let H=T.uuid,D=d.uuid,R=c[H];R===void 0&&(R={},c[H]=R);let Q=R[D];Q===void 0&&(Q=T.clone(),R[D]=Q,d.addEventListener("dispose",E)),T=Q}if(T.visible=d.visible,T.wireframe=d.wireframe,U===$i?T.side=d.shadowSide!==null?d.shadowSide:d.side:T.side=d.shadowSide!==null?d.shadowSide:f[d.side],T.alphaMap=d.alphaMap,T.alphaTest=d.alphaToCoverage===!0?.5:d.alphaTest,T.map=d.map,T.clipShadows=d.clipShadows,T.clippingPlanes=d.clippingPlanes,T.clipIntersection=d.clipIntersection,T.displacementMap=d.displacementMap,T.displacementScale=d.displacementScale,T.displacementBias=d.displacementBias,T.wireframeLinewidth=d.wireframeLinewidth,T.linewidth=d.linewidth,S.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let H=i.properties.get(T);H.light=S}return T}function C(M,d,S,U,T,F){if(M.visible===!1)return;if(M.layers.test(T)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&F===$i)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,M.matrixWorld);let R=t.update(M),Q=M.material;if(Array.isArray(Q)){let Y=R.groups;for(let G=0,tt=Y.length;G<tt;G++){let N=Y[G],$=Q[N.materialIndex];if($&&$.visible){let W=B(M,$,U,F);M.onBeforeShadow(i,M,d,S,R,W,N),i.renderBufferDirect(S,null,R,W,M,N),M.onAfterShadow(i,M,d,S,R,W,N)}}}else if(Q.visible){let Y=B(M,Q,U,F);M.onBeforeShadow(i,M,d,S,R,Y,null),i.renderBufferDirect(S,null,R,Y,M,null),M.onAfterShadow(i,M,d,S,R,Y,null)}}let D=M.children;for(let R=0,Q=D.length;R<Q;R++)C(D[R],d,S,U,T,F)}function E(M){M.target.removeEventListener("dispose",E);for(let S in c){let U=c[S],T=M.target.uuid;T in U&&(U[T].dispose(),delete U[T])}}}function ag(i,t){function e(){let b=!1,K=new ne,rt=null,ct=new ne(0,0,0,0);return{setMask:function(mt){rt!==mt&&!b&&(i.colorMask(mt,mt,mt,mt),rt=mt)},setLocked:function(mt){b=mt},setClear:function(mt,xt,Ot,at,Gt){Gt===!0&&(mt*=at,xt*=at,Ot*=at),K.set(mt,xt,Ot,at),ct.equals(K)===!1&&(i.clearColor(mt,xt,Ot,at),ct.copy(K))},reset:function(){b=!1,rt=null,ct.set(-1,0,0,0)}}}function n(){let b=!1,K=!1,rt=null,ct=null,mt=null;return{setReversed:function(xt){if(K!==xt){let Ot=t.get("EXT_clip_control");xt?Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.ZERO_TO_ONE_EXT):Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.NEGATIVE_ONE_TO_ONE_EXT),K=xt;let at=mt;mt=null,this.setClear(at)}},getReversed:function(){return K},setTest:function(xt){xt?nt(i.DEPTH_TEST):Bt(i.DEPTH_TEST)},setMask:function(xt){rt!==xt&&!b&&(i.depthMask(xt),rt=xt)},setFunc:function(xt){if(K&&(xt=bA[xt]),ct!==xt){switch(xt){case Gr:i.depthFunc(i.NEVER);break;case Vr:i.depthFunc(i.ALWAYS);break;case Hr:i.depthFunc(i.LESS);break;case Oi:i.depthFunc(i.LEQUAL);break;case Wr:i.depthFunc(i.EQUAL);break;case Jr:i.depthFunc(i.GEQUAL);break;case Yr:i.depthFunc(i.GREATER);break;case Xr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ct=xt}},setLocked:function(xt){b=xt},setClear:function(xt){mt!==xt&&(mt=xt,K&&(xt=1-xt),i.clearDepth(xt))},reset:function(){b=!1,rt=null,ct=null,mt=null,K=!1}}}function s(){let b=!1,K=null,rt=null,ct=null,mt=null,xt=null,Ot=null,at=null,Gt=null;return{setTest:function(Tt){b||(Tt?nt(i.STENCIL_TEST):Bt(i.STENCIL_TEST))},setMask:function(Tt){K!==Tt&&!b&&(i.stencilMask(Tt),K=Tt)},setFunc:function(Tt,vt,Vt){(rt!==Tt||ct!==vt||mt!==Vt)&&(i.stencilFunc(Tt,vt,Vt),rt=Tt,ct=vt,mt=Vt)},setOp:function(Tt,vt,Vt){(xt!==Tt||Ot!==vt||at!==Vt)&&(i.stencilOp(Tt,vt,Vt),xt=Tt,Ot=vt,at=Vt)},setLocked:function(Tt){b=Tt},setClear:function(Tt){Gt!==Tt&&(i.clearStencil(Tt),Gt=Tt)},reset:function(){b=!1,K=null,rt=null,ct=null,mt=null,xt=null,Ot=null,at=null,Gt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,A={},f={},h={},g=new WeakMap,m=[],_=null,u=!1,p=null,y=null,B=null,C=null,E=null,M=null,d=null,S=new It(0,0,0),U=0,T=!1,F=null,H=null,D=null,R=null,Q=null,Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,tt=0,N=i.getParameter(i.VERSION);N.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(N)[1]),G=tt>=1):N.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),G=tt>=2);let $=null,W={},it=i.getParameter(i.SCISSOR_BOX),Z=i.getParameter(i.VIEWPORT),L=new ne().fromArray(it),X=new ne().fromArray(Z);function ot(b,K,rt,ct){let mt=new Uint8Array(4),xt=i.createTexture();i.bindTexture(b,xt),i.texParameteri(b,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(b,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ot=0;Ot<rt;Ot++)b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY?i.texImage3D(K,0,i.RGBA,1,1,ct,0,i.RGBA,i.UNSIGNED_BYTE,mt):i.texImage2D(K+Ot,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,mt);return xt}let gt={};gt[i.TEXTURE_2D]=ot(i.TEXTURE_2D,i.TEXTURE_2D,1),gt[i.TEXTURE_CUBE_MAP]=ot(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),gt[i.TEXTURE_2D_ARRAY]=ot(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),gt[i.TEXTURE_3D]=ot(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),nt(i.DEPTH_TEST),a.setFunc(Oi),te(!1),me(al),nt(i.CULL_FACE),Wt(On);function nt(b){A[b]!==!0&&(i.enable(b),A[b]=!0)}function Bt(b){A[b]!==!1&&(i.disable(b),A[b]=!1)}function Xt(b,K){return b===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===K&&h[i.READ_FRAMEBUFFER]===K?!1:(i.bindFramebuffer(i.FRAMEBUFFER,K),h[i.DRAW_FRAMEBUFFER]=K,h[i.READ_FRAMEBUFFER]=K,!0):h[b]===K?!1:(i.bindFramebuffer(b,K),h[b]=K,!0)}function yt(b){return b===i.FRAMEBUFFER&&(b=i.DRAW_FRAMEBUFFER),h[b]||null}function Pt(b,K){let rt=m,ct=!1;if(b){rt=g.get(K),rt===void 0&&(rt=[],g.set(K,rt));let mt=b.textures;if(rt.length!==mt.length||rt[0]!==i.COLOR_ATTACHMENT0){for(let xt=0,Ot=mt.length;xt<Ot;xt++)rt[xt]=i.COLOR_ATTACHMENT0+xt;rt.length=mt.length,ct=!0}}else rt[0]!==i.BACK&&(rt[0]=i.BACK,ct=!0);ct&&i.drawBuffers(rt)}function lt(b){return _!==b?(i.useProgram(b),_=b,!0):!1}let St={[gi]:i.FUNC_ADD,[Kc]:i.FUNC_SUBTRACT,[qc]:i.FUNC_REVERSE_SUBTRACT};St[Zc]=i.MIN,St[jc]=i.MAX;let Ut={[$c]:i.ZERO,[tA]:i.ONE,[eA]:i.SRC_COLOR,[cl]:i.SRC_ALPHA,[oA]:i.SRC_ALPHA_SATURATE,[rA]:i.DST_COLOR,[iA]:i.DST_ALPHA,[nA]:i.ONE_MINUS_SRC_COLOR,[Al]:i.ONE_MINUS_SRC_ALPHA,[aA]:i.ONE_MINUS_DST_COLOR,[sA]:i.ONE_MINUS_DST_ALPHA,[lA]:i.CONSTANT_COLOR,[cA]:i.ONE_MINUS_CONSTANT_COLOR,[AA]:i.CONSTANT_ALPHA,[hA]:i.ONE_MINUS_CONSTANT_ALPHA};function Wt(b,K,rt,ct,mt,xt,Ot,at,Gt,Tt){if(b===On){u===!0&&(Bt(i.BLEND),u=!1);return}if(u===!1&&(nt(i.BLEND),u=!0),b!==Xc){if(b!==p||Tt!==T){if((y!==gi||E!==gi)&&(i.blendEquation(i.FUNC_ADD),y=gi,E=gi),Tt)switch(b){case ts:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Cn:i.blendFunc(i.ONE,i.ONE);break;case ol:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ll:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ft("WebGLState: Invalid blending: ",b);break}else switch(b){case ts:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Cn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ol:Ft("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ll:Ft("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ft("WebGLState: Invalid blending: ",b);break}B=null,C=null,M=null,d=null,S.set(0,0,0),U=0,p=b,T=Tt}return}mt=mt||K,xt=xt||rt,Ot=Ot||ct,(K!==y||mt!==E)&&(i.blendEquationSeparate(St[K],St[mt]),y=K,E=mt),(rt!==B||ct!==C||xt!==M||Ot!==d)&&(i.blendFuncSeparate(Ut[rt],Ut[ct],Ut[xt],Ut[Ot]),B=rt,C=ct,M=xt,d=Ot),(at.equals(S)===!1||Gt!==U)&&(i.blendColor(at.r,at.g,at.b,Gt),S.copy(at),U=Gt),p=b,T=!1}function fe(b,K){b.side===nn?Bt(i.CULL_FACE):nt(i.CULL_FACE);let rt=b.side===Te;K&&(rt=!rt),te(rt),b.blending===ts&&b.transparent===!1?Wt(On):Wt(b.blending,b.blendEquation,b.blendSrc,b.blendDst,b.blendEquationAlpha,b.blendSrcAlpha,b.blendDstAlpha,b.blendColor,b.blendAlpha,b.premultipliedAlpha),a.setFunc(b.depthFunc),a.setTest(b.depthTest),a.setMask(b.depthWrite),r.setMask(b.colorWrite);let ct=b.stencilWrite;o.setTest(ct),ct&&(o.setMask(b.stencilWriteMask),o.setFunc(b.stencilFunc,b.stencilRef,b.stencilFuncMask),o.setOp(b.stencilFail,b.stencilZFail,b.stencilZPass)),Le(b.polygonOffset,b.polygonOffsetFactor,b.polygonOffsetUnits),b.alphaToCoverage===!0?nt(i.SAMPLE_ALPHA_TO_COVERAGE):Bt(i.SAMPLE_ALPHA_TO_COVERAGE)}function te(b){F!==b&&(b?i.frontFace(i.CW):i.frontFace(i.CCW),F=b)}function me(b){b!==Wc?(nt(i.CULL_FACE),b!==H&&(b===al?i.cullFace(i.BACK):b===Jc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Bt(i.CULL_FACE),H=b}function le(b){b!==D&&(G&&i.lineWidth(b),D=b)}function Le(b,K,rt){b?(nt(i.POLYGON_OFFSET_FILL),(R!==K||Q!==rt)&&(R=K,Q=rt,a.getReversed()&&(K=-K,rt=-rt),i.polygonOffset(K,rt))):Bt(i.POLYGON_OFFSET_FILL)}function Ge(b){b?nt(i.SCISSOR_TEST):Bt(i.SCISSOR_TEST)}function Ve(b){b===void 0&&(b=i.TEXTURE0+Y-1),$!==b&&(i.activeTexture(b),$=b)}function P(b,K,rt){rt===void 0&&($===null?rt=i.TEXTURE0+Y-1:rt=$);let ct=W[rt];ct===void 0&&(ct={type:void 0,texture:void 0},W[rt]=ct),(ct.type!==b||ct.texture!==K)&&($!==rt&&(i.activeTexture(rt),$=rt),i.bindTexture(b,K||gt[b]),ct.type=b,ct.texture=K)}function $e(){let b=W[$];b!==void 0&&b.type!==void 0&&(i.bindTexture(b.type,null),b.type=void 0,b.texture=void 0)}function ce(){try{i.compressedTexImage2D(...arguments)}catch(b){Ft("WebGLState:",b)}}function Ae(){try{i.compressedTexImage3D(...arguments)}catch(b){Ft("WebGLState:",b)}}function ut(){try{i.texSubImage2D(...arguments)}catch(b){Ft("WebGLState:",b)}}function _e(){try{i.texSubImage3D(...arguments)}catch(b){Ft("WebGLState:",b)}}function Nt(){try{i.compressedTexSubImage2D(...arguments)}catch(b){Ft("WebGLState:",b)}}function zt(){try{i.compressedTexSubImage3D(...arguments)}catch(b){Ft("WebGLState:",b)}}function w(){try{i.texStorage2D(...arguments)}catch(b){Ft("WebGLState:",b)}}function x(){try{i.texStorage3D(...arguments)}catch(b){Ft("WebGLState:",b)}}function O(){try{i.texImage2D(...arguments)}catch(b){Ft("WebGLState:",b)}}function st(){try{i.texImage3D(...arguments)}catch(b){Ft("WebGLState:",b)}}function et(b){return f[b]!==void 0?f[b]:i.getParameter(b)}function At(b,K){f[b]!==K&&(i.pixelStorei(b,K),f[b]=K)}function ft(b){L.equals(b)===!1&&(i.scissor(b.x,b.y,b.z,b.w),L.copy(b))}function q(b){X.equals(b)===!1&&(i.viewport(b.x,b.y,b.z,b.w),X.copy(b))}function j(b,K){let rt=c.get(K);rt===void 0&&(rt=new WeakMap,c.set(K,rt));let ct=rt.get(b);ct===void 0&&(ct=i.getUniformBlockIndex(K,b.name),i.uniformBlockBinding(K,ct,ct),rt.set(b,ct))}function ht(b,K,rt){let mt=c.get(K).get(b);l[mt]!==rt&&(i.bindBufferBase(i.UNIFORM_BUFFER,mt,rt),l[mt]=rt)}function wt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),A={},f={},$=null,W={},h={},l={},g=new WeakMap,m=[],_=null,u=!1,p=null,y=null,B=null,C=null,E=null,M=null,d=null,S=new It(0,0,0),U=0,T=!1,F=null,H=null,D=null,R=null,Q=null,L.set(0,0,i.canvas.width,i.canvas.height),X.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:nt,disable:Bt,bindFramebuffer:Xt,getBoundFramebuffer:yt,drawBuffers:Pt,useProgram:lt,setBlending:Wt,setMaterial:fe,setFlipSided:te,setCullFace:me,setLineWidth:le,setPolygonOffset:Le,setScissorTest:Ge,activeTexture:Ve,bindTexture:P,unbindTexture:$e,compressedTexImage2D:ce,compressedTexImage3D:Ae,texImage2D:O,texImage3D:st,pixelStorei:At,getParameter:et,updateUBOMapping:j,uniformBlockBinding:ht,texStorage2D:w,texStorage3D:x,texSubImage2D:ut,texSubImage3D:_e,compressedTexSubImage2D:Nt,compressedTexSubImage3D:zt,scissor:ft,viewport:q,reset:wt}}function og(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Dt,A=new WeakMap,f=new Set,h,g=new WeakMap,m=new Set,_=new FinalizationRegistry(w=>m.delete(w)),u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(w,x){return u?new OffscreenCanvas(w,x):_s("canvas")}function y(w,x,O){let st=1,et=zt(w);if((et.width>O||et.height>O)&&(st=O/Math.max(et.width,et.height)),st<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let At=Math.floor(st*et.width),ft=Math.floor(st*et.height);h===void 0&&(h=p(At,ft));let q=x?p(At,ft):h;return q.width=At,q.height=ft,q.getContext("2d").drawImage(w,0,0,At,ft),Lt("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+At+"x"+ft+")."),q}else return"data"in w&&Lt("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),w;return w}function B(w){return w.type===Qe&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:w.generateMipmaps}function C(w){i.generateMipmap(w)}function E(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(w,x,O,st,et,At=!1){if(w!==null){if(i[w]!==void 0)return i[w];Lt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let ft;st&&(ft=t.get("EXT_texture_norm16"),ft||Lt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let q=x;if(x===i.RED&&(O===i.FLOAT&&(q=i.R32F),O===i.HALF_FLOAT&&(q=i.R16F),O===i.UNSIGNED_BYTE&&(q=i.R8),O===i.UNSIGNED_SHORT&&ft&&(q=ft.R16_EXT),O===i.SHORT&&ft&&(q=ft.R16_SNORM_EXT)),x===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(q=i.R8UI),O===i.UNSIGNED_SHORT&&(q=i.R16UI),O===i.UNSIGNED_INT&&(q=i.R32UI),O===i.BYTE&&(q=i.R8I),O===i.SHORT&&(q=i.R16I),O===i.INT&&(q=i.R32I)),x===i.RG&&(O===i.FLOAT&&(q=i.RG32F),O===i.HALF_FLOAT&&(q=i.RG16F),O===i.UNSIGNED_BYTE&&(q=i.RG8),O===i.UNSIGNED_SHORT&&ft&&(q=ft.RG16_EXT),O===i.SHORT&&ft&&(q=ft.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(q=i.RG8UI),O===i.UNSIGNED_SHORT&&(q=i.RG16UI),O===i.UNSIGNED_INT&&(q=i.RG32UI),O===i.BYTE&&(q=i.RG8I),O===i.SHORT&&(q=i.RG16I),O===i.INT&&(q=i.RG32I)),x===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(q=i.RGB8UI),O===i.UNSIGNED_SHORT&&(q=i.RGB16UI),O===i.UNSIGNED_INT&&(q=i.RGB32UI),O===i.BYTE&&(q=i.RGB8I),O===i.SHORT&&(q=i.RGB16I),O===i.INT&&(q=i.RGB32I)),x===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),O===i.UNSIGNED_INT&&(q=i.RGBA32UI),O===i.BYTE&&(q=i.RGBA8I),O===i.SHORT&&(q=i.RGBA16I),O===i.INT&&(q=i.RGBA32I)),x===i.RGB&&(O===i.UNSIGNED_SHORT&&ft&&(q=ft.RGB16_EXT),O===i.SHORT&&ft&&(q=ft.RGB16_SNORM_EXT),O===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),O===i.UNSIGNED_INT_10F_11F_11F_REV&&(q=i.R11F_G11F_B10F)),x===i.RGBA){let j=At?xs:Yt.getTransfer(et);O===i.FLOAT&&(q=i.RGBA32F),O===i.HALF_FLOAT&&(q=i.RGBA16F),O===i.UNSIGNED_BYTE&&(q=j===jt?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT&&ft&&(q=ft.RGBA16_EXT),O===i.SHORT&&ft&&(q=ft.RGBA16_SNORM_EXT),O===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function d(w,x){let O;return w?x===null||x===hn||x===vi?O=i.DEPTH24_STENCIL8:x===Qe?O=i.DEPTH32F_STENCIL8:x===es&&(O=i.DEPTH24_STENCIL8,Lt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===hn||x===vi?O=i.DEPTH_COMPONENT24:x===Qe?O=i.DEPTH_COMPONENT32F:x===es&&(O=i.DEPTH_COMPONENT16),O}function S(w,x){return B(w)===!0||w.isFramebufferTexture&&w.minFilter!==he&&w.minFilter!==ke?Math.log2(Math.max(x.width,x.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?x.mipmaps.length:1}function U(w){let x=new WeakRef(w);n.get(w).__ref=x,m.add(x),_.register(w,x,x)}function T(w){let x=n.get(w).__ref;x!==void 0&&(m.delete(x),_.unregister(x))}function F(w){D(w.target)}function H(w){R(w.target)}function D(w){w.removeEventListener("dispose",F),T(w),Y(w),w.isVideoTexture&&A.delete(w),w.isHTMLTexture&&f.delete(w)}function R(w){w.removeEventListener("dispose",H),T(w),tt(w)}function Q(){for(let w of m){let x=w.deref();x!==void 0&&(x.isRenderTarget===!0?R(x):D(x))}m.clear(),f.clear()}function Y(w){let x=n.get(w);if(x.__webglInit===void 0)return;let O=w.source,st=g.get(O);if(st){let et=st[x.__cacheKey];et.usedTimes--,et.usedTimes===0&&G(w),Object.keys(st).length===0&&g.delete(O)}n.remove(w)}function G(w){let x=n.get(w);i.deleteTexture(x.__webglTexture);let O=w.source,st=g.get(O);delete st[x.__cacheKey],a.memory.textures--}function tt(w){let x=n.get(w);x.__depthDisposeCallback&&x.__depthDisposeCallback();let O=w.depthTexture;if(O&&O.renderTarget===w&&D(O),w.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(x.__webglFramebuffer[et]))for(let At=0;At<x.__webglFramebuffer[et].length;At++)i.deleteFramebuffer(x.__webglFramebuffer[et][At]);else i.deleteFramebuffer(x.__webglFramebuffer[et]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[et])}else{if(Array.isArray(x.__webglFramebuffer))for(let et=0;et<x.__webglFramebuffer.length;et++)i.deleteFramebuffer(x.__webglFramebuffer[et]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let et=0;et<x.__webglColorRenderbuffer.length;et++)x.__webglColorRenderbuffer[et]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[et]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let st=w.textures;for(let et=0,At=st.length;et<At;et++){let ft=n.get(st[et]);ft.__webglTexture&&(i.deleteTexture(ft.__webglTexture),a.memory.textures--),n.remove(st[et])}n.remove(w)}let N=0;function $(){N=0}function W(){return N}function it(w){N=w}function Z(){let w=N;return w>=s.maxTextures&&Lt("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+s.maxTextures),N+=1,w}function L(w){let x=[];return x.push(w.wrapS),x.push(w.wrapT),x.push(w.wrapR||0),x.push(w.magFilter),x.push(w.minFilter),x.push(w.anisotropy),x.push(w.internalFormat),x.push(w.format),x.push(w.type),x.push(w.generateMipmaps),x.push(w.mipmapsAutoUpdate),x.push(w.premultiplyAlpha),x.push(w.flipY),x.push(w.unpackAlignment),x.push(w.colorSpace),x.join()}function X(w,x){let O=n.get(w);if(w.isVideoTexture&&_e(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&O.__version!==w.version){let st=w.image;if(st===null)Lt("WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)Lt("WebGLRenderer: Texture marked for update but image is incomplete");else{Wt(O,w,x);return}}else w.isExternalTexture&&(O.__webglTexture=w.sourceTexture?w.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+x)}function ot(w,x){let O=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&O.__version!==w.version){Wt(O,w,x);return}else w.isExternalTexture&&(O.__webglTexture=w.sourceTexture?w.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+x)}function gt(w,x){let O=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&O.__version!==w.version){Wt(O,w,x);return}e.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+x)}function nt(w,x){let O=n.get(w);if(w.version>0&&O.__version!==w.version){fe(O,w,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+x)}let Bt={[Kr]:i.REPEAT,[gn]:i.CLAMP_TO_EDGE,[qr]:i.MIRRORED_REPEAT},Xt={[he]:i.NEAREST,[Ma]:i.NEAREST_MIPMAP_NEAREST,[fl]:i.NEAREST_MIPMAP_LINEAR,[ke]:i.LINEAR,[dA]:i.LINEAR_MIPMAP_NEAREST,[xi]:i.LINEAR_MIPMAP_LINEAR},yt={[xA]:i.NEVER,[yl]:i.ALWAYS,[vA]:i.LESS,[Ml]:i.LEQUAL,[_A]:i.EQUAL,[Sl]:i.GEQUAL,[MA]:i.GREATER,[SA]:i.NOTEQUAL};function Pt(w,x){let O=x.magFilter,st=x.minFilter;if(x.type===Qe&&x.format!==_n&&x.format!==bn&&t.has("OES_texture_float_linear")===!1&&((O!==he||st!==he&&st!==Ma)&&xn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),O=he,st=st!==he&&st!==ke&&x.mipmaps.length>0?Ma:he),i.texParameteri(w,i.TEXTURE_WRAP_S,Bt[x.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,Bt[x.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,Bt[x.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,Xt[O]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,Xt[st]),x.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,yt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===he||x.minFilter!==fl&&x.minFilter!==xi||x.type===Qe&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let et=t.get("EXT_texture_filter_anisotropic");i.texParameterf(w,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function lt(w,x){let O=!1;w.__webglInit===void 0&&(w.__webglInit=!0,x.addEventListener("dispose",F),U(x));let st=x.source,et=g.get(st);et===void 0&&(et={},g.set(st,et));let At=L(x);if(At!==w.__cacheKey){et[At]===void 0&&(et[At]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,O=!0),et[At].usedTimes++;let ft=et[w.__cacheKey];ft!==void 0&&(et[w.__cacheKey].usedTimes--,ft.usedTimes===0&&G(x)),w.__cacheKey=At,w.__webglTexture=et[At].texture}return O}function St(w,x,O){return Math.floor(Math.floor(w/O)/x)}function Ut(w,x,O,st){let At=w.updateRanges;if(At.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,O,st,x.data);else{At.sort((wt,b)=>wt.start-b.start);let ft=0;for(let wt=1;wt<At.length;wt++){let b=At[ft],K=At[wt],rt=b.start+b.count,ct=St(K.start,x.width,4),mt=St(b.start,x.width,4);K.start<=rt+1&&ct===mt&&St(K.start+K.count-1,x.width,4)===ct?b.count=Math.max(b.count,K.start+K.count-b.start):(++ft,At[ft]=K)}At.length=ft+1;let q=e.getParameter(i.UNPACK_ROW_LENGTH),j=e.getParameter(i.UNPACK_SKIP_PIXELS),ht=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let wt=0,b=At.length;wt<b;wt++){let K=At[wt],rt=Math.floor(K.start/4),ct=Math.ceil(K.count/4),mt=rt%x.width,xt=Math.floor(rt/x.width),Ot=ct,at=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,mt),e.pixelStorei(i.UNPACK_SKIP_ROWS,xt),e.texSubImage2D(i.TEXTURE_2D,0,mt,xt,Ot,at,O,st,x.data)}w.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,q),e.pixelStorei(i.UNPACK_SKIP_PIXELS,j),e.pixelStorei(i.UNPACK_SKIP_ROWS,ht)}}function Wt(w,x,O){let st=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(st=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(st=i.TEXTURE_3D);let et=lt(w,x),At=x.source;e.bindTexture(st,w.__webglTexture,i.TEXTURE0+O);let ft=n.get(At);if(At.version!==ft.__version||et===!0){if(e.activeTexture(i.TEXTURE0+O),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let at=Yt.getPrimaries(Yt.workingColorSpace),Gt=x.colorSpace===Qn?null:Yt.getPrimaries(x.colorSpace),Tt=x.colorSpace===Qn||at===Gt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt)}e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let j=y(x.image,!1,s.maxTextureSize);j=Nt(x,j);let ht=r.convert(x.format,x.colorSpace),wt=r.convert(x.type),b=M(x.internalFormat,ht,wt,x.normalized,x.colorSpace,x.isVideoTexture);Pt(st,x);let K,rt=x.mipmaps,ct=x.isVideoTexture!==!0,mt=ft.__version===void 0||et===!0,xt=At.dataReady,Ot=S(x,j);if(x.isDepthTexture)b=d(x.format===bn,x.type),mt&&(ct?e.texStorage2D(i.TEXTURE_2D,1,b,j.width,j.height):e.texImage2D(i.TEXTURE_2D,0,b,j.width,j.height,0,ht,wt,null));else if(x.isDataTexture)if(rt.length>0){ct&&mt&&e.texStorage2D(i.TEXTURE_2D,Ot,b,rt[0].width,rt[0].height);for(let at=0,Gt=rt.length;at<Gt;at++)K=rt[at],ct?xt&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,K.width,K.height,ht,wt,K.data):e.texImage2D(i.TEXTURE_2D,at,b,K.width,K.height,0,ht,wt,K.data);x.generateMipmaps=!1}else ct?(mt&&e.texStorage2D(i.TEXTURE_2D,Ot,b,j.width,j.height),xt&&Ut(x,j,ht,wt)):e.texImage2D(i.TEXTURE_2D,0,b,j.width,j.height,0,ht,wt,j.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){ct&&mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ot,b,rt[0].width,rt[0].height,j.depth);for(let at=0,Gt=rt.length;at<Gt;at++)if(K=rt[at],x.format!==un)if(ht!==null)if(ct){if(xt)if(x.layerUpdates.size>0){let Tt=Rl(K.width,K.height,x.format,x.type);for(let vt of x.layerUpdates){let Vt=K.data.subarray(vt*Tt/K.data.BYTES_PER_ELEMENT,(vt+1)*Tt/K.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,vt,K.width,K.height,1,ht,Vt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,K.width,K.height,j.depth,ht,K.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,at,b,K.width,K.height,j.depth,0,K.data,0,0);else Lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ct?xt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,K.width,K.height,j.depth,ht,wt,K.data):e.texImage3D(i.TEXTURE_2D_ARRAY,at,b,K.width,K.height,j.depth,0,ht,wt,K.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{ct&&mt&&e.texStorage2D(i.TEXTURE_2D,Ot,b,rt[0].width,rt[0].height);for(let at=0,Gt=rt.length;at<Gt;at++)K=rt[at],x.format!==un?ht!==null?ct?xt&&e.compressedTexSubImage2D(i.TEXTURE_2D,at,0,0,K.width,K.height,ht,K.data):e.compressedTexImage2D(i.TEXTURE_2D,at,b,K.width,K.height,0,K.data):Lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ct?xt&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,K.width,K.height,ht,wt,K.data):e.texImage2D(i.TEXTURE_2D,at,b,K.width,K.height,0,ht,wt,K.data)}else if(x.isDataArrayTexture)if(ct){if(mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ot,b,j.width,j.height,j.depth),xt)if(x.layerUpdates.size>0){let at=Rl(j.width,j.height,x.format,x.type);for(let Gt of x.layerUpdates){let Tt=j.data.subarray(Gt*at/j.data.BYTES_PER_ELEMENT,(Gt+1)*at/j.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Gt,j.width,j.height,1,ht,wt,Tt)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,ht,wt,j.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,b,j.width,j.height,j.depth,0,ht,wt,j.data);else if(x.isData3DTexture)ct?(mt&&e.texStorage3D(i.TEXTURE_3D,Ot,b,j.width,j.height,j.depth),xt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,ht,wt,j.data)):e.texImage3D(i.TEXTURE_3D,0,b,j.width,j.height,j.depth,0,ht,wt,j.data);else if(x.isFramebufferTexture){if(mt)if(ct)e.texStorage2D(i.TEXTURE_2D,Ot,b,j.width,j.height);else{let at=j.width,Gt=j.height;for(let Tt=0;Tt<Ot;Tt++)e.texImage2D(i.TEXTURE_2D,Tt,b,at,Gt,0,ht,wt,null),at>>=1,Gt>>=1}}else if(x.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let at=i.canvas;if(at.getAttribute("content")!=="drawable"&&at.setAttribute("content","drawable"),j.hasAttribute("drawable")||j.setAttribute("drawable",""),j.parentNode!==at){at.appendChild(j),f.add(x),at.onpaint=Vt=>{let ge=Vt.changedElements;for(let rn of f)ge.includes(rn.image)&&(rn.needsUpdate=!0)},at.requestPaint();return}let Gt;try{Gt=at.getElementImageDefaultSize(j)}catch(Vt){if(Vt.name!=="InvalidStateError")throw Vt;at.requestPaint();return}let Tt=Math.ceil(Gt.width),vt=Math.ceil(Gt.height);if(Tt===0||vt===0)return;(mt||w.__width!==Tt||w.__height!==vt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Tt,vt,0,i.RGBA,i.UNSIGNED_BYTE,null),w.__width=Tt,w.__height=vt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,j,{width:Tt,height:vt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(rt.length>0){if(ct&&mt){let at=zt(rt[0]);e.texStorage2D(i.TEXTURE_2D,Ot,b,at.width,at.height)}for(let at=0,Gt=rt.length;at<Gt;at++)K=rt[at],ct?xt&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,ht,wt,K):e.texImage2D(i.TEXTURE_2D,at,b,ht,wt,K);x.generateMipmaps=!1}else if(ct){if(mt){let at=zt(j);e.texStorage2D(i.TEXTURE_2D,Ot,b,at.width,at.height)}xt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ht,wt,j)}else e.texImage2D(i.TEXTURE_2D,0,b,ht,wt,j);B(x)&&x.mipmapsAutoUpdate===!0&&C(st),ft.__version=At.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function fe(w,x,O){if(x.image.length!==6)return;let st=lt(w,x),et=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+O);let At=n.get(et);if(et.version!==At.__version||st===!0){e.activeTexture(i.TEXTURE0+O);let ft=Yt.getPrimaries(Yt.workingColorSpace),q=x.colorSpace===Qn?null:Yt.getPrimaries(x.colorSpace),j=x.colorSpace===Qn||ft===q?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let ht=x.isCompressedTexture||x.image[0].isCompressedTexture,wt=x.image[0]&&x.image[0].isDataTexture,b=[];for(let vt=0;vt<6;vt++)!ht&&!wt?b[vt]=y(x.image[vt],!0,s.maxCubemapSize):b[vt]=wt?x.image[vt].image:x.image[vt],b[vt]=Nt(x,b[vt]);let K=b[0],rt=r.convert(x.format,x.colorSpace),ct=r.convert(x.type),mt=M(x.internalFormat,rt,ct,x.normalized,x.colorSpace),xt=x.isVideoTexture!==!0,Ot=At.__version===void 0||st===!0,at=et.dataReady,Gt=S(x,K);Pt(i.TEXTURE_CUBE_MAP,x);let Tt;if(x.isDepthTexture){if(mt=d(x.format===bn,x.type),Ot)if(xt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,mt,K.width,K.height);else for(let vt=0;vt<6;vt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,mt,K.width,K.height,0,rt,ct,null)}else if(ht){xt&&Ot&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Gt,mt,K.width,K.height);for(let vt=0;vt<6;vt++){Tt=b[vt].mipmaps;for(let Vt=0;Vt<Tt.length;Vt++){let ge=Tt[Vt];x.format!==un?rt!==null?xt?at&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Vt,0,0,ge.width,ge.height,rt,ge.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Vt,mt,ge.width,ge.height,0,ge.data):Lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):xt?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Vt,0,0,ge.width,ge.height,rt,ct,ge.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Vt,mt,ge.width,ge.height,0,rt,ct,ge.data)}}}else{if(Tt=x.mipmaps,xt&&Ot){Tt.length>0&&Gt++;let vt=zt(b[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Gt,mt,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(wt){xt?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,b[vt].width,b[vt].height,rt,ct,b[vt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,mt,b[vt].width,b[vt].height,0,rt,ct,b[vt].data);for(let Vt=0;Vt<Tt.length;Vt++){let rn=Tt[Vt].image[vt].image;xt?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Vt+1,0,0,rn.width,rn.height,rt,ct,rn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Vt+1,mt,rn.width,rn.height,0,rt,ct,rn.data)}}else{xt?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,rt,ct,b[vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,mt,rt,ct,b[vt]);for(let Vt=0;Vt<Tt.length;Vt++){let ge=Tt[Vt];xt?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Vt+1,0,0,rt,ct,ge.image[vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Vt+1,mt,rt,ct,ge.image[vt])}}}B(x)&&x.mipmapsAutoUpdate===!0&&C(i.TEXTURE_CUBE_MAP),At.__version=et.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function te(w,x,O,st,et,At){let ft=r.convert(O.format,O.colorSpace),q=r.convert(O.type),j=M(O.internalFormat,ft,q,O.normalized,O.colorSpace),ht=n.get(x),wt=n.get(O);if(wt.__renderTarget=x,!ht.__hasExternalTextures){let b=Math.max(1,x.width>>At),K=Math.max(1,x.height>>At);et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?e.texImage3D(et,At,j,b,K,x.depth,0,ft,q,null):e.texImage2D(et,At,j,b,K,0,ft,q,null)}e.bindFramebuffer(i.FRAMEBUFFER,w),ut(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,et,wt.__webglTexture,0,Ae(x)):(et===i.TEXTURE_2D||et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,st,et,wt.__webglTexture,At),e.bindFramebuffer(i.FRAMEBUFFER,null)}function me(w,x,O){if(i.bindRenderbuffer(i.RENDERBUFFER,w),x.depthBuffer){let st=x.depthTexture,et=st&&st.isDepthTexture?st.type:null,At=d(x.stencilBuffer,et),ft=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ut(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ae(x),At,x.width,x.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae(x),At,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,At,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,w)}else{let st=x.textures;for(let et=0;et<st.length;et++){let At=st[et],ft=r.convert(At.format,At.colorSpace),q=r.convert(At.type),j=M(At.internalFormat,ft,q,At.normalized,At.colorSpace);ut(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ae(x),j,x.width,x.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae(x),j,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,j,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function le(w,x,O){let st=x.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,w),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let et=n.get(x.depthTexture);et.__renderTarget=x;let At=st?x.depthTexture.image[0]:x.depthTexture.image;(!et.__webglTexture||At.width!==x.width||At.height!==x.height)&&(At.width=x.width,At.height=x.height,x.depthTexture.needsUpdate=!0),st?nt(x.depthTexture,0):X(x.depthTexture,0);let ft=et.__webglTexture,q=Ae(x),j=st?i.TEXTURE_CUBE_MAP_POSITIVE_X+O:i.TEXTURE_2D,ht=x.depthTexture.format===bn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===_n)ut(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,j,ft,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,ht,j,ft,0);else if(x.depthTexture.format===bn)ut(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,j,ft,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,ht,j,ft,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Le(w){let x=n.get(w),O=w.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==w.depthTexture){let st=w.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),st){let et=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,st.removeEventListener("dispose",et)};st.addEventListener("dispose",et),x.__depthDisposeCallback=et}x.__boundDepthTexture=st}if(w.depthTexture&&!x.__autoAllocateDepthBuffer)if(O)for(let st=0;st<6;st++)le(x.__webglFramebuffer[st],w,st);else w.texture.mipmaps.length>0?le(x.__webglFramebuffer[0],w,0):le(x.__webglFramebuffer,w,0);else if(O){x.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[st]),x.__webglDepthbuffer[st]===void 0)x.__webglDepthbuffer[st]=i.createRenderbuffer(),me(x.__webglDepthbuffer[st],w,!1);else{let et=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=x.__webglDepthbuffer[st];i.bindRenderbuffer(i.RENDERBUFFER,At),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,At)}}else if(w.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),me(x.__webglDepthbuffer,w,!1);else{let et=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,At),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,At)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ge(w,x,O){let st=n.get(w);x!==void 0&&te(st.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&Le(w)}function Ve(w){let x=w.texture,O=n.get(w),st=n.get(x);w.addEventListener("dispose",H),U(w);let et=w.textures,At=w.isWebGLCubeRenderTarget===!0,ft=et.length>1;if(ft||(st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture()),st.__version=x.version,a.memory.textures++),At){O.__webglFramebuffer=[];for(let q=0;q<6;q++)if(x.mipmaps.length>0){O.__webglFramebuffer[q]=[];for(let j=0;j<x.mipmaps.length;j++)O.__webglFramebuffer[q][j]=i.createFramebuffer()}else O.__webglFramebuffer[q]=i.createFramebuffer()}else{if(x.mipmaps.length>0){O.__webglFramebuffer=[];for(let q=0;q<x.mipmaps.length;q++)O.__webglFramebuffer[q]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(ft)for(let q=0,j=et.length;q<j;q++){let ht=n.get(et[q]);ht.__webglTexture===void 0&&(ht.__webglTexture=i.createTexture(),a.memory.textures++)}if(w.samples>0&&ut(w)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let q=0;q<et.length;q++){let j=et[q];O.__webglColorRenderbuffer[q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[q]);let ht=r.convert(j.format,j.colorSpace),wt=r.convert(j.type),b=M(j.internalFormat,ht,wt,j.normalized,j.colorSpace,w.isXRRenderTarget===!0),K=Ae(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,K,b,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+q,i.RENDERBUFFER,O.__webglColorRenderbuffer[q])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),me(O.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(At){e.bindTexture(i.TEXTURE_CUBE_MAP,st.__webglTexture),Pt(i.TEXTURE_CUBE_MAP,x);for(let q=0;q<6;q++)if(x.mipmaps.length>0)for(let j=0;j<x.mipmaps.length;j++)te(O.__webglFramebuffer[q][j],w,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,j);else te(O.__webglFramebuffer[q],w,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);B(x)?C(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}else if(ft){for(let q=0,j=et.length;q<j;q++){let ht=et[q],wt=n.get(ht),b=i.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(b=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(b,wt.__webglTexture),Pt(b,ht),te(O.__webglFramebuffer,w,ht,i.COLOR_ATTACHMENT0+q,b,0),B(ht)&&C(b)}e.unbindTexture()}else{let q=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(q=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(q,st.__webglTexture),Pt(q,x),x.mipmaps.length>0)for(let j=0;j<x.mipmaps.length;j++)te(O.__webglFramebuffer[j],w,x,i.COLOR_ATTACHMENT0,q,j);else te(O.__webglFramebuffer,w,x,i.COLOR_ATTACHMENT0,q,0);B(x)?C(q):x.mipmaps.length>0&&i.texParameteri(q,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}w.depthBuffer&&Le(w)}function P(w){let x=w.textures;for(let O=0,st=x.length;O<st;O++){let et=x[O];if(B(et)&&et.mipmapsAutoUpdate===!0){let At=E(w),ft=n.get(et).__webglTexture;e.bindTexture(At,ft),C(At),e.unbindTexture()}}}let $e=[];function ce(w){if(w.samples>0){if(ut(w)===!1){let x=w.textures,O=w.width,st=w.height,et=i.COLOR_BUFFER_BIT,At=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=n.get(w),q=x.length>1;if(q)for(let ht=0;ht<x.length;ht++)e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ft.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglFramebuffer);for(let ht=0;ht<x.length;ht++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(et|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(et|=i.STENCIL_BUFFER_BIT)),q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ft.__webglColorRenderbuffer[ht]);let wt=n.get(x[ht]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,wt,0)}i.blitFramebuffer(0,0,O,st,0,0,O,st,et,i.NEAREST),l===!0&&($e.length=0,$e.push(i.COLOR_ATTACHMENT0+ht),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&$e.push(At),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,$e))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),q)for(let ht=0;ht<x.length;ht++){e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,ft.__webglColorRenderbuffer[ht]);let wt=n.get(x[ht]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,wt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){let x=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function Ae(w){return Math.min(s.maxSamples,w.samples)}function ut(w){let x=n.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function _e(w){let x=a.render.frame;A.get(w)!==x&&(A.set(w,x),w.update())}function Nt(w,x){let O=w.colorSpace,st=w.format,et=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||O!==gs&&O!==Qn&&(Yt.getTransfer(O)===jt?(st!==un||et!==Ze)&&Lt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ft("WebGLTextures: Unsupported texture color space:",O)),x}function zt(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=Z,this.resetTextureUnits=$,this.getTextureUnits=W,this.setTextureUnits=it,this.setTexture2D=X,this.setTexture2DArray=ot,this.setTexture3D=gt,this.setTextureCube=nt,this.rebindTextures=Ge,this.setupRenderTarget=Ve,this.updateRenderTargetMipmap=P,this.updateMultisampleRenderTarget=ce,this.setupDepthRenderbuffer=Le,this.setupFrameBufferTexture=te,this.useMultisampledRTT=ut,this.dispose=Q}function lg(i,t){function e(n,s=Qn){let r,a=Yt.getTransfer(s);if(n===Ze)return i.UNSIGNED_BYTE;if(n===ya)return i.UNSIGNED_SHORT_4_4_4_4;if(n===wa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ml)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===gl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===dl)return i.BYTE;if(n===pl)return i.SHORT;if(n===es)return i.UNSIGNED_SHORT;if(n===Sa)return i.INT;if(n===hn)return i.UNSIGNED_INT;if(n===Qe)return i.FLOAT;if(n===Be)return i.HALF_FLOAT;if(n===xl)return i.ALPHA;if(n===vl)return i.RGB;if(n===un)return i.RGBA;if(n===_n)return i.DEPTH_COMPONENT;if(n===bn)return i.DEPTH_STENCIL;if(n===Ca)return i.RED;if(n===Ea)return i.RED_INTEGER;if(n===ii)return i.RG;if(n===ba)return i.RG_INTEGER;if(n===Ta)return i.RGBA_INTEGER;if(n===Hs||n===Ws||n===Js||n===Ys)if(a===jt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Hs)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ws)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Js)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ys)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Hs)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ws)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Js)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ys)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ba||n===Ia||n===Ra||n===Da)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ba)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ia)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ra)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Da)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Pa||n===Ua||n===Fa||n===La||n===Na||n===Xs||n===Oa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Pa||n===Ua)return a===jt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Fa)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===La)return r.COMPRESSED_R11_EAC;if(n===Na)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Xs)return r.COMPRESSED_RG11_EAC;if(n===Oa)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ka||n===Qa||n===za||n===Ga||n===Va||n===Ha||n===Wa||n===Ja||n===Ya||n===Xa||n===Ka||n===qa||n===Za||n===ja)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ka)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Qa)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===za)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ga)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Va)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ha)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Wa)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ja)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ya)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Xa)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ka)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===qa)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Za)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ja)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===$a||n===to||n===eo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===$a)return a===jt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===to)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===eo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===no||n===io||n===Ks||n===so)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===no)return r.COMPRESSED_RED_RGTC1_EXT;if(n===io)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ks)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===so)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===vi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var cg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ag=`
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

}`,Jl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Bs(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ue({vertexShader:cg,fragmentShader:Ag,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new be(new Is(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Yl=class extends Mn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,A=null,f=null,h=null,g=null,m=null,_=typeof XRWebGLBinding<"u",u=new Jl,p={},y=e.getContextAttributes(),B=null,C=null,E=[],M=[],d=new Dt,S=null,U=null,T=new Oe;T.viewport=new ne;let F=new Oe;F.viewport=new ne;let H=[T,F],D=new va,R=null,Q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(L){let X=E[L];return X===void 0&&(X=new Gi,E[L]=X),X.getTargetRaySpace()},this.getControllerGrip=function(L){let X=E[L];return X===void 0&&(X=new Gi,E[L]=X),X.getGripSpace()},this.getHand=function(L){let X=E[L];return X===void 0&&(X=new Gi,E[L]=X),X.getHandSpace()};function Y(L){let X=M.indexOf(L.inputSource);if(X===-1)return;let ot=E[X];ot!==void 0&&(ot.update(L.inputSource,L.frame,c||a),ot.dispatchEvent({type:L.type,data:L.inputSource}))}function G(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",tt);for(let L=0;L<E.length;L++){let X=M[L];X!==null&&(M[L]=null,E[L].disconnect(X))}R=null,Q=null,u.reset();for(let L in p)delete p[L];if(t.setRenderTarget(B),g=null,h=null,f=null,s=null,C=null,Z.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(d.width,d.height,!1),U!==null){let L=U.camera;L.fov=U.fov,L.zoom=U.zoom,L.updateProjectionMatrix(),U=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(L){r=L,n.isPresenting===!0&&Lt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(L){o=L,n.isPresenting===!0&&Lt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(L){c=L},this.getBaseLayer=function(){return h!==null?h:g},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(L){if(s=L,s!==null){if(B=t.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",G),s.addEventListener("inputsourceschange",tt),y.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(d),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ot=null,gt=null,nt=null;y.depth&&(nt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ot=y.stencil?bn:_n,gt=y.stencil?vi:hn);let Bt={colorFormat:e.RGBA8,depthFormat:nt,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(Bt),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),C=new Se(h.textureWidth,h.textureHeight,{format:un,type:Ze,depthTexture:new Nn(h.textureWidth,h.textureHeight,gt,void 0,void 0,void 0,void 0,void 0,void 0,ot),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let ot={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,e,ot),s.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),C=new Se(g.framebufferWidth,g.framebufferHeight,{format:un,type:Ze,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Z.setContext(s),Z.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return u.getDepthTexture()};function tt(L){for(let X=0;X<L.removed.length;X++){let ot=L.removed[X],gt=M.indexOf(ot);gt>=0&&(M[gt]=null,E[gt].disconnect(ot))}for(let X=0;X<L.added.length;X++){let ot=L.added[X],gt=M.indexOf(ot);if(gt===-1){for(let Bt=0;Bt<E.length;Bt++)if(Bt>=M.length){M.push(ot),gt=Bt;break}else if(M[Bt]===null){M[Bt]=ot,gt=Bt;break}if(gt===-1)break}let nt=E[gt];nt&&nt.connect(ot)}}function N(L,X){X===null?L.matrixWorld.copy(L.matrix):L.matrixWorld.multiplyMatrices(X.matrixWorld,L.matrix),L.matrixWorldInverse.copy(L.matrixWorld).invert()}this.updateCamera=function(L){if(s===null)return;let X=L.near,ot=L.far;u.texture!==null&&(u.depthNear>0&&(X=u.depthNear),u.depthFar>0&&(ot=u.depthFar)),D.near=F.near=T.near=X,D.far=F.far=T.far=ot,(R!==D.near||Q!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),R=D.near,Q=D.far),D.layers.mask=L.layers.mask|6,T.layers.mask=D.layers.mask&-5,F.layers.mask=D.layers.mask&-3;let gt=L.parent,nt=D.cameras;N(D,gt);for(let Bt=0;Bt<nt.length;Bt++)N(nt[Bt],gt);D.projectionMatrix.copy(T.projectionMatrix),D.projectionMatrixInverse.copy(T.projectionMatrixInverse),U===null&&L.isPerspectiveCamera&&(U={camera:L,fov:L.fov,zoom:L.zoom}),$(L,D,gt)};function $(L,X,ot){ot===null?L.matrix.copy(X.matrixWorld):(L.matrix.copy(ot.matrixWorld),L.matrix.invert(),L.matrix.multiply(X.matrixWorld)),L.matrix.decompose(L.position,L.quaternion,L.scale),L.updateMatrixWorld(!0),L.projectionMatrix.copy(X.projectionMatrix),L.projectionMatrixInverse.copy(X.projectionMatrixInverse),L.isPerspectiveCamera&&(L.fov=jr*2*Math.atan(1/L.projectionMatrix.elements[5]),L.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(h===null&&g===null))return l},this.setFoveation=function(L){l=L,h!==null&&(h.fixedFoveation=L),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=L)},this.hasDepthSensing=function(){return u.texture!==null},this.getDepthSensingMesh=function(){return u.getMesh(D)},this.getCameraTexture=function(L){return p[L]};let W=null;function it(L,X){if(A=X.getViewerPose(c||a),m=X,A!==null){let ot=A.views;g!==null&&(t.setRenderTargetFramebuffer(C,g.framebuffer),t.setRenderTarget(C));let gt=!1;ot.length!==D.cameras.length&&(D.cameras.length=0,gt=!0);for(let yt=0;yt<ot.length;yt++){let Pt=ot[yt],lt=null;if(g!==null)lt=g.getViewport(Pt);else{let Ut=f.getViewSubImage(h,Pt);lt=Ut.viewport,yt===0&&(t.setRenderTargetTextures(C,Ut.colorTexture,Ut.depthStencilTexture),t.setRenderTarget(C))}let St=H[yt];St===void 0&&(St=new Oe,St.layers.enable(yt),St.viewport=new ne,H[yt]=St),St.matrix.fromArray(Pt.transform.matrix),St.matrix.decompose(St.position,St.quaternion,St.scale),St.projectionMatrix.fromArray(Pt.projectionMatrix),St.projectionMatrixInverse.copy(St.projectionMatrix).invert(),St.viewport.set(lt.x,lt.y,lt.width,lt.height),yt===0&&(D.matrix.copy(St.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),gt===!0&&D.cameras.push(St)}let nt=s.enabledFeatures;if(nt&&nt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=n.getBinding();let yt=f.getDepthInformation(ot[0]);yt&&yt.isValid&&yt.texture&&u.init(yt,s.renderState)}if(nt&&nt.includes("camera-access")&&_){t.state.unbindTexture(),f=n.getBinding();for(let yt=0;yt<ot.length;yt++){let Pt=ot[yt].camera;if(Pt){let lt=p[Pt];lt||(lt=new Bs,p[Pt]=lt);let St=f.getCameraImage(Pt);lt.sourceTexture=St}}}}for(let ot=0;ot<E.length;ot++){let gt=M[ot],nt=E[ot];gt!==null&&nt!==void 0&&nt.update(gt,X,c||a)}W&&W(L,X),X.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:X}),m=null}let Z=new jA;Z.setAnimationLoop(it),this.setAnimationLoop=function(L){W=L},this.dispose=function(){}}},hg=new ee,lh=new Qt;lh.set(-1,0,0,0,1,0,0,0,1);function ug(i,t){function e(u,p){u.matrixAutoUpdate===!0&&u.updateMatrix(),p.value.copy(u.matrix)}function n(u,p){p.color.getRGB(u.fogColor.value,Tl(i)),p.isFog?(u.fogNear.value=p.near,u.fogFar.value=p.far):p.isFogExp2&&(u.fogDensity.value=p.density)}function s(u,p,y,B,C){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(u,p):p.isMeshLambertMaterial?(r(u,p),p.envMap&&(u.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(u,p),f(u,p)):p.isMeshPhongMaterial?(r(u,p),A(u,p),p.envMap&&(u.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(u,p),h(u,p),p.isMeshPhysicalMaterial&&g(u,p,C)):p.isMeshMatcapMaterial?(r(u,p),m(u,p)):p.isMeshDepthMaterial?r(u,p):p.isMeshDistanceMaterial?(r(u,p),_(u,p)):p.isMeshNormalMaterial?r(u,p):p.isLineBasicMaterial?(a(u,p),p.isLineDashedMaterial&&o(u,p)):p.isPointsMaterial?l(u,p,y,B):p.isSpriteMaterial?c(u,p):p.isShadowMaterial?(u.color.value.copy(p.color),u.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(u,p){u.opacity.value=p.opacity,p.color&&u.diffuse.value.copy(p.color),p.emissive&&u.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(u.map.value=p.map,e(p.map,u.mapTransform)),p.alphaMap&&(u.alphaMap.value=p.alphaMap,e(p.alphaMap,u.alphaMapTransform)),p.bumpMap&&(u.bumpMap.value=p.bumpMap,e(p.bumpMap,u.bumpMapTransform),u.bumpScale.value=p.bumpScale,p.side===Te&&(u.bumpScale.value*=-1)),p.normalMap&&(u.normalMap.value=p.normalMap,e(p.normalMap,u.normalMapTransform),u.normalScale.value.copy(p.normalScale),p.side===Te&&u.normalScale.value.negate()),p.displacementMap&&(u.displacementMap.value=p.displacementMap,e(p.displacementMap,u.displacementMapTransform),u.displacementScale.value=p.displacementScale,u.displacementBias.value=p.displacementBias),p.emissiveMap&&(u.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,u.emissiveMapTransform)),p.specularMap&&(u.specularMap.value=p.specularMap,e(p.specularMap,u.specularMapTransform)),p.alphaTest>0&&(u.alphaTest.value=p.alphaTest);let y=t.get(p),B=y.envMap,C=y.envMapRotation;B&&(u.envMap.value=B,u.envMapRotation.value.setFromMatrix4(hg.makeRotationFromEuler(C)).transpose(),B.isCubeTexture&&B.isRenderTargetTexture===!1&&u.envMapRotation.value.premultiply(lh),u.reflectivity.value=p.reflectivity,u.ior.value=p.ior,u.refractionRatio.value=p.refractionRatio),p.lightMap&&(u.lightMap.value=p.lightMap,u.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,u.lightMapTransform)),p.aoMap&&(u.aoMap.value=p.aoMap,u.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,u.aoMapTransform))}function a(u,p){u.diffuse.value.copy(p.color),u.opacity.value=p.opacity,p.map&&(u.map.value=p.map,e(p.map,u.mapTransform))}function o(u,p){u.dashSize.value=p.dashSize,u.totalSize.value=p.dashSize+p.gapSize,u.scale.value=p.scale}function l(u,p,y,B){u.diffuse.value.copy(p.color),u.opacity.value=p.opacity,u.size.value=p.size*y,u.scale.value=B*.5,p.map&&(u.map.value=p.map,e(p.map,u.uvTransform)),p.alphaMap&&(u.alphaMap.value=p.alphaMap,e(p.alphaMap,u.alphaMapTransform)),p.alphaTest>0&&(u.alphaTest.value=p.alphaTest)}function c(u,p){u.diffuse.value.copy(p.color),u.opacity.value=p.opacity,u.rotation.value=p.rotation,p.map&&(u.map.value=p.map,e(p.map,u.mapTransform)),p.alphaMap&&(u.alphaMap.value=p.alphaMap,e(p.alphaMap,u.alphaMapTransform)),p.alphaTest>0&&(u.alphaTest.value=p.alphaTest)}function A(u,p){u.specular.value.copy(p.specular),u.shininess.value=Math.max(p.shininess,1e-4)}function f(u,p){p.gradientMap&&(u.gradientMap.value=p.gradientMap)}function h(u,p){u.metalness.value=p.metalness,p.metalnessMap&&(u.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,u.metalnessMapTransform)),u.roughness.value=p.roughness,p.roughnessMap&&(u.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,u.roughnessMapTransform)),p.envMap&&(u.envMapIntensity.value=p.envMapIntensity)}function g(u,p,y){u.ior.value=p.ior,p.diffuseRoughness>0&&(u.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(u.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,u.diffuseRoughnessMapTransform))),p.sheen>0&&(u.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),u.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(u.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,u.sheenColorMapTransform)),p.sheenRoughnessMap&&(u.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,u.sheenRoughnessMapTransform))),p.clearcoat>0&&(u.clearcoat.value=p.clearcoat,u.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(u.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,u.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(u.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,u.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(u.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,u.clearcoatNormalMapTransform),u.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Te&&u.clearcoatNormalScale.value.negate())),p.dispersion>0&&(u.dispersion.value=p.dispersion),p.retroreflectivity>0&&(u.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(u.iridescence.value=p.iridescence,u.iridescenceIOR.value=p.iridescenceIOR,u.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,u.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(u.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,u.iridescenceMapTransform)),p.iridescenceThicknessMap&&(u.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,u.iridescenceThicknessMapTransform))),p.transmission>0&&(u.transmission.value=p.transmission,u.transmissionSamplerMap.value=y.texture,u.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(u.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,u.transmissionMapTransform)),u.thickness.value=p.thickness,p.thicknessMap&&(u.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,u.thicknessMapTransform)),u.attenuationDistance.value=p.attenuationDistance,u.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(u.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(u.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,u.anisotropyMapTransform))),u.specularIntensity.value=p.specularIntensity,u.specularColor.value.copy(p.specularColor),p.specularColorMap&&(u.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,u.specularColorMapTransform)),p.specularIntensityMap&&(u.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,u.specularIntensityMapTransform))}function m(u,p){p.matcap&&(u.matcap.value=p.matcap)}function _(u,p){let y=t.get(p).light;u.referencePosition.value.setFromMatrixPosition(y.matrixWorld),u.nearDistance.value=y.shadow.camera.near,u.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function fg(i,t,e,n){let s={},r={};function a(y,B){let C=B.program;n.uniformBlockBinding(y,C,s[y.id])}function o(y,B){let C=s[y.id];C===void 0&&(m(y),C=l(y),s[y.id]=C,y.addEventListener("dispose",u));let E=B.program;n.updateUBOMapping(y,E);let M=t.render.frame;r[y.id]!==M&&(c(y),r[y.id]=M)}function l(y){let B=i.createBuffer(),C=y.__size,E=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,B),i.bufferData(i.UNIFORM_BUFFER,C,E),i.bindBuffer(i.UNIFORM_BUFFER,null),B}function c(y){let B=s[y.id],C=y.uniforms,E=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,B);for(let M=0,d=C.length;M<d;M++){let S=C[M];if(Array.isArray(S))for(let U=0,T=S.length;U<T;U++)A(S[U],M,U,E);else A(S,M,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function A(y,B,C,E){if(h(y,B,C,E)===!0){let M=y.__offset,d=y.value;if(Array.isArray(d)){let S=0;for(let U=0;U<d.length;U++){let T=d[U],F=_(T,!0);f(T,y.__data,S),S+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else f(d,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,y.__data)}}function f(y,B,C){typeof y=="number"||typeof y=="boolean"?B[C]=y:y.isMatrix3?(B[C]=y.elements[0],B[C+1]=y.elements[1],B[C+2]=y.elements[2],B[C+3]=0,B[C+4]=y.elements[3],B[C+5]=y.elements[4],B[C+6]=y.elements[5],B[C+7]=0,B[C+8]=y.elements[6],B[C+9]=y.elements[7],B[C+10]=y.elements[8],B[C+11]=0):ArrayBuffer.isView(y)?B.set(y.subarray(0,B.length-C),C):y.toArray(B,C)}function h(y,B,C,E){let M=y.value,d=B+"_"+C;if(Array.isArray(M)){E[d]===void 0&&(E[d]=[]);let S=E[d],U=!1;for(let T=0;T<M.length;T++)g(M[T],S,T)===!0&&(U=!0);return U}return g(M,E,d)}function g(y,B,C){if(B[C]===void 0)return typeof y=="number"||typeof y=="boolean"?B[C]=y:ArrayBuffer.isView(y)?B[C]=y.slice():B[C]=y.clone(),!0;{let E=B[C];if(typeof y=="number"||typeof y=="boolean"){if(E!==y)return B[C]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(E.equals(y)===!1)return E.copy(y),!0}}return!1}function m(y){let B=y.uniforms,C=0,E=16;for(let d=0,S=B.length;d<S;d++){let U=Array.isArray(B[d])?B[d]:[B[d]];for(let T=0,F=U.length;T<F;T++){let H=U[T],D=Array.isArray(H.value)?H.value:[H.value],R=Array.isArray(B[d])||Array.isArray(H.value),Q=C;for(let G=0,tt=D.length;G<tt;G++){let N=D[G],$=_(N,R),W=C%E,it=W%$.boundary,Z=W+it;C+=it,Z!==0&&E-Z<$.storage&&(C+=E-Z),G===0&&(Q=C),C+=$.storage}let Y=H.type==="int"?Int32Array:H.type==="uint"?Uint32Array:Float32Array;H.__data=new Y((C-Q)/Float32Array.BYTES_PER_ELEMENT),H.__offset=Q}}let M=C%E;return M>0&&(C+=E-M),y.__size=C,y.__cache={},this}function _(y,B){let C={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(C.boundary=4,C.storage=4):y.isVector2?(C.boundary=8,C.storage=8):y.isVector3||y.isColor?(C.boundary=16,C.storage=12):y.isVector4?(C.boundary=16,C.storage=16):y.isMatrix3?(C.boundary=16,C.storage=48):y.isMatrix4?(C.boundary=16,C.storage=64):y.isTexture?Lt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(C.boundary=16,C.storage=y.byteLength):Lt("WebGLRenderer: Unsupported uniform value type.",y),B===!0&&(C.boundary=16,C.storage=Math.ceil(C.storage/16)*16),C}function u(y){let B=y.target;B.removeEventListener("dispose",u),i.deleteBuffer(s[B.id]),delete s[B.id],delete r[B.id]}function p(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:p}}var dg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Tn=null;function pg(){return Tn===null&&(Tn=new ws(dg,16,16,ii,Be),Tn.name="DFG_LUT",Tn.minFilter=ke,Tn.magFilter=ke,Tn.wrapS=gn,Tn.wrapT=gn,Tn.generateMipmaps=!1,Tn.needsUpdate=!0),Tn}var tr=class{constructor(t={}){let{canvas:e=wA(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:A="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:g=Ze}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let _=g,u=new Set([Ta,ba,Ea]),p=new Set([Ze,hn,es,vi,ya,wa]),y=new Uint32Array(4),B=new Int32Array(4),C={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,M=null,d=[],S=[],U=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=En,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,F=!1,H=null,D=null,R=null,Q=null;this._outputColorSpace=Xe;let Y=0,G=0,tt=null,N=-1,$=null,W=new ne,it=new ne,Z=null,L=new It(0),X=0,ot=e.width,gt=e.height,nt=1,Bt=null,Xt=null,yt=new ne(0,0,ot,gt),Pt=new ne(0,0,ot,gt),lt=!1,St=new pi,Ut=new na,Wt=!1,fe=!1,te=new ee,me=new z,le=new ne,Le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ge=!1;function Ve(){return tt===null?nt:1}let P=n;function $e(v,I){return e.getContext(v,I)}let ce,Ae,ut,_e,Nt,zt,w,x,O,st,et,At,ft,q,j,ht,wt,b,K,rt,ct,mt,xt;try{let v={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:A,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Gt,!1),e.addEventListener("webglcontextrestored",Tt,!1),e.addEventListener("webglcontextcreationerror",vt,!1),P===null){let I="webgl2";if(P=$e(I,v),P===null)throw $e(I)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ot()}catch(v){throw e.removeEventListener("webglcontextlost",Gt,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),Ft("WebGLRenderer: "+v.message),v}function Ot(){ce=new Ep(P),ce.init(),ct=new lg(P,ce),Ae=new pp(P,ce,t,ct),ut=new ag(P,ce),Ae.reversedDepthBuffer&&h&&ut.buffers.depth.setReversed(!0),D=P.createFramebuffer(),R=P.createFramebuffer(),Q=P.createFramebuffer(),_e=new Bp(P),Nt=new Jm,zt=new og(P,ce,ut,Nt,Ae,ct,_e),w=new Cp(T),x=new bu(P),mt=new fp(P,x),O=new bp(P,x,_e,mt),st=new Rp(P,O,x,mt,_e),b=new Ip(P,Ae,zt),j=new mp(Nt),et=new Wm(T,w,ce,Ae,mt,j),At=new ug(T,Nt),ft=new Xm,q=new tg(ce),wt=new up(T,w,ut,st,m,l),ht=new rg(T,st,Ae),xt=new fg(P,_e,Ae,ut),K=new dp(P,ce,_e),rt=new Tp(P,ce,_e),_e.programs=et.programs,T.capabilities=Ae,T.extensions=ce,T.properties=Nt,T.renderLists=ft,T.shadowMap=ht,T.state=ut,T.info=_e}_!==Ze&&(U=new Pp(_,e.width,e.height,o,s,r));let at=new Yl(T,P);this.xr=at,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let v=ce.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=ce.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return nt},this.setPixelRatio=function(v){v===void 0||v===nt||(nt=v,this.setSize(ot,gt,!1))},this.getSize=function(v){return v.set(ot,gt)},this.setSize=function(v,I,J=!0){if(at.isPresenting){Lt("WebGLRenderer: Can't change size while VR device is presenting.");return}ot=v,gt=I,e.width=Math.floor(v*nt),e.height=Math.floor(I*nt),J===!0&&(e.style.width=v+"px",e.style.height=I+"px"),U!==null&&U.setSize(e.width,e.height),this.setViewport(0,0,v,I)},this.getDrawingBufferSize=function(v){return v.set(ot*nt,gt*nt).floor()},this.setDrawingBufferSize=function(v,I,J){ot=v,gt=I,nt=J,e.width=Math.floor(v*J),e.height=Math.floor(I*J),U!==null&&U.setSize(e.width,e.height),this.setViewport(0,0,v,I)},this.setEffects=function(v){if(_===Ze){Ft("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let I=0;I<v.length;I++)if(v[I].isOutputPass===!0){Lt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}U.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(W)},this.getViewport=function(v){return v.copy(yt)},this.setViewport=function(v,I,J,k){v.isVector4?yt.set(v.x,v.y,v.z,v.w):yt.set(v,I,J,k),ut.viewport(W.copy(yt).multiplyScalar(Ve()).round())},this.getScissor=function(v){return v.copy(Pt)},this.setScissor=function(v,I,J,k){v.isVector4?Pt.set(v.x,v.y,v.z,v.w):Pt.set(v,I,J,k),ut.scissor(it.copy(Pt).multiplyScalar(Ve()).round())},this.getScissorTest=function(){return lt},this.setScissorTest=function(v){ut.setScissorTest(lt=v)},this.setOpaqueSort=function(v){Bt=v},this.setTransparentSort=function(v){Xt=v},this.getClearColor=function(v){return v.copy(wt.getClearColor())},this.setClearColor=function(){wt.setClearColor(...arguments)},this.getClearAlpha=function(){return wt.getClearAlpha()},this.setClearAlpha=function(){wt.setClearAlpha(...arguments)},this.clear=function(v=!0,I=!0,J=!0){let k=0;if(v){let V=!1;if(tt!==null){let dt=tt.texture.format;V=u.has(dt)}if(V){let dt=tt.texture.type,Ct=p.has(dt),pt=wt.getClearColor(),Mt=wt.getClearAlpha(),Rt=pt.r,kt=pt.g,Kt=pt.b;Ct?(y[0]=Rt,y[1]=kt,y[2]=Kt,y[3]=Mt,P.clearBufferuiv(P.COLOR,0,y)):(B[0]=Rt,B[1]=kt,B[2]=Kt,B[3]=Mt,P.clearBufferiv(P.COLOR,0,B))}else k|=P.COLOR_BUFFER_BIT}I&&(k|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(k|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k!==0&&P.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),H=v},this.dispose=function(){e.removeEventListener("webglcontextlost",Gt,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),U!==null&&U.dispose(),wt.dispose(),ft.dispose(),q.dispose(),zt.dispose(),Nt.dispose(),w.dispose(),st.dispose(),O.dispose(),mt.dispose(),xt.dispose(),et.dispose(),at.dispose(),at.removeEventListener("sessionstart",ec),at.removeEventListener("sessionend",nc),ai.stop()};function Gt(v){v.preventDefault(),El("WebGLRenderer: Context Lost."),F=!0}function Tt(){El("WebGLRenderer: Context Restored."),F=!1;let v=_e.autoReset,I=ht.enabled,J=ht.autoUpdate,k=ht.needsUpdate,V=ht.type;Ot(),_e.autoReset=v,ht.enabled=I,ht.autoUpdate=J,ht.needsUpdate=k,ht.type=V}function vt(v){Ft("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function Vt(v){let I=v.target;I.removeEventListener("dispose",Vt),ge(I)}function ge(v){rn(v),Nt.remove(v)}function rn(v){let I=Nt.get(v).programs;I!==void 0&&(I.forEach(function(J){et.releaseProgram(J)}),(v.isShaderMaterial||v.isNodeMaterial)&&et.releaseShaderCache(v))}this.renderBufferDirect=function(v,I,J,k,V,dt){I===null&&(I=Le);let Ct=V.isMesh&&V.matrixWorld.determinantAffine()<0,pt=Ih(v,I,J,k,V);ut.setMaterial(k,Ct);let Mt=J.index,Rt=1;if(k.wireframe===!0){if(Mt=O.getWireframeAttribute(J),Mt===void 0)return;Rt=2}let kt=J.drawRange,Kt=J.attributes.position,bt=kt.start*Rt,Jt=(kt.start+kt.count)*Rt;dt!==null&&(bt=Math.max(bt,dt.start*Rt),Jt=Math.min(Jt,(dt.start+dt.count)*Rt)),Mt!==null?(bt=Math.max(bt,0),Jt=Math.min(Jt,Mt.count)):Kt!=null&&(bt=Math.max(bt,0),Jt=Math.min(Jt,Kt.count));let de=Jt-bt;if(de<0||de===1/0)return;mt.setup(V,k,pt,J,Mt);let se,ie=K;if(Mt!==null&&(se=x.get(Mt),ie=rt,ie.setIndex(se)),V.isMesh)k.wireframe===!0?(ut.setLineWidth(k.wireframeLinewidth*Ve()),ie.setMode(P.LINES)):ie.setMode(P.TRIANGLES);else if(V.isLine){let Re=k.linewidth;Re===void 0&&(Re=1),ut.setLineWidth(Re*Ve()),V.isLineSegments?ie.setMode(P.LINES):V.isLineLoop?ie.setMode(P.LINE_LOOP):ie.setMode(P.LINE_STRIP)}else V.isPoints?ie.setMode(P.POINTS):V.isSprite&&ie.setMode(P.TRIANGLES);if(V.isBatchedMesh)if(ce.get("WEBGL_multi_draw"))ie.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let Re=V._multiDrawStarts,Et=V._multiDrawCounts,Ne=V._multiDrawCount,$t=Mt?x.get(Mt).bytesPerElement:1,oi=Nt.get(k).currentProgram.getUniforms();for(let De=0;De<Ne;De++)oi.setValue(P,"_gl_DrawID",De),ie.render(Re[De]/$t,Et[De])}else if(V.isInstancedMesh)ie.renderInstances(bt,de,V.count);else if(J.isInstancedBufferGeometry){let Re=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Et=Math.min(J.instanceCount,Re);ie.renderInstances(bt,de,Et)}else ie.render(bt,de)};function tc(v,I,J,k){H!==null&&v.isNodeMaterial&&H.setObject(k,v),Wt===!0&&j.setState(v,J,!1),v.transparent===!0&&v.side===nn&&v.forceSinglePass===!1?(v.side=Te,v.needsUpdate=!0,ls(v,I,k),v.side=ei,v.needsUpdate=!0,ls(v,I,k),v.side=nn):ls(v,I,k)}this.compile=function(v,I,J=null){J===null&&(J=v),H!==null&&H.renderStart(v,I,J),M=q.get(J),M.init(I),S.push(M),J.traverseVisible(function(V){V.isLight&&V.layers.test(I.layers)&&(M.pushLight(V),V.castShadow&&M.pushShadow(V))}),v!==J&&v.traverseVisible(function(V){V.isLight&&V.layers.test(I.layers)&&(M.pushLight(V),V.castShadow&&M.pushShadow(V))}),M.setupLights(),H!==null&&H.updateLights(M.state.lightsArray),fe=this.localClippingEnabled,Wt=j.init(this.clippingPlanes,fe),Wt===!0&&j.setGlobalState(this.clippingPlanes,I),H!==null&&ht.render(M.state.shadowsArray,J,I);let k=new Set;return v.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let dt=V.material;if(dt)if(Array.isArray(dt))for(let Ct=0;Ct<dt.length;Ct++){let pt=dt[Ct];tc(pt,J,I,V),k.add(pt)}else tc(dt,J,I,V),k.add(dt)}),M=S.pop(),H!==null&&H.renderEnd(),k},this.compileAsync=function(v,I,J=null){let k=this.compile(v,I,J);return new Promise(V=>{function dt(){if(k.forEach(function(Ct){let Mt=Nt.get(Ct).currentProgram;(Mt===void 0||Mt.isReady())&&k.delete(Ct)}),k.size===0){V(v);return}setTimeout(dt,10)}ce.get("KHR_parallel_shader_compile")!==null?dt():setTimeout(dt,10)})};let Eo=null;function Th(v){Eo&&Eo(v)}function ec(){ai.stop()}function nc(){ai.start()}let ai=new jA;ai.setAnimationLoop(Th),typeof self<"u"&&ai.setContext(self),this.setAnimationLoop=function(v){Eo=v,at.setAnimationLoop(v),v===null?ai.stop():ai.start()},at.addEventListener("sessionstart",ec),at.addEventListener("sessionend",nc),this.render=function(v,I){if(I!==void 0&&I.isCamera!==!0){Ft("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;H!==null&&H.renderStart(v,I);let J=at.enabled===!0&&at.isPresenting===!0,k=U!==null&&(tt===null||J)&&U.begin(T,tt);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(U===null||U.isCompositing()===!1)&&(at.cameraAutoUpdate===!0&&at.updateCamera(I),I=at.getCamera()),v.isScene===!0&&v.onBeforeRender(T,v,I,tt),M=q.get(v,S.length),M.init(I),M.state.textureUnits=zt.getTextureUnits(),S.push(M),te.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),I.isArrayCamera?Ut.setFromArrayCamera(I):St.setFromProjectionMatrix(te,en,I.reversedDepth),fe=this.localClippingEnabled,Wt=j.init(this.clippingPlanes,fe),E=ft.get(v,d.length),E.init(),d.push(E),this.info.render.frame++,at.enabled===!0&&at.isPresenting===!0){let Ct=T.xr.getDepthSensingMesh();Ct!==null&&bo(Ct,I,-1/0,T.sortObjects)}bo(v,I,0,T.sortObjects),E.finish(),H!==null&&H.updateLights(M.state.lightsArray),T.sortObjects===!0&&E.sort(Bt,Xt),Ge=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,Ge&&wt.addToRenderList(E,v),this.info.autoReset===!0&&this.info.reset(),Wt===!0&&j.beginShadows();let V=M.state.shadowsArray;if(ht.render(V,v,I),Wt===!0&&j.endShadows(),(k&&U.hasRenderPass())===!1){let Ct=E.opaque,pt=E.transmissive;if(M.setupLights(),I.isArrayCamera){let Mt=I.cameras;if(pt.length>0)for(let Rt=0,kt=Mt.length;Rt<kt;Rt++){let Kt=Mt[Rt];sc(Ct,pt,v,Kt)}Ge&&wt.render(v);for(let Rt=0,kt=Mt.length;Rt<kt;Rt++){let Kt=Mt[Rt];ic(E,v,Kt,Kt.viewport)}}else pt.length>0&&sc(Ct,pt,v,I),Ge&&wt.render(v),ic(E,v,I)}tt!==null&&G===0&&(zt.updateMultisampleRenderTarget(tt),zt.updateRenderTargetMipmap(tt)),k&&U.end(T),v.isScene===!0&&v.onAfterRender(T,v,I),mt.resetDefaultState(),N=-1,$=null,S.pop(),S.length>0?(M=S[S.length-1],zt.setTextureUnits(M.state.textureUnits),Wt===!0&&j.setGlobalState(T.clippingPlanes,M.state.camera)):M=null,d.pop(),d.length>0?E=d[d.length-1]:E=null,H!==null&&H.renderEnd()};function bo(v,I,J,k){if(v.visible===!1)return;if(v.layers.test(I.layers)){if(v.isGroup)J=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(I);else if(v.isLight)M.pushLight(v),v.castShadow&&M.pushShadow(v);else if(v.isSprite){let Ct=I.isArrayCamera?Ut:St;if(!v.frustumCulled||v.intersectsFrustum(Ct)){k&&le.setFromMatrixPosition(v.matrixWorld).applyMatrix4(te);let pt=st.update(v),Mt=v.material;Mt.visible&&E.push(v,pt,Mt,J,le.z,null,I)}}else if(v.isMesh||v.isLine||v.isPoints){let Ct=I.isArrayCamera?Ut:St;if(!v.frustumCulled||v.intersectsFrustum(Ct)){let pt=st.update(v),Mt=v.material;if(k&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),le.copy(v.boundingSphere.center)):(pt.boundingSphere===null&&pt.computeBoundingSphere(),le.copy(pt.boundingSphere.center)),le.applyMatrix4(v.matrixWorld).applyMatrix4(te)),Array.isArray(Mt)){let Rt=pt.groups;for(let kt=0,Kt=Rt.length;kt<Kt;kt++){let bt=Rt[kt],Jt=Mt[bt.materialIndex];Jt&&Jt.visible&&E.push(v,pt,Jt,J,le.z,bt,I)}}else Mt.visible&&E.push(v,pt,Mt,J,le.z,null,I)}}}let dt=v.children;for(let Ct=0,pt=dt.length;Ct<pt;Ct++)bo(dt[Ct],I,J,k)}function ic(v,I,J,k){let{opaque:V,transmissive:dt,transparent:Ct}=v;M.setupLightsView(J),Wt===!0&&j.setGlobalState(T.clippingPlanes,J),k&&ut.viewport(W.copy(k)),V.length>0&&lr(V,I,J),dt.length>0&&lr(dt,I,J),Ct.length>0&&lr(Ct,I,J),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function sc(v,I,J,k){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[k.id]===void 0){let bt=ce.has("EXT_color_buffer_half_float")||ce.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[k.id]=new Se(1,1,{generateMipmaps:!0,type:bt?Be:Ze,minFilter:xi,samples:Math.max(4,Ae.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Yt.workingColorSpace})}let dt=M.state.transmissionRenderTarget[k.id],Ct=k.viewport||W;dt.setSize(Ct.z*T.transmissionResolutionScale,Ct.w*T.transmissionResolutionScale);let pt=T.getRenderTarget(),Mt=T.getActiveCubeFace(),Rt=T.getActiveMipmapLevel();T.setRenderTarget(dt),T.getClearColor(L),X=T.getClearAlpha(),X<1&&T.setClearColor(16777215,.5),T.clear(),Ge&&wt.render(J);let kt=T.toneMapping;T.toneMapping=En;let Kt=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),M.setupLightsView(k),Wt===!0&&j.setGlobalState(T.clippingPlanes,k),lr(v,J,k),zt.updateMultisampleRenderTarget(dt),zt.updateRenderTargetMipmap(dt),ce.has("WEBGL_multisampled_render_to_texture")===!1){let bt=!1;for(let Jt=0,de=I.length;Jt<de;Jt++){let se=I[Jt],{object:ie,geometry:Re,material:Et,group:Ne}=se;if(Et.side===nn&&ie.layers.test(k.layers)){let $t=Et.side;Et.side=Te,Et.needsUpdate=!0,rc(ie,J,k,Re,Et,Ne),Et.side=$t,Et.needsUpdate=!0,bt=!0}}bt===!0&&(zt.updateMultisampleRenderTarget(dt),zt.updateRenderTargetMipmap(dt))}T.setRenderTarget(pt,Mt,Rt),T.setClearColor(L,X),Kt!==void 0&&(k.viewport=Kt),T.toneMapping=kt}function lr(v,I,J){let k=I.isScene===!0?I.overrideMaterial:null;for(let V=0,dt=v.length;V<dt;V++){let Ct=v[V],{object:pt,geometry:Mt,group:Rt}=Ct,kt=Ct.material;kt.allowOverride===!0&&k!==null&&(kt=k),pt.layers.test(J.layers)&&rc(pt,I,J,Mt,kt,Rt)}}function rc(v,I,J,k,V,dt){H!==null&&V.isNodeMaterial&&H.setObject(v,V),v.onBeforeRender(T,I,J,k,V,dt),v.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),V.onBeforeRender(T,I,J,k,v,dt),V.transparent===!0&&V.side===nn&&V.forceSinglePass===!1?(V.side=Te,V.needsUpdate=!0,T.renderBufferDirect(J,I,k,V,v,dt),V.side=ei,V.needsUpdate=!0,T.renderBufferDirect(J,I,k,V,v,dt),V.side=nn):T.renderBufferDirect(J,I,k,V,v,dt),v.onAfterRender(T,I,J,k,V,dt)}function ac(v){let I=0;for(let J of v)J.texture!==null&&I++;return I}function ls(v,I,J){I.isScene!==!0&&(I=Le);let k=Nt.get(v),V=M.state.lights,dt=M.state.shadowsArray,Ct=V.state.version,pt=et.getParameters(v,V.state,dt,I,J,M.state.lightProbeGridArray),Mt=et.getProgramCacheKey(pt),Rt=k.programs;k.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?I.environment:null,k.fog=I.fog;let kt=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;k.envMap=w.get(v.envMap||k.environment,kt),k.envMapRotation=k.environment!==null&&v.envMap===null?I.environmentRotation:v.envMapRotation,Rt===void 0&&(v.addEventListener("dispose",Vt),Rt=new Map,k.programs=Rt,k.programVariants=new Map);let Kt=Rt.get(Mt);if(Kt!==void 0){if(k.currentProgram===Kt&&k.lightsStateVersion===Ct)return lc(v,pt),Kt}else pt.uniforms=et.getUniforms(v),H!==null&&v.isNodeMaterial&&H.build(v,J,pt),v.onBeforeCompile(pt,T),Kt=et.acquireProgram(pt,Mt),Rt.set(Mt,Kt),k.uniforms=pt.uniforms;let bt=k.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(bt.clippingPlanes=j.uniform),lc(v,pt),k.needsLights=Dh(v),k.lightsStateVersion=Ct,k.needsLights&&(bt.ambientLightColor.value=V.state.ambient,bt.sunLights.value=V.state.sun,bt.sunLightShadows.value=V.state.sunShadow,bt.directionalLights.value=V.state.directional,bt.directionalLightShadows.value=V.state.directionalShadow,bt.spotLights.value=V.state.spot,bt.spotLightShadows.value=V.state.spotShadow,bt.rectAreaLights.value=V.state.rectArea,bt.ltc_1.value=V.state.rectAreaLTC1,bt.ltc_2.value=V.state.rectAreaLTC2,bt.pointLights.value=V.state.point,bt.pointLightShadows.value=V.state.pointShadow,bt.hemisphereLights.value=V.state.hemi,bt.sunShadowMatrix.value=V.state.sunShadowMatrix,bt.sunShadowCascade.value=V.state.sunShadowCascade,bt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,bt.spotLightMatrix.value=V.state.spotLightMatrix,bt.spotLightMap.value=V.state.spotLightMap,bt.pointShadowMatrix.value=V.state.pointShadowMatrix),k.numLightProbeGrids=ac(M.state.lightProbeGridArray),k.currentProgram=Kt,k.uniformsList=null,Kt}function Bh(v,I,J,k,V){let dt=Nt.get(v),Ct=dt.currentProgram.id+","+k+","+V,pt=dt.programVariants.get(Ct);return pt===void 0?(pt=ls(v,I,J),dt.programVariants.set(Ct,pt)):(dt.currentProgram=pt,dt.uniformsList=null,dt.outputColorSpace=k,dt.toneMapping=V),pt}function oc(v){if(v.uniformsList===null){let I=v.currentProgram.getUniforms();v.uniformsList=ns.seqWithValue(I.seq,v.uniforms)}return v.uniformsList}function lc(v,I){let J=Nt.get(v);J.outputColorSpace=I.outputColorSpace,J.batching=I.batching,J.batchingColor=I.batchingColor,J.instancing=I.instancing,J.instancingColor=I.instancingColor,J.instancingMorph=I.instancingMorph,J.skinning=I.skinning,J.morphTargets=I.morphTargets,J.morphNormals=I.morphNormals,J.morphColors=I.morphColors,J.morphTargetsCount=I.morphTargetsCount,J.numClippingPlanes=I.numClippingPlanes,J.numIntersection=I.numClipIntersection,J.vertexAlphas=I.vertexAlphas,J.vertexTangents=I.vertexTangents,J.toneMapping=I.toneMapping}function Ih(v,I,J,k,V){I.isScene!==!0&&(I=Le),zt.resetTextureUnits();let dt=I.fog,Ct=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?I.environment:null,pt=tt===null?T.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:Yt.workingColorSpace,Mt=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,Rt=w.get(k.envMap||Ct,Mt),kt=k.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,Kt=!!J.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),bt=!!J.morphAttributes.position,Jt=!!J.morphAttributes.normal,de=!!J.morphAttributes.color,se=En;k.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(se=T.toneMapping);let ie=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Re=ie!==void 0?ie.length:0,Et=Nt.get(k),Ne=M.state.lights;if(Wt===!0&&(fe===!0||v!==$)){let re=v===$&&k.id===N;j.setState(k,v,re)}let $t=!1,oi=!1;k.version===Et.__version?Et.needsLights&&Et.lightsStateVersion!==Ne.state.version||V.isBatchedMesh&&Et.batching===!1||!V.isBatchedMesh&&Et.batching===!0||V.isBatchedMesh&&Et.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Et.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Et.instancing===!1||!V.isInstancedMesh&&Et.instancing===!0||V.isSkinnedMesh&&Et.skinning===!1||!V.isSkinnedMesh&&Et.skinning===!0||V.isInstancedMesh&&Et.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Et.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Et.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Et.instancingMorph===!1&&V.morphTexture!==null||Et.envMap!==Rt||k.fog===!0&&Et.fog!==dt||Et.numClippingPlanes!==void 0&&(Et.numClippingPlanes!==j.numPlanes||Et.numIntersection!==j.numIntersection)||Et.vertexAlphas!==kt||Et.vertexTangents!==Kt||Et.morphTargets!==bt||Et.morphNormals!==Jt||Et.morphColors!==de||Et.morphTargetsCount!==Re||Et.numLightProbeGrids!==ac(M.state.lightProbeGridArray)?$t=!0:(Et.outputColorSpace!==pt||Et.toneMapping!==se)&&(oi=!0):($t=!0,Et.__version=k.version);let De=Et.currentProgram;($t===!0||oi===!0)&&(De=oi===!0?Bh(k,I,V,pt,se):ls(k,I,V),H&&k.isNodeMaterial&&H.onUpdateProgram(k,De,Et));let cr=!1,Hn=!1,li=!1,Zt=De.getUniforms(),Ce=Et.uniforms;if(ut.useProgram(De.program)&&(cr=!0,Hn=!0,li=!0),k.id!==N&&(N=k.id,Hn=!0),cr||$!==v){ut.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),Zt.setValue(P,"projectionMatrix",v.projectionMatrix),Zt.setValue(P,"viewMatrix",v.matrixWorldInverse);let Me=Zt.map.cameraPosition;Me!==void 0&&Me.setValue(P,me.setFromMatrixPosition(v.matrixWorld)),Ae.logarithmicDepthBuffer&&Zt.setValue(P,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&Zt.setValue(P,"isOrthographic",v.isOrthographicCamera===!0),$!==v&&($=v,Hn=!0,li=!0)}if(Et.needsLights&&(Ne.state.sunShadowMap.length>0&&Zt.setValue(P,"sunShadowMap",Ne.state.sunShadowMap,zt),Ne.state.directionalShadowMap.length>0&&Zt.setValue(P,"directionalShadowMap",Ne.state.directionalShadowMap,zt),Ne.state.spotShadowMap.length>0&&Zt.setValue(P,"spotShadowMap",Ne.state.spotShadowMap,zt),Ne.state.pointShadowMap.length>0&&Zt.setValue(P,"pointShadowMap",Ne.state.pointShadowMap,zt)),V.isSkinnedMesh){Zt.setOptional(P,V,"bindMatrix"),Zt.setOptional(P,V,"bindMatrixInverse");let re=V.skeleton;re&&(re.boneTexture===null&&re.computeBoneTexture(),Zt.setValue(P,"boneTexture",re.boneTexture,zt))}V.isBatchedMesh&&(Zt.setOptional(P,V,"batchingTexture"),Zt.setValue(P,"batchingTexture",V._matricesTexture,zt),Zt.setOptional(P,V,"batchingIdTexture"),Zt.setValue(P,"batchingIdTexture",V._indirectTexture,zt),Zt.setOptional(P,V,"batchingColorTexture"),V._colorsTexture!==null&&Zt.setValue(P,"batchingColorTexture",V._colorsTexture,zt));let an=J.morphAttributes;if((an.position!==void 0||an.normal!==void 0||an.color!==void 0)&&b.update(V,J,De),(Hn||Et.receiveShadow!==V.receiveShadow)&&(Et.receiveShadow=V.receiveShadow,Zt.setValue(P,"receiveShadow",V.receiveShadow)),(k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial)&&k.envMap===null&&I.environment!==null&&(Ce.envMapIntensity.value=I.environmentIntensity),Ce.dfgLUT!==void 0&&(Ce.dfgLUT.value=pg()),Hn){if(Zt.setValue(P,"toneMappingExposure",T.toneMappingExposure),Et.needsLights&&Rh(Ce,li),dt&&k.fog===!0&&At.refreshFogUniforms(Ce,dt),At.refreshMaterialUniforms(Ce,k,nt,gt,M.state.transmissionRenderTarget[v.id]),Et.needsLights&&Et.numLightProbeGrids>0){let re=C,Me=0;for(let dn of M.state.lightProbeGridArray)dn.texture!==null&&(re.textures[Me]=dn.texture,re.min[Me]=dn.boundingBox.min,re.max[Me]=dn.boundingBox.max,re.resolution[Me]=dn.resolution,re.intensity[Me]=dn.intensity,Me++);for(let dn in re)re[dn].length=Me;Ce.probesSH.value=re.textures,Ce.probesMin.value=re.min,Ce.probesMax.value=re.max,Ce.probesResolution.value=re.resolution,Ce.probesIntensity.value=re.intensity}ns.upload(P,oc(Et),Ce,zt)}if(k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(ns.upload(P,oc(Et),Ce,zt),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&Zt.setValue(P,"center",V.center),Zt.setValue(P,"modelViewMatrix",V.modelViewMatrix),Zt.setValue(P,"normalMatrix",V.normalMatrix),Zt.setValue(P,"modelMatrix",V.matrixWorld),k.uniformsGroups!==void 0){let re=k.uniformsGroups;for(let Me=0,dn=re.length;Me<dn;Me++){let Ac=re[Me];xt.update(Ac,De),xt.bind(Ac,De)}}return De}function Rh(v,I){v.ambientLightColor.needsUpdate=I,v.sunLights.needsUpdate=I,v.sunLightShadows.needsUpdate=I,v.directionalLights.needsUpdate=I,v.directionalLightShadows.needsUpdate=I,v.pointLights.needsUpdate=I,v.pointLightShadows.needsUpdate=I,v.spotLights.needsUpdate=I,v.spotLightShadows.needsUpdate=I,v.rectAreaLights.needsUpdate=I,v.hemisphereLights.needsUpdate=I}function Dh(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return tt},this.setRenderTargetTextures=function(v,I,J){let k=Nt.get(v);k.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),Nt.get(v.texture).__webglTexture=I,Nt.get(v.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:J,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,I){let J=Nt.get(v);J.__webglFramebuffer=I,J.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(v,I=0,J=0){tt=v,Y=I,G=J;let k=null,V=!1,dt=!1;if(v){let pt=Nt.get(v);if(pt.__useDefaultFramebuffer!==void 0){ut.bindFramebuffer(P.FRAMEBUFFER,pt.__webglFramebuffer),W.copy(v.viewport),it.copy(v.scissor),Z=v.scissorTest,ut.viewport(W),ut.scissor(it),ut.setScissorTest(Z),N=-1;return}else if(pt.__webglFramebuffer===void 0)zt.setupRenderTarget(v);else if(pt.__hasExternalTextures)zt.rebindTextures(v,Nt.get(v.texture).__webglTexture,Nt.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let kt=v.depthTexture;if(pt.__boundDepthTexture!==kt){if(kt!==null&&Nt.has(kt)&&(v.width!==kt.image.width||v.height!==kt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");zt.setupDepthRenderbuffer(v)}}let Mt=v.texture;(Mt.isData3DTexture||Mt.isDataArrayTexture||Mt.isCompressedArrayTexture)&&(dt=!0);let Rt=Nt.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Rt[I])?k=Rt[I][J]:k=Rt[I],V=!0):v.samples>0&&zt.useMultisampledRTT(v)===!1?k=Nt.get(v).__webglMultisampledFramebuffer:Array.isArray(Rt)?k=Rt[J]:k=Rt,W.copy(v.viewport),it.copy(v.scissor),Z=v.scissorTest}else W.copy(yt).multiplyScalar(nt).round(),it.copy(Pt).multiplyScalar(nt).round(),Z=lt;if(J!==0&&(k=D),ut.bindFramebuffer(P.FRAMEBUFFER,k)&&ut.drawBuffers(v,k),ut.viewport(W),ut.scissor(it),ut.setScissorTest(Z),V){let pt=Nt.get(v.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+I,pt.__webglTexture,J)}else if(dt){let pt=I;for(let Mt=0;Mt<v.textures.length;Mt++){let Rt=Nt.get(v.textures[Mt]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Mt,Rt.__webglTexture,J,pt)}}else if(v!==null&&J!==0){let pt=Nt.get(v.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,pt.__webglTexture,J)}N=-1};function cc(v){let I=Nt.get(v);return(I.__readFormat!==v.format||I.__readType!==v.type)&&(I.__readFormat=v.format,I.__readType=v.type,I.__formatReadable=Ae.textureFormatReadable(v.format),I.__typeReadable=Ae.textureTypeReadable(v.type)),I}this.readRenderTargetPixels=function(v,I,J,k,V,dt,Ct,pt=0){if(!(v&&v.isWebGLRenderTarget)){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=Nt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Ct!==void 0&&(Mt=Mt[Ct]),Array.isArray(Mt)&&(Mt=Mt[0]),Mt){let Rt=ut.getBoundFramebuffer(P.READ_FRAMEBUFFER);ut.bindFramebuffer(P.READ_FRAMEBUFFER,Mt);try{let kt=v.textures[pt],Kt=kt.format,bt=kt.type;v.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+pt);let Jt=cc(kt);if(Jt.__formatReadable===!1){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Jt.__typeReadable===!1){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=v.width-k&&J>=0&&J<=v.height-V&&P.readPixels(I,J,k,V,ct.convert(Kt),ct.convert(bt),dt)}finally{ut.bindFramebuffer(P.READ_FRAMEBUFFER,Rt)}}},this.readRenderTargetPixelsAsync=async function(v,I,J,k,V,dt,Ct,pt=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=Nt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Ct!==void 0&&(Mt=Mt[Ct]),Array.isArray(Mt)&&(Mt=Mt[0]),Mt)if(I>=0&&I<=v.width-k&&J>=0&&J<=v.height-V){let Rt=ut.getBoundFramebuffer(P.READ_FRAMEBUFFER);ut.bindFramebuffer(P.READ_FRAMEBUFFER,Mt);let kt=v.textures[pt],Kt=kt.format,bt=kt.type;v.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+pt);let Jt=cc(kt);if(Jt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Jt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let de=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,de),P.bufferData(P.PIXEL_PACK_BUFFER,dt.byteLength,P.STREAM_READ),P.readPixels(I,J,k,V,ct.convert(Kt),ct.convert(bt),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),ut.bindFramebuffer(P.READ_FRAMEBUFFER,Rt);let se=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await EA(P,se,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,de),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,dt),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(de),P.deleteSync(se),dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,I=null,J=0){let k=Math.pow(2,-J),V=Math.floor(v.image.width*k),dt=Math.floor(v.image.height*k),Ct=I!==null?I.x:0,pt=I!==null?I.y:0;zt.setTexture2D(v,0),ut.activeTexture(P.TEXTURE0),P.copyTexSubImage2D(P.TEXTURE_2D,J,0,0,Ct,pt,V,dt),ut.unbindTexture()},this.copyTextureToTexture=function(v,I,J=null,k=null,V=0,dt=0){let Ct,pt,Mt,Rt,kt,Kt,bt,Jt,de,se=v.isCompressedTexture?v.mipmaps[dt]:v.image;if(J!==null)Ct=J.max.x-J.min.x,pt=J.max.y-J.min.y,Mt=J.isBox3?J.max.z-J.min.z:1,Rt=J.min.x,kt=J.min.y,Kt=J.isBox3?J.min.z:0;else{let Zt=Math.pow(2,-V);Ct=Math.floor(v.width*Zt),pt=Math.floor(v.height*Zt),v.isDataArrayTexture?Mt=se.depth:v.isData3DTexture?Mt=Math.floor(se.depth*Zt):Mt=1,Rt=0,kt=0,Kt=0}k!==null?(bt=k.x,Jt=k.y,de=k.z):(bt=0,Jt=0,de=0);let ie=ct.convert(I.format),Re=ct.convert(I.type),Et;I.isData3DTexture?(zt.setTexture3D(I,0),Et=P.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(zt.setTexture2DArray(I,0),Et=P.TEXTURE_2D_ARRAY):(zt.setTexture2D(I,0),Et=P.TEXTURE_2D),ut.activeTexture(P.TEXTURE0),ut.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,I.flipY),ut.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),ut.pixelStorei(P.UNPACK_ALIGNMENT,I.unpackAlignment);let Ne=ut.getParameter(P.UNPACK_ROW_LENGTH),$t=ut.getParameter(P.UNPACK_IMAGE_HEIGHT),oi=ut.getParameter(P.UNPACK_SKIP_PIXELS),De=ut.getParameter(P.UNPACK_SKIP_ROWS),cr=ut.getParameter(P.UNPACK_SKIP_IMAGES);ut.pixelStorei(P.UNPACK_ROW_LENGTH,se.width),ut.pixelStorei(P.UNPACK_IMAGE_HEIGHT,se.height),ut.pixelStorei(P.UNPACK_SKIP_PIXELS,Rt),ut.pixelStorei(P.UNPACK_SKIP_ROWS,kt),ut.pixelStorei(P.UNPACK_SKIP_IMAGES,Kt);let Hn=v.isDataArrayTexture||v.isData3DTexture,li=I.isDataArrayTexture||I.isData3DTexture;if(v.isDepthTexture){let Zt=Nt.get(v),Ce=Nt.get(I),an=Nt.get(Zt.__renderTarget),re=Nt.get(Ce.__renderTarget);ut.bindFramebuffer(P.READ_FRAMEBUFFER,an.__webglFramebuffer),ut.bindFramebuffer(P.DRAW_FRAMEBUFFER,re.__webglFramebuffer);for(let Me=0;Me<Mt;Me++)Hn&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Nt.get(v).__webglTexture,V,Kt+Me),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Nt.get(I).__webglTexture,dt,de+Me)),P.blitFramebuffer(Rt,kt,Rt+Ct,kt+pt,bt,Jt,bt+Ct,Jt+pt,P.DEPTH_BUFFER_BIT,P.NEAREST);ut.bindFramebuffer(P.READ_FRAMEBUFFER,null),ut.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(V!==0||v.isRenderTargetTexture||Nt.has(v)){let Zt=Nt.get(v),Ce=Nt.get(I);ut.bindFramebuffer(P.READ_FRAMEBUFFER,R),ut.bindFramebuffer(P.DRAW_FRAMEBUFFER,Q);for(let an=0;an<Mt;an++)Hn?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Zt.__webglTexture,V,Kt+an):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Zt.__webglTexture,V),li?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ce.__webglTexture,dt,de+an):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Ce.__webglTexture,dt),V!==0?P.blitFramebuffer(Rt,kt,Rt+Ct,kt+pt,bt,Jt,bt+Ct,Jt+pt,P.COLOR_BUFFER_BIT,P.NEAREST):li?P.copyTexSubImage3D(Et,dt,bt,Jt,de+an,Rt,kt,Ct,pt):P.copyTexSubImage2D(Et,dt,bt,Jt,Rt,kt,Ct,pt);ut.bindFramebuffer(P.READ_FRAMEBUFFER,null),ut.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else li?v.isDataTexture||v.isData3DTexture?P.texSubImage3D(Et,dt,bt,Jt,de,Ct,pt,Mt,ie,Re,se.data):I.isCompressedArrayTexture?P.compressedTexSubImage3D(Et,dt,bt,Jt,de,se.width,se.height,Mt,ie,se.data):P.texSubImage3D(Et,dt,bt,Jt,de,Ct,pt,Mt,ie,Re,se):v.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,dt,bt,Jt,Ct,pt,ie,Re,se.data):v.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,dt,bt,Jt,se.width,se.height,ie,se.data):P.texSubImage2D(P.TEXTURE_2D,dt,bt,Jt,Ct,pt,ie,Re,se);ut.pixelStorei(P.UNPACK_ROW_LENGTH,Ne),ut.pixelStorei(P.UNPACK_IMAGE_HEIGHT,$t),ut.pixelStorei(P.UNPACK_SKIP_PIXELS,oi),ut.pixelStorei(P.UNPACK_SKIP_ROWS,De),ut.pixelStorei(P.UNPACK_SKIP_IMAGES,cr),dt===0&&I.generateMipmaps===!0&&I.mipmapsAutoUpdate===!0&&P.generateMipmap(Et),ut.unbindTexture()},this.initRenderTarget=function(v){Nt.get(v).__webglFramebuffer===void 0&&zt.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?zt.setTextureCube(v,0):v.isData3DTexture?zt.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?zt.setTexture2DArray(v,0):zt.setTexture2D(v,0),ut.unbindTexture()},this.resetState=function(){Y=0,G=0,tt=null,ut.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return en}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Yt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Yt._getUnpackColorSpace()}};var rs={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var je=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},gg=new Zi(-1,1,1,-1,0,1),Xl=class extends ve{constructor(){super(),this.setAttribute("position",new oe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new oe([0,2,0,0,2,0],2))}},xg=new Xl,si=class{constructor(t){this._mesh=new be(xg,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,gg)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var fo=class extends je{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof ue?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=zn.clone(t.uniforms),this.material=new ue({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new si(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var er=class extends je{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},po=class extends je{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var mo=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new Dt);this._width=n.width,this._height=n.height,e=new Se(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Be}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new fo(rs),this.copyPass.material.blending=On,this.timer=new Ds}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}er!==void 0&&(a instanceof er?n=!0:a instanceof po&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new Dt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var go=class extends je{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new It}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}};var ch={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new It(0)},defaultOpacity:{value:0}},vertexShader:`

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

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var as=class i extends je{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new Dt(t.x,t.y):new Dt(256,256),this.clearColor=new It(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Se(r,a,{type:Be,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let A=0;A<this.nMips;A++){let f=new Se(r,a,{type:Be,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+A,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let h=new Se(r,a,{type:Be,depthBuffer:!1});h.texture.name="UnrealBloomPass.v"+A,h.texture.generateMipmaps=!1,this.renderTargetsVertical.push(h),r=Math.round(r/2),a=Math.round(a/2)}let o=ch;this.highPassUniforms=zn.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ue({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let A=0;A<this.nMips;A++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[A])),this.separableBlurMaterials[A].uniforms.invSize.value=new Dt(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=zn.clone(rs.uniforms),this.blendMaterial=new ue({uniforms:this.copyUniforms,vertexShader:rs.vertexShader,fragmentShader:rs.fragmentShader,premultipliedAlpha:!0,blending:Cn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new It,this._oldClearAlpha=1,this._basic=new qn,this._fsQuad=new si(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Dt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let a=0;a<t;a++)e.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let s=[],r=[];for(let a=1;a<t;a+=2){let o=e[a],l=a+1<t?e[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new ue({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Dt(.5,.5)},direction:{value:new Dt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new ue({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};as.BlurDirectionX=new Dt(1,0);as.BlurDirectionY=new Dt(0,1);var nr={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var xo=class extends je{constructor(){super(),this.isOutputPass=!0,this.uniforms=zn.clone(nr.uniforms),this.material=new qi({name:nr.name,uniforms:this.uniforms,vertexShader:nr.vertexShader,fragmentShader:nr.fragmentShader}),this._fsQuad=new si(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Yt.getTransfer(this._outputColorSpace)===jt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Fs?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ls?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Ns?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Os?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Qs?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===zs?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===ks&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Ah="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";var vo={And:[54,225,225,55,55,72,55,445,445,928],Ant:[909,666,666,1002,666,1243],Aps:[421,1098,1098,465,465,655],Aqr:[395,157,157,164,164,431,431,825,825,535,825,1084,535,526,526,230,230,348,348,507],Aql:[169,119,119,11,11,365,11,468,468,217,119,250,250,271],Ara:[555,200,200,387,200,142,142,163,163,347,142,243],Ari:[337,905,905,48,48,105,105,1313],Aur:[112,5,5,40,40,103,5,167,167,378,378,204,204,167],Boo:[2,117,117,279,279,286,286,180,180,317,317,2,2,110],Cae:[1752,1712,1712,843,843,953],Cam:[866,536,536,702,702,1033,1033,865,865,630],Cnc:[529,1075,1075,483,483,665,483,289],CVn:[156,671],CMa:[45,0,0,35,178,22,22,35,35,88,0,780],CMi:[7,155],Cap:[315,190,190,603,603,586,586,900,900,376,376,1102,1102,147,147,354,354,696,696,564,564,315],Car:[1,278,278,37,37,71,71,175,175,124,37,27,27,237,237,124],Cas:[73,66,66,90,90,109,109,253],Cen:[99,63,63,76,76,10,10,3,76,94,94,78,78,199,94,183,183,122],Cep:[87,218,218,215,215,292,292,246,246,87,246,383,383,625],Cet:[688,676,676,93,93,275,275,557,557,182,182,371,371,320,320,272,272,305,305,52,52,285,285,371],Cha:[754,560,560,580,580,1445,1445,670,670,850,850,580],Cir:[211,563,563,910],Col:[449,106,106,195,195,494,195,764,764,779,779,434],Com:[766,672,672,2096],CrA:[1392,1482,1482,584,584,585,585,994,994,1192,1192,1052],CrB:[602,353,353,68,68,429,429,1038,1038,609,609,1596],Crv:[172,98,98,162,162,107,107,172,172,530],Crt:[566,879,879,567,567,308,308,566,567,1159],Cru:[23,19,132,17],Cyg:[18,64,64,189,146,64,64,89],Del:[339,394,394,685,685,832,832,339,339,540],Dor:[661,226,226,1147,1147,386,386,750],Dra:[130,69,69,382,382,1403,1403,130,382,187,187,314,314,207,207,121,121,521,521,233,233,343,343,452,452,428,187,423],Equ:[1114,889,889,478],Eri:[129,528,528,479,479,448,448,161,161,298,298,372,372,461,461,355,355,219,219,306,306,359,359,8],For:[1104,855,855,446],Gem:[46,808,808,165,165,148,148,231,15,312,312,294,294,399,399,42,46,15],Gru:[177,860,860,30,30,60,60,469,60,284,284,593],Her:[134,296,296,203,203,477,477,134,134,126,126,380,477,202,202,282,203,443,443,408],Hor:[1581,514,514,441,441,1470],Hya:[613,840,840,714,714,765,765,254,254,613,254,191,191,456,456,472,472,47,47,591,591,328,328,411,411,192,192,301,301,694,694,173,173,228],Hyi:[131,143,143,220,220,131],Ind:[1116,803,803,796,796,194,796,344],Lac:[597,974,974,975,975,834,834,396,396,775,775,916,916,861],Leo:[21,291,291,101,101,270,270,457,457,166,101,95,95,62,62,242,242,95],LMi:[955,878,878,632,632,419,419,1137],Lep:[97,139,139,323,323,410,410,362,362,303,303,97,97,235,235,763,763,844,235,210,210,139,362,1088],Lib:[102,123,123,232,232,318,318,475,475,102,318,346],Lup:[304,77,77,111,111,216,216,309,309,491,491,264,264,128,128,252,252,263,263,454,454,77],Lyn:[196,413,413,502,502,664,664,1044,1044,752,752,874],Lyr:[4,771,771,716,716,222,222,274,274,771],Men:[1797,2031,2031,2326,2326,2758,2758,2991],Mic:[1434,1092,1092,1142,1142,1308],Mon:[741,480,480,606,606,868,868,838,868,892,892,1072],Mus:[114,185,185,332,332,451,451,114,114,582,582,340],Nor:[1064,531,531,871,871,1153,1153,1064],Oct:[388,610,610,726,726,388],Oph:[59,127,127,381,381,244,244,85,85,96,96,221,221,120,120,415,415,212,212,59],Ori:[9,299,299,25,9,53,25,67,67,28,28,53,67,6,6,56,56,53],Pav:[43,266,266,310,310,499,499,523,523,841,841,638,638,43,638,770,770,757,757,335],Peg:[84,91,91,137,91,297,297,82,91,259,259,626],Per:[384,158,158,33,33,174,174,150,150,140,140,541,158,546,546,403,403,61,61,256],Phe:[455,482,482,81,81,260,260,486,486,234,234,455,234,476],Pic:[433,908,908,1269,1269,227],Psc:[732,1017,1017,836,836,1335,1335,687,687,826,826,527,527,598,598,698,698,358,358,1512,1512,902,902,598,836,668,668,330],PsA:[746,901,901,711,711,862,862,633,633,16,16,618,618,711],Pup:[205,116,116,241,241,133,133,70,70,223,223,205,205,159],Pyx:[501,351,351,519],Ret:[245,837,837,961,961,906,906,245,906,432],Sge:[280,416,416,782,416,783],Sgr:[168,118,118,135,135,208,208,51,51,239,239,100,100,36,36,118,208,100,168,36],Sco:[79,153,153,13,13,136,136,75,75,188,188,333,333,240,240,39,39,181,181,83,83,115,115,24,79,104,79,152],Scl:[785,815,815,976,976,1267,1267,718],Sct:[440,637,637,1154,1154,1127,1127,440],Ser:[575,438,438,350,350,406,406,108,108,364,364,295,739,675,675,302,302,224,224,1028],Sex:[887,1801,1801,2075,2075,2143,2143,1721,1721,887],Tau:[293,385,385,341,341,257,257,12,12,171,341,276,276,375],Tel:[935,287,287,594],Tri:[261,170,170,518,518,261],TrA:[41,141,141,151,151,41],Tuc:[144,512,512,776,776,643,643,903,903,881,881,144],UMa:[34,80,80,86,86,236,236,34,236,31,31,74,74,38],UMi:[50,769,769,650,650,728,728,1528,1528,186,186,58,58,728],Vel:[32,44,44,92,92,300,300,113,32,65,65,326],Vir:[329,463,463,342,342,255,255,138,255,251,251,14,251,368,368,459],Vol:[753,510,510,397,397,489,489,753,753,391,391,515],Vul:[1221,842,842,982,982,1053,1053,925,925,996]},hh={\uBCA0\uD154\uAC8C\uC6B0\uC2A4:9,\uB9AC\uAC94:6,\uBCA8\uB77C\uD2B8\uB9AD\uC2A4:25,\uC54C\uB2D0\uB78C:28,\uC0AC\uC774\uD504:56,\uB450\uBCA0:34,\uBA54\uB77C\uD06C:80,\uC54C\uB9AC\uC624\uD2B8:31,\uBBF8\uC790\uB974:74,\uC54C\uCE74\uC774\uB4DC:38,\uCE74\uD504:73,\uC170\uB2E4\uB974:66,\uAC10\uB9C8\uBCC4:90,\uB8E8\uD06C\uBC14:109,\uC138\uAE34:253,\uC2DC\uB9AC\uC6B0\uC2A4:0,\uBCA0\uAC00:4},Kl=36e3,uh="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pKCAEBQSAkJCWAhIAQWhKCQEhISCEBQSCkJSSAhISQWhqCQEhISCEJACCkJRSAgICQUhICQUhISiEJASAkJRSQgICQUhICQUhICSEBCSCkJBSSgICQUhICUUhKCSEJASCkJASSgIAQUhICQVhICyUBASCkJBSSgIAWWhICQVhICSUBASikJASSgIAWWhICUUhICSUBACCkJASCgIASWhICUUhIKSUBACikJBSioIASWhIAQUhICSUBACCkJBSioIASWhIAQUhICSUBACSkJBCCoIASWhKAQUhYKSVBAASkJBCSgIASWhKAAUhIISVBAASlJRASgIASWhIAAUhKISVBAASkJRACgIBQWoIAAUpKICUBACCkJBACgIRQWoIAAUpKICUBAACkBBACgIRQWoIAAUpIICUBCIClBBACgIRQWgIAAUoIIAUBCIClBBAChIBQWgIBAVgIIAUBCKClBBAChABQWgIBAVgIIAUBCKCkBBICpABQGgIBQVoIIAUAAKCkBBICpABQGgIBQVoIJAVIAKCkBBKCpABQGoABQVgIJAVICKAkBRKCoARYGoABQUgIJAVIAKAlABKCoABYGoABUEgIJQVIAKAlEBKCgABYGoABUUgAJQVAAKAlEBKCgABaGoABUVogJQVAAKAlERKCoABaCoABUUogJQUAAKAlERKioABaCoABUUogJQVAAKQFEBKigEBaCgCBQUogJQVAAKQFEBKihEBeCgCBQQoiJUVACKSEERKihEBaCoCBQQoiJUUAiKSEERKiAERaCoCBSQgiJUUAwKSEERKCAERaCoGBSQgiJUQAwKwFERKCAERaigGBSQgiJQQAgKQEExKCAEBaiAGBSQoyJQQAgKQFExKCAFBaiAGBSQgiJQQAwKQEExKCAFRaCAGBSRgmJQQAwKQAExKCAFRaiAGBSAg2JQQAoKUAExKCAFRaCAEBSAgmJUQAqKUAExKCAFRaiAEBSAAmJUQAqKUAEhKAAFxaiAFBSBA2JUQAqKQAEhKAAFhKiAFBSAAmJUAIqKQAEhKgBFhKCAFBWBA0JQAAoKQQEpKAAFxKCAFBSAAkJQAIoIQQEpKAAHxKAAFBSAAlJQAAoIQQEpKAAFxKAAFBWCAlJQAAoIQQEoKAAFxKAAFBSCAlJQAAoIQQEoKAAFpKAAFBCCAlBQAAoIQQEoKABFpKAAFBCCAlBQAAoIQQEoIARFoKAAFBCCIlBQAApIQQEoIARFoKAIFBCCAlBQAIpAQQEoIARFoKAIFJGCAlBACIpCQQEoIAQFoKAAFIGCAlBACIpCQREoIgUFoKAAFIWCAlBACApAQQEoAgUFoIgQFIWCIlBECApAQQEoAgUFoIgQFIGCIlBECgpAEQEoCgUFoIgQFICCIlAUCgpAEQE4CgVFoIgUFICiIlAUCgpAEQEoAgVFompWVtp62tv/+////////////a29PaUnInAEiopAUSkoAkVEoCgUFIEiAlAEiohAUSgoAkUEoAgUFIGiElAEioxAUSgoAkUEoAgUEYGiEFAEighAUSgoAkUEoAgUEYGiEFAEighAESgiAkUloAgUEYGiUEAEighAESgiAkUhoAgUEYEiUEQEigpAESgiAkWhiAgUEYEiUEQEikJAESgiAkWhiAgUEYAiUEQEikJQESgiAkWgiAgUBaAiUEQEjkIRESgiQkWgiAgUBaAiUEQEjkARESgKQkWgiAgUhaAiUESEikARESgKQEWgiAgUgSIiUBSEikARESgKQEWgiAgVgSIiUBSEikARESgKRUWgCAgVgSIiUBSEikARECoCRUSgKAgVgSIgUBSAikARECoCRUSgKAgVgSIgUASKiEARECoCRUCgKAgVgSIgVASKiEARECoCRUCgCBwRgSIgVASKgEARECICRUCgCBQRgSIgVASKgEARECICRUCoCBQBgSIgVASKgEAROCICRUCoCBQBgSIgRASKgEARKCICRUCoCBQBgSJgRASKgFARKAICRUCICBQBgSJgRASKgFARKAICRcCICBQBgSJQBASKgBARKAICRcCICBQBoSJQBASKgBARKAICRYAICBQBISJQBASKgBERKAICRaAICBQBISJQBASKgBEQKAJCRKAICBQBIyJQBASKABEQKAJCRKAICBQBIyBQBASIABEQKAJCRKAICBQBIiBQAISIQBEQKABGQKAICBABIiBQAISIQBEQKABEQKAACBCBIiBQAISAQAEQIABEQKAACBGBAiBAAIiAQAEQIABEQKAACAGBAiBAAAiAAAEQIgIEQIAAEAEBAiBAAAiAAAEQAgAEQAAAEAABAiAAAAiAAAEgAAAEQAAAEAgBAiAAAAiAAAEgAAAEQAAAEAABAmAAAAiAAAEgAAIEQAAAEAABAkAAAAiAAAAgAAIEwAAAEAABAkAAAAiAAAAgEAIEgAAAEAgBAEAABAgAAAAgEAIEgAAAEAABAEAAAAgAAQAgEAAAgAAAAAAAAEAgAAAAAQAgAAAAgAAAAAAAAEAgAAAAAQAgAAAAgAAAAAACAEAAAAAAAQAAAAAAgEAAAAACAEAAAAAAAQAAAAQAgAAAAAACAQAABAAAAQAAAAQAAAAIAAACAQAACAAAAQAAAAQCAAAIAAACAAAACAAAAQAAAAQCAAAAAAACAAAACAQAAAAAAAQAAAAACAACAAAACAAAAAAAAAQAAAAQCAAAAAAACAAAACAQAAQAAAAQAAAAAAAACAAAACAQAAAAAAAQAAAAQCAAAAAAACAAAAAAAAAQAAAAQAAAAAAAACAAAAAAAAAQAAAAQAAAAAAAACAAAACAAAAQAAAAQAAAAAAAACAAAACAAAAAAAAAQAAAAAABACAAAACAAAAAAAAAQAAAAAABAAAAAACAAAAAAAAAAAAAAAABAAAAAACAAAAAAAIAAAAAAAABAAAAAAAAAAAAAAIAAAAACAABAAAAAAAAAAAAAAIAAAAAAAAAAAAAAAAAAAAAAAIAAAAAAAABAAAAAAAAAAAAAAIAAAAAAAAAAAAABAAAAAAAAAIAAAAAAAABAAAABAAAAAAAAAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA",fh=[[-.18,.21,.21,-.72,-2.17,-1.27,1.96,.6,2.36,-.1,-1.15,.77,.11,.19,-.83,.69,1.17,-1.23,-.62,-1.04,1.85,-.79,-.34,-4.01,-.8,1.47,-1.57,3.2,-.95,-.7,-1.43,1.16,-1.71,2.69,.2,1.6,-.12,-1.73,-1.64,1.07,1.78,.64,.91,-.5,-1.84,-.21,-1.19,-1.19,.96,-.51,-1.38,-2.31,-1.06,.05,-.89,-.46,-.4,-2.64,.72,.78,1.75,.54,.5,1.02,-2.79,.5,.31,-.6,-1.69,-.15,-1.74,1.46,2.07,.91,1.55,1.34,1.76,-2.22,.72,1.21,-1.08,.71,-.18,.46,-.47,.59,-2.93,-.41,4.17,1.36,-2.92,.29,-5.59,1.58,-1.14,.5,.56,-.82,2.11,.58,1.47],[1.61,1.34,-1.6,-2.62,-.69,1.99,2.24,.47,.6,-2.16,2.69,1.81,-.08,1.47,-1.05,.09,-.35,-.1,-.74,.94,1.99,.17,-.31,-2.64,.91,.76,.68,.3,-.39,-1.16,-2.21,2.23,2.34,-.27,1.84,-1.43,3.92,.38,2.2,.21,-.68,-1.23,-2.16,1.02,-.05,-.12,3.05,-.11,1.51,-1.16,.72,.84,1.02,1.18,2.15,.4,.55,-.59,-.35,-1.07,-1.25,-2.38,.7,.06,1.43,-.33,-.23,-1.34,.21,.05,-2.1,-1.07,-1.24,-.28,-.6,-1.81,-2.89,-1.11,-.22,-1.11,2.03,-.97,.95,-1.08,-2.4,5.54,.5,.18,-.87,1.99,.63,-.2,-2.88,.07,-.48,2.11,-.81,-2.12,-.1,.17,-3.14],[.07,-1.27,.63,.37,2.92,.22,.88,-2.72,-2.69,.67,1.08,-3.02,1.81,.47,-1.69,-2.89,-.24,1.21,-.16,1.02,-.1,-1.59,.66,3.15,1.18,-.3,.12,1.63,-1.36,3.64,4.72,1.11,-.73,.2,-2.64,.5,.08,-.13,-.91,-.33,.91,-.41,-1.42,-3.87,-1.72,-.8,1.2,-.56,-2.9,-.61,.84,1.58,.38,-.35,-2.72,-.27,-.01,-.41,-1.96,.43,-.11,-4.38,1.42,.55,-1.02,.54,-2.26,-2.51,.04,2.24,.46,1.26,-1.31,-1.01,0,-3.61,.51,-2.31,1.28,.73,-.89,4.08,.05,.05,3.22,-2.13,.57,.24,2.02,.56,.81,-1.17,1.78,-.72,1.55,-.32,1.03,-.25,-2.21,-2.17,-.58]];function ph(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new ve;l.morphTargetsRelative=o;let c=0;for(let A=0;A<i.length;++A){let f=i[A],h=0,g=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in f.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(f.attributes[m]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in f.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[m].length!==i[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(f.morphAttributes[m]),g++}if(g!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+". Make sure all geometries have the same number of morph attributes."),null;if(t){let m;if(e)m=f.index.count;else if(f.attributes.position!==void 0)m=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,A),c+=m}}if(e){let A=0,f=[];for(let h=0;h<i.length;++h){let g=i[h].index;for(let m=0;m<g.count;++m)f.push(g.getX(m)+A);A+=i[h].attributes.position.count}l.setIndex(f)}for(let A in r){let f=dh(r[A]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+A+" attribute."),null;l.setAttribute(A,f)}for(let A in a){let f=a[A][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[A]=[];for(let h=0;h<f;++h){let g=[];for(let _=0;_<a[A].length;++_)g.push(a[A][_][h]);let m=dh(g);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+A+" morphAttribute."),null;l.morphAttributes[A].push(m)}}}return l}function dh(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let A=i[c];if(t===void 0&&(t=A.array.constructor),t!==A.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=A.itemSize),e!==A.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=A.normalized),n!==A.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=A.isInterleavedBufferAttribute?Qe:A.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=A.count*e}let a=new t(r),o=new Ee(a,e,n),l=0;for(let c=0;c<i.length;++c){let A=i[c];if(A.isInterleavedBufferAttribute){let f=l/e;for(let h=0,g=A.count;h<g;h++)for(let m=0;m<e;m++){let _=A.getComponent(h,m);o.setComponent(h+f,m,_)}}else a.set(A.array,l);l+=A.count*e}return s!==void 0&&(o.gpuType=s),o}var vg=new Float64Array(1),O_=new Int32Array(vg.buffer);var ir=[-1.35,-.8,-.36,0,.36,.8,1.35],_o=ir.length+1,Mo=9,So=5.5,_g=(_o+1)*Mo+(Mo+1)*2,mh=()=>Math.sqrt(-2*Math.log(1-Math.random()))*Math.cos(6.2832*Math.random()),ql=i=>{let t=i.map(l=>[Math.max(-11.8,Math.min(11.8,l[0])),Math.max(-7.3,Math.min(7.3,l[1]))]),e=(l,c)=>{let A=[...l,l[0]],f=[0];for(let _=1;_<A.length;_++)f.push(f[_-1]+Math.hypot(A[_][0]-A[_-1][0],A[_][1]-A[_-1][1]));let h=f.at(-1),g=[],m=1;for(let _=0;_<c;_++){let u=_/c*h;for(;f[m]<u;)m++;let p=(u-f[m-1])/(f[m]-f[m-1]||1);g.push([A[m-1][0]+(A[m][0]-A[m-1][0])*p,A[m-1][1]+(A[m][1]-A[m-1][1])*p])}return[g,h]};if(t.length<8)return null;let n;if([t,n]=e(t,200),n<14)return null;for(let l=0;l<14;l++)t=t.map((c,A)=>{let f=t[(A+199)%200],h=t[(A+1)%200];return[(f[0]+c[0]*2+h[0])/4,(f[1]+c[1]*2+h[1])/4]});if([t,n]=e(t,Math.round(n/.22)),n<12)return null;let s=t.length,r=t.map((l,c)=>{let A=t[(c+1)%s],f=t[(c+s-1)%s];return Math.atan2(A[1]-f[1],A[0]-f[0])}),a=new Float32Array(260*170);for(let l=0;l<170;l++)for(let c=0;c<260;c++){let A=(c/259*2-1)*13,f=(l/169*2-1)*8.5,h=1e9;for(let g=0;g<s;g++){let m=t[g][0]-A,_=t[g][1]-f,u=m*m+_*_;u<h&&(h=u)}a[l*260+c]=.78-Math.sqrt(h)}return{p:t,dir:r,n:s,L:n,room:(l,c)=>{let A=(l/13+1)/2*259,f=(c/8.5+1)/2*169;if(A<0||f<0||A>=259||f>=169)return-1;let h=A|0,g=f|0,m=A-h,_=f-g,u=g*260+h;return(a[u]*(1-m)+a[u+1]*m)*(1-_)+(a[u+260]*(1-m)+a[u+260+1]*m)*_}}},gh=Array.from({length:160},(i,t)=>{let e=-t/160*6.2832;return[Math.cos(e)*9.6+Math.cos(3*e)*.9,Math.sin(e)*5+Math.sin(2*e+.6)*1.5+Math.cos(4*e)*.55]}),xh=(i,t=64)=>{let e={track:i,cars:[],gen:0,best:0,lap:0,crashed:[],t:0},n=[],s=()=>Float32Array.from({length:_g},()=>mh()*1.1),r=c=>({w:c,x:e.track.p[0][0],y:e.track.p[0][1],a:e.track.dir[0],v:1,at:0,run:0,far:0,idle:0,on:!0,eye:new Float32Array(_o),lap:0,t:0});e.lead=null;let a=()=>{e.gen++,e.t=0,e.cars=n.map(r),e.lead=e.cars[0]};e.reset=c=>{c&&(e.track=c),e.gen=0,e.best=0,e.lap=0,n=Array.from({length:t},s),a()},e.keep=c=>{e.track=c,e.best=0,e.lap=0,e.gen--,a()},e.scatter=()=>e.cars.forEach((c,A)=>{let f=c.at=Math.floor(A/t*e.track.n);[c.x,c.y]=e.track.p[f],c.a=e.track.dir[f],c.v=3});let o=c=>c.far+(c.lap?400+4e3/c.lap:0),l=()=>{let c=[...e.cars].sort((h,g)=>o(g)-o(h)),A=c.slice(0,7),f=c.slice(0,3).map(h=>h.w);for(;f.length<t-3;){let h=A[Math.random()**1.6*7|0].w,g=A[Math.random()*7|0].w,m=Math.random()<.5?.1:.32,_=Math.random()<.35;f.push(h.map((u,p)=>(_&&Math.random()<.5?g[p]:u)+(Math.random()<.35?mh()*m:0)))}for(;f.length<t;)f.push(s());n=f,a()};return e.step=c=>{e.t+=c,e.crashed.length=0;let A=0,{p:f,n:h,L:g,room:m}=e.track;for(let u of e.cars){if(!u.on)continue;A++,u.t+=c;for(let M=0;M<ir.length;M++){let d=u.a+ir[M],S=Math.cos(d),U=Math.sin(d),T=0;for(let F=0;F<14&&T<So;F++){let H=m(u.x+S*T,u.y+U*T);if(H<.03)break;T+=H+.02}u.eye[M]=Math.min(1,T/So)}u.eye[_o-1]=u.v/9;let p=0,y=[];for(let M=0;M<Mo;M++){let d=u.w[p++];for(let S=0;S<_o;S++)d+=u.w[p++]*(u.eye[S]*2-.7);y.push(Math.tanh(d))}let B=[0,1].map(()=>{let M=u.w[p++];for(let d=0;d<Mo;d++)M+=u.w[p++]*y[d];return Math.tanh(M)});u.turn=B[0],u.v+=(B[1]>0?B[1]*7:B[1]*11)*c,u.v=Math.max(.6,Math.min(9,u.v)),u.a+=B[0]*3.4/(1+u.v*.09)*c,u.x+=Math.cos(u.a)*u.v*c,u.y+=Math.sin(u.a)*u.v*c;let C=0,E=1e9;for(let M=-4;M<14;M++){let d=(u.at+M+h)%h,S=(f[d][0]-u.x)**2+(f[d][1]-u.y)**2;S<E&&(E=S,C=M)}u.at=(u.at+C+h)%h,u.run+=C,u.run>u.far?(u.far=u.run,u.idle=0):u.idle+=c,!u.lap&&u.run>=h&&(u.lap=u.t,(!e.lap||u.t<e.lap)&&(e.lap=u.t)),m(u.x,u.y)<.1?(u.on=!1,e.crashed.push(u)):(u.idle>1||u.run*g/h<(u.t-1.2)*1.9)&&(u.on=!1),u.run>=h*2&&(u.on=!1),e.best=Math.max(e.best,Math.min(1,u.far/h))}e.live=A;let _=e.cars.filter(u=>u.on);if(_.length){let u=_.reduce((p,y)=>y.run>p.run?y:p);(!e.lead?.on||u.run>e.lead.run+6)&&(e.lead=u)}(!A||e.t>Math.min(22,9+e.gen*1.6))&&l()},e.reset(),e};var yo=matchMedia("(prefers-reduced-motion:reduce)"),pe=(i,t,e)=>new z(i,t,e),Ie=(i=1,t=0)=>t+Math.random()*(i-t),sn=(i,t,e)=>Math.max(t,Math.min(e,i)),Mi=(i,t)=>1-Math.exp(-i*t),wh=i=>Uint8Array.from(atob(i),t=>t.charCodeAt(0)),Vn=new It("#2f62ff"),ze=new It("#ffffff"),Sg="attribute float size; attribute vec3 tint; attribute float a; uniform float u; varying vec4 c; void main(){ c = vec4(tint, a); vec4 p = modelViewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * p; gl_PointSize = a > 0. ? max(size * u, 1.2) : 0.; }",yg=`varying vec4 c; void main(){ float d = length(gl_PointCoord - .5) * 2.; float g = smoothstep(1., .55, d); gl_FragColor = vec4(c.rgb, c.a * g); if (g < .01) discard;
#include <colorspace_fragment>
}`,jl=(i=Sg,t={},e=yg)=>new ue({vertexShader:i,fragmentShader:e,uniforms:{u:{value:1},...t},transparent:!0,depthWrite:!1,blending:Cn}),rr=class{constructor(t,e=jl()){let n=this.g=new ve,s=(r,a)=>{let o=new Ee(new Float32Array(t*a),a);return o.setUsage(wl),n.setAttribute(r,o),o};this.p=s("position",3),this.s=s("size",1),this.c=s("tint",3),this.a=s("a",1),this.n=t,this.i=0,this.o=new Xi(n,e),this.o.frustumCulled=!1}put(t,e,n,s,r,a){let o=this.i;o>=this.n||(this.i++,this.p.setXYZ(o,t,e,n),this.s.setX(o,s),this.c.setXYZ(o,r.r,r.g,r.b),this.a.setX(o,a))}done(){this.g.setDrawRange(0,this.i),this.i=0;for(let t of[this.p,this.s,this.c,this.a])t.needsUpdate=!0}},Si=class{constructor(t){let e=this.g=new ve;this.p=new Ee(new Float32Array(t*6),3),this.c=new Ee(new Float32Array(t*6),3),e.setAttribute("position",this.p),e.setAttribute("color",this.c),this.n=t*2,this.i=0,this.o=new Es(e,new Yi({vertexColors:!0,transparent:!0,depthWrite:!1,blending:Cn})),this.o.frustumCulled=!1}put(t,e,n,s,r){this.i>=this.n||(this.p.setXYZ(this.i,t,e,n),this.c.setXYZ(this.i++,s.r*r,s.g*r,s.b*r))}done(){this.g.setDrawRange(0,this.i),this.i=0,this.p.needsUpdate=this.c.needsUpdate=!0}},$l=(i=40)=>({scene:new Vi,cam:new Oe(i,1,.05,9e3),mats:[],labels:[],bloom:[.55,.5,.1],buttons:[],poke(){},drag(){},down(){},up(){}}),Ch=(i,t,e=1)=>{let n=i*Math.PI/180,s=t*Math.PI/180;return pe(Math.cos(n)*Math.sin(s)*e,Math.sin(n)*e,Math.cos(n)*Math.cos(s)*e)},_h=[["\uC11C\uC6B8",37.6,127],["\uB3C4\uCFC4",35.7,139.7],["\uC2F1\uAC00\uD3EC\uB974",1.3,103.8],["\uBB44\uBC14\uC774",19,72.8],["\uC2DC\uB4DC\uB2C8",-33.9,151.2],["\uD504\uB791\uD06C\uD478\uB974\uD2B8",50.1,8.7],["\uB7F0\uB358",51.5,-.1],["\uC2A4\uD1A1\uD640\uB984",59.3,18],["\uB450\uBC14\uC774",25.2,55.3],["\uCF00\uC774\uD504\uD0C0\uC6B4",-33.9,18.4],["\uC0C1\uD30C\uC6B8\uB8E8",-23.5,-46.6],["\uBC84\uC9C0\uB2C8\uC544",38.9,-77.4],["\uC624\uB9AC\uAC74",45.5,-122.7],["\uB308\uB7EC\uC2A4",32.8,-96.8]],Mh=[[35.2,129],[33.5,126.5],[36.3,127.4],[43,141.3],[34.7,135.5],[39.9,116.4],[31.2,121.5],[23.1,113.3],[30.6,104],[22.3,114.2],[25,121.5],[14.6,121],[21,105.8],[13.7,100.5],[10.8,106.7],[-6.2,106.8],[3.1,101.7],[28.6,77.2],[13,80.3],[22.6,88.4],[23.8,90.4],[24.9,67],[35.7,51.4],[41,29],[55.8,37.6],[59.9,30.3],[50.5,30.5],[52.2,21],[52.5,13.4],[48.9,2.3],[40.4,-3.7],[41.9,12.5],[38.7,-9.1],[30,31.2],[6.5,3.4],[-1.3,36.8],[9,38.7],[33.6,-7.6],[-26.2,28],[-37.8,145],[-27.5,153],[-31.9,115.9],[-36.8,174.8],[40.7,-74],[42.4,-71],[25.8,-80.2],[41.9,-87.6],[34,-118.2],[37.8,-122.4],[49.3,-123.1],[43.7,-79.4],[39.7,-105],[19.4,-99.1],[4.7,-74],[-12,-77],[-33.4,-70.6],[-34.6,-58.4],[-22.9,-43.2],[-3.7,-38.5],[21.3,-157.9],[61.2,-149.9],[64.1,-21.9],[56,92.9],[43.1,131.9]].map(i=>Ch(...i)),wg=i=>{let t=$l(i?24:34),e=new vn;t.dot=.62;let n=Array.from({length:6},()=>new ne(0,0,0,9)),s=0;t.scene.add(e),t.bloom=[.36,.5,.2];let r=wh(uh),a=[];for(let W=0;W<Kl;W++)r[W>>3]&1<<(W&7)&&a.push(W);let o=new rr(a.length,jl(`attribute float size; attribute vec3 tint; attribute float a; uniform float u; uniform vec4 w[6]; varying vec4 c;
    void main(){ vec3 n = normalize(position); float lift = 0., hot = 0.; for (int i = 0; i < 6; i++) { float t = w[i].w; if (t > 2.6) continue; float d = acos(clamp(dot(n, w[i].xyz), -1., 1.)) - t * .75; float r = exp(-d * d * 260.) * (1. - t / 2.6); lift += r * .075; hot += r; }
    vec4 p = modelViewMatrix * vec4(position * (1. + lift), 1.); vec3 v = normalize((modelViewMatrix * vec4(n, 0.)).xyz); float f = dot(v, normalize(-p.xyz)); c = vec4(mix(tint, vec3(1.), min(1., hot)), a * smoothstep(-.02, .5, f) + min(1., hot) * .8 * step(0., f)); gl_Position = projectionMatrix * p; gl_PointSize = size * u * (1. + hot * .9); }`,{w:{value:n}}));a.forEach(W=>{let it=1-2*(W+.5)/Kl,Z=Math.sqrt(1-it*it),L=W*137.50776405*Math.PI/180;o.put(Math.sin(L)*Z,it,Math.cos(L)*Z,i?5.2:4.6,new It(.42,.5,.78),.72)}),o.done();let l=new be(new Ki(.992,64,48),new ue({vertexShader:"varying vec3 n; varying vec3 v; void main(){ vec4 p = modelViewMatrix * vec4(position,1.); n = normalize(normalMatrix * normal); v = normalize(-p.xyz); gl_Position = projectionMatrix * p; }",fragmentShader:`varying vec3 n; varying vec3 v; void main(){ float f = pow(1. - max(0., dot(n, v)), 3.2); gl_FragColor = vec4(vec3(.004,.006,.014) + vec3(.03,.12,.75) * f, 1.);
#include <colorspace_fragment>
}`})),c=new be(new Ki(1.16,64,48),new ue({side:Te,transparent:!0,depthWrite:!1,blending:Cn,vertexShader:"varying vec3 n; varying vec3 v; void main(){ vec4 p = modelViewMatrix * vec4(position,1.); n = normalize(normalMatrix * normal); v = normalize(p.xyz); gl_Position = projectionMatrix * p; }",fragmentShader:"varying vec3 n; varying vec3 v; void main(){ float f = pow(max(0., dot(n, v)), 4.) * 3.2; gl_FragColor = vec4(vec3(.05,.2,1.) * f, f); }"})),A=i?260:1500,f=i?7:11,h=new rr(A*f+900),g=new Si(_h.length*5+200);e.add(l,o.o,h.o,g.o),t.scene.add(c),t.mats=[o.o.material,h.o.material];let m=_h.map(([W,it,Z])=>({name:W,n:Ch(it,Z),load:0,down:0,flash:0})),_=[],u=[],p=0,y=0,B=0,C=90,E=0,M=null,d=0,S=W=>{let it=null,Z=1e9;for(let L of m){if(L.down>0)continue;let X=Math.acos(sn(W.dot(L.n),-1,1))+L.load*.011;X<Z&&(Z=X,it=L)}return it},U=(W,it,Z)=>{if(W.h=S(it),!W.h)return!1;let L=Math.acos(sn(it.dot(W.h.n),-1,1));return Object.assign(W,{a:it,h0:Z,g:L,t:0,up:Math.min(.42,.05+L*.3),v:1/(.35+L*.85)}),!0},T=(W,it,Z)=>{let L=W.g,X=Math.sin(L);return X<.001?Z.copy(W.h.n):Z.copy(W.a).multiplyScalar(Math.sin((1-it)*L)/X).addScaledVector(W.h.n,Math.sin(it*L)/X),Z.multiplyScalar(1.004+W.h0*(1-it)**2+W.up*Math.sin(Math.PI*it))},F=W=>{n[s].set(W.x,W.y,W.z,0),s=(s+1)%6},H=W=>{if(!W||W.down>0||m.filter(Z=>Z.down<=0).length<4)return;W.down=9,W.load=0,F(W.n),M=W,d=0;for(let Z=0;Z<260;Z++){let L=pe(Ie(1,-1),Ie(1,-1),Ie(1,-1)).normalize().multiplyScalar(Ie(.5,.08)).addScaledVector(W.n,Ie(.75,.1));u.push({p:W.n.clone().multiplyScalar(1.02),v:L,t:Ie(1.5,.5)})}let it=pe();for(let Z of _)if(Z.h===W){T(Z,Z.t,it);let L=it.length();U(Z,it.clone().normalize(),L-1.004)}},D=-2.05,R=.42,Q=i?.1:.05,Y=0,G=!1,tt=1,N=pe();t.step=W=>{let it=(i?55:190)*(p>0?5.5:1);for(p-=W,E+=(it-E)*Mi(W,2.5),y+=E*W;y>1;){if(y--,_.length>=A){y=0;break}let Z=Mh[Math.random()*Mh.length|0],L={};U(L,Z.clone().add(pe(Ie(.05,-.05),Ie(.05,-.05),Ie(.05,-.05))).normalize(),0)&&_.push(L)}for(let Z of m)Z.load*=Math.exp(-W*.9),Z.flash*=Math.exp(-W*5),Z.down>0&&(Z.down-=W,Z.down<=0&&F(Z.n));_=_.filter(Z=>(Z.t+=W*Z.v,Z.t<1?!0:(Z.h.load++,Z.h.flash=1,B++,C+=(Z.g*6371/200*2+12+Z.h.load*.25-C)*.006,!1))),u=u.filter(Z=>(Z.t-=W,Z.p.addScaledVector(Z.v,W),Z.v.multiplyScalar(Math.exp(-W*1.4)),Z.t>0)),n.forEach(Z=>{Z.w+=W}),M&&(d+=W,d>4.5&&(M=null));for(let Z of _)for(let L=0;L<f;L++){let X=Z.t-L*.016*(1+Z.v*.4);if(X<0)break;T(Z,X,N);let ot=1-L/f;h.put(N.x,N.y,N.z,(L?4.2*ot+1:6.6)*(i?1.5:1),L?Vn:ze,L?ot*.6:.9)}for(let Z of u)h.put(Z.p.x,Z.p.y,Z.p.z,5,ze,Math.min(1,Z.t*1.6));for(let Z of m){let L=.05+Math.min(.55,Z.load*.0065),X=Z.down<=0;if(X)for(let ot=0;ot<4;ot++){let gt=(ot-1.5)*.0035;g.put(Z.n.x+gt,Z.n.y,Z.n.z-gt,ze,.75+Z.flash*.25),g.put(Z.n.x*(1+L)+gt,Z.n.y*(1+L),Z.n.z*(1+L)-gt,Vn,.5)}h.put(Z.n.x*1.006,Z.n.y*1.006,Z.n.z*1.006,X?10+Z.flash*4:7,X?ze:Vn,X?1:.5+.4*Math.sin(Z.down*9))}h.done(),g.done(),G||(D+=Q*W,Q+=((i?.1:.05)-Q)*Mi(W,1.2),R+=Y*W,Y*=Math.exp(-W*3),R+=(.38-R)*Mi(W,.25)),e.rotation.set(R,D,0),t.labels=M?[{v:M.n.clone().multiplyScalar(1.1).applyEuler(e.rotation),text:`${M.name} \uBA48\uCDA4, \uB2E4\uB978 \uACF3\uC774 \uB300\uC2E0 \uBC1B\uB294 \uC911`,a:Math.min(1,d*5,(4.5-d)*2)}]:[]},t.view=(W,it)=>{if(i){t.cam.position.set(0,.84,1.62),t.cam.lookAt(0,.84,0);return}let Z=Math.min(1,W/it*1.02);t.cam.position.set(0,0,4.4/Z*tt),t.cam.lookAt(0,0,0)};let $=(W,it)=>{let Z=null,L=.16;for(let X of m){if(X.down>0||(N.copy(X.n).applyEuler(e.rotation),N.z<.1))continue;N.project(t.cam);let ot=Math.hypot((N.x-W)*t.cam.aspect,N.y-it);ot<L&&(L=ot,Z=X)}return Z};return t.poke=(W,it)=>{let Z=$(W,it)||m.filter(L=>L.down<=0&&L.n.clone().applyEuler(e.rotation).z>.25).sort((L,X)=>X.load-L.load)[0];H(Z)},t.down=()=>{G=!0,Q=Y=0},t.drag=(W,it,Z)=>{D+=W*1.9,R=sn(R+it*1.4,-1.1,1.2),Q=sn(W*1.9/Z,-5,5),Y=sn(it/Z,-2,2)},t.up=()=>{G=!1},t.buttons=[["\uC11C\uBC84 \uD130\uB728\uB9AC\uAE30",()=>t.poke(9,9)],["\uC811\uC18D \uD3ED\uC8FC\uC2DC\uD0A4\uAE30",()=>{p=7}]],t.note=()=>`\uC11C\uBC84 ${m.filter(it=>it.down<=0).length}\uACF3\uC774 1\uCD08\uC5D0 ${Math.round(E*1e3).toLocaleString("ko")}\uAC74\uC744 \uCC98\uB9AC\uD558\uB294 \uBAA8\uC758 \uC2E4\uD5D8. \uD3C9\uADE0 \uC751\uB2F5 ${Math.round(C)}ms`,t.hint="\uBE5B\uB098\uB294 \uC810\uC744 \uB204\uB974\uBA74 \uADF8 \uC11C\uBC84\uAC00 \uBA48\uCDA5\uB2C8\uB2E4. \uB04C\uBA74 \uC9C0\uAD6C\uAC00 \uB3D5\uB2C8\uB2E4.",t},Cg=(()=>{let i;return()=>i||(i=(()=>{let t=new DataView(wh(Ah).buffer),e=t.byteLength/10,n=[];for(let s=0;s<e;s++){let r=s*10,a=t.getUint16(r,!0)/65535*2*Math.PI,o=t.getInt16(r+2,!0)/32767*Math.PI/2,l=t.getUint16(r+4,!0),c=l?Math.exp(l/5e3):0;n.push({dir:pe(-Math.cos(o)*Math.sin(a),Math.sin(o),-Math.cos(o)*Math.cos(a)),ly:c,m:t.getInt16(r+6,!0)/100,bv:t.getInt16(r+8,!0)/100+(s<5080?0:Ie(.045,-.045))})}return n})())})(),Eg=i=>{let t=sn((i+.3)/1.9,0,1),e=new It;return t<.35?e.lerpColors(new It("#2a63ff"),new It("#a9c4ff"),t/.35):t<.55?e.lerpColors(new It("#a9c4ff"),new It("#ffffff"),(t-.35)/.2):e.lerpColors(new It("#ffffff"),new It("#ff9a52"),(t-.55)/.45)},Gn=[["Ori","\uC624\uB9AC\uC628\uC790\uB9AC",["\uBCA0\uD154\uAC8C\uC6B0\uC2A4","\uB9AC\uAC94","\uBCA8\uB77C\uD2B8\uB9AD\uC2A4","\uC54C\uB2D0\uB78C","\uC0AC\uC774\uD504"]],["UMa","\uBD81\uB450\uCE60\uC131",["\uB450\uBCA0","\uBA54\uB77C\uD06C","\uC54C\uB9AC\uC624\uD2B8","\uC54C\uCE74\uC774\uB4DC"]],["Cas","\uCE74\uC2DC\uC624\uD398\uC774\uC544\uC790\uB9AC",["\uCE74\uD504","\uC170\uB2E4\uB974","\uAC10\uB9C8\uBCC4","\uB8E8\uD06C\uBC14","\uC138\uAE34"]]],bg=i=>{let t=$l(44),e=Cg(),n=e.length;t.bloom=[.6,.6,.05];let s=e.filter(R=>R.ly).length,r=new ve,a=(R,Q,Y)=>{let G=new Float32Array(n*Q);e.forEach((tt,N)=>{[].concat(Y(tt,N)).forEach(($,W)=>{G[N*Q+W]=$})}),r.setAttribute(R,new Ee(G,Q))},o=R=>R.m-5*Math.log10((R.ly||1500)/32.6156);a("position",3,R=>R.dir.clone().multiplyScalar(R.ly||1500).toArray()),a("tint",3,R=>Eg(R.bv).toArray()),a("info",4,(R,Q)=>[R.m,o(R),R.ly?1:0,Ie()]),a("hr",2,R=>[sn((R.bv+.35)/2.35,0,1.03)*2-1+Ie(.012,-.012),1-(o(R)+8)/24*2]);let l=jl(`attribute vec3 tint; attribute vec4 info; attribute vec2 hr; uniform float u; uniform float away; uniform float m; uniform vec2 box; uniform float time; varying vec4 c;
    void main(){ vec4 p = modelViewMatrix * vec4(position, 1.); float k = smoothstep(0., 1., clamp(m * 1.7 - info.w * .7, 0., 1.)); vec4 q = vec4(hr * box, -10., 1.); vec3 mid = mix(p.xyz, q.xyz, k); if (k > 0. && k < 1.) { float z = mix(max(-p.z, 10.), 10., k); mid = vec3(mix(p.xy / max(abs(p.z), 1.) * 10., q.xy, k) * z / 10., -z); mid.xy += vec2(sin(info.w * 40.), cos(info.w * 57.)) * sin(k * 3.1416) * 1.6 * z / 10.; }
    float sky = clamp((6.4 - info.x) / 7.6, 0., 1.); float out_ = clamp((7. - info.y) / 13., .12, 1.); float s = mix(sky * sky * 17. + 1.6, mix(out_ * out_ * 9. + 1.8, 3.4, k), max(away, k)); float seen = mix(step(info.x, 6.5) * (.25 + sky), (.35 + out_ * .65) * info.z, max(away, k));
    seen *= 1. + .25 * sin(time * (2. + info.w * 3.) + info.w * 90.) * (1. - k); c = vec4(tint, clamp(seen, 0., 1.)); gl_Position = projectionMatrix * vec4(mid, 1.); gl_PointSize = seen > .01 ? max(s * u, 1.3) : 0.; }`,{away:{value:0},m:{value:0},box:{value:new Dt(1,1)},time:{value:0}}),c=new Xi(r,l);c.frustumCulled=!1;let A=new Si(700);t.scene.add(c,A.o),t.mats=[l];let f=0,h=0,g=0,m=0,_=0,u=0,p=0,y=0,B=!1,C=0;t.dot=1.5;let E=!0,M=0,d=pe(),S=pe(),U=pe(),T=pe(0,1,0),F=pe(),H=()=>{let R=[...new Set(vo[Gn[f][0]])].map(Y=>e[Y]);U.set(0,0,0),R.forEach(Y=>U.add(Y.dir)),U.normalize();let Q=R.map(Y=>Y.ly).sort((Y,G)=>Y-G);F.copy(U).multiplyScalar(Q[Q.length>>1]*1.02)};H(),d.copy(F);let D=R=>{C=R,y=0,u=R===2?1:0,m=R===1?1.25:0,R!==1&&(g*=.5)};return t.step=R=>{p+=R,y+=R,l.uniforms.time.value=p,i?(h+=R*.12,_=0):(E&&!B&&y>[5,9,9][C]&&(C===2&&(f=(f+1)%Gn.length,H()),D((C+1)%3)),B||(h+=(m+(C===1?Math.sin(p*.25)*.12:0)-h)*Mi(R,1.3),g+=((C===1?.22:0)-g)*Mi(R,1.3)),_+=sn(u-_,-R/2.4,R/2.4)),d.lerp(F,Mi(R,2.2));let Q=sn(Math.abs(h)*1.6+Math.abs(g)-.06,0,1);l.uniforms.away.value=Q,l.uniforms.m.value=_;let Y=d.clone().negate(),G=pe().crossVectors(T,Y).normalize();Y.applyAxisAngle(G,-g).applyAxisAngle(T,h),t.cam.position.copy(d).add(Y),t.cam.up.copy(T),t.cam.lookAt(d);let tt=1-sn(_*3,0,1);if(t.labels=[],tt>0&&(Gn.concat(Object.keys(vo).filter(N=>!Gn.some($=>$[0]===N)).map(N=>[N])).forEach(([N],$)=>{let W=N===Gn[f][0],it=(W?.95:.16*(1-Q))*tt;if(it<.01)return;let Z=vo[N],L=W?Vn:ze;for(let X=0;X<Z.length;X++){let ot=e[Z[X]];S.copy(ot.dir).multiplyScalar(ot.ly||1500),A.put(S.x,S.y,S.z,L,it)}}),i||(Q>.25&&Gn[f][2].forEach(N=>{let $=e[hh[N]];t.labels.push({v:$.dir.clone().multiplyScalar($.ly),text:`${N} ${Math.round($.ly)}\uAD11\uB144`,a:(Q-.25)*1.3*tt})}),Q>.5&&t.labels.push({v:pe(0,0,0),text:"\uC9C0\uAD6C",a:tt*Q,hot:1}))),A.done(),_>.9)for(let[N,$,W]of[[-.95,.93,"\uBC1D\uACE0 \uB728\uAC70\uC6C0"],[.72,.93,"\uBC1D\uACE0 \uCC28\uAC00\uC6C0"],[-.3,-.18,"\uBCC4 \uB300\uBD80\uBD84\uC774 \uC774 \uB760\uC5D0\uC11C \uC77C\uC0DD\uC744 \uBCF4\uB0C5\uB2C8\uB2E4"],[.62,.52,"\uB299\uC5B4\uC11C \uBD80\uD47C \uBCC4"],[-.8,-.55,"\uD0C0\uACE0 \uB0A8\uC740 \uBCC4"]])t.labels.push({q:[N,$],text:W,a:(_-.9)*10});_>.9&&t.labels.forEach(N=>{N.q&&(N.v=pe(N.q[0]*l.uniforms.box.value.x,N.q[1]*l.uniforms.box.value.y,-10).applyMatrix4(t.cam.matrixWorld))})},t.view=(R,Q)=>{let Y=Math.tan(t.cam.fov*Math.PI/360)*10;l.uniforms.box.value.set(Y*Math.min(R/Q*.8,.98),Y*.76),t.cam.fov=i?26:R/Q<.8?58:40},t.down=()=>{B=!0,y=0},t.up=()=>{B=!1,y=-6,u||(C=Math.abs(h)>.25?1:0,m=C?h:0)},t.drag=(R,Q)=>{y=0,!u&&(h+=R*2.6,m=h,g=sn(g+Q*1.4,-1.1,1.1))},t.poke=()=>{E=!0,D((C+1)%3)},t.buttons=[["\uC9C0\uAD6C\uC5D0\uC11C \uBCF4\uAE30",()=>D(0)],["\uC606\uC5D0\uC11C \uBCF4\uAE30",()=>D(1)],["\uC628\uB3C4\uC640 \uBC1D\uAE30\uB85C \uC815\uB9AC",()=>D(2)],["\uB2E4\uB978 \uBCC4\uC790\uB9AC",()=>{f=(f+1)%Gn.length,H(),C===2&&D(0),y=0}]],t.active=()=>C,t.note=()=>[`${Gn[f][1]}. \uC9C0\uAD6C\uC5D0\uC11C \uC62C\uB824\uB2E4\uBCF8 \uC2E4\uC81C \uBC24\uD558\uB298\uC785\uB2C8\uB2E4`,`${Gn[f][1]}\uB97C \uC606\uC5D0\uC11C \uBCF4\uBA74 \uBCC4\uB4E4\uC774 \uC774\uB9CC\uD07C \uB5A8\uC5B4\uC838 \uC788\uC2B5\uB2C8\uB2E4. \uAC70\uB9AC\uB294 \uCD94\uC815\uAC12\uC785\uB2C8\uB2E4`,`\uBCC4 ${s.toLocaleString("ko")}\uAC1C\uB97C \uC628\uB3C4\uC640 \uBC1D\uAE30\uB85C \uC815\uB9AC\uD558\uC790 \uBCC4\uC758 \uC77C\uC0DD\uC774 \uB4DC\uB7EC\uB0AC\uC2B5\uB2C8\uB2E4`][C],t.hint="\uC606\uC73C\uB85C \uB04C\uBA74 \uBCC4\uC790\uB9AC\uAC00 \uD769\uC5B4\uC9D1\uB2C8\uB2E4.",t},Tg=new It("#5b86ff"),Bg=i=>{let t=$l(42);t.bloom=[.7,.55,.12];let e=ql(gh),n=i?14:56,s=xh(e,n),r=()=>{s.reset(e),s.cars.forEach((X,ot)=>{let gt=fh[ot%3],nt=ot<3?0:.015+ot/n*.09;X.w=Float32Array.from(gt,Bt=>Bt+(Math.random()<.5?Ie(nt,-nt)*2.4:0))}),s.scatter()};r();let a=!0,o=i?26:46,l=new vn,c=new Si(n*o+400),A=new rr(1400),f=new Si(40),h=(X,ot,gt,nt,Bt,Xt,yt,Pt=1)=>{let lt=new Zn(X,ot,gt),St=lt.attributes.position;for(let Ut=0;Ut<St.count;Ut++)St.getZ(Ut)>0&&(St.setX(Ut,St.getX(Ut)*Pt),St.getY(Ut)>0&&St.setY(Ut,St.getY(Ut)*(Pt<1?.2:1)));return lt.translate(nt,Bt,Xt),lt.setAttribute("color",new oe(Array.from({length:St.count},()=>yt).flat(),3)),lt},g=ph([h(.3,.09,.62,0,0,0,[.42,.42,.42],.72),h(.2,.07,.24,0,.07,-.06,[.03,.03,.05],.8),h(.34,.025,.07,0,.09,-.29,[.8,.8,.8]),...[-1,1].flatMap(X=>[h(.06,.1,.15,X*.16,-.02,-.19,[.02,.02,.03]),h(.06,.1,.15,X*.13,-.02,.19,[.02,.02,.03]),h(.05,.03,.02,X*.08,.01,.31,[1,1,1]),h(.08,.03,.02,X*.09,.03,-.315,[1,1,1])])]),m=new Cs(g,new qn({vertexColors:!0}),n);m.frustumCulled=!1;let _=new Si(120);for(let X=-30;X<=30;X++)for(let[ot,gt,nt,Bt]of[[X,-30,X,30],[-30,X,30,X]])_.put(ot,-.02,gt,Vn,.1),_.put(nt,-.02,Bt,Vn,.1);_.done(),t.scene.add(l,c.o,A.o,f.o,m,_.o),t.mats=[A.o.material],t.scene.fog=new Ss("#0c0c0e",14,46);let u=new ue({side:nn,transparent:!0,depthWrite:!1,blending:Cn,uniforms:{flow:{value:0}},vertexShader:"attribute vec2 k; varying vec2 q; void main(){ q = k; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",fragmentShader:`uniform float flow; varying vec2 q; void main(){ float e = smoothstep(.86, 1., q.x); float p = pow(.5 + .5 * sin(q.y * .55 - flow * 5.), 14.); gl_FragColor = vec4(mix(vec3(.02,.12,.9), vec3(.7,.82,1.), e), .16 * (1. - q.x) + e * .95 + p * .35 * (1. - q.x));
#include <colorspace_fragment>
}`}),p=()=>{l.clear();for(let X of[-1,1]){let ot=[],gt=[],nt=e.n,Bt=Pt=>{let lt=(Pt+nt)%nt,St=e.dir[lt]+X*Math.PI/2;return[e.p[lt][0]+Math.cos(St)*.78,e.p[lt][1]+Math.sin(St)*.78]};for(let Pt=0;Pt<nt;Pt++){let[lt,St]=Bt(Pt),[Ut,Wt]=Bt(Pt+1);if(e.room((lt+Ut)/2,(St+Wt)/2)>.09)continue;let fe=.34;[[lt,0,St,0,Pt],[Ut,0,Wt,0,Pt+1],[Ut,fe,Wt,1,Pt+1],[lt,0,St,0,Pt],[Ut,fe,Wt,1,Pt+1],[lt,fe,St,1,Pt]].forEach(([me,le,Le,Ge,Ve])=>{ot.push(me,le,Le),gt.push(Ge,Ve)})}let Xt=new ve;Xt.setAttribute("position",new oe(ot,3)),Xt.setAttribute("k",new oe(gt,2));let yt=new be(Xt,u);yt.frustumCulled=!1,l.add(yt)}};p();let y=[],B=[],C=null,E=0,M=!1,d=!1,S=[],U=0,T=0,F=null,H=0,D=0,R=pe(0,14,13),Q=pe(0,0,0),Y=new We,G=new Ps,tt=new Ke(pe(0,1,0),0),N=0,$=1/60,W=()=>{s.cars!==C&&(C=s.cars,y=C.map(()=>[]))};t.step=(X,ot)=>{a&&s.gen>1&&r(),W(),E+=X,U-=X,!it&&!M&&(H+=X*.05),u.uniforms.flow.value=E,N+=d?0:X*(T>0?9:1),T-=X;let gt=0;for(;N>$&&gt++<14;){N-=$,s.step($),W(),(gt%2||T<=0)&&C.forEach((lt,St)=>{let Ut=y[St];lt.on?Ut.push(lt.x,lt.y):Ut.length&&Ut.splice(0,2),Ut.length>o*2&&Ut.splice(0,2)});for(let lt of s.crashed)if(B.length<900)for(let St=0;St<16;St++){let Ut=Ie(6.28),Wt=Ie(4,.6);B.push({x:lt.x,y:.15,z:lt.y,vx:Math.cos(Ut)*Wt+Math.cos(lt.a)*lt.v*.3,vy:Ie(4.5,1),vz:Math.sin(Ut)*Wt+Math.sin(lt.a)*lt.v*.3,t:Ie(.8,.3)})}}gt>13&&(N=0),B=B.filter(lt=>(lt.t-=X,lt.x+=lt.vx*X,lt.y=Math.max(.02,lt.y+lt.vy*X),lt.z+=lt.vz*X,lt.vy-=11*X,lt.t>0)),B.forEach(lt=>A.put(lt.x,lt.y,lt.z,4.5,ze,Math.min(1,lt.t*3))),C.forEach((lt,St)=>{let Ut=lt===s.lead,Wt=y[St],fe=Wt.length/2,te=Ut?1:.42;for(let me=1;me<fe;me++){let le=me/fe;c.put(Wt[me*2-2],.09,Wt[me*2-1],Ut?ze:Vn,le*le*te),c.put(Wt[me*2],.09,Wt[me*2+1],Ut?ze:Vn,le*le*te)}Y.position.set(lt.x,.14,lt.y),Y.rotation.set(0,Math.PI/2-lt.a,0),Y.scale.setScalar(lt.on?(Ut?1.3:1)*(i?1.7:1):1e-4),Y.updateMatrix(),m.setMatrixAt(St,Y.matrix),m.setColorAt(St,Ut?ze:Tg),Ut&&lt.on&&A.put(lt.x,.16,lt.y,20,Vn,.3)}),m.instanceMatrix.needsUpdate=!0,m.instanceColor.needsUpdate=!0,m.visible=!d,t.bloom=M&&!d?[.32,.5,.3]:[.7,.55,.12];let nt=s.lead;nt?.on&&!i&&!d&&ir.forEach((lt,St)=>{let Ut=nt.eye[St]*So,Wt=nt.x+Math.cos(nt.a+lt)*Ut,fe=nt.y+Math.sin(nt.a+lt)*Ut;f.put(nt.x,.15,nt.y,ze,.5),f.put(Wt,.15,fe,ze,.06),A.put(Wt,.15,fe,5,ze,.8)}),f.done(),d?(S.forEach((lt,St)=>{St&&(c.put(S[St-1][0],.05,S[St-1][1],ze,1),c.put(lt[0],.05,lt[1],ze,1)),St%2===0&&A.put(lt[0],.05,lt[1],7,ze,.9)}),l.visible=!1):l.visible=!0,A.done(),c.done();let Bt=Mi(X,d?5:M?3.2:2),Xt,yt,Pt=t.far||1;if(i)Xt=[nt.x,3.1,nt.y+3.4],yt=[nt.x,0,nt.y+.1];else if(d)Xt=[0,21*Pt,.01],yt=[0,0,0];else if(M&&nt){let lt=nt.a;Xt=[nt.x-Math.cos(lt)*3.1,1.55,nt.y-Math.sin(lt)*3.1],yt=[nt.x+Math.cos(lt)*3,.1,nt.y+Math.sin(lt)*3]}else{let lt=H;Xt=[Math.sin(lt)*13.5*Pt,13.5*Pt,Math.cos(lt)*13.5*Pt],yt=[0,0,0]}R.lerp(pe(...Xt),ot?1:Bt),Q.lerp(pe(...yt),ot?1:Bt*1.15),t.cam.position.copy(R),t.cam.up.set(0,d?0:1,d?-1:0),t.cam.lookAt(Q),t.labels=nt?.on&&!d&&!i&&!M?[{v:pe(nt.x,.9,nt.y),text:"\uC120\uB450",a:.9}]:[]};let it=!1;t.view=(X,ot)=>{t.far=Math.max(1.12,1.5/(X/ot))};let Z=(X,ot)=>{G.setFromCamera(new Dt(X,ot),t.cam);let gt=pe();return G.ray.intersectPlane(tt,gt)?[gt.x,gt.z]:null};t.wantsDraw=()=>d,t.down=(X,ot)=>{if(d){let gt=Z(X,ot);S=gt?[gt]:[]}else it=!0},t.drag=(X,ot,gt,nt,Bt)=>{if(d){let Xt=Z(nt,Bt),yt=S.at(-1);Xt&&(!yt||Math.hypot(Xt[0]-yt[0],Xt[1]-yt[1])>.18)&&S.push(Xt)}else M||(H-=X*1.6)};let L=()=>{p(),C=null,d=!1,S=[]};return t.up=()=>{if(it=!1,!d||S.length<2)return;let X=ql(S);if(!X){U=3,S=[];return}e=X,a?r():s.keep(e),L()},t.buttons=[["\uB0B4 \uD2B8\uB799 \uADF8\uB9AC\uAE30",()=>{d=!d,S=[],d&&innerWidth<900&&t.scroll?.()}],["\uC6B4\uC804\uC11D\uC5D0\uC11C \uBCF4\uAE30",()=>{M=!M,d=!1}],["\uBC31\uC9C0\uC5D0\uC11C \uB2E4\uC2DC \uBC30\uC6B0\uAE30",()=>{a=!1,s.reset(e),C=null,d=!1}],["\uBE68\uB9AC \uAC10\uAE30",()=>{T=4}]],t.on=X=>[d,M,!a&&s.gen<2,T>0][X],t.note=()=>U>0?"\uC870\uAE08 \uB354 \uD06C\uAC8C, \uD55C \uBC14\uD034\uB97C \uC774\uC5B4\uC11C \uADF8\uB824 \uC8FC\uC138\uC694":d?"\uD654\uBA74\uC5D0 \uD55C \uBC14\uD034\uB97C \uADF8\uB824 \uBCF4\uC138\uC694. \uC190\uC744 \uB5BC\uBA74 \uBC14\uB85C \uB2EC\uB9BD\uB2C8\uB2E4":a?`\uBBF8\uB9AC \uD559\uC2B5\uD55C \uC2E0\uACBD\uB9DD\uC774 ${e===t.first?"":"\uCC98\uC74C \uBCF4\uB294 "}\uD2B8\uB799\uC744 \uB2EC\uB9BD\uB2C8\uB2E4${s.lap?`. \uD55C \uBC14\uD034 ${s.lap.toFixed(1)}\uCD08`:""}`:`${s.gen}\uC138\uB300, ${s.live}\uB300\uAC00 \uB2EC\uB9AC\uB294 \uC911. ${s.lap?`\uAC00\uC7A5 \uBE60\uB978 \uD55C \uBC14\uD034 ${s.lap.toFixed(1)}\uCD08`:`\uAC00\uC7A5 \uBA40\uB9AC \uAC04 \uCC28 ${Math.round(s.best*100)}%`}`,t.first=e,t.hint="\uC77C\uACF1 \uBC29\uD5A5\uC758 \uAC70\uB9AC\uB9CC \uBCF4\uACE0 \uC2E0\uACBD\uB9DD\uC774 \uD578\uB4E4\uACFC \uC18D\uB3C4\uB97C \uC815\uD569\uB2C8\uB2E4.",t},Ig={applied:wg,data:bg,ai:Bg},fn,ri,os=[],wo=0,sr=0,Zl=0,Rg=()=>{let i=new tr({antialias:!1,powerPreference:"high-performance"});i.setPixelRatio(1);let t=new mo(i);return t.addPass(new go(new Vi,new mi)),t.addPass(new as(new Dt(2,2),.6,.5,.1)),t.addPass(new xo),{r:i,c:t,w:0,h:0}},Co=i=>{let{w:t,h:e,s:n,full:s,run:r,cv:a}=i;if(!t)return;let o=a.width,l=a.height,c=r.cam;r.view(t,e),c.aspect=t/e;let A=i.shift();A?c.setViewOffset(o,l,-o*A[0],-l*A[1],o,l):c.clearViewOffset(),c.updateProjectionMatrix(),r.mats.forEach(h=>{h.uniforms.u.value=n*(i.mini?Math.max(.4,e/190)*(r.dot||1):Math.sqrt(Math.min(e,t*1.3)/800))}),r.scene.background=i.bg;let f=a.getContext("2d");if(s){fn||(fn=Rg()),(fn.w!==o||fn.h!==l)&&(fn.r.setSize(o,l,!1),fn.c.setSize(o,l),fn.w=o,fn.h=l);let[h,g]=fn.c.passes;h.scene=r.scene,h.camera=c,[g.strength,g.radius,g.threshold]=r.bloom,fn.c.render(),f.drawImage(fn.r.domElement,0,0)}else{ri||(ri=new tr({antialias:!0}));let h=ri.domElement;(h.width<o||h.height<l)&&ri.setSize(Math.max(h.width,o),Math.max(h.height,l),!1),ri.setViewport(0,0,o,l),ri.setScissor(0,0,o,l),ri.setScissorTest(!0),ri.render(r.scene,c),f.drawImage(h,0,h.height-l,o,l,0,0,o,l)}if(i.tags){let h=pe();r.labels.forEach((g,m)=>{let _=i.tags.children[m]||i.tags.appendChild(document.createElement("span"));h.copy(g.v).project(c);let u=h.z<1&&Math.abs(h.x)<.97&&Math.abs(h.y)<.95;_.textContent!==g.text&&(_.textContent=g.text);let p=Math.min((h.x+1)/2*t+12,t-_.offsetWidth-10);_.style.transform=`translate(${p}px,${(1-h.y)/2*e}px)`,_.style.opacity=u?sn(g.a,0,1):0});for(let g=r.labels.length;g<i.tags.children.length;g++)i.tags.children[g].style.opacity=0}},ar=i=>{if(!i.note)return;let t=i.run.note();i.note.textContent!==t&&(i.note.textContent=t),i.btns.forEach((e,n)=>{let s=i.run.on?i.run.on(n):i.run.active?n<3&&i.run.active()===n:null;s!==null&&e.setAttribute("aria-pressed",s)}),i.run.wantsDraw&&i.el.classList.toggle("drawing",i.run.wantsDraw())},Dg=()=>{let i=os.filter(e=>e.seen&&e.w&&e.el.isConnected),t=i.filter(e=>e.full).sort((e,n)=>n.ratio-e.ratio)[0];return i.filter(e=>!e.full||e===t)},Eh=i=>{wo=0;let t=Dg();if(!t.length||document.hidden){sr=0;return}let e=Math.min(.05,sr?(i-sr)/1e3:.016);sr=i,Zl+=e,t.forEach(n=>{n.run.step(e),Co(n)}),Zl>.2&&(Zl=0,t.forEach(ar)),wo=requestAnimationFrame(Eh)},or=()=>{!wo&&!yo.matches&&(sr=0,wo=requestAnimationFrame(Eh))},bh=(i,t=3)=>{if(i.w){for(let e=0;e<t*25;e++)i.run.step(.04,!0);Co(i),ar(i)}},Pg=i=>{let t=i.el.clientWidth,e=i.el.clientHeight;if(!t||!e)return;let n=i.s=Math.min(devicePixelRatio||1,i.full?Math.min(2,Math.sqrt(26e5/(t*e))):2);i.w=t,i.h=e,i.cv.width=Math.round(t*n),i.cv.height=Math.round(e*n),yo.matches?bh(i):i.seen&&(i.run.step(.001,!0),Co(i))},Sh=new IntersectionObserver(i=>{i.forEach(t=>{let e=os.find(n=>n.el===t.target);e&&(e.seen=t.isIntersecting,e.ratio=t.intersectionRatio)}),or()},{threshold:[0,.15,.3,.45,.6,.75,.9]}),yh=new ResizeObserver(i=>{i.forEach(t=>{let e=os.find(n=>n.el===t.target);e&&Pg(e)}),or()});document.addEventListener("visibilitychange",or);var Ug=i=>{let t=null,e=0,n=a=>{let o=i.el.getBoundingClientRect();return[(a.clientX-o.left)/o.width*2-1,1-(a.clientY-o.top)/o.height*2]},s=()=>{yo.matches&&bh(i,1.2),or()};i.el.addEventListener("pointerdown",a=>{a.button||(t={x:a.clientX,y:a.clientY,t:performance.now()},e=0,i.el.setPointerCapture(a.pointerId),i.run.down(...n(a)))}),i.el.addEventListener("pointermove",a=>{if(!t)return;let o=performance.now(),l=a.clientX-t.x,c=a.clientY-t.y;e+=Math.hypot(l,c),e>8&&i.box.classList.add("play"),i.run.drag(l/i.h*1.1,c/i.h*1.1,Math.max(.008,(o-t.t)/1e3),...n(a)),t={x:a.clientX,y:a.clientY,t:o},yo.matches&&(i.run.step(.001,!0),Co(i))});let r=a=>{t&&(t=null,i.run.up(),a.type==="pointerup"&&e<8&&i.run.poke(...n(a)),s(),ar(i))};i.el.addEventListener("pointerup",r),i.el.addEventListener("pointercancel",r),i.btns=i.run.buttons.map(([a,o])=>{let l=document.createElement("button");return l.type="button",l.textContent=a,l.onclick=()=>{i.box.classList.add("play"),o(),s(),ar(i)},l}),i.box.querySelector(".ctl").replaceChildren(...i.btns)},Fg=()=>{Sh.disconnect(),yh.disconnect(),os.forEach(i=>i.run.scene.traverse(t=>{t.geometry?.dispose(),t.material?.dispose?.()})),os=[...document.querySelectorAll("[data-demo]")].map(i=>{let t=i.dataset.size==="full",e=Ig[i.dataset.demo](!t&&i.dataset.size==="mini"),n=document.createElement("canvas"),s=i.closest(".stage"),r={el:i,cv:n,run:e,full:t,box:s,mini:i.dataset.size==="mini",btns:[],seen:!1,ratio:0,bg:new It(getComputedStyle(i).getPropertyValue("--bg").trim()||"#0c0c0e")};return e.scene.fog&&(e.scene.fog.color=r.bg),n.setAttribute("aria-hidden","true"),i.replaceChildren(n),e.scroll=()=>i.scrollIntoView({block:"start",behavior:"smooth"}),r.shift=()=>t&&r.w>900?[.215,-.02]:null,t&&(r.tags=document.createElement("span"),r.tags.className="marks",r.tags.setAttribute("aria-hidden","true"),i.append(r.tags),r.note=s.querySelector(".note"),s.querySelector(".hint").textContent=e.hint,Ug(r),ar(r)),r}),os.forEach(i=>{Sh.observe(i.el),yh.observe(i.el)})};window.LAB={scan:Fg,wake:or};})();
/*! 별: Yale Bright Star Catalogue, Yale General Catalogue of Trigonometric Stellar Parallaxes. 별자리 선: @johnmorrisdotca/hoshi-stars (MIT)
@johnmorrisdotca/hoshi-stars
MIT License

Copyright (c) 2026 John Morris

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

world-atlas (Natural Earth)
Copyright 2013-2019 Michael Bostock

Permission to use, copy, modify, and/or distribute this software for any purpose
with or without fee is hereby granted, provided that the above copyright notice
and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY AND
FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM LOSS
OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR OTHER
TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR PERFORMANCE OF
THIS SOFTWARE. */
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
