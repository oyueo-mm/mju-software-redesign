(()=>{var zc=0,$A=1,Vc=2;var ji=1,Wc=2,Is=3,$n=0,Ve=1,Le=2,fi=0,Ds=1,We=2,tl=3,el=4,Yc=5;var $i=100,Jc=101,Kc=102,Xc=103,qc=104,Zc=200,jc=201,$c=202,th=203,nl=204,il=205,eh=206,nh=207,ih=208,sh=209,rh=210,oh=211,ah=212,Ah=213,lh=214,Uo=0,Fo=1,Lo=2,Ms=3,No=4,Qo=5,Oo=6,Go=7,sl=0,ch=1,hh=2,ti=0,_r=1,vr=2,yr=3,Er=4,Sr=5,Cr=6,Br=7;var rl=300,di=301,Ii=302,br=303,Tr=304,ko=1e3,Wn=1001,Ho=1002,Re=1003,fa=1004;var ol=1005;var un=1006,uh=1007;var ts=1008;var mn=1009,al=1010,Al=1011,Rs=1012,da=1013,On=1014,pn=1015,Ye=1016,pa=1017,ma=1018,es=1020,ll=35902,cl=35899,hl=1021,ul=1022,Gn=1023,Yn=1026,ei=1027,ga=1028,xa=1029,Di=1030,wa=1031;var Ma=1033,Ir=33776,Dr=33777,Rr=33778,Pr=33779,_a=35840,va=35841,ya=35842,Ea=35843,Sa=36196,Ca=37492,Ba=37496,ba=37488,Ta=37489,Ur=37490,Ia=37491,Da=37808,Ra=37809,Pa=37810,Ua=37811,Fa=37812,La=37813,Na=37814,Qa=37815,Oa=37816,Ga=37817,ka=37818,Ha=37819,za=37820,Va=37821,Wa=36492,Ya=36494,Ja=36495,Ka=36283,Xa=36284,Fr=36285,qa=36286;var er=2300,zo=2301,Ro=2302,zA=2303,VA=2400,WA=2401,YA=2402;var fh=3200;var Za=0,dh=1,pi="",ln="srgb",nr="srgb-linear",ir="linear",xe="srgb";var Po=7680;var ph=519,mh=512,gh=513,xh=514,fl=515,wh=516,Mh=517,dl=518,pl=519,_h=35044,ml=35048;var gl="300 es",bn=2e3,_s=2001;function tf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var ef={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(ef.Float16Array=Float16Array);function nf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function sr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function vh(){let i=sr("canvas");return i.style.display="block",i}var ac={},vs=null;function xl(...i){let t="THREE."+i.shift();vs?vs("log",t,...i):console.log(t,...i)}function yh(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Kt(...i){i=yh(i);let t="THREE."+i.shift();if(vs)vs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Jt(...i){i=yh(i);let t="THREE."+i.shift();if(vs)vs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Tn(...i){let t=i.join(" ");t in ac||(ac[t]=!0,Kt(...i))}function Eh(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Sh={[Uo]:Uo,[Lo]:Oo,[No]:No,[Ms]:Qo,[Fo]:Fo,[Oo]:Lo,[Go]:Go,[Qo]:Ms},Jn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},en=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var xA=Math.PI/180,Vo=180/Math.PI;function Lr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(en[i&255]+en[i>>8&255]+en[i>>16&255]+en[i>>24&255]+"-"+en[t&255]+en[t>>8&255]+"-"+en[t>>16&15|64]+en[t>>24&255]+"-"+en[e&63|128]+en[e>>8&255]+"-"+en[e>>16&255]+en[e>>24&255]+en[n&255]+en[n>>8&255]+en[n>>16&255]+en[n>>24&255]).toLowerCase()}function le(i,t,e){return Math.max(t,Math.min(e,i))}function sf(i,t){return(i%t+t)%t}function wA(i,t,e){return(1-e)*i+e*t}function ja(i){return Math.pow(2,Math.floor(Math.log2(i)))}function wl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function rf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=wl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function of(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=wl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var El=class El{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};El.prototype.isVector2=!0;var Ht=El,fn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let A=n[s+0],l=n[s+1],c=n[s+2],u=n[s+3],h=r[o+0],p=r[o+1],g=r[o+2],w=r[o+3];if(u!==w||A!==h||l!==p||c!==g){let f=A*h+l*p+c*g+u*w;f<0&&(h=-h,p=-p,g=-g,w=-w,f=-f);let d=1-a;if(f<.9995){let y=Math.acos(f),R=Math.sin(y);d=Math.sin(d*y)/R,a=Math.sin(a*y)/R,A=A*d+h*a,l=l*d+p*a,c=c*d+g*a,u=u*d+w*a}else{A=A*d+h*a,l=l*d+p*a,c=c*d+g*a,u=u*d+w*a;let y=1/Math.sqrt(A*A+l*l+c*c+u*u);A*=y,l*=y,c*=y,u*=y}}t[e]=A,t[e+1]=l,t[e+2]=c,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],A=n[s+1],l=n[s+2],c=n[s+3],u=r[o],h=r[o+1],p=r[o+2],g=r[o+3];return t[e]=a*g+c*u+A*p-l*h,t[e+1]=A*g+c*h+l*u-a*p,t[e+2]=l*g+c*p+a*h-A*u,t[e+3]=c*g-a*u-A*h-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,A=Math.sin,l=a(n/2),c=a(s/2),u=a(r/2),h=A(n/2),p=A(s/2),g=A(r/2);switch(o){case"XYZ":this._x=h*c*u+l*p*g,this._y=l*p*u-h*c*g,this._z=l*c*g+h*p*u,this._w=l*c*u-h*p*g;break;case"YXZ":this._x=h*c*u+l*p*g,this._y=l*p*u-h*c*g,this._z=l*c*g-h*p*u,this._w=l*c*u+h*p*g;break;case"ZXY":this._x=h*c*u-l*p*g,this._y=l*p*u+h*c*g,this._z=l*c*g+h*p*u,this._w=l*c*u-h*p*g;break;case"ZYX":this._x=h*c*u-l*p*g,this._y=l*p*u+h*c*g,this._z=l*c*g-h*p*u,this._w=l*c*u+h*p*g;break;case"YZX":this._x=h*c*u+l*p*g,this._y=l*p*u+h*c*g,this._z=l*c*g-h*p*u,this._w=l*c*u-h*p*g;break;case"XZY":this._x=h*c*u-l*p*g,this._y=l*p*u-h*c*g,this._z=l*c*g+h*p*u,this._w=l*c*u+h*p*g;break;default:Kt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],A=e[9],l=e[2],c=e[6],u=e[10],h=n+a+u;if(h>0){let p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(c-A)*p,this._y=(r-l)*p,this._z=(o-s)*p}else if(n>a&&n>u){let p=2*Math.sqrt(1+n-a-u);this._w=(c-A)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+l)/p}else if(a>u){let p=2*Math.sqrt(1+a-n-u);this._w=(r-l)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(A+c)/p}else{let p=2*Math.sqrt(1+u-n-a);this._w=(o-s)/p,this._x=(r+l)/p,this._y=(A+c)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(le(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,A=e._y,l=e._z,c=e._w;return this._x=n*c+o*a+s*l-r*A,this._y=s*c+o*A+r*a-n*l,this._z=r*c+o*l+n*A-s*a,this._w=o*c-n*a-s*A-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let A=1-e;if(a<.9995){let l=Math.acos(a),c=Math.sin(l);A=Math.sin(A*l)/c,e=Math.sin(e*l)/c,this._x=this._x*A+n*e,this._y=this._y*A+s*e,this._z=this._z*A+r*e,this._w=this._w*A+o*e,this._onChangeCallback()}else this._x=this._x*A+n*e,this._y=this._y*A+s*e,this._z=this._z*A+r*e,this._w=this._w*A+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Sl=class Sl{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ac.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ac.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,A=t.w,l=2*(o*s-a*n),c=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+A*l+o*u-a*c,this.y=n+A*c+a*l-r*u,this.z=s+A*u+r*c-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,A=e.z;return this.x=s*A-r*a,this.y=r*o-n*A,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return MA.copy(this).projectOnVector(t),this.sub(MA)}reflect(t){return this.sub(MA.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Sl.prototype.isVector3=!0;var J=Sl,MA=new J,Ac=new fn,Cl=class Cl{constructor(t,e,n,s,r,o,a,A,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,A,l)}set(t,e,n,s,r,o,a,A,l){let c=this.elements;return c[0]=t,c[1]=s,c[2]=a,c[3]=e,c[4]=r,c[5]=A,c[6]=n,c[7]=o,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],A=n[6],l=n[1],c=n[4],u=n[7],h=n[2],p=n[5],g=n[8],w=s[0],f=s[3],d=s[6],y=s[1],R=s[4],T=s[7],E=s[2],_=s[5],m=s[8];return r[0]=o*w+a*y+A*E,r[3]=o*f+a*R+A*_,r[6]=o*d+a*T+A*m,r[1]=l*w+c*y+u*E,r[4]=l*f+c*R+u*_,r[7]=l*d+c*T+u*m,r[2]=h*w+p*y+g*E,r[5]=h*f+p*R+g*_,r[8]=h*d+p*T+g*m,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],A=t[6],l=t[7],c=t[8];return e*o*c-e*a*l-n*r*c+n*a*A+s*r*l-s*o*A}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],A=t[6],l=t[7],c=t[8],u=c*o-a*l,h=a*A-c*r,p=l*r-o*A,g=e*u+n*h+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let w=1/g;return t[0]=u*w,t[1]=(s*l-c*n)*w,t[2]=(a*n-s*o)*w,t[3]=h*w,t[4]=(c*e-s*A)*w,t[5]=(s*r-a*e)*w,t[6]=p*w,t[7]=(n*A-l*e)*w,t[8]=(o*e-n*r)*w,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let A=Math.cos(r),l=Math.sin(r);return this.set(n*A,n*l,-n*(A*o+l*a)+o+t,-s*l,s*A,-s*(-l*o+A*a)+a+e,0,0,1),this}scale(t,e){return Tn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(_A.makeScale(t,e)),this}rotate(t){return Tn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(_A.makeRotation(-t)),this}translate(t,e){return Tn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(_A.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Cl.prototype.isMatrix3=!0;var jt=Cl,_A=new jt,lc=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),cc=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function af(){let i={enabled:!0,workingColorSpace:nr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===xe&&(s.r=ci(s.r),s.g=ci(s.g),s.b=ci(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===xe&&(s.r=ws(s.r),s.g=ws(s.g),s.b=ws(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===pi?ir:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[nr]:{primaries:t,whitePoint:n,transfer:ir,toXYZ:lc,fromXYZ:cc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ln},outputColorSpaceConfig:{drawingBufferColorSpace:ln}},[ln]:{primaries:t,whitePoint:n,transfer:xe,toXYZ:lc,fromXYZ:cc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ln}}}),i}var Ae=af();function ci(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ws(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var rs,Wo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{rs===void 0&&(rs=sr("canvas")),rs.width=t.width,rs.height=t.height;let s=rs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=rs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=sr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ci(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ci(e[n]/255)*255):e[n]=ci(e[n]);return{data:e,width:t.width,height:t.height}}else return Kt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Af=0,ys=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Af++}),this.uuid=Lr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(vA(s[o].image)):r.push(vA(s[o]))}else r=vA(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function vA(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Wo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Kt("Texture: Unable to serialize Texture."),{})}var lf=0,yA=new J,dn=class i extends Jn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Wn,s=Wn,r=un,o=ts,a=Gn,A=mn,l=i.DEFAULT_ANISOTROPY,c=pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lf++}),this.uuid=Lr(),this.name="",this.source=new ys(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=A,this.offset=new Ht(0,0),this.repeat=new Ht(1,1),this.center=new Ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(yA).x}get height(){return this.source.getSize(yA).y}get depth(){return this.source.getSize(yA).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Kt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Kt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==rl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ko:t.x=t.x-Math.floor(t.x);break;case Wn:t.x=t.x<0?0:1;break;case Ho:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ko:t.y=t.y-Math.floor(t.y);break;case Wn:t.y=t.y<0?0:1;break;case Ho:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};dn.DEFAULT_IMAGE=null;dn.DEFAULT_MAPPING=rl;dn.DEFAULT_ANISOTROPY=1;var Bl=class Bl{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=le(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,A=t.elements,l=A[0],c=A[4],u=A[8],h=A[1],p=A[5],g=A[9],w=A[2],f=A[6],d=A[10];if(Math.abs(c-h)<.01&&Math.abs(u-w)<.01&&Math.abs(g-f)<.01){if(Math.abs(c+h)<.1&&Math.abs(u+w)<.1&&Math.abs(g+f)<.1&&Math.abs(l+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let R=(l+1)/2,T=(p+1)/2,E=(d+1)/2,_=(c+h)/4,m=(u+w)/4,x=(g+f)/4;return R>T&&R>E?R<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(R),s=_/n,r=m/n):T>E?T<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),n=_/s,r=x/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=m/r,s=x/r),this.set(n,s,r,e),this}let y=Math.sqrt((f-g)*(f-g)+(u-w)*(u-w)+(h-c)*(h-c));return Math.abs(y)<.001&&(y=1),this.x=(f-g)/y,this.y=(u-w)/y,this.z=(h-c)/y,this.w=Math.acos((l+p+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this.w=le(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this.w=le(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Bl.prototype.isVector4=!0;var de=Bl,Yo=class extends Jn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:un,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new de(0,0,t,e),this.scissorTest=!1,this.viewport=new de(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new dn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:un,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],A=a.images?a.images[0]:a.image;A.width=t,A.height=e,A.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=A.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ys(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ne=class extends Yo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},rr=class extends dn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Re,this.minFilter=Re,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Jo=class extends dn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Re,this.minFilter=Re,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ua=class ua{constructor(t,e,n,s,r,o,a,A,l,c,u,h,p,g,w,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,A,l,c,u,h,p,g,w,f)}set(t,e,n,s,r,o,a,A,l,c,u,h,p,g,w,f){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=A,d[2]=l,d[6]=c,d[10]=u,d[14]=h,d[3]=p,d[7]=g,d[11]=w,d[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ua().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/os.setFromMatrixColumn(t,0).length(),r=1/os.setFromMatrixColumn(t,1).length(),o=1/os.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),A=Math.cos(s),l=Math.sin(s),c=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let h=o*c,p=o*u,g=a*c,w=a*u;e[0]=A*c,e[4]=-A*u,e[8]=l,e[1]=p+g*l,e[5]=h-w*l,e[9]=-a*A,e[2]=w-h*l,e[6]=g+p*l,e[10]=o*A}else if(t.order==="YXZ"){let h=A*c,p=A*u,g=l*c,w=l*u;e[0]=h+w*a,e[4]=g*a-p,e[8]=o*l,e[1]=o*u,e[5]=o*c,e[9]=-a,e[2]=p*a-g,e[6]=w+h*a,e[10]=o*A}else if(t.order==="ZXY"){let h=A*c,p=A*u,g=l*c,w=l*u;e[0]=h-w*a,e[4]=-o*u,e[8]=g+p*a,e[1]=p+g*a,e[5]=o*c,e[9]=w-h*a,e[2]=-o*l,e[6]=a,e[10]=o*A}else if(t.order==="ZYX"){let h=o*c,p=o*u,g=a*c,w=a*u;e[0]=A*c,e[4]=g*l-p,e[8]=h*l+w,e[1]=A*u,e[5]=w*l+h,e[9]=p*l-g,e[2]=-l,e[6]=a*A,e[10]=o*A}else if(t.order==="YZX"){let h=o*A,p=o*l,g=a*A,w=a*l;e[0]=A*c,e[4]=w-h*u,e[8]=g*u+p,e[1]=u,e[5]=o*c,e[9]=-a*c,e[2]=-l*c,e[6]=p*u+g,e[10]=h-w*u}else if(t.order==="XZY"){let h=o*A,p=o*l,g=a*A,w=a*l;e[0]=A*c,e[4]=-u,e[8]=l*c,e[1]=h*u+w,e[5]=o*c,e[9]=p*u-g,e[2]=g*u-p,e[6]=a*c,e[10]=w*u+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(cf,t,hf)}lookAt(t,e,n){let s=this.elements;return wn.subVectors(t,e),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),vi.crossVectors(n,wn),vi.lengthSq()===0&&(Math.abs(n.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),vi.crossVectors(n,wn)),vi.normalize(),eo.crossVectors(wn,vi),s[0]=vi.x,s[4]=eo.x,s[8]=wn.x,s[1]=vi.y,s[5]=eo.y,s[9]=wn.y,s[2]=vi.z,s[6]=eo.z,s[10]=wn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],A=n[8],l=n[12],c=n[1],u=n[5],h=n[9],p=n[13],g=n[2],w=n[6],f=n[10],d=n[14],y=n[3],R=n[7],T=n[11],E=n[15],_=s[0],m=s[4],x=s[8],M=s[12],v=s[1],S=s[5],U=s[9],B=s[13],P=s[2],D=s[6],k=s[10],F=s[14],O=s[3],N=s[7],W=s[11],Q=s[15];return r[0]=o*_+a*v+A*P+l*O,r[4]=o*m+a*S+A*D+l*N,r[8]=o*x+a*U+A*k+l*W,r[12]=o*M+a*B+A*F+l*Q,r[1]=c*_+u*v+h*P+p*O,r[5]=c*m+u*S+h*D+p*N,r[9]=c*x+u*U+h*k+p*W,r[13]=c*M+u*B+h*F+p*Q,r[2]=g*_+w*v+f*P+d*O,r[6]=g*m+w*S+f*D+d*N,r[10]=g*x+w*U+f*k+d*W,r[14]=g*M+w*B+f*F+d*Q,r[3]=y*_+R*v+T*P+E*O,r[7]=y*m+R*S+T*D+E*N,r[11]=y*x+R*U+T*k+E*W,r[15]=y*M+R*B+T*F+E*Q,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],A=t[9],l=t[13],c=t[2],u=t[6],h=t[10],p=t[14],g=t[3],w=t[7],f=t[11],d=t[15],y=A*p-l*h,R=a*p-l*u,T=a*h-A*u,E=o*p-l*c,_=o*h-A*c,m=o*u-a*c;return e*(w*y-f*R+d*T)-n*(g*y-f*E+d*_)+s*(g*R-w*E+d*m)-r*(g*T-w*_+f*m)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],A=t[2],l=t[6],c=t[10];return e*(o*c-a*l)-n*(r*c-a*A)+s*(r*l-o*A)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],A=t[6],l=t[7],c=t[8],u=t[9],h=t[10],p=t[11],g=t[12],w=t[13],f=t[14],d=t[15],y=e*a-n*o,R=e*A-s*o,T=e*l-r*o,E=n*A-s*a,_=n*l-r*a,m=s*l-r*A,x=c*w-u*g,M=c*f-h*g,v=c*d-p*g,S=u*f-h*w,U=u*d-p*w,B=h*d-p*f,P=y*B-R*U+T*S+E*v-_*M+m*x;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/P;return t[0]=(a*B-A*U+l*S)*D,t[1]=(s*U-n*B-r*S)*D,t[2]=(w*m-f*_+d*E)*D,t[3]=(h*_-u*m-p*E)*D,t[4]=(A*v-o*B-l*M)*D,t[5]=(e*B-s*v+r*M)*D,t[6]=(f*T-g*m-d*R)*D,t[7]=(c*m-h*T+p*R)*D,t[8]=(o*U-a*v+l*x)*D,t[9]=(n*v-e*U-r*x)*D,t[10]=(g*_-w*T+d*y)*D,t[11]=(u*T-c*_-p*y)*D,t[12]=(a*M-o*S-A*x)*D,t[13]=(e*S-n*M+s*x)*D,t[14]=(w*R-g*E-f*y)*D,t[15]=(c*E-u*R+h*y)*D,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,A=t.z,l=r*o,c=r*a;return this.set(l*o+n,l*a-s*A,l*A+s*a,0,l*a+s*A,c*a+n,c*A-s*o,0,l*A-s*a,c*A+s*o,r*A*A+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,A=e._w,l=r+r,c=o+o,u=a+a,h=r*l,p=r*c,g=r*u,w=o*c,f=o*u,d=a*u,y=A*l,R=A*c,T=A*u,E=n.x,_=n.y,m=n.z;return s[0]=(1-(w+d))*E,s[1]=(p+T)*E,s[2]=(g-R)*E,s[3]=0,s[4]=(p-T)*_,s[5]=(1-(h+d))*_,s[6]=(f+y)*_,s[7]=0,s[8]=(g+R)*m,s[9]=(f-y)*m,s[10]=(1-(h+w))*m,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=os.set(s[0],s[1],s[2]).length(),a=os.set(s[4],s[5],s[6]).length(),A=os.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Pn.copy(this);let l=1/o,c=1/a,u=1/A;return Pn.elements[0]*=l,Pn.elements[1]*=l,Pn.elements[2]*=l,Pn.elements[4]*=c,Pn.elements[5]*=c,Pn.elements[6]*=c,Pn.elements[8]*=u,Pn.elements[9]*=u,Pn.elements[10]*=u,e.setFromRotationMatrix(Pn),n.x=o,n.y=a,n.z=A,this}makePerspective(t,e,n,s,r,o,a=bn,A=!1){let l=this.elements,c=2*r/(e-t),u=2*r/(n-s),h=(e+t)/(e-t),p=(n+s)/(n-s),g,w;if(A)g=r/(o-r),w=o*r/(o-r);else if(a===bn)g=-(o+r)/(o-r),w=-2*o*r/(o-r);else if(a===_s)g=-o/(o-r),w=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=w,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=bn,A=!1){let l=this.elements,c=2/(e-t),u=2/(n-s),h=-(e+t)/(e-t),p=-(n+s)/(n-s),g,w;if(A)g=1/(o-r),w=o/(o-r);else if(a===bn)g=-2/(o-r),w=-(o+r)/(o-r);else if(a===_s)g=-1/(o-r),w=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=u,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=w,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};ua.prototype.isMatrix4=!0;var ee=ua,os=new J,Pn=new ee,cf=new J(0,0,0),hf=new J(1,1,1),vi=new J,eo=new J,wn=new J,hc=new ee,uc=new fn,Nn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],A=s[1],l=s[5],c=s[9],u=s[2],h=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(le(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-le(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(A,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(le(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(A,r));break;case"ZYX":this._y=Math.asin(-le(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(A,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(le(A,-1,1)),Math.abs(A)<.9999999?(this._x=Math.atan2(-c,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-le(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-c,p),this._y=0);break;default:Kt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return hc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(hc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return uc.setFromEuler(this),this.setFromQuaternion(uc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Nn.DEFAULT_ORDER="XYZ";var Es=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},uf=0,fc=new J,as=new fn,ri=new ee,no=new J,Ks=new J,ff=new J,df=new fn,dc=new J(1,0,0),pc=new J(0,1,0),mc=new J(0,0,1),gc={type:"added"},pf={type:"removed"},As={type:"childadded",child:null},EA={type:"childremoved",child:null},SA=!0,CA=!0,be=class i extends Jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:uf++}),this.uuid=Lr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new J,e=new Nn,n=new fn,s=new J(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ee},normalMatrix:{value:new jt}}),this.matrix=new ee,this.matrixWorld=new ee,this.matrixAutoUpdate=SA,this.matrixWorldAutoUpdate=CA,this.matrixWorldNeedsUpdate=!1,this.layers=new Es,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return as.setFromAxisAngle(t,e),this.quaternion.multiply(as),this}rotateOnWorldAxis(t,e){return as.setFromAxisAngle(t,e),this.quaternion.premultiply(as),this}rotateX(t){return this.rotateOnAxis(dc,t)}rotateY(t){return this.rotateOnAxis(pc,t)}rotateZ(t){return this.rotateOnAxis(mc,t)}translateOnAxis(t,e){return fc.copy(t).applyQuaternion(this.quaternion),this.position.add(fc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(dc,t)}translateY(t){return this.translateOnAxis(pc,t)}translateZ(t){return this.translateOnAxis(mc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ri.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?no.copy(t):no.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ks.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ri.lookAt(Ks,no,this.up):ri.lookAt(no,Ks,this.up),this.quaternion.setFromRotationMatrix(ri),s&&(ri.extractRotation(s.matrixWorld),as.setFromRotationMatrix(ri),this.quaternion.premultiply(as.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Jt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(gc),As.child=t,this.dispatchEvent(As),As.child=null):Jt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(pf),EA.child=t,this.dispatchEvent(EA),EA.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ri.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ri.multiply(t.parent.matrixWorld)),t.applyMatrix4(ri),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(gc),As.child=t,this.dispatchEvent(As),As.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ks,t,ff),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ks,df,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,A){return a[A.uuid]===void 0&&(a[A.uuid]=A.toJSON(t)),A.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let A=a.shapes;if(Array.isArray(A))for(let l=0,c=A.length;l<c;l++){let u=A[l];r(t.shapes,u)}else r(t.shapes,A)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let A=0,l=this.material.length;A<l;A++)a.push(r(t.materials,this.material[A]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let A=this.animations[a];s.animations.push(r(t.animations,A))}}if(e){let a=o(t.geometries),A=o(t.materials),l=o(t.textures),c=o(t.images),u=o(t.shapes),h=o(t.skeletons),p=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),A.length>0&&(n.materials=A),l.length>0&&(n.textures=l),c.length>0&&(n.images=c),u.length>0&&(n.shapes=u),h.length>0&&(n.skeletons=h),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let A=[];for(let l in a){let c=a[l];delete c.metadata,A.push(c)}return A}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Tn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),SA}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Tn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),SA=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Tn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),CA}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Tn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),CA=t}};be.DEFAULT_UP=new J(0,1,0);var hn=class extends be{constructor(){super(),this.isGroup=!0,this.type="Group"}},mf={type:"move"},Ss=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new hn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new hn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new hn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,A=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let w of t.hand.values()){let f=e.getJointPose(w,n),d=this._getHandJoint(l,w);f!==null&&(d.matrix.fromArray(f.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=f.radius),d.visible=f!==null}let c=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],h=c.position.distanceTo(u.position),p=.02,g=.005;l.inputState.pinching&&h>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&h<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else A!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(A.matrix.fromArray(r.transform.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale),A.matrixWorldNeedsUpdate=!0,r.linearVelocity?(A.hasLinearVelocity=!0,A.linearVelocity.copy(r.linearVelocity)):A.hasLinearVelocity=!1,r.angularVelocity?(A.hasAngularVelocity=!0,A.angularVelocity.copy(r.angularVelocity)):A.hasAngularVelocity=!1,A.eventsEnabled&&A.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(mf)))}return a!==null&&(a.visible=s!==null),A!==null&&(A.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new hn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Ch={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Un={h:0,s:0,l:0},Qi={h:0,s:0,l:0};function BA(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var St=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ln){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ae.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ae.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Ae.workingColorSpace){if(t=sf(t,1),e=le(e,0,1),n=le(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=BA(o,r,t+1/3),this.g=BA(o,r,t),this.b=BA(o,r,t-1/3)}return Ae.colorSpaceToWorking(this,s),this}setStyle(t,e=ln){function n(r){r!==void 0&&parseFloat(r)<1&&Kt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Kt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Kt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ln){let n=Ch[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Kt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ci(t.r),this.g=ci(t.g),this.b=ci(t.b),this}copyLinearToSRGB(t){return this.r=ws(t.r),this.g=ws(t.g),this.b=ws(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ln){return Ae.workingToColorSpace(nn.copy(this),t),Math.round(le(nn.r*255,0,255))*65536+Math.round(le(nn.g*255,0,255))*256+Math.round(le(nn.b*255,0,255))}getHexString(t=ln){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ae.workingColorSpace){Ae.workingToColorSpace(nn.copy(this),e);let n=nn.r,s=nn.g,r=nn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),A,l,c=(a+o)/2;if(a===o)A=0,l=0;else{let u=o-a;switch(l=c<=.5?u/(o+a):u/(2-o-a),o){case n:A=(s-r)/u+(s<r?6:0);break;case s:A=(r-n)/u+2;break;case r:A=(n-s)/u+4;break}A/=6}return t.h=A,t.s=l,t.l=c,t}getRGB(t,e=Ae.workingColorSpace){return Ae.workingToColorSpace(nn.copy(this),e),t.r=nn.r,t.g=nn.g,t.b=nn.b,t}getStyle(t=ln){Ae.workingToColorSpace(nn.copy(this),t);let e=nn.r,n=nn.g,s=nn.b;return t!==ln?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Un),this.setHSL(Un.h+t,Un.s+e,Un.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Un),t.getHSL(Qi),Un.s===0&&(Un.h=Qi.h),Qi.s===0&&(Qi.h=Un.h);let n=wA(Un.h,Qi.h,e),s=wA(Un.s,Qi.s,e),r=wA(Un.l,Qi.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},nn=new St;St.NAMES=Ch;var or=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new St(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Kn=class extends be{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Nn,this.environmentIntensity=1,this.environmentRotation=new Nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Fn=new J,oi=new J,bA=new J,ai=new J,ls=new J,cs=new J,xc=new J,TA=new J,IA=new J,DA=new J,RA=new de,PA=new de,UA=new de,ar=class i{constructor(t=new J,e=new J,n=new J){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Fn.subVectors(t,e),s.cross(Fn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Fn.subVectors(s,e),oi.subVectors(n,e),bA.subVectors(t,e);let o=Fn.dot(Fn),a=Fn.dot(oi),A=Fn.dot(bA),l=oi.dot(oi),c=oi.dot(bA),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let h=1/u,p=(l*A-a*c)*h,g=(o*c-a*A)*h;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ai)===null?!1:ai.x>=0&&ai.y>=0&&ai.x+ai.y<=1}static getInterpolation(t,e,n,s,r,o,a,A){return this.getBarycoord(t,e,n,s,ai)===null?(A.x=0,A.y=0,"z"in A&&(A.z=0),"w"in A&&(A.w=0),null):(A.setScalar(0),A.addScaledVector(r,ai.x),A.addScaledVector(o,ai.y),A.addScaledVector(a,ai.z),A)}static getInterpolatedAttribute(t,e,n,s,r,o){return RA.setScalar(0),PA.setScalar(0),UA.setScalar(0),RA.fromBufferAttribute(t,e),PA.fromBufferAttribute(t,n),UA.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(RA,r.x),o.addScaledVector(PA,r.y),o.addScaledVector(UA,r.z),o}static isFrontFacing(t,e,n,s){return Fn.subVectors(n,e),oi.subVectors(t,e),Fn.cross(oi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Fn.subVectors(this.c,this.b),oi.subVectors(this.a,this.b),Fn.cross(oi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;ls.subVectors(s,n),cs.subVectors(r,n),TA.subVectors(t,n);let A=ls.dot(TA),l=cs.dot(TA);if(A<=0&&l<=0)return e.copy(n);IA.subVectors(t,s);let c=ls.dot(IA),u=cs.dot(IA);if(c>=0&&u<=c)return e.copy(s);let h=A*u-c*l;if(h<=0&&A>=0&&c<=0&&A-c>0)return o=A/(A-c),e.copy(n).addScaledVector(ls,o);DA.subVectors(t,r);let p=ls.dot(DA),g=cs.dot(DA);if(g>=0&&p<=g)return e.copy(r);let w=p*l-A*g;if(w<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(cs,a);let f=c*g-p*u;if(f<=0&&u-c>=0&&p-g>=0)return xc.subVectors(r,s),a=(u-c)/(u-c+(p-g)),e.copy(s).addScaledVector(xc,a);let d=1/(f+w+h);return o=w*d,a=h*d,e.copy(n).addScaledVector(ls,o).addScaledVector(cs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Xn=class{constructor(t=new J(1/0,1/0,1/0),e=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ln.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ln.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ln.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ln):Ln.fromBufferAttribute(r,o),Ln.applyMatrix4(t.matrixWorld),this.expandByPoint(Ln);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),io.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),io.copy(n.boundingBox)),io.applyMatrix4(t.matrixWorld),this.union(io)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Ln),Ln.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Xs),so.subVectors(this.max,Xs),hs.subVectors(t.a,Xs),us.subVectors(t.b,Xs),fs.subVectors(t.c,Xs),!FA(gf,hs,us,fs,so)))return!1;yi.subVectors(us,hs),Ei.subVectors(fs,us),Oi.subVectors(hs,fs);let e=[0,-yi.z,yi.y,0,-Ei.z,Ei.y,0,-Oi.z,Oi.y,yi.z,0,-yi.x,Ei.z,0,-Ei.x,Oi.z,0,-Oi.x,-yi.y,yi.x,0,-Ei.y,Ei.x,0,-Oi.y,Oi.x,0];return FA(e,hs,us,fs,so)?(ro.crossVectors(yi,Ei),e=[ro.x,ro.y,ro.z],FA(e,hs,us,fs,so)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ln).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ln).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ai),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ai=[new J,new J,new J,new J,new J,new J,new J,new J],Ln=new J,io=new Xn,hs=new J,us=new J,fs=new J,yi=new J,Ei=new J,Oi=new J,Xs=new J,so=new J,ro=new J,Gi=new J,gf=[1,0,0,0,1,0,0,0,1];function FA(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Gi.fromArray(i,r);let a=s.x*Math.abs(Gi.x)+s.y*Math.abs(Gi.y)+s.z*Math.abs(Gi.z),A=t.dot(Gi),l=e.dot(Gi),c=n.dot(Gi);if(Math.max(-Math.max(A,l,c),Math.min(A,l,c))>a)return!1}return!0}var ke=new J,oo=new Ht,xf=0,Fe=class extends Jn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:xf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=_h,this.updateRanges=[],this.gpuType=pn,this.version=0,this._normalizationScale=t!==void 0?wl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)oo.fromBufferAttribute(this,e),oo.applyMatrix3(t),this.setXY(e,oo.x,oo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix3(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix4(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyNormalMatrix(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.transformDirection(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):rf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):of(t,this.array)}};var zi=class extends Fe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Vi=class extends Fe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ge=class extends Fe{constructor(t,e,n){super(new Float32Array(t),e,n)}},wf=new Xn,qs=new J,LA=new J,qn=class{constructor(t=new J,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):wf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;qs.subVectors(t,this.center);let e=qs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(qs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(LA.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(qs.copy(t.center).add(LA)),this.expandByPoint(qs.copy(t.center).sub(LA))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Mf=0,Bn=new ee,NA=new be,ds=new J,Mn=new Xn,Zs=new Xn,zn=new J,ao=new J,Ao=new J,Ie=class i extends Jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Mf++}),this.uuid=Lr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(tf(t)?Vi:zi)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Bn.makeRotationFromQuaternion(t),this.applyMatrix4(Bn),this}rotateX(t){return Bn.makeRotationX(t),this.applyMatrix4(Bn),this}rotateY(t){return Bn.makeRotationY(t),this.applyMatrix4(Bn),this}rotateZ(t){return Bn.makeRotationZ(t),this.applyMatrix4(Bn),this}translate(t,e,n){return Bn.makeTranslation(t,e,n),this.applyMatrix4(Bn),this}scale(t,e,n){return Bn.makeScale(t,e,n),this.applyMatrix4(Bn),this}lookAt(t){return NA.lookAt(t),NA.updateMatrix(),this.applyMatrix4(NA.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ds).negate(),this.translate(ds.x,ds.y,ds.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ge(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Kt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Mn.setFromBufferAttribute(r),this.morphTargetsRelative?(ao.addVectors(this.boundingBox.min,Mn.min),Ao.addVectors(this.boundingBox.max,Mn.max),this.boundingBox.expandByPoint(ao),this.boundingBox.expandByPoint(Ao)):(this.boundingBox.expandByPoint(Mn.min),this.boundingBox.expandByPoint(Mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Jt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new J,1/0);return}if(t){let n=this.boundingSphere.center;if(Mn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Zs.setFromBufferAttribute(a),this.morphTargetsRelative?(ao.addVectors(Mn.min,Zs.min),Ao.addVectors(Mn.max,Zs.max),Mn.expandByPoint(ao),Mn.expandByPoint(Ao)):(Mn.expandByPoint(Zs.min),Mn.expandByPoint(Zs.max))}Mn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)zn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(zn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],A=this.morphTargetsRelative;for(let l=0,c=a.count;l<c;l++)zn.fromBufferAttribute(a,l),A&&(ds.fromBufferAttribute(t,l),zn.add(ds)),s=Math.max(s,n.distanceToSquared(zn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Jt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Jt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Fe(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],A=[],l=new Uint8Array(n.count);for(let M=0;M<n.count;M++)a[M]=new J,A[M]=new J;let c=new J,u=new J,h=new J,p=new Ht,g=new Ht,w=new Ht,f=new J,d=new J;function y(M,v,S){l[M]=l[v]=l[S]=1,c.fromBufferAttribute(n,M),u.fromBufferAttribute(n,v),h.fromBufferAttribute(n,S),p.fromBufferAttribute(r,M),g.fromBufferAttribute(r,v),w.fromBufferAttribute(r,S),u.sub(c),h.sub(c),g.sub(p),w.sub(p);let U=1/(g.x*w.y-w.x*g.y);isFinite(U)&&(f.copy(u).multiplyScalar(w.y).addScaledVector(h,-g.y).multiplyScalar(U),d.copy(h).multiplyScalar(g.x).addScaledVector(u,-w.x).multiplyScalar(U),a[M].add(f),a[v].add(f),a[S].add(f),A[M].add(d),A[v].add(d),A[S].add(d))}let R=this.groups;R.length===0&&(R=[{start:0,count:t.count}]);for(let M=0,v=R.length;M<v;++M){let S=R[M],U=S.start,B=S.count;for(let P=U,D=Math.min(t.count,U+B);P<D;P+=3)y(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let T=new J,E=new J,_=new J,m=new J;function x(M){_.fromBufferAttribute(s,M),m.copy(_);let v=a[M];T.copy(v),T.sub(_.multiplyScalar(_.dot(v))).normalize(),T.lengthSq()===0&&(Math.abs(m.x)<.9?T.set(1,0,0):T.set(0,1,0),T.crossVectors(m,T).normalize()),E.crossVectors(m,v);let U=E.dot(A[M])<0?-1:1;o.setXYZW(M,T.x,T.y,T.z,U)}for(let M=0,v=n.count;M<v;++M)l[M]&&x(M);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Fe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,p=n.count;h<p;h++)n.setXYZ(h,0,0,0);let s=new J,r=new J,o=new J,a=new J,A=new J,l=new J,c=new J,u=new J;if(t)for(let h=0,p=t.count;h<p;h+=3){let g=t.getX(h+0),w=t.getX(h+1),f=t.getX(h+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,w),o.fromBufferAttribute(e,f),c.subVectors(o,r),u.subVectors(s,r),c.cross(u),a.fromBufferAttribute(n,g),A.fromBufferAttribute(n,w),l.fromBufferAttribute(n,f),a.add(c),A.add(c),l.add(c),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(w,A.x,A.y,A.z),n.setXYZ(f,l.x,l.y,l.z)}else for(let h=0,p=e.count;h<p;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),o.fromBufferAttribute(e,h+2),c.subVectors(o,r),u.subVectors(s,r),c.cross(u),n.setXYZ(h+0,c.x,c.y,c.z),n.setXYZ(h+1,c.x,c.y,c.z),n.setXYZ(h+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)zn.fromBufferAttribute(t,e),zn.normalize(),t.setXYZ(e,zn.x,zn.y,zn.z)}toNonIndexed(){function t(a,A){let l=a.array,c=a.itemSize,u=a.normalized,h=new l.constructor(A.length*c),p=0,g=0;for(let w=0,f=A.length;w<f;w++){a.isInterleavedBufferAttribute?p=A[w]*a.data.stride+a.offset:p=A[w]*c;for(let d=0;d<c;d++)h[g++]=l[p++]}return new Fe(h,c,u)}if(this.index===null)return Kt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let A=s[a],l=t(A,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let A=[],l=r[a];for(let c=0,u=l.length;c<u;c++){let h=l[c],p=t(h,n);A.push(p)}e.morphAttributes[a]=A}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,A=o.length;a<A;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let A=this.parameters;for(let l in A)A[l]!==void 0&&(t[l]=A[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let A in n){let l=n[A];t.data.attributes[A]=l.toJSON(t.data)}let s={},r=!1;for(let A in this.morphAttributes){let l=this.morphAttributes[A],c=[];for(let u=0,h=l.length;u<h;u++){let p=l[u];c.push(p.toJSON(t.data))}c.length>0&&(s[A]=c,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let c=s[l];this.setAttribute(l,c.clone(e))}let r=t.morphAttributes;for(let l in r){let c=[],u=r[l];for(let h=0,p=u.length;h<p;h++)c.push(u[h].clone(e));this.morphAttributes[l]=c}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,c=o.length;l<c;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let A=t.boundingSphere;return A!==null&&(this.boundingSphere=A.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var QA=new J,_f=new J,vf=new jt,cn=class{constructor(t=new J(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=QA.subVectors(n,e).cross(_f.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(QA),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||vf.getNormalMatrix(t),s=this.coplanarPoint(QA).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},yf=0,Qn=class extends Jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yf++}),this.uuid=Lr(),this.name="",this.type="Material",this.blending=Ds,this.side=$n,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nl,this.blendDst=il,this.blendEquation=$i,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new St(0,0,0),this.blendAlpha=0,this.depthFunc=Ms,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ph,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Po,this.stencilZFail=Po,this.stencilZPass=Po,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Kt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Kt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let A=r[a];delete A.metadata,o.push(A)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new St().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new cn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ht().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ht().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var li=new J,OA=new J,lo=new J,co=new J,Wi=class{constructor(t=new J,e=new J(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,li)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=li.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(li.copy(this.origin).addScaledVector(this.direction,e),li.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){OA.copy(t).add(e).multiplyScalar(.5),lo.copy(e).sub(t).normalize(),co.copy(this.origin).sub(OA);let r=t.distanceTo(e)*.5,o=-this.direction.dot(lo),a=co.dot(this.direction),A=-co.dot(lo),l=co.lengthSq(),c=Math.abs(1-o*o),u,h,p,g;if(c>0)if(u=o*A-a,h=o*a-A,g=r*c,u>=0)if(h>=-g)if(h<=g){let w=1/c;u*=w,h*=w,p=u*(u+o*h+2*a)+h*(o*u+h+2*A)+l}else h=r,u=Math.max(0,-(o*h+a)),p=-u*u+h*(h+2*A)+l;else h=-r,u=Math.max(0,-(o*h+a)),p=-u*u+h*(h+2*A)+l;else h<=-g?(u=Math.max(0,-(-o*r+a)),h=u>0?-r:Math.min(Math.max(-r,-A),r),p=-u*u+h*(h+2*A)+l):h<=g?(u=0,h=Math.min(Math.max(-r,-A),r),p=h*(h+2*A)+l):(u=Math.max(0,-(o*r+a)),h=u>0?r:Math.min(Math.max(-r,-A),r),p=-u*u+h*(h+2*A)+l);else h=o>0?-r:r,u=Math.max(0,-(o*h+a)),p=-u*u+h*(h+2*A)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(OA).addScaledVector(lo,h),p}intersectSphere(t,e){if(t.radius<0)return null;li.subVectors(t.center,this.origin);let n=li.dot(this.direction),s=li.dot(li)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,A=n+o;return A<0?null:a<0?this.at(A,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,A,l=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,h=this.origin;return l>=0?(n=(t.min.x-h.x)*l,s=(t.max.x-h.x)*l):(n=(t.max.x-h.x)*l,s=(t.min.x-h.x)*l),c>=0?(r=(t.min.y-h.y)*c,o=(t.max.y-h.y)*c):(r=(t.max.y-h.y)*c,o=(t.min.y-h.y)*c),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-h.z)*u,A=(t.max.z-h.z)*u):(a=(t.max.z-h.z)*u,A=(t.min.z-h.z)*u),n>A||a>s)||((a>n||n!==n)&&(n=a),(A<s||s!==s)&&(s=A),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,li)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,A=a.x,l=a.y,c=a.z,u=t.x-o.x,h=t.y-o.y,p=t.z-o.z,g=e.x-o.x,w=e.y-o.y,f=e.z-o.z,d=n.x-o.x,y=n.y-o.y,R=n.z-o.z,T=Math.abs(A),E=Math.abs(l),_=Math.abs(c),m,x,M,v,S,U,B,P,D,k,F,O;if(T>=E&&T>=_?(M=A,U=u,D=g,O=d,A>=0?(m=l,x=c,v=h,S=p,B=w,P=f,k=y,F=R):(m=c,x=l,v=p,S=h,B=f,P=w,k=R,F=y)):E>=_?(M=l,U=h,D=w,O=y,l>=0?(m=c,x=A,v=p,S=u,B=f,P=g,k=R,F=d):(m=A,x=c,v=u,S=p,B=g,P=f,k=d,F=R)):(M=c,U=p,D=f,O=R,c>=0?(m=A,x=l,v=u,S=h,B=g,P=w,k=d,F=y):(m=l,x=A,v=h,S=u,B=w,P=g,k=y,F=d)),M===0)return null;let N=m/M,W=x/M,Q=1/M,j=v-N*U,Y=S-W*U,G=B-N*D,dt=P-W*D,xt=k-N*O,q=F-W*O,K=xt*dt-q*G,vt=j*q-Y*xt,pt=G*Y-dt*j;if(s){if(K<0||vt<0||pt<0)return null}else if((K<0||vt<0||pt<0)&&(K>0||vt>0||pt>0))return null;let yt=K+vt+pt;if(yt===0)return null;let Bt=Q*(K*U+vt*D+pt*O);return(yt>0?Bt<0:Bt>0)?null:this.at(Bt/yt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},rn=class extends Qn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new St(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.combine=sl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},wc=new ee,ki=new Wi,ho=new qn,Mc=new J,uo=new J,fo=new J,po=new J,_c=new J,vc=new J,yc=new J,mo=new Ht,go=new Ht,xo=new Ht,GA=new de,wo=new de,Ec=new J,Mo=new J,ue=class extends be{constructor(t=new Ie,e=new rn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let A=this.morphTargetInfluences;if(o&&A){wo.setScalar(0);for(let l=0,c=o.length;l<c;l++){let u=A[l];u!==0&&(GA.fromBufferAttribute(o[l],e),a?wo.addScaledVector(GA,u):wo.addScaledVector(GA.sub(n),u))}n.add(wo)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ho.copy(n.boundingSphere),ho.applyMatrix4(r),ki.copy(t.ray).recast(t.near),!(ho.containsPoint(ki.origin)===!1&&(ki.intersectSphere(ho,Mc)===null||ki.origin.distanceToSquared(Mc)>(t.far-t.near)**2))&&(wc.copy(r).invert(),ki.copy(t.ray).applyMatrix4(wc),!(n.boundingBox!==null&&ki.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ki)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,A=r.attributes.position,l=r.attributes.uv,c=r.attributes.uv1,u=r.attributes.normal,h=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,w=h.length;g<w;g++){let f=h[g],d=o[f.materialIndex],y=Math.max(f.start,p.start),R=Math.min(a.count,Math.min(f.start+f.count,p.start+p.count));for(let T=y,E=R;T<E;T+=3){let _=a.getX(T),m=a.getX(T+1),x=a.getX(T+2);s=_o(this,d,t,n,l,c,u,_,m,x),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),w=Math.min(a.count,p.start+p.count);for(let f=g,d=w;f<d;f+=3){let y=a.getX(f),R=a.getX(f+1),T=a.getX(f+2);s=_o(this,o,t,n,l,c,u,y,R,T),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}else if(A!==void 0)if(Array.isArray(o))for(let g=0,w=h.length;g<w;g++){let f=h[g],d=o[f.materialIndex],y=Math.max(f.start,p.start),R=Math.min(A.count,Math.min(f.start+f.count,p.start+p.count));for(let T=y,E=R;T<E;T+=3){let _=T,m=T+1,x=T+2;s=_o(this,d,t,n,l,c,u,_,m,x),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),w=Math.min(A.count,p.start+p.count);for(let f=g,d=w;f<d;f+=3){let y=f,R=f+1,T=f+2;s=_o(this,o,t,n,l,c,u,y,R,T),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}}};function Ef(i,t,e,n,s,r,o,a){let A;if(t.side===Ve?A=n.intersectTriangle(o,r,s,!0,a):A=n.intersectTriangle(s,r,o,t.side===$n,a),A===null)return null;Mo.copy(a),Mo.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Mo);return l<e.near||l>e.far?null:{distance:l,point:Mo.clone(),object:i}}function _o(i,t,e,n,s,r,o,a,A,l){i.getVertexAttribute("position",a,uo),i.getVertexAttribute("position",A,fo),i.getVertexAttribute("position",l,po);let c=Ef(i,t,e,n,uo,fo,po,Ec);if(c){let u=new J;ar.getBarycoord(Ec,uo,fo,po,u),s&&(i.getVertexAttribute("uv",a,mo),i.getVertexAttribute("uv",A,go),i.getVertexAttribute("uv",l,xo),c.uv=new Ht().addScaledVector(mo,u.x).addScaledVector(go,u.y).addScaledVector(xo,u.z)),r&&(i.getVertexAttribute("uv1",a,mo),i.getVertexAttribute("uv1",A,go),i.getVertexAttribute("uv1",l,xo),c.uv1=new Ht().addScaledVector(mo,u.x).addScaledVector(go,u.y).addScaledVector(xo,u.z)),o&&(i.getVertexAttribute("normal",a,_c),i.getVertexAttribute("normal",A,vc),i.getVertexAttribute("normal",l,yc),c.normal=new J().addScaledVector(_c,u.x).addScaledVector(vc,u.y).addScaledVector(yc,u.z),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let h={a,b:A,c:l,normal:new J,materialIndex:0};ar.getNormal(uo,fo,po,h.normal),c.face=h,c.barycoord=u}return c}var Ar=class extends dn{constructor(t=null,e=1,n=1,s,r,o,a,A,l=Re,c=Re,u,h){super(null,o,a,A,l,c,s,r,u,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Zn=class extends Fe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ps=new ee,Sc=new ee,vo=[],Cc=new Xn,Sf=new ee,js=new ue,$s=new qn,ve=class extends ue{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Zn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Sf)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Xn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ps),Cc.copy(t.boundingBox).applyMatrix4(ps),this.boundingBox.union(Cc)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new qn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ps),$s.copy(t.boundingSphere).applyMatrix4(ps),this.boundingSphere.union($s)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(js.geometry=this.geometry,js.material=this.material,js.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$s.copy(this.boundingSphere),$s.applyMatrix4(n),t.ray.intersectsSphere($s)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ps),Sc.multiplyMatrices(n,ps),js.matrixWorld=Sc,js.raycast(t,vo);for(let o=0,a=vo.length;o<a;o++){let A=vo[o];A.instanceId=r,A.object=this,e.push(A)}vo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Zn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ar(new Float32Array(s*this.count),s,this.count,ga,pn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,A=s*t;return r[A]=a,r.set(n,A+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Hi=new qn,Cf=new Ht(.5,.5),yo=new J,Ci=class{constructor(t=new cn,e=new cn,n=new cn,s=new cn,r=new cn,o=new cn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=bn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],A=r[2],l=r[3],c=r[4],u=r[5],h=r[6],p=r[7],g=r[8],w=r[9],f=r[10],d=r[11],y=r[12],R=r[13],T=r[14],E=r[15];if(s[0].setComponents(l-o,p-c,d-g,E-y).normalize(),s[1].setComponents(l+o,p+c,d+g,E+y).normalize(),s[2].setComponents(l+a,p+u,d+w,E+R).normalize(),s[3].setComponents(l-a,p-u,d-w,E-R).normalize(),n)s[4].setComponents(A,h,f,T).normalize(),s[5].setComponents(l-A,p-h,d-f,E-T).normalize();else if(s[4].setComponents(l-A,p-h,d-f,E-T).normalize(),e===bn)s[5].setComponents(l+A,p+h,d+f,E+T).normalize();else if(e===_s)s[5].setComponents(A,h,f,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Hi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Hi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Hi)}intersectsSprite(t){Hi.center.set(0,0,0);let e=Cf.distanceTo(t.center);return Hi.radius=.7071067811865476+e,Hi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Hi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(yo.x=s.normal.x>0?t.max.x:t.min.x,yo.y=s.normal.y>0?t.max.y:t.min.y,yo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(yo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Bc=new ee,Ko=class i{constructor(){this.coordinateSystem=bn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Bc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ci),n[s].setFromProjectionMatrix(Bc,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ci),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Cs=class extends Qn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new St(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Xo=new J,qo=new J,bc=new ee,tr=new Wi,Eo=new qn,kA=new J,Tc=new J,Zo=class extends be{constructor(t=new Ie,e=new Cs){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Xo.fromBufferAttribute(e,s-1),qo.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Xo.distanceTo(qo);t.setAttribute("lineDistance",new ge(n,1))}else Kt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Eo.copy(n.boundingSphere),Eo.applyMatrix4(s),Eo.radius+=r,t.ray.intersectsSphere(Eo)===!1)return;bc.copy(s).invert(),tr.copy(t.ray).applyMatrix4(bc);let a=r/s.getMaxScaleOnAxis(),A=a*a,l=this.isLineSegments?2:1,c=n.index,h=n.attributes.position;if(c!==null){let p=Math.max(0,o.start),g=Math.min(c.count,o.start+o.count);for(let w=p,f=g-1;w<f;w+=l){let d=c.getX(w),y=c.getX(w+1),R=So(this,t,tr,A,d,y,w);R&&e.push(R)}if(this.isLineLoop){let w=c.getX(g-1),f=c.getX(p),d=So(this,t,tr,A,w,f,g-1);d&&e.push(d)}}else{let p=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let w=p,f=g-1;w<f;w+=l){let d=So(this,t,tr,A,w,w+1,w);d&&e.push(d)}if(this.isLineLoop){let w=So(this,t,tr,A,g-1,p,g-1);w&&e.push(w)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function So(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(Xo.fromBufferAttribute(a,s),qo.fromBufferAttribute(a,r),e.distanceSqToSegment(Xo,qo,kA,Tc)>n)return;kA.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(kA);if(!(l<t.near||l>t.far))return{distance:l,point:Tc.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Ic=new J,Dc=new J,lr=class extends Zo{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Ic.fromBufferAttribute(e,s),Dc.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Ic.distanceTo(Dc);t.setAttribute("lineDistance",new ge(n,1))}else Kt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var jo=class extends Qn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new St(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Rc=new ee,JA=new Wi,Co=new qn,Bo=new J,cr=class extends be{constructor(t=new Ie,e=new jo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Co.copy(n.boundingSphere),Co.applyMatrix4(s),Co.radius+=r,t.ray.intersectsSphere(Co)===!1)return;Rc.copy(s).invert(),JA.copy(t.ray).applyMatrix4(Rc);let a=r/s.getMaxScaleOnAxis(),A=a*a,l=n.index,u=n.attributes.position;if(l!==null){let h=Math.max(0,o.start),p=Math.min(l.count,o.start+o.count);for(let g=h,w=p;g<w;g++){let f=l.getX(g);Bo.fromBufferAttribute(u,f),Pc(Bo,f,A,s,t,e,this)}}else{let h=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let g=h,w=p;g<w;g++)Bo.fromBufferAttribute(u,g),Pc(Bo,g,A,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Pc(i,t,e,n,s,r,o){let a=JA.distanceSqToPoint(i);if(a<e){let A=new J;JA.closestPointToPoint(i,A),A.applyMatrix4(n);let l=s.ray.origin.distanceTo(A);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:A,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var hr=class extends dn{constructor(t=[],e=di,n,s,r,o,a,A,l,c){super(t,e,n,s,r,o,a,A,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Yi=class extends dn{constructor(t,e,n,s,r,o,a,A,l){super(t,e,n,s,r,o,a,A,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var hi=class extends dn{constructor(t,e,n=On,s,r,o,a=Re,A=Re,l,c=Yn,u=1){if(c!==Yn&&c!==ei)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:u};super(h,s,r,o,a,A,c,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ys(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ur=class extends hi{constructor(t,e=On,n=di,s,r,o=Re,a=Re,A,l=Yn){let c={width:t,height:t,depth:1},u=[c,c,c,c,c,c];super(t,t,e,n,s,r,o,a,A,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},fr=class extends dn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Qe=class i extends Ie{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let A=[],l=[],c=[],u=[],h=0,p=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(A),this.setAttribute("position",new ge(l,3)),this.setAttribute("normal",new ge(c,3)),this.setAttribute("uv",new ge(u,2));function g(w,f,d,y,R,T,E,_,m,x,M){let v=T/m,S=E/x,U=T/2,B=E/2,P=_/2,D=m+1,k=x+1,F=0,O=0,N=new J;for(let W=0;W<k;W++){let Q=W*S-B;for(let j=0;j<D;j++){let Y=j*v-U;N[w]=Y*y,N[f]=Q*R,N[d]=P,l.push(N.x,N.y,N.z),N[w]=0,N[f]=0,N[d]=_>0?1:-1,c.push(N.x,N.y,N.z),u.push(j/m),u.push(1-W/x),F+=1}}for(let W=0;W<x;W++)for(let Q=0;Q<m;Q++){let j=h+Q+D*W,Y=h+Q+D*(W+1),G=h+(Q+1)+D*(W+1),dt=h+(Q+1)+D*W;A.push(j,Y,dt),A.push(Y,G,dt),O+=6}a.addGroup(p,O,M),p+=O,h+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Ji=class i extends Ie{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],A=[],l=[],c=e/2,u=Math.PI/2*t,h=e,p=2*u+h,g=n*2+r,w=s+1,f=new J,d=new J;for(let y=0;y<=g;y++){let R=0,T=0,E=0,_=0;if(y<=n){let M=y/n,v=M*Math.PI/2;T=-c-t*Math.cos(v),E=t*Math.sin(v),_=-t*Math.cos(v),R=M*u}else if(y<=n+r){let M=(y-n)/r;T=-c+M*e,E=t,_=0,R=u+M*h}else{let M=(y-n-r)/n,v=M*Math.PI/2;T=c+t*Math.sin(v),E=t*Math.cos(v),_=t*Math.sin(v),R=u+h+M*u}let m=Math.max(0,Math.min(1,R/p)),x=0;y===0?x=-.5/s:y===g&&(x=.5/s);for(let M=0;M<=s;M++){let v=M/s,S=v*Math.PI*2,U=Math.sin(S),B=Math.cos(S);d.x=-E*B,d.y=T,d.z=E*U,a.push(d.x,d.y,d.z),f.set(-E*B,_,E*U),f.normalize(),A.push(f.x,f.y,f.z),l.push(v+x,m)}if(y>0){let M=(y-1)*w;for(let v=0;v<s;v++){let S=M+v,U=M+v+1,B=y*w+v,P=y*w+v+1;o.push(S,U,B),o.push(U,P,B)}}}this.setIndex(o),this.setAttribute("position",new ge(a,3)),this.setAttribute("normal",new ge(A,3)),this.setAttribute("uv",new ge(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Ki=class i extends Ie{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],A=[],l=new J,c=new Ht;o.push(0,0,0),a.push(0,0,1),A.push(.5,.5);for(let u=0,h=3;u<=e;u++,h+=3){let p=n+u/e*s;l.x=t*Math.cos(p),l.y=t*Math.sin(p),o.push(l.x,l.y,l.z),a.push(0,0,1),c.x=(o[h]/t+1)/2,c.y=(o[h+1]/t+1)/2,A.push(c.x,c.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ge(o,3)),this.setAttribute("normal",new ge(a,3)),this.setAttribute("uv",new ge(A,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Pe=class i extends Ie{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,A=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:A};let l=this;s=Math.floor(s),r=Math.floor(r);let c=[],u=[],h=[],p=[],g=0,w=[],f=n/2,d=0;y(),o===!1&&(t>0&&R(!0),e>0&&R(!1)),this.setIndex(c),this.setAttribute("position",new ge(u,3)),this.setAttribute("normal",new ge(h,3)),this.setAttribute("uv",new ge(p,2));function y(){let T=new J,E=new J,_=0,m=(e-t)/n;for(let x=0;x<=r;x++){let M=[],v=x/r,S=v*(e-t)+t;for(let U=0;U<=s;U++){let B=U/s,P=B*A+a,D=Math.sin(P),k=Math.cos(P);E.x=S*D,E.y=-v*n+f,E.z=S*k,u.push(E.x,E.y,E.z),T.set(D,m,k).normalize(),h.push(T.x,T.y,T.z),p.push(B,1-v),M.push(g++)}w.push(M)}for(let x=0;x<s;x++)for(let M=0;M<r;M++){let v=w[M][x],S=w[M+1][x],U=w[M+1][x+1],B=w[M][x+1];(t>0||M!==0)&&(c.push(v,S,B),_+=3),(e>0||M!==r-1)&&(c.push(S,U,B),_+=3)}l.addGroup(d,_,0),d+=_}function R(T){let E=g,_=new Ht,m=new J,x=0,M=T===!0?t:e,v=T===!0?1:-1;for(let U=1;U<=s;U++)u.push(0,f*v,0),h.push(0,v,0),p.push(.5,.5),g++;let S=g;for(let U=0;U<=s;U++){let P=U/s*A+a,D=Math.cos(P),k=Math.sin(P);m.x=M*k,m.y=f*v,m.z=M*D,u.push(m.x,m.y,m.z),h.push(0,v,0),_.x=D*.5+.5,_.y=k*.5*v+.5,p.push(_.x,_.y),g++}for(let U=0;U<s;U++){let B=E+U,P=S+U;T===!0?c.push(P,P+1,B):c.push(P+1,P,B),x+=3}l.addGroup(d,x,T===!0?1:2),d+=x}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},dr=class i extends Pe{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ze=class i extends Ie{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),A=Math.floor(s),l=a+1,c=A+1,u=t/a,h=e/A,p=[],g=[],w=[],f=[];for(let d=0;d<c;d++){let y=d*h-o;for(let R=0;R<l;R++){let T=R*u-r;g.push(T,-y,0),w.push(0,0,1),f.push(R/a),f.push(1-d/A)}}for(let d=0;d<A;d++)for(let y=0;y<a;y++){let R=y+l*d,T=y+l*(d+1),E=y+1+l*(d+1),_=y+1+l*d;p.push(R,T,_),p.push(T,E,_)}this.setIndex(p),this.setAttribute("position",new ge(g,3)),this.setAttribute("normal",new ge(w,3)),this.setAttribute("uv",new ge(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var _n=class i extends Ie{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let A=Math.min(o+a,Math.PI),l=0,c=[],u=new J,h=new J,p=[],g=[],w=[],f=[];for(let d=0;d<=n;d++){let y=[],R=d/n,T=o+R*a,E=t*Math.cos(T),_=Math.sqrt(t*t-E*E),m=0;d===0&&o===0?m=.5/e:d===n&&A===Math.PI&&(m=-.5/e);for(let x=0;x<=e;x++){let M=x/e,v=s+M*r;u.x=-_*Math.cos(v),u.y=E,u.z=_*Math.sin(v),g.push(u.x,u.y,u.z),h.copy(u).normalize(),w.push(h.x,h.y,h.z),f.push(M+m,1-R),y.push(l++)}c.push(y)}for(let d=0;d<n;d++)for(let y=0;y<e;y++){let R=c[d][y+1],T=c[d][y],E=c[d+1][y],_=c[d+1][y+1];(d!==0||o>0)&&p.push(R,T,_),(d!==n-1||A<Math.PI)&&p.push(T,E,_)}this.setIndex(p),this.setAttribute("position",new ge(g,3)),this.setAttribute("normal",new ge(w,3)),this.setAttribute("uv",new ge(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Xi=class i extends Ie{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let A=[],l=[],c=[],u=[],h=new J,p=new J,g=new J;for(let w=0;w<=n;w++){let f=o+w/n*a;for(let d=0;d<=s;d++){let y=d/s*r;p.x=(t+e*Math.cos(f))*Math.cos(y),p.y=(t+e*Math.cos(f))*Math.sin(y),p.z=e*Math.sin(f),l.push(p.x,p.y,p.z),h.x=t*Math.cos(y),h.y=t*Math.sin(y),g.subVectors(p,h).normalize(),c.push(g.x,g.y,g.z),u.push(d/s),u.push(w/n)}}for(let w=1;w<=n;w++)for(let f=1;f<=s;f++){let d=(s+1)*w+f-1,y=(s+1)*(w-1)+f-1,R=(s+1)*(w-1)+f,T=(s+1)*w+f;A.push(d,y,T),A.push(y,R,T)}this.setIndex(A),this.setAttribute("position",new ge(l,3)),this.setAttribute("normal",new ge(c,3)),this.setAttribute("uv",new ge(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var pr=class extends Qn{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new St(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function ns(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Uc(s))s.isRenderTargetTexture?(Kt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Uc(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function on(i){let t={};for(let e=0;e<i.length;e++){let n=ns(i[e]);for(let s in n)t[s]=n[s]}return t}function Uc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Bf(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ml(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ae.workingColorSpace}var mi={clone:ns,merge:on},bf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Tf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,pe=class extends Qn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bf,this.fragmentShader=Tf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ns(t.uniforms),this.uniformsGroups=Bf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new St().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ht().fromArray(s.value);break;case"v3":this.uniforms[n].value=new J().fromArray(s.value);break;case"v4":this.uniforms[n].value=new de().fromArray(s.value);break;case"m3":this.uniforms[n].value=new jt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ee().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Bs=class extends pe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ze=class extends Qn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new St(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new St(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Za,this.normalScale=new Ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},mr=class extends ze{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ht(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new St(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new St(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new St(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return le(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Tn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Tn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var $o=class extends Qn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=fh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ta=class extends Qn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ms(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function bo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Bi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let A=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===A)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ea=class extends Bi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:VA,endingEnd:VA}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],A=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case WA:r=t,a=2*e-n;break;case YA:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(A===void 0)switch(this.getSettings_().endingEnd){case WA:o=t,A=2*n-e;break;case YA:o=1,A=n+s[1]-s[0];break;default:o=t-1,A=e}let l=(n-e)*.5,c=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(A-n),this._offsetPrev=r*c,this._offsetNext=o*c}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,A=t*a,l=A-a,c=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,p=this._weightNext,g=(n-e)/(s-e),w=g*g,f=w*g,d=-h*f+2*h*w-h*g,y=(1+h)*f+(-1.5-2*h)*w+(-.5+h)*g+1,R=(-1-p)*f+(1.5+p)*w+.5*g,T=p*f-p*w;for(let E=0;E!==a;++E)r[E]=d*o[c+E]+y*o[l+E]+R*o[A+E]+T*o[u+E];return r}},na=class extends Bi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,A=t*a,l=A-a,c=(n-e)/(s-e),u=1-c;for(let h=0;h!==a;++h)r[h]=o[l+h]*u+o[A+h]*c;return r}},ia=class extends Bi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},sa=class extends Bi{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,A=t*a,l=A-a,c=this.inTangents,u=this.outTangents;if(!c||!u){let g=(n-e)/(s-e),w=1-g;for(let f=0;f!==a;++f)r[f]=o[l+f]*w+o[A+f]*g;return r}let h=a*2,p=t-1;for(let g=0;g!==a;++g){let w=o[l+g],f=o[A+g],d=p*h+g*2,y=u[d],R=u[d+1],T=t*h+g*2,E=c[T],_=c[T+1],m=Df(n,e,y,E,s);r[g]=Bh(m,w,R,_,f)}return r}};function Bh(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function If(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Df(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Bh(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let A=If(r,t,e,n,s);if(Math.abs(A)<1e-10)break;r=Math.max(0,Math.min(1,r-a/A))}return r}var vn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ms(e,this.TimeBufferType),this.values=ms(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ms(t.times,Array),values:ms(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),bo(t.settings)&&(n.settings={inTangents:ms(t.settings.inTangents,Array),outTangents:ms(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ia(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new na(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ea(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new sa(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case er:e=this.InterpolantFactoryMethodDiscrete;break;case zo:e=this.InterpolantFactoryMethodLinear;break;case Ro:e=this.InterpolantFactoryMethodSmooth;break;case zA:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Kt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return er;case this.InterpolantFactoryMethodLinear:return zo;case this.InterpolantFactoryMethodSmooth:return Ro;case this.InterpolantFactoryMethodBezier:return zA}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;bo(this.settings)&&(Fc(this.settings.inTangents,t),Fc(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;bo(this.settings)&&(Lc(this.settings.inTangents,t),Lc(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Jt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Jt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let A=n[a];if(typeof A=="number"&&isNaN(A)){Jt("KeyframeTrack: Time is not a valid number.",this,a,A),t=!1;break}if(o!==null&&o>A){Jt("KeyframeTrack: Out of order keys.",this,a,A,o),t=!1;break}o=A}if(s!==void 0&&nf(s))for(let a=0,A=s.length;a!==A;++a){let l=s[a];if(isNaN(l)){Jt("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ro,r=t.length-1,o=1;for(let a=1;a<r;++a){let A=!1,l=t[a],c=t[a+1];if(l!==c&&(a!==1||l!==t[0]))if(s)A=!0;else{let u=a*n,h=u-n,p=u+n;for(let g=0;g!==n;++g){let w=e[u+g];if(w!==e[h+g]||w!==e[p+g]){A=!0;break}}}if(A){if(a!==o){t[o]=t[a];let u=a*n,h=o*n;for(let p=0;p!==n;++p)e[h+p]=e[u+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,A=o*n,l=0;l!==n;++l)e[A+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,bo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Fc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Lc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}vn.prototype.ValueTypeName="";vn.prototype.TimeBufferType=Float32Array;vn.prototype.ValueBufferType=Float32Array;vn.prototype.DefaultInterpolation=zo;var bi=class extends vn{constructor(t,e,n){super(t,e,n)}};bi.prototype.ValueTypeName="bool";bi.prototype.ValueBufferType=Array;bi.prototype.DefaultInterpolation=er;bi.prototype.InterpolantFactoryMethodLinear=void 0;bi.prototype.InterpolantFactoryMethodSmooth=void 0;var ra=class extends vn{constructor(t,e,n,s){super(t,e,n,s)}};ra.prototype.ValueTypeName="color";var oa=class extends vn{constructor(t,e,n,s){super(t,e,n,s)}};oa.prototype.ValueTypeName="number";var aa=class extends Bi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,A=(n-e)/(s-e),l=t*a;for(let c=l+a;l!==c;l+=4)fn.slerpFlat(r,0,o,l-a,o,l,A);return r}},gr=class extends vn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new aa(this.times,this.values,this.getValueSize(),t)}};gr.prototype.ValueTypeName="quaternion";gr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ti=class extends vn{constructor(t,e,n){super(t,e,n)}};Ti.prototype.ValueTypeName="string";Ti.prototype.ValueBufferType=Array;Ti.prototype.DefaultInterpolation=er;Ti.prototype.InterpolantFactoryMethodLinear=void 0;Ti.prototype.InterpolantFactoryMethodSmooth=void 0;var Aa=class extends vn{constructor(t,e,n,s){super(t,e,n,s)}};Aa.prototype.ValueTypeName="vector";var la=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,A,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(c){a++,r===!1&&s.onStart!==void 0&&s.onStart(c,o,a),r=!0},this.itemEnd=function(c){o++,s.onProgress!==void 0&&s.onProgress(c,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),A?A(c):c},this.setURLModifier=function(c){return A=c,this},this.addHandler=function(c,u){return l.push(c,u),this},this.removeHandler=function(c){let u=l.indexOf(c);return u!==-1&&l.splice(u,2),this},this.getHandler=function(c){for(let u=0,h=l.length;u<h;u+=2){let p=l[u],g=l[u+1];if(p.global&&(p.lastIndex=0),p.test(c))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},bh=new la,ca=class{constructor(t){this.manager=t!==void 0?t:bh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ca.DEFAULT_MATERIAL_NAME="__DEFAULT";var bs=class extends be{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new St(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},xr=class extends bs{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(be.DEFAULT_UP),this.updateMatrix(),this.groundColor=new St(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},HA=new ee,Nc=new J,Qc=new J,wr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ht(512,512),this.mapType=mn,this.map=null,this.mapPass=null,this.matrix=new ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ci,this._frameExtents=new Ht(1,1),this._viewportCount=1,this._viewports=[new de(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Nc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Nc),Qc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Qc),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){HA.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(HA,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,A=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===_s||t.reversedDepth?e.set(.5*o,0,0,.5*o+A,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+A,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),e.multiply(HA)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},To=new J,Io=new fn,Vn=new J,qi=class extends be{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ee,this.projectionMatrix=new ee,this.projectionMatrixInverse=new ee,this.coordinateSystem=bn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(To,Io,Vn),Vn.x===1&&Vn.y===1&&Vn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(To,Io,Vn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(To,Io,Vn),Vn.x===1&&Vn.y===1&&Vn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(To,Io,Vn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Si=new J,Oc=new Ht,Gc=new Ht,sn=class extends qi{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Vo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(xA*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Vo*2*Math.atan(Math.tan(xA*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Si.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Si.x,Si.y).multiplyScalar(-t/Si.z),Si.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Si.x,Si.y).multiplyScalar(-t/Si.z)}getViewSize(t,e){return this.getViewBounds(t,Oc,Gc),e.subVectors(Gc,Oc)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(xA*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let A=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/A,e-=o.offsetY*n/l,s*=o.width/A,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var KA=class extends wr{constructor(){super(new sn(90,1,.5,500)),this.isPointLightShadow=!0}},jn=class extends bs{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new KA}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},ui=class extends qi{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,A=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=c*this.view.offsetY,A=a-c*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,A,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},XA=class extends wr{constructor(){super(new ui(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},je=class extends bs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(be.DEFAULT_UP),this.updateMatrix(),this.target=new be,this.shadow=new XA}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var gs=-90,xs=1,Ts=class extends be{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new sn(gs,xs,t,e);s.layers=this.layers,this.add(s);let r=new sn(gs,xs,t,e);r.layers=this.layers,this.add(r);let o=new sn(gs,xs,t,e);o.layers=this.layers,this.add(o);let a=new sn(gs,xs,t,e);a.layers=this.layers,this.add(a);let A=new sn(gs,xs,t,e);A.layers=this.layers,this.add(A);let l=new sn(gs,xs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,A]=e;for(let l of e)this.remove(l);if(t===bn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),A.up.set(0,1,0),A.lookAt(0,0,-1);else if(t===_s)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),A.up.set(0,-1,0),A.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,A,l,c]=this.children,u=t.getRenderTarget(),h=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let w=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let f=!1;t.isWebGLRenderer===!0?f=t.state.buffers.depth.getReversed():f=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,A),t.setRenderTarget(n,4,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=w,t.setRenderTarget(n,5,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(u,h,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ha=class extends sn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Mr=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=Rf.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Rf(){this._document.hidden===!1&&this.reset()}var _l="\\[\\]\\.:\\/",Pf=new RegExp("["+_l+"]","g"),vl="[^"+_l+"]",Uf="[^"+_l.replace("\\.","")+"]",Ff=/((?:WC+[\/:])*)/.source.replace("WC",vl),Lf=/(WCOD+)?/.source.replace("WCOD",Uf),Nf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",vl),Qf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",vl),Of=new RegExp("^"+Ff+Lf+Nf+Qf+"$"),Gf=["material","materials","bones","map"],Do=["__proto__","constructor","prototype"],qA=class{constructor(t,e,n){let s=n||Be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Be=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Pf,"")}static parseTrackName(t){let e=Of.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Gf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let A=n(a.children);if(A)return A}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Kt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Do.includes(n)||Do.includes(e.objectIndex)||Do.includes(s)||Do.includes(r)){Jt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Jt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Jt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===l){l=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Jt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Jt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Jt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;Jt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let A=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Jt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}A=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(A=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(A=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[A],this.setValue=this.SetterByBindingTypeAndVersioning[A][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Be.Composite=qA;Be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Be.prototype.GetterByBindingType=[Be.prototype._getValue_direct,Be.prototype._getValue_array,Be.prototype._getValue_arrayElement,Be.prototype._getValue_toArray];Be.prototype.SetterByBindingTypeAndVersioning=[[Be.prototype._setValue_direct,Be.prototype._setValue_direct_setNeedsUpdate,Be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_array,Be.prototype._setValue_array_setNeedsUpdate,Be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_arrayElement,Be.prototype._setValue_arrayElement_setNeedsUpdate,Be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_fromArray,Be.prototype._setValue_fromArray_setNeedsUpdate,Be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var u1=new Float32Array(1);var kc=new ee,Zi=class{constructor(t,e,n=0,s=1/0){this.ray=new Wi(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Es,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Jt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return kc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(kc),this}intersectObject(t,e=!0,n=[]){return ZA(t,this,n,e),n.sort(Hc),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)ZA(t[s],this,n,e);return n.sort(Hc),n}};function Hc(i,t){return i.distance-t.distance}function ZA(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)ZA(r[o],t,e,!0)}}var bl=class bl{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};bl.prototype.isMatrix2=!0;var jA=bl;function yl(i,t,e,n){let s=kf(n);switch(e){case hl:return i*t;case ga:return i*t/s.components*s.byteLength;case xa:return i*t/s.components*s.byteLength;case Di:return i*t*2/s.components*s.byteLength;case wa:return i*t*2/s.components*s.byteLength;case ul:return i*t*3/s.components*s.byteLength;case Gn:return i*t*4/s.components*s.byteLength;case Ma:return i*t*4/s.components*s.byteLength;case Ir:case Dr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Rr:case Pr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case va:case Ea:return Math.max(i,16)*Math.max(t,8)/4;case _a:case ya:return Math.max(i,8)*Math.max(t,8)/2;case Sa:case Ca:case ba:case Ta:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ba:case Ur:case Ia:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Da:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ra:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Pa:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ua:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Fa:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case La:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Na:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Qa:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Oa:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ga:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ka:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ha:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case za:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Va:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Wa:case Ya:case Ja:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ka:case Xa:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Fr:case qa:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function kf(i){switch(i){case mn:case al:return{byteLength:1,components:1};case Rs:case Al:case Ye:return{byteLength:2,components:1};case pa:case ma:return{byteLength:2,components:4};case On:case da:case pn:return{byteLength:4,components:1};case ll:case cl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Kt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function qh(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Xf(i){let t=new WeakMap;function e(A,l){let c=A.array,u=A.usage,h=c.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,c,u),A.onUploadCallback();let g;if(c instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)g=i.HALF_FLOAT;else if(c instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)g=i.SHORT;else if(c instanceof Uint32Array)g=i.UNSIGNED_INT;else if(c instanceof Int32Array)g=i.INT;else if(c instanceof Int8Array)g=i.BYTE;else if(c instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:g,bytesPerElement:c.BYTES_PER_ELEMENT,version:A.version,size:h}}function n(A,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,A),h.length===0)i.bufferSubData(c,0,u);else{h.sort(s);let p=0;for(let g=1;g<h.length;g++){let w=h[p],f=h[g];f.start<=w.start+w.count+1?w.count=Math.max(w.count,f.start+f.count-w.start):(++p,h[p]=f)}h.length=p+1;for(let g=0,w=h.length;g<w;g++){let f=h[g];i.bufferSubData(c,f.start*u.BYTES_PER_ELEMENT,u,f.start,f.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(A,l){return A.start-l.start}function r(A){return A.isInterleavedBufferAttribute&&(A=A.data),t.get(A)}function o(A){A.isInterleavedBufferAttribute&&(A=A.data);let l=t.get(A);l&&(i.deleteBuffer(l.buffer),t.delete(A))}function a(A,l){if(A.isInterleavedBufferAttribute&&(A=A.data),A.isGLBufferAttribute){let u=t.get(A);(!u||u.version<A.version)&&t.set(A,{buffer:A.buffer,type:A.type,bytesPerElement:A.elementSize,version:A.version});return}let c=t.get(A);if(c===void 0)t.set(A,e(A,l));else if(c.version<A.version){if(c.size!==A.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,A,l),c.version=A.version}}return{get:r,remove:o,update:a}}var qf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Zf=`#ifdef USE_ALPHAHASH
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
#endif`,jf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$f=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,td=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ed=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,nd=`#ifdef USE_AOMAP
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
#endif`,id=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sd=`#ifdef USE_BATCHING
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
#endif`,rd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,od=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ad=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ad=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ld=`#ifdef USE_IRIDESCENCE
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
#endif`,cd=`#ifdef USE_BUMPMAP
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
#endif`,hd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ud=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,fd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,dd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,pd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,md=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,gd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,xd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,wd=`#define PI 3.141592653589793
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
} // validated`,Md=`vec3 transformedNormal = objectNormal;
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
#endif`,_d=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,yd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ed=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Sd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Cd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Bd=`#ifdef USE_ENVMAP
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
#endif`,bd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Td=`#ifdef USE_ENVMAP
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
#endif`,Id=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Dd=`#ifdef USE_ENVMAP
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
#endif`,Rd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Pd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ud=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Fd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ld=`#ifdef USE_GRADIENTMAP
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
}`,Nd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Qd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Od=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Gd=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,kd=`#ifdef USE_ANISOTROPY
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
#endif`,Hd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,zd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Vd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Wd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Yd=`PhysicalMaterial material;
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
#endif`,Jd=`uniform sampler2D dfgLUT;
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
}`,Kd=`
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
#endif`,Xd=`#if defined( RE_IndirectDiffuse )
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
#endif`,qd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Zd=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,jd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$d=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ep=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,np=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ip=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,rp=`#if defined( USE_POINTS_UV )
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
#endif`,op=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ap=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ap=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,lp=`#if defined( USE_MORPHCOLORS )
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
#endif`,cp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hp=`#ifdef USE_MORPHTARGETS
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
#endif`,up=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,dp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,pp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,xp=`#ifdef USE_NORMALMAP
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
#endif`,wp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Mp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_p=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,yp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ep=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Sp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Cp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Bp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,bp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Tp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ip=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Dp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Pp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Up=`float getShadowMask() {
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
}`,Fp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Lp=`#ifdef USE_SKINNING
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
#endif`,Np=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Qp=`#ifdef USE_SKINNING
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
#endif`,Op=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Gp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,kp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Hp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,zp=`#ifdef USE_TRANSMISSION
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
#endif`,Vp=`#ifdef USE_TRANSMISSION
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
#endif`,Wp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Xp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,qp=`uniform sampler2D t2D;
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
}`,Zp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jp=`uniform float backgroundBlurriness;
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
}`,$p=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,em=`#include <common>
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
}`,nm=`#if DEPTH_PACKING == 3200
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
}`,im=`#define DISTANCE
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
}`,sm=`#define DISTANCE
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
}`,rm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,om=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,am=`uniform float scale;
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
}`,Am=`uniform vec3 diffuse;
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
}`,lm=`#include <common>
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
}`,cm=`uniform vec3 diffuse;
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
}`,hm=`#define LAMBERT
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
}`,um=`#define LAMBERT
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
}`,fm=`#define MATCAP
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
}`,dm=`#define MATCAP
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
}`,pm=`#define NORMAL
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
}`,mm=`#define NORMAL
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
}`,gm=`#define PHONG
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
}`,xm=`#define PHONG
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
}`,wm=`#define STANDARD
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
}`,Mm=`#define STANDARD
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
}`,_m=`#define TOON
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
}`,vm=`#define TOON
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
}`,ym=`uniform float size;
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
}`,Em=`uniform vec3 diffuse;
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
}`,Sm=`#include <common>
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
}`,Cm=`uniform vec3 color;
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
}`,Bm=`uniform float rotation;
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
}`,bm=`uniform vec3 diffuse;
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
}`,ie={alphahash_fragment:qf,alphahash_pars_fragment:Zf,alphamap_fragment:jf,alphamap_pars_fragment:$f,alphatest_fragment:td,alphatest_pars_fragment:ed,aomap_fragment:nd,aomap_pars_fragment:id,batching_pars_vertex:sd,batching_vertex:rd,begin_vertex:od,beginnormal_vertex:ad,bsdfs:Ad,iridescence_fragment:ld,bumpmap_pars_fragment:cd,clipping_planes_fragment:hd,clipping_planes_pars_fragment:ud,clipping_planes_pars_vertex:fd,clipping_planes_vertex:dd,color_fragment:pd,color_pars_fragment:md,color_pars_vertex:gd,color_vertex:xd,common:wd,defaultnormal_vertex:Md,displacementmap_pars_vertex:_d,displacementmap_vertex:vd,emissivemap_fragment:yd,emissivemap_pars_fragment:Ed,colorspace_fragment:Sd,colorspace_pars_fragment:Cd,envmap_fragment:Bd,envmap_common_pars_fragment:bd,envmap_pars_fragment:Td,envmap_pars_vertex:Id,envmap_physical_pars_fragment:kd,envmap_vertex:Dd,fog_vertex:Rd,fog_pars_vertex:Pd,fog_fragment:Ud,fog_pars_fragment:Fd,gradientmap_pars_fragment:Ld,lightmap_pars_fragment:Nd,lights_lambert_fragment:Qd,lights_lambert_pars_fragment:Od,lights_pars_begin:Gd,lights_toon_fragment:Hd,lights_toon_pars_fragment:zd,lights_phong_fragment:Vd,lights_phong_pars_fragment:Wd,lights_physical_fragment:Yd,lights_physical_pars_fragment:Jd,lights_fragment_begin:Kd,lights_fragment_maps:Xd,lights_fragment_end:qd,lightprobes_pars_fragment:Zd,logdepthbuf_fragment:jd,logdepthbuf_pars_fragment:$d,logdepthbuf_pars_vertex:tp,logdepthbuf_vertex:ep,map_fragment:np,map_pars_fragment:ip,map_particle_fragment:sp,map_particle_pars_fragment:rp,metalnessmap_fragment:op,metalnessmap_pars_fragment:ap,morphinstance_vertex:Ap,morphcolor_vertex:lp,morphnormal_vertex:cp,morphtarget_pars_vertex:hp,morphtarget_vertex:up,normal_fragment_begin:fp,normal_fragment_maps:dp,normal_pars_fragment:pp,normal_pars_vertex:mp,normal_vertex:gp,normalmap_pars_fragment:xp,clearcoat_normal_fragment_begin:wp,clearcoat_normal_fragment_maps:Mp,clearcoat_pars_fragment:_p,iridescence_pars_fragment:vp,opaque_fragment:yp,packing:Ep,premultiplied_alpha_fragment:Sp,project_vertex:Cp,dithering_fragment:Bp,dithering_pars_fragment:bp,roughnessmap_fragment:Tp,roughnessmap_pars_fragment:Ip,shadowmap_pars_fragment:Dp,shadowmap_pars_vertex:Rp,shadowmap_vertex:Pp,shadowmask_pars_fragment:Up,skinbase_vertex:Fp,skinning_pars_vertex:Lp,skinning_vertex:Np,skinnormal_vertex:Qp,specularmap_fragment:Op,specularmap_pars_fragment:Gp,tonemapping_fragment:kp,tonemapping_pars_fragment:Hp,transmission_fragment:zp,transmission_pars_fragment:Vp,uv_pars_fragment:Wp,uv_pars_vertex:Yp,uv_vertex:Jp,worldpos_vertex:Kp,background_vert:Xp,background_frag:qp,backgroundCube_vert:Zp,backgroundCube_frag:jp,cube_vert:$p,cube_frag:tm,depth_vert:em,depth_frag:nm,distance_vert:im,distance_frag:sm,equirect_vert:rm,equirect_frag:om,linedashed_vert:am,linedashed_frag:Am,meshbasic_vert:lm,meshbasic_frag:cm,meshlambert_vert:hm,meshlambert_frag:um,meshmatcap_vert:fm,meshmatcap_frag:dm,meshnormal_vert:pm,meshnormal_frag:mm,meshphong_vert:gm,meshphong_frag:xm,meshphysical_vert:wm,meshphysical_frag:Mm,meshtoon_vert:_m,meshtoon_frag:vm,points_vert:ym,points_frag:Em,shadow_vert:Sm,shadow_frag:Cm,sprite_vert:Bm,sprite_frag:bm},Or=class extends Ne{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new hr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Qe(5,5,5),r=new pe({name:"CubemapFromEquirect",uniforms:ns(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ve,blending:fi});r.uniforms.tEquirect.value=e;let o=new ue(s,r),a=e.minFilter;return e.minFilter===ts&&(e.minFilter=un),new Ts(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},eA=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Ts(1,10,null),this._boxMesh=new ue(new Qe(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===di||t.mapping===Ii?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ih(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Th(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ih(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Th(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function nA(i,t,e){return new Or(i,{minFilter:ts,generateMipmaps:t,type:Ye,colorSpace:nr,depthBuffer:e})}function Fs(i,t,e){return new pe({name:i,uniforms:t,vertexShader:ie.cube_vert,fragmentShader:e,side:Ve,blending:fi,depthTest:!1,depthWrite:!1})}function Th(i){return Fs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ih(i){return Fs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Tm=256,Dh=256,Im=512,Dl=class{constructor(t){this._cubeMapGenerator=new eA(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(ja(6/r),16),Tm),a=Math.min(2*o,Dh),A=2/a,l=2/o,c=Math.max(Math.sqrt(Math.max(r*r-l*l/3-A*A/6,0)),.25*l);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=nA(o,!1,!1),n.texture.minFilter=un);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Dm());let h=this._blurMaterial.uniforms;return h.envMap.value=u.texture,h.falloff.value=-.5/(c*c),h.level.value=Math.log2(u.width/a),h.sourceSize.value=a,h.radius.value=o>16?Math.ceil(4*c/A):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===di||t.mapping===Ii?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(ja(s),Dh),Im);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=nA(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Dm(){return Fs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ut={common:{diffuse:{value:new St(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new Ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new St(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new St(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new St(16777215)},opacity:{value:1},center:{value:new Ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},ii={basic:{uniforms:on([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:ie.meshbasic_vert,fragmentShader:ie.meshbasic_frag},lambert:{uniforms:on([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new St(0)},envMapIntensity:{value:1}}]),vertexShader:ie.meshlambert_vert,fragmentShader:ie.meshlambert_frag},phong:{uniforms:on([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new St(0)},specular:{value:new St(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ie.meshphong_vert,fragmentShader:ie.meshphong_frag},standard:{uniforms:on([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new St(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag},toon:{uniforms:on([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new St(0)}}]),vertexShader:ie.meshtoon_vert,fragmentShader:ie.meshtoon_frag},matcap:{uniforms:on([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:ie.meshmatcap_vert,fragmentShader:ie.meshmatcap_frag},points:{uniforms:on([Ut.points,Ut.fog]),vertexShader:ie.points_vert,fragmentShader:ie.points_frag},dashed:{uniforms:on([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ie.linedashed_vert,fragmentShader:ie.linedashed_frag},depth:{uniforms:on([Ut.common,Ut.displacementmap]),vertexShader:ie.depth_vert,fragmentShader:ie.depth_frag},normal:{uniforms:on([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:ie.meshnormal_vert,fragmentShader:ie.meshnormal_frag},sprite:{uniforms:on([Ut.sprite,Ut.fog]),vertexShader:ie.sprite_vert,fragmentShader:ie.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ie.background_vert,fragmentShader:ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:ie.backgroundCube_vert,fragmentShader:ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ie.cube_vert,fragmentShader:ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ie.equirect_vert,fragmentShader:ie.equirect_frag},distance:{uniforms:on([Ut.common,Ut.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ie.distance_vert,fragmentShader:ie.distance_frag},shadow:{uniforms:on([Ut.lights,Ut.fog,{color:{value:new St(0)},opacity:{value:1}}]),vertexShader:ie.shadow_vert,fragmentShader:ie.shadow_frag}};ii.physical={uniforms:on([ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new Ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new jt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new St(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new Ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new St(0)},specularColor:{value:new St(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new Ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag};var $a={r:0,b:0,g:0},Rm=new ee,Zh=new jt;Zh.set(-1,0,0,0,1,0,0,0,1);function Pm(i,t,e,n,s,r){let o=new St(0),a=s===!0?0:1,A,l,c=null,u=0,h=null,p=new WeakMap,g=null;function w(E){let _=E.isScene===!0?E.background:null;if(_&&_.isTexture){let m=_.mapping;(m===di||m===Ii||m===br||m===Tr)&&E.backgroundBlurriness>0&&_.isPMREMTexture===!1?_=f(E):_=t.get(_)}return _}function f(E){let _=E.background,m=p.get(E);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},p.set(E,m));let x=E.backgroundBlurriness;if(m.texture!==_||m.version!==_.pmremVersion||m.blurriness!==x){let M=_.image;if(!(M&&(_.isCubeTexture===!0?M.length===6&&M.includes(void 0)===!1:M.height>0)))return null;g===null&&(g=new Dl(i)),m.renderTarget=g.fromTexture(_,x,m.renderTarget),m.texture!==_&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),_.addEventListener("dispose",m.onTextureDispose),m.texture=_),m.version=_.pmremVersion,m.blurriness=x}return m.renderTarget.texture}function d(E){let _=!1,m=w(E);m===null?R(o,a):m&&m.isColor&&(R(m,1),_=!0);let x=i.xr.getEnvironmentBlendMode();x==="additive"?e.buffers.color.setClear(0,0,0,1,r):x==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||_)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(E,_){let m=w(_);m&&m.isCubeTexture?(l===void 0&&(l=new ue(new Qe(1,1,1),new pe({name:"BackgroundCubeMaterial",uniforms:ns(ii.backgroundCube.uniforms),vertexShader:ii.backgroundCube.vertexShader,fragmentShader:ii.backgroundCube.fragmentShader,side:Ve,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(x,M,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=m,l.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Rm.makeRotationFromEuler(_.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Zh),l.material.toneMapped=Ae.getTransfer(m.colorSpace)!==xe,(c!==m||u!==m.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,c=m,u=m.version,h=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null)):m&&m.isTexture&&(A===void 0&&(A=new ue(new Ze(2,2),new pe({name:"BackgroundMaterial",uniforms:ns(ii.background.uniforms),vertexShader:ii.background.vertexShader,fragmentShader:ii.background.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),A.geometry.deleteAttribute("normal"),Object.defineProperty(A.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(A)),A.material.uniforms.t2D.value=m,A.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,A.material.toneMapped=Ae.getTransfer(m.colorSpace)!==xe,m.matrixAutoUpdate===!0&&m.updateMatrix(),A.material.uniforms.uvTransform.value.copy(m.matrix),(c!==m||u!==m.version||h!==i.toneMapping)&&(A.material.needsUpdate=!0,c=m,u=m.version,h=i.toneMapping),A.layers.enableAll(),E.unshift(A,A.geometry,A.material,0,0,null))}function R(E,_){E.getRGB($a,Ml(i)),e.buffers.color.setClear($a.r,$a.g,$a.b,_,r)}function T(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),A!==void 0&&(A.geometry.dispose(),A.material.dispose(),A=void 0),p=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return o},setClearColor:function(E,_=1){o.set(E),a=_,R(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(E){a=E,R(o,a)},render:d,addToRenderList:y,dispose:T}}function Um(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,o=!1;function a(S,U,B,P,D){let k=!1,F=u(S,P,B,U);r!==F&&(r=F,l(r.object)),k=p(S,P,B,D),k&&g(S,P,B,D),D!==null&&t.update(D,i.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,T(S,U,B,P),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function A(){return i.createVertexArray()}function l(S){return i.bindVertexArray(S)}function c(S){return i.deleteVertexArray(S)}function u(S,U,B,P){let D=P.wireframe===!0,k=n[U.id];k===void 0&&(k={},n[U.id]=k);let F=S.isInstancedMesh===!0?S.id:0,O=k[F];O===void 0&&(O={},k[F]=O);let N=O[B.id];N===void 0&&(N={},O[B.id]=N);let W=N[D];return W===void 0&&(W=h(A()),N[D]=W),W}function h(S){let U=[],B=[],P=[];for(let D=0;D<e;D++)U[D]=0,B[D]=0,P[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:B,attributeDivisors:P,object:S,attributes:{},index:null}}function p(S,U,B,P){let D=r.attributes,k=U.attributes,F=0,O=B.getAttributes();for(let N in O)if(O[N].location>=0){let Q=D[N],j=k[N];if(j===void 0&&(N==="instanceMatrix"&&S.instanceMatrix&&(j=S.instanceMatrix),N==="instanceColor"&&S.instanceColor&&(j=S.instanceColor)),Q===void 0||Q.attribute!==j||j&&Q.data!==j.data)return!0;F++}return r.attributesNum!==F||r.index!==P}function g(S,U,B,P){let D={},k=U.attributes,F=0,O=B.getAttributes();for(let N in O)if(O[N].location>=0){let Q=k[N];Q===void 0&&(N==="instanceMatrix"&&S.instanceMatrix&&(Q=S.instanceMatrix),N==="instanceColor"&&S.instanceColor&&(Q=S.instanceColor));let j={};j.attribute=Q,Q&&Q.data&&(j.data=Q.data),D[N]=j,F++}r.attributes=D,r.attributesNum=F,r.index=P}function w(){let S=r.newAttributes;for(let U=0,B=S.length;U<B;U++)S[U]=0}function f(S){d(S,0)}function d(S,U){let B=r.newAttributes,P=r.enabledAttributes,D=r.attributeDivisors;B[S]=1,P[S]===0&&(i.enableVertexAttribArray(S),P[S]=1),D[S]!==U&&(i.vertexAttribDivisor(S,U),D[S]=U)}function y(){let S=r.newAttributes,U=r.enabledAttributes;for(let B=0,P=U.length;B<P;B++)U[B]!==S[B]&&(i.disableVertexAttribArray(B),U[B]=0)}function R(S,U,B,P,D,k,F){F===!0?i.vertexAttribIPointer(S,U,B,D,k):i.vertexAttribPointer(S,U,B,P,D,k)}function T(S,U,B,P){w();let D=P.attributes,k=B.getAttributes(),F=U.defaultAttributeValues;for(let O in k){let N=k[O];if(N.location>=0){let W=D[O];if(W===void 0&&(O==="instanceMatrix"&&S.instanceMatrix&&(W=S.instanceMatrix),O==="instanceColor"&&S.instanceColor&&(W=S.instanceColor)),W!==void 0){let Q=W.normalized,j=W.itemSize,Y=t.get(W);if(Y===void 0)continue;let G=Y.buffer,dt=Y.type,xt=Y.bytesPerElement,q=dt===i.INT||dt===i.UNSIGNED_INT||W.gpuType===da;if(W.isInterleavedBufferAttribute){let K=W.data,vt=K.isInterleavedBuffer===!0?K.stride:K.itemSize,pt=W.offset;if(K.isInstancedInterleavedBuffer||K.isInstancedBufferAttribute){for(let yt=0;yt<N.locationSize;yt++)d(N.location+yt,K.meshPerAttribute);S.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let yt=0;yt<N.locationSize;yt++)f(N.location+yt);i.bindBuffer(i.ARRAY_BUFFER,G);for(let yt=0;yt<N.locationSize;yt++)R(N.location+yt,j/N.locationSize,dt,Q,vt*xt,(pt+j/N.locationSize*yt)*xt,q)}else{if(W.isInstancedBufferAttribute){for(let K=0;K<N.locationSize;K++)d(N.location+K,W.meshPerAttribute);S.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let K=0;K<N.locationSize;K++)f(N.location+K);i.bindBuffer(i.ARRAY_BUFFER,G);for(let K=0;K<N.locationSize;K++)R(N.location+K,j/N.locationSize,dt,Q,j*xt,j/N.locationSize*K*xt,q)}}else if(F!==void 0){let Q=F[O];if(Q!==void 0)switch(Q.length){case 2:i.vertexAttrib2fv(N.location,Q);break;case 3:i.vertexAttrib3fv(N.location,Q);break;case 4:i.vertexAttrib4fv(N.location,Q);break;default:i.vertexAttrib1fv(N.location,Q)}}}}y()}function E(){M();for(let S in n){let U=n[S];for(let B in U){let P=U[B];for(let D in P){let k=P[D];for(let F in k)c(k[F].object),delete k[F];delete P[D]}}delete n[S]}}function _(S){if(n[S.id]===void 0)return;let U=n[S.id];for(let B in U){let P=U[B];for(let D in P){let k=P[D];for(let F in k)c(k[F].object),delete k[F];delete P[D]}}delete n[S.id]}function m(S){for(let U in n){let B=n[U];for(let P in B){let D=B[P];if(D[S.id]===void 0)continue;let k=D[S.id];for(let F in k)c(k[F].object),delete k[F];delete D[S.id]}}}function x(S){for(let U in n){let B=n[U],P=S.isInstancedMesh===!0?S.id:0,D=B[P];if(D!==void 0){for(let k in D){let F=D[k];for(let O in F)c(F[O].object),delete F[O];delete D[k]}delete B[P],Object.keys(B).length===0&&delete n[U]}}}function M(){v(),o=!0,r!==s&&(r=s,l(r.object))}function v(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:M,resetDefaultState:v,dispose:E,releaseStatesOfGeometry:_,releaseStatesOfObject:x,releaseStatesOfProgram:m,initAttributes:w,enableAttribute:f,disableUnusedAttributes:y}}function Fm(i,t,e){let n;function s(A){n=A}function r(A,l){i.drawArrays(n,A,l),e.update(l,n,1)}function o(A,l,c){c!==0&&(i.drawArraysInstanced(n,A,l,c),e.update(l,n,c))}function a(A,l,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,A,0,l,0,c);let h=0;for(let p=0;p<c;p++)h+=l[p];e.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Lm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let m=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(m){return!(m!==Gn&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(m){let x=m===Ye&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(m!==mn&&m!==pn&&!x&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function A(m){if(m==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",c=A(l);c!==l&&(Kt("WebGLRenderer:",l,"not supported, using",c,"instead."),l=c);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Kt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Kt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),R=i.getParameter(i.MAX_VARYING_VECTORS),T=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),_=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:A,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:g,maxTextureSize:w,maxCubemapSize:f,maxAttributes:d,maxVertexUniforms:y,maxVaryings:R,maxFragmentUniforms:T,maxSamples:E,samples:_}}function Nm(i){let t=this,e=null,n=0,s=!1,r=!1,o=new cn,a=new jt,A={value:null,needsUpdate:!1};this.uniform=A,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){let p=u.length!==0||h||n!==0||s;return s=h,n=u.length,p},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,h){e=c(u,h,0)},this.setState=function(u,h,p){let g=u.clippingPlanes,w=u.clipIntersection,f=u.clipShadows,d=i.get(u);if(!s||g===null||g.length===0||r&&!f)r?c(null):l();else{let y=r?0:n,R=y*4,T=d.clippingState||null;A.value=T,T=c(g,h,R,p);for(let E=0;E!==R;++E)T[E]=e[E];d.clippingState=T,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=y}};function l(){A.value!==e&&(A.value=e,A.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function c(u,h,p,g){let w=u!==null?u.length:0,f=null;if(w!==0){if(f=A.value,g!==!0||f===null){let d=p+w*4,y=h.matrixWorldInverse;a.getNormalMatrix(y),(f===null||f.length<d)&&(f=new Float32Array(d));for(let R=0,T=p;R!==w;++R,T+=4)o.copy(u[R]).applyMatrix4(y,a),o.normal.toArray(f,T),f[T+3]=o.constant}A.value=f,A.needsUpdate=!0}return t.numPlanes=w,t.numIntersection=0,f}}var Rh=256,Qm=3,Om=20,jh=256,$h=16,Gm=3,km=new J,Hm=new St,Us=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new eA(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=km}=r,A=this._renderer;this._setSize(o);let l=this._allocateTarget(),c=this._getSourceTarget(!0);e>0&&(c.texture.mipmapsAutoUpdate=!1);let u=A.autoClear,h=A.autoClearColor,p=A.autoClearDepth,g=A.autoClearStencil,w=t.background;A.autoClear=!0,A.autoClearColor=!0,A.autoClearDepth=!0,A.autoClearStencil=!0,w===null&&(t.background=A.getClearColor(Hm));let f=new Ts(n,s,c);return f.position.copy(a),f.update(A,t),A.autoClear=u,A.autoClearColor=h,A.autoClearDepth=p,A.autoClearStencil=g,t.background=w,e>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Rh,ja(t))}_fromTexture(t,e){t.mapping===di||t.mapping===Ii?this._setSize(t.image.length===0?Rh:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=nA(t,!1,!1),n=Math.log2(t)-Qm;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=nA(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=zm(),this._integrationMaterial=Vm());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/$h);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Gm)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let A=a>0?Math.log2(e)+.5*Math.log2(6/(jh*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=A,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Wm());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function zm(){return Fs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${jh}u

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
	`)}function Vm(){return Fs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:$h}},`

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
	`)}function Wm(){return Fs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Om}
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
	`)}function Ym(i){let t=new WeakMap,e=new WeakMap,n=null;function s(h,p=!1){return h==null?null:p?o(h):r(h)}function r(h){if(h&&h.isTexture){let p=h.mapping;if(p===br||p===Tr)if(t.has(h)){let g=t.get(h).texture;return a(g,h.mapping)}else{let g=h.image;if(g&&g.height>0){let w=new Or(g.height);return w.fromEquirectangularTexture(i,h),t.set(h,w),h.addEventListener("dispose",l),a(w.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let p=h.mapping,g=p===br||p===Tr,w=p===di||p===Ii;if(g||w){let f=e.get(h),d=f!==void 0?f.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==d)return n===null&&(n=new Us(i)),f=g?n.fromEquirectangular(h,f):n.fromCubemap(h,f),f.texture.pmremVersion=h.pmremVersion,e.set(h,f),f.texture;if(f!==void 0)return f.texture;{let y=h.image;return g&&y&&y.height>0||w&&y&&A(y)?(n===null&&(n=new Us(i)),f=g?n.fromEquirectangular(h):n.fromCubemap(h),f.texture.pmremVersion=h.pmremVersion,e.set(h,f),h.addEventListener("dispose",c),f.texture):null}}}return h}function a(h,p){return p===br?h.mapping=di:p===Tr&&(h.mapping=Ii),h}function A(h){let p=0,g=6;for(let w=0;w<g;w++)h[w]!==void 0&&p++;return p===g}function l(h){let p=h.target;p.removeEventListener("dispose",l);let g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function c(h){let p=h.target;p.removeEventListener("dispose",c);let g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Jm(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Tn("WebGLRenderer: "+n+" extension not supported."),s}}}function Km(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){A(g.target)}function A(g){g.index!==null&&t.remove(g.index);for(let f in g.attributes)t.remove(g.attributes[f]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let w=r.get(g);w&&(t.remove(w),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function l(g,w){return s[w.id]!==void 0||(w.addEventListener("dispose",a),s[w.id]=new WeakRef(w),o.register(w,w.id,w),e.memory.geometries++),w}function c(g){let w=g.attributes;for(let f in w)t.update(w[f],i.ARRAY_BUFFER)}function u(g){let w=g.index,f=g.attributes.position,d=0;if(f===void 0)return;let y=w!==null?w.count:f.count-1,R=f.count>=65535?Vi:zi,T=new R(Math.ceil(y/3)*6,1),E=T.array;if(w!==null){let m=w.array;d=w.version;for(let x=0,M=0;x<y;x+=3){let v=m[x+0],S=m[x+1],U=m[x+2];E[M++]=v,E[M++]=S,E[M++]=S,E[M++]=U,E[M++]=U,E[M++]=v}}else{d=f.version;for(let m=0,x=0;m<y;m+=3){let M=m+0,v=m+1,S=m+2;E[x++]=M,E[x++]=v,E[x++]=v,E[x++]=S,E[x++]=S,E[x++]=M}}T.version=d;let _=r.get(g);_&&t.remove(_),r.set(g,T)}function h(g){let w=r.get(g);if(w){let f=g.index;f!==null&&w.version<f.version&&u(g)}else u(g);return r.get(g)}function p(){for(let g in s){let w=s[g].deref();w!==void 0&&A(w)}}return{get:l,update:c,getWireframeAttribute:h,dispose:p}}function Xm(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function A(u,h){i.drawElements(n,h,r,u*o),e.update(h,n,1)}function l(u,h,p){p!==0&&(i.drawElementsInstanced(n,h,r,u*o,p),e.update(h,n,p))}function c(u,h,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,u,0,p);let w=0;for(let f=0;f<p;f++)w+=h[f];e.update(w,n,1)}this.setMode=s,this.setIndex=a,this.render=A,this.renderInstances=l,this.renderMultiDraw=c}function qm(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Jt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Zm(i,t,e){let n=new WeakMap,s=new de;function r(o,a,A){let l=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=c!==void 0?c.length:0,h=n.get(a);if(h===void 0||h.count!==u){let M=function(){m.dispose(),n.delete(a),a.removeEventListener("dispose",M)};h!==void 0&&h.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,w=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],R=0;p===!0&&(R=1),g===!0&&(R=2),w===!0&&(R=3);let T=a.attributes.position.count*R,E=1;T>t.maxTextureSize&&(E=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);let _=new Float32Array(T*E*4*u),m=new rr(_,T,E,u);m.type=pn,m.needsUpdate=!0;let x=R*4;for(let v=0;v<u;v++){let S=f[v],U=d[v],B=y[v],P=T*E*4*v;for(let D=0;D<S.count;D++){let k=D*x;p===!0&&(s.fromBufferAttribute(S,D),_[P+k+0]=s.x,_[P+k+1]=s.y,_[P+k+2]=s.z,_[P+k+3]=0),g===!0&&(s.fromBufferAttribute(U,D),_[P+k+4]=s.x,_[P+k+5]=s.y,_[P+k+6]=s.z,_[P+k+7]=0),w===!0&&(s.fromBufferAttribute(B,D),_[P+k+8]=s.x,_[P+k+9]=s.y,_[P+k+10]=s.z,_[P+k+11]=B.itemSize===4?s.w:1)}}h={count:u,texture:m,size:new Ht(T,E)},n.set(a,h),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)A.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let w=0;w<l.length;w++)p+=l[w];let g=a.morphTargetsRelative?1:1-p;A.getUniforms().setValue(i,"morphTargetBaseInfluence",g),A.getUniforms().setValue(i,"morphTargetInfluences",l)}A.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),A.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function jm(i,t,e,n,s){let r=new WeakMap;function o(l){let c=s.render.frame,u=l.geometry,h=t.get(l,u);if(r.get(h)!==c&&(t.update(h),r.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",A)===!1&&l.addEventListener("dispose",A),r.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let p=l.skeleton;r.get(p)!==c&&(p.update(),r.set(p,c))}return h}function a(){r=new WeakMap}function A(l){let c=l.target;c.removeEventListener("dispose",A),n.releaseStatesOfObject(c),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:o,dispose:a}}var $m={[_r]:"LINEAR_TONE_MAPPING",[vr]:"REINHARD_TONE_MAPPING",[yr]:"CINEON_TONE_MAPPING",[Er]:"ACES_FILMIC_TONE_MAPPING",[Cr]:"AGX_TONE_MAPPING",[Br]:"NEUTRAL_TONE_MAPPING",[Sr]:"CUSTOM_TONE_MAPPING"};function tg(i,t,e,n,s,r){let o=new Ne(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,A=null,l=null,c=new Ie;c.setAttribute("position",new ge([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new ge([0,2,0,0,2,0],2));let u=new Bs({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new ue(c,u),p=new ui(-1,1,1,-1,0,1),g=null,w=null,f=!1,d,y=null,R=[],T=!1,E=performance.now();this.setSize=function(_,m){o.setSize(_,m),a!==null&&a.setSize(_,m),A!==null&&A.setSize(_,m);for(let x=0;x<R.length;x++){let M=R[x];M.setSize&&M.setSize(_,m)}},this.setEffects=function(_){R=_,T=R.length>0&&R[0].isRenderPass===!0;let m=o.width,x=o.height;R.length>0&&a===null&&(a=new Ne(m,x,{type:Ye,depthBuffer:!1,stencilBuffer:!1}),A=new Ne(m,x,{type:Ye,depthBuffer:!1,stencilBuffer:!1}));let M=s===!0&&R.some(v=>v.needsDepthTexture===!0);M!==(o.depthTexture!==null)&&(M===!0&&l===null&&(l=new hi(m,x),r===!0&&(l.format=ei,l.type=es)),o.dispose(),o.depthTexture=M?l:null,o.resolveDepthBuffer=M,o.storeMultisampledDepthBuffer=M);for(let v=0;v<R.length;v++){let S=R[v];S.setSize&&S.setSize(m,x),M&&S.needsDepthTexture===!0&&S.setDepthTexture&&S.setDepthTexture(l)}},this.begin=function(_,m){if(f||_.toneMapping===ti&&R.length===0)return!1;if(y=m,m!==null){let x=m.width,M=m.height;(o.width!==x||o.height!==M)&&this.setSize(x,M)}return T===!1&&_.setRenderTarget(o),d=_.toneMapping,_.toneMapping=ti,!0},this.hasRenderPass=function(){return T},this.end=function(_){_.toneMapping=d,f=!0;let m=performance.now(),x=(m-E)/1e3;E=m;let M=o,v=a;for(let S=0;S<R.length;S++){let U=R[S];U.enabled!==!1&&(U.render(_,v,M,x),U.needsSwap!==!1&&(M=v,v=v===a?A:a))}if(g!==_.outputColorSpace||w!==_.toneMapping){g=_.outputColorSpace,w=_.toneMapping,u.defines={},Ae.getTransfer(g)===xe&&(u.defines.SRGB_TRANSFER="");let S=$m[w];S&&(u.defines[S]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=M.texture,_.setRenderTarget(y),_.render(h,p),y=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),A!==null&&A.dispose(),l!==null&&l.dispose(),c.dispose(),u.dispose()}}var tu=new dn,eu=new hi(1,1),nu=new ur(1),iu=new rr,su=new Jo,ru=new hr,Ph=[],Uh=[],Fh=new Float32Array(16),Lh=new Float32Array(9),Nh=new Float32Array(4);function Ls(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Ph[s];if(r===void 0&&(r=new Float32Array(s),Ph[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Je(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ke(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function iA(i,t){let e=Uh[t];e===void 0&&(e=new Int32Array(t),Uh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function eg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function ng(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;i.uniform2fv(this.addr,t),Ke(e,t)}}function ig(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Je(e,t))return;i.uniform3fv(this.addr,t),Ke(e,t)}}function sg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;i.uniform4fv(this.addr,t),Ke(e,t)}}function rg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Je(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ke(e,t)}else{if(Je(e,n))return;Nh.set(n),i.uniformMatrix2fv(this.addr,!1,Nh),Ke(e,n)}}function og(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Je(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ke(e,t)}else{if(Je(e,n))return;Lh.set(n),i.uniformMatrix3fv(this.addr,!1,Lh),Ke(e,n)}}function ag(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Je(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ke(e,t)}else{if(Je(e,n))return;Fh.set(n),i.uniformMatrix4fv(this.addr,!1,Fh),Ke(e,n)}}function Ag(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function lg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;i.uniform2iv(this.addr,t),Ke(e,t)}}function cg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;i.uniform3iv(this.addr,t),Ke(e,t)}}function hg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;i.uniform4iv(this.addr,t),Ke(e,t)}}function ug(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function fg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;i.uniform2uiv(this.addr,t),Ke(e,t)}}function dg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;i.uniform3uiv(this.addr,t),Ke(e,t)}}function pg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;i.uniform4uiv(this.addr,t),Ke(e,t)}}function sA(i){return i.version===0&&(i.compareFunction=pl,i.needsUpdate=!0),i}function mg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=sA(eu):r=tu,e.setTexture2D(t||r,s)}function gg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||su,s)}function xg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=sA(nu):r=ru,e.setTextureCube(t||r,s)}function wg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||iu,s)}function Mg(i){switch(i){case 5126:return eg;case 35664:return ng;case 35665:return ig;case 35666:return sg;case 35674:return rg;case 35675:return og;case 35676:return ag;case 5124:case 35670:return Ag;case 35667:case 35671:return lg;case 35668:case 35672:return cg;case 35669:case 35673:return hg;case 5125:return ug;case 36294:return fg;case 36295:return dg;case 36296:return pg;case 35678:case 36198:case 36298:case 36306:case 35682:return mg;case 35679:case 36299:case 36307:return gg;case 35680:case 36300:case 36308:case 36293:return xg;case 36289:case 36303:case 36311:case 36292:return wg}}function _g(i,t){i.uniform1fv(this.addr,t)}function vg(i,t){let e=Ls(t,this.size,2);i.uniform2fv(this.addr,e)}function yg(i,t){let e=Ls(t,this.size,3);i.uniform3fv(this.addr,e)}function Eg(i,t){let e=Ls(t,this.size,4);i.uniform4fv(this.addr,e)}function Sg(i,t){let e=Ls(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Cg(i,t){let e=Ls(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Bg(i,t){let e=Ls(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function bg(i,t){i.uniform1iv(this.addr,t)}function Tg(i,t){i.uniform2iv(this.addr,t)}function Ig(i,t){i.uniform3iv(this.addr,t)}function Dg(i,t){i.uniform4iv(this.addr,t)}function Rg(i,t){i.uniform1uiv(this.addr,t)}function Pg(i,t){i.uniform2uiv(this.addr,t)}function Ug(i,t){i.uniform3uiv(this.addr,t)}function Fg(i,t){i.uniform4uiv(this.addr,t)}function Lg(i,t,e){let n=this.cache,s=t.length,r=iA(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),Ke(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=sA(eu):o=tu;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Ng(i,t,e){let n=this.cache,s=t.length,r=iA(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),Ke(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||su,r[o])}function Qg(i,t,e){let n=this.cache,s=t.length,r=iA(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),Ke(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=sA(nu):o=ru;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function Og(i,t,e){let n=this.cache,s=t.length,r=iA(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),Ke(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||iu,r[o])}function Gg(i){switch(i){case 5126:return _g;case 35664:return vg;case 35665:return yg;case 35666:return Eg;case 35674:return Sg;case 35675:return Cg;case 35676:return Bg;case 5124:case 35670:return bg;case 35667:case 35671:return Tg;case 35668:case 35672:return Ig;case 35669:case 35673:return Dg;case 5125:return Rg;case 36294:return Pg;case 36295:return Ug;case 36296:return Fg;case 35678:case 36198:case 36298:case 36306:case 35682:return Lg;case 35679:case 36299:case 36307:return Ng;case 35680:case 36300:case 36308:case 36293:return Qg;case 36289:case 36303:case 36311:case 36292:return Og}}var Rl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Mg(e.type)}},Pl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Gg(e.type)}},Ul=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Tl=/(\w+)(\])?(\[|\.)?/g;function Qh(i,t){i.seq.push(t),i.map[t.id]=t}function kg(i,t,e){let n=i.name,s=n.length;for(Tl.lastIndex=0;;){let r=Tl.exec(n),o=Tl.lastIndex,a=r[1],A=r[2]==="]",l=r[3];if(A&&(a=a|0),l===void 0||l==="["&&o+2===s){Qh(e,l===void 0?new Rl(a,i,t):new Pl(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Ul(a),Qh(e,u)),e=u}}}var Ps=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),A=t.getUniformLocation(e,a.name);kg(a,A,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],A=n[a.id];A.needsUpdate!==!1&&a.setValue(t,A.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Oh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Hg=37297,zg=0;function Vg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Gh=new jt;function Wg(i){Ae._getMatrix(Gh,Ae.workingColorSpace,i);let t=`mat3( ${Gh.elements.map(e=>e.toFixed(4))} )`;switch(Ae.getTransfer(i)){case ir:return[t,"LinearTransferOETF"];case xe:return[t,"sRGBTransferOETF"];default:return Kt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function kh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Vg(i.getShaderSource(t),a)}else return r}function Yg(i,t){let e=Wg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Jg={[_r]:"Linear",[vr]:"Reinhard",[yr]:"Cineon",[Er]:"ACESFilmic",[Cr]:"AgX",[Br]:"Neutral",[Sr]:"Custom"};function Kg(i,t){let e=Jg[t];return e===void 0?(Kt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var tA=new J;function Xg(){Ae.getLuminanceCoefficients(tA);let i=tA.x.toFixed(4),t=tA.y.toFixed(4),e=tA.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function qg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qr).join(`
`)}function Zg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function jg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Qr(i){return i!==""}function Hh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function zh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var $g=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fl(i){return i.replace($g,t0)}function t0(i,t){let e=ie[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Fl(e)}var e0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vh(i){return i.replace(e0,n0)}function n0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Wh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var i0={[ji]:"SHADOWMAP_TYPE_PCF",[Is]:"SHADOWMAP_TYPE_VSM"};function s0(i){return i0[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var r0={[Ii]:"ENVMAP_MODE_REFRACTION"};function o0(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":r0[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var a0={[sl]:"ENVMAP_BLENDING_MULTIPLY",[ch]:"ENVMAP_BLENDING_MIX",[hh]:"ENVMAP_BLENDING_ADD"};function A0(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":a0[i.combine]||"ENVMAP_BLENDING_NONE"}function l0(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,A=s0(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=o0(e),u=A0(e),h=qg(e),p=Zg(r),g=s.createProgram(),w,f,d=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(w=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Qr).join(`
`),w.length>0&&(w+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Qr).join(`
`),f.length>0&&(f+=`
`)):(w=[Wh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+A:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qr).join(`
`),f=[Wh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+A:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ti?"#define TONE_MAPPING":"",e.toneMapping!==ti?ie.tonemapping_pars_fragment:"",e.toneMapping!==ti?Kg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ie.colorspace_pars_fragment,Yg("linearToOutputTexel",e.outputColorSpace),Xg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Qr).join(`
`)),o=Fl(o),o=Hh(o,e),o=zh(o,e),a=Fl(a),a=Hh(a,e),a=zh(a,e),o=Vh(o),a=Vh(a),e.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,w=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+w,f=["#define varying in",e.glslVersion===gl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===gl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let y=d+w+o,R=d+f+a,T=Oh(s,s.VERTEX_SHADER,y),E=Oh(s,s.FRAGMENT_SHADER,R);s.attachShader(g,T),s.attachShader(g,E),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function _(v){if(i.debug.checkShaderErrors){let S=s.getProgramInfoLog(g)||"",U=s.getShaderInfoLog(T)||"",B=s.getShaderInfoLog(E)||"",P=S.trim(),D=U.trim(),k=B.trim(),F=!0,O=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,T,E);else{let N=kh(s,T,"vertex"),W=kh(s,E,"fragment");Jt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+v.name+`
Material Type: `+v.type+`

Program Info Log: `+P+`
`+N+`
`+W)}else P!==""?Kt("WebGLProgram: Program Info Log:",P):(D===""||k==="")&&(O=!1);O&&(v.diagnostics={runnable:F,programLog:P,vertexShader:{log:D,prefix:w},fragmentShader:{log:k,prefix:f}})}s.deleteShader(T),s.deleteShader(E),m=new Ps(s,g),x=jg(s,g)}let m;this.getUniforms=function(){return m===void 0&&_(this),m};let x;this.getAttributes=function(){return x===void 0&&_(this),x};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(g,Hg)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=zg++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=T,this.fragmentShader=E,this}var c0=0,Ll=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Nl(t),e.set(t,n)),n}},Nl=class{constructor(t){this.id=c0++,this.code=t,this.usedTimes=0}};function h0(i){return i===Di||i===Ur||i===Fr}function u0(i,t,e,n,s,r){let o=new Es,a=new Ll,A=new Set,l=[],c=new Map,u=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(m){return A.add(m),m===0?"uv":`uv${m}`}function g(m,x,M,v,S,U){let B=v.fog,P=S.geometry,D=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?v.environment:null,k=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,F=t.get(m.envMap||D,k),O=h[m.type],N=n.precision;m.precision!==null&&(N=n.getMaxPrecision(m.precision),N!==m.precision&&Kt("WebGLProgram.getParameters:",m.precision,"not supported, using",N,"instead."));let W=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,Q=W!==void 0?W.length:0,j=0;P.morphAttributes.position!==void 0&&(j=1),P.morphAttributes.normal!==void 0&&(j=2),P.morphAttributes.color!==void 0&&(j=3);let Y,G,dt,xt;if(O){let bt=ii[O];Y=bt.vertexShader,G=bt.fragmentShader}else{Y=m.vertexShader,G=m.fragmentShader;let bt=a.getVertexShaderStage(m),Xt=a.getFragmentShaderStage(m);a.update(m,bt,Xt),dt=bt.id,xt=Xt.id}let q=i.getRenderTarget(),K=i.state.buffers.depth.getReversed(),vt=S.isInstancedMesh===!0,pt=S.isBatchedMesh===!0,yt=!!m.map,Bt=!!m.matcap,nt=!!F,tt=nt&&F.isPMREMTexture===!0,Et=!!m.aoMap,Rt=!!m.lightMap,te=!!m.bumpMap&&m.wireframe===!1,kt=!!m.normalMap,ne=!!m.displacementMap,re=!!m.emissiveMap,se=!!m.metalnessMap,Tt=!!m.roughnessMap,Qt=m.anisotropy>0,H=m.clearcoat>0,$t=m.diffuseRoughness>0,oe=m.dispersion>0,fe=m.retroreflectivity>0,$=m.iridescence>0,_e=m.sheen>0,Pt=m.transmission>0,it=Qt&&!!m.anisotropyMap,I=H&&!!m.clearcoatMap,C=H&&!!m.clearcoatNormalMap,z=H&&!!m.clearcoatRoughnessMap,ct=$t&&!!m.diffuseRoughnessMap,rt=$&&!!m.iridescenceMap,wt=$&&!!m.iridescenceThicknessMap,Mt=_e&&!!m.sheenColorMap,ot=_e&&!!m.sheenRoughnessMap,At=!!m.specularMap,X=!!m.specularColorMap,Ct=!!m.specularIntensityMap,L=Pt&&!!m.transmissionMap,at=Pt&&!!m.thicknessMap,ht=!!m.gradientMap,ft=!!m.alphaMap,mt=m.alphaTest>0,_t=!!m.alphaHash,Nt=!!m.extensions,ut=ti;m.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(ut=i.toneMapping);let Yt=tt?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,Ft={shaderID:O,shaderType:m.type,shaderName:m.name,vertexShader:Y,fragmentShader:G,defines:m.defines,customVertexShaderID:dt,customFragmentShaderID:xt,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:N,batching:pt,batchingColor:pt&&S._colorsTexture!==null,instancing:vt,instancingColor:vt&&S.instanceColor!==null,instancingMorph:vt&&S.morphTexture!==null,outputColorSpace:q===null?i.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:Ae.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:yt,matcap:Bt,envMap:nt,envMapMode:nt&&F.mapping,envMapPMREM:tt,envMapMaxLod:tt?Yt.length-1:null,envMapSize:tt?Yt[0].width:null,aoMap:Et,lightMap:Rt,bumpMap:te,normalMap:kt,displacementMap:ne,emissiveMap:re,normalMapObjectSpace:kt&&m.normalMapType===dh,normalMapTangentSpace:kt&&m.normalMapType===Za,packedNormalMap:kt&&m.normalMapType===Za&&h0(m.normalMap.format),metalnessMap:se,roughnessMap:Tt,anisotropy:Qt,anisotropyMap:it,clearcoat:H,clearcoatMap:I,clearcoatNormalMap:C,clearcoatRoughnessMap:z,diffuseRoughness:$t,diffuseRoughnessMap:ct,dispersion:oe,retroreflection:fe,iridescence:$,iridescenceMap:rt,iridescenceThicknessMap:wt,sheen:_e,sheenColorMap:Mt,sheenRoughnessMap:ot,specularMap:At,specularColorMap:X,specularIntensityMap:Ct,transmission:Pt,transmissionMap:L,thicknessMap:at,gradientMap:ht,opaque:m.transparent===!1&&m.blending===Ds&&m.alphaToCoverage===!1,alphaMap:ft,alphaTest:mt,alphaHash:_t,combine:m.combine,mapUv:yt&&p(m.map.channel),aoMapUv:Et&&p(m.aoMap.channel),lightMapUv:Rt&&p(m.lightMap.channel),bumpMapUv:te&&p(m.bumpMap.channel),normalMapUv:kt&&p(m.normalMap.channel),displacementMapUv:ne&&p(m.displacementMap.channel),emissiveMapUv:re&&p(m.emissiveMap.channel),metalnessMapUv:se&&p(m.metalnessMap.channel),roughnessMapUv:Tt&&p(m.roughnessMap.channel),anisotropyMapUv:it&&p(m.anisotropyMap.channel),clearcoatMapUv:I&&p(m.clearcoatMap.channel),clearcoatNormalMapUv:C&&p(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&p(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ct&&p(m.diffuseRoughnessMap.channel),iridescenceMapUv:rt&&p(m.iridescenceMap.channel),iridescenceThicknessMapUv:wt&&p(m.iridescenceThicknessMap.channel),sheenColorMapUv:Mt&&p(m.sheenColorMap.channel),sheenRoughnessMapUv:ot&&p(m.sheenRoughnessMap.channel),specularMapUv:At&&p(m.specularMap.channel),specularColorMapUv:X&&p(m.specularColorMap.channel),specularIntensityMapUv:Ct&&p(m.specularIntensityMap.channel),transmissionMapUv:L&&p(m.transmissionMap.channel),thicknessMapUv:at&&p(m.thicknessMap.channel),alphaMapUv:ft&&p(m.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(kt||Qt),vertexNormals:!!P.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:S.isPoints===!0&&!!P.attributes.uv&&(yt||ft),fog:!!B,useFog:m.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||P.attributes.normal===void 0&&kt===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:K,skinning:S.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:j,numSunLights:x.sun.length,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numSunLightShadows:x.sunShadowMap.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(bt=>bt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&M.length>0,shadowMapType:i.shadowMap.type,toneMapping:ut,decodeVideoTexture:yt&&m.map.isVideoTexture===!0&&Ae.getTransfer(m.map.colorSpace)===xe,decodeVideoTextureEmissive:re&&m.emissiveMap.isVideoTexture===!0&&Ae.getTransfer(m.emissiveMap.colorSpace)===xe,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Le,flipSided:m.side===Ve,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Nt&&m.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Nt&&m.extensions.multiDraw===!0||pt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Ft.vertexUv1s=A.has(1),Ft.vertexUv2s=A.has(2),Ft.vertexUv3s=A.has(3),A.clear(),Ft}function w(m){let x=[];if(m.shaderID?x.push(m.shaderID):(x.push(m.customVertexShaderID),x.push(m.customFragmentShaderID)),m.defines!==void 0)for(let M in m.defines)x.push(M),x.push(m.defines[M]);return m.isRawShaderMaterial===!1&&(f(x,m),d(x,m)),x.push(m.customProgramCacheKey),x.join()}function f(m,x){m.push(x.precision),m.push(x.outputColorSpace),m.push(x.envMapMode),m.push(x.envMapPMREM),m.push(x.envMapMaxLod),m.push(x.envMapSize),m.push(x.mapUv),m.push(x.alphaMapUv),m.push(x.lightMapUv),m.push(x.aoMapUv),m.push(x.bumpMapUv),m.push(x.normalMapUv),m.push(x.displacementMapUv),m.push(x.emissiveMapUv),m.push(x.metalnessMapUv),m.push(x.roughnessMapUv),m.push(x.anisotropyMapUv),m.push(x.clearcoatMapUv),m.push(x.clearcoatNormalMapUv),m.push(x.clearcoatRoughnessMapUv),m.push(x.diffuseRoughnessMapUv),m.push(x.iridescenceMapUv),m.push(x.iridescenceThicknessMapUv),m.push(x.sheenColorMapUv),m.push(x.sheenRoughnessMapUv),m.push(x.specularMapUv),m.push(x.specularColorMapUv),m.push(x.specularIntensityMapUv),m.push(x.transmissionMapUv),m.push(x.thicknessMapUv),m.push(x.combine),m.push(x.fogExp2),m.push(x.sizeAttenuation),m.push(x.morphTargetsCount),m.push(x.numSunLights),m.push(x.numDirLights),m.push(x.numPointLights),m.push(x.numSpotLights),m.push(x.numSpotLightMaps),m.push(x.numHemiLights),m.push(x.numRectAreaLights),m.push(x.numSunLightShadows),m.push(x.numDirLightShadows),m.push(x.numPointLightShadows),m.push(x.numSpotLightShadows),m.push(x.numSpotLightShadowsWithMaps),m.push(x.numLightProbeGrids),m.push(x.shadowMapType),m.push(x.toneMapping),m.push(x.numClippingPlanes),m.push(x.numClipIntersection),m.push(x.depthPacking)}function d(m,x){o.disableAll(),x.instancing&&o.enable(0),x.instancingColor&&o.enable(1),x.instancingMorph&&o.enable(2),x.matcap&&o.enable(3),x.envMap&&o.enable(4),x.normalMapObjectSpace&&o.enable(5),x.normalMapTangentSpace&&o.enable(6),x.clearcoat&&o.enable(7),x.iridescence&&o.enable(8),x.alphaTest&&o.enable(9),x.vertexColors&&o.enable(10),x.vertexAlphas&&o.enable(11),x.vertexUv1s&&o.enable(12),x.vertexUv2s&&o.enable(13),x.vertexUv3s&&o.enable(14),x.vertexTangents&&o.enable(15),x.anisotropy&&o.enable(16),x.alphaHash&&o.enable(17),x.batching&&o.enable(18),x.dispersion&&o.enable(19),x.retroreflection&&o.enable(24),x.diffuseRoughness&&o.enable(25),x.batchingColor&&o.enable(20),x.gradientMap&&o.enable(21),x.packedNormalMap&&o.enable(22),x.vertexNormals&&o.enable(23),m.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reversedDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),x.numLightProbeGrids>0&&o.enable(22),x.hasPositionAttribute&&o.enable(23),m.push(o.mask)}function y(m){let x=h[m.type],M;if(x){let v=ii[x];M=mi.clone(v.uniforms)}else M=m.uniforms;return M}function R(m,x){let M=c.get(x);return M!==void 0?++M.usedTimes:(M=new l0(i,x,m,s),l.push(M),c.set(x,M)),M}function T(m){if(--m.usedTimes===0){let x=l.indexOf(m);l[x]=l[l.length-1],l.pop(),c.delete(m.cacheKey),m.destroy()}}function E(m){a.remove(m)}function _(){a.dispose()}return{getParameters:g,getProgramCacheKey:w,getUniforms:y,acquireProgram:R,releaseProgram:T,releaseShaderCache:E,programs:l,dispose:_}}function f0(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,A){i.get(o)[a]=A}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function d0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Yh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Jh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(h){let p=0;return h.isInstancedMesh&&(p+=2),h.isSkinnedMesh&&(p+=1),p}function a(h,p,g,w,f,d){let y=i[t];return y===void 0?(y={id:h.id,object:h,geometry:p,material:g,materialVariant:o(h),groupOrder:w,renderOrder:h.renderOrder,z:f,group:d},i[t]=y):(y.id=h.id,y.object=h,y.geometry=p,y.material=g,y.materialVariant=o(h),y.groupOrder=w,y.renderOrder=h.renderOrder,y.z=f,y.group=d),t++,y}function A(h,p,g,w,f,d,y){y.reversedDepth===!0&&(f=-f);let R=a(h,p,g,w,f,d);g.transmission>0?n.push(R):g.transparent===!0?s.push(R):e.push(R)}function l(h,p,g,w,f,d){let y=a(h,p,g,w,f,d);g.transmission>0?n.unshift(y):g.transparent===!0?s.unshift(y):e.unshift(y)}function c(h,p){e.length>1&&e.sort(h||d0),n.length>1&&n.sort(p||Yh),s.length>1&&s.sort(p||Yh)}function u(){for(let h=t,p=i.length;h<p;h++){let g=i[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:A,unshift:l,finish:u,sort:c}}function p0(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Jh,i.set(n,[o])):s>=r.length?(o=new Jh,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function m0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new J,color:new St};break;case"SpotLight":e={position:new J,direction:new J,color:new St,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new J,color:new St,distance:0,decay:0};break;case"HemisphereLight":e={direction:new J,skyColor:new St,groundColor:new St};break;case"RectAreaLight":e={color:new St,position:new J,halfWidth:new J,halfHeight:new J};break}return i[t.id]=e,e}}}function g0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var x0=0;function w0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function M0(i){let t=new m0,e=g0(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new J,r=new ee,o=new ee;function a(l){let c=0,u=0,h=0,p=0,g=0,w=0,f=0,d=0,y=0,R=0,T=0,E=0,_=0,m=0,x=0,M=0;l.sort(w0);for(let S=0,U=l.length;S<U;S++){let B=l[S],P=B.color,D=B.intensity,k=B.distance,F=null;if(B.shadow&&B.shadow.map&&(B.shadow.map.texture.format===Di?F=B.shadow.map.texture:F=B.shadow.map.depthTexture||B.shadow.map.texture),B.isAmbientLight)c+=P.r*D,u+=P.g*D,h+=P.b*D;else if(B.isSunLight){let O=t.get(B);if(O.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let N=B.shadow,W=e.get(B);W.shadowIntensity=N.intensity,W.shadowBias=N.bias,W.shadowNormalBias=N.normalBias,W.shadowRadius=N.radius,W.shadowMapSize.copy(N.mapSize).multiply(N.getFrameExtents()),n.sunShadow[g]=W,n.sunShadowMap[g]=F;let Q=N.getViewportCount();for(let j=0;j<Q;j++)n.sunShadowMatrix[w+j]=N.getMatrix(j),n.sunShadowCascade[w+j]=N._cascadeData[j];w+=Q,g++}n.sun[p]=O,p++}else if(B.isDirectionalLight){let O=t.get(B);if(O.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let N=B.shadow,W=e.get(B);W.shadowIntensity=N.intensity,W.shadowBias=N.bias,W.shadowNormalBias=N.normalBias,W.shadowRadius=N.radius,W.shadowMapSize=N.mapSize,n.directionalShadow[f]=W,n.directionalShadowMap[f]=F,n.directionalShadowMatrix[f]=B.shadow.matrix,E++}n.directional[f]=O,f++}else if(B.isSpotLight){let O=t.get(B);O.position.setFromMatrixPosition(B.matrixWorld),O.color.copy(P).multiplyScalar(D),O.distance=k,O.coneCos=Math.cos(B.angle),O.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),O.decay=B.decay,n.spot[y]=O;let N=B.shadow;if(B.map&&(n.spotLightMap[x]=B.map,x++,N.updateMatrices(B),B.castShadow&&M++),n.spotLightMatrix[y]=N.matrix,B.castShadow){let W=e.get(B);W.shadowIntensity=N.intensity,W.shadowBias=N.bias,W.shadowNormalBias=N.normalBias,W.shadowRadius=N.radius,W.shadowMapSize=N.mapSize,n.spotShadow[y]=W,n.spotShadowMap[y]=F,m++}y++}else if(B.isRectAreaLight){let O=t.get(B);O.color.copy(P).multiplyScalar(D),O.halfWidth.set(B.width*.5,0,0),O.halfHeight.set(0,B.height*.5,0),n.rectArea[R]=O,R++}else if(B.isPointLight){let O=t.get(B);if(O.color.copy(B.color).multiplyScalar(B.intensity),O.distance=B.distance,O.decay=B.decay,B.castShadow){let N=B.shadow,W=e.get(B);W.shadowIntensity=N.intensity,W.shadowBias=N.bias,W.shadowNormalBias=N.normalBias,W.shadowRadius=N.radius,W.shadowMapSize=N.mapSize,W.shadowCameraNear=N.camera.near,W.shadowCameraFar=N.camera.far,n.pointShadow[d]=W,n.pointShadowMap[d]=F,n.pointShadowMatrix[d]=B.shadow.matrix,_++}n.point[d]=O,d++}else if(B.isHemisphereLight){let O=t.get(B);O.skyColor.copy(B.color).multiplyScalar(D),O.groundColor.copy(B.groundColor).multiplyScalar(D),n.hemi[T]=O,T++}}R>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ut.LTC_FLOAT_1,n.rectAreaLTC2=Ut.LTC_FLOAT_2):(n.rectAreaLTC1=Ut.LTC_HALF_1,n.rectAreaLTC2=Ut.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=u,n.ambient[2]=h;let v=n.hash;(v.sunLength!==p||v.directionalLength!==f||v.pointLength!==d||v.spotLength!==y||v.rectAreaLength!==R||v.hemiLength!==T||v.numSunShadows!==g||v.numDirectionalShadows!==E||v.numPointShadows!==_||v.numSpotShadows!==m||v.numSpotMaps!==x)&&(n.sun.length=p,n.directional.length=f,n.spot.length=y,n.rectArea.length=R,n.point.length=d,n.hemi.length=T,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=w,n.sunShadowCascade.length=w,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=_,n.pointShadowMap.length=_,n.pointShadowMatrix.length=_,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+x-M,n.spotLightMap.length=x,n.numSpotLightShadowsWithMaps=M,v.sunLength=p,v.directionalLength=f,v.pointLength=d,v.spotLength=y,v.rectAreaLength=R,v.hemiLength=T,v.numSunShadows=g,v.numDirectionalShadows=E,v.numPointShadows=_,v.numSpotShadows=m,v.numSpotMaps=x,n.version=x0++)}function A(l,c){let u=0,h=0,p=0,g=0,w=0,f=0,d=c.matrixWorldInverse;for(let y=0,R=l.length;y<R;y++){let T=l[y];if(T.isSunLight){let E=n.sun[u];E.direction.setFromMatrixPosition(T.matrixWorld),E.direction.transformDirection(d),u++}else if(T.isDirectionalLight){let E=n.directional[h];E.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(d),h++}else if(T.isSpotLight){let E=n.spot[g];E.position.setFromMatrixPosition(T.matrixWorld),E.position.applyMatrix4(d),E.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(d),g++}else if(T.isRectAreaLight){let E=n.rectArea[w];E.position.setFromMatrixPosition(T.matrixWorld),E.position.applyMatrix4(d),o.identity(),r.copy(T.matrixWorld),r.premultiply(d),o.extractRotation(r),E.halfWidth.set(T.width*.5,0,0),E.halfHeight.set(0,T.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),w++}else if(T.isPointLight){let E=n.point[p];E.position.setFromMatrixPosition(T.matrixWorld),E.position.applyMatrix4(d),p++}else if(T.isHemisphereLight){let E=n.hemi[f];E.direction.setFromMatrixPosition(T.matrixWorld),E.direction.transformDirection(d),f++}}}return{setup:a,setupView:A,state:n}}function Kh(i){let t=new M0(i),e=[],n=[],s=[];function r(u){c.camera=u,e.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){n.push(u)}function A(){t.setup(e),s.sort((u,h)=>u.priority-h.priority||u.id-h.id)}function l(u){t.setupView(e,u)}let c={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:c,setupLights:A,setupLightsView:l,pushLight:o,pushShadow:a}}function _0(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Kh(i),t.set(s,[a])):r>=o.length?(a=new Kh(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var v0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,y0=`uniform sampler2D shadow_pass;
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
}`,E0=[new J(1,0,0),new J(-1,0,0),new J(0,1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1)],S0=[new J(0,-1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1),new J(0,-1,0),new J(0,-1,0)],Xh=new ee,Nr=new J,Il=new J;function C0(i,t,e){let n=new Ci,s=new Ht,r=new Ht,o=new de,a=new $o,A=new ta,l={},c=e.maxTextureSize,u={[$n]:Ve,[Ve]:$n,[Le]:Le},h=new pe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ht},radius:{value:4}},vertexShader:v0,fragmentShader:y0}),p=h.clone();p.defines.HORIZONTAL_PASS=1;let g=new Ie;g.setAttribute("position",new Fe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let w=new ue(g,h),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ji;let d=this.type;this.render=function(_,m,x){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||_.length===0)return;this.type===Wc&&(Kt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ji);let M=i.getRenderTarget(),v=i.getActiveCubeFace(),S=i.getActiveMipmapLevel(),U=i.state;U.setBlending(fi),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let B=d!==this.type;B&&m.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(D=>D.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,D=_.length;P<D;P++){let k=_[P],F=k.shadow;if(F===void 0){Kt("WebGLShadowMap:",k,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let O=F.getFrameExtents();s.multiply(O),r.copy(F.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/O.x),s.x=r.x*O.x,F.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/O.y),s.y=r.y*O.y,F.mapSize.y=r.y));let N=i.state.buffers.depth.getReversed();if(F.camera._reversedDepth=N,F.map===null||B===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===Is){if(k.isPointLight){Kt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new Ne(s.x,s.y,{format:Di,type:Ye,minFilter:un,magFilter:un,generateMipmaps:!1}),F.map.texture.name=k.name+".shadowMap",F.map.depthTexture=new hi(s.x,s.y,pn),F.map.depthTexture.name=k.name+".shadowMapDepth",F.map.depthTexture.format=Yn,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Re,F.map.depthTexture.magFilter=Re}else k.isPointLight?(F.map=new Or(s.x),F.map.depthTexture=new ur(s.x,On)):(F.map=new Ne(s.x,s.y),F.map.depthTexture=new hi(s.x,s.y,On)),F.map.depthTexture.name=k.name+".shadowMap",F.map.depthTexture.format=Yn,this.type===ji?(F.map.depthTexture.compareFunction=N?dl:fl,F.map.depthTexture.minFilter=un,F.map.depthTexture.magFilter=un):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Re,F.map.depthTexture.magFilter=Re);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==s.x||F.map.height!==s.y)&&F.map.setSize(s.x,s.y);let W=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();k.isPointLight!==!0&&F.updateMatrices(k,x);let Q=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:x.layers;for(let j=0;j<W;j++){let Y=F.getCamera(j);if(k.isPointLight){let G=F.camera,dt=F.matrix,xt=k.distance||G.far;xt!==G.far&&(G.far=xt,G.updateProjectionMatrix()),Nr.setFromMatrixPosition(k.matrixWorld),G.position.copy(Nr),Il.copy(G.position),Il.add(E0[j]),G.up.copy(S0[j]),G.lookAt(Il),G.updateMatrixWorld(),dt.makeTranslation(-Nr.x,-Nr.y,-Nr.z),Xh.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),F._frustum.setFromProjectionMatrix(Xh,G.coordinateSystem,G.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)i.setRenderTarget(F.map,j),i.clear();else{j===0&&(i.setRenderTarget(F.map),i.clear());let G=F.getViewport(j);o.set(r.x*G.x,r.y*G.y,r.x*G.z,r.y*G.w),U.viewport(o)}n=F.getFrustum(j),T(m,x,Y,k,Q,this.type)}F.isPointLightShadow!==!0&&this.type===Is&&y(F,x),F.needsUpdate=!1}d=this.type,f.needsUpdate=!1,i.setRenderTarget(M,v,S)};function y(_,m){let x=t.update(w);h.defines.VSM_SAMPLES!==_.blurSamples&&(h.defines.VSM_SAMPLES=_.blurSamples,p.defines.VSM_SAMPLES=_.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),_.mapPass===null?_.mapPass=new Ne(s.x,s.y,{format:Di,type:Ye}):(_.mapPass.width!==_.map.width||_.mapPass.height!==_.map.height)&&_.mapPass.setSize(_.map.width,_.map.height),h.uniforms.shadow_pass.value=_.map.depthTexture,h.uniforms.resolution.value.set(_.map.width,_.map.height),h.uniforms.radius.value=_.radius,i.setRenderTarget(_.mapPass),i.clear(),i.renderBufferDirect(m,null,x,h,w,null),p.uniforms.shadow_pass.value=_.mapPass.texture,p.uniforms.resolution.value.set(_.map.width,_.map.height),p.uniforms.radius.value=_.radius,i.setRenderTarget(_.map),i.clear(),i.renderBufferDirect(m,null,x,p,w,null)}function R(_,m,x,M){let v=null,S=x.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(S!==void 0)v=S;else if(v=x.isPointLight===!0?A:a,i.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let U=v.uuid,B=m.uuid,P=l[U];P===void 0&&(P={},l[U]=P);let D=P[B];D===void 0&&(D=v.clone(),P[B]=D,m.addEventListener("dispose",E)),v=D}if(v.visible=m.visible,v.wireframe=m.wireframe,M===Is?v.side=m.shadowSide!==null?m.shadowSide:m.side:v.side=m.shadowSide!==null?m.shadowSide:u[m.side],v.alphaMap=m.alphaMap,v.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,v.map=m.map,v.clipShadows=m.clipShadows,v.clippingPlanes=m.clippingPlanes,v.clipIntersection=m.clipIntersection,v.displacementMap=m.displacementMap,v.displacementScale=m.displacementScale,v.displacementBias=m.displacementBias,v.wireframeLinewidth=m.wireframeLinewidth,v.linewidth=m.linewidth,x.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let U=i.properties.get(v);U.light=x}return v}function T(_,m,x,M,v,S){if(_.visible===!1)return;if(_.layers.test(v)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&S===Is)&&(!_.frustumCulled||_.intersectsFrustum(n))){_.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,_.matrixWorld);let P=t.update(_),D=_.material;if(Array.isArray(D)){let k=P.groups;for(let F=0,O=k.length;F<O;F++){let N=k[F],W=D[N.materialIndex];if(W&&W.visible){let Q=R(_,W,M,S);_.onBeforeShadow(i,_,m,x,P,Q,N),i.renderBufferDirect(x,null,P,Q,_,N),_.onAfterShadow(i,_,m,x,P,Q,N)}}}else if(D.visible){let k=R(_,D,M,S);_.onBeforeShadow(i,_,m,x,P,k,null),i.renderBufferDirect(x,null,P,k,_,null),_.onAfterShadow(i,_,m,x,P,k,null)}}let B=_.children;for(let P=0,D=B.length;P<D;P++)T(B[P],m,x,M,v,S)}function E(_){_.target.removeEventListener("dispose",E);for(let x in l){let M=l[x],v=_.target.uuid;v in M&&(M[v].dispose(),delete M[v])}}}function B0(i,t){function e(){let L=!1,at=new de,ht=null,ft=new de(0,0,0,0);return{setMask:function(mt){ht!==mt&&!L&&(i.colorMask(mt,mt,mt,mt),ht=mt)},setLocked:function(mt){L=mt},setClear:function(mt,_t,Nt,ut,Yt){Yt===!0&&(mt*=ut,_t*=ut,Nt*=ut),at.set(mt,_t,Nt,ut),ft.equals(at)===!1&&(i.clearColor(mt,_t,Nt,ut),ft.copy(at))},reset:function(){L=!1,ht=null,ft.set(-1,0,0,0)}}}function n(){let L=!1,at=!1,ht=null,ft=null,mt=null;return{setReversed:function(_t){if(at!==_t){let Nt=t.get("EXT_clip_control");_t?Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.ZERO_TO_ONE_EXT):Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.NEGATIVE_ONE_TO_ONE_EXT),at=_t;let ut=mt;mt=null,this.setClear(ut)}},getReversed:function(){return at},setTest:function(_t){_t?K(i.DEPTH_TEST):vt(i.DEPTH_TEST)},setMask:function(_t){ht!==_t&&!L&&(i.depthMask(_t),ht=_t)},setFunc:function(_t){if(at&&(_t=Sh[_t]),ft!==_t){switch(_t){case Uo:i.depthFunc(i.NEVER);break;case Fo:i.depthFunc(i.ALWAYS);break;case Lo:i.depthFunc(i.LESS);break;case Ms:i.depthFunc(i.LEQUAL);break;case No:i.depthFunc(i.EQUAL);break;case Qo:i.depthFunc(i.GEQUAL);break;case Oo:i.depthFunc(i.GREATER);break;case Go:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ft=_t}},setLocked:function(_t){L=_t},setClear:function(_t){mt!==_t&&(mt=_t,at&&(_t=1-_t),i.clearDepth(_t))},reset:function(){L=!1,ht=null,ft=null,mt=null,at=!1}}}function s(){let L=!1,at=null,ht=null,ft=null,mt=null,_t=null,Nt=null,ut=null,Yt=null;return{setTest:function(Ft){L||(Ft?K(i.STENCIL_TEST):vt(i.STENCIL_TEST))},setMask:function(Ft){at!==Ft&&!L&&(i.stencilMask(Ft),at=Ft)},setFunc:function(Ft,bt,Xt){(ht!==Ft||ft!==bt||mt!==Xt)&&(i.stencilFunc(Ft,bt,Xt),ht=Ft,ft=bt,mt=Xt)},setOp:function(Ft,bt,Xt){(_t!==Ft||Nt!==bt||ut!==Xt)&&(i.stencilOp(Ft,bt,Xt),_t=Ft,Nt=bt,ut=Xt)},setLocked:function(Ft){L=Ft},setClear:function(Ft){Yt!==Ft&&(i.clearStencil(Ft),Yt=Ft)},reset:function(){L=!1,at=null,ht=null,ft=null,mt=null,_t=null,Nt=null,ut=null,Yt=null}}}let r=new e,o=new n,a=new s,A={},l=new WeakMap,c={},u={},h={},p=new WeakMap,g=[],w=null,f=!1,d=null,y=null,R=null,T=null,E=null,_=null,m=null,x=new St(0,0,0),M=0,v=!1,S=null,U=null,B=null,P=null,D=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,O=0,N=i.getParameter(i.VERSION);N.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(N)[1]),F=O>=1):N.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),F=O>=2);let W=null,Q={},j=i.getParameter(i.SCISSOR_BOX),Y=i.getParameter(i.VIEWPORT),G=new de().fromArray(j),dt=new de().fromArray(Y);function xt(L,at,ht,ft){let mt=new Uint8Array(4),_t=i.createTexture();i.bindTexture(L,_t),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Nt=0;Nt<ht;Nt++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(at,0,i.RGBA,1,1,ft,0,i.RGBA,i.UNSIGNED_BYTE,mt):i.texImage2D(at+Nt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,mt);return _t}let q={};q[i.TEXTURE_2D]=xt(i.TEXTURE_2D,i.TEXTURE_2D,1),q[i.TEXTURE_CUBE_MAP]=xt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[i.TEXTURE_2D_ARRAY]=xt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),q[i.TEXTURE_3D]=xt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),K(i.DEPTH_TEST),o.setFunc(Ms),kt(!1),ne($A),K(i.CULL_FACE),Rt(fi);function K(L){c[L]!==!0&&(i.enable(L),c[L]=!0)}function vt(L){c[L]!==!1&&(i.disable(L),c[L]=!1)}function pt(L,at){return L===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===at&&h[i.READ_FRAMEBUFFER]===at?!1:(i.bindFramebuffer(i.FRAMEBUFFER,at),h[i.DRAW_FRAMEBUFFER]=at,h[i.READ_FRAMEBUFFER]=at,!0):h[L]===at?!1:(i.bindFramebuffer(L,at),h[L]=at,!0)}function yt(L){return L===i.FRAMEBUFFER&&(L=i.DRAW_FRAMEBUFFER),h[L]||null}function Bt(L,at){let ht=g,ft=!1;if(L){ht=p.get(at),ht===void 0&&(ht=[],p.set(at,ht));let mt=L.textures;if(ht.length!==mt.length||ht[0]!==i.COLOR_ATTACHMENT0){for(let _t=0,Nt=mt.length;_t<Nt;_t++)ht[_t]=i.COLOR_ATTACHMENT0+_t;ht.length=mt.length,ft=!0}}else ht[0]!==i.BACK&&(ht[0]=i.BACK,ft=!0);ft&&i.drawBuffers(ht)}function nt(L){return w!==L?(i.useProgram(L),w=L,!0):!1}let tt={[$i]:i.FUNC_ADD,[Jc]:i.FUNC_SUBTRACT,[Kc]:i.FUNC_REVERSE_SUBTRACT};tt[Xc]=i.MIN,tt[qc]=i.MAX;let Et={[Zc]:i.ZERO,[jc]:i.ONE,[$c]:i.SRC_COLOR,[nl]:i.SRC_ALPHA,[rh]:i.SRC_ALPHA_SATURATE,[ih]:i.DST_COLOR,[eh]:i.DST_ALPHA,[th]:i.ONE_MINUS_SRC_COLOR,[il]:i.ONE_MINUS_SRC_ALPHA,[sh]:i.ONE_MINUS_DST_COLOR,[nh]:i.ONE_MINUS_DST_ALPHA,[oh]:i.CONSTANT_COLOR,[ah]:i.ONE_MINUS_CONSTANT_COLOR,[Ah]:i.CONSTANT_ALPHA,[lh]:i.ONE_MINUS_CONSTANT_ALPHA};function Rt(L,at,ht,ft,mt,_t,Nt,ut,Yt,Ft){if(L===fi){f===!0&&(vt(i.BLEND),f=!1);return}if(f===!1&&(K(i.BLEND),f=!0),L!==Yc){if(L!==d||Ft!==v){if((y!==$i||E!==$i)&&(i.blendEquation(i.FUNC_ADD),y=$i,E=$i),Ft)switch(L){case Ds:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case We:i.blendFunc(i.ONE,i.ONE);break;case tl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case el:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Jt("WebGLState: Invalid blending: ",L);break}else switch(L){case Ds:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case We:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case tl:Jt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case el:Jt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Jt("WebGLState: Invalid blending: ",L);break}R=null,T=null,_=null,m=null,x.set(0,0,0),M=0,d=L,v=Ft}return}mt=mt||at,_t=_t||ht,Nt=Nt||ft,(at!==y||mt!==E)&&(i.blendEquationSeparate(tt[at],tt[mt]),y=at,E=mt),(ht!==R||ft!==T||_t!==_||Nt!==m)&&(i.blendFuncSeparate(Et[ht],Et[ft],Et[_t],Et[Nt]),R=ht,T=ft,_=_t,m=Nt),(ut.equals(x)===!1||Yt!==M)&&(i.blendColor(ut.r,ut.g,ut.b,Yt),x.copy(ut),M=Yt),d=L,v=!1}function te(L,at){L.side===Le?vt(i.CULL_FACE):K(i.CULL_FACE);let ht=L.side===Ve;at&&(ht=!ht),kt(ht),L.blending===Ds&&L.transparent===!1?Rt(fi):Rt(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let ft=L.stencilWrite;a.setTest(ft),ft&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),se(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?K(i.SAMPLE_ALPHA_TO_COVERAGE):vt(i.SAMPLE_ALPHA_TO_COVERAGE)}function kt(L){S!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),S=L)}function ne(L){L!==zc?(K(i.CULL_FACE),L!==U&&(L===$A?i.cullFace(i.BACK):L===Vc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):vt(i.CULL_FACE),U=L}function re(L){L!==B&&(F&&i.lineWidth(L),B=L)}function se(L,at,ht){L?(K(i.POLYGON_OFFSET_FILL),(P!==at||D!==ht)&&(P=at,D=ht,o.getReversed()&&(at=-at,ht=-ht),i.polygonOffset(at,ht))):vt(i.POLYGON_OFFSET_FILL)}function Tt(L){L?K(i.SCISSOR_TEST):vt(i.SCISSOR_TEST)}function Qt(L){L===void 0&&(L=i.TEXTURE0+k-1),W!==L&&(i.activeTexture(L),W=L)}function H(L,at,ht){ht===void 0&&(W===null?ht=i.TEXTURE0+k-1:ht=W);let ft=Q[ht];ft===void 0&&(ft={type:void 0,texture:void 0},Q[ht]=ft),(ft.type!==L||ft.texture!==at)&&(W!==ht&&(i.activeTexture(ht),W=ht),i.bindTexture(L,at||q[L]),ft.type=L,ft.texture=at)}function $t(){let L=Q[W];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function oe(){try{i.compressedTexImage2D(...arguments)}catch(L){Jt("WebGLState:",L)}}function fe(){try{i.compressedTexImage3D(...arguments)}catch(L){Jt("WebGLState:",L)}}function $(){try{i.texSubImage2D(...arguments)}catch(L){Jt("WebGLState:",L)}}function _e(){try{i.texSubImage3D(...arguments)}catch(L){Jt("WebGLState:",L)}}function Pt(){try{i.compressedTexSubImage2D(...arguments)}catch(L){Jt("WebGLState:",L)}}function it(){try{i.compressedTexSubImage3D(...arguments)}catch(L){Jt("WebGLState:",L)}}function I(){try{i.texStorage2D(...arguments)}catch(L){Jt("WebGLState:",L)}}function C(){try{i.texStorage3D(...arguments)}catch(L){Jt("WebGLState:",L)}}function z(){try{i.texImage2D(...arguments)}catch(L){Jt("WebGLState:",L)}}function ct(){try{i.texImage3D(...arguments)}catch(L){Jt("WebGLState:",L)}}function rt(L){return u[L]!==void 0?u[L]:i.getParameter(L)}function wt(L,at){u[L]!==at&&(i.pixelStorei(L,at),u[L]=at)}function Mt(L){G.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),G.copy(L))}function ot(L){dt.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),dt.copy(L))}function At(L,at){let ht=l.get(at);ht===void 0&&(ht=new WeakMap,l.set(at,ht));let ft=ht.get(L);ft===void 0&&(ft=i.getUniformBlockIndex(at,L.name),i.uniformBlockBinding(at,ft,ft),ht.set(L,ft))}function X(L,at,ht){let mt=l.get(at).get(L);A[mt]!==ht&&(i.bindBufferBase(i.UNIFORM_BUFFER,mt,ht),A[mt]=ht)}function Ct(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),c={},u={},W=null,Q={},h={},A={},p=new WeakMap,g=[],w=null,f=!1,d=null,y=null,R=null,T=null,E=null,_=null,m=null,x=new St(0,0,0),M=0,v=!1,S=null,U=null,B=null,P=null,D=null,G.set(0,0,i.canvas.width,i.canvas.height),dt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:K,disable:vt,bindFramebuffer:pt,getBoundFramebuffer:yt,drawBuffers:Bt,useProgram:nt,setBlending:Rt,setMaterial:te,setFlipSided:kt,setCullFace:ne,setLineWidth:re,setPolygonOffset:se,setScissorTest:Tt,activeTexture:Qt,bindTexture:H,unbindTexture:$t,compressedTexImage2D:oe,compressedTexImage3D:fe,texImage2D:z,texImage3D:ct,pixelStorei:wt,getParameter:rt,updateUBOMapping:At,uniformBlockBinding:X,texStorage2D:I,texStorage3D:C,texSubImage2D:$,texSubImage3D:_e,compressedTexSubImage2D:Pt,compressedTexSubImage3D:it,scissor:Mt,viewport:ot,reset:Ct}}function b0(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,A=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ht,c=new WeakMap,u=new Set,h,p=new WeakMap,g=new Set,w=new FinalizationRegistry(I=>g.delete(I)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(I,C){return f?new OffscreenCanvas(I,C):sr("canvas")}function y(I,C,z){let ct=1,rt=it(I);if((rt.width>z||rt.height>z)&&(ct=z/Math.max(rt.width,rt.height)),ct<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let wt=Math.floor(ct*rt.width),Mt=Math.floor(ct*rt.height);h===void 0&&(h=d(wt,Mt));let ot=C?d(wt,Mt):h;return ot.width=wt,ot.height=Mt,ot.getContext("2d").drawImage(I,0,0,wt,Mt),Kt("WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+wt+"x"+Mt+")."),ot}else return"data"in I&&Kt("WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),I;return I}function R(I){return I.type===pn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function T(I){i.generateMipmap(I)}function E(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(I,C,z,ct,rt,wt=!1){if(I!==null){if(i[I]!==void 0)return i[I];Kt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Mt;ct&&(Mt=t.get("EXT_texture_norm16"),Mt||Kt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ot=C;if(C===i.RED&&(z===i.FLOAT&&(ot=i.R32F),z===i.HALF_FLOAT&&(ot=i.R16F),z===i.UNSIGNED_BYTE&&(ot=i.R8),z===i.UNSIGNED_SHORT&&Mt&&(ot=Mt.R16_EXT),z===i.SHORT&&Mt&&(ot=Mt.R16_SNORM_EXT)),C===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(ot=i.R8UI),z===i.UNSIGNED_SHORT&&(ot=i.R16UI),z===i.UNSIGNED_INT&&(ot=i.R32UI),z===i.BYTE&&(ot=i.R8I),z===i.SHORT&&(ot=i.R16I),z===i.INT&&(ot=i.R32I)),C===i.RG&&(z===i.FLOAT&&(ot=i.RG32F),z===i.HALF_FLOAT&&(ot=i.RG16F),z===i.UNSIGNED_BYTE&&(ot=i.RG8),z===i.UNSIGNED_SHORT&&Mt&&(ot=Mt.RG16_EXT),z===i.SHORT&&Mt&&(ot=Mt.RG16_SNORM_EXT)),C===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(ot=i.RG8UI),z===i.UNSIGNED_SHORT&&(ot=i.RG16UI),z===i.UNSIGNED_INT&&(ot=i.RG32UI),z===i.BYTE&&(ot=i.RG8I),z===i.SHORT&&(ot=i.RG16I),z===i.INT&&(ot=i.RG32I)),C===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(ot=i.RGB8UI),z===i.UNSIGNED_SHORT&&(ot=i.RGB16UI),z===i.UNSIGNED_INT&&(ot=i.RGB32UI),z===i.BYTE&&(ot=i.RGB8I),z===i.SHORT&&(ot=i.RGB16I),z===i.INT&&(ot=i.RGB32I)),C===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(ot=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(ot=i.RGBA16UI),z===i.UNSIGNED_INT&&(ot=i.RGBA32UI),z===i.BYTE&&(ot=i.RGBA8I),z===i.SHORT&&(ot=i.RGBA16I),z===i.INT&&(ot=i.RGBA32I)),C===i.RGB&&(z===i.UNSIGNED_SHORT&&Mt&&(ot=Mt.RGB16_EXT),z===i.SHORT&&Mt&&(ot=Mt.RGB16_SNORM_EXT),z===i.UNSIGNED_INT_5_9_9_9_REV&&(ot=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(ot=i.R11F_G11F_B10F)),C===i.RGBA){let At=wt?ir:Ae.getTransfer(rt);z===i.FLOAT&&(ot=i.RGBA32F),z===i.HALF_FLOAT&&(ot=i.RGBA16F),z===i.UNSIGNED_BYTE&&(ot=At===xe?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT&&Mt&&(ot=Mt.RGBA16_EXT),z===i.SHORT&&Mt&&(ot=Mt.RGBA16_SNORM_EXT),z===i.UNSIGNED_SHORT_4_4_4_4&&(ot=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(ot=i.RGB5_A1)}return(ot===i.R16F||ot===i.R32F||ot===i.RG16F||ot===i.RG32F||ot===i.RGBA16F||ot===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ot}function m(I,C){let z;return I?C===null||C===On||C===es?z=i.DEPTH24_STENCIL8:C===pn?z=i.DEPTH32F_STENCIL8:C===Rs&&(z=i.DEPTH24_STENCIL8,Kt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===On||C===es?z=i.DEPTH_COMPONENT24:C===pn?z=i.DEPTH_COMPONENT32F:C===Rs&&(z=i.DEPTH_COMPONENT16),z}function x(I,C){return R(I)===!0||I.isFramebufferTexture&&I.minFilter!==Re&&I.minFilter!==un?Math.log2(Math.max(C.width,C.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?C.mipmaps.length:1}function M(I){let C=new WeakRef(I);n.get(I).__ref=C,g.add(C),w.register(I,C,C)}function v(I){let C=n.get(I).__ref;C!==void 0&&(g.delete(C),w.unregister(C))}function S(I){B(I.target)}function U(I){P(I.target)}function B(I){I.removeEventListener("dispose",S),v(I),k(I),I.isVideoTexture&&c.delete(I),I.isHTMLTexture&&u.delete(I)}function P(I){I.removeEventListener("dispose",U),v(I),O(I)}function D(){for(let I of g){let C=I.deref();C!==void 0&&(C.isRenderTarget===!0?P(C):B(C))}g.clear(),u.clear()}function k(I){let C=n.get(I);if(C.__webglInit===void 0)return;let z=I.source,ct=p.get(z);if(ct){let rt=ct[C.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&F(I),Object.keys(ct).length===0&&p.delete(z)}n.remove(I)}function F(I){let C=n.get(I);i.deleteTexture(C.__webglTexture);let z=I.source,ct=p.get(z);delete ct[C.__cacheKey],o.memory.textures--}function O(I){let C=n.get(I);C.__depthDisposeCallback&&C.__depthDisposeCallback();let z=I.depthTexture;if(z&&z.renderTarget===I&&B(z),I.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(C.__webglFramebuffer[rt]))for(let wt=0;wt<C.__webglFramebuffer[rt].length;wt++)i.deleteFramebuffer(C.__webglFramebuffer[rt][wt]);else i.deleteFramebuffer(C.__webglFramebuffer[rt]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[rt])}else{if(Array.isArray(C.__webglFramebuffer))for(let rt=0;rt<C.__webglFramebuffer.length;rt++)i.deleteFramebuffer(C.__webglFramebuffer[rt]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let rt=0;rt<C.__webglColorRenderbuffer.length;rt++)C.__webglColorRenderbuffer[rt]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[rt]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let ct=I.textures;for(let rt=0,wt=ct.length;rt<wt;rt++){let Mt=n.get(ct[rt]);Mt.__webglTexture&&(i.deleteTexture(Mt.__webglTexture),o.memory.textures--),n.remove(ct[rt])}n.remove(I)}let N=0;function W(){N=0}function Q(){return N}function j(I){N=I}function Y(){let I=N;return I>=s.maxTextures&&Kt("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),N+=1,I}function G(I){let C=[];return C.push(I.wrapS),C.push(I.wrapT),C.push(I.wrapR||0),C.push(I.magFilter),C.push(I.minFilter),C.push(I.anisotropy),C.push(I.internalFormat),C.push(I.format),C.push(I.type),C.push(I.generateMipmaps),C.push(I.mipmapsAutoUpdate),C.push(I.premultiplyAlpha),C.push(I.flipY),C.push(I.unpackAlignment),C.push(I.colorSpace),C.join()}function dt(I,C){let z=n.get(I);if(I.isVideoTexture&&_e(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&z.__version!==I.version){let ct=I.image;if(ct===null)Kt("WebGLRenderer: Texture marked for update but no image data found.");else if(ct.complete===!1)Kt("WebGLRenderer: Texture marked for update but image is incomplete");else{Rt(z,I,C);return}}else I.isExternalTexture&&(z.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+C)}function xt(I,C){let z=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&z.__version!==I.version){Rt(z,I,C);return}else I.isExternalTexture&&(z.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+C)}function q(I,C){let z=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&z.__version!==I.version){Rt(z,I,C);return}e.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+C)}function K(I,C){let z=n.get(I);if(I.version>0&&z.__version!==I.version){te(z,I,C);return}e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+C)}let vt={[ko]:i.REPEAT,[Wn]:i.CLAMP_TO_EDGE,[Ho]:i.MIRRORED_REPEAT},pt={[Re]:i.NEAREST,[fa]:i.NEAREST_MIPMAP_NEAREST,[ol]:i.NEAREST_MIPMAP_LINEAR,[un]:i.LINEAR,[uh]:i.LINEAR_MIPMAP_NEAREST,[ts]:i.LINEAR_MIPMAP_LINEAR},yt={[mh]:i.NEVER,[pl]:i.ALWAYS,[gh]:i.LESS,[fl]:i.LEQUAL,[xh]:i.EQUAL,[dl]:i.GEQUAL,[wh]:i.GREATER,[Mh]:i.NOTEQUAL};function Bt(I,C){let z=C.magFilter,ct=C.minFilter;if(C.type===pn&&C.format!==Yn&&C.format!==ei&&t.has("OES_texture_float_linear")===!1&&((z!==Re||ct!==Re&&ct!==fa)&&Tn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),z=Re,ct=ct!==Re&&ct!==un&&C.mipmaps.length>0?fa:Re),i.texParameteri(I,i.TEXTURE_WRAP_S,vt[C.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,vt[C.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,vt[C.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,pt[z]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,pt[ct]),C.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,yt[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Re||C.minFilter!==ol&&C.minFilter!==ts||C.type===pn&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let rt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,rt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function nt(I,C){let z=!1;I.__webglInit===void 0&&(I.__webglInit=!0,C.addEventListener("dispose",S),M(C));let ct=C.source,rt=p.get(ct);rt===void 0&&(rt={},p.set(ct,rt));let wt=G(C);if(wt!==I.__cacheKey){rt[wt]===void 0&&(rt[wt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,z=!0),rt[wt].usedTimes++;let Mt=rt[I.__cacheKey];Mt!==void 0&&(rt[I.__cacheKey].usedTimes--,Mt.usedTimes===0&&F(C)),I.__cacheKey=wt,I.__webglTexture=rt[wt].texture}return z}function tt(I,C,z){return Math.floor(Math.floor(I/z)/C)}function Et(I,C,z,ct){let wt=I.updateRanges;if(wt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,C.width,C.height,z,ct,C.data);else{wt.sort((Ct,L)=>Ct.start-L.start);let Mt=0;for(let Ct=1;Ct<wt.length;Ct++){let L=wt[Mt],at=wt[Ct],ht=L.start+L.count,ft=tt(at.start,C.width,4),mt=tt(L.start,C.width,4);at.start<=ht+1&&ft===mt&&tt(at.start+at.count-1,C.width,4)===ft?L.count=Math.max(L.count,at.start+at.count-L.start):(++Mt,wt[Mt]=at)}wt.length=Mt+1;let ot=e.getParameter(i.UNPACK_ROW_LENGTH),At=e.getParameter(i.UNPACK_SKIP_PIXELS),X=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,C.width);for(let Ct=0,L=wt.length;Ct<L;Ct++){let at=wt[Ct],ht=Math.floor(at.start/4),ft=Math.ceil(at.count/4),mt=ht%C.width,_t=Math.floor(ht/C.width),Nt=ft,ut=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,mt),e.pixelStorei(i.UNPACK_SKIP_ROWS,_t),e.texSubImage2D(i.TEXTURE_2D,0,mt,_t,Nt,ut,z,ct,C.data)}I.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,ot),e.pixelStorei(i.UNPACK_SKIP_PIXELS,At),e.pixelStorei(i.UNPACK_SKIP_ROWS,X)}}function Rt(I,C,z){let ct=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(ct=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(ct=i.TEXTURE_3D);let rt=nt(I,C),wt=C.source;e.bindTexture(ct,I.__webglTexture,i.TEXTURE0+z);let Mt=n.get(wt);if(wt.version!==Mt.__version||rt===!0){if(e.activeTexture(i.TEXTURE0+z),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){let ut=Ae.getPrimaries(Ae.workingColorSpace),Yt=C.colorSpace===pi?null:Ae.getPrimaries(C.colorSpace),Ft=C.colorSpace===pi||ut===Yt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft)}e.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment);let At=y(C.image,!1,s.maxTextureSize);At=Pt(C,At);let X=r.convert(C.format,C.colorSpace),Ct=r.convert(C.type),L=_(C.internalFormat,X,Ct,C.normalized,C.colorSpace,C.isVideoTexture);Bt(ct,C);let at,ht=C.mipmaps,ft=C.isVideoTexture!==!0,mt=Mt.__version===void 0||rt===!0,_t=wt.dataReady,Nt=x(C,At);if(C.isDepthTexture)L=m(C.format===ei,C.type),mt&&(ft?e.texStorage2D(i.TEXTURE_2D,1,L,At.width,At.height):e.texImage2D(i.TEXTURE_2D,0,L,At.width,At.height,0,X,Ct,null));else if(C.isDataTexture)if(ht.length>0){ft&&mt&&e.texStorage2D(i.TEXTURE_2D,Nt,L,ht[0].width,ht[0].height);for(let ut=0,Yt=ht.length;ut<Yt;ut++)at=ht[ut],ft?_t&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,at.width,at.height,X,Ct,at.data):e.texImage2D(i.TEXTURE_2D,ut,L,at.width,at.height,0,X,Ct,at.data);C.generateMipmaps=!1}else ft?(mt&&e.texStorage2D(i.TEXTURE_2D,Nt,L,At.width,At.height),_t&&Et(C,At,X,Ct)):e.texImage2D(i.TEXTURE_2D,0,L,At.width,At.height,0,X,Ct,At.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){ft&&mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Nt,L,ht[0].width,ht[0].height,At.depth);for(let ut=0,Yt=ht.length;ut<Yt;ut++)if(at=ht[ut],C.format!==Gn)if(X!==null)if(ft){if(_t)if(C.layerUpdates.size>0){let Ft=yl(at.width,at.height,C.format,C.type);for(let bt of C.layerUpdates){let Xt=at.data.subarray(bt*Ft/at.data.BYTES_PER_ELEMENT,(bt+1)*Ft/at.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,bt,at.width,at.height,1,X,Xt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,at.width,at.height,At.depth,X,at.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ut,L,at.width,at.height,At.depth,0,at.data,0,0);else Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ft?_t&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,at.width,at.height,At.depth,X,Ct,at.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ut,L,at.width,at.height,At.depth,0,X,Ct,at.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{ft&&mt&&e.texStorage2D(i.TEXTURE_2D,Nt,L,ht[0].width,ht[0].height);for(let ut=0,Yt=ht.length;ut<Yt;ut++)at=ht[ut],C.format!==Gn?X!==null?ft?_t&&e.compressedTexSubImage2D(i.TEXTURE_2D,ut,0,0,at.width,at.height,X,at.data):e.compressedTexImage2D(i.TEXTURE_2D,ut,L,at.width,at.height,0,at.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ft?_t&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,at.width,at.height,X,Ct,at.data):e.texImage2D(i.TEXTURE_2D,ut,L,at.width,at.height,0,X,Ct,at.data)}else if(C.isDataArrayTexture)if(ft){if(mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Nt,L,At.width,At.height,At.depth),_t)if(C.layerUpdates.size>0){let ut=yl(At.width,At.height,C.format,C.type);for(let Yt of C.layerUpdates){let Ft=At.data.subarray(Yt*ut/At.data.BYTES_PER_ELEMENT,(Yt+1)*ut/At.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Yt,At.width,At.height,1,X,Ct,Ft)}C.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,At.width,At.height,At.depth,X,Ct,At.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,L,At.width,At.height,At.depth,0,X,Ct,At.data);else if(C.isData3DTexture)ft?(mt&&e.texStorage3D(i.TEXTURE_3D,Nt,L,At.width,At.height,At.depth),_t&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,At.width,At.height,At.depth,X,Ct,At.data)):e.texImage3D(i.TEXTURE_3D,0,L,At.width,At.height,At.depth,0,X,Ct,At.data);else if(C.isFramebufferTexture){if(mt)if(ft)e.texStorage2D(i.TEXTURE_2D,Nt,L,At.width,At.height);else{let ut=At.width,Yt=At.height;for(let Ft=0;Ft<Nt;Ft++)e.texImage2D(i.TEXTURE_2D,Ft,L,ut,Yt,0,X,Ct,null),ut>>=1,Yt>>=1}}else if(C.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ut=i.canvas;if(ut.getAttribute("content")!=="drawable"&&ut.setAttribute("content","drawable"),At.hasAttribute("drawable")||At.setAttribute("drawable",""),At.parentNode!==ut){ut.appendChild(At),u.add(C),ut.onpaint=Xt=>{let De=Xt.changedElements;for(let qe of u)De.includes(qe.image)&&(qe.needsUpdate=!0)},ut.requestPaint();return}let Yt;try{Yt=ut.getElementImageDefaultSize(At)}catch(Xt){if(Xt.name!=="InvalidStateError")throw Xt;ut.requestPaint();return}let Ft=Math.ceil(Yt.width),bt=Math.ceil(Yt.height);if(Ft===0||bt===0)return;(mt||I.__width!==Ft||I.__height!==bt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ft,bt,0,i.RGBA,i.UNSIGNED_BYTE,null),I.__width=Ft,I.__height=bt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,At,{width:Ft,height:bt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ht.length>0){if(ft&&mt){let ut=it(ht[0]);e.texStorage2D(i.TEXTURE_2D,Nt,L,ut.width,ut.height)}for(let ut=0,Yt=ht.length;ut<Yt;ut++)at=ht[ut],ft?_t&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,X,Ct,at):e.texImage2D(i.TEXTURE_2D,ut,L,X,Ct,at);C.generateMipmaps=!1}else if(ft){if(mt){let ut=it(At);e.texStorage2D(i.TEXTURE_2D,Nt,L,ut.width,ut.height)}_t&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,X,Ct,At)}else e.texImage2D(i.TEXTURE_2D,0,L,X,Ct,At);R(C)&&C.mipmapsAutoUpdate===!0&&T(ct),Mt.__version=wt.version,C.onUpdate&&C.onUpdate(C)}I.__version=C.version}function te(I,C,z){if(C.image.length!==6)return;let ct=nt(I,C),rt=C.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+z);let wt=n.get(rt);if(rt.version!==wt.__version||ct===!0){e.activeTexture(i.TEXTURE0+z);let Mt=Ae.getPrimaries(Ae.workingColorSpace),ot=C.colorSpace===pi?null:Ae.getPrimaries(C.colorSpace),At=C.colorSpace===pi||Mt===ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,At);let X=C.isCompressedTexture||C.image[0].isCompressedTexture,Ct=C.image[0]&&C.image[0].isDataTexture,L=[];for(let bt=0;bt<6;bt++)!X&&!Ct?L[bt]=y(C.image[bt],!0,s.maxCubemapSize):L[bt]=Ct?C.image[bt].image:C.image[bt],L[bt]=Pt(C,L[bt]);let at=L[0],ht=r.convert(C.format,C.colorSpace),ft=r.convert(C.type),mt=_(C.internalFormat,ht,ft,C.normalized,C.colorSpace),_t=C.isVideoTexture!==!0,Nt=wt.__version===void 0||ct===!0,ut=rt.dataReady,Yt=x(C,at);Bt(i.TEXTURE_CUBE_MAP,C);let Ft;if(C.isDepthTexture){if(mt=m(C.format===ei,C.type),Nt)if(_t)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,mt,at.width,at.height);else for(let bt=0;bt<6;bt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,mt,at.width,at.height,0,ht,ft,null)}else if(X){_t&&Nt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Yt,mt,at.width,at.height);for(let bt=0;bt<6;bt++){Ft=L[bt].mipmaps;for(let Xt=0;Xt<Ft.length;Xt++){let De=Ft[Xt];C.format!==Gn?ht!==null?_t?ut&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Xt,0,0,De.width,De.height,ht,De.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Xt,mt,De.width,De.height,0,De.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):_t?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Xt,0,0,De.width,De.height,ht,ft,De.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Xt,mt,De.width,De.height,0,ht,ft,De.data)}}}else{if(Ft=C.mipmaps,_t&&Nt){Ft.length>0&&Yt++;let bt=it(L[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Yt,mt,bt.width,bt.height)}for(let bt=0;bt<6;bt++)if(Ct){_t?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,L[bt].width,L[bt].height,ht,ft,L[bt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,mt,L[bt].width,L[bt].height,0,ht,ft,L[bt].data);for(let Xt=0;Xt<Ft.length;Xt++){let qe=Ft[Xt].image[bt].image;_t?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Xt+1,0,0,qe.width,qe.height,ht,ft,qe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Xt+1,mt,qe.width,qe.height,0,ht,ft,qe.data)}}else{_t?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,ht,ft,L[bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,mt,ht,ft,L[bt]);for(let Xt=0;Xt<Ft.length;Xt++){let De=Ft[Xt];_t?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Xt+1,0,0,ht,ft,De.image[bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Xt+1,mt,ht,ft,De.image[bt])}}}R(C)&&C.mipmapsAutoUpdate===!0&&T(i.TEXTURE_CUBE_MAP),wt.__version=rt.version,C.onUpdate&&C.onUpdate(C)}I.__version=C.version}function kt(I,C,z,ct,rt,wt){let Mt=r.convert(z.format,z.colorSpace),ot=r.convert(z.type),At=_(z.internalFormat,Mt,ot,z.normalized,z.colorSpace),X=n.get(C),Ct=n.get(z);if(Ct.__renderTarget=C,!X.__hasExternalTextures){let L=Math.max(1,C.width>>wt),at=Math.max(1,C.height>>wt);rt===i.TEXTURE_3D||rt===i.TEXTURE_2D_ARRAY?e.texImage3D(rt,wt,At,L,at,C.depth,0,Mt,ot,null):e.texImage2D(rt,wt,At,L,at,0,Mt,ot,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),$(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,rt,Ct.__webglTexture,0,fe(C)):(rt===i.TEXTURE_2D||rt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ct,rt,Ct.__webglTexture,wt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ne(I,C,z){if(i.bindRenderbuffer(i.RENDERBUFFER,I),C.depthBuffer){let ct=C.depthTexture,rt=ct&&ct.isDepthTexture?ct.type:null,wt=m(C.stencilBuffer,rt),Mt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;$(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,fe(C),wt,C.width,C.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,fe(C),wt,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,wt,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Mt,i.RENDERBUFFER,I)}else{let ct=C.textures;for(let rt=0;rt<ct.length;rt++){let wt=ct[rt],Mt=r.convert(wt.format,wt.colorSpace),ot=r.convert(wt.type),At=_(wt.internalFormat,Mt,ot,wt.normalized,wt.colorSpace);$(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,fe(C),At,C.width,C.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,fe(C),At,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,At,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function re(I,C,z){let ct=C.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let rt=n.get(C.depthTexture);rt.__renderTarget=C;let wt=ct?C.depthTexture.image[0]:C.depthTexture.image;(!rt.__webglTexture||wt.width!==C.width||wt.height!==C.height)&&(wt.width=C.width,wt.height=C.height,C.depthTexture.needsUpdate=!0),ct?K(C.depthTexture,0):dt(C.depthTexture,0);let Mt=rt.__webglTexture,ot=fe(C),At=ct?i.TEXTURE_CUBE_MAP_POSITIVE_X+z:i.TEXTURE_2D,X=C.depthTexture.format===ei?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(C.depthTexture.format===Yn)$(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,X,At,Mt,0,ot):i.framebufferTexture2D(i.FRAMEBUFFER,X,At,Mt,0);else if(C.depthTexture.format===ei)$(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,X,At,Mt,0,ot):i.framebufferTexture2D(i.FRAMEBUFFER,X,At,Mt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function se(I){let C=n.get(I),z=I.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==I.depthTexture){let ct=I.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),ct){let rt=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,ct.removeEventListener("dispose",rt)};ct.addEventListener("dispose",rt),C.__depthDisposeCallback=rt}C.__boundDepthTexture=ct}if(I.depthTexture&&!C.__autoAllocateDepthBuffer)if(z)for(let ct=0;ct<6;ct++)re(C.__webglFramebuffer[ct],I,ct);else I.texture.mipmaps.length>0?re(C.__webglFramebuffer[0],I,0):re(C.__webglFramebuffer,I,0);else if(z){C.__webglDepthbuffer=[];for(let ct=0;ct<6;ct++)if(e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[ct]),C.__webglDepthbuffer[ct]===void 0)C.__webglDepthbuffer[ct]=i.createRenderbuffer(),ne(C.__webglDepthbuffer[ct],I,!1);else{let rt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=C.__webglDepthbuffer[ct];i.bindRenderbuffer(i.RENDERBUFFER,wt),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,wt)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),ne(C.__webglDepthbuffer,I,!1);else{let rt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,wt),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,wt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Tt(I,C,z){let ct=n.get(I);C!==void 0&&kt(ct.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&se(I)}function Qt(I){let C=I.texture,z=n.get(I),ct=n.get(C);I.addEventListener("dispose",U),M(I);let rt=I.textures,wt=I.isWebGLCubeRenderTarget===!0,Mt=rt.length>1;if(Mt||(ct.__webglTexture===void 0&&(ct.__webglTexture=i.createTexture()),ct.__version=C.version,o.memory.textures++),wt){z.__webglFramebuffer=[];for(let ot=0;ot<6;ot++)if(C.mipmaps.length>0){z.__webglFramebuffer[ot]=[];for(let At=0;At<C.mipmaps.length;At++)z.__webglFramebuffer[ot][At]=i.createFramebuffer()}else z.__webglFramebuffer[ot]=i.createFramebuffer()}else{if(C.mipmaps.length>0){z.__webglFramebuffer=[];for(let ot=0;ot<C.mipmaps.length;ot++)z.__webglFramebuffer[ot]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(Mt)for(let ot=0,At=rt.length;ot<At;ot++){let X=n.get(rt[ot]);X.__webglTexture===void 0&&(X.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&$(I)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let ot=0;ot<rt.length;ot++){let At=rt[ot];z.__webglColorRenderbuffer[ot]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[ot]);let X=r.convert(At.format,At.colorSpace),Ct=r.convert(At.type),L=_(At.internalFormat,X,Ct,At.normalized,At.colorSpace,I.isXRRenderTarget===!0),at=fe(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,at,L,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,z.__webglColorRenderbuffer[ot])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),ne(z.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(wt){e.bindTexture(i.TEXTURE_CUBE_MAP,ct.__webglTexture),Bt(i.TEXTURE_CUBE_MAP,C);for(let ot=0;ot<6;ot++)if(C.mipmaps.length>0)for(let At=0;At<C.mipmaps.length;At++)kt(z.__webglFramebuffer[ot][At],I,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,At);else kt(z.__webglFramebuffer[ot],I,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0);R(C)?T(i.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}else if(Mt){for(let ot=0,At=rt.length;ot<At;ot++){let X=rt[ot],Ct=n.get(X),L=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(L=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(L,Ct.__webglTexture),Bt(L,X),kt(z.__webglFramebuffer,I,X,i.COLOR_ATTACHMENT0+ot,L,0),R(X)&&T(L)}e.unbindTexture()}else{let ot=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ot=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ot,ct.__webglTexture),Bt(ot,C),C.mipmaps.length>0)for(let At=0;At<C.mipmaps.length;At++)kt(z.__webglFramebuffer[At],I,C,i.COLOR_ATTACHMENT0,ot,At);else kt(z.__webglFramebuffer,I,C,i.COLOR_ATTACHMENT0,ot,0);R(C)?T(ot):C.mipmaps.length>0&&i.texParameteri(ot,i.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&se(I)}function H(I){let C=I.textures;for(let z=0,ct=C.length;z<ct;z++){let rt=C[z];if(R(rt)&&rt.mipmapsAutoUpdate===!0){let wt=E(I),Mt=n.get(rt).__webglTexture;e.bindTexture(wt,Mt),T(wt),e.unbindTexture()}}}let $t=[];function oe(I){if(I.samples>0){if($(I)===!1){let C=I.textures,z=I.width,ct=I.height,rt=i.COLOR_BUFFER_BIT,wt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=n.get(I),ot=C.length>1;if(ot)for(let X=0;X<C.length;X++)e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+X,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+X,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let X=0;X<C.length;X++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(rt|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(rt|=i.STENCIL_BUFFER_BIT)),ot){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[X]);let Ct=n.get(C[X]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ct,0)}i.blitFramebuffer(0,0,z,ct,0,0,z,ct,rt,i.NEAREST),A===!0&&($t.length=0,$t.push(i.COLOR_ATTACHMENT0+X),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&$t.push(wt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,$t))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ot)for(let X=0;X<C.length;X++){e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+X,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[X]);let Ct=n.get(C[X]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+X,i.TEXTURE_2D,Ct,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&A){let C=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function fe(I){return Math.min(s.maxSamples,I.samples)}function $(I){let C=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function _e(I){let C=o.render.frame;c.get(I)!==C&&(c.set(I,C),I.update())}function Pt(I,C){let z=I.colorSpace,ct=I.format,rt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||z!==nr&&z!==pi&&(Ae.getTransfer(z)===xe?(ct!==Gn||rt!==mn)&&Kt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Jt("WebGLTextures: Unsupported texture color space:",z)),C}function it(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=Y,this.resetTextureUnits=W,this.getTextureUnits=Q,this.setTextureUnits=j,this.setTexture2D=dt,this.setTexture2DArray=xt,this.setTexture3D=q,this.setTextureCube=K,this.rebindTextures=Tt,this.setupRenderTarget=Qt,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=oe,this.setupDepthRenderbuffer=se,this.setupFrameBufferTexture=kt,this.useMultisampledRTT=$,this.dispose=D}function T0(i,t){function e(n,s=pi){let r,o=Ae.getTransfer(s);if(n===mn)return i.UNSIGNED_BYTE;if(n===pa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ma)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ll)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===cl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===al)return i.BYTE;if(n===Al)return i.SHORT;if(n===Rs)return i.UNSIGNED_SHORT;if(n===da)return i.INT;if(n===On)return i.UNSIGNED_INT;if(n===pn)return i.FLOAT;if(n===Ye)return i.HALF_FLOAT;if(n===hl)return i.ALPHA;if(n===ul)return i.RGB;if(n===Gn)return i.RGBA;if(n===Yn)return i.DEPTH_COMPONENT;if(n===ei)return i.DEPTH_STENCIL;if(n===ga)return i.RED;if(n===xa)return i.RED_INTEGER;if(n===Di)return i.RG;if(n===wa)return i.RG_INTEGER;if(n===Ma)return i.RGBA_INTEGER;if(n===Ir||n===Dr||n===Rr||n===Pr)if(o===xe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ir)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ir)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Dr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Rr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Pr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===_a||n===va||n===ya||n===Ea)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===_a)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===va)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ya)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ea)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Sa||n===Ca||n===Ba||n===ba||n===Ta||n===Ur||n===Ia)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Sa||n===Ca)return o===xe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ba)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ba)return r.COMPRESSED_R11_EAC;if(n===Ta)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ur)return r.COMPRESSED_RG11_EAC;if(n===Ia)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Da||n===Ra||n===Pa||n===Ua||n===Fa||n===La||n===Na||n===Qa||n===Oa||n===Ga||n===ka||n===Ha||n===za||n===Va)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Da)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ra)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Pa)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ua)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Fa)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===La)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Na)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Qa)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Oa)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ga)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ka)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ha)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===za)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Va)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Wa||n===Ya||n===Ja)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Wa)return o===xe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ya)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ja)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ka||n===Xa||n===Fr||n===qa)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ka)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Xa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Fr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===qa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===es?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var I0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,D0=`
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

}`,Ql=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new fr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new pe({vertexShader:I0,fragmentShader:D0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ue(new Ze(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ol=class extends Jn{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",A=1,l=null,c=null,u=null,h=null,p=null,g=null,w=typeof XRWebGLBinding<"u",f=new Ql,d={},y=e.getContextAttributes(),R=null,T=null,E=[],_=[],m=new Ht,x=null,M=null,v=new sn;v.viewport=new de;let S=new sn;S.viewport=new de;let U=[v,S],B=new ha,P=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let dt=E[G];return dt===void 0&&(dt=new Ss,E[G]=dt),dt.getTargetRaySpace()},this.getControllerGrip=function(G){let dt=E[G];return dt===void 0&&(dt=new Ss,E[G]=dt),dt.getGripSpace()},this.getHand=function(G){let dt=E[G];return dt===void 0&&(dt=new Ss,E[G]=dt),dt.getHandSpace()};function k(G){let dt=_.indexOf(G.inputSource);if(dt===-1)return;let xt=E[dt];xt!==void 0&&(xt.update(G.inputSource,G.frame,l||o),xt.dispatchEvent({type:G.type,data:G.inputSource}))}function F(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",O);for(let G=0;G<E.length;G++){let dt=_[G];dt!==null&&(_[G]=null,E[G].disconnect(dt))}P=null,D=null,f.reset();for(let G in d)delete d[G];if(t.setRenderTarget(R),p=null,h=null,u=null,s=null,T=null,Y.stop(),n.isPresenting=!1,t.setPixelRatio(x),t.setSize(m.width,m.height,!1),M!==null){let G=M.camera;G.fov=M.fov,G.zoom=M.zoom,G.updateProjectionMatrix(),M=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,n.isPresenting===!0&&Kt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){a=G,n.isPresenting===!0&&Kt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(G){l=G},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return u===null&&w&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(R=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",F),s.addEventListener("inputsourceschange",O),y.xrCompatible!==!0&&await e.makeXRCompatible(),x=t.getPixelRatio(),t.getSize(m),w&&"createProjectionLayer"in XRWebGLBinding.prototype){let xt=null,q=null,K=null;y.depth&&(K=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,xt=y.stencil?ei:Yn,q=y.stencil?es:On);let vt={colorFormat:e.RGBA8,depthFormat:K,scaleFactor:r};u=this.getBinding(),h=u.createProjectionLayer(vt),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),T=new Ne(h.textureWidth,h.textureHeight,{format:Gn,type:mn,depthTexture:new hi(h.textureWidth,h.textureHeight,q,void 0,void 0,void 0,void 0,void 0,void 0,xt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let xt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,xt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),T=new Ne(p.framebufferWidth,p.framebufferHeight,{format:Gn,type:mn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(A),l=null,o=await s.requestReferenceSpace(a),Y.setContext(s),Y.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function O(G){for(let dt=0;dt<G.removed.length;dt++){let xt=G.removed[dt],q=_.indexOf(xt);q>=0&&(_[q]=null,E[q].disconnect(xt))}for(let dt=0;dt<G.added.length;dt++){let xt=G.added[dt],q=_.indexOf(xt);if(q===-1){for(let vt=0;vt<E.length;vt++)if(vt>=_.length){_.push(xt),q=vt;break}else if(_[vt]===null){_[vt]=xt,q=vt;break}if(q===-1)break}let K=E[q];K&&K.connect(xt)}}function N(G,dt){dt===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(dt.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;let dt=G.near,xt=G.far;f.texture!==null&&(f.depthNear>0&&(dt=f.depthNear),f.depthFar>0&&(xt=f.depthFar)),B.near=S.near=v.near=dt,B.far=S.far=v.far=xt,(P!==B.near||D!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),P=B.near,D=B.far),B.layers.mask=G.layers.mask|6,v.layers.mask=B.layers.mask&-5,S.layers.mask=B.layers.mask&-3;let q=G.parent,K=B.cameras;N(B,q);for(let vt=0;vt<K.length;vt++)N(K[vt],q);B.projectionMatrix.copy(v.projectionMatrix),B.projectionMatrixInverse.copy(v.projectionMatrixInverse),M===null&&G.isPerspectiveCamera&&(M={camera:G,fov:G.fov,zoom:G.zoom}),W(G,B,q)};function W(G,dt,xt){xt===null?G.matrix.copy(dt.matrixWorld):(G.matrix.copy(xt.matrixWorld),G.matrix.invert(),G.matrix.multiply(dt.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(dt.projectionMatrix),G.projectionMatrixInverse.copy(dt.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=Vo*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(h===null&&p===null))return A},this.setFoveation=function(G){A=G,h!==null&&(h.fixedFoveation=G),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=G)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(B)},this.getCameraTexture=function(G){return d[G]};let Q=null;function j(G,dt){if(c=dt.getViewerPose(l||o),g=dt,c!==null){let xt=c.views;p!==null&&(t.setRenderTargetFramebuffer(T,p.framebuffer),t.setRenderTarget(T));let q=!1;xt.length!==B.cameras.length&&(B.cameras.length=0,q=!0);for(let yt=0;yt<xt.length;yt++){let Bt=xt[yt],nt=null;if(p!==null)nt=p.getViewport(Bt);else{let Et=u.getViewSubImage(h,Bt);nt=Et.viewport,yt===0&&(t.setRenderTargetTextures(T,Et.colorTexture,Et.depthStencilTexture),t.setRenderTarget(T))}let tt=U[yt];tt===void 0&&(tt=new sn,tt.layers.enable(yt),tt.viewport=new de,U[yt]=tt),tt.matrix.fromArray(Bt.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(Bt.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(nt.x,nt.y,nt.width,nt.height),yt===0&&(B.matrix.copy(tt.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),q===!0&&B.cameras.push(tt)}let K=s.enabledFeatures;if(K&&K.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&w){u=n.getBinding();let yt=u.getDepthInformation(xt[0]);yt&&yt.isValid&&yt.texture&&f.init(yt,s.renderState)}if(K&&K.includes("camera-access")&&w){t.state.unbindTexture(),u=n.getBinding();for(let yt=0;yt<xt.length;yt++){let Bt=xt[yt].camera;if(Bt){let nt=d[Bt];nt||(nt=new fr,d[Bt]=nt);let tt=u.getCameraImage(Bt);nt.sourceTexture=tt}}}}for(let xt=0;xt<E.length;xt++){let q=_[xt],K=E[xt];q!==null&&K!==void 0&&K.update(q,dt,l||o)}Q&&Q(G,dt),dt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:dt}),g=null}let Y=new qh;Y.setAnimationLoop(j),this.setAnimationLoop=function(G){Q=G},this.dispose=function(){}}},R0=new ee,ou=new jt;ou.set(-1,0,0,0,1,0,0,0,1);function P0(i,t){function e(f,d){f.matrixAutoUpdate===!0&&f.updateMatrix(),d.value.copy(f.matrix)}function n(f,d){d.color.getRGB(f.fogColor.value,Ml(i)),d.isFog?(f.fogNear.value=d.near,f.fogFar.value=d.far):d.isFogExp2&&(f.fogDensity.value=d.density)}function s(f,d,y,R,T){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(f,d):d.isMeshLambertMaterial?(r(f,d),d.envMap&&(f.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(f,d),u(f,d)):d.isMeshPhongMaterial?(r(f,d),c(f,d),d.envMap&&(f.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(f,d),h(f,d),d.isMeshPhysicalMaterial&&p(f,d,T)):d.isMeshMatcapMaterial?(r(f,d),g(f,d)):d.isMeshDepthMaterial?r(f,d):d.isMeshDistanceMaterial?(r(f,d),w(f,d)):d.isMeshNormalMaterial?r(f,d):d.isLineBasicMaterial?(o(f,d),d.isLineDashedMaterial&&a(f,d)):d.isPointsMaterial?A(f,d,y,R):d.isSpriteMaterial?l(f,d):d.isShadowMaterial?(f.color.value.copy(d.color),f.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(f,d){f.opacity.value=d.opacity,d.color&&f.diffuse.value.copy(d.color),d.emissive&&f.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(f.map.value=d.map,e(d.map,f.mapTransform)),d.alphaMap&&(f.alphaMap.value=d.alphaMap,e(d.alphaMap,f.alphaMapTransform)),d.bumpMap&&(f.bumpMap.value=d.bumpMap,e(d.bumpMap,f.bumpMapTransform),f.bumpScale.value=d.bumpScale,d.side===Ve&&(f.bumpScale.value*=-1)),d.normalMap&&(f.normalMap.value=d.normalMap,e(d.normalMap,f.normalMapTransform),f.normalScale.value.copy(d.normalScale),d.side===Ve&&f.normalScale.value.negate()),d.displacementMap&&(f.displacementMap.value=d.displacementMap,e(d.displacementMap,f.displacementMapTransform),f.displacementScale.value=d.displacementScale,f.displacementBias.value=d.displacementBias),d.emissiveMap&&(f.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,f.emissiveMapTransform)),d.specularMap&&(f.specularMap.value=d.specularMap,e(d.specularMap,f.specularMapTransform)),d.alphaTest>0&&(f.alphaTest.value=d.alphaTest);let y=t.get(d),R=y.envMap,T=y.envMapRotation;R&&(f.envMap.value=R,f.envMapRotation.value.setFromMatrix4(R0.makeRotationFromEuler(T)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(ou),f.reflectivity.value=d.reflectivity,f.ior.value=d.ior,f.refractionRatio.value=d.refractionRatio),d.lightMap&&(f.lightMap.value=d.lightMap,f.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,f.lightMapTransform)),d.aoMap&&(f.aoMap.value=d.aoMap,f.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,f.aoMapTransform))}function o(f,d){f.diffuse.value.copy(d.color),f.opacity.value=d.opacity,d.map&&(f.map.value=d.map,e(d.map,f.mapTransform))}function a(f,d){f.dashSize.value=d.dashSize,f.totalSize.value=d.dashSize+d.gapSize,f.scale.value=d.scale}function A(f,d,y,R){f.diffuse.value.copy(d.color),f.opacity.value=d.opacity,f.size.value=d.size*y,f.scale.value=R*.5,d.map&&(f.map.value=d.map,e(d.map,f.uvTransform)),d.alphaMap&&(f.alphaMap.value=d.alphaMap,e(d.alphaMap,f.alphaMapTransform)),d.alphaTest>0&&(f.alphaTest.value=d.alphaTest)}function l(f,d){f.diffuse.value.copy(d.color),f.opacity.value=d.opacity,f.rotation.value=d.rotation,d.map&&(f.map.value=d.map,e(d.map,f.mapTransform)),d.alphaMap&&(f.alphaMap.value=d.alphaMap,e(d.alphaMap,f.alphaMapTransform)),d.alphaTest>0&&(f.alphaTest.value=d.alphaTest)}function c(f,d){f.specular.value.copy(d.specular),f.shininess.value=Math.max(d.shininess,1e-4)}function u(f,d){d.gradientMap&&(f.gradientMap.value=d.gradientMap)}function h(f,d){f.metalness.value=d.metalness,d.metalnessMap&&(f.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,f.metalnessMapTransform)),f.roughness.value=d.roughness,d.roughnessMap&&(f.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,f.roughnessMapTransform)),d.envMap&&(f.envMapIntensity.value=d.envMapIntensity)}function p(f,d,y){f.ior.value=d.ior,d.diffuseRoughness>0&&(f.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=d.diffuseRoughnessMap,e(d.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),d.sheen>0&&(f.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),f.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(f.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,f.sheenColorMapTransform)),d.sheenRoughnessMap&&(f.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,f.sheenRoughnessMapTransform))),d.clearcoat>0&&(f.clearcoat.value=d.clearcoat,f.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(f.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,f.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(f.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Ve&&f.clearcoatNormalScale.value.negate())),d.dispersion>0&&(f.dispersion.value=d.dispersion),d.retroreflectivity>0&&(f.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(f.iridescence.value=d.iridescence,f.iridescenceIOR.value=d.iridescenceIOR,f.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(f.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,f.iridescenceMapTransform)),d.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),d.transmission>0&&(f.transmission.value=d.transmission,f.transmissionSamplerMap.value=y.texture,f.transmissionSamplerSize.value.set(y.width,y.height),d.transmissionMap&&(f.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,f.transmissionMapTransform)),f.thickness.value=d.thickness,d.thicknessMap&&(f.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=d.attenuationDistance,f.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(f.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(f.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=d.specularIntensity,f.specularColor.value.copy(d.specularColor),d.specularColorMap&&(f.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,f.specularColorMapTransform)),d.specularIntensityMap&&(f.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,d){d.matcap&&(f.matcap.value=d.matcap)}function w(f,d){let y=t.get(d).light;f.referencePosition.value.setFromMatrixPosition(y.matrixWorld),f.nearDistance.value=y.shadow.camera.near,f.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function U0(i,t,e,n){let s={},r={};function o(y,R){let T=R.program;n.uniformBlockBinding(y,T,s[y.id])}function a(y,R){let T=s[y.id];T===void 0&&(g(y),T=A(y),s[y.id]=T,y.addEventListener("dispose",f));let E=R.program;n.updateUBOMapping(y,E);let _=t.render.frame;r[y.id]!==_&&(l(y),r[y.id]=_)}function A(y){let R=i.createBuffer(),T=y.__size,E=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,R),i.bufferData(i.UNIFORM_BUFFER,T,E),i.bindBuffer(i.UNIFORM_BUFFER,null),R}function l(y){let R=s[y.id],T=y.uniforms,E=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,R);for(let _=0,m=T.length;_<m;_++){let x=T[_];if(Array.isArray(x))for(let M=0,v=x.length;M<v;M++)c(x[M],_,M,E);else c(x,_,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function c(y,R,T,E){if(h(y,R,T,E)===!0){let _=y.__offset,m=y.value;if(Array.isArray(m)){let x=0;for(let M=0;M<m.length;M++){let v=m[M],S=w(v,!0);u(v,y.__data,x),x+=S.storage/Float32Array.BYTES_PER_ELEMENT}}else u(m,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,_,y.__data)}}function u(y,R,T){typeof y=="number"||typeof y=="boolean"?R[T]=y:y.isMatrix3?(R[T]=y.elements[0],R[T+1]=y.elements[1],R[T+2]=y.elements[2],R[T+3]=0,R[T+4]=y.elements[3],R[T+5]=y.elements[4],R[T+6]=y.elements[5],R[T+7]=0,R[T+8]=y.elements[6],R[T+9]=y.elements[7],R[T+10]=y.elements[8],R[T+11]=0):ArrayBuffer.isView(y)?R.set(y.subarray(0,R.length-T),T):y.toArray(R,T)}function h(y,R,T,E){let _=y.value,m=R+"_"+T;if(Array.isArray(_)){E[m]===void 0&&(E[m]=[]);let x=E[m],M=!1;for(let v=0;v<_.length;v++)p(_[v],x,v)===!0&&(M=!0);return M}return p(_,E,m)}function p(y,R,T){if(R[T]===void 0)return typeof y=="number"||typeof y=="boolean"?R[T]=y:ArrayBuffer.isView(y)?R[T]=y.slice():R[T]=y.clone(),!0;{let E=R[T];if(typeof y=="number"||typeof y=="boolean"){if(E!==y)return R[T]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(E.equals(y)===!1)return E.copy(y),!0}}return!1}function g(y){let R=y.uniforms,T=0,E=16;for(let m=0,x=R.length;m<x;m++){let M=Array.isArray(R[m])?R[m]:[R[m]];for(let v=0,S=M.length;v<S;v++){let U=M[v],B=Array.isArray(U.value)?U.value:[U.value],P=Array.isArray(R[m])||Array.isArray(U.value),D=T;for(let F=0,O=B.length;F<O;F++){let N=B[F],W=w(N,P),Q=T%E,j=Q%W.boundary,Y=Q+j;T+=j,Y!==0&&E-Y<W.storage&&(T+=E-Y),F===0&&(D=T),T+=W.storage}let k=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new k((T-D)/Float32Array.BYTES_PER_ELEMENT),U.__offset=D}}let _=T%E;return _>0&&(T+=E-_),y.__size=T,y.__cache={},this}function w(y,R){let T={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(T.boundary=4,T.storage=4):y.isVector2?(T.boundary=8,T.storage=8):y.isVector3||y.isColor?(T.boundary=16,T.storage=12):y.isVector4?(T.boundary=16,T.storage=16):y.isMatrix3?(T.boundary=16,T.storage=48):y.isMatrix4?(T.boundary=16,T.storage=64):y.isTexture?Kt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(T.boundary=16,T.storage=y.byteLength):Kt("WebGLRenderer: Unsupported uniform value type.",y),R===!0&&(T.boundary=16,T.storage=Math.ceil(T.storage/16)*16),T}function f(y){let R=y.target;R.removeEventListener("dispose",f),i.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function d(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:d}}var F0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ni=null;function L0(){return ni===null&&(ni=new Ar(F0,16,16,Di,Ye),ni.name="DFG_LUT",ni.minFilter=un,ni.magFilter=un,ni.wrapS=Wn,ni.wrapT=Wn,ni.generateMipmaps=!1,ni.needsUpdate=!0),ni}var Gr=class{constructor(t={}){let{canvas:e=vh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:A=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1,outputBufferType:p=mn}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let w=p,f=new Set([Ma,wa,xa]),d=new Set([mn,On,Rs,es,pa,ma]),y=new Uint32Array(4),R=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,_=null,m=[],x=[],M=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,S=!1,U=null,B=null,P=null,D=null;this._outputColorSpace=ln;let k=0,F=0,O=null,N=-1,W=null,Q=new de,j=new de,Y=null,G=new St(0),dt=0,xt=e.width,q=e.height,K=1,vt=null,pt=null,yt=new de(0,0,xt,q),Bt=new de(0,0,xt,q),nt=!1,tt=new Ci,Et=new Ko,Rt=!1,te=!1,kt=new ee,ne=new J,re=new de,se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Tt=!1;function Qt(){return O===null?K:1}let H=n;function $t(b,V){return e.getContext(b,V)}let oe,fe,$,_e,Pt,it,I,C,z,ct,rt,wt,Mt,ot,At,X,Ct,L,at,ht,ft,mt,_t;try{let b={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:A,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Yt,!1),e.addEventListener("webglcontextrestored",Ft,!1),e.addEventListener("webglcontextcreationerror",bt,!1),H===null){let V="webgl2";if(H=$t(V,b),H===null)throw $t(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Nt()}catch(b){throw e.removeEventListener("webglcontextlost",Yt,!1),e.removeEventListener("webglcontextrestored",Ft,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),Jt("WebGLRenderer: "+b.message),b}function Nt(){oe=new Jm(H),oe.init(),ft=new T0(H,oe),fe=new Lm(H,oe,t,ft),$=new B0(H,oe),fe.reversedDepthBuffer&&h&&$.buffers.depth.setReversed(!0),B=H.createFramebuffer(),P=H.createFramebuffer(),D=H.createFramebuffer(),_e=new qm(H),Pt=new f0,it=new b0(H,oe,$,Pt,fe,ft,_e),I=new Ym(v),C=new Xf(H),mt=new Um(H,C),z=new Km(H,C,_e,mt),ct=new jm(H,z,C,mt,_e),L=new Zm(H,fe,it),At=new Nm(Pt),rt=new u0(v,I,oe,fe,mt,At),wt=new P0(v,Pt),Mt=new p0,ot=new _0(oe),Ct=new Pm(v,I,$,ct,g,A),X=new C0(v,ct,fe),_t=new U0(H,_e,fe,$),at=new Fm(H,oe,_e),ht=new Xm(H,oe,_e),_e.programs=rt.programs,v.capabilities=fe,v.extensions=oe,v.properties=Pt,v.renderLists=Mt,v.shadowMap=X,v.state=$,v.info=_e}w!==mn&&(M=new tg(w,e.width,e.height,a,s,r));let ut=new Ol(v,H);this.xr=ut,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let b=oe.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=oe.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(b){b===void 0||b===K||(K=b,this.setSize(xt,q,!1))},this.getSize=function(b){return b.set(xt,q)},this.setSize=function(b,V,lt=!0){if(ut.isPresenting){Kt("WebGLRenderer: Can't change size while VR device is presenting.");return}xt=b,q=V,e.width=Math.floor(b*K),e.height=Math.floor(V*K),lt===!0&&(e.style.width=b+"px",e.style.height=V+"px"),M!==null&&M.setSize(e.width,e.height),this.setViewport(0,0,b,V)},this.getDrawingBufferSize=function(b){return b.set(xt*K,q*K).floor()},this.setDrawingBufferSize=function(b,V,lt){xt=b,q=V,K=lt,e.width=Math.floor(b*lt),e.height=Math.floor(V*lt),M!==null&&M.setSize(e.width,e.height),this.setViewport(0,0,b,V)},this.setEffects=function(b){if(w===mn){Jt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let V=0;V<b.length;V++)if(b[V].isOutputPass===!0){Kt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}M.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(Q)},this.getViewport=function(b){return b.copy(yt)},this.setViewport=function(b,V,lt,Z){b.isVector4?yt.set(b.x,b.y,b.z,b.w):yt.set(b,V,lt,Z),$.viewport(Q.copy(yt).multiplyScalar(Qt()).round())},this.getScissor=function(b){return b.copy(Bt)},this.setScissor=function(b,V,lt,Z){b.isVector4?Bt.set(b.x,b.y,b.z,b.w):Bt.set(b,V,lt,Z),$.scissor(j.copy(Bt).multiplyScalar(Qt()).round())},this.getScissorTest=function(){return nt},this.setScissorTest=function(b){$.setScissorTest(nt=b)},this.setOpaqueSort=function(b){vt=b},this.setTransparentSort=function(b){pt=b},this.getClearColor=function(b){return b.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor(...arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha(...arguments)},this.clear=function(b=!0,V=!0,lt=!0){let Z=0;if(b){let et=!1;if(O!==null){let It=O.texture.format;et=f.has(It)}if(et){let It=O.texture.type,Ot=d.has(It),Dt=Ct.getClearColor(),Lt=Ct.getClearAlpha(),Vt=Dt.r,qt=Dt.g,he=Dt.b;Ot?(y[0]=Vt,y[1]=qt,y[2]=he,y[3]=Lt,H.clearBufferuiv(H.COLOR,0,y)):(R[0]=Vt,R[1]=qt,R[2]=he,R[3]=Lt,H.clearBufferiv(H.COLOR,0,R))}else Z|=H.COLOR_BUFFER_BIT}V&&(Z|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),lt&&(Z|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&H.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),U=b},this.dispose=function(){e.removeEventListener("webglcontextlost",Yt,!1),e.removeEventListener("webglcontextrestored",Ft,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),M!==null&&M.dispose(),Ct.dispose(),Mt.dispose(),ot.dispose(),it.dispose(),Pt.dispose(),I.dispose(),ct.dispose(),z.dispose(),mt.dispose(),_t.dispose(),rt.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",jr),ut.removeEventListener("sessionend",Ys),Fi.stop()};function Yt(b){b.preventDefault(),xl("WebGLRenderer: Context Lost."),S=!0}function Ft(){xl("WebGLRenderer: Context Restored."),S=!1;let b=_e.autoReset,V=X.enabled,lt=X.autoUpdate,Z=X.needsUpdate,et=X.type;Nt(),_e.autoReset=b,X.enabled=V,X.autoUpdate=lt,X.needsUpdate=Z,X.type=et}function bt(b){Jt("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Xt(b){let V=b.target;V.removeEventListener("dispose",Xt),De(V)}function De(b){qe(b),Pt.remove(b)}function qe(b){let V=Pt.get(b).programs;V!==void 0&&(V.forEach(function(lt){rt.releaseProgram(lt)}),(b.isShaderMaterial||b.isNodeMaterial)&&rt.releaseShaderCache(b))}this.renderBufferDirect=function(b,V,lt,Z,et,It){V===null&&(V=se);let Ot=et.isMesh&&et.matrixWorld.determinantAffine()<0,Dt=Zu(b,V,lt,Z,et);$.setMaterial(Z,Ot);let Lt=lt.index,Vt=1;if(Z.wireframe===!0){if(Lt=z.getWireframeAttribute(lt),Lt===void 0)return;Vt=2}let qt=lt.drawRange,he=lt.attributes.position,zt=qt.start*Vt,ae=(qt.start+qt.count)*Vt;It!==null&&(zt=Math.max(zt,It.start*Vt),ae=Math.min(ae,(It.start+It.count)*Vt)),Lt!==null?(zt=Math.max(zt,0),ae=Math.min(ae,Lt.count)):he!=null&&(zt=Math.max(zt,0),ae=Math.min(ae,he.count));let Ue=ae-zt;if(Ue<0||Ue===1/0)return;mt.setup(et,Z,Dt,lt,Lt);let Se,Ee=at;if(Lt!==null&&(Se=C.get(Lt),Ee=ht,Ee.setIndex(Se)),et.isMesh)Z.wireframe===!0?($.setLineWidth(Z.wireframeLinewidth*Qt()),Ee.setMode(H.LINES)):Ee.setMode(H.TRIANGLES);else if(et.isLine){let $e=Z.linewidth;$e===void 0&&($e=1),$.setLineWidth($e*Qt()),et.isLineSegments?Ee.setMode(H.LINES):et.isLineLoop?Ee.setMode(H.LINE_LOOP):Ee.setMode(H.LINE_STRIP)}else et.isPoints?Ee.setMode(H.POINTS):et.isSprite&&Ee.setMode(H.TRIANGLES);if(et.isBatchedMesh)if(oe.get("WEBGL_multi_draw"))Ee.renderMultiDraw(et._multiDrawStarts,et._multiDrawCounts,et._multiDrawCount);else{let $e=et._multiDrawStarts,Gt=et._multiDrawCounts,An=et._multiDrawCount,Me=Lt?C.get(Lt).bytesPerElement:1,Li=Pt.get(Z).currentProgram.getUniforms();for(let tn=0;tn<An;tn++)Li.setValue(H,"_gl_DrawID",tn),Ee.render($e[tn]/Me,Gt[tn])}else if(et.isInstancedMesh)Ee.renderInstances(zt,Ue,et.count);else if(lt.isInstancedBufferGeometry){let $e=lt._maxInstanceCount!==void 0?lt._maxInstanceCount:1/0,Gt=Math.min(lt.instanceCount,$e);Ee.renderInstances(zt,Ue,Gt)}else Ee.render(zt,Ue)};function Vs(b,V,lt,Z){U!==null&&b.isNodeMaterial&&U.setObject(Z,b),Rt===!0&&At.setState(b,lt,!1),b.transparent===!0&&b.side===Le&&b.forceSinglePass===!1?(b.side=Ve,b.needsUpdate=!0,Js(b,V,Z),b.side=$n,b.needsUpdate=!0,Js(b,V,Z),b.side=Le):Js(b,V,Z)}this.compile=function(b,V,lt=null){lt===null&&(lt=b),U!==null&&U.renderStart(b,V,lt),_=ot.get(lt),_.init(V),x.push(_),lt.traverseVisible(function(et){et.isLight&&et.layers.test(V.layers)&&(_.pushLight(et),et.castShadow&&_.pushShadow(et))}),b!==lt&&b.traverseVisible(function(et){et.isLight&&et.layers.test(V.layers)&&(_.pushLight(et),et.castShadow&&_.pushShadow(et))}),_.setupLights(),U!==null&&U.updateLights(_.state.lightsArray),te=this.localClippingEnabled,Rt=At.init(this.clippingPlanes,te),Rt===!0&&At.setGlobalState(this.clippingPlanes,V),U!==null&&X.render(_.state.shadowsArray,lt,V);let Z=new Set;return b.traverse(function(et){if(!(et.isMesh||et.isPoints||et.isLine||et.isSprite))return;let It=et.material;if(It)if(Array.isArray(It))for(let Ot=0;Ot<It.length;Ot++){let Dt=It[Ot];Vs(Dt,lt,V,et),Z.add(Dt)}else Vs(It,lt,V,et),Z.add(It)}),_=x.pop(),U!==null&&U.renderEnd(),Z},this.compileAsync=function(b,V,lt=null){let Z=this.compile(b,V,lt);return new Promise(et=>{function It(){if(Z.forEach(function(Ot){let Lt=Pt.get(Ot).currentProgram;(Lt===void 0||Lt.isReady())&&Z.delete(Ot)}),Z.size===0){et(b);return}setTimeout(It,10)}oe.get("KHR_parallel_shader_compile")!==null?It():setTimeout(It,10)})};let we=null;function Ws(b){we&&we(b)}function jr(){Fi.stop()}function Ys(){Fi.start()}let Fi=new qh;Fi.setAnimationLoop(Ws),typeof self<"u"&&Fi.setContext(self),this.setAnimationLoop=function(b){we=b,ut.setAnimationLoop(b),b===null?Fi.stop():Fi.start()},ut.addEventListener("sessionstart",jr),ut.addEventListener("sessionend",Ys),this.render=function(b,V){if(V!==void 0&&V.isCamera!==!0){Jt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;U!==null&&U.renderStart(b,V);let lt=ut.enabled===!0&&ut.isPresenting===!0,Z=M!==null&&(O===null||lt)&&M.begin(v,O);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(M===null||M.isCompositing()===!1)&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(V),V=ut.getCamera()),b.isScene===!0&&b.onBeforeRender(v,b,V,O),_=ot.get(b,x.length),_.init(V),_.state.textureUnits=it.getTextureUnits(),x.push(_),kt.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?Et.setFromArrayCamera(V):tt.setFromProjectionMatrix(kt,bn,V.reversedDepth),te=this.localClippingEnabled,Rt=At.init(this.clippingPlanes,te),E=Mt.get(b,m.length),E.init(),m.push(E),this.info.render.frame++,ut.enabled===!0&&ut.isPresenting===!0){let Ot=v.xr.getDepthSensingMesh();Ot!==null&&gA(Ot,V,-1/0,v.sortObjects)}gA(b,V,0,v.sortObjects),E.finish(),U!==null&&U.updateLights(_.state.lightsArray),v.sortObjects===!0&&E.sort(vt,pt),Tt=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,Tt&&Ct.addToRenderList(E,b),this.info.autoReset===!0&&this.info.reset(),Rt===!0&&At.beginShadows();let et=_.state.shadowsArray;if(X.render(et,b,V),Rt===!0&&At.endShadows(),(Z&&M.hasRenderPass())===!1){let Ot=E.opaque,Dt=E.transmissive;if(_.setupLights(),V.isArrayCamera){let Lt=V.cameras;if(Dt.length>0)for(let Vt=0,qt=Lt.length;Vt<qt;Vt++){let he=Lt[Vt];tc(Ot,Dt,b,he)}Tt&&Ct.render(b);for(let Vt=0,qt=Lt.length;Vt<qt;Vt++){let he=Lt[Vt];$l(E,b,he,he.viewport)}}else Dt.length>0&&tc(Ot,Dt,b,V),Tt&&Ct.render(b),$l(E,b,V)}O!==null&&F===0&&(it.updateMultisampleRenderTarget(O),it.updateRenderTargetMipmap(O)),Z&&M.end(v),b.isScene===!0&&b.onAfterRender(v,b,V),mt.resetDefaultState(),N=-1,W=null,x.pop(),x.length>0?(_=x[x.length-1],it.setTextureUnits(_.state.textureUnits),Rt===!0&&At.setGlobalState(v.clippingPlanes,_.state.camera)):_=null,m.pop(),m.length>0?E=m[m.length-1]:E=null,U!==null&&U.renderEnd()};function gA(b,V,lt,Z){if(b.visible===!1)return;if(b.layers.test(V.layers)){if(b.isGroup)lt=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(V);else if(b.isLight)_.pushLight(b),b.castShadow&&_.pushShadow(b);else if(b.isSprite){let Ot=V.isArrayCamera?Et:tt;if(!b.frustumCulled||b.intersectsFrustum(Ot)){Z&&re.setFromMatrixPosition(b.matrixWorld).applyMatrix4(kt);let Dt=ct.update(b),Lt=b.material;Lt.visible&&E.push(b,Dt,Lt,lt,re.z,null,V)}}else if(b.isMesh||b.isLine||b.isPoints){let Ot=V.isArrayCamera?Et:tt;if(!b.frustumCulled||b.intersectsFrustum(Ot)){let Dt=ct.update(b),Lt=b.material;if(Z&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),re.copy(b.boundingSphere.center)):(Dt.boundingSphere===null&&Dt.computeBoundingSphere(),re.copy(Dt.boundingSphere.center)),re.applyMatrix4(b.matrixWorld).applyMatrix4(kt)),Array.isArray(Lt)){let Vt=Dt.groups;for(let qt=0,he=Vt.length;qt<he;qt++){let zt=Vt[qt],ae=Lt[zt.materialIndex];ae&&ae.visible&&E.push(b,Dt,ae,lt,re.z,zt,V)}}else Lt.visible&&E.push(b,Dt,Lt,lt,re.z,null,V)}}}let It=b.children;for(let Ot=0,Dt=It.length;Ot<Dt;Ot++)gA(It[Ot],V,lt,Z)}function $l(b,V,lt,Z){let{opaque:et,transmissive:It,transparent:Ot}=b;_.setupLightsView(lt),Rt===!0&&At.setGlobalState(v.clippingPlanes,lt),Z&&$.viewport(Q.copy(Z)),et.length>0&&$r(et,V,lt),It.length>0&&$r(It,V,lt),Ot.length>0&&$r(Ot,V,lt),$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),$.setPolygonOffset(!1)}function tc(b,V,lt,Z){if((lt.isScene===!0?lt.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[Z.id]===void 0){let zt=oe.has("EXT_color_buffer_half_float")||oe.has("EXT_color_buffer_float");_.state.transmissionRenderTarget[Z.id]=new Ne(1,1,{generateMipmaps:!0,type:zt?Ye:mn,minFilter:ts,samples:Math.max(4,fe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ae.workingColorSpace})}let It=_.state.transmissionRenderTarget[Z.id],Ot=Z.viewport||Q;It.setSize(Ot.z*v.transmissionResolutionScale,Ot.w*v.transmissionResolutionScale);let Dt=v.getRenderTarget(),Lt=v.getActiveCubeFace(),Vt=v.getActiveMipmapLevel();v.setRenderTarget(It),v.getClearColor(G),dt=v.getClearAlpha(),dt<1&&v.setClearColor(16777215,.5),v.clear(),Tt&&Ct.render(lt);let qt=v.toneMapping;v.toneMapping=ti;let he=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),_.setupLightsView(Z),Rt===!0&&At.setGlobalState(v.clippingPlanes,Z),$r(b,lt,Z),it.updateMultisampleRenderTarget(It),it.updateRenderTargetMipmap(It),oe.has("WEBGL_multisampled_render_to_texture")===!1){let zt=!1;for(let ae=0,Ue=V.length;ae<Ue;ae++){let Se=V[ae],{object:Ee,geometry:$e,material:Gt,group:An}=Se;if(Gt.side===Le&&Ee.layers.test(Z.layers)){let Me=Gt.side;Gt.side=Ve,Gt.needsUpdate=!0,ec(Ee,lt,Z,$e,Gt,An),Gt.side=Me,Gt.needsUpdate=!0,zt=!0}}zt===!0&&(it.updateMultisampleRenderTarget(It),it.updateRenderTargetMipmap(It))}v.setRenderTarget(Dt,Lt,Vt),v.setClearColor(G,dt),he!==void 0&&(Z.viewport=he),v.toneMapping=qt}function $r(b,V,lt){let Z=V.isScene===!0?V.overrideMaterial:null;for(let et=0,It=b.length;et<It;et++){let Ot=b[et],{object:Dt,geometry:Lt,group:Vt}=Ot,qt=Ot.material;qt.allowOverride===!0&&Z!==null&&(qt=Z),Dt.layers.test(lt.layers)&&ec(Dt,V,lt,Lt,qt,Vt)}}function ec(b,V,lt,Z,et,It){U!==null&&et.isNodeMaterial&&U.setObject(b,et),b.onBeforeRender(v,V,lt,Z,et,It),b.modelViewMatrix.multiplyMatrices(lt.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),et.onBeforeRender(v,V,lt,Z,b,It),et.transparent===!0&&et.side===Le&&et.forceSinglePass===!1?(et.side=Ve,et.needsUpdate=!0,v.renderBufferDirect(lt,V,Z,et,b,It),et.side=$n,et.needsUpdate=!0,v.renderBufferDirect(lt,V,Z,et,b,It),et.side=Le):v.renderBufferDirect(lt,V,Z,et,b,It),b.onAfterRender(v,V,lt,Z,et,It)}function nc(b){let V=0;for(let lt of b)lt.texture!==null&&V++;return V}function Js(b,V,lt){V.isScene!==!0&&(V=se);let Z=Pt.get(b),et=_.state.lights,It=_.state.shadowsArray,Ot=et.state.version,Dt=rt.getParameters(b,et.state,It,V,lt,_.state.lightProbeGridArray),Lt=rt.getProgramCacheKey(Dt),Vt=Z.programs;Z.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?V.environment:null,Z.fog=V.fog;let qt=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;Z.envMap=I.get(b.envMap||Z.environment,qt),Z.envMapRotation=Z.environment!==null&&b.envMap===null?V.environmentRotation:b.envMapRotation,Vt===void 0&&(b.addEventListener("dispose",Xt),Vt=new Map,Z.programs=Vt,Z.programVariants=new Map);let he=Vt.get(Lt);if(he!==void 0){if(Z.currentProgram===he&&Z.lightsStateVersion===Ot)return sc(b,Dt),he}else Dt.uniforms=rt.getUniforms(b),U!==null&&b.isNodeMaterial&&U.build(b,lt,Dt),b.onBeforeCompile(Dt,v),he=rt.acquireProgram(Dt,Lt),Vt.set(Lt,he),Z.uniforms=Dt.uniforms;let zt=Z.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(zt.clippingPlanes=At.uniform),sc(b,Dt),Z.needsLights=$u(b),Z.lightsStateVersion=Ot,Z.needsLights&&(zt.ambientLightColor.value=et.state.ambient,zt.sunLights.value=et.state.sun,zt.sunLightShadows.value=et.state.sunShadow,zt.directionalLights.value=et.state.directional,zt.directionalLightShadows.value=et.state.directionalShadow,zt.spotLights.value=et.state.spot,zt.spotLightShadows.value=et.state.spotShadow,zt.rectAreaLights.value=et.state.rectArea,zt.ltc_1.value=et.state.rectAreaLTC1,zt.ltc_2.value=et.state.rectAreaLTC2,zt.pointLights.value=et.state.point,zt.pointLightShadows.value=et.state.pointShadow,zt.hemisphereLights.value=et.state.hemi,zt.sunShadowMatrix.value=et.state.sunShadowMatrix,zt.sunShadowCascade.value=et.state.sunShadowCascade,zt.directionalShadowMatrix.value=et.state.directionalShadowMatrix,zt.spotLightMatrix.value=et.state.spotLightMatrix,zt.spotLightMap.value=et.state.spotLightMap,zt.pointShadowMatrix.value=et.state.pointShadowMatrix),Z.numLightProbeGrids=nc(_.state.lightProbeGridArray),Z.currentProgram=he,Z.uniformsList=null,he}function qu(b,V,lt,Z,et){let It=Pt.get(b),Ot=It.currentProgram.id+","+Z+","+et,Dt=It.programVariants.get(Ot);return Dt===void 0?(Dt=Js(b,V,lt),It.programVariants.set(Ot,Dt)):(It.currentProgram=Dt,It.uniformsList=null,It.outputColorSpace=Z,It.toneMapping=et),Dt}function ic(b){if(b.uniformsList===null){let V=b.currentProgram.getUniforms();b.uniformsList=Ps.seqWithValue(V.seq,b.uniforms)}return b.uniformsList}function sc(b,V){let lt=Pt.get(b);lt.outputColorSpace=V.outputColorSpace,lt.batching=V.batching,lt.batchingColor=V.batchingColor,lt.instancing=V.instancing,lt.instancingColor=V.instancingColor,lt.instancingMorph=V.instancingMorph,lt.skinning=V.skinning,lt.morphTargets=V.morphTargets,lt.morphNormals=V.morphNormals,lt.morphColors=V.morphColors,lt.morphTargetsCount=V.morphTargetsCount,lt.numClippingPlanes=V.numClippingPlanes,lt.numIntersection=V.numClipIntersection,lt.vertexAlphas=V.vertexAlphas,lt.vertexTangents=V.vertexTangents,lt.toneMapping=V.toneMapping}function Zu(b,V,lt,Z,et){V.isScene!==!0&&(V=se),it.resetTextureUnits();let It=V.fog,Ot=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?V.environment:null,Dt=O===null?v.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:Ae.workingColorSpace,Lt=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,Vt=I.get(Z.envMap||Ot,Lt),qt=Z.vertexColors===!0&&!!lt.attributes.color&&lt.attributes.color.itemSize===4,he=!!lt.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),zt=!!lt.morphAttributes.position,ae=!!lt.morphAttributes.normal,Ue=!!lt.morphAttributes.color,Se=ti;Z.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(Se=v.toneMapping);let Ee=lt.morphAttributes.position||lt.morphAttributes.normal||lt.morphAttributes.color,$e=Ee!==void 0?Ee.length:0,Gt=Pt.get(Z),An=_.state.lights;if(Rt===!0&&(te===!0||b!==W)){let Ce=b===W&&Z.id===N;At.setState(Z,b,Ce)}let Me=!1,Li=!1;Z.version===Gt.__version?Gt.needsLights&&Gt.lightsStateVersion!==An.state.version||et.isBatchedMesh&&Gt.batching===!1||!et.isBatchedMesh&&Gt.batching===!0||et.isBatchedMesh&&Gt.batchingColor===!0&&et._colorsTexture===null||et.isBatchedMesh&&Gt.batchingColor===!1&&et._colorsTexture!==null||et.isInstancedMesh&&Gt.instancing===!1||!et.isInstancedMesh&&Gt.instancing===!0||et.isSkinnedMesh&&Gt.skinning===!1||!et.isSkinnedMesh&&Gt.skinning===!0||et.isInstancedMesh&&Gt.instancingColor===!0&&et.instanceColor===null||et.isInstancedMesh&&Gt.instancingColor===!1&&et.instanceColor!==null||et.isInstancedMesh&&Gt.instancingMorph===!0&&et.morphTexture===null||et.isInstancedMesh&&Gt.instancingMorph===!1&&et.morphTexture!==null||Gt.envMap!==Vt||Z.fog===!0&&Gt.fog!==It||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==At.numPlanes||Gt.numIntersection!==At.numIntersection)||Gt.vertexAlphas!==qt||Gt.vertexTangents!==he||Gt.morphTargets!==zt||Gt.morphNormals!==ae||Gt.morphColors!==Ue||Gt.morphTargetsCount!==$e||Gt.numLightProbeGrids!==nc(_.state.lightProbeGridArray)?Me=!0:(Gt.outputColorSpace!==Dt||Gt.toneMapping!==Se)&&(Li=!0):(Me=!0,Gt.__version=Z.version);let tn=Gt.currentProgram;(Me===!0||Li===!0)&&(tn=Li===!0?qu(Z,V,et,Dt,Se):Js(Z,V,et),U&&Z.isNodeMaterial&&U.onUpdateProgram(Z,tn,Gt));let to=!1,_i=!1,Ni=!1,me=tn.getUniforms(),Xe=Gt.uniforms;if($.useProgram(tn.program)&&(to=!0,_i=!0,Ni=!0),Z.id!==N&&(N=Z.id,_i=!0),to||W!==b){$.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),me.setValue(H,"projectionMatrix",b.projectionMatrix),me.setValue(H,"viewMatrix",b.matrixWorldInverse);let He=me.map.cameraPosition;He!==void 0&&He.setValue(H,ne.setFromMatrixPosition(b.matrixWorld)),fe.logarithmicDepthBuffer&&me.setValue(H,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&me.setValue(H,"isOrthographic",b.isOrthographicCamera===!0),W!==b&&(W=b,_i=!0,Ni=!0)}if(Gt.needsLights&&(An.state.sunShadowMap.length>0&&me.setValue(H,"sunShadowMap",An.state.sunShadowMap,it),An.state.directionalShadowMap.length>0&&me.setValue(H,"directionalShadowMap",An.state.directionalShadowMap,it),An.state.spotShadowMap.length>0&&me.setValue(H,"spotShadowMap",An.state.spotShadowMap,it),An.state.pointShadowMap.length>0&&me.setValue(H,"pointShadowMap",An.state.pointShadowMap,it)),et.isSkinnedMesh){me.setOptional(H,et,"bindMatrix"),me.setOptional(H,et,"bindMatrixInverse");let Ce=et.skeleton;Ce&&(Ce.boneTexture===null&&Ce.computeBoneTexture(),me.setValue(H,"boneTexture",Ce.boneTexture,it))}et.isBatchedMesh&&(me.setOptional(H,et,"batchingTexture"),me.setValue(H,"batchingTexture",et._matricesTexture,it),me.setOptional(H,et,"batchingIdTexture"),me.setValue(H,"batchingIdTexture",et._indirectTexture,it),me.setOptional(H,et,"batchingColorTexture"),et._colorsTexture!==null&&me.setValue(H,"batchingColorTexture",et._colorsTexture,it));let Rn=lt.morphAttributes;if((Rn.position!==void 0||Rn.normal!==void 0||Rn.color!==void 0)&&L.update(et,lt,tn),(_i||Gt.receiveShadow!==et.receiveShadow)&&(Gt.receiveShadow=et.receiveShadow,me.setValue(H,"receiveShadow",et.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&V.environment!==null&&(Xe.envMapIntensity.value=V.environmentIntensity),Xe.dfgLUT!==void 0&&(Xe.dfgLUT.value=L0()),_i){if(me.setValue(H,"toneMappingExposure",v.toneMappingExposure),Gt.needsLights&&ju(Xe,Ni),It&&Z.fog===!0&&wt.refreshFogUniforms(Xe,It),wt.refreshMaterialUniforms(Xe,Z,K,q,_.state.transmissionRenderTarget[b.id]),Gt.needsLights&&Gt.numLightProbeGrids>0){let Ce=T,He=0;for(let Hn of _.state.lightProbeGridArray)Hn.texture!==null&&(Ce.textures[He]=Hn.texture,Ce.min[He]=Hn.boundingBox.min,Ce.max[He]=Hn.boundingBox.max,Ce.resolution[He]=Hn.resolution,Ce.intensity[He]=Hn.intensity,He++);for(let Hn in Ce)Ce[Hn].length=He;Xe.probesSH.value=Ce.textures,Xe.probesMin.value=Ce.min,Xe.probesMax.value=Ce.max,Xe.probesResolution.value=Ce.resolution,Xe.probesIntensity.value=Ce.intensity}Ps.upload(H,ic(Gt),Xe,it)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Ps.upload(H,ic(Gt),Xe,it),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&me.setValue(H,"center",et.center),me.setValue(H,"modelViewMatrix",et.modelViewMatrix),me.setValue(H,"normalMatrix",et.normalMatrix),me.setValue(H,"modelMatrix",et.matrixWorld),Z.uniformsGroups!==void 0){let Ce=Z.uniformsGroups;for(let He=0,Hn=Ce.length;He<Hn;He++){let oc=Ce[He];_t.update(oc,tn),_t.bind(oc,tn)}}return tn}function ju(b,V){b.ambientLightColor.needsUpdate=V,b.sunLights.needsUpdate=V,b.sunLightShadows.needsUpdate=V,b.directionalLights.needsUpdate=V,b.directionalLightShadows.needsUpdate=V,b.pointLights.needsUpdate=V,b.pointLightShadows.needsUpdate=V,b.spotLights.needsUpdate=V,b.spotLightShadows.needsUpdate=V,b.rectAreaLights.needsUpdate=V,b.hemisphereLights.needsUpdate=V}function $u(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(b,V,lt){let Z=Pt.get(b);Z.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),Pt.get(b.texture).__webglTexture=V,Pt.get(b.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:lt,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,V){let lt=Pt.get(b);lt.__webglFramebuffer=V,lt.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(b,V=0,lt=0){O=b,k=V,F=lt;let Z=null,et=!1,It=!1;if(b){let Dt=Pt.get(b);if(Dt.__useDefaultFramebuffer!==void 0){$.bindFramebuffer(H.FRAMEBUFFER,Dt.__webglFramebuffer),Q.copy(b.viewport),j.copy(b.scissor),Y=b.scissorTest,$.viewport(Q),$.scissor(j),$.setScissorTest(Y),N=-1;return}else if(Dt.__webglFramebuffer===void 0)it.setupRenderTarget(b);else if(Dt.__hasExternalTextures)it.rebindTextures(b,Pt.get(b.texture).__webglTexture,Pt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let qt=b.depthTexture;if(Dt.__boundDepthTexture!==qt){if(qt!==null&&Pt.has(qt)&&(b.width!==qt.image.width||b.height!==qt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");it.setupDepthRenderbuffer(b)}}let Lt=b.texture;(Lt.isData3DTexture||Lt.isDataArrayTexture||Lt.isCompressedArrayTexture)&&(It=!0);let Vt=Pt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Vt[V])?Z=Vt[V][lt]:Z=Vt[V],et=!0):b.samples>0&&it.useMultisampledRTT(b)===!1?Z=Pt.get(b).__webglMultisampledFramebuffer:Array.isArray(Vt)?Z=Vt[lt]:Z=Vt,Q.copy(b.viewport),j.copy(b.scissor),Y=b.scissorTest}else Q.copy(yt).multiplyScalar(K).round(),j.copy(Bt).multiplyScalar(K).round(),Y=nt;if(lt!==0&&(Z=B),$.bindFramebuffer(H.FRAMEBUFFER,Z)&&$.drawBuffers(b,Z),$.viewport(Q),$.scissor(j),$.setScissorTest(Y),et){let Dt=Pt.get(b.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+V,Dt.__webglTexture,lt)}else if(It){let Dt=V;for(let Lt=0;Lt<b.textures.length;Lt++){let Vt=Pt.get(b.textures[Lt]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Lt,Vt.__webglTexture,lt,Dt)}}else if(b!==null&&lt!==0){let Dt=Pt.get(b.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Dt.__webglTexture,lt)}N=-1};function rc(b){let V=Pt.get(b);return(V.__readFormat!==b.format||V.__readType!==b.type)&&(V.__readFormat=b.format,V.__readType=b.type,V.__formatReadable=fe.textureFormatReadable(b.format),V.__typeReadable=fe.textureTypeReadable(b.type)),V}this.readRenderTargetPixels=function(b,V,lt,Z,et,It,Ot,Dt=0){if(!(b&&b.isWebGLRenderTarget)){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=Pt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ot!==void 0&&(Lt=Lt[Ot]),Array.isArray(Lt)&&(Lt=Lt[0]),Lt){let Vt=$.getBoundFramebuffer(H.READ_FRAMEBUFFER);$.bindFramebuffer(H.READ_FRAMEBUFFER,Lt);try{let qt=b.textures[Dt],he=qt.format,zt=qt.type;b.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Dt);let ae=rc(qt);if(ae.__formatReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ae.__typeReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=b.width-Z&&lt>=0&&lt<=b.height-et&&H.readPixels(V,lt,Z,et,ft.convert(he),ft.convert(zt),It)}finally{$.bindFramebuffer(H.READ_FRAMEBUFFER,Vt)}}},this.readRenderTargetPixelsAsync=async function(b,V,lt,Z,et,It,Ot,Dt=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=Pt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ot!==void 0&&(Lt=Lt[Ot]),Array.isArray(Lt)&&(Lt=Lt[0]),Lt)if(V>=0&&V<=b.width-Z&&lt>=0&&lt<=b.height-et){let Vt=$.getBoundFramebuffer(H.READ_FRAMEBUFFER);$.bindFramebuffer(H.READ_FRAMEBUFFER,Lt);let qt=b.textures[Dt],he=qt.format,zt=qt.type;b.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Dt);let ae=rc(qt);if(ae.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ae.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ue=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,Ue),H.bufferData(H.PIXEL_PACK_BUFFER,It.byteLength,H.STREAM_READ),H.readPixels(V,lt,Z,et,ft.convert(he),ft.convert(zt),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),$.bindFramebuffer(H.READ_FRAMEBUFFER,Vt);let Se=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await Eh(H,Se,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,Ue),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,It),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(Ue),H.deleteSync(Se),It}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,V=null,lt=0){let Z=Math.pow(2,-lt),et=Math.floor(b.image.width*Z),It=Math.floor(b.image.height*Z),Ot=V!==null?V.x:0,Dt=V!==null?V.y:0;it.setTexture2D(b,0),$.activeTexture(H.TEXTURE0),H.copyTexSubImage2D(H.TEXTURE_2D,lt,0,0,Ot,Dt,et,It),$.unbindTexture()},this.copyTextureToTexture=function(b,V,lt=null,Z=null,et=0,It=0){let Ot,Dt,Lt,Vt,qt,he,zt,ae,Ue,Se=b.isCompressedTexture?b.mipmaps[It]:b.image;if(lt!==null)Ot=lt.max.x-lt.min.x,Dt=lt.max.y-lt.min.y,Lt=lt.isBox3?lt.max.z-lt.min.z:1,Vt=lt.min.x,qt=lt.min.y,he=lt.isBox3?lt.min.z:0;else{let me=Math.pow(2,-et);Ot=Math.floor(b.width*me),Dt=Math.floor(b.height*me),b.isDataArrayTexture?Lt=Se.depth:b.isData3DTexture?Lt=Math.floor(Se.depth*me):Lt=1,Vt=0,qt=0,he=0}Z!==null?(zt=Z.x,ae=Z.y,Ue=Z.z):(zt=0,ae=0,Ue=0);let Ee=ft.convert(V.format),$e=ft.convert(V.type),Gt;V.isData3DTexture?(it.setTexture3D(V,0),Gt=H.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(it.setTexture2DArray(V,0),Gt=H.TEXTURE_2D_ARRAY):(it.setTexture2D(V,0),Gt=H.TEXTURE_2D),$.activeTexture(H.TEXTURE0),$.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,V.flipY),$.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),$.pixelStorei(H.UNPACK_ALIGNMENT,V.unpackAlignment);let An=$.getParameter(H.UNPACK_ROW_LENGTH),Me=$.getParameter(H.UNPACK_IMAGE_HEIGHT),Li=$.getParameter(H.UNPACK_SKIP_PIXELS),tn=$.getParameter(H.UNPACK_SKIP_ROWS),to=$.getParameter(H.UNPACK_SKIP_IMAGES);$.pixelStorei(H.UNPACK_ROW_LENGTH,Se.width),$.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Se.height),$.pixelStorei(H.UNPACK_SKIP_PIXELS,Vt),$.pixelStorei(H.UNPACK_SKIP_ROWS,qt),$.pixelStorei(H.UNPACK_SKIP_IMAGES,he);let _i=b.isDataArrayTexture||b.isData3DTexture,Ni=V.isDataArrayTexture||V.isData3DTexture;if(b.isDepthTexture){let me=Pt.get(b),Xe=Pt.get(V),Rn=Pt.get(me.__renderTarget),Ce=Pt.get(Xe.__renderTarget);$.bindFramebuffer(H.READ_FRAMEBUFFER,Rn.__webglFramebuffer),$.bindFramebuffer(H.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let He=0;He<Lt;He++)_i&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Pt.get(b).__webglTexture,et,he+He),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Pt.get(V).__webglTexture,It,Ue+He)),H.blitFramebuffer(Vt,qt,Vt+Ot,qt+Dt,zt,ae,zt+Ot,ae+Dt,H.DEPTH_BUFFER_BIT,H.NEAREST);$.bindFramebuffer(H.READ_FRAMEBUFFER,null),$.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(et!==0||b.isRenderTargetTexture||Pt.has(b)){let me=Pt.get(b),Xe=Pt.get(V);$.bindFramebuffer(H.READ_FRAMEBUFFER,P),$.bindFramebuffer(H.DRAW_FRAMEBUFFER,D);for(let Rn=0;Rn<Lt;Rn++)_i?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,me.__webglTexture,et,he+Rn):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,me.__webglTexture,et),Ni?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Xe.__webglTexture,It,Ue+Rn):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Xe.__webglTexture,It),et!==0?H.blitFramebuffer(Vt,qt,Vt+Ot,qt+Dt,zt,ae,zt+Ot,ae+Dt,H.COLOR_BUFFER_BIT,H.NEAREST):Ni?H.copyTexSubImage3D(Gt,It,zt,ae,Ue+Rn,Vt,qt,Ot,Dt):H.copyTexSubImage2D(Gt,It,zt,ae,Vt,qt,Ot,Dt);$.bindFramebuffer(H.READ_FRAMEBUFFER,null),$.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Ni?b.isDataTexture||b.isData3DTexture?H.texSubImage3D(Gt,It,zt,ae,Ue,Ot,Dt,Lt,Ee,$e,Se.data):V.isCompressedArrayTexture?H.compressedTexSubImage3D(Gt,It,zt,ae,Ue,Se.width,Se.height,Lt,Ee,Se.data):H.texSubImage3D(Gt,It,zt,ae,Ue,Ot,Dt,Lt,Ee,$e,Se):b.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,It,zt,ae,Ot,Dt,Ee,$e,Se.data):b.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,It,zt,ae,Se.width,Se.height,Ee,Se.data):H.texSubImage2D(H.TEXTURE_2D,It,zt,ae,Ot,Dt,Ee,$e,Se);$.pixelStorei(H.UNPACK_ROW_LENGTH,An),$.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Me),$.pixelStorei(H.UNPACK_SKIP_PIXELS,Li),$.pixelStorei(H.UNPACK_SKIP_ROWS,tn),$.pixelStorei(H.UNPACK_SKIP_IMAGES,to),It===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&H.generateMipmap(Gt),$.unbindTexture()},this.initRenderTarget=function(b){Pt.get(b).__webglFramebuffer===void 0&&it.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?it.setTextureCube(b,0):b.isData3DTexture?it.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?it.setTexture2DArray(b,0):it.setTexture2D(b,0),$.unbindTexture()},this.resetState=function(){k=0,F=0,O=null,$.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ae._getUnpackColorSpace()}};var Ns={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var yn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},N0=new ui(-1,1,1,-1,0,1),Gl=class extends Ie{constructor(){super(),this.setAttribute("position",new ge([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ge([0,2,0,0,2,0],2))}},Q0=new Gl,Ri=class{constructor(t){this._mesh=new ue(Q0,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,N0)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var rA=class extends yn{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof pe?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=mi.clone(t.uniforms),this.material=new pe({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Ri(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var kr=class extends yn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},oA=class extends yn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var aA=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new Ht);this._width=n.width,this._height=n.height,e=new Ne(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ye}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new rA(Ns),this.copyPass.material.blending=fi,this.timer=new Mr}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),A=this.renderer.state.buffers.stencil;A.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),A.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}kr!==void 0&&(o instanceof kr?n=!0:o instanceof oA&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new Ht);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var AA=class extends yn{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new St}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var au={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new St(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Qs=class i extends yn{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new Ht(t.x,t.y):new Ht(256,256),this.clearColor=new St(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Ne(r,o,{type:Ye,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){let u=new Ne(r,o,{type:Ye,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+c,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let h=new Ne(r,o,{type:Ye,depthBuffer:!1});h.texture.name="UnrealBloomPass.v"+c,h.texture.generateMipmaps=!1,this.renderTargetsVertical.push(h),r=Math.round(r/2),o=Math.round(o/2)}let a=au;this.highPassUniforms=mi.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new pe({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let A=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(A[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new Ht(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new J(1,1,1),new J(1,1,1),new J(1,1,1),new J(1,1,1),new J(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=mi.clone(Ns.uniforms),this.blendMaterial=new pe({uniforms:this.copyUniforms,vertexShader:Ns.vertexShader,fragmentShader:Ns.fragmentShader,premultipliedAlpha:!0,blending:We,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new St,this._oldClearAlpha=1,this._basic=new rn,this._fsQuad=new Ri(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Ht(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let A=0;A<this.nMips;A++)this._fsQuad.material=this.separableBlurMaterials[A],this.separableBlurMaterials[A].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[A].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[A]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[A].uniforms.colorTexture.value=this.renderTargetsHorizontal[A].texture,this.separableBlurMaterials[A].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[A]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[A];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let s=[],r=[];for(let o=1;o<t;o+=2){let a=e[o],A=o+1<t?e[o+1]:0,l=a+A;s.push((o*a+(o+1)*A)/l),r.push(l)}return new pe({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Ht(.5,.5)},direction:{value:new Ht(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new pe({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Qs.BlurDirectionX=new Ht(1,0);Qs.BlurDirectionY=new Ht(0,1);var Hr={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var lA=class extends yn{constructor(){super(),this.isOutputPass=!0,this.uniforms=mi.clone(Hr.uniforms),this.material=new Bs({name:Hr.name,uniforms:this.uniforms,vertexShader:Hr.vertexShader,fragmentShader:Hr.fragmentShader}),this._fsQuad=new Ri(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Ae.getTransfer(this._outputColorSpace)===xe&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===_r?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===vr?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===yr?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Er?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Cr?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Br?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Sr&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var cA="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pKCAEBQSAkJCWAhIAQWhKCQEhISCEBQSCkJSSAhISQWhqCQEhISCEJACCkJRSAgICQUhICQUhISiEJASAkJRSQgICQUhICQUhICSEBCSCkJBSSgICQUhICUUhKCSEJASCkJASSgIAQUhICQVhICyUBASCkJBSSgIAWWhICQVhICSUBASikJASSgIAWWhICUUhICSUBACCkJASCgIASWhICUUhIKSUBACikJBSioIASWhIAQUhICSUBACCkJBSioIASWhIAQUhICSUBACSkJBCCoIASWhKAQUhYKSVBAASkJBCSgIASWhKAAUhIISVBAASlJRASgIASWhIAAUhKISVBAASkJRACgIBQWoIAAUpKICUBACCkJBACgIRQWoIAAUpKICUBAACkBBACgIRQWoIAAUpIICUBCIClBBACgIRQWgIAAUoIIAUBCIClBBAChIBQWgIBAVgIIAUBCKClBBAChABQWgIBAVgIIAUBCKCkBBICpABQGgIBQVoIIAUAAKCkBBICpABQGgIBQVoIJAVIAKCkBBKCpABQGoABQVgIJAVICKAkBRKCoARYGoABQUgIJAVIAKAlABKCoABYGoABUEgIJQVIAKAlEBKCgABYGoABUUgAJQVAAKAlEBKCgABaGoABUVogJQVAAKAlERKCoABaCoABUUogJQUAAKAlERKioABaCoABUUogJQVAAKQFEBKigEBaCgCBQUogJQVAAKQFEBKihEBeCgCBQQoiJUVACKSEERKihEBaCoCBQQoiJUUAiKSEERKiAERaCoCBSQgiJUUAwKSEERKCAERaCoGBSQgiJUQAwKwFERKCAERaigGBSQgiJQQAgKQEExKCAEBaiAGBSQoyJQQAgKQFExKCAFBaiAGBSQgiJQQAwKQEExKCAFRaCAGBSRgmJQQAwKQAExKCAFRaiAGBSAg2JQQAoKUAExKCAFRaCAEBSAgmJUQAqKUAExKCAFRaiAEBSAAmJUQAqKUAEhKAAFxaiAFBSBA2JUQAqKQAEhKAAFhKiAFBSAAmJUAIqKQAEhKgBFhKCAFBWBA0JQAAoKQQEpKAAFxKCAFBSAAkJQAIoIQQEpKAAHxKAAFBSAAlJQAAoIQQEpKAAFxKAAFBWCAlJQAAoIQQEoKAAFxKAAFBSCAlJQAAoIQQEoKAAFpKAAFBCCAlBQAAoIQQEoKABFpKAAFBCCAlBQAAoIQQEoIARFoKAAFBCCIlBQAApIQQEoIARFoKAIFBCCAlBQAIpAQQEoIARFoKAIFJGCAlBACIpCQQEoIAQFoKAAFIGCAlBACIpCQREoIgUFoKAAFIWCAlBACApAQQEoAgUFoIgQFIWCIlBECApAQQEoAgUFoIgQFIGCIlBECgpAEQEoCgUFoIgQFICCIlAUCgpAEQE4CgVFoIgUFICiIlAUCgpAEQEoAgVFompWVtp62tv/+////////////a29PaUnInAEiopAUSkoAkVEoCgUFIEiAlAEiohAUSgoAkUEoAgUFIGiElAEioxAUSgoAkUEoAgUEYGiEFAEighAUSgoAkUEoAgUEYGiEFAEighAESgiAkUloAgUEYGiUEAEighAESgiAkUhoAgUEYEiUEQEigpAESgiAkWhiAgUEYEiUEQEikJAESgiAkWhiAgUEYAiUEQEikJQESgiAkWgiAgUBaAiUEQEjkIRESgiQkWgiAgUBaAiUEQEjkARESgKQkWgiAgUhaAiUESEikARESgKQEWgiAgUgSIiUBSEikARESgKQEWgiAgVgSIiUBSEikARESgKRUWgCAgVgSIiUBSEikARECoCRUSgKAgVgSIgUBSAikARECoCRUSgKAgVgSIgUASKiEARECoCRUCgKAgVgSIgVASKiEARECoCRUCgCBwRgSIgVASKgEARECICRUCgCBQRgSIgVASKgEARECICRUCoCBQBgSIgVASKgEAROCICRUCoCBQBgSIgRASKgEARKCICRUCoCBQBgSJgRASKgFARKAICRUCICBQBgSJgRASKgFARKAICRcCICBQBgSJQBASKgBARKAICRcCICBQBoSJQBASKgBARKAICRYAICBQBISJQBASKgBERKAICRaAICBQBISJQBASKgBEQKAJCRKAICBQBIyJQBASKABEQKAJCRKAICBQBIyBQBASIABEQKAJCRKAICBQBIiBQAISIQBEQKABGQKAICBABIiBQAISIQBEQKABEQKAACBCBIiBQAISAQAEQIABEQKAACBGBAiBAAIiAQAEQIABEQKAACAGBAiBAAAiAAAEQIgIEQIAAEAEBAiBAAAiAAAEQAgAEQAAAEAABAiAAAAiAAAEgAAAEQAAAEAgBAiAAAAiAAAEgAAAEQAAAEAABAmAAAAiAAAEgAAIEQAAAEAABAkAAAAiAAAAgAAIEwAAAEAABAkAAAAiAAAAgEAIEgAAAEAgBAEAABAgAAAAgEAIEgAAAEAABAEAAAAgAAQAgEAAAgAAAAAAAAEAgAAAAAQAgAAAAgAAAAAAAAEAgAAAAAQAgAAAAgAAAAAACAEAAAAAAAQAAAAAAgEAAAAACAEAAAAAAAQAAAAQAgAAAAAACAQAABAAAAQAAAAQAAAAIAAACAQAACAAAAQAAAAQCAAAIAAACAAAACAAAAQAAAAQCAAAAAAACAAAACAQAAAAAAAQAAAAACAACAAAACAAAAAAAAAQAAAAQCAAAAAAACAAAACAQAAQAAAAQAAAAAAAACAAAACAQAAAAAAAQAAAAQCAAAAAAACAAAAAAAAAQAAAAQAAAAAAAACAAAAAAAAAQAAAAQAAAAAAAACAAAACAAAAQAAAAQAAAAAAAACAAAACAAAAAAAAAQAAAAAABACAAAACAAAAAAAAAQAAAAAABAAAAAACAAAAAAAAAAAAAAAABAAAAAACAAAAAAAIAAAAAAAABAAAAAAAAAAAAAAIAAAAACAABAAAAAAAAAAAAAAIAAAAAAAAAAAAAAAAAAAAAAAIAAAAAAAABAAAAAAAAAAAAAAIAAAAAAAAAAAAABAAAAAAAAAIAAAAAAAABAAAABAAAAAAAAAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA";var Os=matchMedia("(prefers-reduced-motion:reduce)"),gt=(i,t,e)=>new J(i,t,e),st=(i=1,t=0)=>t+Math.random()*(i-t),ce=(i,t,e)=>Math.max(t,Math.min(e,i)),ye=(i,t)=>1-Math.exp(-i*t),Gs=i=>Uint8Array.from(atob(i),t=>t.charCodeAt(0)),Wt=new St("#2f62ff"),Zt=new St("#ffffff"),O0="attribute float size; attribute vec3 tint; attribute float a; uniform float u; varying vec4 c; void main(){ c = vec4(tint, a); vec4 p = modelViewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * p; gl_PointSize = a > 0. ? max(size * u, 1.2) : 0.; }",G0=`varying vec4 c; void main(){ float d = length(gl_PointCoord - .5) * 2.; float g = smoothstep(1., .55, d); gl_FragColor = vec4(c.rgb, c.a * g); if (g < .01) discard;
#include <colorspace_fragment>
}`,zr=(i=O0,t={},e=G0)=>new pe({vertexShader:i,fragmentShader:e,uniforms:{u:{value:1},...t},transparent:!0,depthWrite:!1,blending:We}),Te=class{constructor(t,e=zr()){let n=this.g=new Ie,s=(r,o)=>{let a=new Fe(new Float32Array(t*o),o);return a.setUsage(ml),n.setAttribute(r,a),a};this.p=s("position",3),this.s=s("size",1),this.c=s("tint",3),this.a=s("a",1),this.n=t,this.i=0,this.o=new cr(n,e),this.o.frustumCulled=!1}put(t,e,n,s,r,o){let a=this.i;a>=this.n||(this.i++,this.p.setXYZ(a,t,e,n),this.s.setX(a,s),this.c.setXYZ(a,r.r,r.g,r.b),this.a.setX(a,o))}done(){let t=this.i;if(!(!t&&!this.was)){this.was=t,this.g.setDrawRange(0,t),this.i=0;for(let e of[this.p,this.s,this.c,this.a])e.clearUpdateRanges(),e.addUpdateRange(0,t*e.itemSize),e.needsUpdate=!0}}},Oe=class{constructor(t){let e=this.g=new Ie;this.p=new Fe(new Float32Array(t*6),3),this.c=new Fe(new Float32Array(t*6),3),e.setAttribute("position",this.p),e.setAttribute("color",this.c),this.n=t*2,this.i=0,this.o=new lr(e,new Cs({vertexColors:!0,transparent:!0,depthWrite:!1,blending:We})),this.o.frustumCulled=!1}put(t,e,n,s,r){this.i>=this.n||(this.p.setXYZ(this.i,t,e,n),this.c.setXYZ(this.i++,s.r*r,s.g*r,s.b*r))}done(){let t=this.i;if(!(!t&&!this.was)){this.was=t,this.g.setDrawRange(0,t),this.i=0;for(let e of[this.p,this.c])e.clearUpdateRanges(),e.addUpdateRange(0,t*3),e.needsUpdate=!0}}},Ge=(i=40)=>({scene:new Kn,cam:new sn(i,1,.05,9e3),mats:[],labels:[],bloom:[.55,.5,.1],buttons:[],poke(){},drag(){},down(){},up(){}}),gn=(i,t,e,n=.2,s=.1,r=.4)=>{let o=n,a=!1;return i.down=()=>{a=!0},i.up=()=>{a=!1},i.drag=(A,l)=>{r-=A*2,o=ce(o+l,-.6,1.3)},A=>{a||(r+=A*s);let l=t*(i.far||1);i.cam.position.set(Math.sin(r)*Math.cos(o)*l,e+Math.sin(o)*l,Math.cos(r)*Math.cos(o)*l),i.cam.lookAt(0,e,0)}},Hl=i=>{let t=new je("#fff",2.1),e=new je("#3b6bff",4);t.position.set(2,4,3),e.position.set(-3,1,-3),i.scene.add(t,e,new xr("#8ea6ff","#10131f",.9))},xn=i=>{i.view=(t,e)=>{i.far=Math.max(1,1.05/(t/e))}},gi=(i,t)=>{let e=new St(t),n=i.attributes.position.count,s=new Float32Array(n*3);for(let r=0;r<n;r++)s.set([e.r,e.g,e.b],r*3);return i.setAttribute("color",new Fe(s,3)),i},kl=new WeakMap,ss=i=>{if(kl.has(i))return kl.get(i);let t=new Kn,e=(r,o,a,A,l,c,u,h)=>{let p=new ue(new Qe(a,A,l),new rn({color:new St(r).multiplyScalar(o)}));p.position.set(c,u,h),t.add(p)};t.add(new ue(new _n(20,24,16),new rn({color:"#070a18",side:Ve}))),e("#ffffff",3.2,7,.2,2.4,0,8,1),e("#3f6dff",5,.3,6,9,-9,3,-2),e("#3f6dff",3.4,.3,5,9,9,3,-3),e("#cfdcff",1.5,8,1.4,.2,0,3,10),e("#1b3cff",.7,16,.2,16,0,-7,0);let n=new Us(i),s=n.fromScene(t,.03).texture;return n.dispose(),kl.set(i,s),s};var Au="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",lu=["\uC11C\uC6B8\uC5ED","\uC7A0\uC2E4","\uD64D\uB300\uC785\uAD6C","\uACE0\uC18D\uD130\uBBF8\uB110","\uAC15\uB0A8","\uC0AC\uB2F9","\uC120\uB989","\uC2E0\uB9BC","\uC885\uB85C3\uAC00","\uC2E0\uB3C4\uB9BC","\uAD6C\uB85C\uB514\uC9C0\uD138\uB2E8\uC9C0","\uAC74\uB300\uC785\uAD6C","\uAC00\uC0B0\uB514\uC9C0\uD138\uB2E8\uC9C0","\uC5EC\uC758\uB3C4","\uC218\uC6D0","\uC0BC\uC131","\uC2DC\uCCAD","\uC131\uC218","\uC744\uC9C0\uB85C\uC785\uAD6C","\uC11C\uC6B8\uB300\uC785\uAD6C","\uD569\uC815","\uC6A9\uC0B0","\uAD50\uB300","\uC5ED\uC0BC","\uC601\uB4F1\uD3EC","\uCCAD\uB7C9\uB9AC","\uB178\uC6D0","\uC2E0\uCD0C","\uD61C\uD654","\uB3D9\uB300\uBB38\uC5ED\uC0AC\uBB38\uD654\uACF5\uC6D0","\uACF5\uB355","\uCC9C\uD638","\uC655\uC2ED\uB9AC","\uB2F9\uC0B0","\uC5F0\uC2E0\uB0B4","\uBA85\uB3D9","\uC885\uAC01","\uCD1D\uC2E0\uB300\uC785\uAD6C","\uC218\uC11C","\uB178\uB7C9\uC9C4","\uC744\uC9C0\uB85C3\uAC00","\uC218\uC720","\uC591\uC7AC","\uB300\uB9BC","\uB3D9\uB300\uBB38","\uBD80\uCC9C","\uAD11\uD654\uBB38","\uCDA9\uBB34\uB85C","\uAE40\uD3EC\uACF5\uD56D","\uC2E0\uB17C\uD604","\uBD80\uD3C9","\uACBD\uBCF5\uAD81","\uC555\uAD6C\uC815","\uB0A8\uBD80\uD130\uBBF8\uB110","\uC548\uAD6D","\uB514\uC9C0\uD138\uBBF8\uB514\uC5B4\uC2DC\uD2F0","\uC30D\uBB38","\uBC94\uACC4","\uAC15\uBCC0","\uD68C\uAE30","\uD68C\uD604","\uD654\uACE1","\uB099\uC131\uB300","\uAE08\uC815","\uAE4C\uCE58\uC0B0","\uCC3D\uB3D9","\uC131\uC2E0\uC5EC\uB300\uC785\uAD6C","\uAD70\uC790","\uC5ED\uACE1","\uBBF8\uC544\uC0AC\uAC70\uB9AC","\uBAA8\uB780","\uC2E0\uC0AC","\uC601\uB4F1\uD3EC\uAD6C\uCCAD","\uC2E0\uB300\uBC29","\uB9C8\uACE1\uB098\uB8E8","\uC1A1\uB0B4","\uC548\uC591","\uAD6C\uC758","\uB69D\uC12C","\uC778\uB355\uC6D0","\uC57C\uD0D1","\uBD09\uCC9C","\uC7A0\uC2E4\uC0C8\uB0B4","\uC885\uD569\uC6B4\uB3D9\uC7A5","\uC0C1\uBD09","\uC885\uB85C5\uAC00","\uAC15\uB0A8\uAD6C\uCCAD","\uC2E0\uB2F9","\uC11C\uD604","\uAC1C\uBD09","\uBD09\uC740\uC0AC","\uBC1C\uC0B0","\uAE38\uC74C","\uBD88\uAD11","\uAD6C\uD30C\uBC1C","\uBB38\uB798","\uAC00\uC591","\uAD11\uBA85\uC0AC\uAC70\uB9AC","\uB3D9\uBB18\uC55E","\uC11C\uCD08","\uC624\uBAA9\uAD50","\uC2E0\uC124\uB3D9","\uCCA0\uC0B0","\uC744\uC9C0\uB85C4\uAC00","\uD559\uB3D9","\uC2E0\uC6A9\uC0B0","\uC11D\uACC4","\uBB38\uC815","\uC758\uC815\uBD80","\uC0C1\uACC4","\uC911\uC559","\uC0BC\uC1A1","\uC8FC\uC548","\uC5B4\uB9B0\uC774\uB300\uACF5\uC6D0","\uC7A5\uD55C\uD3C9","\uC11C\uB300\uBB38","\uD64D\uC81C","\uC555\uAD6C\uC815\uB85C\uB370\uC624","\uC11D\uCD0C","\uAC15\uB3D9","\uD558\uACC4","\uBBF8\uC0AC","\uB3C4\uBD09\uC0B0","\uC774\uB300","\uC751\uC554","\uD0DC\uB989\uC785\uAD6C","\uC62C\uB9BC\uD53D\uACF5\uC6D0","\uC5FC\uCC3D","\uAD6C\uB85C","\uB17C\uD604","\uBC29\uBC30","\uCCAD\uB2F4","\uC815\uC790","\uC81C\uAE30\uB3D9","\uC7A5\uC9C0","\uAC00\uB77D\uC2DC\uC7A5","\uD3C9\uCD0C","\uB9DD\uC6D0","\uC57D\uC218","\uBCD1\uC810","\uC628\uC218","\uC0B0\uBCF8","\uBAA9\uB3D9","\uBBF8\uC544","\uAD6D\uD68C\uC758\uC0AC\uB2F9","\uC544\uCC28\uC0B0","\uC0AC\uAC00\uC815","\uC554\uC0AC","\uC131\uADE0\uAD00\uB300","\uC120\uC815\uB989","\uD55C\uC131\uB300\uC785\uAD6C","\uC219\uB300\uC785\uAD6C","\uB3C5\uC0B0","\uC0C1\uB85D\uC218","\uB2F5\uC2ED\uB9AC","\uC5EC\uC758\uB098\uB8E8","\uB3D9\uC554","\uC778\uCC9C\uACF5\uD56D1\uD130\uBBF8\uB110","\uBA74\uBAA9","\uC22D\uC2E4\uB300\uC785\uAD6C","\uD55C\uD2F0","\uB179\uBC88","\uBBF8\uAE08","\uC2E0\uB300\uBC29\uC0BC\uAC70\uB9AC","\uC0BC\uAC01\uC9C0","\uC6B0\uC7A5\uC0B0","\uC548\uC554","\uC911\uACC4","\uB9C8\uD3EC\uAD6C\uCCAD","\uC774\uCD0C","\uB9DD\uD3EC","\uC0C1\uC77C\uB3D9","\uC0C1\uC655\uC2ED\uB9AC","\uC7A0\uC2E4\uB098\uB8E8","\uB0A8\uAD6C\uB85C","\uC8FD\uC804","\uB3D9\uC778\uCC9C","\uCDA9\uC815\uB85C","\uB0B4\uBC29","\uC218\uC6D0\uC2DC\uCCAD","\uB9C8\uD3EC","\uB0A8\uD55C\uC0B0\uC131\uC785\uAD6C","\uD68C\uB8E1","\uC11C\uC6B8\uC232","\uC2E0\uAE38","\uB3C4\uACE1","\uB9C8\uB4E4","\uB300\uBC29","\uC2E0\uC815","\uD0DC\uD3C9","\uD55C\uC591\uB300","\uACF5\uB989","\uACC4\uC591","\uC774\uD0DC\uC6D0","\uC218\uB77D\uC0B0","\uC0C1\uB3C4","\uC0C8\uC808","\uB3D9\uB300\uC785\uAD6C","\uC218\uB0B4","\uC790\uC591","\uC548\uC0B0","\uB454\uCD0C\uB3D9","\uB9C8\uACE1","\uC815\uBD80\uACFC\uCC9C\uCCAD\uC0AC","\uB300\uCE58","\uC6D4\uACE1","\uB2E8\uB300\uC624\uAC70\uB9AC","\uD654\uC11C","\uB4F1\uCD0C","\uAD11\uB098\uB8E8","\uD654\uB791\uB300","\uC911\uC559\uBCF4\uD6C8\uBCD1\uC6D0","\uC6D0\uB2F9","\uC601\uB4F1\uD3EC\uC2DC\uC7A5","\uB9E4\uBD09","\uAC00\uCC9C\uB300","\uB300\uD654","\uC624\uB958\uB3D9","\uBCF4\uB77C\uB9E4","\uC2E0\uD48D","\uCC9C\uC655","\uC6D0\uD765","\uB0A8\uC131","\uC911\uD654","\uC544\uD604","\uC0C1\uC218","\uC678\uB300\uC55E","\uB3CC\uACF6\uC774","\uC77C\uC0B0","\uAE08\uCC9C\uAD6C\uCCAD","\uC81C\uBB3C\uD3EC","\uD6A8\uCC3D\uACF5\uC6D0\uC55E","\uC815\uC655","\uBA39\uACE8","\uAE30\uD765","\uC911\uACE1","\uD55C\uAC15\uC9C4","\uC624\uB9AC","\uC77C\uC6D0","\uD55C\uB300\uC55E","\uACE0\uB355","\uB300\uCCAD","\uC5B8\uC8FC","\uAC15\uB3D9\uAD6C\uCCAD","\uC11C\uC6B8\uB300\uBCA4\uCC98\uD0C0\uC6B4","\uB300\uACE1","\uBCF4\uBB38","\uBC29\uD559","\uBC31\uC11D","\uC2E0\uC815\uB124\uAC70\uB9AC","\uC6B4\uC11C","\uD751\uC11D","\uAC70\uC5EC","\uC591\uCC9C\uD5A5\uAD50","\uAD7D\uC740\uB2E4\uB9AC","\uC624\uAE08","\uBD88\uC554\uC0B0","\uB300\uD765","\uAD6C\uC77C","\uC8FC\uC5FD","\uBCF5\uC815","\uB3C4\uB18D","\uACE0\uB824\uB300","\uC99D\uC0B0","\uC1A1\uD30C","\uAD11\uD765\uCC3D","\uC601\uD1B5","\uACE0\uC794","\uC911\uB3D9","\uC625\uC218","\uB0A8\uC601","\uAD11\uC6B4\uB300","\uB9DD\uC6D4\uC0AC","\uC7A5\uC2B9\uBC30\uAE30","\uAE38\uB3D9","\uC758\uC655","\uD558\uB0A8\uC2DC\uCCAD","\uC0DB\uAC15","\uC815\uBC1C\uC0B0","\uBD80\uAC1C","\uC624\uC774\uB3C4","\uC120\uC720\uB3C4","\uBD09\uD654\uC0B0","\uBA85\uD559","\uBA85\uC77C","\uB3C5\uB9BD\uBB38","\uC11D\uC218","\uAD6C\uC0B0","\uC2E0\uC774\uBB38","\uAD6C\uB9AC","\uC0BC\uC804","\uC57C\uB2F9","\uC778\uCC9C\uACF5\uD56D2\uD130\uBBF8\uB110","\uC778\uD558\uB300","\uAE08\uD638","\uACBD\uAE30\uAD11\uC8FC","\uB300\uACF5\uC6D0","\uC591\uC8FC","\uB9DD\uC6B0","\uD589\uB2F9","\uBCF4\uB77C\uB9E4\uBCD1\uC6D0","\uBABD\uCD0C\uD1A0\uC131","\uB9C8\uB450","\uC18C\uC0AC","\uD0C4\uD604","\uD589\uC2E0","\uC120\uBC14\uC704","\uC9C0\uCD95","\uC6D4\uACC4","\uC591\uD3C9","\uB0A8\uC704\uB840","\uBC29\uC774","\uAD00\uC545","\uCCAD\uAD6C","\uC99D\uBBF8","\uCCAD\uB77C\uAD6D\uC81C\uB3C4\uC2DC","\uB9C8\uCC9C","\uBC31\uC6B4","\uBC31\uB9C8","\uC11D\uCD0C\uACE0\uBD84","\uC0BC\uC131\uC911\uC559","\uACBD\uCC30\uBCD1\uC6D0","\uBC29\uD654","\uC774\uB9E4","\uAD6C\uC131","\uD558\uB0A8\uAC80\uB2E8\uC0B0","\uC6B4\uC815","\uC9C0\uD589","\uC591\uCC9C\uAD6C\uCCAD","\uC2E0\uBC29\uD654","\uC0C1\uC6D4\uACE1","\uB355\uC815","\uAE08\uCD0C","\uBD81\uD55C\uC0B0\uBCF4\uAD6D\uBB38","\uC6D4\uB4DC\uCEF5\uACBD\uAE30\uC7A5","\uD3C9\uB0B4\uD638\uD3C9","\uBC18\uD3EC","\uAC00\uB2A5","\uAD70\uD3EC","\uAC1C\uB871","\uC554\uC0AC\uC5ED\uC0AC\uACF5\uC6D0","\uB2F9\uC815","\uD48D\uC0B0","\uC778\uCC9C","\uC1A1\uC815","\uC560\uC624\uAC1C","\uB355\uACC4","\uACFC\uCC9C","\uC2E0\uAE08\uD638","\uC0B0\uC131","\uAC15\uC77C","\uAC80\uC554","\uACBD\uB9C8\uACF5\uC6D0","\uC18C\uB798\uD3EC\uAD6C","\uAC00\uC88C","\uC194\uC0D8","\uB3C4\uBD09","\uC1A1\uD30C\uB098\uB8E8","\uB9C8\uC7A5","\uBB38\uC0B0","\uAC1C\uD654\uC0B0","\uC911\uB791","\uB300\uBAA8\uC0B0\uC785\uAD6C","\uB179\uC0AC\uD3C9","\uC6A9\uB9C8\uC0B0","\uAC04\uC11D","\uD310\uAD50","\uB178\uB4E4","\uC218\uC9C4","\uB355\uC18C","\uC778\uCC9C\uB17C\uD604","\uB9E4\uD0C4\uAD8C\uC120","\uACE0\uC0C9","\uC0AC\uB9AC","\uC7A0\uC6D0","\uC2E0\uD765","\uB9E4\uAD50","\uC0C1\uAC08","\uCD08\uC9C0","\uB300\uC57C\uBBF8","\uC6D0\uC885","\uAE08\uB989","\uC815\uB989","\uB2F9\uACE1","\uC2E0\uBC18\uD3EC","\uC5F0\uC218","\uC624\uBAA9\uCC9C","\uB2A5\uACE1","\uC601\uC885","\uCCAD\uBA85","\uC6D0\uC778\uC7AC","\uD558\uB0A8\uD48D\uC0B0","\uBC18\uC6D4","\uB179\uC591","\uC2E0\uAC08","\uC2E0\uBAA9\uB3D9","\uB9C8\uC11D","\uB3D9\uC791","\uC22D\uC758","\uB179\uCC9C","\uC624\uC0B0\uB300","\uAC00\uC624\uB9AC","\uAC1C\uD3EC\uB3D9","\uB454\uCD0C\uC624\uB95C","\uB3C4\uD654","\uC218\uB9AC\uC0B0","\uBB34\uC545\uC7AC","\uC0AC\uD3C9","4.19\uBBFC\uC8FC\uBB18\uC9C0","\uAD11\uBA85","\uD654\uACC4","\uAD00\uC545\uC0B0","\uD638\uAD6C\uD3EC","\uC5ED\uCD0C","\uC591\uD3C9","\uCD08\uC6D4","\uBD81\uD55C\uC0B0\uC6B0\uC774","\uC138\uB958","\uCC3D\uC2E0","\uB3C4\uC6D0","\uC11C\uC6D0","\uAD6C\uB8E1","\uD1F4\uACC4\uC6D0","\uC138\uB9C8","\uD55C\uB0A8","\uD55C\uC131\uBC31\uC81C","\uD55C\uAD6D\uD56D\uACF5\uB300","\uBCF4\uB77C\uB9E4\uACF5\uC6D0","\uC591\uC6D0","\uAC15\uB9E4","\uC11C\uC6B8\uC9C0\uBC29\uBCD1\uBB34\uCCAD","\uB3D9\uB450\uCC9C\uC911\uC559","\uC6D4\uACF6","\uC6A9\uB2F5","\uC218\uC0C9","\uC774\uCC9C","\uACF5\uD56D\uC2DC\uC7A5","\uC2E0\uB0B4","\uC7A5\uC554","\uBD80\uCC9C\uC885\uD569\uC6B4\uB3D9\uC7A5","\uB3C5\uBC14\uC704","\uC194\uBC2D\uACF5\uC6D0","\uAC08\uB9E4","\uC0BC\uC591\uC0AC\uAC70\uB9AC","\uC1A1\uB3C4","\uBCC4\uB0B4","\uAC1C\uD654","\uBD80\uBC1C","\uB3C4\uC2EC","\uC6A9\uB450","\uC11C\uBE59\uACE0","\uBCF4\uC815","\uC0BC\uC591","\uACE4\uC9C0\uC554","\uC0BC\uB3D9","\uC11C\uAC15\uB300","\uCCAD\uD3C9","\uD559\uC5EC\uC6B8","\uC591\uC218","\uC2E0\uAE38\uC628\uCC9C","\uC18C\uC694\uC0B0","\uB3D9\uB450\uCC9C","\uC0AC\uB989","\uBC84\uD2F0\uACE0\uAC1C","\uC751\uBD09","\uC2E0\uD3EC","\uC6D4\uB871","\uB0A8\uB3D9\uC778\uB354\uC2A4\uD30C\uD06C","\uAD6C\uBC18\uD3EC","\uACF5\uD56D\uD654\uBB3C\uCCAD\uC0AC","\uAE08\uACE1","\uCC9C\uB9C8\uC0B0","\uBCF4\uC0B0","\uC2E0\uB454\uB3C4\uC608\uCD0C","\uC5B4\uCC9C","\uB300\uC131\uB9AC","\uC2E0\uB2F5","\uC11C\uB3D9\uD0C4","\uB0A8\uD0DC\uB839","\uD30C\uC8FC","\uB3C4\uB9BC\uCC9C","\uC131\uB0A8","\uC6B4\uAE38\uC0B0","\uD314\uB2F9","\uAD6D\uC218","\uACE1\uC0B0","\uC544\uC2E0","\uC57C\uBAA9","\uC0C1\uCC9C","\uC624\uBE48","\uC2E0\uC6D0","\uB2EC\uC6D4","\uC784\uC9C4\uAC15","\uAE4C\uCE58\uC6B8"],ks=[["1",460,461],["1",461,472],["1",472,431],["1",431,327],["1",327,331],["1",331,346],["1",346,297],["1",297,393],["1",393,337],["1",337,108],["1",108,182],["1",182,272],["1",272,122],["1",122,356],["1",356,247],["1",247,65],["1",65,399],["1",399,308],["1",308,271],["1",271,106],["1",106,288],["1",288,226],["1",226,59],["1",59,25],["1",25,133],["1",133,101],["1",101,98],["1",98,44],["1",44,85],["1",85,8],["1",8,36],["1",36,16],["1",16,0],["1",0,270],["1",270,21],["1",21,39],["1",39,187],["1",187,184],["1",184,24],["1",24,9],["1",9,128],["1",128,258],["1",258,89],["1",89,217],["1",217,140],["1",140,68],["1",68,303],["1",303,45],["1",45,268],["1",268,75],["1",75,279],["1",279,50],["1",50,317],["1",317,156],["1",156,365],["1",365,112],["1",112,404],["1",404,230],["1",230,419],["1",419,176],["1",176,343],["1",128,12],["1",12,152],["1",152,229],["1",229,286],["1",286,312],["1",312,76],["1",76,283],["1",283,63],["1",63,338],["1",338,341],["1",341,275],["1",275,148],["1",148,207],["1",207,14],["1",14,417],["1",417,139],["1",139,423],["1",423,400],["2",16,18],["2",18,40],["2",40,103],["2",103,29],["2",29,87],["2",87,172],["2",172,32],["2",32,190],["2",190,78],["2",78,17],["2",17,11],["2",11,77],["2",77,58],["2",58,173],["2",173,1],["2",1,82],["2",82,83],["2",83,15],["2",15,6],["2",6,23],["2",23,4],["2",4,22],["2",22,99],["2",99,130],["2",130,5],["2",5,62],["2",62,19],["2",19,81],["2",81,7],["2",7,73],["2",73,10],["2",10,43],["2",43,9],["2",9,95],["2",95,72],["2",72,33],["2",33,20],["2",20,2],["2",2,27],["2",27,123],["2",123,224],["2",224,177],["2",177,16],["2",17,433],["2",433,476],["2",476,449],["2",449,101],["2",9,480],["2",480,328],["2",328,249],["2",249,64],["3",216,259],["3",259,278],["3",278,302],["3",302,248],["3",248,245],["3",245,212],["3",212,221],["3",221,111],["3",111,307],["3",307,94],["3",94,34],["3",34,93],["3",93,161],["3",161,116],["3",116,406],["3",406,285],["3",285,51],["3",51,54],["3",54,8],["3",8,40],["3",40,47],["3",47,197],["3",197,138],["3",138,294],["3",294,269],["3",269,52],["3",52,71],["3",71,374],["3",374,3],["3",3,22],["3",22,53],["3",53,42],["3",42,214],["3",214,185],["3",185,204],["3",204,457],["3",457,241],["3",241,238],["3",238,38],["3",38,135],["3",135,321],["3",321,255],["4",256,109],["4",109,26],["4",26,65],["4",65,56],["4",56,41],["4",41,143],["4",143,69],["4",69,92],["4",92,66],["4",66,150],["4",150,28],["4",28,44],["4",44,29],["4",29,47],["4",47,35],["4",35,60],["4",60,0],["4",0,151],["4",151,164],["4",164,105],["4",105,169],["4",169,397],["4",397,37],["4",37,5],["4",5,478],["4",478,306],["4",306,352],["4",352,296],["4",296,347],["4",347,203],["4",203,79],["4",79,136],["4",136,57],["4",57,63],["4",63,141],["4",141,405],["4",405,379],["4",379,392],["4",392,153],["4",153,239],["4",239,110],["4",110,267],["4",267,378],["4",378,200],["4",200,459],["4",459,232],["4",232,280],["5",322,360],["5",360,48],["5",48,344],["5",344,202],["5",202,91],["5",91,165],["5",165,61],["5",61,64],["5",64,188],["5",188,142],["5",142,100],["5",100,309],["5",309,72],["5",72,213],["5",213,184],["5",184,13],["5",13,155],["5",155,180],["5",180,30],["5",30,345],["5",345,177],["5",177,115],["5",115,46],["5",46,8],["5",8,103],["5",103,29],["5",29,313],["5",313,348],["5",348,299],["5",299,32],["5",32,358],["5",358,154],["5",154,114],["5",114,67],["5",67,145],["5",145,209],["5",209,31],["5",31,119],["5",119,274],["5",274,254],["5",254,284],["5",284,240],["5",240,171],["5",171,350],["5",350,121],["5",121,391],["5",391,276],["5",276,325],["5",119,201],["5",201,126],["5",126,311],["5",311,255],["5",255,339],["5",339,252],["5",252,316],["6",124,413],["6",413,93],["6",93,440],["6",440,34],["6",34,287],["6",287,124],["6",124,196],["6",196,263],["6",263,55],["6",55,334],["6",334,168],["6",168,137],["6",137,20],["6",20,225],["6",225,265],["6",265,257],["6",257,30],["6",30,231],["6",231,164],["6",164,363],["6",363,193],["6",193,236],["6",236,463],["6",463,138],["6",138,313],["6",313,87],["6",87,98],["6",98,418],["6",418,246],["6",246,166],["6",166,262],["6",262,205],["6",205,330],["6",330,227],["6",227,106],["6",106,125],["6",125,210],["6",210,282],["6",282,437],["7",438,122],["7",122,194],["7",194,186],["7",186,26],["7",26,167],["7",167,120],["7",120,191],["7",191,125],["7",125,233],["7",233,223],["7",223,84],["7",84,158],["7",158,146],["7",146,364],["7",364,235],["7",235,67],["7",67,113],["7",113,11],["7",11,199],["7",199,131],["7",131,86],["7",86,104],["7",104,129],["7",129,336],["7",336,3],["7",3,178],["7",178,37],["7",37,222],["7",222,159],["7",159,195],["7",195,273],["7",273,163],["7",163,218],["7",218,219],["7",219,43],["7",43,174],["7",174,12],["7",12,102],["7",102,97],["7",97,220],["7",220,140],["7",140,493],["7",493,439],["8",445,289],["8",289,340],["8",340,147],["8",147,31],["8",31,243],["8",243,301],["8",301,1],["8",1,118],["8",118,264],["8",264,135],["8",135,107],["8",107,134],["8",134,260],["8",260,310],["8",310,349],["8",349,181],["8",181,206],["8",206,375],["8",375,368],["8",368,70],["9",446,48],["9",48,436],["9",436,329],["9",329,74],["9",74,253],["9",253,96],["9",96,314],["9",314,208],["9",208,127],["9",127,395],["9",395,281],["9",281,33],["9",33,144],["9",144,13],["9",13,277],["9",277,39],["9",39,367],["9",367,251],["9",251,397],["9",397,468],["9",468,384],["9",384,3],["9",3,407],["9",407,49],["9",49,242],["9",242,149],["9",149,320],["9",320,90],["9",90,83],["9",83,290],["9",290,319],["9",319,118],["9",118,357],["9",357,425],["9",425,126],["9",126,403],["9",403,211],["k",21,169],["k",169,450],["k",450,424],["k",424,269],["k",269,464],["k",464,32],["k",32,25],["k",25,59],["k",59,361],["k",361,84],["k",84,298],["k",298,428],["k",428,289],["k",289,261],["k",261,369],["k",369,448],["k",448,483],["k",483,482],["k",482,458],["k",458,490],["k",490,484],["k",484,486],["k",486,489],["k",489,414],["k",21,231],["k",231,30],["k",30,455],["k",455,2],["k",2,354],["k",0,27],["k",27,354],["k",354,55],["k",55,434],["k",434,426],["k",426,429],["k",429,305],["k",305,387],["k",387,245],["k",245,485],["k",485,318],["k",318,342],["k",342,228],["k",228,304],["k",304,291],["k",291,326],["k",326,381],["k",381,332],["k",332,466],["k",466,479],["k",479,359],["k",359,492],["a",0,30],["a",30,2],["a",2,55],["a",55,74],["a",74,48],["a",48,192],["a",192,351],["a",351,315],["a",315,388],["a",388,250],["a",250,469],["a",469,157],["a",157,292],["c",25,59],["c",59,361],["c",361,84],["c",84,298],["c",298,437],["c",437,442],["c",442,445],["c",445,422],["c",422,462],["c",462,470],["c",470,335],["c",335,471],["c",471,396],["c",396,475],["c",475,456],["c",456,488],["b",25,32],["b",32,183],["b",183,117],["b",117,86],["b",86,149],["b",149,6],["b",6,160],["b",160,185],["b",185,421],["b",421,402],["b",402,362],["b",362,38],["b",38,260],["b",260,215],["b",215,189],["b",189,70],["b",70,80],["b",80,323],["b",323,88],["b",88,198],["b",198,132],["b",132,162],["b",162,237],["b",237,175],["b",175,451],["b",451,324],["b",324,394],["b",394,234],["b",234,377],["b",377,389],["b",389,266],["b",266,170],["b",170,371],["b",371,179],["b",179,376],["b",376,14],["b",14,372],["b",372,386],["b",386,474],["b",474,487],["b",487,373],["b",373,239],["b",239,110],["b",110,267],["b",267,378],["b",378,200],["b",200,459],["b",459,232],["b",232,280],["b",280,491],["b",491,432],["b",432,353],["b",353,370],["b",370,412],["b",412,467],["b",467,390],["b",390,385],["b",385,444],["b",444,293],["b",293,398],["b",398,465],["b",465,343],["s",71,129],["s",129,49],["s",49,4],["s",4,42],["r",277,187],["r",187,430],["r",430,218],["r",218,427],["r",427,300],["r",300,383],["r",383,7],["r",7,420],["r",420,244],["r",244,411],["g",366,481],["g",481,323],["g",323,454],["g",454,295],["g",295,415],["g",415,453],["g",453,473],["g",473,435],["g",435,447],["u",416,441],["u",441,408],["u",408,401],["u",401,410],["u",410,452],["u",452,443],["u",443,355],["u",355,333],["u",333,382],["u",382,66],["u",66,246],["u",246,101],["w",245,387],["w",387,48],["w",48,380],["w",380,439],["w",439,303]],cu=[[[-319,-372,-290,-406,-259,-397,-292,-449,-290,-591,-329,-615,-323,-670,-353,-718,-338,-881,-161,-969,-87,-925,-95,-883,-64,-796,-29,-773,-36,-690,-20,-624,-74,-601,-65,-556,-8,-514,97,-526,146,-457,166,-394,218,-413,254,-361,293,-367,295,-297,8,-258,-129,-270,-185,-257,-205,-231,-319,-372],[75,-55,47,-25,-40,-97,-118,-86,-185,-99,-190,-115,-244,-72,-252,-154,-180,-189,-205,-231,-185,-257,8,-258,295,-297,297,-224,324,-222,320,-200,290,-143,242,-122,164,11,131,-13,126,-60,75,-55],[-38,426,-141,418,-357,302,-356,203,-400,125,-297,49,-277,-6,-237,-41,-244,-72,-190,-115,-185,-99,-118,-86,-40,-97,47,-25,75,-55,126,-60,131,-13,164,11,171,59,219,68,273,110,127,275,5,355,-38,426],[273,110,219,68,171,59,164,11,242,-122,290,-143,320,-200,324,-222,297,-224,295,-297,356,-275,461,-311,598,-200,739,-160,588,176,444,101,273,110],[680,221,588,176,739,-160,725,-167,782,-298,893,-273,980,-317,1008,-288,981,-167,1093,-154,1094,-92,1056,17,962,189,773,238,680,221],[598,-200,461,-311,356,-275,295,-297,293,-367,410,-513,433,-514,448,-564,509,-569,542,-629,548,-610,619,-634,639,-669,722,-686,728,-623,703,-554,770,-399,782,-298,725,-167,598,-200],[893,-273,782,-298,770,-399,703,-554,728,-623,719,-784,845,-834,945,-800,1022,-842,1110,-825,1127,-740,1118,-708,1134,-692,1095,-604,1133,-555,1081,-520,1054,-440,995,-434,980,-317,893,-273],[293,-367,254,-361,218,-413,166,-394,146,-457,97,-526,-8,-514,-65,-556,-74,-601,-20,-624,-36,-690,-29,-773,-64,-796,-95,-883,-87,-925,-118,-931,-132,-959,-47,-1016,79,-909,158,-876,164,-817,285,-736,353,-747,357,-712,416,-752,434,-792,530,-882,644,-770,717,-792,722,-686,639,-669,619,-634,548,-610,542,-629,509,-569,448,-564,433,-514,410,-513,293,-367],[285,-736,164,-817,158,-876,79,-909,28,-966,-39,-1004,-32,-1062,-59,-1094,-45,-1119,-91,-1220,-17,-1314,38,-1348,15,-1493,71,-1541,120,-1555,162,-1550,163,-1513,194,-1491,251,-1388,227,-1351,233,-1294,217,-1286,199,-1190,226,-1156,276,-1154,377,-1073,393,-1031,530,-882,434,-792,416,-752,357,-712,353,-747,285,-736],[455,-958,377,-1073,310,-1128,276,-1154,226,-1156,199,-1190,217,-1286,233,-1294,227,-1351,251,-1388,194,-1491,163,-1513,160,-1600,166,-1660,228,-1732,308,-1714,336,-1727,375,-1629,455,-1669,486,-1637,522,-1649,547,-1552,519,-1377,567,-1215,582,-1121,573,-1063,541,-1112,455,-958],[644,-770,455,-958,541,-1112,573,-1063,582,-1121,519,-1377,547,-1552,537,-1576,571,-1602,663,-1608,696,-1655,771,-1680,828,-1661,838,-1619,935,-1584,899,-1489,932,-1419,918,-1305,905,-1255,848,-1231,908,-1220,903,-1165,922,-1118,1029,-1115,1070,-1081,1081,-1002,1068,-950,1020,-913,1002,-867,1022,-842,945,-800,845,-834,644,-770],[-679,-467,-780,-343,-952,-510,-923,-512,-907,-484,-796,-498,-804,-529,-782,-591,-792,-646,-776,-653,-786,-749,-725,-892,-717,-933,-737,-972,-708,-1e3,-685,-1074,-687,-1103,-748,-1153,-669,-1106,-490,-1172,-431,-1245,-377,-1265,-342,-1220,-312,-1218,-187,-1040,-161,-969,-338,-881,-350,-698,-420,-664,-438,-642,-436,-596,-498,-571,-544,-521,-546,-482,-611,-421,-655,-423,-679,-467],[-276,-129,-469,-112,-555,-151,-545,-204,-576,-230,-781,-338,-679,-467,-655,-423,-611,-421,-546,-482,-544,-521,-498,-571,-436,-596,-438,-642,-420,-664,-350,-698,-323,-670,-329,-615,-290,-591,-292,-449,-259,-397,-290,-406,-322,-376,-180,-189,-276,-129],[-751,41,-804,-32,-1121,-222,-1205,-298,-1200,-320,-997,-376,-1001,-434,-952,-510,-780,-343,-767,-354,-781,-338,-753,-315,-545,-204,-555,-151,-469,-112,-276,-129,-252,-154,-237,-41,-277,-6,-327,79,-400,125,-527,41,-551,66,-597,40,-751,41],[-1211,382,-1278,412,-1333,467,-1339,498,-1407,424,-1460,407,-1473,320,-1426,203,-1485,112,-1482,48,-1415,-30,-1412,36,-1385,35,-1320,205,-1112,169,-1129,5,-1110,-71,-1024,-21,-965,-32,-881,115,-894,144,-883,162,-956,207,-985,341,-1048,437,-1117,444,-1164,389,-1211,382],[-1320,205,-1385,35,-1412,36,-1415,-30,-1434,-23,-1462,40,-1569,48,-1613,15,-1653,21,-1687,53,-1686,83,-1727,102,-1751,14,-1789,-10,-1876,-18,-1895,-45,-1927,-37,-1976,-101,-1973,-130,-1915,-139,-1925,-153,-1893,-187,-1881,-237,-1832,-280,-1829,-319,-1766,-362,-1761,-392,-1670,-486,-1702,-573,-1672,-656,-1634,-655,-1121,-222,-968,-124,-989,-94,-965,-32,-1024,-21,-1110,-71,-1129,5,-1112,169,-1320,205],[-1508,764,-1513,787,-1547,781,-1505,718,-1506,662,-1475,627,-1551,575,-1563,541,-1551,518,-1503,508,-1460,407,-1407,424,-1339,498,-1333,467,-1278,412,-1211,382,-1164,389,-1117,444,-1048,437,-976,313,-838,409,-852,525,-836,587,-818,635,-766,666,-804,733,-899,720,-965,655,-1018,662,-1013,627,-1035,624,-1075,554,-1219,703,-1267,703,-1275,782,-1362,774,-1397,748,-1508,764],[-755,1231,-800,1186,-847,1025,-886,1029,-915,986,-925,943,-895,916,-1010,727,-1024,665,-965,655,-899,720,-831,739,-799,718,-709,711,-711,741,-689,756,-698,790,-722,803,-673,885,-670,965,-596,974,-590,1005,-541,1052,-635,1167,-695,1193,-712,1230,-755,1231],[-818,635,-852,525,-838,409,-976,313,-956,207,-883,162,-894,144,-881,115,-988,-73,-968,-124,-804,-32,-751,41,-597,40,-551,66,-527,41,-478,67,-400,125,-356,203,-357,302,-565,321,-616,516,-690,545,-766,666,-818,635],[-766,666,-690,545,-616,516,-565,321,-357,302,-141,418,-87,427,-78,474,-19,515,-46,508,-63,540,-73,762,-172,773,-253,683,-254,582,-274,568,-318,599,-376,567,-446,601,-553,556,-580,611,-766,666],[-521,1079,-590,1005,-596,974,-670,965,-673,885,-722,803,-698,790,-689,756,-711,741,-709,711,-799,718,-766,666,-580,611,-553,556,-446,601,-376,567,-318,599,-274,568,-254,582,-253,683,-218,726,-172,773,-73,762,-16,882,-12,964,-67,997,-141,1081,-226,1104,-231,1157,-454,1209,-461,1164,-525,1107,-521,1079],[-16,882,-73,762,-63,540,-46,508,-19,515,-78,474,-87,427,-38,426,5,355,127,275,193,190,239,245,268,380,388,668,453,660,486,752,539,816,526,827,570,849,632,844,640,801,840,774,850,828,939,928,868,1070,865,1109,845,1110,815,1152,728,1139,736,1173,710,1276,668,1287,538,1280,507,1267,451,1186,405,1175,427,1103,405,971,383,932,395,901,352,883,319,960,186,995,119,863,55,869,60,919,-12,964,-16,882],[632,844,570,849,526,827,539,816,486,752,453,660,388,668,268,380,239,245,193,190,279,105,444,101,680,221,705,444,755,486,943,546,1043,618,1168,886,1125,919,1119,959,1027,915,1002,948,956,957,850,828,840,774,640,801,632,844],[989,570,755,486,705,444,680,221,773,238,955,194,1056,17,1176,72,1140,188,1365,311,1356,359,1334,363,1335,439,1470,478,1480,465,1513,504,1480,620,1411,663,1390,752,1362,751,1355,787,1259,779,1260,852,1193,845,1168,886,1153,828,1069,689,1080,682,1043,618,989,570],[1365,311,1140,188,1176,72,1056,17,1094,-92,1093,-154,1270,-260,1406,-261,1560,-377,1624,-384,1694,-181,1690,-87,1709,-9,1529,0,1444,122,1442,174,1393,253,1376,255,1365,311]],[[-756,1235,-803,1188,-813,1116,-831,1102,-849,1029,-887,1032,-917,987,-927,942,-899,915,-968,814,-1012,729,-1028,685,-1016,630,-1037,626,-1074,560,-1084,580,-1119,603,-1218,706,-1265,705,-1275,785,-1362,777,-1397,752,-1423,768,-1448,760,-1477,771,-1506,768,-1512,790,-1550,782,-1545,759,-1519,740,-1508,718,-1509,660,-1483,644,-1478,628,-1497,605,-1552,578,-1566,540,-1552,515,-1537,522,-1505,506,-1482,431,-1462,406,-1464,356,-1475,319,-1455,278,-1451,231,-1430,203,-1487,114,-1485,51,-1569,51,-1614,19,-1652,24,-1684,54,-1684,86,-1728,105,-1753,16,-1790,-6,-1876,-14,-1896,-42,-1928,-34,-1979,-101,-1974,-132,-1920,-141,-1927,-155,-1895,-188,-1883,-239,-1835,-282,-1831,-321,-1768,-363,-1763,-394,-1706,-437,-1695,-477,-1674,-488,-1705,-572,-1698,-621,-1673,-659,-1633,-658,-1440,-480,-1393,-455,-1206,-303,-1201,-324,-1105,-346,-1031,-379,-1e3,-380,-1003,-436,-971,-498,-953,-513,-922,-515,-906,-487,-822,-488,-799,-500,-806,-530,-792,-549,-785,-591,-795,-646,-779,-655,-788,-750,-767,-821,-751,-829,-740,-879,-727,-894,-720,-932,-739,-973,-711,-1002,-707,-1041,-687,-1075,-689,-1101,-729,-1124,-749,-1156,-669,-1110,-608,-1119,-540,-1168,-491,-1175,-469,-1190,-432,-1248,-376,-1268,-341,-1224,-311,-1221,-292,-1197,-248,-1114,-185,-1042,-185,-1022,-159,-972,-132,-963,-49,-1019,-35,-1061,-62,-1093,-48,-1120,-58,-1162,-94,-1220,-79,-1250,-46,-1271,-19,-1316,24,-1335,35,-1350,24,-1471,13,-1494,70,-1544,120,-1558,159,-1554,164,-1661,192,-1703,215,-1705,227,-1735,262,-1736,308,-1718,338,-1730,376,-1632,404,-1637,455,-1672,487,-1641,515,-1656,525,-1650,538,-1582,570,-1605,621,-1598,662,-1611,695,-1658,729,-1661,771,-1684,805,-1680,829,-1664,840,-1622,909,-1609,937,-1587,941,-1563,902,-1490,935,-1419,921,-1304,906,-1253,859,-1232,910,-1222,917,-1202,906,-1166,924,-1121,1030,-1119,1072,-1083,1083,-1001,1071,-949,1022,-911,1006,-867,1023,-845,1069,-844,1112,-827,1124,-805,1129,-741,1121,-710,1136,-693,1133,-660,1098,-604,1136,-553,1083,-518,1055,-437,997,-431,998,-376,983,-318,1011,-287,985,-170,1051,-168,1061,-153,1092,-157,1167,-217,1269,-263,1405,-264,1559,-380,1624,-387,1640,-372,1643,-332,1672,-269,1696,-182,1693,-88,1711,-7,1669,-15,1626,-1,1531,3,1447,123,1444,176,1410,217,1395,256,1378,259,1358,360,1337,366,1329,406,1337,436,1392,460,1414,446,1469,475,1481,462,1515,502,1482,622,1413,666,1395,703,1392,754,1364,755,1356,790,1262,782,1262,854,1241,862,1194,848,1170,888,1128,921,1120,962,1076,929,1028,919,1003,951,956,960,939,934,923,984,871,1071,867,1112,846,1113,816,1155,731,1143,739,1173,722,1220,713,1277,691,1274,669,1291,599,1278,537,1283,506,1269,496,1240,450,1190,403,1177,399,1151,424,1102,402,972,381,932,391,903,355,888,354,907,320,963,270,989,186,998,132,911,117,866,58,872,62,922,-66,1e3,-140,1084,-224,1106,-230,1160,-306,1184,-330,1178,-368,1185,-398,1202,-429,1198,-454,1213,-463,1165,-484,1137,-527,1109,-524,1080,-541,1057,-607,1122,-634,1169,-660,1168,-693,1195,-711,1233,-756,1235]],[[-3297,1146,-3357,1080,-3350,1016,-3435,1184,-3506,1151,-3507,1048,-3476,1041,-3503,1e3,-3428,974,-3490,982,-3504,902,-3223,954,-3316,899,-3335,755,-3415,882,-3483,812,-3389,652,-3357,689,-3399,720,-3296,682,-3357,639,-3212,582,-3161,636,-3201,574,-3084,545,-2817,746,-2958,676,-2981,827,-3066,849,-3186,1032,-3135,1276,-3348,1277,-3318,1191,-3372,1159,-3350,1118,-3297,1146],[-2780,1273,-2909,1216,-3138,1265,-3186,1032,-3066,849,-2981,827,-2958,676,-2702,795,-2677,875,-2585,929,-2624,1074,-2535,1135,-2540,1178,-2605,1179,-2590,1239,-2780,1273],[-2845,1695,-2404,1819,-2904,2239,-3580,2194,-3580,2113,-3339,2106,-3225,1896,-3357,1752,-3358,1431,-3529,1397,-3534,1243,-3374,1309,-3085,1271,-3019,1220,-2688,1274,-2590,1239,-2605,1179,-2520,1178,-2524,1333,-2845,1695],[-2114,1525,-2376,1819,-2845,1695,-2513,1306,-2535,1135,-2624,1074,-2585,929,-2677,875,-2684,810,-2490,840,-2464,726,-2359,829,-2221,823,-2162,884,-1870,813,-1856,1006,-1953,1133,-1939,1287,-2087,1359,-2114,1525],[-2490,840,-2702,795,-2626,662,-2547,648,-2629,584,-2629,482,-2708,337,-2656,238,-2028,232,-2035,327,-2162,343,-2194,400,-2193,554,-2185,648,-2079,680,-1974,834,-2162,884,-2221,823,-2359,829,-2464,726,-2490,840],[-2028,232,-2656,238,-2712,154,-2625,43,-2496,24,-2454,-84,-2565,-154,-2531,-209,-2569,-315,-2716,-358,-2694,-434,-2443,-363,-2339,-522,-2175,-537,-2103,-384,-1966,-478,-1734,-406,-1829,-319,-1915,-139,-1973,-130,-2028,232],[-2702,795,-3084,545,-3081,444,-3181,473,-3207,530,-3405,535,-3451,65,-3399,63,-3386,-96,-3499,-103,-3502,-159,-3155,-275,-2558,-300,-2531,-209,-2565,-154,-2454,-84,-2496,24,-2625,43,-2712,154,-2656,238,-2708,337,-2629,482,-2629,584,-2549,665,-2626,662,-2702,795],[-3155,-275,-3502,-159,-3686,-475,-3508,-533,-3334,-671,-3237,-642,-3117,-899,-3024,-929,-2991,-1029,-2743,-942,-2524,-750,-2521,-640,-2455,-664,-2339,-522,-2443,-363,-2710,-405,-2716,-358,-2558,-300,-3155,-275],[388,2795,170,2880,94,2833,5,2873,-50,2816,-180,2868,-227,2689,-255,2698,-177,2532,-204,2462,-166,2367,-64,2423,92,2292,168,2289,254,2147,384,2223,367,2309,441,2483,374,2612,388,2795],[277,3560,-17,3457,-173,3505,-285,3388,-353,3210,-522,3152,-553,2955,-504,2812,-448,2775,-504,2686,-227,2689,-180,2868,-54,2894,-27,3e3,28,2971,97,3126,175,3079,347,3138,464,3262,412,3403,277,3560],[477,2881,477,3e3,415,2996,396,3075,445,3105,412,3202,175,3079,97,3126,28,2971,-27,3e3,-30,2918,-110,2848,-50,2816,5,2873,94,2833,170,2880,388,2795,470,2826,431,2888,477,2881],[586,3465,434,3416,464,3262,412,3202,445,3105,396,3075,415,2996,477,3e3,477,2881,431,2888,470,2826,388,2795,376,2733,374,2612,441,2483,597,2547,634,2760,789,2794,888,2751,871,2865,702,2955,659,3040,759,3100,844,3047,813,3281,703,3317,586,3465],[1110,1510,994,1502,830,1643,645,1624,474,1563,501,1459,456,1436,458,1311,507,1267,710,1276,728,1139,865,1109,939,928,1119,959,1193,845,1260,852,1259,779,1542,843,1650,818,1474,1109,1134,1251,1148,1396,1110,1510],[1798,1026,1807,1328,1658,1460,1627,1549,1270,1421,1130,1441,1134,1251,1474,1109,1658,795,1687,796,1692,938,1798,1026],[1306,2227,1292,2279,1120,2349,856,2154,778,2174,714,2079,335,1919,430,1706,419,1600,474,1563,830,1643,994,1502,1110,1510,1167,1421,1627,1549,1575,1693,1648,1775,1516,1835,1414,2038,1271,2070,1252,2151,1306,2227],[522,-1649,455,-1669,375,-1629,336,-1727,228,-1732,260,-1812,108,-2172,108,-2417,241,-2482,620,-2410,907,-2571,1066,-2602,1109,-2539,1219,-2518,1196,-2423,1322,-2432,1384,-2329,1346,-2251,1223,-2251,1181,-2149,1199,-2025,1079,-1917,1051,-1816,829,-1740,805,-1677,663,-1608,537,-1576,522,-1649],[-664,1882,-733,2057,-819,2075,-873,1884,-954,1873,-994,1559,-1057,1519,-1049,1470,-893,1470,-790,1195,-712,1230,-541,1052,-454,1209,-369,1182,-371,1362,-535,1461,-552,1528,-549,1600,-430,1700,-431,1867,-664,1882],[-379,1943,-450,1817,-430,1700,-549,1600,-552,1528,-535,1461,-371,1362,-369,1182,-231,1157,-257,1321,-229,1397,-143,1443,-72,1672,-214,1912,-211,2029,-379,1943],[-1650,695,-2186,627,-2162,343,-1982,300,-1930,346,-1719,252,-1756,424,-1479,432,-1563,541,-1496,602,-1536,644,-1650,695],[-1547,781,-1386,752,-1382,847,-1473,962,-1772,881,-1816,806,-1963,813,-2186,627,-1650,695,-1496,602,-1475,627,-1547,781],[-1426,203,-1479,432,-1700,435,-1756,424,-1764,355,-1719,252,-1930,346,-2022,300,-1976,-101,-1927,-37,-1751,14,-1727,102,-1653,21,-1482,48,-1426,203],[-1049,1470,-998,1587,-1168,1585,-1269,1471,-1344,1200,-1339,973,-1448,950,-1382,847,-1386,752,-1275,782,-1267,703,-1075,554,-895,916,-915,986,-847,1025,-790,1195,-893,1470,-1049,1470],[896,-3621,613,-3610,514,-3750,497,-3872,183,-3990,158,-4120,197,-4145,177,-4247,332,-4420,347,-4559,435,-4582,559,-4843,898,-4734,903,-4607,961,-4555,936,-4425,1042,-4374,1156,-4130,1383,-4061,1410,-3917,1463,-3893,1386,-3674,1223,-3651,1052,-3495,896,-3621],[-1267,3098,-1430,2944,-1433,2813,-1555,2774,-1492,2679,-1306,2640,-1312,2340,-1350,2286,-1308,2244,-1370,2157,-1318,2013,-1105,2037,-954,1873,-873,1884,-819,2075,-895,2171,-911,2273,-1024,2387,-1022,2488,-903,2521,-723,2480,-658,2551,-660,2658,-526,2641,-448,2775,-504,2812,-553,2955,-672,2814,-809,2786,-875,2919,-974,2879,-1048,3e3,-1164,3006,-1267,3098],[-3584,2783,-3707,2943,-3715,3030,-3686,2984,-3593,3009,-3526,3118,-3313,3168,-3283,3192,-3315,3269,-3257,3293,-3244,3423,-2996,3552,-3024,3711,-2964,3711,-3027,3758,-2992,3829,-3041,3922,-3085,3852,-3030,3710,-3186,3630,-3251,3429,-3273,3504,-3356,3467,-3448,3531,-3341,3618,-3317,3749,-3460,3706,-3429,3628,-3546,3678,-3575,3601,-3651,3601,-3781,3904,-3865,3785,-3951,3766,-3996,3833,-3911,3656,-3971,3513,-3934,3457,-3737,3417,-3794,3357,-3770,3206,-3818,3089,-3897,2942,-4016,2840,-3869,2921,-3837,2896,-3793,2969,-3646,2820,-3676,2763,-3336,2552,-3032,2478,-3313,2580,-3627,2795,-3584,2783],[-1534,2742,-1615,2727,-1920,2837,-2409,2636,-2221,2390,-2150,2445,-2117,2343,-2032,2266,-1886,2253,-1819,2304,-1748,2241,-1719,2107,-1627,2126,-1468,2019,-1318,2013,-1370,2157,-1308,2244,-1350,2286,-1312,2340,-1306,2640,-1492,2679,-1534,2742],[-1205,-298,-1696,-731,-1907,-857,-1919,-941,-1739,-918,-1702,-1081,-1517,-1156,-1580,-1271,-1506,-1323,-1487,-1410,-1392,-1474,-1382,-1533,-1193,-1633,-1363,-2032,-1313,-2070,-1178,-2117,-963,-2011,-910,-1930,-776,-2036,-787,-2133,-710,-2245,-549,-2268,-503,-2224,-529,-2119,-601,-2056,-574,-1942,-614,-1872,-577,-1808,-671,-1579,-664,-1494,-694,-1436,-734,-1448,-724,-1390,-443,-1396,-401,-1552,-314,-1639,-219,-1637,26,-1472,38,-1348,-91,-1220,-32,-1062,-132,-959,-377,-1265,-607,-1116,-748,-1153,-685,-1074,-786,-749,-796,-498,-952,-510,-997,-376,-1205,-298],[-1702,-1081,-1779,-918,-1905,-965,-1907,-857,-1958,-873,-2199,-1043,-2200,-1209,-2163,-1271,-2117,-1262,-2111,-1322,-1965,-1346,-1876,-1485,-1843,-1712,-1910,-1750,-1914,-1823,-1749,-1989,-1694,-2133,-1669,-2062,-1554,-1981,-1474,-2040,-1363,-2032,-1193,-1633,-1382,-1533,-1392,-1474,-1487,-1410,-1506,-1323,-1580,-1271,-1517,-1156,-1702,-1081],[-2163,-1271,-2200,-1209,-2199,-1043,-2795,-1442,-2852,-1600,-2768,-1721,-2637,-1600,-2567,-1688,-2297,-1775,-1963,-1794,-1843,-1712,-1876,-1485,-1944,-1366,-2163,-1271],[44,1552,-15,1521,-66,1602,-143,1443,-229,1397,-257,1321,-226,1104,60,919,55,869,119,863,186,995,319,960,352,883,395,901,405,1175,507,1267,458,1311,456,1436,163,1474,44,1552],[1572,-546,1574,-505,1509,-481,1596,-399,1406,-261,1270,-260,1093,-154,981,-167,995,-434,1054,-440,1133,-555,1095,-604,1130,-661,1121,-804,1002,-867,1068,-950,1077,-1093,1383,-1096,1408,-977,1355,-840,1418,-618,1572,-546],[1596,-399,1509,-481,1574,-505,1572,-546,1418,-618,1355,-840,1408,-977,1383,-1096,1070,-1081,922,-1118,908,-1220,848,-1231,905,-1255,934,-1392,899,-1489,939,-1565,838,-1619,798,-1716,1051,-1816,1079,-1917,1199,-2025,1181,-2149,1223,-2251,1346,-2251,1384,-2329,1553,-2308,1716,-2439,1901,-2400,1966,-2438,2072,-2315,2177,-2411,2382,-2480,2442,-2613,2508,-2542,2677,-2567,2901,-2467,3036,-2309,3012,-2270,3112,-2140,3116,-2049,3227,-1983,3209,-1763,3279,-1652,3363,-1642,3343,-1563,3437,-1439,3365,-1145,3153,-808,3083,-461,2807,77,2800,318,2641,420,2603,261,2194,0,2157,-141,2047,-218,2028,-321,1848,-512,1708,-518,1596,-399],[1003,4456,952,4530,863,4553,896,4592,849,4643,716,4655,580,4567,491,4647,376,4493,336,4239,46,4107,115,4061,175,3914,324,3825,495,3871,631,3836,694,3934,676,4006,725,4029,718,4182,794,4258,917,4280,1003,4456],[-2725,2497,-2816,2388,-2636,2321,-2688,2266,-2663,2177,-2532,2150,-2557,2113,-2297,1770,-2185,1802,-2265,1731,-2114,1525,-2087,1359,-1939,1287,-1953,1133,-1856,1006,-1870,813,-1641,927,-1339,973,-1344,1200,-1269,1471,-1168,1585,-998,1587,-954,1873,-1105,2037,-1434,2007,-1627,2126,-1719,2107,-1773,2273,-2032,2266,-2117,2343,-2150,2445,-2221,2390,-2409,2636,-2725,2497],[-366,2278,-397,2494,-453,2470,-533,2530,-505,2621,-612,2658,-660,2658,-658,2551,-723,2480,-903,2521,-1022,2488,-1035,2429,-911,2273,-847,2101,-733,2057,-664,1882,-441,1878,-434,1841,-379,1943,-246,2036,-286,2227,-366,2278],[-177,2532,-255,2698,-525,2662,-533,2530,-453,2470,-397,2494,-366,2278,-286,2227,-246,2036,-211,2029,-214,1912,-37,1536,84,1558,163,1474,501,1459,168,2289,92,2292,-64,2423,-166,2367,-204,2462,-177,2532],[1687,796,1542,843,1355,787,1513,504,1327,406,1529,0,1709,-9,1638,-371,1577,-377,1708,-518,1848,-512,2028,-321,2047,-218,2157,-141,2194,0,2552,207,2628,350,2335,433,2371,615,2262,746,2185,778,1993,696,1759,719,1641,663,1641,757,1687,796],[1787,5083,1175,5036,1058,4746,1048,4664,1155,4608,1157,4478,1232,4398,1265,4171,1401,4165,1507,4045,1509,3921,1433,3848,1481,3752,1411,3589,1468,3520,1406,3378,1493,3236,1635,3182,1609,3058,1652,2886,1593,2808,1591,2723,1402,2652,1300,2449,1346,2433,1341,2316,1781,2196,1867,2402,1928,2377,2045,2172,2002,2113,2197,2057,2217,2126,2269,2102,2429,2246,2590,2217,2562,2362,2588,2509,2537,2614,2576,2963,2523,3e3,2561,3057,2662,3034,2756,3095,2908,2997,3080,3047,3078,3248,3012,3351,3041,3410,3019,3607,3110,3740,3243,3824,3359,3786,3428,3879,3375,3985,3454,3968,3465,4021,3652,4048,3719,4013,3729,4328,3884,4410,3805,4650,3731,4724,3842,4798,3806,4867,3834,4943,3763,5016,3638,5007,3510,4849,3417,4927,3251,4859,3199,4938,2973,4724,2831,4880,2736,4801,2616,4584,2511,4566,2462,4337,2418,4319,2298,4437,2329,4517,2300,4688,1930,4827,1930,4891,1787,5083],[1427,3624,872,3647,695,3495,673,3342,813,3281,836,3201,806,3157,849,3111,844,3047,759,3100,659,3040,702,2955,871,2865,898,2621,971,2568,950,2487,1067,2451,1188,2483,1200,2550,1300,2449,1402,2652,1591,2723,1593,2808,1652,2886,1609,3058,1635,3182,1493,3236,1406,3378,1468,3520,1427,3624],[619,2726,597,2547,447,2497,367,2309,384,2223,237,2123,335,1919,714,2079,778,2174,856,2154,1120,2349,1292,2279,1341,2316,1346,2433,1200,2550,1188,2483,1067,2451,950,2487,971,2568,918,2574,910,2704,789,2794,619,2726],[-2206,-1777,-2567,-1688,-2637,-1600,-2768,-1721,-2689,-1974,-2760,-2109,-2800,-2491,-2895,-2721,-2791,-3175,-2920,-3277,-2741,-3341,-2630,-3590,-2707,-3652,-2803,-3608,-2722,-3710,-2805,-3752,-2806,-3815,-2763,-3910,-2774,-4009,-2713,-4083,-2862,-4144,-2809,-4381,-2822,-4559,-2673,-4575,-2539,-4765,-2493,-4780,-2389,-4661,-2315,-4703,-2229,-4678,-2100,-4847,-2009,-4884,-1930,-4817,-1891,-4878,-1835,-4834,-1702,-4971,-1670,-4962,-1691,-4914,-1638,-4726,-1555,-4705,-1495,-4578,-1353,-4659,-1322,-4839,-1253,-4907,-1193,-4909,-1043,-4730,-870,-4685,-835,-4730,-873,-4919,-835,-5044,-466,-4847,-331,-4917,-180,-5088,19,-5088,223,-4965,188,-4785,56,-4753,-96,-4541,-111,-4453,-226,-4366,-265,-4164,-357,-4151,-311,-4079,-382,-3937,-386,-3574,-480,-3379,-473,-3283,-672,-3286,-694,-3148,-774,-3105,-704,-3013,-690,-2899,-746,-2854,-760,-2730,-622,-2724,-554,-2665,-458,-2686,-500,-2608,-474,-2544,-541,-2360,-532,-2259,-710,-2245,-787,-2133,-776,-2036,-910,-1930,-963,-2011,-1178,-2117,-1554,-1981,-1669,-2062,-1694,-2133,-1749,-1989,-1914,-1823,-1913,-1768,-2206,-1777],[-2991,-1029,-3024,-929,-3117,-899,-3237,-642,-3334,-671,-3508,-533,-3765,-466,-3743,-546,-3848,-714,-3889,-911,-3992,-1019,-4071,-1199,-4015,-1347,-4114,-1423,-4086,-1755,-4163,-1862,-4081,-2258,-4198,-2464,-4020,-2516,-3840,-2486,-3697,-2325,-3514,-2361,-3360,-2308,-3100,-2591,-2852,-2659,-2760,-2109,-2689,-1974,-2740,-1778,-2852,-1600,-2839,-1500,-2399,-1158,-1696,-731,-1634,-655,-1696,-619,-1670,-486,-1734,-406,-1966,-478,-2103,-384,-2175,-537,-2339,-522,-2455,-664,-2521,-640,-2524,-750,-2743,-942,-2991,-1029],[-2186,4331,-2286,4394,-2313,4509,-2391,4584,-2504,4595,-2518,4683,-2628,4727,-2683,4807,-2756,4773,-2698,4722,-2795,4518,-2705,4387,-2609,4358,-2701,4277,-2655,4190,-2825,4321,-3008,4334,-2908,4250,-2975,4049,-2906,4073,-2860,3951,-3001,3993,-2912,3873,-2815,3892,-2632,3795,-2570,3674,-2634,3671,-2663,3746,-2744,3750,-2795,3832,-2858,3737,-2860,3643,-2760,3568,-2874,3421,-2953,3444,-3019,3285,-2826,3354,-2767,3314,-2735,3208,-2778,3192,-2765,3155,-2727,3194,-2678,3133,-2326,3188,-2260,3271,-2201,3217,-2057,3218,-1891,3310,-1875,3409,-1839,3448,-1798,3463,-1869,3394,-1871,3319,-1772,3337,-1765,3082,-1712,3042,-1596,3088,-1673,2966,-1637,2795,-1548,2799,-1278,3098,-1434,3254,-1468,3420,-1422,3501,-1332,3473,-1236,3539,-1175,3672,-1086,3725,-1119,3815,-1007,3898,-893,3863,-618,3944,-609,4060,-643,4097,-606,4181,-658,4208,-663,4274,-614,4334,-564,4262,-481,4260,-525,4456,-425,4461,-388,4378,-278,4467,-97,4460,-25,4610,65,4630,106,4698,51,4848,78,5015,15,5109,45,5272,-187,5234,-438,5374,-555,5296,-663,5319,-751,5232,-938,5312,-1263,5874,-1705,5916,-1726,5763,-1774,5726,-2110,5725,-2166,5646,-2134,5505,-1941,5341,-2005,5352,-2019,5294,-1941,4908,-2043,4821,-2036,4759,-1889,4581,-1832,4550,-1722,4617,-1666,4509,-1544,4462,-1610,4447,-1682,4345,-1763,4390,-1838,4354,-1699,4246,-1748,4128,-1717,4055,-1703,3953,-1719,4036,-1872,4222,-2126,4197,-2186,4331],[-51,3877,158,3974,46,4107,336,4239,403,4540,81,4677,-25,4610,-97,4460,-278,4467,-388,4378,-425,4461,-525,4456,-481,4260,-564,4262,-614,4334,-663,4274,-658,4208,-606,4181,-643,4097,-609,4060,-618,3944,-893,3863,-1007,3898,-1119,3815,-1086,3725,-1175,3672,-1236,3539,-1332,3473,-1422,3501,-1468,3420,-1445,3289,-1313,3093,-1164,3006,-1048,3e3,-974,2879,-917,2936,-799,2828,-809,2786,-672,2814,-541,2978,-522,3152,-353,3210,-285,3388,-173,3505,-17,3457,160,3520,119,3607,-91,3691,-51,3877],[555,3797,533,3870,324,3825,175,3914,158,3974,-51,3877,-91,3691,119,3607,160,3520,288,3553,465,3311,434,3416,486,3461,586,3465,677,3384,695,3495,756,3542,685,3584,713,3677,657,3695,621,3591,588,3623,564,3739,520,3725,555,3797],[1232,4398,1009,4474,917,4280,737,4213,662,3854,533,3870,555,3797,520,3725,585,3694,555,3665,621,3591,657,3695,713,3677,685,3584,735,3537,872,3647,1427,3624,1481,3752,1433,3848,1509,3921,1507,4045,1401,4165,1265,4171,1232,4398],[1781,2196,1341,2316,1252,2151,1271,2070,1438,2014,1516,1835,1648,1775,1578,1660,1658,1460,1807,1328,1798,1026,1692,938,1641,663,1759,719,1993,696,2185,778,2371,615,2335,433,2529,407,2589,349,2670,420,2996,116,3199,110,3323,191,3475,473,3448,611,3520,785,3491,944,3338,977,3378,1113,3467,1135,3526,1290,3626,1372,3605,1435,3705,1523,3774,1726,3811,1766,3996,1750,4020,1817,4027,2043,3666,2411,3507,2510,3406,2490,3299,2543,3305,2634,3219,2702,3242,2779,3092,2851,3170,2978,3080,3047,2908,2997,2741,3095,2662,3034,2561,3057,2523,3e3,2576,2963,2537,2614,2588,2509,2562,2362,2590,2217,2429,2246,2269,2102,2217,2126,2197,2057,2107,2066,2002,2113,2045,2172,2003,2268,1867,2402,1781,2196],[108,-2417,208,-1875,260,-1812,166,-1660,162,-1550,15,-1493,-219,-1637,-314,-1639,-401,-1552,-443,-1396,-724,-1390,-734,-1448,-694,-1436,-664,-1494,-671,-1579,-577,-1808,-614,-1872,-574,-1942,-601,-2056,-521,-2137,-541,-2360,-458,-2686,-554,-2665,-622,-2724,-760,-2730,-746,-2854,-690,-2899,-704,-3013,-774,-3105,-694,-3148,-672,-3286,-473,-3283,-480,-3379,-386,-3574,-382,-3937,-311,-4079,-357,-4151,-265,-4164,-226,-4366,-174,-4407,174,-4264,183,-3990,497,-3872,514,-3750,613,-3610,864,-3631,997,-3559,1102,-3389,1165,-3143,1123,-2785,1002,-2594,620,-2410,537,-2397,398,-2472,182,-2455,108,-2417],[1716,-2439,1553,-2308,1384,-2329,1322,-2432,1196,-2423,1219,-2518,1010,-2605,1123,-2785,1166,-2965,1165,-3143,1052,-3495,1223,-3651,1386,-3674,1463,-3893,1410,-3917,1383,-4061,1156,-4130,1042,-4374,936,-4425,961,-4555,903,-4607,886,-4877,925,-4930,1073,-4932,1150,-4823,1385,-5002,1332,-5112,1371,-5224,1285,-5375,1302,-5471,1098,-5494,1130,-5538,1080,-5616,1123,-5724,1237,-5732,1362,-5866,1402,-5691,1632,-5788,1736,-5766,1733,-5875,1786,-5966,1718,-6074,1716,-6316,1603,-6400,1653,-6732,1621,-6929,1672,-7100,1770,-7147,1731,-6975,1768,-6831,2048,-6578,2060,-6681,2164,-6693,2334,-6858,2442,-7056,2586,-7081,2701,-7009,2625,-6923,2625,-6741,2523,-6574,2532,-6443,2588,-6420,2614,-6328,2801,-6375,2924,-6107,3067,-6047,3084,-6178,3306,-6239,3428,-6358,3650,-6304,3727,-6191,3890,-6330,3982,-6251,4035,-5933,4023,-5616,3917,-5458,3840,-5421,3860,-5356,3735,-5026,3488,-4855,3410,-4623,3482,-4424,3230,-4181,3136,-4242,3011,-4228,2947,-3649,2844,-3564,2704,-3595,2663,-3654,2613,-3558,2564,-3429,2616,-3367,2509,-3170,2550,-2891,2382,-2480,2177,-2411,2072,-2315,1966,-2438,1901,-2400,1716,-2439]]];var k0=new St("#ffb04d"),H0=(()=>{let i;return()=>i||(i=(()=>{let t=new DataView(Gs(Au).buffer),e=lu.map((u,h)=>{let p=h*100,g=w=>Array.from({length:24},(f,d)=>t.getUint16(p+w+d*2,!0));return{n:/역$/.test(u)?u:u.split("/")[0]+"\uC5ED",x:t.getInt16(p,!0)/1e3,z:t.getInt16(p+2,!0)/1e3,on:g(4),off:g(52),next:{}}});e.forEach(u=>{u.sum=[...u.on,...u.off].reduce((h,p)=>h+p,0)}),ks.forEach(([u,h,p])=>{var g,w;((g=e[h].next)[u]||(g[u]=[])).push(p),((w=e[p].next)[u]||(w[u]=[])).push(h)});let n=e.map(u=>[...u.on,...u.off].map(h=>h/(u.sum||1))),s=e.map(u=>u.sum>3e3),r=u=>u.slice(31,34).reduce((h,p)=>h+p,0)-u.slice(7,10).reduce((h,p)=>h+p,0),o=n.map((u,h)=>h).filter(u=>s[u]).sort((u,h)=>r(n[u])-r(n[h])),a=[.05,.5,.95].map(u=>n[o[o.length*u|0]].slice()),A=[],l=(u,h)=>{let p=0;for(let g=0;g<48;g++)p+=(u[g]-h[g])**2;return p};for(let u=0;u<40;u++)A=n.map(h=>{let p=a.map(g=>l(h,g));return p.indexOf(Math.min(...p))}),a=a.map((h,p)=>{let g=n.filter((w,f)=>A[f]===p&&s[f]);return g.length?h.map((w,f)=>g.reduce((d,y)=>d+y[f],0)/g.length):h});let c=[0,1,2].sort((u,h)=>r(a[u])-r(a[h]));return e.forEach((u,h)=>{u.kind=c.indexOf(A[h])}),e})())})(),hu=[["\uC544\uCE68\uC5D0 \uB5A0\uB098\uB294 \uB3D9\uB124",Wt],["\uD558\uB8E8 \uC885\uC77C \uC624\uAC00\uB294 \uB3D9\uB124",k0],["\uC544\uCE68\uC5D0 \uBAA8\uC774\uB294 \uB3D9\uB124",Zt]],uu=i=>{let t=Math.floor(i),e=Math.floor(i%1*6)*10;return`${t%24<12?"\uC624\uC804":"\uC624\uD6C4"} ${t%12||12}:${String(e).padStart(2,"0")}`},fu=i=>{let t=Ge(i?30:36),e=H0(),n=e.length;t.bloom=i?[.4,.4,.3]:[.26,.45,.5],t.dot=.8;let s=new hn;t.scene.add(s);let r=new Oe(9e3);cu.forEach((q,K)=>q.forEach(vt=>{for(let pt=0;pt+3<vt.length;pt+=2)for(let yt of[pt,pt+2])r.put(vt[yt]/1e3,0,vt[yt+1]/1e3,Wt,[.2,.62,.1][K])})),r.done();let o=new Oe(ks.length*2);ks.forEach(([,q,K])=>{for(let vt of[e[q],e[K]])o.put(vt.x,.004,vt.z,Wt,.5)}),o.done();let a=new Pe(1,1,1,8,1,!0);a.translate(0,.5,0);let A=new Ki(1,8);A.rotateX(-Math.PI/2),A.translate(0,1,0);let l=q=>new pe({side:Le,vertexShader:"varying float y; varying vec3 c; void main(){ y = position.y; c = instanceColor; gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position,1.); }",fragmentShader:`varying float y; varying vec3 c; void main(){ gl_FragColor = vec4(${q?"c * 1.25":"mix(vec3(.012,.016,.045), c * .82, .12 + .88 * pow(y, 1.6))"}, 1.);
#include <colorspace_fragment>
}`}),c=new ve(a,l(!1),n),u=new ve(A,l(!0),n),h=new Zn(new Float32Array(n*3),3);c.instanceColor=u.instanceColor=h,c.frustumCulled=u.frustumCulled=!1,u.instanceMatrix=c.instanceMatrix;let p=i?380:1500,g=Array.from({length:p},()=>{let q=ks[Math.random()*ks.length|0];return{l:q[0],a:q[1],b:q[2],t:Math.random(),q:Math.random()}}),w=new Te(p*3+1400),f=new Oe(400);s.add(r.o,o.o,c,u,w.o,f.o),t.mats=[w.o.material];let d=i?.5:.46,y=new Float32Array(n),R=new Float32Array(n),T=new Float32Array(n),E=new ee,_=new St,m=gt(),x=7,M=0,v=0,S=0,U=-.25,B=.62,P=!1,D=null,k=[],F=0,O=0,N=1,W=1,Q=[],j=gt(0,0,0),Y=gt(0,0,0),G=(q,K)=>{let vt=Math.floor(K)%24,pt=K%1;return q[vt]*(1-pt)+q[(vt+1)%24]*pt};t.step=(q,K)=>{if(F+=q,M){let tt=((M-x)%24+24)%24;tt<.05||tt>23.9?(x=M,M=0,O=2.5):x+=Math.min(tt,Math.max(q*3,tt*ye(q,7)))}else O>0?O-=q:S<.5&&(x+=q*(i?1.5:1.25));x>=24.8&&(x=5),x<5&&!M&&(x=5);let vt=x%24;S+=ce(v-S,-q/.6,q/.6);let pt=S*S*(3-2*S);W+=((D?.1:1)-W)*(K?1:ye(q,9));let yt=0;e.forEach((tt,Et)=>{let Rt=G(tt.on,vt),te=G(tt.off,vt),kt=Rt+te;yt+=kt,y[Et]+=(kt/9e3*(1-pt)+tt.sum/105e3*pt-y[Et])*(K?1:ye(q,11)),T[Et]=kt,R[Et]=ce(.5+(te-Rt)/(kt+60)*1.15,0,1);let ne=(.011+Math.min(.017,y[Et]*.011))*(i?1.5:1)*(tt===D?1.25:1),re=tt===D?.16:Math.max(.004,y[Et]*d*W);E.makeScale(ne,re,ne).setPosition(tt.x,0,tt.z),c.setMatrixAt(Et,E),_.copy(Wt).lerp(Zt,R[Et]**1.4).lerp(hu[tt.kind][1],pt);let se=(.42+Math.min(.58,y[Et]*.75))*(D&&tt!==D?.45:1);h.setXYZ(Et,_.r*se,_.g*se,_.b*se)}),c.instanceMatrix.needsUpdate=!0,h.needsUpdate=!0;for(let tt of g){let Et=e[tt.a],Rt=e[tt.b],te=Math.hypot(Et.x-Rt.x,Et.z-Rt.z)||.01;if(tt.t+=q*.8/te,tt.t>=1){let ne=(Rt.next[tt.l]||[]).filter(se=>se!==tt.a),re=ne.length?ne[Math.random()*ne.length|0]:tt.a;tt.a=tt.b,tt.b=re,tt.t=0;continue}let kt=ce((T[tt.a]+T[tt.b])/9e3,.06,1);if(!(tt.q>kt+.08))for(let ne=0;ne<3;ne++){let re=tt.t-ne*.022/te;if(re<0)break;w.put(Et.x+(Rt.x-Et.x)*re,.008,Et.z+(Rt.z-Et.z)*re,[4.2,3,2][ne],ne?Wt:Zt,[.85,.7,.35][ne]*(1-pt*.6))}}if(!i&&pt<.5)for(let tt=0;tt<q*420;tt++){let Et=Math.random()*Math.random()*n|0,Rt=e[Et];if(Math.random()*1.2<y[Et]){let te=Math.random()<R[Et];k.push({s:Rt,i:Et,out:te,x:st(.03,-.03),z:st(.03,-.03),t:0})}}if(k=k.filter(tt=>{if(tt.t+=q*1.7,tt.t>1)return!1;let Et=tt.s===D?.16:y[tt.i]*d*W,Rt=tt.out?Et+tt.t*.3:Et+(1-tt.t)*.3;return w.put(tt.s.x+tt.x,Rt,tt.s.z+tt.z,3,tt.out?Zt:Wt,Math.sin(tt.t*Math.PI)*.9),!0}),w.done(),D)for(let tt=0;tt<20;tt++){let Et=(5+tt)%24,Rt=tt/20*6.283-1.57,te=D.on[Et],kt=D.off[Et],ne=Math.floor(vt)===Et;[[te,Wt,-.06],[kt,Zt,.06]].forEach(([re,se,Tt])=>{let Qt=D.x+Math.cos(Rt+Tt)*.2,H=D.z+Math.sin(Rt+Tt)*.2;for(let $t=-1;$t<2;$t++)f.put(Qt+$t*.003,0,H,se,ne?1:.5),f.put(Qt+$t*.003,re/Math.max(...D.on,...D.off)*.34+.004,H,se,ne?1:.7)})}f.done(),P||(U+=q*(i?.12:.035)),D?Y.set(D.x,.12,D.z):Y.set(0,0,0),j.lerp(Y,K?1:ye(q,5)),N+=((D?.3:1)-N)*(K?1:ye(q,5));let Bt=(i?2.6:4.9)*N*(t.far||1);if(t.cam.position.set(j.x+Math.sin(U)*Math.cos(B)*Bt,j.y+Math.sin(B)*Bt,j.z+Math.cos(U)*Math.cos(B)*Bt),t.cam.lookAt(j),i)return;let nt=[];if(S>.6)hu.forEach(([tt],Et)=>{e.filter(Rt=>Rt.kind===Et).slice(0,2).forEach((Rt,te)=>nt.push({v:gt(Rt.x,y[e.indexOf(Rt)]*d+.05,Rt.z),text:te?Rt.n:`${Rt.n}, ${tt}`,a:(S-.6)*2.5}))});else if(D){let tt=Math.floor(vt);nt.push({v:gt(D.x,1*.4,D.z),text:`${D.n} ${uu(tt).replace(":00","\uC2DC")}\uB300, \uD0C0\uB294 \uC0AC\uB78C ${D.on[tt].toLocaleString("ko")}\uBA85, \uB0B4\uB9AC\uB294 \uC0AC\uB78C ${D.off[tt].toLocaleString("ko")}\uBA85`,a:1})}else(!Q.length||Math.floor(x*2)!==Q.k)&&(Q=e.map((tt,Et)=>[Et,G(tt.on,vt)+G(tt.off,vt)]).sort((tt,Et)=>Et[1]-tt[1]).slice(0,14).reduce((tt,[Et])=>tt.length<6&&tt.every(Rt=>Math.hypot(e[Et].x-e[Rt].x,e[Et].z-e[Rt].z)>.32)?[...tt,Et]:tt,[]),Q.k=Math.floor(x*2)),Q.forEach(tt=>nt.push({v:gt(e[tt].x,y[tt]*d+.05,e[tt].z),text:e[tt].n,a:.95}));t.labels=nt,t.total=yt},t.view=(q,K)=>{t.far=Math.max(1,1.12/(q/K))},t.poke=(q,K)=>{let vt=null,pt=.09;e.forEach((yt,Bt)=>{for(let nt of[0,.5,1]){m.set(yt.x,y[Bt]*d*nt,yt.z).project(t.cam);let tt=Math.hypot((m.x-q)*t.cam.aspect,m.y-K)-Math.min(.02,y[Bt]*.02);tt<pt&&(pt=tt,vt=yt)}}),D=vt===D?null:vt,D&&(v=0)},t.down=()=>{P=!0},t.up=()=>{P=!1},t.drag=(q,K)=>{U-=q*2,B=ce(B+K*1.3,.16,1.45)};let dt=q=>()=>{v=0,D=null,M=q,O=0};t.buttons=[["\uC544\uCE68 8\uC2DC",dt(8)],["\uC800\uB141 6\uC2DC",dt(18)],["\uBC24 11\uC2DC",dt(23)],["\uB2EE\uC740 \uB3D9\uB124\uB07C\uB9AC \uB098\uB204\uAE30",()=>{v=v?0:1,D=null}]];let xt=q=>(M===q||!M&&Math.abs(x-q)<.3)&&!v;return t.on=q=>[xt(8),xt(18),xt(23),v>0][q],t.note=()=>v?`\uC5ED ${n}\uACF3\uC744 \uD558\uB8E8 \uC774\uC6A9 \uBAA8\uC591\uB9CC \uBCF4\uACE0 \uC14B\uC73C\uB85C \uB098\uB234\uC2B5\uB2C8\uB2E4. \uD30C\uB791\uC740 \uC9D1, \uD558\uC591\uC740 \uC77C\uD130\uC5D0 \uAC00\uAE5D\uC2B5\uB2C8\uB2E4`:D?`${D.n}\uC758 \uD558\uB8E8. \uB9C9\uB300\uB294 \uC0C8\uBCBD 5\uC2DC\uBD80\uD130 \uC790\uC815\uAE4C\uC9C0\uC785\uB2C8\uB2E4`:`${uu(x)}, 1\uC2DC\uAC04\uC5D0 ${Math.round((t.total||0)/1e4).toLocaleString("ko")}\uB9CC \uBA85\uC774 \uD0C0\uACE0 \uB0B4\uB9BD\uB2C8\uB2E4`,t.hint="2025\uB144 5\uC6D4 \uD558\uB8E8 \uD3C9\uADE0. \uD30C\uB780 \uAE30\uB465\uC740 \uD0C0\uB294 \uC0AC\uB78C, \uD770 \uAE30\uB465\uC740 \uB0B4\uB9AC\uB294 \uC0AC\uB78C\uC774 \uB9CE\uC740 \uC5ED\uC785\uB2C8\uB2E4.",t};function Vr(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,A=new Ie;A.morphTargetsRelative=a;let l=0;for(let c=0;c<i.length;++c){let u=i[c],h=0,p=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in u.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(u.attributes[g]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in u.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[g].length!==i[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;o[g]===void 0&&(o[g]=[]),o[g].push(u.morphAttributes[g]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of morph attributes."),null;if(t){let g;if(e)g=u.index.count;else if(u.attributes.position!==void 0)g=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;A.addGroup(l,g,c),l+=g}}if(e){let c=0,u=[];for(let h=0;h<i.length;++h){let p=i[h].index;for(let g=0;g<p.count;++g)u.push(p.getX(g)+c);c+=i[h].attributes.position.count}A.setIndex(u)}for(let c in r){let u=du(r[c]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;A.setAttribute(c,u)}for(let c in o){let u=o[c][0].length;if(u!==0){A.morphAttributes=A.morphAttributes||{},A.morphAttributes[c]=[];for(let h=0;h<u;++h){let p=[];for(let w=0;w<o[c].length;++w)p.push(o[c][w][h]);let g=du(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;A.morphAttributes[c].push(g)}}}return A}function du(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let c=i[l];if(t===void 0&&(t=c.array.constructor),t!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=c.itemSize),e!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=c.normalized),n!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=c.isInterleavedBufferAttribute?pn:c.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=c.count*e}let o=new t(r),a=new Fe(o,e,n),A=0;for(let l=0;l<i.length;++l){let c=i[l];if(c.isInterleavedBufferAttribute){let u=A/e;for(let h=0,p=c.count;h<p;h++)for(let g=0;g<e;g++){let w=c.getComponent(h,g);a.setComponent(h+u,g,w)}}else o.set(c.array,A);A+=c.count*e}return s!==void 0&&(a.gpuType=s),a}var gu=new Float64Array(1),pu=new Int32Array(gu.buffer);function xu(i,t=1e-4){t=Math.max(t,Number.EPSILON);let e=i.getIndex(),n=Object.values(i.attributes),s=0;for(let _ of n)s+=_.itemSize;let r=n.length>0?n[0].count:0,o=e?e.count:r,a=t*.5,A=Math.pow(10,Math.log10(1/t)),l=a*A,c=new Float64Array(r*s),u=0;for(let _ of n){let m=_.itemSize;for(let x=0;x<r;x++)for(let M=0;M<m;M++){let v=Math.trunc(_.getComponent(x,M)*A+l)+0;c[x*s+u+M]=v===v?v:.5}u+=m}let h=1;for(;h<r*2;)h<<=1;let p=h-1,g=new Uint32Array(h).fill(4294967295),w=new Uint32Array(r).fill(4294967295),f=new Uint32Array(r),d=new Uint32Array(o),y=0;for(let _=0;_<o;_++){let m=e?e.getX(_):_,x=w[m];if(x===4294967295){let M=m*s,v=-2128831035;for(let U=0;U<s;U++)gu[0]=c[M+U],v^=pu[0]^pu[1],v=Math.imul(v,2654435761),v^=v>>>16;v=Math.imul(v,2246822507),v^=v>>>13,v=Math.imul(v,3266489909),v^=v>>>16;let S=v&p;for(;;){let U=g[S];if(U===4294967295){f[y]=m,x=y++,g[S]=m;break}let B=U*s,P=!0;for(let D=0;D<s;D++)if(c[B+D]!==c[M+D]){P=!1;break}if(P){x=w[U];break}S=S+1&p}w[m]=x}d[_]=x}let R=f.subarray(0,y),T=new Map,E=i.clone();for(let _ in i.attributes)E.setAttribute(_,mu(i.attributes[_],R,T));for(let _ in i.morphAttributes)E.morphAttributes[_]=i.morphAttributes[_].map(m=>mu(m,R,T));return E.setIndex(y>65535?new Vi(d.buffer,1):new zi(d,1)),E}function wu(i,t=Math.PI/3,e=1e-4){e=Math.max(e,Number.EPSILON);let n=i.index?i.toNonIndexed():i,s=n.attributes.position,r=s.count,o;if(s.isBufferAttribute===!0&&s.itemSize===3&&s.normalized===!1)o=s.array;else{o=new Float64Array(r*3);for(let E=0;E<r;E++)o[3*E+0]=s.getX(E),o[3*E+1]=s.getY(E),o[3*E+2]=s.getZ(E)}let a=Math.cos(t),A=(1+1e-10)/e,l=r/3,c=new Float64Array(l*3);for(let E=0;E<l;E++){let _=9*E,m=o[_+0],x=o[_+1],M=o[_+2],v=o[_+3],S=o[_+4],U=o[_+5],B=o[_+6],P=o[_+7],D=o[_+8],k=B-v,F=P-S,O=D-U,N=m-v,W=x-S,Q=M-U,j=F*Q-O*W,Y=O*N-k*Q,G=k*W-F*N,dt=1/(Math.sqrt(j*j+Y*Y+G*G)||1);c[3*E+0]=j*dt,c[3*E+1]=Y*dt,c[3*E+2]=G*dt}let u=new Int32Array(r),h=new Float64Array(r*3),p=1;for(;p<r*2;)p<<=1;let g=p-1,w=new Int32Array(p),f=0;for(let E=0;E<r;E++){let _=3*E,m=Math.trunc(o[_+0]*A),x=Math.trunc(o[_+1]*A),M=Math.trunc(o[_+2]*A),v=(Math.imul(m,73856093)^Math.imul(x,19349663)^Math.imul(M,83492791))&g;for(;;){let S=w[v];if(S===0){let B=3*f;h[B+0]=m,h[B+1]=x,h[B+2]=M,w[v]=f+1,u[E]=f++;break}let U=3*(S-1);if(h[U+0]===m&&h[U+1]===x&&h[U+2]===M){u[E]=S-1;break}v=v+1&g}}let d=new Int32Array(f+1);for(let E=0;E<r;E++)d[u[E]+1]++;for(let E=0;E<f;E++)d[E+1]+=d[E];let y=new Int32Array(r),R=d.slice(0,f);for(let E=0;E<l;E++){let _=3*E;y[R[u[_+0]]++]=E,y[R[u[_+1]]++]=E,y[R[u[_+2]]++]=E}let T=new Float32Array(r*3);for(let E=0;E<l;E++){let _=3*E,m=c[_+0],x=c[_+1],M=c[_+2];for(let v=0;v<3;v++){let S=_+v,U=u[S],B=0,P=0,D=0;for(let F=d[U],O=d[U+1];F<O;F++){let N=3*y[F],W=c[N+0],Q=c[N+1],j=c[N+2];m*W+x*Q+M*j>a&&(B+=W,P+=Q,D+=j)}let k=1/(Math.sqrt(B*B+P*P+D*D)||1);T[3*S+0]=B*k,T[3*S+1]=P*k,T[3*S+2]=D*k}}return n.setAttribute("normal",new Fe(T,3,!1)),n}function mu(i,t,e=new Map){let n=i.isInterleavedBufferAttribute,s=n?i.data:i,r=n?s.stride:i.itemSize,o=n?e.get(s):void 0;if(o===void 0){let A=new s.array.constructor(t.length*r);for(let l=0;l<t.length;l++)for(let c=0;c<r;c++)A[l*r+c]=s.array[t[l]*r+c];o=n?new s.constructor(A,r,s.meshPerAttribute):new i.constructor(A,i.itemSize,i.normalized,i.meshPerAttribute),o.setUsage(s.usage),n&&e.set(s,o)}let a=n?new i.constructor(o,i.itemSize,i.offset,i.normalized):o;return a.name=i.name,n||(a.gpuType=i.gpuType),a}var[Vl,Wl]=(()=>{let[i,t]=(document.currentScript?.src||"").split("?");return[i.replace(/[^/]*$/,"robot/"),t?"?"+t:""]})(),z0=i=>{let t=i&32768?-1:1,e=i>>10&31,n=i&1023;return e?t*2**(e-15)*(1+n/1024):t*n*2**-24},vu=i=>{let t=new Map;return e=>(t.has(e)||t.set(e,i(e).catch(n=>{throw t.delete(e),n})),t.get(e))},V0=async i=>{let t=await fetch(Vl+i+Wl);if(!t.ok)throw Error(i);return t.arrayBuffer()},W0=vu(async i=>{let t=await V0(i+".bin"),e=new DataView(t).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,e))),s=4+e,r={};for(let[g,w]of Object.entries(n.mesh)){let f=new Uint16Array(t,s+w.o,w.n*3),d=new Float32Array(w.n*3);for(let R=0;R<d.length;R++)d[R]=w.lo[R%3]+f[R]/65535*w.sz[R%3];let y=new Ie;y.setAttribute("position",new Fe(d,3)),y.setIndex(new Fe(new Uint16Array(t,s+w.o+w.n*6,w.f*3),1)),r[g]=xu(wu(y,.7))}let o=n.net[0],a=new DataView(t,s+n.w),A=0,l=g=>{let w=new Float32Array(g);for(let f=0;f<g;f++,A+=4)w[f]=a.getFloat32(A,!0);return w},c=g=>{let w=new Float32Array(g);for(let f=0;f<g;f++,A+=2)w[f]=z0(a.getUint16(A,!0));return w},u=l(o),h=l(o),p=n.net.slice(1).map((g,w)=>({w:c(n.net[w]*g),b:c(g),a:new Float32Array(g)}));return{...n,geo:r,clip:{n:n.clip[0],go:n.clip[1],q:new Int16Array(t.slice(s+n.c))},think:g=>{let w=g.map((f,d)=>(f-u[d])*h[d]);return p.forEach(({w:f,b:d,a:y},R)=>{let T=w.length,E=y.length;y.set(d);for(let _=0;_<T;_++){let m=w[_],x=_*E;if(m)for(let M=0;M<E;M++)y[M]+=m*f[x+M]}if(R<3)for(let _=0;_<E;_++)y[_]/=1+Math.exp(-y[_]);w=y}),p}}}),Y0=vu(async()=>(await import(Vl+"mujoco.js"+Wl)).default({locateFile:i=>Vl+i+Wl})),Mu={go1:{name:"\uB85C\uBD07 \uAC1C",many:9,few:5,gap:.78,pace:.95,max:[1.45,1.4],eye:[.285,.045,.03],top:.3,see:[4.1,1.15],fly:[3.6,3.4],limit:.5},g1:{name:"\uC0AC\uB78C \uB85C\uBD07",many:5,few:3,gap:.95,pace:.62,max:[.95,.9],eye:[.075,.03,.435],top:.85,see:[4.9,1.25],fly:[2.6,2.6],limit:.7}},J0=[512,256,128],zl=896,Wr=new St("#ff8a3c"),K0=new St("#ffd9a8"),_u=new St("#9db8ff"),X0=new ee().makeRotationX(-Math.PI/2),q0=new ee().makeScale(1,-1,1),Z0=(i,t,e)=>{let n=new hn,s=new ee,r=new ee,o=new ee,a=new fn,A=gt(),l=gt(1,1,1),c=(g,w)=>new ze({color:g,metalness:w?.4:.75,roughness:.3,side:w?Le:$n,envMapIntensity:w?.12:1}),u={a:c("#d5dcee"),b:c("#2a3044"),ra:c("#141b38",!0),rb:c("#0a0d1c",!0)},h=i.parts.map(([g,w,f,d,y])=>{let R=y||/thigh|hip_pitch|knee|elbow|shoulder_roll/.test(w),T=new ve(i.geo[w],R?u.b:u.a,t),E=e?null:new ve(i.geo[w],R?u.rb:u.ra,t);for(let _ of[T,E])_&&(_.frustumCulled=!1,n.add(_));return T.castShadow=!e,{i:g,m:T,f:E,local:new ee().compose(gt(...f),new fn(d[1],d[2],d[3],d[0]),l)}}),p=i.bodies.map(()=>new ee);return{g:n,pose:p,body(g,w,f,d,y,R,T,E){p[g].compose(A.set(w,f,d),a.set(R,T,E,y).normalize(),l).premultiply(X0)},write(g,w=!0){for(let{i:f,m:d,f:y,local:R}of h)o.multiplyMatrices(p[f],R),w||o.makeScale(0,0,0),d.setMatrixAt(g,o),y&&y.setMatrixAt(g,s.multiplyMatrices(q0,o))},done(){for(let{m:g,f:w}of h)g.instanceMatrix.needsUpdate=!0,w&&(w.instanceMatrix.needsUpdate=!0)}}},yu=(i,t)=>{let e=Ge(i?30:44),n=i||t;e.bloom=[.34,.5,.82];let s="go1",r=Mu.go1,o=null,a=null,A=1,l=null,c=!1,u=0,h=0,p=!0,g=1,w=1,f=0,d=!1,y=0,R=0,T=0,E=0,_=new je("#ffffff",1.1),m=new je("#3b6bff",1.8),x=new jn("#ff9a55",0,14,1.4);e.scene.add(_,_.target,m,m.target,x),n||(_.castShadow=!0,_.shadow.mapSize.set(1024,1024),Object.assign(_.shadow.camera,{left:-4,right:4,top:4,bottom:-4,near:.5,far:14}),_.shadow.radius=4,_.shadow.bias=-8e-4,_.shadow.normalBias=.03),e.prep=it=>{e.scene.environment=ss(it),e.scene.environmentIntensity=n?1.9:1.15};let M=Array.from({length:8},()=>new de(0,0,9,0)),v=0,S=(it,I,C)=>{M[v].set(it,I,0,C),v=(v+1)%8},U=i?60:170,B=i?.14:.15,P=new Te(U*U,zr(`attribute float size; attribute vec3 tint; attribute float a; uniform float u; uniform vec4 w[8]; uniform vec2 c0; varying vec4 c;
    void main(){ vec4 q = modelMatrix * vec4(position, 1.); float d = length(q.xz - c0), hot = 0.; for (int i = 0; i < 8; i++) { float t = w[i].z; if (t > 2.2) continue; float e = length(q.xz - w[i].xy) - t * 4.2; float k = exp(-e * e * 5.) * pow(1. - t / 2.2, 1.6) * w[i].w; q.y += k * .42; hot += k; float h = exp(-pow(length(q.xz - w[i].xy), 2.) * 1.6) * pow(1. - t / 2.2, 2.) * w[i].w; hot += h; }
    vec4 p = viewMatrix * q; float f = exp(-d * d / 46.); vec3 cool = mix(vec3(.12,.26,.95), vec3(.75,.85,1.), min(1., hot * 1.2)); c = vec4(mix(cool, vec3(1.,.72,.45), clamp(hot - .8, 0., .8)), clamp(f * .5 + hot * f * 1.3, 0., 1.)); gl_Position = projectionMatrix * p; gl_PointSize = clamp(u * (13. + hot * 16.) / -p.z, 1.2, 13.); }`,{w:{value:M},c0:{value:new Ht}})),D=new St("#2f62ff");for(let it=0;it<U;it++)for(let I=0;I<U;I++)P.put((it-U/2)*B,0,(I-U/2)*B,3,D,1);P.done(),e.scene.add(P.o);let k=new ue(new Ze(14,14),new pr({opacity:.7}));k.rotation.x=-Math.PI/2,k.position.y=.002,k.receiveShadow=!0,n||e.scene.add(k);let F=new Te(4200),O=new Oe(1700);e.scene.add(F.o,O.o),e.mats=[P.o.material,F.o.material];let N=Array.from({length:4},()=>{let it=new ue(new _n(1,48,24,0,6.2832,0,1.5708),new pe({transparent:!0,depthWrite:!1,side:Le,blending:We,uniforms:{a:{value:0}},vertexShader:"varying vec3 n; varying vec3 v; void main(){ vec4 p = modelViewMatrix * vec4(position,1.); n = normalize(normalMatrix * normal); v = normalize(-p.xyz); gl_Position = projectionMatrix * p; }",fragmentShader:`varying vec3 n; varying vec3 v; uniform float a; void main(){ float f = pow(1. - abs(dot(n, v)), 2.6); gl_FragColor = vec4(mix(vec3(.2,.36,1.), vec3(1.,.72,.5), a) * f, f * a * .5);
#include <colorspace_fragment>
}`}));return it.visible=!1,e.scene.add(it),{m:it,t:9}}),W=0,Q=[],j=[],Y=new Float32Array(zl);J0.forEach((it,I)=>{for(let C=0;C<it;C++){let z=1-2*(C+.5)/it,ct=Math.sqrt(1-z*z),rt=C*2.39996,wt=[1,.7,.4][I];Q.push(gt(Math.cos(rt)*ct*wt,z*wt,Math.sin(rt)*ct*wt))}});for(let it=0;it<620;it++){let I=Math.random()*512|0,C=512,z=9;for(let ct=0;ct<14;ct++){let rt=512+(Math.random()*384|0),wt=Q[I].distanceTo(Q[rt]);wt<z&&(z=wt,C=rt)}j.push([I,C])}let G=gt(),dt=gt(0,.3,0),xt=gt(3,1,3),q={x:0,y:0,a:0,turn:0},K=gt(),vt=.55,pt=0,yt=!1,Bt=[],nt=[],tt=[],Et=5,Rt=!1,te=async it=>{let I=await W0(it);if(it!==s)return;let C=i?1:t?5:Math.min(innerWidth,screen.width)<900?r.few:r.many;if(a&&e.scene.remove(a.g),o=I,A=C,a=Z0(I,C,i),e.scene.add(a.g),e.ready?.(),n)return;let z=await Y0();if(it!==s)return;let ct=z.MjModel.from_xml_string(I.xml.replace(/<body name="b\d".*?<\/body>/g,""));ct.opt.timestep=I.dt;let rt=Array.from({length:C},(wt,Mt)=>{let ot=new z.MjData(ct),At=Math.ceil((Math.sqrt(8*Mt+9)-3)/2),X=Mt-At*(At+1)/2,Ct=[-At*r.gap*.95,(X-At/2)*r.gap*1.15];return ot.qpos.set(I.q0),ot.qpos[0]=q.x+Ct[0],ot.qpos[1]=q.y+Ct[1],ot.qpos[2]+=.02,z.mj_forward(ct,ot),{data:ot,slot:Ct,la:new Float32Array(I.nu),ph:[0,Math.PI],wake:0,dead:0,from:null,wait:Mt*.06}});l&&(l.bots.forEach(wt=>wt.data.delete()),l.model.delete()),q.a=0,l={mj:z,model:ct,bots:rt,acc:0,live:C},p=!0,E=0,e.ready?.()},kt=it=>{s=it,r=Mu[it],c=!1,te(it).catch(()=>{c=!0,e.ready?.()})};kt("go1");let ne=it=>{it.from=Array.from(it.data.qpos),it.wake=.8,it.dead=0},re=(it,I)=>{let{mj:C,model:z}=l,{data:ct,la:rt,ph:wt}=it,Mt=ct.qpos,ot=ct.qvel,At=ct.sensordata,X=ct.site_xmat,Ct=o.imu*9,L=o.nu,at=[-X[Ct+6],-X[Ct+7],-X[Ct+8]],ht=ct.ctrl;if(it.wake>0){it.wake-=.02;let ft=1-ce(it.wake/.8,0,1),mt=ft*ft*(3-2*ft);for(let ut=2;ut<7+L;ut++)Mt[ut]=it.from[ut]+(o.q0[ut]-it.from[ut])*mt;Mt[2]+=Math.sin(ft*Math.PI)*.05;let _t=it.from[3]*o.q0[3]<0?-1:1;for(let ut=3;ut<7;ut++)Mt[ut]=it.from[ut]*_t*(1-mt)+o.q0[ut]*mt;let Nt=Math.hypot(Mt[3],Mt[4],Mt[5],Mt[6])||1;for(let ut=3;ut<7;ut++)Mt[ut]/=Nt;return ot.fill(0),ht.set(o.q0.slice(7)),rt.fill(0),C.mj_forward(z,ct),!1}if(!p||it.dead>.25)for(let ft=0;ft<L;ft++)ht[ft]=Mt[7+ft]-ot[6+ft]*.02;else{let ft=Math.atan2(2*(Mt[3]*Mt[6]+Mt[4]*Mt[5]),1-2*(Mt[5]**2+Mt[6]**2)),mt=Math.cos(q.a),_t=Math.sin(q.a),Nt=q.x+it.slot[0]*mt-it.slot[1]*_t-Mt[0],ut=q.y+it.slot[0]*_t+it.slot[1]*mt-Mt[1],Yt=Nt*mt+ut*_t,Ft=-Nt*_t+ut*mt,bt=q.a+ce(Ft*.9,-.9,.9)-ft;bt=Math.atan2(Math.sin(bt),Math.cos(bt));let Xt=it.wait>0?[0,0,0]:[ce(r.pace+Yt*.9,0,r.max[0])*Math.max(0,Math.cos(bt)),0,ce(bt*2,-r.max[1],r.max[1])];it.wait-=.02;let De=[At[o.lin],At[o.lin+1],At[o.lin+2],At[o.gyr],At[o.gyr+1],At[o.gyr+2],at[0],at[1],at[2]],qe=[];for(let we=0;we<L;we++)qe.push(Mt[7+we]-o.q0[7+we]);for(let we=0;we<L;we++)qe.push(ot[6+we]);for(let we=0;we<L;we++)qe.push(rt[we]);let Vs=o.think(Float32Array.from(s==="go1"?[...De,...qe,...Xt]:[...De,...Xt,...qe,Math.cos(wt[0]),Math.cos(wt[1]),Math.sin(wt[0]),Math.sin(wt[1])]));if(I){let we=0;for(let Ws=0;Ws<3;Ws++)for(let jr of Vs[Ws].a){let Ys=Math.min(1,Math.abs(jr)*.55);Ys>Y[we]&&(Y[we]=Ys),we++}}for(let we=0;we<L;we++)rt[we]=Math.tanh(Vs[3].a[we]),ht[we]=rt[we]*.5+o.q0[7+we];for(let we of[0,1])wt[we]=(wt[we]+.06*Math.PI)%(2*Math.PI)}return it.dead=p&&at[2]>-.5?it.dead+.02:0,it.dead>1.5&&(ne(it),T++),!0},se=(it,I,C=1)=>{R++,S(it,I,1.25*C),x.position.set(it,.7,I),x.intensity=11,y=.16*C,d||(f=.75);let z=N[W++%4];z.t=0,z.m.position.set(it,0,I),z.m.visible=!0;for(let ct=0;ct<420;ct++){let rt=st(6.283),wt=st(1.35,.1),Mt=st(7,1.2);nt.push({x:it,y:.06,z:I,vx:Math.cos(rt)*Math.cos(wt)*Mt,vy:Math.sin(wt)*Mt,vz:Math.sin(rt)*Math.cos(wt)*Mt,t:st(1.5,.5),hot:Math.random()<.55})}for(let ct=0;ct<26;ct++)tt.push({x:it+st(.3,-.3),y:st(.4),z:I+st(.3,-.3),vx:st(.7,-.7),vy:st(1.3,.3),vz:st(.7,-.7),t:st(1.6,.7)});if(l)for(let ct of l.bots){let rt=ct.data.qpos,wt=ct.data.qvel,Mt=rt[0]-it,ot=rt[1]+I,At=Math.hypot(Mt,ot)||.01,X=Math.max(0,1-At/2.5)**1.1*C;if(!(X<=0)){ct.wake=0,wt[0]+=Mt/At*X*r.fly[0],wt[1]+=ot/At*X*r.fly[0],wt[2]+=X*r.fly[1];for(let Ct=3;Ct<6;Ct++)wt[Ct]+=st(9,-9)*X}}},Tt=(it,I,C=1,z=0)=>{let ct=st(6.283);Bt.push({x:it,z:I,t:-z,big:C,sx:Math.cos(ct)*5+1,sz:Math.sin(ct)*5,h:10})},Qt=it=>{let I=st(6.283),C=st(it,.2);return[G.x+Math.cos(I)*C+Math.cos(q.a)*.5,G.z+Math.sin(I)*C-Math.sin(q.a)*.5]},H=it=>{let I=o.clip,C=o.bodies.length;for(let z=0;z<A;z++){let ct=it+z*17,rt=Math.floor(ct)%I.n,wt=(rt+1)%I.n,Mt=ct%1,ot=Math.ceil((Math.sqrt(8*z+9)-3)/2),At=z-ot*(ot+1)/2,X=-ot*r.gap*.95,Ct=(At-ot/2)*r.gap*1.15;for(let L=0;L<C;L++){let at=(rt*C+L)*7,ht=(wt*C+L)*7,ft=mt=>(I.q[at+mt]*(1-Mt)+I.q[ht+mt]*Mt)/8e3;a.body(L,ft(0)+X,ft(1)+Ct,ft(2),ft(3),ft(4),ft(5),ft(6)),L||oe(1)}a.write(z)}a.done()},$t=gt(),oe=it=>{for(let I of[-1,1])$t.set(r.eye[0],r.eye[1]*I,r.eye[2]).applyMatrix4(a.pose[s==="go1"?0:$()]),F.put($t.x,$t.y,$t.z,i?5:6,Zt,it),F.put($t.x,$t.y,$t.z,i?12:17,Wt,it*.6)},fe={},$=()=>fe[s]??(fe[s]=Math.max(0,o.names.indexOf("torso_link")));e.step=(it,I)=>{u+=it,h+=it,f-=it;let C=d||f>0?.16:1;w+=(C-w)*ye(it,C<w?14:3.5);let z=it*w;g+=((p?1:0)-g)*ye(it,p?2.2:5);for(let X=0;X<zl;X++)Y[X]*=Math.exp(-z*7);if(M.forEach(X=>{X.z+=z}),x.intensity*=Math.exp(-z*5),y*=Math.exp(-it*4),!a){F.done(),O.done();return}if(l){Et-=z,Et<0&&p&&!yt&&(Et=Rt?16:7.5,Tt(...Qt(1)),Rt=!1),q.turn+=(st(.5,-.5)-q.turn*.4)*z,q.a+=q.turn*.16*z;let X=0,Ct=performance.now();for(l.acc=Math.min(.05,l.acc+z);l.acc>=.02;){l.acc-=.02,l.bots.forEach((mt,_t)=>{if(_t<l.live&&re(mt,_t===0))for(let Nt=0;Nt<o.sub;Nt++)l.mj.mj_step(l.model,mt.data)});for(let mt=0;mt<l.live;mt++)for(let _t=mt+1;_t<l.live;_t++){let Nt=l.bots[mt].data,ut=l.bots[_t].data,Yt=Nt.qpos[0]-ut.qpos[0],Ft=Nt.qpos[1]-ut.qpos[1],bt=Math.hypot(Yt,Ft)||.01;if(bt<r.limit){let Xt=(r.limit-bt)*.22/bt;Nt.qvel[0]+=Yt*Xt,Nt.qvel[1]+=Ft*Xt,ut.qvel[0]-=Yt*Xt,ut.qvel[1]-=Ft*Xt}}}E+=((performance.now()-Ct)/1e3/it-E)*ye(it,.8),u>4&&E>.55&&l.live>3&&(l.live--,E=.3),G.set(0,0,0);let L=0,at=Math.cos(q.a),ht=Math.sin(q.a);l.bots.forEach((mt,_t)=>{if(_t>=l.live){a.write(_t,!1);return}let{xpos:Nt,xquat:ut,qpos:Yt}=mt.data;o.bodies.forEach((Ft,bt)=>a.body(bt,Nt[Ft*3],Nt[Ft*3+1],Nt[Ft*3+2],ut[Ft*4],ut[Ft*4+1],ut[Ft*4+2],ut[Ft*4+3])),a.write(_t),oe(mt.dead>.25?.15:Math.max(.04,g)),G.x+=Yt[0],G.z-=Yt[1],L++,X+=(q.x+mt.slot[0]*at-Yt[0])*at+(q.y+mt.slot[0]*ht-Yt[1])*ht}),a.done(),G.multiplyScalar(1/L),X/=L;let ft=p?r.pace*ce(1-X*.7,0,1):0;q.x+=at*ft*z,q.y+=ht*ft*z}else H(u*50),G.set(i?0:-.6,0,0);let ct=l?0:u*50/o.clip.n*o.clip.go;P.o.position.set(l?Math.round(G.x/B)*B:-(ct%B),0,l?Math.round(G.z/B)*B:0),P.o.material.uniforms.c0.value.set(G.x,G.z),k.position.set(G.x,.002,G.z),_.position.set(G.x+2,6,G.z+2),_.target.position.copy(G),m.position.set(G.x-4,2,G.z-5),m.target.position.copy(G),Bt=Bt.filter(X=>{if(X.t+=z,X.t<0)return!0;let Ct=Math.min(1,X.t/.5),L=1-Ct,at=ht=>[X.x+X.sx*ht,X.h*ht+.05,X.z+X.sz*ht];for(let ht=0;ht<46;ht++){let ft=L+ht*.014,[mt,_t,Nt]=at(ft),ut=1-ht/46;F.put(mt+st(.05,-.05)*ht/20,_t+st(.05,-.05)*ht/20,Nt,ht<3?30:17*ut+3,ht<2?Zt:ht<12?K0:Wr,ut)}for(let ht=0;ht<48;ht++){let ft=ht/48*6.283,mt=ft+.131,_t=.25+L*1.3;O.put(X.x+Math.cos(ft)*_t,.02,X.z+Math.sin(ft)*_t,Wr,Ct),O.put(X.x+Math.cos(mt)*_t,.02,X.z+Math.sin(mt)*_t,Wr,Ct)}return Ct<1?!0:(se(X.x,X.z,X.big),!1)}),nt=nt.filter(X=>(X.t-=z,X.vy-=8*z,X.x+=X.vx*z,X.y+=X.vy*z,X.z+=X.vz*z,X.y<.02&&(X.y=.02,X.vy*=-.35,X.vx*=.6,X.vz*=.6),F.put(X.x,X.y,X.z,X.hot?6:4,X.hot?Wr:_u,Math.min(1,X.t*1.6)),X.t>0)).slice(-1800),tt=tt.filter(X=>(X.t-=z,X.x+=X.vx*z,X.y+=X.vy*z,X.z+=X.vz*z,F.put(X.x,X.y,X.z,70+(1.6-X.t)*50,Wr,.035*Math.min(1,X.t)),X.t>0));for(let X of N)if(X.t<9){X.t+=z;let Ct=X.t/.8;X.m.visible=Ct<1,X.m.scale.setScalar(.2+3.6*(1-(1-Math.min(1,Ct))**2.4)),X.m.material.uniforms.a.value=Math.max(0,1-Ct)**1.4}if(i){e.cam.position.set(.62,.34,.98),e.cam.lookAt(.02,.19,0),F.done(),O.done();return}yt||(vt+=it*.05);let rt=I?1:ye(it,2.4),wt=e.far||1,[Mt,ot]=t?[2.5,.75]:r.see,At=gt(Math.sin(vt+1.1-q.a*-1),0,Math.cos(vt+1.1+q.a));if(xt.lerp(gt(G.x+At.x*Mt*wt,ot+pt,G.z+At.z*Mt*wt),rt),dt.lerp(gt(G.x,r.top*.95+(t?.05:-.02),G.z),I?1:ye(it,4)),e.cam.position.copy(xt).add(gt(st(y,-y),st(y,-y)*.6,st(y,-y))),e.cam.lookAt(dt),l){let X=2.05*(s==="g1"?1.15:1),Ct=gt(G.x-xt.x,0,G.z-xt.z).normalize();K.lerp(gt(G.x+Ct.x*5.4,1.25+r.top*.7,G.z+Ct.z*5.4),I||h<.2?1:ye(it,6));let L=Math.cos(h*.12),at=Math.sin(h*.12),ht=ft=>{let mt=Q[ft];return[K.x+(mt.x*L+mt.z*at)*X,K.y+mt.y*X,K.z+(mt.z*L-mt.x*at)*X]};for(let ft=0;ft<zl;ft++){let mt=Y[ft],[_t,Nt,ut]=ht(ft);F.put(_t,Nt,ut,3+mt*7,mt>.5?Zt:Wt,.1+g*(.2+mt*.7))}j.forEach(([ft,mt])=>{let _t=Math.min(1,Y[ft]*Y[mt]*1.6)*g+.035;O.put(...ht(ft),Wt,_t),O.put(...ht(mt),_u,_t)}),p&&l.bots.forEach((ft,mt)=>{if(mt>=l.live||ft.dead>.25)return;let _t=ft.data.qpos,Nt=Y[mt*41%128+768];O.put(K.x,K.y,K.z,Wt,(.1+Nt*.4)*g),O.put(_t[0],_t[2],-_t[1],Wt,.02)})}F.done(),O.done(),e.labels=[]},e.view=(it,I)=>{e.far=Math.max(1,1.05/(it/I))};let _e=new Zi,Pt=new cn(gt(0,1,0),0);return e.poke=(it,I)=>{Rt=!0,Et=16,_e.setFromCamera(new Ht(it,I),e.cam);let C=gt();_e.ray.intersectPlane(Pt,C)&&C.distanceTo(G)<7?Tt(C.x,C.z):Tt(...Qt(.5))},e.down=()=>{yt=!0},e.up=()=>{yt=!1},e.drag=(it,I)=>{vt-=it*2.2,pt=ce(pt+I*2,-.3,3)},e.buttons=[["\uC6B4\uC11D \uB5A8\uC5B4\uB728\uB9AC\uAE30",()=>{Rt=!0,Et=16,Tt(...Qt(.4),1.15)}],["\uC6B4\uC11D \uD37C\uBD93\uAE30",()=>{Rt=!0,Et=18;for(let it=0;it<7;it++)Tt(...Qt(2.2),.85,it*.22)}],["\uC2AC\uB85C\uBAA8\uC158",()=>{d=!d,f=0}],["\uC2E0\uACBD\uB9DD \uB044\uAE30",()=>{l&&(p=!p,p&&(l.bots.forEach(ne),S(G.x,G.z,1)))}],["\uC0AC\uB78C \uB85C\uBD07 \uBD80\uB974\uAE30",()=>{let it=s==="go1"?"g1":"go1";Bt=[],R=T=0,u=0,q.x=q.y=q.a=0,l&&(l.bots.forEach(I=>I.data.delete()),l.model.delete(),l=null),kt(it)}]],e.on=it=>it===2?d:it===3?!p:it===4?s==="g1":null,e.note=()=>c?`${r.name}\uC758 \uAC78\uC74C\uC744 \uB179\uD654\uD55C \uC7A5\uBA74\uC785\uB2C8\uB2E4`:l?p?`${r.name} ${l.live}\uB300\uAC00 \uC800\uB9C8\uB2E4 \uC2E0\uACBD\uB9DD\uC73C\uB85C \uAC77\uC2B5\uB2C8\uB2E4${R?`. \uC6B4\uC11D ${R}\uBC88, \uB2E4\uC2DC \uC77C\uC5B4\uC120 \uB85C\uBD07 ${T}\uB300`:""}`:"\uC2E0\uACBD\uB9DD\uC744 \uB044\uC790 \uBAA8\uB450 \uC4F0\uB7EC\uC84C\uC2B5\uB2C8\uB2E4. \uB2E4\uC2DC \uB204\uB974\uBA74 \uC77C\uC5B4\uC12D\uB2C8\uB2E4":`${r.name}\uC744 \uBD88\uB7EC\uC624\uB294 \uC911\uC785\uB2C8\uB2E4`,e.hint="\uC544\uBB34 \uB370\uB098 \uB204\uB974\uBA74 \uC6B4\uC11D\uC774 \uB5A8\uC5B4\uC9D1\uB2C8\uB2E4. \uB4A4\uC5D0 \uB72C \uAC83\uC740 \uB9E8 \uC55E \uB85C\uBD07\uC758 \uC2E0\uACBD\uB9DD\uC785\uB2C8\uB2E4.",e};var Yr=new J;function In(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),A=Math.PI/4;Yr.copy(t),Yr[n]=0,Yr.normalize();let l=.5*o/(o+a),c=1-Yr.angleTo(i)/A;return Math.sign(Yr[e])===1?c*l:a/(o+a)+l+l*(1-c)}var Pi=class i extends Qe{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let A=new J,l=new J,c=new J(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,h=this.attributes.normal.array,p=this.attributes.uv.array,g=u.length/6,w=new J,f=.5/o;for(let d=0,y=0;d<u.length;d+=3,y+=2)switch(A.fromArray(u,d),l.copy(A),l.x-=Math.sign(l.x)*f,l.y-=Math.sign(l.y)*f,l.z-=Math.sign(l.z)*f,l.normalize(),u[d+0]=c.x*Math.sign(A.x)+l.x*r,u[d+1]=c.y*Math.sign(A.y)+l.y*r,u[d+2]=c.z*Math.sign(A.z)+l.z*r,h[d+0]=l.x,h[d+1]=l.y,h[d+2]=l.z,Math.floor(d/g)){case 0:w.set(1,0,0),p[y+0]=In(w,l,"z","y",r,n),p[y+1]=1-In(w,l,"y","z",r,e);break;case 1:w.set(-1,0,0),p[y+0]=1-In(w,l,"z","y",r,n),p[y+1]=1-In(w,l,"y","z",r,e);break;case 2:w.set(0,1,0),p[y+0]=1-In(w,l,"x","z",r,t),p[y+1]=In(w,l,"z","x",r,n);break;case 3:w.set(0,-1,0),p[y+0]=1-In(w,l,"x","z",r,t),p[y+1]=1-In(w,l,"z","x",r,n);break;case 4:w.set(0,0,1),p[y+0]=1-In(w,l,"x","y",r,t),p[y+1]=1-In(w,l,"y","x",r,e);break;case 5:w.set(0,0,-1),p[y+0]=In(w,l,"x","y",r,t),p[y+1]=1-In(w,l,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var Sn=new St("#ffb04d"),g_=new St("#5a6385"),uA=new St("#8fb0ff"),Su=()=>{let i=Ge(34),t=46,e=.17,n=.52,s=7,r="ATGC",o={A:"T",T:"A",G:"C",C:"G"},a={A:new St("#2f62ff"),T:new St("#9fc0ff"),G:new St("#f2f5ff"),C:new St("#6a5cff")};i.bloom=[.4,.6,.72],xn(i);let A=gn(i,4.7,0,.1,.05),l=new hn;l.rotation.z=-.42,i.scene.add(l),i.prep=q=>{i.scene.environment=ss(q),i.scene.environmentIntensity=1};let c=new je("#fff",1.7),u=new je("#3b6bff",3.2),h=new jn("#ffb04d",0,4,1.6);c.position.set(2,3,4),u.position.set(-3,1,-4),c.castShadow=!0,c.shadow.mapSize.set(1024,1024),Object.assign(c.shadow.camera,{left:-2.4,right:2.4,top:3,bottom:-3,near:.5,far:10}),c.shadow.bias=-.002,c.shadow.normalBias=.02,l.add(h),i.scene.add(c,u);let p=q=>new mr({roughness:.22,metalness:.1,clearcoat:1,clearcoatRoughness:.15,...q}),g=t*s,w=new ve(new Pe(.062,.062,1,20,1,!0),p({iridescence:.7,iridescenceIOR:1.6}),g*2),f=new ve(new Ji(.034,1,5,14),p(),t*2),d=new ve(new _n(.088,24,18),p({metalness:.5}),t*2),y=new ue(new Xi(1.12,.035,20,110).rotateX(Math.PI/2),new ze({color:"#c8d3f2",roughness:.18,metalness:.95})),R=new ue(new Xi(1.075,.009,10,110).rotateX(Math.PI/2),new rn({color:"#5f8bff"})),T=new ue(new Ki(1.08,72).rotateX(-Math.PI/2),new pe({transparent:!0,depthWrite:!1,side:Le,blending:We,uniforms:{t:{value:0},c:{value:new St}},vertexShader:"varying vec3 p; void main(){ p = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",fragmentShader:`varying vec3 p; uniform float t; uniform vec3 c; void main(){ float r = length(p.xz), a = atan(p.z, p.x); float s = pow(fract((a + t * 2.2) / 6.2832), 5.); gl_FragColor = vec4(c, (.05 + s * .32) * smoothstep(.1, 1.05, r));
#include <colorspace_fragment>
}`})),E=new Te(1500),_=new be,m=gt(0,1,0),x=new St,M=gt(),v=gt(),S=gt();for(let q of[w,f,d])q.frustumCulled=!1,q.castShadow=q.receiveShadow=!0;l.add(w,f,d,y,R,T,E.o),i.mats=[E.o.material];let U=q=>{let K=r[Math.random()*4|0],vt=K;if(q)for(;vt===K;)vt=r[Math.random()*4|0];return{ref:K,s:vt,read:!1,seen:0}},B=Array.from({length:t},()=>U(Math.random()<.035)),P=0,D=0,k=0,F=0,O=0,N=0,W=0,Q=null,j=[],Y="",G=Array.from({length:420},()=>[st(7,-7),st(7,-7),st(2,-8),st(6,1.5),st(.5,.08),st(6)]),dt=(q,K,vt)=>{let pt=(q-t/2-P)*e,yt=Math.exp(-((pt*2.6)**2)),Bt=q*.598-P*.598+D+K*2.45,nt=n*(1+yt*.55);return vt.set(Math.cos(Bt)*nt,pt,Math.sin(Bt)*nt)},xt=(q,K,vt,pt,yt=1,Bt=1)=>{S.subVectors(pt,vt);let nt=S.length();_.position.copy(vt).addScaledVector(S,.5),_.quaternion.setFromUnitVectors(m,S.divideScalar(nt||1)),_.scale.set(yt,nt*Bt,yt),_.updateMatrix(),q.setMatrixAt(K,_.matrix)};return i.step=q=>{for(O+=q,N-=q,W*=Math.exp(-q*1.6),D+=q*.22,P+=q*(N>0?8:1.7)*(W>.4?.1:1);P>=1;)P--,D+=.598,B.shift(),B.push(U(Math.random()<.035));D-=0;for(let K=0;K<2;K++)for(let vt=0;vt<g;vt++)dt(vt/s,K,M),dt((vt+1)/s,K,v),xt(w,K*g+vt,M,v,1,1.05),x.set(K?"#e8edfb":"#1f4ff0").multiplyScalar(M.y<0?1:.8),w.setColorAt(K*g+vt,x);B.forEach((K,vt)=>{let pt=(vt-t/2-P)*e,yt=Math.exp(-((pt*2.6)**2)),Bt=K.read&&K.s!==K.ref;if(K.y=pt,K.seen*=Math.exp(-q*1.6),!K.read&&pt<0&&(K.read=!0,k++,K.seen=1,Y=(Y+K.s).slice(-9),K.s!==K.ref)){F++,W=1,Q=K;for(let tt=0;tt<130;tt++){let Et=st(6.283),Rt=st(2.2,.3);j.push({p:gt(st(.3,-.3),0,st(.3,-.3)),v:gt(Math.cos(Et)*Rt,st(.8,-.8),Math.sin(Et)*Rt),t:st(1.4,.4)})}}dt(vt,0,M),dt(vt,1,v);let nt=M.clone().add(v).multiplyScalar(.5);[M,v].forEach((tt,Et)=>{let Rt=Et?o[K.s]:K.s,te=tt.clone().lerp(nt,.93-yt*.42),kt=vt*2+Et;xt(f,kt,tt,te,Bt?1.7:1,.86),x.copy(Bt?Sn:a[Rt]),Bt?x.multiplyScalar(2.6):x.multiplyScalar(K.read?1:.7).lerp(Zt,K.seen*.6),f.setColorAt(kt,x),_.position.copy(tt),_.quaternion.identity(),_.scale.setScalar(Bt?1.25:1),_.updateMatrix(),d.setMatrixAt(kt,_.matrix),x.copy(Bt?Sn:Et?Zt:Wt),Bt&&x.multiplyScalar(1.8),d.setColorAt(kt,x)})});for(let K of[w,f,d])K.instanceMatrix.needsUpdate=!0,K.instanceColor.needsUpdate=!0;h.intensity=W*14,T.material.uniforms.t.value=O,x.copy(Wt).lerp(Sn,ce(W*2,0,1)),T.material.uniforms.c.value.copy(x),R.material.color.copy(x).multiplyScalar(2.2),y.scale.setScalar(1+W*.03);for(let K=0;K<26;K++){let vt=K/26*6.283+O*.5;E.put(Math.cos(vt)*1.12,.045,Math.sin(vt)*1.12,4,Zt,.5+.5*Math.sin(K*1.7+O*6))}G.forEach(([K,vt,pt,yt,Bt,nt])=>E.put(K+Math.sin(O*.2+nt)*.2,vt+Math.cos(O*.17+nt)*.2,pt,yt,nt>5?uA:Wt,Bt*.6)),j=j.filter(K=>(K.t-=q,K.v.multiplyScalar(Math.exp(-q*1.2)),K.p.addScaledVector(K.v,q),E.put(K.p.x,K.p.y,K.p.z,5,K.t>.8?Zt:Sn,Math.min(1,K.t*2)),K.t>0)),E.done(),A(q),l.updateMatrixWorld(),i.labels=[{v:gt(1.18,.1,0).applyAxisAngle(m,Math.atan2(i.cam.position.x,i.cam.position.z)).applyMatrix4(l.matrixWorld).add(gt(-.35,.28,0)),text:W>.08&&Q?`\uBCC0\uC774 \uBC1C\uACAC, ${Q.ref}\uAC00 ${Q.s}\uB85C \uBC14\uB01C`:Y,a:1}]},i.poke=(q,K)=>{let vt=gt(),pt=null,yt=.14;if(B.forEach(Bt=>{if(Bt.read)return;vt.set(0,Bt.y,0).applyMatrix4(l.matrixWorld).project(i.cam);let nt=Math.hypot((vt.x-q)*i.cam.aspect*.4,vt.y-K);nt<yt&&(yt=nt,pt=Bt)}),pt)for(;pt.s===pt.ref;)pt.s=r[Math.random()*4|0]},i.buttons=[["\uBCC0\uC774 \uC2EC\uAE30",()=>{let q=B.filter(K=>!K.read&&K.s===K.ref)[2+Math.random()*4|0];if(q)for(;q.s===q.ref;)q.s=r[Math.random()*4|0]}],["\uBE68\uB9AC \uC77D\uAE30",()=>{N=5}]],i.note=()=>`\uAC00\uC0C1\uC758 \uC5FC\uAE30 ${k.toLocaleString("ko")}\uAC1C\uB97C \uC77D\uC5B4 \uAE30\uC900\uACFC \uB2E4\uB978 \uACF3 ${F}\uAC1C\uB97C \uCC3E\uC558\uC2B5\uB2C8\uB2E4`,i.hint="\uD55C \uC30D\uC529 \uD480\uC5B4 \uC77D\uACE0 \uAE30\uC900 \uC11C\uC5F4\uACFC \uBE44\uAD50\uD569\uB2C8\uB2E4. \uACE0\uB9AC \uC704\uCABD\uC744 \uB204\uB974\uBA74 \uBCC0\uC774\uAC00 \uC0DD\uAE41\uB2C8\uB2E4.",i},Cu=()=>{let i=Ge(38),t=9,e=170;i.bloom=[.6,.55,.1],xn(i);let n=gn(i,5.4,-.35,.3,.07),s=Array.from({length:t},(E,_)=>{let m=1-2*(_+.5)/t,x=Math.sqrt(1-m*m),M=_*2.4;return gt(Math.cos(M)*x,m*.8,Math.sin(M)*x).multiplyScalar(1.25)}),r=Array.from({length:e},(E,_)=>({p:s[_%t].clone().add(gt(st(),st(),st()).subScalar(.5).normalize().multiplyScalar(st(.5,.12))),near:[],f:0,bad:0})),o=[];r.forEach((E,_)=>{if(r.map((m,x)=>[E.p.distanceTo(m.p),x]).sort((m,x)=>m[0]-x[0]).slice(1,4).forEach(([,m])=>{E.near.push(m),(_<m||!r[m].near.includes(_))&&o.push([_,m])}),_%7===0){let m=Math.random()*e|0;m!==_&&(E.near.push(m),o.push([_,m]))}});let a=new Te(2600),A=new Oe(o.length*2+900);i.scene.add(A.o,a.o),i.mats=[a.o.material];let l=[],c=[],u=[],h=[],p=0,g=2.5,w=0,f=0,d=gt(),y=(E,_,m,x)=>{l.push({a:E,b:_,won:m,t:0,v:1/ce(r[E].p.distanceTo(r[_].p)*.75,.22,1.1),gang:x})},R=E=>{let _=[E??Math.random()*e|0];for(;_.length<6;){let m=Math.random()*e|0;_.includes(m)||_.push(m)}h.push(_),y(_[0],_[1],st(9e6,5e6),{r:_,i:0})},T=E=>{let _=(m,x,M,v)=>{if(v.length>7)return null;for(let S=c.length-1;S>=0;S--){let U=c[S];if(U.b!==m||U.time>=x||Math.abs(U.won/M-1)>.06||v.includes(U))continue;let B=[U,...v];if(U.a===E.b&&B.length>3)return B;let P=_(U.a,U.time,U.won,B);if(P)return P}return null};return _(E.a,E.time,E.won,[E])};return i.step=E=>{p+=E,g-=E,g<0&&(g=6.5,h.length||R());for(let M=0;M<E*46;M++)if(Math.random()<E*46-M){let v=Math.random()*e|0;y(v,r[v].near[Math.random()*r[v].near.length|0],10**st(6.6,3.7))}let _=l;l=[],l=_.filter(M=>{M.t+=E*M.v;let v=r[M.a].p,S=r[M.b].p;for(let P=0;P<(M.gang?8:4);P++){let D=M.t-P*.045;if(D<0)break;d.lerpVectors(v,S,D),a.put(d.x,d.y,d.z,(M.gang?6:3.6)-P*.4,P?Wt:Zt,(1-P/8)*.9)}if(M.t<1)return!0;w++,r[M.b].f=1;let U={a:M.a,b:M.b,won:M.won,time:p};c.push(U);let B=T(U);if(B&&(f++,u.push({loop:B,t:7}),B.forEach(P=>{r[P.a].bad=7})),M.gang){let{r:P,i:D}=M.gang;D<P.length-1?y(P[D+1],P[(D+2)%P.length],M.won*st(.995,.975),{r:P,i:D+1}):h=h.filter(k=>k!==P)}return!1}).concat(l),c=c.filter(M=>p-M.time<9),o.forEach(([M,v])=>{A.put(r[M].p.x,r[M].p.y,r[M].p.z,Wt,.17),A.put(r[v].p.x,r[v].p.y,r[v].p.z,Wt,.17)}),u=u.filter(M=>{M.t-=E;let v=Math.min(1,M.t,(7-M.t)*4);return M.loop.forEach(S=>{let U=r[S.a].p,B=r[S.b].p;for(let P=-1;P<2;P++)A.put(U.x+P*.006,U.y,U.z,Sn,v),A.put(B.x+P*.006,B.y,B.z,Sn,v);for(let P=0;P<5;P++)d.lerpVectors(U,B,(p*.8+P/5)%1),a.put(d.x,d.y,d.z,4,Sn,v)}),M.t>0}),r.forEach(M=>{M.f*=Math.exp(-E*4),M.bad-=E;let v=M.bad>0;a.put(M.p.x,M.p.y,M.p.z,v?13:6+M.f*5,v?Sn:M.f>.4?Zt:uA,v?1:.7+M.f*.3)}),a.done(),A.done(),n(E);let x=u.at(-1);i.labels=x?[{v:r[x.loop[0].a].p.clone().add(gt(0,.12,0)),text:`${Math.round(x.loop[0].won/1e4).toLocaleString("ko")}\uB9CC \uC6D0\uC774 ${x.loop.length}\uACF3\uC744 \uB3CC\uC544 \uC81C\uC790\uB9AC\uB85C`,a:Math.min(1,x.t)}]:[]},i.poke=(E,_)=>{let m=-1,x=.16;r.forEach((M,v)=>{d.copy(M.p).project(i.cam);let S=Math.hypot((d.x-E)*i.cam.aspect,d.y-_);S<x&&(x=S,m=v)}),m>=0&&R(m)},i.buttons=[["\uB3C8\uC138\uD0C1 \uC2DC\uCF1C \uBCF4\uAE30",()=>R()]],i.note=()=>`\uAC00\uC0C1 \uAC70\uB798 ${w.toLocaleString("ko")}\uAC74\uC5D0\uC11C \uC218\uC0C1\uD55C \uACE0\uB9AC ${f}\uAC1C\uB97C \uCC3E\uC558\uC2B5\uB2C8\uB2E4`,i.hint="\uC544\uBB34 \uACC4\uC88C\uB098 \uB204\uB974\uBA74 \uADF8\uACF3\uC5D0\uC11C \uB3C8\uC138\uD0C1\uC774 \uC2DC\uC791\uB429\uB2C8\uB2E4. \uBA87 \uCD08 \uC548\uC5D0 \uB4E4\uD0B5\uB2C8\uB2E4.",i},an=(i,t,e,n,s,r,o,a=0)=>gi((a?new Pi(i,t,e,2,a).deleteAttribute("uv"):new Qe(i,t,e).toNonIndexed().deleteAttribute("uv")).translate(n,s,r),o),hA=(i,t,e,n,s,r,o=i)=>gi(new Pe(o,i,t,24).toNonIndexed().deleteAttribute("uv").translate(e,n,s),r),j0=(i,t,e,n=1)=>Array.from({length:i},(s,r)=>{let o=(r/(i-1)-.5)*t*.86;return[an(t/i*.45,.012,.03,o,.008,e/2+.012,"#dfe5f2"),an(t/i*.45,.012,.03,o,.008,-e/2-.012,"#dfe5f2")]}).flat(),Eu={cpu:()=>[an(.36,.025,.36,0,.0125,0,"#0e2a1f"),an(.27,.035,.27,0,.042,0,"#cfd6e4",.008),an(.2,.002,.012,0,.061,-.06,"#6d7690"),an(.14,.002,.012,0,.061,-.03,"#6d7690")],mem:()=>[an(.21,.035,.11,0,.024,0,"#14161d",.006),...j0(9,.21,.11),an(.1,.001,.012,-.02,.042,-.015,"#8b93a8"),an(.06,.001,.01,-.04,.042,.015,"#8b93a8"),hA(.007,.002,.085,.042,.035,"#8b93a8")],can:()=>[hA(.045,.02,0,.01,0,"#101218"),hA(.042,.1,0,.07,0,"#d9dfeb"),gi(new Pe(.0425,.0425,.1,24,1,!0,0,1).toNonIndexed().deleteAttribute("uv").translate(0,.0702,0),"#1c2433")],chip:()=>[an(.026,.018,.03,0,.01,0,"#1a1c22"),an(.01,.019,.031,-.017,.01,0,"#dfe5f2"),an(.01,.019,.031,.017,.01,0,"#dfe5f2")],coil:()=>[an(.1,.06,.1,0,.03,0,"#3a3f4c",.012),hA(.034,.003,0,.061,0,"#565d70")],fin:()=>[an(.3,.02,.14,0,.012,0,"#8e98b0"),...Array.from({length:9},(i,t)=>an(.012,.1,.14,(t-4)*.034,.07,0,"#aeb8d0"))]},En=[["cpu",-.02,.02],["mem",.4,-.27],["mem",.4,-.09],["mem",.4,.09],["mem",.4,.27],["fin",-.05,-.32],...[-.3,-.18,-.06].map(i=>["can",-.53,i]),["can",-.42,-.3],["can",-.42,-.18],["coil",-.5,.12],["coil",-.5,.27],["coil",-.36,.27],...Array.from({length:9},(i,t)=>["chip",-.22+t*.055,.27]),...Array.from({length:9},(i,t)=>["chip",-.22+t*.055,.33]),...Array.from({length:6},(i,t)=>["chip",.235,-.16+t*.055]),...Array.from({length:6},(i,t)=>["chip",-.28,-.16+t*.055])],$0=()=>{let i=document.createElement("canvas"),t=i.width=1024,e=i.height=704,n=i.getContext("2d"),s=a=>(a/1.32+.5)*t,r=a=>(a/.9+.5)*e;n.fillStyle="#0d2a86",n.fillRect(0,0,t,e),n.lineWidth=3;for(let a=0;a<150;a++){let A=En[a*7%En.length],l=En[(a*11+3)%En.length],c=s(A[1])+(a%9-4)*7,u=r(A[2])+(a%5-2)*7,h=s(l[1])+(a%7-3)*7,p=r(l[2]),g=Math.min(Math.abs(h-c),Math.abs(p-u))*.8;n.strokeStyle=a%4?"#2653c8":"#4a7cf5",n.beginPath(),n.moveTo(c,u),n.lineTo(c,p-Math.sign(p-u)*g),n.lineTo(c+Math.sign(h-c)*g,p),n.lineTo(h,p),n.stroke(),n.fillStyle="#d9b56c",n.beginPath(),n.arc(c,u,5,0,7),n.arc(h,p,5,0,7),n.fill()}En.forEach(([a,A,l])=>{let[c,u]={cpu:[.42,.42],mem:[.25,.17],can:[.11,.11],chip:[.05,.04],coil:[.12,.12],fin:[.33,.17]}[a];n.fillStyle="#0d2a86",n.fillRect(s(A)-c/2.64*t,r(l)-u/1.8*e,c/1.32*t,u/.9*e),n.strokeStyle="#dfe8ff",n.lineWidth=2,n.strokeRect(s(A)-c/2.64*t,r(l)-u/1.8*e,c/1.32*t,u/.9*e),n.fillStyle="#d9b56c";for(let h of[-1,1])n.fillRect(s(A)+h*c*200-6,r(l)-8,12,16)}),n.fillStyle="#dfe8ff",n.font="700 26px Pretendard, sans-serif",n.fillText("MJU-SW REV.3",s(-.62),r(.42));for(let[a,A]of[[36,36],[t-36,36],[36,e-36],[t-36,e-36]])n.fillStyle="#d9b56c",n.beginPath(),n.arc(a,A,20,0,7),n.fill(),n.fillStyle="#05070f",n.beginPath(),n.arc(a,A,11,0,7),n.fill();let o=new Yi(i);return o.colorSpace=ln,o.anisotropy=8,o},Bu=()=>{let i=Ge(32),t=7,e=1.85,n=En.length,s=-.6,r=gt(.75,.95,-.45),o=gt(.95,.5,-1.25),a=gt(1.9,.75,-1.75);i.bloom=[.2,.4,.95],xn(i);let A=gn(i,4.3,.18,.52,0,.3),l=!1;i.prep=Tt=>{i.scene.environment=ss(Tt),i.scene.environmentIntensity=1.5};let c=new je("#fff",3.4),u=new je("#5f8bff",3),h=new jn("#ff9a3c",0,3,1.4);c.position.set(2.2,4,2.4),u.position.set(-3,2,-4),h.position.set(s,.7,0),c.castShadow=!0,c.shadow.mapSize.set(2048,2048),Object.assign(c.shadow.camera,{left:-3.4,right:3.4,top:2.4,bottom:-2.4,near:.5,far:10}),c.shadow.bias=-8e-4,c.shadow.normalBias=.012,c.shadow.radius=3,i.scene.add(c,u,h);let p=(Tt={})=>new ze({roughness:.34,metalness:.55,...Tt}),g=(Tt,Qt)=>{let H=new ue(Tt,Qt);return H.castShadow=H.receiveShadow=!0,i.scene.add(H),H},w=new ve(new Pi(1.32,.035,.9,2,.012),[p({color:"#0d2a86"})][0],t),f=new ve(new Ze(1.3,.88).rotateX(-Math.PI/2).translate(0,.0185,0),p({map:$0(),roughness:.38,metalness:.35}),t),d=new ve(Vr(Array.from({length:26},(Tt,Qt)=>an(.022,.004,.06,(Qt-12.5)*.032,.0195,.412,"#ffcf7a"))),p({vertexColors:!0,roughness:.2,metalness:.9}),t),y=Object.keys(Eu).map(Tt=>{let Qt=En.map(($t,oe)=>[$t,oe]).filter(([$t])=>$t[0]===Tt).map(([,$t])=>$t),H=new ve(Vr(Eu[Tt]().map($t=>$t.index?$t.toNonIndexed():$t)),p({vertexColors:!0,roughness:Tt==="mem"?.45:.3,metalness:Tt==="mem"||Tt==="chip"?.25:.7}),t*Qt.length);return{at:Qt,m:H}});for(let Tt of[w,f,d,...y.map(Qt=>Qt.m)])Tt.frustumCulled=!1,Tt.castShadow=Tt!==f,Tt.receiveShadow=!0,i.scene.add(Tt);let R=p({color:"#323a52",roughness:.45}),T=p({color:"#b9c3da",roughness:.25,metalness:.85}),E=new ze({color:"#12141b",roughness:.85}),_=g(new Qe(16,.06,1.16),E);_.position.y=-.05;for(let Tt of[-1,1])g(new Pi(16,.16,.09,2,.02),T).position.set(0,-.06,Tt*.635),g(new Qe(16,.5,.03),R).position.set(0,-.36,Tt*.6),g(new Pi(.16,1.15,.14,3,.03),R).position.set(s,.42,Tt*.74);g(new Pi(.26,.2,1.66,3,.04),R).position.set(s,1.03,0);let m=g(new Qe(.03,.012,1.1),new rn);m.castShadow=!1,m.position.set(s,.925,0);let x=new ve(new Qe(.035,.012,1.12),p({color:"#272c3b",roughness:.6}),60);x.receiveShadow=!0,i.scene.add(x);let M=new ue(new Ze(1.1,.92).rotateY(Math.PI/2),new pe({transparent:!0,depthWrite:!1,side:Le,blending:We,uniforms:{t:{value:0},c:{value:new St}},vertexShader:"varying vec2 q; void main(){ q = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",fragmentShader:`varying vec2 q; uniform float t; uniform vec3 c; void main(){ float s = .5 + .5 * sin(q.x * 120. + sin(q.y * 9. - t * 7.) * 2.); gl_FragColor = vec4(c, (.13 + .2 * s * s) * (.35 + .65 * q.y) + exp(-q.y * 26.) * .9);
#include <colorspace_fragment>
}`}));M.position.set(s,.46,0),i.scene.add(M);let v=p({color:"#8b95ae",roughness:.42,metalness:.3}),S=g(new Pe(.17,.24,.9,40),R),U=g(new _n(.17,32,24),v),B=g(new Ji(.085,.72,8,24),v),P=g(new Pe(.11,.11,.24,32),R),D=g(new Ji(.062,.74,8,24),v),k=g(new Pe(.055,.055,.2,24),R),F=g(new Pe(.11,.16,.05,32),T),O=g(new Xi(.115,.008,10,48).rotateX(Math.PI/2),new rn);S.position.set(o.x,.02,o.z),U.position.copy(o);let N=new Oe(1800),W=new Te(1300),Q=new be,j=new ee,Y=new ee,G=new St,dt=gt(0,1,0),xt=r.clone(),q=gt(),K=gt(),vt=gt(),pt=gt();i.scene.add(N.o,W.o),i.mats=[W.o.material];let yt=Tt=>{let Qt=Array(n).fill(!0);return l&&Math.random()<.25&&(Qt[Math.random()*14|0]=!1),{x:Tt,y:0,z:0,vy:0,r:0,has:Qt,seen:Array(n).fill(0),done:!1,bad:!1,held:!1,out:!1}},Bt=Array.from({length:t},(Tt,Qt)=>yt((Qt-t/2)*e)),nt=[],tt=0,Et=0,Rt=0,te=0,kt=0,ne=0;l=!0;let re=(Tt,Qt,H)=>{pt.subVectors(H,Qt).normalize(),Tt.position.copy(Qt).add(H).multiplyScalar(.5),Tt.quaternion.setFromUnitVectors(dt,pt)};i.step=Tt=>{tt+=Tt,Et-=Tt,kt-=Tt;let Qt=Bt.find($=>$.bad&&!$.out),H=Qt&&!Qt.held&&Qt.x>1.35?0:Et>0?2.2:.62;if(ne+=H*Tt,h.intensity=Math.max(0,kt)*3,!Qt)q.copy(r);else if(Qt.held)q.copy(a),xt.z>-.9&&xt.y<.55&&q.set(xt.x,.8,xt.z-.1),xt.distanceTo(a)<.16&&(Qt.held=!1,Qt.out=!0,Qt.vy=0);else{let $=Math.hypot(xt.x-Qt.x,xt.z)<.16;q.set(Qt.x+H*.12,$?.09:.42,0),$&&xt.y<.13&&(Qt.held=!0)}xt.lerp(q,ye(Tt,Qt&&!Qt.held?7:4.2)),Bt.forEach(($,_e)=>{$.held?($.x=xt.x,$.y=xt.y-.085,$.z=xt.z):$.out?($.vy-=7*Tt,$.y+=$.vy*Tt,$.r+=Tt*2.4):$.x+=H*Tt;for(let Pt=0;Pt<n;Pt++)!$.seen[Pt]&&$.x+En[Pt][1]>s?$.seen[Pt]=1:$.seen[Pt]>.02&&($.seen[Pt]=Math.max(.02,$.seen[Pt]-Tt*.8));if(!$.done&&$.x>s+.7&&($.done=!0,$.has.some(Pt=>!Pt)?($.bad=!0,te++,kt=2):Rt++),$.x>t/2*e+.4||$.y<-4){let Pt=Math.min(...Bt.filter(it=>it!==$&&!it.out&&!it.held).map(it=>it.x));Bt[_e]=$=yt(Pt-e)}Q.position.set($.x,$.y,$.z),Q.rotation.set(-$.r,0,$.r*.4),Q.scale.setScalar(1),Q.updateMatrix(),j.copy(Q.matrix);for(let Pt of[w,f,d])Pt.setMatrixAt(_e,j);y.forEach(({at:Pt,m:it})=>Pt.forEach((I,C)=>{let[,z,ct]=En[I],rt=$.seen[I];Q.position.set(z,.019,ct),Q.rotation.set(0,0,0),Q.scale.setScalar($.has[I]?1:0),Q.updateMatrix();let wt=_e*Pt.length+C;it.setMatrixAt(wt,Y.multiplyMatrices(j,Q.matrix)),it.setColorAt(wt,G.copy(Zt).lerp(uA,rt>.02?rt:0).multiplyScalar(1+(rt>.02?rt*2.2:0)))}));for(let Pt=0;Pt<14;Pt++){let it=$.seen[Pt],I=!$.has[Pt]&&it&&!$.out,[C,z,ct]=En[Pt];if(!I&&it<.05)continue;let[rt,wt,Mt]={cpu:[.2,.09,.2],mem:[.13,.06,.085],can:[.06,.14,.06],coil:[.065,.08,.065],fin:[.17,.15,.09]}[C],ot=I?1:it*.9,At=I?Sn:uA,X=$.x+z,Ct=$.y+.02,L=$.z+ct;for(let at of I?[0,.004,wt,wt+.004]:[0,wt])for(let[ht,ft,mt,_t]of[[-1,-1,1,-1],[1,-1,1,1],[1,1,-1,1],[-1,1,-1,-1]])N.put(X+ht*rt,Ct+at,L+ft*Mt,At,ot),N.put(X+mt*rt,Ct+at,L+_t*Mt,At,ot);for(let[at,ht]of[[-1,-1],[1,-1],[1,1],[-1,1]])N.put(X+at*rt,Ct,L+ht*Mt,At,ot),N.put(X+at*rt,Ct+wt,L+ht*Mt,At,ot);I&&W.put(X,Ct+wt/2,L,60,Sn,.25+.15*Math.sin(tt*9))}});for(let $ of[w,f,d])$.instanceMatrix.needsUpdate=!0;y.forEach(({m:$})=>{$.instanceMatrix.needsUpdate=!0,$.instanceColor.needsUpdate=!0});for(let $=0;$<60;$++)Q.position.set(($-30)*.24+ne%.24,-.018,0),Q.rotation.set(0,0,0),Q.scale.setScalar(1),Q.updateMatrix(),x.setMatrixAt($,Q.matrix);x.instanceMatrix.needsUpdate=!0,G.copy(Wt).lerp(Sn,ce(kt,0,1)),M.material.uniforms.c.value.copy(G),M.material.uniforms.t.value=tt,m.material.color.copy(G).multiplyScalar(2.6),O.material.color.copy(Qt?Sn:Wt).multiplyScalar(2.2),K.copy(xt),K.y+=.3,pt.subVectors(K,o);let $t=Math.min(1.74,pt.length()),oe=.88,fe=Math.sqrt(Math.max(0,oe*oe-$t*$t/4));pt.normalize(),vt.copy(dt).addScaledVector(pt,-pt.y).normalize(),vt.multiplyScalar(fe).addScaledVector(pt,$t/2).add(o),re(B,o,vt),re(D,vt,K),P.position.copy(vt),pt.subVectors(K,o).setY(0).normalize(),P.quaternion.setFromUnitVectors(dt,gt(-pt.z,0,pt.x)),k.position.set(xt.x,xt.y+.17,xt.z),F.position.set(xt.x,xt.y+.045,xt.z),O.position.set(xt.x,xt.y+.08,xt.z),N.done(),nt=nt.filter($=>($.t-=Tt,$.vy-=6*Tt,$.x+=$.vx*Tt,$.y+=$.vy*Tt,$.z+=$.vz*Tt,W.put($.x,$.y,$.z,4.5,Sn,Math.min(1,$.t*3)),$.t>0)),W.done(),A(Tt),i.labels=kt>0?[{v:gt(s+.1,1.3,0),text:"\uBE60\uC9C4 \uBD80\uD488 \uBC1C\uACAC",a:Math.min(1,kt)}]:[]};let se=(Tt,Qt)=>{if(!Tt||!Tt.has[Qt])return;Tt.has[Qt]=!1;let[,H,$t]=En[Qt];for(let oe=0;oe<26;oe++)nt.push({x:Tt.x+H,y:.1,z:$t,vx:st(.9,-.9),vy:st(2.4,.8),vz:st(.9,-.9),t:st(.9,.3)})};return i.poke=(Tt,Qt)=>{let H=gt(),$t=null,oe=.2;Bt.forEach(fe=>{if(!(fe.x>s-.5))for(let $=0;$<14;$++){H.set(fe.x+En[$][1],.05,En[$][2]).project(i.cam);let _e=Math.hypot((H.x-Tt)*i.cam.aspect,H.y-Qt);_e<oe&&fe.has[$]&&(oe=_e,$t=[fe,$])}}),$t&&se(...$t)},i.buttons=[["\uBD80\uD488 \uBE7C\uAE30",()=>{let Tt=Bt.filter(Qt=>Qt.x<s-.5&&!Qt.out&&Qt.has.every(Boolean)).sort((Qt,H)=>H.x-Qt.x)[0];se(Tt,Math.random()*14|0)}],["\uBCA8\uD2B8 \uBE68\uB9AC \uB3CC\uB9AC\uAE30",()=>{Et=5}]],i.note=()=>`\uAE30\uD310 ${Rt+te}\uAC1C\uB97C \uAE30\uC900 \uBAA8\uC591\uACFC \uBE44\uAD50\uD574 \uBD88\uB7C9 ${te}\uAC1C\uB97C \uACE8\uB77C\uB0C8\uC2B5\uB2C8\uB2E4`,i.hint="\uC544\uC9C1 \uAC80\uC0AC\uBC1B\uC9C0 \uC54A\uC740 \uAE30\uD310\uC758 \uBD80\uD488\uC744 \uB20C\uB7EC \uBE7C \uBCF4\uC138\uC694. \uB85C\uBD07 \uD314\uC774 \uCC3E\uC544\uC11C \uC9D1\uC5B4\uB0C5\uB2C8\uB2E4.",i};var kn=new St("#ffb04d"),fA=new St("#ff6a24"),si=new St("#8fb0ff"),t1=new St("#8d97b5"),e1=new St("#1a3fd6"),n1=gt(0,1,0),xi=()=>Math.sqrt(-2*Math.log(1-Math.random()))*Math.cos(6.283*Math.random()),Hs=10,Yl=7*Hs+(Hs+1)*2,Jl=new Float32Array(Hs+1);Jl[Hs]=1;var bu=()=>[st(1.6,-1.6),st(6.2,5),st(.6,-.6),st(-.4,-1.2),st(.5,-.5),st(.4,-.4)],Tu=(i,t)=>{let e=[t[0]*.6,t[1]*.35-.7,t[2],t[3],t[4]*2,t[5],1],n=0;for(let r=0;r<Hs;r++){let o=0;for(let a=0;a<7;a++)o+=i[n++]*e[a];Jl[r]=Math.tanh(o)}let s=[0,0];for(let r=0;r<2;r++)for(let o=0;o<=Hs;o++)s[r]+=i[n++]*Jl[o];return[.5+.5*Math.tanh(s[0]),Math.tanh(s[1])]},Iu=(i,[t,e],n)=>{let s=t*2.3;i[2]-=Math.sin(i[4])*s*n,i[3]+=(Math.cos(i[4])*s-1)*n,i[5]=(i[5]+e*s*1.6*n)*(1-.25*n),i[0]+=i[2]*n,i[1]+=i[3]*n,i[4]+=i[5]*n},Du=i=>Math.abs(i[0])<.4&&Math.abs(i[2])<.45&&i[3]>-.6&&Math.abs(i[4])<.22&&Math.abs(i[5])<.8,Ru=i=>Math.abs(i[0])>5||i[1]>8||Math.abs(i[4])>2.5,i1=(i,t)=>{let e=[...t],n=0;for(;n<270&&(Iu(e,Tu(i,e),1/30),!(e[1]<=0));n++)if(Ru(e))return-30-Math.abs(e[0])*2-e[1]+n*.02;return n>=270?-14-e[1]*2-Math.abs(e[0]):-(Math.abs(e[0])*3+Math.abs(e[2])*2+Math.max(0,-e[3]-.3)*4+Math.abs(e[4])*5+Math.abs(e[5]))+(Du(e)?6:0)-n*.012},Pu=()=>{let i=Ge(36),t=4,e=16,n=2.35,s=[0,13,24,32,46];i.bloom=[.5,.55,.75],xn(i);let r=gn(i,14.6,.75,.3,.07,.5);i.prep=pt=>{i.scene.environment=ss(pt),i.scene.environmentIntensity=.6},i.scene.fog=new or("#0c0c0e",13,27);let o=new je("#f3f6ff",3),a=new je("#3b6bff",1),A=new jn("#ff8a3c",0,9,1.5);o.position.set(4,9,5),o.castShadow=!0,o.shadow.mapSize.set(1024,1024),Object.assign(o.shadow.camera,{left:-7,right:7,top:7,bottom:-7,near:1,far:22}),o.shadow.bias=-.001,a.position.set(-6,3,-5),i.scene.add(o,a,A);let l=1.35,c=(pt,yt,Bt,nt,tt,Et=24)=>gi(new Pe(pt,yt,Bt,Et).translate(0,nt,0),tt),u=[c(.1,.1,.82,.66,"#eef1f8"),c(.101,.101,.12,1.12,"#14171f"),c(.045,.1,.16,1.26,"#eef1f8"),c(.101,.101,.03,.5,"#2f62ff"),c(.045,.075,.1,.2,"#2b2f3a")];for(let pt=0;pt<4;pt++){let yt=pt*Math.PI/2+.785,Bt=new Pe(.012,.018,.36,8).rotateZ(.62).translate(.19,.13,0).rotateY(yt),nt=new Pe(.035,.035,.015,12).translate(.295,0,0).rotateY(yt),tt=new Qe(.09,.1,.012).translate(.14,1.1,0).rotateY(yt);u.push(gi(Bt,"#1b1f2b"),gi(nt,"#1b1f2b"),gi(tt,"#9aa3ba"))}let h=new ve(Vr(u),new ze({vertexColors:!0,roughness:.28,metalness:.45}),e),p=new ve(new Pe(.62,.68,.07,48).translate(0,-.045,0),new ze({roughness:.5,metalness:.5}),e),g=new ue(new Ze(60,60).rotateX(-Math.PI/2).translate(0,-.08,0),new ze({color:"#0a0e1c",roughness:.95,metalness:0,envMapIntensity:0})),w=new ve(new dr(.085,1,20,6,!0).rotateX(Math.PI).translate(0,-.5,0),new pe({transparent:!0,depthWrite:!1,side:Le,blending:We,vertexShader:"varying float h; void main(){ h = -position.y; gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.); }",fragmentShader:`varying float h; void main(){ gl_FragColor = vec4(mix(vec3(1.6,1.9,2.6), vec3(2.2,.7,.15), smoothstep(0.,.55,h)) * pow(1. - h, 1.4), 1.);
#include <colorspace_fragment>
}`}),e);for(let pt of[h,p,w])pt.frustumCulled=!1;h.castShadow=h.receiveShadow=p.receiveShadow=g.receiveShadow=!0;let f=new Te(5200),d=new Oe(3200);i.scene.add(g,p,h,w,f.o,d.o),i.mats=[f.o.material];let y=new be,R=new St,T=gt(),E=gt(),_=pt=>[(pt%t-1.5)*n,((pt/t|0)-1.5)*n],m=Array.from({length:e},(pt,yt)=>({i:yt,turn:st(6.283)})),x,M,v,S,U,B,P,D,k,F,O,N,W,Q=[],j=0,Y=0,G=()=>{x=new Float32Array(Yl),M=new Float32Array(Yl).fill(.8),v=0,Q=[],S=[],U=null,B=0,k=[],F=[],O=[],xt()},dt=(pt=1)=>x.map((yt,Bt)=>yt+M[Bt]*xi()*pt),xt=()=>{W=v,D=0,N=0,P=0,m.forEach(pt=>{pt.w=dt(v?.45:1),pt.s=bu(),pt.end=0,pt.a=[0,0],pt.wait=st(.9),pt.life=0})},q=pt=>{let yt=performance.now();for(;v<pt&&performance.now()-yt<5;){U||(U=Array.from({length:6},bu));let Bt=dt(),nt=0;for(let Et of U)nt+=i1(Bt,Et);if(S.push([nt,Bt]),S.length<120)continue;let tt=S.sort((Et,Rt)=>Rt[0]-Et[0]).slice(0,16);for(let Et=0;Et<Yl;Et++){let Rt=0,te=0;tt.forEach(kt=>{Rt+=kt[1][Et]/16}),tt.forEach(kt=>{te+=(kt[1][Et]-Rt)**2/16}),x[Et]+=(Rt-x[Et])*.9,M[Et]=Math.max(.04,M[Et]*.3+Math.sqrt(te)*.7+.01)}v++,S=[],U=null}},K=pt=>{let[yt,Bt]=_(pt.i),nt=pt.s;return gt(yt+nt[0]*Math.cos(pt.turn),Math.max(0,nt[1]),Bt+nt[0]*Math.sin(pt.turn))},vt=pt=>{let yt=K(pt);yt.y+=.2,pt.end=-1,A.position.copy(yt).y+=.5,A.intensity=40,Y=.07,O.push({p:yt,t:0});for(let Bt=0;Bt<130;Bt++){let nt=st(6.283),tt=st(1.5,-.3),Et=st(3.6,.3);k.push({p:yt.clone(),v:gt(Math.cos(nt)*Math.cos(tt)*Et,Math.sin(tt)*Et+.8,Math.sin(nt)*Math.cos(tt)*Et),t:st(1.3,.3)})}for(let Bt=0;Bt<14;Bt++)F.push({p:yt.clone().add(gt(st(.3,-.3),st(.3),st(.3,-.3))),v:gt(st(.3,-.3),st(.7,.2),st(.3,-.3)),t:st(1.5,.7),c:fA,s:80})};return G(),i.step=pt=>{j+=pt,A.intensity*=Math.exp(-pt*5),Y*=Math.exp(-pt*5);let yt=s.find(nt=>nt>W)??W;q(yt);let Bt=0;m.forEach(nt=>{let tt=nt.s;if(nt.wait-=pt,nt.end)nt.end>0&&(tt[4]*=Math.exp(-pt*6),nt.a=[0,0]);else if(Bt++,nt.wait<0){let se=pt*1.35;for(nt.life+=se;se>0&&!nt.end;){let Tt=Math.min(se,.016666666666666666);se-=Tt,nt.a=Tu(nt.w,tt),Iu(tt,nt.a,Tt),tt[1]<=0?Du(tt)?(nt.end=1,D++,tt[1]=0,O.push({p:K(nt),t:0,ok:!0})):vt(nt):(Ru(tt)||nt.life>9)&&vt(nt)}}let Et=K(nt),Rt=nt.end>=0;T.set(-Math.sin(tt[4])*Math.cos(nt.turn),Math.cos(tt[4]),-Math.sin(tt[4])*Math.sin(nt.turn)),y.position.copy(Et),y.quaternion.setFromUnitVectors(n1,T),y.scale.setScalar(Rt?1:0),y.updateMatrix(),h.setMatrixAt(nt.i,y.matrix);let te=Rt&&!nt.end?nt.wait<0?nt.a[0]:.5:0;if(y.position.addScaledVector(T,.16),y.scale.set(1,te?.25+te*st(1,.8):0,1),y.updateMatrix(),w.setMatrixAt(nt.i,y.matrix),te&&(E.copy(Et).addScaledVector(T,.1),f.put(E.x,E.y,E.z,16+te*22,kn,.5),Et.y<1.1&&Math.random()<pt*40)){let se=st(6.283);F.push({p:gt(Et.x,.05,Et.z),v:gt(Math.cos(se)*1.2,.12,Math.sin(se)*1.2),t:st(.8,.4),c:t1,s:34})}let[kt,ne]=_(nt.i);y.position.set(kt,0,ne),y.quaternion.identity(),y.scale.setScalar(1),y.updateMatrix(),p.setMatrixAt(nt.i,y.matrix),p.setColorAt(nt.i,R.set(nt.end>0?"#2f55d8":nt.end<0?"#3a1a12":"#262d42"));let re=nt.end>0?Zt:nt.end<0?fA:Wt;for(let se=0;se<40;se++){let Tt=se/40*6.283,Qt=Tt+.157;for(let H of[.4,.58])d.put(kt+Math.cos(Tt)*H,-.005,ne+Math.sin(Tt)*H,re,nt.end?.9:.5),d.put(kt+Math.cos(Qt)*H,-.005,ne+Math.sin(Qt)*H,re,nt.end?.9:.5)}});for(let nt of[h,p,w])nt.instanceMatrix.needsUpdate=!0;p.instanceColor.needsUpdate=!0,O=O.filter(nt=>{nt.t+=pt;let tt=nt.t/(nt.ok?.9:.6),Et=.3+tt*(nt.ok?.9:1.7),Rt=1-tt;if(Rt<=0)return!1;for(let te=0;te<48;te++)for(let kt of[0,.03]){let ne=te/48*6.283,re=ne+.131;d.put(nt.p.x+Math.cos(ne)*(Et+kt),.02,nt.p.z+Math.sin(ne)*(Et+kt),nt.ok?si:kn,Rt),d.put(nt.p.x+Math.cos(re)*(Et+kt),.02,nt.p.z+Math.sin(re)*(Et+kt),nt.ok?si:kn,Rt)}return nt.ok||(f.put(nt.p.x,nt.p.y,nt.p.z,150*(1-tt*.4),kn,Rt*.4),f.put(nt.p.x,nt.p.y,nt.p.z,55,Zt,Rt*.8)),!0}),k=k.filter(nt=>(nt.t-=pt,nt.v.y-=4*pt,nt.p.addScaledVector(nt.v,pt),nt.p.y<0&&(nt.p.y=0,nt.v.multiplyScalar(.5),nt.v.y*=-.6),f.put(nt.p.x,nt.p.y,nt.p.z,5,nt.t>.7?Zt:nt.t>.4?kn:fA,Math.min(1,nt.t*2)),nt.t>0)).slice(-2600),F=F.filter(nt=>(nt.t-=pt,nt.p.addScaledVector(nt.v,pt),nt.v.multiplyScalar(Math.exp(-pt*1.5)),f.put(nt.p.x,nt.p.y,nt.p.z,nt.s*(1.7-nt.t*.5),nt.c,.09*Math.min(1,nt.t*2)),nt.t>0)),f.done(),d.done(),Bt||(N+=pt,N>1.3&&v>=yt&&(Q.push(`${W+1}\uC138\uB300 ${D}\uB300`),Q=Q.slice(-3),xt())),r(pt),i.cam.position.add(gt(st(Y,-Y),st(Y,-Y),0)),i.labels=[]},i.poke=(pt,yt)=>{let Bt=null,nt=.25;m.forEach(tt=>{if(tt.end)return;E.copy(K(tt)),E.y+=.6,E.project(i.cam);let Et=Math.hypot((E.x-pt)*i.cam.aspect,E.y-yt);Et<nt&&(nt=Et,Bt=tt)}),Bt&&(Bt.s[2]+=st()<.5?.9:-.9,Bt.s[5]+=st(1.6,-1.6))},i.buttons=[["\uB3CC\uD48D \uC77C\uC73C\uD0A4\uAE30",()=>{let pt=st()<.5?1:-1;m.forEach(yt=>{yt.end||(yt.s[2]+=pt*st(1.1,.5),yt.s[5]+=st(1.2,-1.2))});for(let yt=0;yt<160;yt++)k.push({p:gt(st(6,-6),st(6),st(6,-6)),v:gt(pt*6,1.5,0),t:.6})}],["\uCC98\uC74C\uBD80\uD130 \uBC30\uC6B0\uAE30",G]],i.note=()=>`${W+1}\uC138\uB300: \uB85C\uCF13 ${e}\uB300 \uAC00\uC6B4\uB370 ${D}\uB300\uAC00 \uCC29\uB959\uD588\uC2B5\uB2C8\uB2E4${Q.length?` (\uC55E\uC11C ${Q.join(", ")})`:""}`,i.hint="\uCC98\uC74C\uC5D4 \uBAA8\uB450 \uCD94\uB77D\uD569\uB2C8\uB2E4. \uC798\uD55C \uB85C\uCF13\uC758 \uC2E0\uACBD\uB9DD\uB9CC \uB0A8\uAE30\uBA70 \uC2A4\uC2A4\uB85C \uBC30\uC6C1\uB2C8\uB2E4. \uB85C\uCF13\uC744 \uB204\uB974\uBA74 \uBC00\uB9BD\uB2C8\uB2E4.",i},Uu=()=>{let i=Ge(38),t=1300;i.bloom=[.38,.45,.3],xn(i);let e=gn(i,6.6,1.25,.06,.05,0),n=new Te(t*2+3400),s=new Oe(300);i.scene.add(n.o,s.o),i.mats=[n.o.material];let r=(x,M)=>{let v=document.createElement("canvas"),S=420,U=150;v.width=S,v.height=U;let B=v.getContext("2d");B.font="900 150px Pretendard, sans-serif",B.textAlign="center",B.textBaseline="middle",B.fillText(x,S/2,U/2+8,S-10);let P=B.getImageData(0,0,S,U).data,D=[];for(let k=0;k<S*U;k++)P[k*4+3]>128&&D.push(k);return Array.from({length:t},(k,F)=>{let O=D[Math.floor((F+Math.random())/t*D.length)];return gt((O%S/S-.5)*M,1.75-((O/S|0)/U-.5)*M*U/S,st(.09,-.09))})},o=Gs(cA),a=()=>{let x=[];for(let v=0;v<36e3;v++)if(o[v>>3]>>(v&7)&1){let S=1-2*(v+.5)/36e3,U=Math.sqrt(1-S*S),B=v*2.399963;x.push(gt(Math.cos(B)*U,S,Math.sin(B)*U))}let M=t*.72|0;return Array.from({length:t},(v,S)=>{let U;if(S<M)U=x[Math.floor((S+Math.random())/M*x.length)].clone();else{let B=(S-M)/(t-M),P=B*3%1*6.283,D=B*3|0;U=[gt(Math.cos(P),0,Math.sin(P)),gt(Math.cos(P),Math.sin(P),0),gt(0,Math.cos(P),Math.sin(P))][D]}return U.multiplyScalar(1.3).add(gt(0,1.55,0))})},A=()=>Array.from({length:t},(x,M)=>{let v=M*2.399963,S=Math.sqrt((M+.5)/t),U=16*Math.sin(v)**3,B=13*Math.cos(v)-5*Math.cos(2*v)-2*Math.cos(3*v)-Math.cos(4*v),P=Math.sqrt(1-S*S)*(M%2?1:-1);return gt(U*S*.085,1.55+B*S*.085,P*.5)}),l=()=>Array.from({length:t},(x,M)=>{let v=M/t*6.283*2,S=2+Math.cos(1.5*v),U=M*2.4;return gt(Math.cos(v)*S*.5+Math.cos(U)*.13,1.5+Math.sin(v)*S*.42+Math.sin(U)*.13,Math.sin(1.5*v)*.55)}),u=[["MJU",()=>r("MJU",4.2),Wt,Zt],["\uC9C0\uAD6C",a,Wt,si,.35],["\uACE0\uB798",()=>Array.from({length:t},(x,M)=>{let v=t*.74|0;if(M<v){let k=(M+.5)/v,F=M*2.399963,O=Math.sin(Math.PI*k**.62)**.75*.52*(1-k*.35)+.03;return gt(-1.6+k*2.9,1.45+Math.sin(F)*O*.8+(k-.5)**2*.9*(k>.5?1:.1),Math.cos(F)*O)}let S=M-v,U=t-v;if(S<U*.55){let k=S%2?1:-1,F=Math.random(),O=Math.random();return gt(1.25+F*.55+O*.25,1.72+F*.32,k*F*.85*(1-O*.25))}let B=S%2?1:-1,P=Math.random(),D=Math.random();return gt(-.75+P*.5+D*.32*(1-P),1.2-P*.35,B*(.4+P*.75))}),Wt,si],["\uD558\uD2B8",A,new St("#ff4d7a"),new St("#ffc0d0"),.5],["\uB9E4\uB4ED",l,Wt,kn,.35]],h=Array.from({length:t},(x,M)=>({p:gt((M%50-24.5)*.1,.02,((M/50|0)-13)*.1),v:gt(),goal:gt(),c:Wt.clone(),cc:Wt.clone(),wait:0})),p=Array.from({length:620},()=>{let x=st(13,-13),M=(.25+.9*Math.abs(Math.sin(x*2.3)*Math.sin(x*.9+1)))*st(1);return[x,M*.8,st()<.25?kn:e1,st(.75,.15)]}),g=-1,w=0,f=0,d=0,y=[],R=0,T=0,E=gt(),_=()=>{g=(g+1)%u.length;let[,x,M,v,S=0]=u[g],U=x().sort((B,P)=>B.x+B.y*.2-P.x-P.y*.2);d=S,T=0,f=0,[...h].sort((B,P)=>B.p.x+B.p.y*.2-P.p.x-P.p.y*.2).forEach((B,P)=>{B.goal.copy(U[P]),B.cc.copy(M).lerp(v,ce((U[P].y-.5)/2,0,1)),B.wait=B.goal.length()*.22+st(.35)})},m=x=>{let M=[kn,Zt,si][Math.random()*3|0];for(let v=0;v<260;v++){let S=st(1,-1),U=Math.sqrt(1-S*S),B=st(6.283),P=st(2.3,1.7);y.push({p:x.clone(),v:gt(Math.cos(B)*U*P,S*P,Math.sin(B)*U*P),t:st(1.5,.8),c:M})}h.forEach(v=>{E.copy(v.p).sub(x);let S=E.length();S<1.5&&(v.v.addScaledVector(E,(1.5-S)*5/(S+.1)),v.wait=.25)}),f=Math.max(0,f-1.5)};return i.step=x=>{w+=x,g<0&&_(),T+=x*d*ce(f,0,1);let M=Math.cos(T),v=Math.sin(T);R=0,f+=x,f>8.5&&_(),h.forEach((S,U)=>{if(S.wait-=x,E.set(S.goal.x*M+S.goal.z*v,S.goal.y+Math.sin(w*.9+S.goal.x)*.03,S.goal.z*M-S.goal.x*v).sub(S.p),E.length()<.3&&R++,S.wait<0){E.multiplyScalar(9).addScaledVector(S.v,-5.4);let F=E.length();F>7&&E.multiplyScalar(7/F)}else E.copy(S.v).multiplyScalar(-1.5);S.v.addScaledVector(E,x),S.p.addScaledVector(S.v,x),S.p.y<.02&&(S.p.y=.02,S.v.y=0),S.c.lerp(S.cc,ye(x,1.8));let P=Math.min(1,S.v.length()*.35),D=.8+.2*Math.sin(w*5+U);n.put(S.p.x,S.p.y,S.p.z,4.6,P>.6?Zt:S.c,D);let k=Math.sin(S.p.y*9+w*2.4+S.p.x*3)*.035*(1+S.p.y);n.put(S.p.x+k,-S.p.y-.06,S.p.z,9,S.c,.17/(1+S.p.y*.35))}),p.forEach(([S,U,B,P],D)=>{n.put(S,U,-7,3,B,P),n.put(S+Math.sin(w*2+D)*.03,-U-.05,-7,4,B,P*.28)});for(let S of[0,.012])s.put(-16,S,-7,Wt,.5),s.put(16,S,-7,Wt,.5);y=y.filter(S=>{S.t-=x,S.v.multiplyScalar(Math.exp(-x*1.7)),S.v.y-=.5*x,S.p.addScaledVector(S.v,x);let U=Math.min(1,S.t);return n.put(S.p.x,S.p.y,S.p.z,5,S.c,U),n.put(S.p.x,-S.p.y,S.p.z,5,S.c,U*.15),S.t>0}).slice(-700),n.done(),s.done(),e(x),i.cam.position.y=Math.max(.25,i.cam.position.y)},i.poke=(x,M)=>{E.set(x,M,.5).unproject(i.cam).sub(i.cam.position).normalize();let v=-i.cam.position.dot(E)/1,S=i.cam.position.clone().addScaledVector(E,v);S.y=Math.max(.4,S.y),m(S)},i.buttons=[["\uB2E4\uC74C \uADF8\uB9BC",()=>_()],["\uBD88\uAF43 \uC3D8\uC544 \uC62C\uB9AC\uAE30",()=>{for(let x=0;x<3;x++)m(gt(st(1.8,-1.8),st(2.6,1),st(.6,-.6)))}]],i.note=()=>`${u[Math.max(0,g)][0]} \uBAA8\uC591: \uB4DC\uB860 ${t.toLocaleString("ko")}\uB300 \uC911 ${R.toLocaleString("ko")}\uB300\uAC00 \uC81C\uC790\uB9AC\uC5D0 \uC788\uC2B5\uB2C8\uB2E4`,i.hint="\uD654\uBA74\uC744 \uB204\uB974\uBA74 \uD3ED\uC8FD\uC774 \uD130\uC838 \uB4DC\uB860\uC774 \uD769\uC5B4\uC84C\uB2E4\uAC00 \uB2E4\uC2DC \uBAA8\uC785\uB2C8\uB2E4.",i},s1=`varying vec2 q; uniform mat4 pi, cw; uniform float t, feed; 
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
}`,Fu=()=>{let i=Ge(44),t={pi:{value:i.cam.projectionMatrixInverse},cw:{value:i.cam.matrixWorld},t:{value:0},feed:{value:0}};i.bloom=[.16,.35,.8],i.px=42e4,xn(i);let e=gn(i,14,0,.14,.035,.3),n=new ue(new Ze(2,2),new pe({uniforms:t,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 q; void main(){ q = position.xy; gl_Position = vec4(position.xy, 1., 1.); }",fragmentShader:s1})),s=new Te(2600),r=new Zi,o=new cn(gt(0,1,0),0);n.frustumCulled=!1,n.renderOrder=-1,i.scene.add(n,s.o),i.mats=[s.o.material];let a=[],A=0,l=0,c=0,u=!1,h=0,p=gt(),g=gt(),w=f=>{c=0;let d=ce(f.length(),6,10);f.setLength(d);let y=gt(-f.z,0,f.x).normalize().multiplyScalar(Math.sqrt(.5/d)*.62),R=[si,kn,Zt][Math.random()*3|0];for(let T=0;T<420;T++){let E=gt(xi(),xi(),xi()).multiplyScalar(.16);a.push({p:f.clone().add(E),v:y.clone().addScaledVector(E,.1),c:R,s:st(7,3)})}a=a.slice(-2500),l++};return i.step=f=>{if(A+=f,c+=f,t.t.value=A,t.feed.value*=Math.exp(-f*.9),c>11||l===0&&A>1.5){let d=st(6.283);w(gt(Math.cos(d)*9,1.2,Math.sin(d)*9))}if(h+=((u?.85:0)-h)*ye(f,2),e(f),h>.002){let d=i.cam.position.length(),y=Math.atan2(i.cam.position.x,i.cam.position.z),R=Math.min(1.35,Math.asin(i.cam.position.y/d)+h);i.cam.position.set(Math.sin(y)*Math.cos(R)*d,Math.sin(R)*d,Math.cos(y)*Math.cos(R)*d),i.cam.lookAt(0,0,0)}i.cam.updateMatrixWorld(),g.copy(i.cam.position),a=a.filter(d=>{for(let m=0;m<3;m++){let x=f*1.7,M=d.p.length();d.v.addScaledVector(d.p,-.5/(M*Math.max(.05,M-1)**2)*x).multiplyScalar(1-.045*x),d.p.addScaledVector(d.v,x)}let y=d.p.length();if(y<1.5||y>30)return t.feed.value=Math.min(2.2,t.feed.value+.009),!1;p.copy(d.p).sub(g);let R=p.length(),T=-g.dot(p)/R,E=Math.sqrt(Math.max(0,g.lengthSq()-T*T));if(T<R&&E<2.6)return!0;let _=ce((5-y)/3,0,1);return s.put(d.p.x,d.p.y,d.p.z,d.s,_>.6?Zt:d.c,.75),!0}),s.done(),i.labels=[]},i.poke=(f,d)=>{r.setFromCamera(new Ht(f,d),i.cam);let y=gt();(!r.ray.intersectPlane(o,y)||y.length()>14)&&y.copy(r.ray.direction).multiplyScalar(i.cam.position.length()).add(i.cam.position),y.length()<1&&y.set(8,0,0),w(y)},i.buttons=[["\uBCC4 \uB358\uC838 \uB123\uAE30",()=>{let f=st(6.283);w(gt(Math.cos(f)*8,st(2,-2),Math.sin(f)*8))}],["\uC704\uC5D0\uC11C \uBCF4\uAE30",()=>{u=!u}]],i.on=f=>f===1?u:null,i.note=()=>`\uBCC4 ${l}\uAC1C\uB97C \uB358\uC838 \uB123\uC5C8\uC2B5\uB2C8\uB2E4. \uB4A4\uCABD \uC6D0\uBC18\uC758 \uBE5B\uC774 \uD718\uC5B4 \uC704\uB85C \uB118\uC5B4\uC640 \uBCF4\uC785\uB2C8\uB2E4`,i.hint="\uBE5B\uC774 \uD718\uB294 \uAE38\uC744 \uC810\uB9C8\uB2E4 \uACC4\uC0B0\uD574 \uADF8\uB9BD\uB2C8\uB2E4. \uB204\uB974\uBA74 \uADF8 \uC790\uB9AC\uC5D0\uC11C \uBCC4\uC774 \uBE68\uB824 \uB4ED\uB2C8\uB2E4.",i},Lu=()=>{let i=Ge(40),t=9e3,e=t*2,n=new Float32Array(e*3),s=new Float32Array(e*3),r=.02;i.bloom=[.32,.5,.6],xn(i);let o=gn(i,5.4,0,.5,.06),a=new Te(e),A=new Te(900);i.scene.add(a.o,A.o),i.mats=[a.o.material,A.o.material],i.dot=1;let l,c,u=1,h=0,p=null,g=0,w=0,f=Array.from({length:500},()=>[gt(xi(),xi(),xi()).setLength(40),st(.6,.1)]),d=()=>{c=0,u=1,g=0,h++,p=null;let R=st(1.15,.75),T=.62;l=[{m:1,p:gt(-1.7,-R/2,0),v:gt(T,0,.1)},{m:.85,p:gt(1.7,R/2,.2),v:gt(-T,0,-.1)}],l.forEach((E,_)=>{let m=new fn().setFromEuler(new Nn(_?st(1.2,.6):st(.4,-.2),0,_?st(.7,-.7):st(.3,-.3))),x=gt(),M=gt(),v=1,S=new St;for(let U=0;U<t;U++){let B=U<t*.16,P=B?Math.abs(xi())*.13+.03:.16+Math.sqrt(Math.random())*1.05,D=st(6.283),k=B?0:Math.exp(-(Math.sin(D-P*4.5)**2)*3),F=Math.sqrt(E.m*P*P/(P*P+r)**1.5);x.set(Math.cos(D)*P,xi()*(B?P*.5:.018),Math.sin(D)*P).applyQuaternion(m).add(E.p),M.set(-Math.sin(D)*F*v,0,Math.cos(D)*F*v).applyQuaternion(m).add(E.v);let O=(_*t+U)*3;n[O]=x.x,n[O+1]=x.y,n[O+2]=x.z,s[O]=M.x,s[O+1]=M.y,s[O+2]=M.z,S.copy(_?kn:Wt).lerp(_?fA:si,Math.random()*.7).lerp(Zt,B?.65:k*.35),a.put(x.x,x.y,x.z,B?3.4:st(3.6,2)+(Math.random()<.015?4:0),S,B?.16:.24+k*.42)}}),a.done()},y=R=>{let T=p?[...l,p]:l,E=R/2,_=T.length,m=new Float32Array(_*4),[x,M]=l;x.p.addScaledVector(x.v,E),M.p.addScaledVector(M.v,E);let v=M.p.x-x.p.x,S=M.p.y-x.p.y,U=M.p.z-x.p.z,B=v*v+S*S+U*U,P=R/(B+.05)**1.5;x.v.x+=v*P*M.m,x.v.y+=S*P*M.m,x.v.z+=U*P*M.m,M.v.x-=v*P*x.m,M.v.y-=S*P*x.m,M.v.z-=U*P*x.m;let D=.34*Math.exp(-B*1.1)*R,k=(M.v.x-x.v.x)*D,F=(M.v.y-x.v.y)*D,O=(M.v.z-x.v.z)*D;x.v.x+=k/2,x.v.y+=F/2,x.v.z+=O/2,M.v.x-=k/2,M.v.y-=F/2,M.v.z-=O/2,T.forEach((N,W)=>{m[W*4]=N.p.x,m[W*4+1]=N.p.y,m[W*4+2]=N.p.z,m[W*4+3]=N.m*R});for(let N=0;N<e*3;N+=3){let W=n[N]+s[N]*E,Q=n[N+1]+s[N+1]*E,j=n[N+2]+s[N+2]*E;for(let Y=0;Y<_*4;Y+=4){let G=m[Y]-W,dt=m[Y+1]-Q,xt=m[Y+2]-j,q=G*G+dt*dt+xt*xt+r,K=m[Y+3]/(q*Math.sqrt(q));s[N]+=G*K,s[N+1]+=dt*K,s[N+2]+=xt*K}n[N]=W+s[N]*E,n[N+1]=Q+s[N+1]*E,n[N+2]=j+s[N+2]*E}x.p.addScaledVector(x.v,E),M.p.addScaledVector(M.v,E)};return d(),i.step=R=>{w+=R;let T=R*.85;for(;T>1e-4;){let E=Math.min(T,.02);T-=E,c+=E*u,c<=0&&u<0&&(u=1,c=0),y(E*u)}p&&(p.t-=R,A.put(p.p.x,p.p.y,p.p.z,60,si,.6*Math.min(1,p.t)),A.put(p.p.x,p.p.y,p.p.z,16,Zt,1),p.t<0&&(p=null)),c>24&&d(),a.p.array.set(n),a.p.clearUpdateRanges(),a.p.needsUpdate=!0,l.forEach((E,_)=>{A.put(E.p.x,E.p.y,E.p.z,60,_?kn:si,.14),A.put(E.p.x,E.p.y,E.p.z,13,Zt,.7)}),f.forEach(([E,_])=>A.put(E.x,E.y,E.z,2.6,si,_)),A.done(),o(R),i.labels=[]},i.poke=(R,T)=>{let E=gt(R,T,.5).unproject(i.cam).sub(i.cam.position).normalize(),_=i.cam.position.clone().normalize(),m=-i.cam.position.dot(_)/E.dot(_);p={m:.55,p:i.cam.position.clone().addScaledVector(E,m),v:gt(),t:3}},i.buttons=[["\uC2DC\uAC04 \uB418\uB3CC\uB9AC\uAE30",()=>{u=-u,p=null}],["\uC0C8\uB85C \uBD80\uB52A\uCE58\uAE30",d]],i.on=R=>R===0?u<0:null,i.note=()=>{let R=l[0].p.distanceTo(l[1].p);return u<0?"\uC2DC\uAC04\uC744 \uAC70\uAFB8\uB85C \uB3CC\uB9AC\uB294 \uC911\uC785\uB2C8\uB2E4. \uD769\uC5B4\uC9C4 \uBCC4\uC774 \uC81C\uC790\uB9AC\uB85C \uB3CC\uC544\uAC11\uB2C8\uB2E4":c>2&&R<.45?"\uB450 \uC740\uD558\uC758 \uC911\uC2EC\uC774 \uD558\uB098\uB85C \uBB49\uCE58\uACE0 \uC788\uC2B5\uB2C8\uB2E4":`\uBCC4 ${e.toLocaleString("ko")}\uAC1C\uAC00 \uB450 \uC740\uD558 \uC911\uC2EC\uC758 \uC911\uB825\uC5D0 \uB04C\uB824\uB2E4\uB2D9\uB2C8\uB2E4`},i.hint="\uD654\uBA74\uC744 \uB204\uB974\uBA74 \uADF8 \uC790\uB9AC\uC5D0 \uBB34\uAC70\uC6B4 \uBCC4\uC774 \uB098\uD0C0\uB098 \uC740\uD558\uB97C \uB04C\uC5B4\uB2F9\uAE41\uB2C8\uB2E4.",i},Nu=()=>{let i=Ge(40),t=new ue(new Ze(2,2)),e=new Kn,n=new ui(-1,1,1,-1,0,1),s="varying vec2 q; void main(){ q = uv; gl_Position = vec4(position.xy, 0., 1.); }";t.frustumCulled=!1,e.add(t),i.bloom=[.22,.5,.9],i.px=12e5;let r=(F,O)=>new pe({uniforms:Object.fromEntries(Object.entries({s:null,...O}).map(([N,W])=>[N,{value:W}])),depthTest:!1,depthWrite:!1,vertexShader:s,fragmentShader:`varying vec2 q; uniform sampler2D s; uniform vec2 e;
`+F}),o=(F=0,O=0)=>new Ht(F,O),a={move:r("uniform sampler2D v; uniform float dt, fade; uniform vec2 asp; void main(){ vec2 p = q - dt * texture2D(v, q).xy / asp; gl_FragColor = texture2D(s, p) / (1. + fade * dt); }",{e:o(),v:null,dt:0,fade:0,asp:o(1,1)}),add:r("uniform vec2 at, asp; uniform float r; uniform vec4 c; uniform float ring; void main(){ vec2 p = (q - at) * asp; float g = exp(-dot(p, p) / r); gl_FragColor = texture2D(s, q) + (ring > 0. ? vec4(normalize(p + 1e-5) * ring * g, 0., 0.) : c * g); }",{e:o(),at:o(),asp:o(1,1),r:.01,c:new de,ring:0}),curl:r("void main(){ float l = texture2D(s, q - vec2(e.x,0.)).y, r = texture2D(s, q + vec2(e.x,0.)).y, b = texture2D(s, q - vec2(0.,e.y)).x, t = texture2D(s, q + vec2(0.,e.y)).x; gl_FragColor = vec4(.5 * (r - l - t + b), 0., 0., 1.); }",{e:o()}),twist:r("uniform sampler2D w; uniform float dt; void main(){ float l = texture2D(w, q - vec2(e.x,0.)).x, r = texture2D(w, q + vec2(e.x,0.)).x, b = texture2D(w, q - vec2(0.,e.y)).x, t = texture2D(w, q + vec2(0.,e.y)).x, c = texture2D(w, q).x; vec2 f = vec2(abs(t) - abs(b), abs(l) - abs(r)); f = f / (length(f) + 1e-4) * c * 9.; gl_FragColor = vec4(clamp(texture2D(s, q).xy + f * dt, -6., 6.), 0., 1.); }",{e:o(),w:null,dt:0}),div:r("void main(){ vec2 c = texture2D(s, q).xy; float l = q.x < e.x ? -c.x : texture2D(s, q - vec2(e.x,0.)).x, r = q.x > 1. - e.x ? -c.x : texture2D(s, q + vec2(e.x,0.)).x, b = q.y < e.y ? -c.y : texture2D(s, q - vec2(0.,e.y)).y, t = q.y > 1. - e.y ? -c.y : texture2D(s, q + vec2(0.,e.y)).y; gl_FragColor = vec4(.5 * (r - l + t - b), 0., 0., 1.); }",{e:o()}),press:r("uniform sampler2D w; void main(){ gl_FragColor = vec4((texture2D(s, q - vec2(e.x,0.)).x + texture2D(s, q + vec2(e.x,0.)).x + texture2D(s, q - vec2(0.,e.y)).x + texture2D(s, q + vec2(0.,e.y)).x - texture2D(w, q).x) * .25, 0., 0., 1.); }",{e:o(),w:null}),fix:r("uniform sampler2D w; void main(){ gl_FragColor = vec4(texture2D(s, q).xy - .5 * vec2(texture2D(w, q + vec2(e.x,0.)).x - texture2D(w, q - vec2(e.x,0.)).x, texture2D(w, q + vec2(0.,e.y)).x - texture2D(w, q - vec2(0.,e.y)).x), 0., 1.); }",{e:o(),w:null})},A=r(`float m(vec2 p){ vec3 c = texture2D(s, p).rgb; return dot(c, vec3(.4)); } void main(){ vec3 c = max(texture2D(s, q).rgb, 0.); vec2 g = vec2(m(q + vec2(e.x,0.)) - m(q - vec2(e.x,0.)), m(q + vec2(0.,e.y)) - m(q - vec2(0.,e.y))); vec3 n = normalize(vec3(-g * 2.6, .55)); float l = max(0., dot(n, normalize(vec3(-.5,.7,.6)))), sp = pow(max(0., dot(reflect(vec3(0.,0.,-1.), n), normalize(vec3(-.5,.7,.5)))), 26.); c = 1. - exp(-c * 1.25); float k = max(c.r, max(c.g, c.b)); gl_FragColor = vec4(vec3(.0037,.0037,.0044) + c * (.42 + .85 * l) + sp * k * .75, 1.);
#include <colorspace_fragment>
}`,{e:o()}),l=new ue(new Ze(2,2),A);l.frustumCulled=!1,i.scene.add(l);let c=null,u,h,p,g,w,f=o(1,1),d=[],y=0,R=0,T=9,E=1,_=0,m=[["#1f4dff","#ff6a1f","#4a8cff","#f4f7ff"],["#ff2458","#ff9a1f","#5a22ff","#ffe9d0"],["#06bfae","#1f4dff","#8bea2a","#e6fff6"]].map(F=>F.map(O=>new St(O))),x=(F,O)=>new Ne(F,O,{type:Ye,depthBuffer:!1}),M=(F,O)=>({a:x(F,O),b:x(F,O),swap(){[this.a,this.b]=[this.b,this.a]}}),v=()=>u?[u.a,u.b,h.a,h.b,p.a,p.b,g,w]:[],S=()=>{v().forEach(N=>N.dispose());let F=f.x/f.y,O=N=>F>1?[Math.round(N*F),N]:[N,Math.round(N/F)];u=M(...O(168)),p=M(...O(168)),g=x(...O(168)),w=x(...O(168)),h=M(...O(640))};i.prep=F=>{c=F},i.free=()=>v().forEach(F=>F.dispose());let U=(F,O,N)=>{for(let[Q,j]of Object.entries(N))F.uniforms[Q].value=j;let W=N.s;F.uniforms.e.value.set(1/W.image.width,1/W.image.height),t.material=F,c.setRenderTarget(O),c.render(e,n)},B=(F,O,N,W,Q,j=.0016,Y=1)=>{d.push({x:F,y:O,vx:N,vy:W,c:Q,r:j,power:Y})},P=()=>m[_][Math.random()*4|0],D=(F,O)=>{R++;let N=P();d.push({x:F,y:O,ring:7,r:.012}),B(F,O,0,0,N,.007,.62),B(F+st(.03,-.03),O+st(.03,-.03),0,0,P(),.0016,.8)};i.step=F=>{if(!c)return;(!u||Math.abs(h.a.width/h.a.height-f.x/f.y)>.02)&&S();let O=Math.min(F,.033);if(y+=F,T+=F,E-=F,T>2.5){for(let Q=0;Q<3;Q++){let j=y*(.55+Q*.13)+Q*2.1,Y=.5+Math.cos(j)*.27,G=.56+Math.sin(j*1.35)*.22;B(Y,G,-Math.sin(j)*1.5,Math.cos(j*1.35)*1.5,m[_][(Q+(y/5|0))%4],.0011,F*3.2)}E<0&&(E=3.4,D(st(.78,.22),st(.8,.35)))}let N=c.getRenderTarget(),W=c.getScissorTest?.()??!1;U(a.curl,g,{s:u.a.texture}),U(a.twist,u.b,{s:u.a.texture,w:g.texture,dt:O}),u.swap(),d.splice(0,14).forEach(Q=>{let j=o(Q.x,Q.y);if(Q.ring){U(a.add,u.b,{s:u.a.texture,at:j,asp:f,r:Q.r,ring:Q.ring}),u.swap();return}(Q.vx||Q.vy)&&(U(a.add,u.b,{s:u.a.texture,at:j,asp:f,r:Q.r*1.6,ring:0,c:new de(Q.vx,Q.vy,0,0).multiplyScalar(.35)}),u.swap()),U(a.add,h.b,{s:h.a.texture,at:j,asp:f,r:Q.r,ring:0,c:new de(Q.c.r,Q.c.g,Q.c.b,0).multiplyScalar(Q.power)}),h.swap()}),U(a.div,w,{s:u.a.texture});for(let Q=0;Q<16;Q++)U(a.press,p.b,{s:p.a.texture,w:w.texture}),p.swap();U(a.fix,u.b,{s:u.a.texture,w:p.a.texture}),u.swap(),U(a.move,u.b,{s:u.a.texture,v:u.a.texture,dt:O,fade:.25,asp:f}),u.swap(),U(a.move,h.b,{s:h.a.texture,v:u.a.texture,dt:O,fade:.42,asp:f}),h.swap(),c.setRenderTarget(N),A.uniforms.s.value=h.a.texture,A.uniforms.e.value.set(1.5/h.a.width,1.5/h.a.height)},i.view=(F,O)=>{let N=F/O;f.set(N>1?N:1,N>1?1:1/N)};let k=Zt;return i.down=()=>{T=0,k=P()},i.drag=(F,O,N,W,Q)=>{T=0,R++,B((W+1)/2,(Q+1)/2,ce(F/N,-7,7),ce(-O/N,-7,7),k,.0016,.34)},i.poke=(F,O)=>{T=0,D((F+1)/2,(O+1)/2)},i.buttons=[["\uD55C\uAEBC\uBC88\uC5D0 \uD130\uB728\uB9AC\uAE30",()=>{for(let F=0;F<6;F++)D(st(.9,.1),st(.9,.3))}],["\uBB3C\uAC10 \uBC14\uAFB8\uAE30",()=>{_=(_+1)%3}]],i.note=()=>"\uBB3C\uAC10\uC774 \uBC00\uB9AC\uACE0 \uD718\uAC10\uAE30\uB294 \uD750\uB984\uC744 \uADF8 \uC790\uB9AC\uC5D0\uC11C \uACC4\uC0B0\uD569\uB2C8\uB2E4",i.hint="\uC190\uB05D\uC73C\uB85C \uD718\uC800\uC5B4 \uBCF4\uC138\uC694. \uB204\uB974\uBA74 \uBB3C\uAC10\uC774 \uD130\uC9D1\uB2C8\uB2E4.",i};var Ui=new St("#ffb04d"),Cn=new St("#ff5a2e"),E_=new St("#5a6385"),wi=new St("#8fb0ff"),S_=gt(0,1,0),ql=(i,t,e,n,s=.16)=>{let r=gt(),o=null;return t.forEach(a=>{r.copy(a.at).project(i.cam);let A=Math.hypot((r.x-e)*i.cam.aspect,r.y-n);A<s&&(s=A,o=a)}),o},Ou=()=>{let i=Ge(36),t=7,e=5,n=t*e,s=.42;i.bloom=[.55,.55,.45],Hl(i),xn(i);let r=gn(i,4.4,.05,.62,.12),o=new ve(new Pe(.16,.16,.8,28),new ze({roughness:.28,metalness:.65}),n),a=new ve(new Pe(.166,.166,1,28,1,!0),new rn({transparent:!0,opacity:.85,blending:We,depthWrite:!1}),n),A=new ve(new Pe(.06,.06,.06,16),new ze({color:"#dfe6ff",roughness:.3,metalness:.7}),n),l=new ue(new Qe(t*s+.24,.08,e*s+.24),new ze({color:"#151a2c",roughness:.6,metalness:.4})),c=new Oe(900),u=new Te(1800),h=new be,p=new St;l.position.y=-.45;for(let B of[o,a,A])B.frustumCulled=!1;i.scene.add(l,o,a,A,c.o,u.o),i.mats=[u.o.material];let g=B=>({i:B,at:gt((B%t-(t-1)/2)*s,0,((B/t|0)-(e-1)/2)*s),T:28+st(4),heat:0,log:[],eta:99,cut:0,dead:0,y:0,vy:0}),w=Array.from({length:n},(B,P)=>g(P)),f=0,d=0,y=2.5,R=!0,T=0,E=0,_=[],m=0,x=null,M=0,v=0,S=B=>{B.dead=1,E++,m=1,v=.1,B.vy=st(4,2.6);for(let P=0;P<150;P++){let D=st(6.283),k=st(3.4,.4);_.push({p:B.at.clone().setY(.4),v:gt(Math.cos(D)*k,st(4.6,.6),Math.sin(D)*k),t:st(1.2,.4)})}w.forEach(P=>{if(P.dead||P===B)return;P.at.distanceTo(B.at)<s*1.5&&(P.heat=Math.max(P.heat,st(20,9)))})},U=B=>{B&&!B.dead&&!B.cut&&(B.heat=Math.max(B.heat,14))};return i.step=B=>{f+=B,y-=B,d+=B,M-=B,m*=Math.exp(-B*4),v*=Math.exp(-B*5),y<0&&R&&(y=4.5,U(w[Math.random()*n|0]));let P=d>.1;P&&(d=0),w.forEach(D=>{if(D.dead){D.dead+=B,D.dead<8&&(D.vy-=9*B,D.y=Math.max(-6,D.y+D.vy*B)),D.dead>9&&Object.assign(D,g(D.i));return}if(D.T+=(D.heat*(D.T>55?1.9:1)+st(1.2,-1.2)-(D.T-30)*(D.cut>0?1.1:D.heat?.02:.5))*B,D.cut>0&&(D.heat=0,D.cut-=B),P){D.log.push(D.T),D.log.length>12&&D.log.shift();let k=D.log.length;if(k>7){let F=(k-1)/2,O=D.log.reduce((j,Y)=>j+Y)/k,N=0,W=0;D.log.forEach((j,Y)=>{N+=(Y-F)*(j-O),W+=(Y-F)**2});let Q=N/W*10;if(D.eta=Q>3?(110-D.T)/Q:99,R&&!D.cut&&D.eta<4.2&&D.T>42){D.cut=3.5,T++,x={at:D.at,text:`${D.eta.toFixed(1)}\uCD08 \uB4A4 \uD3ED\uBC1C \uC608\uCE21, \uC804\uC6D0 \uCC28\uB2E8`},M=2.4;for(let j=0;j<40;j++)_.push({p:D.at.clone().setY(st(.4,-.4)),v:gt(st(1,-1),st(1.4),st(1,-1)),t:st(.8,.3),cool:!0})}}}D.T>110&&S(D)}),w.forEach((D,k)=>{let F=ce((D.T-34)/70,0,1),O=F>.02;h.position.copy(D.at),h.position.y=D.y,h.rotation.set(D.dead*3,0,D.dead*2),h.scale.setScalar(D.dead>8?.001:1+F*.06),h.updateMatrix(),o.setMatrixAt(k,h.matrix),p.set(D.dead?"#0c0c0e":"#5c6888").lerp(Cn,F*.6),o.setColorAt(k,p),h.translateY(.43),h.updateMatrix(),A.setMatrixAt(k,h.matrix);let N=D.dead?.001:.3+.42*(.5+.5*Math.sin(f*.5+k*.3));if(h.rotation.set(0,0,0),h.scale.set(1,O?.8:N,1),h.position.set(D.at.x,O?0:-.4+N/2,D.at.z),h.updateMatrix(),a.setMatrixAt(k,h.matrix),p.copy(Wt).lerp(Ui,ce(F*2.4,0,1)).lerp(Cn,ce(F*2-1,0,1)).multiplyScalar(D.dead?0:D.cut>0?.25:.45+F*1.5+(O?.25*Math.sin(f*20):0)),a.setColorAt(k,p),!D.dead){let W=D.at.x,Q=D.at.z;if(D.log.forEach((j,Y)=>{if(!Y)return;let G=xt=>.62+(xt-28)/90*.8,dt=xt=>W-.13+xt*.022;c.put(dt(Y-1),G(D.log[Y-1]),Q,O?Ui:Wt,O?1:.35),c.put(dt(Y),G(j),Q,O?Ui:Wt,O?1:.35)}),R&&D.eta<20&&!D.cut){let j=Y=>.62+(Y-28)/90*.8;for(let Y=0;Y<7;Y++){let G=Y/7,dt=G+.08;c.put(W+.13+G*.16,j(D.T+(110-D.T)*G),Q,Zt,.9),c.put(W+.13+dt*.16,j(D.T+(110-D.T)*dt),Q,Zt,.9)}}}});for(let D of[o,a,A])D.instanceMatrix.needsUpdate=!0,D.instanceColor&&(D.instanceColor.needsUpdate=!0);_=_.filter(D=>(D.t-=B,D.cool||(D.v.y-=7*B),D.p.addScaledVector(D.v,B),u.put(D.p.x,D.p.y,D.p.z,D.cool?4:6,D.cool?wi:D.t>.6?Ui:Cn,Math.min(1,D.t*2)),D.t>0)),m>.05&&u.put(0,.4,0,420,Ui,m*.25),u.done(),c.done(),r(B),i.cam.position.add(gt(st(v,-v),st(v,-v),0)),i.labels=M>0?[{v:x.at.clone().setY(1.25),text:x.text,a:M}]:[]},i.poke=(B,P)=>{let D=ql(i,w,B,P,.2);D&&(D.cut=0,U(D))},i.buttons=[["\uC140 \uACFC\uC5F4\uC2DC\uD0A4\uAE30",()=>{for(let B=0;B<3;B++)U(w[Math.random()*n|0])}],["\uC608\uCE21 \uB044\uAE30",()=>{R=!R,R||U(w[(e>>1)*t+(t>>1)])}]],i.on=B=>B===1?!R:null,i.note=()=>R?`\uD130\uC9C0\uAE30 \uC804\uC5D0 \uB9C9\uC740 \uC140 ${T}\uAC1C, \uB193\uCE5C \uC140 ${E}\uAC1C`:`\uC608\uCE21 \uC5C6\uC774 \uB450\uC790 \uC140 ${E}\uAC1C\uAC00 \uD130\uC84C\uC2B5\uB2C8\uB2E4`,i.hint="\uC140\uC744 \uB204\uB974\uBA74 \uB728\uAC70\uC6CC\uC9D1\uB2C8\uB2E4. \uC608\uCE21\uC744 \uB044\uBA74 \uC606 \uC140\uAE4C\uC9C0 \uBC88\uC9D1\uB2C8\uB2E4.",i},Kl=i=>{let t=3735928559,e=1103547991;for(let n=0;n<i.length;n++){let s=i.charCodeAt(n);t=Math.imul(t^s,2654435761),e=Math.imul(e^s,1597334677)}return t=Math.imul(t^t>>>16,2246822507)^Math.imul(e^e>>>13,3266489909),e=Math.imul(e^e>>>16,2246822507)^Math.imul(t^t>>>13,3266489909),(e>>>0).toString(16).padStart(8,"0")+(t>>>0).toString(16).padStart(8,"0")},Gu=()=>{let i=Ge(38),t=11;i.bloom=[.38,.5,.55],Hl(i),xn(i);let e=gn(i,6.4,-.35,.22,.05),n=new Oe(4200),s=new Te(2200),r=new be,o=new ve(new Qe(.5,.5,.5),new ze({roughness:.6,metalness:.1,transparent:!0,opacity:.7}),t),a=gt(),A=new St;o.frustumCulled=!1,i.scene.add(o,n.o,s.o),i.mats=[s.o.material];let l=0,c=[],u=0,h=0,p=[],g=-1,w=0,f=-1,d=0,y="",R=0,T=()=>{let x=c.at(-1),M={id:++l,prev:x?x.hash:"0",who:`\uC2E0\uBD84\uC99D ${1e3+l}`,ok:!0,born:0,spin:st(6)};M.hash=Kl(M.id+M.prev+M.who),M.real=M.who,c.push(M)};for(let x=0;x<t;x++)T();let E=(x,M)=>{let v=x*.62-3.1;return M.set(Math.cos(v)*1.75,(x-(t-1)/2)*.21,Math.sin(v)*1.75)},_=()=>{let x=c[0].prev;c.forEach(M=>{M.ok=M.prev===x&&Kl(M.id+M.prev+M.who)===M.hash,x=M.ok?M.hash:"x"})},m=x=>{let M=c[x];if(!(!M||w>0)){M.who=`\uC704\uC870 \uC2E0\uBD84\uC99D ${1e3+M.id}`,_(),g=x,w=5.2,f=-1,d++,y=`${M.hash.slice(0,6)}\uC774\uC5B4\uC57C \uD558\uB294\uB370 ${Kl(M.id+M.prev+M.who).slice(0,6)}`,E(x,a);for(let v=0;v<120;v++)p.push({p:a.clone(),v:gt(st(2,-2),st(2,-2),st(2,-2)),t:st(1.1,.3),c:Cn})}};return i.step=x=>{if(h+=x,w>0){if(w-=x,w<2.6&&f<0&&(f=g),f>=0&&w<2.6){let S=Math.min(c.length-1,g+Math.floor((2.6-w)/1.8*(c.length-g)));for(;f<=S;){let U=c[f];U.who=U.real,E(f,a);for(let B=0;B<26;B++)p.push({p:a.clone(),v:gt(st(1,-1),st(1,-1),st(1,-1)),t:st(.7,.2),c:wi});f++}_()}w<=0&&(g=f=-1,R++)}else u+=x*.5,u>=1&&(u--,c.shift(),T(),c.at(-1).born=1);let M=null,v=.25;c.forEach((S,U)=>{S.born=Math.max(0,S.born-x*1.4),S.spin+=x*(S.ok?.35:5),E(U-u,a);let B=!S.ok;B&&a.add(gt(st(.03,-.03),st(.03,-.03),st(.03,-.03))),S.at=a.clone(),r.position.copy(a),r.rotation.set(S.spin*.5,S.spin,0),r.scale.setScalar((1-S.born)*(B?1.12:1)*Math.min(1,U-u+1||1)),r.updateMatrix(),o.setMatrixAt(U,r.matrix),o.setColorAt(U,A.copy(B?Cn:Wt).multiplyScalar(B?1:.55));let P=B?Ui:wi,D=[[-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1],[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]].map(k=>gt(...k).multiplyScalar(v*1.02).applyMatrix4(r.matrix));[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]].forEach(([k,F])=>{n.put(D[k].x,D[k].y,D[k].z,P,.95),n.put(D[F].x,D[F].y,D[F].z,P,.95)});for(let k=0;k<16;k++){let F=parseInt(S.hash[k],16),O=gt((k%4-1.5)*.09,((k/4|0)-1.5)*.09,v*1.03).applyMatrix4(r.matrix);s.put(O.x,O.y,O.z,3+F*.35,B?Ui:Zt,.35+F/24)}if(M){let F=!S.ok;for(let O=0;O<9;O++){let N=(O+h*1.4%1)/9;if(F&&N>.3&&N<.7)continue;let W=M.clone().lerp(S.at,N);s.put(W.x,W.y,W.z,5,F?Cn:Wt,.9)}for(let O of[-.03,.03])if(F){let N=M.clone().lerp(S.at,.3),W=M.clone().lerp(S.at,.7);n.put(M.x,M.y+O,M.z,Cn,.8),n.put(N.x,N.y+O-.06,N.z,Cn,.8),n.put(W.x,W.y+O-.06,W.z,Cn,.8),n.put(S.at.x,S.at.y+O,S.at.z,Cn,.8)}else n.put(M.x,M.y+O,M.z,Wt,.9),n.put(S.at.x,S.at.y+O,S.at.z,Wt,.9)}M=S.at});for(let S=0;S<26;S++){let U=S/26*6.283+h*.05,B=Math.sin(S*2.4)*1.25,P=Math.cos(U)*2.75,D=Math.sin(U)*2.75;if(s.put(P,B,D,9,wi,.8),f>=0){let k=c[Math.min(f,c.length-1)].at;n.put(P,B,D,wi,.35),n.put(k.x,k.y,k.z,wi,.35);let F=(h*2+S*.13)%1;s.put(P+(k.x-P)*F,B+(k.y-B)*F,D+(k.z-D)*F,5,Zt,.9)}}o.instanceMatrix.needsUpdate=!0,o.instanceColor.needsUpdate=!0,p=p.filter(S=>(S.t-=x,S.p.addScaledVector(S.v,x),S.v.multiplyScalar(Math.exp(-x*2)),s.put(S.p.x,S.p.y,S.p.z,4.5,S.c,Math.min(1,S.t*2)),S.t>0)),s.done(),n.done(),e(x),i.labels=g>=0&&c[g].at?[{v:c[g].at.clone().add(gt(0,.45,0)),text:f<0?`\uC704\uC870 \uBC1C\uAC01, \uD574\uC2DC\uAC00 ${y}`:"\uB2E4\uB978 \uCEF4\uD4E8\uD130\uC758 \uC7A5\uBD80\uB85C \uB418\uB3CC\uB9AC\uB294 \uC911",a:1}]:[]},i.poke=(x,M)=>{let v=ql(i,c.filter(S=>S.at),x,M,.24);v&&m(c.indexOf(v))},i.buttons=[["\uC2E0\uBD84\uC99D \uC704\uC870\uD558\uAE30",()=>m(2+Math.random()*4|0)]],i.note=()=>w>0&&f<0?`\uBE14\uB85D \uD558\uB098\uB97C \uACE0\uCE58\uC790 \uB4A4\uC758 ${c.length-g-1}\uAC1C\uAE4C\uC9C0 \uBAA8\uB450 \uC5B4\uAE0B\uB0AC\uC2B5\uB2C8\uB2E4`:`\uC2E0\uBD84\uC99D ${l}\uAC1C\uB97C \uC774\uC5B4 \uBD99\uC600\uACE0, \uC704\uC870 ${d}\uAC74\uC744 \uC7A1\uC544\uB0C8\uC2B5\uB2C8\uB2E4`,i.hint="\uC544\uBB34 \uBE14\uB85D\uC774\uB098 \uB20C\uB7EC \uC704\uC870\uD574 \uBCF4\uC138\uC694. \uC774\uC5B4\uC9C4 \uD574\uC2DC\uAC00 \uB9DE\uC9C0 \uC54A\uC544 \uBC14\uB85C \uB4E4\uD0B5\uB2C8\uB2E4.",i},Xl=["\uC561\uC158","\uB85C\uB9E8\uC2A4","SF","\uCF54\uBBF8\uB514","\uACF5\uD3EC","\uB2E4\uD050","\uC74C\uC545","\uC2A4\uD3EC\uCE20"],Qu=["#2f62ff","#ff9ec4","#59d0ff","#ffc24d","#8b5cff","#9fe0b0","#ffffff","#ff7a4d"].map(i=>new St(i)),ku=()=>{let i=Ge(42),t=420;i.bloom=[.45,.5,.45],xn(i);let e=gn(i,5.4,-.2,.16,.05),n=document.createElement("canvas");n.width=n.height=512;let s=n.getContext("2d");for(let M=0;M<16;M++){let v=M%4*128,S=(M/4|0)*128,U=s.createLinearGradient(v,S,v+60,S+128);U.addColorStop(0,"#fff"),U.addColorStop(1,"#555"),s.fillStyle=U,s.fillRect(v+2,S+2,124,124),s.fillStyle="#0009";for(let B=0;B<4;B++)s.beginPath(),M%3?s.arc(v+20+(M*37+B*41)%88,S+24+(M*23+B*29)%60,8+(M*7+B*11)%24,0,7):s.rect(v+12+(M*29+B*31)%70,S+14+(M*17+B*23)%50,14+B*9,34),s.fill();s.fillStyle="#fffd",s.fillRect(v+14,S+98,60+M*3%30,8),s.fillRect(v+14,S+111,40,5)}let r=new Yi(n),o=new Ze(.2,.28),a=new rn({map:r,side:Le}),A=new Zn(new Float32Array(t).map(()=>Math.random()*16|0),1);o.setAttribute("pic",A),a.onBeforeCompile=M=>{M.vertexShader=M.vertexShader.replace("#include <common>",`#include <common>
attribute float pic;`).replace("#include <uv_vertex>",`#include <uv_vertex>
 vMapUv = (uv + vec2(mod(pic, 4.), floor(pic / 4.))) / 4.;`)};let l=new ve(o,a,t),c=new Oe(500),u=new Te(900),h=new be,p=new St;l.frustumCulled=!1,i.scene.add(l,c.o,u.o),i.mats=[u.o.material];let g=Xl.map((M,v)=>{let S=1-2*(v+.5)/8,U=Math.sqrt(1-S*S),B=v*2.4;return gt(Math.cos(B)*U,S*.75,Math.sin(B)*U).multiplyScalar(1.85)}),w=Array.from({length:t},(M,v)=>{let S=v%8,U=g[S].clone().add(gt(st(1,-1),st(1,-1),st(1,-1)).normalize().multiplyScalar(st(.95)**.7));return{home:U,at:U.clone(),k:S,s:1,f:0,liked:0}}),f=gt(0,0,0),d=gt(),y=[],R=[],T=0,E=0,_=[],m=0,x=M=>{M&&(E=0,m++,M.liked=1,y.push(M),y.length>4&&(y.shift().liked=0),d.set(0,0,0),y.forEach((v,S)=>d.addScaledVector(v.home,(S+1)/y.reduce((U,B,P)=>U+P+1,0))),R=w.filter(v=>!y.includes(v)).sort((v,S)=>v.home.distanceToSquared(d)-S.home.distanceToSquared(d)).slice(0,6))};return x(w[0]),x(w[8]),i.step=M=>{if(T+=M,E+=M,E>4){let B=Math.random()*8|0;x(w[B+8*(Math.random()*50|0)])}f.lerp(d,ye(M,2.6)),_.push(f.clone()),_.length>60&&_.shift();let v=gt(1,0,0).applyQuaternion(i.cam.quaternion),S=gt(0,1,0).applyQuaternion(i.cam.quaternion),U=gt(0,0,1).applyQuaternion(i.cam.quaternion);w.forEach((B,P)=>{let D=R.indexOf(B),k=D>=0;B.f+=((k?1:0)-B.f)*ye(M,4);let F=k?f.clone().addScaledVector(v,Math.cos(D/6*6.283+T*.3)*.78).addScaledVector(S,Math.sin(D/6*6.283+T*.3)*.62).addScaledVector(U,.7):B.home;if(B.at.lerp(F,ye(M,k?3.2:2.2)),B.s+=((k?1.75:B.liked?1.35:1)-B.s)*ye(M,5),h.position.copy(B.at),h.position.y+=Math.sin(T+P)*.02,h.quaternion.copy(i.cam.quaternion),h.scale.setScalar(B.s),h.updateMatrix(),l.setMatrixAt(P,h.matrix),p.copy(Qu[B.k]).multiplyScalar(k?1.15:B.liked?1.1:.3+.12*Math.sin(T*.7+P)),l.setColorAt(P,p),k){c.put(f.x,f.y,f.z,Zt,B.f*.8),c.put(B.at.x,B.at.y,B.at.z,Qu[B.k],B.f*.8);let O=(T*1.3+D*.17)%1,N=f.clone().lerp(B.at,O);u.put(N.x,N.y,N.z,5,Zt,.9)}B.liked&&(c.put(f.x,f.y,f.z,Wt,.6),c.put(B.at.x,B.at.y,B.at.z,Wt,.6))}),l.instanceMatrix.needsUpdate=!0,l.instanceColor.needsUpdate=!0,_.forEach((B,P)=>u.put(B.x,B.y,B.z,2+P/9,Wt,P/60*.7)),u.put(f.x,f.y,f.z,34,Wt,.7),u.put(f.x,f.y,f.z,15,Zt,1),u.done(),c.done(),e(M),i.labels=[{v:f,text:"\uB098",a:1},...g.map((B,P)=>({v:B.clone().multiplyScalar(1.35),text:Xl[P],a:.75}))]},i.poke=(M,v)=>x(ql(i,w,M,v,.14)),i.buttons=[["\uB2E4\uB978 \uCDE8\uD5A5\uC73C\uB85C",()=>{y.forEach(v=>{v.liked=0}),y=[];let M=Math.random()*8|0;for(let v=0;v<3;v++)x(w[M+8*(Math.random()*50|0)])}]],i.note=()=>{let M=[...new Set(R.map(v=>Xl[v.k]))];return`\uACE0\uB978 \uAC83 ${m}\uAC1C\uB85C \uCDE8\uD5A5\uC744 \uC9D0\uC791\uD574 ${M.slice(0,2).join(", ")} \uCABD \uC791\uD488 6\uAC1C\uB97C \uACE8\uB790\uC2B5\uB2C8\uB2E4`},i.hint="\uB9C8\uC74C\uC5D0 \uB4DC\uB294 \uCE74\uB4DC\uB97C \uB204\uB974\uBA74 \uCDE8\uD5A5\uC774 \uADF8\uCABD\uC73C\uB85C \uC62E\uACA8 \uAC11\uB2C8\uB2E4. \uAC00\uC0C1\uC758 \uC791\uD488 420\uD3B8\uC785\uB2C8\uB2E4.",i},Hu=()=>{let i=Ge(38),t=70,e=46,n=400;i.bloom=[.5,.55,.2],xn(i);let s=gn(i,5,.05,.24,0,-.55),r=new Oe(n*e+1600),o=new Te(900);i.scene.add(r.o,o.o),i.mats=[o.o.material];let a=[100],A=.012,l=0,c=0,u=0,h=0,p=0,g=0,w=[],f=[],d=()=>Math.sqrt(-2*Math.log(1-Math.random()))*Math.cos(6.283*Math.random());for(let M=1;M<t;M++)a.push(a[M-1]*Math.exp(d()*A+.001));let y=M=>(M-t)*.034+.1,R=M=>Math.log(M/E)*2.6,T=()=>{let M=a.slice(-20).map((v,S,U)=>S?Math.log(v/U[S-1]):0).slice(1);return Math.sqrt(M.reduce((v,S)=>v+S*S,0)/M.length)},E=100,_=Array.from({length:n},()=>Array.from({length:e},d)),m=T();f=_.map((M,v)=>(v/n-.5)*2.4);let x=()=>{m+=(T()-m)*.35;let M=a.at(-1);w=_.map(S=>{let U=M;return S.map(B=>U*=Math.exp(B*m))});let v=w.map(S=>S[e-1]).sort((S,U)=>S-U);h=v[n*.05|0]/M-1,p=v[n*.95|0]/M-1};return x(),i.step=M=>{if(l+=M,c+=M,u*=Math.exp(-M*.35),g=Math.min(1,g+M*.7),c>.09){c=0;let N=A*(1+u*5);a.push(ce(a.at(-1)*Math.exp(d()*N+(u>.8?-.03:6e-4)-Math.log(a.at(-1)/100)*.01),20,500)),a.shift(),_.forEach(W=>{W.shift(),W.push(d())}),x()}E+=(a.at(-1)-E)*ye(M,1.4);let v=a.at(-1),S=v*(1+h),U=v*(1+p),B=R(v),P=y(t-1),D=e*g|0;w.forEach((N,W)=>{let Q=N[e-1]<S,j=Q?Cn:Wt,Y=P,G=B,dt=0;for(let xt=0;xt<D;xt+=2){let q=y(t+xt),K=R(N[xt]),vt=f[W]*Math.sqrt((xt+1)/e),pt=(Q?.5:.2)*(1-xt/e*.35);r.put(Y,G,dt,j,pt),r.put(q,K,vt,j,pt),Y=q,G=K,dt=vt}W%2===0&&o.put(Y,G,dt,Q?6:4,Q?Ui:wi,.9)});for(let N=1;N<t;N++)for(let W=-2;W<3;W++){let Q=.35+.65*N/t;r.put(y(N-1),R(a[N-1])+W*.005,0,Zt,Q),r.put(y(N),R(a[N])+W*.005,0,Zt,Q),!W&&N%2&&(r.put(y(N),R(a[N]),0,Wt,.45),r.put(y(N),-1.25,0,Wt,0))}o.put(P,B,0,34,Wt,.8),o.put(P,B,0,14,Zt,1);let k=30,F=Array(k).fill(0),O=y(t+e)+.06;w.forEach(N=>{let W=Math.floor((R(N[e-1])+1.3)/2.6*k);F[W]!==void 0&&F[W]++}),F.forEach((N,W)=>{let Q=-1.3+(W+.5)/k*2.6,j=Q<R(S);for(let Y=-3;Y<4;Y++)r.put(O,Q+Y*.008,0,j?Cn:wi,.95),r.put(O+N/n*3.2,Q+Y*.008,0,j?Cn:wi,.95)}),o.done(),r.done(),s(M),i.cam.position.x+=Math.sin(l*.22)*.7,i.cam.lookAt(.25,0,0),i.labels=[{v:gt(O-.55,R(S)-.04,0),text:`\uB098\uC05C 5%\uB294 ${(h*100).toFixed(1)}% \uC544\uB798`,a:g},{v:gt(O-.55,R(U)+.1,0),text:`\uC88B\uC740 5%\uB294 +${(p*100).toFixed(1)}% \uC704`,a:g}]},i.poke=()=>{u=1},i.buttons=[["\uD3ED\uB77D \uC77C\uC73C\uD0A4\uAE30",()=>{u=1}],["\uB2E4\uC2DC \uC794\uC794\uD558\uAC8C",()=>{u=0,a=a.map((M,v)=>100*Math.exp(Math.sin(v*.3)*.01)),x()}]],i.note=()=>`\uC55E\uB0A0\uC744 400\uBC88 \uADF8\uB824 \uBCF4\uB2C8 \uC704\uD5D8\uB3C4\uB294 ${m<.015?"\uB0AE\uC74C":m<.03?"\uBCF4\uD1B5":"\uB192\uC74C"}. \uD558\uB8E8 \uD754\uB4E4\uB9BC ${(m*100).toFixed(1)}%`,i.hint="\uD654\uBA74\uC744 \uB204\uB974\uBA74 \uC2DC\uC7A5\uC5D0 \uCDA9\uACA9\uC774 \uC635\uB2C8\uB2E4. \uC2E4\uC81C \uC885\uBAA9\uC774 \uC544\uB2CC \uAC00\uC0C1\uC758 \uC8FC\uAC00\uC785\uB2C8\uB2E4.",i};var Ju=(i,t,e=1)=>{let n=i*Math.PI/180,s=t*Math.PI/180;return gt(Math.cos(n)*Math.sin(s)*e,Math.sin(n)*e,Math.cos(n)*Math.cos(s)*e)},zu=[["\uC11C\uC6B8",37.6,127],["\uB3C4\uCFC4",35.7,139.7],["\uC2F1\uAC00\uD3EC\uB974",1.3,103.8],["\uBB44\uBC14\uC774",19,72.8],["\uC2DC\uB4DC\uB2C8",-33.9,151.2],["\uD504\uB791\uD06C\uD478\uB974\uD2B8",50.1,8.7],["\uB7F0\uB358",51.5,-.1],["\uC2A4\uD1A1\uD640\uB984",59.3,18],["\uB450\uBC14\uC774",25.2,55.3],["\uCF00\uC774\uD504\uD0C0\uC6B4",-33.9,18.4],["\uC0C1\uD30C\uC6B8\uB8E8",-23.5,-46.6],["\uBC84\uC9C0\uB2C8\uC544",38.9,-77.4],["\uC624\uB9AC\uAC74",45.5,-122.7],["\uB308\uB7EC\uC2A4",32.8,-96.8]],Vu=[[35.2,129],[33.5,126.5],[36.3,127.4],[43,141.3],[34.7,135.5],[39.9,116.4],[31.2,121.5],[23.1,113.3],[30.6,104],[22.3,114.2],[25,121.5],[14.6,121],[21,105.8],[13.7,100.5],[10.8,106.7],[-6.2,106.8],[3.1,101.7],[28.6,77.2],[13,80.3],[22.6,88.4],[23.8,90.4],[24.9,67],[35.7,51.4],[41,29],[55.8,37.6],[59.9,30.3],[50.5,30.5],[52.2,21],[52.5,13.4],[48.9,2.3],[40.4,-3.7],[41.9,12.5],[38.7,-9.1],[30,31.2],[6.5,3.4],[-1.3,36.8],[9,38.7],[33.6,-7.6],[-26.2,28],[-37.8,145],[-27.5,153],[-31.9,115.9],[-36.8,174.8],[40.7,-74],[42.4,-71],[25.8,-80.2],[41.9,-87.6],[34,-118.2],[37.8,-122.4],[49.3,-123.1],[43.7,-79.4],[39.7,-105],[19.4,-99.1],[4.7,-74],[-12,-77],[-33.4,-70.6],[-34.6,-58.4],[-22.9,-43.2],[-3.7,-38.5],[21.3,-157.9],[61.2,-149.9],[64.1,-21.9],[56,92.9],[43.1,131.9]].map(i=>Ju(...i)),r1=i=>{let t=Ge(i?24:34),e=new hn;t.dot=.62;let n=Array.from({length:6},()=>new de(0,0,0,9)),s=0;t.scene.add(e),t.bloom=[.36,.5,.2];let r=Gs(cA),o=[];for(let Q=0;Q<36e3;Q++)r[Q>>3]&1<<(Q&7)&&o.push(Q);let a=new Te(o.length,zr(`attribute float size; attribute vec3 tint; attribute float a; uniform float u; uniform vec4 w[6]; varying vec4 c;
    void main(){ vec3 n = normalize(position); float lift = 0., hot = 0.; for (int i = 0; i < 6; i++) { float t = w[i].w; if (t > 2.6) continue; float d = acos(clamp(dot(n, w[i].xyz), -1., 1.)) - t * .75; float r = exp(-d * d * 260.) * (1. - t / 2.6); lift += r * .075; hot += r; }
    vec4 p = modelViewMatrix * vec4(position * (1. + lift), 1.); vec3 v = normalize((modelViewMatrix * vec4(n, 0.)).xyz); float f = dot(v, normalize(-p.xyz)); c = vec4(mix(tint, vec3(1.), min(1., hot)), a * smoothstep(-.02, .5, f) + min(1., hot) * .8 * step(0., f)); gl_Position = projectionMatrix * p; gl_PointSize = size * u * (1. + hot * .9); }`,{w:{value:n}}));o.forEach(Q=>{let j=1-2*(Q+.5)/36e3,Y=Math.sqrt(1-j*j),G=Q*137.50776405*Math.PI/180;a.put(Math.sin(G)*Y,j,Math.cos(G)*Y,i?5.2:4.6,new St(.42,.5,.78),.72)}),a.done();let A=new ue(new _n(.992,64,48),new pe({vertexShader:"varying vec3 n; varying vec3 v; void main(){ vec4 p = modelViewMatrix * vec4(position,1.); n = normalize(normalMatrix * normal); v = normalize(-p.xyz); gl_Position = projectionMatrix * p; }",fragmentShader:`varying vec3 n; varying vec3 v; void main(){ float f = pow(1. - max(0., dot(n, v)), 3.2); gl_FragColor = vec4(vec3(.004,.006,.014) + vec3(.03,.12,.75) * f, 1.);
#include <colorspace_fragment>
}`})),l=new ue(new _n(1.16,64,48),new pe({side:Ve,transparent:!0,depthWrite:!1,blending:We,vertexShader:"varying vec3 n; varying vec3 v; void main(){ vec4 p = modelViewMatrix * vec4(position,1.); n = normalize(normalMatrix * normal); v = normalize(p.xyz); gl_Position = projectionMatrix * p; }",fragmentShader:"varying vec3 n; varying vec3 v; void main(){ float f = pow(max(0., dot(n, v)), 4.) * 3.2; gl_FragColor = vec4(vec3(.05,.2,1.) * f, f); }"})),c=i?260:1500,u=i?7:11,h=new Te(c*u+900),p=new Oe(zu.length*5+200);e.add(A,a.o,h.o,p.o),t.scene.add(l),t.mats=[a.o.material,h.o.material];let g=zu.map(([Q,j,Y])=>({name:Q,n:Ju(j,Y),load:0,down:0,flash:0})),w=[],f=[],d=0,y=0,R=0,T=90,E=0,_=null,m=0,x=Q=>{let j=null,Y=1e9;for(let G of g){if(G.down>0)continue;let dt=Math.acos(ce(Q.dot(G.n),-1,1))+G.load*.011;dt<Y&&(Y=dt,j=G)}return j},M=(Q,j,Y)=>{if(Q.h=x(j),!Q.h)return!1;let G=Math.acos(ce(j.dot(Q.h.n),-1,1));return Object.assign(Q,{a:j,h0:Y,g:G,t:0,up:Math.min(.42,.05+G*.3),v:1/(.35+G*.85)}),!0},v=(Q,j,Y)=>{let G=Q.g,dt=Math.sin(G);return dt<.001?Y.copy(Q.h.n):Y.copy(Q.a).multiplyScalar(Math.sin((1-j)*G)/dt).addScaledVector(Q.h.n,Math.sin(j*G)/dt),Y.multiplyScalar(1.004+Q.h0*(1-j)**2+Q.up*Math.sin(Math.PI*j))},S=Q=>{n[s].set(Q.x,Q.y,Q.z,0),s=(s+1)%6},U=Q=>{if(!Q||Q.down>0||g.filter(Y=>Y.down<=0).length<4)return;Q.down=9,Q.load=0,S(Q.n),_=Q,m=0;for(let Y=0;Y<260;Y++){let G=gt(st(1,-1),st(1,-1),st(1,-1)).normalize().multiplyScalar(st(.5,.08)).addScaledVector(Q.n,st(.75,.1));f.push({p:Q.n.clone().multiplyScalar(1.02),v:G,t:st(1.5,.5)})}let j=gt();for(let Y of w)if(Y.h===Q){v(Y,Y.t,j);let G=j.length();M(Y,j.clone().normalize(),G-1.004)}},B=-2.05,P=.42,D=i?.1:.05,k=0,F=!1,O=1,N=gt();t.step=Q=>{let j=(i?55:190)*(d>0?5.5:1);for(d-=Q,E+=(j-E)*ye(Q,2.5),y+=E*Q;y>1;){if(y--,w.length>=c){y=0;break}let Y=Vu[Math.random()*Vu.length|0],G={};M(G,Y.clone().add(gt(st(.05,-.05),st(.05,-.05),st(.05,-.05))).normalize(),0)&&w.push(G)}for(let Y of g)Y.load*=Math.exp(-Q*.9),Y.flash*=Math.exp(-Q*5),Y.down>0&&(Y.down-=Q,Y.down<=0&&S(Y.n));w=w.filter(Y=>(Y.t+=Q*Y.v,Y.t<1?!0:(Y.h.load++,Y.h.flash=1,R++,T+=(Y.g*6371/200*2+12+Y.h.load*.25-T)*.006,!1))),f=f.filter(Y=>(Y.t-=Q,Y.p.addScaledVector(Y.v,Q),Y.v.multiplyScalar(Math.exp(-Q*1.4)),Y.t>0)),n.forEach(Y=>{Y.w+=Q}),_&&(m+=Q,m>4.5&&(_=null));for(let Y of w)for(let G=0;G<u;G++){let dt=Y.t-G*.016*(1+Y.v*.4);if(dt<0)break;v(Y,dt,N);let xt=1-G/u;h.put(N.x,N.y,N.z,(G?4.2*xt+1:6.6)*(i?1.5:1),G?Wt:Zt,G?xt*.6:.9)}for(let Y of f)h.put(Y.p.x,Y.p.y,Y.p.z,5,Zt,Math.min(1,Y.t*1.6));for(let Y of g){let G=.05+Math.min(.55,Y.load*.0065),dt=Y.down<=0;if(dt)for(let xt=0;xt<4;xt++){let q=(xt-1.5)*.0035;p.put(Y.n.x+q,Y.n.y,Y.n.z-q,Zt,.75+Y.flash*.25),p.put(Y.n.x*(1+G)+q,Y.n.y*(1+G),Y.n.z*(1+G)-q,Wt,.5)}h.put(Y.n.x*1.006,Y.n.y*1.006,Y.n.z*1.006,dt?10+Y.flash*4:7,dt?Zt:Wt,dt?1:.5+.4*Math.sin(Y.down*9))}h.done(),p.done(),F||(B+=D*Q,D+=((i?.1:.05)-D)*ye(Q,1.2),P+=k*Q,k*=Math.exp(-Q*3),P+=(.38-P)*ye(Q,.25)),e.rotation.set(P,B,0),t.labels=_?[{v:_.n.clone().multiplyScalar(1.1).applyEuler(e.rotation),text:`${_.name} \uBA48\uCDA4, \uB2E4\uB978 \uACF3\uC774 \uB300\uC2E0 \uBC1B\uB294 \uC911`,a:Math.min(1,m*5,(4.5-m)*2)}]:[]},t.view=(Q,j)=>{if(i){t.cam.position.set(0,.84,1.62),t.cam.lookAt(0,.84,0);return}let Y=Math.min(1,Q/j*1.02);t.cam.position.set(0,0,4.4/Y*O),t.cam.lookAt(0,0,0)};let W=(Q,j)=>{let Y=null,G=.16;for(let dt of g){if(dt.down>0||(N.copy(dt.n).applyEuler(e.rotation),N.z<.1))continue;N.project(t.cam);let xt=Math.hypot((N.x-Q)*t.cam.aspect,N.y-j);xt<G&&(G=xt,Y=dt)}return Y};return t.poke=(Q,j)=>{let Y=W(Q,j)||g.filter(G=>G.down<=0&&G.n.clone().applyEuler(e.rotation).z>.25).sort((G,dt)=>dt.load-G.load)[0];U(Y)},t.down=()=>{F=!0,D=k=0},t.drag=(Q,j,Y)=>{B+=Q*1.9,P=ce(P+j*1.4,-1.1,1.2),D=ce(Q*1.9/Y,-5,5),k=ce(j/Y,-2,2)},t.up=()=>{F=!1},t.buttons=[["\uC11C\uBC84 \uD130\uB728\uB9AC\uAE30",()=>t.poke(9,9)],["\uC811\uC18D \uD3ED\uC8FC\uC2DC\uD0A4\uAE30",()=>{d=7}]],t.note=()=>`\uC11C\uBC84 ${g.filter(j=>j.down<=0).length}\uACF3\uC774 1\uCD08\uC5D0 ${Math.round(E*1e3).toLocaleString("ko")}\uAC74\uC744 \uCC98\uB9AC\uD558\uB294 \uBAA8\uC758 \uC2E4\uD5D8. \uD3C9\uADE0 \uC751\uB2F5 ${Math.round(T)}ms`,t.hint="\uBE5B\uB098\uB294 \uC810\uC744 \uB204\uB974\uBA74 \uADF8 \uC11C\uBC84\uAC00 \uBA48\uCDA5\uB2C8\uB2E4. \uB04C\uBA74 \uC9C0\uAD6C\uAC00 \uB3D5\uB2C8\uB2E4.",t},o1={applied:r1,data:fu,ai:yu,dna:Su,money:Cu,factory:Bu,battery:Ou,chain:Gu,taste:ku,stock:Hu,rocket:Pu,drones:Uu,hole:Fu,galaxy:Lu,ink:Nu},Dn,Mi,zs=[],mA=0,Kr=0,Zl=0,a1=()=>{let i=new Gr({antialias:!1,powerPreference:"high-performance"});i.setPixelRatio(1),i.shadowMap.enabled=!0,i.shadowMap.type=ji;let t=new aA(i);return t.addPass(new AA(new Kn,new qi)),t.addPass(new Qs(new Ht(2,2),.6,.5,.1)),t.addPass(new lA),{r:i,c:t,w:0,h:0}},Xr=i=>{let{w:t,h:e,s:n,full:s,run:r,cv:o}=i;if(!t)return;let a=o.width,A=o.height,l=r.cam;r.view(t,e),l.aspect=t/e;let c=i.shift();c?l.setViewOffset(a,A,-a*c[0],-A*c[1],a,A):l.clearViewOffset(),l.updateProjectionMatrix(),r.mats.forEach(h=>{h.uniforms.u.value=n*(i.mini?Math.max(.4,e/190)*(r.dot||1):Math.sqrt(Math.min(e,t*1.3)/800))}),r.scene.background=i.bg;let u=o.getContext("2d");if(s){Dn||(Dn=a1()),r.prep&&(r.prep(Dn.r),r.prep=null),(Dn.w!==a||Dn.h!==A)&&(Dn.r.setSize(a,A,!1),Dn.c.setSize(a,A),Dn.w=a,Dn.h=A);let[h,p]=Dn.c.passes;h.scene=r.scene,h.camera=l,[p.strength,p.radius,p.threshold]=r.bloom,Dn.c.render(),u.drawImage(Dn.r.domElement,0,0)}else{Mi||(Mi=new Gr({antialias:!0})),r.prep&&(r.prep(Mi),r.prep=null);let h=Mi.domElement;(h.width<a||h.height<A)&&Mi.setSize(Math.max(h.width,a),Math.max(h.height,A),!1),Mi.setViewport(0,0,a,A),Mi.setScissor(0,0,a,A),Mi.setScissorTest(!0),Mi.render(r.scene,l),u.drawImage(h,0,h.height-A,a,A,0,0,a,A)}if(i.tags){let h=gt();r.labels.forEach((p,g)=>{let w=i.tags.children[g]||i.tags.appendChild(document.createElement("span"));h.copy(p.v).project(l);let f=h.z<1&&Math.abs(h.x)<.97&&Math.abs(h.y)<.95;w.textContent!==p.text&&(w.textContent=p.text);let d=Math.min((h.x+1)/2*t+12,t-w.offsetWidth-10);w.style.transform=`translate(${d}px,${(1-h.y)/2*e}px)`,w.style.opacity=f?ce(p.a,0,1):0});for(let p=r.labels.length;p<i.tags.children.length;p++)i.tags.children[p].style.opacity=0}},qr=i=>{if(!i.note)return;let t=i.run.note();i.note.textContent!==t&&(i.note.textContent=t),i.btns.forEach((e,n)=>{let s=i.run.on?i.run.on(n):i.run.active?n<3&&i.run.active()===n:null;s!=null&&e.setAttribute("aria-pressed",s)}),i.run.wantsDraw&&i.el.classList.toggle("drawing",i.run.wantsDraw())},A1=()=>{let i=zs.filter(e=>e.seen&&e.w&&e.el.isConnected),t=i.filter(e=>e.full).sort((e,n)=>n.ratio-e.ratio)[0];return i.filter(e=>!e.full||e===t)},dA=0,pA=1,l1=(i,t)=>{dA=ce(dA+(t>.024?t:-t*.6),0,3),dA>1.4&&pA>.5&&(dA=0,pA=Math.max(.5,pA*.8),i.filter(e=>e.full).forEach(Xu))},Ku=i=>{mA=0;let t=A1();if(!t.length||document.hidden){Kr=0;return}let e=Math.min(.05,Kr?(i-Kr)/1e3:.016);Kr=i,Zl+=e,t.forEach(n=>{n.run.step(e),Xr(n)}),l1(t,e),Zl>.2&&(Zl=0,t.forEach(qr)),mA=requestAnimationFrame(Ku)},Zr=()=>{!mA&&!Os.matches&&(Kr=0,mA=requestAnimationFrame(Ku))},jl=(i,t=3)=>{if(i.w){i.run.prep&&Xr(i);for(let e=0;e<t*25;e++)i.run.step(.04,!0);Xr(i),qr(i)}},Xu=i=>{let t=i.el.clientWidth,e=i.el.clientHeight;if(!t||!e)return;let n=i.s=Math.min(devicePixelRatio||1,i.full?Math.min(2,Math.sqrt((i.run.px||23e5)/(t*e)))*(i.full?pA:1):2);i.w=t,i.h=e,i.cv.width=Math.round(t*n),i.cv.height=Math.round(e*n),Os.matches?jl(i):i.seen&&(i.run.step(.001,!0),Xr(i))},Wu=new IntersectionObserver(i=>{i.forEach(t=>{let e=zs.find(n=>n.el===t.target);e&&(e.seen=t.isIntersecting,e.ratio=t.intersectionRatio)}),Zr()},{threshold:[0,.15,.3,.45,.6,.75,.9]}),Yu=new ResizeObserver(i=>{i.forEach(t=>{let e=zs.find(n=>n.el===t.target);e&&Xu(e)}),Zr()});document.addEventListener("visibilitychange",Zr);var c1=i=>{let t=null,e=0,n=o=>{let a=i.el.getBoundingClientRect();return[(o.clientX-a.left)/a.width*2-1,1-(o.clientY-a.top)/a.height*2]},s=()=>{Os.matches&&jl(i,1.2),Zr()};i.el.addEventListener("pointerdown",o=>{o.button||(t={x:o.clientX,y:o.clientY,t:performance.now()},e=0,i.el.setPointerCapture(o.pointerId),i.run.down(...n(o)))}),i.el.addEventListener("pointermove",o=>{if(!t)return;let a=performance.now(),A=o.clientX-t.x,l=o.clientY-t.y;e+=Math.hypot(A,l),e>8&&i.box.classList.add("play"),i.run.drag(A/i.h*1.1,l/i.h*1.1,Math.max(.008,(a-t.t)/1e3),...n(o)),t={x:o.clientX,y:o.clientY,t:a},Os.matches&&(i.run.step(.001,!0),Xr(i))});let r=o=>{t&&(t=null,i.run.up(),o.type==="pointerup"&&e<8&&i.run.poke(...n(o)),s(),qr(i))};i.el.addEventListener("pointerup",r),i.el.addEventListener("pointercancel",r),i.btns=i.run.buttons.map(([o,a])=>{let A=document.createElement("button");return A.type="button",A.textContent=o,A.onclick=()=>{i.box.classList.add("play"),a(),s(),qr(i)},A}),i.box.querySelector(".ctl").replaceChildren(...i.btns)},h1=()=>{Wu.disconnect(),Yu.disconnect(),zs.forEach(i=>{i.run.free?.(),i.run.scene.traverse(t=>{t.geometry?.dispose(),[t.material].flat().forEach(e=>e?.dispose?.())})}),zs=[...document.querySelectorAll("[data-demo]")].map(i=>{let t=i.dataset.size==="full",e=o1[i.dataset.demo](!t&&i.dataset.size==="mini",!t),n=document.createElement("canvas"),s=i.closest(".stage"),r={el:i,cv:n,run:e,full:t,box:s,mini:i.dataset.size==="mini",btns:[],seen:!1,ratio:0,bg:new St(getComputedStyle(i).getPropertyValue("--bg").trim()||"#0c0c0e")};return e.scene.fog&&(e.scene.fog.color=r.bg),n.setAttribute("aria-hidden","true"),i.replaceChildren(n),e.ready=()=>{Os.matches&&jl(r,2)},r.shift=()=>t&&r.w>900?[.215,-.02]:null,t&&(r.tags=document.createElement("span"),r.tags.className="marks",r.tags.setAttribute("aria-hidden","true"),i.append(r.tags),r.note=s.querySelector(".note"),s.querySelector(".hint").textContent=e.hint,c1(r),qr(r)),r}),zs.forEach(i=>{Wu.observe(i.el),Yu.observe(i.el)})};window.LAB={scan:h1,wake:Zr};})();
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
