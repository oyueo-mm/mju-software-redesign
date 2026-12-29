(()=>{var ch=0,gl=1,hh=2;var ns=1,uh=2,Us=3,ii=0,We=1,Ue=2,Mi=0,Fs=1,Ye=2,xl=3,wl=4,fh=5;var is=100,dh=101,ph=102,mh=103,gh=104,xh=200,wh=201,Mh=202,_h=203,Ml=204,_l=205,vh=206,yh=207,Eh=208,Sh=209,Ch=210,Bh=211,bh=212,Th=213,Ih=214,ko=0,Ho=1,zo=2,Es=3,Vo=4,Wo=5,Yo=6,Jo=7,vl=0,Dh=1,Rh=2,si=0,Tr=1,Ir=2,Dr=3,Rr=4,Pr=5,Ur=6,Fr=7;var yl=300,_i=301,Li=302,Lr=303,Nr=304,Ko=1e3,qn=1001,Xo=1002,Re=1003,Ba=1004;var El=1005;var dn=1006,Ph=1007;var ss=1008;var xn=1009,Sl=1010,Cl=1011,Ls=1012,ba=1013,zn=1014,gn=1015,Je=1016,Ta=1017,Ia=1018,rs=1020,Bl=35902,bl=35899,Tl=1021,Il=1022,Vn=1023,Zn=1026,ri=1027,Da=1028,Ra=1029,Ni=1030,Pa=1031;var Ua=1033,Qr=33776,Or=33777,Gr=33778,kr=33779,Fa=35840,La=35841,Na=35842,Qa=35843,Oa=36196,Ga=37492,ka=37496,Ha=37488,za=37489,Hr=37490,Va=37491,Wa=37808,Ya=37809,Ja=37810,Ka=37811,Xa=37812,qa=37813,Za=37814,ja=37815,$a=37816,tA=37817,eA=37818,nA=37819,iA=37820,sA=37821,rA=36492,oA=36494,aA=36495,AA=36283,lA=36284,zr=36285,cA=36286;var ar=2300,qo=2301,Oo=2302,al=2303,Al=2400,ll=2401,cl=2402;var Uh=3200;var hA=0,Fh=1,vi="",Ze="srgb",Ar="srgb-linear",lr="linear",we="srgb";var Go=7680;var Lh=519,Nh=512,Qh=513,Oh=514,Dl=515,Gh=516,kh=517,Rl=518,Pl=519,Hh=35044,Ul=35048;var Fl="300 es",In=2e3,Ss=2001;function vf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var yf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(yf.Float16Array=Float16Array);function Ef(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function cr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function zh(){let i=cr("canvas");return i.style.display="block",i}var Sc={},Cs=null;function Ll(...i){let t="THREE."+i.shift();Cs?Cs("log",t,...i):console.log(t,...i)}function Vh(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function qt(...i){i=Vh(i);let t="THREE."+i.shift();if(Cs)Cs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function jt(...i){i=Vh(i);let t="THREE."+i.shift();if(Cs)Cs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Dn(...i){let t=i.join(" ");t in Sc||(Sc[t]=!0,qt(...i))}function Wh(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Yh={[ko]:ko,[zo]:Yo,[Vo]:Vo,[Es]:Wo,[Ho]:Ho,[Yo]:zo,[Jo]:Jo,[Wo]:Es},jn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var PA=Math.PI/180,Zo=180/Math.PI;function Vr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(rn[i&255]+rn[i>>8&255]+rn[i>>16&255]+rn[i>>24&255]+"-"+rn[t&255]+rn[t>>8&255]+"-"+rn[t>>16&15|64]+rn[t>>24&255]+"-"+rn[e&63|128]+rn[e>>8&255]+"-"+rn[e>>16&255]+rn[e>>24&255]+rn[n&255]+rn[n>>8&255]+rn[n>>16&255]+rn[n>>24&255]).toLowerCase()}function Ae(i,t,e){return Math.max(t,Math.min(e,i))}function Sf(i,t){return(i%t+t)%t}function UA(i,t,e){return(1-e)*i+e*t}function uA(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Nl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Cf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Nl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Bf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Nl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var zl=class zl{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ae(this.x,t.x,e.x),this.y=Ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ae(this.x,t,e),this.y=Ae(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};zl.prototype.isVector2=!0;var Ft=zl,Ne=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let A=n[s+0],l=n[s+1],c=n[s+2],f=n[s+3],u=r[o+0],p=r[o+1],m=r[o+2],x=r[o+3];if(f!==x||A!==u||l!==p||c!==m){let h=A*u+l*p+c*m+f*x;h<0&&(u=-u,p=-p,m=-m,x=-x,h=-h);let d=1-a;if(h<.9995){let _=Math.acos(h),b=Math.sin(_);d=Math.sin(d*_)/b,a=Math.sin(a*_)/b,A=A*d+u*a,l=l*d+p*a,c=c*d+m*a,f=f*d+x*a}else{A=A*d+u*a,l=l*d+p*a,c=c*d+m*a,f=f*d+x*a;let _=1/Math.sqrt(A*A+l*l+c*c+f*f);A*=_,l*=_,c*=_,f*=_}}t[e]=A,t[e+1]=l,t[e+2]=c,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],A=n[s+1],l=n[s+2],c=n[s+3],f=r[o],u=r[o+1],p=r[o+2],m=r[o+3];return t[e]=a*m+c*f+A*p-l*u,t[e+1]=A*m+c*u+l*f-a*p,t[e+2]=l*m+c*p+a*u-A*f,t[e+3]=c*m-a*f-A*u-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,A=Math.sin,l=a(n/2),c=a(s/2),f=a(r/2),u=A(n/2),p=A(s/2),m=A(r/2);switch(o){case"XYZ":this._x=u*c*f+l*p*m,this._y=l*p*f-u*c*m,this._z=l*c*m+u*p*f,this._w=l*c*f-u*p*m;break;case"YXZ":this._x=u*c*f+l*p*m,this._y=l*p*f-u*c*m,this._z=l*c*m-u*p*f,this._w=l*c*f+u*p*m;break;case"ZXY":this._x=u*c*f-l*p*m,this._y=l*p*f+u*c*m,this._z=l*c*m+u*p*f,this._w=l*c*f-u*p*m;break;case"ZYX":this._x=u*c*f-l*p*m,this._y=l*p*f+u*c*m,this._z=l*c*m-u*p*f,this._w=l*c*f+u*p*m;break;case"YZX":this._x=u*c*f+l*p*m,this._y=l*p*f+u*c*m,this._z=l*c*m-u*p*f,this._w=l*c*f-u*p*m;break;case"XZY":this._x=u*c*f-l*p*m,this._y=l*p*f-u*c*m,this._z=l*c*m+u*p*f,this._w=l*c*f+u*p*m;break;default:qt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],A=e[9],l=e[2],c=e[6],f=e[10],u=n+a+f;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(c-A)*p,this._y=(r-l)*p,this._z=(o-s)*p}else if(n>a&&n>f){let p=2*Math.sqrt(1+n-a-f);this._w=(c-A)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+l)/p}else if(a>f){let p=2*Math.sqrt(1+a-n-f);this._w=(r-l)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(A+c)/p}else{let p=2*Math.sqrt(1+f-n-a);this._w=(o-s)/p,this._x=(r+l)/p,this._y=(A+c)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ae(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,A=e._y,l=e._z,c=e._w;return this._x=n*c+o*a+s*l-r*A,this._y=s*c+o*A+r*a-n*l,this._z=r*c+o*l+n*A-s*a,this._w=o*c-n*a-s*A-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let A=1-e;if(a<.9995){let l=Math.acos(a),c=Math.sin(l);A=Math.sin(A*l)/c,e=Math.sin(e*l)/c,this._x=this._x*A+n*e,this._y=this._y*A+s*e,this._z=this._z*A+r*e,this._w=this._w*A+o*e,this._onChangeCallback()}else this._x=this._x*A+n*e,this._y=this._y*A+s*e,this._z=this._z*A+r*e,this._w=this._w*A+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Vl=class Vl{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Cc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Cc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,A=t.w,l=2*(o*s-a*n),c=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+A*l+o*f-a*c,this.y=n+A*c+a*l-r*f,this.z=s+A*f+r*c-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ae(this.x,t.x,e.x),this.y=Ae(this.y,t.y,e.y),this.z=Ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ae(this.x,t,e),this.y=Ae(this.y,t,e),this.z=Ae(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,A=e.z;return this.x=s*A-r*a,this.y=r*o-n*A,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return FA.copy(this).projectOnVector(t),this.sub(FA)}reflect(t){return this.sub(FA.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Vl.prototype.isVector3=!0;var X=Vl,FA=new X,Cc=new Ne,Wl=class Wl{constructor(t,e,n,s,r,o,a,A,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,A,l)}set(t,e,n,s,r,o,a,A,l){let c=this.elements;return c[0]=t,c[1]=s,c[2]=a,c[3]=e,c[4]=r,c[5]=A,c[6]=n,c[7]=o,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],A=n[6],l=n[1],c=n[4],f=n[7],u=n[2],p=n[5],m=n[8],x=s[0],h=s[3],d=s[6],_=s[1],b=s[4],C=s[7],v=s[2],M=s[5],g=s[8];return r[0]=o*x+a*_+A*v,r[3]=o*h+a*b+A*M,r[6]=o*d+a*C+A*g,r[1]=l*x+c*_+f*v,r[4]=l*h+c*b+f*M,r[7]=l*d+c*C+f*g,r[2]=u*x+p*_+m*v,r[5]=u*h+p*b+m*M,r[8]=u*d+p*C+m*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],A=t[6],l=t[7],c=t[8];return e*o*c-e*a*l-n*r*c+n*a*A+s*r*l-s*o*A}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],A=t[6],l=t[7],c=t[8],f=c*o-a*l,u=a*A-c*r,p=l*r-o*A,m=e*f+n*u+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=f*x,t[1]=(s*l-c*n)*x,t[2]=(a*n-s*o)*x,t[3]=u*x,t[4]=(c*e-s*A)*x,t[5]=(s*r-a*e)*x,t[6]=p*x,t[7]=(n*A-l*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let A=Math.cos(r),l=Math.sin(r);return this.set(n*A,n*l,-n*(A*o+l*a)+o+t,-s*l,s*A,-s*(-l*o+A*a)+a+e,0,0,1),this}scale(t,e){return Dn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(LA.makeScale(t,e)),this}rotate(t){return Dn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(LA.makeRotation(-t)),this}translate(t,e){return Dn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(LA.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Wl.prototype.isMatrix3=!0;var se=Wl,LA=new se,Bc=new se().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bc=new se().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function bf(){let i={enabled:!0,workingColorSpace:Ar,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===we&&(s.r=mi(s.r),s.g=mi(s.g),s.b=mi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===we&&(s.r=ys(s.r),s.g=ys(s.g),s.b=ys(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===vi?lr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ar]:{primaries:t,whitePoint:n,transfer:lr,toXYZ:Bc,fromXYZ:bc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ze},outputColorSpaceConfig:{drawingBufferColorSpace:Ze}},[Ze]:{primaries:t,whitePoint:n,transfer:we,toXYZ:Bc,fromXYZ:bc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ze}}}),i}var he=bf();function mi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ys(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ls,jo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ls===void 0&&(ls=cr("canvas")),ls.width=t.width,ls.height=t.height;let s=ls.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ls}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=cr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=mi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(mi(e[n]/255)*255):e[n]=mi(e[n]);return{data:e,width:t.width,height:t.height}}else return qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Tf=0,Bs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Tf++}),this.uuid=Vr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(NA(s[o].image)):r.push(NA(s[o]))}else r=NA(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function NA(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?jo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(qt("Texture: Unable to serialize Texture."),{})}var If=0,QA=new X,pn=class i extends jn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=qn,s=qn,r=dn,o=ss,a=Vn,A=xn,l=i.DEFAULT_ANISOTROPY,c=vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:If++}),this.uuid=Vr(),this.name="",this.source=new Bs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=A,this.offset=new Ft(0,0),this.repeat=new Ft(1,1),this.center=new Ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new se,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(QA).x}get height(){return this.source.getSize(QA).y}get depth(){return this.source.getSize(QA).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){qt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==yl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ko:t.x=t.x-Math.floor(t.x);break;case qn:t.x=t.x<0?0:1;break;case Xo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ko:t.y=t.y-Math.floor(t.y);break;case qn:t.y=t.y<0?0:1;break;case Xo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};pn.DEFAULT_IMAGE=null;pn.DEFAULT_MAPPING=yl;pn.DEFAULT_ANISOTROPY=1;var Yl=class Yl{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Ae(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,A=t.elements,l=A[0],c=A[4],f=A[8],u=A[1],p=A[5],m=A[9],x=A[2],h=A[6],d=A[10];if(Math.abs(c-u)<.01&&Math.abs(f-x)<.01&&Math.abs(m-h)<.01){if(Math.abs(c+u)<.1&&Math.abs(f+x)<.1&&Math.abs(m+h)<.1&&Math.abs(l+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(l+1)/2,C=(p+1)/2,v=(d+1)/2,M=(c+u)/4,g=(f+x)/4,w=(m+h)/4;return b>C&&b>v?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=M/n,r=g/n):C>v?C<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(C),n=M/s,r=w/s):v<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(v),n=g/r,s=w/r),this.set(n,s,r,e),this}let _=Math.sqrt((h-m)*(h-m)+(f-x)*(f-x)+(u-c)*(u-c));return Math.abs(_)<.001&&(_=1),this.x=(h-m)/_,this.y=(f-x)/_,this.z=(u-c)/_,this.w=Math.acos((l+p+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ae(this.x,t.x,e.x),this.y=Ae(this.y,t.y,e.y),this.z=Ae(this.z,t.z,e.z),this.w=Ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ae(this.x,t,e),this.y=Ae(this.y,t,e),this.z=Ae(this.z,t,e),this.w=Ae(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Yl.prototype.isVector4=!0;var ge=Yl,$o=class extends jn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:dn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ge(0,0,t,e),this.scissorTest=!1,this.viewport=new ge(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new pn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:dn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],A=a.images?a.images[0]:a.image;A.width=t,A.height=e,A.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=A.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Bs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Oe=class extends $o{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},hr=class extends pn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Re,this.minFilter=Re,this.wrapR=qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ta=class extends pn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Re,this.minFilter=Re,this.wrapR=qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ca=class Ca{constructor(t,e,n,s,r,o,a,A,l,c,f,u,p,m,x,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,A,l,c,f,u,p,m,x,h)}set(t,e,n,s,r,o,a,A,l,c,f,u,p,m,x,h){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=A,d[2]=l,d[6]=c,d[10]=f,d[14]=u,d[3]=p,d[7]=m,d[11]=x,d[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ca().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/cs.setFromMatrixColumn(t,0).length(),r=1/cs.setFromMatrixColumn(t,1).length(),o=1/cs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),A=Math.cos(s),l=Math.sin(s),c=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*c,p=o*f,m=a*c,x=a*f;e[0]=A*c,e[4]=-A*f,e[8]=l,e[1]=p+m*l,e[5]=u-x*l,e[9]=-a*A,e[2]=x-u*l,e[6]=m+p*l,e[10]=o*A}else if(t.order==="YXZ"){let u=A*c,p=A*f,m=l*c,x=l*f;e[0]=u+x*a,e[4]=m*a-p,e[8]=o*l,e[1]=o*f,e[5]=o*c,e[9]=-a,e[2]=p*a-m,e[6]=x+u*a,e[10]=o*A}else if(t.order==="ZXY"){let u=A*c,p=A*f,m=l*c,x=l*f;e[0]=u-x*a,e[4]=-o*f,e[8]=m+p*a,e[1]=p+m*a,e[5]=o*c,e[9]=x-u*a,e[2]=-o*l,e[6]=a,e[10]=o*A}else if(t.order==="ZYX"){let u=o*c,p=o*f,m=a*c,x=a*f;e[0]=A*c,e[4]=m*l-p,e[8]=u*l+x,e[1]=A*f,e[5]=x*l+u,e[9]=p*l-m,e[2]=-l,e[6]=a*A,e[10]=o*A}else if(t.order==="YZX"){let u=o*A,p=o*l,m=a*A,x=a*l;e[0]=A*c,e[4]=x-u*f,e[8]=m*f+p,e[1]=f,e[5]=o*c,e[9]=-a*c,e[2]=-l*c,e[6]=p*f+m,e[10]=u-x*f}else if(t.order==="XZY"){let u=o*A,p=o*l,m=a*A,x=a*l;e[0]=A*c,e[4]=-f,e[8]=l*c,e[1]=u*f+x,e[5]=o*c,e[9]=p*f-m,e[2]=m*f-p,e[6]=a*c,e[10]=x*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Df,t,Rf)}lookAt(t,e,n){let s=this.elements;return _n.subVectors(t,e),_n.lengthSq()===0&&(_n.z=1),_n.normalize(),Bi.crossVectors(n,_n),Bi.lengthSq()===0&&(Math.abs(n.z)===1?_n.x+=1e-4:_n.z+=1e-4,_n.normalize(),Bi.crossVectors(n,_n)),Bi.normalize(),Ao.crossVectors(_n,Bi),s[0]=Bi.x,s[4]=Ao.x,s[8]=_n.x,s[1]=Bi.y,s[5]=Ao.y,s[9]=_n.y,s[2]=Bi.z,s[6]=Ao.z,s[10]=_n.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],A=n[8],l=n[12],c=n[1],f=n[5],u=n[9],p=n[13],m=n[2],x=n[6],h=n[10],d=n[14],_=n[3],b=n[7],C=n[11],v=n[15],M=s[0],g=s[4],w=s[8],S=s[12],y=s[1],B=s[5],R=s[9],P=s[13],U=s[2],F=s[6],K=s[10],Q=s[14],Y=s[3],H=s[7],z=s[11],L=s[15];return r[0]=o*M+a*y+A*U+l*Y,r[4]=o*g+a*B+A*F+l*H,r[8]=o*w+a*R+A*K+l*z,r[12]=o*S+a*P+A*Q+l*L,r[1]=c*M+f*y+u*U+p*Y,r[5]=c*g+f*B+u*F+p*H,r[9]=c*w+f*R+u*K+p*z,r[13]=c*S+f*P+u*Q+p*L,r[2]=m*M+x*y+h*U+d*Y,r[6]=m*g+x*B+h*F+d*H,r[10]=m*w+x*R+h*K+d*z,r[14]=m*S+x*P+h*Q+d*L,r[3]=_*M+b*y+C*U+v*Y,r[7]=_*g+b*B+C*F+v*H,r[11]=_*w+b*R+C*K+v*z,r[15]=_*S+b*P+C*Q+v*L,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],A=t[9],l=t[13],c=t[2],f=t[6],u=t[10],p=t[14],m=t[3],x=t[7],h=t[11],d=t[15],_=A*p-l*u,b=a*p-l*f,C=a*u-A*f,v=o*p-l*c,M=o*u-A*c,g=o*f-a*c;return e*(x*_-h*b+d*C)-n*(m*_-h*v+d*M)+s*(m*b-x*v+d*g)-r*(m*C-x*M+h*g)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],A=t[2],l=t[6],c=t[10];return e*(o*c-a*l)-n*(r*c-a*A)+s*(r*l-o*A)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],A=t[6],l=t[7],c=t[8],f=t[9],u=t[10],p=t[11],m=t[12],x=t[13],h=t[14],d=t[15],_=e*a-n*o,b=e*A-s*o,C=e*l-r*o,v=n*A-s*a,M=n*l-r*a,g=s*l-r*A,w=c*x-f*m,S=c*h-u*m,y=c*d-p*m,B=f*h-u*x,R=f*d-p*x,P=u*d-p*h,U=_*P-b*R+C*B+v*y-M*S+g*w;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/U;return t[0]=(a*P-A*R+l*B)*F,t[1]=(s*R-n*P-r*B)*F,t[2]=(x*g-h*M+d*v)*F,t[3]=(u*M-f*g-p*v)*F,t[4]=(A*y-o*P-l*S)*F,t[5]=(e*P-s*y+r*S)*F,t[6]=(h*C-m*g-d*b)*F,t[7]=(c*g-u*C+p*b)*F,t[8]=(o*R-a*y+l*w)*F,t[9]=(n*y-e*R-r*w)*F,t[10]=(m*M-x*C+d*_)*F,t[11]=(f*C-c*M-p*_)*F,t[12]=(a*S-o*B-A*w)*F,t[13]=(e*B-n*S+s*w)*F,t[14]=(x*b-m*v-h*_)*F,t[15]=(c*v-f*b+u*_)*F,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,A=t.z,l=r*o,c=r*a;return this.set(l*o+n,l*a-s*A,l*A+s*a,0,l*a+s*A,c*a+n,c*A-s*o,0,l*A-s*a,c*A+s*o,r*A*A+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,A=e._w,l=r+r,c=o+o,f=a+a,u=r*l,p=r*c,m=r*f,x=o*c,h=o*f,d=a*f,_=A*l,b=A*c,C=A*f,v=n.x,M=n.y,g=n.z;return s[0]=(1-(x+d))*v,s[1]=(p+C)*v,s[2]=(m-b)*v,s[3]=0,s[4]=(p-C)*M,s[5]=(1-(u+d))*M,s[6]=(h+_)*M,s[7]=0,s[8]=(m+b)*g,s[9]=(h-_)*g,s[10]=(1-(u+x))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=cs.set(s[0],s[1],s[2]).length(),a=cs.set(s[4],s[5],s[6]).length(),A=cs.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Nn.copy(this);let l=1/o,c=1/a,f=1/A;return Nn.elements[0]*=l,Nn.elements[1]*=l,Nn.elements[2]*=l,Nn.elements[4]*=c,Nn.elements[5]*=c,Nn.elements[6]*=c,Nn.elements[8]*=f,Nn.elements[9]*=f,Nn.elements[10]*=f,e.setFromRotationMatrix(Nn),n.x=o,n.y=a,n.z=A,this}makePerspective(t,e,n,s,r,o,a=In,A=!1){let l=this.elements,c=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),p=(n+s)/(n-s),m,x;if(A)m=r/(o-r),x=o*r/(o-r);else if(a===In)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Ss)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=f,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=In,A=!1){let l=this.elements,c=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),p=-(n+s)/(n-s),m,x;if(A)m=1/(o-r),x=o/(o-r);else if(a===In)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===Ss)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=f,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Ca.prototype.isMatrix4=!0;var oe=Ca,cs=new X,Nn=new oe,Df=new X(0,0,0),Rf=new X(1,1,1),Bi=new X,Ao=new X,_n=new X,Tc=new oe,Ic=new Ne,kn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],A=s[1],l=s[5],c=s[9],f=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ae(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(A,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ae(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(A,r));break;case"ZYX":this._y=Math.asin(-Ae(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(A,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ae(A,-1,1)),Math.abs(A)<.9999999?(this._x=Math.atan2(-c,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-c,p),this._y=0);break;default:qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Tc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Tc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ic.setFromEuler(this),this.setFromQuaternion(Ic,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};kn.DEFAULT_ORDER="XYZ";var bs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Pf=0,Dc=new X,hs=new Ne,hi=new oe,lo=new X,js=new X,Uf=new X,Ff=new Ne,Rc=new X(1,0,0),Pc=new X(0,1,0),Uc=new X(0,0,1),Fc={type:"added"},Lf={type:"removed"},us={type:"childadded",child:null},OA={type:"childremoved",child:null},GA=!0,kA=!0,Ie=class i extends jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Pf++}),this.uuid=Vr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new X,e=new kn,n=new Ne,s=new X(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new oe},normalMatrix:{value:new se}}),this.matrix=new oe,this.matrixWorld=new oe,this.matrixAutoUpdate=GA,this.matrixWorldAutoUpdate=kA,this.matrixWorldNeedsUpdate=!1,this.layers=new bs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return hs.setFromAxisAngle(t,e),this.quaternion.multiply(hs),this}rotateOnWorldAxis(t,e){return hs.setFromAxisAngle(t,e),this.quaternion.premultiply(hs),this}rotateX(t){return this.rotateOnAxis(Rc,t)}rotateY(t){return this.rotateOnAxis(Pc,t)}rotateZ(t){return this.rotateOnAxis(Uc,t)}translateOnAxis(t,e){return Dc.copy(t).applyQuaternion(this.quaternion),this.position.add(Dc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Rc,t)}translateY(t){return this.translateOnAxis(Pc,t)}translateZ(t){return this.translateOnAxis(Uc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(hi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?lo.copy(t):lo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),js.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hi.lookAt(js,lo,this.up):hi.lookAt(lo,js,this.up),this.quaternion.setFromRotationMatrix(hi),s&&(hi.extractRotation(s.matrixWorld),hs.setFromRotationMatrix(hi),this.quaternion.premultiply(hs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(jt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Fc),us.child=t,this.dispatchEvent(us),us.child=null):jt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Lf),OA.child=t,this.dispatchEvent(OA),OA.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),hi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),hi.multiply(t.parent.matrixWorld)),t.applyMatrix4(hi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Fc),us.child=t,this.dispatchEvent(us),us.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,t,Uf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,Ff,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,A){return a[A.uuid]===void 0&&(a[A.uuid]=A.toJSON(t)),A.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let A=a.shapes;if(Array.isArray(A))for(let l=0,c=A.length;l<c;l++){let f=A[l];r(t.shapes,f)}else r(t.shapes,A)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let A=0,l=this.material.length;A<l;A++)a.push(r(t.materials,this.material[A]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let A=this.animations[a];s.animations.push(r(t.animations,A))}}if(e){let a=o(t.geometries),A=o(t.materials),l=o(t.textures),c=o(t.images),f=o(t.shapes),u=o(t.skeletons),p=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),A.length>0&&(n.materials=A),l.length>0&&(n.textures=l),c.length>0&&(n.images=c),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let A=[];for(let l in a){let c=a[l];delete c.metadata,A.push(c)}return A}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Dn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),GA}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Dn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),GA=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Dn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),kA}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Dn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),kA=t}};Ie.DEFAULT_UP=new X(0,1,0);var fn=class extends Ie{constructor(){super(),this.isGroup=!0,this.type="Group"}},Nf={type:"move"},Ts=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,A=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let h=e.getJointPose(x,n),d=this._getHandJoint(l,x);h!==null&&(d.matrix.fromArray(h.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=h.radius),d.visible=h!==null}let c=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=c.position.distanceTo(f.position),p=.02,m=.005;l.inputState.pinching&&u>p+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=p-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else A!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(A.matrix.fromArray(r.transform.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale),A.matrixWorldNeedsUpdate=!0,r.linearVelocity?(A.hasLinearVelocity=!0,A.linearVelocity.copy(r.linearVelocity)):A.hasLinearVelocity=!1,r.angularVelocity?(A.hasAngularVelocity=!0,A.angularVelocity.copy(r.angularVelocity)):A.hasAngularVelocity=!1,A.eventsEnabled&&A.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Nf)))}return a!==null&&(a.visible=s!==null),A!==null&&(A.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new fn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Jh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qn={h:0,s:0,l:0},zi={h:0,s:0,l:0};function HA(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var bt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ze){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,he.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=he.workingColorSpace){return this.r=t,this.g=e,this.b=n,he.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=he.workingColorSpace){if(t=Sf(t,1),e=Ae(e,0,1),n=Ae(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=HA(o,r,t+1/3),this.g=HA(o,r,t),this.b=HA(o,r,t-1/3)}return he.colorSpaceToWorking(this,s),this}setStyle(t,e=Ze){function n(r){r!==void 0&&parseFloat(r)<1&&qt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:qt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ze){let n=Jh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=mi(t.r),this.g=mi(t.g),this.b=mi(t.b),this}copyLinearToSRGB(t){return this.r=ys(t.r),this.g=ys(t.g),this.b=ys(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ze){return he.workingToColorSpace(on.copy(this),t),Math.round(Ae(on.r*255,0,255))*65536+Math.round(Ae(on.g*255,0,255))*256+Math.round(Ae(on.b*255,0,255))}getHexString(t=Ze){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=he.workingColorSpace){he.workingToColorSpace(on.copy(this),e);let n=on.r,s=on.g,r=on.b,o=Math.max(n,s,r),a=Math.min(n,s,r),A,l,c=(a+o)/2;if(a===o)A=0,l=0;else{let f=o-a;switch(l=c<=.5?f/(o+a):f/(2-o-a),o){case n:A=(s-r)/f+(s<r?6:0);break;case s:A=(r-n)/f+2;break;case r:A=(n-s)/f+4;break}A/=6}return t.h=A,t.s=l,t.l=c,t}getRGB(t,e=he.workingColorSpace){return he.workingToColorSpace(on.copy(this),e),t.r=on.r,t.g=on.g,t.b=on.b,t}getStyle(t=Ze){he.workingToColorSpace(on.copy(this),t);let e=on.r,n=on.g,s=on.b;return t!==Ze?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Qn),this.setHSL(Qn.h+t,Qn.s+e,Qn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Qn),t.getHSL(zi),Qn.s===0&&(Qn.h=zi.h),zi.s===0&&(zi.h=Qn.h);let n=UA(Qn.h,zi.h,e),s=UA(Qn.s,zi.s,e),r=UA(Qn.l,zi.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},on=new bt;bt.NAMES=Jh;var Ki=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new bt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},$n=class extends Ie{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new kn,this.environmentIntensity=1,this.environmentRotation=new kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},On=new X,ui=new X,zA=new X,fi=new X,fs=new X,ds=new X,Lc=new X,VA=new X,WA=new X,YA=new X,JA=new ge,KA=new ge,XA=new ge,ur=class i{constructor(t=new X,e=new X,n=new X){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),On.subVectors(t,e),s.cross(On);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){On.subVectors(s,e),ui.subVectors(n,e),zA.subVectors(t,e);let o=On.dot(On),a=On.dot(ui),A=On.dot(zA),l=ui.dot(ui),c=ui.dot(zA),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,p=(l*A-a*c)*u,m=(o*c-a*A)*u;return r.set(1-p-m,m,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,fi)===null?!1:fi.x>=0&&fi.y>=0&&fi.x+fi.y<=1}static getInterpolation(t,e,n,s,r,o,a,A){return this.getBarycoord(t,e,n,s,fi)===null?(A.x=0,A.y=0,"z"in A&&(A.z=0),"w"in A&&(A.w=0),null):(A.setScalar(0),A.addScaledVector(r,fi.x),A.addScaledVector(o,fi.y),A.addScaledVector(a,fi.z),A)}static getInterpolatedAttribute(t,e,n,s,r,o){return JA.setScalar(0),KA.setScalar(0),XA.setScalar(0),JA.fromBufferAttribute(t,e),KA.fromBufferAttribute(t,n),XA.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(JA,r.x),o.addScaledVector(KA,r.y),o.addScaledVector(XA,r.z),o}static isFrontFacing(t,e,n,s){return On.subVectors(n,e),ui.subVectors(t,e),On.cross(ui).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return On.subVectors(this.c,this.b),ui.subVectors(this.a,this.b),On.cross(ui).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;fs.subVectors(s,n),ds.subVectors(r,n),VA.subVectors(t,n);let A=fs.dot(VA),l=ds.dot(VA);if(A<=0&&l<=0)return e.copy(n);WA.subVectors(t,s);let c=fs.dot(WA),f=ds.dot(WA);if(c>=0&&f<=c)return e.copy(s);let u=A*f-c*l;if(u<=0&&A>=0&&c<=0&&A-c>0)return o=A/(A-c),e.copy(n).addScaledVector(fs,o);YA.subVectors(t,r);let p=fs.dot(YA),m=ds.dot(YA);if(m>=0&&p<=m)return e.copy(r);let x=p*l-A*m;if(x<=0&&l>=0&&m<=0)return a=l/(l-m),e.copy(n).addScaledVector(ds,a);let h=c*m-p*f;if(h<=0&&f-c>=0&&p-m>=0)return Lc.subVectors(r,s),a=(f-c)/(f-c+(p-m)),e.copy(s).addScaledVector(Lc,a);let d=1/(h+x+u);return o=x*d,a=u*d,e.copy(n).addScaledVector(fs,o).addScaledVector(ds,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ti=class{constructor(t=new X(1/0,1/0,1/0),e=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Gn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Gn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Gn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Gn):Gn.fromBufferAttribute(r,o),Gn.applyMatrix4(t.matrixWorld),this.expandByPoint(Gn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),co.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),co.copy(n.boundingBox)),co.applyMatrix4(t.matrixWorld),this.union(co)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Gn),Gn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter($s),ho.subVectors(this.max,$s),ps.subVectors(t.a,$s),ms.subVectors(t.b,$s),gs.subVectors(t.c,$s),!qA(Qf,ps,ms,gs,ho)))return!1;bi.subVectors(ms,ps),Ti.subVectors(gs,ms),Vi.subVectors(ps,gs);let e=[0,-bi.z,bi.y,0,-Ti.z,Ti.y,0,-Vi.z,Vi.y,bi.z,0,-bi.x,Ti.z,0,-Ti.x,Vi.z,0,-Vi.x,-bi.y,bi.x,0,-Ti.y,Ti.x,0,-Vi.y,Vi.x,0];return qA(e,ps,ms,gs,ho)?(uo.crossVectors(bi,Ti),e=[uo.x,uo.y,uo.z],qA(e,ps,ms,gs,ho)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Gn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Gn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(di),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},di=[new X,new X,new X,new X,new X,new X,new X,new X],Gn=new X,co=new ti,ps=new X,ms=new X,gs=new X,bi=new X,Ti=new X,Vi=new X,$s=new X,ho=new X,uo=new X,Wi=new X,Qf=[1,0,0,0,1,0,0,0,1];function qA(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Wi.fromArray(i,r);let a=s.x*Math.abs(Wi.x)+s.y*Math.abs(Wi.y)+s.z*Math.abs(Wi.z),A=t.dot(Wi),l=e.dot(Wi),c=n.dot(Wi);if(Math.max(-Math.max(A,l,c),Math.min(A,l,c))>a)return!1}return!0}var ke=new X,fo=new Ft,Of=0,Le=class extends jn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Of++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Hh,this.updateRanges=[],this.gpuType=gn,this.version=0,this._normalizationScale=t!==void 0?Nl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)fo.fromBufferAttribute(this,e),fo.applyMatrix3(t),this.setXY(e,fo.x,fo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix3(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix4(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyNormalMatrix(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.transformDirection(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Cf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Bf(t,this.array)}};var Xi=class extends Le{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var qi=class extends Le{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var pe=class extends Le{constructor(t,e,n){super(new Float32Array(t),e,n)}},Gf=new ti,tr=new X,ZA=new X,ei=class{constructor(t=new X,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Gf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;tr.subVectors(t,this.center);let e=tr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(tr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ZA.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(tr.copy(t.center).add(ZA)),this.expandByPoint(tr.copy(t.center).sub(ZA))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},kf=0,Tn=new oe,jA=new Ie,xs=new X,vn=new ti,er=new ti,Kn=new X,po=new X,mo=new X,be=class i extends jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:kf++}),this.uuid=Vr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(vf(t)?qi:Xi)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new se().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Tn.makeRotationFromQuaternion(t),this.applyMatrix4(Tn),this}rotateX(t){return Tn.makeRotationX(t),this.applyMatrix4(Tn),this}rotateY(t){return Tn.makeRotationY(t),this.applyMatrix4(Tn),this}rotateZ(t){return Tn.makeRotationZ(t),this.applyMatrix4(Tn),this}translate(t,e,n){return Tn.makeTranslation(t,e,n),this.applyMatrix4(Tn),this}scale(t,e,n){return Tn.makeScale(t,e,n),this.applyMatrix4(Tn),this}lookAt(t){return jA.lookAt(t),jA.updateMatrix(),this.applyMatrix4(jA.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xs).negate(),this.translate(xs.x,xs.y,xs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new pe(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ti);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){jt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];vn.setFromBufferAttribute(r),this.morphTargetsRelative?(po.addVectors(this.boundingBox.min,vn.min),mo.addVectors(this.boundingBox.max,vn.max),this.boundingBox.expandByPoint(po),this.boundingBox.expandByPoint(mo)):(this.boundingBox.expandByPoint(vn.min),this.boundingBox.expandByPoint(vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&jt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ei);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){jt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(t){let n=this.boundingSphere.center;if(vn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];er.setFromBufferAttribute(a),this.morphTargetsRelative?(po.addVectors(vn.min,er.min),mo.addVectors(vn.max,er.max),vn.expandByPoint(po),vn.expandByPoint(mo)):(vn.expandByPoint(er.min),vn.expandByPoint(er.max))}vn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Kn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Kn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],A=this.morphTargetsRelative;for(let l=0,c=a.count;l<c;l++)Kn.fromBufferAttribute(a,l),A&&(xs.fromBufferAttribute(t,l),Kn.add(xs)),s=Math.max(s,n.distanceToSquared(Kn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&jt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){jt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Le(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],A=[],l=new Uint8Array(n.count);for(let S=0;S<n.count;S++)a[S]=new X,A[S]=new X;let c=new X,f=new X,u=new X,p=new Ft,m=new Ft,x=new Ft,h=new X,d=new X;function _(S,y,B){l[S]=l[y]=l[B]=1,c.fromBufferAttribute(n,S),f.fromBufferAttribute(n,y),u.fromBufferAttribute(n,B),p.fromBufferAttribute(r,S),m.fromBufferAttribute(r,y),x.fromBufferAttribute(r,B),f.sub(c),u.sub(c),m.sub(p),x.sub(p);let R=1/(m.x*x.y-x.x*m.y);isFinite(R)&&(h.copy(f).multiplyScalar(x.y).addScaledVector(u,-m.y).multiplyScalar(R),d.copy(u).multiplyScalar(m.x).addScaledVector(f,-x.x).multiplyScalar(R),a[S].add(h),a[y].add(h),a[B].add(h),A[S].add(d),A[y].add(d),A[B].add(d))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let S=0,y=b.length;S<y;++S){let B=b[S],R=B.start,P=B.count;for(let U=R,F=Math.min(t.count,R+P);U<F;U+=3)_(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let C=new X,v=new X,M=new X,g=new X;function w(S){M.fromBufferAttribute(s,S),g.copy(M);let y=a[S];C.copy(y),C.sub(M.multiplyScalar(M.dot(y))).normalize(),C.lengthSq()===0&&(Math.abs(g.x)<.9?C.set(1,0,0):C.set(0,1,0),C.crossVectors(g,C).normalize()),v.crossVectors(g,y);let R=v.dot(A[S])<0?-1:1;o.setXYZW(S,C.x,C.y,C.z,R)}for(let S=0,y=n.count;S<y;++S)l[S]&&w(S);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Le(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new X,r=new X,o=new X,a=new X,A=new X,l=new X,c=new X,f=new X;if(t)for(let u=0,p=t.count;u<p;u+=3){let m=t.getX(u+0),x=t.getX(u+1),h=t.getX(u+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,h),c.subVectors(o,r),f.subVectors(s,r),c.cross(f),a.fromBufferAttribute(n,m),A.fromBufferAttribute(n,x),l.fromBufferAttribute(n,h),a.add(c),A.add(c),l.add(c),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,A.x,A.y,A.z),n.setXYZ(h,l.x,l.y,l.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),c.subVectors(o,r),f.subVectors(s,r),c.cross(f),n.setXYZ(u+0,c.x,c.y,c.z),n.setXYZ(u+1,c.x,c.y,c.z),n.setXYZ(u+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Kn.fromBufferAttribute(t,e),Kn.normalize(),t.setXYZ(e,Kn.x,Kn.y,Kn.z)}toNonIndexed(){function t(a,A){let l=a.array,c=a.itemSize,f=a.normalized,u=new l.constructor(A.length*c),p=0,m=0;for(let x=0,h=A.length;x<h;x++){a.isInterleavedBufferAttribute?p=A[x]*a.data.stride+a.offset:p=A[x]*c;for(let d=0;d<c;d++)u[m++]=l[p++]}return new Le(u,c,f)}if(this.index===null)return qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let A=s[a],l=t(A,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let A=[],l=r[a];for(let c=0,f=l.length;c<f;c++){let u=l[c],p=t(u,n);A.push(p)}e.morphAttributes[a]=A}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,A=o.length;a<A;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let A=this.parameters;for(let l in A)A[l]!==void 0&&(t[l]=A[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let A in n){let l=n[A];t.data.attributes[A]=l.toJSON(t.data)}let s={},r=!1;for(let A in this.morphAttributes){let l=this.morphAttributes[A],c=[];for(let f=0,u=l.length;f<u;f++){let p=l[f];c.push(p.toJSON(t.data))}c.length>0&&(s[A]=c,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let c=s[l];this.setAttribute(l,c.clone(e))}let r=t.morphAttributes;for(let l in r){let c=[],f=r[l];for(let u=0,p=f.length;u<p;u++)c.push(f[u].clone(e));this.morphAttributes[l]=c}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,c=o.length;l<c;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let A=t.boundingSphere;return A!==null&&(this.boundingSphere=A.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var $A=new X,Hf=new X,zf=new se,un=class{constructor(t=new X(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=$A.subVectors(n,e).cross(Hf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta($A),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||zf.getNormalMatrix(t),s=this.coplanarPoint($A).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Vf=0,Hn=class extends jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vf++}),this.uuid=Vr(),this.name="",this.type="Material",this.blending=Fs,this.side=ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ml,this.blendDst=_l,this.blendEquation=is,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new bt(0,0,0),this.blendAlpha=0,this.depthFunc=Es,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Lh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Go,this.stencilZFail=Go,this.stencilZPass=Go,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){qt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let A=r[a];delete A.metadata,o.push(A)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new bt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new un().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ft().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ft().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var pi=new X,tl=new X,go=new X,xo=new X,Zi=class{constructor(t=new X,e=new X(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,pi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=pi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(pi.copy(this.origin).addScaledVector(this.direction,e),pi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){tl.copy(t).add(e).multiplyScalar(.5),go.copy(e).sub(t).normalize(),xo.copy(this.origin).sub(tl);let r=t.distanceTo(e)*.5,o=-this.direction.dot(go),a=xo.dot(this.direction),A=-xo.dot(go),l=xo.lengthSq(),c=Math.abs(1-o*o),f,u,p,m;if(c>0)if(f=o*A-a,u=o*a-A,m=r*c,f>=0)if(u>=-m)if(u<=m){let x=1/c;f*=x,u*=x,p=f*(f+o*u+2*a)+u*(o*f+u+2*A)+l}else u=r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*A)+l;else u=-r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*A)+l;else u<=-m?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-A),r),p=-f*f+u*(u+2*A)+l):u<=m?(f=0,u=Math.min(Math.max(-r,-A),r),p=u*(u+2*A)+l):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-A),r),p=-f*f+u*(u+2*A)+l);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*A)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(tl).addScaledVector(go,u),p}intersectSphere(t,e){if(t.radius<0)return null;pi.subVectors(t.center,this.origin);let n=pi.dot(this.direction),s=pi.dot(pi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,A=n+o;return A<0?null:a<0?this.at(A,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,A,l=1/this.direction.x,c=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),c>=0?(r=(t.min.y-u.y)*c,o=(t.max.y-u.y)*c):(r=(t.max.y-u.y)*c,o=(t.min.y-u.y)*c),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,A=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,A=(t.min.z-u.z)*f),n>A||a>s)||((a>n||n!==n)&&(n=a),(A<s||s!==s)&&(s=A),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,pi)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,A=a.x,l=a.y,c=a.z,f=t.x-o.x,u=t.y-o.y,p=t.z-o.z,m=e.x-o.x,x=e.y-o.y,h=e.z-o.z,d=n.x-o.x,_=n.y-o.y,b=n.z-o.z,C=Math.abs(A),v=Math.abs(l),M=Math.abs(c),g,w,S,y,B,R,P,U,F,K,Q,Y;if(C>=v&&C>=M?(S=A,R=f,F=m,Y=d,A>=0?(g=l,w=c,y=u,B=p,P=x,U=h,K=_,Q=b):(g=c,w=l,y=p,B=u,P=h,U=x,K=b,Q=_)):v>=M?(S=l,R=u,F=x,Y=_,l>=0?(g=c,w=A,y=p,B=f,P=h,U=m,K=b,Q=d):(g=A,w=c,y=f,B=p,P=m,U=h,K=d,Q=b)):(S=c,R=p,F=h,Y=b,c>=0?(g=A,w=l,y=f,B=u,P=m,U=x,K=d,Q=_):(g=l,w=A,y=u,B=f,P=x,U=m,K=_,Q=d)),S===0)return null;let H=g/S,z=w/S,L=1/S,et=y-H*R,nt=B-z*R,k=P-H*F,j=U-z*F,gt=K-H*Y,$=Q-z*Y,tt=gt*j-$*k,Et=et*$-nt*gt,pt=k*nt-j*et;if(s){if(tt<0||Et<0||pt<0)return null}else if((tt<0||Et<0||pt<0)&&(tt>0||Et>0||pt>0))return null;let G=tt+Et+pt;if(G===0)return null;let Z=L*(tt*R+Et*F+pt*Y);return(G>0?Z<0:Z>0)?null:this.at(Z/G,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},je=class extends Hn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.combine=vl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Nc=new oe,Yi=new Zi,wo=new ei,Qc=new X,Mo=new X,_o=new X,vo=new X,Oc=new X,Gc=new X,kc=new X,yo=new Ft,Eo=new Ft,So=new Ft,el=new ge,Co=new ge,Hc=new X,Bo=new X,ue=class extends Ie{constructor(t=new be,e=new je){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let A=this.morphTargetInfluences;if(o&&A){Co.setScalar(0);for(let l=0,c=o.length;l<c;l++){let f=A[l];f!==0&&(el.fromBufferAttribute(o[l],e),a?Co.addScaledVector(el,f):Co.addScaledVector(el.sub(n),f))}n.add(Co)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),wo.copy(n.boundingSphere),wo.applyMatrix4(r),Yi.copy(t.ray).recast(t.near),!(wo.containsPoint(Yi.origin)===!1&&(Yi.intersectSphere(wo,Qc)===null||Yi.origin.distanceToSquared(Qc)>(t.far-t.near)**2))&&(Nc.copy(r).invert(),Yi.copy(t.ray).applyMatrix4(Nc),!(n.boundingBox!==null&&Yi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Yi)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,A=r.attributes.position,l=r.attributes.uv,c=r.attributes.uv1,f=r.attributes.normal,u=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=u.length;m<x;m++){let h=u[m],d=o[h.materialIndex],_=Math.max(h.start,p.start),b=Math.min(a.count,Math.min(h.start+h.count,p.start+p.count));for(let C=_,v=b;C<v;C+=3){let M=a.getX(C),g=a.getX(C+1),w=a.getX(C+2);s=bo(this,d,t,n,l,c,f,M,g,w),s&&(s.faceIndex=Math.floor(C/3),s.face.materialIndex=h.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let h=m,d=x;h<d;h+=3){let _=a.getX(h),b=a.getX(h+1),C=a.getX(h+2);s=bo(this,o,t,n,l,c,f,_,b,C),s&&(s.faceIndex=Math.floor(h/3),e.push(s))}}else if(A!==void 0)if(Array.isArray(o))for(let m=0,x=u.length;m<x;m++){let h=u[m],d=o[h.materialIndex],_=Math.max(h.start,p.start),b=Math.min(A.count,Math.min(h.start+h.count,p.start+p.count));for(let C=_,v=b;C<v;C+=3){let M=C,g=C+1,w=C+2;s=bo(this,d,t,n,l,c,f,M,g,w),s&&(s.faceIndex=Math.floor(C/3),s.face.materialIndex=h.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),x=Math.min(A.count,p.start+p.count);for(let h=m,d=x;h<d;h+=3){let _=h,b=h+1,C=h+2;s=bo(this,o,t,n,l,c,f,_,b,C),s&&(s.faceIndex=Math.floor(h/3),e.push(s))}}}};function Wf(i,t,e,n,s,r,o,a){let A;if(t.side===We?A=n.intersectTriangle(o,r,s,!0,a):A=n.intersectTriangle(s,r,o,t.side===ii,a),A===null)return null;Bo.copy(a),Bo.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Bo);return l<e.near||l>e.far?null:{distance:l,point:Bo.clone(),object:i}}function bo(i,t,e,n,s,r,o,a,A,l){i.getVertexAttribute("position",a,Mo),i.getVertexAttribute("position",A,_o),i.getVertexAttribute("position",l,vo);let c=Wf(i,t,e,n,Mo,_o,vo,Hc);if(c){let f=new X;ur.getBarycoord(Hc,Mo,_o,vo,f),s&&(i.getVertexAttribute("uv",a,yo),i.getVertexAttribute("uv",A,Eo),i.getVertexAttribute("uv",l,So),c.uv=new Ft().addScaledVector(yo,f.x).addScaledVector(Eo,f.y).addScaledVector(So,f.z)),r&&(i.getVertexAttribute("uv1",a,yo),i.getVertexAttribute("uv1",A,Eo),i.getVertexAttribute("uv1",l,So),c.uv1=new Ft().addScaledVector(yo,f.x).addScaledVector(Eo,f.y).addScaledVector(So,f.z)),o&&(i.getVertexAttribute("normal",a,Oc),i.getVertexAttribute("normal",A,Gc),i.getVertexAttribute("normal",l,kc),c.normal=new X().addScaledVector(Oc,f.x).addScaledVector(Gc,f.y).addScaledVector(kc,f.z),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let u={a,b:A,c:l,normal:new X,materialIndex:0};ur.getNormal(Mo,_o,vo,u.normal),c.face=u,c.barycoord=f}return c}var fr=class extends pn{constructor(t=null,e=1,n=1,s,r,o,a,A,l=Re,c=Re,f,u){super(null,o,a,A,l,c,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ni=class extends Le{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ws=new oe,zc=new oe,To=[],Vc=new ti,Yf=new oe,nr=new ue,ir=new ei,Ee=class extends ue{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ni(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Yf)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ti),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ws),Vc.copy(t.boundingBox).applyMatrix4(ws),this.boundingBox.union(Vc)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ei),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ws),ir.copy(t.boundingSphere).applyMatrix4(ws),this.boundingSphere.union(ir)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(nr.geometry=this.geometry,nr.material=this.material,nr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ir.copy(this.boundingSphere),ir.applyMatrix4(n),t.ray.intersectsSphere(ir)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ws),zc.multiplyMatrices(n,ws),nr.matrixWorld=zc,nr.raycast(t,To);for(let o=0,a=To.length;o<a;o++){let A=To[o];A.instanceId=r,A.object=this,e.push(A)}To.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ni(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new fr(new Float32Array(s*this.count),s,this.count,Da,gn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,A=s*t;return r[A]=a,r.set(n,A+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ji=new ei,Jf=new Ft(.5,.5),Io=new X,Di=class{constructor(t=new un,e=new un,n=new un,s=new un,r=new un,o=new un){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=In,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],A=r[2],l=r[3],c=r[4],f=r[5],u=r[6],p=r[7],m=r[8],x=r[9],h=r[10],d=r[11],_=r[12],b=r[13],C=r[14],v=r[15];if(s[0].setComponents(l-o,p-c,d-m,v-_).normalize(),s[1].setComponents(l+o,p+c,d+m,v+_).normalize(),s[2].setComponents(l+a,p+f,d+x,v+b).normalize(),s[3].setComponents(l-a,p-f,d-x,v-b).normalize(),n)s[4].setComponents(A,u,h,C).normalize(),s[5].setComponents(l-A,p-u,d-h,v-C).normalize();else if(s[4].setComponents(l-A,p-u,d-h,v-C).normalize(),e===In)s[5].setComponents(l+A,p+u,d+h,v+C).normalize();else if(e===Ss)s[5].setComponents(A,u,h,C).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ji.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ji.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ji)}intersectsSprite(t){Ji.center.set(0,0,0);let e=Jf.distanceTo(t.center);return Ji.radius=.7071067811865476+e,Ji.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ji)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Io.x=s.normal.x>0?t.max.x:t.min.x,Io.y=s.normal.y>0?t.max.y:t.min.y,Io.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Io)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Wc=new oe,ea=class i{constructor(){this.coordinateSystem=In,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Wc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Di),n[s].setFromProjectionMatrix(Wc,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Di),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Is=class extends Hn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new bt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},na=new X,ia=new X,Yc=new oe,sr=new Zi,Do=new ei,nl=new X,Jc=new X,sa=class extends Ie{constructor(t=new be,e=new Is){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)na.fromBufferAttribute(e,s-1),ia.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=na.distanceTo(ia);t.setAttribute("lineDistance",new pe(n,1))}else qt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Do.copy(n.boundingSphere),Do.applyMatrix4(s),Do.radius+=r,t.ray.intersectsSphere(Do)===!1)return;Yc.copy(s).invert(),sr.copy(t.ray).applyMatrix4(Yc);let a=r/s.getMaxScaleOnAxis(),A=a*a,l=this.isLineSegments?2:1,c=n.index,u=n.attributes.position;if(c!==null){let p=Math.max(0,o.start),m=Math.min(c.count,o.start+o.count);for(let x=p,h=m-1;x<h;x+=l){let d=c.getX(x),_=c.getX(x+1),b=Ro(this,t,sr,A,d,_,x);b&&e.push(b)}if(this.isLineLoop){let x=c.getX(m-1),h=c.getX(p),d=Ro(this,t,sr,A,x,h,m-1);d&&e.push(d)}}else{let p=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let x=p,h=m-1;x<h;x+=l){let d=Ro(this,t,sr,A,x,x+1,x);d&&e.push(d)}if(this.isLineLoop){let x=Ro(this,t,sr,A,m-1,p,m-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ro(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(na.fromBufferAttribute(a,s),ia.fromBufferAttribute(a,r),e.distanceSqToSegment(na,ia,nl,Jc)>n)return;nl.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(nl);if(!(l<t.near||l>t.far))return{distance:l,point:Jc.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Kc=new X,Xc=new X,dr=class extends sa{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Kc.fromBufferAttribute(e,s),Xc.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Kc.distanceTo(Xc);t.setAttribute("lineDistance",new pe(n,1))}else qt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ra=class extends Hn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new bt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},qc=new oe,hl=new Zi,Po=new ei,Uo=new X,pr=class extends Ie{constructor(t=new be,e=new ra){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Po.copy(n.boundingSphere),Po.applyMatrix4(s),Po.radius+=r,t.ray.intersectsSphere(Po)===!1)return;qc.copy(s).invert(),hl.copy(t.ray).applyMatrix4(qc);let a=r/s.getMaxScaleOnAxis(),A=a*a,l=n.index,f=n.attributes.position;if(l!==null){let u=Math.max(0,o.start),p=Math.min(l.count,o.start+o.count);for(let m=u,x=p;m<x;m++){let h=l.getX(m);Uo.fromBufferAttribute(f,h),Zc(Uo,h,A,s,t,e,this)}}else{let u=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let m=u,x=p;m<x;m++)Uo.fromBufferAttribute(f,m),Zc(Uo,m,A,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Zc(i,t,e,n,s,r,o){let a=hl.distanceSqToPoint(i);if(a<e){let A=new X;hl.closestPointToPoint(i,A),A.applyMatrix4(n);let l=s.ray.origin.distanceTo(A);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:A,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var mr=class extends pn{constructor(t=[],e=_i,n,s,r,o,a,A,l,c){super(t,e,n,s,r,o,a,A,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ri=class extends pn{constructor(t,e,n,s,r,o,a,A,l){super(t,e,n,s,r,o,a,A,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var gi=class extends pn{constructor(t,e,n=zn,s,r,o,a=Re,A=Re,l,c=Zn,f=1){if(c!==Zn&&c!==ri)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,o,a,A,c,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Bs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},gr=class extends gi{constructor(t,e=zn,n=_i,s,r,o=Re,a=Re,A,l=Zn){let c={width:t,height:t,depth:1},f=[c,c,c,c,c,c];super(t,t,e,n,s,r,o,a,A,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},xr=class extends pn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},He=class i extends be{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let A=[],l=[],c=[],f=[],u=0,p=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(A),this.setAttribute("position",new pe(l,3)),this.setAttribute("normal",new pe(c,3)),this.setAttribute("uv",new pe(f,2));function m(x,h,d,_,b,C,v,M,g,w,S){let y=C/g,B=v/w,R=C/2,P=v/2,U=M/2,F=g+1,K=w+1,Q=0,Y=0,H=new X;for(let z=0;z<K;z++){let L=z*B-P;for(let et=0;et<F;et++){let nt=et*y-R;H[x]=nt*_,H[h]=L*b,H[d]=U,l.push(H.x,H.y,H.z),H[x]=0,H[h]=0,H[d]=M>0?1:-1,c.push(H.x,H.y,H.z),f.push(et/g),f.push(1-z/w),Q+=1}}for(let z=0;z<w;z++)for(let L=0;L<g;L++){let et=u+L+F*z,nt=u+L+F*(z+1),k=u+(L+1)+F*(z+1),j=u+(L+1)+F*z;A.push(et,nt,j),A.push(nt,k,j),Y+=6}a.addGroup(p,Y,S),p+=Y,u+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ji=class i extends be{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],A=[],l=[],c=e/2,f=Math.PI/2*t,u=e,p=2*f+u,m=n*2+r,x=s+1,h=new X,d=new X;for(let _=0;_<=m;_++){let b=0,C=0,v=0,M=0;if(_<=n){let S=_/n,y=S*Math.PI/2;C=-c-t*Math.cos(y),v=t*Math.sin(y),M=-t*Math.cos(y),b=S*f}else if(_<=n+r){let S=(_-n)/r;C=-c+S*e,v=t,M=0,b=f+S*u}else{let S=(_-n-r)/n,y=S*Math.PI/2;C=c+t*Math.sin(y),v=t*Math.cos(y),M=t*Math.sin(y),b=f+u+S*f}let g=Math.max(0,Math.min(1,b/p)),w=0;_===0?w=-.5/s:_===m&&(w=.5/s);for(let S=0;S<=s;S++){let y=S/s,B=y*Math.PI*2,R=Math.sin(B),P=Math.cos(B);d.x=-v*P,d.y=C,d.z=v*R,a.push(d.x,d.y,d.z),h.set(-v*P,M,v*R),h.normalize(),A.push(h.x,h.y,h.z),l.push(y+w,g)}if(_>0){let S=(_-1)*x;for(let y=0;y<s;y++){let B=S+y,R=S+y+1,P=_*x+y,U=_*x+y+1;o.push(B,R,P),o.push(R,U,P)}}}this.setIndex(o),this.setAttribute("position",new pe(a,3)),this.setAttribute("normal",new pe(A,3)),this.setAttribute("uv",new pe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},$i=class i extends be{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],A=[],l=new X,c=new Ft;o.push(0,0,0),a.push(0,0,1),A.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let p=n+f/e*s;l.x=t*Math.cos(p),l.y=t*Math.sin(p),o.push(l.x,l.y,l.z),a.push(0,0,1),c.x=(o[u]/t+1)/2,c.y=(o[u+1]/t+1)/2,A.push(c.x,c.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new pe(o,3)),this.setAttribute("normal",new pe(a,3)),this.setAttribute("uv",new pe(A,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Pe=class i extends be{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,A=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:A};let l=this;s=Math.floor(s),r=Math.floor(r);let c=[],f=[],u=[],p=[],m=0,x=[],h=n/2,d=0;_(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(c),this.setAttribute("position",new pe(f,3)),this.setAttribute("normal",new pe(u,3)),this.setAttribute("uv",new pe(p,2));function _(){let C=new X,v=new X,M=0,g=(e-t)/n;for(let w=0;w<=r;w++){let S=[],y=w/r,B=y*(e-t)+t;for(let R=0;R<=s;R++){let P=R/s,U=P*A+a,F=Math.sin(U),K=Math.cos(U);v.x=B*F,v.y=-y*n+h,v.z=B*K,f.push(v.x,v.y,v.z),C.set(F,g,K).normalize(),u.push(C.x,C.y,C.z),p.push(P,1-y),S.push(m++)}x.push(S)}for(let w=0;w<s;w++)for(let S=0;S<r;S++){let y=x[S][w],B=x[S+1][w],R=x[S+1][w+1],P=x[S][w+1];(t>0||S!==0)&&(c.push(y,B,P),M+=3),(e>0||S!==r-1)&&(c.push(B,R,P),M+=3)}l.addGroup(d,M,0),d+=M}function b(C){let v=m,M=new Ft,g=new X,w=0,S=C===!0?t:e,y=C===!0?1:-1;for(let R=1;R<=s;R++)f.push(0,h*y,0),u.push(0,y,0),p.push(.5,.5),m++;let B=m;for(let R=0;R<=s;R++){let U=R/s*A+a,F=Math.cos(U),K=Math.sin(U);g.x=S*K,g.y=h*y,g.z=S*F,f.push(g.x,g.y,g.z),u.push(0,y,0),M.x=F*.5+.5,M.y=K*.5*y+.5,p.push(M.x,M.y),m++}for(let R=0;R<s;R++){let P=v+R,U=B+R;C===!0?c.push(U,U+1,P):c.push(U+1,U,P),w+=3}l.addGroup(d,w,C===!0?1:2),d+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},wr=class i extends Pe{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Rn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){qt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,A=r-1,l;for(;a<=A;)if(s=Math.floor(a+(A-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)A=s-1;else{A=s;break}if(s=A,n[s]===o)return s/(r-1);let c=n[s],u=n[s+1]-c,p=(o-c)/u;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),A=e||(o.isVector2?new Ft:new X);return A.copy(a).sub(o).normalize(),A}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new X,s=[],r=[],o=[],a=new X,A=new oe;for(let p=0;p<=t;p++){let m=p/t;s[p]=this.getTangentAt(m,new X)}r[0]=new X,o[0]=new X;let l=Number.MAX_VALUE,c=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);c<=l&&(l=c,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),u<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Ae(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(A.makeRotationAxis(a,m))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(Ae(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let m=1;m<=t;m++)r[m].applyMatrix4(A.makeRotationAxis(s[m],p*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Mr=class extends Rn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,A=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=A}getPoint(t,e=new Ft){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,A=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let c=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=A-this.aX,p=l-this.aY;A=u*c-p*f+this.aX,l=u*f+p*c+this.aY}return n.set(A,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},oa=class extends Mr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Ql(){let i=0,t=0,e=0,n=0;function s(r,o,a,A){i=r,t=a,e=-3*r+3*o-2*a-A,n=2*r-2*o+a+A}return{initCatmullRom:function(r,o,a,A,l){s(o,a,l*(a-r),l*(A-o))},initNonuniformCatmullRom:function(r,o,a,A,l,c,f){let u=(o-r)/l-(a-r)/(l+c)+(a-o)/c,p=(a-o)/c-(A-o)/(c+f)+(A-a)/f;u*=c,p*=c,s(o,a,u,p)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var jc=new X,$c=new X,il=new Ql,sl=new Ql,rl=new Ql,Ds=class extends Rn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new X){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),A=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:A===0&&a===r-1&&(a=r-2,A=1);let l,c;this.closed||a>0?l=s[(a-1)%r]:($c.subVectors(s[0],s[1]).add(s[0]),l=$c);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?c=s[(a+2)%r]:(jc.subVectors(s[r-1],s[r-2]).add(s[r-1]),c=jc),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(f),p),x=Math.pow(f.distanceToSquared(u),p),h=Math.pow(u.distanceToSquared(c),p);x<1e-4&&(x=1),m<1e-4&&(m=x),h<1e-4&&(h=x),il.initNonuniformCatmullRom(l.x,f.x,u.x,c.x,m,x,h),sl.initNonuniformCatmullRom(l.y,f.y,u.y,c.y,m,x,h),rl.initNonuniformCatmullRom(l.z,f.z,u.z,c.z,m,x,h)}else this.curveType==="catmullrom"&&(il.initCatmullRom(l.x,f.x,u.x,c.x,this.tension),sl.initCatmullRom(l.y,f.y,u.y,c.y,this.tension),rl.initCatmullRom(l.z,f.z,u.z,c.z,this.tension));return n.set(il.calc(A),sl.calc(A),rl.calc(A)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new X().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function th(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,A=i*a;return(2*e-2*n+r+o)*A+(-3*e+3*n-2*r-o)*a+r*i+e}function Kf(i,t){let e=1-i;return e*e*t}function Xf(i,t){return 2*(1-i)*i*t}function qf(i,t){return i*i*t}function rr(i,t,e,n){return Kf(i,t)+Xf(i,e)+qf(i,n)}function Zf(i,t){let e=1-i;return e*e*e*t}function jf(i,t){let e=1-i;return 3*e*e*i*t}function $f(i,t){return 3*(1-i)*i*i*t}function td(i,t){return i*i*i*t}function or(i,t,e,n,s){return Zf(i,t)+jf(i,e)+$f(i,n)+td(i,s)}var aa=class extends Rn{constructor(t=new Ft,e=new Ft,n=new Ft,s=new Ft){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Ft){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(or(t,s.x,r.x,o.x,a.x),or(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Aa=class extends Rn{constructor(t=new X,e=new X,n=new X,s=new X){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new X){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(or(t,s.x,r.x,o.x,a.x),or(t,s.y,r.y,o.y,a.y),or(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},la=class extends Rn{constructor(t=new Ft,e=new Ft){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ft){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ft){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ca=class extends Rn{constructor(t=new X,e=new X){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new X){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new X){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ha=class extends Rn{constructor(t=new Ft,e=new Ft,n=new Ft){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Ft){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(rr(t,s.x,r.x,o.x),rr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_r=class extends Rn{constructor(t=new X,e=new X,n=new X){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new X){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(rr(t,s.x,r.x,o.x),rr(t,s.y,r.y,o.y),rr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ua=class extends Rn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ft){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,A=s[o===0?o:o-1],l=s[o],c=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(th(a,A.x,l.x,c.x,f.x),th(a,A.y,l.y,c.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Ft().fromArray(s))}return this}},ed=Object.freeze({__proto__:null,ArcCurve:oa,CatmullRomCurve3:Ds,CubicBezierCurve:aa,CubicBezierCurve3:Aa,EllipseCurve:Mr,LineCurve:la,LineCurve3:ca,QuadraticBezierCurve:ha,QuadraticBezierCurve3:_r,SplineCurve:ua});var $e=class i extends be{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),A=Math.floor(s),l=a+1,c=A+1,f=t/a,u=e/A,p=[],m=[],x=[],h=[];for(let d=0;d<c;d++){let _=d*u-o;for(let b=0;b<l;b++){let C=b*f-r;m.push(C,-_,0),x.push(0,0,1),h.push(b/a),h.push(1-d/A)}}for(let d=0;d<A;d++)for(let _=0;_<a;_++){let b=_+l*d,C=_+l*(d+1),v=_+1+l*(d+1),M=_+1+l*d;p.push(b,C,M),p.push(C,v,M)}this.setIndex(p),this.setAttribute("position",new pe(m,3)),this.setAttribute("normal",new pe(x,3)),this.setAttribute("uv",new pe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var mn=class i extends be{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let A=Math.min(o+a,Math.PI),l=0,c=[],f=new X,u=new X,p=[],m=[],x=[],h=[];for(let d=0;d<=n;d++){let _=[],b=d/n,C=o+b*a,v=t*Math.cos(C),M=Math.sqrt(t*t-v*v),g=0;d===0&&o===0?g=.5/e:d===n&&A===Math.PI&&(g=-.5/e);for(let w=0;w<=e;w++){let S=w/e,y=s+S*r;f.x=-M*Math.cos(y),f.y=v,f.z=M*Math.sin(y),m.push(f.x,f.y,f.z),u.copy(f).normalize(),x.push(u.x,u.y,u.z),h.push(S+g,1-b),_.push(l++)}c.push(_)}for(let d=0;d<n;d++)for(let _=0;_<e;_++){let b=c[d][_+1],C=c[d][_],v=c[d+1][_],M=c[d+1][_+1];(d!==0||o>0)&&p.push(b,C,M),(d!==n-1||A<Math.PI)&&p.push(C,v,M)}this.setIndex(p),this.setAttribute("position",new pe(m,3)),this.setAttribute("normal",new pe(x,3)),this.setAttribute("uv",new pe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var xi=class i extends be{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let A=[],l=[],c=[],f=[],u=new X,p=new X,m=new X;for(let x=0;x<=n;x++){let h=o+x/n*a;for(let d=0;d<=s;d++){let _=d/s*r;p.x=(t+e*Math.cos(h))*Math.cos(_),p.y=(t+e*Math.cos(h))*Math.sin(_),p.z=e*Math.sin(h),l.push(p.x,p.y,p.z),u.x=t*Math.cos(_),u.y=t*Math.sin(_),m.subVectors(p,u).normalize(),c.push(m.x,m.y,m.z),f.push(d/s),f.push(x/n)}}for(let x=1;x<=n;x++)for(let h=1;h<=s;h++){let d=(s+1)*x+h-1,_=(s+1)*(x-1)+h-1,b=(s+1)*(x-1)+h,C=(s+1)*x+h;A.push(d,_,C),A.push(_,b,C)}this.setIndex(A),this.setAttribute("position",new pe(l,3)),this.setAttribute("normal",new pe(c,3)),this.setAttribute("uv",new pe(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var vr=class i extends be{constructor(t=new _r(new X(-1,-1,0),new X(-1,1,0),new X(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new X,A=new X,l=new Ft,c=new X,f=[],u=[],p=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new pe(f,3)),this.setAttribute("normal",new pe(u,3)),this.setAttribute("uv",new pe(p,2));function x(){for(let b=0;b<e;b++)h(b);h(r===!1?e:0),_(),d()}function h(b){c=t.getPointAt(b/e,c);let C=o.normals[b],v=o.binormals[b];for(let M=0;M<=s;M++){let g=M/s*Math.PI*2,w=Math.sin(g),S=-Math.cos(g);A.x=S*C.x+w*v.x,A.y=S*C.y+w*v.y,A.z=S*C.z+w*v.z,A.normalize(),u.push(A.x,A.y,A.z),a.x=c.x+n*A.x,a.y=c.y+n*A.y,a.z=c.z+n*A.z,f.push(a.x,a.y,a.z)}}function d(){for(let b=1;b<=e;b++)for(let C=1;C<=s;C++){let v=(s+1)*(b-1)+(C-1),M=(s+1)*b+(C-1),g=(s+1)*b+C,w=(s+1)*(b-1)+C;m.push(v,M,w),m.push(M,g,w)}}function _(){for(let b=0;b<=e;b++)for(let C=0;C<=s;C++)l.x=b/e,l.y=C/s,p.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new ed[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var yr=class extends Hn{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new bt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function os(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(eh(s))s.isRenderTargetTexture?(qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(eh(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function ln(i){let t={};for(let e=0;e<i.length;e++){let n=os(i[e]);for(let s in n)t[s]=n[s]}return t}function eh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function nd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ol(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:he.workingColorSpace}var yi={clone:os,merge:ln},id=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,sd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,me=class extends Hn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=id,this.fragmentShader=sd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=os(t.uniforms),this.uniformsGroups=nd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new bt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ft().fromArray(s.value);break;case"v3":this.uniforms[n].value=new X().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ge().fromArray(s.value);break;case"m3":this.uniforms[n].value=new se().fromArray(s.value);break;case"m4":this.uniforms[n].value=new oe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Rs=class extends me{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},An=class extends Hn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hA,this.normalScale=new Ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Er=class extends An{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ft(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new bt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new bt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new bt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return Ae(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Dn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Dn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var fa=class extends Hn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Uh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},da=class extends Hn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ms(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Fo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Pi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let A=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===A)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},pa=class extends Pi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Al,endingEnd:Al}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],A=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ll:r=t,a=2*e-n;break;case cl:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(A===void 0)switch(this.getSettings_().endingEnd){case ll:o=t,A=2*n-e;break;case cl:o=1,A=n+s[1]-s[0];break;default:o=t-1,A=e}let l=(n-e)*.5,c=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(A-n),this._offsetPrev=r*c,this._offsetNext=o*c}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,A=t*a,l=A-a,c=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,p=this._weightNext,m=(n-e)/(s-e),x=m*m,h=x*m,d=-u*h+2*u*x-u*m,_=(1+u)*h+(-1.5-2*u)*x+(-.5+u)*m+1,b=(-1-p)*h+(1.5+p)*x+.5*m,C=p*h-p*x;for(let v=0;v!==a;++v)r[v]=d*o[c+v]+_*o[l+v]+b*o[A+v]+C*o[f+v];return r}},ma=class extends Pi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,A=t*a,l=A-a,c=(n-e)/(s-e),f=1-c;for(let u=0;u!==a;++u)r[u]=o[l+u]*f+o[A+u]*c;return r}},ga=class extends Pi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},xa=class extends Pi{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,A=t*a,l=A-a,c=this.inTangents,f=this.outTangents;if(!c||!f){let m=(n-e)/(s-e),x=1-m;for(let h=0;h!==a;++h)r[h]=o[l+h]*x+o[A+h]*m;return r}let u=a*2,p=t-1;for(let m=0;m!==a;++m){let x=o[l+m],h=o[A+m],d=p*u+m*2,_=f[d],b=f[d+1],C=t*u+m*2,v=c[C],M=c[C+1],g=od(n,e,_,v,s);r[m]=Kh(g,x,b,M,h)}return r}};function Kh(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function rd(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function od(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Kh(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let A=rd(r,t,e,n,s);if(Math.abs(A)<1e-10)break;r=Math.max(0,Math.min(1,r-a/A))}return r}var yn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ms(e,this.TimeBufferType),this.values=Ms(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ms(t.times,Array),values:Ms(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Fo(t.settings)&&(n.settings={inTangents:Ms(t.settings.inTangents,Array),outTangents:Ms(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ga(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ma(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new pa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new xa(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ar:e=this.InterpolantFactoryMethodDiscrete;break;case qo:e=this.InterpolantFactoryMethodLinear;break;case Oo:e=this.InterpolantFactoryMethodSmooth;break;case al:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return qt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ar;case this.InterpolantFactoryMethodLinear:return qo;case this.InterpolantFactoryMethodSmooth:return Oo;case this.InterpolantFactoryMethodBezier:return al}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Fo(this.settings)&&(nh(this.settings.inTangents,t),nh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Fo(this.settings)&&(ih(this.settings.inTangents,t),ih(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(jt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(jt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let A=n[a];if(typeof A=="number"&&isNaN(A)){jt("KeyframeTrack: Time is not a valid number.",this,a,A),t=!1;break}if(o!==null&&o>A){jt("KeyframeTrack: Out of order keys.",this,a,A,o),t=!1;break}o=A}if(s!==void 0&&Ef(s))for(let a=0,A=s.length;a!==A;++a){let l=s[a];if(isNaN(l)){jt("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Oo,r=t.length-1,o=1;for(let a=1;a<r;++a){let A=!1,l=t[a],c=t[a+1];if(l!==c&&(a!==1||l!==t[0]))if(s)A=!0;else{let f=a*n,u=f-n,p=f+n;for(let m=0;m!==n;++m){let x=e[f+m];if(x!==e[u+m]||x!==e[p+m]){A=!0;break}}}if(A){if(a!==o){t[o]=t[a];let f=a*n,u=o*n;for(let p=0;p!==n;++p)e[u+p]=e[f+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,A=o*n,l=0;l!==n;++l)e[A+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Fo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function nh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function ih(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}yn.prototype.ValueTypeName="";yn.prototype.TimeBufferType=Float32Array;yn.prototype.ValueBufferType=Float32Array;yn.prototype.DefaultInterpolation=qo;var Ui=class extends yn{constructor(t,e,n){super(t,e,n)}};Ui.prototype.ValueTypeName="bool";Ui.prototype.ValueBufferType=Array;Ui.prototype.DefaultInterpolation=ar;Ui.prototype.InterpolantFactoryMethodLinear=void 0;Ui.prototype.InterpolantFactoryMethodSmooth=void 0;var wa=class extends yn{constructor(t,e,n,s){super(t,e,n,s)}};wa.prototype.ValueTypeName="color";var Ma=class extends yn{constructor(t,e,n,s){super(t,e,n,s)}};Ma.prototype.ValueTypeName="number";var _a=class extends Pi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,A=(n-e)/(s-e),l=t*a;for(let c=l+a;l!==c;l+=4)Ne.slerpFlat(r,0,o,l-a,o,l,A);return r}},Sr=class extends yn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new _a(this.times,this.values,this.getValueSize(),t)}};Sr.prototype.ValueTypeName="quaternion";Sr.prototype.InterpolantFactoryMethodSmooth=void 0;var Fi=class extends yn{constructor(t,e,n){super(t,e,n)}};Fi.prototype.ValueTypeName="string";Fi.prototype.ValueBufferType=Array;Fi.prototype.DefaultInterpolation=ar;Fi.prototype.InterpolantFactoryMethodLinear=void 0;Fi.prototype.InterpolantFactoryMethodSmooth=void 0;var va=class extends yn{constructor(t,e,n,s){super(t,e,n,s)}};va.prototype.ValueTypeName="vector";var ya=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,A,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(c){a++,r===!1&&s.onStart!==void 0&&s.onStart(c,o,a),r=!0},this.itemEnd=function(c){o++,s.onProgress!==void 0&&s.onProgress(c,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),A?A(c):c},this.setURLModifier=function(c){return A=c,this},this.addHandler=function(c,f){return l.push(c,f),this},this.removeHandler=function(c){let f=l.indexOf(c);return f!==-1&&l.splice(f,2),this},this.getHandler=function(c){for(let f=0,u=l.length;f<u;f+=2){let p=l[f],m=l[f+1];if(p.global&&(p.lastIndex=0),p.test(c))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Xh=new ya,Ea=class{constructor(t){this.manager=t!==void 0?t:Xh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ea.DEFAULT_MATERIAL_NAME="__DEFAULT";var Cr=class extends Ie{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new bt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var ol=new oe,sh=new X,rh=new X,Br=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ft(512,512),this.mapType=xn,this.map=null,this.mapPass=null,this.matrix=new oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Di,this._frameExtents=new Ft(1,1),this._viewportCount=1,this._viewports=[new ge(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;sh.setFromMatrixPosition(t.matrixWorld),e.position.copy(sh),rh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(rh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){ol.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(ol,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,A=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===Ss||t.reversedDepth?e.set(.5*o,0,0,.5*o+A,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+A,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),e.multiply(ol)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Lo=new X,No=new Ne,Xn=new X,ts=class extends Ie{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new oe,this.projectionMatrix=new oe,this.projectionMatrixInverse=new oe,this.coordinateSystem=In,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Lo,No,Xn),Xn.x===1&&Xn.y===1&&Xn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Lo,No,Xn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Lo,No,Xn),Xn.x===1&&Xn.y===1&&Xn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Lo,No,Xn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ii=new X,oh=new Ft,ah=new Ft,an=class extends ts{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Zo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(PA*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Zo*2*Math.atan(Math.tan(PA*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ii.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ii.x,Ii.y).multiplyScalar(-t/Ii.z),Ii.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ii.x,Ii.y).multiplyScalar(-t/Ii.z)}getViewSize(t,e){return this.getViewBounds(t,oh,ah),e.subVectors(ah,oh)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(PA*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let A=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/A,e-=o.offsetY*n/l,s*=o.width/A,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ul=class extends Br{constructor(){super(new an(90,1,.5,500)),this.isPointLightShadow=!0}},Pn=class extends Cr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new ul}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},wi=class extends ts{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,A=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=c*this.view.offsetY,A=a-c*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,A,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},fl=class extends Br{constructor(){super(new wi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ze=class extends Cr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ie.DEFAULT_UP),this.updateMatrix(),this.target=new Ie,this.shadow=new fl}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var _s=-90,vs=1,Ps=class extends Ie{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new an(_s,vs,t,e);s.layers=this.layers,this.add(s);let r=new an(_s,vs,t,e);r.layers=this.layers,this.add(r);let o=new an(_s,vs,t,e);o.layers=this.layers,this.add(o);let a=new an(_s,vs,t,e);a.layers=this.layers,this.add(a);let A=new an(_s,vs,t,e);A.layers=this.layers,this.add(A);let l=new an(_s,vs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,A]=e;for(let l of e)this.remove(l);if(t===In)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),A.up.set(0,1,0),A.lookAt(0,0,-1);else if(t===Ss)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),A.up.set(0,-1,0),A.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,A,l,c]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;t.isWebGLRenderer===!0?h=t.state.buffers.depth.getReversed():h=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),h&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),h&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),h&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),h&&t.autoClear===!1&&t.clearDepth(),t.render(e,A),t.setRenderTarget(n,4,s),h&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),h&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(f,u,p),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Sa=class extends an{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},br=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=ad.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function ad(){this._document.hidden===!1&&this.reset()}var Gl="\\[\\]\\.:\\/",Ad=new RegExp("["+Gl+"]","g"),kl="[^"+Gl+"]",ld="[^"+Gl.replace("\\.","")+"]",cd=/((?:WC+[\/:])*)/.source.replace("WC",kl),hd=/(WCOD+)?/.source.replace("WCOD",ld),ud=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",kl),fd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",kl),dd=new RegExp("^"+cd+hd+ud+fd+"$"),pd=["material","materials","bones","map"],Qo=["__proto__","constructor","prototype"],dl=class{constructor(t,e,n){let s=n||Be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Be=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ad,"")}static parseTrackName(t){let e=dd.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);pd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let A=n(a.children);if(A)return A}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){qt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Qo.includes(n)||Qo.includes(e.objectIndex)||Qo.includes(s)||Qo.includes(r)){jt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){jt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){jt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===l){l=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){jt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){jt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){jt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;jt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let A=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){jt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}A=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(A=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(A=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[A],this.setValue=this.SetterByBindingTypeAndVersioning[A][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Be.Composite=dl;Be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Be.prototype.GetterByBindingType=[Be.prototype._getValue_direct,Be.prototype._getValue_array,Be.prototype._getValue_arrayElement,Be.prototype._getValue_toArray];Be.prototype.SetterByBindingTypeAndVersioning=[[Be.prototype._setValue_direct,Be.prototype._setValue_direct_setNeedsUpdate,Be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_array,Be.prototype._setValue_array_setNeedsUpdate,Be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_arrayElement,Be.prototype._setValue_arrayElement_setNeedsUpdate,Be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_fromArray,Be.prototype._setValue_fromArray_setNeedsUpdate,Be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var V1=new Float32Array(1);var Ah=new oe,es=class{constructor(t,e,n=0,s=1/0){this.ray=new Zi(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new bs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):jt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Ah.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ah),this}intersectObject(t,e=!0,n=[]){return pl(t,this,n,e),n.sort(lh),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)pl(t[s],this,n,e);return n.sort(lh),n}};function lh(i,t){return i.distance-t.distance}function pl(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)pl(r[o],t,e,!0)}}var Jl=class Jl{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Jl.prototype.isMatrix2=!0;var ml=Jl;function Hl(i,t,e,n){let s=md(n);switch(e){case Tl:return i*t;case Da:return i*t/s.components*s.byteLength;case Ra:return i*t/s.components*s.byteLength;case Ni:return i*t*2/s.components*s.byteLength;case Pa:return i*t*2/s.components*s.byteLength;case Il:return i*t*3/s.components*s.byteLength;case Vn:return i*t*4/s.components*s.byteLength;case Ua:return i*t*4/s.components*s.byteLength;case Qr:case Or:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Gr:case kr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case La:case Qa:return Math.max(i,16)*Math.max(t,8)/4;case Fa:case Na:return Math.max(i,8)*Math.max(t,8)/2;case Oa:case Ga:case Ha:case za:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ka:case Hr:case Va:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Wa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ya:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ja:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ka:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Xa:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case qa:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Za:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ja:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case $a:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case tA:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case eA:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case nA:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case iA:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case sA:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case rA:case oA:case aA:return Math.ceil(i/4)*Math.ceil(t/4)*16;case AA:case lA:return Math.ceil(i/4)*Math.ceil(t/4)*8;case zr:case cA:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function md(i){switch(i){case xn:case Sl:return{byteLength:1,components:1};case Ls:case Cl:case Je:return{byteLength:2,components:1};case Ta:case Ia:return{byteLength:2,components:4};case zn:case ba:case gn:return{byteLength:4,components:1};case Bl:case bl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function gu(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Sd(i){let t=new WeakMap;function e(A,l){let c=A.array,f=A.usage,u=c.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,c,f),A.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)m=i.HALF_FLOAT;else if(c instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:A.version,size:u}}function n(A,l,c){let f=l.array,u=l.updateRanges;if(i.bindBuffer(c,A),u.length===0)i.bufferSubData(c,0,f);else{u.sort(s);let p=0;for(let m=1;m<u.length;m++){let x=u[p],h=u[m];h.start<=x.start+x.count+1?x.count=Math.max(x.count,h.start+h.count-x.start):(++p,u[p]=h)}u.length=p+1;for(let m=0,x=u.length;m<x;m++){let h=u[m];i.bufferSubData(c,h.start*f.BYTES_PER_ELEMENT,f,h.start,h.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(A,l){return A.start-l.start}function r(A){return A.isInterleavedBufferAttribute&&(A=A.data),t.get(A)}function o(A){A.isInterleavedBufferAttribute&&(A=A.data);let l=t.get(A);l&&(i.deleteBuffer(l.buffer),t.delete(A))}function a(A,l){if(A.isInterleavedBufferAttribute&&(A=A.data),A.isGLBufferAttribute){let f=t.get(A);(!f||f.version<A.version)&&t.set(A,{buffer:A.buffer,type:A.type,bytesPerElement:A.elementSize,version:A.version});return}let c=t.get(A);if(c===void 0)t.set(A,e(A,l));else if(c.version<A.version){if(c.size!==A.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,A,l),c.version=A.version}}return{get:r,remove:o,update:a}}var Cd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Bd=`#ifdef USE_ALPHAHASH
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
#endif`,bd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Td=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Id=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Dd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Rd=`#ifdef USE_AOMAP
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
#endif`,Pd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ud=`#ifdef USE_BATCHING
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
#endif`,Fd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ld=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Nd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Qd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Od=`#ifdef USE_IRIDESCENCE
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
#endif`,Gd=`#ifdef USE_BUMPMAP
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
#endif`,kd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Hd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Yd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Jd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Kd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Xd=`#define PI 3.141592653589793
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
} // validated`,qd=`vec3 transformedNormal = objectNormal;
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
#endif`,Zd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$d=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,tp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ep="gl_FragColor = linearToOutputTexel( gl_FragColor );",np=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ip=`#ifdef USE_ENVMAP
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
#endif`,sp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,rp=`#ifdef USE_ENVMAP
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
#endif`,op=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ap=`#ifdef USE_ENVMAP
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
#endif`,Ap=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,lp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,cp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,up=`#ifdef USE_GRADIENTMAP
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
}`,fp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,dp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,pp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,mp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,gp=`#ifdef USE_ANISOTROPY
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
#endif`,xp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Mp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_p=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vp=`PhysicalMaterial material;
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
#endif`,yp=`uniform sampler2D dfgLUT;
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
}`,Ep=`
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
#endif`,Sp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Cp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,bp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Tp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ip=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Rp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Pp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Up=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Fp=`#if defined( USE_POINTS_UV )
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
#endif`,Lp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Np=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Qp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Op=`#if defined( USE_MORPHCOLORS )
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
#endif`,Gp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kp=`#ifdef USE_MORPHTARGETS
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
#endif`,Hp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Vp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Wp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Kp=`#ifdef USE_NORMALMAP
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
#endif`,Xp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,qp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Zp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,jp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$p=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,tm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,em=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,nm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,im=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,sm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,rm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,om=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,am=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Am=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,cm=`float getShadowMask() {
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
}`,hm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,um=`#ifdef USE_SKINNING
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
#endif`,fm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,dm=`#ifdef USE_SKINNING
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
#endif`,pm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,mm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,xm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,wm=`#ifdef USE_TRANSMISSION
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
#endif`,Mm=`#ifdef USE_TRANSMISSION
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
#endif`,_m=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ym=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Em=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Sm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Cm=`uniform sampler2D t2D;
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
}`,Bm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bm=`uniform float backgroundBlurriness;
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
}`,Tm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Im=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dm=`#include <common>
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
}`,Rm=`#if DEPTH_PACKING == 3200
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
}`,Pm=`#define DISTANCE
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
}`,Um=`#define DISTANCE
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
}`,Fm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Lm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nm=`uniform float scale;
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
}`,Qm=`uniform vec3 diffuse;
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
}`,Om=`#include <common>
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
}`,Gm=`uniform vec3 diffuse;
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
}`,km=`#define LAMBERT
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
}`,Hm=`#define LAMBERT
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
}`,zm=`#define MATCAP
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
}`,Vm=`#define MATCAP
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
}`,Wm=`#define NORMAL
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
}`,Ym=`#define NORMAL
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
}`,Jm=`#define PHONG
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
}`,Km=`#define PHONG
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
}`,Xm=`#define STANDARD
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
}`,qm=`#define STANDARD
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
}`,Zm=`#define TOON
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
}`,jm=`#define TOON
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
}`,$m=`uniform float size;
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
}`,tg=`uniform vec3 diffuse;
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
}`,eg=`#include <common>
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
}`,ng=`uniform vec3 color;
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
}`,ig=`uniform float rotation;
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
}`,sg=`uniform vec3 diffuse;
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
}`,ae={alphahash_fragment:Cd,alphahash_pars_fragment:Bd,alphamap_fragment:bd,alphamap_pars_fragment:Td,alphatest_fragment:Id,alphatest_pars_fragment:Dd,aomap_fragment:Rd,aomap_pars_fragment:Pd,batching_pars_vertex:Ud,batching_vertex:Fd,begin_vertex:Ld,beginnormal_vertex:Nd,bsdfs:Qd,iridescence_fragment:Od,bumpmap_pars_fragment:Gd,clipping_planes_fragment:kd,clipping_planes_pars_fragment:Hd,clipping_planes_pars_vertex:zd,clipping_planes_vertex:Vd,color_fragment:Wd,color_pars_fragment:Yd,color_pars_vertex:Jd,color_vertex:Kd,common:Xd,defaultnormal_vertex:qd,displacementmap_pars_vertex:Zd,displacementmap_vertex:jd,emissivemap_fragment:$d,emissivemap_pars_fragment:tp,colorspace_fragment:ep,colorspace_pars_fragment:np,envmap_fragment:ip,envmap_common_pars_fragment:sp,envmap_pars_fragment:rp,envmap_pars_vertex:op,envmap_physical_pars_fragment:gp,envmap_vertex:ap,fog_vertex:Ap,fog_pars_vertex:lp,fog_fragment:cp,fog_pars_fragment:hp,gradientmap_pars_fragment:up,lightmap_pars_fragment:fp,lights_lambert_fragment:dp,lights_lambert_pars_fragment:pp,lights_pars_begin:mp,lights_toon_fragment:xp,lights_toon_pars_fragment:wp,lights_phong_fragment:Mp,lights_phong_pars_fragment:_p,lights_physical_fragment:vp,lights_physical_pars_fragment:yp,lights_fragment_begin:Ep,lights_fragment_maps:Sp,lights_fragment_end:Cp,lightprobes_pars_fragment:Bp,logdepthbuf_fragment:bp,logdepthbuf_pars_fragment:Tp,logdepthbuf_pars_vertex:Ip,logdepthbuf_vertex:Dp,map_fragment:Rp,map_pars_fragment:Pp,map_particle_fragment:Up,map_particle_pars_fragment:Fp,metalnessmap_fragment:Lp,metalnessmap_pars_fragment:Np,morphinstance_vertex:Qp,morphcolor_vertex:Op,morphnormal_vertex:Gp,morphtarget_pars_vertex:kp,morphtarget_vertex:Hp,normal_fragment_begin:zp,normal_fragment_maps:Vp,normal_pars_fragment:Wp,normal_pars_vertex:Yp,normal_vertex:Jp,normalmap_pars_fragment:Kp,clearcoat_normal_fragment_begin:Xp,clearcoat_normal_fragment_maps:qp,clearcoat_pars_fragment:Zp,iridescence_pars_fragment:jp,opaque_fragment:$p,packing:tm,premultiplied_alpha_fragment:em,project_vertex:nm,dithering_fragment:im,dithering_pars_fragment:sm,roughnessmap_fragment:rm,roughnessmap_pars_fragment:om,shadowmap_pars_fragment:am,shadowmap_pars_vertex:Am,shadowmap_vertex:lm,shadowmask_pars_fragment:cm,skinbase_vertex:hm,skinning_pars_vertex:um,skinning_vertex:fm,skinnormal_vertex:dm,specularmap_fragment:pm,specularmap_pars_fragment:mm,tonemapping_fragment:gm,tonemapping_pars_fragment:xm,transmission_fragment:wm,transmission_pars_fragment:Mm,uv_pars_fragment:_m,uv_pars_vertex:vm,uv_vertex:ym,worldpos_vertex:Em,background_vert:Sm,background_frag:Cm,backgroundCube_vert:Bm,backgroundCube_frag:bm,cube_vert:Tm,cube_frag:Im,depth_vert:Dm,depth_frag:Rm,distance_vert:Pm,distance_frag:Um,equirect_vert:Fm,equirect_frag:Lm,linedashed_vert:Nm,linedashed_frag:Qm,meshbasic_vert:Om,meshbasic_frag:Gm,meshlambert_vert:km,meshlambert_frag:Hm,meshmatcap_vert:zm,meshmatcap_frag:Vm,meshnormal_vert:Wm,meshnormal_frag:Ym,meshphong_vert:Jm,meshphong_frag:Km,meshphysical_vert:Xm,meshphysical_frag:qm,meshtoon_vert:Zm,meshtoon_frag:jm,points_vert:$m,points_frag:tg,shadow_vert:eg,shadow_frag:ng,sprite_vert:ig,sprite_frag:sg},Jr=class extends Oe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new mr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new He(5,5,5),r=new me({name:"CubemapFromEquirect",uniforms:os(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:We,blending:Mi});r.uniforms.tEquirect.value=e;let o=new ue(s,r),a=e.minFilter;return e.minFilter===ss&&(e.minFilter=dn),new Ps(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},pA=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Ps(1,10,null),this._boxMesh=new ue(new He(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===_i||t.mapping===Li?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=qh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function mA(i,t,e){return new Jr(i,{minFilter:ss,generateMipmaps:t,type:Je,colorSpace:Ar,depthBuffer:e})}function Os(i,t,e){return new me({name:i,uniforms:t,vertexShader:ae.cube_vert,fragmentShader:e,side:We,blending:Mi,depthTest:!1,depthWrite:!1})}function qh(i){return Os(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Zh(i){return Os(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var rg=256,jh=256,og=512,ql=class{constructor(t){this._cubeMapGenerator=new pA(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(uA(6/r),16),rg),a=Math.min(2*o,jh),A=2/a,l=2/o,c=Math.max(Math.sqrt(Math.max(r*r-l*l/3-A*A/6,0)),.25*l);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=mA(o,!1,!1),n.texture.minFilter=dn);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=ag());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(c*c),u.level.value=Math.log2(f.width/a),u.sourceSize.value=a,u.radius.value=o>16?Math.ceil(4*c/A):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===_i||t.mapping===Li?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(uA(s),jh),og);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=mA(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function ag(){return Os("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Lt={common:{diffuse:{value:new bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new se}},envmap:{envMap:{value:null},envMapRotation:{value:new se},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new se},normalScale:{value:new Ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new bt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0},uvTransform:{value:new se}},sprite:{diffuse:{value:new bt(16777215)},opacity:{value:1},center:{value:new Ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}}},ai={basic:{uniforms:ln([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.fog]),vertexShader:ae.meshbasic_vert,fragmentShader:ae.meshbasic_frag},lambert:{uniforms:ln([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new bt(0)},envMapIntensity:{value:1}}]),vertexShader:ae.meshlambert_vert,fragmentShader:ae.meshlambert_frag},phong:{uniforms:ln([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new bt(0)},specular:{value:new bt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ae.meshphong_vert,fragmentShader:ae.meshphong_frag},standard:{uniforms:ln([Lt.common,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.roughnessmap,Lt.metalnessmap,Lt.fog,Lt.lights,{emissive:{value:new bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag},toon:{uniforms:ln([Lt.common,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.gradientmap,Lt.fog,Lt.lights,{emissive:{value:new bt(0)}}]),vertexShader:ae.meshtoon_vert,fragmentShader:ae.meshtoon_frag},matcap:{uniforms:ln([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,{matcap:{value:null}}]),vertexShader:ae.meshmatcap_vert,fragmentShader:ae.meshmatcap_frag},points:{uniforms:ln([Lt.points,Lt.fog]),vertexShader:ae.points_vert,fragmentShader:ae.points_frag},dashed:{uniforms:ln([Lt.common,Lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ae.linedashed_vert,fragmentShader:ae.linedashed_frag},depth:{uniforms:ln([Lt.common,Lt.displacementmap]),vertexShader:ae.depth_vert,fragmentShader:ae.depth_frag},normal:{uniforms:ln([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,{opacity:{value:1}}]),vertexShader:ae.meshnormal_vert,fragmentShader:ae.meshnormal_frag},sprite:{uniforms:ln([Lt.sprite,Lt.fog]),vertexShader:ae.sprite_vert,fragmentShader:ae.sprite_frag},background:{uniforms:{uvTransform:{value:new se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ae.background_vert,fragmentShader:ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new se}},vertexShader:ae.backgroundCube_vert,fragmentShader:ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ae.cube_vert,fragmentShader:ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ae.equirect_vert,fragmentShader:ae.equirect_frag},distance:{uniforms:ln([Lt.common,Lt.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ae.distance_vert,fragmentShader:ae.distance_frag},shadow:{uniforms:ln([Lt.lights,Lt.fog,{color:{value:new bt(0)},opacity:{value:1}}]),vertexShader:ae.shadow_vert,fragmentShader:ae.shadow_frag}};ai.physical={uniforms:ln([ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new se},clearcoatNormalScale:{value:new Ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new se},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new se},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new se},sheen:{value:0},sheenColor:{value:new bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new se},transmissionSamplerSize:{value:new Ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new se},attenuationDistance:{value:0},attenuationColor:{value:new bt(0)},specularColor:{value:new bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new se},anisotropyVector:{value:new Ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new se}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag};var fA={r:0,b:0,g:0},Ag=new oe,xu=new se;xu.set(-1,0,0,0,1,0,0,0,1);function lg(i,t,e,n,s,r){let o=new bt(0),a=s===!0?0:1,A,l,c=null,f=0,u=null,p=new WeakMap,m=null;function x(v){let M=v.isScene===!0?v.background:null;if(M&&M.isTexture){let g=M.mapping;(g===_i||g===Li||g===Lr||g===Nr)&&v.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=h(v):M=t.get(M)}return M}function h(v){let M=v.background,g=p.get(v);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},p.set(v,g));let w=v.backgroundBlurriness;if(g.texture!==M||g.version!==M.pmremVersion||g.blurriness!==w){let S=M.image;if(!(S&&(M.isCubeTexture===!0?S.length===6&&S.includes(void 0)===!1:S.height>0)))return null;m===null&&(m=new ql(i)),g.renderTarget=m.fromTexture(M,w,g.renderTarget),g.texture!==M&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),M.addEventListener("dispose",g.onTextureDispose),g.texture=M),g.version=M.pmremVersion,g.blurriness=w}return g.renderTarget.texture}function d(v){let M=!1,g=x(v);g===null?b(o,a):g&&g.isColor&&(b(g,1),M=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(v,M){let g=x(M);g&&g.isCubeTexture?(l===void 0&&(l=new ue(new He(1,1,1),new me({name:"BackgroundCubeMaterial",uniforms:os(ai.backgroundCube.uniforms),vertexShader:ai.backgroundCube.vertexShader,fragmentShader:ai.backgroundCube.fragmentShader,side:We,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(w,S,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=g,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Ag.makeRotationFromEuler(M.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(xu),l.material.toneMapped=he.getTransfer(g.colorSpace)!==we,(c!==g||f!==g.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,c=g,f=g.version,u=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null)):g&&g.isTexture&&(A===void 0&&(A=new ue(new $e(2,2),new me({name:"BackgroundMaterial",uniforms:os(ai.background.uniforms),vertexShader:ai.background.vertexShader,fragmentShader:ai.background.fragmentShader,side:ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),A.geometry.deleteAttribute("normal"),Object.defineProperty(A.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(A)),A.material.uniforms.t2D.value=g,A.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,A.material.toneMapped=he.getTransfer(g.colorSpace)!==we,g.matrixAutoUpdate===!0&&g.updateMatrix(),A.material.uniforms.uvTransform.value.copy(g.matrix),(c!==g||f!==g.version||u!==i.toneMapping)&&(A.material.needsUpdate=!0,c=g,f=g.version,u=i.toneMapping),A.layers.enableAll(),v.unshift(A,A.geometry,A.material,0,0,null))}function b(v,M){v.getRGB(fA,Ol(i)),e.buffers.color.setClear(fA.r,fA.g,fA.b,M,r)}function C(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),A!==void 0&&(A.geometry.dispose(),A.material.dispose(),A=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return o},setClearColor:function(v,M=1){o.set(v),a=M,b(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,b(o,a)},render:d,addToRenderList:_,dispose:C}}function cg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(B,R,P,U,F){let K=!1,Q=f(B,U,P,R);r!==Q&&(r=Q,l(r.object)),K=p(B,U,P,F),K&&m(B,U,P,F),F!==null&&t.update(F,i.ELEMENT_ARRAY_BUFFER),(K||o)&&(o=!1,C(B,R,P,U),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function A(){return i.createVertexArray()}function l(B){return i.bindVertexArray(B)}function c(B){return i.deleteVertexArray(B)}function f(B,R,P,U){let F=U.wireframe===!0,K=n[R.id];K===void 0&&(K={},n[R.id]=K);let Q=B.isInstancedMesh===!0?B.id:0,Y=K[Q];Y===void 0&&(Y={},K[Q]=Y);let H=Y[P.id];H===void 0&&(H={},Y[P.id]=H);let z=H[F];return z===void 0&&(z=u(A()),H[F]=z),z}function u(B){let R=[],P=[],U=[];for(let F=0;F<e;F++)R[F]=0,P[F]=0,U[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:P,attributeDivisors:U,object:B,attributes:{},index:null}}function p(B,R,P,U){let F=r.attributes,K=R.attributes,Q=0,Y=P.getAttributes();for(let H in Y)if(Y[H].location>=0){let L=F[H],et=K[H];if(et===void 0&&(H==="instanceMatrix"&&B.instanceMatrix&&(et=B.instanceMatrix),H==="instanceColor"&&B.instanceColor&&(et=B.instanceColor)),L===void 0||L.attribute!==et||et&&L.data!==et.data)return!0;Q++}return r.attributesNum!==Q||r.index!==U}function m(B,R,P,U){let F={},K=R.attributes,Q=0,Y=P.getAttributes();for(let H in Y)if(Y[H].location>=0){let L=K[H];L===void 0&&(H==="instanceMatrix"&&B.instanceMatrix&&(L=B.instanceMatrix),H==="instanceColor"&&B.instanceColor&&(L=B.instanceColor));let et={};et.attribute=L,L&&L.data&&(et.data=L.data),F[H]=et,Q++}r.attributes=F,r.attributesNum=Q,r.index=U}function x(){let B=r.newAttributes;for(let R=0,P=B.length;R<P;R++)B[R]=0}function h(B){d(B,0)}function d(B,R){let P=r.newAttributes,U=r.enabledAttributes,F=r.attributeDivisors;P[B]=1,U[B]===0&&(i.enableVertexAttribArray(B),U[B]=1),F[B]!==R&&(i.vertexAttribDivisor(B,R),F[B]=R)}function _(){let B=r.newAttributes,R=r.enabledAttributes;for(let P=0,U=R.length;P<U;P++)R[P]!==B[P]&&(i.disableVertexAttribArray(P),R[P]=0)}function b(B,R,P,U,F,K,Q){Q===!0?i.vertexAttribIPointer(B,R,P,F,K):i.vertexAttribPointer(B,R,P,U,F,K)}function C(B,R,P,U){x();let F=U.attributes,K=P.getAttributes(),Q=R.defaultAttributeValues;for(let Y in K){let H=K[Y];if(H.location>=0){let z=F[Y];if(z===void 0&&(Y==="instanceMatrix"&&B.instanceMatrix&&(z=B.instanceMatrix),Y==="instanceColor"&&B.instanceColor&&(z=B.instanceColor)),z!==void 0){let L=z.normalized,et=z.itemSize,nt=t.get(z);if(nt===void 0)continue;let k=nt.buffer,j=nt.type,gt=nt.bytesPerElement,$=j===i.INT||j===i.UNSIGNED_INT||z.gpuType===ba;if(z.isInterleavedBufferAttribute){let tt=z.data,Et=tt.isInterleavedBuffer===!0?tt.stride:tt.itemSize,pt=z.offset;if(tt.isInstancedInterleavedBuffer||tt.isInstancedBufferAttribute){for(let G=0;G<H.locationSize;G++)d(H.location+G,tt.meshPerAttribute);B.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let G=0;G<H.locationSize;G++)h(H.location+G);i.bindBuffer(i.ARRAY_BUFFER,k);for(let G=0;G<H.locationSize;G++)b(H.location+G,et/H.locationSize,j,L,Et*gt,(pt+et/H.locationSize*G)*gt,$)}else{if(z.isInstancedBufferAttribute){for(let tt=0;tt<H.locationSize;tt++)d(H.location+tt,z.meshPerAttribute);B.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let tt=0;tt<H.locationSize;tt++)h(H.location+tt);i.bindBuffer(i.ARRAY_BUFFER,k);for(let tt=0;tt<H.locationSize;tt++)b(H.location+tt,et/H.locationSize,j,L,et*gt,et/H.locationSize*tt*gt,$)}}else if(Q!==void 0){let L=Q[Y];if(L!==void 0)switch(L.length){case 2:i.vertexAttrib2fv(H.location,L);break;case 3:i.vertexAttrib3fv(H.location,L);break;case 4:i.vertexAttrib4fv(H.location,L);break;default:i.vertexAttrib1fv(H.location,L)}}}}_()}function v(){S();for(let B in n){let R=n[B];for(let P in R){let U=R[P];for(let F in U){let K=U[F];for(let Q in K)c(K[Q].object),delete K[Q];delete U[F]}}delete n[B]}}function M(B){if(n[B.id]===void 0)return;let R=n[B.id];for(let P in R){let U=R[P];for(let F in U){let K=U[F];for(let Q in K)c(K[Q].object),delete K[Q];delete U[F]}}delete n[B.id]}function g(B){for(let R in n){let P=n[R];for(let U in P){let F=P[U];if(F[B.id]===void 0)continue;let K=F[B.id];for(let Q in K)c(K[Q].object),delete K[Q];delete F[B.id]}}}function w(B){for(let R in n){let P=n[R],U=B.isInstancedMesh===!0?B.id:0,F=P[U];if(F!==void 0){for(let K in F){let Q=F[K];for(let Y in Q)c(Q[Y].object),delete Q[Y];delete F[K]}delete P[U],Object.keys(P).length===0&&delete n[R]}}}function S(){y(),o=!0,r!==s&&(r=s,l(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:S,resetDefaultState:y,dispose:v,releaseStatesOfGeometry:M,releaseStatesOfObject:w,releaseStatesOfProgram:g,initAttributes:x,enableAttribute:h,disableUnusedAttributes:_}}function hg(i,t,e){let n;function s(A){n=A}function r(A,l){i.drawArrays(n,A,l),e.update(l,n,1)}function o(A,l,c){c!==0&&(i.drawArraysInstanced(n,A,l,c),e.update(l,n,c))}function a(A,l,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,A,0,l,0,c);let u=0;for(let p=0;p<c;p++)u+=l[p];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function ug(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(g){return!(g!==Vn&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(g){let w=g===Je&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==xn&&g!==gn&&!w&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function A(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",c=A(l);c!==l&&(qt("WebGLRenderer:",l,"not supported, using",c,"instead."),l=c);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&qt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&qt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),h=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),C=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),v=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:A,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:h,maxAttributes:d,maxVertexUniforms:_,maxVaryings:b,maxFragmentUniforms:C,maxSamples:v,samples:M}}function fg(i){let t=this,e=null,n=0,s=!1,r=!1,o=new un,a=new se,A={value:null,needsUpdate:!1};this.uniform=A,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let p=f.length!==0||u||n!==0||s;return s=u,n=f.length,p},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=c(f,u,0)},this.setState=function(f,u,p){let m=f.clippingPlanes,x=f.clipIntersection,h=f.clipShadows,d=i.get(f);if(!s||m===null||m.length===0||r&&!h)r?c(null):l();else{let _=r?0:n,b=_*4,C=d.clippingState||null;A.value=C,C=c(m,u,b,p);for(let v=0;v!==b;++v)C[v]=e[v];d.clippingState=C,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function l(){A.value!==e&&(A.value=e,A.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function c(f,u,p,m){let x=f!==null?f.length:0,h=null;if(x!==0){if(h=A.value,m!==!0||h===null){let d=p+x*4,_=u.matrixWorldInverse;a.getNormalMatrix(_),(h===null||h.length<d)&&(h=new Float32Array(d));for(let b=0,C=p;b!==x;++b,C+=4)o.copy(f[b]).applyMatrix4(_,a),o.normal.toArray(h,C),h[C+3]=o.constant}A.value=h,A.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,h}}var $h=256,dg=3,pg=20,wu=256,Mu=16,mg=3,gg=new X,xg=new bt,Qs=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new pA(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=gg}=r,A=this._renderer;this._setSize(o);let l=this._allocateTarget(),c=this._getSourceTarget(!0);e>0&&(c.texture.mipmapsAutoUpdate=!1);let f=A.autoClear,u=A.autoClearColor,p=A.autoClearDepth,m=A.autoClearStencil,x=t.background;A.autoClear=!0,A.autoClearColor=!0,A.autoClearDepth=!0,A.autoClearStencil=!0,x===null&&(t.background=A.getClearColor(xg));let h=new Ps(n,s,c);return h.position.copy(a),h.update(A,t),A.autoClear=f,A.autoClearColor=u,A.autoClearDepth=p,A.autoClearStencil=m,t.background=x,e>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max($h,uA(t))}_fromTexture(t,e){t.mapping===_i||t.mapping===Li?this._setSize(t.image.length===0?$h:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=mA(t,!1,!1),n=Math.log2(t)-dg;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=mA(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=wg(),this._integrationMaterial=Mg());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Mu);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-mg)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let A=a>0?Math.log2(e)+.5*Math.log2(6/(wu*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=A,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=_g());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function wg(){return Os("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${wu}u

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
	`)}function Mg(){return Os("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Mu}},`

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
	`)}function _g(){return Os("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${pg}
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
	`)}function vg(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,p=!1){return u==null?null:p?o(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===Lr||p===Nr)if(t.has(u)){let m=t.get(u).texture;return a(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let x=new Jr(m.height);return x.fromEquirectangularTexture(i,u),t.set(u,x),u.addEventListener("dispose",l),a(x.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,m=p===Lr||p===Nr,x=p===_i||p===Li;if(m||x){let h=e.get(u),d=h!==void 0?h.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==d)return n===null&&(n=new Qs(i)),h=m?n.fromEquirectangular(u,h):n.fromCubemap(u,h),h.texture.pmremVersion=u.pmremVersion,e.set(u,h),h.texture;if(h!==void 0)return h.texture;{let _=u.image;return m&&_&&_.height>0||x&&_&&A(_)?(n===null&&(n=new Qs(i)),h=m?n.fromEquirectangular(u):n.fromCubemap(u),h.texture.pmremVersion=u.pmremVersion,e.set(u,h),u.addEventListener("dispose",c),h.texture):null}}}return u}function a(u,p){return p===Lr?u.mapping=_i:p===Nr&&(u.mapping=Li),u}function A(u){let p=0,m=6;for(let x=0;x<m;x++)u[x]!==void 0&&p++;return p===m}function l(u){let p=u.target;p.removeEventListener("dispose",l);let m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function c(u){let p=u.target;p.removeEventListener("dispose",c);let m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function yg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Dn("WebGLRenderer: "+n+" extension not supported."),s}}}function Eg(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){A(m.target)}function A(m){m.index!==null&&t.remove(m.index);for(let h in m.attributes)t.remove(m.attributes[h]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let x=r.get(m);x&&(t.remove(x),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function l(m,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function c(m){let x=m.attributes;for(let h in x)t.update(x[h],i.ARRAY_BUFFER)}function f(m){let x=m.index,h=m.attributes.position,d=0;if(h===void 0)return;let _=x!==null?x.count:h.count-1,b=h.count>=65535?qi:Xi,C=new b(Math.ceil(_/3)*6,1),v=C.array;if(x!==null){let g=x.array;d=x.version;for(let w=0,S=0;w<_;w+=3){let y=g[w+0],B=g[w+1],R=g[w+2];v[S++]=y,v[S++]=B,v[S++]=B,v[S++]=R,v[S++]=R,v[S++]=y}}else{d=h.version;for(let g=0,w=0;g<_;g+=3){let S=g+0,y=g+1,B=g+2;v[w++]=S,v[w++]=y,v[w++]=y,v[w++]=B,v[w++]=B,v[w++]=S}}C.version=d;let M=r.get(m);M&&t.remove(M),r.set(m,C)}function u(m){let x=r.get(m);if(x){let h=m.index;h!==null&&x.version<h.version&&f(m)}else f(m);return r.get(m)}function p(){for(let m in s){let x=s[m].deref();x!==void 0&&A(x)}}return{get:l,update:c,getWireframeAttribute:u,dispose:p}}function Sg(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function A(f,u){i.drawElements(n,u,r,f*o),e.update(u,n,1)}function l(f,u,p){p!==0&&(i.drawElementsInstanced(n,u,r,f*o,p),e.update(u,n,p))}function c(f,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,p);let x=0;for(let h=0;h<p;h++)x+=u[h];e.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=A,this.renderInstances=l,this.renderMultiDraw=c}function Cg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:jt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Bg(i,t,e){let n=new WeakMap,s=new ge;function r(o,a,A){let l=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=c!==void 0?c.length:0,u=n.get(a);if(u===void 0||u.count!==f){let S=function(){g.dispose(),n.delete(a),a.removeEventListener("dispose",S)};u!==void 0&&u.texture.dispose();let p=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,h=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],b=0;p===!0&&(b=1),m===!0&&(b=2),x===!0&&(b=3);let C=a.attributes.position.count*b,v=1;C>t.maxTextureSize&&(v=Math.ceil(C/t.maxTextureSize),C=t.maxTextureSize);let M=new Float32Array(C*v*4*f),g=new hr(M,C,v,f);g.type=gn,g.needsUpdate=!0;let w=b*4;for(let y=0;y<f;y++){let B=h[y],R=d[y],P=_[y],U=C*v*4*y;for(let F=0;F<B.count;F++){let K=F*w;p===!0&&(s.fromBufferAttribute(B,F),M[U+K+0]=s.x,M[U+K+1]=s.y,M[U+K+2]=s.z,M[U+K+3]=0),m===!0&&(s.fromBufferAttribute(R,F),M[U+K+4]=s.x,M[U+K+5]=s.y,M[U+K+6]=s.z,M[U+K+7]=0),x===!0&&(s.fromBufferAttribute(P,F),M[U+K+8]=s.x,M[U+K+9]=s.y,M[U+K+10]=s.z,M[U+K+11]=P.itemSize===4?s.w:1)}}u={count:f,texture:g,size:new Ft(C,v)},n.set(a,u),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)A.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let x=0;x<l.length;x++)p+=l[x];let m=a.morphTargetsRelative?1:1-p;A.getUniforms().setValue(i,"morphTargetBaseInfluence",m),A.getUniforms().setValue(i,"morphTargetInfluences",l)}A.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),A.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function bg(i,t,e,n,s){let r=new WeakMap;function o(l){let c=s.render.frame,f=l.geometry,u=t.get(l,f);if(r.get(u)!==c&&(t.update(u),r.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",A)===!1&&l.addEventListener("dispose",A),r.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let p=l.skeleton;r.get(p)!==c&&(p.update(),r.set(p,c))}return u}function a(){r=new WeakMap}function A(l){let c=l.target;c.removeEventListener("dispose",A),n.releaseStatesOfObject(c),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:o,dispose:a}}var Tg={[Tr]:"LINEAR_TONE_MAPPING",[Ir]:"REINHARD_TONE_MAPPING",[Dr]:"CINEON_TONE_MAPPING",[Rr]:"ACES_FILMIC_TONE_MAPPING",[Ur]:"AGX_TONE_MAPPING",[Fr]:"NEUTRAL_TONE_MAPPING",[Pr]:"CUSTOM_TONE_MAPPING"};function Ig(i,t,e,n,s,r){let o=new Oe(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,A=null,l=null,c=new be;c.setAttribute("position",new pe([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new pe([0,2,0,0,2,0],2));let f=new Rs({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new ue(c,f),p=new wi(-1,1,1,-1,0,1),m=null,x=null,h=!1,d,_=null,b=[],C=!1,v=performance.now();this.setSize=function(M,g){o.setSize(M,g),a!==null&&a.setSize(M,g),A!==null&&A.setSize(M,g);for(let w=0;w<b.length;w++){let S=b[w];S.setSize&&S.setSize(M,g)}},this.setEffects=function(M){b=M,C=b.length>0&&b[0].isRenderPass===!0;let g=o.width,w=o.height;b.length>0&&a===null&&(a=new Oe(g,w,{type:Je,depthBuffer:!1,stencilBuffer:!1}),A=new Oe(g,w,{type:Je,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&b.some(y=>y.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&l===null&&(l=new gi(g,w),r===!0&&(l.format=ri,l.type=rs)),o.dispose(),o.depthTexture=S?l:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let y=0;y<b.length;y++){let B=b[y];B.setSize&&B.setSize(g,w),S&&B.needsDepthTexture===!0&&B.setDepthTexture&&B.setDepthTexture(l)}},this.begin=function(M,g){if(h||M.toneMapping===si&&b.length===0)return!1;if(_=g,g!==null){let w=g.width,S=g.height;(o.width!==w||o.height!==S)&&this.setSize(w,S)}return C===!1&&M.setRenderTarget(o),d=M.toneMapping,M.toneMapping=si,!0},this.hasRenderPass=function(){return C},this.end=function(M){M.toneMapping=d,h=!0;let g=performance.now(),w=(g-v)/1e3;v=g;let S=o,y=a;for(let B=0;B<b.length;B++){let R=b[B];R.enabled!==!1&&(R.render(M,y,S,w),R.needsSwap!==!1&&(S=y,y=y===a?A:a))}if(m!==M.outputColorSpace||x!==M.toneMapping){m=M.outputColorSpace,x=M.toneMapping,f.defines={},he.getTransfer(m)===we&&(f.defines.SRGB_TRANSFER="");let B=Tg[x];B&&(f.defines[B]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=S.texture,M.setRenderTarget(_),M.render(u,p),_=null,h=!1},this.isCompositing=function(){return h},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),A!==null&&A.dispose(),l!==null&&l.dispose(),c.dispose(),f.dispose()}}var _u=new pn,vu=new gi(1,1),yu=new gr(1),Eu=new hr,Su=new ta,Cu=new mr,tu=[],eu=[],nu=new Float32Array(16),iu=new Float32Array(9),su=new Float32Array(4);function Gs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=tu[s];if(r===void 0&&(r=new Float32Array(s),tu[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ke(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Xe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function gA(i,t){let e=eu[t];e===void 0&&(e=new Int32Array(t),eu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Dg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Rg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2fv(this.addr,t),Xe(e,t)}}function Pg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ke(e,t))return;i.uniform3fv(this.addr,t),Xe(e,t)}}function Ug(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4fv(this.addr,t),Xe(e,t)}}function Fg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Xe(e,t)}else{if(Ke(e,n))return;su.set(n),i.uniformMatrix2fv(this.addr,!1,su),Xe(e,n)}}function Lg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Xe(e,t)}else{if(Ke(e,n))return;iu.set(n),i.uniformMatrix3fv(this.addr,!1,iu),Xe(e,n)}}function Ng(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Xe(e,t)}else{if(Ke(e,n))return;nu.set(n),i.uniformMatrix4fv(this.addr,!1,nu),Xe(e,n)}}function Qg(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Og(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2iv(this.addr,t),Xe(e,t)}}function Gg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;i.uniform3iv(this.addr,t),Xe(e,t)}}function kg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4iv(this.addr,t),Xe(e,t)}}function Hg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function zg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2uiv(this.addr,t),Xe(e,t)}}function Vg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;i.uniform3uiv(this.addr,t),Xe(e,t)}}function Wg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4uiv(this.addr,t),Xe(e,t)}}function xA(i){return i.version===0&&(i.compareFunction=Pl,i.needsUpdate=!0),i}function Yg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=xA(vu):r=_u,e.setTexture2D(t||r,s)}function Jg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Su,s)}function Kg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=xA(yu):r=Cu,e.setTextureCube(t||r,s)}function Xg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Eu,s)}function qg(i){switch(i){case 5126:return Dg;case 35664:return Rg;case 35665:return Pg;case 35666:return Ug;case 35674:return Fg;case 35675:return Lg;case 35676:return Ng;case 5124:case 35670:return Qg;case 35667:case 35671:return Og;case 35668:case 35672:return Gg;case 35669:case 35673:return kg;case 5125:return Hg;case 36294:return zg;case 36295:return Vg;case 36296:return Wg;case 35678:case 36198:case 36298:case 36306:case 35682:return Yg;case 35679:case 36299:case 36307:return Jg;case 35680:case 36300:case 36308:case 36293:return Kg;case 36289:case 36303:case 36311:case 36292:return Xg}}function Zg(i,t){i.uniform1fv(this.addr,t)}function jg(i,t){let e=Gs(t,this.size,2);i.uniform2fv(this.addr,e)}function $g(i,t){let e=Gs(t,this.size,3);i.uniform3fv(this.addr,e)}function t0(i,t){let e=Gs(t,this.size,4);i.uniform4fv(this.addr,e)}function e0(i,t){let e=Gs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function n0(i,t){let e=Gs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function i0(i,t){let e=Gs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function s0(i,t){i.uniform1iv(this.addr,t)}function r0(i,t){i.uniform2iv(this.addr,t)}function o0(i,t){i.uniform3iv(this.addr,t)}function a0(i,t){i.uniform4iv(this.addr,t)}function A0(i,t){i.uniform1uiv(this.addr,t)}function l0(i,t){i.uniform2uiv(this.addr,t)}function c0(i,t){i.uniform3uiv(this.addr,t)}function h0(i,t){i.uniform4uiv(this.addr,t)}function u0(i,t,e){let n=this.cache,s=t.length,r=gA(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=xA(vu):o=_u;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function f0(i,t,e){let n=this.cache,s=t.length,r=gA(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Su,r[o])}function d0(i,t,e){let n=this.cache,s=t.length,r=gA(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=xA(yu):o=Cu;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function p0(i,t,e){let n=this.cache,s=t.length,r=gA(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Eu,r[o])}function m0(i){switch(i){case 5126:return Zg;case 35664:return jg;case 35665:return $g;case 35666:return t0;case 35674:return e0;case 35675:return n0;case 35676:return i0;case 5124:case 35670:return s0;case 35667:case 35671:return r0;case 35668:case 35672:return o0;case 35669:case 35673:return a0;case 5125:return A0;case 36294:return l0;case 36295:return c0;case 36296:return h0;case 35678:case 36198:case 36298:case 36306:case 35682:return u0;case 35679:case 36299:case 36307:return f0;case 35680:case 36300:case 36308:case 36293:return d0;case 36289:case 36303:case 36311:case 36292:return p0}}var Zl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=qg(e.type)}},jl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=m0(e.type)}},$l=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Kl=/(\w+)(\])?(\[|\.)?/g;function ru(i,t){i.seq.push(t),i.map[t.id]=t}function g0(i,t,e){let n=i.name,s=n.length;for(Kl.lastIndex=0;;){let r=Kl.exec(n),o=Kl.lastIndex,a=r[1],A=r[2]==="]",l=r[3];if(A&&(a=a|0),l===void 0||l==="["&&o+2===s){ru(e,l===void 0?new Zl(a,i,t):new jl(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new $l(a),ru(e,f)),e=f}}}var Ns=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),A=t.getUniformLocation(e,a.name);g0(a,A,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],A=n[a.id];A.needsUpdate!==!1&&a.setValue(t,A.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function ou(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var x0=37297,w0=0;function M0(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var au=new se;function _0(i){he._getMatrix(au,he.workingColorSpace,i);let t=`mat3( ${au.elements.map(e=>e.toFixed(4))} )`;switch(he.getTransfer(i)){case lr:return[t,"LinearTransferOETF"];case we:return[t,"sRGBTransferOETF"];default:return qt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Au(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+M0(i.getShaderSource(t),a)}else return r}function v0(i,t){let e=_0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var y0={[Tr]:"Linear",[Ir]:"Reinhard",[Dr]:"Cineon",[Rr]:"ACESFilmic",[Ur]:"AgX",[Fr]:"Neutral",[Pr]:"Custom"};function E0(i,t){let e=y0[t];return e===void 0?(qt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var dA=new X;function S0(){he.getLuminanceCoefficients(dA);let i=dA.x.toFixed(4),t=dA.y.toFixed(4),e=dA.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function C0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Yr).join(`
`)}function B0(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function b0(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Yr(i){return i!==""}function lu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function cu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var T0=/^[ \t]*#include +<([\w\d./]+)>/gm;function tc(i){return i.replace(T0,I0)}function I0(i,t){let e=ae[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return tc(e)}var D0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hu(i){return i.replace(D0,R0)}function R0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function uu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var P0={[ns]:"SHADOWMAP_TYPE_PCF",[Us]:"SHADOWMAP_TYPE_VSM"};function U0(i){return P0[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var F0={[Li]:"ENVMAP_MODE_REFRACTION"};function L0(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":F0[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var N0={[vl]:"ENVMAP_BLENDING_MULTIPLY",[Dh]:"ENVMAP_BLENDING_MIX",[Rh]:"ENVMAP_BLENDING_ADD"};function Q0(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":N0[i.combine]||"ENVMAP_BLENDING_NONE"}function O0(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,A=U0(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=L0(e),f=Q0(e),u=C0(e),p=B0(r),m=s.createProgram(),x,h,d=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Yr).join(`
`),x.length>0&&(x+=`
`),h=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Yr).join(`
`),h.length>0&&(h+=`
`)):(x=[uu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+A:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Yr).join(`
`),h=[uu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+A:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==si?"#define TONE_MAPPING":"",e.toneMapping!==si?ae.tonemapping_pars_fragment:"",e.toneMapping!==si?E0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ae.colorspace_pars_fragment,v0("linearToOutputTexel",e.outputColorSpace),S0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Yr).join(`
`)),o=tc(o),o=lu(o,e),o=cu(o,e),a=tc(a),a=lu(a,e),a=cu(a,e),o=hu(o),a=hu(a),e.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,h=["#define varying in",e.glslVersion===Fl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Fl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);let _=d+x+o,b=d+h+a,C=ou(s,s.VERTEX_SHADER,_),v=ou(s,s.FRAGMENT_SHADER,b);s.attachShader(m,C),s.attachShader(m,v),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function M(y){if(i.debug.checkShaderErrors){let B=s.getProgramInfoLog(m)||"",R=s.getShaderInfoLog(C)||"",P=s.getShaderInfoLog(v)||"",U=B.trim(),F=R.trim(),K=P.trim(),Q=!0,Y=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(Q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,C,v);else{let H=Au(s,C,"vertex"),z=Au(s,v,"fragment");jt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+y.name+`
Material Type: `+y.type+`

Program Info Log: `+U+`
`+H+`
`+z)}else U!==""?qt("WebGLProgram: Program Info Log:",U):(F===""||K==="")&&(Y=!1);Y&&(y.diagnostics={runnable:Q,programLog:U,vertexShader:{log:F,prefix:x},fragmentShader:{log:K,prefix:h}})}s.deleteShader(C),s.deleteShader(v),g=new Ns(s,m),w=b0(s,m)}let g;this.getUniforms=function(){return g===void 0&&M(this),g};let w;this.getAttributes=function(){return w===void 0&&M(this),w};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(m,x0)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=w0++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=C,this.fragmentShader=v,this}var G0=0,ec=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new nc(t),e.set(t,n)),n}},nc=class{constructor(t){this.id=G0++,this.code=t,this.usedTimes=0}};function k0(i){return i===Ni||i===Hr||i===zr}function H0(i,t,e,n,s,r){let o=new bs,a=new ec,A=new Set,l=[],c=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(g){return A.add(g),g===0?"uv":`uv${g}`}function m(g,w,S,y,B,R){let P=y.fog,U=B.geometry,F=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?y.environment:null,K=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,Q=t.get(g.envMap||F,K),Y=u[g.type],H=n.precision;g.precision!==null&&(H=n.getMaxPrecision(g.precision),H!==g.precision&&qt("WebGLProgram.getParameters:",g.precision,"not supported, using",H,"instead."));let z=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,L=z!==void 0?z.length:0,et=0;U.morphAttributes.position!==void 0&&(et=1),U.morphAttributes.normal!==void 0&&(et=2),U.morphAttributes.color!==void 0&&(et=3);let nt,k,j,gt;if(Y){let It=ai[Y];nt=It.vertexShader,k=It.fragmentShader}else{nt=g.vertexShader,k=g.fragmentShader;let It=a.getVertexShaderStage(g),ne=a.getFragmentShaderStage(g);a.update(g,It,ne),j=It.id,gt=ne.id}let $=i.getRenderTarget(),tt=i.state.buffers.depth.getReversed(),Et=B.isInstancedMesh===!0,pt=B.isBatchedMesh===!0,G=!!g.map,Z=!!g.matcap,J=!!Q,N=J&&Q.isPMREMTexture===!0,it=!!g.aoMap,Bt=!!g.lightMap,Ot=!!g.bumpMap&&g.wireframe===!1,Ut=!!g.normalMap,kt=!!g.displacementMap,Xt=!!g.emissiveMap,te=!!g.metalnessMap,Dt=!!g.roughnessMap,Ht=g.anisotropy>0,W=g.clearcoat>0,ee=g.diffuseRoughness>0,re=g.dispersion>0,fe=g.retroreflectivity>0,D=g.iridescence>0,Yt=g.sheen>0,Ct=g.transmission>0,ot=Ht&&!!g.anisotropyMap,I=W&&!!g.clearcoatMap,E=W&&!!g.clearcoatNormalMap,V=W&&!!g.clearcoatRoughnessMap,ht=ee&&!!g.diffuseRoughnessMap,at=D&&!!g.iridescenceMap,_t=D&&!!g.iridescenceThicknessMap,Mt=Yt&&!!g.sheenColorMap,lt=Yt&&!!g.sheenRoughnessMap,ft=!!g.specularMap,st=!!g.specularColorMap,Tt=!!g.specularIntensityMap,O=Ct&&!!g.transmissionMap,ut=Ct&&!!g.thicknessMap,xt=!!g.gradientMap,vt=!!g.alphaMap,yt=g.alphaTest>0,St=!!g.alphaHash,Gt=!!g.extensions,wt=si;g.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(wt=i.toneMapping);let Kt=N?Q.isCompressedCubeTexture?Q.image[0].mipmaps:Q.mipmaps:null,Nt={shaderID:Y,shaderType:g.type,shaderName:g.name,vertexShader:nt,fragmentShader:k,defines:g.defines,customVertexShaderID:j,customFragmentShaderID:gt,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:H,batching:pt,batchingColor:pt&&B._colorsTexture!==null,instancing:Et,instancingColor:Et&&B.instanceColor!==null,instancingMorph:Et&&B.morphTexture!==null,outputColorSpace:$===null?i.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:he.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:G,matcap:Z,envMap:J,envMapMode:J&&Q.mapping,envMapPMREM:N,envMapMaxLod:N?Kt.length-1:null,envMapSize:N?Kt[0].width:null,aoMap:it,lightMap:Bt,bumpMap:Ot,normalMap:Ut,displacementMap:kt,emissiveMap:Xt,normalMapObjectSpace:Ut&&g.normalMapType===Fh,normalMapTangentSpace:Ut&&g.normalMapType===hA,packedNormalMap:Ut&&g.normalMapType===hA&&k0(g.normalMap.format),metalnessMap:te,roughnessMap:Dt,anisotropy:Ht,anisotropyMap:ot,clearcoat:W,clearcoatMap:I,clearcoatNormalMap:E,clearcoatRoughnessMap:V,diffuseRoughness:ee,diffuseRoughnessMap:ht,dispersion:re,retroreflection:fe,iridescence:D,iridescenceMap:at,iridescenceThicknessMap:_t,sheen:Yt,sheenColorMap:Mt,sheenRoughnessMap:lt,specularMap:ft,specularColorMap:st,specularIntensityMap:Tt,transmission:Ct,transmissionMap:O,thicknessMap:ut,gradientMap:xt,opaque:g.transparent===!1&&g.blending===Fs&&g.alphaToCoverage===!1,alphaMap:vt,alphaTest:yt,alphaHash:St,combine:g.combine,mapUv:G&&p(g.map.channel),aoMapUv:it&&p(g.aoMap.channel),lightMapUv:Bt&&p(g.lightMap.channel),bumpMapUv:Ot&&p(g.bumpMap.channel),normalMapUv:Ut&&p(g.normalMap.channel),displacementMapUv:kt&&p(g.displacementMap.channel),emissiveMapUv:Xt&&p(g.emissiveMap.channel),metalnessMapUv:te&&p(g.metalnessMap.channel),roughnessMapUv:Dt&&p(g.roughnessMap.channel),anisotropyMapUv:ot&&p(g.anisotropyMap.channel),clearcoatMapUv:I&&p(g.clearcoatMap.channel),clearcoatNormalMapUv:E&&p(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&p(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ht&&p(g.diffuseRoughnessMap.channel),iridescenceMapUv:at&&p(g.iridescenceMap.channel),iridescenceThicknessMapUv:_t&&p(g.iridescenceThicknessMap.channel),sheenColorMapUv:Mt&&p(g.sheenColorMap.channel),sheenRoughnessMapUv:lt&&p(g.sheenRoughnessMap.channel),specularMapUv:ft&&p(g.specularMap.channel),specularColorMapUv:st&&p(g.specularColorMap.channel),specularIntensityMapUv:Tt&&p(g.specularIntensityMap.channel),transmissionMapUv:O&&p(g.transmissionMap.channel),thicknessMapUv:ut&&p(g.thicknessMap.channel),alphaMapUv:vt&&p(g.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(Ut||Ht),vertexNormals:!!U.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!U.attributes.uv&&(G||vt),fog:!!P,useFog:g.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||U.attributes.normal===void 0&&Ut===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:tt,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:L,morphTextureStride:et,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:R.filter(It=>It.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&S.length>0,shadowMapType:i.shadowMap.type,toneMapping:wt,decodeVideoTexture:G&&g.map.isVideoTexture===!0&&he.getTransfer(g.map.colorSpace)===we,decodeVideoTextureEmissive:Xt&&g.emissiveMap.isVideoTexture===!0&&he.getTransfer(g.emissiveMap.colorSpace)===we,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Ue,flipSided:g.side===We,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Gt&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Gt&&g.extensions.multiDraw===!0||pt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Nt.vertexUv1s=A.has(1),Nt.vertexUv2s=A.has(2),Nt.vertexUv3s=A.has(3),A.clear(),Nt}function x(g){let w=[];if(g.shaderID?w.push(g.shaderID):(w.push(g.customVertexShaderID),w.push(g.customFragmentShaderID)),g.defines!==void 0)for(let S in g.defines)w.push(S),w.push(g.defines[S]);return g.isRawShaderMaterial===!1&&(h(w,g),d(w,g)),w.push(g.customProgramCacheKey),w.join()}function h(g,w){g.push(w.precision),g.push(w.outputColorSpace),g.push(w.envMapMode),g.push(w.envMapPMREM),g.push(w.envMapMaxLod),g.push(w.envMapSize),g.push(w.mapUv),g.push(w.alphaMapUv),g.push(w.lightMapUv),g.push(w.aoMapUv),g.push(w.bumpMapUv),g.push(w.normalMapUv),g.push(w.displacementMapUv),g.push(w.emissiveMapUv),g.push(w.metalnessMapUv),g.push(w.roughnessMapUv),g.push(w.anisotropyMapUv),g.push(w.clearcoatMapUv),g.push(w.clearcoatNormalMapUv),g.push(w.clearcoatRoughnessMapUv),g.push(w.diffuseRoughnessMapUv),g.push(w.iridescenceMapUv),g.push(w.iridescenceThicknessMapUv),g.push(w.sheenColorMapUv),g.push(w.sheenRoughnessMapUv),g.push(w.specularMapUv),g.push(w.specularColorMapUv),g.push(w.specularIntensityMapUv),g.push(w.transmissionMapUv),g.push(w.thicknessMapUv),g.push(w.combine),g.push(w.fogExp2),g.push(w.sizeAttenuation),g.push(w.morphTargetsCount),g.push(w.numSunLights),g.push(w.numDirLights),g.push(w.numPointLights),g.push(w.numSpotLights),g.push(w.numSpotLightMaps),g.push(w.numHemiLights),g.push(w.numRectAreaLights),g.push(w.numSunLightShadows),g.push(w.numDirLightShadows),g.push(w.numPointLightShadows),g.push(w.numSpotLightShadows),g.push(w.numSpotLightShadowsWithMaps),g.push(w.numLightProbeGrids),g.push(w.shadowMapType),g.push(w.toneMapping),g.push(w.numClippingPlanes),g.push(w.numClipIntersection),g.push(w.depthPacking)}function d(g,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function _(g){let w=u[g.type],S;if(w){let y=ai[w];S=yi.clone(y.uniforms)}else S=g.uniforms;return S}function b(g,w){let S=c.get(w);return S!==void 0?++S.usedTimes:(S=new O0(i,w,g,s),l.push(S),c.set(w,S)),S}function C(g){if(--g.usedTimes===0){let w=l.indexOf(g);l[w]=l[l.length-1],l.pop(),c.delete(g.cacheKey),g.destroy()}}function v(g){a.remove(g)}function M(){a.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:_,acquireProgram:b,releaseProgram:C,releaseShaderCache:v,programs:l,dispose:M}}function z0(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,A){i.get(o)[a]=A}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function V0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function fu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function du(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function a(u,p,m,x,h,d){let _=i[t];return _===void 0?(_={id:u.id,object:u,geometry:p,material:m,materialVariant:o(u),groupOrder:x,renderOrder:u.renderOrder,z:h,group:d},i[t]=_):(_.id=u.id,_.object=u,_.geometry=p,_.material=m,_.materialVariant=o(u),_.groupOrder=x,_.renderOrder=u.renderOrder,_.z=h,_.group=d),t++,_}function A(u,p,m,x,h,d,_){_.reversedDepth===!0&&(h=-h);let b=a(u,p,m,x,h,d);m.transmission>0?n.push(b):m.transparent===!0?s.push(b):e.push(b)}function l(u,p,m,x,h,d){let _=a(u,p,m,x,h,d);m.transmission>0?n.unshift(_):m.transparent===!0?s.unshift(_):e.unshift(_)}function c(u,p){e.length>1&&e.sort(u||V0),n.length>1&&n.sort(p||fu),s.length>1&&s.sort(p||fu)}function f(){for(let u=t,p=i.length;u<p;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:A,unshift:l,finish:f,sort:c}}function W0(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new du,i.set(n,[o])):s>=r.length?(o=new du,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Y0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new X,color:new bt};break;case"SpotLight":e={position:new X,direction:new X,color:new bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new X,color:new bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new X,skyColor:new bt,groundColor:new bt};break;case"RectAreaLight":e={color:new bt,position:new X,halfWidth:new X,halfHeight:new X};break}return i[t.id]=e,e}}}function J0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var K0=0;function X0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function q0(i){let t=new Y0,e=J0(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new X,r=new oe,o=new oe;function a(l){let c=0,f=0,u=0,p=0,m=0,x=0,h=0,d=0,_=0,b=0,C=0,v=0,M=0,g=0,w=0,S=0;l.sort(X0);for(let B=0,R=l.length;B<R;B++){let P=l[B],U=P.color,F=P.intensity,K=P.distance,Q=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Ni?Q=P.shadow.map.texture:Q=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)c+=U.r*F,f+=U.g*F,u+=U.b*F;else if(P.isSunLight){let Y=t.get(P);if(Y.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let H=P.shadow,z=e.get(P);z.shadowIntensity=H.intensity,z.shadowBias=H.bias,z.shadowNormalBias=H.normalBias,z.shadowRadius=H.radius,z.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),n.sunShadow[m]=z,n.sunShadowMap[m]=Q;let L=H.getViewportCount();for(let et=0;et<L;et++)n.sunShadowMatrix[x+et]=H.getMatrix(et),n.sunShadowCascade[x+et]=H._cascadeData[et];x+=L,m++}n.sun[p]=Y,p++}else if(P.isDirectionalLight){let Y=t.get(P);if(Y.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let H=P.shadow,z=e.get(P);z.shadowIntensity=H.intensity,z.shadowBias=H.bias,z.shadowNormalBias=H.normalBias,z.shadowRadius=H.radius,z.shadowMapSize=H.mapSize,n.directionalShadow[h]=z,n.directionalShadowMap[h]=Q,n.directionalShadowMatrix[h]=P.shadow.matrix,v++}n.directional[h]=Y,h++}else if(P.isSpotLight){let Y=t.get(P);Y.position.setFromMatrixPosition(P.matrixWorld),Y.color.copy(U).multiplyScalar(F),Y.distance=K,Y.coneCos=Math.cos(P.angle),Y.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),Y.decay=P.decay,n.spot[_]=Y;let H=P.shadow;if(P.map&&(n.spotLightMap[w]=P.map,w++,H.updateMatrices(P),P.castShadow&&S++),n.spotLightMatrix[_]=H.matrix,P.castShadow){let z=e.get(P);z.shadowIntensity=H.intensity,z.shadowBias=H.bias,z.shadowNormalBias=H.normalBias,z.shadowRadius=H.radius,z.shadowMapSize=H.mapSize,n.spotShadow[_]=z,n.spotShadowMap[_]=Q,g++}_++}else if(P.isRectAreaLight){let Y=t.get(P);Y.color.copy(U).multiplyScalar(F),Y.halfWidth.set(P.width*.5,0,0),Y.halfHeight.set(0,P.height*.5,0),n.rectArea[b]=Y,b++}else if(P.isPointLight){let Y=t.get(P);if(Y.color.copy(P.color).multiplyScalar(P.intensity),Y.distance=P.distance,Y.decay=P.decay,P.castShadow){let H=P.shadow,z=e.get(P);z.shadowIntensity=H.intensity,z.shadowBias=H.bias,z.shadowNormalBias=H.normalBias,z.shadowRadius=H.radius,z.shadowMapSize=H.mapSize,z.shadowCameraNear=H.camera.near,z.shadowCameraFar=H.camera.far,n.pointShadow[d]=z,n.pointShadowMap[d]=Q,n.pointShadowMatrix[d]=P.shadow.matrix,M++}n.point[d]=Y,d++}else if(P.isHemisphereLight){let Y=t.get(P);Y.skyColor.copy(P.color).multiplyScalar(F),Y.groundColor.copy(P.groundColor).multiplyScalar(F),n.hemi[C]=Y,C++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Lt.LTC_FLOAT_1,n.rectAreaLTC2=Lt.LTC_FLOAT_2):(n.rectAreaLTC1=Lt.LTC_HALF_1,n.rectAreaLTC2=Lt.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=f,n.ambient[2]=u;let y=n.hash;(y.sunLength!==p||y.directionalLength!==h||y.pointLength!==d||y.spotLength!==_||y.rectAreaLength!==b||y.hemiLength!==C||y.numSunShadows!==m||y.numDirectionalShadows!==v||y.numPointShadows!==M||y.numSpotShadows!==g||y.numSpotMaps!==w)&&(n.sun.length=p,n.directional.length=h,n.spot.length=_,n.rectArea.length=b,n.point.length=d,n.hemi.length=C,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.directionalShadowMatrix.length=v,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+w-S,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=S,y.sunLength=p,y.directionalLength=h,y.pointLength=d,y.spotLength=_,y.rectAreaLength=b,y.hemiLength=C,y.numSunShadows=m,y.numDirectionalShadows=v,y.numPointShadows=M,y.numSpotShadows=g,y.numSpotMaps=w,n.version=K0++)}function A(l,c){let f=0,u=0,p=0,m=0,x=0,h=0,d=c.matrixWorldInverse;for(let _=0,b=l.length;_<b;_++){let C=l[_];if(C.isSunLight){let v=n.sun[f];v.direction.setFromMatrixPosition(C.matrixWorld),v.direction.transformDirection(d),f++}else if(C.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(d),u++}else if(C.isSpotLight){let v=n.spot[m];v.position.setFromMatrixPosition(C.matrixWorld),v.position.applyMatrix4(d),v.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(d),m++}else if(C.isRectAreaLight){let v=n.rectArea[x];v.position.setFromMatrixPosition(C.matrixWorld),v.position.applyMatrix4(d),o.identity(),r.copy(C.matrixWorld),r.premultiply(d),o.extractRotation(r),v.halfWidth.set(C.width*.5,0,0),v.halfHeight.set(0,C.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),x++}else if(C.isPointLight){let v=n.point[p];v.position.setFromMatrixPosition(C.matrixWorld),v.position.applyMatrix4(d),p++}else if(C.isHemisphereLight){let v=n.hemi[h];v.direction.setFromMatrixPosition(C.matrixWorld),v.direction.transformDirection(d),h++}}}return{setup:a,setupView:A,state:n}}function pu(i){let t=new q0(i),e=[],n=[],s=[];function r(f){c.camera=f,e.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function a(f){n.push(f)}function A(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function l(f){t.setupView(e,f)}let c={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:c,setupLights:A,setupLightsView:l,pushLight:o,pushShadow:a}}function Z0(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new pu(i),t.set(s,[a])):r>=o.length?(a=new pu(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var j0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$0=`uniform sampler2D shadow_pass;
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
}`,t1=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],e1=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],mu=new oe,Wr=new X,Xl=new X;function n1(i,t,e){let n=new Di,s=new Ft,r=new Ft,o=new ge,a=new fa,A=new da,l={},c=e.maxTextureSize,f={[ii]:We,[We]:ii,[Ue]:Ue},u=new me({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ft},radius:{value:4}},vertexShader:j0,fragmentShader:$0}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let m=new be;m.setAttribute("position",new Le(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ue(m,u),h=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ns;let d=this.type;this.render=function(M,g,w){if(h.enabled===!1||h.autoUpdate===!1&&h.needsUpdate===!1||M.length===0)return;this.type===uh&&(qt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ns);let S=i.getRenderTarget(),y=i.getActiveCubeFace(),B=i.getActiveMipmapLevel(),R=i.state;R.setBlending(Mi),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let P=d!==this.type;P&&g.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(F=>F.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,F=M.length;U<F;U++){let K=M[U],Q=K.shadow;if(Q===void 0){qt("WebGLShadowMap:",K,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;s.copy(Q.mapSize);let Y=Q.getFrameExtents();s.multiply(Y),r.copy(Q.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/Y.x),s.x=r.x*Y.x,Q.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/Y.y),s.y=r.y*Y.y,Q.mapSize.y=r.y));let H=i.state.buffers.depth.getReversed();if(Q.camera._reversedDepth=H,Q.map===null||P===!0){if(Q.map!==null&&(Q.map.depthTexture!==null&&(Q.map.depthTexture.dispose(),Q.map.depthTexture=null),Q.map.dispose()),this.type===Us){if(K.isPointLight){qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Q.map=new Oe(s.x,s.y,{format:Ni,type:Je,minFilter:dn,magFilter:dn,generateMipmaps:!1}),Q.map.texture.name=K.name+".shadowMap",Q.map.depthTexture=new gi(s.x,s.y,gn),Q.map.depthTexture.name=K.name+".shadowMapDepth",Q.map.depthTexture.format=Zn,Q.map.depthTexture.compareFunction=null,Q.map.depthTexture.minFilter=Re,Q.map.depthTexture.magFilter=Re}else K.isPointLight?(Q.map=new Jr(s.x),Q.map.depthTexture=new gr(s.x,zn)):(Q.map=new Oe(s.x,s.y),Q.map.depthTexture=new gi(s.x,s.y,zn)),Q.map.depthTexture.name=K.name+".shadowMap",Q.map.depthTexture.format=Zn,this.type===ns?(Q.map.depthTexture.compareFunction=H?Rl:Dl,Q.map.depthTexture.minFilter=dn,Q.map.depthTexture.magFilter=dn):(Q.map.depthTexture.compareFunction=null,Q.map.depthTexture.minFilter=Re,Q.map.depthTexture.magFilter=Re);Q.camera.updateProjectionMatrix()}Q.map.isWebGLCubeRenderTarget!==!0&&(Q.map.width!==s.x||Q.map.height!==s.y)&&Q.map.setSize(s.x,s.y);let z=Q.map.isWebGLCubeRenderTarget?6:Q.getViewportCount();K.isPointLight!==!0&&Q.updateMatrices(K,w);let L=(Q.camera.layers.mask&4294967294)!==0?Q.camera.layers:w.layers;for(let et=0;et<z;et++){let nt=Q.getCamera(et);if(K.isPointLight){let k=Q.camera,j=Q.matrix,gt=K.distance||k.far;gt!==k.far&&(k.far=gt,k.updateProjectionMatrix()),Wr.setFromMatrixPosition(K.matrixWorld),k.position.copy(Wr),Xl.copy(k.position),Xl.add(t1[et]),k.up.copy(e1[et]),k.lookAt(Xl),k.updateMatrixWorld(),j.makeTranslation(-Wr.x,-Wr.y,-Wr.z),mu.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),Q._frustum.setFromProjectionMatrix(mu,k.coordinateSystem,k.reversedDepth)}if(Q.map.isWebGLCubeRenderTarget)i.setRenderTarget(Q.map,et),i.clear();else{et===0&&(i.setRenderTarget(Q.map),i.clear());let k=Q.getViewport(et);o.set(r.x*k.x,r.y*k.y,r.x*k.z,r.y*k.w),R.viewport(o)}n=Q.getFrustum(et),C(g,w,nt,K,L,this.type)}Q.isPointLightShadow!==!0&&this.type===Us&&_(Q,w),Q.needsUpdate=!1}d=this.type,h.needsUpdate=!1,i.setRenderTarget(S,y,B)};function _(M,g){let w=t.update(x);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null?M.mapPass=new Oe(s.x,s.y,{format:Ni,type:Je}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),u.uniforms.shadow_pass.value=M.map.depthTexture,u.uniforms.resolution.value.set(M.map.width,M.map.height),u.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(g,null,w,u,x,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value.set(M.map.width,M.map.height),p.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(g,null,w,p,x,null)}function b(M,g,w,S){let y=null,B=w.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(B!==void 0)y=B;else if(y=w.isPointLight===!0?A:a,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let R=y.uuid,P=g.uuid,U=l[R];U===void 0&&(U={},l[R]=U);let F=U[P];F===void 0&&(F=y.clone(),U[P]=F,g.addEventListener("dispose",v)),y=F}if(y.visible=g.visible,y.wireframe=g.wireframe,S===Us?y.side=g.shadowSide!==null?g.shadowSide:g.side:y.side=g.shadowSide!==null?g.shadowSide:f[g.side],y.alphaMap=g.alphaMap,y.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,y.map=g.map,y.clipShadows=g.clipShadows,y.clippingPlanes=g.clippingPlanes,y.clipIntersection=g.clipIntersection,y.displacementMap=g.displacementMap,y.displacementScale=g.displacementScale,y.displacementBias=g.displacementBias,y.wireframeLinewidth=g.wireframeLinewidth,y.linewidth=g.linewidth,w.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let R=i.properties.get(y);R.light=w}return y}function C(M,g,w,S,y,B){if(M.visible===!1)return;if(M.layers.test(y)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&B===Us)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,M.matrixWorld);let U=t.update(M),F=M.material;if(Array.isArray(F)){let K=U.groups;for(let Q=0,Y=K.length;Q<Y;Q++){let H=K[Q],z=F[H.materialIndex];if(z&&z.visible){let L=b(M,z,S,B);M.onBeforeShadow(i,M,g,w,U,L,H),i.renderBufferDirect(w,null,U,L,M,H),M.onAfterShadow(i,M,g,w,U,L,H)}}}else if(F.visible){let K=b(M,F,S,B);M.onBeforeShadow(i,M,g,w,U,K,null),i.renderBufferDirect(w,null,U,K,M,null),M.onAfterShadow(i,M,g,w,U,K,null)}}let P=M.children;for(let U=0,F=P.length;U<F;U++)C(P[U],g,w,S,y,B)}function v(M){M.target.removeEventListener("dispose",v);for(let w in l){let S=l[w],y=M.target.uuid;y in S&&(S[y].dispose(),delete S[y])}}}function i1(i,t){function e(){let O=!1,ut=new ge,xt=null,vt=new ge(0,0,0,0);return{setMask:function(yt){xt!==yt&&!O&&(i.colorMask(yt,yt,yt,yt),xt=yt)},setLocked:function(yt){O=yt},setClear:function(yt,St,Gt,wt,Kt){Kt===!0&&(yt*=wt,St*=wt,Gt*=wt),ut.set(yt,St,Gt,wt),vt.equals(ut)===!1&&(i.clearColor(yt,St,Gt,wt),vt.copy(ut))},reset:function(){O=!1,xt=null,vt.set(-1,0,0,0)}}}function n(){let O=!1,ut=!1,xt=null,vt=null,yt=null;return{setReversed:function(St){if(ut!==St){let Gt=t.get("EXT_clip_control");St?Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.ZERO_TO_ONE_EXT):Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.NEGATIVE_ONE_TO_ONE_EXT),ut=St;let wt=yt;yt=null,this.setClear(wt)}},getReversed:function(){return ut},setTest:function(St){St?tt(i.DEPTH_TEST):Et(i.DEPTH_TEST)},setMask:function(St){xt!==St&&!O&&(i.depthMask(St),xt=St)},setFunc:function(St){if(ut&&(St=Yh[St]),vt!==St){switch(St){case ko:i.depthFunc(i.NEVER);break;case Ho:i.depthFunc(i.ALWAYS);break;case zo:i.depthFunc(i.LESS);break;case Es:i.depthFunc(i.LEQUAL);break;case Vo:i.depthFunc(i.EQUAL);break;case Wo:i.depthFunc(i.GEQUAL);break;case Yo:i.depthFunc(i.GREATER);break;case Jo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}vt=St}},setLocked:function(St){O=St},setClear:function(St){yt!==St&&(yt=St,ut&&(St=1-St),i.clearDepth(St))},reset:function(){O=!1,xt=null,vt=null,yt=null,ut=!1}}}function s(){let O=!1,ut=null,xt=null,vt=null,yt=null,St=null,Gt=null,wt=null,Kt=null;return{setTest:function(Nt){O||(Nt?tt(i.STENCIL_TEST):Et(i.STENCIL_TEST))},setMask:function(Nt){ut!==Nt&&!O&&(i.stencilMask(Nt),ut=Nt)},setFunc:function(Nt,It,ne){(xt!==Nt||vt!==It||yt!==ne)&&(i.stencilFunc(Nt,It,ne),xt=Nt,vt=It,yt=ne)},setOp:function(Nt,It,ne){(St!==Nt||Gt!==It||wt!==ne)&&(i.stencilOp(Nt,It,ne),St=Nt,Gt=It,wt=ne)},setLocked:function(Nt){O=Nt},setClear:function(Nt){Kt!==Nt&&(i.clearStencil(Nt),Kt=Nt)},reset:function(){O=!1,ut=null,xt=null,vt=null,yt=null,St=null,Gt=null,wt=null,Kt=null}}}let r=new e,o=new n,a=new s,A={},l=new WeakMap,c={},f={},u={},p=new WeakMap,m=[],x=null,h=!1,d=null,_=null,b=null,C=null,v=null,M=null,g=null,w=new bt(0,0,0),S=0,y=!1,B=null,R=null,P=null,U=null,F=null,K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Q=!1,Y=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(H)[1]),Q=Y>=1):H.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),Q=Y>=2);let z=null,L={},et=i.getParameter(i.SCISSOR_BOX),nt=i.getParameter(i.VIEWPORT),k=new ge().fromArray(et),j=new ge().fromArray(nt);function gt(O,ut,xt,vt){let yt=new Uint8Array(4),St=i.createTexture();i.bindTexture(O,St),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Gt=0;Gt<xt;Gt++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(ut,0,i.RGBA,1,1,vt,0,i.RGBA,i.UNSIGNED_BYTE,yt):i.texImage2D(ut+Gt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,yt);return St}let $={};$[i.TEXTURE_2D]=gt(i.TEXTURE_2D,i.TEXTURE_2D,1),$[i.TEXTURE_CUBE_MAP]=gt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[i.TEXTURE_2D_ARRAY]=gt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),$[i.TEXTURE_3D]=gt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),tt(i.DEPTH_TEST),o.setFunc(Es),Ut(!1),kt(gl),tt(i.CULL_FACE),Bt(Mi);function tt(O){c[O]!==!0&&(i.enable(O),c[O]=!0)}function Et(O){c[O]!==!1&&(i.disable(O),c[O]=!1)}function pt(O,ut){return O===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===ut&&u[i.READ_FRAMEBUFFER]===ut?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ut),u[i.DRAW_FRAMEBUFFER]=ut,u[i.READ_FRAMEBUFFER]=ut,!0):u[O]===ut?!1:(i.bindFramebuffer(O,ut),u[O]=ut,!0)}function G(O){return O===i.FRAMEBUFFER&&(O=i.DRAW_FRAMEBUFFER),u[O]||null}function Z(O,ut){let xt=m,vt=!1;if(O){xt=p.get(ut),xt===void 0&&(xt=[],p.set(ut,xt));let yt=O.textures;if(xt.length!==yt.length||xt[0]!==i.COLOR_ATTACHMENT0){for(let St=0,Gt=yt.length;St<Gt;St++)xt[St]=i.COLOR_ATTACHMENT0+St;xt.length=yt.length,vt=!0}}else xt[0]!==i.BACK&&(xt[0]=i.BACK,vt=!0);vt&&i.drawBuffers(xt)}function J(O){return x!==O?(i.useProgram(O),x=O,!0):!1}let N={[is]:i.FUNC_ADD,[dh]:i.FUNC_SUBTRACT,[ph]:i.FUNC_REVERSE_SUBTRACT};N[mh]=i.MIN,N[gh]=i.MAX;let it={[xh]:i.ZERO,[wh]:i.ONE,[Mh]:i.SRC_COLOR,[Ml]:i.SRC_ALPHA,[Ch]:i.SRC_ALPHA_SATURATE,[Eh]:i.DST_COLOR,[vh]:i.DST_ALPHA,[_h]:i.ONE_MINUS_SRC_COLOR,[_l]:i.ONE_MINUS_SRC_ALPHA,[Sh]:i.ONE_MINUS_DST_COLOR,[yh]:i.ONE_MINUS_DST_ALPHA,[Bh]:i.CONSTANT_COLOR,[bh]:i.ONE_MINUS_CONSTANT_COLOR,[Th]:i.CONSTANT_ALPHA,[Ih]:i.ONE_MINUS_CONSTANT_ALPHA};function Bt(O,ut,xt,vt,yt,St,Gt,wt,Kt,Nt){if(O===Mi){h===!0&&(Et(i.BLEND),h=!1);return}if(h===!1&&(tt(i.BLEND),h=!0),O!==fh){if(O!==d||Nt!==y){if((_!==is||v!==is)&&(i.blendEquation(i.FUNC_ADD),_=is,v=is),Nt)switch(O){case Fs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ye:i.blendFunc(i.ONE,i.ONE);break;case xl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case wl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:jt("WebGLState: Invalid blending: ",O);break}else switch(O){case Fs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ye:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case xl:jt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case wl:jt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:jt("WebGLState: Invalid blending: ",O);break}b=null,C=null,M=null,g=null,w.set(0,0,0),S=0,d=O,y=Nt}return}yt=yt||ut,St=St||xt,Gt=Gt||vt,(ut!==_||yt!==v)&&(i.blendEquationSeparate(N[ut],N[yt]),_=ut,v=yt),(xt!==b||vt!==C||St!==M||Gt!==g)&&(i.blendFuncSeparate(it[xt],it[vt],it[St],it[Gt]),b=xt,C=vt,M=St,g=Gt),(wt.equals(w)===!1||Kt!==S)&&(i.blendColor(wt.r,wt.g,wt.b,Kt),w.copy(wt),S=Kt),d=O,y=!1}function Ot(O,ut){O.side===Ue?Et(i.CULL_FACE):tt(i.CULL_FACE);let xt=O.side===We;ut&&(xt=!xt),Ut(xt),O.blending===Fs&&O.transparent===!1?Bt(Mi):Bt(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let vt=O.stencilWrite;a.setTest(vt),vt&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),te(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?tt(i.SAMPLE_ALPHA_TO_COVERAGE):Et(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ut(O){B!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),B=O)}function kt(O){O!==ch?(tt(i.CULL_FACE),O!==R&&(O===gl?i.cullFace(i.BACK):O===hh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Et(i.CULL_FACE),R=O}function Xt(O){O!==P&&(Q&&i.lineWidth(O),P=O)}function te(O,ut,xt){O?(tt(i.POLYGON_OFFSET_FILL),(U!==ut||F!==xt)&&(U=ut,F=xt,o.getReversed()&&(ut=-ut,xt=-xt),i.polygonOffset(ut,xt))):Et(i.POLYGON_OFFSET_FILL)}function Dt(O){O?tt(i.SCISSOR_TEST):Et(i.SCISSOR_TEST)}function Ht(O){O===void 0&&(O=i.TEXTURE0+K-1),z!==O&&(i.activeTexture(O),z=O)}function W(O,ut,xt){xt===void 0&&(z===null?xt=i.TEXTURE0+K-1:xt=z);let vt=L[xt];vt===void 0&&(vt={type:void 0,texture:void 0},L[xt]=vt),(vt.type!==O||vt.texture!==ut)&&(z!==xt&&(i.activeTexture(xt),z=xt),i.bindTexture(O,ut||$[O]),vt.type=O,vt.texture=ut)}function ee(){let O=L[z];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function re(){try{i.compressedTexImage2D(...arguments)}catch(O){jt("WebGLState:",O)}}function fe(){try{i.compressedTexImage3D(...arguments)}catch(O){jt("WebGLState:",O)}}function D(){try{i.texSubImage2D(...arguments)}catch(O){jt("WebGLState:",O)}}function Yt(){try{i.texSubImage3D(...arguments)}catch(O){jt("WebGLState:",O)}}function Ct(){try{i.compressedTexSubImage2D(...arguments)}catch(O){jt("WebGLState:",O)}}function ot(){try{i.compressedTexSubImage3D(...arguments)}catch(O){jt("WebGLState:",O)}}function I(){try{i.texStorage2D(...arguments)}catch(O){jt("WebGLState:",O)}}function E(){try{i.texStorage3D(...arguments)}catch(O){jt("WebGLState:",O)}}function V(){try{i.texImage2D(...arguments)}catch(O){jt("WebGLState:",O)}}function ht(){try{i.texImage3D(...arguments)}catch(O){jt("WebGLState:",O)}}function at(O){return f[O]!==void 0?f[O]:i.getParameter(O)}function _t(O,ut){f[O]!==ut&&(i.pixelStorei(O,ut),f[O]=ut)}function Mt(O){k.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),k.copy(O))}function lt(O){j.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),j.copy(O))}function ft(O,ut){let xt=l.get(ut);xt===void 0&&(xt=new WeakMap,l.set(ut,xt));let vt=xt.get(O);vt===void 0&&(vt=i.getUniformBlockIndex(ut,O.name),i.uniformBlockBinding(ut,vt,vt),xt.set(O,vt))}function st(O,ut,xt){let yt=l.get(ut).get(O);A[yt]!==xt&&(i.bindBufferBase(i.UNIFORM_BUFFER,yt,xt),A[yt]=xt)}function Tt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),c={},f={},z=null,L={},u={},A={},p=new WeakMap,m=[],x=null,h=!1,d=null,_=null,b=null,C=null,v=null,M=null,g=null,w=new bt(0,0,0),S=0,y=!1,B=null,R=null,P=null,U=null,F=null,k.set(0,0,i.canvas.width,i.canvas.height),j.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:tt,disable:Et,bindFramebuffer:pt,getBoundFramebuffer:G,drawBuffers:Z,useProgram:J,setBlending:Bt,setMaterial:Ot,setFlipSided:Ut,setCullFace:kt,setLineWidth:Xt,setPolygonOffset:te,setScissorTest:Dt,activeTexture:Ht,bindTexture:W,unbindTexture:ee,compressedTexImage2D:re,compressedTexImage3D:fe,texImage2D:V,texImage3D:ht,pixelStorei:_t,getParameter:at,updateUBOMapping:ft,uniformBlockBinding:st,texStorage2D:I,texStorage3D:E,texSubImage2D:D,texSubImage3D:Yt,compressedTexSubImage2D:Ct,compressedTexSubImage3D:ot,scissor:Mt,viewport:lt,reset:Tt}}function s1(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,A=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ft,c=new WeakMap,f=new Set,u,p=new WeakMap,m=new Set,x=new FinalizationRegistry(I=>m.delete(I)),h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(I,E){return h?new OffscreenCanvas(I,E):cr("canvas")}function _(I,E,V){let ht=1,at=ot(I);if((at.width>V||at.height>V)&&(ht=V/Math.max(at.width,at.height)),ht<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let _t=Math.floor(ht*at.width),Mt=Math.floor(ht*at.height);u===void 0&&(u=d(_t,Mt));let lt=E?d(_t,Mt):u;return lt.width=_t,lt.height=Mt,lt.getContext("2d").drawImage(I,0,0,_t,Mt),qt("WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+_t+"x"+Mt+")."),lt}else return"data"in I&&qt("WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),I;return I}function b(I){return I.type===gn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function C(I){i.generateMipmap(I)}function v(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(I,E,V,ht,at,_t=!1){if(I!==null){if(i[I]!==void 0)return i[I];qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Mt;ht&&(Mt=t.get("EXT_texture_norm16"),Mt||qt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let lt=E;if(E===i.RED&&(V===i.FLOAT&&(lt=i.R32F),V===i.HALF_FLOAT&&(lt=i.R16F),V===i.UNSIGNED_BYTE&&(lt=i.R8),V===i.UNSIGNED_SHORT&&Mt&&(lt=Mt.R16_EXT),V===i.SHORT&&Mt&&(lt=Mt.R16_SNORM_EXT)),E===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(lt=i.R8UI),V===i.UNSIGNED_SHORT&&(lt=i.R16UI),V===i.UNSIGNED_INT&&(lt=i.R32UI),V===i.BYTE&&(lt=i.R8I),V===i.SHORT&&(lt=i.R16I),V===i.INT&&(lt=i.R32I)),E===i.RG&&(V===i.FLOAT&&(lt=i.RG32F),V===i.HALF_FLOAT&&(lt=i.RG16F),V===i.UNSIGNED_BYTE&&(lt=i.RG8),V===i.UNSIGNED_SHORT&&Mt&&(lt=Mt.RG16_EXT),V===i.SHORT&&Mt&&(lt=Mt.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(lt=i.RG8UI),V===i.UNSIGNED_SHORT&&(lt=i.RG16UI),V===i.UNSIGNED_INT&&(lt=i.RG32UI),V===i.BYTE&&(lt=i.RG8I),V===i.SHORT&&(lt=i.RG16I),V===i.INT&&(lt=i.RG32I)),E===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(lt=i.RGB8UI),V===i.UNSIGNED_SHORT&&(lt=i.RGB16UI),V===i.UNSIGNED_INT&&(lt=i.RGB32UI),V===i.BYTE&&(lt=i.RGB8I),V===i.SHORT&&(lt=i.RGB16I),V===i.INT&&(lt=i.RGB32I)),E===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(lt=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(lt=i.RGBA16UI),V===i.UNSIGNED_INT&&(lt=i.RGBA32UI),V===i.BYTE&&(lt=i.RGBA8I),V===i.SHORT&&(lt=i.RGBA16I),V===i.INT&&(lt=i.RGBA32I)),E===i.RGB&&(V===i.UNSIGNED_SHORT&&Mt&&(lt=Mt.RGB16_EXT),V===i.SHORT&&Mt&&(lt=Mt.RGB16_SNORM_EXT),V===i.UNSIGNED_INT_5_9_9_9_REV&&(lt=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(lt=i.R11F_G11F_B10F)),E===i.RGBA){let ft=_t?lr:he.getTransfer(at);V===i.FLOAT&&(lt=i.RGBA32F),V===i.HALF_FLOAT&&(lt=i.RGBA16F),V===i.UNSIGNED_BYTE&&(lt=ft===we?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT&&Mt&&(lt=Mt.RGBA16_EXT),V===i.SHORT&&Mt&&(lt=Mt.RGBA16_SNORM_EXT),V===i.UNSIGNED_SHORT_4_4_4_4&&(lt=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(lt=i.RGB5_A1)}return(lt===i.R16F||lt===i.R32F||lt===i.RG16F||lt===i.RG32F||lt===i.RGBA16F||lt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),lt}function g(I,E){let V;return I?E===null||E===zn||E===rs?V=i.DEPTH24_STENCIL8:E===gn?V=i.DEPTH32F_STENCIL8:E===Ls&&(V=i.DEPTH24_STENCIL8,qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===zn||E===rs?V=i.DEPTH_COMPONENT24:E===gn?V=i.DEPTH_COMPONENT32F:E===Ls&&(V=i.DEPTH_COMPONENT16),V}function w(I,E){return b(I)===!0||I.isFramebufferTexture&&I.minFilter!==Re&&I.minFilter!==dn?Math.log2(Math.max(E.width,E.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?E.mipmaps.length:1}function S(I){let E=new WeakRef(I);n.get(I).__ref=E,m.add(E),x.register(I,E,E)}function y(I){let E=n.get(I).__ref;E!==void 0&&(m.delete(E),x.unregister(E))}function B(I){P(I.target)}function R(I){U(I.target)}function P(I){I.removeEventListener("dispose",B),y(I),K(I),I.isVideoTexture&&c.delete(I),I.isHTMLTexture&&f.delete(I)}function U(I){I.removeEventListener("dispose",R),y(I),Y(I)}function F(){for(let I of m){let E=I.deref();E!==void 0&&(E.isRenderTarget===!0?U(E):P(E))}m.clear(),f.clear()}function K(I){let E=n.get(I);if(E.__webglInit===void 0)return;let V=I.source,ht=p.get(V);if(ht){let at=ht[E.__cacheKey];at.usedTimes--,at.usedTimes===0&&Q(I),Object.keys(ht).length===0&&p.delete(V)}n.remove(I)}function Q(I){let E=n.get(I);i.deleteTexture(E.__webglTexture);let V=I.source,ht=p.get(V);delete ht[E.__cacheKey],o.memory.textures--}function Y(I){let E=n.get(I);E.__depthDisposeCallback&&E.__depthDisposeCallback();let V=I.depthTexture;if(V&&V.renderTarget===I&&P(V),I.isWebGLCubeRenderTarget)for(let at=0;at<6;at++){if(Array.isArray(E.__webglFramebuffer[at]))for(let _t=0;_t<E.__webglFramebuffer[at].length;_t++)i.deleteFramebuffer(E.__webglFramebuffer[at][_t]);else i.deleteFramebuffer(E.__webglFramebuffer[at]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[at])}else{if(Array.isArray(E.__webglFramebuffer))for(let at=0;at<E.__webglFramebuffer.length;at++)i.deleteFramebuffer(E.__webglFramebuffer[at]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let at=0;at<E.__webglColorRenderbuffer.length;at++)E.__webglColorRenderbuffer[at]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[at]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let ht=I.textures;for(let at=0,_t=ht.length;at<_t;at++){let Mt=n.get(ht[at]);Mt.__webglTexture&&(i.deleteTexture(Mt.__webglTexture),o.memory.textures--),n.remove(ht[at])}n.remove(I)}let H=0;function z(){H=0}function L(){return H}function et(I){H=I}function nt(){let I=H;return I>=s.maxTextures&&qt("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,I}function k(I){let E=[];return E.push(I.wrapS),E.push(I.wrapT),E.push(I.wrapR||0),E.push(I.magFilter),E.push(I.minFilter),E.push(I.anisotropy),E.push(I.internalFormat),E.push(I.format),E.push(I.type),E.push(I.generateMipmaps),E.push(I.mipmapsAutoUpdate),E.push(I.premultiplyAlpha),E.push(I.flipY),E.push(I.unpackAlignment),E.push(I.colorSpace),E.join()}function j(I,E){let V=n.get(I);if(I.isVideoTexture&&Yt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&V.__version!==I.version){let ht=I.image;if(ht===null)qt("WebGLRenderer: Texture marked for update but no image data found.");else if(ht.complete===!1)qt("WebGLRenderer: Texture marked for update but image is incomplete");else{Bt(V,I,E);return}}else I.isExternalTexture&&(V.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+E)}function gt(I,E){let V=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&V.__version!==I.version){Bt(V,I,E);return}else I.isExternalTexture&&(V.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+E)}function $(I,E){let V=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&V.__version!==I.version){Bt(V,I,E);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+E)}function tt(I,E){let V=n.get(I);if(I.version>0&&V.__version!==I.version){Ot(V,I,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+E)}let Et={[Ko]:i.REPEAT,[qn]:i.CLAMP_TO_EDGE,[Xo]:i.MIRRORED_REPEAT},pt={[Re]:i.NEAREST,[Ba]:i.NEAREST_MIPMAP_NEAREST,[El]:i.NEAREST_MIPMAP_LINEAR,[dn]:i.LINEAR,[Ph]:i.LINEAR_MIPMAP_NEAREST,[ss]:i.LINEAR_MIPMAP_LINEAR},G={[Nh]:i.NEVER,[Pl]:i.ALWAYS,[Qh]:i.LESS,[Dl]:i.LEQUAL,[Oh]:i.EQUAL,[Rl]:i.GEQUAL,[Gh]:i.GREATER,[kh]:i.NOTEQUAL};function Z(I,E){let V=E.magFilter,ht=E.minFilter;if(E.type===gn&&E.format!==Zn&&E.format!==ri&&t.has("OES_texture_float_linear")===!1&&((V!==Re||ht!==Re&&ht!==Ba)&&Dn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),V=Re,ht=ht!==Re&&ht!==dn&&E.mipmaps.length>0?Ba:Re),i.texParameteri(I,i.TEXTURE_WRAP_S,Et[E.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,Et[E.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,Et[E.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,pt[V]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,pt[ht]),E.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,G[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Re||E.minFilter!==El&&E.minFilter!==ss||E.type===gn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let at=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,at.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function J(I,E){let V=!1;I.__webglInit===void 0&&(I.__webglInit=!0,E.addEventListener("dispose",B),S(E));let ht=E.source,at=p.get(ht);at===void 0&&(at={},p.set(ht,at));let _t=k(E);if(_t!==I.__cacheKey){at[_t]===void 0&&(at[_t]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,V=!0),at[_t].usedTimes++;let Mt=at[I.__cacheKey];Mt!==void 0&&(at[I.__cacheKey].usedTimes--,Mt.usedTimes===0&&Q(E)),I.__cacheKey=_t,I.__webglTexture=at[_t].texture}return V}function N(I,E,V){return Math.floor(Math.floor(I/V)/E)}function it(I,E,V,ht){let _t=I.updateRanges;if(_t.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,V,ht,E.data);else{_t.sort((Tt,O)=>Tt.start-O.start);let Mt=0;for(let Tt=1;Tt<_t.length;Tt++){let O=_t[Mt],ut=_t[Tt],xt=O.start+O.count,vt=N(ut.start,E.width,4),yt=N(O.start,E.width,4);ut.start<=xt+1&&vt===yt&&N(ut.start+ut.count-1,E.width,4)===vt?O.count=Math.max(O.count,ut.start+ut.count-O.start):(++Mt,_t[Mt]=ut)}_t.length=Mt+1;let lt=e.getParameter(i.UNPACK_ROW_LENGTH),ft=e.getParameter(i.UNPACK_SKIP_PIXELS),st=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let Tt=0,O=_t.length;Tt<O;Tt++){let ut=_t[Tt],xt=Math.floor(ut.start/4),vt=Math.ceil(ut.count/4),yt=xt%E.width,St=Math.floor(xt/E.width),Gt=vt,wt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,yt),e.pixelStorei(i.UNPACK_SKIP_ROWS,St),e.texSubImage2D(i.TEXTURE_2D,0,yt,St,Gt,wt,V,ht,E.data)}I.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,lt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,ft),e.pixelStorei(i.UNPACK_SKIP_ROWS,st)}}function Bt(I,E,V){let ht=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ht=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ht=i.TEXTURE_3D);let at=J(I,E),_t=E.source;e.bindTexture(ht,I.__webglTexture,i.TEXTURE0+V);let Mt=n.get(_t);if(_t.version!==Mt.__version||at===!0){if(e.activeTexture(i.TEXTURE0+V),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let wt=he.getPrimaries(he.workingColorSpace),Kt=E.colorSpace===vi?null:he.getPrimaries(E.colorSpace),Nt=E.colorSpace===vi||wt===Kt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt)}e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let ft=_(E.image,!1,s.maxTextureSize);ft=Ct(E,ft);let st=r.convert(E.format,E.colorSpace),Tt=r.convert(E.type),O=M(E.internalFormat,st,Tt,E.normalized,E.colorSpace,E.isVideoTexture);Z(ht,E);let ut,xt=E.mipmaps,vt=E.isVideoTexture!==!0,yt=Mt.__version===void 0||at===!0,St=_t.dataReady,Gt=w(E,ft);if(E.isDepthTexture)O=g(E.format===ri,E.type),yt&&(vt?e.texStorage2D(i.TEXTURE_2D,1,O,ft.width,ft.height):e.texImage2D(i.TEXTURE_2D,0,O,ft.width,ft.height,0,st,Tt,null));else if(E.isDataTexture)if(xt.length>0){vt&&yt&&e.texStorage2D(i.TEXTURE_2D,Gt,O,xt[0].width,xt[0].height);for(let wt=0,Kt=xt.length;wt<Kt;wt++)ut=xt[wt],vt?St&&e.texSubImage2D(i.TEXTURE_2D,wt,0,0,ut.width,ut.height,st,Tt,ut.data):e.texImage2D(i.TEXTURE_2D,wt,O,ut.width,ut.height,0,st,Tt,ut.data);E.generateMipmaps=!1}else vt?(yt&&e.texStorage2D(i.TEXTURE_2D,Gt,O,ft.width,ft.height),St&&it(E,ft,st,Tt)):e.texImage2D(i.TEXTURE_2D,0,O,ft.width,ft.height,0,st,Tt,ft.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){vt&&yt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Gt,O,xt[0].width,xt[0].height,ft.depth);for(let wt=0,Kt=xt.length;wt<Kt;wt++)if(ut=xt[wt],E.format!==Vn)if(st!==null)if(vt){if(St)if(E.layerUpdates.size>0){let Nt=Hl(ut.width,ut.height,E.format,E.type);for(let It of E.layerUpdates){let ne=ut.data.subarray(It*Nt/ut.data.BYTES_PER_ELEMENT,(It+1)*Nt/ut.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,wt,0,0,It,ut.width,ut.height,1,st,ne)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,wt,0,0,0,ut.width,ut.height,ft.depth,st,ut.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,wt,O,ut.width,ut.height,ft.depth,0,ut.data,0,0);else qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else vt?St&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,wt,0,0,0,ut.width,ut.height,ft.depth,st,Tt,ut.data):e.texImage3D(i.TEXTURE_2D_ARRAY,wt,O,ut.width,ut.height,ft.depth,0,st,Tt,ut.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{vt&&yt&&e.texStorage2D(i.TEXTURE_2D,Gt,O,xt[0].width,xt[0].height);for(let wt=0,Kt=xt.length;wt<Kt;wt++)ut=xt[wt],E.format!==Vn?st!==null?vt?St&&e.compressedTexSubImage2D(i.TEXTURE_2D,wt,0,0,ut.width,ut.height,st,ut.data):e.compressedTexImage2D(i.TEXTURE_2D,wt,O,ut.width,ut.height,0,ut.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):vt?St&&e.texSubImage2D(i.TEXTURE_2D,wt,0,0,ut.width,ut.height,st,Tt,ut.data):e.texImage2D(i.TEXTURE_2D,wt,O,ut.width,ut.height,0,st,Tt,ut.data)}else if(E.isDataArrayTexture)if(vt){if(yt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Gt,O,ft.width,ft.height,ft.depth),St)if(E.layerUpdates.size>0){let wt=Hl(ft.width,ft.height,E.format,E.type);for(let Kt of E.layerUpdates){let Nt=ft.data.subarray(Kt*wt/ft.data.BYTES_PER_ELEMENT,(Kt+1)*wt/ft.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Kt,ft.width,ft.height,1,st,Tt,Nt)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ft.width,ft.height,ft.depth,st,Tt,ft.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,O,ft.width,ft.height,ft.depth,0,st,Tt,ft.data);else if(E.isData3DTexture)vt?(yt&&e.texStorage3D(i.TEXTURE_3D,Gt,O,ft.width,ft.height,ft.depth),St&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ft.width,ft.height,ft.depth,st,Tt,ft.data)):e.texImage3D(i.TEXTURE_3D,0,O,ft.width,ft.height,ft.depth,0,st,Tt,ft.data);else if(E.isFramebufferTexture){if(yt)if(vt)e.texStorage2D(i.TEXTURE_2D,Gt,O,ft.width,ft.height);else{let wt=ft.width,Kt=ft.height;for(let Nt=0;Nt<Gt;Nt++)e.texImage2D(i.TEXTURE_2D,Nt,O,wt,Kt,0,st,Tt,null),wt>>=1,Kt>>=1}}else if(E.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let wt=i.canvas;if(wt.getAttribute("content")!=="drawable"&&wt.setAttribute("content","drawable"),ft.hasAttribute("drawable")||ft.setAttribute("drawable",""),ft.parentNode!==wt){wt.appendChild(ft),f.add(E),wt.onpaint=ne=>{let De=ne.changedElements;for(let tn of f)De.includes(tn.image)&&(tn.needsUpdate=!0)},wt.requestPaint();return}let Kt;try{Kt=wt.getElementImageDefaultSize(ft)}catch(ne){if(ne.name!=="InvalidStateError")throw ne;wt.requestPaint();return}let Nt=Math.ceil(Kt.width),It=Math.ceil(Kt.height);if(Nt===0||It===0)return;(yt||I.__width!==Nt||I.__height!==It)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Nt,It,0,i.RGBA,i.UNSIGNED_BYTE,null),I.__width=Nt,I.__height=It),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ft,{width:Nt,height:It}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(xt.length>0){if(vt&&yt){let wt=ot(xt[0]);e.texStorage2D(i.TEXTURE_2D,Gt,O,wt.width,wt.height)}for(let wt=0,Kt=xt.length;wt<Kt;wt++)ut=xt[wt],vt?St&&e.texSubImage2D(i.TEXTURE_2D,wt,0,0,st,Tt,ut):e.texImage2D(i.TEXTURE_2D,wt,O,st,Tt,ut);E.generateMipmaps=!1}else if(vt){if(yt){let wt=ot(ft);e.texStorage2D(i.TEXTURE_2D,Gt,O,wt.width,wt.height)}St&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,st,Tt,ft)}else e.texImage2D(i.TEXTURE_2D,0,O,st,Tt,ft);b(E)&&E.mipmapsAutoUpdate===!0&&C(ht),Mt.__version=_t.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function Ot(I,E,V){if(E.image.length!==6)return;let ht=J(I,E),at=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+V);let _t=n.get(at);if(at.version!==_t.__version||ht===!0){e.activeTexture(i.TEXTURE0+V);let Mt=he.getPrimaries(he.workingColorSpace),lt=E.colorSpace===vi?null:he.getPrimaries(E.colorSpace),ft=E.colorSpace===vi||Mt===lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ft);let st=E.isCompressedTexture||E.image[0].isCompressedTexture,Tt=E.image[0]&&E.image[0].isDataTexture,O=[];for(let It=0;It<6;It++)!st&&!Tt?O[It]=_(E.image[It],!0,s.maxCubemapSize):O[It]=Tt?E.image[It].image:E.image[It],O[It]=Ct(E,O[It]);let ut=O[0],xt=r.convert(E.format,E.colorSpace),vt=r.convert(E.type),yt=M(E.internalFormat,xt,vt,E.normalized,E.colorSpace),St=E.isVideoTexture!==!0,Gt=_t.__version===void 0||ht===!0,wt=at.dataReady,Kt=w(E,ut);Z(i.TEXTURE_CUBE_MAP,E);let Nt;if(E.isDepthTexture){if(yt=g(E.format===ri,E.type),Gt)if(St)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,yt,ut.width,ut.height);else for(let It=0;It<6;It++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,yt,ut.width,ut.height,0,xt,vt,null)}else if(st){St&&Gt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Kt,yt,ut.width,ut.height);for(let It=0;It<6;It++){Nt=O[It].mipmaps;for(let ne=0;ne<Nt.length;ne++){let De=Nt[ne];E.format!==Vn?xt!==null?St?wt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,ne,0,0,De.width,De.height,xt,De.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,ne,yt,De.width,De.height,0,De.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):St?wt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,ne,0,0,De.width,De.height,xt,vt,De.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,ne,yt,De.width,De.height,0,xt,vt,De.data)}}}else{if(Nt=E.mipmaps,St&&Gt){Nt.length>0&&Kt++;let It=ot(O[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Kt,yt,It.width,It.height)}for(let It=0;It<6;It++)if(Tt){St?wt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,0,0,O[It].width,O[It].height,xt,vt,O[It].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,yt,O[It].width,O[It].height,0,xt,vt,O[It].data);for(let ne=0;ne<Nt.length;ne++){let tn=Nt[ne].image[It].image;St?wt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,ne+1,0,0,tn.width,tn.height,xt,vt,tn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,ne+1,yt,tn.width,tn.height,0,xt,vt,tn.data)}}else{St?wt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,0,0,xt,vt,O[It]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,yt,xt,vt,O[It]);for(let ne=0;ne<Nt.length;ne++){let De=Nt[ne];St?wt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,ne+1,0,0,xt,vt,De.image[It]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,ne+1,yt,xt,vt,De.image[It])}}}b(E)&&E.mipmapsAutoUpdate===!0&&C(i.TEXTURE_CUBE_MAP),_t.__version=at.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function Ut(I,E,V,ht,at,_t){let Mt=r.convert(V.format,V.colorSpace),lt=r.convert(V.type),ft=M(V.internalFormat,Mt,lt,V.normalized,V.colorSpace),st=n.get(E),Tt=n.get(V);if(Tt.__renderTarget=E,!st.__hasExternalTextures){let O=Math.max(1,E.width>>_t),ut=Math.max(1,E.height>>_t);at===i.TEXTURE_3D||at===i.TEXTURE_2D_ARRAY?e.texImage3D(at,_t,ft,O,ut,E.depth,0,Mt,lt,null):e.texImage2D(at,_t,ft,O,ut,0,Mt,lt,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),D(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,at,Tt.__webglTexture,0,fe(E)):(at===i.TEXTURE_2D||at>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ht,at,Tt.__webglTexture,_t),e.bindFramebuffer(i.FRAMEBUFFER,null)}function kt(I,E,V){if(i.bindRenderbuffer(i.RENDERBUFFER,I),E.depthBuffer){let ht=E.depthTexture,at=ht&&ht.isDepthTexture?ht.type:null,_t=g(E.stencilBuffer,at),Mt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;D(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,fe(E),_t,E.width,E.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,fe(E),_t,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,_t,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Mt,i.RENDERBUFFER,I)}else{let ht=E.textures;for(let at=0;at<ht.length;at++){let _t=ht[at],Mt=r.convert(_t.format,_t.colorSpace),lt=r.convert(_t.type),ft=M(_t.internalFormat,Mt,lt,_t.normalized,_t.colorSpace);D(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,fe(E),ft,E.width,E.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,fe(E),ft,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,ft,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Xt(I,E,V){let ht=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let at=n.get(E.depthTexture);at.__renderTarget=E;let _t=ht?E.depthTexture.image[0]:E.depthTexture.image;(!at.__webglTexture||_t.width!==E.width||_t.height!==E.height)&&(_t.width=E.width,_t.height=E.height,E.depthTexture.needsUpdate=!0),ht?tt(E.depthTexture,0):j(E.depthTexture,0);let Mt=at.__webglTexture,lt=fe(E),ft=ht?i.TEXTURE_CUBE_MAP_POSITIVE_X+V:i.TEXTURE_2D,st=E.depthTexture.format===ri?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===Zn)D(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,ft,Mt,0,lt):i.framebufferTexture2D(i.FRAMEBUFFER,st,ft,Mt,0);else if(E.depthTexture.format===ri)D(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,ft,Mt,0,lt):i.framebufferTexture2D(i.FRAMEBUFFER,st,ft,Mt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function te(I){let E=n.get(I),V=I.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==I.depthTexture){let ht=I.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ht){let at=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ht.removeEventListener("dispose",at)};ht.addEventListener("dispose",at),E.__depthDisposeCallback=at}E.__boundDepthTexture=ht}if(I.depthTexture&&!E.__autoAllocateDepthBuffer)if(V)for(let ht=0;ht<6;ht++)Xt(E.__webglFramebuffer[ht],I,ht);else I.texture.mipmaps.length>0?Xt(E.__webglFramebuffer[0],I,0):Xt(E.__webglFramebuffer,I,0);else if(V){E.__webglDepthbuffer=[];for(let ht=0;ht<6;ht++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[ht]),E.__webglDepthbuffer[ht]===void 0)E.__webglDepthbuffer[ht]=i.createRenderbuffer(),kt(E.__webglDepthbuffer[ht],I,!1);else{let at=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=E.__webglDepthbuffer[ht];i.bindRenderbuffer(i.RENDERBUFFER,_t),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,_t)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),kt(E.__webglDepthbuffer,I,!1);else{let at=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,_t),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,_t)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Dt(I,E,V){let ht=n.get(I);E!==void 0&&Ut(ht.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&te(I)}function Ht(I){let E=I.texture,V=n.get(I),ht=n.get(E);I.addEventListener("dispose",R),S(I);let at=I.textures,_t=I.isWebGLCubeRenderTarget===!0,Mt=at.length>1;if(Mt||(ht.__webglTexture===void 0&&(ht.__webglTexture=i.createTexture()),ht.__version=E.version,o.memory.textures++),_t){V.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(E.mipmaps.length>0){V.__webglFramebuffer[lt]=[];for(let ft=0;ft<E.mipmaps.length;ft++)V.__webglFramebuffer[lt][ft]=i.createFramebuffer()}else V.__webglFramebuffer[lt]=i.createFramebuffer()}else{if(E.mipmaps.length>0){V.__webglFramebuffer=[];for(let lt=0;lt<E.mipmaps.length;lt++)V.__webglFramebuffer[lt]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(Mt)for(let lt=0,ft=at.length;lt<ft;lt++){let st=n.get(at[lt]);st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&D(I)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let lt=0;lt<at.length;lt++){let ft=at[lt];V.__webglColorRenderbuffer[lt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[lt]);let st=r.convert(ft.format,ft.colorSpace),Tt=r.convert(ft.type),O=M(ft.internalFormat,st,Tt,ft.normalized,ft.colorSpace,I.isXRRenderTarget===!0),ut=fe(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,ut,O,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,V.__webglColorRenderbuffer[lt])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),kt(V.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(_t){e.bindTexture(i.TEXTURE_CUBE_MAP,ht.__webglTexture),Z(i.TEXTURE_CUBE_MAP,E);for(let lt=0;lt<6;lt++)if(E.mipmaps.length>0)for(let ft=0;ft<E.mipmaps.length;ft++)Ut(V.__webglFramebuffer[lt][ft],I,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,ft);else Ut(V.__webglFramebuffer[lt],I,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);b(E)?C(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(Mt){for(let lt=0,ft=at.length;lt<ft;lt++){let st=at[lt],Tt=n.get(st),O=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(O=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(O,Tt.__webglTexture),Z(O,st),Ut(V.__webglFramebuffer,I,st,i.COLOR_ATTACHMENT0+lt,O,0),b(st)&&C(O)}e.unbindTexture()}else{let lt=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(lt=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(lt,ht.__webglTexture),Z(lt,E),E.mipmaps.length>0)for(let ft=0;ft<E.mipmaps.length;ft++)Ut(V.__webglFramebuffer[ft],I,E,i.COLOR_ATTACHMENT0,lt,ft);else Ut(V.__webglFramebuffer,I,E,i.COLOR_ATTACHMENT0,lt,0);b(E)?C(lt):E.mipmaps.length>0&&i.texParameteri(lt,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&te(I)}function W(I){let E=I.textures;for(let V=0,ht=E.length;V<ht;V++){let at=E[V];if(b(at)&&at.mipmapsAutoUpdate===!0){let _t=v(I),Mt=n.get(at).__webglTexture;e.bindTexture(_t,Mt),C(_t),e.unbindTexture()}}}let ee=[];function re(I){if(I.samples>0){if(D(I)===!1){let E=I.textures,V=I.width,ht=I.height,at=i.COLOR_BUFFER_BIT,_t=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=n.get(I),lt=E.length>1;if(lt)for(let st=0;st<E.length;st++)e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let st=0;st<E.length;st++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(at|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(at|=i.STENCIL_BUFFER_BIT)),lt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[st]);let Tt=n.get(E[st]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Tt,0)}i.blitFramebuffer(0,0,V,ht,0,0,V,ht,at,i.NEAREST),A===!0&&(ee.length=0,ee.push(i.COLOR_ATTACHMENT0+st),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&ee.push(_t),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ee))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),lt)for(let st=0;st<E.length;st++){e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[st]);let Tt=n.get(E[st]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.TEXTURE_2D,Tt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&A){let E=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function fe(I){return Math.min(s.maxSamples,I.samples)}function D(I){let E=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Yt(I){let E=o.render.frame;c.get(I)!==E&&(c.set(I,E),I.update())}function Ct(I,E){let V=I.colorSpace,ht=I.format,at=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||V!==Ar&&V!==vi&&(he.getTransfer(V)===we?(ht!==Vn||at!==xn)&&qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):jt("WebGLTextures: Unsupported texture color space:",V)),E}function ot(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=nt,this.resetTextureUnits=z,this.getTextureUnits=L,this.setTextureUnits=et,this.setTexture2D=j,this.setTexture2DArray=gt,this.setTexture3D=$,this.setTextureCube=tt,this.rebindTextures=Dt,this.setupRenderTarget=Ht,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=re,this.setupDepthRenderbuffer=te,this.setupFrameBufferTexture=Ut,this.useMultisampledRTT=D,this.dispose=F}function r1(i,t){function e(n,s=vi){let r,o=he.getTransfer(s);if(n===xn)return i.UNSIGNED_BYTE;if(n===Ta)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ia)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Bl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===bl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Sl)return i.BYTE;if(n===Cl)return i.SHORT;if(n===Ls)return i.UNSIGNED_SHORT;if(n===ba)return i.INT;if(n===zn)return i.UNSIGNED_INT;if(n===gn)return i.FLOAT;if(n===Je)return i.HALF_FLOAT;if(n===Tl)return i.ALPHA;if(n===Il)return i.RGB;if(n===Vn)return i.RGBA;if(n===Zn)return i.DEPTH_COMPONENT;if(n===ri)return i.DEPTH_STENCIL;if(n===Da)return i.RED;if(n===Ra)return i.RED_INTEGER;if(n===Ni)return i.RG;if(n===Pa)return i.RG_INTEGER;if(n===Ua)return i.RGBA_INTEGER;if(n===Qr||n===Or||n===Gr||n===kr)if(o===we)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Qr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Qr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Or)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Gr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===kr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Fa||n===La||n===Na||n===Qa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Fa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===La)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Na)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Qa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Oa||n===Ga||n===ka||n===Ha||n===za||n===Hr||n===Va)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Oa||n===Ga)return o===we?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ka)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ha)return r.COMPRESSED_R11_EAC;if(n===za)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Hr)return r.COMPRESSED_RG11_EAC;if(n===Va)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Wa||n===Ya||n===Ja||n===Ka||n===Xa||n===qa||n===Za||n===ja||n===$a||n===tA||n===eA||n===nA||n===iA||n===sA)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Wa)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ya)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ja)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ka)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Xa)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===qa)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Za)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ja)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===$a)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===tA)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===eA)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===nA)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===iA)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===sA)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===rA||n===oA||n===aA)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===rA)return o===we?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===oA)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===aA)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===AA||n===lA||n===zr||n===cA)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===AA)return r.COMPRESSED_RED_RGTC1_EXT;if(n===lA)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===zr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===cA)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===rs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var o1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,a1=`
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

}`,ic=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new xr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new me({vertexShader:o1,fragmentShader:a1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ue(new $e(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},sc=class extends jn{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",A=1,l=null,c=null,f=null,u=null,p=null,m=null,x=typeof XRWebGLBinding<"u",h=new ic,d={},_=e.getContextAttributes(),b=null,C=null,v=[],M=[],g=new Ft,w=null,S=null,y=new an;y.viewport=new ge;let B=new an;B.viewport=new ge;let R=[y,B],P=new Sa,U=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let j=v[k];return j===void 0&&(j=new Ts,v[k]=j),j.getTargetRaySpace()},this.getControllerGrip=function(k){let j=v[k];return j===void 0&&(j=new Ts,v[k]=j),j.getGripSpace()},this.getHand=function(k){let j=v[k];return j===void 0&&(j=new Ts,v[k]=j),j.getHandSpace()};function K(k){let j=M.indexOf(k.inputSource);if(j===-1)return;let gt=v[j];gt!==void 0&&(gt.update(k.inputSource,k.frame,l||o),gt.dispatchEvent({type:k.type,data:k.inputSource}))}function Q(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",Q),s.removeEventListener("inputsourceschange",Y);for(let k=0;k<v.length;k++){let j=M[k];j!==null&&(M[k]=null,v[k].disconnect(j))}U=null,F=null,h.reset();for(let k in d)delete d[k];if(t.setRenderTarget(b),p=null,u=null,f=null,s=null,C=null,nt.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(g.width,g.height,!1),S!==null){let k=S.camera;k.fov=S.fov,k.zoom=S.zoom,k.updateProjectionMatrix(),S=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,n.isPresenting===!0&&qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){a=k,n.isPresenting===!0&&qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(k){l=k},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(k){if(s=k,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",Q),s.addEventListener("inputsourceschange",Y),_.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(g),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let gt=null,$=null,tt=null;_.depth&&(tt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,gt=_.stencil?ri:Zn,$=_.stencil?rs:zn);let Et={colorFormat:e.RGBA8,depthFormat:tt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Et),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),C=new Oe(u.textureWidth,u.textureHeight,{format:Vn,type:xn,depthTexture:new gi(u.textureWidth,u.textureHeight,$,void 0,void 0,void 0,void 0,void 0,void 0,gt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let gt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,gt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),C=new Oe(p.framebufferWidth,p.framebufferHeight,{format:Vn,type:xn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(A),l=null,o=await s.requestReferenceSpace(a),nt.setContext(s),nt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function Y(k){for(let j=0;j<k.removed.length;j++){let gt=k.removed[j],$=M.indexOf(gt);$>=0&&(M[$]=null,v[$].disconnect(gt))}for(let j=0;j<k.added.length;j++){let gt=k.added[j],$=M.indexOf(gt);if($===-1){for(let Et=0;Et<v.length;Et++)if(Et>=M.length){M.push(gt),$=Et;break}else if(M[Et]===null){M[Et]=gt,$=Et;break}if($===-1)break}let tt=v[$];tt&&tt.connect(gt)}}function H(k,j){j===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(j.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(s===null)return;let j=k.near,gt=k.far;h.texture!==null&&(h.depthNear>0&&(j=h.depthNear),h.depthFar>0&&(gt=h.depthFar)),P.near=B.near=y.near=j,P.far=B.far=y.far=gt,(U!==P.near||F!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),U=P.near,F=P.far),P.layers.mask=k.layers.mask|6,y.layers.mask=P.layers.mask&-5,B.layers.mask=P.layers.mask&-3;let $=k.parent,tt=P.cameras;H(P,$);for(let Et=0;Et<tt.length;Et++)H(tt[Et],$);P.projectionMatrix.copy(y.projectionMatrix),P.projectionMatrixInverse.copy(y.projectionMatrixInverse),S===null&&k.isPerspectiveCamera&&(S={camera:k,fov:k.fov,zoom:k.zoom}),z(k,P,$)};function z(k,j,gt){gt===null?k.matrix.copy(j.matrixWorld):(k.matrix.copy(gt.matrixWorld),k.matrix.invert(),k.matrix.multiply(j.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(j.projectionMatrix),k.projectionMatrixInverse.copy(j.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=Zo*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(u===null&&p===null))return A},this.setFoveation=function(k){A=k,u!==null&&(u.fixedFoveation=k),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=k)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(P)},this.getCameraTexture=function(k){return d[k]};let L=null;function et(k,j){if(c=j.getViewerPose(l||o),m=j,c!==null){let gt=c.views;p!==null&&(t.setRenderTargetFramebuffer(C,p.framebuffer),t.setRenderTarget(C));let $=!1;gt.length!==P.cameras.length&&(P.cameras.length=0,$=!0);for(let G=0;G<gt.length;G++){let Z=gt[G],J=null;if(p!==null)J=p.getViewport(Z);else{let it=f.getViewSubImage(u,Z);J=it.viewport,G===0&&(t.setRenderTargetTextures(C,it.colorTexture,it.depthStencilTexture),t.setRenderTarget(C))}let N=R[G];N===void 0&&(N=new an,N.layers.enable(G),N.viewport=new ge,R[G]=N),N.matrix.fromArray(Z.transform.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale),N.projectionMatrix.fromArray(Z.projectionMatrix),N.projectionMatrixInverse.copy(N.projectionMatrix).invert(),N.viewport.set(J.x,J.y,J.width,J.height),G===0&&(P.matrix.copy(N.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),$===!0&&P.cameras.push(N)}let tt=s.enabledFeatures;if(tt&&tt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=n.getBinding();let G=f.getDepthInformation(gt[0]);G&&G.isValid&&G.texture&&h.init(G,s.renderState)}if(tt&&tt.includes("camera-access")&&x){t.state.unbindTexture(),f=n.getBinding();for(let G=0;G<gt.length;G++){let Z=gt[G].camera;if(Z){let J=d[Z];J||(J=new xr,d[Z]=J);let N=f.getCameraImage(Z);J.sourceTexture=N}}}}for(let gt=0;gt<v.length;gt++){let $=M[gt],tt=v[gt];$!==null&&tt!==void 0&&tt.update($,j,l||o)}L&&L(k,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),m=null}let nt=new gu;nt.setAnimationLoop(et),this.setAnimationLoop=function(k){L=k},this.dispose=function(){}}},A1=new oe,Bu=new se;Bu.set(-1,0,0,0,1,0,0,0,1);function l1(i,t){function e(h,d){h.matrixAutoUpdate===!0&&h.updateMatrix(),d.value.copy(h.matrix)}function n(h,d){d.color.getRGB(h.fogColor.value,Ol(i)),d.isFog?(h.fogNear.value=d.near,h.fogFar.value=d.far):d.isFogExp2&&(h.fogDensity.value=d.density)}function s(h,d,_,b,C){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(h,d):d.isMeshLambertMaterial?(r(h,d),d.envMap&&(h.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(h,d),f(h,d)):d.isMeshPhongMaterial?(r(h,d),c(h,d),d.envMap&&(h.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(h,d),u(h,d),d.isMeshPhysicalMaterial&&p(h,d,C)):d.isMeshMatcapMaterial?(r(h,d),m(h,d)):d.isMeshDepthMaterial?r(h,d):d.isMeshDistanceMaterial?(r(h,d),x(h,d)):d.isMeshNormalMaterial?r(h,d):d.isLineBasicMaterial?(o(h,d),d.isLineDashedMaterial&&a(h,d)):d.isPointsMaterial?A(h,d,_,b):d.isSpriteMaterial?l(h,d):d.isShadowMaterial?(h.color.value.copy(d.color),h.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(h,d){h.opacity.value=d.opacity,d.color&&h.diffuse.value.copy(d.color),d.emissive&&h.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(h.map.value=d.map,e(d.map,h.mapTransform)),d.alphaMap&&(h.alphaMap.value=d.alphaMap,e(d.alphaMap,h.alphaMapTransform)),d.bumpMap&&(h.bumpMap.value=d.bumpMap,e(d.bumpMap,h.bumpMapTransform),h.bumpScale.value=d.bumpScale,d.side===We&&(h.bumpScale.value*=-1)),d.normalMap&&(h.normalMap.value=d.normalMap,e(d.normalMap,h.normalMapTransform),h.normalScale.value.copy(d.normalScale),d.side===We&&h.normalScale.value.negate()),d.displacementMap&&(h.displacementMap.value=d.displacementMap,e(d.displacementMap,h.displacementMapTransform),h.displacementScale.value=d.displacementScale,h.displacementBias.value=d.displacementBias),d.emissiveMap&&(h.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,h.emissiveMapTransform)),d.specularMap&&(h.specularMap.value=d.specularMap,e(d.specularMap,h.specularMapTransform)),d.alphaTest>0&&(h.alphaTest.value=d.alphaTest);let _=t.get(d),b=_.envMap,C=_.envMapRotation;b&&(h.envMap.value=b,h.envMapRotation.value.setFromMatrix4(A1.makeRotationFromEuler(C)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&h.envMapRotation.value.premultiply(Bu),h.reflectivity.value=d.reflectivity,h.ior.value=d.ior,h.refractionRatio.value=d.refractionRatio),d.lightMap&&(h.lightMap.value=d.lightMap,h.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,h.lightMapTransform)),d.aoMap&&(h.aoMap.value=d.aoMap,h.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,h.aoMapTransform))}function o(h,d){h.diffuse.value.copy(d.color),h.opacity.value=d.opacity,d.map&&(h.map.value=d.map,e(d.map,h.mapTransform))}function a(h,d){h.dashSize.value=d.dashSize,h.totalSize.value=d.dashSize+d.gapSize,h.scale.value=d.scale}function A(h,d,_,b){h.diffuse.value.copy(d.color),h.opacity.value=d.opacity,h.size.value=d.size*_,h.scale.value=b*.5,d.map&&(h.map.value=d.map,e(d.map,h.uvTransform)),d.alphaMap&&(h.alphaMap.value=d.alphaMap,e(d.alphaMap,h.alphaMapTransform)),d.alphaTest>0&&(h.alphaTest.value=d.alphaTest)}function l(h,d){h.diffuse.value.copy(d.color),h.opacity.value=d.opacity,h.rotation.value=d.rotation,d.map&&(h.map.value=d.map,e(d.map,h.mapTransform)),d.alphaMap&&(h.alphaMap.value=d.alphaMap,e(d.alphaMap,h.alphaMapTransform)),d.alphaTest>0&&(h.alphaTest.value=d.alphaTest)}function c(h,d){h.specular.value.copy(d.specular),h.shininess.value=Math.max(d.shininess,1e-4)}function f(h,d){d.gradientMap&&(h.gradientMap.value=d.gradientMap)}function u(h,d){h.metalness.value=d.metalness,d.metalnessMap&&(h.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,h.metalnessMapTransform)),h.roughness.value=d.roughness,d.roughnessMap&&(h.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,h.roughnessMapTransform)),d.envMap&&(h.envMapIntensity.value=d.envMapIntensity)}function p(h,d,_){h.ior.value=d.ior,d.diffuseRoughness>0&&(h.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(h.diffuseRoughnessMap.value=d.diffuseRoughnessMap,e(d.diffuseRoughnessMap,h.diffuseRoughnessMapTransform))),d.sheen>0&&(h.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),h.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(h.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,h.sheenColorMapTransform)),d.sheenRoughnessMap&&(h.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,h.sheenRoughnessMapTransform))),d.clearcoat>0&&(h.clearcoat.value=d.clearcoat,h.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(h.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,h.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(h.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,h.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(h.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,h.clearcoatNormalMapTransform),h.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===We&&h.clearcoatNormalScale.value.negate())),d.dispersion>0&&(h.dispersion.value=d.dispersion),d.retroreflectivity>0&&(h.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(h.iridescence.value=d.iridescence,h.iridescenceIOR.value=d.iridescenceIOR,h.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,h.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(h.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,h.iridescenceMapTransform)),d.iridescenceThicknessMap&&(h.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,h.iridescenceThicknessMapTransform))),d.transmission>0&&(h.transmission.value=d.transmission,h.transmissionSamplerMap.value=_.texture,h.transmissionSamplerSize.value.set(_.width,_.height),d.transmissionMap&&(h.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,h.transmissionMapTransform)),h.thickness.value=d.thickness,d.thicknessMap&&(h.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,h.thicknessMapTransform)),h.attenuationDistance.value=d.attenuationDistance,h.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(h.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(h.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,h.anisotropyMapTransform))),h.specularIntensity.value=d.specularIntensity,h.specularColor.value.copy(d.specularColor),d.specularColorMap&&(h.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,h.specularColorMapTransform)),d.specularIntensityMap&&(h.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,h.specularIntensityMapTransform))}function m(h,d){d.matcap&&(h.matcap.value=d.matcap)}function x(h,d){let _=t.get(d).light;h.referencePosition.value.setFromMatrixPosition(_.matrixWorld),h.nearDistance.value=_.shadow.camera.near,h.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function c1(i,t,e,n){let s={},r={};function o(_,b){let C=b.program;n.uniformBlockBinding(_,C,s[_.id])}function a(_,b){let C=s[_.id];C===void 0&&(m(_),C=A(_),s[_.id]=C,_.addEventListener("dispose",h));let v=b.program;n.updateUBOMapping(_,v);let M=t.render.frame;r[_.id]!==M&&(l(_),r[_.id]=M)}function A(_){let b=i.createBuffer(),C=_.__size,v=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,C,v),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function l(_){let b=s[_.id],C=_.uniforms,v=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let M=0,g=C.length;M<g;M++){let w=C[M];if(Array.isArray(w))for(let S=0,y=w.length;S<y;S++)c(w[S],M,S,v);else c(w,M,0,v)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function c(_,b,C,v){if(u(_,b,C,v)===!0){let M=_.__offset,g=_.value;if(Array.isArray(g)){let w=0;for(let S=0;S<g.length;S++){let y=g[S],B=x(y,!0);f(y,_.__data,w),w+=B.storage/Float32Array.BYTES_PER_ELEMENT}}else f(g,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,_.__data)}}function f(_,b,C){typeof _=="number"||typeof _=="boolean"?b[C]=_:_.isMatrix3?(b[C]=_.elements[0],b[C+1]=_.elements[1],b[C+2]=_.elements[2],b[C+3]=0,b[C+4]=_.elements[3],b[C+5]=_.elements[4],b[C+6]=_.elements[5],b[C+7]=0,b[C+8]=_.elements[6],b[C+9]=_.elements[7],b[C+10]=_.elements[8],b[C+11]=0):ArrayBuffer.isView(_)?b.set(_.subarray(0,b.length-C),C):_.toArray(b,C)}function u(_,b,C,v){let M=_.value,g=b+"_"+C;if(Array.isArray(M)){v[g]===void 0&&(v[g]=[]);let w=v[g],S=!1;for(let y=0;y<M.length;y++)p(M[y],w,y)===!0&&(S=!0);return S}return p(M,v,g)}function p(_,b,C){if(b[C]===void 0)return typeof _=="number"||typeof _=="boolean"?b[C]=_:ArrayBuffer.isView(_)?b[C]=_.slice():b[C]=_.clone(),!0;{let v=b[C];if(typeof _=="number"||typeof _=="boolean"){if(v!==_)return b[C]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(v.equals(_)===!1)return v.copy(_),!0}}return!1}function m(_){let b=_.uniforms,C=0,v=16;for(let g=0,w=b.length;g<w;g++){let S=Array.isArray(b[g])?b[g]:[b[g]];for(let y=0,B=S.length;y<B;y++){let R=S[y],P=Array.isArray(R.value)?R.value:[R.value],U=Array.isArray(b[g])||Array.isArray(R.value),F=C;for(let Q=0,Y=P.length;Q<Y;Q++){let H=P[Q],z=x(H,U),L=C%v,et=L%z.boundary,nt=L+et;C+=et,nt!==0&&v-nt<z.storage&&(C+=v-nt),Q===0&&(F=C),C+=z.storage}let K=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new K((C-F)/Float32Array.BYTES_PER_ELEMENT),R.__offset=F}}let M=C%v;return M>0&&(C+=v-M),_.__size=C,_.__cache={},this}function x(_,b){let C={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(C.boundary=4,C.storage=4):_.isVector2?(C.boundary=8,C.storage=8):_.isVector3||_.isColor?(C.boundary=16,C.storage=12):_.isVector4?(C.boundary=16,C.storage=16):_.isMatrix3?(C.boundary=16,C.storage=48):_.isMatrix4?(C.boundary=16,C.storage=64):_.isTexture?qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(C.boundary=16,C.storage=_.byteLength):qt("WebGLRenderer: Unsupported uniform value type.",_),b===!0&&(C.boundary=16,C.storage=Math.ceil(C.storage/16)*16),C}function h(_){let b=_.target;b.removeEventListener("dispose",h),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function d(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:a,dispose:d}}var h1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),oi=null;function u1(){return oi===null&&(oi=new fr(h1,16,16,Ni,Je),oi.name="DFG_LUT",oi.minFilter=dn,oi.magFilter=dn,oi.wrapS=qn,oi.wrapT=qn,oi.generateMipmaps=!1,oi.needsUpdate=!0),oi}var Kr=class{constructor(t={}){let{canvas:e=zh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:A=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:p=xn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let x=p,h=new Set([Ua,Pa,Ra]),d=new Set([xn,zn,Ls,rs,Ta,Ia]),_=new Uint32Array(4),b=new Int32Array(4),C={textures:[],min:[],max:[],resolution:[],intensity:[]},v=null,M=null,g=[],w=[],S=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=si,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,B=!1,R=null,P=null,U=null,F=null;this._outputColorSpace=Ze;let K=0,Q=0,Y=null,H=-1,z=null,L=new ge,et=new ge,nt=null,k=new bt(0),j=0,gt=e.width,$=e.height,tt=1,Et=null,pt=null,G=new ge(0,0,gt,$),Z=new ge(0,0,gt,$),J=!1,N=new Di,it=new ea,Bt=!1,Ot=!1,Ut=new oe,kt=new X,Xt=new ge,te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Dt=!1;function Ht(){return Y===null?tt:1}let W=n;function ee(T,q){return e.getContext(T,q)}let re,fe,D,Yt,Ct,ot,I,E,V,ht,at,_t,Mt,lt,ft,st,Tt,O,ut,xt,vt,yt,St;try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:A,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Kt,!1),e.addEventListener("webglcontextrestored",Nt,!1),e.addEventListener("webglcontextcreationerror",It,!1),W===null){let q="webgl2";if(W=ee(q,T),W===null)throw ee(q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Gt()}catch(T){throw e.removeEventListener("webglcontextlost",Kt,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",It,!1),jt("WebGLRenderer: "+T.message),T}function Gt(){re=new yg(W),re.init(),vt=new r1(W,re),fe=new ug(W,re,t,vt),D=new i1(W,re),fe.reversedDepthBuffer&&u&&D.buffers.depth.setReversed(!0),P=W.createFramebuffer(),U=W.createFramebuffer(),F=W.createFramebuffer(),Yt=new Cg(W),Ct=new z0,ot=new s1(W,re,D,Ct,fe,vt,Yt),I=new vg(y),E=new Sd(W),yt=new cg(W,E),V=new Eg(W,E,Yt,yt),ht=new bg(W,V,E,yt,Yt),O=new Bg(W,fe,ot),ft=new fg(Ct),at=new H0(y,I,re,fe,yt,ft),_t=new l1(y,Ct),Mt=new W0,lt=new Z0(re),Tt=new lg(y,I,D,ht,m,A),st=new n1(y,ht,fe),St=new c1(W,Yt,fe,D),ut=new hg(W,re,Yt),xt=new Sg(W,re,Yt),Yt.programs=at.programs,y.capabilities=fe,y.extensions=re,y.properties=Ct,y.renderLists=Mt,y.shadowMap=st,y.state=D,y.info=Yt}x!==xn&&(S=new Ig(x,e.width,e.height,a,s,r));let wt=new sc(y,W);this.xr=wt,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let T=re.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=re.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return tt},this.setPixelRatio=function(T){T===void 0||T===tt||(tt=T,this.setSize(gt,$,!1))},this.getSize=function(T){return T.set(gt,$)},this.setSize=function(T,q,mt=!0){if(wt.isPresenting){qt("WebGLRenderer: Can't change size while VR device is presenting.");return}gt=T,$=q,e.width=Math.floor(T*tt),e.height=Math.floor(q*tt),mt===!0&&(e.style.width=T+"px",e.style.height=q+"px"),S!==null&&S.setSize(e.width,e.height),this.setViewport(0,0,T,q)},this.getDrawingBufferSize=function(T){return T.set(gt*tt,$*tt).floor()},this.setDrawingBufferSize=function(T,q,mt){gt=T,$=q,tt=mt,e.width=Math.floor(T*mt),e.height=Math.floor(q*mt),S!==null&&S.setSize(e.width,e.height),this.setViewport(0,0,T,q)},this.setEffects=function(T){if(x===xn){jt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let q=0;q<T.length;q++)if(T[q].isOutputPass===!0){qt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}S.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(L)},this.getViewport=function(T){return T.copy(G)},this.setViewport=function(T,q,mt,At){T.isVector4?G.set(T.x,T.y,T.z,T.w):G.set(T,q,mt,At),D.viewport(L.copy(G).multiplyScalar(Ht()).round())},this.getScissor=function(T){return T.copy(Z)},this.setScissor=function(T,q,mt,At){T.isVector4?Z.set(T.x,T.y,T.z,T.w):Z.set(T,q,mt,At),D.scissor(et.copy(Z).multiplyScalar(Ht()).round())},this.getScissorTest=function(){return J},this.setScissorTest=function(T){D.setScissorTest(J=T)},this.setOpaqueSort=function(T){Et=T},this.setTransparentSort=function(T){pt=T},this.getClearColor=function(T){return T.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor(...arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha(...arguments)},this.clear=function(T=!0,q=!0,mt=!0){let At=0;if(T){let ct=!1;if(Y!==null){let Rt=Y.texture.format;ct=h.has(Rt)}if(ct){let Rt=Y.texture.type,zt=d.has(Rt),Pt=Tt.getClearColor(),Qt=Tt.getClearAlpha(),Jt=Pt.r,ie=Pt.g,de=Pt.b;zt?(_[0]=Jt,_[1]=ie,_[2]=de,_[3]=Qt,W.clearBufferuiv(W.COLOR,0,_)):(b[0]=Jt,b[1]=ie,b[2]=de,b[3]=Qt,W.clearBufferiv(W.COLOR,0,b))}else At|=W.COLOR_BUFFER_BIT}q&&(At|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),mt&&(At|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),At!==0&&W.clear(At)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),R=T},this.dispose=function(){e.removeEventListener("webglcontextlost",Kt,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",It,!1),S!==null&&S.dispose(),Tt.dispose(),Mt.dispose(),lt.dispose(),ot.dispose(),Ct.dispose(),I.dispose(),ht.dispose(),V.dispose(),yt.dispose(),St.dispose(),at.dispose(),wt.dispose(),wt.removeEventListener("sessionstart",ro),wt.removeEventListener("sessionend",qs),Gi.stop()};function Kt(T){T.preventDefault(),Ll("WebGLRenderer: Context Lost."),B=!0}function Nt(){Ll("WebGLRenderer: Context Restored."),B=!1;let T=Yt.autoReset,q=st.enabled,mt=st.autoUpdate,At=st.needsUpdate,ct=st.type;Gt(),Yt.autoReset=T,st.enabled=q,st.autoUpdate=mt,st.needsUpdate=At,st.type=ct}function It(T){jt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ne(T){let q=T.target;q.removeEventListener("dispose",ne),De(q)}function De(T){tn(T),Ct.remove(T)}function tn(T){let q=Ct.get(T).programs;q!==void 0&&(q.forEach(function(mt){at.releaseProgram(mt)}),(T.isShaderMaterial||T.isNodeMaterial)&&at.releaseShaderCache(T))}this.renderBufferDirect=function(T,q,mt,At,ct,Rt){q===null&&(q=te);let zt=ct.isMesh&&ct.matrixWorld.determinantAffine()<0,Pt=wf(T,q,mt,At,ct);D.setMaterial(At,zt);let Qt=mt.index,Jt=1;if(At.wireframe===!0){if(Qt=V.getWireframeAttribute(mt),Qt===void 0)return;Jt=2}let ie=mt.drawRange,de=mt.attributes.position,Wt=ie.start*Jt,ce=(ie.start+ie.count)*Jt;Rt!==null&&(Wt=Math.max(Wt,Rt.start*Jt),ce=Math.min(ce,(Rt.start+Rt.count)*Jt)),Qt!==null?(Wt=Math.max(Wt,0),ce=Math.min(ce,Qt.count)):de!=null&&(Wt=Math.max(Wt,0),ce=Math.min(ce,de.count));let Fe=ce-Wt;if(Fe<0||Fe===1/0)return;yt.setup(ct,At,Pt,mt,Qt);let Se,ye=ut;if(Qt!==null&&(Se=E.get(Qt),ye=xt,ye.setIndex(Se)),ct.isMesh)At.wireframe===!0?(D.setLineWidth(At.wireframeLinewidth*Ht()),ye.setMode(W.LINES)):ye.setMode(W.TRIANGLES);else if(ct.isLine){let nn=At.linewidth;nn===void 0&&(nn=1),D.setLineWidth(nn*Ht()),ct.isLineSegments?ye.setMode(W.LINES):ct.isLineLoop?ye.setMode(W.LINE_LOOP):ye.setMode(W.LINE_STRIP)}else ct.isPoints?ye.setMode(W.POINTS):ct.isSprite&&ye.setMode(W.TRIANGLES);if(ct.isBatchedMesh)if(re.get("WEBGL_multi_draw"))ye.renderMultiDraw(ct._multiDrawStarts,ct._multiDrawCounts,ct._multiDrawCount);else{let nn=ct._multiDrawStarts,Vt=ct._multiDrawCounts,hn=ct._multiDrawCount,_e=Qt?E.get(Qt).bytesPerElement:1,ki=Ct.get(At).currentProgram.getUniforms();for(let sn=0;sn<hn;sn++)ki.setValue(W,"_gl_DrawID",sn),ye.render(nn[sn]/_e,Vt[sn])}else if(ct.isInstancedMesh)ye.renderInstances(Wt,Fe,ct.count);else if(mt.isInstancedBufferGeometry){let nn=mt._maxInstanceCount!==void 0?mt._maxInstanceCount:1/0,Vt=Math.min(mt.instanceCount,nn);ye.renderInstances(Wt,Fe,Vt)}else ye.render(Wt,Fe)};function Ks(T,q,mt,At){R!==null&&T.isNodeMaterial&&R.setObject(At,T),Bt===!0&&ft.setState(T,mt,!1),T.transparent===!0&&T.side===Ue&&T.forceSinglePass===!1?(T.side=We,T.needsUpdate=!0,Zs(T,q,At),T.side=ii,T.needsUpdate=!0,Zs(T,q,At),T.side=Ue):Zs(T,q,At)}this.compile=function(T,q,mt=null){mt===null&&(mt=T),R!==null&&R.renderStart(T,q,mt),M=lt.get(mt),M.init(q),w.push(M),mt.traverseVisible(function(ct){ct.isLight&&ct.layers.test(q.layers)&&(M.pushLight(ct),ct.castShadow&&M.pushShadow(ct))}),T!==mt&&T.traverseVisible(function(ct){ct.isLight&&ct.layers.test(q.layers)&&(M.pushLight(ct),ct.castShadow&&M.pushShadow(ct))}),M.setupLights(),R!==null&&R.updateLights(M.state.lightsArray),Ot=this.localClippingEnabled,Bt=ft.init(this.clippingPlanes,Ot),Bt===!0&&ft.setGlobalState(this.clippingPlanes,q),R!==null&&st.render(M.state.shadowsArray,mt,q);let At=new Set;return T.traverse(function(ct){if(!(ct.isMesh||ct.isPoints||ct.isLine||ct.isSprite))return;let Rt=ct.material;if(Rt)if(Array.isArray(Rt))for(let zt=0;zt<Rt.length;zt++){let Pt=Rt[zt];Ks(Pt,mt,q,ct),At.add(Pt)}else Ks(Rt,mt,q,ct),At.add(Rt)}),M=w.pop(),R!==null&&R.renderEnd(),At},this.compileAsync=function(T,q,mt=null){let At=this.compile(T,q,mt);return new Promise(ct=>{function Rt(){if(At.forEach(function(zt){let Qt=Ct.get(zt).currentProgram;(Qt===void 0||Qt.isReady())&&At.delete(zt)}),At.size===0){ct(T);return}setTimeout(Rt,10)}re.get("KHR_parallel_shader_compile")!==null?Rt():setTimeout(Rt,10)})};let Me=null;function Xs(T){Me&&Me(T)}function ro(){Gi.stop()}function qs(){Gi.start()}let Gi=new gu;Gi.setAnimationLoop(Xs),typeof self<"u"&&Gi.setContext(self),this.setAnimationLoop=function(T){Me=T,wt.setAnimationLoop(T),T===null?Gi.stop():Gi.start()},wt.addEventListener("sessionstart",ro),wt.addEventListener("sessionend",qs),this.render=function(T,q){if(q!==void 0&&q.isCamera!==!0){jt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;R!==null&&R.renderStart(T,q);let mt=wt.enabled===!0&&wt.isPresenting===!0,At=S!==null&&(Y===null||mt)&&S.begin(y,Y);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),wt.enabled===!0&&wt.isPresenting===!0&&(S===null||S.isCompositing()===!1)&&(wt.cameraAutoUpdate===!0&&wt.updateCamera(q),q=wt.getCamera()),T.isScene===!0&&T.onBeforeRender(y,T,q,Y),M=lt.get(T,w.length),M.init(q),M.state.textureUnits=ot.getTextureUnits(),w.push(M),Ut.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),q.isArrayCamera?it.setFromArrayCamera(q):N.setFromProjectionMatrix(Ut,In,q.reversedDepth),Ot=this.localClippingEnabled,Bt=ft.init(this.clippingPlanes,Ot),v=Mt.get(T,g.length),v.init(),g.push(v),this.info.render.frame++,wt.enabled===!0&&wt.isPresenting===!0){let zt=y.xr.getDepthSensingMesh();zt!==null&&RA(zt,q,-1/0,y.sortObjects)}RA(T,q,0,y.sortObjects),v.finish(),R!==null&&R.updateLights(M.state.lightsArray),y.sortObjects===!0&&v.sort(Et,pt),Dt=wt.enabled===!1||wt.isPresenting===!1||wt.hasDepthSensing()===!1,Dt&&Tt.addToRenderList(v,T),this.info.autoReset===!0&&this.info.reset(),Bt===!0&&ft.beginShadows();let ct=M.state.shadowsArray;if(st.render(ct,T,q),Bt===!0&&ft.endShadows(),(At&&S.hasRenderPass())===!1){let zt=v.opaque,Pt=v.transmissive;if(M.setupLights(),q.isArrayCamera){let Qt=q.cameras;if(Pt.length>0)for(let Jt=0,ie=Qt.length;Jt<ie;Jt++){let de=Qt[Jt];xc(zt,Pt,T,de)}Dt&&Tt.render(T);for(let Jt=0,ie=Qt.length;Jt<ie;Jt++){let de=Qt[Jt];gc(v,T,de,de.viewport)}}else Pt.length>0&&xc(zt,Pt,T,q),Dt&&Tt.render(T),gc(v,T,q)}Y!==null&&Q===0&&(ot.updateMultisampleRenderTarget(Y),ot.updateRenderTargetMipmap(Y)),At&&S.end(y),T.isScene===!0&&T.onAfterRender(y,T,q),yt.resetDefaultState(),H=-1,z=null,w.pop(),w.length>0?(M=w[w.length-1],ot.setTextureUnits(M.state.textureUnits),Bt===!0&&ft.setGlobalState(y.clippingPlanes,M.state.camera)):M=null,g.pop(),g.length>0?v=g[g.length-1]:v=null,R!==null&&R.renderEnd()};function RA(T,q,mt,At){if(T.visible===!1)return;if(T.layers.test(q.layers)){if(T.isGroup)mt=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(q);else if(T.isLight)M.pushLight(T),T.castShadow&&M.pushShadow(T);else if(T.isSprite){let zt=q.isArrayCamera?it:N;if(!T.frustumCulled||T.intersectsFrustum(zt)){At&&Xt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Ut);let Pt=ht.update(T),Qt=T.material;Qt.visible&&v.push(T,Pt,Qt,mt,Xt.z,null,q)}}else if(T.isMesh||T.isLine||T.isPoints){let zt=q.isArrayCamera?it:N;if(!T.frustumCulled||T.intersectsFrustum(zt)){let Pt=ht.update(T),Qt=T.material;if(At&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Xt.copy(T.boundingSphere.center)):(Pt.boundingSphere===null&&Pt.computeBoundingSphere(),Xt.copy(Pt.boundingSphere.center)),Xt.applyMatrix4(T.matrixWorld).applyMatrix4(Ut)),Array.isArray(Qt)){let Jt=Pt.groups;for(let ie=0,de=Jt.length;ie<de;ie++){let Wt=Jt[ie],ce=Qt[Wt.materialIndex];ce&&ce.visible&&v.push(T,Pt,ce,mt,Xt.z,Wt,q)}}else Qt.visible&&v.push(T,Pt,Qt,mt,Xt.z,null,q)}}}let Rt=T.children;for(let zt=0,Pt=Rt.length;zt<Pt;zt++)RA(Rt[zt],q,mt,At)}function gc(T,q,mt,At){let{opaque:ct,transmissive:Rt,transparent:zt}=T;M.setupLightsView(mt),Bt===!0&&ft.setGlobalState(y.clippingPlanes,mt),At&&D.viewport(L.copy(At)),ct.length>0&&oo(ct,q,mt),Rt.length>0&&oo(Rt,q,mt),zt.length>0&&oo(zt,q,mt),D.buffers.depth.setTest(!0),D.buffers.depth.setMask(!0),D.buffers.color.setMask(!0),D.setPolygonOffset(!1)}function xc(T,q,mt,At){if((mt.isScene===!0?mt.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[At.id]===void 0){let Wt=re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[At.id]=new Oe(1,1,{generateMipmaps:!0,type:Wt?Je:xn,minFilter:ss,samples:Math.max(4,fe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:he.workingColorSpace})}let Rt=M.state.transmissionRenderTarget[At.id],zt=At.viewport||L;Rt.setSize(zt.z*y.transmissionResolutionScale,zt.w*y.transmissionResolutionScale);let Pt=y.getRenderTarget(),Qt=y.getActiveCubeFace(),Jt=y.getActiveMipmapLevel();y.setRenderTarget(Rt),y.getClearColor(k),j=y.getClearAlpha(),j<1&&y.setClearColor(16777215,.5),y.clear(),Dt&&Tt.render(mt);let ie=y.toneMapping;y.toneMapping=si;let de=At.viewport;if(At.viewport!==void 0&&(At.viewport=void 0),M.setupLightsView(At),Bt===!0&&ft.setGlobalState(y.clippingPlanes,At),oo(T,mt,At),ot.updateMultisampleRenderTarget(Rt),ot.updateRenderTargetMipmap(Rt),re.has("WEBGL_multisampled_render_to_texture")===!1){let Wt=!1;for(let ce=0,Fe=q.length;ce<Fe;ce++){let Se=q[ce],{object:ye,geometry:nn,material:Vt,group:hn}=Se;if(Vt.side===Ue&&ye.layers.test(At.layers)){let _e=Vt.side;Vt.side=We,Vt.needsUpdate=!0,wc(ye,mt,At,nn,Vt,hn),Vt.side=_e,Vt.needsUpdate=!0,Wt=!0}}Wt===!0&&(ot.updateMultisampleRenderTarget(Rt),ot.updateRenderTargetMipmap(Rt))}y.setRenderTarget(Pt,Qt,Jt),y.setClearColor(k,j),de!==void 0&&(At.viewport=de),y.toneMapping=ie}function oo(T,q,mt){let At=q.isScene===!0?q.overrideMaterial:null;for(let ct=0,Rt=T.length;ct<Rt;ct++){let zt=T[ct],{object:Pt,geometry:Qt,group:Jt}=zt,ie=zt.material;ie.allowOverride===!0&&At!==null&&(ie=At),Pt.layers.test(mt.layers)&&wc(Pt,q,mt,Qt,ie,Jt)}}function wc(T,q,mt,At,ct,Rt){R!==null&&ct.isNodeMaterial&&R.setObject(T,ct),T.onBeforeRender(y,q,mt,At,ct,Rt),T.modelViewMatrix.multiplyMatrices(mt.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),ct.onBeforeRender(y,q,mt,At,T,Rt),ct.transparent===!0&&ct.side===Ue&&ct.forceSinglePass===!1?(ct.side=We,ct.needsUpdate=!0,y.renderBufferDirect(mt,q,At,ct,T,Rt),ct.side=ii,ct.needsUpdate=!0,y.renderBufferDirect(mt,q,At,ct,T,Rt),ct.side=Ue):y.renderBufferDirect(mt,q,At,ct,T,Rt),T.onAfterRender(y,q,mt,At,ct,Rt)}function Mc(T){let q=0;for(let mt of T)mt.texture!==null&&q++;return q}function Zs(T,q,mt){q.isScene!==!0&&(q=te);let At=Ct.get(T),ct=M.state.lights,Rt=M.state.shadowsArray,zt=ct.state.version,Pt=at.getParameters(T,ct.state,Rt,q,mt,M.state.lightProbeGridArray),Qt=at.getProgramCacheKey(Pt),Jt=At.programs;At.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?q.environment:null,At.fog=q.fog;let ie=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;At.envMap=I.get(T.envMap||At.environment,ie),At.envMapRotation=At.environment!==null&&T.envMap===null?q.environmentRotation:T.envMapRotation,Jt===void 0&&(T.addEventListener("dispose",ne),Jt=new Map,At.programs=Jt,At.programVariants=new Map);let de=Jt.get(Qt);if(de!==void 0){if(At.currentProgram===de&&At.lightsStateVersion===zt)return vc(T,Pt),de}else Pt.uniforms=at.getUniforms(T),R!==null&&T.isNodeMaterial&&R.build(T,mt,Pt),T.onBeforeCompile(Pt,y),de=at.acquireProgram(Pt,Qt),Jt.set(Qt,de),At.uniforms=Pt.uniforms;let Wt=At.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Wt.clippingPlanes=ft.uniform),vc(T,Pt),At.needsLights=_f(T),At.lightsStateVersion=zt,At.needsLights&&(Wt.ambientLightColor.value=ct.state.ambient,Wt.sunLights.value=ct.state.sun,Wt.sunLightShadows.value=ct.state.sunShadow,Wt.directionalLights.value=ct.state.directional,Wt.directionalLightShadows.value=ct.state.directionalShadow,Wt.spotLights.value=ct.state.spot,Wt.spotLightShadows.value=ct.state.spotShadow,Wt.rectAreaLights.value=ct.state.rectArea,Wt.ltc_1.value=ct.state.rectAreaLTC1,Wt.ltc_2.value=ct.state.rectAreaLTC2,Wt.pointLights.value=ct.state.point,Wt.pointLightShadows.value=ct.state.pointShadow,Wt.hemisphereLights.value=ct.state.hemi,Wt.sunShadowMatrix.value=ct.state.sunShadowMatrix,Wt.sunShadowCascade.value=ct.state.sunShadowCascade,Wt.directionalShadowMatrix.value=ct.state.directionalShadowMatrix,Wt.spotLightMatrix.value=ct.state.spotLightMatrix,Wt.spotLightMap.value=ct.state.spotLightMap,Wt.pointShadowMatrix.value=ct.state.pointShadowMatrix),At.numLightProbeGrids=Mc(M.state.lightProbeGridArray),At.currentProgram=de,At.uniformsList=null,de}function xf(T,q,mt,At,ct){let Rt=Ct.get(T),zt=Rt.currentProgram.id+","+At+","+ct,Pt=Rt.programVariants.get(zt);return Pt===void 0?(Pt=Zs(T,q,mt),Rt.programVariants.set(zt,Pt)):(Rt.currentProgram=Pt,Rt.uniformsList=null,Rt.outputColorSpace=At,Rt.toneMapping=ct),Pt}function _c(T){if(T.uniformsList===null){let q=T.currentProgram.getUniforms();T.uniformsList=Ns.seqWithValue(q.seq,T.uniforms)}return T.uniformsList}function vc(T,q){let mt=Ct.get(T);mt.outputColorSpace=q.outputColorSpace,mt.batching=q.batching,mt.batchingColor=q.batchingColor,mt.instancing=q.instancing,mt.instancingColor=q.instancingColor,mt.instancingMorph=q.instancingMorph,mt.skinning=q.skinning,mt.morphTargets=q.morphTargets,mt.morphNormals=q.morphNormals,mt.morphColors=q.morphColors,mt.morphTargetsCount=q.morphTargetsCount,mt.numClippingPlanes=q.numClippingPlanes,mt.numIntersection=q.numClipIntersection,mt.vertexAlphas=q.vertexAlphas,mt.vertexTangents=q.vertexTangents,mt.toneMapping=q.toneMapping}function wf(T,q,mt,At,ct){q.isScene!==!0&&(q=te),ot.resetTextureUnits();let Rt=q.fog,zt=At.isMeshStandardMaterial||At.isMeshLambertMaterial||At.isMeshPhongMaterial?q.environment:null,Pt=Y===null?y.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:he.workingColorSpace,Qt=At.isMeshStandardMaterial||At.isMeshLambertMaterial&&!At.envMap||At.isMeshPhongMaterial&&!At.envMap,Jt=I.get(At.envMap||zt,Qt),ie=At.vertexColors===!0&&!!mt.attributes.color&&mt.attributes.color.itemSize===4,de=!!mt.attributes.tangent&&(!!At.normalMap||At.anisotropy>0),Wt=!!mt.morphAttributes.position,ce=!!mt.morphAttributes.normal,Fe=!!mt.morphAttributes.color,Se=si;At.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(Se=y.toneMapping);let ye=mt.morphAttributes.position||mt.morphAttributes.normal||mt.morphAttributes.color,nn=ye!==void 0?ye.length:0,Vt=Ct.get(At),hn=M.state.lights;if(Bt===!0&&(Ot===!0||T!==z)){let Ce=T===z&&At.id===H;ft.setState(At,T,Ce)}let _e=!1,ki=!1;At.version===Vt.__version?Vt.needsLights&&Vt.lightsStateVersion!==hn.state.version||ct.isBatchedMesh&&Vt.batching===!1||!ct.isBatchedMesh&&Vt.batching===!0||ct.isBatchedMesh&&Vt.batchingColor===!0&&ct._colorsTexture===null||ct.isBatchedMesh&&Vt.batchingColor===!1&&ct._colorsTexture!==null||ct.isInstancedMesh&&Vt.instancing===!1||!ct.isInstancedMesh&&Vt.instancing===!0||ct.isSkinnedMesh&&Vt.skinning===!1||!ct.isSkinnedMesh&&Vt.skinning===!0||ct.isInstancedMesh&&Vt.instancingColor===!0&&ct.instanceColor===null||ct.isInstancedMesh&&Vt.instancingColor===!1&&ct.instanceColor!==null||ct.isInstancedMesh&&Vt.instancingMorph===!0&&ct.morphTexture===null||ct.isInstancedMesh&&Vt.instancingMorph===!1&&ct.morphTexture!==null||Vt.envMap!==Jt||At.fog===!0&&Vt.fog!==Rt||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==ft.numPlanes||Vt.numIntersection!==ft.numIntersection)||Vt.vertexAlphas!==ie||Vt.vertexTangents!==de||Vt.morphTargets!==Wt||Vt.morphNormals!==ce||Vt.morphColors!==Fe||Vt.morphTargetsCount!==nn||Vt.numLightProbeGrids!==Mc(M.state.lightProbeGridArray)?_e=!0:(Vt.outputColorSpace!==Pt||Vt.toneMapping!==Se)&&(ki=!0):(_e=!0,Vt.__version=At.version);let sn=Vt.currentProgram;(_e===!0||ki===!0)&&(sn=ki===!0?xf(At,q,ct,Pt,Se):Zs(At,q,ct),R&&At.isNodeMaterial&&R.onUpdateProgram(At,sn,Vt));let ao=!1,Ci=!1,Hi=!1,xe=sn.getUniforms(),qe=Vt.uniforms;if(D.useProgram(sn.program)&&(ao=!0,Ci=!0,Hi=!0),At.id!==H&&(H=At.id,Ci=!0),ao||z!==T){D.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),xe.setValue(W,"projectionMatrix",T.projectionMatrix),xe.setValue(W,"viewMatrix",T.matrixWorldInverse);let Ve=xe.map.cameraPosition;Ve!==void 0&&Ve.setValue(W,kt.setFromMatrixPosition(T.matrixWorld)),fe.logarithmicDepthBuffer&&xe.setValue(W,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(At.isMeshPhongMaterial||At.isMeshToonMaterial||At.isMeshLambertMaterial||At.isMeshBasicMaterial||At.isMeshStandardMaterial||At.isShaderMaterial)&&xe.setValue(W,"isOrthographic",T.isOrthographicCamera===!0),z!==T&&(z=T,Ci=!0,Hi=!0)}if(Vt.needsLights&&(hn.state.sunShadowMap.length>0&&xe.setValue(W,"sunShadowMap",hn.state.sunShadowMap,ot),hn.state.directionalShadowMap.length>0&&xe.setValue(W,"directionalShadowMap",hn.state.directionalShadowMap,ot),hn.state.spotShadowMap.length>0&&xe.setValue(W,"spotShadowMap",hn.state.spotShadowMap,ot),hn.state.pointShadowMap.length>0&&xe.setValue(W,"pointShadowMap",hn.state.pointShadowMap,ot)),ct.isSkinnedMesh){xe.setOptional(W,ct,"bindMatrix"),xe.setOptional(W,ct,"bindMatrixInverse");let Ce=ct.skeleton;Ce&&(Ce.boneTexture===null&&Ce.computeBoneTexture(),xe.setValue(W,"boneTexture",Ce.boneTexture,ot))}ct.isBatchedMesh&&(xe.setOptional(W,ct,"batchingTexture"),xe.setValue(W,"batchingTexture",ct._matricesTexture,ot),xe.setOptional(W,ct,"batchingIdTexture"),xe.setValue(W,"batchingIdTexture",ct._indirectTexture,ot),xe.setOptional(W,ct,"batchingColorTexture"),ct._colorsTexture!==null&&xe.setValue(W,"batchingColorTexture",ct._colorsTexture,ot));let Ln=mt.morphAttributes;if((Ln.position!==void 0||Ln.normal!==void 0||Ln.color!==void 0)&&O.update(ct,mt,sn),(Ci||Vt.receiveShadow!==ct.receiveShadow)&&(Vt.receiveShadow=ct.receiveShadow,xe.setValue(W,"receiveShadow",ct.receiveShadow)),(At.isMeshStandardMaterial||At.isMeshLambertMaterial||At.isMeshPhongMaterial)&&At.envMap===null&&q.environment!==null&&(qe.envMapIntensity.value=q.environmentIntensity),qe.dfgLUT!==void 0&&(qe.dfgLUT.value=u1()),Ci){if(xe.setValue(W,"toneMappingExposure",y.toneMappingExposure),Vt.needsLights&&Mf(qe,Hi),Rt&&At.fog===!0&&_t.refreshFogUniforms(qe,Rt),_t.refreshMaterialUniforms(qe,At,tt,$,M.state.transmissionRenderTarget[T.id]),Vt.needsLights&&Vt.numLightProbeGrids>0){let Ce=C,Ve=0;for(let Jn of M.state.lightProbeGridArray)Jn.texture!==null&&(Ce.textures[Ve]=Jn.texture,Ce.min[Ve]=Jn.boundingBox.min,Ce.max[Ve]=Jn.boundingBox.max,Ce.resolution[Ve]=Jn.resolution,Ce.intensity[Ve]=Jn.intensity,Ve++);for(let Jn in Ce)Ce[Jn].length=Ve;qe.probesSH.value=Ce.textures,qe.probesMin.value=Ce.min,qe.probesMax.value=Ce.max,qe.probesResolution.value=Ce.resolution,qe.probesIntensity.value=Ce.intensity}Ns.upload(W,_c(Vt),qe,ot)}if(At.isShaderMaterial&&At.uniformsNeedUpdate===!0&&(Ns.upload(W,_c(Vt),qe,ot),At.uniformsNeedUpdate=!1),At.isSpriteMaterial&&xe.setValue(W,"center",ct.center),xe.setValue(W,"modelViewMatrix",ct.modelViewMatrix),xe.setValue(W,"normalMatrix",ct.normalMatrix),xe.setValue(W,"modelMatrix",ct.matrixWorld),At.uniformsGroups!==void 0){let Ce=At.uniformsGroups;for(let Ve=0,Jn=Ce.length;Ve<Jn;Ve++){let Ec=Ce[Ve];St.update(Ec,sn),St.bind(Ec,sn)}}return sn}function Mf(T,q){T.ambientLightColor.needsUpdate=q,T.sunLights.needsUpdate=q,T.sunLightShadows.needsUpdate=q,T.directionalLights.needsUpdate=q,T.directionalLightShadows.needsUpdate=q,T.pointLights.needsUpdate=q,T.pointLightShadows.needsUpdate=q,T.spotLights.needsUpdate=q,T.spotLightShadows.needsUpdate=q,T.rectAreaLights.needsUpdate=q,T.hemisphereLights.needsUpdate=q}function _f(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return Q},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(T,q,mt){let At=Ct.get(T);At.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,At.__autoAllocateDepthBuffer===!1&&(At.__useRenderToTexture=!1),Ct.get(T.texture).__webglTexture=q,Ct.get(T.depthTexture).__webglTexture=At.__autoAllocateDepthBuffer?void 0:mt,At.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,q){let mt=Ct.get(T);mt.__webglFramebuffer=q,mt.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(T,q=0,mt=0){Y=T,K=q,Q=mt;let At=null,ct=!1,Rt=!1;if(T){let Pt=Ct.get(T);if(Pt.__useDefaultFramebuffer!==void 0){D.bindFramebuffer(W.FRAMEBUFFER,Pt.__webglFramebuffer),L.copy(T.viewport),et.copy(T.scissor),nt=T.scissorTest,D.viewport(L),D.scissor(et),D.setScissorTest(nt),H=-1;return}else if(Pt.__webglFramebuffer===void 0)ot.setupRenderTarget(T);else if(Pt.__hasExternalTextures)ot.rebindTextures(T,Ct.get(T.texture).__webglTexture,Ct.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let ie=T.depthTexture;if(Pt.__boundDepthTexture!==ie){if(ie!==null&&Ct.has(ie)&&(T.width!==ie.image.width||T.height!==ie.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ot.setupDepthRenderbuffer(T)}}let Qt=T.texture;(Qt.isData3DTexture||Qt.isDataArrayTexture||Qt.isCompressedArrayTexture)&&(Rt=!0);let Jt=Ct.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Jt[q])?At=Jt[q][mt]:At=Jt[q],ct=!0):T.samples>0&&ot.useMultisampledRTT(T)===!1?At=Ct.get(T).__webglMultisampledFramebuffer:Array.isArray(Jt)?At=Jt[mt]:At=Jt,L.copy(T.viewport),et.copy(T.scissor),nt=T.scissorTest}else L.copy(G).multiplyScalar(tt).round(),et.copy(Z).multiplyScalar(tt).round(),nt=J;if(mt!==0&&(At=P),D.bindFramebuffer(W.FRAMEBUFFER,At)&&D.drawBuffers(T,At),D.viewport(L),D.scissor(et),D.setScissorTest(nt),ct){let Pt=Ct.get(T.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+q,Pt.__webglTexture,mt)}else if(Rt){let Pt=q;for(let Qt=0;Qt<T.textures.length;Qt++){let Jt=Ct.get(T.textures[Qt]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+Qt,Jt.__webglTexture,mt,Pt)}}else if(T!==null&&mt!==0){let Pt=Ct.get(T.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Pt.__webglTexture,mt)}H=-1};function yc(T){let q=Ct.get(T);return(q.__readFormat!==T.format||q.__readType!==T.type)&&(q.__readFormat=T.format,q.__readType=T.type,q.__formatReadable=fe.textureFormatReadable(T.format),q.__typeReadable=fe.textureTypeReadable(T.type)),q}this.readRenderTargetPixels=function(T,q,mt,At,ct,Rt,zt,Pt=0){if(!(T&&T.isWebGLRenderTarget)){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Qt=Ct.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&zt!==void 0&&(Qt=Qt[zt]),Array.isArray(Qt)&&(Qt=Qt[0]),Qt){let Jt=D.getBoundFramebuffer(W.READ_FRAMEBUFFER);D.bindFramebuffer(W.READ_FRAMEBUFFER,Qt);try{let ie=T.textures[Pt],de=ie.format,Wt=ie.type;T.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Pt);let ce=yc(ie);if(ce.__formatReadable===!1){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ce.__typeReadable===!1){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=T.width-At&&mt>=0&&mt<=T.height-ct&&W.readPixels(q,mt,At,ct,vt.convert(de),vt.convert(Wt),Rt)}finally{D.bindFramebuffer(W.READ_FRAMEBUFFER,Jt)}}},this.readRenderTargetPixelsAsync=async function(T,q,mt,At,ct,Rt,zt,Pt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Qt=Ct.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&zt!==void 0&&(Qt=Qt[zt]),Array.isArray(Qt)&&(Qt=Qt[0]),Qt)if(q>=0&&q<=T.width-At&&mt>=0&&mt<=T.height-ct){let Jt=D.getBoundFramebuffer(W.READ_FRAMEBUFFER);D.bindFramebuffer(W.READ_FRAMEBUFFER,Qt);let ie=T.textures[Pt],de=ie.format,Wt=ie.type;T.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Pt);let ce=yc(ie);if(ce.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ce.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Fe=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,Fe),W.bufferData(W.PIXEL_PACK_BUFFER,Rt.byteLength,W.STREAM_READ),W.readPixels(q,mt,At,ct,vt.convert(de),vt.convert(Wt),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),D.bindFramebuffer(W.READ_FRAMEBUFFER,Jt);let Se=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await Wh(W,Se,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,Fe),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,Rt),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(Fe),W.deleteSync(Se),Rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,q=null,mt=0){let At=Math.pow(2,-mt),ct=Math.floor(T.image.width*At),Rt=Math.floor(T.image.height*At),zt=q!==null?q.x:0,Pt=q!==null?q.y:0;ot.setTexture2D(T,0),D.activeTexture(W.TEXTURE0),W.copyTexSubImage2D(W.TEXTURE_2D,mt,0,0,zt,Pt,ct,Rt),D.unbindTexture()},this.copyTextureToTexture=function(T,q,mt=null,At=null,ct=0,Rt=0){let zt,Pt,Qt,Jt,ie,de,Wt,ce,Fe,Se=T.isCompressedTexture?T.mipmaps[Rt]:T.image;if(mt!==null)zt=mt.max.x-mt.min.x,Pt=mt.max.y-mt.min.y,Qt=mt.isBox3?mt.max.z-mt.min.z:1,Jt=mt.min.x,ie=mt.min.y,de=mt.isBox3?mt.min.z:0;else{let xe=Math.pow(2,-ct);zt=Math.floor(T.width*xe),Pt=Math.floor(T.height*xe),T.isDataArrayTexture?Qt=Se.depth:T.isData3DTexture?Qt=Math.floor(Se.depth*xe):Qt=1,Jt=0,ie=0,de=0}At!==null?(Wt=At.x,ce=At.y,Fe=At.z):(Wt=0,ce=0,Fe=0);let ye=vt.convert(q.format),nn=vt.convert(q.type),Vt;q.isData3DTexture?(ot.setTexture3D(q,0),Vt=W.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(ot.setTexture2DArray(q,0),Vt=W.TEXTURE_2D_ARRAY):(ot.setTexture2D(q,0),Vt=W.TEXTURE_2D),D.activeTexture(W.TEXTURE0),D.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,q.flipY),D.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),D.pixelStorei(W.UNPACK_ALIGNMENT,q.unpackAlignment);let hn=D.getParameter(W.UNPACK_ROW_LENGTH),_e=D.getParameter(W.UNPACK_IMAGE_HEIGHT),ki=D.getParameter(W.UNPACK_SKIP_PIXELS),sn=D.getParameter(W.UNPACK_SKIP_ROWS),ao=D.getParameter(W.UNPACK_SKIP_IMAGES);D.pixelStorei(W.UNPACK_ROW_LENGTH,Se.width),D.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Se.height),D.pixelStorei(W.UNPACK_SKIP_PIXELS,Jt),D.pixelStorei(W.UNPACK_SKIP_ROWS,ie),D.pixelStorei(W.UNPACK_SKIP_IMAGES,de);let Ci=T.isDataArrayTexture||T.isData3DTexture,Hi=q.isDataArrayTexture||q.isData3DTexture;if(T.isDepthTexture){let xe=Ct.get(T),qe=Ct.get(q),Ln=Ct.get(xe.__renderTarget),Ce=Ct.get(qe.__renderTarget);D.bindFramebuffer(W.READ_FRAMEBUFFER,Ln.__webglFramebuffer),D.bindFramebuffer(W.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let Ve=0;Ve<Qt;Ve++)Ci&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Ct.get(T).__webglTexture,ct,de+Ve),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Ct.get(q).__webglTexture,Rt,Fe+Ve)),W.blitFramebuffer(Jt,ie,Jt+zt,ie+Pt,Wt,ce,Wt+zt,ce+Pt,W.DEPTH_BUFFER_BIT,W.NEAREST);D.bindFramebuffer(W.READ_FRAMEBUFFER,null),D.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(ct!==0||T.isRenderTargetTexture||Ct.has(T)){let xe=Ct.get(T),qe=Ct.get(q);D.bindFramebuffer(W.READ_FRAMEBUFFER,U),D.bindFramebuffer(W.DRAW_FRAMEBUFFER,F);for(let Ln=0;Ln<Qt;Ln++)Ci?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,xe.__webglTexture,ct,de+Ln):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,xe.__webglTexture,ct),Hi?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,qe.__webglTexture,Rt,Fe+Ln):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,qe.__webglTexture,Rt),ct!==0?W.blitFramebuffer(Jt,ie,Jt+zt,ie+Pt,Wt,ce,Wt+zt,ce+Pt,W.COLOR_BUFFER_BIT,W.NEAREST):Hi?W.copyTexSubImage3D(Vt,Rt,Wt,ce,Fe+Ln,Jt,ie,zt,Pt):W.copyTexSubImage2D(Vt,Rt,Wt,ce,Jt,ie,zt,Pt);D.bindFramebuffer(W.READ_FRAMEBUFFER,null),D.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else Hi?T.isDataTexture||T.isData3DTexture?W.texSubImage3D(Vt,Rt,Wt,ce,Fe,zt,Pt,Qt,ye,nn,Se.data):q.isCompressedArrayTexture?W.compressedTexSubImage3D(Vt,Rt,Wt,ce,Fe,Se.width,Se.height,Qt,ye,Se.data):W.texSubImage3D(Vt,Rt,Wt,ce,Fe,zt,Pt,Qt,ye,nn,Se):T.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,Rt,Wt,ce,zt,Pt,ye,nn,Se.data):T.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,Rt,Wt,ce,Se.width,Se.height,ye,Se.data):W.texSubImage2D(W.TEXTURE_2D,Rt,Wt,ce,zt,Pt,ye,nn,Se);D.pixelStorei(W.UNPACK_ROW_LENGTH,hn),D.pixelStorei(W.UNPACK_IMAGE_HEIGHT,_e),D.pixelStorei(W.UNPACK_SKIP_PIXELS,ki),D.pixelStorei(W.UNPACK_SKIP_ROWS,sn),D.pixelStorei(W.UNPACK_SKIP_IMAGES,ao),Rt===0&&q.generateMipmaps===!0&&q.mipmapsAutoUpdate===!0&&W.generateMipmap(Vt),D.unbindTexture()},this.initRenderTarget=function(T){Ct.get(T).__webglFramebuffer===void 0&&ot.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?ot.setTextureCube(T,0):T.isData3DTexture?ot.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?ot.setTexture2DArray(T,0):ot.setTexture2D(T,0),D.unbindTexture()},this.resetState=function(){K=0,Q=0,Y=null,D.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return In}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=he._getDrawingBufferColorSpace(t),e.unpackColorSpace=he._getUnpackColorSpace()}};var ks={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var En=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},f1=new wi(-1,1,1,-1,0,1),rc=class extends be{constructor(){super(),this.setAttribute("position",new pe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new pe([0,2,0,0,2,0],2))}},d1=new rc,Qi=class{constructor(t){this._mesh=new ue(d1,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,f1)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var wA=class extends En{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof me?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=yi.clone(t.uniforms),this.material=new me({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Qi(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Xr=class extends En{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},MA=class extends En{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var _A=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new Ft);this._width=n.width,this._height=n.height,e=new Oe(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Je}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new wA(ks),this.copyPass.material.blending=Mi,this.timer=new br}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),A=this.renderer.state.buffers.stencil;A.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),A.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Xr!==void 0&&(o instanceof Xr?n=!0:o instanceof MA&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new Ft);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var vA=class extends En{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new bt}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var bu={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new bt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Hs=class i extends En{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new Ft(t.x,t.y):new Ft(256,256),this.clearColor=new bt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Oe(r,o,{type:Je,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){let f=new Oe(r,o,{type:Je,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+c,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let u=new Oe(r,o,{type:Je,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+c,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),o=Math.round(o/2)}let a=bu;this.highPassUniforms=yi.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new me({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let A=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(A[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new Ft(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new X(1,1,1),new X(1,1,1),new X(1,1,1),new X(1,1,1),new X(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=yi.clone(ks.uniforms),this.blendMaterial=new me({uniforms:this.copyUniforms,vertexShader:ks.vertexShader,fragmentShader:ks.fragmentShader,premultipliedAlpha:!0,blending:Ye,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new bt,this._oldClearAlpha=1,this._basic=new je,this._fsQuad=new Qi(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Ft(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let A=0;A<this.nMips;A++)this._fsQuad.material=this.separableBlurMaterials[A],this.separableBlurMaterials[A].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[A].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[A]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[A].uniforms.colorTexture.value=this.renderTargetsHorizontal[A].texture,this.separableBlurMaterials[A].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[A]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[A];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let s=[],r=[];for(let o=1;o<t;o+=2){let a=e[o],A=o+1<t?e[o+1]:0,l=a+A;s.push((o*a+(o+1)*A)/l),r.push(l)}return new me({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Ft(.5,.5)},direction:{value:new Ft(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new me({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Hs.BlurDirectionX=new Ft(1,0);Hs.BlurDirectionY=new Ft(0,1);var qr={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var yA=class extends En{constructor(){super(),this.isOutputPass=!0,this.uniforms=yi.clone(qr.uniforms),this.material=new Rs({name:qr.name,uniforms:this.uniforms,vertexShader:qr.vertexShader,fragmentShader:qr.fragmentShader}),this._fsQuad=new Qi(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},he.getTransfer(this._outputColorSpace)===we&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Tr?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ir?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Dr?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Rr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Ur?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Fr?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Pr&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var EA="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pKCAEBQSAkJCWAhIAQWhKCQEhISCEBQSCkJSSAhISQWhqCQEhISCEJACCkJRSAgICQUhICQUhISiEJASAkJRSQgICQUhICQUhICSEBCSCkJBSSgICQUhICUUhKCSEJASCkJASSgIAQUhICQVhICyUBASCkJBSSgIAWWhICQVhICSUBASikJASSgIAWWhICUUhICSUBACCkJASCgIASWhICUUhIKSUBACikJBSioIASWhIAQUhICSUBACCkJBSioIASWhIAQUhICSUBACSkJBCCoIASWhKAQUhYKSVBAASkJBCSgIASWhKAAUhIISVBAASlJRASgIASWhIAAUhKISVBAASkJRACgIBQWoIAAUpKICUBACCkJBACgIRQWoIAAUpKICUBAACkBBACgIRQWoIAAUpIICUBCIClBBACgIRQWgIAAUoIIAUBCIClBBAChIBQWgIBAVgIIAUBCKClBBAChABQWgIBAVgIIAUBCKCkBBICpABQGgIBQVoIIAUAAKCkBBICpABQGgIBQVoIJAVIAKCkBBKCpABQGoABQVgIJAVICKAkBRKCoARYGoABQUgIJAVIAKAlABKCoABYGoABUEgIJQVIAKAlEBKCgABYGoABUUgAJQVAAKAlEBKCgABaGoABUVogJQVAAKAlERKCoABaCoABUUogJQUAAKAlERKioABaCoABUUogJQVAAKQFEBKigEBaCgCBQUogJQVAAKQFEBKihEBeCgCBQQoiJUVACKSEERKihEBaCoCBQQoiJUUAiKSEERKiAERaCoCBSQgiJUUAwKSEERKCAERaCoGBSQgiJUQAwKwFERKCAERaigGBSQgiJQQAgKQEExKCAEBaiAGBSQoyJQQAgKQFExKCAFBaiAGBSQgiJQQAwKQEExKCAFRaCAGBSRgmJQQAwKQAExKCAFRaiAGBSAg2JQQAoKUAExKCAFRaCAEBSAgmJUQAqKUAExKCAFRaiAEBSAAmJUQAqKUAEhKAAFxaiAFBSBA2JUQAqKQAEhKAAFhKiAFBSAAmJUAIqKQAEhKgBFhKCAFBWBA0JQAAoKQQEpKAAFxKCAFBSAAkJQAIoIQQEpKAAHxKAAFBSAAlJQAAoIQQEpKAAFxKAAFBWCAlJQAAoIQQEoKAAFxKAAFBSCAlJQAAoIQQEoKAAFpKAAFBCCAlBQAAoIQQEoKABFpKAAFBCCAlBQAAoIQQEoIARFoKAAFBCCIlBQAApIQQEoIARFoKAIFBCCAlBQAIpAQQEoIARFoKAIFJGCAlBACIpCQQEoIAQFoKAAFIGCAlBACIpCQREoIgUFoKAAFIWCAlBACApAQQEoAgUFoIgQFIWCIlBECApAQQEoAgUFoIgQFIGCIlBECgpAEQEoCgUFoIgQFICCIlAUCgpAEQE4CgVFoIgUFICiIlAUCgpAEQEoAgVFompWVtp62tv/+////////////a29PaUnInAEiopAUSkoAkVEoCgUFIEiAlAEiohAUSgoAkUEoAgUFIGiElAEioxAUSgoAkUEoAgUEYGiEFAEighAUSgoAkUEoAgUEYGiEFAEighAESgiAkUloAgUEYGiUEAEighAESgiAkUhoAgUEYEiUEQEigpAESgiAkWhiAgUEYEiUEQEikJAESgiAkWhiAgUEYAiUEQEikJQESgiAkWgiAgUBaAiUEQEjkIRESgiQkWgiAgUBaAiUEQEjkARESgKQkWgiAgUhaAiUESEikARESgKQEWgiAgUgSIiUBSEikARESgKQEWgiAgVgSIiUBSEikARESgKRUWgCAgVgSIiUBSEikARECoCRUSgKAgVgSIgUBSAikARECoCRUSgKAgVgSIgUASKiEARECoCRUCgKAgVgSIgVASKiEARECoCRUCgCBwRgSIgVASKgEARECICRUCgCBQRgSIgVASKgEARECICRUCoCBQBgSIgVASKgEAROCICRUCoCBQBgSIgRASKgEARKCICRUCoCBQBgSJgRASKgFARKAICRUCICBQBgSJgRASKgFARKAICRcCICBQBgSJQBASKgBARKAICRcCICBQBoSJQBASKgBARKAICRYAICBQBISJQBASKgBERKAICRaAICBQBISJQBASKgBEQKAJCRKAICBQBIyJQBASKABEQKAJCRKAICBQBIyBQBASIABEQKAJCRKAICBQBIiBQAISIQBEQKABGQKAICBABIiBQAISIQBEQKABEQKAACBCBIiBQAISAQAEQIABEQKAACBGBAiBAAIiAQAEQIABEQKAACAGBAiBAAAiAAAEQIgIEQIAAEAEBAiBAAAiAAAEQAgAEQAAAEAABAiAAAAiAAAEgAAAEQAAAEAgBAiAAAAiAAAEgAAAEQAAAEAABAmAAAAiAAAEgAAIEQAAAEAABAkAAAAiAAAAgAAIEwAAAEAABAkAAAAiAAAAgEAIEgAAAEAgBAEAABAgAAAAgEAIEgAAAEAABAEAAAAgAAQAgEAAAgAAAAAAAAEAgAAAAAQAgAAAAgAAAAAAAAEAgAAAAAQAgAAAAgAAAAAACAEAAAAAAAQAAAAAAgEAAAAACAEAAAAAAAQAAAAQAgAAAAAACAQAABAAAAQAAAAQAAAAIAAACAQAACAAAAQAAAAQCAAAIAAACAAAACAAAAQAAAAQCAAAAAAACAAAACAQAAAAAAAQAAAAACAACAAAACAAAAAAAAAQAAAAQCAAAAAAACAAAACAQAAQAAAAQAAAAAAAACAAAACAQAAAAAAAQAAAAQCAAAAAAACAAAAAAAAAQAAAAQAAAAAAAACAAAAAAAAAQAAAAQAAAAAAAACAAAACAAAAQAAAAQAAAAAAAACAAAACAAAAAAAAAQAAAAAABACAAAACAAAAAAAAAQAAAAAABAAAAAACAAAAAAAAAAAAAAAABAAAAAACAAAAAAAIAAAAAAAABAAAAAAAAAAAAAAIAAAAACAABAAAAAAAAAAAAAAIAAAAAAAAAAAAAAAAAAAAAAAIAAAAAAAABAAAAAAAAAAAAAAIAAAAAAAAAAAAABAAAAAAAAAIAAAAAAAABAAAABAAAAAAAAAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA";var zs=matchMedia("(prefers-reduced-motion:reduce)"),dt=(i,t,e)=>new X(i,t,e),rt=(i=1,t=0)=>t+Math.random()*(i-t),le=(i,t,e)=>Math.max(t,Math.min(e,i)),ve=(i,t)=>1-Math.exp(-i*t),Vs=i=>Uint8Array.from(atob(i),t=>t.charCodeAt(0)),Zt=new bt("#2f62ff"),$t=new bt("#ffffff"),p1="attribute float size; attribute vec3 tint; attribute float a; uniform float u; varying vec4 c; void main(){ c = vec4(tint, a); vec4 p = modelViewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * p; gl_PointSize = a > 0. ? max(size * u, 1.2) : 0.; }",m1=`varying vec4 c; void main(){ float d = length(gl_PointCoord - .5) * 2.; float g = smoothstep(1., .55, d); gl_FragColor = vec4(c.rgb, c.a * g); if (g < .01) discard;
#include <colorspace_fragment>
}`,Zr=(i=p1,t={},e=m1)=>new me({vertexShader:i,fragmentShader:e,uniforms:{u:{value:1},...t},transparent:!0,depthWrite:!1,blending:Ye}),Te=class{constructor(t,e=Zr()){let n=this.g=new be,s=(r,o)=>{let a=new Le(new Float32Array(t*o),o);return a.setUsage(Ul),n.setAttribute(r,a),a};this.p=s("position",3),this.s=s("size",1),this.c=s("tint",3),this.a=s("a",1),this.n=t,this.i=0,this.o=new pr(n,e),this.o.frustumCulled=!1}put(t,e,n,s,r,o){let a=this.i;a>=this.n||(this.i++,this.p.setXYZ(a,t,e,n),this.s.setX(a,s),this.c.setXYZ(a,r.r,r.g,r.b),this.a.setX(a,o))}done(){let t=this.i;if(!(!t&&!this.was)){this.was=t,this.g.setDrawRange(0,t),this.i=0;for(let e of[this.p,this.s,this.c,this.a])e.clearUpdateRanges(),e.addUpdateRange(0,t*e.itemSize),e.needsUpdate=!0}}},Qe=class{constructor(t){let e=this.g=new be;this.p=new Le(new Float32Array(t*6),3),this.c=new Le(new Float32Array(t*6),3),e.setAttribute("position",this.p),e.setAttribute("color",this.c),this.n=t*2,this.i=0,this.o=new dr(e,new Is({vertexColors:!0,transparent:!0,depthWrite:!1,blending:Ye})),this.o.frustumCulled=!1}put(t,e,n,s,r){this.i>=this.n||(this.p.setXYZ(this.i,t,e,n),this.c.setXYZ(this.i++,s.r*r,s.g*r,s.b*r))}done(){let t=this.i;if(!(!t&&!this.was)){this.was=t,this.g.setDrawRange(0,t),this.i=0;for(let e of[this.p,this.c])e.clearUpdateRanges(),e.addUpdateRange(0,t*3),e.needsUpdate=!0}}},Ge=(i=40)=>({scene:new $n,cam:new an(i,1,.05,9e3),mats:[],labels:[],bloom:[.55,.5,.1],buttons:[],poke(){},drag(){},down(){},up(){}}),Sn=(i,t,e,n=.2,s=.1,r=.4)=>{let o=n,a=!1;return i.down=()=>{a=!0},i.up=()=>{a=!1},i.drag=(A,l)=>{r-=A*2,o=le(o+l,-.6,1.3)},A=>{a||(r+=A*s);let l=t*(i.far||1);i.cam.position.set(Math.sin(r)*Math.cos(o)*l,e+Math.sin(o)*l,Math.cos(r)*Math.cos(o)*l),i.cam.lookAt(0,e,0)}};var wn=i=>{i.view=(t,e)=>{i.far=Math.max(1,1.05/(t/e))}},Wn=(i,t)=>{let e=new bt(t),n=i.attributes.position.count,s=new Float32Array(n*3);for(let r=0;r<n;r++)s.set([e.r,e.g,e.b],r*3);return i.setAttribute("color",new Le(s,3)),i},oc=new WeakMap,Ai=i=>{if(oc.has(i))return oc.get(i);let t=new $n,e=(r,o,a,A,l,c,f,u)=>{let p=new ue(new He(a,A,l),new je({color:new bt(r).multiplyScalar(o)}));p.position.set(c,f,u),t.add(p)};t.add(new ue(new mn(20,24,16),new je({color:"#070a18",side:We}))),e("#ffffff",3.2,7,.2,2.4,0,8,1),e("#3f6dff",5,.3,6,9,-9,3,-2),e("#3f6dff",3.4,.3,5,9,9,3,-3),e("#cfdcff",1.5,8,1.4,.2,0,3,10),e("#1b3cff",.7,16,.2,16,0,-7,0);let n=new Qs(i),s=n.fromScene(t,.03).texture;return n.dispose(),oc.set(i,s),s};var Tu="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",Iu=["\uC11C\uC6B8\uC5ED","\uC7A0\uC2E4","\uD64D\uB300\uC785\uAD6C","\uACE0\uC18D\uD130\uBBF8\uB110","\uAC15\uB0A8","\uC0AC\uB2F9","\uC120\uB989","\uC2E0\uB9BC","\uC885\uB85C3\uAC00","\uC2E0\uB3C4\uB9BC","\uAD6C\uB85C\uB514\uC9C0\uD138\uB2E8\uC9C0","\uAC74\uB300\uC785\uAD6C","\uAC00\uC0B0\uB514\uC9C0\uD138\uB2E8\uC9C0","\uC5EC\uC758\uB3C4","\uC218\uC6D0","\uC0BC\uC131","\uC2DC\uCCAD","\uC131\uC218","\uC744\uC9C0\uB85C\uC785\uAD6C","\uC11C\uC6B8\uB300\uC785\uAD6C","\uD569\uC815","\uC6A9\uC0B0","\uAD50\uB300","\uC5ED\uC0BC","\uC601\uB4F1\uD3EC","\uCCAD\uB7C9\uB9AC","\uB178\uC6D0","\uC2E0\uCD0C","\uD61C\uD654","\uB3D9\uB300\uBB38\uC5ED\uC0AC\uBB38\uD654\uACF5\uC6D0","\uACF5\uB355","\uCC9C\uD638","\uC655\uC2ED\uB9AC","\uB2F9\uC0B0","\uC5F0\uC2E0\uB0B4","\uBA85\uB3D9","\uC885\uAC01","\uCD1D\uC2E0\uB300\uC785\uAD6C","\uC218\uC11C","\uB178\uB7C9\uC9C4","\uC744\uC9C0\uB85C3\uAC00","\uC218\uC720","\uC591\uC7AC","\uB300\uB9BC","\uB3D9\uB300\uBB38","\uBD80\uCC9C","\uAD11\uD654\uBB38","\uCDA9\uBB34\uB85C","\uAE40\uD3EC\uACF5\uD56D","\uC2E0\uB17C\uD604","\uBD80\uD3C9","\uACBD\uBCF5\uAD81","\uC555\uAD6C\uC815","\uB0A8\uBD80\uD130\uBBF8\uB110","\uC548\uAD6D","\uB514\uC9C0\uD138\uBBF8\uB514\uC5B4\uC2DC\uD2F0","\uC30D\uBB38","\uBC94\uACC4","\uAC15\uBCC0","\uD68C\uAE30","\uD68C\uD604","\uD654\uACE1","\uB099\uC131\uB300","\uAE08\uC815","\uAE4C\uCE58\uC0B0","\uCC3D\uB3D9","\uC131\uC2E0\uC5EC\uB300\uC785\uAD6C","\uAD70\uC790","\uC5ED\uACE1","\uBBF8\uC544\uC0AC\uAC70\uB9AC","\uBAA8\uB780","\uC2E0\uC0AC","\uC601\uB4F1\uD3EC\uAD6C\uCCAD","\uC2E0\uB300\uBC29","\uB9C8\uACE1\uB098\uB8E8","\uC1A1\uB0B4","\uC548\uC591","\uAD6C\uC758","\uB69D\uC12C","\uC778\uB355\uC6D0","\uC57C\uD0D1","\uBD09\uCC9C","\uC7A0\uC2E4\uC0C8\uB0B4","\uC885\uD569\uC6B4\uB3D9\uC7A5","\uC0C1\uBD09","\uC885\uB85C5\uAC00","\uAC15\uB0A8\uAD6C\uCCAD","\uC2E0\uB2F9","\uC11C\uD604","\uAC1C\uBD09","\uBD09\uC740\uC0AC","\uBC1C\uC0B0","\uAE38\uC74C","\uBD88\uAD11","\uAD6C\uD30C\uBC1C","\uBB38\uB798","\uAC00\uC591","\uAD11\uBA85\uC0AC\uAC70\uB9AC","\uB3D9\uBB18\uC55E","\uC11C\uCD08","\uC624\uBAA9\uAD50","\uC2E0\uC124\uB3D9","\uCCA0\uC0B0","\uC744\uC9C0\uB85C4\uAC00","\uD559\uB3D9","\uC2E0\uC6A9\uC0B0","\uC11D\uACC4","\uBB38\uC815","\uC758\uC815\uBD80","\uC0C1\uACC4","\uC911\uC559","\uC0BC\uC1A1","\uC8FC\uC548","\uC5B4\uB9B0\uC774\uB300\uACF5\uC6D0","\uC7A5\uD55C\uD3C9","\uC11C\uB300\uBB38","\uD64D\uC81C","\uC555\uAD6C\uC815\uB85C\uB370\uC624","\uC11D\uCD0C","\uAC15\uB3D9","\uD558\uACC4","\uBBF8\uC0AC","\uB3C4\uBD09\uC0B0","\uC774\uB300","\uC751\uC554","\uD0DC\uB989\uC785\uAD6C","\uC62C\uB9BC\uD53D\uACF5\uC6D0","\uC5FC\uCC3D","\uAD6C\uB85C","\uB17C\uD604","\uBC29\uBC30","\uCCAD\uB2F4","\uC815\uC790","\uC81C\uAE30\uB3D9","\uC7A5\uC9C0","\uAC00\uB77D\uC2DC\uC7A5","\uD3C9\uCD0C","\uB9DD\uC6D0","\uC57D\uC218","\uBCD1\uC810","\uC628\uC218","\uC0B0\uBCF8","\uBAA9\uB3D9","\uBBF8\uC544","\uAD6D\uD68C\uC758\uC0AC\uB2F9","\uC544\uCC28\uC0B0","\uC0AC\uAC00\uC815","\uC554\uC0AC","\uC131\uADE0\uAD00\uB300","\uC120\uC815\uB989","\uD55C\uC131\uB300\uC785\uAD6C","\uC219\uB300\uC785\uAD6C","\uB3C5\uC0B0","\uC0C1\uB85D\uC218","\uB2F5\uC2ED\uB9AC","\uC5EC\uC758\uB098\uB8E8","\uB3D9\uC554","\uC778\uCC9C\uACF5\uD56D1\uD130\uBBF8\uB110","\uBA74\uBAA9","\uC22D\uC2E4\uB300\uC785\uAD6C","\uD55C\uD2F0","\uB179\uBC88","\uBBF8\uAE08","\uC2E0\uB300\uBC29\uC0BC\uAC70\uB9AC","\uC0BC\uAC01\uC9C0","\uC6B0\uC7A5\uC0B0","\uC548\uC554","\uC911\uACC4","\uB9C8\uD3EC\uAD6C\uCCAD","\uC774\uCD0C","\uB9DD\uD3EC","\uC0C1\uC77C\uB3D9","\uC0C1\uC655\uC2ED\uB9AC","\uC7A0\uC2E4\uB098\uB8E8","\uB0A8\uAD6C\uB85C","\uC8FD\uC804","\uB3D9\uC778\uCC9C","\uCDA9\uC815\uB85C","\uB0B4\uBC29","\uC218\uC6D0\uC2DC\uCCAD","\uB9C8\uD3EC","\uB0A8\uD55C\uC0B0\uC131\uC785\uAD6C","\uD68C\uB8E1","\uC11C\uC6B8\uC232","\uC2E0\uAE38","\uB3C4\uACE1","\uB9C8\uB4E4","\uB300\uBC29","\uC2E0\uC815","\uD0DC\uD3C9","\uD55C\uC591\uB300","\uACF5\uB989","\uACC4\uC591","\uC774\uD0DC\uC6D0","\uC218\uB77D\uC0B0","\uC0C1\uB3C4","\uC0C8\uC808","\uB3D9\uB300\uC785\uAD6C","\uC218\uB0B4","\uC790\uC591","\uC548\uC0B0","\uB454\uCD0C\uB3D9","\uB9C8\uACE1","\uC815\uBD80\uACFC\uCC9C\uCCAD\uC0AC","\uB300\uCE58","\uC6D4\uACE1","\uB2E8\uB300\uC624\uAC70\uB9AC","\uD654\uC11C","\uB4F1\uCD0C","\uAD11\uB098\uB8E8","\uD654\uB791\uB300","\uC911\uC559\uBCF4\uD6C8\uBCD1\uC6D0","\uC6D0\uB2F9","\uC601\uB4F1\uD3EC\uC2DC\uC7A5","\uB9E4\uBD09","\uAC00\uCC9C\uB300","\uB300\uD654","\uC624\uB958\uB3D9","\uBCF4\uB77C\uB9E4","\uC2E0\uD48D","\uCC9C\uC655","\uC6D0\uD765","\uB0A8\uC131","\uC911\uD654","\uC544\uD604","\uC0C1\uC218","\uC678\uB300\uC55E","\uB3CC\uACF6\uC774","\uC77C\uC0B0","\uAE08\uCC9C\uAD6C\uCCAD","\uC81C\uBB3C\uD3EC","\uD6A8\uCC3D\uACF5\uC6D0\uC55E","\uC815\uC655","\uBA39\uACE8","\uAE30\uD765","\uC911\uACE1","\uD55C\uAC15\uC9C4","\uC624\uB9AC","\uC77C\uC6D0","\uD55C\uB300\uC55E","\uACE0\uB355","\uB300\uCCAD","\uC5B8\uC8FC","\uAC15\uB3D9\uAD6C\uCCAD","\uC11C\uC6B8\uB300\uBCA4\uCC98\uD0C0\uC6B4","\uB300\uACE1","\uBCF4\uBB38","\uBC29\uD559","\uBC31\uC11D","\uC2E0\uC815\uB124\uAC70\uB9AC","\uC6B4\uC11C","\uD751\uC11D","\uAC70\uC5EC","\uC591\uCC9C\uD5A5\uAD50","\uAD7D\uC740\uB2E4\uB9AC","\uC624\uAE08","\uBD88\uC554\uC0B0","\uB300\uD765","\uAD6C\uC77C","\uC8FC\uC5FD","\uBCF5\uC815","\uB3C4\uB18D","\uACE0\uB824\uB300","\uC99D\uC0B0","\uC1A1\uD30C","\uAD11\uD765\uCC3D","\uC601\uD1B5","\uACE0\uC794","\uC911\uB3D9","\uC625\uC218","\uB0A8\uC601","\uAD11\uC6B4\uB300","\uB9DD\uC6D4\uC0AC","\uC7A5\uC2B9\uBC30\uAE30","\uAE38\uB3D9","\uC758\uC655","\uD558\uB0A8\uC2DC\uCCAD","\uC0DB\uAC15","\uC815\uBC1C\uC0B0","\uBD80\uAC1C","\uC624\uC774\uB3C4","\uC120\uC720\uB3C4","\uBD09\uD654\uC0B0","\uBA85\uD559","\uBA85\uC77C","\uB3C5\uB9BD\uBB38","\uC11D\uC218","\uAD6C\uC0B0","\uC2E0\uC774\uBB38","\uAD6C\uB9AC","\uC0BC\uC804","\uC57C\uB2F9","\uC778\uCC9C\uACF5\uD56D2\uD130\uBBF8\uB110","\uC778\uD558\uB300","\uAE08\uD638","\uACBD\uAE30\uAD11\uC8FC","\uB300\uACF5\uC6D0","\uC591\uC8FC","\uB9DD\uC6B0","\uD589\uB2F9","\uBCF4\uB77C\uB9E4\uBCD1\uC6D0","\uBABD\uCD0C\uD1A0\uC131","\uB9C8\uB450","\uC18C\uC0AC","\uD0C4\uD604","\uD589\uC2E0","\uC120\uBC14\uC704","\uC9C0\uCD95","\uC6D4\uACC4","\uC591\uD3C9","\uB0A8\uC704\uB840","\uBC29\uC774","\uAD00\uC545","\uCCAD\uAD6C","\uC99D\uBBF8","\uCCAD\uB77C\uAD6D\uC81C\uB3C4\uC2DC","\uB9C8\uCC9C","\uBC31\uC6B4","\uBC31\uB9C8","\uC11D\uCD0C\uACE0\uBD84","\uC0BC\uC131\uC911\uC559","\uACBD\uCC30\uBCD1\uC6D0","\uBC29\uD654","\uC774\uB9E4","\uAD6C\uC131","\uD558\uB0A8\uAC80\uB2E8\uC0B0","\uC6B4\uC815","\uC9C0\uD589","\uC591\uCC9C\uAD6C\uCCAD","\uC2E0\uBC29\uD654","\uC0C1\uC6D4\uACE1","\uB355\uC815","\uAE08\uCD0C","\uBD81\uD55C\uC0B0\uBCF4\uAD6D\uBB38","\uC6D4\uB4DC\uCEF5\uACBD\uAE30\uC7A5","\uD3C9\uB0B4\uD638\uD3C9","\uBC18\uD3EC","\uAC00\uB2A5","\uAD70\uD3EC","\uAC1C\uB871","\uC554\uC0AC\uC5ED\uC0AC\uACF5\uC6D0","\uB2F9\uC815","\uD48D\uC0B0","\uC778\uCC9C","\uC1A1\uC815","\uC560\uC624\uAC1C","\uB355\uACC4","\uACFC\uCC9C","\uC2E0\uAE08\uD638","\uC0B0\uC131","\uAC15\uC77C","\uAC80\uC554","\uACBD\uB9C8\uACF5\uC6D0","\uC18C\uB798\uD3EC\uAD6C","\uAC00\uC88C","\uC194\uC0D8","\uB3C4\uBD09","\uC1A1\uD30C\uB098\uB8E8","\uB9C8\uC7A5","\uBB38\uC0B0","\uAC1C\uD654\uC0B0","\uC911\uB791","\uB300\uBAA8\uC0B0\uC785\uAD6C","\uB179\uC0AC\uD3C9","\uC6A9\uB9C8\uC0B0","\uAC04\uC11D","\uD310\uAD50","\uB178\uB4E4","\uC218\uC9C4","\uB355\uC18C","\uC778\uCC9C\uB17C\uD604","\uB9E4\uD0C4\uAD8C\uC120","\uACE0\uC0C9","\uC0AC\uB9AC","\uC7A0\uC6D0","\uC2E0\uD765","\uB9E4\uAD50","\uC0C1\uAC08","\uCD08\uC9C0","\uB300\uC57C\uBBF8","\uC6D0\uC885","\uAE08\uB989","\uC815\uB989","\uB2F9\uACE1","\uC2E0\uBC18\uD3EC","\uC5F0\uC218","\uC624\uBAA9\uCC9C","\uB2A5\uACE1","\uC601\uC885","\uCCAD\uBA85","\uC6D0\uC778\uC7AC","\uD558\uB0A8\uD48D\uC0B0","\uBC18\uC6D4","\uB179\uC591","\uC2E0\uAC08","\uC2E0\uBAA9\uB3D9","\uB9C8\uC11D","\uB3D9\uC791","\uC22D\uC758","\uB179\uCC9C","\uC624\uC0B0\uB300","\uAC00\uC624\uB9AC","\uAC1C\uD3EC\uB3D9","\uB454\uCD0C\uC624\uB95C","\uB3C4\uD654","\uC218\uB9AC\uC0B0","\uBB34\uC545\uC7AC","\uC0AC\uD3C9","4.19\uBBFC\uC8FC\uBB18\uC9C0","\uAD11\uBA85","\uD654\uACC4","\uAD00\uC545\uC0B0","\uD638\uAD6C\uD3EC","\uC5ED\uCD0C","\uC591\uD3C9","\uCD08\uC6D4","\uBD81\uD55C\uC0B0\uC6B0\uC774","\uC138\uB958","\uCC3D\uC2E0","\uB3C4\uC6D0","\uC11C\uC6D0","\uAD6C\uB8E1","\uD1F4\uACC4\uC6D0","\uC138\uB9C8","\uD55C\uB0A8","\uD55C\uC131\uBC31\uC81C","\uD55C\uAD6D\uD56D\uACF5\uB300","\uBCF4\uB77C\uB9E4\uACF5\uC6D0","\uC591\uC6D0","\uAC15\uB9E4","\uC11C\uC6B8\uC9C0\uBC29\uBCD1\uBB34\uCCAD","\uB3D9\uB450\uCC9C\uC911\uC559","\uC6D4\uACF6","\uC6A9\uB2F5","\uC218\uC0C9","\uC774\uCC9C","\uACF5\uD56D\uC2DC\uC7A5","\uC2E0\uB0B4","\uC7A5\uC554","\uBD80\uCC9C\uC885\uD569\uC6B4\uB3D9\uC7A5","\uB3C5\uBC14\uC704","\uC194\uBC2D\uACF5\uC6D0","\uAC08\uB9E4","\uC0BC\uC591\uC0AC\uAC70\uB9AC","\uC1A1\uB3C4","\uBCC4\uB0B4","\uAC1C\uD654","\uBD80\uBC1C","\uB3C4\uC2EC","\uC6A9\uB450","\uC11C\uBE59\uACE0","\uBCF4\uC815","\uC0BC\uC591","\uACE4\uC9C0\uC554","\uC0BC\uB3D9","\uC11C\uAC15\uB300","\uCCAD\uD3C9","\uD559\uC5EC\uC6B8","\uC591\uC218","\uC2E0\uAE38\uC628\uCC9C","\uC18C\uC694\uC0B0","\uB3D9\uB450\uCC9C","\uC0AC\uB989","\uBC84\uD2F0\uACE0\uAC1C","\uC751\uBD09","\uC2E0\uD3EC","\uC6D4\uB871","\uB0A8\uB3D9\uC778\uB354\uC2A4\uD30C\uD06C","\uAD6C\uBC18\uD3EC","\uACF5\uD56D\uD654\uBB3C\uCCAD\uC0AC","\uAE08\uACE1","\uCC9C\uB9C8\uC0B0","\uBCF4\uC0B0","\uC2E0\uB454\uB3C4\uC608\uCD0C","\uC5B4\uCC9C","\uB300\uC131\uB9AC","\uC2E0\uB2F5","\uC11C\uB3D9\uD0C4","\uB0A8\uD0DC\uB839","\uD30C\uC8FC","\uB3C4\uB9BC\uCC9C","\uC131\uB0A8","\uC6B4\uAE38\uC0B0","\uD314\uB2F9","\uAD6D\uC218","\uACE1\uC0B0","\uC544\uC2E0","\uC57C\uBAA9","\uC0C1\uCC9C","\uC624\uBE48","\uC2E0\uC6D0","\uB2EC\uC6D4","\uC784\uC9C4\uAC15","\uAE4C\uCE58\uC6B8"],Ws=[["1",460,461],["1",461,472],["1",472,431],["1",431,327],["1",327,331],["1",331,346],["1",346,297],["1",297,393],["1",393,337],["1",337,108],["1",108,182],["1",182,272],["1",272,122],["1",122,356],["1",356,247],["1",247,65],["1",65,399],["1",399,308],["1",308,271],["1",271,106],["1",106,288],["1",288,226],["1",226,59],["1",59,25],["1",25,133],["1",133,101],["1",101,98],["1",98,44],["1",44,85],["1",85,8],["1",8,36],["1",36,16],["1",16,0],["1",0,270],["1",270,21],["1",21,39],["1",39,187],["1",187,184],["1",184,24],["1",24,9],["1",9,128],["1",128,258],["1",258,89],["1",89,217],["1",217,140],["1",140,68],["1",68,303],["1",303,45],["1",45,268],["1",268,75],["1",75,279],["1",279,50],["1",50,317],["1",317,156],["1",156,365],["1",365,112],["1",112,404],["1",404,230],["1",230,419],["1",419,176],["1",176,343],["1",128,12],["1",12,152],["1",152,229],["1",229,286],["1",286,312],["1",312,76],["1",76,283],["1",283,63],["1",63,338],["1",338,341],["1",341,275],["1",275,148],["1",148,207],["1",207,14],["1",14,417],["1",417,139],["1",139,423],["1",423,400],["2",16,18],["2",18,40],["2",40,103],["2",103,29],["2",29,87],["2",87,172],["2",172,32],["2",32,190],["2",190,78],["2",78,17],["2",17,11],["2",11,77],["2",77,58],["2",58,173],["2",173,1],["2",1,82],["2",82,83],["2",83,15],["2",15,6],["2",6,23],["2",23,4],["2",4,22],["2",22,99],["2",99,130],["2",130,5],["2",5,62],["2",62,19],["2",19,81],["2",81,7],["2",7,73],["2",73,10],["2",10,43],["2",43,9],["2",9,95],["2",95,72],["2",72,33],["2",33,20],["2",20,2],["2",2,27],["2",27,123],["2",123,224],["2",224,177],["2",177,16],["2",17,433],["2",433,476],["2",476,449],["2",449,101],["2",9,480],["2",480,328],["2",328,249],["2",249,64],["3",216,259],["3",259,278],["3",278,302],["3",302,248],["3",248,245],["3",245,212],["3",212,221],["3",221,111],["3",111,307],["3",307,94],["3",94,34],["3",34,93],["3",93,161],["3",161,116],["3",116,406],["3",406,285],["3",285,51],["3",51,54],["3",54,8],["3",8,40],["3",40,47],["3",47,197],["3",197,138],["3",138,294],["3",294,269],["3",269,52],["3",52,71],["3",71,374],["3",374,3],["3",3,22],["3",22,53],["3",53,42],["3",42,214],["3",214,185],["3",185,204],["3",204,457],["3",457,241],["3",241,238],["3",238,38],["3",38,135],["3",135,321],["3",321,255],["4",256,109],["4",109,26],["4",26,65],["4",65,56],["4",56,41],["4",41,143],["4",143,69],["4",69,92],["4",92,66],["4",66,150],["4",150,28],["4",28,44],["4",44,29],["4",29,47],["4",47,35],["4",35,60],["4",60,0],["4",0,151],["4",151,164],["4",164,105],["4",105,169],["4",169,397],["4",397,37],["4",37,5],["4",5,478],["4",478,306],["4",306,352],["4",352,296],["4",296,347],["4",347,203],["4",203,79],["4",79,136],["4",136,57],["4",57,63],["4",63,141],["4",141,405],["4",405,379],["4",379,392],["4",392,153],["4",153,239],["4",239,110],["4",110,267],["4",267,378],["4",378,200],["4",200,459],["4",459,232],["4",232,280],["5",322,360],["5",360,48],["5",48,344],["5",344,202],["5",202,91],["5",91,165],["5",165,61],["5",61,64],["5",64,188],["5",188,142],["5",142,100],["5",100,309],["5",309,72],["5",72,213],["5",213,184],["5",184,13],["5",13,155],["5",155,180],["5",180,30],["5",30,345],["5",345,177],["5",177,115],["5",115,46],["5",46,8],["5",8,103],["5",103,29],["5",29,313],["5",313,348],["5",348,299],["5",299,32],["5",32,358],["5",358,154],["5",154,114],["5",114,67],["5",67,145],["5",145,209],["5",209,31],["5",31,119],["5",119,274],["5",274,254],["5",254,284],["5",284,240],["5",240,171],["5",171,350],["5",350,121],["5",121,391],["5",391,276],["5",276,325],["5",119,201],["5",201,126],["5",126,311],["5",311,255],["5",255,339],["5",339,252],["5",252,316],["6",124,413],["6",413,93],["6",93,440],["6",440,34],["6",34,287],["6",287,124],["6",124,196],["6",196,263],["6",263,55],["6",55,334],["6",334,168],["6",168,137],["6",137,20],["6",20,225],["6",225,265],["6",265,257],["6",257,30],["6",30,231],["6",231,164],["6",164,363],["6",363,193],["6",193,236],["6",236,463],["6",463,138],["6",138,313],["6",313,87],["6",87,98],["6",98,418],["6",418,246],["6",246,166],["6",166,262],["6",262,205],["6",205,330],["6",330,227],["6",227,106],["6",106,125],["6",125,210],["6",210,282],["6",282,437],["7",438,122],["7",122,194],["7",194,186],["7",186,26],["7",26,167],["7",167,120],["7",120,191],["7",191,125],["7",125,233],["7",233,223],["7",223,84],["7",84,158],["7",158,146],["7",146,364],["7",364,235],["7",235,67],["7",67,113],["7",113,11],["7",11,199],["7",199,131],["7",131,86],["7",86,104],["7",104,129],["7",129,336],["7",336,3],["7",3,178],["7",178,37],["7",37,222],["7",222,159],["7",159,195],["7",195,273],["7",273,163],["7",163,218],["7",218,219],["7",219,43],["7",43,174],["7",174,12],["7",12,102],["7",102,97],["7",97,220],["7",220,140],["7",140,493],["7",493,439],["8",445,289],["8",289,340],["8",340,147],["8",147,31],["8",31,243],["8",243,301],["8",301,1],["8",1,118],["8",118,264],["8",264,135],["8",135,107],["8",107,134],["8",134,260],["8",260,310],["8",310,349],["8",349,181],["8",181,206],["8",206,375],["8",375,368],["8",368,70],["9",446,48],["9",48,436],["9",436,329],["9",329,74],["9",74,253],["9",253,96],["9",96,314],["9",314,208],["9",208,127],["9",127,395],["9",395,281],["9",281,33],["9",33,144],["9",144,13],["9",13,277],["9",277,39],["9",39,367],["9",367,251],["9",251,397],["9",397,468],["9",468,384],["9",384,3],["9",3,407],["9",407,49],["9",49,242],["9",242,149],["9",149,320],["9",320,90],["9",90,83],["9",83,290],["9",290,319],["9",319,118],["9",118,357],["9",357,425],["9",425,126],["9",126,403],["9",403,211],["k",21,169],["k",169,450],["k",450,424],["k",424,269],["k",269,464],["k",464,32],["k",32,25],["k",25,59],["k",59,361],["k",361,84],["k",84,298],["k",298,428],["k",428,289],["k",289,261],["k",261,369],["k",369,448],["k",448,483],["k",483,482],["k",482,458],["k",458,490],["k",490,484],["k",484,486],["k",486,489],["k",489,414],["k",21,231],["k",231,30],["k",30,455],["k",455,2],["k",2,354],["k",0,27],["k",27,354],["k",354,55],["k",55,434],["k",434,426],["k",426,429],["k",429,305],["k",305,387],["k",387,245],["k",245,485],["k",485,318],["k",318,342],["k",342,228],["k",228,304],["k",304,291],["k",291,326],["k",326,381],["k",381,332],["k",332,466],["k",466,479],["k",479,359],["k",359,492],["a",0,30],["a",30,2],["a",2,55],["a",55,74],["a",74,48],["a",48,192],["a",192,351],["a",351,315],["a",315,388],["a",388,250],["a",250,469],["a",469,157],["a",157,292],["c",25,59],["c",59,361],["c",361,84],["c",84,298],["c",298,437],["c",437,442],["c",442,445],["c",445,422],["c",422,462],["c",462,470],["c",470,335],["c",335,471],["c",471,396],["c",396,475],["c",475,456],["c",456,488],["b",25,32],["b",32,183],["b",183,117],["b",117,86],["b",86,149],["b",149,6],["b",6,160],["b",160,185],["b",185,421],["b",421,402],["b",402,362],["b",362,38],["b",38,260],["b",260,215],["b",215,189],["b",189,70],["b",70,80],["b",80,323],["b",323,88],["b",88,198],["b",198,132],["b",132,162],["b",162,237],["b",237,175],["b",175,451],["b",451,324],["b",324,394],["b",394,234],["b",234,377],["b",377,389],["b",389,266],["b",266,170],["b",170,371],["b",371,179],["b",179,376],["b",376,14],["b",14,372],["b",372,386],["b",386,474],["b",474,487],["b",487,373],["b",373,239],["b",239,110],["b",110,267],["b",267,378],["b",378,200],["b",200,459],["b",459,232],["b",232,280],["b",280,491],["b",491,432],["b",432,353],["b",353,370],["b",370,412],["b",412,467],["b",467,390],["b",390,385],["b",385,444],["b",444,293],["b",293,398],["b",398,465],["b",465,343],["s",71,129],["s",129,49],["s",49,4],["s",4,42],["r",277,187],["r",187,430],["r",430,218],["r",218,427],["r",427,300],["r",300,383],["r",383,7],["r",7,420],["r",420,244],["r",244,411],["g",366,481],["g",481,323],["g",323,454],["g",454,295],["g",295,415],["g",415,453],["g",453,473],["g",473,435],["g",435,447],["u",416,441],["u",441,408],["u",408,401],["u",401,410],["u",410,452],["u",452,443],["u",443,355],["u",355,333],["u",333,382],["u",382,66],["u",66,246],["u",246,101],["w",245,387],["w",387,48],["w",48,380],["w",380,439],["w",439,303]],Du=[[[-319,-372,-290,-406,-259,-397,-292,-449,-290,-591,-329,-615,-323,-670,-353,-718,-338,-881,-161,-969,-87,-925,-95,-883,-64,-796,-29,-773,-36,-690,-20,-624,-74,-601,-65,-556,-8,-514,97,-526,146,-457,166,-394,218,-413,254,-361,293,-367,295,-297,8,-258,-129,-270,-185,-257,-205,-231,-319,-372],[75,-55,47,-25,-40,-97,-118,-86,-185,-99,-190,-115,-244,-72,-252,-154,-180,-189,-205,-231,-185,-257,8,-258,295,-297,297,-224,324,-222,320,-200,290,-143,242,-122,164,11,131,-13,126,-60,75,-55],[-38,426,-141,418,-357,302,-356,203,-400,125,-297,49,-277,-6,-237,-41,-244,-72,-190,-115,-185,-99,-118,-86,-40,-97,47,-25,75,-55,126,-60,131,-13,164,11,171,59,219,68,273,110,127,275,5,355,-38,426],[273,110,219,68,171,59,164,11,242,-122,290,-143,320,-200,324,-222,297,-224,295,-297,356,-275,461,-311,598,-200,739,-160,588,176,444,101,273,110],[680,221,588,176,739,-160,725,-167,782,-298,893,-273,980,-317,1008,-288,981,-167,1093,-154,1094,-92,1056,17,962,189,773,238,680,221],[598,-200,461,-311,356,-275,295,-297,293,-367,410,-513,433,-514,448,-564,509,-569,542,-629,548,-610,619,-634,639,-669,722,-686,728,-623,703,-554,770,-399,782,-298,725,-167,598,-200],[893,-273,782,-298,770,-399,703,-554,728,-623,719,-784,845,-834,945,-800,1022,-842,1110,-825,1127,-740,1118,-708,1134,-692,1095,-604,1133,-555,1081,-520,1054,-440,995,-434,980,-317,893,-273],[293,-367,254,-361,218,-413,166,-394,146,-457,97,-526,-8,-514,-65,-556,-74,-601,-20,-624,-36,-690,-29,-773,-64,-796,-95,-883,-87,-925,-118,-931,-132,-959,-47,-1016,79,-909,158,-876,164,-817,285,-736,353,-747,357,-712,416,-752,434,-792,530,-882,644,-770,717,-792,722,-686,639,-669,619,-634,548,-610,542,-629,509,-569,448,-564,433,-514,410,-513,293,-367],[285,-736,164,-817,158,-876,79,-909,28,-966,-39,-1004,-32,-1062,-59,-1094,-45,-1119,-91,-1220,-17,-1314,38,-1348,15,-1493,71,-1541,120,-1555,162,-1550,163,-1513,194,-1491,251,-1388,227,-1351,233,-1294,217,-1286,199,-1190,226,-1156,276,-1154,377,-1073,393,-1031,530,-882,434,-792,416,-752,357,-712,353,-747,285,-736],[455,-958,377,-1073,310,-1128,276,-1154,226,-1156,199,-1190,217,-1286,233,-1294,227,-1351,251,-1388,194,-1491,163,-1513,160,-1600,166,-1660,228,-1732,308,-1714,336,-1727,375,-1629,455,-1669,486,-1637,522,-1649,547,-1552,519,-1377,567,-1215,582,-1121,573,-1063,541,-1112,455,-958],[644,-770,455,-958,541,-1112,573,-1063,582,-1121,519,-1377,547,-1552,537,-1576,571,-1602,663,-1608,696,-1655,771,-1680,828,-1661,838,-1619,935,-1584,899,-1489,932,-1419,918,-1305,905,-1255,848,-1231,908,-1220,903,-1165,922,-1118,1029,-1115,1070,-1081,1081,-1002,1068,-950,1020,-913,1002,-867,1022,-842,945,-800,845,-834,644,-770],[-679,-467,-780,-343,-952,-510,-923,-512,-907,-484,-796,-498,-804,-529,-782,-591,-792,-646,-776,-653,-786,-749,-725,-892,-717,-933,-737,-972,-708,-1e3,-685,-1074,-687,-1103,-748,-1153,-669,-1106,-490,-1172,-431,-1245,-377,-1265,-342,-1220,-312,-1218,-187,-1040,-161,-969,-338,-881,-350,-698,-420,-664,-438,-642,-436,-596,-498,-571,-544,-521,-546,-482,-611,-421,-655,-423,-679,-467],[-276,-129,-469,-112,-555,-151,-545,-204,-576,-230,-781,-338,-679,-467,-655,-423,-611,-421,-546,-482,-544,-521,-498,-571,-436,-596,-438,-642,-420,-664,-350,-698,-323,-670,-329,-615,-290,-591,-292,-449,-259,-397,-290,-406,-322,-376,-180,-189,-276,-129],[-751,41,-804,-32,-1121,-222,-1205,-298,-1200,-320,-997,-376,-1001,-434,-952,-510,-780,-343,-767,-354,-781,-338,-753,-315,-545,-204,-555,-151,-469,-112,-276,-129,-252,-154,-237,-41,-277,-6,-327,79,-400,125,-527,41,-551,66,-597,40,-751,41],[-1211,382,-1278,412,-1333,467,-1339,498,-1407,424,-1460,407,-1473,320,-1426,203,-1485,112,-1482,48,-1415,-30,-1412,36,-1385,35,-1320,205,-1112,169,-1129,5,-1110,-71,-1024,-21,-965,-32,-881,115,-894,144,-883,162,-956,207,-985,341,-1048,437,-1117,444,-1164,389,-1211,382],[-1320,205,-1385,35,-1412,36,-1415,-30,-1434,-23,-1462,40,-1569,48,-1613,15,-1653,21,-1687,53,-1686,83,-1727,102,-1751,14,-1789,-10,-1876,-18,-1895,-45,-1927,-37,-1976,-101,-1973,-130,-1915,-139,-1925,-153,-1893,-187,-1881,-237,-1832,-280,-1829,-319,-1766,-362,-1761,-392,-1670,-486,-1702,-573,-1672,-656,-1634,-655,-1121,-222,-968,-124,-989,-94,-965,-32,-1024,-21,-1110,-71,-1129,5,-1112,169,-1320,205],[-1508,764,-1513,787,-1547,781,-1505,718,-1506,662,-1475,627,-1551,575,-1563,541,-1551,518,-1503,508,-1460,407,-1407,424,-1339,498,-1333,467,-1278,412,-1211,382,-1164,389,-1117,444,-1048,437,-976,313,-838,409,-852,525,-836,587,-818,635,-766,666,-804,733,-899,720,-965,655,-1018,662,-1013,627,-1035,624,-1075,554,-1219,703,-1267,703,-1275,782,-1362,774,-1397,748,-1508,764],[-755,1231,-800,1186,-847,1025,-886,1029,-915,986,-925,943,-895,916,-1010,727,-1024,665,-965,655,-899,720,-831,739,-799,718,-709,711,-711,741,-689,756,-698,790,-722,803,-673,885,-670,965,-596,974,-590,1005,-541,1052,-635,1167,-695,1193,-712,1230,-755,1231],[-818,635,-852,525,-838,409,-976,313,-956,207,-883,162,-894,144,-881,115,-988,-73,-968,-124,-804,-32,-751,41,-597,40,-551,66,-527,41,-478,67,-400,125,-356,203,-357,302,-565,321,-616,516,-690,545,-766,666,-818,635],[-766,666,-690,545,-616,516,-565,321,-357,302,-141,418,-87,427,-78,474,-19,515,-46,508,-63,540,-73,762,-172,773,-253,683,-254,582,-274,568,-318,599,-376,567,-446,601,-553,556,-580,611,-766,666],[-521,1079,-590,1005,-596,974,-670,965,-673,885,-722,803,-698,790,-689,756,-711,741,-709,711,-799,718,-766,666,-580,611,-553,556,-446,601,-376,567,-318,599,-274,568,-254,582,-253,683,-218,726,-172,773,-73,762,-16,882,-12,964,-67,997,-141,1081,-226,1104,-231,1157,-454,1209,-461,1164,-525,1107,-521,1079],[-16,882,-73,762,-63,540,-46,508,-19,515,-78,474,-87,427,-38,426,5,355,127,275,193,190,239,245,268,380,388,668,453,660,486,752,539,816,526,827,570,849,632,844,640,801,840,774,850,828,939,928,868,1070,865,1109,845,1110,815,1152,728,1139,736,1173,710,1276,668,1287,538,1280,507,1267,451,1186,405,1175,427,1103,405,971,383,932,395,901,352,883,319,960,186,995,119,863,55,869,60,919,-12,964,-16,882],[632,844,570,849,526,827,539,816,486,752,453,660,388,668,268,380,239,245,193,190,279,105,444,101,680,221,705,444,755,486,943,546,1043,618,1168,886,1125,919,1119,959,1027,915,1002,948,956,957,850,828,840,774,640,801,632,844],[989,570,755,486,705,444,680,221,773,238,955,194,1056,17,1176,72,1140,188,1365,311,1356,359,1334,363,1335,439,1470,478,1480,465,1513,504,1480,620,1411,663,1390,752,1362,751,1355,787,1259,779,1260,852,1193,845,1168,886,1153,828,1069,689,1080,682,1043,618,989,570],[1365,311,1140,188,1176,72,1056,17,1094,-92,1093,-154,1270,-260,1406,-261,1560,-377,1624,-384,1694,-181,1690,-87,1709,-9,1529,0,1444,122,1442,174,1393,253,1376,255,1365,311]],[[-756,1235,-803,1188,-813,1116,-831,1102,-849,1029,-887,1032,-917,987,-927,942,-899,915,-968,814,-1012,729,-1028,685,-1016,630,-1037,626,-1074,560,-1084,580,-1119,603,-1218,706,-1265,705,-1275,785,-1362,777,-1397,752,-1423,768,-1448,760,-1477,771,-1506,768,-1512,790,-1550,782,-1545,759,-1519,740,-1508,718,-1509,660,-1483,644,-1478,628,-1497,605,-1552,578,-1566,540,-1552,515,-1537,522,-1505,506,-1482,431,-1462,406,-1464,356,-1475,319,-1455,278,-1451,231,-1430,203,-1487,114,-1485,51,-1569,51,-1614,19,-1652,24,-1684,54,-1684,86,-1728,105,-1753,16,-1790,-6,-1876,-14,-1896,-42,-1928,-34,-1979,-101,-1974,-132,-1920,-141,-1927,-155,-1895,-188,-1883,-239,-1835,-282,-1831,-321,-1768,-363,-1763,-394,-1706,-437,-1695,-477,-1674,-488,-1705,-572,-1698,-621,-1673,-659,-1633,-658,-1440,-480,-1393,-455,-1206,-303,-1201,-324,-1105,-346,-1031,-379,-1e3,-380,-1003,-436,-971,-498,-953,-513,-922,-515,-906,-487,-822,-488,-799,-500,-806,-530,-792,-549,-785,-591,-795,-646,-779,-655,-788,-750,-767,-821,-751,-829,-740,-879,-727,-894,-720,-932,-739,-973,-711,-1002,-707,-1041,-687,-1075,-689,-1101,-729,-1124,-749,-1156,-669,-1110,-608,-1119,-540,-1168,-491,-1175,-469,-1190,-432,-1248,-376,-1268,-341,-1224,-311,-1221,-292,-1197,-248,-1114,-185,-1042,-185,-1022,-159,-972,-132,-963,-49,-1019,-35,-1061,-62,-1093,-48,-1120,-58,-1162,-94,-1220,-79,-1250,-46,-1271,-19,-1316,24,-1335,35,-1350,24,-1471,13,-1494,70,-1544,120,-1558,159,-1554,164,-1661,192,-1703,215,-1705,227,-1735,262,-1736,308,-1718,338,-1730,376,-1632,404,-1637,455,-1672,487,-1641,515,-1656,525,-1650,538,-1582,570,-1605,621,-1598,662,-1611,695,-1658,729,-1661,771,-1684,805,-1680,829,-1664,840,-1622,909,-1609,937,-1587,941,-1563,902,-1490,935,-1419,921,-1304,906,-1253,859,-1232,910,-1222,917,-1202,906,-1166,924,-1121,1030,-1119,1072,-1083,1083,-1001,1071,-949,1022,-911,1006,-867,1023,-845,1069,-844,1112,-827,1124,-805,1129,-741,1121,-710,1136,-693,1133,-660,1098,-604,1136,-553,1083,-518,1055,-437,997,-431,998,-376,983,-318,1011,-287,985,-170,1051,-168,1061,-153,1092,-157,1167,-217,1269,-263,1405,-264,1559,-380,1624,-387,1640,-372,1643,-332,1672,-269,1696,-182,1693,-88,1711,-7,1669,-15,1626,-1,1531,3,1447,123,1444,176,1410,217,1395,256,1378,259,1358,360,1337,366,1329,406,1337,436,1392,460,1414,446,1469,475,1481,462,1515,502,1482,622,1413,666,1395,703,1392,754,1364,755,1356,790,1262,782,1262,854,1241,862,1194,848,1170,888,1128,921,1120,962,1076,929,1028,919,1003,951,956,960,939,934,923,984,871,1071,867,1112,846,1113,816,1155,731,1143,739,1173,722,1220,713,1277,691,1274,669,1291,599,1278,537,1283,506,1269,496,1240,450,1190,403,1177,399,1151,424,1102,402,972,381,932,391,903,355,888,354,907,320,963,270,989,186,998,132,911,117,866,58,872,62,922,-66,1e3,-140,1084,-224,1106,-230,1160,-306,1184,-330,1178,-368,1185,-398,1202,-429,1198,-454,1213,-463,1165,-484,1137,-527,1109,-524,1080,-541,1057,-607,1122,-634,1169,-660,1168,-693,1195,-711,1233,-756,1235]],[[-3297,1146,-3357,1080,-3350,1016,-3435,1184,-3506,1151,-3507,1048,-3476,1041,-3503,1e3,-3428,974,-3490,982,-3504,902,-3223,954,-3316,899,-3335,755,-3415,882,-3483,812,-3389,652,-3357,689,-3399,720,-3296,682,-3357,639,-3212,582,-3161,636,-3201,574,-3084,545,-2817,746,-2958,676,-2981,827,-3066,849,-3186,1032,-3135,1276,-3348,1277,-3318,1191,-3372,1159,-3350,1118,-3297,1146],[-2780,1273,-2909,1216,-3138,1265,-3186,1032,-3066,849,-2981,827,-2958,676,-2702,795,-2677,875,-2585,929,-2624,1074,-2535,1135,-2540,1178,-2605,1179,-2590,1239,-2780,1273],[-2845,1695,-2404,1819,-2904,2239,-3580,2194,-3580,2113,-3339,2106,-3225,1896,-3357,1752,-3358,1431,-3529,1397,-3534,1243,-3374,1309,-3085,1271,-3019,1220,-2688,1274,-2590,1239,-2605,1179,-2520,1178,-2524,1333,-2845,1695],[-2114,1525,-2376,1819,-2845,1695,-2513,1306,-2535,1135,-2624,1074,-2585,929,-2677,875,-2684,810,-2490,840,-2464,726,-2359,829,-2221,823,-2162,884,-1870,813,-1856,1006,-1953,1133,-1939,1287,-2087,1359,-2114,1525],[-2490,840,-2702,795,-2626,662,-2547,648,-2629,584,-2629,482,-2708,337,-2656,238,-2028,232,-2035,327,-2162,343,-2194,400,-2193,554,-2185,648,-2079,680,-1974,834,-2162,884,-2221,823,-2359,829,-2464,726,-2490,840],[-2028,232,-2656,238,-2712,154,-2625,43,-2496,24,-2454,-84,-2565,-154,-2531,-209,-2569,-315,-2716,-358,-2694,-434,-2443,-363,-2339,-522,-2175,-537,-2103,-384,-1966,-478,-1734,-406,-1829,-319,-1915,-139,-1973,-130,-2028,232],[-2702,795,-3084,545,-3081,444,-3181,473,-3207,530,-3405,535,-3451,65,-3399,63,-3386,-96,-3499,-103,-3502,-159,-3155,-275,-2558,-300,-2531,-209,-2565,-154,-2454,-84,-2496,24,-2625,43,-2712,154,-2656,238,-2708,337,-2629,482,-2629,584,-2549,665,-2626,662,-2702,795],[-3155,-275,-3502,-159,-3686,-475,-3508,-533,-3334,-671,-3237,-642,-3117,-899,-3024,-929,-2991,-1029,-2743,-942,-2524,-750,-2521,-640,-2455,-664,-2339,-522,-2443,-363,-2710,-405,-2716,-358,-2558,-300,-3155,-275],[388,2795,170,2880,94,2833,5,2873,-50,2816,-180,2868,-227,2689,-255,2698,-177,2532,-204,2462,-166,2367,-64,2423,92,2292,168,2289,254,2147,384,2223,367,2309,441,2483,374,2612,388,2795],[277,3560,-17,3457,-173,3505,-285,3388,-353,3210,-522,3152,-553,2955,-504,2812,-448,2775,-504,2686,-227,2689,-180,2868,-54,2894,-27,3e3,28,2971,97,3126,175,3079,347,3138,464,3262,412,3403,277,3560],[477,2881,477,3e3,415,2996,396,3075,445,3105,412,3202,175,3079,97,3126,28,2971,-27,3e3,-30,2918,-110,2848,-50,2816,5,2873,94,2833,170,2880,388,2795,470,2826,431,2888,477,2881],[586,3465,434,3416,464,3262,412,3202,445,3105,396,3075,415,2996,477,3e3,477,2881,431,2888,470,2826,388,2795,376,2733,374,2612,441,2483,597,2547,634,2760,789,2794,888,2751,871,2865,702,2955,659,3040,759,3100,844,3047,813,3281,703,3317,586,3465],[1110,1510,994,1502,830,1643,645,1624,474,1563,501,1459,456,1436,458,1311,507,1267,710,1276,728,1139,865,1109,939,928,1119,959,1193,845,1260,852,1259,779,1542,843,1650,818,1474,1109,1134,1251,1148,1396,1110,1510],[1798,1026,1807,1328,1658,1460,1627,1549,1270,1421,1130,1441,1134,1251,1474,1109,1658,795,1687,796,1692,938,1798,1026],[1306,2227,1292,2279,1120,2349,856,2154,778,2174,714,2079,335,1919,430,1706,419,1600,474,1563,830,1643,994,1502,1110,1510,1167,1421,1627,1549,1575,1693,1648,1775,1516,1835,1414,2038,1271,2070,1252,2151,1306,2227],[522,-1649,455,-1669,375,-1629,336,-1727,228,-1732,260,-1812,108,-2172,108,-2417,241,-2482,620,-2410,907,-2571,1066,-2602,1109,-2539,1219,-2518,1196,-2423,1322,-2432,1384,-2329,1346,-2251,1223,-2251,1181,-2149,1199,-2025,1079,-1917,1051,-1816,829,-1740,805,-1677,663,-1608,537,-1576,522,-1649],[-664,1882,-733,2057,-819,2075,-873,1884,-954,1873,-994,1559,-1057,1519,-1049,1470,-893,1470,-790,1195,-712,1230,-541,1052,-454,1209,-369,1182,-371,1362,-535,1461,-552,1528,-549,1600,-430,1700,-431,1867,-664,1882],[-379,1943,-450,1817,-430,1700,-549,1600,-552,1528,-535,1461,-371,1362,-369,1182,-231,1157,-257,1321,-229,1397,-143,1443,-72,1672,-214,1912,-211,2029,-379,1943],[-1650,695,-2186,627,-2162,343,-1982,300,-1930,346,-1719,252,-1756,424,-1479,432,-1563,541,-1496,602,-1536,644,-1650,695],[-1547,781,-1386,752,-1382,847,-1473,962,-1772,881,-1816,806,-1963,813,-2186,627,-1650,695,-1496,602,-1475,627,-1547,781],[-1426,203,-1479,432,-1700,435,-1756,424,-1764,355,-1719,252,-1930,346,-2022,300,-1976,-101,-1927,-37,-1751,14,-1727,102,-1653,21,-1482,48,-1426,203],[-1049,1470,-998,1587,-1168,1585,-1269,1471,-1344,1200,-1339,973,-1448,950,-1382,847,-1386,752,-1275,782,-1267,703,-1075,554,-895,916,-915,986,-847,1025,-790,1195,-893,1470,-1049,1470],[896,-3621,613,-3610,514,-3750,497,-3872,183,-3990,158,-4120,197,-4145,177,-4247,332,-4420,347,-4559,435,-4582,559,-4843,898,-4734,903,-4607,961,-4555,936,-4425,1042,-4374,1156,-4130,1383,-4061,1410,-3917,1463,-3893,1386,-3674,1223,-3651,1052,-3495,896,-3621],[-1267,3098,-1430,2944,-1433,2813,-1555,2774,-1492,2679,-1306,2640,-1312,2340,-1350,2286,-1308,2244,-1370,2157,-1318,2013,-1105,2037,-954,1873,-873,1884,-819,2075,-895,2171,-911,2273,-1024,2387,-1022,2488,-903,2521,-723,2480,-658,2551,-660,2658,-526,2641,-448,2775,-504,2812,-553,2955,-672,2814,-809,2786,-875,2919,-974,2879,-1048,3e3,-1164,3006,-1267,3098],[-3584,2783,-3707,2943,-3715,3030,-3686,2984,-3593,3009,-3526,3118,-3313,3168,-3283,3192,-3315,3269,-3257,3293,-3244,3423,-2996,3552,-3024,3711,-2964,3711,-3027,3758,-2992,3829,-3041,3922,-3085,3852,-3030,3710,-3186,3630,-3251,3429,-3273,3504,-3356,3467,-3448,3531,-3341,3618,-3317,3749,-3460,3706,-3429,3628,-3546,3678,-3575,3601,-3651,3601,-3781,3904,-3865,3785,-3951,3766,-3996,3833,-3911,3656,-3971,3513,-3934,3457,-3737,3417,-3794,3357,-3770,3206,-3818,3089,-3897,2942,-4016,2840,-3869,2921,-3837,2896,-3793,2969,-3646,2820,-3676,2763,-3336,2552,-3032,2478,-3313,2580,-3627,2795,-3584,2783],[-1534,2742,-1615,2727,-1920,2837,-2409,2636,-2221,2390,-2150,2445,-2117,2343,-2032,2266,-1886,2253,-1819,2304,-1748,2241,-1719,2107,-1627,2126,-1468,2019,-1318,2013,-1370,2157,-1308,2244,-1350,2286,-1312,2340,-1306,2640,-1492,2679,-1534,2742],[-1205,-298,-1696,-731,-1907,-857,-1919,-941,-1739,-918,-1702,-1081,-1517,-1156,-1580,-1271,-1506,-1323,-1487,-1410,-1392,-1474,-1382,-1533,-1193,-1633,-1363,-2032,-1313,-2070,-1178,-2117,-963,-2011,-910,-1930,-776,-2036,-787,-2133,-710,-2245,-549,-2268,-503,-2224,-529,-2119,-601,-2056,-574,-1942,-614,-1872,-577,-1808,-671,-1579,-664,-1494,-694,-1436,-734,-1448,-724,-1390,-443,-1396,-401,-1552,-314,-1639,-219,-1637,26,-1472,38,-1348,-91,-1220,-32,-1062,-132,-959,-377,-1265,-607,-1116,-748,-1153,-685,-1074,-786,-749,-796,-498,-952,-510,-997,-376,-1205,-298],[-1702,-1081,-1779,-918,-1905,-965,-1907,-857,-1958,-873,-2199,-1043,-2200,-1209,-2163,-1271,-2117,-1262,-2111,-1322,-1965,-1346,-1876,-1485,-1843,-1712,-1910,-1750,-1914,-1823,-1749,-1989,-1694,-2133,-1669,-2062,-1554,-1981,-1474,-2040,-1363,-2032,-1193,-1633,-1382,-1533,-1392,-1474,-1487,-1410,-1506,-1323,-1580,-1271,-1517,-1156,-1702,-1081],[-2163,-1271,-2200,-1209,-2199,-1043,-2795,-1442,-2852,-1600,-2768,-1721,-2637,-1600,-2567,-1688,-2297,-1775,-1963,-1794,-1843,-1712,-1876,-1485,-1944,-1366,-2163,-1271],[44,1552,-15,1521,-66,1602,-143,1443,-229,1397,-257,1321,-226,1104,60,919,55,869,119,863,186,995,319,960,352,883,395,901,405,1175,507,1267,458,1311,456,1436,163,1474,44,1552],[1572,-546,1574,-505,1509,-481,1596,-399,1406,-261,1270,-260,1093,-154,981,-167,995,-434,1054,-440,1133,-555,1095,-604,1130,-661,1121,-804,1002,-867,1068,-950,1077,-1093,1383,-1096,1408,-977,1355,-840,1418,-618,1572,-546],[1596,-399,1509,-481,1574,-505,1572,-546,1418,-618,1355,-840,1408,-977,1383,-1096,1070,-1081,922,-1118,908,-1220,848,-1231,905,-1255,934,-1392,899,-1489,939,-1565,838,-1619,798,-1716,1051,-1816,1079,-1917,1199,-2025,1181,-2149,1223,-2251,1346,-2251,1384,-2329,1553,-2308,1716,-2439,1901,-2400,1966,-2438,2072,-2315,2177,-2411,2382,-2480,2442,-2613,2508,-2542,2677,-2567,2901,-2467,3036,-2309,3012,-2270,3112,-2140,3116,-2049,3227,-1983,3209,-1763,3279,-1652,3363,-1642,3343,-1563,3437,-1439,3365,-1145,3153,-808,3083,-461,2807,77,2800,318,2641,420,2603,261,2194,0,2157,-141,2047,-218,2028,-321,1848,-512,1708,-518,1596,-399],[1003,4456,952,4530,863,4553,896,4592,849,4643,716,4655,580,4567,491,4647,376,4493,336,4239,46,4107,115,4061,175,3914,324,3825,495,3871,631,3836,694,3934,676,4006,725,4029,718,4182,794,4258,917,4280,1003,4456],[-2725,2497,-2816,2388,-2636,2321,-2688,2266,-2663,2177,-2532,2150,-2557,2113,-2297,1770,-2185,1802,-2265,1731,-2114,1525,-2087,1359,-1939,1287,-1953,1133,-1856,1006,-1870,813,-1641,927,-1339,973,-1344,1200,-1269,1471,-1168,1585,-998,1587,-954,1873,-1105,2037,-1434,2007,-1627,2126,-1719,2107,-1773,2273,-2032,2266,-2117,2343,-2150,2445,-2221,2390,-2409,2636,-2725,2497],[-366,2278,-397,2494,-453,2470,-533,2530,-505,2621,-612,2658,-660,2658,-658,2551,-723,2480,-903,2521,-1022,2488,-1035,2429,-911,2273,-847,2101,-733,2057,-664,1882,-441,1878,-434,1841,-379,1943,-246,2036,-286,2227,-366,2278],[-177,2532,-255,2698,-525,2662,-533,2530,-453,2470,-397,2494,-366,2278,-286,2227,-246,2036,-211,2029,-214,1912,-37,1536,84,1558,163,1474,501,1459,168,2289,92,2292,-64,2423,-166,2367,-204,2462,-177,2532],[1687,796,1542,843,1355,787,1513,504,1327,406,1529,0,1709,-9,1638,-371,1577,-377,1708,-518,1848,-512,2028,-321,2047,-218,2157,-141,2194,0,2552,207,2628,350,2335,433,2371,615,2262,746,2185,778,1993,696,1759,719,1641,663,1641,757,1687,796],[1787,5083,1175,5036,1058,4746,1048,4664,1155,4608,1157,4478,1232,4398,1265,4171,1401,4165,1507,4045,1509,3921,1433,3848,1481,3752,1411,3589,1468,3520,1406,3378,1493,3236,1635,3182,1609,3058,1652,2886,1593,2808,1591,2723,1402,2652,1300,2449,1346,2433,1341,2316,1781,2196,1867,2402,1928,2377,2045,2172,2002,2113,2197,2057,2217,2126,2269,2102,2429,2246,2590,2217,2562,2362,2588,2509,2537,2614,2576,2963,2523,3e3,2561,3057,2662,3034,2756,3095,2908,2997,3080,3047,3078,3248,3012,3351,3041,3410,3019,3607,3110,3740,3243,3824,3359,3786,3428,3879,3375,3985,3454,3968,3465,4021,3652,4048,3719,4013,3729,4328,3884,4410,3805,4650,3731,4724,3842,4798,3806,4867,3834,4943,3763,5016,3638,5007,3510,4849,3417,4927,3251,4859,3199,4938,2973,4724,2831,4880,2736,4801,2616,4584,2511,4566,2462,4337,2418,4319,2298,4437,2329,4517,2300,4688,1930,4827,1930,4891,1787,5083],[1427,3624,872,3647,695,3495,673,3342,813,3281,836,3201,806,3157,849,3111,844,3047,759,3100,659,3040,702,2955,871,2865,898,2621,971,2568,950,2487,1067,2451,1188,2483,1200,2550,1300,2449,1402,2652,1591,2723,1593,2808,1652,2886,1609,3058,1635,3182,1493,3236,1406,3378,1468,3520,1427,3624],[619,2726,597,2547,447,2497,367,2309,384,2223,237,2123,335,1919,714,2079,778,2174,856,2154,1120,2349,1292,2279,1341,2316,1346,2433,1200,2550,1188,2483,1067,2451,950,2487,971,2568,918,2574,910,2704,789,2794,619,2726],[-2206,-1777,-2567,-1688,-2637,-1600,-2768,-1721,-2689,-1974,-2760,-2109,-2800,-2491,-2895,-2721,-2791,-3175,-2920,-3277,-2741,-3341,-2630,-3590,-2707,-3652,-2803,-3608,-2722,-3710,-2805,-3752,-2806,-3815,-2763,-3910,-2774,-4009,-2713,-4083,-2862,-4144,-2809,-4381,-2822,-4559,-2673,-4575,-2539,-4765,-2493,-4780,-2389,-4661,-2315,-4703,-2229,-4678,-2100,-4847,-2009,-4884,-1930,-4817,-1891,-4878,-1835,-4834,-1702,-4971,-1670,-4962,-1691,-4914,-1638,-4726,-1555,-4705,-1495,-4578,-1353,-4659,-1322,-4839,-1253,-4907,-1193,-4909,-1043,-4730,-870,-4685,-835,-4730,-873,-4919,-835,-5044,-466,-4847,-331,-4917,-180,-5088,19,-5088,223,-4965,188,-4785,56,-4753,-96,-4541,-111,-4453,-226,-4366,-265,-4164,-357,-4151,-311,-4079,-382,-3937,-386,-3574,-480,-3379,-473,-3283,-672,-3286,-694,-3148,-774,-3105,-704,-3013,-690,-2899,-746,-2854,-760,-2730,-622,-2724,-554,-2665,-458,-2686,-500,-2608,-474,-2544,-541,-2360,-532,-2259,-710,-2245,-787,-2133,-776,-2036,-910,-1930,-963,-2011,-1178,-2117,-1554,-1981,-1669,-2062,-1694,-2133,-1749,-1989,-1914,-1823,-1913,-1768,-2206,-1777],[-2991,-1029,-3024,-929,-3117,-899,-3237,-642,-3334,-671,-3508,-533,-3765,-466,-3743,-546,-3848,-714,-3889,-911,-3992,-1019,-4071,-1199,-4015,-1347,-4114,-1423,-4086,-1755,-4163,-1862,-4081,-2258,-4198,-2464,-4020,-2516,-3840,-2486,-3697,-2325,-3514,-2361,-3360,-2308,-3100,-2591,-2852,-2659,-2760,-2109,-2689,-1974,-2740,-1778,-2852,-1600,-2839,-1500,-2399,-1158,-1696,-731,-1634,-655,-1696,-619,-1670,-486,-1734,-406,-1966,-478,-2103,-384,-2175,-537,-2339,-522,-2455,-664,-2521,-640,-2524,-750,-2743,-942,-2991,-1029],[-2186,4331,-2286,4394,-2313,4509,-2391,4584,-2504,4595,-2518,4683,-2628,4727,-2683,4807,-2756,4773,-2698,4722,-2795,4518,-2705,4387,-2609,4358,-2701,4277,-2655,4190,-2825,4321,-3008,4334,-2908,4250,-2975,4049,-2906,4073,-2860,3951,-3001,3993,-2912,3873,-2815,3892,-2632,3795,-2570,3674,-2634,3671,-2663,3746,-2744,3750,-2795,3832,-2858,3737,-2860,3643,-2760,3568,-2874,3421,-2953,3444,-3019,3285,-2826,3354,-2767,3314,-2735,3208,-2778,3192,-2765,3155,-2727,3194,-2678,3133,-2326,3188,-2260,3271,-2201,3217,-2057,3218,-1891,3310,-1875,3409,-1839,3448,-1798,3463,-1869,3394,-1871,3319,-1772,3337,-1765,3082,-1712,3042,-1596,3088,-1673,2966,-1637,2795,-1548,2799,-1278,3098,-1434,3254,-1468,3420,-1422,3501,-1332,3473,-1236,3539,-1175,3672,-1086,3725,-1119,3815,-1007,3898,-893,3863,-618,3944,-609,4060,-643,4097,-606,4181,-658,4208,-663,4274,-614,4334,-564,4262,-481,4260,-525,4456,-425,4461,-388,4378,-278,4467,-97,4460,-25,4610,65,4630,106,4698,51,4848,78,5015,15,5109,45,5272,-187,5234,-438,5374,-555,5296,-663,5319,-751,5232,-938,5312,-1263,5874,-1705,5916,-1726,5763,-1774,5726,-2110,5725,-2166,5646,-2134,5505,-1941,5341,-2005,5352,-2019,5294,-1941,4908,-2043,4821,-2036,4759,-1889,4581,-1832,4550,-1722,4617,-1666,4509,-1544,4462,-1610,4447,-1682,4345,-1763,4390,-1838,4354,-1699,4246,-1748,4128,-1717,4055,-1703,3953,-1719,4036,-1872,4222,-2126,4197,-2186,4331],[-51,3877,158,3974,46,4107,336,4239,403,4540,81,4677,-25,4610,-97,4460,-278,4467,-388,4378,-425,4461,-525,4456,-481,4260,-564,4262,-614,4334,-663,4274,-658,4208,-606,4181,-643,4097,-609,4060,-618,3944,-893,3863,-1007,3898,-1119,3815,-1086,3725,-1175,3672,-1236,3539,-1332,3473,-1422,3501,-1468,3420,-1445,3289,-1313,3093,-1164,3006,-1048,3e3,-974,2879,-917,2936,-799,2828,-809,2786,-672,2814,-541,2978,-522,3152,-353,3210,-285,3388,-173,3505,-17,3457,160,3520,119,3607,-91,3691,-51,3877],[555,3797,533,3870,324,3825,175,3914,158,3974,-51,3877,-91,3691,119,3607,160,3520,288,3553,465,3311,434,3416,486,3461,586,3465,677,3384,695,3495,756,3542,685,3584,713,3677,657,3695,621,3591,588,3623,564,3739,520,3725,555,3797],[1232,4398,1009,4474,917,4280,737,4213,662,3854,533,3870,555,3797,520,3725,585,3694,555,3665,621,3591,657,3695,713,3677,685,3584,735,3537,872,3647,1427,3624,1481,3752,1433,3848,1509,3921,1507,4045,1401,4165,1265,4171,1232,4398],[1781,2196,1341,2316,1252,2151,1271,2070,1438,2014,1516,1835,1648,1775,1578,1660,1658,1460,1807,1328,1798,1026,1692,938,1641,663,1759,719,1993,696,2185,778,2371,615,2335,433,2529,407,2589,349,2670,420,2996,116,3199,110,3323,191,3475,473,3448,611,3520,785,3491,944,3338,977,3378,1113,3467,1135,3526,1290,3626,1372,3605,1435,3705,1523,3774,1726,3811,1766,3996,1750,4020,1817,4027,2043,3666,2411,3507,2510,3406,2490,3299,2543,3305,2634,3219,2702,3242,2779,3092,2851,3170,2978,3080,3047,2908,2997,2741,3095,2662,3034,2561,3057,2523,3e3,2576,2963,2537,2614,2588,2509,2562,2362,2590,2217,2429,2246,2269,2102,2217,2126,2197,2057,2107,2066,2002,2113,2045,2172,2003,2268,1867,2402,1781,2196],[108,-2417,208,-1875,260,-1812,166,-1660,162,-1550,15,-1493,-219,-1637,-314,-1639,-401,-1552,-443,-1396,-724,-1390,-734,-1448,-694,-1436,-664,-1494,-671,-1579,-577,-1808,-614,-1872,-574,-1942,-601,-2056,-521,-2137,-541,-2360,-458,-2686,-554,-2665,-622,-2724,-760,-2730,-746,-2854,-690,-2899,-704,-3013,-774,-3105,-694,-3148,-672,-3286,-473,-3283,-480,-3379,-386,-3574,-382,-3937,-311,-4079,-357,-4151,-265,-4164,-226,-4366,-174,-4407,174,-4264,183,-3990,497,-3872,514,-3750,613,-3610,864,-3631,997,-3559,1102,-3389,1165,-3143,1123,-2785,1002,-2594,620,-2410,537,-2397,398,-2472,182,-2455,108,-2417],[1716,-2439,1553,-2308,1384,-2329,1322,-2432,1196,-2423,1219,-2518,1010,-2605,1123,-2785,1166,-2965,1165,-3143,1052,-3495,1223,-3651,1386,-3674,1463,-3893,1410,-3917,1383,-4061,1156,-4130,1042,-4374,936,-4425,961,-4555,903,-4607,886,-4877,925,-4930,1073,-4932,1150,-4823,1385,-5002,1332,-5112,1371,-5224,1285,-5375,1302,-5471,1098,-5494,1130,-5538,1080,-5616,1123,-5724,1237,-5732,1362,-5866,1402,-5691,1632,-5788,1736,-5766,1733,-5875,1786,-5966,1718,-6074,1716,-6316,1603,-6400,1653,-6732,1621,-6929,1672,-7100,1770,-7147,1731,-6975,1768,-6831,2048,-6578,2060,-6681,2164,-6693,2334,-6858,2442,-7056,2586,-7081,2701,-7009,2625,-6923,2625,-6741,2523,-6574,2532,-6443,2588,-6420,2614,-6328,2801,-6375,2924,-6107,3067,-6047,3084,-6178,3306,-6239,3428,-6358,3650,-6304,3727,-6191,3890,-6330,3982,-6251,4035,-5933,4023,-5616,3917,-5458,3840,-5421,3860,-5356,3735,-5026,3488,-4855,3410,-4623,3482,-4424,3230,-4181,3136,-4242,3011,-4228,2947,-3649,2844,-3564,2704,-3595,2663,-3654,2613,-3558,2564,-3429,2616,-3367,2509,-3170,2550,-2891,2382,-2480,2177,-2411,2072,-2315,1966,-2438,1901,-2400,1716,-2439]]];var g1=new bt("#ffb04d"),x1=(()=>{let i;return()=>i||(i=(()=>{let t=new DataView(Vs(Tu).buffer),e=Iu.map((f,u)=>{let p=u*100,m=x=>Array.from({length:24},(h,d)=>t.getUint16(p+x+d*2,!0));return{n:/역$/.test(f)?f:f.split("/")[0]+"\uC5ED",x:t.getInt16(p,!0)/1e3,z:t.getInt16(p+2,!0)/1e3,on:m(4),off:m(52),next:{}}});e.forEach(f=>{f.sum=[...f.on,...f.off].reduce((u,p)=>u+p,0)}),Ws.forEach(([f,u,p])=>{var m,x;((m=e[u].next)[f]||(m[f]=[])).push(p),((x=e[p].next)[f]||(x[f]=[])).push(u)});let n=e.map(f=>[...f.on,...f.off].map(u=>u/(f.sum||1))),s=e.map(f=>f.sum>3e3),r=f=>f.slice(31,34).reduce((u,p)=>u+p,0)-f.slice(7,10).reduce((u,p)=>u+p,0),o=n.map((f,u)=>u).filter(f=>s[f]).sort((f,u)=>r(n[f])-r(n[u])),a=[.05,.5,.95].map(f=>n[o[o.length*f|0]].slice()),A=[],l=(f,u)=>{let p=0;for(let m=0;m<48;m++)p+=(f[m]-u[m])**2;return p};for(let f=0;f<40;f++)A=n.map(u=>{let p=a.map(m=>l(u,m));return p.indexOf(Math.min(...p))}),a=a.map((u,p)=>{let m=n.filter((x,h)=>A[h]===p&&s[h]);return m.length?u.map((x,h)=>m.reduce((d,_)=>d+_[h],0)/m.length):u});let c=[0,1,2].sort((f,u)=>r(a[f])-r(a[u]));return e.forEach((f,u)=>{f.kind=c.indexOf(A[u])}),e})())})(),Ru=[["\uC544\uCE68\uC5D0 \uB5A0\uB098\uB294 \uB3D9\uB124",Zt],["\uD558\uB8E8 \uC885\uC77C \uC624\uAC00\uB294 \uB3D9\uB124",g1],["\uC544\uCE68\uC5D0 \uBAA8\uC774\uB294 \uB3D9\uB124",$t]],Pu=i=>{let t=Math.floor(i),e=Math.floor(i%1*6)*10;return`${t%24<12?"\uC624\uC804":"\uC624\uD6C4"} ${t%12||12}:${String(e).padStart(2,"0")}`},Uu=i=>{let t=Ge(i?30:36),e=x1(),n=e.length;t.bloom=i?[.4,.4,.3]:[.26,.45,.5],t.dot=.8;let s=new fn;t.scene.add(s);let r=new Qe(9e3);Du.forEach(($,tt)=>$.forEach(Et=>{for(let pt=0;pt+3<Et.length;pt+=2)for(let G of[pt,pt+2])r.put(Et[G]/1e3,0,Et[G+1]/1e3,Zt,[.2,.62,.1][tt])})),r.done();let o=new Qe(Ws.length*2);Ws.forEach(([,$,tt])=>{for(let Et of[e[$],e[tt]])o.put(Et.x,.004,Et.z,Zt,.5)}),o.done();let a=new Pe(1,1,1,8,1,!0);a.translate(0,.5,0);let A=new $i(1,8);A.rotateX(-Math.PI/2),A.translate(0,1,0);let l=$=>new me({side:Ue,vertexShader:"varying float y; varying vec3 c; void main(){ y = position.y; c = instanceColor; gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position,1.); }",fragmentShader:`varying float y; varying vec3 c; void main(){ gl_FragColor = vec4(${$?"c * 1.25":"mix(vec3(.012,.016,.045), c * .82, .12 + .88 * pow(y, 1.6))"}, 1.);
#include <colorspace_fragment>
}`}),c=new Ee(a,l(!1),n),f=new Ee(A,l(!0),n),u=new ni(new Float32Array(n*3),3);c.instanceColor=f.instanceColor=u,c.frustumCulled=f.frustumCulled=!1,f.instanceMatrix=c.instanceMatrix;let p=i?380:1500,m=Array.from({length:p},()=>{let $=Ws[Math.random()*Ws.length|0];return{l:$[0],a:$[1],b:$[2],t:Math.random(),q:Math.random()}}),x=new Te(p*3+1400),h=new Qe(400);s.add(r.o,o.o,c,f,x.o,h.o),t.mats=[x.o.material];let d=i?.5:.46,_=new Float32Array(n),b=new Float32Array(n),C=new Float32Array(n),v=new oe,M=new bt,g=dt(),w=7,S=0,y=0,B=0,R=-.25,P=.62,U=!1,F=null,K=[],Q=0,Y=0,H=1,z=1,L=[],et=dt(0,0,0),nt=dt(0,0,0),k=($,tt)=>{let Et=Math.floor(tt)%24,pt=tt%1;return $[Et]*(1-pt)+$[(Et+1)%24]*pt};t.step=($,tt)=>{if(Q+=$,S){let N=((S-w)%24+24)%24;N<.05||N>23.9?(w=S,S=0,Y=2.5):w+=Math.min(N,Math.max($*3,N*ve($,7)))}else Y>0?Y-=$:B<.5&&(w+=$*(i?1.5:1.25));w>=24.8&&(w=5),w<5&&!S&&(w=5);let Et=w%24;B+=le(y-B,-$/.6,$/.6);let pt=B*B*(3-2*B);z+=((F?.1:1)-z)*(tt?1:ve($,9));let G=0;e.forEach((N,it)=>{let Bt=k(N.on,Et),Ot=k(N.off,Et),Ut=Bt+Ot;G+=Ut,_[it]+=(Ut/9e3*(1-pt)+N.sum/105e3*pt-_[it])*(tt?1:ve($,11)),C[it]=Ut,b[it]=le(.5+(Ot-Bt)/(Ut+60)*1.15,0,1);let kt=(.011+Math.min(.017,_[it]*.011))*(i?1.5:1)*(N===F?1.25:1),Xt=N===F?.16:Math.max(.004,_[it]*d*z);v.makeScale(kt,Xt,kt).setPosition(N.x,0,N.z),c.setMatrixAt(it,v),M.copy(Zt).lerp($t,b[it]**1.4).lerp(Ru[N.kind][1],pt);let te=(.42+Math.min(.58,_[it]*.75))*(F&&N!==F?.45:1);u.setXYZ(it,M.r*te,M.g*te,M.b*te)}),c.instanceMatrix.needsUpdate=!0,u.needsUpdate=!0;for(let N of m){let it=e[N.a],Bt=e[N.b],Ot=Math.hypot(it.x-Bt.x,it.z-Bt.z)||.01;if(N.t+=$*.8/Ot,N.t>=1){let kt=(Bt.next[N.l]||[]).filter(te=>te!==N.a),Xt=kt.length?kt[Math.random()*kt.length|0]:N.a;N.a=N.b,N.b=Xt,N.t=0;continue}let Ut=le((C[N.a]+C[N.b])/9e3,.06,1);if(!(N.q>Ut+.08))for(let kt=0;kt<3;kt++){let Xt=N.t-kt*.022/Ot;if(Xt<0)break;x.put(it.x+(Bt.x-it.x)*Xt,.008,it.z+(Bt.z-it.z)*Xt,[4.2,3,2][kt],kt?Zt:$t,[.85,.7,.35][kt]*(1-pt*.6))}}if(!i&&pt<.5)for(let N=0;N<$*420;N++){let it=Math.random()*Math.random()*n|0,Bt=e[it];if(Math.random()*1.2<_[it]){let Ot=Math.random()<b[it];K.push({s:Bt,i:it,out:Ot,x:rt(.03,-.03),z:rt(.03,-.03),t:0})}}if(K=K.filter(N=>{if(N.t+=$*1.7,N.t>1)return!1;let it=N.s===F?.16:_[N.i]*d*z,Bt=N.out?it+N.t*.3:it+(1-N.t)*.3;return x.put(N.s.x+N.x,Bt,N.s.z+N.z,3,N.out?$t:Zt,Math.sin(N.t*Math.PI)*.9),!0}),x.done(),F)for(let N=0;N<20;N++){let it=(5+N)%24,Bt=N/20*6.283-1.57,Ot=F.on[it],Ut=F.off[it],kt=Math.floor(Et)===it;[[Ot,Zt,-.06],[Ut,$t,.06]].forEach(([Xt,te,Dt])=>{let Ht=F.x+Math.cos(Bt+Dt)*.2,W=F.z+Math.sin(Bt+Dt)*.2;for(let ee=-1;ee<2;ee++)h.put(Ht+ee*.003,0,W,te,kt?1:.5),h.put(Ht+ee*.003,Xt/Math.max(...F.on,...F.off)*.34+.004,W,te,kt?1:.7)})}h.done(),U||(R+=$*(i?.12:.035)),F?nt.set(F.x,.12,F.z):nt.set(0,0,0),et.lerp(nt,tt?1:ve($,5)),H+=((F?.3:1)-H)*(tt?1:ve($,5));let Z=(i?2.6:4.9)*H*(t.far||1);if(t.cam.position.set(et.x+Math.sin(R)*Math.cos(P)*Z,et.y+Math.sin(P)*Z,et.z+Math.cos(R)*Math.cos(P)*Z),t.cam.lookAt(et),i)return;let J=[];if(B>.6)Ru.forEach(([N],it)=>{e.filter(Bt=>Bt.kind===it).slice(0,2).forEach((Bt,Ot)=>J.push({v:dt(Bt.x,_[e.indexOf(Bt)]*d+.05,Bt.z),text:Ot?Bt.n:`${Bt.n}, ${N}`,a:(B-.6)*2.5}))});else if(F){let N=Math.floor(Et);J.push({v:dt(F.x,1*.4,F.z),text:`${F.n} ${Pu(N).replace(":00","\uC2DC")}\uB300, \uD0C0\uB294 \uC0AC\uB78C ${F.on[N].toLocaleString("ko")}\uBA85, \uB0B4\uB9AC\uB294 \uC0AC\uB78C ${F.off[N].toLocaleString("ko")}\uBA85`,a:1})}else(!L.length||Math.floor(w*2)!==L.k)&&(L=e.map((N,it)=>[it,k(N.on,Et)+k(N.off,Et)]).sort((N,it)=>it[1]-N[1]).slice(0,14).reduce((N,[it])=>N.length<6&&N.every(Bt=>Math.hypot(e[it].x-e[Bt].x,e[it].z-e[Bt].z)>.32)?[...N,it]:N,[]),L.k=Math.floor(w*2)),L.forEach(N=>J.push({v:dt(e[N].x,_[N]*d+.05,e[N].z),text:e[N].n,a:.95}));t.labels=J,t.total=G},t.view=($,tt)=>{t.far=Math.max(1,1.12/($/tt))},t.poke=($,tt)=>{let Et=null,pt=.09;e.forEach((G,Z)=>{for(let J of[0,.5,1]){g.set(G.x,_[Z]*d*J,G.z).project(t.cam);let N=Math.hypot((g.x-$)*t.cam.aspect,g.y-tt)-Math.min(.02,_[Z]*.02);N<pt&&(pt=N,Et=G)}}),F=Et===F?null:Et,F&&(y=0)},t.down=()=>{U=!0},t.up=()=>{U=!1},t.drag=($,tt)=>{R-=$*2,P=le(P+tt*1.3,.16,1.45)};let j=$=>()=>{y=0,F=null,S=$,Y=0};t.buttons=[["\uC544\uCE68 8\uC2DC",j(8)],["\uC800\uB141 6\uC2DC",j(18)],["\uBC24 11\uC2DC",j(23)],["\uB2EE\uC740 \uB3D9\uB124\uB07C\uB9AC \uB098\uB204\uAE30",()=>{y=y?0:1,F=null}]];let gt=$=>(S===$||!S&&Math.abs(w-$)<.3)&&!y;return t.on=$=>[gt(8),gt(18),gt(23),y>0][$],t.note=()=>y?`\uC5ED ${n}\uACF3\uC744 \uD558\uB8E8 \uC774\uC6A9 \uBAA8\uC591\uB9CC \uBCF4\uACE0 \uC14B\uC73C\uB85C \uB098\uB234\uC2B5\uB2C8\uB2E4. \uD30C\uB791\uC740 \uC9D1, \uD558\uC591\uC740 \uC77C\uD130\uC5D0 \uAC00\uAE5D\uC2B5\uB2C8\uB2E4`:F?`${F.n}\uC758 \uD558\uB8E8. \uB9C9\uB300\uB294 \uC0C8\uBCBD 5\uC2DC\uBD80\uD130 \uC790\uC815\uAE4C\uC9C0\uC785\uB2C8\uB2E4`:`${Pu(w)}, 1\uC2DC\uAC04\uC5D0 ${Math.round((t.total||0)/1e4).toLocaleString("ko")}\uB9CC \uBA85\uC774 \uD0C0\uACE0 \uB0B4\uB9BD\uB2C8\uB2E4`,t.hint="2025\uB144 5\uC6D4 \uD558\uB8E8 \uD3C9\uADE0. \uD30C\uB780 \uAE30\uB465\uC740 \uD0C0\uB294 \uC0AC\uB78C, \uD770 \uAE30\uB465\uC740 \uB0B4\uB9AC\uB294 \uC0AC\uB78C\uC774 \uB9CE\uC740 \uC5ED\uC785\uB2C8\uB2E4.",t};function Oi(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,A=new be;A.morphTargetsRelative=a;let l=0;for(let c=0;c<i.length;++c){let f=i[c],u=0,p=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in f.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(f.attributes[m]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in f.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[m].length!==i[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(f.morphAttributes[m]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of morph attributes."),null;if(t){let m;if(e)m=f.index.count;else if(f.attributes.position!==void 0)m=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;A.addGroup(l,m,c),l+=m}}if(e){let c=0,f=[];for(let u=0;u<i.length;++u){let p=i[u].index;for(let m=0;m<p.count;++m)f.push(p.getX(m)+c);c+=i[u].attributes.position.count}A.setIndex(f)}for(let c in r){let f=Fu(r[c]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;A.setAttribute(c,f)}for(let c in o){let f=o[c][0].length;if(f!==0){A.morphAttributes=A.morphAttributes||{},A.morphAttributes[c]=[];for(let u=0;u<f;++u){let p=[];for(let x=0;x<o[c].length;++x)p.push(o[c][x][u]);let m=Fu(p);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;A.morphAttributes[c].push(m)}}}return A}function Fu(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let c=i[l];if(t===void 0&&(t=c.array.constructor),t!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=c.itemSize),e!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=c.normalized),n!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=c.isInterleavedBufferAttribute?gn:c.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=c.count*e}let o=new t(r),a=new Le(o,e,n),A=0;for(let l=0;l<i.length;++l){let c=i[l];if(c.isInterleavedBufferAttribute){let f=A/e;for(let u=0,p=c.count;u<p;u++)for(let m=0;m<e;m++){let x=c.getComponent(u,m);a.setComponent(u+f,m,x)}}else o.set(c.array,A);A+=c.count*e}return s!==void 0&&(a.gpuType=s),a}var Qu=new Float64Array(1),Lu=new Int32Array(Qu.buffer);function Ou(i,t=1e-4){t=Math.max(t,Number.EPSILON);let e=i.getIndex(),n=Object.values(i.attributes),s=0;for(let M of n)s+=M.itemSize;let r=n.length>0?n[0].count:0,o=e?e.count:r,a=t*.5,A=Math.pow(10,Math.log10(1/t)),l=a*A,c=new Float64Array(r*s),f=0;for(let M of n){let g=M.itemSize;for(let w=0;w<r;w++)for(let S=0;S<g;S++){let y=Math.trunc(M.getComponent(w,S)*A+l)+0;c[w*s+f+S]=y===y?y:.5}f+=g}let u=1;for(;u<r*2;)u<<=1;let p=u-1,m=new Uint32Array(u).fill(4294967295),x=new Uint32Array(r).fill(4294967295),h=new Uint32Array(r),d=new Uint32Array(o),_=0;for(let M=0;M<o;M++){let g=e?e.getX(M):M,w=x[g];if(w===4294967295){let S=g*s,y=-2128831035;for(let R=0;R<s;R++)Qu[0]=c[S+R],y^=Lu[0]^Lu[1],y=Math.imul(y,2654435761),y^=y>>>16;y=Math.imul(y,2246822507),y^=y>>>13,y=Math.imul(y,3266489909),y^=y>>>16;let B=y&p;for(;;){let R=m[B];if(R===4294967295){h[_]=g,w=_++,m[B]=g;break}let P=R*s,U=!0;for(let F=0;F<s;F++)if(c[P+F]!==c[S+F]){U=!1;break}if(U){w=x[R];break}B=B+1&p}x[g]=w}d[M]=w}let b=h.subarray(0,_),C=new Map,v=i.clone();for(let M in i.attributes)v.setAttribute(M,Nu(i.attributes[M],b,C));for(let M in i.morphAttributes)v.morphAttributes[M]=i.morphAttributes[M].map(g=>Nu(g,b,C));return v.setIndex(_>65535?new qi(d.buffer,1):new Xi(d,1)),v}function Gu(i,t=Math.PI/3,e=1e-4){e=Math.max(e,Number.EPSILON);let n=i.index?i.toNonIndexed():i,s=n.attributes.position,r=s.count,o;if(s.isBufferAttribute===!0&&s.itemSize===3&&s.normalized===!1)o=s.array;else{o=new Float64Array(r*3);for(let v=0;v<r;v++)o[3*v+0]=s.getX(v),o[3*v+1]=s.getY(v),o[3*v+2]=s.getZ(v)}let a=Math.cos(t),A=(1+1e-10)/e,l=r/3,c=new Float64Array(l*3);for(let v=0;v<l;v++){let M=9*v,g=o[M+0],w=o[M+1],S=o[M+2],y=o[M+3],B=o[M+4],R=o[M+5],P=o[M+6],U=o[M+7],F=o[M+8],K=P-y,Q=U-B,Y=F-R,H=g-y,z=w-B,L=S-R,et=Q*L-Y*z,nt=Y*H-K*L,k=K*z-Q*H,j=1/(Math.sqrt(et*et+nt*nt+k*k)||1);c[3*v+0]=et*j,c[3*v+1]=nt*j,c[3*v+2]=k*j}let f=new Int32Array(r),u=new Float64Array(r*3),p=1;for(;p<r*2;)p<<=1;let m=p-1,x=new Int32Array(p),h=0;for(let v=0;v<r;v++){let M=3*v,g=Math.trunc(o[M+0]*A),w=Math.trunc(o[M+1]*A),S=Math.trunc(o[M+2]*A),y=(Math.imul(g,73856093)^Math.imul(w,19349663)^Math.imul(S,83492791))&m;for(;;){let B=x[y];if(B===0){let P=3*h;u[P+0]=g,u[P+1]=w,u[P+2]=S,x[y]=h+1,f[v]=h++;break}let R=3*(B-1);if(u[R+0]===g&&u[R+1]===w&&u[R+2]===S){f[v]=B-1;break}y=y+1&m}}let d=new Int32Array(h+1);for(let v=0;v<r;v++)d[f[v]+1]++;for(let v=0;v<h;v++)d[v+1]+=d[v];let _=new Int32Array(r),b=d.slice(0,h);for(let v=0;v<l;v++){let M=3*v;_[b[f[M+0]]++]=v,_[b[f[M+1]]++]=v,_[b[f[M+2]]++]=v}let C=new Float32Array(r*3);for(let v=0;v<l;v++){let M=3*v,g=c[M+0],w=c[M+1],S=c[M+2];for(let y=0;y<3;y++){let B=M+y,R=f[B],P=0,U=0,F=0;for(let Q=d[R],Y=d[R+1];Q<Y;Q++){let H=3*_[Q],z=c[H+0],L=c[H+1],et=c[H+2];g*z+w*L+S*et>a&&(P+=z,U+=L,F+=et)}let K=1/(Math.sqrt(P*P+U*U+F*F)||1);C[3*B+0]=P*K,C[3*B+1]=U*K,C[3*B+2]=F*K}}return n.setAttribute("normal",new Le(C,3,!1)),n}function Nu(i,t,e=new Map){let n=i.isInterleavedBufferAttribute,s=n?i.data:i,r=n?s.stride:i.itemSize,o=n?e.get(s):void 0;if(o===void 0){let A=new s.array.constructor(t.length*r);for(let l=0;l<t.length;l++)for(let c=0;c<r;c++)A[l*r+c]=s.array[t[l]*r+c];o=n?new s.constructor(A,r,s.meshPerAttribute):new i.constructor(A,i.itemSize,i.normalized,i.meshPerAttribute),o.setUsage(s.usage),n&&e.set(s,o)}let a=n?new i.constructor(o,i.itemSize,i.offset,i.normalized):o;return a.name=i.name,n||(a.gpuType=i.gpuType),a}var[Ac,lc]=(()=>{let[i,t]=(document.currentScript?.src||"").split("?");return[i.replace(/[^/]*$/,"robot/"),t?"?"+t:""]})(),w1=i=>{let t=i&32768?-1:1,e=i>>10&31,n=i&1023;return e?t*2**(e-15)*(1+n/1024):t*n*2**-24},zu=i=>{let t=new Map;return e=>(t.has(e)||t.set(e,i(e).catch(n=>{throw t.delete(e),n})),t.get(e))},M1=async i=>{let t=await fetch(Ac+i+lc);if(!t.ok)throw Error(i);return t.arrayBuffer()},_1=zu(async i=>{let t=await M1(i+".bin"),e=new DataView(t).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,e))),s=4+e,r={};for(let[m,x]of Object.entries(n.mesh)){let h=new Uint16Array(t,s+x.o,x.n*3),d=new Float32Array(x.n*3);for(let b=0;b<d.length;b++)d[b]=x.lo[b%3]+h[b]/65535*x.sz[b%3];let _=new be;_.setAttribute("position",new Le(d,3)),_.setIndex(new Le(new Uint16Array(t,s+x.o+x.n*6,x.f*3),1)),r[m]=Ou(Gu(_,.7))}let o=n.net[0],a=new DataView(t,s+n.w),A=0,l=m=>{let x=new Float32Array(m);for(let h=0;h<m;h++,A+=4)x[h]=a.getFloat32(A,!0);return x},c=m=>{let x=new Float32Array(m);for(let h=0;h<m;h++,A+=2)x[h]=w1(a.getUint16(A,!0));return x},f=l(o),u=l(o),p=n.net.slice(1).map((m,x)=>({w:c(n.net[x]*m),b:c(m),a:new Float32Array(m)}));return{...n,geo:r,clip:{n:n.clip[0],go:n.clip[1],q:new Int16Array(t.slice(s+n.c))},think:m=>{let x=m.map((h,d)=>(h-f[d])*u[d]);return p.forEach(({w:h,b:d,a:_},b)=>{let C=x.length,v=_.length;_.set(d);for(let M=0;M<C;M++){let g=x[M],w=M*v;if(g)for(let S=0;S<v;S++)_[S]+=g*h[w+S]}if(b<3)for(let M=0;M<v;M++)_[M]/=1+Math.exp(-_[M]);x=_}),p}}}),v1=zu(async()=>(await import(Ac+"mujoco.js"+lc)).default({locateFile:i=>Ac+i+lc})),ku={go1:{name:"\uB85C\uBD07 \uAC1C",many:9,few:5,gap:.78,pace:.95,max:[1.45,1.4],eye:[.285,.045,.03],top:.3,see:[4.1,1.15],fly:[3.6,3.4],limit:.5},g1:{name:"\uC0AC\uB78C \uB85C\uBD07",many:5,few:3,gap:.95,pace:.62,max:[.95,.9],eye:[.075,.03,.435],top:.85,see:[4.9,1.25],fly:[2.6,2.6],limit:.7}},y1=[512,256,128],ac=896,jr=new bt("#ff8a3c"),E1=new bt("#ffd9a8"),Hu=new bt("#9db8ff"),S1=new oe().makeRotationX(-Math.PI/2),C1=new oe().makeScale(1,-1,1),B1=(i,t,e)=>{let n=new fn,s=new oe,r=new oe,o=new oe,a=new Ne,A=dt(),l=dt(1,1,1),c=(m,x)=>new An({color:m,metalness:x?.4:.75,roughness:.3,side:x?Ue:ii,envMapIntensity:x?.12:1}),f={a:c("#d5dcee"),b:c("#2a3044"),ra:c("#141b38",!0),rb:c("#0a0d1c",!0)},u=i.parts.map(([m,x,h,d,_])=>{let b=_||/thigh|hip_pitch|knee|elbow|shoulder_roll/.test(x),C=new Ee(i.geo[x],b?f.b:f.a,t),v=e?null:new Ee(i.geo[x],b?f.rb:f.ra,t);for(let M of[C,v])M&&(M.frustumCulled=!1,n.add(M));return C.castShadow=!e,{i:m,m:C,f:v,local:new oe().compose(dt(...h),new Ne(d[1],d[2],d[3],d[0]),l)}}),p=i.bodies.map(()=>new oe);return{g:n,pose:p,body(m,x,h,d,_,b,C,v){p[m].compose(A.set(x,h,d),a.set(b,C,v,_).normalize(),l).premultiply(S1)},write(m,x=!0){for(let{i:h,m:d,f:_,local:b}of u)o.multiplyMatrices(p[h],b),x||o.makeScale(0,0,0),d.setMatrixAt(m,o),_&&_.setMatrixAt(m,s.multiplyMatrices(C1,o))},done(){for(let{m,f:x}of u)m.instanceMatrix.needsUpdate=!0,x&&(x.instanceMatrix.needsUpdate=!0)}}},Vu=(i,t)=>{let e=Ge(i?30:44),n=i||t;e.bloom=[.34,.5,.82];let s="go1",r=ku.go1,o=null,a=null,A=1,l=null,c=!1,f=0,u=0,p=!0,m=1,x=1,h=0,d=!1,_=0,b=0,C=0,v=0,M=new ze("#ffffff",1.1),g=new ze("#3b6bff",1.8),w=new Pn("#ff9a55",0,14,1.4);e.scene.add(M,M.target,g,g.target,w),n||(M.castShadow=!0,M.shadow.mapSize.set(1024,1024),Object.assign(M.shadow.camera,{left:-4,right:4,top:4,bottom:-4,near:.5,far:14}),M.shadow.radius=4,M.shadow.bias=-8e-4,M.shadow.normalBias=.03),e.prep=ot=>{e.scene.environment=Ai(ot),e.scene.environmentIntensity=n?1.9:1.15};let S=Array.from({length:8},()=>new ge(0,0,9,0)),y=0,B=(ot,I,E)=>{S[y].set(ot,I,0,E),y=(y+1)%8},R=i?60:170,P=i?.14:.15,U=new Te(R*R,Zr(`attribute float size; attribute vec3 tint; attribute float a; uniform float u; uniform vec4 w[8]; uniform vec2 c0; varying vec4 c;
    void main(){ vec4 q = modelMatrix * vec4(position, 1.); float d = length(q.xz - c0), hot = 0.; for (int i = 0; i < 8; i++) { float t = w[i].z; if (t > 2.2) continue; float e = length(q.xz - w[i].xy) - t * 4.2; float k = exp(-e * e * 5.) * pow(1. - t / 2.2, 1.6) * w[i].w; q.y += k * .42; hot += k; float h = exp(-pow(length(q.xz - w[i].xy), 2.) * 1.6) * pow(1. - t / 2.2, 2.) * w[i].w; hot += h; }
    vec4 p = viewMatrix * q; float f = exp(-d * d / 46.); vec3 cool = mix(vec3(.12,.26,.95), vec3(.75,.85,1.), min(1., hot * 1.2)); c = vec4(mix(cool, vec3(1.,.72,.45), clamp(hot - .8, 0., .8)), clamp(f * .5 + hot * f * 1.3, 0., 1.)); gl_Position = projectionMatrix * p; gl_PointSize = clamp(u * (13. + hot * 16.) / -p.z, 1.2, 13.); }`,{w:{value:S},c0:{value:new Ft}})),F=new bt("#2f62ff");for(let ot=0;ot<R;ot++)for(let I=0;I<R;I++)U.put((ot-R/2)*P,0,(I-R/2)*P,3,F,1);U.done(),e.scene.add(U.o);let K=new ue(new $e(14,14),new yr({opacity:.7}));K.rotation.x=-Math.PI/2,K.position.y=.002,K.receiveShadow=!0,n||e.scene.add(K);let Q=new Te(4200),Y=new Qe(1700);e.scene.add(Q.o,Y.o),e.mats=[U.o.material,Q.o.material];let H=Array.from({length:4},()=>{let ot=new ue(new mn(1,48,24,0,6.2832,0,1.5708),new me({transparent:!0,depthWrite:!1,side:Ue,blending:Ye,uniforms:{a:{value:0}},vertexShader:"varying vec3 n; varying vec3 v; void main(){ vec4 p = modelViewMatrix * vec4(position,1.); n = normalize(normalMatrix * normal); v = normalize(-p.xyz); gl_Position = projectionMatrix * p; }",fragmentShader:`varying vec3 n; varying vec3 v; uniform float a; void main(){ float f = pow(1. - abs(dot(n, v)), 2.6); gl_FragColor = vec4(mix(vec3(.2,.36,1.), vec3(1.,.72,.5), a) * f, f * a * .5);
#include <colorspace_fragment>
}`}));return ot.visible=!1,e.scene.add(ot),{m:ot,t:9}}),z=0,L=[],et=[],nt=new Float32Array(ac);y1.forEach((ot,I)=>{for(let E=0;E<ot;E++){let V=1-2*(E+.5)/ot,ht=Math.sqrt(1-V*V),at=E*2.39996,_t=[1,.7,.4][I];L.push(dt(Math.cos(at)*ht*_t,V*_t,Math.sin(at)*ht*_t))}});for(let ot=0;ot<620;ot++){let I=Math.random()*512|0,E=512,V=9;for(let ht=0;ht<14;ht++){let at=512+(Math.random()*384|0),_t=L[I].distanceTo(L[at]);_t<V&&(V=_t,E=at)}et.push([I,E])}let k=dt(),j=dt(0,.3,0),gt=dt(3,1,3),$={x:0,y:0,a:0,turn:0},tt=dt(),Et=.55,pt=0,G=!1,Z=[],J=[],N=[],it=5,Bt=!1,Ot=async ot=>{let I=await _1(ot);if(ot!==s)return;let E=i?1:t?5:Math.min(innerWidth,screen.width)<900?r.few:r.many;if(a&&e.scene.remove(a.g),o=I,A=E,a=B1(I,E,i),e.scene.add(a.g),e.ready?.(),n)return;let V=await v1();if(ot!==s)return;let ht=V.MjModel.from_xml_string(I.xml.replace(/<body name="b\d".*?<\/body>/g,""));ht.opt.timestep=I.dt;let at=Array.from({length:E},(_t,Mt)=>{let lt=new V.MjData(ht),ft=Math.ceil((Math.sqrt(8*Mt+9)-3)/2),st=Mt-ft*(ft+1)/2,Tt=[-ft*r.gap*.95,(st-ft/2)*r.gap*1.15];return lt.qpos.set(I.q0),lt.qpos[0]=$.x+Tt[0],lt.qpos[1]=$.y+Tt[1],lt.qpos[2]+=.02,V.mj_forward(ht,lt),{data:lt,slot:Tt,la:new Float32Array(I.nu),ph:[0,Math.PI],wake:0,dead:0,from:null,wait:Mt*.06}});l&&(l.bots.forEach(_t=>_t.data.delete()),l.model.delete()),$.a=0,l={mj:V,model:ht,bots:at,acc:0,live:E},p=!0,v=0,e.ready?.()},Ut=ot=>{s=ot,r=ku[ot],c=!1,Ot(ot).catch(()=>{c=!0,e.ready?.()})};Ut("go1");let kt=ot=>{ot.from=Array.from(ot.data.qpos),ot.wake=.8,ot.dead=0},Xt=(ot,I)=>{let{mj:E,model:V}=l,{data:ht,la:at,ph:_t}=ot,Mt=ht.qpos,lt=ht.qvel,ft=ht.sensordata,st=ht.site_xmat,Tt=o.imu*9,O=o.nu,ut=[-st[Tt+6],-st[Tt+7],-st[Tt+8]],xt=ht.ctrl;if(ot.wake>0){ot.wake-=.02;let vt=1-le(ot.wake/.8,0,1),yt=vt*vt*(3-2*vt);for(let wt=2;wt<7+O;wt++)Mt[wt]=ot.from[wt]+(o.q0[wt]-ot.from[wt])*yt;Mt[2]+=Math.sin(vt*Math.PI)*.05;let St=ot.from[3]*o.q0[3]<0?-1:1;for(let wt=3;wt<7;wt++)Mt[wt]=ot.from[wt]*St*(1-yt)+o.q0[wt]*yt;let Gt=Math.hypot(Mt[3],Mt[4],Mt[5],Mt[6])||1;for(let wt=3;wt<7;wt++)Mt[wt]/=Gt;return lt.fill(0),xt.set(o.q0.slice(7)),at.fill(0),E.mj_forward(V,ht),!1}if(!p||ot.dead>.25)for(let vt=0;vt<O;vt++)xt[vt]=Mt[7+vt]-lt[6+vt]*.02;else{let vt=Math.atan2(2*(Mt[3]*Mt[6]+Mt[4]*Mt[5]),1-2*(Mt[5]**2+Mt[6]**2)),yt=Math.cos($.a),St=Math.sin($.a),Gt=$.x+ot.slot[0]*yt-ot.slot[1]*St-Mt[0],wt=$.y+ot.slot[0]*St+ot.slot[1]*yt-Mt[1],Kt=Gt*yt+wt*St,Nt=-Gt*St+wt*yt,It=$.a+le(Nt*.9,-.9,.9)-vt;It=Math.atan2(Math.sin(It),Math.cos(It));let ne=ot.wait>0?[0,0,0]:[le(r.pace+Kt*.9,0,r.max[0])*Math.max(0,Math.cos(It)),0,le(It*2,-r.max[1],r.max[1])];ot.wait-=.02;let De=[ft[o.lin],ft[o.lin+1],ft[o.lin+2],ft[o.gyr],ft[o.gyr+1],ft[o.gyr+2],ut[0],ut[1],ut[2]],tn=[];for(let Me=0;Me<O;Me++)tn.push(Mt[7+Me]-o.q0[7+Me]);for(let Me=0;Me<O;Me++)tn.push(lt[6+Me]);for(let Me=0;Me<O;Me++)tn.push(at[Me]);let Ks=o.think(Float32Array.from(s==="go1"?[...De,...tn,...ne]:[...De,...ne,...tn,Math.cos(_t[0]),Math.cos(_t[1]),Math.sin(_t[0]),Math.sin(_t[1])]));if(I){let Me=0;for(let Xs=0;Xs<3;Xs++)for(let ro of Ks[Xs].a){let qs=Math.min(1,Math.abs(ro)*.55);qs>nt[Me]&&(nt[Me]=qs),Me++}}for(let Me=0;Me<O;Me++)at[Me]=Math.tanh(Ks[3].a[Me]),xt[Me]=at[Me]*.5+o.q0[7+Me];for(let Me of[0,1])_t[Me]=(_t[Me]+.06*Math.PI)%(2*Math.PI)}return ot.dead=p&&ut[2]>-.5?ot.dead+.02:0,ot.dead>1.5&&(kt(ot),C++),!0},te=(ot,I,E=1)=>{b++,B(ot,I,1.25*E),w.position.set(ot,.7,I),w.intensity=11,_=.16*E,d||(h=.75);let V=H[z++%4];V.t=0,V.m.position.set(ot,0,I),V.m.visible=!0;for(let ht=0;ht<420;ht++){let at=rt(6.283),_t=rt(1.35,.1),Mt=rt(7,1.2);J.push({x:ot,y:.06,z:I,vx:Math.cos(at)*Math.cos(_t)*Mt,vy:Math.sin(_t)*Mt,vz:Math.sin(at)*Math.cos(_t)*Mt,t:rt(1.5,.5),hot:Math.random()<.55})}for(let ht=0;ht<26;ht++)N.push({x:ot+rt(.3,-.3),y:rt(.4),z:I+rt(.3,-.3),vx:rt(.7,-.7),vy:rt(1.3,.3),vz:rt(.7,-.7),t:rt(1.6,.7)});if(l)for(let ht of l.bots){let at=ht.data.qpos,_t=ht.data.qvel,Mt=at[0]-ot,lt=at[1]+I,ft=Math.hypot(Mt,lt)||.01,st=Math.max(0,1-ft/2.5)**1.1*E;if(!(st<=0)){ht.wake=0,_t[0]+=Mt/ft*st*r.fly[0],_t[1]+=lt/ft*st*r.fly[0],_t[2]+=st*r.fly[1];for(let Tt=3;Tt<6;Tt++)_t[Tt]+=rt(9,-9)*st}}},Dt=(ot,I,E=1,V=0)=>{let ht=rt(6.283);Z.push({x:ot,z:I,t:-V,big:E,sx:Math.cos(ht)*5+1,sz:Math.sin(ht)*5,h:10})},Ht=ot=>{let I=rt(6.283),E=rt(ot,.2);return[k.x+Math.cos(I)*E+Math.cos($.a)*.5,k.z+Math.sin(I)*E-Math.sin($.a)*.5]},W=ot=>{let I=o.clip,E=o.bodies.length;for(let V=0;V<A;V++){let ht=ot+V*17,at=Math.floor(ht)%I.n,_t=(at+1)%I.n,Mt=ht%1,lt=Math.ceil((Math.sqrt(8*V+9)-3)/2),ft=V-lt*(lt+1)/2,st=-lt*r.gap*.95,Tt=(ft-lt/2)*r.gap*1.15;for(let O=0;O<E;O++){let ut=(at*E+O)*7,xt=(_t*E+O)*7,vt=yt=>(I.q[ut+yt]*(1-Mt)+I.q[xt+yt]*Mt)/8e3;a.body(O,vt(0)+st,vt(1)+Tt,vt(2),vt(3),vt(4),vt(5),vt(6)),O||re(1)}a.write(V)}a.done()},ee=dt(),re=ot=>{for(let I of[-1,1])ee.set(r.eye[0],r.eye[1]*I,r.eye[2]).applyMatrix4(a.pose[s==="go1"?0:D()]),Q.put(ee.x,ee.y,ee.z,i?5:6,$t,ot),Q.put(ee.x,ee.y,ee.z,i?12:17,Zt,ot*.6)},fe={},D=()=>fe[s]??(fe[s]=Math.max(0,o.names.indexOf("torso_link")));e.step=(ot,I)=>{f+=ot,u+=ot,h-=ot;let E=d||h>0?.16:1;x+=(E-x)*ve(ot,E<x?14:3.5);let V=ot*x;m+=((p?1:0)-m)*ve(ot,p?2.2:5);for(let st=0;st<ac;st++)nt[st]*=Math.exp(-V*7);if(S.forEach(st=>{st.z+=V}),w.intensity*=Math.exp(-V*5),_*=Math.exp(-ot*4),!a){Q.done(),Y.done();return}if(l){it-=V,it<0&&p&&!G&&(it=Bt?16:7.5,Dt(...Ht(1)),Bt=!1),$.turn+=(rt(.5,-.5)-$.turn*.4)*V,$.a+=$.turn*.16*V;let st=0,Tt=performance.now();for(l.acc=Math.min(.05,l.acc+V);l.acc>=.02;){l.acc-=.02,l.bots.forEach((yt,St)=>{if(St<l.live&&Xt(yt,St===0))for(let Gt=0;Gt<o.sub;Gt++)l.mj.mj_step(l.model,yt.data)});for(let yt=0;yt<l.live;yt++)for(let St=yt+1;St<l.live;St++){let Gt=l.bots[yt].data,wt=l.bots[St].data,Kt=Gt.qpos[0]-wt.qpos[0],Nt=Gt.qpos[1]-wt.qpos[1],It=Math.hypot(Kt,Nt)||.01;if(It<r.limit){let ne=(r.limit-It)*.22/It;Gt.qvel[0]+=Kt*ne,Gt.qvel[1]+=Nt*ne,wt.qvel[0]-=Kt*ne,wt.qvel[1]-=Nt*ne}}}v+=((performance.now()-Tt)/1e3/ot-v)*ve(ot,.8),f>4&&v>.55&&l.live>3&&(l.live--,v=.3),k.set(0,0,0);let O=0,ut=Math.cos($.a),xt=Math.sin($.a);l.bots.forEach((yt,St)=>{if(St>=l.live){a.write(St,!1);return}let{xpos:Gt,xquat:wt,qpos:Kt}=yt.data;o.bodies.forEach((Nt,It)=>a.body(It,Gt[Nt*3],Gt[Nt*3+1],Gt[Nt*3+2],wt[Nt*4],wt[Nt*4+1],wt[Nt*4+2],wt[Nt*4+3])),a.write(St),re(yt.dead>.25?.15:Math.max(.04,m)),k.x+=Kt[0],k.z-=Kt[1],O++,st+=($.x+yt.slot[0]*ut-Kt[0])*ut+($.y+yt.slot[0]*xt-Kt[1])*xt}),a.done(),k.multiplyScalar(1/O),st/=O;let vt=p?r.pace*le(1-st*.7,0,1):0;$.x+=ut*vt*V,$.y+=xt*vt*V}else W(f*50),k.set(i?0:-.6,0,0);let ht=l?0:f*50/o.clip.n*o.clip.go;U.o.position.set(l?Math.round(k.x/P)*P:-(ht%P),0,l?Math.round(k.z/P)*P:0),U.o.material.uniforms.c0.value.set(k.x,k.z),K.position.set(k.x,.002,k.z),M.position.set(k.x+2,6,k.z+2),M.target.position.copy(k),g.position.set(k.x-4,2,k.z-5),g.target.position.copy(k),Z=Z.filter(st=>{if(st.t+=V,st.t<0)return!0;let Tt=Math.min(1,st.t/.5),O=1-Tt,ut=xt=>[st.x+st.sx*xt,st.h*xt+.05,st.z+st.sz*xt];for(let xt=0;xt<46;xt++){let vt=O+xt*.014,[yt,St,Gt]=ut(vt),wt=1-xt/46;Q.put(yt+rt(.05,-.05)*xt/20,St+rt(.05,-.05)*xt/20,Gt,xt<3?30:17*wt+3,xt<2?$t:xt<12?E1:jr,wt)}for(let xt=0;xt<48;xt++){let vt=xt/48*6.283,yt=vt+.131,St=.25+O*1.3;Y.put(st.x+Math.cos(vt)*St,.02,st.z+Math.sin(vt)*St,jr,Tt),Y.put(st.x+Math.cos(yt)*St,.02,st.z+Math.sin(yt)*St,jr,Tt)}return Tt<1?!0:(te(st.x,st.z,st.big),!1)}),J=J.filter(st=>(st.t-=V,st.vy-=8*V,st.x+=st.vx*V,st.y+=st.vy*V,st.z+=st.vz*V,st.y<.02&&(st.y=.02,st.vy*=-.35,st.vx*=.6,st.vz*=.6),Q.put(st.x,st.y,st.z,st.hot?6:4,st.hot?jr:Hu,Math.min(1,st.t*1.6)),st.t>0)).slice(-1800),N=N.filter(st=>(st.t-=V,st.x+=st.vx*V,st.y+=st.vy*V,st.z+=st.vz*V,Q.put(st.x,st.y,st.z,70+(1.6-st.t)*50,jr,.035*Math.min(1,st.t)),st.t>0));for(let st of H)if(st.t<9){st.t+=V;let Tt=st.t/.8;st.m.visible=Tt<1,st.m.scale.setScalar(.2+3.6*(1-(1-Math.min(1,Tt))**2.4)),st.m.material.uniforms.a.value=Math.max(0,1-Tt)**1.4}if(i){e.cam.position.set(.62,.34,.98),e.cam.lookAt(.02,.19,0),Q.done(),Y.done();return}G||(Et+=ot*.05);let at=I?1:ve(ot,2.4),_t=e.far||1,[Mt,lt]=t?[2.5,.75]:r.see,ft=dt(Math.sin(Et+1.1-$.a*-1),0,Math.cos(Et+1.1+$.a));if(gt.lerp(dt(k.x+ft.x*Mt*_t,lt+pt,k.z+ft.z*Mt*_t),at),j.lerp(dt(k.x,r.top*.95+(t?.05:-.02),k.z),I?1:ve(ot,4)),e.cam.position.copy(gt).add(dt(rt(_,-_),rt(_,-_)*.6,rt(_,-_))),e.cam.lookAt(j),l){let st=2.05*(s==="g1"?1.15:1),Tt=dt(k.x-gt.x,0,k.z-gt.z).normalize();tt.lerp(dt(k.x+Tt.x*5.4,1.25+r.top*.7,k.z+Tt.z*5.4),I||u<.2?1:ve(ot,6));let O=Math.cos(u*.12),ut=Math.sin(u*.12),xt=vt=>{let yt=L[vt];return[tt.x+(yt.x*O+yt.z*ut)*st,tt.y+yt.y*st,tt.z+(yt.z*O-yt.x*ut)*st]};for(let vt=0;vt<ac;vt++){let yt=nt[vt],[St,Gt,wt]=xt(vt);Q.put(St,Gt,wt,3+yt*7,yt>.5?$t:Zt,.1+m*(.2+yt*.7))}et.forEach(([vt,yt])=>{let St=Math.min(1,nt[vt]*nt[yt]*1.6)*m+.035;Y.put(...xt(vt),Zt,St),Y.put(...xt(yt),Hu,St)}),p&&l.bots.forEach((vt,yt)=>{if(yt>=l.live||vt.dead>.25)return;let St=vt.data.qpos,Gt=nt[yt*41%128+768];Y.put(tt.x,tt.y,tt.z,Zt,(.1+Gt*.4)*m),Y.put(St[0],St[2],-St[1],Zt,.02)})}Q.done(),Y.done(),e.labels=[]},e.view=(ot,I)=>{e.far=Math.max(1,1.05/(ot/I))};let Yt=new es,Ct=new un(dt(0,1,0),0);return e.poke=(ot,I)=>{Bt=!0,it=16,Yt.setFromCamera(new Ft(ot,I),e.cam);let E=dt();Yt.ray.intersectPlane(Ct,E)&&E.distanceTo(k)<7?Dt(E.x,E.z):Dt(...Ht(.5))},e.down=()=>{G=!0},e.up=()=>{G=!1},e.drag=(ot,I)=>{Et-=ot*2.2,pt=le(pt+I*2,-.3,3)},e.buttons=[["\uC6B4\uC11D \uB5A8\uC5B4\uB728\uB9AC\uAE30",()=>{Bt=!0,it=16,Dt(...Ht(.4),1.15)}],["\uC6B4\uC11D \uD37C\uBD93\uAE30",()=>{Bt=!0,it=18;for(let ot=0;ot<7;ot++)Dt(...Ht(2.2),.85,ot*.22)}],["\uC2AC\uB85C\uBAA8\uC158",()=>{d=!d,h=0}],["\uC2E0\uACBD\uB9DD \uB044\uAE30",()=>{l&&(p=!p,p&&(l.bots.forEach(kt),B(k.x,k.z,1)))}],["\uC0AC\uB78C \uB85C\uBD07 \uBD80\uB974\uAE30",()=>{let ot=s==="go1"?"g1":"go1";Z=[],b=C=0,f=0,$.x=$.y=$.a=0,l&&(l.bots.forEach(I=>I.data.delete()),l.model.delete(),l=null),Ut(ot)}]],e.on=ot=>ot===2?d:ot===3?!p:ot===4?s==="g1":null,e.note=()=>c?`${r.name}\uC758 \uAC78\uC74C\uC744 \uB179\uD654\uD55C \uC7A5\uBA74\uC785\uB2C8\uB2E4`:l?p?`${r.name} ${l.live}\uB300\uAC00 \uC800\uB9C8\uB2E4 \uC2E0\uACBD\uB9DD\uC73C\uB85C \uAC77\uC2B5\uB2C8\uB2E4${b?`. \uC6B4\uC11D ${b}\uBC88, \uB2E4\uC2DC \uC77C\uC5B4\uC120 \uB85C\uBD07 ${C}\uB300`:""}`:"\uC2E0\uACBD\uB9DD\uC744 \uB044\uC790 \uBAA8\uB450 \uC4F0\uB7EC\uC84C\uC2B5\uB2C8\uB2E4. \uB2E4\uC2DC \uB204\uB974\uBA74 \uC77C\uC5B4\uC12D\uB2C8\uB2E4":`${r.name}\uC744 \uBD88\uB7EC\uC624\uB294 \uC911\uC785\uB2C8\uB2E4`,e.hint="\uC544\uBB34 \uB370\uB098 \uB204\uB974\uBA74 \uC6B4\uC11D\uC774 \uB5A8\uC5B4\uC9D1\uB2C8\uB2E4. \uB4A4\uC5D0 \uB72C \uAC83\uC740 \uB9E8 \uC55E \uB85C\uBD07\uC758 \uC2E0\uACBD\uB9DD\uC785\uB2C8\uB2E4.",e};var $r=new X;function Un(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),A=Math.PI/4;$r.copy(t),$r[n]=0,$r.normalize();let l=.5*o/(o+a),c=1-$r.angleTo(i)/A;return Math.sign($r[e])===1?c*l:a/(o+a)+l+l*(1-c)}var Mn=class i extends He{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let A=new X,l=new X,c=new X(t,e,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,u=this.attributes.normal.array,p=this.attributes.uv.array,m=f.length/6,x=new X,h=.5/o;for(let d=0,_=0;d<f.length;d+=3,_+=2)switch(A.fromArray(f,d),l.copy(A),l.x-=Math.sign(l.x)*h,l.y-=Math.sign(l.y)*h,l.z-=Math.sign(l.z)*h,l.normalize(),f[d+0]=c.x*Math.sign(A.x)+l.x*r,f[d+1]=c.y*Math.sign(A.y)+l.y*r,f[d+2]=c.z*Math.sign(A.z)+l.z*r,u[d+0]=l.x,u[d+1]=l.y,u[d+2]=l.z,Math.floor(d/m)){case 0:x.set(1,0,0),p[_+0]=Un(x,l,"z","y",r,n),p[_+1]=1-Un(x,l,"y","z",r,e);break;case 1:x.set(-1,0,0),p[_+0]=1-Un(x,l,"z","y",r,n),p[_+1]=1-Un(x,l,"y","z",r,e);break;case 2:x.set(0,1,0),p[_+0]=1-Un(x,l,"x","z",r,t),p[_+1]=Un(x,l,"z","x",r,n);break;case 3:x.set(0,-1,0),p[_+0]=1-Un(x,l,"x","z",r,t),p[_+1]=1-Un(x,l,"z","x",r,n);break;case 4:x.set(0,0,1),p[_+0]=1-Un(x,l,"x","y",r,t),p[_+1]=1-Un(x,l,"y","x",r,e);break;case 5:x.set(0,0,-1),p[_+0]=Un(x,l,"x","y",r,t),p[_+1]=1-Un(x,l,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var Bn=new bt("#ffb04d"),N2=new bt("#5a6385"),CA=new bt("#8fb0ff"),Yu=()=>{let i=Ge(34),t=46,e=.17,n=.52,s=7,r="ATGC",o={A:"T",T:"A",G:"C",C:"G"},a={A:new bt("#2f62ff"),T:new bt("#9fc0ff"),G:new bt("#f2f5ff"),C:new bt("#6a5cff")};i.bloom=[.4,.6,.72],wn(i);let A=Sn(i,4.7,0,.1,.05),l=new fn;l.rotation.z=-.42,i.scene.add(l),i.prep=$=>{i.scene.environment=Ai($),i.scene.environmentIntensity=1};let c=new ze("#fff",1.7),f=new ze("#3b6bff",3.2),u=new Pn("#ffb04d",0,4,1.6);c.position.set(2,3,4),f.position.set(-3,1,-4),c.castShadow=!0,c.shadow.mapSize.set(1024,1024),Object.assign(c.shadow.camera,{left:-2.4,right:2.4,top:3,bottom:-3,near:.5,far:10}),c.shadow.bias=-.002,c.shadow.normalBias=.02,l.add(u),i.scene.add(c,f);let p=$=>new Er({roughness:.22,metalness:.1,clearcoat:1,clearcoatRoughness:.15,...$}),m=t*s,x=new Ee(new Pe(.062,.062,1,20,1,!0),p({iridescence:.7,iridescenceIOR:1.6}),m*2),h=new Ee(new ji(.034,1,5,14),p(),t*2),d=new Ee(new mn(.088,24,18),p({metalness:.5}),t*2),_=new ue(new xi(1.12,.035,20,110).rotateX(Math.PI/2),new An({color:"#c8d3f2",roughness:.18,metalness:.95})),b=new ue(new xi(1.075,.009,10,110).rotateX(Math.PI/2),new je({color:"#5f8bff"})),C=new ue(new $i(1.08,72).rotateX(-Math.PI/2),new me({transparent:!0,depthWrite:!1,side:Ue,blending:Ye,uniforms:{t:{value:0},c:{value:new bt}},vertexShader:"varying vec3 p; void main(){ p = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",fragmentShader:`varying vec3 p; uniform float t; uniform vec3 c; void main(){ float r = length(p.xz), a = atan(p.z, p.x); float s = pow(fract((a + t * 2.2) / 6.2832), 5.); gl_FragColor = vec4(c, (.05 + s * .32) * smoothstep(.1, 1.05, r));
#include <colorspace_fragment>
}`})),v=new Te(1500),M=new Ie,g=dt(0,1,0),w=new bt,S=dt(),y=dt(),B=dt();for(let $ of[x,h,d])$.frustumCulled=!1,$.castShadow=$.receiveShadow=!0;l.add(x,h,d,_,b,C,v.o),i.mats=[v.o.material];let R=$=>{let tt=r[Math.random()*4|0],Et=tt;if($)for(;Et===tt;)Et=r[Math.random()*4|0];return{ref:tt,s:Et,read:!1,seen:0}},P=Array.from({length:t},()=>R(Math.random()<.035)),U=0,F=0,K=0,Q=0,Y=0,H=0,z=0,L=null,et=[],nt="",k=Array.from({length:420},()=>[rt(7,-7),rt(7,-7),rt(2,-8),rt(6,1.5),rt(.5,.08),rt(6)]),j=($,tt,Et)=>{let pt=($-t/2-U)*e,G=Math.exp(-((pt*2.6)**2)),Z=$*.598-U*.598+F+tt*2.45,J=n*(1+G*.55);return Et.set(Math.cos(Z)*J,pt,Math.sin(Z)*J)},gt=($,tt,Et,pt,G=1,Z=1)=>{B.subVectors(pt,Et);let J=B.length();M.position.copy(Et).addScaledVector(B,.5),M.quaternion.setFromUnitVectors(g,B.divideScalar(J||1)),M.scale.set(G,J*Z,G),M.updateMatrix(),$.setMatrixAt(tt,M.matrix)};return i.step=$=>{for(Y+=$,H-=$,z*=Math.exp(-$*1.6),F+=$*.22,U+=$*(H>0?8:1.7)*(z>.4?.1:1);U>=1;)U--,F+=.598,P.shift(),P.push(R(Math.random()<.035));F-=0;for(let tt=0;tt<2;tt++)for(let Et=0;Et<m;Et++)j(Et/s,tt,S),j((Et+1)/s,tt,y),gt(x,tt*m+Et,S,y,1,1.05),w.set(tt?"#e8edfb":"#1f4ff0").multiplyScalar(S.y<0?1:.8),x.setColorAt(tt*m+Et,w);P.forEach((tt,Et)=>{let pt=(Et-t/2-U)*e,G=Math.exp(-((pt*2.6)**2)),Z=tt.read&&tt.s!==tt.ref;if(tt.y=pt,tt.seen*=Math.exp(-$*1.6),!tt.read&&pt<0&&(tt.read=!0,K++,tt.seen=1,nt=(nt+tt.s).slice(-9),tt.s!==tt.ref)){Q++,z=1,L=tt;for(let N=0;N<130;N++){let it=rt(6.283),Bt=rt(2.2,.3);et.push({p:dt(rt(.3,-.3),0,rt(.3,-.3)),v:dt(Math.cos(it)*Bt,rt(.8,-.8),Math.sin(it)*Bt),t:rt(1.4,.4)})}}j(Et,0,S),j(Et,1,y);let J=S.clone().add(y).multiplyScalar(.5);[S,y].forEach((N,it)=>{let Bt=it?o[tt.s]:tt.s,Ot=N.clone().lerp(J,.93-G*.42),Ut=Et*2+it;gt(h,Ut,N,Ot,Z?1.7:1,.86),w.copy(Z?Bn:a[Bt]),Z?w.multiplyScalar(2.6):w.multiplyScalar(tt.read?1:.7).lerp($t,tt.seen*.6),h.setColorAt(Ut,w),M.position.copy(N),M.quaternion.identity(),M.scale.setScalar(Z?1.25:1),M.updateMatrix(),d.setMatrixAt(Ut,M.matrix),w.copy(Z?Bn:it?$t:Zt),Z&&w.multiplyScalar(1.8),d.setColorAt(Ut,w)})});for(let tt of[x,h,d])tt.instanceMatrix.needsUpdate=!0,tt.instanceColor.needsUpdate=!0;u.intensity=z*14,C.material.uniforms.t.value=Y,w.copy(Zt).lerp(Bn,le(z*2,0,1)),C.material.uniforms.c.value.copy(w),b.material.color.copy(w).multiplyScalar(2.2),_.scale.setScalar(1+z*.03);for(let tt=0;tt<26;tt++){let Et=tt/26*6.283+Y*.5;v.put(Math.cos(Et)*1.12,.045,Math.sin(Et)*1.12,4,$t,.5+.5*Math.sin(tt*1.7+Y*6))}k.forEach(([tt,Et,pt,G,Z,J])=>v.put(tt+Math.sin(Y*.2+J)*.2,Et+Math.cos(Y*.17+J)*.2,pt,G,J>5?CA:Zt,Z*.6)),et=et.filter(tt=>(tt.t-=$,tt.v.multiplyScalar(Math.exp(-$*1.2)),tt.p.addScaledVector(tt.v,$),v.put(tt.p.x,tt.p.y,tt.p.z,5,tt.t>.8?$t:Bn,Math.min(1,tt.t*2)),tt.t>0)),v.done(),A($),l.updateMatrixWorld(),i.labels=[{v:dt(1.18,.1,0).applyAxisAngle(g,Math.atan2(i.cam.position.x,i.cam.position.z)).applyMatrix4(l.matrixWorld).add(dt(-.35,.28,0)),text:z>.08&&L?`\uBCC0\uC774 \uBC1C\uACAC, ${L.ref}\uAC00 ${L.s}\uB85C \uBC14\uB01C`:nt,a:1}]},i.poke=($,tt)=>{let Et=dt(),pt=null,G=.14;if(P.forEach(Z=>{if(Z.read)return;Et.set(0,Z.y,0).applyMatrix4(l.matrixWorld).project(i.cam);let J=Math.hypot((Et.x-$)*i.cam.aspect*.4,Et.y-tt);J<G&&(G=J,pt=Z)}),pt)for(;pt.s===pt.ref;)pt.s=r[Math.random()*4|0]},i.buttons=[["\uBCC0\uC774 \uC2EC\uAE30",()=>{let $=P.filter(tt=>!tt.read&&tt.s===tt.ref)[2+Math.random()*4|0];if($)for(;$.s===$.ref;)$.s=r[Math.random()*4|0]}],["\uBE68\uB9AC \uC77D\uAE30",()=>{H=5}]],i.note=()=>`\uAC00\uC0C1\uC758 \uC5FC\uAE30 ${K.toLocaleString("ko")}\uAC1C\uB97C \uC77D\uC5B4 \uAE30\uC900\uACFC \uB2E4\uB978 \uACF3 ${Q}\uAC1C\uB97C \uCC3E\uC558\uC2B5\uB2C8\uB2E4`,i.hint="\uD55C \uC30D\uC529 \uD480\uC5B4 \uC77D\uACE0 \uAE30\uC900 \uC11C\uC5F4\uACFC \uBE44\uAD50\uD569\uB2C8\uB2E4. \uACE0\uB9AC \uC704\uCABD\uC744 \uB204\uB974\uBA74 \uBCC0\uC774\uAC00 \uC0DD\uAE41\uB2C8\uB2E4.",i},Ju=()=>{let i=Ge(38),t=9,e=170;i.bloom=[.6,.55,.1],wn(i);let n=Sn(i,5.4,-.35,.3,.07),s=Array.from({length:t},(v,M)=>{let g=1-2*(M+.5)/t,w=Math.sqrt(1-g*g),S=M*2.4;return dt(Math.cos(S)*w,g*.8,Math.sin(S)*w).multiplyScalar(1.25)}),r=Array.from({length:e},(v,M)=>({p:s[M%t].clone().add(dt(rt(),rt(),rt()).subScalar(.5).normalize().multiplyScalar(rt(.5,.12))),near:[],f:0,bad:0})),o=[];r.forEach((v,M)=>{if(r.map((g,w)=>[v.p.distanceTo(g.p),w]).sort((g,w)=>g[0]-w[0]).slice(1,4).forEach(([,g])=>{v.near.push(g),(M<g||!r[g].near.includes(M))&&o.push([M,g])}),M%7===0){let g=Math.random()*e|0;g!==M&&(v.near.push(g),o.push([M,g]))}});let a=new Te(2600),A=new Qe(o.length*2+900);i.scene.add(A.o,a.o),i.mats=[a.o.material];let l=[],c=[],f=[],u=[],p=0,m=2.5,x=0,h=0,d=dt(),_=(v,M,g,w)=>{l.push({a:v,b:M,won:g,t:0,v:1/le(r[v].p.distanceTo(r[M].p)*.75,.22,1.1),gang:w})},b=v=>{let M=[v??Math.random()*e|0];for(;M.length<6;){let g=Math.random()*e|0;M.includes(g)||M.push(g)}u.push(M),_(M[0],M[1],rt(9e6,5e6),{r:M,i:0})},C=v=>{let M=(g,w,S,y)=>{if(y.length>7)return null;for(let B=c.length-1;B>=0;B--){let R=c[B];if(R.b!==g||R.time>=w||Math.abs(R.won/S-1)>.06||y.includes(R))continue;let P=[R,...y];if(R.a===v.b&&P.length>3)return P;let U=M(R.a,R.time,R.won,P);if(U)return U}return null};return M(v.a,v.time,v.won,[v])};return i.step=v=>{p+=v,m-=v,m<0&&(m=6.5,u.length||b());for(let S=0;S<v*46;S++)if(Math.random()<v*46-S){let y=Math.random()*e|0;_(y,r[y].near[Math.random()*r[y].near.length|0],10**rt(6.6,3.7))}let M=l;l=[],l=M.filter(S=>{S.t+=v*S.v;let y=r[S.a].p,B=r[S.b].p;for(let U=0;U<(S.gang?8:4);U++){let F=S.t-U*.045;if(F<0)break;d.lerpVectors(y,B,F),a.put(d.x,d.y,d.z,(S.gang?6:3.6)-U*.4,U?Zt:$t,(1-U/8)*.9)}if(S.t<1)return!0;x++,r[S.b].f=1;let R={a:S.a,b:S.b,won:S.won,time:p};c.push(R);let P=C(R);if(P&&(h++,f.push({loop:P,t:7}),P.forEach(U=>{r[U.a].bad=7})),S.gang){let{r:U,i:F}=S.gang;F<U.length-1?_(U[F+1],U[(F+2)%U.length],S.won*rt(.995,.975),{r:U,i:F+1}):u=u.filter(K=>K!==U)}return!1}).concat(l),c=c.filter(S=>p-S.time<9),o.forEach(([S,y])=>{A.put(r[S].p.x,r[S].p.y,r[S].p.z,Zt,.17),A.put(r[y].p.x,r[y].p.y,r[y].p.z,Zt,.17)}),f=f.filter(S=>{S.t-=v;let y=Math.min(1,S.t,(7-S.t)*4);return S.loop.forEach(B=>{let R=r[B.a].p,P=r[B.b].p;for(let U=-1;U<2;U++)A.put(R.x+U*.006,R.y,R.z,Bn,y),A.put(P.x+U*.006,P.y,P.z,Bn,y);for(let U=0;U<5;U++)d.lerpVectors(R,P,(p*.8+U/5)%1),a.put(d.x,d.y,d.z,4,Bn,y)}),S.t>0}),r.forEach(S=>{S.f*=Math.exp(-v*4),S.bad-=v;let y=S.bad>0;a.put(S.p.x,S.p.y,S.p.z,y?13:6+S.f*5,y?Bn:S.f>.4?$t:CA,y?1:.7+S.f*.3)}),a.done(),A.done(),n(v);let w=f.at(-1);i.labels=w?[{v:r[w.loop[0].a].p.clone().add(dt(0,.12,0)),text:`${Math.round(w.loop[0].won/1e4).toLocaleString("ko")}\uB9CC \uC6D0\uC774 ${w.loop.length}\uACF3\uC744 \uB3CC\uC544 \uC81C\uC790\uB9AC\uB85C`,a:Math.min(1,w.t)}]:[]},i.poke=(v,M)=>{let g=-1,w=.16;r.forEach((S,y)=>{d.copy(S.p).project(i.cam);let B=Math.hypot((d.x-v)*i.cam.aspect,d.y-M);B<w&&(w=B,g=y)}),g>=0&&b(g)},i.buttons=[["\uB3C8\uC138\uD0C1 \uC2DC\uCF1C \uBCF4\uAE30",()=>b()]],i.note=()=>`\uAC00\uC0C1 \uAC70\uB798 ${x.toLocaleString("ko")}\uAC74\uC5D0\uC11C \uC218\uC0C1\uD55C \uACE0\uB9AC ${h}\uAC1C\uB97C \uCC3E\uC558\uC2B5\uB2C8\uB2E4`,i.hint="\uC544\uBB34 \uACC4\uC88C\uB098 \uB204\uB974\uBA74 \uADF8\uACF3\uC5D0\uC11C \uB3C8\uC138\uD0C1\uC774 \uC2DC\uC791\uB429\uB2C8\uB2E4. \uBA87 \uCD08 \uC548\uC5D0 \uB4E4\uD0B5\uB2C8\uB2E4.",i},cn=(i,t,e,n,s,r,o,a=0)=>Wn((a?new Mn(i,t,e,2,a).deleteAttribute("uv"):new He(i,t,e).toNonIndexed().deleteAttribute("uv")).translate(n,s,r),o),SA=(i,t,e,n,s,r,o=i)=>Wn(new Pe(o,i,t,24).toNonIndexed().deleteAttribute("uv").translate(e,n,s),r),b1=(i,t,e,n=1)=>Array.from({length:i},(s,r)=>{let o=(r/(i-1)-.5)*t*.86;return[cn(t/i*.45,.012,.03,o,.008,e/2+.012,"#dfe5f2"),cn(t/i*.45,.012,.03,o,.008,-e/2-.012,"#dfe5f2")]}).flat(),Wu={cpu:()=>[cn(.36,.025,.36,0,.0125,0,"#0e2a1f"),cn(.27,.035,.27,0,.042,0,"#cfd6e4",.008),cn(.2,.002,.012,0,.061,-.06,"#6d7690"),cn(.14,.002,.012,0,.061,-.03,"#6d7690")],mem:()=>[cn(.21,.035,.11,0,.024,0,"#14161d",.006),...b1(9,.21,.11),cn(.1,.001,.012,-.02,.042,-.015,"#8b93a8"),cn(.06,.001,.01,-.04,.042,.015,"#8b93a8"),SA(.007,.002,.085,.042,.035,"#8b93a8")],can:()=>[SA(.045,.02,0,.01,0,"#101218"),SA(.042,.1,0,.07,0,"#d9dfeb"),Wn(new Pe(.0425,.0425,.1,24,1,!0,0,1).toNonIndexed().deleteAttribute("uv").translate(0,.0702,0),"#1c2433")],chip:()=>[cn(.026,.018,.03,0,.01,0,"#1a1c22"),cn(.01,.019,.031,-.017,.01,0,"#dfe5f2"),cn(.01,.019,.031,.017,.01,0,"#dfe5f2")],coil:()=>[cn(.1,.06,.1,0,.03,0,"#3a3f4c",.012),SA(.034,.003,0,.061,0,"#565d70")],fin:()=>[cn(.3,.02,.14,0,.012,0,"#8e98b0"),...Array.from({length:9},(i,t)=>cn(.012,.1,.14,(t-4)*.034,.07,0,"#aeb8d0"))]},Cn=[["cpu",-.02,.02],["mem",.4,-.27],["mem",.4,-.09],["mem",.4,.09],["mem",.4,.27],["fin",-.05,-.32],...[-.3,-.18,-.06].map(i=>["can",-.53,i]),["can",-.42,-.3],["can",-.42,-.18],["coil",-.5,.12],["coil",-.5,.27],["coil",-.36,.27],...Array.from({length:9},(i,t)=>["chip",-.22+t*.055,.27]),...Array.from({length:9},(i,t)=>["chip",-.22+t*.055,.33]),...Array.from({length:6},(i,t)=>["chip",.235,-.16+t*.055]),...Array.from({length:6},(i,t)=>["chip",-.28,-.16+t*.055])],T1=()=>{let i=document.createElement("canvas"),t=i.width=1024,e=i.height=704,n=i.getContext("2d"),s=a=>(a/1.32+.5)*t,r=a=>(a/.9+.5)*e;n.fillStyle="#0d2a86",n.fillRect(0,0,t,e),n.lineWidth=3;for(let a=0;a<150;a++){let A=Cn[a*7%Cn.length],l=Cn[(a*11+3)%Cn.length],c=s(A[1])+(a%9-4)*7,f=r(A[2])+(a%5-2)*7,u=s(l[1])+(a%7-3)*7,p=r(l[2]),m=Math.min(Math.abs(u-c),Math.abs(p-f))*.8;n.strokeStyle=a%4?"#2653c8":"#4a7cf5",n.beginPath(),n.moveTo(c,f),n.lineTo(c,p-Math.sign(p-f)*m),n.lineTo(c+Math.sign(u-c)*m,p),n.lineTo(u,p),n.stroke(),n.fillStyle="#d9b56c",n.beginPath(),n.arc(c,f,5,0,7),n.arc(u,p,5,0,7),n.fill()}Cn.forEach(([a,A,l])=>{let[c,f]={cpu:[.42,.42],mem:[.25,.17],can:[.11,.11],chip:[.05,.04],coil:[.12,.12],fin:[.33,.17]}[a];n.fillStyle="#0d2a86",n.fillRect(s(A)-c/2.64*t,r(l)-f/1.8*e,c/1.32*t,f/.9*e),n.strokeStyle="#dfe8ff",n.lineWidth=2,n.strokeRect(s(A)-c/2.64*t,r(l)-f/1.8*e,c/1.32*t,f/.9*e),n.fillStyle="#d9b56c";for(let u of[-1,1])n.fillRect(s(A)+u*c*200-6,r(l)-8,12,16)}),n.fillStyle="#dfe8ff",n.font="700 26px Pretendard, sans-serif",n.fillText("MJU-SW REV.3",s(-.62),r(.42));for(let[a,A]of[[36,36],[t-36,36],[36,e-36],[t-36,e-36]])n.fillStyle="#d9b56c",n.beginPath(),n.arc(a,A,20,0,7),n.fill(),n.fillStyle="#05070f",n.beginPath(),n.arc(a,A,11,0,7),n.fill();let o=new Ri(i);return o.colorSpace=Ze,o.anisotropy=8,o},Ku=()=>{let i=Ge(32),t=7,e=1.85,n=Cn.length,s=-.6,r=dt(.75,.95,-.45),o=dt(.95,.5,-1.25),a=dt(1.9,.75,-1.75);i.bloom=[.2,.4,.95],wn(i);let A=Sn(i,4.3,.18,.52,0,.3),l=!1;i.prep=Dt=>{i.scene.environment=Ai(Dt),i.scene.environmentIntensity=1.5};let c=new ze("#fff",3.4),f=new ze("#5f8bff",3),u=new Pn("#ff9a3c",0,3,1.4);c.position.set(2.2,4,2.4),f.position.set(-3,2,-4),u.position.set(s,.7,0),c.castShadow=!0,c.shadow.mapSize.set(2048,2048),Object.assign(c.shadow.camera,{left:-3.4,right:3.4,top:2.4,bottom:-2.4,near:.5,far:10}),c.shadow.bias=-8e-4,c.shadow.normalBias=.012,c.shadow.radius=3,i.scene.add(c,f,u);let p=(Dt={})=>new An({roughness:.34,metalness:.55,...Dt}),m=(Dt,Ht)=>{let W=new ue(Dt,Ht);return W.castShadow=W.receiveShadow=!0,i.scene.add(W),W},x=new Ee(new Mn(1.32,.035,.9,2,.012),[p({color:"#0d2a86"})][0],t),h=new Ee(new $e(1.3,.88).rotateX(-Math.PI/2).translate(0,.0185,0),p({map:T1(),roughness:.38,metalness:.35}),t),d=new Ee(Oi(Array.from({length:26},(Dt,Ht)=>cn(.022,.004,.06,(Ht-12.5)*.032,.0195,.412,"#ffcf7a"))),p({vertexColors:!0,roughness:.2,metalness:.9}),t),_=Object.keys(Wu).map(Dt=>{let Ht=Cn.map((ee,re)=>[ee,re]).filter(([ee])=>ee[0]===Dt).map(([,ee])=>ee),W=new Ee(Oi(Wu[Dt]().map(ee=>ee.index?ee.toNonIndexed():ee)),p({vertexColors:!0,roughness:Dt==="mem"?.45:.3,metalness:Dt==="mem"||Dt==="chip"?.25:.7}),t*Ht.length);return{at:Ht,m:W}});for(let Dt of[x,h,d,..._.map(Ht=>Ht.m)])Dt.frustumCulled=!1,Dt.castShadow=Dt!==h,Dt.receiveShadow=!0,i.scene.add(Dt);let b=p({color:"#323a52",roughness:.45}),C=p({color:"#b9c3da",roughness:.25,metalness:.85}),v=new An({color:"#12141b",roughness:.85}),M=m(new He(16,.06,1.16),v);M.position.y=-.05;for(let Dt of[-1,1])m(new Mn(16,.16,.09,2,.02),C).position.set(0,-.06,Dt*.635),m(new He(16,.5,.03),b).position.set(0,-.36,Dt*.6),m(new Mn(.16,1.15,.14,3,.03),b).position.set(s,.42,Dt*.74);m(new Mn(.26,.2,1.66,3,.04),b).position.set(s,1.03,0);let g=m(new He(.03,.012,1.1),new je);g.castShadow=!1,g.position.set(s,.925,0);let w=new Ee(new He(.035,.012,1.12),p({color:"#272c3b",roughness:.6}),60);w.receiveShadow=!0,i.scene.add(w);let S=new ue(new $e(1.1,.92).rotateY(Math.PI/2),new me({transparent:!0,depthWrite:!1,side:Ue,blending:Ye,uniforms:{t:{value:0},c:{value:new bt}},vertexShader:"varying vec2 q; void main(){ q = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",fragmentShader:`varying vec2 q; uniform float t; uniform vec3 c; void main(){ float s = .5 + .5 * sin(q.x * 120. + sin(q.y * 9. - t * 7.) * 2.); gl_FragColor = vec4(c, (.13 + .2 * s * s) * (.35 + .65 * q.y) + exp(-q.y * 26.) * .9);
#include <colorspace_fragment>
}`}));S.position.set(s,.46,0),i.scene.add(S);let y=p({color:"#8b95ae",roughness:.42,metalness:.3}),B=m(new Pe(.17,.24,.9,40),b),R=m(new mn(.17,32,24),y),P=m(new ji(.085,.72,8,24),y),U=m(new Pe(.11,.11,.24,32),b),F=m(new ji(.062,.74,8,24),y),K=m(new Pe(.055,.055,.2,24),b),Q=m(new Pe(.11,.16,.05,32),C),Y=m(new xi(.115,.008,10,48).rotateX(Math.PI/2),new je);B.position.set(o.x,.02,o.z),R.position.copy(o);let H=new Qe(1800),z=new Te(1300),L=new Ie,et=new oe,nt=new oe,k=new bt,j=dt(0,1,0),gt=r.clone(),$=dt(),tt=dt(),Et=dt(),pt=dt();i.scene.add(H.o,z.o),i.mats=[z.o.material];let G=Dt=>{let Ht=Array(n).fill(!0);return l&&Math.random()<.25&&(Ht[Math.random()*14|0]=!1),{x:Dt,y:0,z:0,vy:0,r:0,has:Ht,seen:Array(n).fill(0),done:!1,bad:!1,held:!1,out:!1}},Z=Array.from({length:t},(Dt,Ht)=>G((Ht-t/2)*e)),J=[],N=0,it=0,Bt=0,Ot=0,Ut=0,kt=0;l=!0;let Xt=(Dt,Ht,W)=>{pt.subVectors(W,Ht).normalize(),Dt.position.copy(Ht).add(W).multiplyScalar(.5),Dt.quaternion.setFromUnitVectors(j,pt)};i.step=Dt=>{N+=Dt,it-=Dt,Ut-=Dt;let Ht=Z.find(D=>D.bad&&!D.out),W=Ht&&!Ht.held&&Ht.x>1.35?0:it>0?2.2:.62;if(kt+=W*Dt,u.intensity=Math.max(0,Ut)*3,!Ht)$.copy(r);else if(Ht.held)$.copy(a),gt.z>-.9&&gt.y<.55&&$.set(gt.x,.8,gt.z-.1),gt.distanceTo(a)<.16&&(Ht.held=!1,Ht.out=!0,Ht.vy=0);else{let D=Math.hypot(gt.x-Ht.x,gt.z)<.16;$.set(Ht.x+W*.12,D?.09:.42,0),D&&gt.y<.13&&(Ht.held=!0)}gt.lerp($,ve(Dt,Ht&&!Ht.held?7:4.2)),Z.forEach((D,Yt)=>{D.held?(D.x=gt.x,D.y=gt.y-.085,D.z=gt.z):D.out?(D.vy-=7*Dt,D.y+=D.vy*Dt,D.r+=Dt*2.4):D.x+=W*Dt;for(let Ct=0;Ct<n;Ct++)!D.seen[Ct]&&D.x+Cn[Ct][1]>s?D.seen[Ct]=1:D.seen[Ct]>.02&&(D.seen[Ct]=Math.max(.02,D.seen[Ct]-Dt*.8));if(!D.done&&D.x>s+.7&&(D.done=!0,D.has.some(Ct=>!Ct)?(D.bad=!0,Ot++,Ut=2):Bt++),D.x>t/2*e+.4||D.y<-4){let Ct=Math.min(...Z.filter(ot=>ot!==D&&!ot.out&&!ot.held).map(ot=>ot.x));Z[Yt]=D=G(Ct-e)}L.position.set(D.x,D.y,D.z),L.rotation.set(-D.r,0,D.r*.4),L.scale.setScalar(1),L.updateMatrix(),et.copy(L.matrix);for(let Ct of[x,h,d])Ct.setMatrixAt(Yt,et);_.forEach(({at:Ct,m:ot})=>Ct.forEach((I,E)=>{let[,V,ht]=Cn[I],at=D.seen[I];L.position.set(V,.019,ht),L.rotation.set(0,0,0),L.scale.setScalar(D.has[I]?1:0),L.updateMatrix();let _t=Yt*Ct.length+E;ot.setMatrixAt(_t,nt.multiplyMatrices(et,L.matrix)),ot.setColorAt(_t,k.copy($t).lerp(CA,at>.02?at:0).multiplyScalar(1+(at>.02?at*2.2:0)))}));for(let Ct=0;Ct<14;Ct++){let ot=D.seen[Ct],I=!D.has[Ct]&&ot&&!D.out,[E,V,ht]=Cn[Ct];if(!I&&ot<.05)continue;let[at,_t,Mt]={cpu:[.2,.09,.2],mem:[.13,.06,.085],can:[.06,.14,.06],coil:[.065,.08,.065],fin:[.17,.15,.09]}[E],lt=I?1:ot*.9,ft=I?Bn:CA,st=D.x+V,Tt=D.y+.02,O=D.z+ht;for(let ut of I?[0,.004,_t,_t+.004]:[0,_t])for(let[xt,vt,yt,St]of[[-1,-1,1,-1],[1,-1,1,1],[1,1,-1,1],[-1,1,-1,-1]])H.put(st+xt*at,Tt+ut,O+vt*Mt,ft,lt),H.put(st+yt*at,Tt+ut,O+St*Mt,ft,lt);for(let[ut,xt]of[[-1,-1],[1,-1],[1,1],[-1,1]])H.put(st+ut*at,Tt,O+xt*Mt,ft,lt),H.put(st+ut*at,Tt+_t,O+xt*Mt,ft,lt);I&&z.put(st,Tt+_t/2,O,60,Bn,.25+.15*Math.sin(N*9))}});for(let D of[x,h,d])D.instanceMatrix.needsUpdate=!0;_.forEach(({m:D})=>{D.instanceMatrix.needsUpdate=!0,D.instanceColor.needsUpdate=!0});for(let D=0;D<60;D++)L.position.set((D-30)*.24+kt%.24,-.018,0),L.rotation.set(0,0,0),L.scale.setScalar(1),L.updateMatrix(),w.setMatrixAt(D,L.matrix);w.instanceMatrix.needsUpdate=!0,k.copy(Zt).lerp(Bn,le(Ut,0,1)),S.material.uniforms.c.value.copy(k),S.material.uniforms.t.value=N,g.material.color.copy(k).multiplyScalar(2.6),Y.material.color.copy(Ht?Bn:Zt).multiplyScalar(2.2),tt.copy(gt),tt.y+=.3,pt.subVectors(tt,o);let ee=Math.min(1.74,pt.length()),re=.88,fe=Math.sqrt(Math.max(0,re*re-ee*ee/4));pt.normalize(),Et.copy(j).addScaledVector(pt,-pt.y).normalize(),Et.multiplyScalar(fe).addScaledVector(pt,ee/2).add(o),Xt(P,o,Et),Xt(F,Et,tt),U.position.copy(Et),pt.subVectors(tt,o).setY(0).normalize(),U.quaternion.setFromUnitVectors(j,dt(-pt.z,0,pt.x)),K.position.set(gt.x,gt.y+.17,gt.z),Q.position.set(gt.x,gt.y+.045,gt.z),Y.position.set(gt.x,gt.y+.08,gt.z),H.done(),J=J.filter(D=>(D.t-=Dt,D.vy-=6*Dt,D.x+=D.vx*Dt,D.y+=D.vy*Dt,D.z+=D.vz*Dt,z.put(D.x,D.y,D.z,4.5,Bn,Math.min(1,D.t*3)),D.t>0)),z.done(),A(Dt),i.labels=Ut>0?[{v:dt(s+.1,1.3,0),text:"\uBE60\uC9C4 \uBD80\uD488 \uBC1C\uACAC",a:Math.min(1,Ut)}]:[]};let te=(Dt,Ht)=>{if(!Dt||!Dt.has[Ht])return;Dt.has[Ht]=!1;let[,W,ee]=Cn[Ht];for(let re=0;re<26;re++)J.push({x:Dt.x+W,y:.1,z:ee,vx:rt(.9,-.9),vy:rt(2.4,.8),vz:rt(.9,-.9),t:rt(.9,.3)})};return i.poke=(Dt,Ht)=>{let W=dt(),ee=null,re=.2;Z.forEach(fe=>{if(!(fe.x>s-.5))for(let D=0;D<14;D++){W.set(fe.x+Cn[D][1],.05,Cn[D][2]).project(i.cam);let Yt=Math.hypot((W.x-Dt)*i.cam.aspect,W.y-Ht);Yt<re&&fe.has[D]&&(re=Yt,ee=[fe,D])}}),ee&&te(...ee)},i.buttons=[["\uBD80\uD488 \uBE7C\uAE30",()=>{let Dt=Z.filter(Ht=>Ht.x<s-.5&&!Ht.out&&Ht.has.every(Boolean)).sort((Ht,W)=>W.x-Ht.x)[0];te(Dt,Math.random()*14|0)}],["\uBCA8\uD2B8 \uBE68\uB9AC \uB3CC\uB9AC\uAE30",()=>{it=5}]],i.note=()=>`\uAE30\uD310 ${Bt+Ot}\uAC1C\uB97C \uAE30\uC900 \uBAA8\uC591\uACFC \uBE44\uAD50\uD574 \uBD88\uB7C9 ${Ot}\uAC1C\uB97C \uACE8\uB77C\uB0C8\uC2B5\uB2C8\uB2E4`,i.hint="\uC544\uC9C1 \uAC80\uC0AC\uBC1B\uC9C0 \uC54A\uC740 \uAE30\uD310\uC758 \uBD80\uD488\uC744 \uB20C\uB7EC \uBE7C \uBCF4\uC138\uC694. \uB85C\uBD07 \uD314\uC774 \uCC3E\uC544\uC11C \uC9D1\uC5B4\uB0C5\uB2C8\uB2E4.",i};var Yn=new bt("#ffb04d"),BA=new bt("#ff6a24"),li=new bt("#8fb0ff"),I1=new bt("#8d97b5"),D1=new bt("#1a3fd6"),R1=dt(0,1,0),Ei=()=>Math.sqrt(-2*Math.log(1-Math.random()))*Math.cos(6.283*Math.random()),Ys=10,cc=7*Ys+(Ys+1)*2,hc=new Float32Array(Ys+1);hc[Ys]=1;var Xu=()=>[rt(1.6,-1.6),rt(6.2,5),rt(.6,-.6),rt(-.4,-1.2),rt(.5,-.5),rt(.4,-.4)],qu=(i,t)=>{let e=[t[0]*.6,t[1]*.35-.7,t[2],t[3],t[4]*2,t[5],1],n=0;for(let r=0;r<Ys;r++){let o=0;for(let a=0;a<7;a++)o+=i[n++]*e[a];hc[r]=Math.tanh(o)}let s=[0,0];for(let r=0;r<2;r++)for(let o=0;o<=Ys;o++)s[r]+=i[n++]*hc[o];return[.5+.5*Math.tanh(s[0]),Math.tanh(s[1])]},Zu=(i,[t,e],n)=>{let s=t*2.3;i[2]-=Math.sin(i[4])*s*n,i[3]+=(Math.cos(i[4])*s-1)*n,i[5]=(i[5]+e*s*1.6*n)*(1-.25*n),i[0]+=i[2]*n,i[1]+=i[3]*n,i[4]+=i[5]*n},ju=i=>Math.abs(i[0])<.4&&Math.abs(i[2])<.45&&i[3]>-.6&&Math.abs(i[4])<.22&&Math.abs(i[5])<.8,$u=i=>Math.abs(i[0])>5||i[1]>8||Math.abs(i[4])>2.5,P1=(i,t)=>{let e=[...t],n=0;for(;n<270&&(Zu(e,qu(i,e),1/30),!(e[1]<=0));n++)if($u(e))return-30-Math.abs(e[0])*2-e[1]+n*.02;return n>=270?-14-e[1]*2-Math.abs(e[0]):-(Math.abs(e[0])*3+Math.abs(e[2])*2+Math.max(0,-e[3]-.3)*4+Math.abs(e[4])*5+Math.abs(e[5]))+(ju(e)?6:0)-n*.012},tf=()=>{let i=Ge(36),t=4,e=16,n=2.35,s=[0,13,24,32,46];i.bloom=[.5,.55,.75],wn(i);let r=Sn(i,14.6,.75,.3,.07,.5);i.prep=pt=>{i.scene.environment=Ai(pt),i.scene.environmentIntensity=.6},i.scene.fog=new Ki("#0c0c0e",13,27);let o=new ze("#f3f6ff",3),a=new ze("#3b6bff",1),A=new Pn("#ff8a3c",0,9,1.5);o.position.set(4,9,5),o.castShadow=!0,o.shadow.mapSize.set(1024,1024),Object.assign(o.shadow.camera,{left:-7,right:7,top:7,bottom:-7,near:1,far:22}),o.shadow.bias=-.001,a.position.set(-6,3,-5),i.scene.add(o,a,A);let l=1.35,c=(pt,G,Z,J,N,it=24)=>Wn(new Pe(pt,G,Z,it).translate(0,J,0),N),f=[c(.1,.1,.82,.66,"#eef1f8"),c(.101,.101,.12,1.12,"#14171f"),c(.045,.1,.16,1.26,"#eef1f8"),c(.101,.101,.03,.5,"#2f62ff"),c(.045,.075,.1,.2,"#2b2f3a")];for(let pt=0;pt<4;pt++){let G=pt*Math.PI/2+.785,Z=new Pe(.012,.018,.36,8).rotateZ(.62).translate(.19,.13,0).rotateY(G),J=new Pe(.035,.035,.015,12).translate(.295,0,0).rotateY(G),N=new He(.09,.1,.012).translate(.14,1.1,0).rotateY(G);f.push(Wn(Z,"#1b1f2b"),Wn(J,"#1b1f2b"),Wn(N,"#9aa3ba"))}let u=new Ee(Oi(f),new An({vertexColors:!0,roughness:.28,metalness:.45}),e),p=new Ee(new Pe(.62,.68,.07,48).translate(0,-.045,0),new An({roughness:.5,metalness:.5}),e),m=new ue(new $e(60,60).rotateX(-Math.PI/2).translate(0,-.08,0),new An({color:"#0a0e1c",roughness:.95,metalness:0,envMapIntensity:0})),x=new Ee(new wr(.085,1,20,6,!0).rotateX(Math.PI).translate(0,-.5,0),new me({transparent:!0,depthWrite:!1,side:Ue,blending:Ye,vertexShader:"varying float h; void main(){ h = -position.y; gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.); }",fragmentShader:`varying float h; void main(){ gl_FragColor = vec4(mix(vec3(1.6,1.9,2.6), vec3(2.2,.7,.15), smoothstep(0.,.55,h)) * pow(1. - h, 1.4), 1.);
#include <colorspace_fragment>
}`}),e);for(let pt of[u,p,x])pt.frustumCulled=!1;u.castShadow=u.receiveShadow=p.receiveShadow=m.receiveShadow=!0;let h=new Te(5200),d=new Qe(3200);i.scene.add(m,p,u,x,h.o,d.o),i.mats=[h.o.material];let _=new Ie,b=new bt,C=dt(),v=dt(),M=pt=>[(pt%t-1.5)*n,((pt/t|0)-1.5)*n],g=Array.from({length:e},(pt,G)=>({i:G,turn:rt(6.283)})),w,S,y,B,R,P,U,F,K,Q,Y,H,z,L=[],et=0,nt=0,k=()=>{w=new Float32Array(cc),S=new Float32Array(cc).fill(.8),y=0,L=[],B=[],R=null,P=0,K=[],Q=[],Y=[],gt()},j=(pt=1)=>w.map((G,Z)=>G+S[Z]*Ei()*pt),gt=()=>{z=y,F=0,H=0,U=0,g.forEach(pt=>{pt.w=j(y?.45:1),pt.s=Xu(),pt.end=0,pt.a=[0,0],pt.wait=rt(.9),pt.life=0})},$=pt=>{let G=performance.now();for(;y<pt&&performance.now()-G<5;){R||(R=Array.from({length:6},Xu));let Z=j(),J=0;for(let it of R)J+=P1(Z,it);if(B.push([J,Z]),B.length<120)continue;let N=B.sort((it,Bt)=>Bt[0]-it[0]).slice(0,16);for(let it=0;it<cc;it++){let Bt=0,Ot=0;N.forEach(Ut=>{Bt+=Ut[1][it]/16}),N.forEach(Ut=>{Ot+=(Ut[1][it]-Bt)**2/16}),w[it]+=(Bt-w[it])*.9,S[it]=Math.max(.04,S[it]*.3+Math.sqrt(Ot)*.7+.01)}y++,B=[],R=null}},tt=pt=>{let[G,Z]=M(pt.i),J=pt.s;return dt(G+J[0]*Math.cos(pt.turn),Math.max(0,J[1]),Z+J[0]*Math.sin(pt.turn))},Et=pt=>{let G=tt(pt);G.y+=.2,pt.end=-1,A.position.copy(G).y+=.5,A.intensity=40,nt=.07,Y.push({p:G,t:0});for(let Z=0;Z<130;Z++){let J=rt(6.283),N=rt(1.5,-.3),it=rt(3.6,.3);K.push({p:G.clone(),v:dt(Math.cos(J)*Math.cos(N)*it,Math.sin(N)*it+.8,Math.sin(J)*Math.cos(N)*it),t:rt(1.3,.3)})}for(let Z=0;Z<14;Z++)Q.push({p:G.clone().add(dt(rt(.3,-.3),rt(.3),rt(.3,-.3))),v:dt(rt(.3,-.3),rt(.7,.2),rt(.3,-.3)),t:rt(1.5,.7),c:BA,s:80})};return k(),i.step=pt=>{et+=pt,A.intensity*=Math.exp(-pt*5),nt*=Math.exp(-pt*5);let G=s.find(J=>J>z)??z;$(G);let Z=0;g.forEach(J=>{let N=J.s;if(J.wait-=pt,J.end)J.end>0&&(N[4]*=Math.exp(-pt*6),J.a=[0,0]);else if(Z++,J.wait<0){let te=pt*1.35;for(J.life+=te;te>0&&!J.end;){let Dt=Math.min(te,.016666666666666666);te-=Dt,J.a=qu(J.w,N),Zu(N,J.a,Dt),N[1]<=0?ju(N)?(J.end=1,F++,N[1]=0,Y.push({p:tt(J),t:0,ok:!0})):Et(J):($u(N)||J.life>9)&&Et(J)}}let it=tt(J),Bt=J.end>=0;C.set(-Math.sin(N[4])*Math.cos(J.turn),Math.cos(N[4]),-Math.sin(N[4])*Math.sin(J.turn)),_.position.copy(it),_.quaternion.setFromUnitVectors(R1,C),_.scale.setScalar(Bt?1:0),_.updateMatrix(),u.setMatrixAt(J.i,_.matrix);let Ot=Bt&&!J.end?J.wait<0?J.a[0]:.5:0;if(_.position.addScaledVector(C,.16),_.scale.set(1,Ot?.25+Ot*rt(1,.8):0,1),_.updateMatrix(),x.setMatrixAt(J.i,_.matrix),Ot&&(v.copy(it).addScaledVector(C,.1),h.put(v.x,v.y,v.z,16+Ot*22,Yn,.5),it.y<1.1&&Math.random()<pt*40)){let te=rt(6.283);Q.push({p:dt(it.x,.05,it.z),v:dt(Math.cos(te)*1.2,.12,Math.sin(te)*1.2),t:rt(.8,.4),c:I1,s:34})}let[Ut,kt]=M(J.i);_.position.set(Ut,0,kt),_.quaternion.identity(),_.scale.setScalar(1),_.updateMatrix(),p.setMatrixAt(J.i,_.matrix),p.setColorAt(J.i,b.set(J.end>0?"#2f55d8":J.end<0?"#3a1a12":"#262d42"));let Xt=J.end>0?$t:J.end<0?BA:Zt;for(let te=0;te<40;te++){let Dt=te/40*6.283,Ht=Dt+.157;for(let W of[.4,.58])d.put(Ut+Math.cos(Dt)*W,-.005,kt+Math.sin(Dt)*W,Xt,J.end?.9:.5),d.put(Ut+Math.cos(Ht)*W,-.005,kt+Math.sin(Ht)*W,Xt,J.end?.9:.5)}});for(let J of[u,p,x])J.instanceMatrix.needsUpdate=!0;p.instanceColor.needsUpdate=!0,Y=Y.filter(J=>{J.t+=pt;let N=J.t/(J.ok?.9:.6),it=.3+N*(J.ok?.9:1.7),Bt=1-N;if(Bt<=0)return!1;for(let Ot=0;Ot<48;Ot++)for(let Ut of[0,.03]){let kt=Ot/48*6.283,Xt=kt+.131;d.put(J.p.x+Math.cos(kt)*(it+Ut),.02,J.p.z+Math.sin(kt)*(it+Ut),J.ok?li:Yn,Bt),d.put(J.p.x+Math.cos(Xt)*(it+Ut),.02,J.p.z+Math.sin(Xt)*(it+Ut),J.ok?li:Yn,Bt)}return J.ok||(h.put(J.p.x,J.p.y,J.p.z,150*(1-N*.4),Yn,Bt*.4),h.put(J.p.x,J.p.y,J.p.z,55,$t,Bt*.8)),!0}),K=K.filter(J=>(J.t-=pt,J.v.y-=4*pt,J.p.addScaledVector(J.v,pt),J.p.y<0&&(J.p.y=0,J.v.multiplyScalar(.5),J.v.y*=-.6),h.put(J.p.x,J.p.y,J.p.z,5,J.t>.7?$t:J.t>.4?Yn:BA,Math.min(1,J.t*2)),J.t>0)).slice(-2600),Q=Q.filter(J=>(J.t-=pt,J.p.addScaledVector(J.v,pt),J.v.multiplyScalar(Math.exp(-pt*1.5)),h.put(J.p.x,J.p.y,J.p.z,J.s*(1.7-J.t*.5),J.c,.09*Math.min(1,J.t*2)),J.t>0)),h.done(),d.done(),Z||(H+=pt,H>1.3&&y>=G&&(L.push(`${z+1}\uC138\uB300 ${F}\uB300`),L=L.slice(-3),gt())),r(pt),i.cam.position.add(dt(rt(nt,-nt),rt(nt,-nt),0)),i.labels=[]},i.poke=(pt,G)=>{let Z=null,J=.25;g.forEach(N=>{if(N.end)return;v.copy(tt(N)),v.y+=.6,v.project(i.cam);let it=Math.hypot((v.x-pt)*i.cam.aspect,v.y-G);it<J&&(J=it,Z=N)}),Z&&(Z.s[2]+=rt()<.5?.9:-.9,Z.s[5]+=rt(1.6,-1.6))},i.buttons=[["\uB3CC\uD48D \uC77C\uC73C\uD0A4\uAE30",()=>{let pt=rt()<.5?1:-1;g.forEach(G=>{G.end||(G.s[2]+=pt*rt(1.1,.5),G.s[5]+=rt(1.2,-1.2))});for(let G=0;G<160;G++)K.push({p:dt(rt(6,-6),rt(6),rt(6,-6)),v:dt(pt*6,1.5,0),t:.6})}],["\uCC98\uC74C\uBD80\uD130 \uBC30\uC6B0\uAE30",k]],i.note=()=>`${z+1}\uC138\uB300: \uB85C\uCF13 ${e}\uB300 \uAC00\uC6B4\uB370 ${F}\uB300\uAC00 \uCC29\uB959\uD588\uC2B5\uB2C8\uB2E4${L.length?` (\uC55E\uC11C ${L.join(", ")})`:""}`,i.hint="\uCC98\uC74C\uC5D4 \uBAA8\uB450 \uCD94\uB77D\uD569\uB2C8\uB2E4. \uC798\uD55C \uB85C\uCF13\uC758 \uC2E0\uACBD\uB9DD\uB9CC \uB0A8\uAE30\uBA70 \uC2A4\uC2A4\uB85C \uBC30\uC6C1\uB2C8\uB2E4. \uB85C\uCF13\uC744 \uB204\uB974\uBA74 \uBC00\uB9BD\uB2C8\uB2E4.",i},ef=()=>{let i=Ge(38),t=1300;i.bloom=[.38,.45,.3],wn(i);let e=Sn(i,6.6,1.25,.06,.05,0),n=new Te(t*2+3400),s=new Qe(300);i.scene.add(n.o,s.o),i.mats=[n.o.material];let r=(w,S)=>{let y=document.createElement("canvas"),B=420,R=150;y.width=B,y.height=R;let P=y.getContext("2d");P.font="900 150px Pretendard, sans-serif",P.textAlign="center",P.textBaseline="middle",P.fillText(w,B/2,R/2+8,B-10);let U=P.getImageData(0,0,B,R).data,F=[];for(let K=0;K<B*R;K++)U[K*4+3]>128&&F.push(K);return Array.from({length:t},(K,Q)=>{let Y=F[Math.floor((Q+Math.random())/t*F.length)];return dt((Y%B/B-.5)*S,1.75-((Y/B|0)/R-.5)*S*R/B,rt(.09,-.09))})},o=Vs(EA),a=()=>{let w=[];for(let y=0;y<36e3;y++)if(o[y>>3]>>(y&7)&1){let B=1-2*(y+.5)/36e3,R=Math.sqrt(1-B*B),P=y*2.399963;w.push(dt(Math.cos(P)*R,B,Math.sin(P)*R))}let S=t*.72|0;return Array.from({length:t},(y,B)=>{let R;if(B<S)R=w[Math.floor((B+Math.random())/S*w.length)].clone();else{let P=(B-S)/(t-S),U=P*3%1*6.283,F=P*3|0;R=[dt(Math.cos(U),0,Math.sin(U)),dt(Math.cos(U),Math.sin(U),0),dt(0,Math.cos(U),Math.sin(U))][F]}return R.multiplyScalar(1.3).add(dt(0,1.55,0))})},A=()=>Array.from({length:t},(w,S)=>{let y=S*2.399963,B=Math.sqrt((S+.5)/t),R=16*Math.sin(y)**3,P=13*Math.cos(y)-5*Math.cos(2*y)-2*Math.cos(3*y)-Math.cos(4*y),U=Math.sqrt(1-B*B)*(S%2?1:-1);return dt(R*B*.085,1.55+P*B*.085,U*.5)}),l=()=>Array.from({length:t},(w,S)=>{let y=S/t*6.283*2,B=2+Math.cos(1.5*y),R=S*2.4;return dt(Math.cos(y)*B*.5+Math.cos(R)*.13,1.5+Math.sin(y)*B*.42+Math.sin(R)*.13,Math.sin(1.5*y)*.55)}),f=[["MJU",()=>r("MJU",4.2),Zt,$t],["\uC9C0\uAD6C",a,Zt,li,.35],["\uACE0\uB798",()=>Array.from({length:t},(w,S)=>{let y=t*.74|0;if(S<y){let K=(S+.5)/y,Q=S*2.399963,Y=Math.sin(Math.PI*K**.62)**.75*.52*(1-K*.35)+.03;return dt(-1.6+K*2.9,1.45+Math.sin(Q)*Y*.8+(K-.5)**2*.9*(K>.5?1:.1),Math.cos(Q)*Y)}let B=S-y,R=t-y;if(B<R*.55){let K=B%2?1:-1,Q=Math.random(),Y=Math.random();return dt(1.25+Q*.55+Y*.25,1.72+Q*.32,K*Q*.85*(1-Y*.25))}let P=B%2?1:-1,U=Math.random(),F=Math.random();return dt(-.75+U*.5+F*.32*(1-U),1.2-U*.35,P*(.4+U*.75))}),Zt,li],["\uD558\uD2B8",A,new bt("#ff4d7a"),new bt("#ffc0d0"),.5],["\uB9E4\uB4ED",l,Zt,Yn,.35]],u=Array.from({length:t},(w,S)=>({p:dt((S%50-24.5)*.1,.02,((S/50|0)-13)*.1),v:dt(),goal:dt(),c:Zt.clone(),cc:Zt.clone(),wait:0})),p=Array.from({length:620},()=>{let w=rt(13,-13),S=(.25+.9*Math.abs(Math.sin(w*2.3)*Math.sin(w*.9+1)))*rt(1);return[w,S*.8,rt()<.25?Yn:D1,rt(.75,.15)]}),m=-1,x=0,h=0,d=0,_=[],b=0,C=0,v=dt(),M=()=>{m=(m+1)%f.length;let[,w,S,y,B=0]=f[m],R=w().sort((P,U)=>P.x+P.y*.2-U.x-U.y*.2);d=B,C=0,h=0,[...u].sort((P,U)=>P.p.x+P.p.y*.2-U.p.x-U.p.y*.2).forEach((P,U)=>{P.goal.copy(R[U]),P.cc.copy(S).lerp(y,le((R[U].y-.5)/2,0,1)),P.wait=P.goal.length()*.22+rt(.35)})},g=w=>{let S=[Yn,$t,li][Math.random()*3|0];for(let y=0;y<260;y++){let B=rt(1,-1),R=Math.sqrt(1-B*B),P=rt(6.283),U=rt(2.3,1.7);_.push({p:w.clone(),v:dt(Math.cos(P)*R*U,B*U,Math.sin(P)*R*U),t:rt(1.5,.8),c:S})}u.forEach(y=>{v.copy(y.p).sub(w);let B=v.length();B<1.5&&(y.v.addScaledVector(v,(1.5-B)*5/(B+.1)),y.wait=.25)}),h=Math.max(0,h-1.5)};return i.step=w=>{x+=w,m<0&&M(),C+=w*d*le(h,0,1);let S=Math.cos(C),y=Math.sin(C);b=0,h+=w,h>8.5&&M(),u.forEach((B,R)=>{if(B.wait-=w,v.set(B.goal.x*S+B.goal.z*y,B.goal.y+Math.sin(x*.9+B.goal.x)*.03,B.goal.z*S-B.goal.x*y).sub(B.p),v.length()<.3&&b++,B.wait<0){v.multiplyScalar(9).addScaledVector(B.v,-5.4);let Q=v.length();Q>7&&v.multiplyScalar(7/Q)}else v.copy(B.v).multiplyScalar(-1.5);B.v.addScaledVector(v,w),B.p.addScaledVector(B.v,w),B.p.y<.02&&(B.p.y=.02,B.v.y=0),B.c.lerp(B.cc,ve(w,1.8));let U=Math.min(1,B.v.length()*.35),F=.8+.2*Math.sin(x*5+R);n.put(B.p.x,B.p.y,B.p.z,4.6,U>.6?$t:B.c,F);let K=Math.sin(B.p.y*9+x*2.4+B.p.x*3)*.035*(1+B.p.y);n.put(B.p.x+K,-B.p.y-.06,B.p.z,9,B.c,.17/(1+B.p.y*.35))}),p.forEach(([B,R,P,U],F)=>{n.put(B,R,-7,3,P,U),n.put(B+Math.sin(x*2+F)*.03,-R-.05,-7,4,P,U*.28)});for(let B of[0,.012])s.put(-16,B,-7,Zt,.5),s.put(16,B,-7,Zt,.5);_=_.filter(B=>{B.t-=w,B.v.multiplyScalar(Math.exp(-w*1.7)),B.v.y-=.5*w,B.p.addScaledVector(B.v,w);let R=Math.min(1,B.t);return n.put(B.p.x,B.p.y,B.p.z,5,B.c,R),n.put(B.p.x,-B.p.y,B.p.z,5,B.c,R*.15),B.t>0}).slice(-700),n.done(),s.done(),e(w),i.cam.position.y=Math.max(.25,i.cam.position.y)},i.poke=(w,S)=>{v.set(w,S,.5).unproject(i.cam).sub(i.cam.position).normalize();let y=-i.cam.position.dot(v)/1,B=i.cam.position.clone().addScaledVector(v,y);B.y=Math.max(.4,B.y),g(B)},i.buttons=[["\uB2E4\uC74C \uADF8\uB9BC",()=>M()],["\uBD88\uAF43 \uC3D8\uC544 \uC62C\uB9AC\uAE30",()=>{for(let w=0;w<3;w++)g(dt(rt(1.8,-1.8),rt(2.6,1),rt(.6,-.6)))}]],i.note=()=>`${f[Math.max(0,m)][0]} \uBAA8\uC591: \uB4DC\uB860 ${t.toLocaleString("ko")}\uB300 \uC911 ${b.toLocaleString("ko")}\uB300\uAC00 \uC81C\uC790\uB9AC\uC5D0 \uC788\uC2B5\uB2C8\uB2E4`,i.hint="\uD654\uBA74\uC744 \uB204\uB974\uBA74 \uD3ED\uC8FD\uC774 \uD130\uC838 \uB4DC\uB860\uC774 \uD769\uC5B4\uC84C\uB2E4\uAC00 \uB2E4\uC2DC \uBAA8\uC785\uB2C8\uB2E4.",i},U1=`varying vec2 q; uniform mat4 pi, cw; uniform float t, feed; 
float h1(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float h3(vec3 p){ p = fract(p * .3183099 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float ns(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h1(i), h1(i + vec2(1,0)), f.x), mix(h1(i + vec2(0,1)), h1(i + 1.), f.x), f.y); }
float fb(vec2 p){ return ns(p) * .5 + ns(p * 2.1 + 7.) * .28 + ns(p * 4.3 + 3.) * .15 + ns(p * 8.7) * .07; }
vec3 sky(vec3 d){ vec3 c = vec3(0.); for (int k = 0; k < 2; k++) { float s = k == 0 ? 42. : 85.; vec3 g = d * s, i = floor(g); float r = h3(i + float(k) * 31.); vec3 o = fract(g) - .5; float e = dot(o, o); if (r > .94) c += mix(vec3(.6,.75,1.), vec3(1.,.85,.7), h3(i + 9.)) * smoothstep(.05, 0., e) * (r - .94) * 26.; } float b = exp(-pow(dot(d, normalize(vec3(.3,.8,.35))) * 3., 2.)); return c + vec3(.05,.09,.26) * b * fb(d.xy * 4. + d.z * 3.) * 1.1; }
vec4 disk(vec3 p, vec3 d){ float R = length(p.xz); if (R < 2.5 || R > 9.5) return vec4(0.); float w = 2.6 * pow(R, -1.5), a = 0.; for (int k = 0; k < 2; k++) { float f = fract(t / 14. + float(k) * .5), m = 1. - abs(f * 2. - 1.), an = w * f * 14. * 1.6 + float(k) * 2.; vec2 u = mat2(cos(an), sin(an), -sin(an), cos(an)) * p.xz; float A = atan(u.y, u.x); a += m * fb(vec2(R * 3.4, 0.) + vec2(cos(A), sin(A)) * 2.2); }
  float band = .55 + .45 * sin(R * 9. + a * 5.); float dens = pow(a, 1.7) * 2.4 * mix(.7, 1.3, band) * smoothstep(2.5, 3.1, R) * smoothstep(9.5, 5., R);
  float v = sqrt(.5 / (R - 1.)); vec3 vel = normalize(vec3(-p.z, 0., p.x)) * v; float del = sqrt(1. - v * v) / (1. + dot(vel, d)) * sqrt(1. - 1.5 / R * .7);
  float heat = clamp(pow(3. / R, .9) * del, 0., 2.); vec3 c = mix(vec3(.75,.13,.02), vec3(1.,.5,.14), smoothstep(.2, .7, heat)); c = mix(c, vec3(1.,.9,.78), smoothstep(.7, 1.15, heat)); c = mix(c, vec3(.75,.86,1.25), smoothstep(1.15, 1.6, heat)); return vec4(c * dens * pow(del, 2.4) * (1.2 + feed * 2.2 * exp(-(R - 2.5) * .5)), clamp(dens * .85, 0., .95)); }
void main(){ vec4 e = pi * vec4(q, 1., 1.); vec3 d = normalize((cw * vec4(e.xyz / e.w, 0.)).xyz), p = cw[3].xyz; vec3 L = cross(p, d); float h2 = dot(L, L), a = 1., near = 99.; vec3 c = vec3(0.); bool in1 = false;
  for (int i = 0; i < 160; i++) { float r = length(p); near = min(near, r); if (r < 1.02) { in1 = true; break; } if (r > 17. && dot(p, d) > 0.) break; float s = clamp(r < 4. ? r * .055 : r * .1, .04, 1.2); if (abs(p.y) < 1. && r < 10.) s = min(s, max(.07, abs(p.y) * .6 + .06)); d += -1.5 * h2 * p / (r * r * r * r * r) * s; vec3 n = p + d * s; if (n.y * p.y < 0.) { vec4 k = disk(mix(p, n, p.y / (p.y - n.y)), normalize(d)); c += a * k.rgb; a *= 1. - k.a; if (a < .03) break; } p = n; }
  if (!in1) c += a * sky(normalize(d)); c += vec3(1.,.72,.42) * exp(-pow((near - 1.5) * 9., 2.)) * .22 * a; c = 1.5 * (1. - exp(-c * .85)); gl_FragColor = vec4(c, 1.);
#include <colorspace_fragment>
}`,nf=()=>{let i=Ge(44),t={pi:{value:i.cam.projectionMatrixInverse},cw:{value:i.cam.matrixWorld},t:{value:0},feed:{value:0}};i.bloom=[.16,.35,.8],i.px=42e4,wn(i);let e=Sn(i,14,0,.14,.035,.3),n=new ue(new $e(2,2),new me({uniforms:t,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 q; void main(){ q = position.xy; gl_Position = vec4(position.xy, 1., 1.); }",fragmentShader:U1})),s=new Te(2600),r=new es,o=new un(dt(0,1,0),0);n.frustumCulled=!1,n.renderOrder=-1,i.scene.add(n,s.o),i.mats=[s.o.material];let a=[],A=0,l=0,c=0,f=!1,u=0,p=dt(),m=dt(),x=h=>{c=0;let d=le(h.length(),6,10);h.setLength(d);let _=dt(-h.z,0,h.x).normalize().multiplyScalar(Math.sqrt(.5/d)*.62),b=[li,Yn,$t][Math.random()*3|0];for(let C=0;C<420;C++){let v=dt(Ei(),Ei(),Ei()).multiplyScalar(.16);a.push({p:h.clone().add(v),v:_.clone().addScaledVector(v,.1),c:b,s:rt(7,3)})}a=a.slice(-2500),l++};return i.step=h=>{if(A+=h,c+=h,t.t.value=A,t.feed.value*=Math.exp(-h*.9),c>11||l===0&&A>1.5){let d=rt(6.283);x(dt(Math.cos(d)*9,1.2,Math.sin(d)*9))}if(u+=((f?.85:0)-u)*ve(h,2),e(h),u>.002){let d=i.cam.position.length(),_=Math.atan2(i.cam.position.x,i.cam.position.z),b=Math.min(1.35,Math.asin(i.cam.position.y/d)+u);i.cam.position.set(Math.sin(_)*Math.cos(b)*d,Math.sin(b)*d,Math.cos(_)*Math.cos(b)*d),i.cam.lookAt(0,0,0)}i.cam.updateMatrixWorld(),m.copy(i.cam.position),a=a.filter(d=>{for(let g=0;g<3;g++){let w=h*1.7,S=d.p.length();d.v.addScaledVector(d.p,-.5/(S*Math.max(.05,S-1)**2)*w).multiplyScalar(1-.045*w),d.p.addScaledVector(d.v,w)}let _=d.p.length();if(_<1.5||_>30)return t.feed.value=Math.min(2.2,t.feed.value+.009),!1;p.copy(d.p).sub(m);let b=p.length(),C=-m.dot(p)/b,v=Math.sqrt(Math.max(0,m.lengthSq()-C*C));if(C<b&&v<2.6)return!0;let M=le((5-_)/3,0,1);return s.put(d.p.x,d.p.y,d.p.z,d.s,M>.6?$t:d.c,.75),!0}),s.done(),i.labels=[]},i.poke=(h,d)=>{r.setFromCamera(new Ft(h,d),i.cam);let _=dt();(!r.ray.intersectPlane(o,_)||_.length()>14)&&_.copy(r.ray.direction).multiplyScalar(i.cam.position.length()).add(i.cam.position),_.length()<1&&_.set(8,0,0),x(_)},i.buttons=[["\uBCC4 \uB358\uC838 \uB123\uAE30",()=>{let h=rt(6.283);x(dt(Math.cos(h)*8,rt(2,-2),Math.sin(h)*8))}],["\uC704\uC5D0\uC11C \uBCF4\uAE30",()=>{f=!f}]],i.on=h=>h===1?f:null,i.note=()=>`\uBCC4 ${l}\uAC1C\uB97C \uB358\uC838 \uB123\uC5C8\uC2B5\uB2C8\uB2E4. \uB4A4\uCABD \uC6D0\uBC18\uC758 \uBE5B\uC774 \uD718\uC5B4 \uC704\uB85C \uB118\uC5B4\uC640 \uBCF4\uC785\uB2C8\uB2E4`,i.hint="\uBE5B\uC774 \uD718\uB294 \uAE38\uC744 \uC810\uB9C8\uB2E4 \uACC4\uC0B0\uD574 \uADF8\uB9BD\uB2C8\uB2E4. \uB204\uB974\uBA74 \uADF8 \uC790\uB9AC\uC5D0\uC11C \uBCC4\uC774 \uBE68\uB824 \uB4ED\uB2C8\uB2E4.",i},sf=()=>{let i=Ge(40),t=9e3,e=t*2,n=new Float32Array(e*3),s=new Float32Array(e*3),r=.02;i.bloom=[.32,.5,.6],wn(i);let o=Sn(i,5.4,0,.5,.06),a=new Te(e),A=new Te(900);i.scene.add(a.o,A.o),i.mats=[a.o.material,A.o.material],i.dot=1;let l,c,f=1,u=0,p=null,m=0,x=0,h=Array.from({length:500},()=>[dt(Ei(),Ei(),Ei()).setLength(40),rt(.6,.1)]),d=()=>{c=0,f=1,m=0,u++,p=null;let b=rt(1.15,.75),C=.62;l=[{m:1,p:dt(-1.7,-b/2,0),v:dt(C,0,.1)},{m:.85,p:dt(1.7,b/2,.2),v:dt(-C,0,-.1)}],l.forEach((v,M)=>{let g=new Ne().setFromEuler(new kn(M?rt(1.2,.6):rt(.4,-.2),0,M?rt(.7,-.7):rt(.3,-.3))),w=dt(),S=dt(),y=1,B=new bt;for(let R=0;R<t;R++){let P=R<t*.16,U=P?Math.abs(Ei())*.13+.03:.16+Math.sqrt(Math.random())*1.05,F=rt(6.283),K=P?0:Math.exp(-(Math.sin(F-U*4.5)**2)*3),Q=Math.sqrt(v.m*U*U/(U*U+r)**1.5);w.set(Math.cos(F)*U,Ei()*(P?U*.5:.018),Math.sin(F)*U).applyQuaternion(g).add(v.p),S.set(-Math.sin(F)*Q*y,0,Math.cos(F)*Q*y).applyQuaternion(g).add(v.v);let Y=(M*t+R)*3;n[Y]=w.x,n[Y+1]=w.y,n[Y+2]=w.z,s[Y]=S.x,s[Y+1]=S.y,s[Y+2]=S.z,B.copy(M?Yn:Zt).lerp(M?BA:li,Math.random()*.7).lerp($t,P?.65:K*.35),a.put(w.x,w.y,w.z,P?3.4:rt(3.6,2)+(Math.random()<.015?4:0),B,P?.16:.24+K*.42)}}),a.done()},_=b=>{let C=p?[...l,p]:l,v=b/2,M=C.length,g=new Float32Array(M*4),[w,S]=l;w.p.addScaledVector(w.v,v),S.p.addScaledVector(S.v,v);let y=S.p.x-w.p.x,B=S.p.y-w.p.y,R=S.p.z-w.p.z,P=y*y+B*B+R*R,U=b/(P+.05)**1.5;w.v.x+=y*U*S.m,w.v.y+=B*U*S.m,w.v.z+=R*U*S.m,S.v.x-=y*U*w.m,S.v.y-=B*U*w.m,S.v.z-=R*U*w.m;let F=.34*Math.exp(-P*1.1)*b,K=(S.v.x-w.v.x)*F,Q=(S.v.y-w.v.y)*F,Y=(S.v.z-w.v.z)*F;w.v.x+=K/2,w.v.y+=Q/2,w.v.z+=Y/2,S.v.x-=K/2,S.v.y-=Q/2,S.v.z-=Y/2,C.forEach((H,z)=>{g[z*4]=H.p.x,g[z*4+1]=H.p.y,g[z*4+2]=H.p.z,g[z*4+3]=H.m*b});for(let H=0;H<e*3;H+=3){let z=n[H]+s[H]*v,L=n[H+1]+s[H+1]*v,et=n[H+2]+s[H+2]*v;for(let nt=0;nt<M*4;nt+=4){let k=g[nt]-z,j=g[nt+1]-L,gt=g[nt+2]-et,$=k*k+j*j+gt*gt+r,tt=g[nt+3]/($*Math.sqrt($));s[H]+=k*tt,s[H+1]+=j*tt,s[H+2]+=gt*tt}n[H]=z+s[H]*v,n[H+1]=L+s[H+1]*v,n[H+2]=et+s[H+2]*v}w.p.addScaledVector(w.v,v),S.p.addScaledVector(S.v,v)};return d(),i.step=b=>{x+=b;let C=b*.85;for(;C>1e-4;){let v=Math.min(C,.02);C-=v,c+=v*f,c<=0&&f<0&&(f=1,c=0),_(v*f)}p&&(p.t-=b,A.put(p.p.x,p.p.y,p.p.z,60,li,.6*Math.min(1,p.t)),A.put(p.p.x,p.p.y,p.p.z,16,$t,1),p.t<0&&(p=null)),c>24&&d(),a.p.array.set(n),a.p.clearUpdateRanges(),a.p.needsUpdate=!0,l.forEach((v,M)=>{A.put(v.p.x,v.p.y,v.p.z,60,M?Yn:li,.14),A.put(v.p.x,v.p.y,v.p.z,13,$t,.7)}),h.forEach(([v,M])=>A.put(v.x,v.y,v.z,2.6,li,M)),A.done(),o(b),i.labels=[]},i.poke=(b,C)=>{let v=dt(b,C,.5).unproject(i.cam).sub(i.cam.position).normalize(),M=i.cam.position.clone().normalize(),g=-i.cam.position.dot(M)/v.dot(M);p={m:.55,p:i.cam.position.clone().addScaledVector(v,g),v:dt(),t:3}},i.buttons=[["\uC2DC\uAC04 \uB418\uB3CC\uB9AC\uAE30",()=>{f=-f,p=null}],["\uC0C8\uB85C \uBD80\uB52A\uCE58\uAE30",d]],i.on=b=>b===0?f<0:null,i.note=()=>{let b=l[0].p.distanceTo(l[1].p);return f<0?"\uC2DC\uAC04\uC744 \uAC70\uAFB8\uB85C \uB3CC\uB9AC\uB294 \uC911\uC785\uB2C8\uB2E4. \uD769\uC5B4\uC9C4 \uBCC4\uC774 \uC81C\uC790\uB9AC\uB85C \uB3CC\uC544\uAC11\uB2C8\uB2E4":c>2&&b<.45?"\uB450 \uC740\uD558\uC758 \uC911\uC2EC\uC774 \uD558\uB098\uB85C \uBB49\uCE58\uACE0 \uC788\uC2B5\uB2C8\uB2E4":`\uBCC4 ${e.toLocaleString("ko")}\uAC1C\uAC00 \uB450 \uC740\uD558 \uC911\uC2EC\uC758 \uC911\uB825\uC5D0 \uB04C\uB824\uB2E4\uB2D9\uB2C8\uB2E4`},i.hint="\uD654\uBA74\uC744 \uB204\uB974\uBA74 \uADF8 \uC790\uB9AC\uC5D0 \uBB34\uAC70\uC6B4 \uBCC4\uC774 \uB098\uD0C0\uB098 \uC740\uD558\uB97C \uB04C\uC5B4\uB2F9\uAE41\uB2C8\uB2E4.",i},rf=()=>{let i=Ge(40),t=new ue(new $e(2,2)),e=new $n,n=new wi(-1,1,1,-1,0,1),s="varying vec2 q; void main(){ q = uv; gl_Position = vec4(position.xy, 0., 1.); }";t.frustumCulled=!1,e.add(t),i.bloom=[.22,.5,.9],i.px=12e5;let r=(Q,Y)=>new me({uniforms:Object.fromEntries(Object.entries({s:null,...Y}).map(([H,z])=>[H,{value:z}])),depthTest:!1,depthWrite:!1,vertexShader:s,fragmentShader:`varying vec2 q; uniform sampler2D s; uniform vec2 e;
`+Q}),o=(Q=0,Y=0)=>new Ft(Q,Y),a={move:r("uniform sampler2D v; uniform float dt, fade; uniform vec2 asp; void main(){ vec2 p = q - dt * texture2D(v, q).xy / asp; gl_FragColor = texture2D(s, p) / (1. + fade * dt); }",{e:o(),v:null,dt:0,fade:0,asp:o(1,1)}),add:r("uniform vec2 at, asp; uniform float r; uniform vec4 c; uniform float ring; void main(){ vec2 p = (q - at) * asp; float g = exp(-dot(p, p) / r); gl_FragColor = texture2D(s, q) + (ring > 0. ? vec4(normalize(p + 1e-5) * ring * g, 0., 0.) : c * g); }",{e:o(),at:o(),asp:o(1,1),r:.01,c:new ge,ring:0}),curl:r("void main(){ float l = texture2D(s, q - vec2(e.x,0.)).y, r = texture2D(s, q + vec2(e.x,0.)).y, b = texture2D(s, q - vec2(0.,e.y)).x, t = texture2D(s, q + vec2(0.,e.y)).x; gl_FragColor = vec4(.5 * (r - l - t + b), 0., 0., 1.); }",{e:o()}),twist:r("uniform sampler2D w; uniform float dt; void main(){ float l = texture2D(w, q - vec2(e.x,0.)).x, r = texture2D(w, q + vec2(e.x,0.)).x, b = texture2D(w, q - vec2(0.,e.y)).x, t = texture2D(w, q + vec2(0.,e.y)).x, c = texture2D(w, q).x; vec2 f = vec2(abs(t) - abs(b), abs(l) - abs(r)); f = f / (length(f) + 1e-4) * c * 9.; gl_FragColor = vec4(clamp(texture2D(s, q).xy + f * dt, -6., 6.), 0., 1.); }",{e:o(),w:null,dt:0}),div:r("void main(){ vec2 c = texture2D(s, q).xy; float l = q.x < e.x ? -c.x : texture2D(s, q - vec2(e.x,0.)).x, r = q.x > 1. - e.x ? -c.x : texture2D(s, q + vec2(e.x,0.)).x, b = q.y < e.y ? -c.y : texture2D(s, q - vec2(0.,e.y)).y, t = q.y > 1. - e.y ? -c.y : texture2D(s, q + vec2(0.,e.y)).y; gl_FragColor = vec4(.5 * (r - l + t - b), 0., 0., 1.); }",{e:o()}),press:r("uniform sampler2D w; void main(){ gl_FragColor = vec4((texture2D(s, q - vec2(e.x,0.)).x + texture2D(s, q + vec2(e.x,0.)).x + texture2D(s, q - vec2(0.,e.y)).x + texture2D(s, q + vec2(0.,e.y)).x - texture2D(w, q).x) * .25, 0., 0., 1.); }",{e:o(),w:null}),fix:r("uniform sampler2D w; void main(){ gl_FragColor = vec4(texture2D(s, q).xy - .5 * vec2(texture2D(w, q + vec2(e.x,0.)).x - texture2D(w, q - vec2(e.x,0.)).x, texture2D(w, q + vec2(0.,e.y)).x - texture2D(w, q - vec2(0.,e.y)).x), 0., 1.); }",{e:o(),w:null})},A=r(`float m(vec2 p){ vec3 c = texture2D(s, p).rgb; return dot(c, vec3(.4)); } void main(){ vec3 c = max(texture2D(s, q).rgb, 0.); vec2 g = vec2(m(q + vec2(e.x,0.)) - m(q - vec2(e.x,0.)), m(q + vec2(0.,e.y)) - m(q - vec2(0.,e.y))); vec3 n = normalize(vec3(-g * 2.6, .55)); float l = max(0., dot(n, normalize(vec3(-.5,.7,.6)))), sp = pow(max(0., dot(reflect(vec3(0.,0.,-1.), n), normalize(vec3(-.5,.7,.5)))), 26.); c = 1. - exp(-c * 1.25); float k = max(c.r, max(c.g, c.b)); gl_FragColor = vec4(vec3(.0037,.0037,.0044) + c * (.42 + .85 * l) + sp * k * .75, 1.);
#include <colorspace_fragment>
}`,{e:o()}),l=new ue(new $e(2,2),A);l.frustumCulled=!1,i.scene.add(l);let c=null,f,u,p,m,x,h=o(1,1),d=[],_=0,b=0,C=9,v=1,M=0,g=[["#1f4dff","#ff6a1f","#4a8cff","#f4f7ff"],["#ff2458","#ff9a1f","#5a22ff","#ffe9d0"],["#06bfae","#1f4dff","#8bea2a","#e6fff6"]].map(Q=>Q.map(Y=>new bt(Y))),w=(Q,Y)=>new Oe(Q,Y,{type:Je,depthBuffer:!1}),S=(Q,Y)=>({a:w(Q,Y),b:w(Q,Y),swap(){[this.a,this.b]=[this.b,this.a]}}),y=()=>f?[f.a,f.b,u.a,u.b,p.a,p.b,m,x]:[],B=()=>{y().forEach(H=>H.dispose());let Q=h.x/h.y,Y=H=>Q>1?[Math.round(H*Q),H]:[H,Math.round(H/Q)];f=S(...Y(168)),p=S(...Y(168)),m=w(...Y(168)),x=w(...Y(168)),u=S(...Y(640))};i.prep=Q=>{c=Q},i.free=()=>y().forEach(Q=>Q.dispose());let R=(Q,Y,H)=>{for(let[L,et]of Object.entries(H))Q.uniforms[L].value=et;let z=H.s;Q.uniforms.e.value.set(1/z.image.width,1/z.image.height),t.material=Q,c.setRenderTarget(Y),c.render(e,n)},P=(Q,Y,H,z,L,et=.0016,nt=1)=>{d.push({x:Q,y:Y,vx:H,vy:z,c:L,r:et,power:nt})},U=()=>g[M][Math.random()*4|0],F=(Q,Y)=>{b++;let H=U();d.push({x:Q,y:Y,ring:7,r:.012}),P(Q,Y,0,0,H,.007,.62),P(Q+rt(.03,-.03),Y+rt(.03,-.03),0,0,U(),.0016,.8)};i.step=Q=>{if(!c)return;(!f||Math.abs(u.a.width/u.a.height-h.x/h.y)>.02)&&B();let Y=Math.min(Q,.033);if(_+=Q,C+=Q,v-=Q,C>2.5){for(let L=0;L<3;L++){let et=_*(.55+L*.13)+L*2.1,nt=.5+Math.cos(et)*.27,k=.56+Math.sin(et*1.35)*.22;P(nt,k,-Math.sin(et)*1.5,Math.cos(et*1.35)*1.5,g[M][(L+(_/5|0))%4],.0011,Q*3.2)}v<0&&(v=3.4,F(rt(.78,.22),rt(.8,.35)))}let H=c.getRenderTarget(),z=c.getScissorTest?.()??!1;R(a.curl,m,{s:f.a.texture}),R(a.twist,f.b,{s:f.a.texture,w:m.texture,dt:Y}),f.swap(),d.splice(0,14).forEach(L=>{let et=o(L.x,L.y);if(L.ring){R(a.add,f.b,{s:f.a.texture,at:et,asp:h,r:L.r,ring:L.ring}),f.swap();return}(L.vx||L.vy)&&(R(a.add,f.b,{s:f.a.texture,at:et,asp:h,r:L.r*1.6,ring:0,c:new ge(L.vx,L.vy,0,0).multiplyScalar(.35)}),f.swap()),R(a.add,u.b,{s:u.a.texture,at:et,asp:h,r:L.r,ring:0,c:new ge(L.c.r,L.c.g,L.c.b,0).multiplyScalar(L.power)}),u.swap()}),R(a.div,x,{s:f.a.texture});for(let L=0;L<16;L++)R(a.press,p.b,{s:p.a.texture,w:x.texture}),p.swap();R(a.fix,f.b,{s:f.a.texture,w:p.a.texture}),f.swap(),R(a.move,f.b,{s:f.a.texture,v:f.a.texture,dt:Y,fade:.25,asp:h}),f.swap(),R(a.move,u.b,{s:u.a.texture,v:f.a.texture,dt:Y,fade:.42,asp:h}),u.swap(),c.setRenderTarget(H),A.uniforms.s.value=u.a.texture,A.uniforms.e.value.set(1.5/u.a.width,1.5/u.a.height)},i.view=(Q,Y)=>{let H=Q/Y;h.set(H>1?H:1,H>1?1:1/H)};let K=$t;return i.down=()=>{C=0,K=U()},i.drag=(Q,Y,H,z,L)=>{C=0,b++,P((z+1)/2,(L+1)/2,le(Q/H,-7,7),le(-Y/H,-7,7),K,.0016,.34)},i.poke=(Q,Y)=>{C=0,F((Q+1)/2,(Y+1)/2)},i.buttons=[["\uD55C\uAEBC\uBC88\uC5D0 \uD130\uB728\uB9AC\uAE30",()=>{for(let Q=0;Q<6;Q++)F(rt(.9,.1),rt(.9,.3))}],["\uBB3C\uAC10 \uBC14\uAFB8\uAE30",()=>{M=(M+1)%3}]],i.note=()=>"\uBB3C\uAC10\uC774 \uBC00\uB9AC\uACE0 \uD718\uAC10\uAE30\uB294 \uD750\uB984\uC744 \uADF8 \uC790\uB9AC\uC5D0\uC11C \uACC4\uC0B0\uD569\uB2C8\uB2E4",i.hint="\uC190\uB05D\uC73C\uB85C \uD718\uC800\uC5B4 \uBCF4\uC138\uC694. \uB204\uB974\uBA74 \uBB3C\uAC10\uC774 \uD130\uC9D1\uB2C8\uB2E4.",i};var ci=new bt("#ffb04d"),bn=new bt("#ff5a2e"),F1=new bt("#5a6385"),en=new bt("#8fb0ff"),Y2=dt(0,1,0),bA=(i,t,e,n,s=.16)=>{let r=dt(),o=null;return t.forEach(a=>{r.copy(a.at).project(i.cam);let A=Math.hypot((r.x-e)*i.cam.aspect,r.y-n);A<s&&(s=A,o=a)}),o},As=(i={})=>new An({roughness:.3,metalness:.6,...i}),of=()=>{let i=Ge(34),t=8,e=5,n=t*e,s=.37,r=.7,o=110;i.bloom=[.34,.5,.85],wn(i);let a=Sn(i,5.6,.52,.46,.09,.5);i.prep=G=>{i.scene.environment=Ai(G),i.scene.environmentIntensity=1.1};let A=new ze("#fff",2.2),l=new ze("#3b6bff",1),c=new Pn("#ff7a2c",0,5,1.4);A.position.set(2.5,4.5,2.5),l.position.set(-3,2,-4),A.castShadow=!0,A.shadow.mapSize.set(1024,1024),Object.assign(A.shadow.camera,{left:-2.4,right:2.4,top:2.4,bottom:-2.4,near:.5,far:10}),A.shadow.bias=-.001,A.shadow.normalBias=.015,i.scene.add(A,l,c);let f=(G,Z,J)=>{let N=J?new Ee(G,Z,J):new ue(G,Z);return N.frustumCulled=!1,N.castShadow=N.receiveShadow=!0,i.scene.add(N),N},u=(G,Z,J,N,it)=>Wn(new Pe(G,Z,J,36).translate(0,N,0),it),p=f(new Pe(.152,.152,r,40),As({roughness:.24,metalness:.35}),n),m=f(Oi([u(.147,.152,.03,r/2+.015,"#dfe5f0"),u(.12,.12,.006,r/2+.031,"#4a5268"),u(.055,.062,.05,r/2+.05,"#f2f5fb"),u(.1525,.1525,.035,-r/2+.03,"#dfe5f0"),u(.1528,.1528,.02,r/2-.07,"#eef2ff")]),As({vertexColors:!0,roughness:.4,metalness:.7}),n),x=f(new Mn(s,.014,.07,2,.006),As({color:"#d98a4e",roughness:.22,metalness:.95}),n),h=new Ee(new Pe(.17,.17,r*1.02,36,1,!0),new me({transparent:!0,depthWrite:!1,side:Ue,blending:Ye,vertexShader:"varying vec3 n, v, c; varying float h; void main(){ vec4 p = modelViewMatrix * instanceMatrix * vec4(position, 1.); n = normalize(normalMatrix * mat3(instanceMatrix) * normal); v = normalize(-p.xyz); c = instanceColor; h = position.y; gl_Position = projectionMatrix * p; }",fragmentShader:`varying vec3 n, v, c; varying float h; void main(){ float f = pow(1. - abs(dot(normalize(n), v)), 1.7); gl_FragColor = vec4(c * (f + .16), 1.);
#include <colorspace_fragment>
}`}),n);h.frustumCulled=!1,i.scene.add(h);let d=G=>dt((G%t-(t-1)/2)*s+((G/t|0)%2?s/4:-s/4),0,((G/t|0)-(e-1)/2)*s*.9),_=t*s+.34,b=e*s*.9+.3,C=As({color:"#232a3d",roughness:.42});f(new Mn(_+.1,.12,b+.1,4,.05),C).position.y=-r/2-.07;for(let G of[-1,1])f(new Mn(_+.1,.3,.06,3,.025),C).position.set(0,-r/2+.08,G*(b/2+.02)),f(new Mn(.06,.3,b+.1,3,.025),C).position.set(G*(_/2+.02),-r/2+.08,0);let v=[];for(let G=0;G<e-1;G++){let Z=(G-(e-2)/2)*s*.9,J=G%2?1:-1;v.push(dt(J*_*.46,-.2,Z),dt(-J*_*.46,-.2,Z))}let M=new Ds(v,!1,"catmullrom",.08);f(new vr(M,160,.02,10),As({color:"#5f8bff",roughness:.15,metalness:.3}));let g=new Qe(700),w=new Qe(3200),S=new Te(3600),y=new Ie,B=new bt,R=dt(),P=dt(),U=dt();g.o.material.depthTest=!1,g.o.renderOrder=5,i.scene.add(g.o,w.o,S.o),i.mats=[S.o.material];let F=G=>({i:G,at:d(G),T:28+rt(5),heat:0,log:[],eta:99,cut:0,lift:0,dead:0,y:0,vy:0,vx:0,vz:0,life:rt(1,.45)}),K=Array.from({length:n},(G,Z)=>F(Z)),Q=0,Y=0,H=1.2,z=!0,L=0,et=0,nt=[],k=[],j=[],gt=0,$=K[19],tt=G=>{G.dead=.001,et++,gt=.09,G.vy=rt(5,3.4),G.vx=rt(1.3,-1.3),G.vz=rt(1.3,-1.3),c.position.copy(G.at).setY(.6),c.intensity=26,j.push({p:G.at.clone(),t:0});for(let Z=0;Z<190;Z++){let J=rt(6.283),N=rt(2.6,.2);nt.push({p:G.at.clone().setY(.35),v:dt(Math.cos(J)*N,rt(5.4,.8),Math.sin(J)*N),t:rt(1.4,.4)})}for(let Z=0;Z<16;Z++)k.push({p:G.at.clone().add(dt(rt(.15,-.15),rt(.5),rt(.15,-.15))),v:dt(rt(.3,-.3),rt(1.3,.3),rt(.3,-.3)),t:rt(1.5,.6),c:bn});K.forEach(Z=>{!Z.dead&&!Z.cut&&Z!==G&&Z.at.distanceTo(G.at)<s*1.3&&(Z.heat=Math.max(Z.heat,rt(22,12)))})},Et=G=>{G&&!G.dead&&!G.cut&&(G.heat=Math.max(G.heat,13),$=G)},pt=()=>K.filter(G=>!G.dead&&!G.cut&&!G.heat)[Math.random()*20|0];return i.step=G=>{Q+=G,H-=G,Y+=G,c.intensity*=Math.exp(-G*4),gt*=Math.exp(-G*5),H<0&&z&&(H=6,Et(pt()));let Z=Y>.1;Z&&(Y=0),K.forEach((D,Yt)=>{if(D.dead){D.dead+=G,D.vy-=9*G,D.y>-5&&(D.y+=D.vy*G),D.dead>8&&(K[Yt]=F(Yt));return}D.life=D.life<.35?1:D.life-G*.002;let Ct=D.cut?1.5:D.heat?.02:.5;if(D.T+=(D.heat*(D.T>52?1.9:1)+rt(2,-2)-(D.T-30)*Ct)*G,D.cut&&(D.heat=0,D.cut+=G,D.cut>1&&D.T<36&&(D.cut=0)),D.lift+=((D.cut?1:0)-D.lift)*ve(G,D.cut?6:3),D.y=D.lift*.62,Z){D.log.push(D.T),D.log.length>44&&D.log.shift();let ot=D.log.slice(-9),I=ot.length;if(D.eta=99,I>7){let E=(I-1)/2,V=ot.reduce((_t,Mt)=>_t+Mt)/I,ht=0,at=0;if(ot.forEach((_t,Mt)=>{ht+=(Mt-E)*(_t-V),at+=(Mt-E)**2}),D.slope=ht/at*10,D.slope>4&&(D.eta=(o-D.T)/D.slope),z&&!D.cut&&D.eta<2.4&&D.T>46){D.cut=.001,D.said=D.eta,L++,$=D,j.push({p:D.at.clone().setY(.62),t:0,cool:!0});for(let _t=0;_t<90;_t++){let Mt=rt(6.283);nt.push({p:D.at.clone().add(dt(Math.cos(Mt)*.2,rt(.9,.3),Math.sin(Mt)*.2)),v:dt(Math.cos(Mt)*rt(1.2,.2),rt(.9,-.3),Math.sin(Mt)*rt(1.2,.2)),t:rt(1,.3),cool:!0})}}}}D.T>o&&tt(D)}),K.forEach((D,Yt)=>{let Ct=D.dead?0:le((D.T-34)/66,0,1);y.position.copy(D.at),y.position.y=D.y,y.rotation.set(0,0,0),D.dead&&(y.position.x+=D.vx*D.dead,y.position.z+=D.vz*D.dead,y.rotation.set(D.dead*5,0,D.dead*4)),y.scale.setScalar(D.dead&&D.y<=-4.9?0:1),y.updateMatrix(),p.setMatrixAt(Yt,y.matrix),m.setMatrixAt(Yt,y.matrix),B.set(D.dead?"#1a1412":"#2450d8").lerp(bn,Ct*.85),p.setColorAt(Yt,B),D.dead&&y.scale.setScalar(0),y.updateMatrix(),h.setMatrixAt(Yt,y.matrix),B.copy(Zt).multiplyScalar(.05),Ct>.04&&B.lerp(Ct>.55?bn:ci,le(Ct*3,0,1)).multiplyScalar(1+Ct*2.4+Math.sin(Q*22)*Ct*.5),D.cut&&B.copy(Zt).lerp(en,.5).multiplyScalar(.75*D.lift),h.setColorAt(Yt,B);let ot=K[Yt+1],I=Yt%t<t-1&&!D.dead&&!ot.dead&&!D.cut&&!ot.cut&&D.lift<.05&&ot.lift<.05;if(y.position.copy(D.at),y.position.x+=s/2,y.position.y=r/2+.078,y.rotation.set(0,0,0),y.scale.setScalar(I?1:0),y.updateMatrix(),x.setMatrixAt(Yt,y.matrix),!D.dead){let V=D.y+r/2+.036,ht=Ct>.05?ci:D.life>.6?en:F1;for(let at=0;at<22*D.life;at++){let _t=at/22*6.283,Mt=(at+1)/22*6.283;for(let lt of[.098,.104])w.put(D.at.x+Math.cos(_t)*lt,V,D.at.z+Math.sin(_t)*lt,ht,1),w.put(D.at.x+Math.cos(Mt)*lt,V,D.at.z+Math.sin(Mt)*lt,ht,1)}Ct>.3&&Math.random()<G*26*Ct&&k.push({p:D.at.clone().setY(D.y+.4),v:dt(rt(.1,-.1),rt(.8,.4),rt(.1,-.1)),t:rt(1.2,.6),c:Ct>.6?bn:ci})}if(D.cut)for(let E=0;E<40;E++){let V=E/40*6.283+Q*3,ht=D.y-.3+(Q*.9+E/40)%1*.7;S.put(D.at.x+Math.cos(V)*.24,ht,D.at.z+Math.sin(V)*.24,4,E%3?en:$t,.85*D.lift)}});for(let D of[p,m,x,h])D.instanceMatrix.needsUpdate=!0,D.instanceColor&&(D.instanceColor.needsUpdate=!0);let J=K.some(D=>D.cut)?2.6:1;for(let D=0;D<70;D++)M.getPointAt((D/70+Q*.05*J)%1,R),S.put(R.x,R.y,R.z,5,D%5?en:$t,.7);j=j.filter(D=>{D.t+=G;let Yt=D.t/.7,Ct=1-Yt;if(Ct<=0)return!1;let ot=.15+Yt*(D.cool?.55:1.7),I=D.cool?en:ci;for(let E=0;E<54;E++)for(let V of[0,.02])for(let ht of[E,E+1])w.put(D.p.x+Math.cos(ht/54*6.283)*(ot+V),D.p.y+(D.cool?0:.42),D.p.z+Math.sin(ht/54*6.283)*(ot+V),I,Ct);return D.cool||(S.put(D.p.x,.5,D.p.z,150*(1-Yt*.4),ci,Ct*.45),S.put(D.p.x,.5,D.p.z,55,$t,Ct*.8)),!0}),nt=nt.filter(D=>(D.t-=G,D.cool?D.v.multiplyScalar(Math.exp(-G*2)):D.v.y-=7*G,D.p.addScaledVector(D.v,G),S.put(D.p.x,D.p.y,D.p.z,D.cool?4:5,D.cool?en:D.t>.8?$t:D.t>.4?ci:bn,Math.min(1,D.t*2)),D.t>0)).slice(-2600),k=k.filter(D=>(D.t-=G,D.p.addScaledVector(D.v,G),S.put(D.p.x,D.p.y,D.p.z,26+(1.5-D.t)*34,D.c,.1*Math.min(1,D.t*2)),D.t>0)),a(G),i.cam.updateMatrixWorld(),$=K[$.i];let N=K.filter(D=>!D.dead&&!D.cut).sort((D,Yt)=>Yt.T-D.T)[0];N&&N.T>42&&!($.cut&&$.cut<1.6)&&($=N),P.setFromMatrixColumn(i.cam.matrixWorld,0),U.setFromMatrixColumn(i.cam.matrixWorld,1);let it=$,Bt=1.9,Ot=.6,Ut=dt(0,1.86,0),kt=(D,Yt)=>R.copy(Ut).addScaledVector(P,(D-.5)*Bt).addScaledVector(U,(Yt-.5)*Ot),Xt=(D,Yt,Ct,ot,I,E,V=1)=>{for(let ht=0;ht<V;ht++){let at=(ht-(V-1)/2)*.007;kt(D,Yt+at),g.put(R.x,R.y,R.z,I,E),kt(Ct,ot+at),g.put(R.x,R.y,R.z,I,E)}},te=D=>(D-20)/100,Dt=it.T>42||it.cut,Ht=it.cut?en:Dt?ci:Zt;Xt(0,0,1,0,Zt,.6);for(let D=0;D<24;D++)Xt(D/24,te(o),(D+.55)/24,te(o),bn,.9,2);for(let D=1;D<4;D++)Xt(0,D/4,1,D/4,Zt,.16);let W=it.log.length,ee=D=>(D-W+1)/44*.66+.66;for(let D=1;D<W;D++)Xt(ee(D-1),te(it.log[D-1]),ee(D),te(it.log[D]),Ht,1,4);W&&(kt(.66,te(it.log[W-1])),S.put(R.x,R.y,R.z,13,$t,1));let re=0;if(z&&!it.cut&&!it.dead&&it.eta<9){re=Math.min(.34,it.eta/4.4*.66);let D=te(it.T),Yt=te(it.T+it.slope*re/.66*4.4);for(let Ct=0;Ct<10;Ct++)Xt(.66+re*Ct/10,D+(Yt-D)*Ct/10,.66+re*(Ct+.6)/10,D+(Yt-D)*(Ct+.6)/10,$t,1,3);re<.34&&(kt(.66+re,te(o)),S.put(R.x,R.y,R.z,16+5*Math.sin(Q*16),bn,1))}kt(.5,0),Dt&&!it.dead&&(w.put(R.x,R.y,R.z,Ht,.8),w.put(it.at.x,it.y+.46,it.at.z,Ht,.8)),S.done(),w.done(),g.done(),i.cam.position.add(dt(rt(gt,-gt),rt(gt,-gt),0)),kt(0,te(o)+.1);let fe=R.clone();kt(.02,-.13),i.labels=[{v:fe,text:"\uD3ED\uBC1C \uC628\uB3C4",a:.75},{v:R.clone(),text:it.dead?"\uC140\uC774 \uD130\uC84C\uC2B5\uB2C8\uB2E4":it.cut?`${it.said.toFixed(1)}\uCD08 \uC804\uC5D0 \uBF51\uC544\uC11C \uC2DD\uD788\uB294 \uC911`:z&&it.eta<9&&Dt?`${it.eta.toFixed(1)}\uCD08 \uB4A4 \uD3ED\uBC1C \uC608\uCE21`:`\uC140 ${it.i+1}\uBC88 ${it.T.toFixed(0)}\uB3C4`,a:1}]},i.poke=(G,Z)=>{let J=bA(i,K.filter(N=>!N.dead),G,Z,.2);J&&!J.cut&&Et(J)},i.buttons=[["\uC140 \uACFC\uC5F4\uC2DC\uD0A4\uAE30",()=>{for(let G=0;G<3;G++)Et(pt())}],["\uC608\uCE21 \uB044\uAE30",()=>{z=!z,z||Et(K[2*t+3])}]],i.on=G=>G===1?!z:null,i.note=()=>z?`\uD130\uC9C0\uAE30 \uC804\uC5D0 \uBF51\uC544\uB0B8 \uC140 ${L}\uAC1C, \uB193\uCE5C \uC140 ${et}\uAC1C`:et?`\uC608\uCE21\uC744 \uB044\uC790 \uBD88\uC774 \uBC88\uC838 \uC140 ${et}\uAC1C\uAC00 \uD130\uC84C\uC2B5\uB2C8\uB2E4`:"\uC608\uCE21\uC744 \uAED0\uC2B5\uB2C8\uB2E4. \uB728\uAC70\uC6CC\uC9C0\uB294 \uC140\uC744 \uC544\uBB34\uB3C4 \uB9C9\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4",i.hint="\uC140\uC744 \uB204\uB974\uBA74 \uB728\uAC70\uC6CC\uC9D1\uB2C8\uB2E4. \uC140 \uC704\uC758 \uACE0\uB9AC\uB294 \uB0A8\uC740 \uC218\uBA85\uC785\uB2C8\uB2E4. \uAC00\uC0C1\uC758 \uBC30\uD130\uB9AC\uC785\uB2C8\uB2E4.",i},uc=i=>{let t=3735928559,e=1103547991;for(let n=0;n<i.length;n++){let s=i.charCodeAt(n);t=Math.imul(t^s,2654435761),e=Math.imul(e^s,1597334677)}return t=Math.imul(t^t>>>16,2246822507)^Math.imul(e^e>>>13,3266489909),e=Math.imul(e^e>>>16,2246822507)^Math.imul(t^t>>>13,3266489909),(e>>>0).toString(16).padStart(8,"0")+(t>>>0).toString(16).padStart(8,"0")},af=()=>{let i=Ge(36),t=11,e=1.3,n=.9,s=.3,r=2.5,o=.66,a=.24,A=3;i.bloom=[.3,.5,.85],i.view=(G,Z)=>{i.far=Math.max(1,.66/(G/Z));let J=7.9*i.far;i.scene.fog.near=J-.6,i.scene.fog.far=J+6};let l=Sn(i,7.9,-.5,.13,.03,.1);i.prep=G=>{i.scene.environment=Ai(G),i.scene.environmentIntensity=2.2};let c=new ze("#fff",3.4),f=new ze("#3b6bff",1.3);c.position.set(3,4,5),f.position.set(-4,1,-4),i.scene.add(c,f),i.scene.fog=new Ki("#0c0c0e",6,14);let u=(G,Z,J)=>{let N=new Ee(G,Z,J);return N.frustumCulled=!1,i.scene.add(N),N},p=(G,Z,J,N)=>new He(G,Z,.012).translate(J,N,s/2+.004),m=u(new Mn(e,n,s,5,.06),As({color:"#6b78a0",roughness:.26,metalness:.7}),t),x=u(Oi([p(e-.1,.012,0,n/2-.045),p(e-.1,.012,0,-n/2+.045),p(.012,n-.09,e/2-.05,0),p(.012,n-.09,-e/2+.05,0)]),new je,t),h=new xi(.07,.023,14,30);h.scale(1.55,1,1);let d=u(h,As({roughness:.18,metalness:.95}),t*A),_=new Qe(900),b=new Te(2600),C=new Ie,v=dt(),M=dt(),g=dt(1,0,0),w=new bt,S=new Ne;i.scene.add(_.o,b.o),i.mats=[b.o.material];let y="\uAE40\uC774\uBC15\uCD5C\uC815\uAC15\uC870\uC724\uC7A5\uC784",B=["\uD558\uB298","\uB3C4\uC724","\uC11C\uC5F0","\uC9C0\uC6B0","\uBBFC\uC900","\uC218\uC544","\uC740\uC6B0","\uC608\uB9B0","\uC2DC\uC628","\uAC00\uC628"],R=G=>{let Z=G.cv.getContext("2d"),J=G.show==="forged",N=G.show!=="ok",it=J?"#ff5a2e":N?"#ffb04d":"#7ea2ff",Bt=uc(G.id+G.prev+G.who);if(Z.fillStyle=J?"#2a0b05":N?"#241605":"#071033",Z.fillRect(0,0,512,344),Z.strokeStyle=it,Z.fillStyle=it,Z.lineWidth=3,Z.strokeRect(24,26,128,160),Z.save(),Z.beginPath(),Z.rect(24,26,128,160),Z.clip(),Z.globalAlpha=.9,Z.beginPath(),Z.arc(88,90,32,0,7),Z.fill(),Z.beginPath(),Z.ellipse(88,184,54,50,0,0,7),Z.fill(),Z.restore(),Z.font="700 21px Pretendard, sans-serif",Z.fillText(J?"\uC704\uC870\uB41C \uC2E0\uBD84\uC99D":"\uBAA8\uBC14\uC77C \uC2E0\uBD84\uC99D",178,50),Z.fillStyle="#fff",Z.font="800 46px Pretendard, sans-serif",Z.fillText(G.who,176,104),Z.fillStyle=it,Z.font="600 24px Pretendard, sans-serif",Z.fillText(`\uBE14\uB85D ${G.id}\uBC88`,178,146),Z.fillText(N?"\uC0AC\uC2AC\uC774 \uB9DE\uC9C0 \uC54A\uC74C":"\uD655\uC778\uB428",178,180),Z.strokeStyle=it,Z.globalAlpha=.45,Z.beginPath(),Z.moveTo(24,210),Z.lineTo(488,210),Z.stroke(),Z.globalAlpha=1,Z.font="600 20px Pretendard, sans-serif",Z.fillText("\uC55E \uBE14\uB85D",24,250),Z.fillText("\uC774 \uBE14\uB85D",24,304),Z.font="700 30px ui-monospace, monospace",Z.fillStyle=N&&!J?"#ffb04d":"#c9d6ff",Z.fillText(G.prev.slice(0,16),112,253),Z.fillStyle=N?it:"#fff",Z.fillText(Bt,112,307),J)for(let Ot=0;Ot<5;Ot++){let Ut=Math.random()*330|0,kt=6+Math.random()*22|0;Z.drawImage(G.cv,0,Ut,512,kt,Math.random()*44-22,Ut,512,kt)}G.tex.needsUpdate=!0},P=Array.from({length:t},()=>{let G=document.createElement("canvas");G.width=512,G.height=344;let Z=new Ri(G);Z.colorSpace=Ze,Z.anisotropy=8;let J=new ue(new $e(e-.12,n-.11),new je({map:Z,color:new bt(1.35,1.35,1.35)}));return i.scene.add(J),{cv:G,tex:Z,m:J}});i.free=()=>P.forEach(G=>G.tex.dispose());let U=1e3,F=[],K=0,Q=0,Y=[],H=0,z=-1,L=0,et=-1,nt=0,k=0,j=0,gt=0,$=G=>{let Z=F.at(-1),J={...G||P[F.length],id:++U,prev:Z?Z.hash:uc("\uCCAB \uBE14\uB85D"),who:y[Math.random()*10|0]+B[Math.random()*10|0],show:"ok",born:0,at:dt(),q:new Ne,chain:Array.from({length:A},()=>({o:dt(),v:dt(),r:0,w:0}))};return J.hash=uc(J.id+J.prev+J.who),J.real=J.who,F.push(J),R(J),J};for(let G=0;G<t;G++)$();let tt=(G,Z,J,N)=>{for(let it=0;it<J;it++)Y.push({p:G.clone(),v:dt(rt(N,-N),rt(N,-N),rt(N,-N)),t:rt(1.1,.3),c:Z})},Et=G=>{G.chain.forEach(Z=>{Z.v.set(rt(1.2,-1.2),rt(1.6,.2),rt(1.2,-1.2)),Z.w=rt(9,-9)}),G.join&&tt(G.join,ci,46,1.6),j=.035},pt=G=>{let Z=F[G];if(!(!Z||z>=0)){z=G,L=0,et=-1,nt++;do Z.who=y[Math.random()*10|0]+B[Math.random()*10|0];while(Z.who===Z.real);Z.show="forged",R(Z),tt(Z.at,bn,150,2.2),j=.06}};return i.step=G=>{if(Q+=G,k+=G,j*=Math.exp(-G*6),H*=Math.exp(-G*2),z>=0){if(L+=G,F.forEach((N,it)=>{it>z&&et<0&&N.show==="ok"&&L>.35+(it-z)*.2&&(N.show="off",R(N),Et(N))}),k>.11&&F[z].show==="forged"&&(k=0,R(F[z])),L>4.4){H=1;let N=Math.min(F.length-1,z+Math.floor((L-4.4)/.22));for(et<0&&(et=z);et<=N;et++){let it=F[et];it.who=it.real,it.show="ok",R(it),tt(it.at,en,40,1.1)}et>=F.length&&L>7.4&&(z=et=-1)}}else if(K+=G*.3,K>=1){K--;let N=F.shift();$({cv:N.cv,tex:N.tex,m:N.m}).born=1,gt+=o}let Z=(N,it)=>{let Bt=1.45-(N-K-3.2)*o;return it.set(Math.cos(Bt)*r,(N-K-4.2)*a-.1,Math.sin(Bt)*r)};F.forEach((N,it)=>{N.born=Math.max(0,N.born-G*1.3),Z(it,N.at);let Bt=Math.atan2(N.at.x,N.at.z),Ot=N.show!=="ok",Ut=(1-N.born**2)*le((it-K+1)*1,0,1);C.position.copy(N.at),C.position.y+=N.born*1.4+Math.sin(Q*.9+N.id)*.015,Ot&&(C.position.x+=rt(.008,-.008),C.position.y+=rt(.008,-.008)),C.rotation.set(0,Bt,Ot?Math.sin(Q*3+it)*.04:0),C.scale.setScalar(Math.max(.001,Ut)),C.updateMatrix(),N.q.copy(C.quaternion),m.setMatrixAt(it,C.matrix),x.setMatrixAt(it,C.matrix),x.setColorAt(it,w.copy(N.show==="forged"?bn:Ot?ci:Zt).multiplyScalar(Ot?2+Math.sin(Q*14)*.6:1.5)),m.setColorAt(it,w.set(Ot?"#b06a50":"#ffffff")),N.m.position.copy(C.position).add(v.set(0,0,s/2+.003).applyQuaternion(C.quaternion)),N.m.quaternion.copy(C.quaternion),N.m.scale.copy(C.scale),N.pos=C.position.clone()}),F.forEach((N,it)=>{let Bt=F[it-1];if(Bt){let Ot=v.set(e/2-.01,0,0).applyQuaternion(Bt.q).add(Bt.pos).clone(),Ut=M.set(-e/2+.01,0,0).applyQuaternion(N.q).add(N.pos).clone();Ot.distanceTo(Ut)>Bt.pos.distanceTo(N.pos)&&(Ot.copy(Bt.pos).add(v.set(-e/2,0,0).applyQuaternion(Bt.q)),Ut.copy(N.pos).add(v.set(e/2,0,0).applyQuaternion(N.q))),N.join=Ot.clone().lerp(Ut,.5),M.subVectors(Ut,Ot).normalize(),S.setFromUnitVectors(g,M),N.chain.forEach((kt,Xt)=>{N.show==="off"?(kt.v.y-=1.6*G,kt.v.multiplyScalar(Math.exp(-G*.8)),kt.o.addScaledVector(kt.v,G),kt.r+=kt.w*G):(kt.o.multiplyScalar(Math.exp(-G*7)),kt.r*=Math.exp(-G*7)),C.position.copy(Ot).lerp(Ut,(Xt+.5)/A).add(kt.o),C.quaternion.copy(S),C.rotateX(Xt%2?Math.PI/2:0),C.rotateZ(kt.r),C.scale.setScalar(N.born>.3||it-K<.4?.001:1),C.updateMatrix(),d.setMatrixAt(it*A+Xt,C.matrix),d.setColorAt(it*A+Xt,w.set(N.show!=="off"?"#dbe4ff":"#ff9a5c"))}),N.show==="ok"&&!N.born&&it>1&&(v.lerpVectors(Ot,Ut,(Q*1.1+it*.3)%1),b.put(v.x,v.y,v.z,13,en,.9))}else for(let Ot=0;Ot<A;Ot++)C.scale.setScalar(0),C.updateMatrix(),d.setMatrixAt(Ot,C.matrix),d.setColorAt(Ot,w.set("#dbe4ff"))});let J=et>=0?F[Math.min(et,F.length-1)]:null;for(let N=0;N<14;N++){let it=N/14*6.283+Q*.04,Bt=Math.sin(N*2.4)*1.5+.2,Ot=Math.cos(it)*3.7,Ut=Math.sin(it)*3.7-.4;if(b.put(Ot,Bt,Ut,J?34:24,Zt,.5),b.put(Ot,Bt,Ut,9,$t,.9),J){for(let kt of[0,.012])_.put(Ot,Bt+kt,Ut,en,.7),_.put(J.at.x,J.at.y+kt,J.at.z,en,.7);for(let kt=0;kt<3;kt++){let Xt=(Q*1.8+N*.13+kt/3)%1;v.set(Ot,Bt,Ut).lerp(J.at,Xt),b.put(v.x,v.y,v.z,7,$t,.9)}}}for(let N of[m,x,d])N.instanceMatrix.needsUpdate=!0,N.instanceColor.needsUpdate=!0;z>=0&&F[z].show==="forged"&&b.put(F[z].at.x,F[z].at.y,F[z].at.z,190,bn,.13),Y=Y.filter(N=>(N.t-=G,N.p.addScaledVector(N.v,G),N.v.multiplyScalar(Math.exp(-G*1.8)),N.v.y-=G,b.put(N.p.x,N.p.y,N.p.z,4.5,N.c,Math.min(1,N.t*2)),N.t>0)),b.done(),_.done(),l(G),i.cam.position.add(v.set(rt(j,-j),rt(j,-j),0)),i.labels=z>=0?[{v:F[z].at.clone().add(dt(-.3,.5,0)),text:et<0?"\uC704\uC870 \uBC1C\uAC01":"\uC7A5\uBD80 \uB418\uB3CC\uB9AC\uB294 \uC911",a:1}]:[]},i.poke=(G,Z)=>{let J=bA(i,F.filter((N,it)=>N.at.z>-.4&&it>0),G,Z,.34);J&&pt(F.indexOf(J))},i.buttons=[["\uC2E0\uBD84\uC99D \uC704\uC870\uD558\uAE30",()=>pt(F.reduce((G,Z,J)=>Z.at.z>F[G].at.z?J:G,0))]],i.note=()=>z>=0&&et<0?`\uC774\uB984 \uD558\uB098\uB97C \uBC14\uAFB8\uC790 \uD574\uC2DC\uAC00 \uB2EC\uB77C\uC838 \uB4A4\uC758 \uC0AC\uC2AC ${F.length-z-1}\uAC1C\uAC00 \uB04A\uC5B4\uC9D1\uB2C8\uB2E4`:z>=0?"\uB611\uAC19\uC740 \uC7A5\uBD80\uB97C \uAC00\uC9C4 \uB2E4\uB978 \uCEF4\uD4E8\uD130\uB4E4\uC774 \uC6D0\uB798 \uB0B4\uC6A9\uC73C\uB85C \uB418\uB3CC\uB9BD\uB2C8\uB2E4":`\uC2E0\uBD84\uC99D ${U-1e3}\uAC1C\uB97C \uC774\uC5B4 \uBD99\uC600\uACE0, \uC704\uC870 ${nt}\uAC74\uC744 \uC7A1\uC544\uB0C8\uC2B5\uB2C8\uB2E4`,i.hint="\uC544\uBB34 \uBE14\uB85D\uC774\uB098 \uB20C\uB7EC \uC774\uB984\uC744 \uC704\uC870\uD574 \uBCF4\uC138\uC694. \uBAA8\uB450 \uAC00\uC0C1\uC758 \uC2E0\uBD84\uC99D\uC785\uB2C8\uB2E4.",i},dc=["\uC561\uC158","\uB85C\uB9E8\uC2A4","SF","\uCF54\uBBF8\uB514","\uACF5\uD3EC","\uB2E4\uD050","\uC74C\uC545","\uC2A4\uD3EC\uCE20"],fc=["#ff6a3c","#ff7eb0","#4a8cff","#ffc24d","#8b5cff","#5fd0a0","#e8edff","#38c8ff"].map(i=>new bt(i)),Af=[["\uB9C8\uC9C0\uB9C9 \uC9C8\uC8FC","\uAC15\uCCA0 \uB3C4\uC2DC","\uC81C\uB85C \uB77C\uC778","\uD3ED\uD48D\uC758 \uBC24"],["\uBD04\uC758 \uC815\uB958\uC7A5","\uB108\uC758 \uACC4\uC808","\uB450 \uBC88\uC9F8 \uD3B8\uC9C0","\uB178\uC744 \uC544\uB798"],["\uB2EC\uC758 \uB4B7\uBA74","\uADA4\uB3C4 \uB108\uBA38","\uBCC4\uC758 \uC544\uC774\uB4E4","\uD589\uC131 9"],["\uC5C9\uB6B1\uD55C \uD558\uB8E8","\uC606\uC9D1 \uC678\uACC4\uC778","\uC6D4\uC694\uC77C \uD0C8\uCD9C","\uB300\uC18C\uB3D9"],["\uBD89\uC740 \uCC3D\uBB38","\uC548\uAC1C \uC800\uD0DD","\uC5F4\uC138 \uBC88\uC9F8 \uBC29","\uADF8\uB9BC\uC790"],["\uACE0\uB798\uC758 \uAE38","\uBE59\uD558\uC758 \uC2DC\uAC04","\uC232\uC758 \uAE30\uC5B5","\uC0AC\uB9C9\uC744 \uAC74\uB108"],["\uB9C8\uC9C0\uB9C9 \uC559\uCF54\uB974","\uC0C8\uBCBD\uC758 \uC7AC\uC988","\uC6B0\uB9AC\uC758 \uB178\uB798","\uCCAB \uBB34\uB300"],["\uACB0\uC2B9\uC120","\u4E5D\uD68C\uB9D0","\uD30C\uB3C4\uB97C \uD0C0\uACE0","0.1\uCD08"]];Af[7][1]="\uAD6C\uD68C\uB9D0";var L1=()=>{let e=document.createElement("canvas");e.width=256*8,e.height=368*4;let n=e.getContext("2d"),s=7,r=(x=1,h=0)=>(s=s*16807%2147483647,h+s/2147483647*(x-h)),o=(x,h,d)=>{n.beginPath(),n.arc(x,h,d,0,7),n.fill()},a=(...x)=>{n.beginPath();for(let h=0;h<x.length;h+=2)n.lineTo(x[h],x[h+1]);n.fill()},A=(...x)=>{let h=n.createLinearGradient(0,0,0,368);x.forEach((d,_)=>h.addColorStop(_/(x.length-1),d)),n.fillStyle=h,n.fillRect(0,0,256,368)},l=(x,h,d,_)=>{let b=n.createRadialGradient(x,h,0,x,h,d);b.addColorStop(0,_),b.addColorStop(1,"transparent"),n.fillStyle=b,n.fillRect(0,0,256,368)},c=x=>{n.fillStyle="#fff";for(let h=0;h<x;h++)n.globalAlpha=r(.9,.2),o(r(256),r(368*.8),r(1.6,.4));n.globalAlpha=1},f=(x,h,d)=>{o(x,h-47*d,8*d),a(x-10*d,h-36*d,x+10*d,h-36*d,x+7*d,h-14*d,x+9*d,h,x+3*d,h,x,h-12*d,x-3*d,h,x-9*d,h,x-7*d,h-14*d)},u=(x,h,d)=>{n.fillStyle=d,n.beginPath(),n.moveTo(0,368);let _=r(6);for(let b=0;b<=256;b+=4)n.lineTo(b,x+Math.sin(b*.021+_)*h+Math.sin(b*.053+_*2)*h*.4);n.lineTo(256,368),n.fill()},p=[x=>{A(["#2b0a06","#101522","#2a1206","#080b18"][x],"#c8401a","#ffb04d"),l(128,215,170,"#fff2c0"),n.fillStyle="#12090a";for(let h=0;h<13;h++){let d=r(150,50);n.fillRect(h*21-4,285-d,19,d+90)}n.fillStyle="#ffcf7a";for(let h=0;h<46;h++)n.fillRect(r(250)|0,r(320,190)|0,3,5);n.fillStyle="#050304",f(128+(x-1.5)*22,322,1.9)},x=>{A(["#ffd0b0","#4a2a6a","#ffe0e8","#ff8a7a"][x],"#ff8aa8","#6a2a5a"),n.fillStyle="#fff3d8",o(128,170+x*8,58),u(262,12,"#5a1f4a"),n.fillStyle="#2a0c26",u(300,7,"#2a0c26"),f(112,306,1.35),f(144,306,1.25),n.fillStyle="#ffffffb0";for(let h=0;h<22;h++)o(r(256),r(260),r(4,1.5))},x=>{A("#02040f",["#0a1c56","#2a1056","#043a4a","#3a1420"][x],"#0a0f2a"),c(90);let h=["#6f9bff","#c08aff","#5fe0d8","#ff9a6a"][x];l(150,150,150,h+"88"),n.fillStyle=h,o(150,150,66),n.save(),n.beginPath(),n.arc(150,150,66,0,7),n.clip(),n.fillStyle="#00000088",o(122,172,78),n.restore(),n.strokeStyle="#fff",n.lineWidth=3,n.beginPath(),n.ellipse(150,150,108,20,-.35,0,7),n.stroke(),u(305,9,"#04060f"),n.fillStyle="#fff",f(70,312,.9)},x=>{let h=[["#ffd23c","#ff5a3c"],["#5fe0a0","#1a4aff"],["#ff9ad0","#ffe04a"],["#6ad0ff","#ff7a1a"]][x];n.fillStyle=h[0],n.fillRect(0,0,256,368),n.fillStyle=h[1];for(let d=0;d<12;d++)if(d%2){let _=d/12*6.283,b=(d+1)/12*6.283;a(128,165,128+Math.cos(_)*400,165+Math.sin(_)*400,128+Math.cos(b)*400,165+Math.sin(b)*400)}n.fillStyle="#fff",o(128,165,72),n.fillStyle="#14161f",o(102,148,10),o(154,148,10),n.lineWidth=9,n.strokeStyle="#14161f",n.beginPath(),n.arc(128,168,36,.25,2.9),n.stroke()},x=>{A("#05020c",["#2a0a3a","#0c1a24","#3a0508","#10101c"][x],"#050208"),n.fillStyle=["#e8d8ff","#cfe8ff","#ff3a2a","#f4f0d8"][x],o(176,92,40),n.fillStyle="#040207",a(60,300,60,190,98,140,136,190,136,300),a(126,300,126,212,156,176,188,212,188,300),u(292,8,"#040207"),n.fillStyle="#ffb02e",n.fillRect(90,200,16,24),n.fillRect(148,228,13,18),n.strokeStyle="#040207",n.lineWidth=6;for(let[h,d]of[[24,1],[232,-1]])n.beginPath(),n.moveTo(h,330),n.lineTo(h+5*d,190),n.lineTo(h+34*d,130),n.moveTo(h+4*d,220),n.lineTo(h-16*d,170),n.stroke()},x=>{A(["#7ec8e8","#d8ecf4","#cfe0b0","#ffd8a0"][x],["#1a5a8a","#8ab8d0","#4a8a5a","#e08a4a"][x]),n.fillStyle="#ffffffd0",o(190,80,26);let h=[["#1a4a78","#0c2c50","#04142a"],["#a8c8dc","#5a8aa8","#1c3c54"],["#3a7a4a","#1c5030","#0a2a18"],["#c8682a","#8a3a18","#3a140a"]][x];for(let d=0;d<3;d++)u(180+d*48,26-d*6,h[d]);x?(n.fillStyle="#0a0c10",f(90,300,.8)):(n.fillStyle="#04142a",n.beginPath(),n.ellipse(120,158,62,20,-.35,0,7),n.fill(),a(174,138,214,104,196,136,222,142))},x=>{if(A("#0a0a14",["#3a1a6a","#6a3a10","#104a5a","#6a1040"][x]),x%2){n.fillStyle="#08080c",o(128,165,96),n.strokeStyle="#ffffff30",n.lineWidth=1;for(let h=38;h<94;h+=6)n.beginPath(),n.arc(128,165,h,0,7),n.stroke();n.fillStyle="#ffb04d",o(128,165,32),n.fillStyle="#08080c",o(128,165,5)}else{a(0,0);for(let h of[40,128,216])n.fillStyle="#ffffff1c",a(h,0,h-60,330,h+60,330);for(let h=0;h<21;h++){let d=30+Math.abs(Math.sin(h*.9+x))*110;n.fillStyle=h%2?"#fff":"#ff9ad0",n.fillRect(14+h*11,210-d/2,6,d)}}},x=>{if(A(["#0a3a8a","#0a4a2a","#0a6a9a","#7a1a10"][x],"#050a18"),x===0||x===3){n.fillStyle="#ffffff";for(let h=0;h<7;h++){let d=128+(h-3)*13,_=128+(h-3)*95;a(d-1,170,d+1,170,_+5,368,_-5,368)}n.fillStyle="#ffb04d",f(128,300,2.3)}else if(x===1)l(128,60,200,"#ffffffa0"),n.fillStyle="#fff",o(140,160,56),n.strokeStyle="#e03a2a",n.lineWidth=5,n.beginPath(),n.arc(80,160,56,-.8,.8),n.stroke(),n.beginPath(),n.arc(200,160,56,2.35,3.95),n.stroke();else{n.fillStyle="#ffffffe0",o(196,80,30);for(let h=0;h<3;h++)u(200+h*42,24,["#38c8ff","#1a8ad0","#0a4a8a"][h]);n.fillStyle="#041020",f(110,214,1.1)}}];for(let x=0;x<8;x++)for(let h=0;h<4;h++){n.save(),n.translate(x*256,h*368),n.beginPath(),n.rect(0,0,256,368),n.clip(),p[x](h);let d=n.createLinearGradient(0,238,0,368);d.addColorStop(0,"#0000"),d.addColorStop(1,"#000d"),n.fillStyle=d,n.fillRect(0,0,256,368),n.fillStyle="#fff",n.textAlign="center",n.font="900 34px Pretendard, sans-serif",n.fillText(Af[x][h],256/2,322,216),n.font="600 17px Pretendard, sans-serif",n.globalAlpha=.75,n.fillText(dc[x],256/2,348),n.restore()}let m=new Ri(e);return m.colorSpace=Ze,m.anisotropy=8,m},lf=()=>{let i=Ge(36),t=300,e=1.85,n=5;i.bloom=[.18,.45,.92],wn(i);let s=L1(),r=new $e(.29,.417),o=new je({map:s,side:Ue}),a=dc.map((z,L)=>{let et=1-2*(L+.5)/8,nt=Math.sqrt(1-et*et),k=L*2.4;return dt(Math.cos(k)*nt,et,Math.sin(k)*nt)}),A=new Ie,l=new bt,c=dt(),f=dt(0,0,1);i.free=()=>s.dispose();let u=Array.from({length:t},(z,L)=>{let et=1-2*(L+.5)/t,nt=Math.sqrt(1-et*et),k=L*2.399963,j=dt(Math.cos(k)*nt,et,Math.sin(k)*nt),gt=a.map(($,tt)=>[$.distanceTo(j)+rt(.16),tt]).sort(($,tt)=>$[0]-tt[0])[0][1];return{home:j,k:gt,n:L%4,at:dt(),f:0,liked:0,q:new Ne,face:0}});r.setAttribute("pic",new ni(new Float32Array(u.flatMap(z=>[z.k,3-z.n])),2)),o.onBeforeCompile=z=>{z.vertexShader=z.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 pic; varying vec2 own;`).replace("#include <uv_vertex>",`#include <uv_vertex>
 own = uv; vMapUv = (uv * .985 + .0075 + pic) / vec2(8., 4.);`),z.fragmentShader=z.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 own;`).replace("#include <map_fragment>",`#include <map_fragment>
 vec2 cr = abs(own - .5) * vec2(1., 1.438) - vec2(.44, .659); if (length(max(cr, 0.)) > .06) discard;`)};let p=new Ee(r,o,t),m=new ue(new mn(e*.93,48,32),new je({color:"#070a16"})),x=new Qe(900),h=new Te(1500),d=new Ne,_=new Ne,b=new Ne,C=dt(0,1,0),v=dt(0,.34,1).normalize();p.frustumCulled=!1,i.scene.add(m,p,x.o,h.o),i.mats=[h.o.material];let M=[],g=[],w=dt(0,0,1),S=dt(0,0,1),y=0,B=0,R=0,P=[],U=0,F=!1,K=0,Q=!0,Y=z=>{if(z){B=0,R++,U=0,K=0,z.liked=1,M=M.filter(L=>L!==z),M.push(z),M.length>4&&(M.shift().liked=0),S.set(0,0,0),M.forEach((L,et)=>S.addScaledVector(L.home,(et+1)**1.5)),S.length()<.2&&S.copy(z.home),S.normalize(),g=u.filter(L=>!L.liked).sort((L,et)=>et.home.dot(S)-L.home.dot(S)).slice(0,n),c.copy(z.at);for(let L=0;L<70;L++)P.push({p:c.clone(),v:dt(rt(1,-1),rt(1.3,-.6),rt(1.2,0)),t:rt(1,.3),c:fc[z.k]})}},H=()=>{let z=Math.random()*8|0,L=u.filter(et=>et.k===z&&!et.liked);return L[Math.random()*L.length|0]};return i.down=()=>{F=!0},i.up=()=>{F=!1},i.drag=(z,L)=>{U+=z*2,K=le(K+L*1.6,-1,1),B=0},i.step=(z,L)=>{y+=z,F||(B+=z),Q&&(Q=!1,Y(u.filter(j=>j.k===2)[9])),B>5.5&&Y(H()),w.lerp(S,ve(z,3)).normalize(),!F&&B>2&&(U+=z*.08),_.setFromUnitVectors(w,v),b.setFromAxisAngle(C,U),_.premultiply(b),b.setFromAxisAngle(dt(1,0,0),K),_.premultiply(b),d.slerp(_,L?1:ve(z,4));let et=i.far||1,nt=7.1*et;i.cam.position.set(0,.1,nt),i.cam.lookAt(0,-.42,0),u.forEach((j,gt)=>{let $=g.indexOf(j);j.f+=(($>=0?1:0)-j.f)*ve(z,$>=0?4:5),j.liked&&(j.liked=Math.min(j.liked+z,9)),c.copy(j.home).applyQuaternion(d),j.face=c.z;let tt=c.clone().multiplyScalar(e+(j.liked?.16:0)+Math.sin(y*1.2+gt)*.012);if(A.quaternion.setFromUnitVectors(f,c),j.f>.002){$>=0&&(j.slot=$);let pt=j.slot-(n-1)/2,G=dt(pt*.6,-.66-Math.abs(pt)*.05+Math.sin(y*1.3+j.slot)*.02,2.75-Math.abs(pt)*.12),Z=j.f*j.f*(3-2*j.f);tt.lerp(G,Z),tt.z+=Math.sin(Z*Math.PI)*.5,A.quaternion.slerp(j.q.setFromAxisAngle(C,-pt*.13),Z)}j.at.copy(tt),A.position.copy(tt),A.scale.setScalar(1+j.f*.92+(j.liked?.3:0)),A.updateMatrix(),p.setMatrixAt(gt,A.matrix);let Et=j.liked?1.05:.14+.68*le(j.face,0,1)**1.3;l.setScalar(Et+(1.02-Et)*j.f),p.setColorAt(gt,l)});let k=w.clone().applyQuaternion(d).multiplyScalar(e+.3);g.forEach((j,gt)=>{if(j.f<.3)return;let $=j.f*.9,tt=k.clone().lerp(j.at,.5).add(dt(0,.1,.5)),Et=k;for(let Z=1;Z<=14;Z++){let J=Z/14,N=k.clone().multiplyScalar((1-J)**2).addScaledVector(tt,2*J*(1-J)).addScaledVector(j.at,J*J);for(let it of[0,.006])x.put(Et.x+it,Et.y,Et.z,fc[j.k],$*.8),x.put(N.x+it,N.y,N.z,fc[j.k],$*.8);Et=N}let pt=(y*.9+gt*.2)%1,G=k.clone().multiplyScalar((1-pt)**2).addScaledVector(tt,2*pt*(1-pt)).addScaledVector(j.at,pt*pt);h.put(G.x,G.y,G.z,8,$t,$)}),M.forEach(j=>{j.face>.05&&(x.put(k.x,k.y,k.z,en,.8),x.put(j.at.x,j.at.y,j.at.z,en,.8))}),h.put(k.x,k.y,k.z,46+5*Math.sin(y*4),Zt,.55),h.put(k.x,k.y,k.z,14,$t,1);for(let j=0;j<90;j++){let gt=j/90*6.283;h.put(Math.cos(gt+y*.06)*e*1.24,Math.sin(gt*3+y)*.05-.1,Math.sin(gt+y*.06)*e*1.24,3,en,.5)}P=P.filter(j=>(j.t-=z,j.v.multiplyScalar(Math.exp(-z*1.5)),j.p.addScaledVector(j.v,z),h.put(j.p.x,j.p.y,j.p.z,6,j.c,Math.min(1,j.t*2)),j.t>0)),p.instanceMatrix.needsUpdate=!0,p.instanceColor.needsUpdate=!0,h.done(),x.done(),i.labels=[{v:k.clone().add(dt(0,.16,0)),text:"\uB0B4 \uCDE8\uD5A5",a:1},...g.map(j=>({v:j.at.clone().add(dt(-.2,.5,0)),text:`${Math.round(100*Math.max(0,j.home.dot(S))**2)}%`,a:(j.f-.7)*3.4}))]},wn(i),i.poke=(z,L)=>Y(bA(i,u.filter(et=>et.f>.5),z,L,.12)||bA(i,u.filter(et=>et.face>.15&&et.f<.5),z,L,.16)),i.buttons=[["\uB2E4\uB978 \uCDE8\uD5A5\uC73C\uB85C",()=>{M.forEach(z=>{z.liked=0}),M=[],Y(H())}]],i.note=()=>{let z=[...new Set(g.map(L=>dc[L.k]))];return`\uACE0\uB978 \uC791\uD488 ${M.length}\uD3B8\uACFC \uAC00\uC7A5 \uBE44\uC2B7\uD55C \uB2E4\uC12F \uD3B8\uC785\uB2C8\uB2E4. \uC9C0\uAE08 \uCDE8\uD5A5\uC740 ${z.slice(0,2).join(", ")}`},i.hint="\uB9C8\uC74C\uC5D0 \uB4DC\uB294 \uD3EC\uC2A4\uD130\uB97C \uB20C\uB7EC \uBCF4\uC138\uC694. \uC22B\uC790\uB294 \uCDE8\uD5A5\uACFC \uB2EE\uC740 \uC815\uB3C4\uC785\uB2C8\uB2E4. \uBAA8\uB450 \uAC00\uC0C1\uC758 \uC791\uD488\uC785\uB2C8\uB2E4.",i},cf=()=>{let i=Ge(38),t=70,e=46,n=400;i.bloom=[.5,.55,.2],wn(i);let s=Sn(i,5,.05,.24,0,-.55),r=new Qe(n*e+1600),o=new Te(900);i.scene.add(r.o,o.o),i.mats=[o.o.material];let a=[100],A=.012,l=0,c=0,f=0,u=0,p=0,m=0,x=[],h=[],d=()=>Math.sqrt(-2*Math.log(1-Math.random()))*Math.cos(6.283*Math.random());for(let S=1;S<t;S++)a.push(a[S-1]*Math.exp(d()*A+.001));let _=S=>(S-t)*.034+.1,b=S=>Math.log(S/v)*2.6,C=()=>{let S=a.slice(-20).map((y,B,R)=>B?Math.log(y/R[B-1]):0).slice(1);return Math.sqrt(S.reduce((y,B)=>y+B*B,0)/S.length)},v=100,M=Array.from({length:n},()=>Array.from({length:e},d)),g=C();h=M.map((S,y)=>(y/n-.5)*2.4);let w=()=>{g+=(C()-g)*.35;let S=a.at(-1);x=M.map(B=>{let R=S;return B.map(P=>R*=Math.exp(P*g))});let y=x.map(B=>B[e-1]).sort((B,R)=>B-R);u=y[n*.05|0]/S-1,p=y[n*.95|0]/S-1};return w(),i.step=S=>{if(l+=S,c+=S,f*=Math.exp(-S*.35),m=Math.min(1,m+S*.7),c>.09){c=0;let H=A*(1+f*5);a.push(le(a.at(-1)*Math.exp(d()*H+(f>.8?-.03:6e-4)-Math.log(a.at(-1)/100)*.01),20,500)),a.shift(),M.forEach(z=>{z.shift(),z.push(d())}),w()}v+=(a.at(-1)-v)*ve(S,1.4);let y=a.at(-1),B=y*(1+u),R=y*(1+p),P=b(y),U=_(t-1),F=e*m|0;x.forEach((H,z)=>{let L=H[e-1]<B,et=L?bn:Zt,nt=U,k=P,j=0;for(let gt=0;gt<F;gt+=2){let $=_(t+gt),tt=b(H[gt]),Et=h[z]*Math.sqrt((gt+1)/e),pt=(L?.5:.2)*(1-gt/e*.35);r.put(nt,k,j,et,pt),r.put($,tt,Et,et,pt),nt=$,k=tt,j=Et}z%2===0&&o.put(nt,k,j,L?6:4,L?ci:en,.9)});for(let H=1;H<t;H++)for(let z=-2;z<3;z++){let L=.35+.65*H/t;r.put(_(H-1),b(a[H-1])+z*.005,0,$t,L),r.put(_(H),b(a[H])+z*.005,0,$t,L),!z&&H%2&&(r.put(_(H),b(a[H]),0,Zt,.45),r.put(_(H),-1.25,0,Zt,0))}o.put(U,P,0,34,Zt,.8),o.put(U,P,0,14,$t,1);let K=30,Q=Array(K).fill(0),Y=_(t+e)+.06;x.forEach(H=>{let z=Math.floor((b(H[e-1])+1.3)/2.6*K);Q[z]!==void 0&&Q[z]++}),Q.forEach((H,z)=>{let L=-1.3+(z+.5)/K*2.6,et=L<b(B);for(let nt=-3;nt<4;nt++)r.put(Y,L+nt*.008,0,et?bn:en,.95),r.put(Y+H/n*3.2,L+nt*.008,0,et?bn:en,.95)}),o.done(),r.done(),s(S),i.cam.position.x+=Math.sin(l*.22)*.7,i.cam.lookAt(.25,0,0),i.labels=[{v:dt(Y-.55,b(B)-.04,0),text:`\uB098\uC05C 5%\uB294 ${(u*100).toFixed(1)}% \uC544\uB798`,a:m},{v:dt(Y-.55,b(R)+.1,0),text:`\uC88B\uC740 5%\uB294 +${(p*100).toFixed(1)}% \uC704`,a:m}]},i.poke=()=>{f=1},i.buttons=[["\uD3ED\uB77D \uC77C\uC73C\uD0A4\uAE30",()=>{f=1}],["\uB2E4\uC2DC \uC794\uC794\uD558\uAC8C",()=>{f=0,a=a.map((S,y)=>100*Math.exp(Math.sin(y*.3)*.01)),w()}]],i.note=()=>`\uC55E\uB0A0\uC744 400\uBC88 \uADF8\uB824 \uBCF4\uB2C8 \uC704\uD5D8\uB3C4\uB294 ${g<.015?"\uB0AE\uC74C":g<.03?"\uBCF4\uD1B5":"\uB192\uC74C"}. \uD558\uB8E8 \uD754\uB4E4\uB9BC ${(g*100).toFixed(1)}%`,i.hint="\uD654\uBA74\uC744 \uB204\uB974\uBA74 \uC2DC\uC7A5\uC5D0 \uCDA9\uACA9\uC774 \uC635\uB2C8\uB2E4. \uC2E4\uC81C \uC885\uBAA9\uC774 \uC544\uB2CC \uAC00\uC0C1\uC758 \uC8FC\uAC00\uC785\uB2C8\uB2E4.",i};var pf=(i,t,e=1)=>{let n=i*Math.PI/180,s=t*Math.PI/180;return dt(Math.cos(n)*Math.sin(s)*e,Math.sin(n)*e,Math.cos(n)*Math.cos(s)*e)},hf=[["\uC11C\uC6B8",37.6,127],["\uB3C4\uCFC4",35.7,139.7],["\uC2F1\uAC00\uD3EC\uB974",1.3,103.8],["\uBB44\uBC14\uC774",19,72.8],["\uC2DC\uB4DC\uB2C8",-33.9,151.2],["\uD504\uB791\uD06C\uD478\uB974\uD2B8",50.1,8.7],["\uB7F0\uB358",51.5,-.1],["\uC2A4\uD1A1\uD640\uB984",59.3,18],["\uB450\uBC14\uC774",25.2,55.3],["\uCF00\uC774\uD504\uD0C0\uC6B4",-33.9,18.4],["\uC0C1\uD30C\uC6B8\uB8E8",-23.5,-46.6],["\uBC84\uC9C0\uB2C8\uC544",38.9,-77.4],["\uC624\uB9AC\uAC74",45.5,-122.7],["\uB308\uB7EC\uC2A4",32.8,-96.8]],uf=[[35.2,129],[33.5,126.5],[36.3,127.4],[43,141.3],[34.7,135.5],[39.9,116.4],[31.2,121.5],[23.1,113.3],[30.6,104],[22.3,114.2],[25,121.5],[14.6,121],[21,105.8],[13.7,100.5],[10.8,106.7],[-6.2,106.8],[3.1,101.7],[28.6,77.2],[13,80.3],[22.6,88.4],[23.8,90.4],[24.9,67],[35.7,51.4],[41,29],[55.8,37.6],[59.9,30.3],[50.5,30.5],[52.2,21],[52.5,13.4],[48.9,2.3],[40.4,-3.7],[41.9,12.5],[38.7,-9.1],[30,31.2],[6.5,3.4],[-1.3,36.8],[9,38.7],[33.6,-7.6],[-26.2,28],[-37.8,145],[-27.5,153],[-31.9,115.9],[-36.8,174.8],[40.7,-74],[42.4,-71],[25.8,-80.2],[41.9,-87.6],[34,-118.2],[37.8,-122.4],[49.3,-123.1],[43.7,-79.4],[39.7,-105],[19.4,-99.1],[4.7,-74],[-12,-77],[-33.4,-70.6],[-34.6,-58.4],[-22.9,-43.2],[-3.7,-38.5],[21.3,-157.9],[61.2,-149.9],[64.1,-21.9],[56,92.9],[43.1,131.9]].map(i=>pf(...i)),N1=i=>{let t=Ge(i?24:34),e=new fn;t.dot=.62;let n=Array.from({length:6},()=>new ge(0,0,0,9)),s=0;t.scene.add(e),t.bloom=[.36,.5,.2];let r=Vs(EA),o=[];for(let L=0;L<36e3;L++)r[L>>3]&1<<(L&7)&&o.push(L);let a=new Te(o.length,Zr(`attribute float size; attribute vec3 tint; attribute float a; uniform float u; uniform vec4 w[6]; varying vec4 c;
    void main(){ vec3 n = normalize(position); float lift = 0., hot = 0.; for (int i = 0; i < 6; i++) { float t = w[i].w; if (t > 2.6) continue; float d = acos(clamp(dot(n, w[i].xyz), -1., 1.)) - t * .75; float r = exp(-d * d * 260.) * (1. - t / 2.6); lift += r * .075; hot += r; }
    vec4 p = modelViewMatrix * vec4(position * (1. + lift), 1.); vec3 v = normalize((modelViewMatrix * vec4(n, 0.)).xyz); float f = dot(v, normalize(-p.xyz)); c = vec4(mix(tint, vec3(1.), min(1., hot)), a * smoothstep(-.02, .5, f) + min(1., hot) * .8 * step(0., f)); gl_Position = projectionMatrix * p; gl_PointSize = size * u * (1. + hot * .9); }`,{w:{value:n}}));o.forEach(L=>{let et=1-2*(L+.5)/36e3,nt=Math.sqrt(1-et*et),k=L*137.50776405*Math.PI/180;a.put(Math.sin(k)*nt,et,Math.cos(k)*nt,i?5.2:4.6,new bt(.42,.5,.78),.72)}),a.done();let A=new ue(new mn(.992,64,48),new me({vertexShader:"varying vec3 n; varying vec3 v; void main(){ vec4 p = modelViewMatrix * vec4(position,1.); n = normalize(normalMatrix * normal); v = normalize(-p.xyz); gl_Position = projectionMatrix * p; }",fragmentShader:`varying vec3 n; varying vec3 v; void main(){ float f = pow(1. - max(0., dot(n, v)), 3.2); gl_FragColor = vec4(vec3(.004,.006,.014) + vec3(.03,.12,.75) * f, 1.);
#include <colorspace_fragment>
}`})),l=new ue(new mn(1.16,64,48),new me({side:We,transparent:!0,depthWrite:!1,blending:Ye,vertexShader:"varying vec3 n; varying vec3 v; void main(){ vec4 p = modelViewMatrix * vec4(position,1.); n = normalize(normalMatrix * normal); v = normalize(p.xyz); gl_Position = projectionMatrix * p; }",fragmentShader:"varying vec3 n; varying vec3 v; void main(){ float f = pow(max(0., dot(n, v)), 4.) * 3.2; gl_FragColor = vec4(vec3(.05,.2,1.) * f, f); }"})),c=i?260:1500,f=i?7:11,u=new Te(c*f+900),p=new Qe(hf.length*5+200);e.add(A,a.o,u.o,p.o),t.scene.add(l),t.mats=[a.o.material,u.o.material];let m=hf.map(([L,et,nt])=>({name:L,n:pf(et,nt),load:0,down:0,flash:0})),x=[],h=[],d=0,_=0,b=0,C=90,v=0,M=null,g=0,w=L=>{let et=null,nt=1e9;for(let k of m){if(k.down>0)continue;let j=Math.acos(le(L.dot(k.n),-1,1))+k.load*.011;j<nt&&(nt=j,et=k)}return et},S=(L,et,nt)=>{if(L.h=w(et),!L.h)return!1;let k=Math.acos(le(et.dot(L.h.n),-1,1));return Object.assign(L,{a:et,h0:nt,g:k,t:0,up:Math.min(.42,.05+k*.3),v:1/(.35+k*.85)}),!0},y=(L,et,nt)=>{let k=L.g,j=Math.sin(k);return j<.001?nt.copy(L.h.n):nt.copy(L.a).multiplyScalar(Math.sin((1-et)*k)/j).addScaledVector(L.h.n,Math.sin(et*k)/j),nt.multiplyScalar(1.004+L.h0*(1-et)**2+L.up*Math.sin(Math.PI*et))},B=L=>{n[s].set(L.x,L.y,L.z,0),s=(s+1)%6},R=L=>{if(!L||L.down>0||m.filter(nt=>nt.down<=0).length<4)return;L.down=9,L.load=0,B(L.n),M=L,g=0;for(let nt=0;nt<260;nt++){let k=dt(rt(1,-1),rt(1,-1),rt(1,-1)).normalize().multiplyScalar(rt(.5,.08)).addScaledVector(L.n,rt(.75,.1));h.push({p:L.n.clone().multiplyScalar(1.02),v:k,t:rt(1.5,.5)})}let et=dt();for(let nt of x)if(nt.h===L){y(nt,nt.t,et);let k=et.length();S(nt,et.clone().normalize(),k-1.004)}},P=-2.05,U=.42,F=i?.1:.05,K=0,Q=!1,Y=1,H=dt();t.step=L=>{let et=(i?55:190)*(d>0?5.5:1);for(d-=L,v+=(et-v)*ve(L,2.5),_+=v*L;_>1;){if(_--,x.length>=c){_=0;break}let nt=uf[Math.random()*uf.length|0],k={};S(k,nt.clone().add(dt(rt(.05,-.05),rt(.05,-.05),rt(.05,-.05))).normalize(),0)&&x.push(k)}for(let nt of m)nt.load*=Math.exp(-L*.9),nt.flash*=Math.exp(-L*5),nt.down>0&&(nt.down-=L,nt.down<=0&&B(nt.n));x=x.filter(nt=>(nt.t+=L*nt.v,nt.t<1?!0:(nt.h.load++,nt.h.flash=1,b++,C+=(nt.g*6371/200*2+12+nt.h.load*.25-C)*.006,!1))),h=h.filter(nt=>(nt.t-=L,nt.p.addScaledVector(nt.v,L),nt.v.multiplyScalar(Math.exp(-L*1.4)),nt.t>0)),n.forEach(nt=>{nt.w+=L}),M&&(g+=L,g>4.5&&(M=null));for(let nt of x)for(let k=0;k<f;k++){let j=nt.t-k*.016*(1+nt.v*.4);if(j<0)break;y(nt,j,H);let gt=1-k/f;u.put(H.x,H.y,H.z,(k?4.2*gt+1:6.6)*(i?1.5:1),k?Zt:$t,k?gt*.6:.9)}for(let nt of h)u.put(nt.p.x,nt.p.y,nt.p.z,5,$t,Math.min(1,nt.t*1.6));for(let nt of m){let k=.05+Math.min(.55,nt.load*.0065),j=nt.down<=0;if(j)for(let gt=0;gt<4;gt++){let $=(gt-1.5)*.0035;p.put(nt.n.x+$,nt.n.y,nt.n.z-$,$t,.75+nt.flash*.25),p.put(nt.n.x*(1+k)+$,nt.n.y*(1+k),nt.n.z*(1+k)-$,Zt,.5)}u.put(nt.n.x*1.006,nt.n.y*1.006,nt.n.z*1.006,j?10+nt.flash*4:7,j?$t:Zt,j?1:.5+.4*Math.sin(nt.down*9))}u.done(),p.done(),Q||(P+=F*L,F+=((i?.1:.05)-F)*ve(L,1.2),U+=K*L,K*=Math.exp(-L*3),U+=(.38-U)*ve(L,.25)),e.rotation.set(U,P,0),t.labels=M?[{v:M.n.clone().multiplyScalar(1.1).applyEuler(e.rotation),text:`${M.name} \uBA48\uCDA4, \uB2E4\uB978 \uACF3\uC774 \uB300\uC2E0 \uBC1B\uB294 \uC911`,a:Math.min(1,g*5,(4.5-g)*2)}]:[]},t.view=(L,et)=>{if(i){t.cam.position.set(0,.84,1.62),t.cam.lookAt(0,.84,0);return}let nt=Math.min(1,L/et*1.02);t.cam.position.set(0,0,4.4/nt*Y),t.cam.lookAt(0,0,0)};let z=(L,et)=>{let nt=null,k=.16;for(let j of m){if(j.down>0||(H.copy(j.n).applyEuler(e.rotation),H.z<.1))continue;H.project(t.cam);let gt=Math.hypot((H.x-L)*t.cam.aspect,H.y-et);gt<k&&(k=gt,nt=j)}return nt};return t.poke=(L,et)=>{let nt=z(L,et)||m.filter(k=>k.down<=0&&k.n.clone().applyEuler(e.rotation).z>.25).sort((k,j)=>j.load-k.load)[0];R(nt)},t.down=()=>{Q=!0,F=K=0},t.drag=(L,et,nt)=>{P+=L*1.9,U=le(U+et*1.4,-1.1,1.2),F=le(L*1.9/nt,-5,5),K=le(et/nt,-2,2)},t.up=()=>{Q=!1},t.buttons=[["\uC11C\uBC84 \uD130\uB728\uB9AC\uAE30",()=>t.poke(9,9)],["\uC811\uC18D \uD3ED\uC8FC\uC2DC\uD0A4\uAE30",()=>{d=7}]],t.note=()=>`\uC11C\uBC84 ${m.filter(et=>et.down<=0).length}\uACF3\uC774 1\uCD08\uC5D0 ${Math.round(v*1e3).toLocaleString("ko")}\uAC74\uC744 \uCC98\uB9AC\uD558\uB294 \uBAA8\uC758 \uC2E4\uD5D8. \uD3C9\uADE0 \uC751\uB2F5 ${Math.round(C)}ms`,t.hint="\uBE5B\uB098\uB294 \uC810\uC744 \uB204\uB974\uBA74 \uADF8 \uC11C\uBC84\uAC00 \uBA48\uCDA5\uB2C8\uB2E4. \uB04C\uBA74 \uC9C0\uAD6C\uAC00 \uB3D5\uB2C8\uB2E4.",t},Q1={applied:N1,data:Uu,ai:Vu,dna:Yu,money:Ju,factory:Ku,battery:of,chain:af,taste:lf,stock:cf,rocket:tf,drones:ef,hole:nf,galaxy:sf,ink:rf},Fn,Si,Js=[],DA=0,eo=0,pc=0,O1=()=>{let i=new Kr({antialias:!1,powerPreference:"high-performance"});i.setPixelRatio(1),i.shadowMap.enabled=!0,i.shadowMap.type=ns;let t=new _A(i);return t.addPass(new vA(new $n,new ts)),t.addPass(new Hs(new Ft(2,2),.6,.5,.1)),t.addPass(new yA),{r:i,c:t,w:0,h:0}},no=i=>{let{w:t,h:e,s:n,full:s,run:r,cv:o}=i;if(!t)return;let a=o.width,A=o.height,l=r.cam;r.view(t,e),l.aspect=t/e;let c=i.shift();c?l.setViewOffset(a,A,-a*c[0],-A*c[1],a,A):l.clearViewOffset(),l.updateProjectionMatrix(),r.mats.forEach(u=>{u.uniforms.u.value=n*(i.mini?Math.max(.4,e/190)*(r.dot||1):Math.sqrt(Math.min(e,t*1.3)/800))}),r.scene.background=i.bg;let f=o.getContext("2d");if(s){Fn||(Fn=O1()),r.prep&&(r.prep(Fn.r),r.prep=null),(Fn.w!==a||Fn.h!==A)&&(Fn.r.setSize(a,A,!1),Fn.c.setSize(a,A),Fn.w=a,Fn.h=A);let[u,p]=Fn.c.passes;u.scene=r.scene,u.camera=l,[p.strength,p.radius,p.threshold]=r.bloom,Fn.c.render(),f.drawImage(Fn.r.domElement,0,0)}else{Si||(Si=new Kr({antialias:!0})),r.prep&&(r.prep(Si),r.prep=null);let u=Si.domElement;(u.width<a||u.height<A)&&Si.setSize(Math.max(u.width,a),Math.max(u.height,A),!1),Si.setViewport(0,0,a,A),Si.setScissor(0,0,a,A),Si.setScissorTest(!0),Si.render(r.scene,l),f.drawImage(u,0,u.height-A,a,A,0,0,a,A)}if(i.tags){let u=dt();r.labels.forEach((p,m)=>{let x=i.tags.children[m]||i.tags.appendChild(document.createElement("span"));u.copy(p.v).project(l);let h=u.z<1&&Math.abs(u.x)<.97&&Math.abs(u.y)<.95;x.textContent!==p.text&&(x.textContent=p.text);let d=Math.min((u.x+1)/2*t+12,t-x.offsetWidth-10);x.style.transform=`translate(${d}px,${(1-u.y)/2*e}px)`,x.style.opacity=h?le(p.a,0,1):0});for(let p=r.labels.length;p<i.tags.children.length;p++)i.tags.children[p].style.opacity=0}},io=i=>{if(!i.note)return;let t=i.run.note();i.note.textContent!==t&&(i.note.textContent=t),i.btns.forEach((e,n)=>{let s=i.run.on?i.run.on(n):i.run.active?n<3&&i.run.active()===n:null;s!=null&&e.setAttribute("aria-pressed",s)}),i.run.wantsDraw&&i.el.classList.toggle("drawing",i.run.wantsDraw())},G1=()=>{let i=Js.filter(e=>e.seen&&e.w&&e.el.isConnected),t=i.filter(e=>e.full).sort((e,n)=>n.ratio-e.ratio)[0];return i.filter(e=>!e.full||e===t)},TA=0,IA=1,k1=(i,t)=>{TA=le(TA+(t>.024?t:-t*.6),0,3),TA>1.4&&IA>.5&&(TA=0,IA=Math.max(.5,IA*.8),i.filter(e=>e.full).forEach(gf))},mf=i=>{DA=0;let t=G1();if(!t.length||document.hidden){eo=0;return}let e=Math.min(.05,eo?(i-eo)/1e3:.016);eo=i,pc+=e,t.forEach(n=>{n.run.step(e),no(n)}),k1(t,e),pc>.2&&(pc=0,t.forEach(io)),DA=requestAnimationFrame(mf)},so=()=>{!DA&&!zs.matches&&(eo=0,DA=requestAnimationFrame(mf))},mc=(i,t=3)=>{if(i.w){i.run.prep&&no(i);for(let e=0;e<t*25;e++)i.run.step(.04,!0);no(i),io(i)}},gf=i=>{let t=i.el.clientWidth,e=i.el.clientHeight;if(!t||!e)return;let n=i.s=Math.min(devicePixelRatio||1,i.full?Math.min(2,Math.sqrt((i.run.px||23e5)/(t*e)))*(i.full?IA:1):2);i.w=t,i.h=e,i.cv.width=Math.round(t*n),i.cv.height=Math.round(e*n),zs.matches?mc(i):i.seen&&(i.run.step(.001,!0),no(i))},ff=new IntersectionObserver(i=>{i.forEach(t=>{let e=Js.find(n=>n.el===t.target);e&&(e.seen=t.isIntersecting,e.ratio=t.intersectionRatio)}),so()},{threshold:[0,.15,.3,.45,.6,.75,.9]}),df=new ResizeObserver(i=>{i.forEach(t=>{let e=Js.find(n=>n.el===t.target);e&&gf(e)}),so()});document.addEventListener("visibilitychange",so);var H1=i=>{let t=null,e=0,n=o=>{let a=i.el.getBoundingClientRect();return[(o.clientX-a.left)/a.width*2-1,1-(o.clientY-a.top)/a.height*2]},s=()=>{zs.matches&&mc(i,1.2),so()};i.el.addEventListener("pointerdown",o=>{o.button||(t={x:o.clientX,y:o.clientY,t:performance.now()},e=0,i.el.setPointerCapture(o.pointerId),i.run.down(...n(o)))}),i.el.addEventListener("pointermove",o=>{if(!t)return;let a=performance.now(),A=o.clientX-t.x,l=o.clientY-t.y;e+=Math.hypot(A,l),e>8&&i.box.classList.add("play"),i.run.drag(A/i.h*1.1,l/i.h*1.1,Math.max(.008,(a-t.t)/1e3),...n(o)),t={x:o.clientX,y:o.clientY,t:a},zs.matches&&(i.run.step(.001,!0),no(i))});let r=o=>{t&&(t=null,i.run.up(),o.type==="pointerup"&&e<8&&i.run.poke(...n(o)),s(),io(i))};i.el.addEventListener("pointerup",r),i.el.addEventListener("pointercancel",r),i.btns=i.run.buttons.map(([o,a])=>{let A=document.createElement("button");return A.type="button",A.textContent=o,A.onclick=()=>{i.box.classList.add("play"),a(),s(),io(i)},A}),i.box.querySelector(".ctl").replaceChildren(...i.btns)},z1=()=>{ff.disconnect(),df.disconnect(),Js.forEach(i=>{i.run.free?.(),i.run.scene.traverse(t=>{t.geometry?.dispose(),[t.material].flat().forEach(e=>e?.dispose?.())})}),Js=[...document.querySelectorAll("[data-demo]")].map(i=>{let t=i.dataset.size==="full",e=Q1[i.dataset.demo](!t&&i.dataset.size==="mini",!t),n=document.createElement("canvas"),s=i.closest(".stage"),r={el:i,cv:n,run:e,full:t,box:s,mini:i.dataset.size==="mini",btns:[],seen:!1,ratio:0,bg:new bt(getComputedStyle(i).getPropertyValue("--bg").trim()||"#0c0c0e")};return e.scene.fog&&(e.scene.fog.color=r.bg),n.setAttribute("aria-hidden","true"),i.replaceChildren(n),e.ready=()=>{zs.matches&&mc(r,2)},r.shift=()=>t&&r.w>900?[.215,-.02]:null,t&&(r.tags=document.createElement("span"),r.tags.className="marks",r.tags.setAttribute("aria-hidden","true"),i.append(r.tags),r.note=s.querySelector(".note"),s.querySelector(".hint").textContent=e.hint,H1(r),io(r)),r}),Js.forEach(i=>{ff.observe(i.el),df.observe(i.el)})};window.LAB={scan:z1,wake:so};})();
/*! world-atlas (Natural Earth)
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
