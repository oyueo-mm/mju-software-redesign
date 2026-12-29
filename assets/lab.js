(()=>{var sc=0,pA=1,rc=2;var Ri=1,oc=2,As=3,hi=0,Ne=1,cn=2,qn=0,ls=1,hn=2,mA=3,gA=4,ac=5;var Pi=100,Ac=101,lc=102,cc=103,hc=104,uc=200,fc=201,dc=202,pc=203,xA=204,_A=205,mc=206,gc=207,xc=208,_c=209,wc=210,Mc=211,vc=212,Ec=213,yc=214,Zr=0,jr=1,$r=2,ji=3,to=4,eo=5,no=6,io=7,wA=0,Sc=1,Cc=2,Nn=0,Ws=1,Ys=2,Js=3,Ks=4,Xs=5,qs=6,Zs=7;var MA=300,Zn=301,ui=302,js=303,$s=304,so=1e3,Bn=1001,ro=1002,ye=1003,Ro=1004;var vA=1005;var Ye=1006,Bc=1007;var Ui=1008;var Xe=1009,EA=1010,yA=1011,cs=1012,Po=1013,Mn=1014,qe=1015,Qe=1016,Uo=1017,Fo=1018,Fi=1020,SA=35902,CA=35899,BA=1021,bA=1022,vn=1023,Tn=1026,Qn=1027,Lo=1028,No=1029,fi=1030,Qo=1031;var Oo=1033,tr=33776,er=33777,nr=33778,ir=33779,Go=35840,ko=35841,Ho=35842,zo=35843,Vo=36196,Wo=37492,Yo=37496,Jo=37488,Ko=37489,sr=37490,Xo=37491,qo=37808,Zo=37809,jo=37810,$o=37811,ta=37812,ea=37813,na=37814,ia=37815,sa=37816,ra=37817,oa=37818,aa=37819,Aa=37820,la=37821,ca=36492,ha=36494,ua=36495,fa=36283,da=36284,rr=36285,pa=36286;var Bs=2300,oo=2301,Xr=2302,oA=2303,aA=2400,AA=2401,lA=2402;var bc=3200;var ma=0,Tc=1,jn="",tn="srgb",bs="srgb-linear",Ts="linear",ue="srgb";var qr=7680;var Ic=519,Dc=512,Rc=513,Pc=514,TA=515,Uc=516,Fc=517,IA=518,DA=519,Lc=35044,RA=35048;var PA="300 es",An=2e3,$i=2001;function nu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var iu={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(iu.Float16Array=Float16Array);function su(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Is(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Nc(){let i=Is("canvas");return i.style.display="block",i}var vl={},ts=null;function UA(...i){let t="THREE."+i.shift();ts?ts("log",t,...i):console.log(t,...i)}function Qc(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function zt(...i){i=Qc(i);let t="THREE."+i.shift();if(ts)ts("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ht(...i){i=Qc(i);let t="THREE."+i.shift();if(ts)ts("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function bn(...i){let t=i.join(" ");t in vl||(vl[t]=!0,zt(...i))}function Oc(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Gc={[Zr]:Zr,[$r]:no,[to]:to,[ji]:eo,[jr]:jr,[no]:$r,[io]:io,[eo]:ji},In=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Fa=Math.PI/180,ao=180/Math.PI;function or(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ke[i&255]+ke[i>>8&255]+ke[i>>16&255]+ke[i>>24&255]+"-"+ke[t&255]+ke[t>>8&255]+"-"+ke[t>>16&15|64]+ke[t>>24&255]+"-"+ke[e&63|128]+ke[e>>8&255]+"-"+ke[e>>16&255]+ke[e>>24&255]+ke[n&255]+ke[n>>8&255]+ke[n>>16&255]+ke[n>>24&255]).toLowerCase()}function ae(i,t,e){return Math.max(t,Math.min(e,i))}function ru(i,t){return(i%t+t)%t}function La(i,t,e){return(1-e)*i+e*t}function ga(i){return Math.pow(2,Math.floor(Math.log2(i)))}function FA(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ou(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=FA(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function au(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=FA(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var GA=class GA{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};GA.prototype.isVector2=!0;var Nt=GA,Dn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let A=n[s+0],l=n[s+1],h=n[s+2],f=n[s+3],c=r[o+0],m=r[o+1],g=r[o+2],w=r[o+3];if(f!==w||A!==c||l!==m||h!==g){let p=A*c+l*m+h*g+f*w;p<0&&(c=-c,m=-m,g=-g,w=-w,p=-p);let d=1-a;if(p<.9995){let S=Math.acos(p),R=Math.sin(S);d=Math.sin(d*S)/R,a=Math.sin(a*S)/R,A=A*d+c*a,l=l*d+m*a,h=h*d+g*a,f=f*d+w*a}else{A=A*d+c*a,l=l*d+m*a,h=h*d+g*a,f=f*d+w*a;let S=1/Math.sqrt(A*A+l*l+h*h+f*f);A*=S,l*=S,h*=S,f*=S}}t[e]=A,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],A=n[s+1],l=n[s+2],h=n[s+3],f=r[o],c=r[o+1],m=r[o+2],g=r[o+3];return t[e]=a*g+h*f+A*m-l*c,t[e+1]=A*g+h*c+l*f-a*m,t[e+2]=l*g+h*m+a*c-A*f,t[e+3]=h*g-a*f-A*c-l*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,A=Math.sin,l=a(n/2),h=a(s/2),f=a(r/2),c=A(n/2),m=A(s/2),g=A(r/2);switch(o){case"XYZ":this._x=c*h*f+l*m*g,this._y=l*m*f-c*h*g,this._z=l*h*g+c*m*f,this._w=l*h*f-c*m*g;break;case"YXZ":this._x=c*h*f+l*m*g,this._y=l*m*f-c*h*g,this._z=l*h*g-c*m*f,this._w=l*h*f+c*m*g;break;case"ZXY":this._x=c*h*f-l*m*g,this._y=l*m*f+c*h*g,this._z=l*h*g+c*m*f,this._w=l*h*f-c*m*g;break;case"ZYX":this._x=c*h*f-l*m*g,this._y=l*m*f+c*h*g,this._z=l*h*g-c*m*f,this._w=l*h*f+c*m*g;break;case"YZX":this._x=c*h*f+l*m*g,this._y=l*m*f+c*h*g,this._z=l*h*g-c*m*f,this._w=l*h*f-c*m*g;break;case"XZY":this._x=c*h*f-l*m*g,this._y=l*m*f-c*h*g,this._z=l*h*g+c*m*f,this._w=l*h*f+c*m*g;break;default:zt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],A=e[9],l=e[2],h=e[6],f=e[10],c=n+a+f;if(c>0){let m=.5/Math.sqrt(c+1);this._w=.25/m,this._x=(h-A)*m,this._y=(r-l)*m,this._z=(o-s)*m}else if(n>a&&n>f){let m=2*Math.sqrt(1+n-a-f);this._w=(h-A)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+l)/m}else if(a>f){let m=2*Math.sqrt(1+a-n-f);this._w=(r-l)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(A+h)/m}else{let m=2*Math.sqrt(1+f-n-a);this._w=(o-s)/m,this._x=(r+l)/m,this._y=(A+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ae(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,A=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*A,this._y=s*h+o*A+r*a-n*l,this._z=r*h+o*l+n*A-s*a,this._w=o*h-n*a-s*A-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let A=1-e;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);A=Math.sin(A*l)/h,e=Math.sin(e*l)/h,this._x=this._x*A+n*e,this._y=this._y*A+s*e,this._z=this._z*A+r*e,this._w=this._w*A+o*e,this._onChangeCallback()}else this._x=this._x*A+n*e,this._y=this._y*A+s*e,this._z=this._z*A+r*e,this._w=this._w*A+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},kA=class kA{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(El.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(El.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,A=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+A*l+o*f-a*h,this.y=n+A*h+a*l-r*f,this.z=s+A*f+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,A=e.z;return this.x=s*A-r*a,this.y=r*o-n*A,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Na.copy(this).projectOnVector(t),this.sub(Na)}reflect(t){return this.sub(Na.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};kA.prototype.isVector3=!0;var z=kA,Na=new z,El=new Dn,HA=class HA{constructor(t,e,n,s,r,o,a,A,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,A,l)}set(t,e,n,s,r,o,a,A,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=A,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],A=n[6],l=n[1],h=n[4],f=n[7],c=n[2],m=n[5],g=n[8],w=s[0],p=s[3],d=s[6],S=s[1],R=s[4],b=s[7],y=s[2],x=s[5],u=s[8];return r[0]=o*w+a*S+A*y,r[3]=o*p+a*R+A*x,r[6]=o*d+a*b+A*u,r[1]=l*w+h*S+f*y,r[4]=l*p+h*R+f*x,r[7]=l*d+h*b+f*u,r[2]=c*w+m*S+g*y,r[5]=c*p+m*R+g*x,r[8]=c*d+m*b+g*u,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],A=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*A+s*r*l-s*o*A}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],A=t[6],l=t[7],h=t[8],f=h*o-a*l,c=a*A-h*r,m=l*r-o*A,g=e*f+n*c+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let w=1/g;return t[0]=f*w,t[1]=(s*l-h*n)*w,t[2]=(a*n-s*o)*w,t[3]=c*w,t[4]=(h*e-s*A)*w,t[5]=(s*r-a*e)*w,t[6]=m*w,t[7]=(n*A-l*e)*w,t[8]=(o*e-n*r)*w,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let A=Math.cos(r),l=Math.sin(r);return this.set(n*A,n*l,-n*(A*o+l*a)+o+t,-s*l,s*A,-s*(-l*o+A*a)+a+e,0,0,1),this}scale(t,e){return bn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Qa.makeScale(t,e)),this}rotate(t){return bn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Qa.makeRotation(-t)),this}translate(t,e){return bn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Qa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};HA.prototype.isMatrix3=!0;var Kt=HA,Qa=new Kt,yl=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sl=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Au(){let i={enabled:!0,workingColorSpace:bs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ue&&(s.r=Jn(s.r),s.g=Jn(s.g),s.b=Jn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ue&&(s.r=Zi(s.r),s.g=Zi(s.g),s.b=Zi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===jn?Ts:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[bs]:{primaries:t,whitePoint:n,transfer:Ts,toXYZ:yl,fromXYZ:Sl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:tn},outputColorSpaceConfig:{drawingBufferColorSpace:tn}},[tn]:{primaries:t,whitePoint:n,transfer:ue,toXYZ:yl,fromXYZ:Sl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:tn}}}),i}var se=Au();function Jn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Zi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ni,Ao=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ni===void 0&&(Ni=Is("canvas")),Ni.width=t.width,Ni.height=t.height;let s=Ni.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ni}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Is("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Jn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Jn(e[n]/255)*255):e[n]=Jn(e[n]);return{data:e,width:t.width,height:t.height}}else return zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},lu=0,es=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:lu++}),this.uuid=or(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Oa(s[o].image)):r.push(Oa(s[o]))}else r=Oa(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Oa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ao.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(zt("Texture: Unable to serialize Texture."),{})}var cu=0,Ga=new z,Ke=class i extends In{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Bn,s=Bn,r=Ye,o=Ui,a=vn,A=Xe,l=i.DEFAULT_ANISOTROPY,h=jn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cu++}),this.uuid=or(),this.name="",this.source=new es(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=A,this.offset=new Nt(0,0),this.repeat=new Nt(1,1),this.center=new Nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ga).x}get height(){return this.source.getSize(Ga).y}get depth(){return this.source.getSize(Ga).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){zt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==MA)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case so:t.x=t.x-Math.floor(t.x);break;case Bn:t.x=t.x<0?0:1;break;case ro:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case so:t.y=t.y-Math.floor(t.y);break;case Bn:t.y=t.y<0?0:1;break;case ro:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ke.DEFAULT_IMAGE=null;Ke.DEFAULT_MAPPING=MA;Ke.DEFAULT_ANISOTROPY=1;var zA=class zA{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ae(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,A=t.elements,l=A[0],h=A[4],f=A[8],c=A[1],m=A[5],g=A[9],w=A[2],p=A[6],d=A[10];if(Math.abs(h-c)<.01&&Math.abs(f-w)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+c)<.1&&Math.abs(f+w)<.1&&Math.abs(g+p)<.1&&Math.abs(l+m+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let R=(l+1)/2,b=(m+1)/2,y=(d+1)/2,x=(h+c)/4,u=(f+w)/4,v=(g+p)/4;return R>b&&R>y?R<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(R),s=x/n,r=u/n):b>y?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=x/s,r=v/s):y<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(y),n=u/r,s=v/r),this.set(n,s,r,e),this}let S=Math.sqrt((p-g)*(p-g)+(f-w)*(f-w)+(c-h)*(c-h));return Math.abs(S)<.001&&(S=1),this.x=(p-g)/S,this.y=(f-w)/S,this.z=(c-h)/S,this.w=Math.acos((l+m+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this.w=ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this.w=ae(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};zA.prototype.isVector4=!0;var de=zA,lo=class extends In{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ye,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new de(0,0,t,e),this.scissorTest=!1,this.viewport=new de(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ke({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ye,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],A=a.images?a.images[0]:a.image;A.width=t,A.height=e,A.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=A.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new es(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Re=class extends lo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ds=class extends Ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ye,this.minFilter=ye,this.wrapR=Bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var co=class extends Ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ye,this.minFilter=ye,this.wrapR=Bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Do=class Do{constructor(t,e,n,s,r,o,a,A,l,h,f,c,m,g,w,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,A,l,h,f,c,m,g,w,p)}set(t,e,n,s,r,o,a,A,l,h,f,c,m,g,w,p){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=A,d[2]=l,d[6]=h,d[10]=f,d[14]=c,d[3]=m,d[7]=g,d[11]=w,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Do().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Qi.setFromMatrixColumn(t,0).length(),r=1/Qi.setFromMatrixColumn(t,1).length(),o=1/Qi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),A=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let c=o*h,m=o*f,g=a*h,w=a*f;e[0]=A*h,e[4]=-A*f,e[8]=l,e[1]=m+g*l,e[5]=c-w*l,e[9]=-a*A,e[2]=w-c*l,e[6]=g+m*l,e[10]=o*A}else if(t.order==="YXZ"){let c=A*h,m=A*f,g=l*h,w=l*f;e[0]=c+w*a,e[4]=g*a-m,e[8]=o*l,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=m*a-g,e[6]=w+c*a,e[10]=o*A}else if(t.order==="ZXY"){let c=A*h,m=A*f,g=l*h,w=l*f;e[0]=c-w*a,e[4]=-o*f,e[8]=g+m*a,e[1]=m+g*a,e[5]=o*h,e[9]=w-c*a,e[2]=-o*l,e[6]=a,e[10]=o*A}else if(t.order==="ZYX"){let c=o*h,m=o*f,g=a*h,w=a*f;e[0]=A*h,e[4]=g*l-m,e[8]=c*l+w,e[1]=A*f,e[5]=w*l+c,e[9]=m*l-g,e[2]=-l,e[6]=a*A,e[10]=o*A}else if(t.order==="YZX"){let c=o*A,m=o*l,g=a*A,w=a*l;e[0]=A*h,e[4]=w-c*f,e[8]=g*f+m,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=m*f+g,e[10]=c-w*f}else if(t.order==="XZY"){let c=o*A,m=o*l,g=a*A,w=a*l;e[0]=A*h,e[4]=-f,e[8]=l*h,e[1]=c*f+w,e[5]=o*h,e[9]=m*f-g,e[2]=g*f-m,e[6]=a*h,e[10]=w*f+c}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(hu,t,uu)}lookAt(t,e,n){let s=this.elements;return je.subVectors(t,e),je.lengthSq()===0&&(je.z=1),je.normalize(),ei.crossVectors(n,je),ei.lengthSq()===0&&(Math.abs(n.z)===1?je.x+=1e-4:je.z+=1e-4,je.normalize(),ei.crossVectors(n,je)),ei.normalize(),_r.crossVectors(je,ei),s[0]=ei.x,s[4]=_r.x,s[8]=je.x,s[1]=ei.y,s[5]=_r.y,s[9]=je.y,s[2]=ei.z,s[6]=_r.z,s[10]=je.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],A=n[8],l=n[12],h=n[1],f=n[5],c=n[9],m=n[13],g=n[2],w=n[6],p=n[10],d=n[14],S=n[3],R=n[7],b=n[11],y=n[15],x=s[0],u=s[4],v=s[8],T=s[12],C=s[1],F=s[5],L=s[9],E=s[13],I=s[2],Q=s[6],D=s[10],G=s[14],V=s[3],H=s[7],K=s[11],Y=s[15];return r[0]=o*x+a*C+A*I+l*V,r[4]=o*u+a*F+A*Q+l*H,r[8]=o*v+a*L+A*D+l*K,r[12]=o*T+a*E+A*G+l*Y,r[1]=h*x+f*C+c*I+m*V,r[5]=h*u+f*F+c*Q+m*H,r[9]=h*v+f*L+c*D+m*K,r[13]=h*T+f*E+c*G+m*Y,r[2]=g*x+w*C+p*I+d*V,r[6]=g*u+w*F+p*Q+d*H,r[10]=g*v+w*L+p*D+d*K,r[14]=g*T+w*E+p*G+d*Y,r[3]=S*x+R*C+b*I+y*V,r[7]=S*u+R*F+b*Q+y*H,r[11]=S*v+R*L+b*D+y*K,r[15]=S*T+R*E+b*G+y*Y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],A=t[9],l=t[13],h=t[2],f=t[6],c=t[10],m=t[14],g=t[3],w=t[7],p=t[11],d=t[15],S=A*m-l*c,R=a*m-l*f,b=a*c-A*f,y=o*m-l*h,x=o*c-A*h,u=o*f-a*h;return e*(w*S-p*R+d*b)-n*(g*S-p*y+d*x)+s*(g*R-w*y+d*u)-r*(g*b-w*x+p*u)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],A=t[2],l=t[6],h=t[10];return e*(o*h-a*l)-n*(r*h-a*A)+s*(r*l-o*A)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],A=t[6],l=t[7],h=t[8],f=t[9],c=t[10],m=t[11],g=t[12],w=t[13],p=t[14],d=t[15],S=e*a-n*o,R=e*A-s*o,b=e*l-r*o,y=n*A-s*a,x=n*l-r*a,u=s*l-r*A,v=h*w-f*g,T=h*p-c*g,C=h*d-m*g,F=f*p-c*w,L=f*d-m*w,E=c*d-m*p,I=S*E-R*L+b*F+y*C-x*T+u*v;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Q=1/I;return t[0]=(a*E-A*L+l*F)*Q,t[1]=(s*L-n*E-r*F)*Q,t[2]=(w*u-p*x+d*y)*Q,t[3]=(c*x-f*u-m*y)*Q,t[4]=(A*C-o*E-l*T)*Q,t[5]=(e*E-s*C+r*T)*Q,t[6]=(p*b-g*u-d*R)*Q,t[7]=(h*u-c*b+m*R)*Q,t[8]=(o*L-a*C+l*v)*Q,t[9]=(n*C-e*L-r*v)*Q,t[10]=(g*x-w*b+d*S)*Q,t[11]=(f*b-h*x-m*S)*Q,t[12]=(a*T-o*F-A*v)*Q,t[13]=(e*F-n*T+s*v)*Q,t[14]=(w*R-g*y-p*S)*Q,t[15]=(h*y-f*R+c*S)*Q,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,A=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*A,l*A+s*a,0,l*a+s*A,h*a+n,h*A-s*o,0,l*A-s*a,h*A+s*o,r*A*A+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,A=e._w,l=r+r,h=o+o,f=a+a,c=r*l,m=r*h,g=r*f,w=o*h,p=o*f,d=a*f,S=A*l,R=A*h,b=A*f,y=n.x,x=n.y,u=n.z;return s[0]=(1-(w+d))*y,s[1]=(m+b)*y,s[2]=(g-R)*y,s[3]=0,s[4]=(m-b)*x,s[5]=(1-(c+d))*x,s[6]=(p+S)*x,s[7]=0,s[8]=(g+R)*u,s[9]=(p-S)*u,s[10]=(1-(c+w))*u,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Qi.set(s[0],s[1],s[2]).length(),a=Qi.set(s[4],s[5],s[6]).length(),A=Qi.set(s[8],s[9],s[10]).length();r<0&&(o=-o),pn.copy(this);let l=1/o,h=1/a,f=1/A;return pn.elements[0]*=l,pn.elements[1]*=l,pn.elements[2]*=l,pn.elements[4]*=h,pn.elements[5]*=h,pn.elements[6]*=h,pn.elements[8]*=f,pn.elements[9]*=f,pn.elements[10]*=f,e.setFromRotationMatrix(pn),n.x=o,n.y=a,n.z=A,this}makePerspective(t,e,n,s,r,o,a=An,A=!1){let l=this.elements,h=2*r/(e-t),f=2*r/(n-s),c=(e+t)/(e-t),m=(n+s)/(n-s),g,w;if(A)g=r/(o-r),w=o*r/(o-r);else if(a===An)g=-(o+r)/(o-r),w=-2*o*r/(o-r);else if(a===$i)g=-o/(o-r),w=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=c,l[12]=0,l[1]=0,l[5]=f,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=w,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=An,A=!1){let l=this.elements,h=2/(e-t),f=2/(n-s),c=-(e+t)/(e-t),m=-(n+s)/(n-s),g,w;if(A)g=1/(o-r),w=o/(o-r);else if(a===An)g=-2/(o-r),w=-(o+r)/(o-r);else if(a===$i)g=-1/(o-r),w=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=c,l[1]=0,l[5]=f,l[9]=0,l[13]=m,l[2]=0,l[6]=0,l[10]=g,l[14]=w,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Do.prototype.isMatrix4=!0;var le=Do,Qi=new z,pn=new le,hu=new z(0,0,0),uu=new z(1,1,1),ei=new z,_r=new z,je=new z,Cl=new le,Bl=new Dn,Kn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],A=s[1],l=s[5],h=s[9],f=s[2],c=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(c,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ae(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(A,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ae(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(A,r));break;case"ZYX":this._y=Math.asin(-ae(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(c,m),this._z=Math.atan2(A,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ae(A,-1,1)),Math.abs(A)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(c,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Cl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Cl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Bl.setFromEuler(this),this.setFromQuaternion(Bl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Kn.DEFAULT_ORDER="XYZ";var ns=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},fu=0,bl=new z,Oi=new Dn,Hn=new le,wr=new z,ws=new z,du=new z,pu=new Dn,Tl=new z(1,0,0),Il=new z(0,1,0),Dl=new z(0,0,1),Rl={type:"added"},mu={type:"removed"},Gi={type:"childadded",child:null},ka={type:"childremoved",child:null},Ha=!0,za=!0,Pe=class i extends In{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fu++}),this.uuid=or(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new z,e=new Kn,n=new Dn,s=new z(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new le},normalMatrix:{value:new Kt}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=Ha,this.matrixWorldAutoUpdate=za,this.matrixWorldNeedsUpdate=!1,this.layers=new ns,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Oi.setFromAxisAngle(t,e),this.quaternion.multiply(Oi),this}rotateOnWorldAxis(t,e){return Oi.setFromAxisAngle(t,e),this.quaternion.premultiply(Oi),this}rotateX(t){return this.rotateOnAxis(Tl,t)}rotateY(t){return this.rotateOnAxis(Il,t)}rotateZ(t){return this.rotateOnAxis(Dl,t)}translateOnAxis(t,e){return bl.copy(t).applyQuaternion(this.quaternion),this.position.add(bl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Tl,t)}translateY(t){return this.translateOnAxis(Il,t)}translateZ(t){return this.translateOnAxis(Dl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Hn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?wr.copy(t):wr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ws.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hn.lookAt(ws,wr,this.up):Hn.lookAt(wr,ws,this.up),this.quaternion.setFromRotationMatrix(Hn),s&&(Hn.extractRotation(s.matrixWorld),Oi.setFromRotationMatrix(Hn),this.quaternion.premultiply(Oi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ht("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Rl),Gi.child=t,this.dispatchEvent(Gi),Gi.child=null):Ht("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(mu),ka.child=t,this.dispatchEvent(ka),ka.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Hn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Hn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Hn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Rl),Gi.child=t,this.dispatchEvent(Gi),Gi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ws,t,du),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ws,pu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,A){return a[A.uuid]===void 0&&(a[A.uuid]=A.toJSON(t)),A.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let A=a.shapes;if(Array.isArray(A))for(let l=0,h=A.length;l<h;l++){let f=A[l];r(t.shapes,f)}else r(t.shapes,A)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let A=0,l=this.material.length;A<l;A++)a.push(r(t.materials,this.material[A]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let A=this.animations[a];s.animations.push(r(t.animations,A))}}if(e){let a=o(t.geometries),A=o(t.materials),l=o(t.textures),h=o(t.images),f=o(t.shapes),c=o(t.skeletons),m=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),A.length>0&&(n.materials=A),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),c.length>0&&(n.skeletons=c),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let A=[];for(let l in a){let h=a[l];delete h.metadata,A.push(h)}return A}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return bn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ha}static set DEFAULT_MATRIX_AUTO_UPDATE(t){bn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ha=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return bn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),za}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){bn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),za=t}};Pe.DEFAULT_UP=new z(0,1,0);var Je=class extends Pe{constructor(){super(),this.isGroup=!0,this.type="Group"}},gu={type:"move"},is=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Je,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Je,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Je,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,A=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let w of t.hand.values()){let p=e.getJointPose(w,n),d=this._getHandJoint(l,w);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],c=h.position.distanceTo(f.position),m=.02,g=.005;l.inputState.pinching&&c>m+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&c<=m-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else A!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(A.matrix.fromArray(r.transform.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale),A.matrixWorldNeedsUpdate=!0,r.linearVelocity?(A.hasLinearVelocity=!0,A.linearVelocity.copy(r.linearVelocity)):A.hasLinearVelocity=!1,r.angularVelocity?(A.hasAngularVelocity=!0,A.angularVelocity.copy(r.angularVelocity)):A.hasAngularVelocity=!1,A.eventsEnabled&&A.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(gu)))}return a!==null&&(a.visible=s!==null),A!==null&&(A.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Je;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},kc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mn={h:0,s:0,l:0},_i={h:0,s:0,l:0};function Va(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Dt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=tn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,se.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=se.workingColorSpace){return this.r=t,this.g=e,this.b=n,se.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=se.workingColorSpace){if(t=ru(t,1),e=ae(e,0,1),n=ae(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Va(o,r,t+1/3),this.g=Va(o,r,t),this.b=Va(o,r,t-1/3)}return se.colorSpaceToWorking(this,s),this}setStyle(t,e=tn){function n(r){r!==void 0&&parseFloat(r)<1&&zt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:zt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=tn){let n=kc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Jn(t.r),this.g=Jn(t.g),this.b=Jn(t.b),this}copyLinearToSRGB(t){return this.r=Zi(t.r),this.g=Zi(t.g),this.b=Zi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=tn){return se.workingToColorSpace(He.copy(this),t),Math.round(ae(He.r*255,0,255))*65536+Math.round(ae(He.g*255,0,255))*256+Math.round(ae(He.b*255,0,255))}getHexString(t=tn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=se.workingColorSpace){se.workingToColorSpace(He.copy(this),e);let n=He.r,s=He.g,r=He.b,o=Math.max(n,s,r),a=Math.min(n,s,r),A,l,h=(a+o)/2;if(a===o)A=0,l=0;else{let f=o-a;switch(l=h<=.5?f/(o+a):f/(2-o-a),o){case n:A=(s-r)/f+(s<r?6:0);break;case s:A=(r-n)/f+2;break;case r:A=(n-s)/f+4;break}A/=6}return t.h=A,t.s=l,t.l=h,t}getRGB(t,e=se.workingColorSpace){return se.workingToColorSpace(He.copy(this),e),t.r=He.r,t.g=He.g,t.b=He.b,t}getStyle(t=tn){se.workingToColorSpace(He.copy(this),t);let e=He.r,n=He.g,s=He.b;return t!==tn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(mn),this.setHSL(mn.h+t,mn.s+e,mn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(mn),t.getHSL(_i),mn.s===0&&(mn.h=_i.h),_i.s===0&&(_i.h=mn.h);let n=La(mn.h,_i.h,e),s=La(mn.s,_i.s,e),r=La(mn.l,_i.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},He=new Dt;Dt.NAMES=kc;var yi=class extends Pe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Kn,this.environmentIntensity=1,this.environmentRotation=new Kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},gn=new z,zn=new z,Wa=new z,Vn=new z,ki=new z,Hi=new z,Pl=new z,Ya=new z,Ja=new z,Ka=new z,Xa=new de,qa=new de,Za=new de,Rs=class i{constructor(t=new z,e=new z,n=new z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),gn.subVectors(t,e),s.cross(gn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){gn.subVectors(s,e),zn.subVectors(n,e),Wa.subVectors(t,e);let o=gn.dot(gn),a=gn.dot(zn),A=gn.dot(Wa),l=zn.dot(zn),h=zn.dot(Wa),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let c=1/f,m=(l*A-a*h)*c,g=(o*h-a*A)*c;return r.set(1-m-g,g,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Vn)===null?!1:Vn.x>=0&&Vn.y>=0&&Vn.x+Vn.y<=1}static getInterpolation(t,e,n,s,r,o,a,A){return this.getBarycoord(t,e,n,s,Vn)===null?(A.x=0,A.y=0,"z"in A&&(A.z=0),"w"in A&&(A.w=0),null):(A.setScalar(0),A.addScaledVector(r,Vn.x),A.addScaledVector(o,Vn.y),A.addScaledVector(a,Vn.z),A)}static getInterpolatedAttribute(t,e,n,s,r,o){return Xa.setScalar(0),qa.setScalar(0),Za.setScalar(0),Xa.fromBufferAttribute(t,e),qa.fromBufferAttribute(t,n),Za.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Xa,r.x),o.addScaledVector(qa,r.y),o.addScaledVector(Za,r.z),o}static isFrontFacing(t,e,n,s){return gn.subVectors(n,e),zn.subVectors(t,e),gn.cross(zn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return gn.subVectors(this.c,this.b),zn.subVectors(this.a,this.b),gn.cross(zn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;ki.subVectors(s,n),Hi.subVectors(r,n),Ya.subVectors(t,n);let A=ki.dot(Ya),l=Hi.dot(Ya);if(A<=0&&l<=0)return e.copy(n);Ja.subVectors(t,s);let h=ki.dot(Ja),f=Hi.dot(Ja);if(h>=0&&f<=h)return e.copy(s);let c=A*f-h*l;if(c<=0&&A>=0&&h<=0&&A-h>0)return o=A/(A-h),e.copy(n).addScaledVector(ki,o);Ka.subVectors(t,r);let m=ki.dot(Ka),g=Hi.dot(Ka);if(g>=0&&m<=g)return e.copy(r);let w=m*l-A*g;if(w<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(Hi,a);let p=h*g-m*f;if(p<=0&&f-h>=0&&m-g>=0)return Pl.subVectors(r,s),a=(f-h)/(f-h+(m-g)),e.copy(s).addScaledVector(Pl,a);let d=1/(p+w+c);return o=w*d,a=c*d,e.copy(n).addScaledVector(ki,o).addScaledVector(Hi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Rn=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(xn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(xn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=xn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,xn):xn.fromBufferAttribute(r,o),xn.applyMatrix4(t.matrixWorld),this.expandByPoint(xn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Mr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Mr.copy(n.boundingBox)),Mr.applyMatrix4(t.matrixWorld),this.union(Mr)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,xn),xn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Ms),vr.subVectors(this.max,Ms),zi.subVectors(t.a,Ms),Vi.subVectors(t.b,Ms),Wi.subVectors(t.c,Ms),!ja(xu,zi,Vi,Wi,vr)))return!1;ni.subVectors(Vi,zi),ii.subVectors(Wi,Vi),wi.subVectors(zi,Wi);let e=[0,-ni.z,ni.y,0,-ii.z,ii.y,0,-wi.z,wi.y,ni.z,0,-ni.x,ii.z,0,-ii.x,wi.z,0,-wi.x,-ni.y,ni.x,0,-ii.y,ii.x,0,-wi.y,wi.x,0];return ja(e,zi,Vi,Wi,vr)?(Er.crossVectors(ni,ii),e=[Er.x,Er.y,Er.z],ja(e,zi,Vi,Wi,vr)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,xn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(xn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Wn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Wn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Wn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Wn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Wn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Wn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Wn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Wn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Wn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Wn=[new z,new z,new z,new z,new z,new z,new z,new z],xn=new z,Mr=new Rn,zi=new z,Vi=new z,Wi=new z,ni=new z,ii=new z,wi=new z,Ms=new z,vr=new z,Er=new z,Mi=new z,xu=[1,0,0,0,1,0,0,0,1];function ja(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Mi.fromArray(i,r);let a=s.x*Math.abs(Mi.x)+s.y*Math.abs(Mi.y)+s.z*Math.abs(Mi.z),A=t.dot(Mi),l=e.dot(Mi),h=n.dot(Mi);if(Math.max(-Math.max(A,l,h),Math.min(A,l,h))>a)return!1}return!0}var Te=new z,yr=new Nt,_u=0,Ie=class extends In{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_u++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Lc,this.updateRanges=[],this.gpuType=qe,this.version=0,this._normalizationScale=t!==void 0?FA(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)yr.fromBufferAttribute(this,e),yr.applyMatrix3(t),this.setXY(e,yr.x,yr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix3(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix4(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyNormalMatrix(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.transformDirection(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ou(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):au(t,this.array)}};var Si=class extends Ie{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ci=class extends Ie{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var me=class extends Ie{constructor(t,e,n){super(new Float32Array(t),e,n)}},wu=new Rn,vs=new z,$a=new z,Pn=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):wu.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;vs.subVectors(t,this.center);let e=vs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(vs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):($a.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(vs.copy(t.center).add($a)),this.expandByPoint(vs.copy(t.center).sub($a))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Mu=0,an=new le,tA=new Pe,Yi=new z,$e=new Rn,Es=new Rn,Sn=new z,Sr=new z,Cr=new z,Ce=class i extends In{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Mu++}),this.uuid=or(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(nu(t)?Ci:Si)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Kt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return an.makeRotationFromQuaternion(t),this.applyMatrix4(an),this}rotateX(t){return an.makeRotationX(t),this.applyMatrix4(an),this}rotateY(t){return an.makeRotationY(t),this.applyMatrix4(an),this}rotateZ(t){return an.makeRotationZ(t),this.applyMatrix4(an),this}translate(t,e,n){return an.makeTranslation(t,e,n),this.applyMatrix4(an),this}scale(t,e,n){return an.makeScale(t,e,n),this.applyMatrix4(an),this}lookAt(t){return tA.lookAt(t),tA.updateMatrix(),this.applyMatrix4(tA.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Yi).negate(),this.translate(Yi.x,Yi.y,Yi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new me(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Rn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ht("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];$e.setFromBufferAttribute(r),this.morphTargetsRelative?(Sr.addVectors(this.boundingBox.min,$e.min),Cr.addVectors(this.boundingBox.max,$e.max),this.boundingBox.expandByPoint(Sr),this.boundingBox.expandByPoint(Cr)):(this.boundingBox.expandByPoint($e.min),this.boundingBox.expandByPoint($e.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ht('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ht("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let n=this.boundingSphere.center;if($e.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Es.setFromBufferAttribute(a),this.morphTargetsRelative?(Sr.addVectors($e.min,Es.min),Cr.addVectors($e.max,Es.max),$e.expandByPoint(Sr),$e.expandByPoint(Cr)):($e.expandByPoint(Es.min),$e.expandByPoint(Es.max))}$e.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Sn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Sn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],A=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Sn.fromBufferAttribute(a,l),A&&(Yi.fromBufferAttribute(t,l),Sn.add(Yi)),s=Math.max(s,n.distanceToSquared(Sn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ht('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ht("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Ie(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],A=[],l=new Uint8Array(n.count);for(let T=0;T<n.count;T++)a[T]=new z,A[T]=new z;let h=new z,f=new z,c=new z,m=new Nt,g=new Nt,w=new Nt,p=new z,d=new z;function S(T,C,F){l[T]=l[C]=l[F]=1,h.fromBufferAttribute(n,T),f.fromBufferAttribute(n,C),c.fromBufferAttribute(n,F),m.fromBufferAttribute(r,T),g.fromBufferAttribute(r,C),w.fromBufferAttribute(r,F),f.sub(h),c.sub(h),g.sub(m),w.sub(m);let L=1/(g.x*w.y-w.x*g.y);isFinite(L)&&(p.copy(f).multiplyScalar(w.y).addScaledVector(c,-g.y).multiplyScalar(L),d.copy(c).multiplyScalar(g.x).addScaledVector(f,-w.x).multiplyScalar(L),a[T].add(p),a[C].add(p),a[F].add(p),A[T].add(d),A[C].add(d),A[F].add(d))}let R=this.groups;R.length===0&&(R=[{start:0,count:t.count}]);for(let T=0,C=R.length;T<C;++T){let F=R[T],L=F.start,E=F.count;for(let I=L,Q=Math.min(t.count,L+E);I<Q;I+=3)S(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let b=new z,y=new z,x=new z,u=new z;function v(T){x.fromBufferAttribute(s,T),u.copy(x);let C=a[T];b.copy(C),b.sub(x.multiplyScalar(x.dot(C))).normalize(),b.lengthSq()===0&&(Math.abs(u.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(u,b).normalize()),y.crossVectors(u,C);let L=y.dot(A[T])<0?-1:1;o.setXYZW(T,b.x,b.y,b.z,L)}for(let T=0,C=n.count;T<C;++T)l[T]&&v(T);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ie(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let c=0,m=n.count;c<m;c++)n.setXYZ(c,0,0,0);let s=new z,r=new z,o=new z,a=new z,A=new z,l=new z,h=new z,f=new z;if(t)for(let c=0,m=t.count;c<m;c+=3){let g=t.getX(c+0),w=t.getX(c+1),p=t.getX(c+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,w),o.fromBufferAttribute(e,p),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,g),A.fromBufferAttribute(n,w),l.fromBufferAttribute(n,p),a.add(h),A.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(w,A.x,A.y,A.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let c=0,m=e.count;c<m;c+=3)s.fromBufferAttribute(e,c+0),r.fromBufferAttribute(e,c+1),o.fromBufferAttribute(e,c+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(c+0,h.x,h.y,h.z),n.setXYZ(c+1,h.x,h.y,h.z),n.setXYZ(c+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Sn.fromBufferAttribute(t,e),Sn.normalize(),t.setXYZ(e,Sn.x,Sn.y,Sn.z)}toNonIndexed(){function t(a,A){let l=a.array,h=a.itemSize,f=a.normalized,c=new l.constructor(A.length*h),m=0,g=0;for(let w=0,p=A.length;w<p;w++){a.isInterleavedBufferAttribute?m=A[w]*a.data.stride+a.offset:m=A[w]*h;for(let d=0;d<h;d++)c[g++]=l[m++]}return new Ie(c,h,f)}if(this.index===null)return zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let A=s[a],l=t(A,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let A=[],l=r[a];for(let h=0,f=l.length;h<f;h++){let c=l[h],m=t(c,n);A.push(m)}e.morphAttributes[a]=A}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,A=o.length;a<A;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let A=this.parameters;for(let l in A)A[l]!==void 0&&(t[l]=A[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let A in n){let l=n[A];t.data.attributes[A]=l.toJSON(t.data)}let s={},r=!1;for(let A in this.morphAttributes){let l=this.morphAttributes[A],h=[];for(let f=0,c=l.length;f<c;f++){let m=l[f];h.push(m.toJSON(t.data))}h.length>0&&(s[A]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],f=r[l];for(let c=0,m=f.length;c<m;c++)h.push(f[c].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let A=t.boundingSphere;return A!==null&&(this.boundingSphere=A.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var eA=new z,vu=new z,Eu=new Kt,en=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=eA.subVectors(n,e).cross(vu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(eA),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Eu.getNormalMatrix(t),s=this.coplanarPoint(eA).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},yu=0,_n=class extends In{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yu++}),this.uuid=or(),this.name="",this.type="Material",this.blending=ls,this.side=hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xA,this.blendDst=_A,this.blendEquation=Pi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Dt(0,0,0),this.blendAlpha=0,this.depthFunc=ji,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ic,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qr,this.stencilZFail=qr,this.stencilZPass=qr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){zt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let A=r[a];delete A.metadata,o.push(A)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Dt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new en().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Nt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Nt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Yn=new z,nA=new z,Br=new z,br=new z,Bi=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Yn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Yn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Yn.copy(this.origin).addScaledVector(this.direction,e),Yn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){nA.copy(t).add(e).multiplyScalar(.5),Br.copy(e).sub(t).normalize(),br.copy(this.origin).sub(nA);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Br),a=br.dot(this.direction),A=-br.dot(Br),l=br.lengthSq(),h=Math.abs(1-o*o),f,c,m,g;if(h>0)if(f=o*A-a,c=o*a-A,g=r*h,f>=0)if(c>=-g)if(c<=g){let w=1/h;f*=w,c*=w,m=f*(f+o*c+2*a)+c*(o*f+c+2*A)+l}else c=r,f=Math.max(0,-(o*c+a)),m=-f*f+c*(c+2*A)+l;else c=-r,f=Math.max(0,-(o*c+a)),m=-f*f+c*(c+2*A)+l;else c<=-g?(f=Math.max(0,-(-o*r+a)),c=f>0?-r:Math.min(Math.max(-r,-A),r),m=-f*f+c*(c+2*A)+l):c<=g?(f=0,c=Math.min(Math.max(-r,-A),r),m=c*(c+2*A)+l):(f=Math.max(0,-(o*r+a)),c=f>0?r:Math.min(Math.max(-r,-A),r),m=-f*f+c*(c+2*A)+l);else c=o>0?-r:r,f=Math.max(0,-(o*c+a)),m=-f*f+c*(c+2*A)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(nA).addScaledVector(Br,c),m}intersectSphere(t,e){if(t.radius<0)return null;Yn.subVectors(t.center,this.origin);let n=Yn.dot(this.direction),s=Yn.dot(Yn)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,A=n+o;return A<0?null:a<0?this.at(A,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,A,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,c=this.origin;return l>=0?(n=(t.min.x-c.x)*l,s=(t.max.x-c.x)*l):(n=(t.max.x-c.x)*l,s=(t.min.x-c.x)*l),h>=0?(r=(t.min.y-c.y)*h,o=(t.max.y-c.y)*h):(r=(t.max.y-c.y)*h,o=(t.min.y-c.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-c.z)*f,A=(t.max.z-c.z)*f):(a=(t.max.z-c.z)*f,A=(t.min.z-c.z)*f),n>A||a>s)||((a>n||n!==n)&&(n=a),(A<s||s!==s)&&(s=A),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Yn)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,A=a.x,l=a.y,h=a.z,f=t.x-o.x,c=t.y-o.y,m=t.z-o.z,g=e.x-o.x,w=e.y-o.y,p=e.z-o.z,d=n.x-o.x,S=n.y-o.y,R=n.z-o.z,b=Math.abs(A),y=Math.abs(l),x=Math.abs(h),u,v,T,C,F,L,E,I,Q,D,G,V;if(b>=y&&b>=x?(T=A,L=f,Q=g,V=d,A>=0?(u=l,v=h,C=c,F=m,E=w,I=p,D=S,G=R):(u=h,v=l,C=m,F=c,E=p,I=w,D=R,G=S)):y>=x?(T=l,L=c,Q=w,V=S,l>=0?(u=h,v=A,C=m,F=f,E=p,I=g,D=R,G=d):(u=A,v=h,C=f,F=m,E=g,I=p,D=d,G=R)):(T=h,L=m,Q=p,V=R,h>=0?(u=A,v=l,C=f,F=c,E=g,I=w,D=d,G=S):(u=l,v=A,C=c,F=f,E=w,I=g,D=S,G=d)),T===0)return null;let H=u/T,K=v/T,Y=1/T,j=C-H*L,q=F-K*L,k=E-H*Q,it=I-K*Q,nt=D-H*V,xt=G-K*V,lt=nt*it-xt*k,Bt=j*xt-q*nt,ce=k*q-it*j;if(s){if(lt<0||Bt<0||ce<0)return null}else if((lt<0||Bt<0||ce<0)&&(lt>0||Bt>0||ce>0))return null;let Lt=lt+Bt+ce;if(Lt===0)return null;let ee=Y*(lt*L+Bt*Q+ce*V);return(Lt>0?ee<0:ee>0)?null:this.at(ee/Lt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ss=class extends _n{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.combine=wA,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Ul=new le,vi=new Bi,Tr=new Pn,Fl=new z,Ir=new z,Dr=new z,Rr=new z,Ll=new z,Nl=new z,Ql=new z,Pr=new Nt,Ur=new Nt,Fr=new Nt,iA=new de,Lr=new de,Ol=new z,Nr=new z,ve=class extends Pe{constructor(t=new Ce,e=new ss){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let A=this.morphTargetInfluences;if(o&&A){Lr.setScalar(0);for(let l=0,h=o.length;l<h;l++){let f=A[l];f!==0&&(iA.fromBufferAttribute(o[l],e),a?Lr.addScaledVector(iA,f):Lr.addScaledVector(iA.sub(n),f))}n.add(Lr)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Tr.copy(n.boundingSphere),Tr.applyMatrix4(r),vi.copy(t.ray).recast(t.near),!(Tr.containsPoint(vi.origin)===!1&&(vi.intersectSphere(Tr,Fl)===null||vi.origin.distanceToSquared(Fl)>(t.far-t.near)**2))&&(Ul.copy(r).invert(),vi.copy(t.ray).applyMatrix4(Ul),!(n.boundingBox!==null&&vi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,vi)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,A=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,c=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,w=c.length;g<w;g++){let p=c[g],d=o[p.materialIndex],S=Math.max(p.start,m.start),R=Math.min(a.count,Math.min(p.start+p.count,m.start+m.count));for(let b=S,y=R;b<y;b+=3){let x=a.getX(b),u=a.getX(b+1),v=a.getX(b+2);s=Qr(this,d,t,n,l,h,f,x,u,v),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,m.start),w=Math.min(a.count,m.start+m.count);for(let p=g,d=w;p<d;p+=3){let S=a.getX(p),R=a.getX(p+1),b=a.getX(p+2);s=Qr(this,o,t,n,l,h,f,S,R,b),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(A!==void 0)if(Array.isArray(o))for(let g=0,w=c.length;g<w;g++){let p=c[g],d=o[p.materialIndex],S=Math.max(p.start,m.start),R=Math.min(A.count,Math.min(p.start+p.count,m.start+m.count));for(let b=S,y=R;b<y;b+=3){let x=b,u=b+1,v=b+2;s=Qr(this,d,t,n,l,h,f,x,u,v),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,m.start),w=Math.min(A.count,m.start+m.count);for(let p=g,d=w;p<d;p+=3){let S=p,R=p+1,b=p+2;s=Qr(this,o,t,n,l,h,f,S,R,b),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Su(i,t,e,n,s,r,o,a){let A;if(t.side===Ne?A=n.intersectTriangle(o,r,s,!0,a):A=n.intersectTriangle(s,r,o,t.side===hi,a),A===null)return null;Nr.copy(a),Nr.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Nr);return l<e.near||l>e.far?null:{distance:l,point:Nr.clone(),object:i}}function Qr(i,t,e,n,s,r,o,a,A,l){i.getVertexAttribute("position",a,Ir),i.getVertexAttribute("position",A,Dr),i.getVertexAttribute("position",l,Rr);let h=Su(i,t,e,n,Ir,Dr,Rr,Ol);if(h){let f=new z;Rs.getBarycoord(Ol,Ir,Dr,Rr,f),s&&(i.getVertexAttribute("uv",a,Pr),i.getVertexAttribute("uv",A,Ur),i.getVertexAttribute("uv",l,Fr),h.uv=new Nt().addScaledVector(Pr,f.x).addScaledVector(Ur,f.y).addScaledVector(Fr,f.z)),r&&(i.getVertexAttribute("uv1",a,Pr),i.getVertexAttribute("uv1",A,Ur),i.getVertexAttribute("uv1",l,Fr),h.uv1=new Nt().addScaledVector(Pr,f.x).addScaledVector(Ur,f.y).addScaledVector(Fr,f.z)),o&&(i.getVertexAttribute("normal",a,Ll),i.getVertexAttribute("normal",A,Nl),i.getVertexAttribute("normal",l,Ql),h.normal=new z().addScaledVector(Ll,f.x).addScaledVector(Nl,f.y).addScaledVector(Ql,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let c={a,b:A,c:l,normal:new z,materialIndex:0};Rs.getNormal(Ir,Dr,Rr,c.normal),h.face=c,h.barycoord=f}return h}var Ps=class extends Ke{constructor(t=null,e=1,n=1,s,r,o,a,A,l=ye,h=ye,f,c){super(null,o,a,A,l,h,s,r,f,c),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ri=class extends Ie{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ji=new le,Gl=new le,Or=[],kl=new Rn,Cu=new le,ys=new ve,Ss=new Pn,wn=class extends ve{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ri(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Cu)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Rn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ji),kl.copy(t.boundingBox).applyMatrix4(Ji),this.boundingBox.union(kl)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Pn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ji),Ss.copy(t.boundingSphere).applyMatrix4(Ji),this.boundingSphere.union(Ss)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(ys.geometry=this.geometry,ys.material=this.material,ys.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ss.copy(this.boundingSphere),Ss.applyMatrix4(n),t.ray.intersectsSphere(Ss)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ji),Gl.multiplyMatrices(n,Ji),ys.matrixWorld=Gl,ys.raycast(t,Or);for(let o=0,a=Or.length;o<a;o++){let A=Or[o];A.instanceId=r,A.object=this,e.push(A)}Or.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ri(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ps(new Float32Array(s*this.count),s,this.count,Lo,qe));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,A=s*t;return r[A]=a,r.set(n,A+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ei=new Pn,Bu=new Nt(.5,.5),Gr=new z,oi=class{constructor(t=new en,e=new en,n=new en,s=new en,r=new en,o=new en){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=An,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],A=r[2],l=r[3],h=r[4],f=r[5],c=r[6],m=r[7],g=r[8],w=r[9],p=r[10],d=r[11],S=r[12],R=r[13],b=r[14],y=r[15];if(s[0].setComponents(l-o,m-h,d-g,y-S).normalize(),s[1].setComponents(l+o,m+h,d+g,y+S).normalize(),s[2].setComponents(l+a,m+f,d+w,y+R).normalize(),s[3].setComponents(l-a,m-f,d-w,y-R).normalize(),n)s[4].setComponents(A,c,p,b).normalize(),s[5].setComponents(l-A,m-c,d-p,y-b).normalize();else if(s[4].setComponents(l-A,m-c,d-p,y-b).normalize(),e===An)s[5].setComponents(l+A,m+c,d+p,y+b).normalize();else if(e===$i)s[5].setComponents(A,c,p,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ei.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ei.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ei)}intersectsSprite(t){Ei.center.set(0,0,0);let e=Bu.distanceTo(t.center);return Ei.radius=.7071067811865476+e,Ei.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ei)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Gr.x=s.normal.x>0?t.max.x:t.min.x,Gr.y=s.normal.y>0?t.max.y:t.min.y,Gr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Gr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Hl=new le,ho=class i{constructor(){this.coordinateSystem=An,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Hl.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new oi),n[s].setFromProjectionMatrix(Hl,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new oi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var rs=class extends _n{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Dt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},uo=new z,fo=new z,zl=new le,Cs=new Bi,kr=new Pn,sA=new z,Vl=new z,po=class extends Pe{constructor(t=new Ce,e=new rs){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)uo.fromBufferAttribute(e,s-1),fo.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=uo.distanceTo(fo);t.setAttribute("lineDistance",new me(n,1))}else zt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),kr.copy(n.boundingSphere),kr.applyMatrix4(s),kr.radius+=r,t.ray.intersectsSphere(kr)===!1)return;zl.copy(s).invert(),Cs.copy(t.ray).applyMatrix4(zl);let a=r/s.getMaxScaleOnAxis(),A=a*a,l=this.isLineSegments?2:1,h=n.index,c=n.attributes.position;if(h!==null){let m=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let w=m,p=g-1;w<p;w+=l){let d=h.getX(w),S=h.getX(w+1),R=Hr(this,t,Cs,A,d,S,w);R&&e.push(R)}if(this.isLineLoop){let w=h.getX(g-1),p=h.getX(m),d=Hr(this,t,Cs,A,w,p,g-1);d&&e.push(d)}}else{let m=Math.max(0,o.start),g=Math.min(c.count,o.start+o.count);for(let w=m,p=g-1;w<p;w+=l){let d=Hr(this,t,Cs,A,w,w+1,w);d&&e.push(d)}if(this.isLineLoop){let w=Hr(this,t,Cs,A,g-1,m,g-1);w&&e.push(w)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Hr(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(uo.fromBufferAttribute(a,s),fo.fromBufferAttribute(a,r),e.distanceSqToSegment(uo,fo,sA,Vl)>n)return;sA.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(sA);if(!(l<t.near||l>t.far))return{distance:l,point:Vl.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Wl=new z,Yl=new z,Us=class extends po{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Wl.fromBufferAttribute(e,s),Yl.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Wl.distanceTo(Yl);t.setAttribute("lineDistance",new me(n,1))}else zt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var mo=class extends _n{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Dt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Jl=new le,cA=new Bi,zr=new Pn,Vr=new z,Fs=class extends Pe{constructor(t=new Ce,e=new mo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),zr.copy(n.boundingSphere),zr.applyMatrix4(s),zr.radius+=r,t.ray.intersectsSphere(zr)===!1)return;Jl.copy(s).invert(),cA.copy(t.ray).applyMatrix4(Jl);let a=r/s.getMaxScaleOnAxis(),A=a*a,l=n.index,f=n.attributes.position;if(l!==null){let c=Math.max(0,o.start),m=Math.min(l.count,o.start+o.count);for(let g=c,w=m;g<w;g++){let p=l.getX(g);Vr.fromBufferAttribute(f,p),Kl(Vr,p,A,s,t,e,this)}}else{let c=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let g=c,w=m;g<w;g++)Vr.fromBufferAttribute(f,g),Kl(Vr,g,A,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Kl(i,t,e,n,s,r,o){let a=cA.distanceSqToPoint(i);if(a<e){let A=new z;cA.closestPointToPoint(i,A),A.applyMatrix4(n);let l=s.ray.origin.distanceTo(A);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:A,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Ls=class extends Ke{constructor(t=[],e=Zn,n,s,r,o,a,A,l,h){super(t,e,n,s,r,o,a,A,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var Xn=class extends Ke{constructor(t,e,n=Mn,s,r,o,a=ye,A=ye,l,h=Tn,f=1){if(h!==Tn&&h!==Qn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let c={width:t,height:e,depth:f};super(c,s,r,o,a,A,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new es(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ns=class extends Xn{constructor(t,e=Mn,n=Zn,s,r,o=ye,a=ye,A,l=Tn){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,A,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Qs=class extends Ke{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Un=class i extends Ce{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let A=[],l=[],h=[],f=[],c=0,m=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(A),this.setAttribute("position",new me(l,3)),this.setAttribute("normal",new me(h,3)),this.setAttribute("uv",new me(f,2));function g(w,p,d,S,R,b,y,x,u,v,T){let C=b/u,F=y/v,L=b/2,E=y/2,I=x/2,Q=u+1,D=v+1,G=0,V=0,H=new z;for(let K=0;K<D;K++){let Y=K*F-E;for(let j=0;j<Q;j++){let q=j*C-L;H[w]=q*S,H[p]=Y*R,H[d]=I,l.push(H.x,H.y,H.z),H[w]=0,H[p]=0,H[d]=x>0?1:-1,h.push(H.x,H.y,H.z),f.push(j/u),f.push(1-K/v),G+=1}}for(let K=0;K<v;K++)for(let Y=0;Y<u;Y++){let j=c+Y+Q*K,q=c+Y+Q*(K+1),k=c+(Y+1)+Q*(K+1),it=c+(Y+1)+Q*K;A.push(j,q,it),A.push(q,k,it),V+=6}a.addGroup(m,V,T),m+=V,c+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Os=class i extends Ce{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],A=[],l=new z,h=new Nt;o.push(0,0,0),a.push(0,0,1),A.push(.5,.5);for(let f=0,c=3;f<=e;f++,c+=3){let m=n+f/e*s;l.x=t*Math.cos(m),l.y=t*Math.sin(m),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[c]/t+1)/2,h.y=(o[c+1]/t+1)/2,A.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new me(o,3)),this.setAttribute("normal",new me(a,3)),this.setAttribute("uv",new me(A,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},bi=class i extends Ce{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,A=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:A};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],c=[],m=[],g=0,w=[],p=n/2,d=0;S(),o===!1&&(t>0&&R(!0),e>0&&R(!1)),this.setIndex(h),this.setAttribute("position",new me(f,3)),this.setAttribute("normal",new me(c,3)),this.setAttribute("uv",new me(m,2));function S(){let b=new z,y=new z,x=0,u=(e-t)/n;for(let v=0;v<=r;v++){let T=[],C=v/r,F=C*(e-t)+t;for(let L=0;L<=s;L++){let E=L/s,I=E*A+a,Q=Math.sin(I),D=Math.cos(I);y.x=F*Q,y.y=-C*n+p,y.z=F*D,f.push(y.x,y.y,y.z),b.set(Q,u,D).normalize(),c.push(b.x,b.y,b.z),m.push(E,1-C),T.push(g++)}w.push(T)}for(let v=0;v<s;v++)for(let T=0;T<r;T++){let C=w[T][v],F=w[T+1][v],L=w[T+1][v+1],E=w[T][v+1];(t>0||T!==0)&&(h.push(C,F,E),x+=3),(e>0||T!==r-1)&&(h.push(F,L,E),x+=3)}l.addGroup(d,x,0),d+=x}function R(b){let y=g,x=new Nt,u=new z,v=0,T=b===!0?t:e,C=b===!0?1:-1;for(let L=1;L<=s;L++)f.push(0,p*C,0),c.push(0,C,0),m.push(.5,.5),g++;let F=g;for(let L=0;L<=s;L++){let I=L/s*A+a,Q=Math.cos(I),D=Math.sin(I);u.x=T*D,u.y=p*C,u.z=T*Q,f.push(u.x,u.y,u.z),c.push(0,C,0),x.x=Q*.5+.5,x.y=D*.5*C+.5,m.push(x.x,x.y),g++}for(let L=0;L<s;L++){let E=y+L,I=F+L;b===!0?h.push(I,I+1,E):h.push(I+1,I,E),v+=3}l.addGroup(d,v,b===!0?1:2),d+=v}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ai=class i extends Ce{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),A=Math.floor(s),l=a+1,h=A+1,f=t/a,c=e/A,m=[],g=[],w=[],p=[];for(let d=0;d<h;d++){let S=d*c-o;for(let R=0;R<l;R++){let b=R*f-r;g.push(b,-S,0),w.push(0,0,1),p.push(R/a),p.push(1-d/A)}}for(let d=0;d<A;d++)for(let S=0;S<a;S++){let R=S+l*d,b=S+l*(d+1),y=S+1+l*(d+1),x=S+1+l*d;m.push(R,b,x),m.push(b,y,x)}this.setIndex(m),this.setAttribute("position",new me(g,3)),this.setAttribute("normal",new me(w,3)),this.setAttribute("uv",new me(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Fn=class i extends Ce{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let A=Math.min(o+a,Math.PI),l=0,h=[],f=new z,c=new z,m=[],g=[],w=[],p=[];for(let d=0;d<=n;d++){let S=[],R=d/n,b=o+R*a,y=t*Math.cos(b),x=Math.sqrt(t*t-y*y),u=0;d===0&&o===0?u=.5/e:d===n&&A===Math.PI&&(u=-.5/e);for(let v=0;v<=e;v++){let T=v/e,C=s+T*r;f.x=-x*Math.cos(C),f.y=y,f.z=x*Math.sin(C),g.push(f.x,f.y,f.z),c.copy(f).normalize(),w.push(c.x,c.y,c.z),p.push(T+u,1-R),S.push(l++)}h.push(S)}for(let d=0;d<n;d++)for(let S=0;S<e;S++){let R=h[d][S+1],b=h[d][S],y=h[d+1][S],x=h[d+1][S+1];(d!==0||o>0)&&m.push(R,b,x),(d!==n-1||A<Math.PI)&&m.push(b,y,x)}this.setIndex(m),this.setAttribute("position",new me(g,3)),this.setAttribute("normal",new me(w,3)),this.setAttribute("uv",new me(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Gs=class extends _n{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Dt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function Li(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Xl(s))s.isRenderTargetTexture?(zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Xl(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function ze(i){let t={};for(let e=0;e<i.length;e++){let n=Li(i[e]);for(let s in n)t[s]=n[s]}return t}function Xl(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function bu(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function LA(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:se.workingColorSpace}var $n={clone:Li,merge:ze},Tu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Iu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ge=class extends _n{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Tu,this.fragmentShader=Iu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Li(t.uniforms),this.uniformsGroups=bu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Dt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Nt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new z().fromArray(s.value);break;case"v4":this.uniforms[n].value=new de().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Kt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new le().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},os=class extends ge{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ln=class extends _n{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Dt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ma,this.normalScale=new Nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var go=class extends _n{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},xo=class extends _n{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ki(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Wr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ai=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let A=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===A)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},_o=class extends Ai{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:aA,endingEnd:aA}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],A=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case AA:r=t,a=2*e-n;break;case lA:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(A===void 0)switch(this.getSettings_().endingEnd){case AA:o=t,A=2*n-e;break;case lA:o=1,A=n+s[1]-s[0];break;default:o=t-1,A=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(A-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,A=t*a,l=A-a,h=this._offsetPrev,f=this._offsetNext,c=this._weightPrev,m=this._weightNext,g=(n-e)/(s-e),w=g*g,p=w*g,d=-c*p+2*c*w-c*g,S=(1+c)*p+(-1.5-2*c)*w+(-.5+c)*g+1,R=(-1-m)*p+(1.5+m)*w+.5*g,b=m*p-m*w;for(let y=0;y!==a;++y)r[y]=d*o[h+y]+S*o[l+y]+R*o[A+y]+b*o[f+y];return r}},wo=class extends Ai{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,A=t*a,l=A-a,h=(n-e)/(s-e),f=1-h;for(let c=0;c!==a;++c)r[c]=o[l+c]*f+o[A+c]*h;return r}},Mo=class extends Ai{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},vo=class extends Ai{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,A=t*a,l=A-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let g=(n-e)/(s-e),w=1-g;for(let p=0;p!==a;++p)r[p]=o[l+p]*w+o[A+p]*g;return r}let c=a*2,m=t-1;for(let g=0;g!==a;++g){let w=o[l+g],p=o[A+g],d=m*c+g*2,S=f[d],R=f[d+1],b=t*c+g*2,y=h[b],x=h[b+1],u=Ru(n,e,S,y,s);r[g]=Hc(u,w,R,x,p)}return r}};function Hc(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Du(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Ru(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Hc(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let A=Du(r,t,e,n,s);if(Math.abs(A)<1e-10)break;r=Math.max(0,Math.min(1,r-a/A))}return r}var nn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ki(e,this.TimeBufferType),this.values=Ki(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ki(t.times,Array),values:Ki(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Wr(t.settings)&&(n.settings={inTangents:Ki(t.settings.inTangents,Array),outTangents:Ki(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Mo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new wo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new _o(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new vo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Bs:e=this.InterpolantFactoryMethodDiscrete;break;case oo:e=this.InterpolantFactoryMethodLinear;break;case Xr:e=this.InterpolantFactoryMethodSmooth;break;case oA:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return zt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Bs;case this.InterpolantFactoryMethodLinear:return oo;case this.InterpolantFactoryMethodSmooth:return Xr;case this.InterpolantFactoryMethodBezier:return oA}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Wr(this.settings)&&(ql(this.settings.inTangents,t),ql(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Wr(this.settings)&&(Zl(this.settings.inTangents,t),Zl(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ht("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ht("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let A=n[a];if(typeof A=="number"&&isNaN(A)){Ht("KeyframeTrack: Time is not a valid number.",this,a,A),t=!1;break}if(o!==null&&o>A){Ht("KeyframeTrack: Out of order keys.",this,a,A,o),t=!1;break}o=A}if(s!==void 0&&su(s))for(let a=0,A=s.length;a!==A;++a){let l=s[a];if(isNaN(l)){Ht("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Xr,r=t.length-1,o=1;for(let a=1;a<r;++a){let A=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)A=!0;else{let f=a*n,c=f-n,m=f+n;for(let g=0;g!==n;++g){let w=e[f+g];if(w!==e[c+g]||w!==e[m+g]){A=!0;break}}}if(A){if(a!==o){t[o]=t[a];let f=a*n,c=o*n;for(let m=0;m!==n;++m)e[c+m]=e[f+m]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,A=o*n,l=0;l!==n;++l)e[A+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Wr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function ql(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Zl(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}nn.prototype.ValueTypeName="";nn.prototype.TimeBufferType=Float32Array;nn.prototype.ValueBufferType=Float32Array;nn.prototype.DefaultInterpolation=oo;var li=class extends nn{constructor(t,e,n){super(t,e,n)}};li.prototype.ValueTypeName="bool";li.prototype.ValueBufferType=Array;li.prototype.DefaultInterpolation=Bs;li.prototype.InterpolantFactoryMethodLinear=void 0;li.prototype.InterpolantFactoryMethodSmooth=void 0;var Eo=class extends nn{constructor(t,e,n,s){super(t,e,n,s)}};Eo.prototype.ValueTypeName="color";var yo=class extends nn{constructor(t,e,n,s){super(t,e,n,s)}};yo.prototype.ValueTypeName="number";var So=class extends Ai{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,A=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)Dn.slerpFlat(r,0,o,l-a,o,l,A);return r}},ks=class extends nn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new So(this.times,this.values,this.getValueSize(),t)}};ks.prototype.ValueTypeName="quaternion";ks.prototype.InterpolantFactoryMethodSmooth=void 0;var ci=class extends nn{constructor(t,e,n){super(t,e,n)}};ci.prototype.ValueTypeName="string";ci.prototype.ValueBufferType=Array;ci.prototype.DefaultInterpolation=Bs;ci.prototype.InterpolantFactoryMethodLinear=void 0;ci.prototype.InterpolantFactoryMethodSmooth=void 0;var Co=class extends nn{constructor(t,e,n,s){super(t,e,n,s)}};Co.prototype.ValueTypeName="vector";var Bo=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,A,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),A?A(h):h},this.setURLModifier=function(h){return A=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,c=l.length;f<c;f+=2){let m=l[f],g=l[f+1];if(m.global&&(m.lastIndex=0),m.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},zc=new Bo,bo=class{constructor(t){this.manager=t!==void 0?t:zc,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};bo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Hs=class extends Pe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Dt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ti=class extends Hs{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Dt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},rA=new le,jl=new z,$l=new z,To=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Nt(512,512),this.mapType=Xe,this.map=null,this.mapPass=null,this.matrix=new le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new oi,this._frameExtents=new Nt(1,1),this._viewportCount=1,this._viewports=[new de(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;jl.setFromMatrixPosition(t.matrixWorld),e.position.copy(jl),$l.setFromMatrixPosition(t.target.matrixWorld),e.lookAt($l),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){rA.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(rA,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,A=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===$i||t.reversedDepth?e.set(.5*o,0,0,.5*o+A,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+A,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),e.multiply(rA)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Yr=new z,Jr=new Dn,Cn=new z,Ii=class extends Pe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=An,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Yr,Jr,Cn),Cn.x===1&&Cn.y===1&&Cn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Yr,Jr,Cn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Yr,Jr,Cn),Cn.x===1&&Cn.y===1&&Cn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Yr,Jr,Cn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},si=new z,tc=new Nt,ec=new Nt,We=class extends Ii{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ao*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Fa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ao*2*Math.atan(Math.tan(Fa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){si.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(si.x,si.y).multiplyScalar(-t/si.z),si.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(si.x,si.y).multiplyScalar(-t/si.z)}getViewSize(t,e){return this.getViewBounds(t,tc,ec),e.subVectors(ec,tc)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Fa*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let A=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/A,e-=o.offsetY*n/l,s*=o.width/A,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Di=class extends Ii{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,A=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,A=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,A,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},hA=class extends To{constructor(){super(new Di(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ln=class extends Hs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pe.DEFAULT_UP),this.updateMatrix(),this.target=new Pe,this.shadow=new hA}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Xi=-90,qi=1,as=class extends Pe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new We(Xi,qi,t,e);s.layers=this.layers,this.add(s);let r=new We(Xi,qi,t,e);r.layers=this.layers,this.add(r);let o=new We(Xi,qi,t,e);o.layers=this.layers,this.add(o);let a=new We(Xi,qi,t,e);a.layers=this.layers,this.add(a);let A=new We(Xi,qi,t,e);A.layers=this.layers,this.add(A);let l=new We(Xi,qi,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,A]=e;for(let l of e)this.remove(l);if(t===An)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),A.up.set(0,1,0),A.lookAt(0,0,-1);else if(t===$i)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),A.up.set(0,-1,0),A.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,A,l,h]=this.children,f=t.getRenderTarget(),c=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let w=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,A),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=w,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,c,m),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Io=class extends We{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},zs=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=Pu.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Pu(){this._document.hidden===!1&&this.reset()}var NA="\\[\\]\\.:\\/",Uu=new RegExp("["+NA+"]","g"),QA="[^"+NA+"]",Fu="[^"+NA.replace("\\.","")+"]",Lu=/((?:WC+[\/:])*)/.source.replace("WC",QA),Nu=/(WCOD+)?/.source.replace("WCOD",Fu),Qu=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",QA),Ou=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",QA),Gu=new RegExp("^"+Lu+Nu+Qu+Ou+"$"),ku=["material","materials","bones","map"],Kr=["__proto__","constructor","prototype"],uA=class{constructor(t,e,n){let s=n||Me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Me=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Uu,"")}static parseTrackName(t){let e=Gu.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ku.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let A=n(a.children);if(A)return A}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){zt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Kr.includes(n)||Kr.includes(e.objectIndex)||Kr.includes(s)||Kr.includes(r)){Ht("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ht("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ht("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ht("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ht("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Ht("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;Ht("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let A=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Ht("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}A=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(A=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(A=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[A],this.setValue=this.SetterByBindingTypeAndVersioning[A][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Me.Composite=uA;Me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Me.prototype.GetterByBindingType=[Me.prototype._getValue_direct,Me.prototype._getValue_array,Me.prototype._getValue_arrayElement,Me.prototype._getValue_toArray];Me.prototype.SetterByBindingTypeAndVersioning=[[Me.prototype._setValue_direct,Me.prototype._setValue_direct_setNeedsUpdate,Me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_array,Me.prototype._setValue_array_setNeedsUpdate,Me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_arrayElement,Me.prototype._setValue_arrayElement_setNeedsUpdate,Me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_fromArray,Me.prototype._setValue_fromArray_setNeedsUpdate,Me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var s0=new Float32Array(1);var nc=new le,Vs=class{constructor(t,e,n=0,s=1/0){this.ray=new Bi(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new ns,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Ht("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return nc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(nc),this}intersectObject(t,e=!0,n=[]){return fA(t,this,n,e),n.sort(ic),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)fA(t[s],this,n,e);return n.sort(ic),n}};function ic(i,t){return i.distance-t.distance}function fA(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)fA(r[o],t,e,!0)}}var VA=class VA{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};VA.prototype.isMatrix2=!0;var dA=VA;function OA(i,t,e,n){let s=Hu(n);switch(e){case BA:return i*t;case Lo:return i*t/s.components*s.byteLength;case No:return i*t/s.components*s.byteLength;case fi:return i*t*2/s.components*s.byteLength;case Qo:return i*t*2/s.components*s.byteLength;case bA:return i*t*3/s.components*s.byteLength;case vn:return i*t*4/s.components*s.byteLength;case Oo:return i*t*4/s.components*s.byteLength;case tr:case er:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case nr:case ir:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ko:case zo:return Math.max(i,16)*Math.max(t,8)/4;case Go:case Ho:return Math.max(i,8)*Math.max(t,8)/2;case Vo:case Wo:case Jo:case Ko:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Yo:case sr:case Xo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case qo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Zo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case jo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case $o:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ta:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ea:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case na:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ia:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case sa:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ra:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case oa:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case aa:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Aa:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case la:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ca:case ha:case ua:return Math.ceil(i/4)*Math.ceil(t/4)*16;case fa:case da:return Math.ceil(i/4)*Math.ceil(t/4)*8;case rr:case pa:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Hu(i){switch(i){case Xe:case EA:return{byteLength:1,components:1};case cs:case yA:case Qe:return{byteLength:2,components:1};case Uo:case Fo:return{byteLength:2,components:4};case Mn:case Po:case qe:return{byteLength:4,components:1};case SA:case CA:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function hh(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function qu(i){let t=new WeakMap;function e(A,l){let h=A.array,f=A.usage,c=h.byteLength,m=i.createBuffer();i.bindBuffer(l,m),i.bufferData(l,h,f),A.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=i.HALF_FLOAT;else if(h instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:m,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:A.version,size:c}}function n(A,l,h){let f=l.array,c=l.updateRanges;if(i.bindBuffer(h,A),c.length===0)i.bufferSubData(h,0,f);else{c.sort(s);let m=0;for(let g=1;g<c.length;g++){let w=c[m],p=c[g];p.start<=w.start+w.count+1?w.count=Math.max(w.count,p.start+p.count-w.start):(++m,c[m]=p)}c.length=m+1;for(let g=0,w=c.length;g<w;g++){let p=c[g];i.bufferSubData(h,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(A,l){return A.start-l.start}function r(A){return A.isInterleavedBufferAttribute&&(A=A.data),t.get(A)}function o(A){A.isInterleavedBufferAttribute&&(A=A.data);let l=t.get(A);l&&(i.deleteBuffer(l.buffer),t.delete(A))}function a(A,l){if(A.isInterleavedBufferAttribute&&(A=A.data),A.isGLBufferAttribute){let f=t.get(A);(!f||f.version<A.version)&&t.set(A,{buffer:A.buffer,type:A.type,bytesPerElement:A.elementSize,version:A.version});return}let h=t.get(A);if(h===void 0)t.set(A,e(A,l));else if(h.version<A.version){if(h.size!==A.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,A,l),h.version=A.version}}return{get:r,remove:o,update:a}}var Zu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ju=`#ifdef USE_ALPHAHASH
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
#endif`,$u=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,tf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ef=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,nf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,sf=`#ifdef USE_AOMAP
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
#endif`,rf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,of=`#ifdef USE_BATCHING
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
#endif`,af=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Af=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,lf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,hf=`#ifdef USE_IRIDESCENCE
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
#endif`,uf=`#ifdef USE_BUMPMAP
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
#endif`,ff=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,df=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,pf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,mf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,gf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,xf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,_f=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,wf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Mf=`#define PI 3.141592653589793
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
} // validated`,vf=`vec3 transformedNormal = objectNormal;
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
#endif`,Ef=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,yf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Sf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Cf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Bf="gl_FragColor = linearToOutputTexel( gl_FragColor );",bf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Tf=`#ifdef USE_ENVMAP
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
#endif`,If=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Df=`#ifdef USE_ENVMAP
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
#endif`,Rf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Pf=`#ifdef USE_ENVMAP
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
#endif`,Uf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ff=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Lf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Nf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qf=`#ifdef USE_GRADIENTMAP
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
}`,Of=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Gf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,kf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hf=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,zf=`#ifdef USE_ANISOTROPY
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
#endif`,Vf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Wf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Yf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Jf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Kf=`PhysicalMaterial material;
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
#endif`,Xf=`uniform sampler2D dfgLUT;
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
}`,qf=`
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
#endif`,Zf=`#if defined( RE_IndirectDiffuse )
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
#endif`,jf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$f=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,td=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ed=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,id=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,sd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,rd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,od=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ad=`#if defined( USE_POINTS_UV )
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
#endif`,Ad=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ld=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,hd=`#if defined( USE_MORPHCOLORS )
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
#endif`,ud=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fd=`#ifdef USE_MORPHTARGETS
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
#endif`,dd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,md=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,gd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_d=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,wd=`#ifdef USE_NORMALMAP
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
#endif`,Md=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ed=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,yd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Sd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Cd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Bd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,bd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Td=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Id=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Dd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Rd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Pd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ud=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ld=`float getShadowMask() {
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
}`,Nd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Qd=`#ifdef USE_SKINNING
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
#endif`,Od=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Gd=`#ifdef USE_SKINNING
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
#endif`,kd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Hd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,zd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Vd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Wd=`#ifdef USE_TRANSMISSION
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
#endif`,Yd=`#ifdef USE_TRANSMISSION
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
#endif`,Jd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Zd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,jd=`uniform sampler2D t2D;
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
}`,$d=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tp=`uniform float backgroundBlurriness;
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
}`,ep=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,np=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ip=`#include <common>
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
}`,sp=`#if DEPTH_PACKING == 3200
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
}`,rp=`#define DISTANCE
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
}`,op=`#define DISTANCE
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
}`,ap=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ap=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lp=`uniform float scale;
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
}`,cp=`uniform vec3 diffuse;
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
}`,hp=`#include <common>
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
}`,up=`uniform vec3 diffuse;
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
}`,fp=`#define LAMBERT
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
}`,dp=`#define LAMBERT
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
}`,pp=`#define MATCAP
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
}`,mp=`#define MATCAP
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
}`,gp=`#define NORMAL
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
}`,xp=`#define NORMAL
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
}`,_p=`#define PHONG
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
}`,wp=`#define PHONG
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
}`,Mp=`#define STANDARD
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
}`,vp=`#define STANDARD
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
}`,Ep=`#define TOON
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
}`,yp=`#define TOON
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
}`,Sp=`uniform float size;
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
}`,Cp=`uniform vec3 diffuse;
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
}`,Bp=`#include <common>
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
}`,bp=`uniform vec3 color;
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
}`,Tp=`uniform float rotation;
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
}`,Ip=`uniform vec3 diffuse;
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
}`,te={alphahash_fragment:Zu,alphahash_pars_fragment:ju,alphamap_fragment:$u,alphamap_pars_fragment:tf,alphatest_fragment:ef,alphatest_pars_fragment:nf,aomap_fragment:sf,aomap_pars_fragment:rf,batching_pars_vertex:of,batching_vertex:af,begin_vertex:Af,beginnormal_vertex:lf,bsdfs:cf,iridescence_fragment:hf,bumpmap_pars_fragment:uf,clipping_planes_fragment:ff,clipping_planes_pars_fragment:df,clipping_planes_pars_vertex:pf,clipping_planes_vertex:mf,color_fragment:gf,color_pars_fragment:xf,color_pars_vertex:_f,color_vertex:wf,common:Mf,defaultnormal_vertex:vf,displacementmap_pars_vertex:Ef,displacementmap_vertex:yf,emissivemap_fragment:Sf,emissivemap_pars_fragment:Cf,colorspace_fragment:Bf,colorspace_pars_fragment:bf,envmap_fragment:Tf,envmap_common_pars_fragment:If,envmap_pars_fragment:Df,envmap_pars_vertex:Rf,envmap_physical_pars_fragment:zf,envmap_vertex:Pf,fog_vertex:Uf,fog_pars_vertex:Ff,fog_fragment:Lf,fog_pars_fragment:Nf,gradientmap_pars_fragment:Qf,lightmap_pars_fragment:Of,lights_lambert_fragment:Gf,lights_lambert_pars_fragment:kf,lights_pars_begin:Hf,lights_toon_fragment:Vf,lights_toon_pars_fragment:Wf,lights_phong_fragment:Yf,lights_phong_pars_fragment:Jf,lights_physical_fragment:Kf,lights_physical_pars_fragment:Xf,lights_fragment_begin:qf,lights_fragment_maps:Zf,lights_fragment_end:jf,lightprobes_pars_fragment:$f,logdepthbuf_fragment:td,logdepthbuf_pars_fragment:ed,logdepthbuf_pars_vertex:nd,logdepthbuf_vertex:id,map_fragment:sd,map_pars_fragment:rd,map_particle_fragment:od,map_particle_pars_fragment:ad,metalnessmap_fragment:Ad,metalnessmap_pars_fragment:ld,morphinstance_vertex:cd,morphcolor_vertex:hd,morphnormal_vertex:ud,morphtarget_pars_vertex:fd,morphtarget_vertex:dd,normal_fragment_begin:pd,normal_fragment_maps:md,normal_pars_fragment:gd,normal_pars_vertex:xd,normal_vertex:_d,normalmap_pars_fragment:wd,clearcoat_normal_fragment_begin:Md,clearcoat_normal_fragment_maps:vd,clearcoat_pars_fragment:Ed,iridescence_pars_fragment:yd,opaque_fragment:Sd,packing:Cd,premultiplied_alpha_fragment:Bd,project_vertex:bd,dithering_fragment:Td,dithering_pars_fragment:Id,roughnessmap_fragment:Dd,roughnessmap_pars_fragment:Rd,shadowmap_pars_fragment:Pd,shadowmap_pars_vertex:Ud,shadowmap_vertex:Fd,shadowmask_pars_fragment:Ld,skinbase_vertex:Nd,skinning_pars_vertex:Qd,skinning_vertex:Od,skinnormal_vertex:Gd,specularmap_fragment:kd,specularmap_pars_fragment:Hd,tonemapping_fragment:zd,tonemapping_pars_fragment:Vd,transmission_fragment:Wd,transmission_pars_fragment:Yd,uv_pars_fragment:Jd,uv_pars_vertex:Kd,uv_vertex:Xd,worldpos_vertex:qd,background_vert:Zd,background_frag:jd,backgroundCube_vert:$d,backgroundCube_frag:tp,cube_vert:ep,cube_frag:np,depth_vert:ip,depth_frag:sp,distance_vert:rp,distance_frag:op,equirect_vert:ap,equirect_frag:Ap,linedashed_vert:lp,linedashed_frag:cp,meshbasic_vert:hp,meshbasic_frag:up,meshlambert_vert:fp,meshlambert_frag:dp,meshmatcap_vert:pp,meshmatcap_frag:mp,meshnormal_vert:gp,meshnormal_frag:xp,meshphong_vert:_p,meshphong_frag:wp,meshphysical_vert:Mp,meshphysical_frag:vp,meshtoon_vert:Ep,meshtoon_frag:yp,points_vert:Sp,points_frag:Cp,shadow_vert:Bp,shadow_frag:bp,sprite_vert:Tp,sprite_frag:Ip},lr=class extends Re{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ls(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Un(5,5,5),r=new ge({name:"CubemapFromEquirect",uniforms:Li(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ne,blending:qn});r.uniforms.tEquirect.value=e;let o=new ve(s,r),a=e.minFilter;return e.minFilter===Ui&&(e.minFilter=Ye),new as(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},wa=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new as(1,10,null),this._boxMesh=new ve(new Un(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Zn||t.mapping===ui?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wc(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Vc(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wc(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vc(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ma(i,t,e){return new lr(i,{minFilter:Ui,generateMipmaps:t,type:Qe,colorSpace:bs,depthBuffer:e})}function us(i,t,e){return new ge({name:i,uniforms:t,vertexShader:te.cube_vert,fragmentShader:e,side:Ne,blending:qn,depthTest:!1,depthWrite:!1})}function Vc(i){return us(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Wc(i){return us(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Dp=256,Yc=256,Rp=512,JA=class{constructor(t){this._cubeMapGenerator=new wa(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(ga(6/r),16),Dp),a=Math.min(2*o,Yc),A=2/a,l=2/o,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-A*A/6,0)),.25*l);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Ma(o,!1,!1),n.texture.minFilter=Ye);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Pp());let c=this._blurMaterial.uniforms;return c.envMap.value=f.texture,c.falloff.value=-.5/(h*h),c.level.value=Math.log2(f.width/a),c.sourceSize.value=a,c.radius.value=o>16?Math.ceil(4*h/A):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Zn||t.mapping===ui?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(ga(s),Yc),Rp);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ma(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Pp(){return us("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var St={common:{diffuse:{value:new Dt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new Nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Dt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Dt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new Dt(16777215)},opacity:{value:1},center:{value:new Nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},Gn={basic:{uniforms:ze([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:ze([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new Dt(0)},envMapIntensity:{value:1}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:ze([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new Dt(0)},specular:{value:new Dt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:ze([St.common,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.roughnessmap,St.metalnessmap,St.fog,St.lights,{emissive:{value:new Dt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:ze([St.common,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.gradientmap,St.fog,St.lights,{emissive:{value:new Dt(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:ze([St.common,St.bumpmap,St.normalmap,St.displacementmap,St.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:ze([St.points,St.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:ze([St.common,St.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:ze([St.common,St.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:ze([St.common,St.bumpmap,St.normalmap,St.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:ze([St.sprite,St.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distance:{uniforms:ze([St.common,St.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distance_vert,fragmentShader:te.distance_frag},shadow:{uniforms:ze([St.lights,St.fog,{color:{value:new Dt(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};Gn.physical={uniforms:ze([Gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new Nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Kt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new Dt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new Nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new Dt(0)},specularColor:{value:new Dt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new Nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};var xa={r:0,b:0,g:0},Up=new le,uh=new Kt;uh.set(-1,0,0,0,1,0,0,0,1);function Fp(i,t,e,n,s,r){let o=new Dt(0),a=s===!0?0:1,A,l,h=null,f=0,c=null,m=new WeakMap,g=null;function w(y){let x=y.isScene===!0?y.background:null;if(x&&x.isTexture){let u=x.mapping;(u===Zn||u===ui||u===js||u===$s)&&y.backgroundBlurriness>0&&x.isPMREMTexture===!1?x=p(y):x=t.get(x)}return x}function p(y){let x=y.background,u=m.get(y);u===void 0&&(u={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){u.texture.removeEventListener("dispose",u.onTextureDispose),u.texture=null,u.renderTarget.dispose(),u.renderTarget=null}},m.set(y,u));let v=y.backgroundBlurriness;if(u.texture!==x||u.version!==x.pmremVersion||u.blurriness!==v){let T=x.image;if(!(T&&(x.isCubeTexture===!0?T.length===6&&T.includes(void 0)===!1:T.height>0)))return null;g===null&&(g=new JA(i)),u.renderTarget=g.fromTexture(x,v,u.renderTarget),u.texture!==x&&(u.texture!==null&&u.texture.removeEventListener("dispose",u.onTextureDispose),x.addEventListener("dispose",u.onTextureDispose),u.texture=x),u.version=x.pmremVersion,u.blurriness=v}return u.renderTarget.texture}function d(y){let x=!1,u=w(y);u===null?R(o,a):u&&u.isColor&&(R(u,1),x=!0);let v=i.xr.getEnvironmentBlendMode();v==="additive"?e.buffers.color.setClear(0,0,0,1,r):v==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||x)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(y,x){let u=w(x);u&&u.isCubeTexture?(l===void 0&&(l=new ve(new Un(1,1,1),new ge({name:"BackgroundCubeMaterial",uniforms:Li(Gn.backgroundCube.uniforms),vertexShader:Gn.backgroundCube.vertexShader,fragmentShader:Gn.backgroundCube.fragmentShader,side:Ne,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(v,T,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=u,l.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Up.makeRotationFromEuler(x.backgroundRotation)).transpose(),u.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(uh),l.material.toneMapped=se.getTransfer(u.colorSpace)!==ue,(h!==u||f!==u.version||c!==i.toneMapping)&&(l.material.needsUpdate=!0,h=u,f=u.version,c=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null)):u&&u.isTexture&&(A===void 0&&(A=new ve(new ai(2,2),new ge({name:"BackgroundMaterial",uniforms:Li(Gn.background.uniforms),vertexShader:Gn.background.vertexShader,fragmentShader:Gn.background.fragmentShader,side:hi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),A.geometry.deleteAttribute("normal"),Object.defineProperty(A.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(A)),A.material.uniforms.t2D.value=u,A.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,A.material.toneMapped=se.getTransfer(u.colorSpace)!==ue,u.matrixAutoUpdate===!0&&u.updateMatrix(),A.material.uniforms.uvTransform.value.copy(u.matrix),(h!==u||f!==u.version||c!==i.toneMapping)&&(A.material.needsUpdate=!0,h=u,f=u.version,c=i.toneMapping),A.layers.enableAll(),y.unshift(A,A.geometry,A.material,0,0,null))}function R(y,x){y.getRGB(xa,LA(i)),e.buffers.color.setClear(xa.r,xa.g,xa.b,x,r)}function b(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),A!==void 0&&(A.geometry.dispose(),A.material.dispose(),A=void 0),m=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return o},setClearColor:function(y,x=1){o.set(y),a=x,R(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,R(o,a)},render:d,addToRenderList:S,dispose:b}}function Lp(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=c(null),r=s,o=!1;function a(F,L,E,I,Q){let D=!1,G=f(F,I,E,L);r!==G&&(r=G,l(r.object)),D=m(F,I,E,Q),D&&g(F,I,E,Q),Q!==null&&t.update(Q,i.ELEMENT_ARRAY_BUFFER),(D||o)&&(o=!1,b(F,L,E,I),Q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(Q).buffer))}function A(){return i.createVertexArray()}function l(F){return i.bindVertexArray(F)}function h(F){return i.deleteVertexArray(F)}function f(F,L,E,I){let Q=I.wireframe===!0,D=n[L.id];D===void 0&&(D={},n[L.id]=D);let G=F.isInstancedMesh===!0?F.id:0,V=D[G];V===void 0&&(V={},D[G]=V);let H=V[E.id];H===void 0&&(H={},V[E.id]=H);let K=H[Q];return K===void 0&&(K=c(A()),H[Q]=K),K}function c(F){let L=[],E=[],I=[];for(let Q=0;Q<e;Q++)L[Q]=0,E[Q]=0,I[Q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:E,attributeDivisors:I,object:F,attributes:{},index:null}}function m(F,L,E,I){let Q=r.attributes,D=L.attributes,G=0,V=E.getAttributes();for(let H in V)if(V[H].location>=0){let Y=Q[H],j=D[H];if(j===void 0&&(H==="instanceMatrix"&&F.instanceMatrix&&(j=F.instanceMatrix),H==="instanceColor"&&F.instanceColor&&(j=F.instanceColor)),Y===void 0||Y.attribute!==j||j&&Y.data!==j.data)return!0;G++}return r.attributesNum!==G||r.index!==I}function g(F,L,E,I){let Q={},D=L.attributes,G=0,V=E.getAttributes();for(let H in V)if(V[H].location>=0){let Y=D[H];Y===void 0&&(H==="instanceMatrix"&&F.instanceMatrix&&(Y=F.instanceMatrix),H==="instanceColor"&&F.instanceColor&&(Y=F.instanceColor));let j={};j.attribute=Y,Y&&Y.data&&(j.data=Y.data),Q[H]=j,G++}r.attributes=Q,r.attributesNum=G,r.index=I}function w(){let F=r.newAttributes;for(let L=0,E=F.length;L<E;L++)F[L]=0}function p(F){d(F,0)}function d(F,L){let E=r.newAttributes,I=r.enabledAttributes,Q=r.attributeDivisors;E[F]=1,I[F]===0&&(i.enableVertexAttribArray(F),I[F]=1),Q[F]!==L&&(i.vertexAttribDivisor(F,L),Q[F]=L)}function S(){let F=r.newAttributes,L=r.enabledAttributes;for(let E=0,I=L.length;E<I;E++)L[E]!==F[E]&&(i.disableVertexAttribArray(E),L[E]=0)}function R(F,L,E,I,Q,D,G){G===!0?i.vertexAttribIPointer(F,L,E,Q,D):i.vertexAttribPointer(F,L,E,I,Q,D)}function b(F,L,E,I){w();let Q=I.attributes,D=E.getAttributes(),G=L.defaultAttributeValues;for(let V in D){let H=D[V];if(H.location>=0){let K=Q[V];if(K===void 0&&(V==="instanceMatrix"&&F.instanceMatrix&&(K=F.instanceMatrix),V==="instanceColor"&&F.instanceColor&&(K=F.instanceColor)),K!==void 0){let Y=K.normalized,j=K.itemSize,q=t.get(K);if(q===void 0)continue;let k=q.buffer,it=q.type,nt=q.bytesPerElement,xt=it===i.INT||it===i.UNSIGNED_INT||K.gpuType===Po;if(K.isInterleavedBufferAttribute){let lt=K.data,Bt=lt.isInterleavedBuffer===!0?lt.stride:lt.itemSize,ce=K.offset;if(lt.isInstancedInterleavedBuffer||lt.isInstancedBufferAttribute){for(let Lt=0;Lt<H.locationSize;Lt++)d(H.location+Lt,lt.meshPerAttribute);F.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let Lt=0;Lt<H.locationSize;Lt++)p(H.location+Lt);i.bindBuffer(i.ARRAY_BUFFER,k);for(let Lt=0;Lt<H.locationSize;Lt++)R(H.location+Lt,j/H.locationSize,it,Y,Bt*nt,(ce+j/H.locationSize*Lt)*nt,xt)}else{if(K.isInstancedBufferAttribute){for(let lt=0;lt<H.locationSize;lt++)d(H.location+lt,K.meshPerAttribute);F.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let lt=0;lt<H.locationSize;lt++)p(H.location+lt);i.bindBuffer(i.ARRAY_BUFFER,k);for(let lt=0;lt<H.locationSize;lt++)R(H.location+lt,j/H.locationSize,it,Y,j*nt,j/H.locationSize*lt*nt,xt)}}else if(G!==void 0){let Y=G[V];if(Y!==void 0)switch(Y.length){case 2:i.vertexAttrib2fv(H.location,Y);break;case 3:i.vertexAttrib3fv(H.location,Y);break;case 4:i.vertexAttrib4fv(H.location,Y);break;default:i.vertexAttrib1fv(H.location,Y)}}}}S()}function y(){T();for(let F in n){let L=n[F];for(let E in L){let I=L[E];for(let Q in I){let D=I[Q];for(let G in D)h(D[G].object),delete D[G];delete I[Q]}}delete n[F]}}function x(F){if(n[F.id]===void 0)return;let L=n[F.id];for(let E in L){let I=L[E];for(let Q in I){let D=I[Q];for(let G in D)h(D[G].object),delete D[G];delete I[Q]}}delete n[F.id]}function u(F){for(let L in n){let E=n[L];for(let I in E){let Q=E[I];if(Q[F.id]===void 0)continue;let D=Q[F.id];for(let G in D)h(D[G].object),delete D[G];delete Q[F.id]}}}function v(F){for(let L in n){let E=n[L],I=F.isInstancedMesh===!0?F.id:0,Q=E[I];if(Q!==void 0){for(let D in Q){let G=Q[D];for(let V in G)h(G[V].object),delete G[V];delete Q[D]}delete E[I],Object.keys(E).length===0&&delete n[L]}}}function T(){C(),o=!0,r!==s&&(r=s,l(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:T,resetDefaultState:C,dispose:y,releaseStatesOfGeometry:x,releaseStatesOfObject:v,releaseStatesOfProgram:u,initAttributes:w,enableAttribute:p,disableUnusedAttributes:S}}function Np(i,t,e){let n;function s(A){n=A}function r(A,l){i.drawArrays(n,A,l),e.update(l,n,1)}function o(A,l,h){h!==0&&(i.drawArraysInstanced(n,A,l,h),e.update(l,n,h))}function a(A,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,A,0,l,0,h);let c=0;for(let m=0;m<h;m++)c+=l[m];e.update(c,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Qp(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let u=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(u.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(u){return!(u!==vn&&n.convert(u)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(u){let v=u===Qe&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(u!==Xe&&u!==qe&&!v&&n.convert(u)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function A(u){if(u==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";u="mediump"}return u==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=A(l);h!==l&&(zt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),c=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&zt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),R=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),y=i.getParameter(i.MAX_SAMPLES),x=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:A,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:c,reversedDepthBuffer:f,maxTextures:m,maxVertexTextures:g,maxTextureSize:w,maxCubemapSize:p,maxAttributes:d,maxVertexUniforms:S,maxVaryings:R,maxFragmentUniforms:b,maxSamples:y,samples:x}}function Op(i){let t=this,e=null,n=0,s=!1,r=!1,o=new en,a=new Kt,A={value:null,needsUpdate:!1};this.uniform=A,this.numPlanes=0,this.numIntersection=0,this.init=function(f,c){let m=f.length!==0||c||n!==0||s;return s=c,n=f.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,c){e=h(f,c,0)},this.setState=function(f,c,m){let g=f.clippingPlanes,w=f.clipIntersection,p=f.clipShadows,d=i.get(f);if(!s||g===null||g.length===0||r&&!p)r?h(null):l();else{let S=r?0:n,R=S*4,b=d.clippingState||null;A.value=b,b=h(g,c,R,m);for(let y=0;y!==R;++y)b[y]=e[y];d.clippingState=b,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=S}};function l(){A.value!==e&&(A.value=e,A.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,c,m,g){let w=f!==null?f.length:0,p=null;if(w!==0){if(p=A.value,g!==!0||p===null){let d=m+w*4,S=c.matrixWorldInverse;a.getNormalMatrix(S),(p===null||p.length<d)&&(p=new Float32Array(d));for(let R=0,b=m;R!==w;++R,b+=4)o.copy(f[R]).applyMatrix4(S,a),o.normal.toArray(p,b),p[b+3]=o.constant}A.value=p,A.needsUpdate=!0}return t.numPlanes=w,t.numIntersection=0,p}}var Jc=256,Gp=3,kp=20,fh=256,dh=16,Hp=3,zp=new z,Vp=new Dt,va=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new wa(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=zp}=r,A=this._renderer;this._setSize(o);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=A.autoClear,c=A.autoClearColor,m=A.autoClearDepth,g=A.autoClearStencil,w=t.background;A.autoClear=!0,A.autoClearColor=!0,A.autoClearDepth=!0,A.autoClearStencil=!0,w===null&&(t.background=A.getClearColor(Vp));let p=new as(n,s,h);return p.position.copy(a),p.update(A,t),A.autoClear=f,A.autoClearColor=c,A.autoClearDepth=m,A.autoClearStencil=g,t.background=w,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Jc,ga(t))}_fromTexture(t,e){t.mapping===Zn||t.mapping===ui?this._setSize(t.image.length===0?Jc:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Ma(t,!1,!1),n=Math.log2(t)-Gp;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ma(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Wp(),this._integrationMaterial=Yp());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/dh);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Hp)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let A=a>0?Math.log2(e)+.5*Math.log2(6/(fh*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=A,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Jp());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Wp(){return us("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${fh}u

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
	`)}function Yp(){return us("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:dh}},`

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
	`)}function Jp(){return us("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${kp}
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
	`)}function Kp(i){let t=new WeakMap,e=new WeakMap,n=null;function s(c,m=!1){return c==null?null:m?o(c):r(c)}function r(c){if(c&&c.isTexture){let m=c.mapping;if(m===js||m===$s)if(t.has(c)){let g=t.get(c).texture;return a(g,c.mapping)}else{let g=c.image;if(g&&g.height>0){let w=new lr(g.height);return w.fromEquirectangularTexture(i,c),t.set(c,w),c.addEventListener("dispose",l),a(w.texture,c.mapping)}else return null}}return c}function o(c){if(c&&c.isTexture&&c.isPMREMTexture!==!0){let m=c.mapping,g=m===js||m===$s,w=m===Zn||m===ui;if(g||w){let p=e.get(c),d=p!==void 0?p.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==d)return n===null&&(n=new va(i)),p=g?n.fromEquirectangular(c,p):n.fromCubemap(c,p),p.texture.pmremVersion=c.pmremVersion,e.set(c,p),p.texture;if(p!==void 0)return p.texture;{let S=c.image;return g&&S&&S.height>0||w&&S&&A(S)?(n===null&&(n=new va(i)),p=g?n.fromEquirectangular(c):n.fromCubemap(c),p.texture.pmremVersion=c.pmremVersion,e.set(c,p),c.addEventListener("dispose",h),p.texture):null}}}return c}function a(c,m){return m===js?c.mapping=Zn:m===$s&&(c.mapping=ui),c}function A(c){let m=0,g=6;for(let w=0;w<g;w++)c[w]!==void 0&&m++;return m===g}function l(c){let m=c.target;m.removeEventListener("dispose",l);let g=t.get(m);g!==void 0&&(t.delete(m),g.dispose())}function h(c){let m=c.target;m.removeEventListener("dispose",h);let g=e.get(m);g!==void 0&&(e.delete(m),g.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Xp(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&bn("WebGLRenderer: "+n+" extension not supported."),s}}}function qp(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){A(g.target)}function A(g){g.index!==null&&t.remove(g.index);for(let p in g.attributes)t.remove(g.attributes[p]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let w=r.get(g);w&&(t.remove(w),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function l(g,w){return s[w.id]!==void 0||(w.addEventListener("dispose",a),s[w.id]=new WeakRef(w),o.register(w,w.id,w),e.memory.geometries++),w}function h(g){let w=g.attributes;for(let p in w)t.update(w[p],i.ARRAY_BUFFER)}function f(g){let w=g.index,p=g.attributes.position,d=0;if(p===void 0)return;let S=w!==null?w.count:p.count-1,R=p.count>=65535?Ci:Si,b=new R(Math.ceil(S/3)*6,1),y=b.array;if(w!==null){let u=w.array;d=w.version;for(let v=0,T=0;v<S;v+=3){let C=u[v+0],F=u[v+1],L=u[v+2];y[T++]=C,y[T++]=F,y[T++]=F,y[T++]=L,y[T++]=L,y[T++]=C}}else{d=p.version;for(let u=0,v=0;u<S;u+=3){let T=u+0,C=u+1,F=u+2;y[v++]=T,y[v++]=C,y[v++]=C,y[v++]=F,y[v++]=F,y[v++]=T}}b.version=d;let x=r.get(g);x&&t.remove(x),r.set(g,b)}function c(g){let w=r.get(g);if(w){let p=g.index;p!==null&&w.version<p.version&&f(g)}else f(g);return r.get(g)}function m(){for(let g in s){let w=s[g].deref();w!==void 0&&A(w)}}return{get:l,update:h,getWireframeAttribute:c,dispose:m}}function Zp(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function A(f,c){i.drawElements(n,c,r,f*o),e.update(c,n,1)}function l(f,c,m){m!==0&&(i.drawElementsInstanced(n,c,r,f*o,m),e.update(c,n,m))}function h(f,c,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,c,0,r,f,0,m);let w=0;for(let p=0;p<m;p++)w+=c[p];e.update(w,n,1)}this.setMode=s,this.setIndex=a,this.render=A,this.renderInstances=l,this.renderMultiDraw=h}function jp(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Ht("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function $p(i,t,e){let n=new WeakMap,s=new de;function r(o,a,A){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,c=n.get(a);if(c===void 0||c.count!==f){let T=function(){u.dispose(),n.delete(a),a.removeEventListener("dispose",T)};c!==void 0&&c.texture.dispose();let m=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,w=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],R=0;m===!0&&(R=1),g===!0&&(R=2),w===!0&&(R=3);let b=a.attributes.position.count*R,y=1;b>t.maxTextureSize&&(y=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let x=new Float32Array(b*y*4*f),u=new Ds(x,b,y,f);u.type=qe,u.needsUpdate=!0;let v=R*4;for(let C=0;C<f;C++){let F=p[C],L=d[C],E=S[C],I=b*y*4*C;for(let Q=0;Q<F.count;Q++){let D=Q*v;m===!0&&(s.fromBufferAttribute(F,Q),x[I+D+0]=s.x,x[I+D+1]=s.y,x[I+D+2]=s.z,x[I+D+3]=0),g===!0&&(s.fromBufferAttribute(L,Q),x[I+D+4]=s.x,x[I+D+5]=s.y,x[I+D+6]=s.z,x[I+D+7]=0),w===!0&&(s.fromBufferAttribute(E,Q),x[I+D+8]=s.x,x[I+D+9]=s.y,x[I+D+10]=s.z,x[I+D+11]=E.itemSize===4?s.w:1)}}c={count:f,texture:u,size:new Nt(b,y)},n.set(a,c),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)A.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let m=0;for(let w=0;w<l.length;w++)m+=l[w];let g=a.morphTargetsRelative?1:1-m;A.getUniforms().setValue(i,"morphTargetBaseInfluence",g),A.getUniforms().setValue(i,"morphTargetInfluences",l)}A.getUniforms().setValue(i,"morphTargetsTexture",c.texture,e),A.getUniforms().setValue(i,"morphTargetsTextureSize",c.size)}return{update:r}}function tm(i,t,e,n,s){let r=new WeakMap;function o(l){let h=s.render.frame,f=l.geometry,c=t.get(l,f);if(r.get(c)!==h&&(t.update(c),r.set(c,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",A)===!1&&l.addEventListener("dispose",A),r.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let m=l.skeleton;r.get(m)!==h&&(m.update(),r.set(m,h))}return c}function a(){r=new WeakMap}function A(l){let h=l.target;h.removeEventListener("dispose",A),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var em={[Ws]:"LINEAR_TONE_MAPPING",[Ys]:"REINHARD_TONE_MAPPING",[Js]:"CINEON_TONE_MAPPING",[Ks]:"ACES_FILMIC_TONE_MAPPING",[qs]:"AGX_TONE_MAPPING",[Zs]:"NEUTRAL_TONE_MAPPING",[Xs]:"CUSTOM_TONE_MAPPING"};function nm(i,t,e,n,s,r){let o=new Re(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,A=null,l=null,h=new Ce;h.setAttribute("position",new me([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new me([0,2,0,0,2,0],2));let f=new os({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new ve(h,f),m=new Di(-1,1,1,-1,0,1),g=null,w=null,p=!1,d,S=null,R=[],b=!1,y=performance.now();this.setSize=function(x,u){o.setSize(x,u),a!==null&&a.setSize(x,u),A!==null&&A.setSize(x,u);for(let v=0;v<R.length;v++){let T=R[v];T.setSize&&T.setSize(x,u)}},this.setEffects=function(x){R=x,b=R.length>0&&R[0].isRenderPass===!0;let u=o.width,v=o.height;R.length>0&&a===null&&(a=new Re(u,v,{type:Qe,depthBuffer:!1,stencilBuffer:!1}),A=new Re(u,v,{type:Qe,depthBuffer:!1,stencilBuffer:!1}));let T=s===!0&&R.some(C=>C.needsDepthTexture===!0);T!==(o.depthTexture!==null)&&(T===!0&&l===null&&(l=new Xn(u,v),r===!0&&(l.format=Qn,l.type=Fi)),o.dispose(),o.depthTexture=T?l:null,o.resolveDepthBuffer=T,o.storeMultisampledDepthBuffer=T);for(let C=0;C<R.length;C++){let F=R[C];F.setSize&&F.setSize(u,v),T&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(l)}},this.begin=function(x,u){if(p||x.toneMapping===Nn&&R.length===0)return!1;if(S=u,u!==null){let v=u.width,T=u.height;(o.width!==v||o.height!==T)&&this.setSize(v,T)}return b===!1&&x.setRenderTarget(o),d=x.toneMapping,x.toneMapping=Nn,!0},this.hasRenderPass=function(){return b},this.end=function(x){x.toneMapping=d,p=!0;let u=performance.now(),v=(u-y)/1e3;y=u;let T=o,C=a;for(let F=0;F<R.length;F++){let L=R[F];L.enabled!==!1&&(L.render(x,C,T,v),L.needsSwap!==!1&&(T=C,C=C===a?A:a))}if(g!==x.outputColorSpace||w!==x.toneMapping){g=x.outputColorSpace,w=x.toneMapping,f.defines={},se.getTransfer(g)===ue&&(f.defines.SRGB_TRANSFER="");let F=em[w];F&&(f.defines[F]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=T.texture,x.setRenderTarget(S),x.render(c,m),S=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),A!==null&&A.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var ph=new Ke,mh=new Xn(1,1),gh=new Ns(1),xh=new Ds,_h=new co,wh=new Ls,Kc=[],Xc=[],qc=new Float32Array(16),Zc=new Float32Array(9),jc=new Float32Array(4);function fs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Kc[s];if(r===void 0&&(r=new Float32Array(s),Kc[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ue(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Fe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ea(i,t){let e=Xc[t];e===void 0&&(e=new Int32Array(t),Xc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function im(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function sm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;i.uniform2fv(this.addr,t),Fe(e,t)}}function rm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ue(e,t))return;i.uniform3fv(this.addr,t),Fe(e,t)}}function om(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;i.uniform4fv(this.addr,t),Fe(e,t)}}function am(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Fe(e,t)}else{if(Ue(e,n))return;jc.set(n),i.uniformMatrix2fv(this.addr,!1,jc),Fe(e,n)}}function Am(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Fe(e,t)}else{if(Ue(e,n))return;Zc.set(n),i.uniformMatrix3fv(this.addr,!1,Zc),Fe(e,n)}}function lm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Fe(e,t)}else{if(Ue(e,n))return;qc.set(n),i.uniformMatrix4fv(this.addr,!1,qc),Fe(e,n)}}function cm(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function hm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;i.uniform2iv(this.addr,t),Fe(e,t)}}function um(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;i.uniform3iv(this.addr,t),Fe(e,t)}}function fm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;i.uniform4iv(this.addr,t),Fe(e,t)}}function dm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function pm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;i.uniform2uiv(this.addr,t),Fe(e,t)}}function mm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;i.uniform3uiv(this.addr,t),Fe(e,t)}}function gm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;i.uniform4uiv(this.addr,t),Fe(e,t)}}function ya(i){return i.version===0&&(i.compareFunction=DA,i.needsUpdate=!0),i}function xm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ya(mh):r=ph,e.setTexture2D(t||r,s)}function _m(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||_h,s)}function wm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ya(gh):r=wh,e.setTextureCube(t||r,s)}function Mm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||xh,s)}function vm(i){switch(i){case 5126:return im;case 35664:return sm;case 35665:return rm;case 35666:return om;case 35674:return am;case 35675:return Am;case 35676:return lm;case 5124:case 35670:return cm;case 35667:case 35671:return hm;case 35668:case 35672:return um;case 35669:case 35673:return fm;case 5125:return dm;case 36294:return pm;case 36295:return mm;case 36296:return gm;case 35678:case 36198:case 36298:case 36306:case 35682:return xm;case 35679:case 36299:case 36307:return _m;case 35680:case 36300:case 36308:case 36293:return wm;case 36289:case 36303:case 36311:case 36292:return Mm}}function Em(i,t){i.uniform1fv(this.addr,t)}function ym(i,t){let e=fs(t,this.size,2);i.uniform2fv(this.addr,e)}function Sm(i,t){let e=fs(t,this.size,3);i.uniform3fv(this.addr,e)}function Cm(i,t){let e=fs(t,this.size,4);i.uniform4fv(this.addr,e)}function Bm(i,t){let e=fs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function bm(i,t){let e=fs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Tm(i,t){let e=fs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Im(i,t){i.uniform1iv(this.addr,t)}function Dm(i,t){i.uniform2iv(this.addr,t)}function Rm(i,t){i.uniform3iv(this.addr,t)}function Pm(i,t){i.uniform4iv(this.addr,t)}function Um(i,t){i.uniform1uiv(this.addr,t)}function Fm(i,t){i.uniform2uiv(this.addr,t)}function Lm(i,t){i.uniform3uiv(this.addr,t)}function Nm(i,t){i.uniform4uiv(this.addr,t)}function Qm(i,t,e){let n=this.cache,s=t.length,r=Ea(e,s);Ue(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=ya(mh):o=ph;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Om(i,t,e){let n=this.cache,s=t.length,r=Ea(e,s);Ue(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||_h,r[o])}function Gm(i,t,e){let n=this.cache,s=t.length,r=Ea(e,s);Ue(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=ya(gh):o=wh;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function km(i,t,e){let n=this.cache,s=t.length,r=Ea(e,s);Ue(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||xh,r[o])}function Hm(i){switch(i){case 5126:return Em;case 35664:return ym;case 35665:return Sm;case 35666:return Cm;case 35674:return Bm;case 35675:return bm;case 35676:return Tm;case 5124:case 35670:return Im;case 35667:case 35671:return Dm;case 35668:case 35672:return Rm;case 35669:case 35673:return Pm;case 5125:return Um;case 36294:return Fm;case 36295:return Lm;case 36296:return Nm;case 35678:case 36198:case 36298:case 36306:case 35682:return Qm;case 35679:case 36299:case 36307:return Om;case 35680:case 36300:case 36308:case 36293:return Gm;case 36289:case 36303:case 36311:case 36292:return km}}var KA=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=vm(e.type)}},XA=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Hm(e.type)}},qA=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},WA=/(\w+)(\])?(\[|\.)?/g;function $c(i,t){i.seq.push(t),i.map[t.id]=t}function zm(i,t,e){let n=i.name,s=n.length;for(WA.lastIndex=0;;){let r=WA.exec(n),o=WA.lastIndex,a=r[1],A=r[2]==="]",l=r[3];if(A&&(a=a|0),l===void 0||l==="["&&o+2===s){$c(e,l===void 0?new KA(a,i,t):new XA(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new qA(a),$c(e,f)),e=f}}}var hs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),A=t.getUniformLocation(e,a.name);zm(a,A,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],A=n[a.id];A.needsUpdate!==!1&&a.setValue(t,A.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function th(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Vm=37297,Wm=0;function Ym(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var eh=new Kt;function Jm(i){se._getMatrix(eh,se.workingColorSpace,i);let t=`mat3( ${eh.elements.map(e=>e.toFixed(4))} )`;switch(se.getTransfer(i)){case Ts:return[t,"LinearTransferOETF"];case ue:return[t,"sRGBTransferOETF"];default:return zt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function nh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Ym(i.getShaderSource(t),a)}else return r}function Km(i,t){let e=Jm(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Xm={[Ws]:"Linear",[Ys]:"Reinhard",[Js]:"Cineon",[Ks]:"ACESFilmic",[qs]:"AgX",[Zs]:"Neutral",[Xs]:"Custom"};function qm(i,t){let e=Xm[t];return e===void 0?(zt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var _a=new z;function Zm(){se.getLuminanceCoefficients(_a);let i=_a.x.toFixed(4),t=_a.y.toFixed(4),e=_a.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function jm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ar).join(`
`)}function $m(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function tg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Ar(i){return i!==""}function ih(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function sh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var eg=/^[ \t]*#include +<([\w\d./]+)>/gm;function ZA(i){return i.replace(eg,ng)}function ng(i,t){let e=te[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return ZA(e)}var ig=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rh(i){return i.replace(ig,sg)}function sg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function oh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var rg={[Ri]:"SHADOWMAP_TYPE_PCF",[As]:"SHADOWMAP_TYPE_VSM"};function og(i){return rg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ag={[ui]:"ENVMAP_MODE_REFRACTION"};function Ag(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":ag[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var lg={[wA]:"ENVMAP_BLENDING_MULTIPLY",[Sc]:"ENVMAP_BLENDING_MIX",[Cc]:"ENVMAP_BLENDING_ADD"};function cg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":lg[i.combine]||"ENVMAP_BLENDING_NONE"}function hg(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,A=og(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Ag(e),f=cg(e),c=jm(e),m=$m(r),g=s.createProgram(),w,p,d=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(w=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Ar).join(`
`),w.length>0&&(w+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Ar).join(`
`),p.length>0&&(p+=`
`)):(w=[oh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+A:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ar).join(`
`),p=[oh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+A:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Nn?"#define TONE_MAPPING":"",e.toneMapping!==Nn?te.tonemapping_pars_fragment:"",e.toneMapping!==Nn?qm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,Km("linearToOutputTexel",e.outputColorSpace),Zm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ar).join(`
`)),o=ZA(o),o=ih(o,e),o=sh(o,e),a=ZA(a),a=ih(a,e),a=sh(a,e),o=rh(o),a=rh(a),e.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,w=[c,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+w,p=["#define varying in",e.glslVersion===PA?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===PA?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let S=d+w+o,R=d+p+a,b=th(s,s.VERTEX_SHADER,S),y=th(s,s.FRAGMENT_SHADER,R);s.attachShader(g,b),s.attachShader(g,y),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function x(C){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(g)||"",L=s.getShaderInfoLog(b)||"",E=s.getShaderInfoLog(y)||"",I=F.trim(),Q=L.trim(),D=E.trim(),G=!0,V=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,b,y);else{let H=nh(s,b,"vertex"),K=nh(s,y,"fragment");Ht("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+I+`
`+H+`
`+K)}else I!==""?zt("WebGLProgram: Program Info Log:",I):(Q===""||D==="")&&(V=!1);V&&(C.diagnostics={runnable:G,programLog:I,vertexShader:{log:Q,prefix:w},fragmentShader:{log:D,prefix:p}})}s.deleteShader(b),s.deleteShader(y),u=new hs(s,g),v=tg(s,g)}let u;this.getUniforms=function(){return u===void 0&&x(this),u};let v;this.getAttributes=function(){return v===void 0&&x(this),v};let T=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(g,Vm)),T},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Wm++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=b,this.fragmentShader=y,this}var ug=0,jA=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new $A(t),e.set(t,n)),n}},$A=class{constructor(t){this.id=ug++,this.code=t,this.usedTimes=0}};function fg(i){return i===fi||i===sr||i===rr}function dg(i,t,e,n,s,r){let o=new ns,a=new jA,A=new Set,l=[],h=new Map,f=n.logarithmicDepthBuffer,c={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(u){return A.add(u),u===0?"uv":`uv${u}`}function g(u,v,T,C,F,L){let E=C.fog,I=F.geometry,Q=u.isMeshStandardMaterial||u.isMeshLambertMaterial||u.isMeshPhongMaterial?C.environment:null,D=u.isMeshStandardMaterial||u.isMeshLambertMaterial&&!u.envMap||u.isMeshPhongMaterial&&!u.envMap,G=t.get(u.envMap||Q,D),V=c[u.type],H=n.precision;u.precision!==null&&(H=n.getMaxPrecision(u.precision),H!==u.precision&&zt("WebGLProgram.getParameters:",u.precision,"not supported, using",H,"instead."));let K=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,Y=K!==void 0?K.length:0,j=0;I.morphAttributes.position!==void 0&&(j=1),I.morphAttributes.normal!==void 0&&(j=2),I.morphAttributes.color!==void 0&&(j=3);let q,k,it,nt;if(V){let yt=Gn[V];q=yt.vertexShader,k=yt.fragmentShader}else{q=u.vertexShader,k=u.fragmentShader;let yt=a.getVertexShaderStage(u),$t=a.getFragmentShaderStage(u);a.update(u,yt,$t),it=yt.id,nt=$t.id}let xt=i.getRenderTarget(),lt=i.state.buffers.depth.getReversed(),Bt=F.isInstancedMesh===!0,ce=F.isBatchedMesh===!0,Lt=!!u.map,ee=!!u.matcap,ot=!!G,Mt=ot&&G.isPMREMTexture===!0,rt=!!u.aoMap,vt=!!u.lightMap,Qt=!!u.bumpMap&&u.wireframe===!1,ut=!!u.normalMap,Wt=!!u.displacementMap,Gt=!!u.emissiveMap,_t=!!u.metalnessMap,Xt=!!u.roughnessMap,jt=u.anisotropy>0,U=u.clearcoat>0,re=u.diffuseRoughness>0,kt=u.dispersion>0,Jt=u.retroreflectivity>0,ct=u.iridescence>0,Ae=u.sheen>0,Rt=u.transmission>0,Pt=jt&&!!u.anisotropyMap,B=U&&!!u.clearcoatMap,_=U&&!!u.clearcoatNormalMap,O=U&&!!u.clearcoatRoughnessMap,st=re&&!!u.diffuseRoughnessMap,et=ct&&!!u.iridescenceMap,ht=ct&&!!u.iridescenceThicknessMap,pt=Ae&&!!u.sheenColorMap,$=Ae&&!!u.sheenRoughnessMap,tt=!!u.specularMap,dt=!!u.specularColorMap,bt=!!u.specularIntensityMap,P=Rt&&!!u.transmissionMap,Z=Rt&&!!u.thicknessMap,at=!!u.gradientMap,ft=!!u.alphaMap,wt=u.alphaTest>0,Et=!!u.alphaHash,Vt=!!u.extensions,At=Nn;u.toneMapped&&(xt===null||xt.isXRRenderTarget===!0)&&(At=i.toneMapping);let qt=Mt?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Ft={shaderID:V,shaderType:u.type,shaderName:u.name,vertexShader:q,fragmentShader:k,defines:u.defines,customVertexShaderID:it,customFragmentShaderID:nt,isRawShaderMaterial:u.isRawShaderMaterial===!0,glslVersion:u.glslVersion,precision:H,batching:ce,batchingColor:ce&&F._colorsTexture!==null,instancing:Bt,instancingColor:Bt&&F.instanceColor!==null,instancingMorph:Bt&&F.morphTexture!==null,outputColorSpace:xt===null?i.outputColorSpace:xt.isXRRenderTarget===!0?xt.texture.colorSpace:se.workingColorSpace,alphaToCoverage:!!u.alphaToCoverage,map:Lt,matcap:ee,envMap:ot,envMapMode:ot&&G.mapping,envMapPMREM:Mt,envMapMaxLod:Mt?qt.length-1:null,envMapSize:Mt?qt[0].width:null,aoMap:rt,lightMap:vt,bumpMap:Qt,normalMap:ut,displacementMap:Wt,emissiveMap:Gt,normalMapObjectSpace:ut&&u.normalMapType===Tc,normalMapTangentSpace:ut&&u.normalMapType===ma,packedNormalMap:ut&&u.normalMapType===ma&&fg(u.normalMap.format),metalnessMap:_t,roughnessMap:Xt,anisotropy:jt,anisotropyMap:Pt,clearcoat:U,clearcoatMap:B,clearcoatNormalMap:_,clearcoatRoughnessMap:O,diffuseRoughness:re,diffuseRoughnessMap:st,dispersion:kt,retroreflection:Jt,iridescence:ct,iridescenceMap:et,iridescenceThicknessMap:ht,sheen:Ae,sheenColorMap:pt,sheenRoughnessMap:$,specularMap:tt,specularColorMap:dt,specularIntensityMap:bt,transmission:Rt,transmissionMap:P,thicknessMap:Z,gradientMap:at,opaque:u.transparent===!1&&u.blending===ls&&u.alphaToCoverage===!1,alphaMap:ft,alphaTest:wt,alphaHash:Et,combine:u.combine,mapUv:Lt&&m(u.map.channel),aoMapUv:rt&&m(u.aoMap.channel),lightMapUv:vt&&m(u.lightMap.channel),bumpMapUv:Qt&&m(u.bumpMap.channel),normalMapUv:ut&&m(u.normalMap.channel),displacementMapUv:Wt&&m(u.displacementMap.channel),emissiveMapUv:Gt&&m(u.emissiveMap.channel),metalnessMapUv:_t&&m(u.metalnessMap.channel),roughnessMapUv:Xt&&m(u.roughnessMap.channel),anisotropyMapUv:Pt&&m(u.anisotropyMap.channel),clearcoatMapUv:B&&m(u.clearcoatMap.channel),clearcoatNormalMapUv:_&&m(u.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:O&&m(u.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:st&&m(u.diffuseRoughnessMap.channel),iridescenceMapUv:et&&m(u.iridescenceMap.channel),iridescenceThicknessMapUv:ht&&m(u.iridescenceThicknessMap.channel),sheenColorMapUv:pt&&m(u.sheenColorMap.channel),sheenRoughnessMapUv:$&&m(u.sheenRoughnessMap.channel),specularMapUv:tt&&m(u.specularMap.channel),specularColorMapUv:dt&&m(u.specularColorMap.channel),specularIntensityMapUv:bt&&m(u.specularIntensityMap.channel),transmissionMapUv:P&&m(u.transmissionMap.channel),thicknessMapUv:Z&&m(u.thicknessMap.channel),alphaMapUv:ft&&m(u.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(ut||jt),vertexNormals:!!I.attributes.normal,vertexColors:u.vertexColors,vertexAlphas:u.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!I.attributes.uv&&(Lt||ft),fog:!!E,useFog:u.fog===!0,fogExp2:!!E&&E.isFogExp2,flatShading:u.wireframe===!1&&(u.flatShading===!0||I.attributes.normal===void 0&&ut===!1&&(u.isMeshLambertMaterial||u.isMeshPhongMaterial||u.isMeshStandardMaterial||u.isMeshPhysicalMaterial)),sizeAttenuation:u.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:lt,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:j,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbeGrids:L.filter(yt=>yt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:u.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:At,decodeVideoTexture:Lt&&u.map.isVideoTexture===!0&&se.getTransfer(u.map.colorSpace)===ue,decodeVideoTextureEmissive:Gt&&u.emissiveMap.isVideoTexture===!0&&se.getTransfer(u.emissiveMap.colorSpace)===ue,premultipliedAlpha:u.premultipliedAlpha,doubleSided:u.side===cn,flipSided:u.side===Ne,useDepthPacking:u.depthPacking>=0,depthPacking:u.depthPacking||0,index0AttributeName:u.index0AttributeName,extensionClipCullDistance:Vt&&u.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&u.extensions.multiDraw===!0||ce)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:u.customProgramCacheKey()};return Ft.vertexUv1s=A.has(1),Ft.vertexUv2s=A.has(2),Ft.vertexUv3s=A.has(3),A.clear(),Ft}function w(u){let v=[];if(u.shaderID?v.push(u.shaderID):(v.push(u.customVertexShaderID),v.push(u.customFragmentShaderID)),u.defines!==void 0)for(let T in u.defines)v.push(T),v.push(u.defines[T]);return u.isRawShaderMaterial===!1&&(p(v,u),d(v,u)),v.push(u.customProgramCacheKey),v.join()}function p(u,v){u.push(v.precision),u.push(v.outputColorSpace),u.push(v.envMapMode),u.push(v.envMapPMREM),u.push(v.envMapMaxLod),u.push(v.envMapSize),u.push(v.mapUv),u.push(v.alphaMapUv),u.push(v.lightMapUv),u.push(v.aoMapUv),u.push(v.bumpMapUv),u.push(v.normalMapUv),u.push(v.displacementMapUv),u.push(v.emissiveMapUv),u.push(v.metalnessMapUv),u.push(v.roughnessMapUv),u.push(v.anisotropyMapUv),u.push(v.clearcoatMapUv),u.push(v.clearcoatNormalMapUv),u.push(v.clearcoatRoughnessMapUv),u.push(v.diffuseRoughnessMapUv),u.push(v.iridescenceMapUv),u.push(v.iridescenceThicknessMapUv),u.push(v.sheenColorMapUv),u.push(v.sheenRoughnessMapUv),u.push(v.specularMapUv),u.push(v.specularColorMapUv),u.push(v.specularIntensityMapUv),u.push(v.transmissionMapUv),u.push(v.thicknessMapUv),u.push(v.combine),u.push(v.fogExp2),u.push(v.sizeAttenuation),u.push(v.morphTargetsCount),u.push(v.numSunLights),u.push(v.numDirLights),u.push(v.numPointLights),u.push(v.numSpotLights),u.push(v.numSpotLightMaps),u.push(v.numHemiLights),u.push(v.numRectAreaLights),u.push(v.numSunLightShadows),u.push(v.numDirLightShadows),u.push(v.numPointLightShadows),u.push(v.numSpotLightShadows),u.push(v.numSpotLightShadowsWithMaps),u.push(v.numLightProbeGrids),u.push(v.shadowMapType),u.push(v.toneMapping),u.push(v.numClippingPlanes),u.push(v.numClipIntersection),u.push(v.depthPacking)}function d(u,v){o.disableAll(),v.instancing&&o.enable(0),v.instancingColor&&o.enable(1),v.instancingMorph&&o.enable(2),v.matcap&&o.enable(3),v.envMap&&o.enable(4),v.normalMapObjectSpace&&o.enable(5),v.normalMapTangentSpace&&o.enable(6),v.clearcoat&&o.enable(7),v.iridescence&&o.enable(8),v.alphaTest&&o.enable(9),v.vertexColors&&o.enable(10),v.vertexAlphas&&o.enable(11),v.vertexUv1s&&o.enable(12),v.vertexUv2s&&o.enable(13),v.vertexUv3s&&o.enable(14),v.vertexTangents&&o.enable(15),v.anisotropy&&o.enable(16),v.alphaHash&&o.enable(17),v.batching&&o.enable(18),v.dispersion&&o.enable(19),v.retroreflection&&o.enable(24),v.diffuseRoughness&&o.enable(25),v.batchingColor&&o.enable(20),v.gradientMap&&o.enable(21),v.packedNormalMap&&o.enable(22),v.vertexNormals&&o.enable(23),u.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),v.numLightProbeGrids>0&&o.enable(22),v.hasPositionAttribute&&o.enable(23),u.push(o.mask)}function S(u){let v=c[u.type],T;if(v){let C=Gn[v];T=$n.clone(C.uniforms)}else T=u.uniforms;return T}function R(u,v){let T=h.get(v);return T!==void 0?++T.usedTimes:(T=new hg(i,v,u,s),l.push(T),h.set(v,T)),T}function b(u){if(--u.usedTimes===0){let v=l.indexOf(u);l[v]=l[l.length-1],l.pop(),h.delete(u.cacheKey),u.destroy()}}function y(u){a.remove(u)}function x(){a.dispose()}return{getParameters:g,getProgramCacheKey:w,getUniforms:S,acquireProgram:R,releaseProgram:b,releaseShaderCache:y,programs:l,dispose:x}}function pg(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,A){i.get(o)[a]=A}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function mg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function ah(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Ah(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(c){let m=0;return c.isInstancedMesh&&(m+=2),c.isSkinnedMesh&&(m+=1),m}function a(c,m,g,w,p,d){let S=i[t];return S===void 0?(S={id:c.id,object:c,geometry:m,material:g,materialVariant:o(c),groupOrder:w,renderOrder:c.renderOrder,z:p,group:d},i[t]=S):(S.id=c.id,S.object=c,S.geometry=m,S.material=g,S.materialVariant=o(c),S.groupOrder=w,S.renderOrder=c.renderOrder,S.z=p,S.group=d),t++,S}function A(c,m,g,w,p,d,S){S.reversedDepth===!0&&(p=-p);let R=a(c,m,g,w,p,d);g.transmission>0?n.push(R):g.transparent===!0?s.push(R):e.push(R)}function l(c,m,g,w,p,d){let S=a(c,m,g,w,p,d);g.transmission>0?n.unshift(S):g.transparent===!0?s.unshift(S):e.unshift(S)}function h(c,m){e.length>1&&e.sort(c||mg),n.length>1&&n.sort(m||ah),s.length>1&&s.sort(m||ah)}function f(){for(let c=t,m=i.length;c<m;c++){let g=i[c];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:A,unshift:l,finish:f,sort:h}}function gg(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Ah,i.set(n,[o])):s>=r.length?(o=new Ah,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function xg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new z,color:new Dt};break;case"SpotLight":e={position:new z,direction:new z,color:new Dt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new Dt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new Dt,groundColor:new Dt};break;case"RectAreaLight":e={color:new Dt,position:new z,halfWidth:new z,halfHeight:new z};break}return i[t.id]=e,e}}}function _g(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var wg=0;function Mg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function vg(i){let t=new xg,e=_g(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new z,r=new le,o=new le;function a(l){let h=0,f=0,c=0,m=0,g=0,w=0,p=0,d=0,S=0,R=0,b=0,y=0,x=0,u=0,v=0,T=0;l.sort(Mg);for(let F=0,L=l.length;F<L;F++){let E=l[F],I=E.color,Q=E.intensity,D=E.distance,G=null;if(E.shadow&&E.shadow.map&&(E.shadow.map.texture.format===fi?G=E.shadow.map.texture:G=E.shadow.map.depthTexture||E.shadow.map.texture),E.isAmbientLight)h+=I.r*Q,f+=I.g*Q,c+=I.b*Q;else if(E.isSunLight){let V=t.get(E);if(V.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let H=E.shadow,K=e.get(E);K.shadowIntensity=H.intensity,K.shadowBias=H.bias,K.shadowNormalBias=H.normalBias,K.shadowRadius=H.radius,K.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),n.sunShadow[g]=K,n.sunShadowMap[g]=G;let Y=H.getViewportCount();for(let j=0;j<Y;j++)n.sunShadowMatrix[w+j]=H.getMatrix(j),n.sunShadowCascade[w+j]=H._cascadeData[j];w+=Y,g++}n.sun[m]=V,m++}else if(E.isDirectionalLight){let V=t.get(E);if(V.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let H=E.shadow,K=e.get(E);K.shadowIntensity=H.intensity,K.shadowBias=H.bias,K.shadowNormalBias=H.normalBias,K.shadowRadius=H.radius,K.shadowMapSize=H.mapSize,n.directionalShadow[p]=K,n.directionalShadowMap[p]=G,n.directionalShadowMatrix[p]=E.shadow.matrix,y++}n.directional[p]=V,p++}else if(E.isSpotLight){let V=t.get(E);V.position.setFromMatrixPosition(E.matrixWorld),V.color.copy(I).multiplyScalar(Q),V.distance=D,V.coneCos=Math.cos(E.angle),V.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),V.decay=E.decay,n.spot[S]=V;let H=E.shadow;if(E.map&&(n.spotLightMap[v]=E.map,v++,H.updateMatrices(E),E.castShadow&&T++),n.spotLightMatrix[S]=H.matrix,E.castShadow){let K=e.get(E);K.shadowIntensity=H.intensity,K.shadowBias=H.bias,K.shadowNormalBias=H.normalBias,K.shadowRadius=H.radius,K.shadowMapSize=H.mapSize,n.spotShadow[S]=K,n.spotShadowMap[S]=G,u++}S++}else if(E.isRectAreaLight){let V=t.get(E);V.color.copy(I).multiplyScalar(Q),V.halfWidth.set(E.width*.5,0,0),V.halfHeight.set(0,E.height*.5,0),n.rectArea[R]=V,R++}else if(E.isPointLight){let V=t.get(E);if(V.color.copy(E.color).multiplyScalar(E.intensity),V.distance=E.distance,V.decay=E.decay,E.castShadow){let H=E.shadow,K=e.get(E);K.shadowIntensity=H.intensity,K.shadowBias=H.bias,K.shadowNormalBias=H.normalBias,K.shadowRadius=H.radius,K.shadowMapSize=H.mapSize,K.shadowCameraNear=H.camera.near,K.shadowCameraFar=H.camera.far,n.pointShadow[d]=K,n.pointShadowMap[d]=G,n.pointShadowMatrix[d]=E.shadow.matrix,x++}n.point[d]=V,d++}else if(E.isHemisphereLight){let V=t.get(E);V.skyColor.copy(E.color).multiplyScalar(Q),V.groundColor.copy(E.groundColor).multiplyScalar(Q),n.hemi[b]=V,b++}}R>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=St.LTC_FLOAT_1,n.rectAreaLTC2=St.LTC_FLOAT_2):(n.rectAreaLTC1=St.LTC_HALF_1,n.rectAreaLTC2=St.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=c;let C=n.hash;(C.sunLength!==m||C.directionalLength!==p||C.pointLength!==d||C.spotLength!==S||C.rectAreaLength!==R||C.hemiLength!==b||C.numSunShadows!==g||C.numDirectionalShadows!==y||C.numPointShadows!==x||C.numSpotShadows!==u||C.numSpotMaps!==v)&&(n.sun.length=m,n.directional.length=p,n.spot.length=S,n.rectArea.length=R,n.point.length=d,n.hemi.length=b,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=w,n.sunShadowCascade.length=w,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.directionalShadowMatrix.length=y,n.pointShadow.length=x,n.pointShadowMap.length=x,n.pointShadowMatrix.length=x,n.spotShadow.length=u,n.spotShadowMap.length=u,n.spotLightMatrix.length=u+v-T,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=T,C.sunLength=m,C.directionalLength=p,C.pointLength=d,C.spotLength=S,C.rectAreaLength=R,C.hemiLength=b,C.numSunShadows=g,C.numDirectionalShadows=y,C.numPointShadows=x,C.numSpotShadows=u,C.numSpotMaps=v,n.version=wg++)}function A(l,h){let f=0,c=0,m=0,g=0,w=0,p=0,d=h.matrixWorldInverse;for(let S=0,R=l.length;S<R;S++){let b=l[S];if(b.isSunLight){let y=n.sun[f];y.direction.setFromMatrixPosition(b.matrixWorld),y.direction.transformDirection(d),f++}else if(b.isDirectionalLight){let y=n.directional[c];y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(d),c++}else if(b.isSpotLight){let y=n.spot[g];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(d),y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(d),g++}else if(b.isRectAreaLight){let y=n.rectArea[w];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(d),o.identity(),r.copy(b.matrixWorld),r.premultiply(d),o.extractRotation(r),y.halfWidth.set(b.width*.5,0,0),y.halfHeight.set(0,b.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),w++}else if(b.isPointLight){let y=n.point[m];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(d),m++}else if(b.isHemisphereLight){let y=n.hemi[p];y.direction.setFromMatrixPosition(b.matrixWorld),y.direction.transformDirection(d),p++}}}return{setup:a,setupView:A,state:n}}function lh(i){let t=new vg(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function a(f){n.push(f)}function A(){t.setup(e),s.sort((f,c)=>f.priority-c.priority||f.id-c.id)}function l(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:A,setupLightsView:l,pushLight:o,pushShadow:a}}function Eg(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new lh(i),t.set(s,[a])):r>=o.length?(a=new lh(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var yg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Sg=`uniform sampler2D shadow_pass;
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
}`,Cg=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],Bg=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],ch=new le,ar=new z,YA=new z;function bg(i,t,e){let n=new oi,s=new Nt,r=new Nt,o=new de,a=new go,A=new xo,l={},h=e.maxTextureSize,f={[hi]:Ne,[Ne]:hi,[cn]:cn},c=new ge({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Nt},radius:{value:4}},vertexShader:yg,fragmentShader:Sg}),m=c.clone();m.defines.HORIZONTAL_PASS=1;let g=new Ce;g.setAttribute("position",new Ie(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let w=new ve(g,c),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ri;let d=this.type;this.render=function(x,u,v){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||x.length===0)return;this.type===oc&&(zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ri);let T=i.getRenderTarget(),C=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),L=i.state;L.setBlending(qn),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let E=d!==this.type;E&&u.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(Q=>Q.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,Q=x.length;I<Q;I++){let D=x[I],G=D.shadow;if(G===void 0){zt("WebGLShadowMap:",D,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let V=G.getFrameExtents();s.multiply(V),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/V.x),s.x=r.x*V.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/V.y),s.y=r.y*V.y,G.mapSize.y=r.y));let H=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=H,G.map===null||E===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===As){if(D.isPointLight){zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Re(s.x,s.y,{format:fi,type:Qe,minFilter:Ye,magFilter:Ye,generateMipmaps:!1}),G.map.texture.name=D.name+".shadowMap",G.map.depthTexture=new Xn(s.x,s.y,qe),G.map.depthTexture.name=D.name+".shadowMapDepth",G.map.depthTexture.format=Tn,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=ye,G.map.depthTexture.magFilter=ye}else D.isPointLight?(G.map=new lr(s.x),G.map.depthTexture=new Ns(s.x,Mn)):(G.map=new Re(s.x,s.y),G.map.depthTexture=new Xn(s.x,s.y,Mn)),G.map.depthTexture.name=D.name+".shadowMap",G.map.depthTexture.format=Tn,this.type===Ri?(G.map.depthTexture.compareFunction=H?IA:TA,G.map.depthTexture.minFilter=Ye,G.map.depthTexture.magFilter=Ye):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=ye,G.map.depthTexture.magFilter=ye);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let K=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();D.isPointLight!==!0&&G.updateMatrices(D,v);let Y=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:v.layers;for(let j=0;j<K;j++){let q=G.getCamera(j);if(D.isPointLight){let k=G.camera,it=G.matrix,nt=D.distance||k.far;nt!==k.far&&(k.far=nt,k.updateProjectionMatrix()),ar.setFromMatrixPosition(D.matrixWorld),k.position.copy(ar),YA.copy(k.position),YA.add(Cg[j]),k.up.copy(Bg[j]),k.lookAt(YA),k.updateMatrixWorld(),it.makeTranslation(-ar.x,-ar.y,-ar.z),ch.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),G._frustum.setFromProjectionMatrix(ch,k.coordinateSystem,k.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,j),i.clear();else{j===0&&(i.setRenderTarget(G.map),i.clear());let k=G.getViewport(j);o.set(r.x*k.x,r.y*k.y,r.x*k.z,r.y*k.w),L.viewport(o)}n=G.getFrustum(j),b(u,v,q,D,Y,this.type)}G.isPointLightShadow!==!0&&this.type===As&&S(G,v),G.needsUpdate=!1}d=this.type,p.needsUpdate=!1,i.setRenderTarget(T,C,F)};function S(x,u){let v=t.update(w);c.defines.VSM_SAMPLES!==x.blurSamples&&(c.defines.VSM_SAMPLES=x.blurSamples,m.defines.VSM_SAMPLES=x.blurSamples,c.needsUpdate=!0,m.needsUpdate=!0),x.mapPass===null?x.mapPass=new Re(s.x,s.y,{format:fi,type:Qe}):(x.mapPass.width!==x.map.width||x.mapPass.height!==x.map.height)&&x.mapPass.setSize(x.map.width,x.map.height),c.uniforms.shadow_pass.value=x.map.depthTexture,c.uniforms.resolution.value.set(x.map.width,x.map.height),c.uniforms.radius.value=x.radius,i.setRenderTarget(x.mapPass),i.clear(),i.renderBufferDirect(u,null,v,c,w,null),m.uniforms.shadow_pass.value=x.mapPass.texture,m.uniforms.resolution.value.set(x.map.width,x.map.height),m.uniforms.radius.value=x.radius,i.setRenderTarget(x.map),i.clear(),i.renderBufferDirect(u,null,v,m,w,null)}function R(x,u,v,T){let C=null,F=v.isPointLight===!0?x.customDistanceMaterial:x.customDepthMaterial;if(F!==void 0)C=F;else if(C=v.isPointLight===!0?A:a,i.localClippingEnabled&&u.clipShadows===!0&&Array.isArray(u.clippingPlanes)&&u.clippingPlanes.length!==0||u.displacementMap&&u.displacementScale!==0||u.alphaMap&&u.alphaTest>0||u.map&&u.alphaTest>0||u.alphaToCoverage===!0){let L=C.uuid,E=u.uuid,I=l[L];I===void 0&&(I={},l[L]=I);let Q=I[E];Q===void 0&&(Q=C.clone(),I[E]=Q,u.addEventListener("dispose",y)),C=Q}if(C.visible=u.visible,C.wireframe=u.wireframe,T===As?C.side=u.shadowSide!==null?u.shadowSide:u.side:C.side=u.shadowSide!==null?u.shadowSide:f[u.side],C.alphaMap=u.alphaMap,C.alphaTest=u.alphaToCoverage===!0?.5:u.alphaTest,C.map=u.map,C.clipShadows=u.clipShadows,C.clippingPlanes=u.clippingPlanes,C.clipIntersection=u.clipIntersection,C.displacementMap=u.displacementMap,C.displacementScale=u.displacementScale,C.displacementBias=u.displacementBias,C.wireframeLinewidth=u.wireframeLinewidth,C.linewidth=u.linewidth,v.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let L=i.properties.get(C);L.light=v}return C}function b(x,u,v,T,C,F){if(x.visible===!1)return;if(x.layers.test(C)&&(x.isMesh||x.isLine||x.isPoints)&&(x.castShadow||x.receiveShadow&&F===As)&&(!x.frustumCulled||x.intersectsFrustum(n))){x.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,x.matrixWorld);let I=t.update(x),Q=x.material;if(Array.isArray(Q)){let D=I.groups;for(let G=0,V=D.length;G<V;G++){let H=D[G],K=Q[H.materialIndex];if(K&&K.visible){let Y=R(x,K,T,F);x.onBeforeShadow(i,x,u,v,I,Y,H),i.renderBufferDirect(v,null,I,Y,x,H),x.onAfterShadow(i,x,u,v,I,Y,H)}}}else if(Q.visible){let D=R(x,Q,T,F);x.onBeforeShadow(i,x,u,v,I,D,null),i.renderBufferDirect(v,null,I,D,x,null),x.onAfterShadow(i,x,u,v,I,D,null)}}let E=x.children;for(let I=0,Q=E.length;I<Q;I++)b(E[I],u,v,T,C,F)}function y(x){x.target.removeEventListener("dispose",y);for(let v in l){let T=l[v],C=x.target.uuid;C in T&&(T[C].dispose(),delete T[C])}}}function Tg(i,t){function e(){let P=!1,Z=new de,at=null,ft=new de(0,0,0,0);return{setMask:function(wt){at!==wt&&!P&&(i.colorMask(wt,wt,wt,wt),at=wt)},setLocked:function(wt){P=wt},setClear:function(wt,Et,Vt,At,qt){qt===!0&&(wt*=At,Et*=At,Vt*=At),Z.set(wt,Et,Vt,At),ft.equals(Z)===!1&&(i.clearColor(wt,Et,Vt,At),ft.copy(Z))},reset:function(){P=!1,at=null,ft.set(-1,0,0,0)}}}function n(){let P=!1,Z=!1,at=null,ft=null,wt=null;return{setReversed:function(Et){if(Z!==Et){let Vt=t.get("EXT_clip_control");Et?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT),Z=Et;let At=wt;wt=null,this.setClear(At)}},getReversed:function(){return Z},setTest:function(Et){Et?lt(i.DEPTH_TEST):Bt(i.DEPTH_TEST)},setMask:function(Et){at!==Et&&!P&&(i.depthMask(Et),at=Et)},setFunc:function(Et){if(Z&&(Et=Gc[Et]),ft!==Et){switch(Et){case Zr:i.depthFunc(i.NEVER);break;case jr:i.depthFunc(i.ALWAYS);break;case $r:i.depthFunc(i.LESS);break;case ji:i.depthFunc(i.LEQUAL);break;case to:i.depthFunc(i.EQUAL);break;case eo:i.depthFunc(i.GEQUAL);break;case no:i.depthFunc(i.GREATER);break;case io:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ft=Et}},setLocked:function(Et){P=Et},setClear:function(Et){wt!==Et&&(wt=Et,Z&&(Et=1-Et),i.clearDepth(Et))},reset:function(){P=!1,at=null,ft=null,wt=null,Z=!1}}}function s(){let P=!1,Z=null,at=null,ft=null,wt=null,Et=null,Vt=null,At=null,qt=null;return{setTest:function(Ft){P||(Ft?lt(i.STENCIL_TEST):Bt(i.STENCIL_TEST))},setMask:function(Ft){Z!==Ft&&!P&&(i.stencilMask(Ft),Z=Ft)},setFunc:function(Ft,yt,$t){(at!==Ft||ft!==yt||wt!==$t)&&(i.stencilFunc(Ft,yt,$t),at=Ft,ft=yt,wt=$t)},setOp:function(Ft,yt,$t){(Et!==Ft||Vt!==yt||At!==$t)&&(i.stencilOp(Ft,yt,$t),Et=Ft,Vt=yt,At=$t)},setLocked:function(Ft){P=Ft},setClear:function(Ft){qt!==Ft&&(i.clearStencil(Ft),qt=Ft)},reset:function(){P=!1,Z=null,at=null,ft=null,wt=null,Et=null,Vt=null,At=null,qt=null}}}let r=new e,o=new n,a=new s,A={},l=new WeakMap,h={},f={},c={},m=new WeakMap,g=[],w=null,p=!1,d=null,S=null,R=null,b=null,y=null,x=null,u=null,v=new Dt(0,0,0),T=0,C=!1,F=null,L=null,E=null,I=null,Q=null,D=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,V=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(H)[1]),G=V>=1):H.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),G=V>=2);let K=null,Y={},j=i.getParameter(i.SCISSOR_BOX),q=i.getParameter(i.VIEWPORT),k=new de().fromArray(j),it=new de().fromArray(q);function nt(P,Z,at,ft){let wt=new Uint8Array(4),Et=i.createTexture();i.bindTexture(P,Et),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Vt=0;Vt<at;Vt++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(Z,0,i.RGBA,1,1,ft,0,i.RGBA,i.UNSIGNED_BYTE,wt):i.texImage2D(Z+Vt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,wt);return Et}let xt={};xt[i.TEXTURE_2D]=nt(i.TEXTURE_2D,i.TEXTURE_2D,1),xt[i.TEXTURE_CUBE_MAP]=nt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),xt[i.TEXTURE_2D_ARRAY]=nt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),xt[i.TEXTURE_3D]=nt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),lt(i.DEPTH_TEST),o.setFunc(ji),ut(!1),Wt(pA),lt(i.CULL_FACE),vt(qn);function lt(P){h[P]!==!0&&(i.enable(P),h[P]=!0)}function Bt(P){h[P]!==!1&&(i.disable(P),h[P]=!1)}function ce(P,Z){return P===i.FRAMEBUFFER?c[i.DRAW_FRAMEBUFFER]===Z&&c[i.READ_FRAMEBUFFER]===Z?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Z),c[i.DRAW_FRAMEBUFFER]=Z,c[i.READ_FRAMEBUFFER]=Z,!0):c[P]===Z?!1:(i.bindFramebuffer(P,Z),c[P]=Z,!0)}function Lt(P){return P===i.FRAMEBUFFER&&(P=i.DRAW_FRAMEBUFFER),c[P]||null}function ee(P,Z){let at=g,ft=!1;if(P){at=m.get(Z),at===void 0&&(at=[],m.set(Z,at));let wt=P.textures;if(at.length!==wt.length||at[0]!==i.COLOR_ATTACHMENT0){for(let Et=0,Vt=wt.length;Et<Vt;Et++)at[Et]=i.COLOR_ATTACHMENT0+Et;at.length=wt.length,ft=!0}}else at[0]!==i.BACK&&(at[0]=i.BACK,ft=!0);ft&&i.drawBuffers(at)}function ot(P){return w!==P?(i.useProgram(P),w=P,!0):!1}let Mt={[Pi]:i.FUNC_ADD,[Ac]:i.FUNC_SUBTRACT,[lc]:i.FUNC_REVERSE_SUBTRACT};Mt[cc]=i.MIN,Mt[hc]=i.MAX;let rt={[uc]:i.ZERO,[fc]:i.ONE,[dc]:i.SRC_COLOR,[xA]:i.SRC_ALPHA,[wc]:i.SRC_ALPHA_SATURATE,[xc]:i.DST_COLOR,[mc]:i.DST_ALPHA,[pc]:i.ONE_MINUS_SRC_COLOR,[_A]:i.ONE_MINUS_SRC_ALPHA,[_c]:i.ONE_MINUS_DST_COLOR,[gc]:i.ONE_MINUS_DST_ALPHA,[Mc]:i.CONSTANT_COLOR,[vc]:i.ONE_MINUS_CONSTANT_COLOR,[Ec]:i.CONSTANT_ALPHA,[yc]:i.ONE_MINUS_CONSTANT_ALPHA};function vt(P,Z,at,ft,wt,Et,Vt,At,qt,Ft){if(P===qn){p===!0&&(Bt(i.BLEND),p=!1);return}if(p===!1&&(lt(i.BLEND),p=!0),P!==ac){if(P!==d||Ft!==C){if((S!==Pi||y!==Pi)&&(i.blendEquation(i.FUNC_ADD),S=Pi,y=Pi),Ft)switch(P){case ls:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hn:i.blendFunc(i.ONE,i.ONE);break;case mA:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case gA:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ht("WebGLState: Invalid blending: ",P);break}else switch(P){case ls:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case mA:Ht("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case gA:Ht("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ht("WebGLState: Invalid blending: ",P);break}R=null,b=null,x=null,u=null,v.set(0,0,0),T=0,d=P,C=Ft}return}wt=wt||Z,Et=Et||at,Vt=Vt||ft,(Z!==S||wt!==y)&&(i.blendEquationSeparate(Mt[Z],Mt[wt]),S=Z,y=wt),(at!==R||ft!==b||Et!==x||Vt!==u)&&(i.blendFuncSeparate(rt[at],rt[ft],rt[Et],rt[Vt]),R=at,b=ft,x=Et,u=Vt),(At.equals(v)===!1||qt!==T)&&(i.blendColor(At.r,At.g,At.b,qt),v.copy(At),T=qt),d=P,C=!1}function Qt(P,Z){P.side===cn?Bt(i.CULL_FACE):lt(i.CULL_FACE);let at=P.side===Ne;Z&&(at=!at),ut(at),P.blending===ls&&P.transparent===!1?vt(qn):vt(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),o.setFunc(P.depthFunc),o.setTest(P.depthTest),o.setMask(P.depthWrite),r.setMask(P.colorWrite);let ft=P.stencilWrite;a.setTest(ft),ft&&(a.setMask(P.stencilWriteMask),a.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),a.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),_t(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?lt(i.SAMPLE_ALPHA_TO_COVERAGE):Bt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ut(P){F!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),F=P)}function Wt(P){P!==sc?(lt(i.CULL_FACE),P!==L&&(P===pA?i.cullFace(i.BACK):P===rc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Bt(i.CULL_FACE),L=P}function Gt(P){P!==E&&(G&&i.lineWidth(P),E=P)}function _t(P,Z,at){P?(lt(i.POLYGON_OFFSET_FILL),(I!==Z||Q!==at)&&(I=Z,Q=at,o.getReversed()&&(Z=-Z,at=-at),i.polygonOffset(Z,at))):Bt(i.POLYGON_OFFSET_FILL)}function Xt(P){P?lt(i.SCISSOR_TEST):Bt(i.SCISSOR_TEST)}function jt(P){P===void 0&&(P=i.TEXTURE0+D-1),K!==P&&(i.activeTexture(P),K=P)}function U(P,Z,at){at===void 0&&(K===null?at=i.TEXTURE0+D-1:at=K);let ft=Y[at];ft===void 0&&(ft={type:void 0,texture:void 0},Y[at]=ft),(ft.type!==P||ft.texture!==Z)&&(K!==at&&(i.activeTexture(at),K=at),i.bindTexture(P,Z||xt[P]),ft.type=P,ft.texture=Z)}function re(){let P=Y[K];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function kt(){try{i.compressedTexImage2D(...arguments)}catch(P){Ht("WebGLState:",P)}}function Jt(){try{i.compressedTexImage3D(...arguments)}catch(P){Ht("WebGLState:",P)}}function ct(){try{i.texSubImage2D(...arguments)}catch(P){Ht("WebGLState:",P)}}function Ae(){try{i.texSubImage3D(...arguments)}catch(P){Ht("WebGLState:",P)}}function Rt(){try{i.compressedTexSubImage2D(...arguments)}catch(P){Ht("WebGLState:",P)}}function Pt(){try{i.compressedTexSubImage3D(...arguments)}catch(P){Ht("WebGLState:",P)}}function B(){try{i.texStorage2D(...arguments)}catch(P){Ht("WebGLState:",P)}}function _(){try{i.texStorage3D(...arguments)}catch(P){Ht("WebGLState:",P)}}function O(){try{i.texImage2D(...arguments)}catch(P){Ht("WebGLState:",P)}}function st(){try{i.texImage3D(...arguments)}catch(P){Ht("WebGLState:",P)}}function et(P){return f[P]!==void 0?f[P]:i.getParameter(P)}function ht(P,Z){f[P]!==Z&&(i.pixelStorei(P,Z),f[P]=Z)}function pt(P){k.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),k.copy(P))}function $(P){it.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),it.copy(P))}function tt(P,Z){let at=l.get(Z);at===void 0&&(at=new WeakMap,l.set(Z,at));let ft=at.get(P);ft===void 0&&(ft=i.getUniformBlockIndex(Z,P.name),i.uniformBlockBinding(Z,ft,ft),at.set(P,ft))}function dt(P,Z,at){let wt=l.get(Z).get(P);A[wt]!==at&&(i.bindBufferBase(i.UNIFORM_BUFFER,wt,at),A[wt]=at)}function bt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},K=null,Y={},c={},A={},m=new WeakMap,g=[],w=null,p=!1,d=null,S=null,R=null,b=null,y=null,x=null,u=null,v=new Dt(0,0,0),T=0,C=!1,F=null,L=null,E=null,I=null,Q=null,k.set(0,0,i.canvas.width,i.canvas.height),it.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:lt,disable:Bt,bindFramebuffer:ce,getBoundFramebuffer:Lt,drawBuffers:ee,useProgram:ot,setBlending:vt,setMaterial:Qt,setFlipSided:ut,setCullFace:Wt,setLineWidth:Gt,setPolygonOffset:_t,setScissorTest:Xt,activeTexture:jt,bindTexture:U,unbindTexture:re,compressedTexImage2D:kt,compressedTexImage3D:Jt,texImage2D:O,texImage3D:st,pixelStorei:ht,getParameter:et,updateUBOMapping:tt,uniformBlockBinding:dt,texStorage2D:B,texStorage3D:_,texSubImage2D:ct,texSubImage3D:Ae,compressedTexSubImage2D:Rt,compressedTexSubImage3D:Pt,scissor:pt,viewport:$,reset:bt}}function Ig(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,A=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Nt,h=new WeakMap,f=new Set,c,m=new WeakMap,g=new Set,w=new FinalizationRegistry(B=>g.delete(B)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(B,_){return p?new OffscreenCanvas(B,_):Is("canvas")}function S(B,_,O){let st=1,et=Pt(B);if((et.width>O||et.height>O)&&(st=O/Math.max(et.width,et.height)),st<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){let ht=Math.floor(st*et.width),pt=Math.floor(st*et.height);c===void 0&&(c=d(ht,pt));let $=_?d(ht,pt):c;return $.width=ht,$.height=pt,$.getContext("2d").drawImage(B,0,0,ht,pt),zt("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+ht+"x"+pt+")."),$}else return"data"in B&&zt("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),B;return B}function R(B){return B.type===qe&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:B.generateMipmaps}function b(B){i.generateMipmap(B)}function y(B){return B.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?i.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(B,_,O,st,et,ht=!1){if(B!==null){if(i[B]!==void 0)return i[B];zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let pt;st&&(pt=t.get("EXT_texture_norm16"),pt||zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=_;if(_===i.RED&&(O===i.FLOAT&&($=i.R32F),O===i.HALF_FLOAT&&($=i.R16F),O===i.UNSIGNED_BYTE&&($=i.R8),O===i.UNSIGNED_SHORT&&pt&&($=pt.R16_EXT),O===i.SHORT&&pt&&($=pt.R16_SNORM_EXT)),_===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&($=i.R8UI),O===i.UNSIGNED_SHORT&&($=i.R16UI),O===i.UNSIGNED_INT&&($=i.R32UI),O===i.BYTE&&($=i.R8I),O===i.SHORT&&($=i.R16I),O===i.INT&&($=i.R32I)),_===i.RG&&(O===i.FLOAT&&($=i.RG32F),O===i.HALF_FLOAT&&($=i.RG16F),O===i.UNSIGNED_BYTE&&($=i.RG8),O===i.UNSIGNED_SHORT&&pt&&($=pt.RG16_EXT),O===i.SHORT&&pt&&($=pt.RG16_SNORM_EXT)),_===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&($=i.RG8UI),O===i.UNSIGNED_SHORT&&($=i.RG16UI),O===i.UNSIGNED_INT&&($=i.RG32UI),O===i.BYTE&&($=i.RG8I),O===i.SHORT&&($=i.RG16I),O===i.INT&&($=i.RG32I)),_===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&($=i.RGB8UI),O===i.UNSIGNED_SHORT&&($=i.RGB16UI),O===i.UNSIGNED_INT&&($=i.RGB32UI),O===i.BYTE&&($=i.RGB8I),O===i.SHORT&&($=i.RGB16I),O===i.INT&&($=i.RGB32I)),_===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&($=i.RGBA8UI),O===i.UNSIGNED_SHORT&&($=i.RGBA16UI),O===i.UNSIGNED_INT&&($=i.RGBA32UI),O===i.BYTE&&($=i.RGBA8I),O===i.SHORT&&($=i.RGBA16I),O===i.INT&&($=i.RGBA32I)),_===i.RGB&&(O===i.UNSIGNED_SHORT&&pt&&($=pt.RGB16_EXT),O===i.SHORT&&pt&&($=pt.RGB16_SNORM_EXT),O===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),O===i.UNSIGNED_INT_10F_11F_11F_REV&&($=i.R11F_G11F_B10F)),_===i.RGBA){let tt=ht?Ts:se.getTransfer(et);O===i.FLOAT&&($=i.RGBA32F),O===i.HALF_FLOAT&&($=i.RGBA16F),O===i.UNSIGNED_BYTE&&($=tt===ue?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT&&pt&&($=pt.RGBA16_EXT),O===i.SHORT&&pt&&($=pt.RGBA16_SNORM_EXT),O===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function u(B,_){let O;return B?_===null||_===Mn||_===Fi?O=i.DEPTH24_STENCIL8:_===qe?O=i.DEPTH32F_STENCIL8:_===cs&&(O=i.DEPTH24_STENCIL8,zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Mn||_===Fi?O=i.DEPTH_COMPONENT24:_===qe?O=i.DEPTH_COMPONENT32F:_===cs&&(O=i.DEPTH_COMPONENT16),O}function v(B,_){return R(B)===!0||B.isFramebufferTexture&&B.minFilter!==ye&&B.minFilter!==Ye?Math.log2(Math.max(_.width,_.height))+1:B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?_.mipmaps.length:1}function T(B){let _=new WeakRef(B);n.get(B).__ref=_,g.add(_),w.register(B,_,_)}function C(B){let _=n.get(B).__ref;_!==void 0&&(g.delete(_),w.unregister(_))}function F(B){E(B.target)}function L(B){I(B.target)}function E(B){B.removeEventListener("dispose",F),C(B),D(B),B.isVideoTexture&&h.delete(B),B.isHTMLTexture&&f.delete(B)}function I(B){B.removeEventListener("dispose",L),C(B),V(B)}function Q(){for(let B of g){let _=B.deref();_!==void 0&&(_.isRenderTarget===!0?I(_):E(_))}g.clear(),f.clear()}function D(B){let _=n.get(B);if(_.__webglInit===void 0)return;let O=B.source,st=m.get(O);if(st){let et=st[_.__cacheKey];et.usedTimes--,et.usedTimes===0&&G(B),Object.keys(st).length===0&&m.delete(O)}n.remove(B)}function G(B){let _=n.get(B);i.deleteTexture(_.__webglTexture);let O=B.source,st=m.get(O);delete st[_.__cacheKey],o.memory.textures--}function V(B){let _=n.get(B);_.__depthDisposeCallback&&_.__depthDisposeCallback();let O=B.depthTexture;if(O&&O.renderTarget===B&&E(O),B.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(_.__webglFramebuffer[et]))for(let ht=0;ht<_.__webglFramebuffer[et].length;ht++)i.deleteFramebuffer(_.__webglFramebuffer[et][ht]);else i.deleteFramebuffer(_.__webglFramebuffer[et]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[et])}else{if(Array.isArray(_.__webglFramebuffer))for(let et=0;et<_.__webglFramebuffer.length;et++)i.deleteFramebuffer(_.__webglFramebuffer[et]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let et=0;et<_.__webglColorRenderbuffer.length;et++)_.__webglColorRenderbuffer[et]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[et]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let st=B.textures;for(let et=0,ht=st.length;et<ht;et++){let pt=n.get(st[et]);pt.__webglTexture&&(i.deleteTexture(pt.__webglTexture),o.memory.textures--),n.remove(st[et])}n.remove(B)}let H=0;function K(){H=0}function Y(){return H}function j(B){H=B}function q(){let B=H;return B>=s.maxTextures&&zt("WebGLTextures: Trying to use "+(B+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,B}function k(B){let _=[];return _.push(B.wrapS),_.push(B.wrapT),_.push(B.wrapR||0),_.push(B.magFilter),_.push(B.minFilter),_.push(B.anisotropy),_.push(B.internalFormat),_.push(B.format),_.push(B.type),_.push(B.generateMipmaps),_.push(B.mipmapsAutoUpdate),_.push(B.premultiplyAlpha),_.push(B.flipY),_.push(B.unpackAlignment),_.push(B.colorSpace),_.join()}function it(B,_){let O=n.get(B);if(B.isVideoTexture&&Ae(B),B.isRenderTargetTexture===!1&&B.isExternalTexture!==!0&&B.version>0&&O.__version!==B.version){let st=B.image;if(st===null)zt("WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)zt("WebGLRenderer: Texture marked for update but image is incomplete");else{vt(O,B,_);return}}else B.isExternalTexture&&(O.__webglTexture=B.sourceTexture?B.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+_)}function nt(B,_){let O=n.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&O.__version!==B.version){vt(O,B,_);return}else B.isExternalTexture&&(O.__webglTexture=B.sourceTexture?B.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+_)}function xt(B,_){let O=n.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&O.__version!==B.version){vt(O,B,_);return}e.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+_)}function lt(B,_){let O=n.get(B);if(B.version>0&&O.__version!==B.version){Qt(O,B,_);return}e.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+_)}let Bt={[so]:i.REPEAT,[Bn]:i.CLAMP_TO_EDGE,[ro]:i.MIRRORED_REPEAT},ce={[ye]:i.NEAREST,[Ro]:i.NEAREST_MIPMAP_NEAREST,[vA]:i.NEAREST_MIPMAP_LINEAR,[Ye]:i.LINEAR,[Bc]:i.LINEAR_MIPMAP_NEAREST,[Ui]:i.LINEAR_MIPMAP_LINEAR},Lt={[Dc]:i.NEVER,[DA]:i.ALWAYS,[Rc]:i.LESS,[TA]:i.LEQUAL,[Pc]:i.EQUAL,[IA]:i.GEQUAL,[Uc]:i.GREATER,[Fc]:i.NOTEQUAL};function ee(B,_){let O=_.magFilter,st=_.minFilter;if(_.type===qe&&_.format!==Tn&&_.format!==Qn&&t.has("OES_texture_float_linear")===!1&&((O!==ye||st!==ye&&st!==Ro)&&bn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),O=ye,st=st!==ye&&st!==Ye&&_.mipmaps.length>0?Ro:ye),i.texParameteri(B,i.TEXTURE_WRAP_S,Bt[_.wrapS]),i.texParameteri(B,i.TEXTURE_WRAP_T,Bt[_.wrapT]),(B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY)&&i.texParameteri(B,i.TEXTURE_WRAP_R,Bt[_.wrapR]),i.texParameteri(B,i.TEXTURE_MAG_FILTER,ce[O]),i.texParameteri(B,i.TEXTURE_MIN_FILTER,ce[st]),_.compareFunction&&(i.texParameteri(B,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(B,i.TEXTURE_COMPARE_FUNC,Lt[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===ye||_.minFilter!==vA&&_.minFilter!==Ui||_.type===qe&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let et=t.get("EXT_texture_filter_anisotropic");i.texParameterf(B,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function ot(B,_){let O=!1;B.__webglInit===void 0&&(B.__webglInit=!0,_.addEventListener("dispose",F),T(_));let st=_.source,et=m.get(st);et===void 0&&(et={},m.set(st,et));let ht=k(_);if(ht!==B.__cacheKey){et[ht]===void 0&&(et[ht]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,O=!0),et[ht].usedTimes++;let pt=et[B.__cacheKey];pt!==void 0&&(et[B.__cacheKey].usedTimes--,pt.usedTimes===0&&G(_)),B.__cacheKey=ht,B.__webglTexture=et[ht].texture}return O}function Mt(B,_,O){return Math.floor(Math.floor(B/O)/_)}function rt(B,_,O,st){let ht=B.updateRanges;if(ht.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,O,st,_.data);else{ht.sort((bt,P)=>bt.start-P.start);let pt=0;for(let bt=1;bt<ht.length;bt++){let P=ht[pt],Z=ht[bt],at=P.start+P.count,ft=Mt(Z.start,_.width,4),wt=Mt(P.start,_.width,4);Z.start<=at+1&&ft===wt&&Mt(Z.start+Z.count-1,_.width,4)===ft?P.count=Math.max(P.count,Z.start+Z.count-P.start):(++pt,ht[pt]=Z)}ht.length=pt+1;let $=e.getParameter(i.UNPACK_ROW_LENGTH),tt=e.getParameter(i.UNPACK_SKIP_PIXELS),dt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let bt=0,P=ht.length;bt<P;bt++){let Z=ht[bt],at=Math.floor(Z.start/4),ft=Math.ceil(Z.count/4),wt=at%_.width,Et=Math.floor(at/_.width),Vt=ft,At=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,wt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Et),e.texSubImage2D(i.TEXTURE_2D,0,wt,Et,Vt,At,O,st,_.data)}B.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,$),e.pixelStorei(i.UNPACK_SKIP_PIXELS,tt),e.pixelStorei(i.UNPACK_SKIP_ROWS,dt)}}function vt(B,_,O){let st=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(st=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(st=i.TEXTURE_3D);let et=ot(B,_),ht=_.source;e.bindTexture(st,B.__webglTexture,i.TEXTURE0+O);let pt=n.get(ht);if(ht.version!==pt.__version||et===!0){if(e.activeTexture(i.TEXTURE0+O),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){let At=se.getPrimaries(se.workingColorSpace),qt=_.colorSpace===jn?null:se.getPrimaries(_.colorSpace),Ft=_.colorSpace===jn||At===qt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft)}e.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment);let tt=S(_.image,!1,s.maxTextureSize);tt=Rt(_,tt);let dt=r.convert(_.format,_.colorSpace),bt=r.convert(_.type),P=x(_.internalFormat,dt,bt,_.normalized,_.colorSpace,_.isVideoTexture);ee(st,_);let Z,at=_.mipmaps,ft=_.isVideoTexture!==!0,wt=pt.__version===void 0||et===!0,Et=ht.dataReady,Vt=v(_,tt);if(_.isDepthTexture)P=u(_.format===Qn,_.type),wt&&(ft?e.texStorage2D(i.TEXTURE_2D,1,P,tt.width,tt.height):e.texImage2D(i.TEXTURE_2D,0,P,tt.width,tt.height,0,dt,bt,null));else if(_.isDataTexture)if(at.length>0){ft&&wt&&e.texStorage2D(i.TEXTURE_2D,Vt,P,at[0].width,at[0].height);for(let At=0,qt=at.length;At<qt;At++)Z=at[At],ft?Et&&e.texSubImage2D(i.TEXTURE_2D,At,0,0,Z.width,Z.height,dt,bt,Z.data):e.texImage2D(i.TEXTURE_2D,At,P,Z.width,Z.height,0,dt,bt,Z.data);_.generateMipmaps=!1}else ft?(wt&&e.texStorage2D(i.TEXTURE_2D,Vt,P,tt.width,tt.height),Et&&rt(_,tt,dt,bt)):e.texImage2D(i.TEXTURE_2D,0,P,tt.width,tt.height,0,dt,bt,tt.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){ft&&wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Vt,P,at[0].width,at[0].height,tt.depth);for(let At=0,qt=at.length;At<qt;At++)if(Z=at[At],_.format!==vn)if(dt!==null)if(ft){if(Et)if(_.layerUpdates.size>0){let Ft=OA(Z.width,Z.height,_.format,_.type);for(let yt of _.layerUpdates){let $t=Z.data.subarray(yt*Ft/Z.data.BYTES_PER_ELEMENT,(yt+1)*Ft/Z.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,At,0,0,yt,Z.width,Z.height,1,dt,$t)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,At,0,0,0,Z.width,Z.height,tt.depth,dt,Z.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,At,P,Z.width,Z.height,tt.depth,0,Z.data,0,0);else zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ft?Et&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,At,0,0,0,Z.width,Z.height,tt.depth,dt,bt,Z.data):e.texImage3D(i.TEXTURE_2D_ARRAY,At,P,Z.width,Z.height,tt.depth,0,dt,bt,Z.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{ft&&wt&&e.texStorage2D(i.TEXTURE_2D,Vt,P,at[0].width,at[0].height);for(let At=0,qt=at.length;At<qt;At++)Z=at[At],_.format!==vn?dt!==null?ft?Et&&e.compressedTexSubImage2D(i.TEXTURE_2D,At,0,0,Z.width,Z.height,dt,Z.data):e.compressedTexImage2D(i.TEXTURE_2D,At,P,Z.width,Z.height,0,Z.data):zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ft?Et&&e.texSubImage2D(i.TEXTURE_2D,At,0,0,Z.width,Z.height,dt,bt,Z.data):e.texImage2D(i.TEXTURE_2D,At,P,Z.width,Z.height,0,dt,bt,Z.data)}else if(_.isDataArrayTexture)if(ft){if(wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Vt,P,tt.width,tt.height,tt.depth),Et)if(_.layerUpdates.size>0){let At=OA(tt.width,tt.height,_.format,_.type);for(let qt of _.layerUpdates){let Ft=tt.data.subarray(qt*At/tt.data.BYTES_PER_ELEMENT,(qt+1)*At/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,qt,tt.width,tt.height,1,dt,bt,Ft)}_.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,dt,bt,tt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,P,tt.width,tt.height,tt.depth,0,dt,bt,tt.data);else if(_.isData3DTexture)ft?(wt&&e.texStorage3D(i.TEXTURE_3D,Vt,P,tt.width,tt.height,tt.depth),Et&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,dt,bt,tt.data)):e.texImage3D(i.TEXTURE_3D,0,P,tt.width,tt.height,tt.depth,0,dt,bt,tt.data);else if(_.isFramebufferTexture){if(wt)if(ft)e.texStorage2D(i.TEXTURE_2D,Vt,P,tt.width,tt.height);else{let At=tt.width,qt=tt.height;for(let Ft=0;Ft<Vt;Ft++)e.texImage2D(i.TEXTURE_2D,Ft,P,At,qt,0,dt,bt,null),At>>=1,qt>>=1}}else if(_.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let At=i.canvas;if(At.getAttribute("content")!=="drawable"&&At.setAttribute("content","drawable"),tt.hasAttribute("drawable")||tt.setAttribute("drawable",""),tt.parentNode!==At){At.appendChild(tt),f.add(_),At.onpaint=$t=>{let be=$t.changedElements;for(let fn of f)be.includes(fn.image)&&(fn.needsUpdate=!0)},At.requestPaint();return}let qt;try{qt=At.getElementImageDefaultSize(tt)}catch($t){if($t.name!=="InvalidStateError")throw $t;At.requestPaint();return}let Ft=Math.ceil(qt.width),yt=Math.ceil(qt.height);if(Ft===0||yt===0)return;(wt||B.__width!==Ft||B.__height!==yt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ft,yt,0,i.RGBA,i.UNSIGNED_BYTE,null),B.__width=Ft,B.__height=yt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,tt,{width:Ft,height:yt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(at.length>0){if(ft&&wt){let At=Pt(at[0]);e.texStorage2D(i.TEXTURE_2D,Vt,P,At.width,At.height)}for(let At=0,qt=at.length;At<qt;At++)Z=at[At],ft?Et&&e.texSubImage2D(i.TEXTURE_2D,At,0,0,dt,bt,Z):e.texImage2D(i.TEXTURE_2D,At,P,dt,bt,Z);_.generateMipmaps=!1}else if(ft){if(wt){let At=Pt(tt);e.texStorage2D(i.TEXTURE_2D,Vt,P,At.width,At.height)}Et&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,dt,bt,tt)}else e.texImage2D(i.TEXTURE_2D,0,P,dt,bt,tt);R(_)&&_.mipmapsAutoUpdate===!0&&b(st),pt.__version=ht.version,_.onUpdate&&_.onUpdate(_)}B.__version=_.version}function Qt(B,_,O){if(_.image.length!==6)return;let st=ot(B,_),et=_.source;e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+O);let ht=n.get(et);if(et.version!==ht.__version||st===!0){e.activeTexture(i.TEXTURE0+O);let pt=se.getPrimaries(se.workingColorSpace),$=_.colorSpace===jn?null:se.getPrimaries(_.colorSpace),tt=_.colorSpace===jn||pt===$?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let dt=_.isCompressedTexture||_.image[0].isCompressedTexture,bt=_.image[0]&&_.image[0].isDataTexture,P=[];for(let yt=0;yt<6;yt++)!dt&&!bt?P[yt]=S(_.image[yt],!0,s.maxCubemapSize):P[yt]=bt?_.image[yt].image:_.image[yt],P[yt]=Rt(_,P[yt]);let Z=P[0],at=r.convert(_.format,_.colorSpace),ft=r.convert(_.type),wt=x(_.internalFormat,at,ft,_.normalized,_.colorSpace),Et=_.isVideoTexture!==!0,Vt=ht.__version===void 0||st===!0,At=et.dataReady,qt=v(_,Z);ee(i.TEXTURE_CUBE_MAP,_);let Ft;if(_.isDepthTexture){if(wt=u(_.format===Qn,_.type),Vt)if(Et)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,wt,Z.width,Z.height);else for(let yt=0;yt<6;yt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,wt,Z.width,Z.height,0,at,ft,null)}else if(dt){Et&&Vt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,qt,wt,Z.width,Z.height);for(let yt=0;yt<6;yt++){Ft=P[yt].mipmaps;for(let $t=0;$t<Ft.length;$t++){let be=Ft[$t];_.format!==vn?at!==null?Et?At&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,$t,0,0,be.width,be.height,at,be.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,$t,wt,be.width,be.height,0,be.data):zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Et?At&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,$t,0,0,be.width,be.height,at,ft,be.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,$t,wt,be.width,be.height,0,at,ft,be.data)}}}else{if(Ft=_.mipmaps,Et&&Vt){Ft.length>0&&qt++;let yt=Pt(P[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,qt,wt,yt.width,yt.height)}for(let yt=0;yt<6;yt++)if(bt){Et?At&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,P[yt].width,P[yt].height,at,ft,P[yt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,wt,P[yt].width,P[yt].height,0,at,ft,P[yt].data);for(let $t=0;$t<Ft.length;$t++){let fn=Ft[$t].image[yt].image;Et?At&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,$t+1,0,0,fn.width,fn.height,at,ft,fn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,$t+1,wt,fn.width,fn.height,0,at,ft,fn.data)}}else{Et?At&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,at,ft,P[yt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,wt,at,ft,P[yt]);for(let $t=0;$t<Ft.length;$t++){let be=Ft[$t];Et?At&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,$t+1,0,0,at,ft,be.image[yt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,$t+1,wt,at,ft,be.image[yt])}}}R(_)&&_.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),ht.__version=et.version,_.onUpdate&&_.onUpdate(_)}B.__version=_.version}function ut(B,_,O,st,et,ht){let pt=r.convert(O.format,O.colorSpace),$=r.convert(O.type),tt=x(O.internalFormat,pt,$,O.normalized,O.colorSpace),dt=n.get(_),bt=n.get(O);if(bt.__renderTarget=_,!dt.__hasExternalTextures){let P=Math.max(1,_.width>>ht),Z=Math.max(1,_.height>>ht);et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?e.texImage3D(et,ht,tt,P,Z,_.depth,0,pt,$,null):e.texImage2D(et,ht,tt,P,Z,0,pt,$,null)}e.bindFramebuffer(i.FRAMEBUFFER,B),ct(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,et,bt.__webglTexture,0,Jt(_)):(et===i.TEXTURE_2D||et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,st,et,bt.__webglTexture,ht),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Wt(B,_,O){if(i.bindRenderbuffer(i.RENDERBUFFER,B),_.depthBuffer){let st=_.depthTexture,et=st&&st.isDepthTexture?st.type:null,ht=u(_.stencilBuffer,et),pt=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ct(_)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Jt(_),ht,_.width,_.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,Jt(_),ht,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,ht,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,B)}else{let st=_.textures;for(let et=0;et<st.length;et++){let ht=st[et],pt=r.convert(ht.format,ht.colorSpace),$=r.convert(ht.type),tt=x(ht.internalFormat,pt,$,ht.normalized,ht.colorSpace);ct(_)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Jt(_),tt,_.width,_.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,Jt(_),tt,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,tt,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Gt(B,_,O){let st=_.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,B),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let et=n.get(_.depthTexture);et.__renderTarget=_;let ht=st?_.depthTexture.image[0]:_.depthTexture.image;(!et.__webglTexture||ht.width!==_.width||ht.height!==_.height)&&(ht.width=_.width,ht.height=_.height,_.depthTexture.needsUpdate=!0),st?lt(_.depthTexture,0):it(_.depthTexture,0);let pt=et.__webglTexture,$=Jt(_),tt=st?i.TEXTURE_CUBE_MAP_POSITIVE_X+O:i.TEXTURE_2D,dt=_.depthTexture.format===Qn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(_.depthTexture.format===Tn)ct(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,dt,tt,pt,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,dt,tt,pt,0);else if(_.depthTexture.format===Qn)ct(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,dt,tt,pt,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,dt,tt,pt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function _t(B){let _=n.get(B),O=B.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==B.depthTexture){let st=B.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),st){let et=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,st.removeEventListener("dispose",et)};st.addEventListener("dispose",et),_.__depthDisposeCallback=et}_.__boundDepthTexture=st}if(B.depthTexture&&!_.__autoAllocateDepthBuffer)if(O)for(let st=0;st<6;st++)Gt(_.__webglFramebuffer[st],B,st);else B.texture.mipmaps.length>0?Gt(_.__webglFramebuffer[0],B,0):Gt(_.__webglFramebuffer,B,0);else if(O){_.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[st]),_.__webglDepthbuffer[st]===void 0)_.__webglDepthbuffer[st]=i.createRenderbuffer(),Wt(_.__webglDepthbuffer[st],B,!1);else{let et=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=_.__webglDepthbuffer[st];i.bindRenderbuffer(i.RENDERBUFFER,ht),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,ht)}}else if(B.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),Wt(_.__webglDepthbuffer,B,!1);else{let et=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ht),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,ht)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Xt(B,_,O){let st=n.get(B);_!==void 0&&ut(st.__webglFramebuffer,B,B.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&_t(B)}function jt(B){let _=B.texture,O=n.get(B),st=n.get(_);B.addEventListener("dispose",L),T(B);let et=B.textures,ht=B.isWebGLCubeRenderTarget===!0,pt=et.length>1;if(pt||(st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture()),st.__version=_.version,o.memory.textures++),ht){O.__webglFramebuffer=[];for(let $=0;$<6;$++)if(_.mipmaps.length>0){O.__webglFramebuffer[$]=[];for(let tt=0;tt<_.mipmaps.length;tt++)O.__webglFramebuffer[$][tt]=i.createFramebuffer()}else O.__webglFramebuffer[$]=i.createFramebuffer()}else{if(_.mipmaps.length>0){O.__webglFramebuffer=[];for(let $=0;$<_.mipmaps.length;$++)O.__webglFramebuffer[$]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(pt)for(let $=0,tt=et.length;$<tt;$++){let dt=n.get(et[$]);dt.__webglTexture===void 0&&(dt.__webglTexture=i.createTexture(),o.memory.textures++)}if(B.samples>0&&ct(B)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let $=0;$<et.length;$++){let tt=et[$];O.__webglColorRenderbuffer[$]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[$]);let dt=r.convert(tt.format,tt.colorSpace),bt=r.convert(tt.type),P=x(tt.internalFormat,dt,bt,tt.normalized,tt.colorSpace,B.isXRRenderTarget===!0),Z=Jt(B);i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,P,B.width,B.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.RENDERBUFFER,O.__webglColorRenderbuffer[$])}i.bindRenderbuffer(i.RENDERBUFFER,null),B.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),Wt(O.__webglDepthRenderbuffer,B,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ht){e.bindTexture(i.TEXTURE_CUBE_MAP,st.__webglTexture),ee(i.TEXTURE_CUBE_MAP,_);for(let $=0;$<6;$++)if(_.mipmaps.length>0)for(let tt=0;tt<_.mipmaps.length;tt++)ut(O.__webglFramebuffer[$][tt],B,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,tt);else ut(O.__webglFramebuffer[$],B,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);R(_)?b(i.TEXTURE_CUBE_MAP):_.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),e.unbindTexture()}else if(pt){for(let $=0,tt=et.length;$<tt;$++){let dt=et[$],bt=n.get(dt),P=i.TEXTURE_2D;(B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(P=B.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(P,bt.__webglTexture),ee(P,dt),ut(O.__webglFramebuffer,B,dt,i.COLOR_ATTACHMENT0+$,P,0),R(dt)&&b(P)}e.unbindTexture()}else{let $=i.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&($=B.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture($,st.__webglTexture),ee($,_),_.mipmaps.length>0)for(let tt=0;tt<_.mipmaps.length;tt++)ut(O.__webglFramebuffer[tt],B,_,i.COLOR_ATTACHMENT0,$,tt);else ut(O.__webglFramebuffer,B,_,i.COLOR_ATTACHMENT0,$,0);R(_)?b($):_.mipmaps.length>0&&i.texParameteri($,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),e.unbindTexture()}B.depthBuffer&&_t(B)}function U(B){let _=B.textures;for(let O=0,st=_.length;O<st;O++){let et=_[O];if(R(et)&&et.mipmapsAutoUpdate===!0){let ht=y(B),pt=n.get(et).__webglTexture;e.bindTexture(ht,pt),b(ht),e.unbindTexture()}}}let re=[];function kt(B){if(B.samples>0){if(ct(B)===!1){let _=B.textures,O=B.width,st=B.height,et=i.COLOR_BUFFER_BIT,ht=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=n.get(B),$=_.length>1;if($)for(let dt=0;dt<_.length;dt++)e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,pt.__webglMultisampledFramebuffer),B.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglFramebuffer);for(let dt=0;dt<_.length;dt++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(et|=i.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(et|=i.STENCIL_BUFFER_BIT)),$){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,pt.__webglColorRenderbuffer[dt]);let bt=n.get(_[dt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,bt,0)}i.blitFramebuffer(0,0,O,st,0,0,O,st,et,i.NEAREST),A===!0&&(re.length=0,re.push(i.COLOR_ATTACHMENT0+dt),B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&re.push(ht),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,re))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),$)for(let dt=0;dt<_.length;dt++){e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,pt.__webglColorRenderbuffer[dt]);let bt=n.get(_[dt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,bt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&A){let _=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function Jt(B){return Math.min(s.maxSamples,B.samples)}function ct(B){let _=n.get(B);return B.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Ae(B){let _=o.render.frame;h.get(B)!==_&&(h.set(B,_),B.update())}function Rt(B,_){let O=B.colorSpace,st=B.format,et=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||O!==bs&&O!==jn&&(se.getTransfer(O)===ue?(st!==vn||et!==Xe)&&zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ht("WebGLTextures: Unsupported texture color space:",O)),_}function Pt(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(l.width=B.naturalWidth||B.width,l.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(l.width=B.displayWidth,l.height=B.displayHeight):(l.width=B.width,l.height=B.height),l}this.allocateTextureUnit=q,this.resetTextureUnits=K,this.getTextureUnits=Y,this.setTextureUnits=j,this.setTexture2D=it,this.setTexture2DArray=nt,this.setTexture3D=xt,this.setTextureCube=lt,this.rebindTextures=Xt,this.setupRenderTarget=jt,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=kt,this.setupDepthRenderbuffer=_t,this.setupFrameBufferTexture=ut,this.useMultisampledRTT=ct,this.dispose=Q}function Dg(i,t){function e(n,s=jn){let r,o=se.getTransfer(s);if(n===Xe)return i.UNSIGNED_BYTE;if(n===Uo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Fo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===SA)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===CA)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===EA)return i.BYTE;if(n===yA)return i.SHORT;if(n===cs)return i.UNSIGNED_SHORT;if(n===Po)return i.INT;if(n===Mn)return i.UNSIGNED_INT;if(n===qe)return i.FLOAT;if(n===Qe)return i.HALF_FLOAT;if(n===BA)return i.ALPHA;if(n===bA)return i.RGB;if(n===vn)return i.RGBA;if(n===Tn)return i.DEPTH_COMPONENT;if(n===Qn)return i.DEPTH_STENCIL;if(n===Lo)return i.RED;if(n===No)return i.RED_INTEGER;if(n===fi)return i.RG;if(n===Qo)return i.RG_INTEGER;if(n===Oo)return i.RGBA_INTEGER;if(n===tr||n===er||n===nr||n===ir)if(o===ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===tr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===er)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===nr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ir)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===tr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===er)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===nr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ir)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Go||n===ko||n===Ho||n===zo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Go)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ko)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ho)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===zo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Vo||n===Wo||n===Yo||n===Jo||n===Ko||n===sr||n===Xo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Vo||n===Wo)return o===ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Yo)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Jo)return r.COMPRESSED_R11_EAC;if(n===Ko)return r.COMPRESSED_SIGNED_R11_EAC;if(n===sr)return r.COMPRESSED_RG11_EAC;if(n===Xo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===qo||n===Zo||n===jo||n===$o||n===ta||n===ea||n===na||n===ia||n===sa||n===ra||n===oa||n===aa||n===Aa||n===la)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===qo)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Zo)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===jo)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===$o)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ta)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ea)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===na)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ia)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===sa)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ra)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===oa)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===aa)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Aa)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===la)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ca||n===ha||n===ua)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ca)return o===ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ha)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ua)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===fa||n===da||n===rr||n===pa)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===fa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===da)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===rr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===pa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Fi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Rg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Pg=`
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

}`,tl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Qs(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ge({vertexShader:Rg,fragmentShader:Pg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ve(new ai(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},el=class extends In{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",A=1,l=null,h=null,f=null,c=null,m=null,g=null,w=typeof XRWebGLBinding<"u",p=new tl,d={},S=e.getContextAttributes(),R=null,b=null,y=[],x=[],u=new Nt,v=null,T=null,C=new We;C.viewport=new de;let F=new We;F.viewport=new de;let L=[C,F],E=new Io,I=null,Q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let it=y[k];return it===void 0&&(it=new is,y[k]=it),it.getTargetRaySpace()},this.getControllerGrip=function(k){let it=y[k];return it===void 0&&(it=new is,y[k]=it),it.getGripSpace()},this.getHand=function(k){let it=y[k];return it===void 0&&(it=new is,y[k]=it),it.getHandSpace()};function D(k){let it=x.indexOf(k.inputSource);if(it===-1)return;let nt=y[it];nt!==void 0&&(nt.update(k.inputSource,k.frame,l||o),nt.dispatchEvent({type:k.type,data:k.inputSource}))}function G(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",V);for(let k=0;k<y.length;k++){let it=x[k];it!==null&&(x[k]=null,y[k].disconnect(it))}I=null,Q=null,p.reset();for(let k in d)delete d[k];if(t.setRenderTarget(R),m=null,c=null,f=null,s=null,b=null,q.stop(),n.isPresenting=!1,t.setPixelRatio(v),t.setSize(u.width,u.height,!1),T!==null){let k=T.camera;k.fov=T.fov,k.zoom=T.zoom,k.updateProjectionMatrix(),T=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,n.isPresenting===!0&&zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){a=k,n.isPresenting===!0&&zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(k){l=k},this.getBaseLayer=function(){return c!==null?c:m},this.getBinding=function(){return f===null&&w&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(k){if(s=k,s!==null){if(R=t.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",G),s.addEventListener("inputsourceschange",V),S.xrCompatible!==!0&&await e.makeXRCompatible(),v=t.getPixelRatio(),t.getSize(u),w&&"createProjectionLayer"in XRWebGLBinding.prototype){let nt=null,xt=null,lt=null;S.depth&&(lt=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,nt=S.stencil?Qn:Tn,xt=S.stencil?Fi:Mn);let Bt={colorFormat:e.RGBA8,depthFormat:lt,scaleFactor:r};f=this.getBinding(),c=f.createProjectionLayer(Bt),s.updateRenderState({layers:[c]}),t.setPixelRatio(1),t.setSize(c.textureWidth,c.textureHeight,!1),b=new Re(c.textureWidth,c.textureHeight,{format:vn,type:Xe,depthTexture:new Xn(c.textureWidth,c.textureHeight,xt,void 0,void 0,void 0,void 0,void 0,void 0,nt),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:c.ignoreDepthValues===!1,resolveStencilBuffer:c.ignoreDepthValues===!1,storeMultisampledDepthBuffer:c.ignoreDepthValues===!1,storeMultisampledStencilBuffer:c.ignoreDepthValues===!1})}else{let nt={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,nt),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),b=new Re(m.framebufferWidth,m.framebufferHeight,{format:vn,type:Xe,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(A),l=null,o=await s.requestReferenceSpace(a),q.setContext(s),q.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function V(k){for(let it=0;it<k.removed.length;it++){let nt=k.removed[it],xt=x.indexOf(nt);xt>=0&&(x[xt]=null,y[xt].disconnect(nt))}for(let it=0;it<k.added.length;it++){let nt=k.added[it],xt=x.indexOf(nt);if(xt===-1){for(let Bt=0;Bt<y.length;Bt++)if(Bt>=x.length){x.push(nt),xt=Bt;break}else if(x[Bt]===null){x[Bt]=nt,xt=Bt;break}if(xt===-1)break}let lt=y[xt];lt&&lt.connect(nt)}}function H(k,it){it===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(it.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(s===null)return;let it=k.near,nt=k.far;p.texture!==null&&(p.depthNear>0&&(it=p.depthNear),p.depthFar>0&&(nt=p.depthFar)),E.near=F.near=C.near=it,E.far=F.far=C.far=nt,(I!==E.near||Q!==E.far)&&(s.updateRenderState({depthNear:E.near,depthFar:E.far}),I=E.near,Q=E.far),E.layers.mask=k.layers.mask|6,C.layers.mask=E.layers.mask&-5,F.layers.mask=E.layers.mask&-3;let xt=k.parent,lt=E.cameras;H(E,xt);for(let Bt=0;Bt<lt.length;Bt++)H(lt[Bt],xt);E.projectionMatrix.copy(C.projectionMatrix),E.projectionMatrixInverse.copy(C.projectionMatrixInverse),T===null&&k.isPerspectiveCamera&&(T={camera:k,fov:k.fov,zoom:k.zoom}),K(k,E,xt)};function K(k,it,nt){nt===null?k.matrix.copy(it.matrixWorld):(k.matrix.copy(nt.matrixWorld),k.matrix.invert(),k.matrix.multiply(it.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(it.projectionMatrix),k.projectionMatrixInverse.copy(it.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=ao*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(c===null&&m===null))return A},this.setFoveation=function(k){A=k,c!==null&&(c.fixedFoveation=k),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=k)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(E)},this.getCameraTexture=function(k){return d[k]};let Y=null;function j(k,it){if(h=it.getViewerPose(l||o),g=it,h!==null){let nt=h.views;m!==null&&(t.setRenderTargetFramebuffer(b,m.framebuffer),t.setRenderTarget(b));let xt=!1;nt.length!==E.cameras.length&&(E.cameras.length=0,xt=!0);for(let Lt=0;Lt<nt.length;Lt++){let ee=nt[Lt],ot=null;if(m!==null)ot=m.getViewport(ee);else{let rt=f.getViewSubImage(c,ee);ot=rt.viewport,Lt===0&&(t.setRenderTargetTextures(b,rt.colorTexture,rt.depthStencilTexture),t.setRenderTarget(b))}let Mt=L[Lt];Mt===void 0&&(Mt=new We,Mt.layers.enable(Lt),Mt.viewport=new de,L[Lt]=Mt),Mt.matrix.fromArray(ee.transform.matrix),Mt.matrix.decompose(Mt.position,Mt.quaternion,Mt.scale),Mt.projectionMatrix.fromArray(ee.projectionMatrix),Mt.projectionMatrixInverse.copy(Mt.projectionMatrix).invert(),Mt.viewport.set(ot.x,ot.y,ot.width,ot.height),Lt===0&&(E.matrix.copy(Mt.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),xt===!0&&E.cameras.push(Mt)}let lt=s.enabledFeatures;if(lt&&lt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&w){f=n.getBinding();let Lt=f.getDepthInformation(nt[0]);Lt&&Lt.isValid&&Lt.texture&&p.init(Lt,s.renderState)}if(lt&&lt.includes("camera-access")&&w){t.state.unbindTexture(),f=n.getBinding();for(let Lt=0;Lt<nt.length;Lt++){let ee=nt[Lt].camera;if(ee){let ot=d[ee];ot||(ot=new Qs,d[ee]=ot);let Mt=f.getCameraImage(ee);ot.sourceTexture=Mt}}}}for(let nt=0;nt<y.length;nt++){let xt=x[nt],lt=y[nt];xt!==null&&lt!==void 0&&lt.update(xt,it,l||o)}Y&&Y(k,it),it.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:it}),g=null}let q=new hh;q.setAnimationLoop(j),this.setAnimationLoop=function(k){Y=k},this.dispose=function(){}}},Ug=new le,Mh=new Kt;Mh.set(-1,0,0,0,1,0,0,0,1);function Fg(i,t){function e(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function n(p,d){d.color.getRGB(p.fogColor.value,LA(i)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function s(p,d,S,R,b){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(p,d):d.isMeshLambertMaterial?(r(p,d),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(p,d),f(p,d)):d.isMeshPhongMaterial?(r(p,d),h(p,d),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(p,d),c(p,d),d.isMeshPhysicalMaterial&&m(p,d,b)):d.isMeshMatcapMaterial?(r(p,d),g(p,d)):d.isMeshDepthMaterial?r(p,d):d.isMeshDistanceMaterial?(r(p,d),w(p,d)):d.isMeshNormalMaterial?r(p,d):d.isLineBasicMaterial?(o(p,d),d.isLineDashedMaterial&&a(p,d)):d.isPointsMaterial?A(p,d,S,R):d.isSpriteMaterial?l(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,e(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,e(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===Ne&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,e(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===Ne&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,e(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,e(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);let S=t.get(d),R=S.envMap,b=S.envMapRotation;R&&(p.envMap.value=R,p.envMapRotation.value.setFromMatrix4(Ug.makeRotationFromEuler(b)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Mh),p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap&&(p.lightMap.value=d.lightMap,p.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,p.lightMapTransform)),d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,p.aoMapTransform))}function o(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,e(d.map,p.mapTransform))}function a(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function A(p,d,S,R){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*S,p.scale.value=R*.5,d.map&&(p.map.value=d.map,e(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function l(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,e(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function h(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function f(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function c(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,p.roughnessMapTransform)),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function m(p,d,S){p.ior.value=d.ior,d.diffuseRoughness>0&&(p.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=d.diffuseRoughnessMap,e(d.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Ne&&p.clearcoatNormalScale.value.negate())),d.dispersion>0&&(p.dispersion.value=d.dispersion),d.retroreflectivity>0&&(p.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=S.texture,p.transmissionSamplerSize.value.set(S.width,S.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,d){d.matcap&&(p.matcap.value=d.matcap)}function w(p,d){let S=t.get(d).light;p.referencePosition.value.setFromMatrixPosition(S.matrixWorld),p.nearDistance.value=S.shadow.camera.near,p.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Lg(i,t,e,n){let s={},r={};function o(S,R){let b=R.program;n.uniformBlockBinding(S,b,s[S.id])}function a(S,R){let b=s[S.id];b===void 0&&(g(S),b=A(S),s[S.id]=b,S.addEventListener("dispose",p));let y=R.program;n.updateUBOMapping(S,y);let x=t.render.frame;r[S.id]!==x&&(l(S),r[S.id]=x)}function A(S){let R=i.createBuffer(),b=S.__size,y=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,R),i.bufferData(i.UNIFORM_BUFFER,b,y),i.bindBuffer(i.UNIFORM_BUFFER,null),R}function l(S){let R=s[S.id],b=S.uniforms,y=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,R);for(let x=0,u=b.length;x<u;x++){let v=b[x];if(Array.isArray(v))for(let T=0,C=v.length;T<C;T++)h(v[T],x,T,y);else h(v,x,0,y)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(S,R,b,y){if(c(S,R,b,y)===!0){let x=S.__offset,u=S.value;if(Array.isArray(u)){let v=0;for(let T=0;T<u.length;T++){let C=u[T],F=w(C,!0);f(C,S.__data,v),v+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else f(u,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,x,S.__data)}}function f(S,R,b){typeof S=="number"||typeof S=="boolean"?R[b]=S:S.isMatrix3?(R[b]=S.elements[0],R[b+1]=S.elements[1],R[b+2]=S.elements[2],R[b+3]=0,R[b+4]=S.elements[3],R[b+5]=S.elements[4],R[b+6]=S.elements[5],R[b+7]=0,R[b+8]=S.elements[6],R[b+9]=S.elements[7],R[b+10]=S.elements[8],R[b+11]=0):ArrayBuffer.isView(S)?R.set(S.subarray(0,R.length-b),b):S.toArray(R,b)}function c(S,R,b,y){let x=S.value,u=R+"_"+b;if(Array.isArray(x)){y[u]===void 0&&(y[u]=[]);let v=y[u],T=!1;for(let C=0;C<x.length;C++)m(x[C],v,C)===!0&&(T=!0);return T}return m(x,y,u)}function m(S,R,b){if(R[b]===void 0)return typeof S=="number"||typeof S=="boolean"?R[b]=S:ArrayBuffer.isView(S)?R[b]=S.slice():R[b]=S.clone(),!0;{let y=R[b];if(typeof S=="number"||typeof S=="boolean"){if(y!==S)return R[b]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(y.equals(S)===!1)return y.copy(S),!0}}return!1}function g(S){let R=S.uniforms,b=0,y=16;for(let u=0,v=R.length;u<v;u++){let T=Array.isArray(R[u])?R[u]:[R[u]];for(let C=0,F=T.length;C<F;C++){let L=T[C],E=Array.isArray(L.value)?L.value:[L.value],I=Array.isArray(R[u])||Array.isArray(L.value),Q=b;for(let G=0,V=E.length;G<V;G++){let H=E[G],K=w(H,I),Y=b%y,j=Y%K.boundary,q=Y+j;b+=j,q!==0&&y-q<K.storage&&(b+=y-q),G===0&&(Q=b),b+=K.storage}let D=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new D((b-Q)/Float32Array.BYTES_PER_ELEMENT),L.__offset=Q}}let x=b%y;return x>0&&(b+=y-x),S.__size=b,S.__cache={},this}function w(S,R){let b={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(b.boundary=4,b.storage=4):S.isVector2?(b.boundary=8,b.storage=8):S.isVector3||S.isColor?(b.boundary=16,b.storage=12):S.isVector4?(b.boundary=16,b.storage=16):S.isMatrix3?(b.boundary=16,b.storage=48):S.isMatrix4?(b.boundary=16,b.storage=64):S.isTexture?zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(b.boundary=16,b.storage=S.byteLength):zt("WebGLRenderer: Unsupported uniform value type.",S),R===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function p(S){let R=S.target;R.removeEventListener("dispose",p),i.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function d(){for(let S in s)i.deleteBuffer(s[S]);s={},r={}}return{bind:o,update:a,dispose:d}}var Ng=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),On=null;function Qg(){return On===null&&(On=new Ps(Ng,16,16,fi,Qe),On.name="DFG_LUT",On.minFilter=Ye,On.magFilter=Ye,On.wrapS=Bn,On.wrapT=Bn,On.generateMipmaps=!1,On.needsUpdate=!0),On}var cr=class{constructor(t={}){let{canvas:e=Nc(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:A=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:c=!1,outputBufferType:m=Xe}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let w=m,p=new Set([Oo,Qo,No]),d=new Set([Xe,Mn,cs,Fi,Uo,Fo]),S=new Uint32Array(4),R=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},y=null,x=null,u=[],v=[],T=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Nn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,F=!1,L=null,E=null,I=null,Q=null;this._outputColorSpace=tn;let D=0,G=0,V=null,H=-1,K=null,Y=new de,j=new de,q=null,k=new Dt(0),it=0,nt=e.width,xt=e.height,lt=1,Bt=null,ce=null,Lt=new de(0,0,nt,xt),ee=new de(0,0,nt,xt),ot=!1,Mt=new oi,rt=new ho,vt=!1,Qt=!1,ut=new le,Wt=new z,Gt=new de,_t={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Xt=!1;function jt(){return V===null?lt:1}let U=n;function re(M,N){return e.getContext(M,N)}let kt,Jt,ct,Ae,Rt,Pt,B,_,O,st,et,ht,pt,$,tt,dt,bt,P,Z,at,ft,wt,Et;try{let M={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:A,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",qt,!1),e.addEventListener("webglcontextrestored",Ft,!1),e.addEventListener("webglcontextcreationerror",yt,!1),U===null){let N="webgl2";if(U=re(N,M),U===null)throw re(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Vt()}catch(M){throw e.removeEventListener("webglcontextlost",qt,!1),e.removeEventListener("webglcontextrestored",Ft,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),Ht("WebGLRenderer: "+M.message),M}function Vt(){kt=new Xp(U),kt.init(),ft=new Dg(U,kt),Jt=new Qp(U,kt,t,ft),ct=new Tg(U,kt),Jt.reversedDepthBuffer&&c&&ct.buffers.depth.setReversed(!0),E=U.createFramebuffer(),I=U.createFramebuffer(),Q=U.createFramebuffer(),Ae=new jp(U),Rt=new pg,Pt=new Ig(U,kt,ct,Rt,Jt,ft,Ae),B=new Kp(C),_=new qu(U),wt=new Lp(U,_),O=new qp(U,_,Ae,wt),st=new tm(U,O,_,wt,Ae),P=new $p(U,Jt,Pt),tt=new Op(Rt),et=new dg(C,B,kt,Jt,wt,tt),ht=new Fg(C,Rt),pt=new gg,$=new Eg(kt),bt=new Fp(C,B,ct,st,g,A),dt=new bg(C,st,Jt),Et=new Lg(U,Ae,Jt,ct),Z=new Np(U,kt,Ae),at=new Zp(U,kt,Ae),Ae.programs=et.programs,C.capabilities=Jt,C.extensions=kt,C.properties=Rt,C.renderLists=pt,C.shadowMap=dt,C.state=ct,C.info=Ae}w!==Xe&&(T=new nm(w,e.width,e.height,a,s,r));let At=new el(C,U);this.xr=At,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let M=kt.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=kt.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return lt},this.setPixelRatio=function(M){M===void 0||M===lt||(lt=M,this.setSize(nt,xt,!1))},this.getSize=function(M){return M.set(nt,xt)},this.setSize=function(M,N,X=!0){if(At.isPresenting){zt("WebGLRenderer: Can't change size while VR device is presenting.");return}nt=M,xt=N,e.width=Math.floor(M*lt),e.height=Math.floor(N*lt),X===!0&&(e.style.width=M+"px",e.style.height=N+"px"),T!==null&&T.setSize(e.width,e.height),this.setViewport(0,0,M,N)},this.getDrawingBufferSize=function(M){return M.set(nt*lt,xt*lt).floor()},this.setDrawingBufferSize=function(M,N,X){nt=M,xt=N,lt=X,e.width=Math.floor(M*X),e.height=Math.floor(N*X),T!==null&&T.setSize(e.width,e.height),this.setViewport(0,0,M,N)},this.setEffects=function(M){if(w===Xe){Ht("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let N=0;N<M.length;N++)if(M[N].isOutputPass===!0){zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(Y)},this.getViewport=function(M){return M.copy(Lt)},this.setViewport=function(M,N,X,W){M.isVector4?Lt.set(M.x,M.y,M.z,M.w):Lt.set(M,N,X,W),ct.viewport(Y.copy(Lt).multiplyScalar(jt()).round())},this.getScissor=function(M){return M.copy(ee)},this.setScissor=function(M,N,X,W){M.isVector4?ee.set(M.x,M.y,M.z,M.w):ee.set(M,N,X,W),ct.scissor(j.copy(ee).multiplyScalar(jt()).round())},this.getScissorTest=function(){return ot},this.setScissorTest=function(M){ct.setScissorTest(ot=M)},this.setOpaqueSort=function(M){Bt=M},this.setTransparentSort=function(M){ce=M},this.getClearColor=function(M){return M.copy(bt.getClearColor())},this.setClearColor=function(){bt.setClearColor(...arguments)},this.getClearAlpha=function(){return bt.getClearAlpha()},this.setClearAlpha=function(){bt.setClearAlpha(...arguments)},this.clear=function(M=!0,N=!0,X=!0){let W=0;if(M){let J=!1;if(V!==null){let mt=V.texture.format;J=p.has(mt)}if(J){let mt=V.texture.type,Tt=d.has(mt),gt=bt.getClearColor(),Ct=bt.getClearAlpha(),Ot=gt.r,Yt=gt.g,oe=gt.b;Tt?(S[0]=Ot,S[1]=Yt,S[2]=oe,S[3]=Ct,U.clearBufferuiv(U.COLOR,0,S)):(R[0]=Ot,R[1]=Yt,R[2]=oe,R[3]=Ct,U.clearBufferiv(U.COLOR,0,R))}else W|=U.COLOR_BUFFER_BIT}N&&(W|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(W|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&U.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),L=M},this.dispose=function(){e.removeEventListener("webglcontextlost",qt,!1),e.removeEventListener("webglcontextrestored",Ft,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),T!==null&&T.dispose(),bt.dispose(),pt.dispose(),$.dispose(),Pt.dispose(),Rt.dispose(),B.dispose(),st.dispose(),O.dispose(),wt.dispose(),Et.dispose(),et.dispose(),At.dispose(),At.removeEventListener("sessionstart",ul),At.removeEventListener("sessionend",fl),mi.stop()};function qt(M){M.preventDefault(),UA("WebGLRenderer: Context Lost."),F=!0}function Ft(){UA("WebGLRenderer: Context Restored."),F=!1;let M=Ae.autoReset,N=dt.enabled,X=dt.autoUpdate,W=dt.needsUpdate,J=dt.type;Vt(),Ae.autoReset=M,dt.enabled=N,dt.autoUpdate=X,dt.needsUpdate=W,dt.type=J}function yt(M){Ht("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function $t(M){let N=M.target;N.removeEventListener("dispose",$t),be(N)}function be(M){fn(M),Rt.remove(M)}function fn(M){let N=Rt.get(M).programs;N!==void 0&&(N.forEach(function(X){et.releaseProgram(X)}),(M.isShaderMaterial||M.isNodeMaterial)&&et.releaseShaderCache(M))}this.renderBufferDirect=function(M,N,X,W,J,mt){N===null&&(N=_t);let Tt=J.isMesh&&J.matrixWorld.determinantAffine()<0,gt=$h(M,N,X,W,J);ct.setMaterial(W,Tt);let Ct=X.index,Ot=1;if(W.wireframe===!0){if(Ct=O.getWireframeAttribute(X),Ct===void 0)return;Ot=2}let Yt=X.drawRange,oe=X.attributes.position,Ut=Yt.start*Ot,ie=(Yt.start+Yt.count)*Ot;mt!==null&&(Ut=Math.max(Ut,mt.start*Ot),ie=Math.min(ie,(mt.start+mt.count)*Ot)),Ct!==null?(Ut=Math.max(Ut,0),ie=Math.min(ie,Ct.count)):oe!=null&&(Ut=Math.max(Ut,0),ie=Math.min(ie,oe.count));let Se=ie-Ut;if(Se<0||Se===1/0)return;wt.setup(J,W,gt,X,Ct);let _e,pe=Z;if(Ct!==null&&(_e=_.get(Ct),pe=at,pe.setIndex(_e)),J.isMesh)W.wireframe===!0?(ct.setLineWidth(W.wireframeLinewidth*jt()),pe.setMode(U.LINES)):pe.setMode(U.TRIANGLES);else if(J.isLine){let Oe=W.linewidth;Oe===void 0&&(Oe=1),ct.setLineWidth(Oe*jt()),J.isLineSegments?pe.setMode(U.LINES):J.isLineLoop?pe.setMode(U.LINE_LOOP):pe.setMode(U.LINE_STRIP)}else J.isPoints?pe.setMode(U.POINTS):J.isSprite&&pe.setMode(U.TRIANGLES);if(J.isBatchedMesh)if(kt.get("WEBGL_multi_draw"))pe.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let Oe=J._multiDrawStarts,It=J._multiDrawCounts,Ve=J._multiDrawCount,fe=Ct?_.get(Ct).bytesPerElement:1,gi=Rt.get(W).currentProgram.getUniforms();for(let Ge=0;Ge<Ve;Ge++)gi.setValue(U,"_gl_DrawID",Ge),pe.render(Oe[Ge]/fe,It[Ge])}else if(J.isInstancedMesh)pe.renderInstances(Ut,Se,J.count);else if(X.isInstancedBufferGeometry){let Oe=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,It=Math.min(X.instanceCount,Oe);pe.renderInstances(Ut,Se,It)}else pe.render(Ut,Se)};function hl(M,N,X,W){L!==null&&M.isNodeMaterial&&L.setObject(W,M),vt===!0&&tt.setState(M,X,!1),M.transparent===!0&&M.side===cn&&M.forceSinglePass===!1?(M.side=Ne,M.needsUpdate=!0,_s(M,N,W),M.side=hi,M.needsUpdate=!0,_s(M,N,W),M.side=cn):_s(M,N,W)}this.compile=function(M,N,X=null){X===null&&(X=M),L!==null&&L.renderStart(M,N,X),x=$.get(X),x.init(N),v.push(x),X.traverseVisible(function(J){J.isLight&&J.layers.test(N.layers)&&(x.pushLight(J),J.castShadow&&x.pushShadow(J))}),M!==X&&M.traverseVisible(function(J){J.isLight&&J.layers.test(N.layers)&&(x.pushLight(J),J.castShadow&&x.pushShadow(J))}),x.setupLights(),L!==null&&L.updateLights(x.state.lightsArray),Qt=this.localClippingEnabled,vt=tt.init(this.clippingPlanes,Qt),vt===!0&&tt.setGlobalState(this.clippingPlanes,N),L!==null&&dt.render(x.state.shadowsArray,X,N);let W=new Set;return M.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let mt=J.material;if(mt)if(Array.isArray(mt))for(let Tt=0;Tt<mt.length;Tt++){let gt=mt[Tt];hl(gt,X,N,J),W.add(gt)}else hl(mt,X,N,J),W.add(mt)}),x=v.pop(),L!==null&&L.renderEnd(),W},this.compileAsync=function(M,N,X=null){let W=this.compile(M,N,X);return new Promise(J=>{function mt(){if(W.forEach(function(Tt){let Ct=Rt.get(Tt).currentProgram;(Ct===void 0||Ct.isReady())&&W.delete(Tt)}),W.size===0){J(M);return}setTimeout(mt,10)}kt.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let Pa=null;function Zh(M){Pa&&Pa(M)}function ul(){mi.stop()}function fl(){mi.start()}let mi=new hh;mi.setAnimationLoop(Zh),typeof self<"u"&&mi.setContext(self),this.setAnimationLoop=function(M){Pa=M,At.setAnimationLoop(M),M===null?mi.stop():mi.start()},At.addEventListener("sessionstart",ul),At.addEventListener("sessionend",fl),this.render=function(M,N){if(N!==void 0&&N.isCamera!==!0){Ht("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;L!==null&&L.renderStart(M,N);let X=At.enabled===!0&&At.isPresenting===!0,W=T!==null&&(V===null||X)&&T.begin(C,V);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),At.enabled===!0&&At.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(At.cameraAutoUpdate===!0&&At.updateCamera(N),N=At.getCamera()),M.isScene===!0&&M.onBeforeRender(C,M,N,V),x=$.get(M,v.length),x.init(N),x.state.textureUnits=Pt.getTextureUnits(),v.push(x),ut.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?rt.setFromArrayCamera(N):Mt.setFromProjectionMatrix(ut,An,N.reversedDepth),Qt=this.localClippingEnabled,vt=tt.init(this.clippingPlanes,Qt),y=pt.get(M,u.length),y.init(),u.push(y),this.info.render.frame++,At.enabled===!0&&At.isPresenting===!0){let Tt=C.xr.getDepthSensingMesh();Tt!==null&&Ua(Tt,N,-1/0,C.sortObjects)}Ua(M,N,0,C.sortObjects),y.finish(),L!==null&&L.updateLights(x.state.lightsArray),C.sortObjects===!0&&y.sort(Bt,ce),Xt=At.enabled===!1||At.isPresenting===!1||At.hasDepthSensing()===!1,Xt&&bt.addToRenderList(y,M),this.info.autoReset===!0&&this.info.reset(),vt===!0&&tt.beginShadows();let J=x.state.shadowsArray;if(dt.render(J,M,N),vt===!0&&tt.endShadows(),(W&&T.hasRenderPass())===!1){let Tt=y.opaque,gt=y.transmissive;if(x.setupLights(),N.isArrayCamera){let Ct=N.cameras;if(gt.length>0)for(let Ot=0,Yt=Ct.length;Ot<Yt;Ot++){let oe=Ct[Ot];pl(Tt,gt,M,oe)}Xt&&bt.render(M);for(let Ot=0,Yt=Ct.length;Ot<Yt;Ot++){let oe=Ct[Ot];dl(y,M,oe,oe.viewport)}}else gt.length>0&&pl(Tt,gt,M,N),Xt&&bt.render(M),dl(y,M,N)}V!==null&&G===0&&(Pt.updateMultisampleRenderTarget(V),Pt.updateRenderTargetMipmap(V)),W&&T.end(C),M.isScene===!0&&M.onAfterRender(C,M,N),wt.resetDefaultState(),H=-1,K=null,v.pop(),v.length>0?(x=v[v.length-1],Pt.setTextureUnits(x.state.textureUnits),vt===!0&&tt.setGlobalState(C.clippingPlanes,x.state.camera)):x=null,u.pop(),u.length>0?y=u[u.length-1]:y=null,L!==null&&L.renderEnd()};function Ua(M,N,X,W){if(M.visible===!1)return;if(M.layers.test(N.layers)){if(M.isGroup)X=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(N);else if(M.isLight)x.pushLight(M),M.castShadow&&x.pushShadow(M);else if(M.isSprite){let Tt=N.isArrayCamera?rt:Mt;if(!M.frustumCulled||M.intersectsFrustum(Tt)){W&&Gt.setFromMatrixPosition(M.matrixWorld).applyMatrix4(ut);let gt=st.update(M),Ct=M.material;Ct.visible&&y.push(M,gt,Ct,X,Gt.z,null,N)}}else if(M.isMesh||M.isLine||M.isPoints){let Tt=N.isArrayCamera?rt:Mt;if(!M.frustumCulled||M.intersectsFrustum(Tt)){let gt=st.update(M),Ct=M.material;if(W&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Gt.copy(M.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),Gt.copy(gt.boundingSphere.center)),Gt.applyMatrix4(M.matrixWorld).applyMatrix4(ut)),Array.isArray(Ct)){let Ot=gt.groups;for(let Yt=0,oe=Ot.length;Yt<oe;Yt++){let Ut=Ot[Yt],ie=Ct[Ut.materialIndex];ie&&ie.visible&&y.push(M,gt,ie,X,Gt.z,Ut,N)}}else Ct.visible&&y.push(M,gt,Ct,X,Gt.z,null,N)}}}let mt=M.children;for(let Tt=0,gt=mt.length;Tt<gt;Tt++)Ua(mt[Tt],N,X,W)}function dl(M,N,X,W){let{opaque:J,transmissive:mt,transparent:Tt}=M;x.setupLightsView(X),vt===!0&&tt.setGlobalState(C.clippingPlanes,X),W&&ct.viewport(Y.copy(W)),J.length>0&&gr(J,N,X),mt.length>0&&gr(mt,N,X),Tt.length>0&&gr(Tt,N,X),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function pl(M,N,X,W){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[W.id]===void 0){let Ut=kt.has("EXT_color_buffer_half_float")||kt.has("EXT_color_buffer_float");x.state.transmissionRenderTarget[W.id]=new Re(1,1,{generateMipmaps:!0,type:Ut?Qe:Xe,minFilter:Ui,samples:Math.max(4,Jt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:se.workingColorSpace})}let mt=x.state.transmissionRenderTarget[W.id],Tt=W.viewport||Y;mt.setSize(Tt.z*C.transmissionResolutionScale,Tt.w*C.transmissionResolutionScale);let gt=C.getRenderTarget(),Ct=C.getActiveCubeFace(),Ot=C.getActiveMipmapLevel();C.setRenderTarget(mt),C.getClearColor(k),it=C.getClearAlpha(),it<1&&C.setClearColor(16777215,.5),C.clear(),Xt&&bt.render(X);let Yt=C.toneMapping;C.toneMapping=Nn;let oe=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),x.setupLightsView(W),vt===!0&&tt.setGlobalState(C.clippingPlanes,W),gr(M,X,W),Pt.updateMultisampleRenderTarget(mt),Pt.updateRenderTargetMipmap(mt),kt.has("WEBGL_multisampled_render_to_texture")===!1){let Ut=!1;for(let ie=0,Se=N.length;ie<Se;ie++){let _e=N[ie],{object:pe,geometry:Oe,material:It,group:Ve}=_e;if(It.side===cn&&pe.layers.test(W.layers)){let fe=It.side;It.side=Ne,It.needsUpdate=!0,ml(pe,X,W,Oe,It,Ve),It.side=fe,It.needsUpdate=!0,Ut=!0}}Ut===!0&&(Pt.updateMultisampleRenderTarget(mt),Pt.updateRenderTargetMipmap(mt))}C.setRenderTarget(gt,Ct,Ot),C.setClearColor(k,it),oe!==void 0&&(W.viewport=oe),C.toneMapping=Yt}function gr(M,N,X){let W=N.isScene===!0?N.overrideMaterial:null;for(let J=0,mt=M.length;J<mt;J++){let Tt=M[J],{object:gt,geometry:Ct,group:Ot}=Tt,Yt=Tt.material;Yt.allowOverride===!0&&W!==null&&(Yt=W),gt.layers.test(X.layers)&&ml(gt,N,X,Ct,Yt,Ot)}}function ml(M,N,X,W,J,mt){L!==null&&J.isNodeMaterial&&L.setObject(M,J),M.onBeforeRender(C,N,X,W,J,mt),M.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),J.onBeforeRender(C,N,X,W,M,mt),J.transparent===!0&&J.side===cn&&J.forceSinglePass===!1?(J.side=Ne,J.needsUpdate=!0,C.renderBufferDirect(X,N,W,J,M,mt),J.side=hi,J.needsUpdate=!0,C.renderBufferDirect(X,N,W,J,M,mt),J.side=cn):C.renderBufferDirect(X,N,W,J,M,mt),M.onAfterRender(C,N,X,W,J,mt)}function gl(M){let N=0;for(let X of M)X.texture!==null&&N++;return N}function _s(M,N,X){N.isScene!==!0&&(N=_t);let W=Rt.get(M),J=x.state.lights,mt=x.state.shadowsArray,Tt=J.state.version,gt=et.getParameters(M,J.state,mt,N,X,x.state.lightProbeGridArray),Ct=et.getProgramCacheKey(gt),Ot=W.programs;W.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?N.environment:null,W.fog=N.fog;let Yt=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;W.envMap=B.get(M.envMap||W.environment,Yt),W.envMapRotation=W.environment!==null&&M.envMap===null?N.environmentRotation:M.envMapRotation,Ot===void 0&&(M.addEventListener("dispose",$t),Ot=new Map,W.programs=Ot,W.programVariants=new Map);let oe=Ot.get(Ct);if(oe!==void 0){if(W.currentProgram===oe&&W.lightsStateVersion===Tt)return _l(M,gt),oe}else gt.uniforms=et.getUniforms(M),L!==null&&M.isNodeMaterial&&L.build(M,X,gt),M.onBeforeCompile(gt,C),oe=et.acquireProgram(gt,Ct),Ot.set(Ct,oe),W.uniforms=gt.uniforms;let Ut=W.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Ut.clippingPlanes=tt.uniform),_l(M,gt),W.needsLights=eu(M),W.lightsStateVersion=Tt,W.needsLights&&(Ut.ambientLightColor.value=J.state.ambient,Ut.sunLights.value=J.state.sun,Ut.sunLightShadows.value=J.state.sunShadow,Ut.directionalLights.value=J.state.directional,Ut.directionalLightShadows.value=J.state.directionalShadow,Ut.spotLights.value=J.state.spot,Ut.spotLightShadows.value=J.state.spotShadow,Ut.rectAreaLights.value=J.state.rectArea,Ut.ltc_1.value=J.state.rectAreaLTC1,Ut.ltc_2.value=J.state.rectAreaLTC2,Ut.pointLights.value=J.state.point,Ut.pointLightShadows.value=J.state.pointShadow,Ut.hemisphereLights.value=J.state.hemi,Ut.sunShadowMatrix.value=J.state.sunShadowMatrix,Ut.sunShadowCascade.value=J.state.sunShadowCascade,Ut.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Ut.spotLightMatrix.value=J.state.spotLightMatrix,Ut.spotLightMap.value=J.state.spotLightMap,Ut.pointShadowMatrix.value=J.state.pointShadowMatrix),W.numLightProbeGrids=gl(x.state.lightProbeGridArray),W.currentProgram=oe,W.uniformsList=null,oe}function jh(M,N,X,W,J){let mt=Rt.get(M),Tt=mt.currentProgram.id+","+W+","+J,gt=mt.programVariants.get(Tt);return gt===void 0?(gt=_s(M,N,X),mt.programVariants.set(Tt,gt)):(mt.currentProgram=gt,mt.uniformsList=null,mt.outputColorSpace=W,mt.toneMapping=J),gt}function xl(M){if(M.uniformsList===null){let N=M.currentProgram.getUniforms();M.uniformsList=hs.seqWithValue(N.seq,M.uniforms)}return M.uniformsList}function _l(M,N){let X=Rt.get(M);X.outputColorSpace=N.outputColorSpace,X.batching=N.batching,X.batchingColor=N.batchingColor,X.instancing=N.instancing,X.instancingColor=N.instancingColor,X.instancingMorph=N.instancingMorph,X.skinning=N.skinning,X.morphTargets=N.morphTargets,X.morphNormals=N.morphNormals,X.morphColors=N.morphColors,X.morphTargetsCount=N.morphTargetsCount,X.numClippingPlanes=N.numClippingPlanes,X.numIntersection=N.numClipIntersection,X.vertexAlphas=N.vertexAlphas,X.vertexTangents=N.vertexTangents,X.toneMapping=N.toneMapping}function $h(M,N,X,W,J){N.isScene!==!0&&(N=_t),Pt.resetTextureUnits();let mt=N.fog,Tt=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?N.environment:null,gt=V===null?C.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:se.workingColorSpace,Ct=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Ot=B.get(W.envMap||Tt,Ct),Yt=W.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,oe=!!X.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ut=!!X.morphAttributes.position,ie=!!X.morphAttributes.normal,Se=!!X.morphAttributes.color,_e=Nn;W.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(_e=C.toneMapping);let pe=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Oe=pe!==void 0?pe.length:0,It=Rt.get(W),Ve=x.state.lights;if(vt===!0&&(Qt===!0||M!==K)){let we=M===K&&W.id===H;tt.setState(W,M,we)}let fe=!1,gi=!1;W.version===It.__version?It.needsLights&&It.lightsStateVersion!==Ve.state.version||J.isBatchedMesh&&It.batching===!1||!J.isBatchedMesh&&It.batching===!0||J.isBatchedMesh&&It.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&It.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&It.instancing===!1||!J.isInstancedMesh&&It.instancing===!0||J.isSkinnedMesh&&It.skinning===!1||!J.isSkinnedMesh&&It.skinning===!0||J.isInstancedMesh&&It.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&It.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&It.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&It.instancingMorph===!1&&J.morphTexture!==null||It.envMap!==Ot||W.fog===!0&&It.fog!==mt||It.numClippingPlanes!==void 0&&(It.numClippingPlanes!==tt.numPlanes||It.numIntersection!==tt.numIntersection)||It.vertexAlphas!==Yt||It.vertexTangents!==oe||It.morphTargets!==Ut||It.morphNormals!==ie||It.morphColors!==Se||It.morphTargetsCount!==Oe||It.numLightProbeGrids!==gl(x.state.lightProbeGridArray)?fe=!0:(It.outputColorSpace!==gt||It.toneMapping!==_e)&&(gi=!0):(fe=!0,It.__version=W.version);let Ge=It.currentProgram;(fe===!0||gi===!0)&&(Ge=gi===!0?jh(W,N,J,gt,_e):_s(W,N,J),L&&W.isNodeMaterial&&L.onUpdateProgram(W,Ge,It));let xr=!1,ti=!1,xi=!1,he=Ge.getUniforms(),Le=It.uniforms;if(ct.useProgram(Ge.program)&&(xr=!0,ti=!0,xi=!0),W.id!==H&&(H=W.id,ti=!0),xr||K!==M){ct.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),he.setValue(U,"projectionMatrix",M.projectionMatrix),he.setValue(U,"viewMatrix",M.matrixWorldInverse);let De=he.map.cameraPosition;De!==void 0&&De.setValue(U,Wt.setFromMatrixPosition(M.matrixWorld)),Jt.logarithmicDepthBuffer&&he.setValue(U,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&he.setValue(U,"isOrthographic",M.isOrthographicCamera===!0),K!==M&&(K=M,ti=!0,xi=!0)}if(It.needsLights&&(Ve.state.sunShadowMap.length>0&&he.setValue(U,"sunShadowMap",Ve.state.sunShadowMap,Pt),Ve.state.directionalShadowMap.length>0&&he.setValue(U,"directionalShadowMap",Ve.state.directionalShadowMap,Pt),Ve.state.spotShadowMap.length>0&&he.setValue(U,"spotShadowMap",Ve.state.spotShadowMap,Pt),Ve.state.pointShadowMap.length>0&&he.setValue(U,"pointShadowMap",Ve.state.pointShadowMap,Pt)),J.isSkinnedMesh){he.setOptional(U,J,"bindMatrix"),he.setOptional(U,J,"bindMatrixInverse");let we=J.skeleton;we&&(we.boneTexture===null&&we.computeBoneTexture(),he.setValue(U,"boneTexture",we.boneTexture,Pt))}J.isBatchedMesh&&(he.setOptional(U,J,"batchingTexture"),he.setValue(U,"batchingTexture",J._matricesTexture,Pt),he.setOptional(U,J,"batchingIdTexture"),he.setValue(U,"batchingIdTexture",J._indirectTexture,Pt),he.setOptional(U,J,"batchingColorTexture"),J._colorsTexture!==null&&he.setValue(U,"batchingColorTexture",J._colorsTexture,Pt));let dn=X.morphAttributes;if((dn.position!==void 0||dn.normal!==void 0||dn.color!==void 0)&&P.update(J,X,Ge),(ti||It.receiveShadow!==J.receiveShadow)&&(It.receiveShadow=J.receiveShadow,he.setValue(U,"receiveShadow",J.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&N.environment!==null&&(Le.envMapIntensity.value=N.environmentIntensity),Le.dfgLUT!==void 0&&(Le.dfgLUT.value=Qg()),ti){if(he.setValue(U,"toneMappingExposure",C.toneMappingExposure),It.needsLights&&tu(Le,xi),mt&&W.fog===!0&&ht.refreshFogUniforms(Le,mt),ht.refreshMaterialUniforms(Le,W,lt,xt,x.state.transmissionRenderTarget[M.id]),It.needsLights&&It.numLightProbeGrids>0){let we=b,De=0;for(let yn of x.state.lightProbeGridArray)yn.texture!==null&&(we.textures[De]=yn.texture,we.min[De]=yn.boundingBox.min,we.max[De]=yn.boundingBox.max,we.resolution[De]=yn.resolution,we.intensity[De]=yn.intensity,De++);for(let yn in we)we[yn].length=De;Le.probesSH.value=we.textures,Le.probesMin.value=we.min,Le.probesMax.value=we.max,Le.probesResolution.value=we.resolution,Le.probesIntensity.value=we.intensity}hs.upload(U,xl(It),Le,Pt)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(hs.upload(U,xl(It),Le,Pt),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&he.setValue(U,"center",J.center),he.setValue(U,"modelViewMatrix",J.modelViewMatrix),he.setValue(U,"normalMatrix",J.normalMatrix),he.setValue(U,"modelMatrix",J.matrixWorld),W.uniformsGroups!==void 0){let we=W.uniformsGroups;for(let De=0,yn=we.length;De<yn;De++){let Ml=we[De];Et.update(Ml,Ge),Et.bind(Ml,Ge)}}return Ge}function tu(M,N){M.ambientLightColor.needsUpdate=N,M.sunLights.needsUpdate=N,M.sunLightShadows.needsUpdate=N,M.directionalLights.needsUpdate=N,M.directionalLightShadows.needsUpdate=N,M.pointLights.needsUpdate=N,M.pointLightShadows.needsUpdate=N,M.spotLights.needsUpdate=N,M.spotLightShadows.needsUpdate=N,M.rectAreaLights.needsUpdate=N,M.hemisphereLights.needsUpdate=N}function eu(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(M,N,X){let W=Rt.get(M);W.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Rt.get(M.texture).__webglTexture=N,Rt.get(M.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:X,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,N){let X=Rt.get(M);X.__webglFramebuffer=N,X.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(M,N=0,X=0){V=M,D=N,G=X;let W=null,J=!1,mt=!1;if(M){let gt=Rt.get(M);if(gt.__useDefaultFramebuffer!==void 0){ct.bindFramebuffer(U.FRAMEBUFFER,gt.__webglFramebuffer),Y.copy(M.viewport),j.copy(M.scissor),q=M.scissorTest,ct.viewport(Y),ct.scissor(j),ct.setScissorTest(q),H=-1;return}else if(gt.__webglFramebuffer===void 0)Pt.setupRenderTarget(M);else if(gt.__hasExternalTextures)Pt.rebindTextures(M,Rt.get(M.texture).__webglTexture,Rt.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Yt=M.depthTexture;if(gt.__boundDepthTexture!==Yt){if(Yt!==null&&Rt.has(Yt)&&(M.width!==Yt.image.width||M.height!==Yt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Pt.setupDepthRenderbuffer(M)}}let Ct=M.texture;(Ct.isData3DTexture||Ct.isDataArrayTexture||Ct.isCompressedArrayTexture)&&(mt=!0);let Ot=Rt.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Ot[N])?W=Ot[N][X]:W=Ot[N],J=!0):M.samples>0&&Pt.useMultisampledRTT(M)===!1?W=Rt.get(M).__webglMultisampledFramebuffer:Array.isArray(Ot)?W=Ot[X]:W=Ot,Y.copy(M.viewport),j.copy(M.scissor),q=M.scissorTest}else Y.copy(Lt).multiplyScalar(lt).round(),j.copy(ee).multiplyScalar(lt).round(),q=ot;if(X!==0&&(W=E),ct.bindFramebuffer(U.FRAMEBUFFER,W)&&ct.drawBuffers(M,W),ct.viewport(Y),ct.scissor(j),ct.setScissorTest(q),J){let gt=Rt.get(M.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+N,gt.__webglTexture,X)}else if(mt){let gt=N;for(let Ct=0;Ct<M.textures.length;Ct++){let Ot=Rt.get(M.textures[Ct]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Ct,Ot.__webglTexture,X,gt)}}else if(M!==null&&X!==0){let gt=Rt.get(M.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,gt.__webglTexture,X)}H=-1};function wl(M){let N=Rt.get(M);return(N.__readFormat!==M.format||N.__readType!==M.type)&&(N.__readFormat=M.format,N.__readType=M.type,N.__formatReadable=Jt.textureFormatReadable(M.format),N.__typeReadable=Jt.textureTypeReadable(M.type)),N}this.readRenderTargetPixels=function(M,N,X,W,J,mt,Tt,gt=0){if(!(M&&M.isWebGLRenderTarget)){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=Rt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Tt!==void 0&&(Ct=Ct[Tt]),Array.isArray(Ct)&&(Ct=Ct[0]),Ct){let Ot=ct.getBoundFramebuffer(U.READ_FRAMEBUFFER);ct.bindFramebuffer(U.READ_FRAMEBUFFER,Ct);try{let Yt=M.textures[gt],oe=Yt.format,Ut=Yt.type;M.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+gt);let ie=wl(Yt);if(ie.__formatReadable===!1){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ie.__typeReadable===!1){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=M.width-W&&X>=0&&X<=M.height-J&&U.readPixels(N,X,W,J,ft.convert(oe),ft.convert(Ut),mt)}finally{ct.bindFramebuffer(U.READ_FRAMEBUFFER,Ot)}}},this.readRenderTargetPixelsAsync=async function(M,N,X,W,J,mt,Tt,gt=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=Rt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Tt!==void 0&&(Ct=Ct[Tt]),Array.isArray(Ct)&&(Ct=Ct[0]),Ct)if(N>=0&&N<=M.width-W&&X>=0&&X<=M.height-J){let Ot=ct.getBoundFramebuffer(U.READ_FRAMEBUFFER);ct.bindFramebuffer(U.READ_FRAMEBUFFER,Ct);let Yt=M.textures[gt],oe=Yt.format,Ut=Yt.type;M.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+gt);let ie=wl(Yt);if(ie.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ie.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Se=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Se),U.bufferData(U.PIXEL_PACK_BUFFER,mt.byteLength,U.STREAM_READ),U.readPixels(N,X,W,J,ft.convert(oe),ft.convert(Ut),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),ct.bindFramebuffer(U.READ_FRAMEBUFFER,Ot);let _e=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Oc(U,_e,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Se),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,mt),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(Se),U.deleteSync(_e),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,N=null,X=0){let W=Math.pow(2,-X),J=Math.floor(M.image.width*W),mt=Math.floor(M.image.height*W),Tt=N!==null?N.x:0,gt=N!==null?N.y:0;Pt.setTexture2D(M,0),ct.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,X,0,0,Tt,gt,J,mt),ct.unbindTexture()},this.copyTextureToTexture=function(M,N,X=null,W=null,J=0,mt=0){let Tt,gt,Ct,Ot,Yt,oe,Ut,ie,Se,_e=M.isCompressedTexture?M.mipmaps[mt]:M.image;if(X!==null)Tt=X.max.x-X.min.x,gt=X.max.y-X.min.y,Ct=X.isBox3?X.max.z-X.min.z:1,Ot=X.min.x,Yt=X.min.y,oe=X.isBox3?X.min.z:0;else{let he=Math.pow(2,-J);Tt=Math.floor(M.width*he),gt=Math.floor(M.height*he),M.isDataArrayTexture?Ct=_e.depth:M.isData3DTexture?Ct=Math.floor(_e.depth*he):Ct=1,Ot=0,Yt=0,oe=0}W!==null?(Ut=W.x,ie=W.y,Se=W.z):(Ut=0,ie=0,Se=0);let pe=ft.convert(N.format),Oe=ft.convert(N.type),It;N.isData3DTexture?(Pt.setTexture3D(N,0),It=U.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Pt.setTexture2DArray(N,0),It=U.TEXTURE_2D_ARRAY):(Pt.setTexture2D(N,0),It=U.TEXTURE_2D),ct.activeTexture(U.TEXTURE0),ct.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,N.flipY),ct.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),ct.pixelStorei(U.UNPACK_ALIGNMENT,N.unpackAlignment);let Ve=ct.getParameter(U.UNPACK_ROW_LENGTH),fe=ct.getParameter(U.UNPACK_IMAGE_HEIGHT),gi=ct.getParameter(U.UNPACK_SKIP_PIXELS),Ge=ct.getParameter(U.UNPACK_SKIP_ROWS),xr=ct.getParameter(U.UNPACK_SKIP_IMAGES);ct.pixelStorei(U.UNPACK_ROW_LENGTH,_e.width),ct.pixelStorei(U.UNPACK_IMAGE_HEIGHT,_e.height),ct.pixelStorei(U.UNPACK_SKIP_PIXELS,Ot),ct.pixelStorei(U.UNPACK_SKIP_ROWS,Yt),ct.pixelStorei(U.UNPACK_SKIP_IMAGES,oe);let ti=M.isDataArrayTexture||M.isData3DTexture,xi=N.isDataArrayTexture||N.isData3DTexture;if(M.isDepthTexture){let he=Rt.get(M),Le=Rt.get(N),dn=Rt.get(he.__renderTarget),we=Rt.get(Le.__renderTarget);ct.bindFramebuffer(U.READ_FRAMEBUFFER,dn.__webglFramebuffer),ct.bindFramebuffer(U.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let De=0;De<Ct;De++)ti&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Rt.get(M).__webglTexture,J,oe+De),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Rt.get(N).__webglTexture,mt,Se+De)),U.blitFramebuffer(Ot,Yt,Ot+Tt,Yt+gt,Ut,ie,Ut+Tt,ie+gt,U.DEPTH_BUFFER_BIT,U.NEAREST);ct.bindFramebuffer(U.READ_FRAMEBUFFER,null),ct.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(J!==0||M.isRenderTargetTexture||Rt.has(M)){let he=Rt.get(M),Le=Rt.get(N);ct.bindFramebuffer(U.READ_FRAMEBUFFER,I),ct.bindFramebuffer(U.DRAW_FRAMEBUFFER,Q);for(let dn=0;dn<Ct;dn++)ti?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,he.__webglTexture,J,oe+dn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,he.__webglTexture,J),xi?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Le.__webglTexture,mt,Se+dn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Le.__webglTexture,mt),J!==0?U.blitFramebuffer(Ot,Yt,Ot+Tt,Yt+gt,Ut,ie,Ut+Tt,ie+gt,U.COLOR_BUFFER_BIT,U.NEAREST):xi?U.copyTexSubImage3D(It,mt,Ut,ie,Se+dn,Ot,Yt,Tt,gt):U.copyTexSubImage2D(It,mt,Ut,ie,Ot,Yt,Tt,gt);ct.bindFramebuffer(U.READ_FRAMEBUFFER,null),ct.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else xi?M.isDataTexture||M.isData3DTexture?U.texSubImage3D(It,mt,Ut,ie,Se,Tt,gt,Ct,pe,Oe,_e.data):N.isCompressedArrayTexture?U.compressedTexSubImage3D(It,mt,Ut,ie,Se,_e.width,_e.height,Ct,pe,_e.data):U.texSubImage3D(It,mt,Ut,ie,Se,Tt,gt,Ct,pe,Oe,_e):M.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,mt,Ut,ie,Tt,gt,pe,Oe,_e.data):M.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,mt,Ut,ie,_e.width,_e.height,pe,_e.data):U.texSubImage2D(U.TEXTURE_2D,mt,Ut,ie,Tt,gt,pe,Oe,_e);ct.pixelStorei(U.UNPACK_ROW_LENGTH,Ve),ct.pixelStorei(U.UNPACK_IMAGE_HEIGHT,fe),ct.pixelStorei(U.UNPACK_SKIP_PIXELS,gi),ct.pixelStorei(U.UNPACK_SKIP_ROWS,Ge),ct.pixelStorei(U.UNPACK_SKIP_IMAGES,xr),mt===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&U.generateMipmap(It),ct.unbindTexture()},this.initRenderTarget=function(M){Rt.get(M).__webglFramebuffer===void 0&&Pt.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Pt.setTextureCube(M,0):M.isData3DTexture?Pt.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Pt.setTexture2DArray(M,0):Pt.setTexture2D(M,0),ct.unbindTexture()},this.resetState=function(){D=0,G=0,V=null,ct.reset(),wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return An}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=se._getDrawingBufferColorSpace(t),e.unpackColorSpace=se._getUnpackColorSpace()}};var ds={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var sn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Og=new Di(-1,1,1,-1,0,1),nl=class extends Ce{constructor(){super(),this.setAttribute("position",new me([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new me([0,2,0,0,2,0],2))}},Gg=new nl,di=class{constructor(t){this._mesh=new ve(Gg,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Og)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Sa=class extends sn{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof ge?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=$n.clone(t.uniforms),this.material=new ge({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new di(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var ur=class extends sn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Ca=class extends sn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Ba=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new Nt);this._width=n.width,this._height=n.height,e=new Re(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Qe}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Sa(ds),this.copyPass.material.blending=qn,this.timer=new zs}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),A=this.renderer.state.buffers.stencil;A.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),A.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}ur!==void 0&&(o instanceof ur?n=!0:o instanceof Ca&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new Nt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var ba=class extends sn{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Dt}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var vh={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Dt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var ps=class i extends sn{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new Nt(t.x,t.y):new Nt(256,256),this.clearColor=new Dt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Re(r,o,{type:Qe,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let f=new Re(r,o,{type:Qe,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+h,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let c=new Re(r,o,{type:Qe,depthBuffer:!1});c.texture.name="UnrealBloomPass.v"+h,c.texture.generateMipmaps=!1,this.renderTargetsVertical.push(c),r=Math.round(r/2),o=Math.round(o/2)}let a=vh;this.highPassUniforms=$n.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ge({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let A=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(A[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Nt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=$n.clone(ds.uniforms),this.blendMaterial=new ge({uniforms:this.copyUniforms,vertexShader:ds.vertexShader,fragmentShader:ds.fragmentShader,premultipliedAlpha:!0,blending:hn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Dt,this._oldClearAlpha=1,this._basic=new ss,this._fsQuad=new di(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Nt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let A=0;A<this.nMips;A++)this._fsQuad.material=this.separableBlurMaterials[A],this.separableBlurMaterials[A].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[A].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[A]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[A].uniforms.colorTexture.value=this.renderTargetsHorizontal[A].texture,this.separableBlurMaterials[A].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[A]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[A];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let s=[],r=[];for(let o=1;o<t;o+=2){let a=e[o],A=o+1<t?e[o+1]:0,l=a+A;s.push((o*a+(o+1)*A)/l),r.push(l)}return new ge({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Nt(.5,.5)},direction:{value:new Nt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new ge({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};ps.BlurDirectionX=new Nt(1,0);ps.BlurDirectionY=new Nt(0,1);var fr={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Ta=class extends sn{constructor(){super(),this.isOutputPass=!0,this.uniforms=$n.clone(fr.uniforms),this.material=new os({name:fr.name,uniforms:this.uniforms,vertexShader:fr.vertexShader,fragmentShader:fr.fragmentShader}),this._fsQuad=new di(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},se.getTransfer(this._outputColorSpace)===ue&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Ws?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ys?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Js?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ks?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===qs?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Zs?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Xs&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Eh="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pKCAEBQSAkJCWAhIAQWhKCQEhISCEBQSCkJSSAhISQWhqCQEhISCEJACCkJRSAgICQUhICQUhISiEJASAkJRSQgICQUhICQUhICSEBCSCkJBSSgICQUhICUUhKCSEJASCkJASSgIAQUhICQVhICyUBASCkJBSSgIAWWhICQVhICSUBASikJASSgIAWWhICUUhICSUBACCkJASCgIASWhICUUhIKSUBACikJBSioIASWhIAQUhICSUBACCkJBSioIASWhIAQUhICSUBACSkJBCCoIASWhKAQUhYKSVBAASkJBCSgIASWhKAAUhIISVBAASlJRASgIASWhIAAUhKISVBAASkJRACgIBQWoIAAUpKICUBACCkJBACgIRQWoIAAUpKICUBAACkBBACgIRQWoIAAUpIICUBCIClBBACgIRQWgIAAUoIIAUBCIClBBAChIBQWgIBAVgIIAUBCKClBBAChABQWgIBAVgIIAUBCKCkBBICpABQGgIBQVoIIAUAAKCkBBICpABQGgIBQVoIJAVIAKCkBBKCpABQGoABQVgIJAVICKAkBRKCoARYGoABQUgIJAVIAKAlABKCoABYGoABUEgIJQVIAKAlEBKCgABYGoABUUgAJQVAAKAlEBKCgABaGoABUVogJQVAAKAlERKCoABaCoABUUogJQUAAKAlERKioABaCoABUUogJQVAAKQFEBKigEBaCgCBQUogJQVAAKQFEBKihEBeCgCBQQoiJUVACKSEERKihEBaCoCBQQoiJUUAiKSEERKiAERaCoCBSQgiJUUAwKSEERKCAERaCoGBSQgiJUQAwKwFERKCAERaigGBSQgiJQQAgKQEExKCAEBaiAGBSQoyJQQAgKQFExKCAFBaiAGBSQgiJQQAwKQEExKCAFRaCAGBSRgmJQQAwKQAExKCAFRaiAGBSAg2JQQAoKUAExKCAFRaCAEBSAgmJUQAqKUAExKCAFRaiAEBSAAmJUQAqKUAEhKAAFxaiAFBSBA2JUQAqKQAEhKAAFhKiAFBSAAmJUAIqKQAEhKgBFhKCAFBWBA0JQAAoKQQEpKAAFxKCAFBSAAkJQAIoIQQEpKAAHxKAAFBSAAlJQAAoIQQEpKAAFxKAAFBWCAlJQAAoIQQEoKAAFxKAAFBSCAlJQAAoIQQEoKAAFpKAAFBCCAlBQAAoIQQEoKABFpKAAFBCCAlBQAAoIQQEoIARFoKAAFBCCIlBQAApIQQEoIARFoKAIFBCCAlBQAIpAQQEoIARFoKAIFJGCAlBACIpCQQEoIAQFoKAAFIGCAlBACIpCQREoIgUFoKAAFIWCAlBACApAQQEoAgUFoIgQFIWCIlBECApAQQEoAgUFoIgQFIGCIlBECgpAEQEoCgUFoIgQFICCIlAUCgpAEQE4CgVFoIgUFICiIlAUCgpAEQEoAgVFompWVtp62tv/+////////////a29PaUnInAEiopAUSkoAkVEoCgUFIEiAlAEiohAUSgoAkUEoAgUFIGiElAEioxAUSgoAkUEoAgUEYGiEFAEighAUSgoAkUEoAgUEYGiEFAEighAESgiAkUloAgUEYGiUEAEighAESgiAkUhoAgUEYEiUEQEigpAESgiAkWhiAgUEYEiUEQEikJAESgiAkWhiAgUEYAiUEQEikJQESgiAkWgiAgUBaAiUEQEjkIRESgiQkWgiAgUBaAiUEQEjkARESgKQkWgiAgUhaAiUESEikARESgKQEWgiAgUgSIiUBSEikARESgKQEWgiAgVgSIiUBSEikARESgKRUWgCAgVgSIiUBSEikARECoCRUSgKAgVgSIgUBSAikARECoCRUSgKAgVgSIgUASKiEARECoCRUCgKAgVgSIgVASKiEARECoCRUCgCBwRgSIgVASKgEARECICRUCgCBQRgSIgVASKgEARECICRUCoCBQBgSIgVASKgEAROCICRUCoCBQBgSIgRASKgEARKCICRUCoCBQBgSJgRASKgFARKAICRUCICBQBgSJgRASKgFARKAICRcCICBQBgSJQBASKgBARKAICRcCICBQBoSJQBASKgBARKAICRYAICBQBISJQBASKgBERKAICRaAICBQBISJQBASKgBEQKAJCRKAICBQBIyJQBASKABEQKAJCRKAICBQBIyBQBASIABEQKAJCRKAICBQBIiBQAISIQBEQKABGQKAICBABIiBQAISIQBEQKABEQKAACBCBIiBQAISAQAEQIABEQKAACBGBAiBAAIiAQAEQIABEQKAACAGBAiBAAAiAAAEQIgIEQIAAEAEBAiBAAAiAAAEQAgAEQAAAEAABAiAAAAiAAAEgAAAEQAAAEAgBAiAAAAiAAAEgAAAEQAAAEAABAmAAAAiAAAEgAAIEQAAAEAABAkAAAAiAAAAgAAIEwAAAEAABAkAAAAiAAAAgEAIEgAAAEAgBAEAABAgAAAAgEAIEgAAAEAABAEAAAAgAAQAgEAAAgAAAAAAAAEAgAAAAAQAgAAAAgAAAAAAAAEAgAAAAAQAgAAAAgAAAAAACAEAAAAAAAQAAAAAAgEAAAAACAEAAAAAAAQAAAAQAgAAAAAACAQAABAAAAQAAAAQAAAAIAAACAQAACAAAAQAAAAQCAAAIAAACAAAACAAAAQAAAAQCAAAAAAACAAAACAQAAAAAAAQAAAAACAACAAAACAAAAAAAAAQAAAAQCAAAAAAACAAAACAQAAQAAAAQAAAAAAAACAAAACAQAAAAAAAQAAAAQCAAAAAAACAAAAAAAAAQAAAAQAAAAAAAACAAAAAAAAAQAAAAQAAAAAAAACAAAACAAAAQAAAAQAAAAAAAACAAAACAAAAAAAAAQAAAAAABACAAAACAAAAAAAAAQAAAAAABAAAAAACAAAAAAAAAAAAAAAABAAAAAACAAAAAAAIAAAAAAAABAAAAAAAAAAAAAAIAAAAACAABAAAAAAAAAAAAAAIAAAAAAAAAAAAAAAAAAAAAAAIAAAAAAAABAAAAAAAAAAAAAAIAAAAAAAAAAAAABAAAAAAAAAIAAAAAAAABAAAABAAAAAAAAAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA";var ms=matchMedia("(prefers-reduced-motion:reduce)"),ne=(i,t,e)=>new z(i,t,e),Zt=(i=1,t=0)=>t+Math.random()*(i-t),Be=(i,t,e)=>Math.max(t,Math.min(e,i)),on=(i,t)=>1-Math.exp(-i*t),Ia=i=>Uint8Array.from(atob(i),t=>t.charCodeAt(0)),xe=new Dt("#2f62ff"),Ee=new Dt("#ffffff"),kg="attribute float size; attribute vec3 tint; attribute float a; uniform float u; varying vec4 c; void main(){ c = vec4(tint, a); vec4 p = modelViewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * p; gl_PointSize = a > 0. ? max(size * u, 1.2) : 0.; }",Hg=`varying vec4 c; void main(){ float d = length(gl_PointCoord - .5) * 2.; float g = smoothstep(1., .55, d); gl_FragColor = vec4(c.rgb, c.a * g); if (g < .01) discard;
#include <colorspace_fragment>
}`,il=(i=kg,t={},e=Hg)=>new ge({vertexShader:i,fragmentShader:e,uniforms:{u:{value:1},...t},transparent:!0,depthWrite:!1,blending:hn}),rn=class{constructor(t,e=il()){let n=this.g=new Ce,s=(r,o)=>{let a=new Ie(new Float32Array(t*o),o);return a.setUsage(RA),n.setAttribute(r,a),a};this.p=s("position",3),this.s=s("size",1),this.c=s("tint",3),this.a=s("a",1),this.n=t,this.i=0,this.o=new Fs(n,e),this.o.frustumCulled=!1}put(t,e,n,s,r,o){let a=this.i;a>=this.n||(this.i++,this.p.setXYZ(a,t,e,n),this.s.setX(a,s),this.c.setXYZ(a,r.r,r.g,r.b),this.a.setX(a,o))}done(){this.g.setDrawRange(0,this.i),this.i=0;for(let t of[this.p,this.s,this.c,this.a])t.needsUpdate=!0}},Ze=class{constructor(t){let e=this.g=new Ce;this.p=new Ie(new Float32Array(t*6),3),this.c=new Ie(new Float32Array(t*6),3),e.setAttribute("position",this.p),e.setAttribute("color",this.c),this.n=t*2,this.i=0,this.o=new Us(e,new rs({vertexColors:!0,transparent:!0,depthWrite:!1,blending:hn})),this.o.frustumCulled=!1}put(t,e,n,s,r){this.i>=this.n||(this.p.setXYZ(this.i,t,e,n),this.c.setXYZ(this.i++,s.r*r,s.g*r,s.b*r))}done(){this.g.setDrawRange(0,this.i),this.i=0,this.p.needsUpdate=this.c.needsUpdate=!0}},kn=(i=40)=>({scene:new yi,cam:new We(i,1,.05,9e3),mats:[],labels:[],bloom:[.55,.5,.1],buttons:[],poke(){},drag(){},down(){},up(){}});var yh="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",Sh=["\uC11C\uC6B8\uC5ED","\uC7A0\uC2E4","\uD64D\uB300\uC785\uAD6C","\uACE0\uC18D\uD130\uBBF8\uB110","\uAC15\uB0A8","\uC0AC\uB2F9","\uC120\uB989","\uC2E0\uB9BC","\uC885\uB85C3\uAC00","\uC2E0\uB3C4\uB9BC","\uAD6C\uB85C\uB514\uC9C0\uD138\uB2E8\uC9C0","\uAC74\uB300\uC785\uAD6C","\uAC00\uC0B0\uB514\uC9C0\uD138\uB2E8\uC9C0","\uC5EC\uC758\uB3C4","\uC218\uC6D0","\uC0BC\uC131","\uC2DC\uCCAD","\uC131\uC218","\uC744\uC9C0\uB85C\uC785\uAD6C","\uC11C\uC6B8\uB300\uC785\uAD6C","\uD569\uC815","\uC6A9\uC0B0","\uAD50\uB300","\uC5ED\uC0BC","\uC601\uB4F1\uD3EC","\uCCAD\uB7C9\uB9AC","\uB178\uC6D0","\uC2E0\uCD0C","\uD61C\uD654","\uB3D9\uB300\uBB38\uC5ED\uC0AC\uBB38\uD654\uACF5\uC6D0","\uACF5\uB355","\uCC9C\uD638","\uC655\uC2ED\uB9AC","\uB2F9\uC0B0","\uC5F0\uC2E0\uB0B4","\uBA85\uB3D9","\uC885\uAC01","\uCD1D\uC2E0\uB300\uC785\uAD6C","\uC218\uC11C","\uB178\uB7C9\uC9C4","\uC744\uC9C0\uB85C3\uAC00","\uC218\uC720","\uC591\uC7AC","\uB300\uB9BC","\uB3D9\uB300\uBB38","\uBD80\uCC9C","\uAD11\uD654\uBB38","\uCDA9\uBB34\uB85C","\uAE40\uD3EC\uACF5\uD56D","\uC2E0\uB17C\uD604","\uBD80\uD3C9","\uACBD\uBCF5\uAD81","\uC555\uAD6C\uC815","\uB0A8\uBD80\uD130\uBBF8\uB110","\uC548\uAD6D","\uB514\uC9C0\uD138\uBBF8\uB514\uC5B4\uC2DC\uD2F0","\uC30D\uBB38","\uBC94\uACC4","\uAC15\uBCC0","\uD68C\uAE30","\uD68C\uD604","\uD654\uACE1","\uB099\uC131\uB300","\uAE08\uC815","\uAE4C\uCE58\uC0B0","\uCC3D\uB3D9","\uC131\uC2E0\uC5EC\uB300\uC785\uAD6C","\uAD70\uC790","\uC5ED\uACE1","\uBBF8\uC544\uC0AC\uAC70\uB9AC","\uBAA8\uB780","\uC2E0\uC0AC","\uC601\uB4F1\uD3EC\uAD6C\uCCAD","\uC2E0\uB300\uBC29","\uB9C8\uACE1\uB098\uB8E8","\uC1A1\uB0B4","\uC548\uC591","\uAD6C\uC758","\uB69D\uC12C","\uC778\uB355\uC6D0","\uC57C\uD0D1","\uBD09\uCC9C","\uC7A0\uC2E4\uC0C8\uB0B4","\uC885\uD569\uC6B4\uB3D9\uC7A5","\uC0C1\uBD09","\uC885\uB85C5\uAC00","\uAC15\uB0A8\uAD6C\uCCAD","\uC2E0\uB2F9","\uC11C\uD604","\uAC1C\uBD09","\uBD09\uC740\uC0AC","\uBC1C\uC0B0","\uAE38\uC74C","\uBD88\uAD11","\uAD6C\uD30C\uBC1C","\uBB38\uB798","\uAC00\uC591","\uAD11\uBA85\uC0AC\uAC70\uB9AC","\uB3D9\uBB18\uC55E","\uC11C\uCD08","\uC624\uBAA9\uAD50","\uC2E0\uC124\uB3D9","\uCCA0\uC0B0","\uC744\uC9C0\uB85C4\uAC00","\uD559\uB3D9","\uC2E0\uC6A9\uC0B0","\uC11D\uACC4","\uBB38\uC815","\uC758\uC815\uBD80","\uC0C1\uACC4","\uC911\uC559","\uC0BC\uC1A1","\uC8FC\uC548","\uC5B4\uB9B0\uC774\uB300\uACF5\uC6D0","\uC7A5\uD55C\uD3C9","\uC11C\uB300\uBB38","\uD64D\uC81C","\uC555\uAD6C\uC815\uB85C\uB370\uC624","\uC11D\uCD0C","\uAC15\uB3D9","\uD558\uACC4","\uBBF8\uC0AC","\uB3C4\uBD09\uC0B0","\uC774\uB300","\uC751\uC554","\uD0DC\uB989\uC785\uAD6C","\uC62C\uB9BC\uD53D\uACF5\uC6D0","\uC5FC\uCC3D","\uAD6C\uB85C","\uB17C\uD604","\uBC29\uBC30","\uCCAD\uB2F4","\uC815\uC790","\uC81C\uAE30\uB3D9","\uC7A5\uC9C0","\uAC00\uB77D\uC2DC\uC7A5","\uD3C9\uCD0C","\uB9DD\uC6D0","\uC57D\uC218","\uBCD1\uC810","\uC628\uC218","\uC0B0\uBCF8","\uBAA9\uB3D9","\uBBF8\uC544","\uAD6D\uD68C\uC758\uC0AC\uB2F9","\uC544\uCC28\uC0B0","\uC0AC\uAC00\uC815","\uC554\uC0AC","\uC131\uADE0\uAD00\uB300","\uC120\uC815\uB989","\uD55C\uC131\uB300\uC785\uAD6C","\uC219\uB300\uC785\uAD6C","\uB3C5\uC0B0","\uC0C1\uB85D\uC218","\uB2F5\uC2ED\uB9AC","\uC5EC\uC758\uB098\uB8E8","\uB3D9\uC554","\uC778\uCC9C\uACF5\uD56D1\uD130\uBBF8\uB110","\uBA74\uBAA9","\uC22D\uC2E4\uB300\uC785\uAD6C","\uD55C\uD2F0","\uB179\uBC88","\uBBF8\uAE08","\uC2E0\uB300\uBC29\uC0BC\uAC70\uB9AC","\uC0BC\uAC01\uC9C0","\uC6B0\uC7A5\uC0B0","\uC548\uC554","\uC911\uACC4","\uB9C8\uD3EC\uAD6C\uCCAD","\uC774\uCD0C","\uB9DD\uD3EC","\uC0C1\uC77C\uB3D9","\uC0C1\uC655\uC2ED\uB9AC","\uC7A0\uC2E4\uB098\uB8E8","\uB0A8\uAD6C\uB85C","\uC8FD\uC804","\uB3D9\uC778\uCC9C","\uCDA9\uC815\uB85C","\uB0B4\uBC29","\uC218\uC6D0\uC2DC\uCCAD","\uB9C8\uD3EC","\uB0A8\uD55C\uC0B0\uC131\uC785\uAD6C","\uD68C\uB8E1","\uC11C\uC6B8\uC232","\uC2E0\uAE38","\uB3C4\uACE1","\uB9C8\uB4E4","\uB300\uBC29","\uC2E0\uC815","\uD0DC\uD3C9","\uD55C\uC591\uB300","\uACF5\uB989","\uACC4\uC591","\uC774\uD0DC\uC6D0","\uC218\uB77D\uC0B0","\uC0C1\uB3C4","\uC0C8\uC808","\uB3D9\uB300\uC785\uAD6C","\uC218\uB0B4","\uC790\uC591","\uC548\uC0B0","\uB454\uCD0C\uB3D9","\uB9C8\uACE1","\uC815\uBD80\uACFC\uCC9C\uCCAD\uC0AC","\uB300\uCE58","\uC6D4\uACE1","\uB2E8\uB300\uC624\uAC70\uB9AC","\uD654\uC11C","\uB4F1\uCD0C","\uAD11\uB098\uB8E8","\uD654\uB791\uB300","\uC911\uC559\uBCF4\uD6C8\uBCD1\uC6D0","\uC6D0\uB2F9","\uC601\uB4F1\uD3EC\uC2DC\uC7A5","\uB9E4\uBD09","\uAC00\uCC9C\uB300","\uB300\uD654","\uC624\uB958\uB3D9","\uBCF4\uB77C\uB9E4","\uC2E0\uD48D","\uCC9C\uC655","\uC6D0\uD765","\uB0A8\uC131","\uC911\uD654","\uC544\uD604","\uC0C1\uC218","\uC678\uB300\uC55E","\uB3CC\uACF6\uC774","\uC77C\uC0B0","\uAE08\uCC9C\uAD6C\uCCAD","\uC81C\uBB3C\uD3EC","\uD6A8\uCC3D\uACF5\uC6D0\uC55E","\uC815\uC655","\uBA39\uACE8","\uAE30\uD765","\uC911\uACE1","\uD55C\uAC15\uC9C4","\uC624\uB9AC","\uC77C\uC6D0","\uD55C\uB300\uC55E","\uACE0\uB355","\uB300\uCCAD","\uC5B8\uC8FC","\uAC15\uB3D9\uAD6C\uCCAD","\uC11C\uC6B8\uB300\uBCA4\uCC98\uD0C0\uC6B4","\uB300\uACE1","\uBCF4\uBB38","\uBC29\uD559","\uBC31\uC11D","\uC2E0\uC815\uB124\uAC70\uB9AC","\uC6B4\uC11C","\uD751\uC11D","\uAC70\uC5EC","\uC591\uCC9C\uD5A5\uAD50","\uAD7D\uC740\uB2E4\uB9AC","\uC624\uAE08","\uBD88\uC554\uC0B0","\uB300\uD765","\uAD6C\uC77C","\uC8FC\uC5FD","\uBCF5\uC815","\uB3C4\uB18D","\uACE0\uB824\uB300","\uC99D\uC0B0","\uC1A1\uD30C","\uAD11\uD765\uCC3D","\uC601\uD1B5","\uACE0\uC794","\uC911\uB3D9","\uC625\uC218","\uB0A8\uC601","\uAD11\uC6B4\uB300","\uB9DD\uC6D4\uC0AC","\uC7A5\uC2B9\uBC30\uAE30","\uAE38\uB3D9","\uC758\uC655","\uD558\uB0A8\uC2DC\uCCAD","\uC0DB\uAC15","\uC815\uBC1C\uC0B0","\uBD80\uAC1C","\uC624\uC774\uB3C4","\uC120\uC720\uB3C4","\uBD09\uD654\uC0B0","\uBA85\uD559","\uBA85\uC77C","\uB3C5\uB9BD\uBB38","\uC11D\uC218","\uAD6C\uC0B0","\uC2E0\uC774\uBB38","\uAD6C\uB9AC","\uC0BC\uC804","\uC57C\uB2F9","\uC778\uCC9C\uACF5\uD56D2\uD130\uBBF8\uB110","\uC778\uD558\uB300","\uAE08\uD638","\uACBD\uAE30\uAD11\uC8FC","\uB300\uACF5\uC6D0","\uC591\uC8FC","\uB9DD\uC6B0","\uD589\uB2F9","\uBCF4\uB77C\uB9E4\uBCD1\uC6D0","\uBABD\uCD0C\uD1A0\uC131","\uB9C8\uB450","\uC18C\uC0AC","\uD0C4\uD604","\uD589\uC2E0","\uC120\uBC14\uC704","\uC9C0\uCD95","\uC6D4\uACC4","\uC591\uD3C9","\uB0A8\uC704\uB840","\uBC29\uC774","\uAD00\uC545","\uCCAD\uAD6C","\uC99D\uBBF8","\uCCAD\uB77C\uAD6D\uC81C\uB3C4\uC2DC","\uB9C8\uCC9C","\uBC31\uC6B4","\uBC31\uB9C8","\uC11D\uCD0C\uACE0\uBD84","\uC0BC\uC131\uC911\uC559","\uACBD\uCC30\uBCD1\uC6D0","\uBC29\uD654","\uC774\uB9E4","\uAD6C\uC131","\uD558\uB0A8\uAC80\uB2E8\uC0B0","\uC6B4\uC815","\uC9C0\uD589","\uC591\uCC9C\uAD6C\uCCAD","\uC2E0\uBC29\uD654","\uC0C1\uC6D4\uACE1","\uB355\uC815","\uAE08\uCD0C","\uBD81\uD55C\uC0B0\uBCF4\uAD6D\uBB38","\uC6D4\uB4DC\uCEF5\uACBD\uAE30\uC7A5","\uD3C9\uB0B4\uD638\uD3C9","\uBC18\uD3EC","\uAC00\uB2A5","\uAD70\uD3EC","\uAC1C\uB871","\uC554\uC0AC\uC5ED\uC0AC\uACF5\uC6D0","\uB2F9\uC815","\uD48D\uC0B0","\uC778\uCC9C","\uC1A1\uC815","\uC560\uC624\uAC1C","\uB355\uACC4","\uACFC\uCC9C","\uC2E0\uAE08\uD638","\uC0B0\uC131","\uAC15\uC77C","\uAC80\uC554","\uACBD\uB9C8\uACF5\uC6D0","\uC18C\uB798\uD3EC\uAD6C","\uAC00\uC88C","\uC194\uC0D8","\uB3C4\uBD09","\uC1A1\uD30C\uB098\uB8E8","\uB9C8\uC7A5","\uBB38\uC0B0","\uAC1C\uD654\uC0B0","\uC911\uB791","\uB300\uBAA8\uC0B0\uC785\uAD6C","\uB179\uC0AC\uD3C9","\uC6A9\uB9C8\uC0B0","\uAC04\uC11D","\uD310\uAD50","\uB178\uB4E4","\uC218\uC9C4","\uB355\uC18C","\uC778\uCC9C\uB17C\uD604","\uB9E4\uD0C4\uAD8C\uC120","\uACE0\uC0C9","\uC0AC\uB9AC","\uC7A0\uC6D0","\uC2E0\uD765","\uB9E4\uAD50","\uC0C1\uAC08","\uCD08\uC9C0","\uB300\uC57C\uBBF8","\uC6D0\uC885","\uAE08\uB989","\uC815\uB989","\uB2F9\uACE1","\uC2E0\uBC18\uD3EC","\uC5F0\uC218","\uC624\uBAA9\uCC9C","\uB2A5\uACE1","\uC601\uC885","\uCCAD\uBA85","\uC6D0\uC778\uC7AC","\uD558\uB0A8\uD48D\uC0B0","\uBC18\uC6D4","\uB179\uC591","\uC2E0\uAC08","\uC2E0\uBAA9\uB3D9","\uB9C8\uC11D","\uB3D9\uC791","\uC22D\uC758","\uB179\uCC9C","\uC624\uC0B0\uB300","\uAC00\uC624\uB9AC","\uAC1C\uD3EC\uB3D9","\uB454\uCD0C\uC624\uB95C","\uB3C4\uD654","\uC218\uB9AC\uC0B0","\uBB34\uC545\uC7AC","\uC0AC\uD3C9","4.19\uBBFC\uC8FC\uBB18\uC9C0","\uAD11\uBA85","\uD654\uACC4","\uAD00\uC545\uC0B0","\uD638\uAD6C\uD3EC","\uC5ED\uCD0C","\uC591\uD3C9","\uCD08\uC6D4","\uBD81\uD55C\uC0B0\uC6B0\uC774","\uC138\uB958","\uCC3D\uC2E0","\uB3C4\uC6D0","\uC11C\uC6D0","\uAD6C\uB8E1","\uD1F4\uACC4\uC6D0","\uC138\uB9C8","\uD55C\uB0A8","\uD55C\uC131\uBC31\uC81C","\uD55C\uAD6D\uD56D\uACF5\uB300","\uBCF4\uB77C\uB9E4\uACF5\uC6D0","\uC591\uC6D0","\uAC15\uB9E4","\uC11C\uC6B8\uC9C0\uBC29\uBCD1\uBB34\uCCAD","\uB3D9\uB450\uCC9C\uC911\uC559","\uC6D4\uACF6","\uC6A9\uB2F5","\uC218\uC0C9","\uC774\uCC9C","\uACF5\uD56D\uC2DC\uC7A5","\uC2E0\uB0B4","\uC7A5\uC554","\uBD80\uCC9C\uC885\uD569\uC6B4\uB3D9\uC7A5","\uB3C5\uBC14\uC704","\uC194\uBC2D\uACF5\uC6D0","\uAC08\uB9E4","\uC0BC\uC591\uC0AC\uAC70\uB9AC","\uC1A1\uB3C4","\uBCC4\uB0B4","\uAC1C\uD654","\uBD80\uBC1C","\uB3C4\uC2EC","\uC6A9\uB450","\uC11C\uBE59\uACE0","\uBCF4\uC815","\uC0BC\uC591","\uACE4\uC9C0\uC554","\uC0BC\uB3D9","\uC11C\uAC15\uB300","\uCCAD\uD3C9","\uD559\uC5EC\uC6B8","\uC591\uC218","\uC2E0\uAE38\uC628\uCC9C","\uC18C\uC694\uC0B0","\uB3D9\uB450\uCC9C","\uC0AC\uB989","\uBC84\uD2F0\uACE0\uAC1C","\uC751\uBD09","\uC2E0\uD3EC","\uC6D4\uB871","\uB0A8\uB3D9\uC778\uB354\uC2A4\uD30C\uD06C","\uAD6C\uBC18\uD3EC","\uACF5\uD56D\uD654\uBB3C\uCCAD\uC0AC","\uAE08\uACE1","\uCC9C\uB9C8\uC0B0","\uBCF4\uC0B0","\uC2E0\uB454\uB3C4\uC608\uCD0C","\uC5B4\uCC9C","\uB300\uC131\uB9AC","\uC2E0\uB2F5","\uC11C\uB3D9\uD0C4","\uB0A8\uD0DC\uB839","\uD30C\uC8FC","\uB3C4\uB9BC\uCC9C","\uC131\uB0A8","\uC6B4\uAE38\uC0B0","\uD314\uB2F9","\uAD6D\uC218","\uACE1\uC0B0","\uC544\uC2E0","\uC57C\uBAA9","\uC0C1\uCC9C","\uC624\uBE48","\uC2E0\uC6D0","\uB2EC\uC6D4","\uC784\uC9C4\uAC15","\uAE4C\uCE58\uC6B8"],gs=[["1",460,461],["1",461,472],["1",472,431],["1",431,327],["1",327,331],["1",331,346],["1",346,297],["1",297,393],["1",393,337],["1",337,108],["1",108,182],["1",182,272],["1",272,122],["1",122,356],["1",356,247],["1",247,65],["1",65,399],["1",399,308],["1",308,271],["1",271,106],["1",106,288],["1",288,226],["1",226,59],["1",59,25],["1",25,133],["1",133,101],["1",101,98],["1",98,44],["1",44,85],["1",85,8],["1",8,36],["1",36,16],["1",16,0],["1",0,270],["1",270,21],["1",21,39],["1",39,187],["1",187,184],["1",184,24],["1",24,9],["1",9,128],["1",128,258],["1",258,89],["1",89,217],["1",217,140],["1",140,68],["1",68,303],["1",303,45],["1",45,268],["1",268,75],["1",75,279],["1",279,50],["1",50,317],["1",317,156],["1",156,365],["1",365,112],["1",112,404],["1",404,230],["1",230,419],["1",419,176],["1",176,343],["1",128,12],["1",12,152],["1",152,229],["1",229,286],["1",286,312],["1",312,76],["1",76,283],["1",283,63],["1",63,338],["1",338,341],["1",341,275],["1",275,148],["1",148,207],["1",207,14],["1",14,417],["1",417,139],["1",139,423],["1",423,400],["2",16,18],["2",18,40],["2",40,103],["2",103,29],["2",29,87],["2",87,172],["2",172,32],["2",32,190],["2",190,78],["2",78,17],["2",17,11],["2",11,77],["2",77,58],["2",58,173],["2",173,1],["2",1,82],["2",82,83],["2",83,15],["2",15,6],["2",6,23],["2",23,4],["2",4,22],["2",22,99],["2",99,130],["2",130,5],["2",5,62],["2",62,19],["2",19,81],["2",81,7],["2",7,73],["2",73,10],["2",10,43],["2",43,9],["2",9,95],["2",95,72],["2",72,33],["2",33,20],["2",20,2],["2",2,27],["2",27,123],["2",123,224],["2",224,177],["2",177,16],["2",17,433],["2",433,476],["2",476,449],["2",449,101],["2",9,480],["2",480,328],["2",328,249],["2",249,64],["3",216,259],["3",259,278],["3",278,302],["3",302,248],["3",248,245],["3",245,212],["3",212,221],["3",221,111],["3",111,307],["3",307,94],["3",94,34],["3",34,93],["3",93,161],["3",161,116],["3",116,406],["3",406,285],["3",285,51],["3",51,54],["3",54,8],["3",8,40],["3",40,47],["3",47,197],["3",197,138],["3",138,294],["3",294,269],["3",269,52],["3",52,71],["3",71,374],["3",374,3],["3",3,22],["3",22,53],["3",53,42],["3",42,214],["3",214,185],["3",185,204],["3",204,457],["3",457,241],["3",241,238],["3",238,38],["3",38,135],["3",135,321],["3",321,255],["4",256,109],["4",109,26],["4",26,65],["4",65,56],["4",56,41],["4",41,143],["4",143,69],["4",69,92],["4",92,66],["4",66,150],["4",150,28],["4",28,44],["4",44,29],["4",29,47],["4",47,35],["4",35,60],["4",60,0],["4",0,151],["4",151,164],["4",164,105],["4",105,169],["4",169,397],["4",397,37],["4",37,5],["4",5,478],["4",478,306],["4",306,352],["4",352,296],["4",296,347],["4",347,203],["4",203,79],["4",79,136],["4",136,57],["4",57,63],["4",63,141],["4",141,405],["4",405,379],["4",379,392],["4",392,153],["4",153,239],["4",239,110],["4",110,267],["4",267,378],["4",378,200],["4",200,459],["4",459,232],["4",232,280],["5",322,360],["5",360,48],["5",48,344],["5",344,202],["5",202,91],["5",91,165],["5",165,61],["5",61,64],["5",64,188],["5",188,142],["5",142,100],["5",100,309],["5",309,72],["5",72,213],["5",213,184],["5",184,13],["5",13,155],["5",155,180],["5",180,30],["5",30,345],["5",345,177],["5",177,115],["5",115,46],["5",46,8],["5",8,103],["5",103,29],["5",29,313],["5",313,348],["5",348,299],["5",299,32],["5",32,358],["5",358,154],["5",154,114],["5",114,67],["5",67,145],["5",145,209],["5",209,31],["5",31,119],["5",119,274],["5",274,254],["5",254,284],["5",284,240],["5",240,171],["5",171,350],["5",350,121],["5",121,391],["5",391,276],["5",276,325],["5",119,201],["5",201,126],["5",126,311],["5",311,255],["5",255,339],["5",339,252],["5",252,316],["6",124,413],["6",413,93],["6",93,440],["6",440,34],["6",34,287],["6",287,124],["6",124,196],["6",196,263],["6",263,55],["6",55,334],["6",334,168],["6",168,137],["6",137,20],["6",20,225],["6",225,265],["6",265,257],["6",257,30],["6",30,231],["6",231,164],["6",164,363],["6",363,193],["6",193,236],["6",236,463],["6",463,138],["6",138,313],["6",313,87],["6",87,98],["6",98,418],["6",418,246],["6",246,166],["6",166,262],["6",262,205],["6",205,330],["6",330,227],["6",227,106],["6",106,125],["6",125,210],["6",210,282],["6",282,437],["7",438,122],["7",122,194],["7",194,186],["7",186,26],["7",26,167],["7",167,120],["7",120,191],["7",191,125],["7",125,233],["7",233,223],["7",223,84],["7",84,158],["7",158,146],["7",146,364],["7",364,235],["7",235,67],["7",67,113],["7",113,11],["7",11,199],["7",199,131],["7",131,86],["7",86,104],["7",104,129],["7",129,336],["7",336,3],["7",3,178],["7",178,37],["7",37,222],["7",222,159],["7",159,195],["7",195,273],["7",273,163],["7",163,218],["7",218,219],["7",219,43],["7",43,174],["7",174,12],["7",12,102],["7",102,97],["7",97,220],["7",220,140],["7",140,493],["7",493,439],["8",445,289],["8",289,340],["8",340,147],["8",147,31],["8",31,243],["8",243,301],["8",301,1],["8",1,118],["8",118,264],["8",264,135],["8",135,107],["8",107,134],["8",134,260],["8",260,310],["8",310,349],["8",349,181],["8",181,206],["8",206,375],["8",375,368],["8",368,70],["9",446,48],["9",48,436],["9",436,329],["9",329,74],["9",74,253],["9",253,96],["9",96,314],["9",314,208],["9",208,127],["9",127,395],["9",395,281],["9",281,33],["9",33,144],["9",144,13],["9",13,277],["9",277,39],["9",39,367],["9",367,251],["9",251,397],["9",397,468],["9",468,384],["9",384,3],["9",3,407],["9",407,49],["9",49,242],["9",242,149],["9",149,320],["9",320,90],["9",90,83],["9",83,290],["9",290,319],["9",319,118],["9",118,357],["9",357,425],["9",425,126],["9",126,403],["9",403,211],["k",21,169],["k",169,450],["k",450,424],["k",424,269],["k",269,464],["k",464,32],["k",32,25],["k",25,59],["k",59,361],["k",361,84],["k",84,298],["k",298,428],["k",428,289],["k",289,261],["k",261,369],["k",369,448],["k",448,483],["k",483,482],["k",482,458],["k",458,490],["k",490,484],["k",484,486],["k",486,489],["k",489,414],["k",21,231],["k",231,30],["k",30,455],["k",455,2],["k",2,354],["k",0,27],["k",27,354],["k",354,55],["k",55,434],["k",434,426],["k",426,429],["k",429,305],["k",305,387],["k",387,245],["k",245,485],["k",485,318],["k",318,342],["k",342,228],["k",228,304],["k",304,291],["k",291,326],["k",326,381],["k",381,332],["k",332,466],["k",466,479],["k",479,359],["k",359,492],["a",0,30],["a",30,2],["a",2,55],["a",55,74],["a",74,48],["a",48,192],["a",192,351],["a",351,315],["a",315,388],["a",388,250],["a",250,469],["a",469,157],["a",157,292],["c",25,59],["c",59,361],["c",361,84],["c",84,298],["c",298,437],["c",437,442],["c",442,445],["c",445,422],["c",422,462],["c",462,470],["c",470,335],["c",335,471],["c",471,396],["c",396,475],["c",475,456],["c",456,488],["b",25,32],["b",32,183],["b",183,117],["b",117,86],["b",86,149],["b",149,6],["b",6,160],["b",160,185],["b",185,421],["b",421,402],["b",402,362],["b",362,38],["b",38,260],["b",260,215],["b",215,189],["b",189,70],["b",70,80],["b",80,323],["b",323,88],["b",88,198],["b",198,132],["b",132,162],["b",162,237],["b",237,175],["b",175,451],["b",451,324],["b",324,394],["b",394,234],["b",234,377],["b",377,389],["b",389,266],["b",266,170],["b",170,371],["b",371,179],["b",179,376],["b",376,14],["b",14,372],["b",372,386],["b",386,474],["b",474,487],["b",487,373],["b",373,239],["b",239,110],["b",110,267],["b",267,378],["b",378,200],["b",200,459],["b",459,232],["b",232,280],["b",280,491],["b",491,432],["b",432,353],["b",353,370],["b",370,412],["b",412,467],["b",467,390],["b",390,385],["b",385,444],["b",444,293],["b",293,398],["b",398,465],["b",465,343],["s",71,129],["s",129,49],["s",49,4],["s",4,42],["r",277,187],["r",187,430],["r",430,218],["r",218,427],["r",427,300],["r",300,383],["r",383,7],["r",7,420],["r",420,244],["r",244,411],["g",366,481],["g",481,323],["g",323,454],["g",454,295],["g",295,415],["g",415,453],["g",453,473],["g",473,435],["g",435,447],["u",416,441],["u",441,408],["u",408,401],["u",401,410],["u",410,452],["u",452,443],["u",443,355],["u",355,333],["u",333,382],["u",382,66],["u",66,246],["u",246,101],["w",245,387],["w",387,48],["w",48,380],["w",380,439],["w",439,303]],Ch=[[[-319,-372,-290,-406,-259,-397,-292,-449,-290,-591,-329,-615,-323,-670,-353,-718,-338,-881,-161,-969,-87,-925,-95,-883,-64,-796,-29,-773,-36,-690,-20,-624,-74,-601,-65,-556,-8,-514,97,-526,146,-457,166,-394,218,-413,254,-361,293,-367,295,-297,8,-258,-129,-270,-185,-257,-205,-231,-319,-372],[75,-55,47,-25,-40,-97,-118,-86,-185,-99,-190,-115,-244,-72,-252,-154,-180,-189,-205,-231,-185,-257,8,-258,295,-297,297,-224,324,-222,320,-200,290,-143,242,-122,164,11,131,-13,126,-60,75,-55],[-38,426,-141,418,-357,302,-356,203,-400,125,-297,49,-277,-6,-237,-41,-244,-72,-190,-115,-185,-99,-118,-86,-40,-97,47,-25,75,-55,126,-60,131,-13,164,11,171,59,219,68,273,110,127,275,5,355,-38,426],[273,110,219,68,171,59,164,11,242,-122,290,-143,320,-200,324,-222,297,-224,295,-297,356,-275,461,-311,598,-200,739,-160,588,176,444,101,273,110],[680,221,588,176,739,-160,725,-167,782,-298,893,-273,980,-317,1008,-288,981,-167,1093,-154,1094,-92,1056,17,962,189,773,238,680,221],[598,-200,461,-311,356,-275,295,-297,293,-367,410,-513,433,-514,448,-564,509,-569,542,-629,548,-610,619,-634,639,-669,722,-686,728,-623,703,-554,770,-399,782,-298,725,-167,598,-200],[893,-273,782,-298,770,-399,703,-554,728,-623,719,-784,845,-834,945,-800,1022,-842,1110,-825,1127,-740,1118,-708,1134,-692,1095,-604,1133,-555,1081,-520,1054,-440,995,-434,980,-317,893,-273],[293,-367,254,-361,218,-413,166,-394,146,-457,97,-526,-8,-514,-65,-556,-74,-601,-20,-624,-36,-690,-29,-773,-64,-796,-95,-883,-87,-925,-118,-931,-132,-959,-47,-1016,79,-909,158,-876,164,-817,285,-736,353,-747,357,-712,416,-752,434,-792,530,-882,644,-770,717,-792,722,-686,639,-669,619,-634,548,-610,542,-629,509,-569,448,-564,433,-514,410,-513,293,-367],[285,-736,164,-817,158,-876,79,-909,28,-966,-39,-1004,-32,-1062,-59,-1094,-45,-1119,-91,-1220,-17,-1314,38,-1348,15,-1493,71,-1541,120,-1555,162,-1550,163,-1513,194,-1491,251,-1388,227,-1351,233,-1294,217,-1286,199,-1190,226,-1156,276,-1154,377,-1073,393,-1031,530,-882,434,-792,416,-752,357,-712,353,-747,285,-736],[455,-958,377,-1073,310,-1128,276,-1154,226,-1156,199,-1190,217,-1286,233,-1294,227,-1351,251,-1388,194,-1491,163,-1513,160,-1600,166,-1660,228,-1732,308,-1714,336,-1727,375,-1629,455,-1669,486,-1637,522,-1649,547,-1552,519,-1377,567,-1215,582,-1121,573,-1063,541,-1112,455,-958],[644,-770,455,-958,541,-1112,573,-1063,582,-1121,519,-1377,547,-1552,537,-1576,571,-1602,663,-1608,696,-1655,771,-1680,828,-1661,838,-1619,935,-1584,899,-1489,932,-1419,918,-1305,905,-1255,848,-1231,908,-1220,903,-1165,922,-1118,1029,-1115,1070,-1081,1081,-1002,1068,-950,1020,-913,1002,-867,1022,-842,945,-800,845,-834,644,-770],[-679,-467,-780,-343,-952,-510,-923,-512,-907,-484,-796,-498,-804,-529,-782,-591,-792,-646,-776,-653,-786,-749,-725,-892,-717,-933,-737,-972,-708,-1e3,-685,-1074,-687,-1103,-748,-1153,-669,-1106,-490,-1172,-431,-1245,-377,-1265,-342,-1220,-312,-1218,-187,-1040,-161,-969,-338,-881,-350,-698,-420,-664,-438,-642,-436,-596,-498,-571,-544,-521,-546,-482,-611,-421,-655,-423,-679,-467],[-276,-129,-469,-112,-555,-151,-545,-204,-576,-230,-781,-338,-679,-467,-655,-423,-611,-421,-546,-482,-544,-521,-498,-571,-436,-596,-438,-642,-420,-664,-350,-698,-323,-670,-329,-615,-290,-591,-292,-449,-259,-397,-290,-406,-322,-376,-180,-189,-276,-129],[-751,41,-804,-32,-1121,-222,-1205,-298,-1200,-320,-997,-376,-1001,-434,-952,-510,-780,-343,-767,-354,-781,-338,-753,-315,-545,-204,-555,-151,-469,-112,-276,-129,-252,-154,-237,-41,-277,-6,-327,79,-400,125,-527,41,-551,66,-597,40,-751,41],[-1211,382,-1278,412,-1333,467,-1339,498,-1407,424,-1460,407,-1473,320,-1426,203,-1485,112,-1482,48,-1415,-30,-1412,36,-1385,35,-1320,205,-1112,169,-1129,5,-1110,-71,-1024,-21,-965,-32,-881,115,-894,144,-883,162,-956,207,-985,341,-1048,437,-1117,444,-1164,389,-1211,382],[-1320,205,-1385,35,-1412,36,-1415,-30,-1434,-23,-1462,40,-1569,48,-1613,15,-1653,21,-1687,53,-1686,83,-1727,102,-1751,14,-1789,-10,-1876,-18,-1895,-45,-1927,-37,-1976,-101,-1973,-130,-1915,-139,-1925,-153,-1893,-187,-1881,-237,-1832,-280,-1829,-319,-1766,-362,-1761,-392,-1670,-486,-1702,-573,-1672,-656,-1634,-655,-1121,-222,-968,-124,-989,-94,-965,-32,-1024,-21,-1110,-71,-1129,5,-1112,169,-1320,205],[-1508,764,-1513,787,-1547,781,-1505,718,-1506,662,-1475,627,-1551,575,-1563,541,-1551,518,-1503,508,-1460,407,-1407,424,-1339,498,-1333,467,-1278,412,-1211,382,-1164,389,-1117,444,-1048,437,-976,313,-838,409,-852,525,-836,587,-818,635,-766,666,-804,733,-899,720,-965,655,-1018,662,-1013,627,-1035,624,-1075,554,-1219,703,-1267,703,-1275,782,-1362,774,-1397,748,-1508,764],[-755,1231,-800,1186,-847,1025,-886,1029,-915,986,-925,943,-895,916,-1010,727,-1024,665,-965,655,-899,720,-831,739,-799,718,-709,711,-711,741,-689,756,-698,790,-722,803,-673,885,-670,965,-596,974,-590,1005,-541,1052,-635,1167,-695,1193,-712,1230,-755,1231],[-818,635,-852,525,-838,409,-976,313,-956,207,-883,162,-894,144,-881,115,-988,-73,-968,-124,-804,-32,-751,41,-597,40,-551,66,-527,41,-478,67,-400,125,-356,203,-357,302,-565,321,-616,516,-690,545,-766,666,-818,635],[-766,666,-690,545,-616,516,-565,321,-357,302,-141,418,-87,427,-78,474,-19,515,-46,508,-63,540,-73,762,-172,773,-253,683,-254,582,-274,568,-318,599,-376,567,-446,601,-553,556,-580,611,-766,666],[-521,1079,-590,1005,-596,974,-670,965,-673,885,-722,803,-698,790,-689,756,-711,741,-709,711,-799,718,-766,666,-580,611,-553,556,-446,601,-376,567,-318,599,-274,568,-254,582,-253,683,-218,726,-172,773,-73,762,-16,882,-12,964,-67,997,-141,1081,-226,1104,-231,1157,-454,1209,-461,1164,-525,1107,-521,1079],[-16,882,-73,762,-63,540,-46,508,-19,515,-78,474,-87,427,-38,426,5,355,127,275,193,190,239,245,268,380,388,668,453,660,486,752,539,816,526,827,570,849,632,844,640,801,840,774,850,828,939,928,868,1070,865,1109,845,1110,815,1152,728,1139,736,1173,710,1276,668,1287,538,1280,507,1267,451,1186,405,1175,427,1103,405,971,383,932,395,901,352,883,319,960,186,995,119,863,55,869,60,919,-12,964,-16,882],[632,844,570,849,526,827,539,816,486,752,453,660,388,668,268,380,239,245,193,190,279,105,444,101,680,221,705,444,755,486,943,546,1043,618,1168,886,1125,919,1119,959,1027,915,1002,948,956,957,850,828,840,774,640,801,632,844],[989,570,755,486,705,444,680,221,773,238,955,194,1056,17,1176,72,1140,188,1365,311,1356,359,1334,363,1335,439,1470,478,1480,465,1513,504,1480,620,1411,663,1390,752,1362,751,1355,787,1259,779,1260,852,1193,845,1168,886,1153,828,1069,689,1080,682,1043,618,989,570],[1365,311,1140,188,1176,72,1056,17,1094,-92,1093,-154,1270,-260,1406,-261,1560,-377,1624,-384,1694,-181,1690,-87,1709,-9,1529,0,1444,122,1442,174,1393,253,1376,255,1365,311]],[[-756,1235,-803,1188,-813,1116,-831,1102,-849,1029,-887,1032,-917,987,-927,942,-899,915,-968,814,-1012,729,-1028,685,-1016,630,-1037,626,-1074,560,-1084,580,-1119,603,-1218,706,-1265,705,-1275,785,-1362,777,-1397,752,-1423,768,-1448,760,-1477,771,-1506,768,-1512,790,-1550,782,-1545,759,-1519,740,-1508,718,-1509,660,-1483,644,-1478,628,-1497,605,-1552,578,-1566,540,-1552,515,-1537,522,-1505,506,-1482,431,-1462,406,-1464,356,-1475,319,-1455,278,-1451,231,-1430,203,-1487,114,-1485,51,-1569,51,-1614,19,-1652,24,-1684,54,-1684,86,-1728,105,-1753,16,-1790,-6,-1876,-14,-1896,-42,-1928,-34,-1979,-101,-1974,-132,-1920,-141,-1927,-155,-1895,-188,-1883,-239,-1835,-282,-1831,-321,-1768,-363,-1763,-394,-1706,-437,-1695,-477,-1674,-488,-1705,-572,-1698,-621,-1673,-659,-1633,-658,-1440,-480,-1393,-455,-1206,-303,-1201,-324,-1105,-346,-1031,-379,-1e3,-380,-1003,-436,-971,-498,-953,-513,-922,-515,-906,-487,-822,-488,-799,-500,-806,-530,-792,-549,-785,-591,-795,-646,-779,-655,-788,-750,-767,-821,-751,-829,-740,-879,-727,-894,-720,-932,-739,-973,-711,-1002,-707,-1041,-687,-1075,-689,-1101,-729,-1124,-749,-1156,-669,-1110,-608,-1119,-540,-1168,-491,-1175,-469,-1190,-432,-1248,-376,-1268,-341,-1224,-311,-1221,-292,-1197,-248,-1114,-185,-1042,-185,-1022,-159,-972,-132,-963,-49,-1019,-35,-1061,-62,-1093,-48,-1120,-58,-1162,-94,-1220,-79,-1250,-46,-1271,-19,-1316,24,-1335,35,-1350,24,-1471,13,-1494,70,-1544,120,-1558,159,-1554,164,-1661,192,-1703,215,-1705,227,-1735,262,-1736,308,-1718,338,-1730,376,-1632,404,-1637,455,-1672,487,-1641,515,-1656,525,-1650,538,-1582,570,-1605,621,-1598,662,-1611,695,-1658,729,-1661,771,-1684,805,-1680,829,-1664,840,-1622,909,-1609,937,-1587,941,-1563,902,-1490,935,-1419,921,-1304,906,-1253,859,-1232,910,-1222,917,-1202,906,-1166,924,-1121,1030,-1119,1072,-1083,1083,-1001,1071,-949,1022,-911,1006,-867,1023,-845,1069,-844,1112,-827,1124,-805,1129,-741,1121,-710,1136,-693,1133,-660,1098,-604,1136,-553,1083,-518,1055,-437,997,-431,998,-376,983,-318,1011,-287,985,-170,1051,-168,1061,-153,1092,-157,1167,-217,1269,-263,1405,-264,1559,-380,1624,-387,1640,-372,1643,-332,1672,-269,1696,-182,1693,-88,1711,-7,1669,-15,1626,-1,1531,3,1447,123,1444,176,1410,217,1395,256,1378,259,1358,360,1337,366,1329,406,1337,436,1392,460,1414,446,1469,475,1481,462,1515,502,1482,622,1413,666,1395,703,1392,754,1364,755,1356,790,1262,782,1262,854,1241,862,1194,848,1170,888,1128,921,1120,962,1076,929,1028,919,1003,951,956,960,939,934,923,984,871,1071,867,1112,846,1113,816,1155,731,1143,739,1173,722,1220,713,1277,691,1274,669,1291,599,1278,537,1283,506,1269,496,1240,450,1190,403,1177,399,1151,424,1102,402,972,381,932,391,903,355,888,354,907,320,963,270,989,186,998,132,911,117,866,58,872,62,922,-66,1e3,-140,1084,-224,1106,-230,1160,-306,1184,-330,1178,-368,1185,-398,1202,-429,1198,-454,1213,-463,1165,-484,1137,-527,1109,-524,1080,-541,1057,-607,1122,-634,1169,-660,1168,-693,1195,-711,1233,-756,1235]],[[-3297,1146,-3357,1080,-3350,1016,-3435,1184,-3506,1151,-3507,1048,-3476,1041,-3503,1e3,-3428,974,-3490,982,-3504,902,-3223,954,-3316,899,-3335,755,-3415,882,-3483,812,-3389,652,-3357,689,-3399,720,-3296,682,-3357,639,-3212,582,-3161,636,-3201,574,-3084,545,-2817,746,-2958,676,-2981,827,-3066,849,-3186,1032,-3135,1276,-3348,1277,-3318,1191,-3372,1159,-3350,1118,-3297,1146],[-2780,1273,-2909,1216,-3138,1265,-3186,1032,-3066,849,-2981,827,-2958,676,-2702,795,-2677,875,-2585,929,-2624,1074,-2535,1135,-2540,1178,-2605,1179,-2590,1239,-2780,1273],[-2845,1695,-2404,1819,-2904,2239,-3580,2194,-3580,2113,-3339,2106,-3225,1896,-3357,1752,-3358,1431,-3529,1397,-3534,1243,-3374,1309,-3085,1271,-3019,1220,-2688,1274,-2590,1239,-2605,1179,-2520,1178,-2524,1333,-2845,1695],[-2114,1525,-2376,1819,-2845,1695,-2513,1306,-2535,1135,-2624,1074,-2585,929,-2677,875,-2684,810,-2490,840,-2464,726,-2359,829,-2221,823,-2162,884,-1870,813,-1856,1006,-1953,1133,-1939,1287,-2087,1359,-2114,1525],[-2490,840,-2702,795,-2626,662,-2547,648,-2629,584,-2629,482,-2708,337,-2656,238,-2028,232,-2035,327,-2162,343,-2194,400,-2193,554,-2185,648,-2079,680,-1974,834,-2162,884,-2221,823,-2359,829,-2464,726,-2490,840],[-2028,232,-2656,238,-2712,154,-2625,43,-2496,24,-2454,-84,-2565,-154,-2531,-209,-2569,-315,-2716,-358,-2694,-434,-2443,-363,-2339,-522,-2175,-537,-2103,-384,-1966,-478,-1734,-406,-1829,-319,-1915,-139,-1973,-130,-2028,232],[-2702,795,-3084,545,-3081,444,-3181,473,-3207,530,-3405,535,-3451,65,-3399,63,-3386,-96,-3499,-103,-3502,-159,-3155,-275,-2558,-300,-2531,-209,-2565,-154,-2454,-84,-2496,24,-2625,43,-2712,154,-2656,238,-2708,337,-2629,482,-2629,584,-2549,665,-2626,662,-2702,795],[-3155,-275,-3502,-159,-3686,-475,-3508,-533,-3334,-671,-3237,-642,-3117,-899,-3024,-929,-2991,-1029,-2743,-942,-2524,-750,-2521,-640,-2455,-664,-2339,-522,-2443,-363,-2710,-405,-2716,-358,-2558,-300,-3155,-275],[388,2795,170,2880,94,2833,5,2873,-50,2816,-180,2868,-227,2689,-255,2698,-177,2532,-204,2462,-166,2367,-64,2423,92,2292,168,2289,254,2147,384,2223,367,2309,441,2483,374,2612,388,2795],[277,3560,-17,3457,-173,3505,-285,3388,-353,3210,-522,3152,-553,2955,-504,2812,-448,2775,-504,2686,-227,2689,-180,2868,-54,2894,-27,3e3,28,2971,97,3126,175,3079,347,3138,464,3262,412,3403,277,3560],[477,2881,477,3e3,415,2996,396,3075,445,3105,412,3202,175,3079,97,3126,28,2971,-27,3e3,-30,2918,-110,2848,-50,2816,5,2873,94,2833,170,2880,388,2795,470,2826,431,2888,477,2881],[586,3465,434,3416,464,3262,412,3202,445,3105,396,3075,415,2996,477,3e3,477,2881,431,2888,470,2826,388,2795,376,2733,374,2612,441,2483,597,2547,634,2760,789,2794,888,2751,871,2865,702,2955,659,3040,759,3100,844,3047,813,3281,703,3317,586,3465],[1110,1510,994,1502,830,1643,645,1624,474,1563,501,1459,456,1436,458,1311,507,1267,710,1276,728,1139,865,1109,939,928,1119,959,1193,845,1260,852,1259,779,1542,843,1650,818,1474,1109,1134,1251,1148,1396,1110,1510],[1798,1026,1807,1328,1658,1460,1627,1549,1270,1421,1130,1441,1134,1251,1474,1109,1658,795,1687,796,1692,938,1798,1026],[1306,2227,1292,2279,1120,2349,856,2154,778,2174,714,2079,335,1919,430,1706,419,1600,474,1563,830,1643,994,1502,1110,1510,1167,1421,1627,1549,1575,1693,1648,1775,1516,1835,1414,2038,1271,2070,1252,2151,1306,2227],[522,-1649,455,-1669,375,-1629,336,-1727,228,-1732,260,-1812,108,-2172,108,-2417,241,-2482,620,-2410,907,-2571,1066,-2602,1109,-2539,1219,-2518,1196,-2423,1322,-2432,1384,-2329,1346,-2251,1223,-2251,1181,-2149,1199,-2025,1079,-1917,1051,-1816,829,-1740,805,-1677,663,-1608,537,-1576,522,-1649],[-664,1882,-733,2057,-819,2075,-873,1884,-954,1873,-994,1559,-1057,1519,-1049,1470,-893,1470,-790,1195,-712,1230,-541,1052,-454,1209,-369,1182,-371,1362,-535,1461,-552,1528,-549,1600,-430,1700,-431,1867,-664,1882],[-379,1943,-450,1817,-430,1700,-549,1600,-552,1528,-535,1461,-371,1362,-369,1182,-231,1157,-257,1321,-229,1397,-143,1443,-72,1672,-214,1912,-211,2029,-379,1943],[-1650,695,-2186,627,-2162,343,-1982,300,-1930,346,-1719,252,-1756,424,-1479,432,-1563,541,-1496,602,-1536,644,-1650,695],[-1547,781,-1386,752,-1382,847,-1473,962,-1772,881,-1816,806,-1963,813,-2186,627,-1650,695,-1496,602,-1475,627,-1547,781],[-1426,203,-1479,432,-1700,435,-1756,424,-1764,355,-1719,252,-1930,346,-2022,300,-1976,-101,-1927,-37,-1751,14,-1727,102,-1653,21,-1482,48,-1426,203],[-1049,1470,-998,1587,-1168,1585,-1269,1471,-1344,1200,-1339,973,-1448,950,-1382,847,-1386,752,-1275,782,-1267,703,-1075,554,-895,916,-915,986,-847,1025,-790,1195,-893,1470,-1049,1470],[896,-3621,613,-3610,514,-3750,497,-3872,183,-3990,158,-4120,197,-4145,177,-4247,332,-4420,347,-4559,435,-4582,559,-4843,898,-4734,903,-4607,961,-4555,936,-4425,1042,-4374,1156,-4130,1383,-4061,1410,-3917,1463,-3893,1386,-3674,1223,-3651,1052,-3495,896,-3621],[-1267,3098,-1430,2944,-1433,2813,-1555,2774,-1492,2679,-1306,2640,-1312,2340,-1350,2286,-1308,2244,-1370,2157,-1318,2013,-1105,2037,-954,1873,-873,1884,-819,2075,-895,2171,-911,2273,-1024,2387,-1022,2488,-903,2521,-723,2480,-658,2551,-660,2658,-526,2641,-448,2775,-504,2812,-553,2955,-672,2814,-809,2786,-875,2919,-974,2879,-1048,3e3,-1164,3006,-1267,3098],[-3584,2783,-3707,2943,-3715,3030,-3686,2984,-3593,3009,-3526,3118,-3313,3168,-3283,3192,-3315,3269,-3257,3293,-3244,3423,-2996,3552,-3024,3711,-2964,3711,-3027,3758,-2992,3829,-3041,3922,-3085,3852,-3030,3710,-3186,3630,-3251,3429,-3273,3504,-3356,3467,-3448,3531,-3341,3618,-3317,3749,-3460,3706,-3429,3628,-3546,3678,-3575,3601,-3651,3601,-3781,3904,-3865,3785,-3951,3766,-3996,3833,-3911,3656,-3971,3513,-3934,3457,-3737,3417,-3794,3357,-3770,3206,-3818,3089,-3897,2942,-4016,2840,-3869,2921,-3837,2896,-3793,2969,-3646,2820,-3676,2763,-3336,2552,-3032,2478,-3313,2580,-3627,2795,-3584,2783],[-1534,2742,-1615,2727,-1920,2837,-2409,2636,-2221,2390,-2150,2445,-2117,2343,-2032,2266,-1886,2253,-1819,2304,-1748,2241,-1719,2107,-1627,2126,-1468,2019,-1318,2013,-1370,2157,-1308,2244,-1350,2286,-1312,2340,-1306,2640,-1492,2679,-1534,2742],[-1205,-298,-1696,-731,-1907,-857,-1919,-941,-1739,-918,-1702,-1081,-1517,-1156,-1580,-1271,-1506,-1323,-1487,-1410,-1392,-1474,-1382,-1533,-1193,-1633,-1363,-2032,-1313,-2070,-1178,-2117,-963,-2011,-910,-1930,-776,-2036,-787,-2133,-710,-2245,-549,-2268,-503,-2224,-529,-2119,-601,-2056,-574,-1942,-614,-1872,-577,-1808,-671,-1579,-664,-1494,-694,-1436,-734,-1448,-724,-1390,-443,-1396,-401,-1552,-314,-1639,-219,-1637,26,-1472,38,-1348,-91,-1220,-32,-1062,-132,-959,-377,-1265,-607,-1116,-748,-1153,-685,-1074,-786,-749,-796,-498,-952,-510,-997,-376,-1205,-298],[-1702,-1081,-1779,-918,-1905,-965,-1907,-857,-1958,-873,-2199,-1043,-2200,-1209,-2163,-1271,-2117,-1262,-2111,-1322,-1965,-1346,-1876,-1485,-1843,-1712,-1910,-1750,-1914,-1823,-1749,-1989,-1694,-2133,-1669,-2062,-1554,-1981,-1474,-2040,-1363,-2032,-1193,-1633,-1382,-1533,-1392,-1474,-1487,-1410,-1506,-1323,-1580,-1271,-1517,-1156,-1702,-1081],[-2163,-1271,-2200,-1209,-2199,-1043,-2795,-1442,-2852,-1600,-2768,-1721,-2637,-1600,-2567,-1688,-2297,-1775,-1963,-1794,-1843,-1712,-1876,-1485,-1944,-1366,-2163,-1271],[44,1552,-15,1521,-66,1602,-143,1443,-229,1397,-257,1321,-226,1104,60,919,55,869,119,863,186,995,319,960,352,883,395,901,405,1175,507,1267,458,1311,456,1436,163,1474,44,1552],[1572,-546,1574,-505,1509,-481,1596,-399,1406,-261,1270,-260,1093,-154,981,-167,995,-434,1054,-440,1133,-555,1095,-604,1130,-661,1121,-804,1002,-867,1068,-950,1077,-1093,1383,-1096,1408,-977,1355,-840,1418,-618,1572,-546],[1596,-399,1509,-481,1574,-505,1572,-546,1418,-618,1355,-840,1408,-977,1383,-1096,1070,-1081,922,-1118,908,-1220,848,-1231,905,-1255,934,-1392,899,-1489,939,-1565,838,-1619,798,-1716,1051,-1816,1079,-1917,1199,-2025,1181,-2149,1223,-2251,1346,-2251,1384,-2329,1553,-2308,1716,-2439,1901,-2400,1966,-2438,2072,-2315,2177,-2411,2382,-2480,2442,-2613,2508,-2542,2677,-2567,2901,-2467,3036,-2309,3012,-2270,3112,-2140,3116,-2049,3227,-1983,3209,-1763,3279,-1652,3363,-1642,3343,-1563,3437,-1439,3365,-1145,3153,-808,3083,-461,2807,77,2800,318,2641,420,2603,261,2194,0,2157,-141,2047,-218,2028,-321,1848,-512,1708,-518,1596,-399],[1003,4456,952,4530,863,4553,896,4592,849,4643,716,4655,580,4567,491,4647,376,4493,336,4239,46,4107,115,4061,175,3914,324,3825,495,3871,631,3836,694,3934,676,4006,725,4029,718,4182,794,4258,917,4280,1003,4456],[-2725,2497,-2816,2388,-2636,2321,-2688,2266,-2663,2177,-2532,2150,-2557,2113,-2297,1770,-2185,1802,-2265,1731,-2114,1525,-2087,1359,-1939,1287,-1953,1133,-1856,1006,-1870,813,-1641,927,-1339,973,-1344,1200,-1269,1471,-1168,1585,-998,1587,-954,1873,-1105,2037,-1434,2007,-1627,2126,-1719,2107,-1773,2273,-2032,2266,-2117,2343,-2150,2445,-2221,2390,-2409,2636,-2725,2497],[-366,2278,-397,2494,-453,2470,-533,2530,-505,2621,-612,2658,-660,2658,-658,2551,-723,2480,-903,2521,-1022,2488,-1035,2429,-911,2273,-847,2101,-733,2057,-664,1882,-441,1878,-434,1841,-379,1943,-246,2036,-286,2227,-366,2278],[-177,2532,-255,2698,-525,2662,-533,2530,-453,2470,-397,2494,-366,2278,-286,2227,-246,2036,-211,2029,-214,1912,-37,1536,84,1558,163,1474,501,1459,168,2289,92,2292,-64,2423,-166,2367,-204,2462,-177,2532],[1687,796,1542,843,1355,787,1513,504,1327,406,1529,0,1709,-9,1638,-371,1577,-377,1708,-518,1848,-512,2028,-321,2047,-218,2157,-141,2194,0,2552,207,2628,350,2335,433,2371,615,2262,746,2185,778,1993,696,1759,719,1641,663,1641,757,1687,796],[1787,5083,1175,5036,1058,4746,1048,4664,1155,4608,1157,4478,1232,4398,1265,4171,1401,4165,1507,4045,1509,3921,1433,3848,1481,3752,1411,3589,1468,3520,1406,3378,1493,3236,1635,3182,1609,3058,1652,2886,1593,2808,1591,2723,1402,2652,1300,2449,1346,2433,1341,2316,1781,2196,1867,2402,1928,2377,2045,2172,2002,2113,2197,2057,2217,2126,2269,2102,2429,2246,2590,2217,2562,2362,2588,2509,2537,2614,2576,2963,2523,3e3,2561,3057,2662,3034,2756,3095,2908,2997,3080,3047,3078,3248,3012,3351,3041,3410,3019,3607,3110,3740,3243,3824,3359,3786,3428,3879,3375,3985,3454,3968,3465,4021,3652,4048,3719,4013,3729,4328,3884,4410,3805,4650,3731,4724,3842,4798,3806,4867,3834,4943,3763,5016,3638,5007,3510,4849,3417,4927,3251,4859,3199,4938,2973,4724,2831,4880,2736,4801,2616,4584,2511,4566,2462,4337,2418,4319,2298,4437,2329,4517,2300,4688,1930,4827,1930,4891,1787,5083],[1427,3624,872,3647,695,3495,673,3342,813,3281,836,3201,806,3157,849,3111,844,3047,759,3100,659,3040,702,2955,871,2865,898,2621,971,2568,950,2487,1067,2451,1188,2483,1200,2550,1300,2449,1402,2652,1591,2723,1593,2808,1652,2886,1609,3058,1635,3182,1493,3236,1406,3378,1468,3520,1427,3624],[619,2726,597,2547,447,2497,367,2309,384,2223,237,2123,335,1919,714,2079,778,2174,856,2154,1120,2349,1292,2279,1341,2316,1346,2433,1200,2550,1188,2483,1067,2451,950,2487,971,2568,918,2574,910,2704,789,2794,619,2726],[-2206,-1777,-2567,-1688,-2637,-1600,-2768,-1721,-2689,-1974,-2760,-2109,-2800,-2491,-2895,-2721,-2791,-3175,-2920,-3277,-2741,-3341,-2630,-3590,-2707,-3652,-2803,-3608,-2722,-3710,-2805,-3752,-2806,-3815,-2763,-3910,-2774,-4009,-2713,-4083,-2862,-4144,-2809,-4381,-2822,-4559,-2673,-4575,-2539,-4765,-2493,-4780,-2389,-4661,-2315,-4703,-2229,-4678,-2100,-4847,-2009,-4884,-1930,-4817,-1891,-4878,-1835,-4834,-1702,-4971,-1670,-4962,-1691,-4914,-1638,-4726,-1555,-4705,-1495,-4578,-1353,-4659,-1322,-4839,-1253,-4907,-1193,-4909,-1043,-4730,-870,-4685,-835,-4730,-873,-4919,-835,-5044,-466,-4847,-331,-4917,-180,-5088,19,-5088,223,-4965,188,-4785,56,-4753,-96,-4541,-111,-4453,-226,-4366,-265,-4164,-357,-4151,-311,-4079,-382,-3937,-386,-3574,-480,-3379,-473,-3283,-672,-3286,-694,-3148,-774,-3105,-704,-3013,-690,-2899,-746,-2854,-760,-2730,-622,-2724,-554,-2665,-458,-2686,-500,-2608,-474,-2544,-541,-2360,-532,-2259,-710,-2245,-787,-2133,-776,-2036,-910,-1930,-963,-2011,-1178,-2117,-1554,-1981,-1669,-2062,-1694,-2133,-1749,-1989,-1914,-1823,-1913,-1768,-2206,-1777],[-2991,-1029,-3024,-929,-3117,-899,-3237,-642,-3334,-671,-3508,-533,-3765,-466,-3743,-546,-3848,-714,-3889,-911,-3992,-1019,-4071,-1199,-4015,-1347,-4114,-1423,-4086,-1755,-4163,-1862,-4081,-2258,-4198,-2464,-4020,-2516,-3840,-2486,-3697,-2325,-3514,-2361,-3360,-2308,-3100,-2591,-2852,-2659,-2760,-2109,-2689,-1974,-2740,-1778,-2852,-1600,-2839,-1500,-2399,-1158,-1696,-731,-1634,-655,-1696,-619,-1670,-486,-1734,-406,-1966,-478,-2103,-384,-2175,-537,-2339,-522,-2455,-664,-2521,-640,-2524,-750,-2743,-942,-2991,-1029],[-2186,4331,-2286,4394,-2313,4509,-2391,4584,-2504,4595,-2518,4683,-2628,4727,-2683,4807,-2756,4773,-2698,4722,-2795,4518,-2705,4387,-2609,4358,-2701,4277,-2655,4190,-2825,4321,-3008,4334,-2908,4250,-2975,4049,-2906,4073,-2860,3951,-3001,3993,-2912,3873,-2815,3892,-2632,3795,-2570,3674,-2634,3671,-2663,3746,-2744,3750,-2795,3832,-2858,3737,-2860,3643,-2760,3568,-2874,3421,-2953,3444,-3019,3285,-2826,3354,-2767,3314,-2735,3208,-2778,3192,-2765,3155,-2727,3194,-2678,3133,-2326,3188,-2260,3271,-2201,3217,-2057,3218,-1891,3310,-1875,3409,-1839,3448,-1798,3463,-1869,3394,-1871,3319,-1772,3337,-1765,3082,-1712,3042,-1596,3088,-1673,2966,-1637,2795,-1548,2799,-1278,3098,-1434,3254,-1468,3420,-1422,3501,-1332,3473,-1236,3539,-1175,3672,-1086,3725,-1119,3815,-1007,3898,-893,3863,-618,3944,-609,4060,-643,4097,-606,4181,-658,4208,-663,4274,-614,4334,-564,4262,-481,4260,-525,4456,-425,4461,-388,4378,-278,4467,-97,4460,-25,4610,65,4630,106,4698,51,4848,78,5015,15,5109,45,5272,-187,5234,-438,5374,-555,5296,-663,5319,-751,5232,-938,5312,-1263,5874,-1705,5916,-1726,5763,-1774,5726,-2110,5725,-2166,5646,-2134,5505,-1941,5341,-2005,5352,-2019,5294,-1941,4908,-2043,4821,-2036,4759,-1889,4581,-1832,4550,-1722,4617,-1666,4509,-1544,4462,-1610,4447,-1682,4345,-1763,4390,-1838,4354,-1699,4246,-1748,4128,-1717,4055,-1703,3953,-1719,4036,-1872,4222,-2126,4197,-2186,4331],[-51,3877,158,3974,46,4107,336,4239,403,4540,81,4677,-25,4610,-97,4460,-278,4467,-388,4378,-425,4461,-525,4456,-481,4260,-564,4262,-614,4334,-663,4274,-658,4208,-606,4181,-643,4097,-609,4060,-618,3944,-893,3863,-1007,3898,-1119,3815,-1086,3725,-1175,3672,-1236,3539,-1332,3473,-1422,3501,-1468,3420,-1445,3289,-1313,3093,-1164,3006,-1048,3e3,-974,2879,-917,2936,-799,2828,-809,2786,-672,2814,-541,2978,-522,3152,-353,3210,-285,3388,-173,3505,-17,3457,160,3520,119,3607,-91,3691,-51,3877],[555,3797,533,3870,324,3825,175,3914,158,3974,-51,3877,-91,3691,119,3607,160,3520,288,3553,465,3311,434,3416,486,3461,586,3465,677,3384,695,3495,756,3542,685,3584,713,3677,657,3695,621,3591,588,3623,564,3739,520,3725,555,3797],[1232,4398,1009,4474,917,4280,737,4213,662,3854,533,3870,555,3797,520,3725,585,3694,555,3665,621,3591,657,3695,713,3677,685,3584,735,3537,872,3647,1427,3624,1481,3752,1433,3848,1509,3921,1507,4045,1401,4165,1265,4171,1232,4398],[1781,2196,1341,2316,1252,2151,1271,2070,1438,2014,1516,1835,1648,1775,1578,1660,1658,1460,1807,1328,1798,1026,1692,938,1641,663,1759,719,1993,696,2185,778,2371,615,2335,433,2529,407,2589,349,2670,420,2996,116,3199,110,3323,191,3475,473,3448,611,3520,785,3491,944,3338,977,3378,1113,3467,1135,3526,1290,3626,1372,3605,1435,3705,1523,3774,1726,3811,1766,3996,1750,4020,1817,4027,2043,3666,2411,3507,2510,3406,2490,3299,2543,3305,2634,3219,2702,3242,2779,3092,2851,3170,2978,3080,3047,2908,2997,2741,3095,2662,3034,2561,3057,2523,3e3,2576,2963,2537,2614,2588,2509,2562,2362,2590,2217,2429,2246,2269,2102,2217,2126,2197,2057,2107,2066,2002,2113,2045,2172,2003,2268,1867,2402,1781,2196],[108,-2417,208,-1875,260,-1812,166,-1660,162,-1550,15,-1493,-219,-1637,-314,-1639,-401,-1552,-443,-1396,-724,-1390,-734,-1448,-694,-1436,-664,-1494,-671,-1579,-577,-1808,-614,-1872,-574,-1942,-601,-2056,-521,-2137,-541,-2360,-458,-2686,-554,-2665,-622,-2724,-760,-2730,-746,-2854,-690,-2899,-704,-3013,-774,-3105,-694,-3148,-672,-3286,-473,-3283,-480,-3379,-386,-3574,-382,-3937,-311,-4079,-357,-4151,-265,-4164,-226,-4366,-174,-4407,174,-4264,183,-3990,497,-3872,514,-3750,613,-3610,864,-3631,997,-3559,1102,-3389,1165,-3143,1123,-2785,1002,-2594,620,-2410,537,-2397,398,-2472,182,-2455,108,-2417],[1716,-2439,1553,-2308,1384,-2329,1322,-2432,1196,-2423,1219,-2518,1010,-2605,1123,-2785,1166,-2965,1165,-3143,1052,-3495,1223,-3651,1386,-3674,1463,-3893,1410,-3917,1383,-4061,1156,-4130,1042,-4374,936,-4425,961,-4555,903,-4607,886,-4877,925,-4930,1073,-4932,1150,-4823,1385,-5002,1332,-5112,1371,-5224,1285,-5375,1302,-5471,1098,-5494,1130,-5538,1080,-5616,1123,-5724,1237,-5732,1362,-5866,1402,-5691,1632,-5788,1736,-5766,1733,-5875,1786,-5966,1718,-6074,1716,-6316,1603,-6400,1653,-6732,1621,-6929,1672,-7100,1770,-7147,1731,-6975,1768,-6831,2048,-6578,2060,-6681,2164,-6693,2334,-6858,2442,-7056,2586,-7081,2701,-7009,2625,-6923,2625,-6741,2523,-6574,2532,-6443,2588,-6420,2614,-6328,2801,-6375,2924,-6107,3067,-6047,3084,-6178,3306,-6239,3428,-6358,3650,-6304,3727,-6191,3890,-6330,3982,-6251,4035,-5933,4023,-5616,3917,-5458,3840,-5421,3860,-5356,3735,-5026,3488,-4855,3410,-4623,3482,-4424,3230,-4181,3136,-4242,3011,-4228,2947,-3649,2844,-3564,2704,-3595,2663,-3654,2613,-3558,2564,-3429,2616,-3367,2509,-3170,2550,-2891,2382,-2480,2177,-2411,2072,-2315,1966,-2438,1901,-2400,1716,-2439]]];var zg=new Dt("#ffb04d"),Vg=(()=>{let i;return()=>i||(i=(()=>{let t=new DataView(Ia(yh).buffer),e=Sh.map((f,c)=>{let m=c*100,g=w=>Array.from({length:24},(p,d)=>t.getUint16(m+w+d*2,!0));return{n:/역$/.test(f)?f:f.split("/")[0]+"\uC5ED",x:t.getInt16(m,!0)/1e3,z:t.getInt16(m+2,!0)/1e3,on:g(4),off:g(52),next:{}}});e.forEach(f=>{f.sum=[...f.on,...f.off].reduce((c,m)=>c+m,0)}),gs.forEach(([f,c,m])=>{var g,w;((g=e[c].next)[f]||(g[f]=[])).push(m),((w=e[m].next)[f]||(w[f]=[])).push(c)});let n=e.map(f=>[...f.on,...f.off].map(c=>c/(f.sum||1))),s=e.map(f=>f.sum>3e3),r=f=>f.slice(31,34).reduce((c,m)=>c+m,0)-f.slice(7,10).reduce((c,m)=>c+m,0),o=n.map((f,c)=>c).filter(f=>s[f]).sort((f,c)=>r(n[f])-r(n[c])),a=[.05,.5,.95].map(f=>n[o[o.length*f|0]].slice()),A=[],l=(f,c)=>{let m=0;for(let g=0;g<48;g++)m+=(f[g]-c[g])**2;return m};for(let f=0;f<40;f++)A=n.map(c=>{let m=a.map(g=>l(c,g));return m.indexOf(Math.min(...m))}),a=a.map((c,m)=>{let g=n.filter((w,p)=>A[p]===m&&s[p]);return g.length?c.map((w,p)=>g.reduce((d,S)=>d+S[p],0)/g.length):c});let h=[0,1,2].sort((f,c)=>r(a[f])-r(a[c]));return e.forEach((f,c)=>{f.kind=h.indexOf(A[c])}),e})())})(),Bh=[["\uC544\uCE68\uC5D0 \uB5A0\uB098\uB294 \uB3D9\uB124",xe],["\uD558\uB8E8 \uC885\uC77C \uC624\uAC00\uB294 \uB3D9\uB124",zg],["\uC544\uCE68\uC5D0 \uBAA8\uC774\uB294 \uB3D9\uB124",Ee]],bh=i=>{let t=Math.floor(i),e=Math.floor(i%1*6)*10;return`${t%24<12?"\uC624\uC804":"\uC624\uD6C4"} ${t%12||12}:${String(e).padStart(2,"0")}`},Th=i=>{let t=kn(i?30:36),e=Vg(),n=e.length;t.bloom=i?[.4,.4,.3]:[.26,.45,.5],t.dot=.8;let s=new Je;t.scene.add(s);let r=new Ze(9e3);Ch.forEach((nt,xt)=>nt.forEach(lt=>{for(let Bt=0;Bt+3<lt.length;Bt+=2)for(let ce of[Bt,Bt+2])r.put(lt[ce]/1e3,0,lt[ce+1]/1e3,xe,[.2,.62,.1][xt])})),r.done();let o=new Ze(gs.length*2);gs.forEach(([,nt,xt])=>{for(let lt of[e[nt],e[xt]])o.put(lt.x,.004,lt.z,xe,.5)}),o.done();let a=new bi(1,1,1,8,1,!0);a.translate(0,.5,0);let A=new Os(1,8);A.rotateX(-Math.PI/2),A.translate(0,1,0);let l=nt=>new ge({side:cn,vertexShader:"varying float y; varying vec3 c; void main(){ y = position.y; c = instanceColor; gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position,1.); }",fragmentShader:`varying float y; varying vec3 c; void main(){ gl_FragColor = vec4(${nt?"c * 1.25":"mix(vec3(.012,.016,.045), c * .82, .12 + .88 * pow(y, 1.6))"}, 1.);
#include <colorspace_fragment>
}`}),h=new wn(a,l(!1),n),f=new wn(A,l(!0),n),c=new ri(new Float32Array(n*3),3);h.instanceColor=f.instanceColor=c,h.frustumCulled=f.frustumCulled=!1,f.instanceMatrix=h.instanceMatrix;let m=i?380:1500,g=Array.from({length:m},()=>{let nt=gs[Math.random()*gs.length|0];return{l:nt[0],a:nt[1],b:nt[2],t:Math.random(),q:Math.random()}}),w=new rn(m*3+1400),p=new Ze(400);s.add(r.o,o.o,h,f,w.o,p.o),t.mats=[w.o.material];let d=i?.5:.46,S=new Float32Array(n),R=new Float32Array(n),b=new le,y=new Dt,x=ne(),u=7,v=0,T=0,C=0,F=-.25,L=.62,E=!1,I=null,Q=[],D=0,G=0,V=1,H=1,K=[],Y=ne(0,0,0),j=ne(0,0,0),q=(nt,xt)=>{let lt=Math.floor(xt)%24,Bt=xt%1;return nt[lt]*(1-Bt)+nt[(lt+1)%24]*Bt};t.step=(nt,xt)=>{if(D+=nt,v){let ot=((v-u)%24+24)%24;ot<.05||ot>23.9?(u=v,v=0,G=5):u+=Math.min(ot,Math.max(nt*1.2,ot*on(nt,3)))}else G>0?G-=nt:C<.5&&(u+=nt*(i?.8:.42));u>=24.8&&(u=5),u<5&&!v&&(u=5);let lt=u%24;C+=Be(T-C,-nt/1.2,nt/1.2);let Bt=C*C*(3-2*C);H+=((I?.1:1)-H)*(xt?1:on(nt,5));let ce=0;e.forEach((ot,Mt)=>{let rt=q(ot.on,lt),vt=q(ot.off,lt),Qt=rt+vt;ce+=Qt,S[Mt]+=(Qt/9e3*(1-Bt)+ot.sum/105e3*Bt-S[Mt])*(xt?1:on(nt,6)),R[Mt]=Be(.5+(vt-rt)/(Qt+60)*1.15,0,1);let ut=(.011+Math.min(.017,S[Mt]*.011))*(i?1.5:1)*(ot===I?1.25:1),Wt=ot===I?.16:Math.max(.004,S[Mt]*d*H);b.makeScale(ut,Wt,ut).setPosition(ot.x,0,ot.z),h.setMatrixAt(Mt,b),y.copy(xe).lerp(Ee,R[Mt]**1.4).lerp(Bh[ot.kind][1],Bt);let Gt=(.42+Math.min(.58,S[Mt]*.75))*(I&&ot!==I?.45:1);c.setXYZ(Mt,y.r*Gt,y.g*Gt,y.b*Gt)}),h.instanceMatrix.needsUpdate=!0,c.needsUpdate=!0;for(let ot of g){let Mt=e[ot.a],rt=e[ot.b],vt=Math.hypot(Mt.x-rt.x,Mt.z-rt.z)||.01;if(ot.t+=nt*.34/vt,ot.t>=1){let ut=(rt.next[ot.l]||[]).filter(Gt=>Gt!==ot.a),Wt=ut.length?ut[Math.random()*ut.length|0]:ot.a;ot.a=ot.b,ot.b=Wt,ot.t=0;continue}let Qt=Be((q(Mt.on,lt)+q(Mt.off,lt)+q(rt.on,lt)+q(rt.off,lt))/9e3,.06,1);if(!(ot.q>Qt+.08))for(let ut=0;ut<3;ut++){let Wt=ot.t-ut*.022/vt;if(Wt<0)break;w.put(Mt.x+(rt.x-Mt.x)*Wt,.008,Mt.z+(rt.z-Mt.z)*Wt,[4.2,3,2][ut],ut?xe:Ee,[.85,.7,.35][ut]*(1-Bt*.6))}}if(!i&&Bt<.5)for(let ot=0;ot<nt*260;ot++){let Mt=e[Math.random()*Math.random()*n|0],rt=e.indexOf(Mt);if(Math.random()*1.2<S[rt]){let vt=Math.random()<R[rt];Q.push({s:Mt,i:rt,out:vt,x:Zt(.03,-.03),z:Zt(.03,-.03),t:0})}}if(Q=Q.filter(ot=>{if(ot.t+=nt*.9,ot.t>1)return!1;let Mt=ot.s===I?.16:S[ot.i]*d*H,rt=ot.out?Mt+ot.t*.3:Mt+(1-ot.t)*.3;return w.put(ot.s.x+ot.x,rt,ot.s.z+ot.z,3,ot.out?Ee:xe,Math.sin(ot.t*Math.PI)*.9),!0}),w.done(),I)for(let ot=0;ot<20;ot++){let Mt=(5+ot)%24,rt=ot/20*6.283-1.57,vt=I.on[Mt],Qt=I.off[Mt],ut=Math.floor(lt)===Mt;[[vt,xe,-.06],[Qt,Ee,.06]].forEach(([Wt,Gt,_t])=>{let Xt=I.x+Math.cos(rt+_t)*.2,jt=I.z+Math.sin(rt+_t)*.2;for(let U=-1;U<2;U++)p.put(Xt+U*.003,0,jt,Gt,ut?1:.5),p.put(Xt+U*.003,Wt/Math.max(...I.on,...I.off)*.34+.004,jt,Gt,ut?1:.7)})}p.done(),E||(F+=nt*(i?.12:.035)),I?j.set(I.x,.12,I.z):j.set(0,0,0),Y.lerp(j,xt?1:on(nt,2.4)),V+=((I?.3:1)-V)*(xt?1:on(nt,2.2));let Lt=(i?2.6:4.9)*V*(t.far||1);if(t.cam.position.set(Y.x+Math.sin(F)*Math.cos(L)*Lt,Y.y+Math.sin(L)*Lt,Y.z+Math.cos(F)*Math.cos(L)*Lt),t.cam.lookAt(Y),i)return;let ee=[];if(C>.6)Bh.forEach(([ot],Mt)=>{e.filter(rt=>rt.kind===Mt).slice(0,2).forEach((rt,vt)=>ee.push({v:ne(rt.x,S[e.indexOf(rt)]*d+.05,rt.z),text:vt?rt.n:`${rt.n}, ${ot}`,a:(C-.6)*2.5}))});else if(I){let ot=Math.floor(lt);ee.push({v:ne(I.x,1*.4,I.z),text:`${I.n} ${bh(ot).replace(":00","\uC2DC")}\uB300, \uD0C0\uB294 \uC0AC\uB78C ${I.on[ot].toLocaleString("ko")}\uBA85, \uB0B4\uB9AC\uB294 \uC0AC\uB78C ${I.off[ot].toLocaleString("ko")}\uBA85`,a:1})}else(!K.length||Math.floor(u*2)!==K.k)&&(K=e.map((ot,Mt)=>[Mt,q(ot.on,lt)+q(ot.off,lt)]).sort((ot,Mt)=>Mt[1]-ot[1]).slice(0,14).reduce((ot,[Mt])=>ot.length<6&&ot.every(rt=>Math.hypot(e[Mt].x-e[rt].x,e[Mt].z-e[rt].z)>.32)?[...ot,Mt]:ot,[]),K.k=Math.floor(u*2)),K.forEach(ot=>ee.push({v:ne(e[ot].x,S[ot]*d+.05,e[ot].z),text:e[ot].n,a:.95}));t.labels=ee,t.total=ce},t.view=(nt,xt)=>{t.far=Math.max(1,1.12/(nt/xt))},t.poke=(nt,xt)=>{let lt=null,Bt=.09;e.forEach((ce,Lt)=>{for(let ee of[0,.5,1]){x.set(ce.x,S[Lt]*d*ee,ce.z).project(t.cam);let ot=Math.hypot((x.x-nt)*t.cam.aspect,x.y-xt)-Math.min(.02,S[Lt]*.02);ot<Bt&&(Bt=ot,lt=ce)}}),I=lt===I?null:lt,I&&(T=0)},t.down=()=>{E=!0},t.up=()=>{E=!1},t.drag=(nt,xt)=>{F-=nt*2,L=Be(L+xt*1.3,.16,1.45)};let k=nt=>()=>{T=0,I=null,v=nt,G=0};t.buttons=[["\uC544\uCE68 8\uC2DC",k(8)],["\uC800\uB141 6\uC2DC",k(18)],["\uBC24 11\uC2DC",k(23)],["\uB2EE\uC740 \uB3D9\uB124\uB07C\uB9AC \uB098\uB204\uAE30",()=>{T=T?0:1,I=null}]];let it=nt=>(v===nt||!v&&Math.abs(u-nt)<.3)&&!T;return t.on=nt=>[it(8),it(18),it(23),T>0][nt],t.note=()=>T?`\uC5ED ${n}\uACF3\uC744 \uD558\uB8E8 \uC774\uC6A9 \uBAA8\uC591\uB9CC \uBCF4\uACE0 \uC14B\uC73C\uB85C \uB098\uB234\uC2B5\uB2C8\uB2E4. \uD30C\uB791\uC740 \uC9D1, \uD558\uC591\uC740 \uC77C\uD130\uC5D0 \uAC00\uAE5D\uC2B5\uB2C8\uB2E4`:I?`${I.n}\uC758 \uD558\uB8E8. \uB9C9\uB300\uB294 \uC0C8\uBCBD 5\uC2DC\uBD80\uD130 \uC790\uC815\uAE4C\uC9C0\uC785\uB2C8\uB2E4`:`${bh(u)}, 1\uC2DC\uAC04\uC5D0 ${Math.round((t.total||0)/1e4).toLocaleString("ko")}\uB9CC \uBA85\uC774 \uD0C0\uACE0 \uB0B4\uB9BD\uB2C8\uB2E4`,t.hint="2025\uB144 5\uC6D4 \uD558\uB8E8 \uD3C9\uADE0. \uD30C\uB780 \uAE30\uB465\uC740 \uD0C0\uB294 \uC0AC\uB78C, \uD770 \uAE30\uB465\uC740 \uB0B4\uB9AC\uB294 \uC0AC\uB78C\uC774 \uB9CE\uC740 \uC5ED\uC785\uB2C8\uB2E4.",t};var Rh=new Float64Array(1),Ih=new Int32Array(Rh.buffer);function Ph(i,t=1e-4){t=Math.max(t,Number.EPSILON);let e=i.getIndex(),n=Object.values(i.attributes),s=0;for(let x of n)s+=x.itemSize;let r=n.length>0?n[0].count:0,o=e?e.count:r,a=t*.5,A=Math.pow(10,Math.log10(1/t)),l=a*A,h=new Float64Array(r*s),f=0;for(let x of n){let u=x.itemSize;for(let v=0;v<r;v++)for(let T=0;T<u;T++){let C=Math.trunc(x.getComponent(v,T)*A+l)+0;h[v*s+f+T]=C===C?C:.5}f+=u}let c=1;for(;c<r*2;)c<<=1;let m=c-1,g=new Uint32Array(c).fill(4294967295),w=new Uint32Array(r).fill(4294967295),p=new Uint32Array(r),d=new Uint32Array(o),S=0;for(let x=0;x<o;x++){let u=e?e.getX(x):x,v=w[u];if(v===4294967295){let T=u*s,C=-2128831035;for(let L=0;L<s;L++)Rh[0]=h[T+L],C^=Ih[0]^Ih[1],C=Math.imul(C,2654435761),C^=C>>>16;C=Math.imul(C,2246822507),C^=C>>>13,C=Math.imul(C,3266489909),C^=C>>>16;let F=C&m;for(;;){let L=g[F];if(L===4294967295){p[S]=u,v=S++,g[F]=u;break}let E=L*s,I=!0;for(let Q=0;Q<s;Q++)if(h[E+Q]!==h[T+Q]){I=!1;break}if(I){v=w[L];break}F=F+1&m}w[u]=v}d[x]=v}let R=p.subarray(0,S),b=new Map,y=i.clone();for(let x in i.attributes)y.setAttribute(x,Dh(i.attributes[x],R,b));for(let x in i.morphAttributes)y.morphAttributes[x]=i.morphAttributes[x].map(u=>Dh(u,R,b));return y.setIndex(S>65535?new Ci(d.buffer,1):new Si(d,1)),y}function Uh(i,t=Math.PI/3,e=1e-4){e=Math.max(e,Number.EPSILON);let n=i.index?i.toNonIndexed():i,s=n.attributes.position,r=s.count,o;if(s.isBufferAttribute===!0&&s.itemSize===3&&s.normalized===!1)o=s.array;else{o=new Float64Array(r*3);for(let y=0;y<r;y++)o[3*y+0]=s.getX(y),o[3*y+1]=s.getY(y),o[3*y+2]=s.getZ(y)}let a=Math.cos(t),A=(1+1e-10)/e,l=r/3,h=new Float64Array(l*3);for(let y=0;y<l;y++){let x=9*y,u=o[x+0],v=o[x+1],T=o[x+2],C=o[x+3],F=o[x+4],L=o[x+5],E=o[x+6],I=o[x+7],Q=o[x+8],D=E-C,G=I-F,V=Q-L,H=u-C,K=v-F,Y=T-L,j=G*Y-V*K,q=V*H-D*Y,k=D*K-G*H,it=1/(Math.sqrt(j*j+q*q+k*k)||1);h[3*y+0]=j*it,h[3*y+1]=q*it,h[3*y+2]=k*it}let f=new Int32Array(r),c=new Float64Array(r*3),m=1;for(;m<r*2;)m<<=1;let g=m-1,w=new Int32Array(m),p=0;for(let y=0;y<r;y++){let x=3*y,u=Math.trunc(o[x+0]*A),v=Math.trunc(o[x+1]*A),T=Math.trunc(o[x+2]*A),C=(Math.imul(u,73856093)^Math.imul(v,19349663)^Math.imul(T,83492791))&g;for(;;){let F=w[C];if(F===0){let E=3*p;c[E+0]=u,c[E+1]=v,c[E+2]=T,w[C]=p+1,f[y]=p++;break}let L=3*(F-1);if(c[L+0]===u&&c[L+1]===v&&c[L+2]===T){f[y]=F-1;break}C=C+1&g}}let d=new Int32Array(p+1);for(let y=0;y<r;y++)d[f[y]+1]++;for(let y=0;y<p;y++)d[y+1]+=d[y];let S=new Int32Array(r),R=d.slice(0,p);for(let y=0;y<l;y++){let x=3*y;S[R[f[x+0]]++]=y,S[R[f[x+1]]++]=y,S[R[f[x+2]]++]=y}let b=new Float32Array(r*3);for(let y=0;y<l;y++){let x=3*y,u=h[x+0],v=h[x+1],T=h[x+2];for(let C=0;C<3;C++){let F=x+C,L=f[F],E=0,I=0,Q=0;for(let G=d[L],V=d[L+1];G<V;G++){let H=3*S[G],K=h[H+0],Y=h[H+1],j=h[H+2];u*K+v*Y+T*j>a&&(E+=K,I+=Y,Q+=j)}let D=1/(Math.sqrt(E*E+I*I+Q*Q)||1);b[3*F+0]=E*D,b[3*F+1]=I*D,b[3*F+2]=Q*D}}return n.setAttribute("normal",new Ie(b,3,!1)),n}function Dh(i,t,e=new Map){let n=i.isInterleavedBufferAttribute,s=n?i.data:i,r=n?s.stride:i.itemSize,o=n?e.get(s):void 0;if(o===void 0){let A=new s.array.constructor(t.length*r);for(let l=0;l<t.length;l++)for(let h=0;h<r;h++)A[l*r+h]=s.array[t[l]*r+h];o=n?new s.constructor(A,r,s.meshPerAttribute):new i.constructor(A,i.itemSize,i.normalized,i.meshPerAttribute),o.setUsage(s.usage),n&&e.set(s,o)}let a=n?new i.constructor(o,i.itemSize,i.offset,i.normalized):o;return a.name=i.name,n||(a.gpuType=i.gpuType),a}var[rl,ol]=(()=>{let[i,t]=(document.currentScript?.src||"").split("?");return[i.replace(/[^/]*$/,"robot/"),t?"?"+t:""]})(),Wg=i=>{let t=i&32768?-1:1,e=i>>10&31,n=i&1023;return e?t*2**(e-15)*(1+n/1024):t*n*2**-24},Lh=i=>{let t=new Map;return e=>(t.has(e)||t.set(e,i(e).catch(n=>{throw t.delete(e),n})),t.get(e))},Yg=async i=>{let t=await fetch(rl+i+ol);if(!t.ok)throw Error(i);return t.arrayBuffer()},Jg=Lh(async i=>{let t=await Yg(i+".bin"),e=new DataView(t).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,e))),s=4+e,r={};for(let[g,w]of Object.entries(n.mesh)){let p=new Uint16Array(t,s+w.o,w.n*3),d=new Float32Array(w.n*3);for(let R=0;R<d.length;R++)d[R]=w.lo[R%3]+p[R]/65535*w.sz[R%3];let S=new Ce;S.setAttribute("position",new Ie(d,3)),S.setIndex(new Ie(new Uint16Array(t,s+w.o+w.n*6,w.f*3),1)),r[g]=Ph(Uh(S,.7))}let o=n.net[0],a=new DataView(t,s+n.w),A=0,l=g=>{let w=new Float32Array(g);for(let p=0;p<g;p++,A+=4)w[p]=a.getFloat32(A,!0);return w},h=g=>{let w=new Float32Array(g);for(let p=0;p<g;p++,A+=2)w[p]=Wg(a.getUint16(A,!0));return w},f=l(o),c=l(o),m=n.net.slice(1).map((g,w)=>({w:h(n.net[w]*g),b:h(g),a:new Float32Array(g)}));return{...n,geo:r,clip:{n:n.clip[0],go:n.clip[1],q:new Int16Array(t.slice(s+n.c))},think:g=>{let w=g.map((p,d)=>(p-f[d])*c[d]);return m.forEach(({w:p,b:d,a:S},R)=>{let b=w.length,y=S.length;S.set(d);for(let x=0;x<b;x++){let u=w[x],v=x*y;if(u)for(let T=0;T<y;T++)S[T]+=u*p[v+T]}if(R<3)for(let x=0;x<y;x++)S[x]/=1+Math.exp(-S[x]);w=S}),m}}}),Kg=Lh(async()=>(await import(rl+"mujoco.js"+ol)).default({locateFile:i=>rl+i+ol})),Fh={go1:{name:"\uB85C\uBD07 \uAC1C",top:.3,brain:.56,r:.2,push:2.4,ball:.11,hit:9,max:[1.3,1.4],see:[2.35,1]},g1:{name:"\uC0AC\uB78C \uB85C\uBD07",top:.95,brain:1.02,r:.23,push:.95,ball:.12,hit:7,max:[.9,.9],see:[3.7,1.55]}},Xg=[512,256,128],sl=896,qg=(i,t)=>{let e=new Je,n=a=>new ln({color:a,metalness:.35,roughness:.42}),s=n("#d9deec"),r=n("#2b2f3d"),o=i.bodies.map(()=>{let a=new Je;return e.add(a),a});for(let[a,A,l,h,f]of i.parts){let c=new ve(i.geo[A],f||/thigh|hip_pitch|knee|elbow/.test(A)?r:s);c.position.set(...l),c.quaternion.set(h[1],h[2],h[3],h[0]),c.castShadow=!t,c.receiveShadow=!t,o[a].add(c)}return e.rotation.x=-Math.PI/2,{g:e,bodies:o}},Nh=(i,t)=>{let e=kn(i?30:38);e.bloom=[.24,.45,.78],e.dot=1.2;let n="go1",s=Fh[n],r=null,o=null,a=null,A=!1,l=0,h=!0,f=0,c=0,m=null,g=0,w=new Ln("#ffffff",1.7),p=new Ln("#3b6bff",3.6),d=new Ln("#6f95ff",1.4),S=new Ti("#aab8e8","#141a30",.75);(i||t)&&(w.intensity=3,p.intensity=8,S.intensity=1.6),e.scene.add(w,w.target,p,p.target,d,d.target,S),i||(w.castShadow=!0,w.shadow.mapSize.set(1024,1024),Object.assign(w.shadow.camera,{left:-1.6,right:1.6,top:1.6,bottom:-1.6,near:.5,far:9}),w.shadow.radius=5,w.shadow.bias=-6e-4,w.shadow.normalBias=.02);let R=Array.from({length:12},()=>new de(0,0,9,0)),b=0,y=(rt,vt,Qt=1)=>{R[b].set(rt,vt,0,Qt),b=(b+1)%12},x=new ve(new ai(60,60),new ge({transparent:!0,depthWrite:!1,uniforms:{c:{value:new Nt},w:{value:R},far:{value:i?2.2:5}},vertexShader:"varying vec2 p; void main(){ vec4 q = modelMatrix * vec4(position,1.); p = q.xz; gl_Position = projectionMatrix * viewMatrix * q; }",fragmentShader:`varying vec2 p; uniform vec2 c; uniform vec4 w[12]; uniform float far; float line(vec2 q, float s){ vec2 g = abs(fract(q / s - .5) - .5) * s / fwidth(q); return 1. - min(min(g.x, g.y), 1.); }
    void main(){ float d = length(p - c), f = exp(-d * d / (far * far) * 2.2); float g = line(p, .5) * .3 + line(p, 2.) * .35; float r = 0.; for (int i = 0; i < 12; i++) { float t = w[i].z; if (t > 1.6) continue; float e = length(p - w[i].xy) - t * 1.5 * w[i].w; r += exp(-e * e * 1400. / w[i].w) * pow(1. - t / 1.6, 2.) * min(1., w[i].w * .8); }
    vec3 col = mix(vec3(.13,.24,.75), vec3(.55,.7,1.), min(1., r)); gl_FragColor = vec4(col, clamp(g * f * (.55 + r * 2.5) + r * .75 * f + f * .05, 0., 1.));
#include <colorspace_fragment>
}`}));x.rotation.x=-Math.PI/2,e.scene.add(x);let u=new ve(new ai(8,8),new Gs({opacity:.75}));u.rotation.x=-Math.PI/2,u.position.y=.001,u.receiveShadow=!0,i||e.scene.add(u);let v=Array.from({length:i?0:8},()=>{let rt=new ve(new Fn(1,32,20),new ln({color:"#2f62ff",emissive:"#2450ff",emissiveIntensity:.35,roughness:.35}));return rt.visible=!1,rt.castShadow=!0,e.scene.add(rt),rt}),T=new rn(1400),C=new Ze(400);C.o.material.blending=hn,C.o.material.transparent=!0,C.o.material.depthWrite=!1,e.scene.add(T.o,C.o),e.mats=[T.o.material];let F=(()=>{let rt=[];return Xg.forEach((vt,Qt)=>{for(let ut=0;ut<vt;ut++){let Wt=1-2*(ut+.5)/vt,Gt=Math.sqrt(1-Wt*Wt),_t=ut*2.39996;rt.push([Math.cos(_t)*Gt,Wt,Math.sin(_t)*Gt,[1,.66,.36][Qt]])}}),rt})(),L=new Float32Array(sl),E=ne(),I=ne(1.5,1,2),Q=ne(0,.25,0),D={x:0,z:0,on:!1,t:0,user:!1},G=.7,V=!1,H=0,K=0,Y=0,j=0,q=async rt=>{let vt=await Jg(rt);if(rt!==n)return;if(o&&e.scene.remove(o.g),r=vt,o=qg(vt,i),e.scene.add(o.g),i||t){e.ready?.();return}let Qt=await Kg();if(rt!==n)return;let ut=Qt.MjModel.from_xml_string(vt.xml),Wt=new Qt.MjData(ut);ut.opt.timestep=vt.dt;let Gt={mj:Qt,model:ut,data:Wt,B:vt,la:new Float32Array(vt.nu),ph:[0,Math.PI],ball:0,acc:0,seen:[]},_t=E.clone();Wt.qpos.set(vt.q0),Wt.qpos[0]=_t.x,Wt.qpos[1]=-_t.z,Wt.qpos[2]+=.02,Qt.mj_forward(ut,Wt),a?.data.delete(),a?.model.delete(),a=Gt,v.forEach(Xt=>{Xt.visible=!1,Xt.scale.setScalar(s.ball)}),c=0,m=null,h=!0,e.ready?.()},k=rt=>{n=rt,s=Fh[rt],A=!1,q(rt).catch(()=>{A=!0,e.ready?.()})};k("go1");let it=()=>{let rt=a.data,vt=rt.qpos,Qt=Math.atan2(2*(vt[3]*vt[6]+vt[4]*vt[5]),1-2*(vt[5]**2+vt[6]**2)),ut=D.x-vt[0],Wt=-D.z-vt[1],Gt=Math.hypot(ut,Wt);if(Gt<.25)return D.on=!1,[0,0,0];let _t=Math.atan2(Wt,ut)-Qt;return _t=Math.atan2(Math.sin(_t),Math.cos(_t)),[Math.max(0,Math.cos(_t))**2*Math.min(s.max[0],.25+Gt),0,Be(_t*2,-s.max[1],s.max[1])]},nt=()=>{let{mj:rt,model:vt,data:Qt,B:ut,la:Wt,ph:Gt}=a,_t=Qt.qpos,Xt=Qt.qvel,jt=Qt.sensordata,U=Qt.site_xmat,re=ut.imu*9,kt=ut.nu,Jt=[-U[re+6],-U[re+7],-U[re+8]],ct=D.on?it():[0,0,0],Ae=Qt.ctrl;if(f>0){f-=.02;let O=1-Be(f/.7,0,1),st=O*O*(3-2*O);for(let ht=2;ht<7+kt;ht++)_t[ht]=m[ht]+(ut.q0[ht]-m[ht])*st;_t[2]+=Math.sin(O*Math.PI)*.06;let et=Math.hypot(_t[3],_t[4],_t[5],_t[6])||1;for(let ht=3;ht<7;ht++)_t[ht]/=et;for(let ht=0;ht<6+kt;ht++)Xt[ht]=0;return Ae.set(ut.q0.slice(7)),Wt.fill(0),rt.mj_forward(vt,Qt),f<=0&&y(_t[0],-_t[1],1),!1}if(!h){for(let O=0;O<kt;O++)Ae[O]=_t[7+O];return!0}let Rt=[jt[ut.lin],jt[ut.lin+1],jt[ut.lin+2],jt[ut.gyr],jt[ut.gyr+1],jt[ut.gyr+2],...Jt],Pt=[];for(let O=0;O<kt;O++)Pt.push(_t[7+O]-ut.q0[7+O]);for(let O=0;O<kt;O++)Pt.push(Xt[6+O]);Pt.push(...Wt);let B=ut.think(Float32Array.from(n==="go1"?[...Rt,...Pt,...ct]:[...Rt,...ct,...Pt,Math.cos(Gt[0]),Math.cos(Gt[1]),Math.sin(Gt[0]),Math.sin(Gt[1])])),_=0;for(let O=0;O<3;O++)for(let st of B[O].a){let et=Math.min(1,Math.abs(st)*.55);L[_]=Math.max(L[_],et),_++}for(let O=0;O<kt;O++)Wt[O]=Math.tanh(B[3].a[O]),Ae[O]=Wt[O]*.5+ut.q0[7+O];for(let O of[0,1])Gt[O]=(Gt[O]+.06*Math.PI)%(2*Math.PI);return c=Jt[2]>-.45?c+.02:0,c>1.1&&xt(),!0},xt=()=>{a&&(K=0,m=Array.from(a.data.qpos.slice(0,7+r.nu)),f=.7,c=0,h=!0)},lt=ne(),Bt=(rt,vt=0)=>{if(!a||f>0)return;let Qt=a.data.qpos,ut=a.data.qvel,Wt=a.ball++%8,Gt=1.9+vt*.7,_t=Gt/s.hit,Xt=s.top*(n==="g1"?.92:1),jt=[Qt[0]+rt[0]*Gt,Qt[1]+rt[1]*Gt,Xt+.15],U=7+r.nu+Wt*7,re=6+r.nu+Wt*6;jt.forEach((kt,Jt)=>{Qt[U+Jt]=kt}),Qt[U+3]=1,Qt[U+4]=Qt[U+5]=Qt[U+6]=0,ut[re]=(Qt[0]+ut[0]*_t-jt[0])/_t,ut[re+1]=(Qt[1]+ut[1]*_t-jt[1])/_t,ut[re+2]=(Xt-jt[2])/_t+4.9*_t,ut[re+3]=ut[re+4]=ut[re+5]=0,v[Wt].visible=!0,K++},ce=(rt=0)=>{let vt=Math.atan2(-(e.cam.position.z-E.z),e.cam.position.x-E.x)+rt;return[Math.cos(vt),Math.sin(vt)]},Lt=()=>{if(!a||f>0)return;let rt=Zt(6.28),vt=a.data.qvel;vt[0]+=Math.cos(rt)*s.push,vt[1]+=Math.sin(rt)*s.push,y(E.x,E.z,1.6),y(E.x,E.z,1),K++},ee=(rt,vt,Qt,ut,Wt,Gt,_t,Xt)=>{let jt=o.bodies[rt];jt.position.set(vt,Qt,ut),jt.quaternion.set(Gt,_t,Xt,Wt)};e.step=(rt,vt)=>{l+=rt,R.forEach(_t=>{_t.z+=rt});for(let _t=0;_t<sl;_t++)L[_t]*=Math.exp(-rt*9);if(!o){T.done(),C.done();return}if(a){for(D.t-=rt,!D.on&&D.t<0&&h&&(D.user=!1,D.x=Be(E.x+Zt(2.4,-2.4),-4,4),D.z=Be(E.z+Zt(2.4,-2.4),-4,4),D.on=!0,D.t=7),D.t<-9&&(D.on=!1),a.acc=Math.min(.06,a.acc+rt);a.acc>=.02;)if(a.acc-=.02,nt())for(let U=0;U<r.sub;U++)a.mj.mj_step(a.model,a.data);let{xpos:_t,xquat:Xt,qpos:jt}=a.data;r.bodies.forEach((U,re)=>ee(re,_t[U*3],_t[U*3+1],_t[U*3+2],Xt[U*4],Xt[U*4+1],Xt[U*4+2],Xt[U*4+3])),E.set(jt[0],jt[2],-jt[1]),v.forEach((U,re)=>{let kt=r.ball+re;U.position.set(_t[kt*3],_t[kt*3+2],-_t[kt*3+1]),U.quaternion.set(Xt[kt*4+1],Xt[kt*4+3],-Xt[kt*4+2],Xt[kt*4]),U.visible&&U.position.distanceTo(E)>14&&(U.visible=!1)}),r.feet.forEach((U,re)=>{let kt=_t[U*3+2],Jt=kt<(n==="go1"?.185:.075);Jt&&a.seen[re]===!1&&h&&y(_t[U*3],-_t[U*3+1],.2),a.seen[re]=Jt})}else{let _t=r.clip,Xt=l*50,jt=Math.floor(Xt)%_t.n,U=(jt+1)%_t.n,re=Xt%1,kt=r.bodies.length,Jt=Xt/_t.n*_t.go*0;for(let ct=0;ct<kt;ct++){let Ae=(jt*kt+ct)*7,Rt=(U*kt+ct)*7,Pt=_=>(_t.q[Ae+_]*(1-re)+_t.q[Rt+_]*re*1)/8e3,B=o.bodies[ct];ee(ct,Pt(0)+Jt,Pt(1),Pt(2),Pt(3),Pt(4),Pt(5),Pt(6)),B.quaternion.normalize()}E.set(o.bodies[0].position.x,o.bodies[0].position.z,0),x.material.uniforms.c.value.set(0,0),x.position.x=-(Xt/_t.n*_t.go)%2}if(a&&(x.position.set(E.x,0,E.z),u.position.set(E.x,.001,E.z),x.material.uniforms.c.value.set(E.x,E.z)),w.position.set(E.x+1.6,4,E.z+1.4),w.target.position.copy(E),p.position.set(E.x-2.4,1.5,E.z-2.6),p.target.position.copy(E),d.position.set(E.x+3,.8,E.z-2),d.target.position.copy(E),!i&&a){let _t=s.brain,Xt=Math.sin(l*.35),jt=Math.cos(l*.35),U=E.x,re=Math.max(_t,E.y+_t-s.top)+(n==="g1"?.38:0),kt=E.z;if(j=re,F.forEach(([Jt,ct,Ae,Rt],Pt)=>{let B=L[Pt],_=s.r*Rt*(1+B*.05);T.put(U+(Jt*jt+Ae*Xt)*_,re+ct*_,kt+(Ae*jt-Jt*Xt)*_,2+B*4.6,B>.55?Ee:xe,.16+B*.84)}),h&&f<=0&&r.feet.concat(r.bodies[0]).forEach((Jt,ct)=>{let Ae=a?[a.data.xpos[Jt*3],a.data.xpos[Jt*3+2],-a.data.xpos[Jt*3+1]]:null;if(!Ae)return;let Rt=.12+.3*L[768+ct*25];C.put(U,re-s.r*.4,kt,xe,Rt),C.put(...Ae,xe,0)}),D.on&&D.user){let Jt=.12+.03*Math.sin(l*6);for(let ct=0;ct<40;ct++){let Ae=ct/40*6.283,Rt=Ae+.157;C.put(D.x+Math.cos(Ae)*Jt,.01,D.z+Math.sin(Ae)*Jt,Ee,.9),C.put(D.x+Math.cos(Rt)*Jt,.01,D.z+Math.sin(Rt)*Jt,Ee,.9)}}}T.done(),C.done(),!V&&!i&&(G+=rt*.07);let Qt=vt?1:on(rt,2.6),[ut,Wt]=t?[1.35,.62]:s.see,Gt=e.far||1;if(i)e.cam.position.set(.62*1,.38,1.02),e.cam.lookAt(.02,.19,0);else{let _t=ne(E.x+Math.sin(G)*ut*Gt,Wt*Gt+H,E.z+Math.cos(G)*ut*Gt),Xt=ne(E.x,s.brain*(t?.36:.72)+(n==="g1"?.12:-.02),E.z);I.lerp(_t,Qt),Q.lerp(Xt,vt?1:on(rt,5)),e.cam.position.copy(I),e.cam.lookAt(Q)}e.labels=!i&&l<12&&a?[{v:ne(E.x+s.r*.8,j+s.r*.5,E.z),text:`\uB274\uB7F0 ${sl}\uAC1C\uC9DC\uB9AC \uC2E0\uACBD\uB9DD`,a:Math.min(1,12-l)}]:[]},e.view=(rt,vt)=>{e.far=Math.max(1,1.1/(rt/vt))};let ot=new Vs,Mt=new en(ne(0,1,0),0);return e.poke=(rt,vt)=>{ot.setFromCamera(new Nt(rt,vt),e.cam);let Qt=ne(E.x,s.top*.8,E.z);if(ot.ray.distanceToPoint(Qt)<s.top*.75+.12){Bt(ce(Zt(.25,-.25)));return}let ut=ne();ot.ray.intersectPlane(Mt,ut)&&ut.distanceTo(E)<12?(Object.assign(D,{x:ut.x,z:ut.z,on:!0,user:!0,t:9}),y(ut.x,ut.z,.5)):Bt(ce())},e.down=()=>{V=!0},e.up=()=>{V=!1},e.drag=(rt,vt)=>{G-=rt*2.2,H=Be(H+vt*1.6,-.7,1.8)},e.buttons=[["\uACF5 \uB358\uC9C0\uAE30",()=>{for(let rt=0;rt<3;rt++)Bt(ce(Zt(.7,-.7)),rt)}],["\uC138\uAC8C \uBC00\uAE30",Lt],["\uC2E0\uACBD\uB9DD \uB044\uAE30",()=>{a&&(h?(h=!1,c=0,D.on=!1):xt())}],["\uC0AC\uB78C \uB85C\uBD07\uC73C\uB85C \uBC14\uAFB8\uAE30",()=>{let rt=n==="go1"?"g1":"go1";a=null,K=0,l=0,E.y=0,k(rt)}]],e.on=rt=>rt===2?!h:rt===3?n==="g1":null,e.note=()=>A?`${s.name}\uC758 \uAC78\uC74C\uC744 \uB179\uD654\uD55C \uC7A5\uBA74\uC785\uB2C8\uB2E4`:a?h?f>0?"\uB2E4\uC2DC \uC77C\uC5B4\uC12D\uB2C8\uB2E4":c>.2?"\uB118\uC5B4\uC84C\uC2B5\uB2C8\uB2E4":`\uD559\uC2B5\uB41C \uC2E0\uACBD\uB9DD\uC774 ${s.name}\uC758 \uAD00\uC808 ${r.nu}\uAC1C\uB97C 1\uCD08\uC5D0 50\uBC88 \uC6C0\uC9C1\uC785\uB2C8\uB2E4${K?`. \uC9C0\uAE08\uAE4C\uC9C0 ${K}\uBC88 \uBC84\uD17C\uC2B5\uB2C8\uB2E4`:""}`:"\uC2E0\uACBD\uB9DD\uC744 \uB044\uC790 \uBC14\uB85C \uC8FC\uC800\uC549\uC558\uC2B5\uB2C8\uB2E4. \uB2E4\uC2DC \uB204\uB974\uBA74 \uC77C\uC5B4\uC12D\uB2C8\uB2E4":`${s.name}\uC744 \uBD88\uB7EC\uC624\uB294 \uC911\uC785\uB2C8\uB2E4`,e.hint="\uB85C\uBD07\uC744 \uB204\uB974\uBA74 \uACF5\uC774 \uB0A0\uC544\uAC00\uACE0, \uBC14\uB2E5\uC744 \uB204\uB974\uBA74 \uADF8\uB9AC\uB85C \uAC78\uC5B4\uAC11\uB2C8\uB2E4.",e};var un=new Dt("#ffb04d"),Qh=new Dt("#5a6385"),Oh=new Dt("#8fb0ff"),al=(i,t,e,n=.2,s=.1)=>{let r=.4,o=n,a=!1;return i.down=()=>{a=!0},i.up=()=>{a=!1},i.drag=(A,l)=>{r-=A*2,o=Be(o+l,-.6,1.3)},A=>{a||(r+=A*s);let l=t*(i.far||1);i.cam.position.set(Math.sin(r)*Math.cos(o)*l,e+Math.sin(o)*l,Math.cos(r)*Math.cos(o)*l),i.cam.lookAt(0,e,0)}},Gh=i=>{let t=new Ln("#fff",2.1),e=new Ln("#3b6bff",4);t.position.set(2,4,3),e.position.set(-3,1,-3),i.scene.add(t,e,new Ti("#8ea6ff","#10131f",.9))},Al=i=>{i.view=(t,e)=>{i.far=Math.max(1,1.05/(t/e))}},kh=()=>{let i=kn(36),t=64,e=.085,n=.5,s="ATGC",r={A:"T",T:"A",G:"C",C:"G"},o={A:xe,T:Oh,G:Ee,C:Qh};i.bloom=[.42,.5,.5],Gh(i),Al(i);let a=al(i,4.3,-.35,.12,.06),A=new wn(new bi(.026,.026,1,10),new ln({roughness:.35,metalness:.2}),t*2),l=new wn(new Fn(.062,18,14),new ln({roughness:.3,metalness:.3}),t*2),h=new rn(700),f=new Ze(900),c=new Pe,m=ne(0,1,0),g=new Dt;A.frustumCulled=l.frustumCulled=!1,i.scene.add(A,l,h.o,f.o),i.mats=[h.o.material];let w=C=>{let F=s[Math.random()*4|0],L=F;if(C)for(;L===F;)L=s[Math.random()*4|0];return{ref:F,s:L,read:!1,seen:0}},p=Array.from({length:t},()=>w(Math.random()<.035)),d=0,S=0,R=0,b=0,y=0,x=0,u=null,v=[],T="";return i.step=C=>{for(b+=C,y-=C,x*=Math.exp(-C*2.5),d+=C*(y>0?9:2.6)*(x>.45?.12:1);d>=1;)d--,p.shift(),p.push(w(Math.random()<.035));p.forEach((E,I)=>{let Q=(I-t/2-d)*e,D=Math.exp(-((Q*5.2)**2)),G=I*.58-d*.58+b*.12,V=n*(1+D*.75),H=E.read&&E.s!==E.ref;if(E.seen*=Math.exp(-C*1.4),!E.read&&Q<0&&(E.read=!0,S++,E.seen=1,T=(T+E.s).slice(-9),E.s!==E.ref)){R++,x=1,u=E;for(let K=0;K<90;K++)v.push({p:ne(Zt(.4,-.4),0,Zt(.4,-.4)),v:ne(Zt(1.6,-1.6),Zt(.6,-.6),Zt(1.6,-1.6)),t:Zt(1.1,.4)})}[0,1].forEach(K=>{let Y=G+K*Math.PI,j=Math.cos(Y),q=Math.sin(Y),k=n*(1-D*.3),it=V-k/2,nt=K?r[E.s]:E.s;c.position.set(j*it,Q,q*it),c.quaternion.setFromUnitVectors(m,ne(j,0,q)),c.scale.set(H?1.9:1,k,H?1.9:1),c.updateMatrix(),A.setMatrixAt(I*2+K,c.matrix),g.copy(H?un:o[nt]).multiplyScalar(H?2.2:E.read?1:.55).lerp(Ee,E.seen*.5),A.setColorAt(I*2+K,g),c.position.set(j*V,Q,q*V),c.scale.setScalar(1),c.updateMatrix(),l.setMatrixAt(I*2+K,c.matrix),g.copy(H?un:K?Ee:xe).multiplyScalar(E.read?1:.6),l.setColorAt(I*2+K,g)}),E.y=Q});for(let E of[A,l])E.instanceMatrix.needsUpdate=!0,E.instanceColor.needsUpdate=!0;let F=1.12,L=x>.2?un:xe;for(let E=0;E<90;E++){let I=E/90*6.283,Q=(E+1)/90*6.283;for(let[D,G]of[[F,.02],[F,-.02],[F*1.05,0]])f.put(Math.cos(I)*D,G,Math.sin(I)*D,L,.9),f.put(Math.cos(Q)*D,G,Math.sin(Q)*D,L,.9)}for(let E=0;E<46;E++){let I=E/46*6.283+b*1.7;f.put(Math.cos(I)*F,0,Math.sin(I)*F,L,.45),f.put(Math.cos(I)*.25,0,Math.sin(I)*.25,L,0)}f.done(),v=v.filter(E=>(E.t-=C,E.p.addScaledVector(E.v,C),h.put(E.p.x,E.p.y,E.p.z,4,un,Math.min(1,E.t*2)),E.t>0)),h.done(),a(C),i.labels=[{v:ne(0,.22,0).add(ne(.62,0,0).applyAxisAngle(m,Math.atan2(i.cam.position.x,i.cam.position.z))),text:x>.1&&u?`\uBCC0\uC774 \uBC1C\uACAC, ${u.ref}\uAC00 ${u.s}\uB85C \uBC14\uB01C`:`${T}`,a:1}]},i.poke=(C,F)=>{let L=ne(),E=null,I=9;if(p.forEach(Q=>{if(Q.read)return;L.set(0,Q.y,0).project(i.cam);let D=Math.abs(L.y-F);D<I&&(I=D,E=Q)}),E&&I<.1)for(;E.s===E.ref;)E.s=s[Math.random()*4|0]},i.buttons=[["\uBCC0\uC774 \uC2EC\uAE30",()=>{let C=p.filter(F=>!F.read&&F.s===F.ref)[4+Math.random()*8|0];if(C)for(;C.s===C.ref;)C.s=s[Math.random()*4|0]}],["\uBE68\uB9AC \uC77D\uAE30",()=>{y=5}]],i.note=()=>`\uAC00\uC0C1\uC758 \uC5FC\uAE30 ${S.toLocaleString("ko")}\uAC1C\uB97C \uC77D\uC5B4 \uAE30\uC900\uACFC \uB2E4\uB978 \uACF3 ${R}\uAC1C\uB97C \uCC3E\uC558\uC2B5\uB2C8\uB2E4`,i.hint="\uD55C \uC30D\uC529 \uD480\uC5B4 \uC77D\uACE0 \uAE30\uC900 \uC11C\uC5F4\uACFC \uBE44\uAD50\uD569\uB2C8\uB2E4. \uACE0\uB9AC \uC704\uCABD\uC744 \uB204\uB974\uBA74 \uBCC0\uC774\uAC00 \uC0DD\uAE41\uB2C8\uB2E4.",i},Hh=()=>{let i=kn(38),t=9,e=170;i.bloom=[.6,.55,.1],Al(i);let n=al(i,5.4,-.35,.3,.07),s=Array.from({length:t},(y,x)=>{let u=1-2*(x+.5)/t,v=Math.sqrt(1-u*u),T=x*2.4;return ne(Math.cos(T)*v,u*.8,Math.sin(T)*v).multiplyScalar(1.25)}),r=Array.from({length:e},(y,x)=>({p:s[x%t].clone().add(ne(Zt(),Zt(),Zt()).subScalar(.5).normalize().multiplyScalar(Zt(.5,.12))),near:[],f:0,bad:0})),o=[];r.forEach((y,x)=>{if(r.map((u,v)=>[y.p.distanceTo(u.p),v]).sort((u,v)=>u[0]-v[0]).slice(1,4).forEach(([,u])=>{y.near.push(u),(x<u||!r[u].near.includes(x))&&o.push([x,u])}),x%7===0){let u=Math.random()*e|0;u!==x&&(y.near.push(u),o.push([x,u]))}});let a=new rn(2600),A=new Ze(o.length*2+900);i.scene.add(A.o,a.o),i.mats=[a.o.material];let l=[],h=[],f=[],c=[],m=0,g=2.5,w=0,p=0,d=ne(),S=(y,x,u,v)=>{l.push({a:y,b:x,won:u,t:0,v:1/Be(r[y].p.distanceTo(r[x].p)*.75,.22,1.1),gang:v})},R=y=>{let x=[y??Math.random()*e|0];for(;x.length<6;){let u=Math.random()*e|0;x.includes(u)||x.push(u)}c.push(x),S(x[0],x[1],Zt(9e6,5e6),{r:x,i:0})},b=y=>{let x=(u,v,T,C)=>{if(C.length>7)return null;for(let F=h.length-1;F>=0;F--){let L=h[F];if(L.b!==u||L.time>=v||Math.abs(L.won/T-1)>.06||C.includes(L))continue;let E=[L,...C];if(L.a===y.b&&E.length>3)return E;let I=x(L.a,L.time,L.won,E);if(I)return I}return null};return x(y.a,y.time,y.won,[y])};return i.step=y=>{m+=y,g-=y,g<0&&(g=6.5,c.length||R());for(let T=0;T<y*46;T++)if(Math.random()<y*46-T){let C=Math.random()*e|0;S(C,r[C].near[Math.random()*r[C].near.length|0],10**Zt(6.6,3.7))}let x=l;l=[],l=x.filter(T=>{T.t+=y*T.v;let C=r[T.a].p,F=r[T.b].p;for(let I=0;I<(T.gang?8:4);I++){let Q=T.t-I*.045;if(Q<0)break;d.lerpVectors(C,F,Q),a.put(d.x,d.y,d.z,(T.gang?6:3.6)-I*.4,I?xe:Ee,(1-I/8)*.9)}if(T.t<1)return!0;w++,r[T.b].f=1;let L={a:T.a,b:T.b,won:T.won,time:m};h.push(L);let E=b(L);if(E&&(p++,f.push({loop:E,t:7}),E.forEach(I=>{r[I.a].bad=7})),T.gang){let{r:I,i:Q}=T.gang;Q<I.length-1?S(I[Q+1],I[(Q+2)%I.length],T.won*Zt(.995,.975),{r:I,i:Q+1}):c=c.filter(D=>D!==I)}return!1}).concat(l),h=h.filter(T=>m-T.time<9),o.forEach(([T,C])=>{A.put(r[T].p.x,r[T].p.y,r[T].p.z,xe,.17),A.put(r[C].p.x,r[C].p.y,r[C].p.z,xe,.17)}),f=f.filter(T=>{T.t-=y;let C=Math.min(1,T.t,(7-T.t)*4);return T.loop.forEach(F=>{let L=r[F.a].p,E=r[F.b].p;for(let I=-1;I<2;I++)A.put(L.x+I*.006,L.y,L.z,un,C),A.put(E.x+I*.006,E.y,E.z,un,C);for(let I=0;I<5;I++)d.lerpVectors(L,E,(m*.8+I/5)%1),a.put(d.x,d.y,d.z,4,un,C)}),T.t>0}),r.forEach(T=>{T.f*=Math.exp(-y*4),T.bad-=y;let C=T.bad>0;a.put(T.p.x,T.p.y,T.p.z,C?13:6+T.f*5,C?un:T.f>.4?Ee:Oh,C?1:.7+T.f*.3)}),a.done(),A.done(),n(y);let v=f.at(-1);i.labels=v?[{v:r[v.loop[0].a].p.clone().add(ne(0,.12,0)),text:`${Math.round(v.loop[0].won/1e4).toLocaleString("ko")}\uB9CC \uC6D0\uC774 ${v.loop.length}\uACF3\uC744 \uB3CC\uC544 \uC81C\uC790\uB9AC\uB85C`,a:Math.min(1,v.t)}]:[]},i.poke=(y,x)=>{let u=-1,v=.16;r.forEach((T,C)=>{d.copy(T.p).project(i.cam);let F=Math.hypot((d.x-y)*i.cam.aspect,d.y-x);F<v&&(v=F,u=C)}),u>=0&&R(u)},i.buttons=[["\uB3C8\uC138\uD0C1 \uC2DC\uCF1C \uBCF4\uAE30",()=>R()]],i.note=()=>`\uAC00\uC0C1 \uAC70\uB798 ${w.toLocaleString("ko")}\uAC74\uC5D0\uC11C \uC218\uC0C1\uD55C \uACE0\uB9AC ${p}\uAC1C\uB97C \uCC3E\uC558\uC2B5\uB2C8\uB2E4`,i.hint="\uC544\uBB34 \uACC4\uC88C\uB098 \uB204\uB974\uBA74 \uADF8\uACF3\uC5D0\uC11C \uB3C8\uC138\uD0C1\uC774 \uC2DC\uC791\uB429\uB2C8\uB2E4. \uBA87 \uCD08 \uC548\uC5D0 \uB4E4\uD0B5\uB2C8\uB2E4.",i},zh=()=>{let i=kn(34),t=6,e=4,n=t*e,s=1.55,r=8;i.bloom=[.3,.45,.7],Gh(i),Al(i);let o=al(i,4.4,-.15,.62,0),a=!1,A=Array.from({length:n},(E,I)=>[[.09,.05,.09],[.06,.1,.06],[.1,.03,.07],[.05,.07,.1]][(I*7+(I/t|0)*3)%4]),l=new wn(new Un(1.1,.05,.8),new ln({color:"#16307f",roughness:.5,metalness:.3}),r),h=new wn(new Un(1,1,1),new ln({roughness:.35,metalness:.4}),r*n),f=new ve(new Un(14,.08,1.15),new ln({color:"#14161f",roughness:.8})),c=new Ze(1500),m=new rn(900),g=new Pe,w=new le,p=new le,d=new Dt;f.position.y=-.08,l.frustumCulled=h.frustumCulled=!1,i.scene.add(f,l,h,c.o,m.o),i.mats=[m.o.material];let S=E=>{let I=Array(n).fill(!0);return a&&Math.random()<.22&&(I[Math.random()*n|0]=!1),{x:E,y:0,z:0,vy:0,vz:0,r:0,has:I,seen:Array(n).fill(0),done:!1,bad:!1}},R=Array.from({length:r},(E,I)=>S((I-r/2)*s-.8)),b=[],y=0,x=0,u=0,v=0,T=0,C=0;a=!0;let F=E=>[(E%t-(t-1)/2)*.165,((E/t|0)-(e-1)/2)*.175];i.step=E=>{y+=E,x-=E,T-=E;let I=x>0?2.6:.75;C+=I*E,R.forEach((D,G)=>{D.bad?(D.vy-=9*E,D.y+=D.vy*E,D.z+=D.vz*E,D.r+=E*5,D.x+=I*E*.5):D.x+=I*E;for(let V=0;V<n;V++){let H=D.x+F(V)[0];!D.seen[V]&&H>0?D.seen[V]=1:D.seen[V]&&D.seen[V]>.02&&(D.seen[V]=Math.max(.02,D.seen[V]-E*1.2))}if(!D.done&&D.x>.62)if(D.done=!0,D.has.some(V=>!V)){D.bad=!0,v++,T=1.8,D.vy=2.6,D.vz=-2.1;for(let V=0;V<60;V++)b.push({x:D.x,y:.1,z:.3,vx:Zt(1,-1),vy:Zt(2.4,.4),vz:Zt(.6,-2),t:Zt(.9,.3)})}else u++;if(D.x>r/2*s||D.y<-5){let V=Math.min(...R.filter(H=>H!==D).map(H=>H.x));R[G]=D=S(V-s)}g.position.set(D.x,D.y,D.z),g.rotation.set(-D.r,0,0),g.scale.setScalar(1),g.updateMatrix(),w.copy(g.matrix),l.setMatrixAt(G,w);for(let V=0;V<n;V++){let[H,K]=F(V),Y=A[V];g.position.set(H,.025+Y[1]/2,K),g.rotation.set(0,0,0),g.scale.set(D.has[V]?Y[0]*1.3:1e-4,Y[1],Y[2]*1.3),g.updateMatrix(),h.setMatrixAt(G*n+V,p.multiplyMatrices(w,g.matrix));let j=D.seen[V];if(d.copy(j?Ee:Qh).lerp(xe,j>.02?j*.8:0).multiplyScalar(j>.02?.75+j*1.6:j?.7:1),h.setColorAt(G*n+V,d),!D.has[V]&&j&&!D.bad)for(let[q,k,it,nt]of[[-1,-1,1,-1],[1,-1,1,1],[1,1,-1,1],[-1,1,-1,-1]])for(let xt of[.05,.056,.062])c.put(D.x+H+q*.08,xt,K+k*.08,un,1),c.put(D.x+H+it*.08,xt,K+nt*.08,un,1)}});for(let D of[l,h])D.instanceMatrix.needsUpdate=!0;h.instanceColor.needsUpdate=!0;let Q=T>0?un:xe;for(let D=0;D<=60;D++){let G=(D/60-.5)*1.16,V=.35+.35*Math.sin(D*.7-y*14);c.put(0,1.05,G*.12,Q,.1),c.put(0,-.02,G,Q,.25+V)}for(let D=0;D<4;D++)c.put(D*.004,.03,-.58,Ee,1),c.put(D*.004,.03,.58,Ee,1);for(let D of[-.62,.62])for(let G=-1;G<2;G++)c.put(G*.02,-.1,D,Q,.8),c.put(G*.02,1.05,D,Q,.8);for(let D=-1;D<2;D++)c.put(D*.02,1.05,-.62,Q,.8),c.put(D*.02,1.05,.62,Q,.8);for(let D=-14;D<14;D++){let G=D*.5+C%.5;c.put(G,-.035,-.57,xe,.28),c.put(G,-.035,.57,xe,.28)}c.done(),b=b.filter(D=>(D.t-=E,D.vy-=6*E,D.x+=D.vx*E,D.y+=D.vy*E,D.z+=D.vz*E,m.put(D.x,D.y,D.z,4,un,Math.min(1,D.t*3)),D.t>0)),m.done(),o(E),i.labels=T>0?[{v:ne(.3,1.12,0),text:"\uBE60\uC9C4 \uBD80\uD488 \uBC1C\uACAC",a:Math.min(1,T)}]:[]};let L=(E,I)=>{if(!E||!E.has[I])return;E.has[I]=!1;let[Q,D]=F(I);for(let G=0;G<14;G++)b.push({x:E.x+Q,y:.1,z:D,vx:Zt(.8,-.8),vy:Zt(2.2,.8),vz:Zt(.8,-.8),t:Zt(.8,.3)})};return i.poke=(E,I)=>{let Q=ne(),D=null,G=.16;R.forEach(V=>{if(!(V.x>-.55))for(let H=0;H<n;H++){let[K,Y]=F(H);Q.set(V.x+K,.05,Y).project(i.cam);let j=Math.hypot((Q.x-E)*i.cam.aspect,Q.y-I);j<G&&V.has[H]&&(G=j,D=[V,H])}}),D&&L(...D)},i.buttons=[["\uBD80\uD488 \uBE7C\uAE30",()=>{let E=R.filter(I=>I.x<-.6&&I.has.every(Boolean)).sort((I,Q)=>Q.x-I.x)[0];L(E,Math.random()*n|0)}],["\uBCA8\uD2B8 \uBE68\uB9AC \uB3CC\uB9AC\uAE30",()=>{x=5}]],i.note=()=>`\uAE30\uD310 ${u+v}\uAC1C\uB97C \uAE30\uC900 \uBAA8\uC591\uACFC \uBE44\uAD50\uD574 \uBD88\uB7C9 ${v}\uAC1C\uB97C \uACE8\uB77C\uB0C8\uC2B5\uB2C8\uB2E4`,i.hint="\uC544\uC9C1 \uAC80\uC0AC\uBC1B\uC9C0 \uC54A\uC740 \uAE30\uD310\uC758 \uBD80\uD488\uC744 \uB20C\uB7EC \uBE7C \uBCF4\uC138\uC694.",i};var Xh=(i,t,e=1)=>{let n=i*Math.PI/180,s=t*Math.PI/180;return ne(Math.cos(n)*Math.sin(s)*e,Math.sin(n)*e,Math.cos(n)*Math.cos(s)*e)},Wh=[["\uC11C\uC6B8",37.6,127],["\uB3C4\uCFC4",35.7,139.7],["\uC2F1\uAC00\uD3EC\uB974",1.3,103.8],["\uBB44\uBC14\uC774",19,72.8],["\uC2DC\uB4DC\uB2C8",-33.9,151.2],["\uD504\uB791\uD06C\uD478\uB974\uD2B8",50.1,8.7],["\uB7F0\uB358",51.5,-.1],["\uC2A4\uD1A1\uD640\uB984",59.3,18],["\uB450\uBC14\uC774",25.2,55.3],["\uCF00\uC774\uD504\uD0C0\uC6B4",-33.9,18.4],["\uC0C1\uD30C\uC6B8\uB8E8",-23.5,-46.6],["\uBC84\uC9C0\uB2C8\uC544",38.9,-77.4],["\uC624\uB9AC\uAC74",45.5,-122.7],["\uB308\uB7EC\uC2A4",32.8,-96.8]],Yh=[[35.2,129],[33.5,126.5],[36.3,127.4],[43,141.3],[34.7,135.5],[39.9,116.4],[31.2,121.5],[23.1,113.3],[30.6,104],[22.3,114.2],[25,121.5],[14.6,121],[21,105.8],[13.7,100.5],[10.8,106.7],[-6.2,106.8],[3.1,101.7],[28.6,77.2],[13,80.3],[22.6,88.4],[23.8,90.4],[24.9,67],[35.7,51.4],[41,29],[55.8,37.6],[59.9,30.3],[50.5,30.5],[52.2,21],[52.5,13.4],[48.9,2.3],[40.4,-3.7],[41.9,12.5],[38.7,-9.1],[30,31.2],[6.5,3.4],[-1.3,36.8],[9,38.7],[33.6,-7.6],[-26.2,28],[-37.8,145],[-27.5,153],[-31.9,115.9],[-36.8,174.8],[40.7,-74],[42.4,-71],[25.8,-80.2],[41.9,-87.6],[34,-118.2],[37.8,-122.4],[49.3,-123.1],[43.7,-79.4],[39.7,-105],[19.4,-99.1],[4.7,-74],[-12,-77],[-33.4,-70.6],[-34.6,-58.4],[-22.9,-43.2],[-3.7,-38.5],[21.3,-157.9],[61.2,-149.9],[64.1,-21.9],[56,92.9],[43.1,131.9]].map(i=>Xh(...i)),Zg=i=>{let t=kn(i?24:34),e=new Je;t.dot=.62;let n=Array.from({length:6},()=>new de(0,0,0,9)),s=0;t.scene.add(e),t.bloom=[.36,.5,.2];let r=Ia(Eh),o=[];for(let Y=0;Y<36e3;Y++)r[Y>>3]&1<<(Y&7)&&o.push(Y);let a=new rn(o.length,il(`attribute float size; attribute vec3 tint; attribute float a; uniform float u; uniform vec4 w[6]; varying vec4 c;
    void main(){ vec3 n = normalize(position); float lift = 0., hot = 0.; for (int i = 0; i < 6; i++) { float t = w[i].w; if (t > 2.6) continue; float d = acos(clamp(dot(n, w[i].xyz), -1., 1.)) - t * .75; float r = exp(-d * d * 260.) * (1. - t / 2.6); lift += r * .075; hot += r; }
    vec4 p = modelViewMatrix * vec4(position * (1. + lift), 1.); vec3 v = normalize((modelViewMatrix * vec4(n, 0.)).xyz); float f = dot(v, normalize(-p.xyz)); c = vec4(mix(tint, vec3(1.), min(1., hot)), a * smoothstep(-.02, .5, f) + min(1., hot) * .8 * step(0., f)); gl_Position = projectionMatrix * p; gl_PointSize = size * u * (1. + hot * .9); }`,{w:{value:n}}));o.forEach(Y=>{let j=1-2*(Y+.5)/36e3,q=Math.sqrt(1-j*j),k=Y*137.50776405*Math.PI/180;a.put(Math.sin(k)*q,j,Math.cos(k)*q,i?5.2:4.6,new Dt(.42,.5,.78),.72)}),a.done();let A=new ve(new Fn(.992,64,48),new ge({vertexShader:"varying vec3 n; varying vec3 v; void main(){ vec4 p = modelViewMatrix * vec4(position,1.); n = normalize(normalMatrix * normal); v = normalize(-p.xyz); gl_Position = projectionMatrix * p; }",fragmentShader:`varying vec3 n; varying vec3 v; void main(){ float f = pow(1. - max(0., dot(n, v)), 3.2); gl_FragColor = vec4(vec3(.004,.006,.014) + vec3(.03,.12,.75) * f, 1.);
#include <colorspace_fragment>
}`})),l=new ve(new Fn(1.16,64,48),new ge({side:Ne,transparent:!0,depthWrite:!1,blending:hn,vertexShader:"varying vec3 n; varying vec3 v; void main(){ vec4 p = modelViewMatrix * vec4(position,1.); n = normalize(normalMatrix * normal); v = normalize(p.xyz); gl_Position = projectionMatrix * p; }",fragmentShader:"varying vec3 n; varying vec3 v; void main(){ float f = pow(max(0., dot(n, v)), 4.) * 3.2; gl_FragColor = vec4(vec3(.05,.2,1.) * f, f); }"})),h=i?260:1500,f=i?7:11,c=new rn(h*f+900),m=new Ze(Wh.length*5+200);e.add(A,a.o,c.o,m.o),t.scene.add(l),t.mats=[a.o.material,c.o.material];let g=Wh.map(([Y,j,q])=>({name:Y,n:Xh(j,q),load:0,down:0,flash:0})),w=[],p=[],d=0,S=0,R=0,b=90,y=0,x=null,u=0,v=Y=>{let j=null,q=1e9;for(let k of g){if(k.down>0)continue;let it=Math.acos(Be(Y.dot(k.n),-1,1))+k.load*.011;it<q&&(q=it,j=k)}return j},T=(Y,j,q)=>{if(Y.h=v(j),!Y.h)return!1;let k=Math.acos(Be(j.dot(Y.h.n),-1,1));return Object.assign(Y,{a:j,h0:q,g:k,t:0,up:Math.min(.42,.05+k*.3),v:1/(.35+k*.85)}),!0},C=(Y,j,q)=>{let k=Y.g,it=Math.sin(k);return it<.001?q.copy(Y.h.n):q.copy(Y.a).multiplyScalar(Math.sin((1-j)*k)/it).addScaledVector(Y.h.n,Math.sin(j*k)/it),q.multiplyScalar(1.004+Y.h0*(1-j)**2+Y.up*Math.sin(Math.PI*j))},F=Y=>{n[s].set(Y.x,Y.y,Y.z,0),s=(s+1)%6},L=Y=>{if(!Y||Y.down>0||g.filter(q=>q.down<=0).length<4)return;Y.down=9,Y.load=0,F(Y.n),x=Y,u=0;for(let q=0;q<260;q++){let k=ne(Zt(1,-1),Zt(1,-1),Zt(1,-1)).normalize().multiplyScalar(Zt(.5,.08)).addScaledVector(Y.n,Zt(.75,.1));p.push({p:Y.n.clone().multiplyScalar(1.02),v:k,t:Zt(1.5,.5)})}let j=ne();for(let q of w)if(q.h===Y){C(q,q.t,j);let k=j.length();T(q,j.clone().normalize(),k-1.004)}},E=-2.05,I=.42,Q=i?.1:.05,D=0,G=!1,V=1,H=ne();t.step=Y=>{let j=(i?55:190)*(d>0?5.5:1);for(d-=Y,y+=(j-y)*on(Y,2.5),S+=y*Y;S>1;){if(S--,w.length>=h){S=0;break}let q=Yh[Math.random()*Yh.length|0],k={};T(k,q.clone().add(ne(Zt(.05,-.05),Zt(.05,-.05),Zt(.05,-.05))).normalize(),0)&&w.push(k)}for(let q of g)q.load*=Math.exp(-Y*.9),q.flash*=Math.exp(-Y*5),q.down>0&&(q.down-=Y,q.down<=0&&F(q.n));w=w.filter(q=>(q.t+=Y*q.v,q.t<1?!0:(q.h.load++,q.h.flash=1,R++,b+=(q.g*6371/200*2+12+q.h.load*.25-b)*.006,!1))),p=p.filter(q=>(q.t-=Y,q.p.addScaledVector(q.v,Y),q.v.multiplyScalar(Math.exp(-Y*1.4)),q.t>0)),n.forEach(q=>{q.w+=Y}),x&&(u+=Y,u>4.5&&(x=null));for(let q of w)for(let k=0;k<f;k++){let it=q.t-k*.016*(1+q.v*.4);if(it<0)break;C(q,it,H);let nt=1-k/f;c.put(H.x,H.y,H.z,(k?4.2*nt+1:6.6)*(i?1.5:1),k?xe:Ee,k?nt*.6:.9)}for(let q of p)c.put(q.p.x,q.p.y,q.p.z,5,Ee,Math.min(1,q.t*1.6));for(let q of g){let k=.05+Math.min(.55,q.load*.0065),it=q.down<=0;if(it)for(let nt=0;nt<4;nt++){let xt=(nt-1.5)*.0035;m.put(q.n.x+xt,q.n.y,q.n.z-xt,Ee,.75+q.flash*.25),m.put(q.n.x*(1+k)+xt,q.n.y*(1+k),q.n.z*(1+k)-xt,xe,.5)}c.put(q.n.x*1.006,q.n.y*1.006,q.n.z*1.006,it?10+q.flash*4:7,it?Ee:xe,it?1:.5+.4*Math.sin(q.down*9))}c.done(),m.done(),G||(E+=Q*Y,Q+=((i?.1:.05)-Q)*on(Y,1.2),I+=D*Y,D*=Math.exp(-Y*3),I+=(.38-I)*on(Y,.25)),e.rotation.set(I,E,0),t.labels=x?[{v:x.n.clone().multiplyScalar(1.1).applyEuler(e.rotation),text:`${x.name} \uBA48\uCDA4, \uB2E4\uB978 \uACF3\uC774 \uB300\uC2E0 \uBC1B\uB294 \uC911`,a:Math.min(1,u*5,(4.5-u)*2)}]:[]},t.view=(Y,j)=>{if(i){t.cam.position.set(0,.84,1.62),t.cam.lookAt(0,.84,0);return}let q=Math.min(1,Y/j*1.02);t.cam.position.set(0,0,4.4/q*V),t.cam.lookAt(0,0,0)};let K=(Y,j)=>{let q=null,k=.16;for(let it of g){if(it.down>0||(H.copy(it.n).applyEuler(e.rotation),H.z<.1))continue;H.project(t.cam);let nt=Math.hypot((H.x-Y)*t.cam.aspect,H.y-j);nt<k&&(k=nt,q=it)}return q};return t.poke=(Y,j)=>{let q=K(Y,j)||g.filter(k=>k.down<=0&&k.n.clone().applyEuler(e.rotation).z>.25).sort((k,it)=>it.load-k.load)[0];L(q)},t.down=()=>{G=!0,Q=D=0},t.drag=(Y,j,q)=>{E+=Y*1.9,I=Be(I+j*1.4,-1.1,1.2),Q=Be(Y*1.9/q,-5,5),D=Be(j/q,-2,2)},t.up=()=>{G=!1},t.buttons=[["\uC11C\uBC84 \uD130\uB728\uB9AC\uAE30",()=>t.poke(9,9)],["\uC811\uC18D \uD3ED\uC8FC\uC2DC\uD0A4\uAE30",()=>{d=7}]],t.note=()=>`\uC11C\uBC84 ${g.filter(j=>j.down<=0).length}\uACF3\uC774 1\uCD08\uC5D0 ${Math.round(y*1e3).toLocaleString("ko")}\uAC74\uC744 \uCC98\uB9AC\uD558\uB294 \uBAA8\uC758 \uC2E4\uD5D8. \uD3C9\uADE0 \uC751\uB2F5 ${Math.round(b)}ms`,t.hint="\uBE5B\uB098\uB294 \uC810\uC744 \uB204\uB974\uBA74 \uADF8 \uC11C\uBC84\uAC00 \uBA48\uCDA5\uB2C8\uB2E4. \uB04C\uBA74 \uC9C0\uAD6C\uAC00 \uB3D5\uB2C8\uB2E4.",t},jg={applied:Zg,data:Th,ai:Nh,dna:kh,money:Hh,factory:zh},En,pi,xs=[],Da=0,dr=0,ll=0,$g=()=>{let i=new cr({antialias:!1,powerPreference:"high-performance"});i.setPixelRatio(1),i.shadowMap.enabled=!0,i.shadowMap.type=Ri;let t=new Ba(i);return t.addPass(new ba(new yi,new Ii)),t.addPass(new ps(new Nt(2,2),.6,.5,.1)),t.addPass(new Ta),{r:i,c:t,w:0,h:0}},Ra=i=>{let{w:t,h:e,s:n,full:s,run:r,cv:o}=i;if(!t)return;let a=o.width,A=o.height,l=r.cam;r.view(t,e),l.aspect=t/e;let h=i.shift();h?l.setViewOffset(a,A,-a*h[0],-A*h[1],a,A):l.clearViewOffset(),l.updateProjectionMatrix(),r.mats.forEach(c=>{c.uniforms.u.value=n*(i.mini?Math.max(.4,e/190)*(r.dot||1):Math.sqrt(Math.min(e,t*1.3)/800))}),r.scene.background=i.bg;let f=o.getContext("2d");if(s){En||(En=$g()),(En.w!==a||En.h!==A)&&(En.r.setSize(a,A,!1),En.c.setSize(a,A),En.w=a,En.h=A);let[c,m]=En.c.passes;c.scene=r.scene,c.camera=l,[m.strength,m.radius,m.threshold]=r.bloom,En.c.render(),f.drawImage(En.r.domElement,0,0)}else{pi||(pi=new cr({antialias:!0}));let c=pi.domElement;(c.width<a||c.height<A)&&pi.setSize(Math.max(c.width,a),Math.max(c.height,A),!1),pi.setViewport(0,0,a,A),pi.setScissor(0,0,a,A),pi.setScissorTest(!0),pi.render(r.scene,l),f.drawImage(c,0,c.height-A,a,A,0,0,a,A)}if(i.tags){let c=ne();r.labels.forEach((m,g)=>{let w=i.tags.children[g]||i.tags.appendChild(document.createElement("span"));c.copy(m.v).project(l);let p=c.z<1&&Math.abs(c.x)<.97&&Math.abs(c.y)<.95;w.textContent!==m.text&&(w.textContent=m.text);let d=Math.min((c.x+1)/2*t+12,t-w.offsetWidth-10);w.style.transform=`translate(${d}px,${(1-c.y)/2*e}px)`,w.style.opacity=p?Be(m.a,0,1):0});for(let m=r.labels.length;m<i.tags.children.length;m++)i.tags.children[m].style.opacity=0}},pr=i=>{if(!i.note)return;let t=i.run.note();i.note.textContent!==t&&(i.note.textContent=t),i.btns.forEach((e,n)=>{let s=i.run.on?i.run.on(n):i.run.active?n<3&&i.run.active()===n:null;s!=null&&e.setAttribute("aria-pressed",s)}),i.run.wantsDraw&&i.el.classList.toggle("drawing",i.run.wantsDraw())},t0=()=>{let i=xs.filter(e=>e.seen&&e.w&&e.el.isConnected),t=i.filter(e=>e.full).sort((e,n)=>n.ratio-e.ratio)[0];return i.filter(e=>!e.full||e===t)},qh=i=>{Da=0;let t=t0();if(!t.length||document.hidden){dr=0;return}let e=Math.min(.05,dr?(i-dr)/1e3:.016);dr=i,ll+=e,t.forEach(n=>{n.run.step(e),Ra(n)}),ll>.2&&(ll=0,t.forEach(pr)),Da=requestAnimationFrame(qh)},mr=()=>{!Da&&!ms.matches&&(dr=0,Da=requestAnimationFrame(qh))},cl=(i,t=3)=>{if(i.w){for(let e=0;e<t*25;e++)i.run.step(.04,!0);Ra(i),pr(i)}},e0=i=>{let t=i.el.clientWidth,e=i.el.clientHeight;if(!t||!e)return;let n=i.s=Math.min(devicePixelRatio||1,i.full?Math.min(2,Math.sqrt(26e5/(t*e))):2);i.w=t,i.h=e,i.cv.width=Math.round(t*n),i.cv.height=Math.round(e*n),ms.matches?cl(i):i.seen&&(i.run.step(.001,!0),Ra(i))},Jh=new IntersectionObserver(i=>{i.forEach(t=>{let e=xs.find(n=>n.el===t.target);e&&(e.seen=t.isIntersecting,e.ratio=t.intersectionRatio)}),mr()},{threshold:[0,.15,.3,.45,.6,.75,.9]}),Kh=new ResizeObserver(i=>{i.forEach(t=>{let e=xs.find(n=>n.el===t.target);e&&e0(e)}),mr()});document.addEventListener("visibilitychange",mr);var n0=i=>{let t=null,e=0,n=o=>{let a=i.el.getBoundingClientRect();return[(o.clientX-a.left)/a.width*2-1,1-(o.clientY-a.top)/a.height*2]},s=()=>{ms.matches&&cl(i,1.2),mr()};i.el.addEventListener("pointerdown",o=>{o.button||(t={x:o.clientX,y:o.clientY,t:performance.now()},e=0,i.el.setPointerCapture(o.pointerId),i.run.down(...n(o)))}),i.el.addEventListener("pointermove",o=>{if(!t)return;let a=performance.now(),A=o.clientX-t.x,l=o.clientY-t.y;e+=Math.hypot(A,l),e>8&&i.box.classList.add("play"),i.run.drag(A/i.h*1.1,l/i.h*1.1,Math.max(.008,(a-t.t)/1e3),...n(o)),t={x:o.clientX,y:o.clientY,t:a},ms.matches&&(i.run.step(.001,!0),Ra(i))});let r=o=>{t&&(t=null,i.run.up(),o.type==="pointerup"&&e<8&&i.run.poke(...n(o)),s(),pr(i))};i.el.addEventListener("pointerup",r),i.el.addEventListener("pointercancel",r),i.btns=i.run.buttons.map(([o,a])=>{let A=document.createElement("button");return A.type="button",A.textContent=o,A.onclick=()=>{i.box.classList.add("play"),a(),s(),pr(i)},A}),i.box.querySelector(".ctl").replaceChildren(...i.btns)},i0=()=>{Jh.disconnect(),Kh.disconnect(),xs.forEach(i=>i.run.scene.traverse(t=>{t.geometry?.dispose(),t.material?.dispose?.()})),xs=[...document.querySelectorAll("[data-demo]")].map(i=>{let t=i.dataset.size==="full",e=jg[i.dataset.demo](!t&&i.dataset.size==="mini",!t),n=document.createElement("canvas"),s=i.closest(".stage"),r={el:i,cv:n,run:e,full:t,box:s,mini:i.dataset.size==="mini",btns:[],seen:!1,ratio:0,bg:new Dt(getComputedStyle(i).getPropertyValue("--bg").trim()||"#0c0c0e")};return e.scene.fog&&(e.scene.fog.color=r.bg),n.setAttribute("aria-hidden","true"),i.replaceChildren(n),e.ready=()=>{ms.matches&&cl(r,2)},r.shift=()=>t&&r.w>900?[.215,-.02]:null,t&&(r.tags=document.createElement("span"),r.tags.className="marks",r.tags.setAttribute("aria-hidden","true"),i.append(r.tags),r.note=s.querySelector(".note"),s.querySelector(".hint").textContent=e.hint,n0(r),pr(r)),r}),xs.forEach(i=>{Jh.observe(i.el),Kh.observe(i.el)})};window.LAB={scan:i0,wake:mr};})();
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
