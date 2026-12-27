(()=>{var zu=0,Oc=1,Hu=2;var ds=1,Vu=2,er=3,Xi=0,cn=1,Ne=2,fs=0,nr=1,Jr=2,Bc=3,kc=4,Ei=5;var ps=100,Wu=101,Xu=102,qu=103,Yu=104,Zu=200,On=201,$u=202,Ju=203,Gc=204,Kr=205,Ku=206,ju=207,Qu=208,td=209,ed=210,nd=211,id=212,sd=213,rd=214,ro=0,ao=1,oo=2,Xs=3,lo=4,co=5,ho=6,uo=7,Bo=0,ad=1,od=2,ti=0,zc=1,Hc=2,Vc=3,jr=4,Wc=5,Xc=6,qc=7;var Yc=300,ms=301,ir=302,sr=303,ko=304,dn=1e3,Kn=1001,fo=1002,Ie=1003,ld=1004;var Qr=1005;var an=1006,Go=1007;var wi=1008;var fn=1009,ta=1010,Zc=1011,qi=1012,zo=1013,qn=1014,Bn=1015,Yn=1016,Ho=1017,Vo=1018,gs=1020,$c=35902,Jc=35899,Kc=1021,jc=1022,Zn=1023,yi=1026,Ti=1027,Wo=1028,Xo=1029,Yi=1030,qo=1031;var rr=1033,ea=33776,na=33777,ia=33778,sa=33779,Yo=35840,Zo=35841,$o=35842,Jo=35843,Ko=36196,jo=37492,Qo=37496,tl=37488,el=37489,ra=37490,nl=37491,il=37808,sl=37809,rl=37810,al=37811,ol=37812,ll=37813,cl=37814,hl=37815,ul=37816,dl=37817,fl=37818,pl=37819,ml=37820,gl=37821,_l=36492,xl=36494,yl=36495,vl=36283,Ml=36284,aa=36285,Sl=36286;var wr=2300,po=2301,no=2302,Cc=2303,Ic=2400,Pc=2401,Lc=2402;var cd=3200,Qc=3201;var oa=0,hd=1,Ai="",Ge="srgb",Tr="srgb-linear",Ar="linear",he="srgb";var io=7680;var ud=519,dd=512,fd=513,pd=514,th=515,md=516,gd=517,eh=518,nh=519,ih=35044,kn=35048;var sh="300 es",Dn=2e3,qs=2001;function Jp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Kp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ys(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function _d(){let i=Ys("canvas");return i.style.display="block",i}var hu={},Zs=null;function Rr(...i){let t="THREE."+i.shift();Zs?Zs("log",t,...i):console.log(t,...i)}function xd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function zt(...i){i=xd(i);let t="THREE."+i.shift();if(Zs)Zs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ht(...i){i=xd(i);let t="THREE."+i.shift();if(Zs)Zs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Er(...i){let t=i.join(" ");t in hu||(hu[t]=!0,zt(...i))}function yd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var vd={[ro]:ro,[oo]:ho,[lo]:lo,[Xs]:co,[ao]:ao,[ho]:oo,[uo]:uo,[co]:Xs},jn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var sc=Math.PI/180,mo=180/Math.PI;function _s(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ze[i&255]+Ze[i>>8&255]+Ze[i>>16&255]+Ze[i>>24&255]+"-"+Ze[t&255]+Ze[t>>8&255]+"-"+Ze[t>>16&15|64]+Ze[t>>24&255]+"-"+Ze[e&63|128]+Ze[e>>8&255]+"-"+Ze[e>>16&255]+Ze[e>>24&255]+Ze[n&255]+Ze[n>>8&255]+Ze[n>>16&255]+Ze[n>>24&255]).toLowerCase()}function Qt(i,t,e){return Math.max(t,Math.min(e,i))}function jp(i,t){return(i%t+t)%t}function rc(i,t,e){return(1-e)*i+e*t}function Md(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function bl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Sd(i,t){if(t.constructor===Float32Array)return i;let e=bl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function bd(i,t){if(t.constructor===Float32Array)return i;let e=bl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var hh=class hh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};hh.prototype.isVector2=!0;var Jt=hh,on=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],d=n[s+2],h=n[s+3],u=r[a+0],p=r[a+1],_=r[a+2],y=r[a+3];if(h!==y||c!==u||l!==p||d!==_){let g=c*u+l*p+d*_+h*y;g<0&&(u=-u,p=-p,_=-_,y=-y,g=-g);let m=1-o;if(g<.9995){let x=Math.acos(g),v=Math.sin(x);m=Math.sin(m*x)/v,o=Math.sin(o*x)/v,c=c*m+u*o,l=l*m+p*o,d=d*m+_*o,h=h*m+y*o}else{c=c*m+u*o,l=l*m+p*o,d=d*m+_*o,h=h*m+y*o;let x=1/Math.sqrt(c*c+l*l+d*d+h*h);c*=x,l*=x,d*=x,h*=x}}t[e]=c,t[e+1]=l,t[e+2]=d,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],d=n[s+3],h=r[a],u=r[a+1],p=r[a+2],_=r[a+3];return t[e]=o*_+d*h+c*p-l*u,t[e+1]=c*_+d*u+l*h-o*p,t[e+2]=l*_+d*p+o*u-c*h,t[e+3]=d*_-o*h-c*u-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),d=o(s/2),h=o(r/2),u=c(n/2),p=c(s/2),_=c(r/2);switch(a){case"XYZ":this._x=u*d*h+l*p*_,this._y=l*p*h-u*d*_,this._z=l*d*_+u*p*h,this._w=l*d*h-u*p*_;break;case"YXZ":this._x=u*d*h+l*p*_,this._y=l*p*h-u*d*_,this._z=l*d*_-u*p*h,this._w=l*d*h+u*p*_;break;case"ZXY":this._x=u*d*h-l*p*_,this._y=l*p*h+u*d*_,this._z=l*d*_+u*p*h,this._w=l*d*h-u*p*_;break;case"ZYX":this._x=u*d*h-l*p*_,this._y=l*p*h+u*d*_,this._z=l*d*_-u*p*h,this._w=l*d*h+u*p*_;break;case"YZX":this._x=u*d*h+l*p*_,this._y=l*p*h+u*d*_,this._z=l*d*_-u*p*h,this._w=l*d*h-u*p*_;break;case"XZY":this._x=u*d*h-l*p*_,this._y=l*p*h-u*d*_,this._z=l*d*_+u*p*h,this._w=l*d*h+u*p*_;break;default:zt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],d=e[6],h=e[10],u=n+o+h;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(d-c)*p,this._y=(r-l)*p,this._z=(a-s)*p}else if(n>o&&n>h){let p=2*Math.sqrt(1+n-o-h);this._w=(d-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+l)/p}else if(o>h){let p=2*Math.sqrt(1+o-n-h);this._w=(r-l)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+d)/p}else{let p=2*Math.sqrt(1+h-n-o);this._w=(a-s)/p,this._x=(r+l)/p,this._y=(c+d)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Qt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,d=e._w;return this._x=n*d+a*o+s*l-r*c,this._y=s*d+a*c+r*o-n*l,this._z=r*d+a*l+n*c-s*o,this._w=a*d-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let l=Math.acos(o),d=Math.sin(l);c=Math.sin(c*l)/d,e=Math.sin(e*l)/d,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},uh=class uh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(uu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(uu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),d=2*(o*e-r*s),h=2*(r*n-a*e);return this.x=e+c*l+a*h-o*d,this.y=n+c*d+o*l-r*h,this.z=s+c*h+r*d-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ac.copy(this).projectOnVector(t),this.sub(ac)}reflect(t){return this.sub(ac.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};uh.prototype.isVector3=!0;var H=uh,ac=new H,uu=new on,dh=class dh{constructor(t,e,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let d=this.elements;return d[0]=t,d[1]=s,d[2]=o,d[3]=e,d[4]=r,d[5]=c,d[6]=n,d[7]=a,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],d=n[4],h=n[7],u=n[2],p=n[5],_=n[8],y=s[0],g=s[3],m=s[6],x=s[1],v=s[4],M=s[7],A=s[2],w=s[5],f=s[8];return r[0]=a*y+o*x+c*A,r[3]=a*g+o*v+c*w,r[6]=a*m+o*M+c*f,r[1]=l*y+d*x+h*A,r[4]=l*g+d*v+h*w,r[7]=l*m+d*M+h*f,r[2]=u*y+p*x+_*A,r[5]=u*g+p*v+_*w,r[8]=u*m+p*M+_*f,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],d=t[8];return e*a*d-e*o*l-n*r*d+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],d=t[8],h=d*a-o*l,u=o*c-d*r,p=l*r-a*c,_=e*h+n*u+s*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/_;return t[0]=h*y,t[1]=(s*l-d*n)*y,t[2]=(o*n-s*a)*y,t[3]=u*y,t[4]=(d*e-s*c)*y,t[5]=(s*r-o*e)*y,t[6]=p*y,t[7]=(n*c-l*e)*y,t[8]=(a*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return Er("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(oc.makeScale(t,e)),this}rotate(t){return Er("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(oc.makeRotation(-t)),this}translate(t,e){return Er("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(oc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};dh.prototype.isMatrix3=!0;var Vt=dh,oc=new Vt,du=new Vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fu=new Vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Qp(){let i={enabled:!0,workingColorSpace:Tr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===he&&(s.r=xi(s.r),s.g=xi(s.g),s.b=xi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===he&&(s.r=Ws(s.r),s.g=Ws(s.g),s.b=Ws(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ai?Ar:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Tr]:{primaries:t,whitePoint:n,transfer:Ar,toXYZ:du,fromXYZ:fu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ge},outputColorSpaceConfig:{drawingBufferColorSpace:Ge}},[Ge]:{primaries:t,whitePoint:n,transfer:he,toXYZ:du,fromXYZ:fu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ge}}}),i}var se=Qp();function xi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ws(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Cs,go=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Cs===void 0&&(Cs=Ys("canvas")),Cs.width=t.width,Cs.height=t.height;let s=Cs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Cs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ys("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=xi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(xi(e[n]/255)*255):e[n]=xi(e[n]);return{data:e,width:t.width,height:t.height}}else return zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},tm=0,$s=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:tm++}),this.uuid=_s(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(lc(s[a].image)):r.push(lc(s[a]))}else r=lc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function lc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?go.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(zt("Texture: Unable to serialize Texture."),{})}var em=0,cc=new H,Ke=class i extends jn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Kn,s=Kn,r=an,a=wi,o=Zn,c=fn,l=i.DEFAULT_ANISOTROPY,d=Ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:em++}),this.uuid=_s(),this.name="",this.source=new $s(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Jt(0,0),this.repeat=new Jt(1,1),this.center=new Jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Vt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(cc).x}get height(){return this.source.getSize(cc).y}get depth(){return this.source.getSize(cc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){zt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Yc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case dn:t.x=t.x-Math.floor(t.x);break;case Kn:t.x=t.x<0?0:1;break;case fo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case dn:t.y=t.y-Math.floor(t.y);break;case Kn:t.y=t.y<0?0:1;break;case fo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ke.DEFAULT_IMAGE=null;Ke.DEFAULT_MAPPING=Yc;Ke.DEFAULT_ANISOTROPY=1;var fh=class fh{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],d=c[4],h=c[8],u=c[1],p=c[5],_=c[9],y=c[2],g=c[6],m=c[10];if(Math.abs(d-u)<.01&&Math.abs(h-y)<.01&&Math.abs(_-g)<.01){if(Math.abs(d+u)<.1&&Math.abs(h+y)<.1&&Math.abs(_+g)<.1&&Math.abs(l+p+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(l+1)/2,M=(p+1)/2,A=(m+1)/2,w=(d+u)/4,f=(h+y)/4,S=(_+g)/4;return v>M&&v>A?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=w/n,r=f/n):M>A?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=w/s,r=S/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=f/r,s=S/r),this.set(n,s,r,e),this}let x=Math.sqrt((g-_)*(g-_)+(h-y)*(h-y)+(u-d)*(u-d));return Math.abs(x)<.001&&(x=1),this.x=(g-_)/x,this.y=(h-y)/x,this.z=(u-d)/x,this.w=Math.acos((l+p+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this.w=Qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this.w=Qt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};fh.prototype.isVector4=!0;var Se=fh,_o=class extends jn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:an,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Se(0,0,t,e),this.scissorTest=!1,this.viewport=new Se(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ke({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:an,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new $s(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},vn=class extends _o{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Cr=class extends Ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ie,this.minFilter=Ie,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var xo=class extends Ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ie,this.minFilter=Ie,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Oo=class Oo{constructor(t,e,n,s,r,a,o,c,l,d,h,u,p,_,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,d,h,u,p,_,y,g)}set(t,e,n,s,r,a,o,c,l,d,h,u,p,_,y,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=c,m[2]=l,m[6]=d,m[10]=h,m[14]=u,m[3]=p,m[7]=_,m[11]=y,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Oo().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Is.setFromMatrixColumn(t,0).length(),r=1/Is.setFromMatrixColumn(t,1).length(),a=1/Is.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),d=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let u=a*d,p=a*h,_=o*d,y=o*h;e[0]=c*d,e[4]=-c*h,e[8]=l,e[1]=p+_*l,e[5]=u-y*l,e[9]=-o*c,e[2]=y-u*l,e[6]=_+p*l,e[10]=a*c}else if(t.order==="YXZ"){let u=c*d,p=c*h,_=l*d,y=l*h;e[0]=u+y*o,e[4]=_*o-p,e[8]=a*l,e[1]=a*h,e[5]=a*d,e[9]=-o,e[2]=p*o-_,e[6]=y+u*o,e[10]=a*c}else if(t.order==="ZXY"){let u=c*d,p=c*h,_=l*d,y=l*h;e[0]=u-y*o,e[4]=-a*h,e[8]=_+p*o,e[1]=p+_*o,e[5]=a*d,e[9]=y-u*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let u=a*d,p=a*h,_=o*d,y=o*h;e[0]=c*d,e[4]=_*l-p,e[8]=u*l+y,e[1]=c*h,e[5]=y*l+u,e[9]=p*l-_,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let u=a*c,p=a*l,_=o*c,y=o*l;e[0]=c*d,e[4]=y-u*h,e[8]=_*h+p,e[1]=h,e[5]=a*d,e[9]=-o*d,e[2]=-l*d,e[6]=p*h+_,e[10]=u-y*h}else if(t.order==="XZY"){let u=a*c,p=a*l,_=o*c,y=o*l;e[0]=c*d,e[4]=-h,e[8]=l*d,e[1]=u*h+y,e[5]=a*d,e[9]=p*h-_,e[2]=_*h-p,e[6]=o*d,e[10]=y*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(nm,t,im)}lookAt(t,e,n){let s=this.elements;return _n.subVectors(t,e),_n.lengthSq()===0&&(_n.z=1),_n.normalize(),Ui.crossVectors(n,_n),Ui.lengthSq()===0&&(Math.abs(n.z)===1?_n.x+=1e-4:_n.z+=1e-4,_n.normalize(),Ui.crossVectors(n,_n)),Ui.normalize(),Da.crossVectors(_n,Ui),s[0]=Ui.x,s[4]=Da.x,s[8]=_n.x,s[1]=Ui.y,s[5]=Da.y,s[9]=_n.y,s[2]=Ui.z,s[6]=Da.z,s[10]=_n.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],d=n[1],h=n[5],u=n[9],p=n[13],_=n[2],y=n[6],g=n[10],m=n[14],x=n[3],v=n[7],M=n[11],A=n[15],w=s[0],f=s[4],S=s[8],R=s[12],C=s[1],T=s[5],D=s[9],P=s[13],I=s[2],U=s[6],O=s[10],k=s[14],W=s[3],B=s[7],q=s[11],Z=s[15];return r[0]=a*w+o*C+c*I+l*W,r[4]=a*f+o*T+c*U+l*B,r[8]=a*S+o*D+c*O+l*q,r[12]=a*R+o*P+c*k+l*Z,r[1]=d*w+h*C+u*I+p*W,r[5]=d*f+h*T+u*U+p*B,r[9]=d*S+h*D+u*O+p*q,r[13]=d*R+h*P+u*k+p*Z,r[2]=_*w+y*C+g*I+m*W,r[6]=_*f+y*T+g*U+m*B,r[10]=_*S+y*D+g*O+m*q,r[14]=_*R+y*P+g*k+m*Z,r[3]=x*w+v*C+M*I+A*W,r[7]=x*f+v*T+M*U+A*B,r[11]=x*S+v*D+M*O+A*q,r[15]=x*R+v*P+M*k+A*Z,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],d=t[2],h=t[6],u=t[10],p=t[14],_=t[3],y=t[7],g=t[11],m=t[15],x=c*p-l*u,v=o*p-l*h,M=o*u-c*h,A=a*p-l*d,w=a*u-c*d,f=a*h-o*d;return e*(y*x-g*v+m*M)-n*(_*x-g*A+m*w)+s*(_*v-y*A+m*f)-r*(_*M-y*w+g*f)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],d=t[10];return e*(a*d-o*l)-n*(r*d-o*c)+s*(r*l-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],d=t[8],h=t[9],u=t[10],p=t[11],_=t[12],y=t[13],g=t[14],m=t[15],x=e*o-n*a,v=e*c-s*a,M=e*l-r*a,A=n*c-s*o,w=n*l-r*o,f=s*l-r*c,S=d*y-h*_,R=d*g-u*_,C=d*m-p*_,T=h*g-u*y,D=h*m-p*y,P=u*m-p*g,I=x*P-v*D+M*T+A*C-w*R+f*S;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/I;return t[0]=(o*P-c*D+l*T)*U,t[1]=(s*D-n*P-r*T)*U,t[2]=(y*f-g*w+m*A)*U,t[3]=(u*w-h*f-p*A)*U,t[4]=(c*C-a*P-l*R)*U,t[5]=(e*P-s*C+r*R)*U,t[6]=(g*M-_*f-m*v)*U,t[7]=(d*f-u*M+p*v)*U,t[8]=(a*D-o*C+l*S)*U,t[9]=(n*C-e*D-r*S)*U,t[10]=(_*w-y*M+m*x)*U,t[11]=(h*M-d*w-p*x)*U,t[12]=(o*R-a*T-c*S)*U,t[13]=(e*T-n*R+s*S)*U,t[14]=(y*v-_*A-g*x)*U,t[15]=(d*A-h*v+u*x)*U,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,d=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,d*o+n,d*c-s*a,0,l*c-s*o,d*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,d=a+a,h=o+o,u=r*l,p=r*d,_=r*h,y=a*d,g=a*h,m=o*h,x=c*l,v=c*d,M=c*h,A=n.x,w=n.y,f=n.z;return s[0]=(1-(y+m))*A,s[1]=(p+M)*A,s[2]=(_-v)*A,s[3]=0,s[4]=(p-M)*w,s[5]=(1-(u+m))*w,s[6]=(g+x)*w,s[7]=0,s[8]=(_+v)*f,s[9]=(g-x)*f,s[10]=(1-(u+y))*f,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Is.set(s[0],s[1],s[2]).length(),o=Is.set(s[4],s[5],s[6]).length(),c=Is.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Hn.copy(this);let l=1/a,d=1/o,h=1/c;return Hn.elements[0]*=l,Hn.elements[1]*=l,Hn.elements[2]*=l,Hn.elements[4]*=d,Hn.elements[5]*=d,Hn.elements[6]*=d,Hn.elements[8]*=h,Hn.elements[9]*=h,Hn.elements[10]*=h,e.setFromRotationMatrix(Hn),n.x=a,n.y=o,n.z=c,this}makePerspective(t,e,n,s,r,a,o=Dn,c=!1){let l=this.elements,d=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),p=(n+s)/(n-s),_,y;if(c)_=r/(a-r),y=a*r/(a-r);else if(o===Dn)_=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===qs)_=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=_,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Dn,c=!1){let l=this.elements,d=2/(e-t),h=2/(n-s),u=-(e+t)/(e-t),p=-(n+s)/(n-s),_,y;if(c)_=1/(a-r),y=a/(a-r);else if(o===Dn)_=-2/(a-r),y=-(a+r)/(a-r);else if(o===qs)_=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=h,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=_,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Oo.prototype.isMatrix4=!0;var re=Oo,Is=new H,Hn=new re,nm=new H(0,0,0),im=new H(1,1,1),Ui=new H,Da=new H,_n=new H,pu=new re,mu=new on,Nn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],d=s[9],h=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Qt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Qt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Qt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,p),this._y=0);break;default:zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return pu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(pu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return mu.setFromEuler(this),this.setFromQuaternion(mu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Nn.DEFAULT_ORDER="XYZ";var Ir=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},sm=0,gu=new H,Ps=new on,fi=new re,Na=new H,xr=new H,rm=new H,am=new on,_u=new H(1,0,0),xu=new H(0,1,0),yu=new H(0,0,1),vu={type:"added"},om={type:"removed"},Ls={type:"childadded",child:null},hc={type:"childremoved",child:null},Xe=class i extends jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sm++}),this.uuid=_s(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new H,e=new Nn,n=new on,s=new H(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new re},normalMatrix:{value:new Vt}}),this.matrix=new re,this.matrixWorld=new re,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ir,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ps.setFromAxisAngle(t,e),this.quaternion.multiply(Ps),this}rotateOnWorldAxis(t,e){return Ps.setFromAxisAngle(t,e),this.quaternion.premultiply(Ps),this}rotateX(t){return this.rotateOnAxis(_u,t)}rotateY(t){return this.rotateOnAxis(xu,t)}rotateZ(t){return this.rotateOnAxis(yu,t)}translateOnAxis(t,e){return gu.copy(t).applyQuaternion(this.quaternion),this.position.add(gu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(_u,t)}translateY(t){return this.translateOnAxis(xu,t)}translateZ(t){return this.translateOnAxis(yu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(fi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Na.copy(t):Na.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),xr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fi.lookAt(xr,Na,this.up):fi.lookAt(Na,xr,this.up),this.quaternion.setFromRotationMatrix(fi),s&&(fi.extractRotation(s.matrixWorld),Ps.setFromRotationMatrix(fi),this.quaternion.premultiply(Ps.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ht("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(vu),Ls.child=t,this.dispatchEvent(Ls),Ls.child=null):Ht("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(om),hc.child=t,this.dispatchEvent(hc),hc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),fi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),fi.multiply(t.parent.matrixWorld)),t.applyMatrix4(fi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(vu),Ls.child=t,this.dispatchEvent(Ls),Ls.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xr,t,rm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xr,am,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,d=c.length;l<d;l++){let h=c[l];r(t.shapes,h)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),d=a(t.images),h=a(t.shapes),u=a(t.skeletons),p=a(t.animations),_=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),d.length>0&&(n.images=d),h.length>0&&(n.shapes=h),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let c=[];for(let l in o){let d=o[l];delete d.metadata,c.push(d)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Xe.DEFAULT_UP=new H(0,1,0);Xe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Je=class extends Xe{constructor(){super(),this.isGroup=!0,this.type="Group"}},lm={type:"move"},Js=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Je,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Je,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Je,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let y of t.hand.values()){let g=e.getJointPose(y,n),m=this._getHandJoint(l,y);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let d=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],u=d.position.distanceTo(h.position),p=.02,_=.005;l.inputState.pinching&&u>p+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=p-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(lm)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Je;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Ed={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fi={h:0,s:0,l:0},Ua={h:0,s:0,l:0};function uc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Lt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ge){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,se.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=se.workingColorSpace){return this.r=t,this.g=e,this.b=n,se.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=se.workingColorSpace){if(t=jp(t,1),e=Qt(e,0,1),n=Qt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=uc(a,r,t+1/3),this.g=uc(a,r,t),this.b=uc(a,r,t-1/3)}return se.colorSpaceToWorking(this,s),this}setStyle(t,e=Ge){function n(r){r!==void 0&&parseFloat(r)<1&&zt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:zt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ge){let n=Ed[t.toLowerCase()];return n!==void 0?this.setHex(n,e):zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=xi(t.r),this.g=xi(t.g),this.b=xi(t.b),this}copyLinearToSRGB(t){return this.r=Ws(t.r),this.g=Ws(t.g),this.b=Ws(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ge){return se.workingToColorSpace($e.copy(this),t),Math.round(Qt($e.r*255,0,255))*65536+Math.round(Qt($e.g*255,0,255))*256+Math.round(Qt($e.b*255,0,255))}getHexString(t=Ge){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=se.workingColorSpace){se.workingToColorSpace($e.copy(this),e);let n=$e.r,s=$e.g,r=$e.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,d=(o+a)/2;if(o===a)c=0,l=0;else{let h=a-o;switch(l=d<=.5?h/(a+o):h/(2-a-o),a){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=d,t}getRGB(t,e=se.workingColorSpace){return se.workingToColorSpace($e.copy(this),e),t.r=$e.r,t.g=$e.g,t.b=$e.b,t}getStyle(t=Ge){se.workingToColorSpace($e.copy(this),t);let e=$e.r,n=$e.g,s=$e.b;return t!==Ge?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Fi),this.setHSL(Fi.h+t,Fi.s+e,Fi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Fi),t.getHSL(Ua);let n=rc(Fi.h,Ua.h,e),s=rc(Fi.s,Ua.s,e),r=rc(Fi.l,Ua.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$e=new Lt;Lt.NAMES=Ed;var Pr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Lt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},as=class extends Xe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Nn,this.environmentIntensity=1,this.environmentRotation=new Nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Vn=new H,pi=new H,dc=new H,mi=new H,Ds=new H,Ns=new H,Mu=new H,fc=new H,pc=new H,mc=new H,gc=new Se,_c=new Se,xc=new Se,Gi=class i{constructor(t=new H,e=new H,n=new H){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Vn.subVectors(t,e),s.cross(Vn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Vn.subVectors(s,e),pi.subVectors(n,e),dc.subVectors(t,e);let a=Vn.dot(Vn),o=Vn.dot(pi),c=Vn.dot(dc),l=pi.dot(pi),d=pi.dot(dc),h=a*l-o*o;if(h===0)return r.set(0,0,0),null;let u=1/h,p=(l*c-o*d)*u,_=(a*d-o*c)*u;return r.set(1-p-_,_,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,mi)===null?!1:mi.x>=0&&mi.y>=0&&mi.x+mi.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,mi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,mi.x),c.addScaledVector(a,mi.y),c.addScaledVector(o,mi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return gc.setScalar(0),_c.setScalar(0),xc.setScalar(0),gc.fromBufferAttribute(t,e),_c.fromBufferAttribute(t,n),xc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(gc,r.x),a.addScaledVector(_c,r.y),a.addScaledVector(xc,r.z),a}static isFrontFacing(t,e,n,s){return Vn.subVectors(n,e),pi.subVectors(t,e),Vn.cross(pi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Vn.subVectors(this.c,this.b),pi.subVectors(this.a,this.b),Vn.cross(pi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Ds.subVectors(s,n),Ns.subVectors(r,n),fc.subVectors(t,n);let c=Ds.dot(fc),l=Ns.dot(fc);if(c<=0&&l<=0)return e.copy(n);pc.subVectors(t,s);let d=Ds.dot(pc),h=Ns.dot(pc);if(d>=0&&h<=d)return e.copy(s);let u=c*h-d*l;if(u<=0&&c>=0&&d<=0&&c-d>0)return a=c/(c-d),e.copy(n).addScaledVector(Ds,a);mc.subVectors(t,r);let p=Ds.dot(mc),_=Ns.dot(mc);if(_>=0&&p<=_)return e.copy(r);let y=p*l-c*_;if(y<=0&&l>=0&&_<=0)return o=l/(l-_),e.copy(n).addScaledVector(Ns,o);let g=d*_-p*h;if(g<=0&&h-d>=0&&p-_>=0)return Mu.subVectors(r,s),o=(h-d)/(h-d+(p-_)),e.copy(s).addScaledVector(Mu,o);let m=1/(g+y+u);return a=y*m,o=u*m,e.copy(n).addScaledVector(Ds,a).addScaledVector(Ns,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Un=class{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Wn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Wn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Wn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Wn):Wn.fromBufferAttribute(r,a),Wn.applyMatrix4(t.matrixWorld),this.expandByPoint(Wn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Fa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Fa.copy(n.boundingBox)),Fa.applyMatrix4(t.matrixWorld),this.union(Fa)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Wn),Wn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(yr),Oa.subVectors(this.max,yr),Us.subVectors(t.a,yr),Fs.subVectors(t.b,yr),Os.subVectors(t.c,yr),Oi.subVectors(Fs,Us),Bi.subVectors(Os,Fs),ns.subVectors(Us,Os);let e=[0,-Oi.z,Oi.y,0,-Bi.z,Bi.y,0,-ns.z,ns.y,Oi.z,0,-Oi.x,Bi.z,0,-Bi.x,ns.z,0,-ns.x,-Oi.y,Oi.x,0,-Bi.y,Bi.x,0,-ns.y,ns.x,0];return!yc(e,Us,Fs,Os,Oa)||(e=[1,0,0,0,1,0,0,0,1],!yc(e,Us,Fs,Os,Oa))?!1:(Ba.crossVectors(Oi,Bi),e=[Ba.x,Ba.y,Ba.z],yc(e,Us,Fs,Os,Oa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Wn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Wn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(gi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},gi=[new H,new H,new H,new H,new H,new H,new H,new H],Wn=new H,Fa=new Un,Us=new H,Fs=new H,Os=new H,Oi=new H,Bi=new H,ns=new H,yr=new H,Oa=new H,Ba=new H,is=new H;function yc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){is.fromArray(i,r);let o=s.x*Math.abs(is.x)+s.y*Math.abs(is.y)+s.z*Math.abs(is.z),c=t.dot(is),l=e.dot(is),d=n.dot(is);if(Math.max(-Math.max(c,l,d),Math.min(c,l,d))>o)return!1}return!0}var Ce=new H,ka=new Jt,cm=0,me=class extends jn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ih,this.updateRanges=[],this.gpuType=Bn,this.version=0,this._normalizationScale=t!==void 0?bl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ka.fromBufferAttribute(this,e),ka.applyMatrix3(t),this.setXY(e,ka.x,ka.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix3(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix4(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyNormalMatrix(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.transformDirection(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Sd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):bd(t,this.array)}};var Lr=class extends me{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Dr=class extends me{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var de=class extends me{constructor(t,e,n){super(new Float32Array(t),e,n)}},hm=new Un,vr=new H,vc=new H,vi=class{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):hm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;vr.subVectors(t,this.center);let e=vr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(vr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(vc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(vr.copy(t.center).add(vc)),this.expandByPoint(vr.copy(t.center).sub(vc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},um=0,Ln=new re,Mc=new Xe,Bs=new H,xn=new Un,Mr=new Un,ke=new H,Te=class i extends jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:um++}),this.uuid=_s(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Jp(t)?Dr:Lr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Vt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ln.makeRotationFromQuaternion(t),this.applyMatrix4(Ln),this}rotateX(t){return Ln.makeRotationX(t),this.applyMatrix4(Ln),this}rotateY(t){return Ln.makeRotationY(t),this.applyMatrix4(Ln),this}rotateZ(t){return Ln.makeRotationZ(t),this.applyMatrix4(Ln),this}translate(t,e,n){return Ln.makeTranslation(t,e,n),this.applyMatrix4(Ln),this}scale(t,e,n){return Ln.makeScale(t,e,n),this.applyMatrix4(Ln),this}lookAt(t){return Mc.lookAt(t),Mc.updateMatrix(),this.applyMatrix4(Mc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Bs).negate(),this.translate(Bs.x,Bs.y,Bs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new de(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Un);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ht("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];xn.setFromBufferAttribute(r),this.morphTargetsRelative?(ke.addVectors(this.boundingBox.min,xn.min),this.boundingBox.expandByPoint(ke),ke.addVectors(this.boundingBox.max,xn.max),this.boundingBox.expandByPoint(ke)):(this.boundingBox.expandByPoint(xn.min),this.boundingBox.expandByPoint(xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ht('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ht("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let n=this.boundingSphere.center;if(xn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Mr.setFromBufferAttribute(o),this.morphTargetsRelative?(ke.addVectors(xn.min,Mr.min),xn.expandByPoint(ke),ke.addVectors(xn.max,Mr.max),xn.expandByPoint(ke)):(xn.expandByPoint(Mr.min),xn.expandByPoint(Mr.max))}xn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)ke.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ke));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,d=o.count;l<d;l++)ke.fromBufferAttribute(o,l),c&&(Bs.fromBufferAttribute(t,l),ke.add(Bs)),s=Math.max(s,n.distanceToSquared(ke))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ht('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ht("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new me(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let R=0;R<n.count;R++)o[R]=new H,c[R]=new H;let d=new H,h=new H,u=new H,p=new Jt,_=new Jt,y=new Jt,g=new H,m=new H;function x(R,C,T){l[R]=l[C]=l[T]=1,d.fromBufferAttribute(n,R),h.fromBufferAttribute(n,C),u.fromBufferAttribute(n,T),p.fromBufferAttribute(r,R),_.fromBufferAttribute(r,C),y.fromBufferAttribute(r,T),h.sub(d),u.sub(d),_.sub(p),y.sub(p);let D=1/(_.x*y.y-y.x*_.y);isFinite(D)&&(g.copy(h).multiplyScalar(y.y).addScaledVector(u,-_.y).multiplyScalar(D),m.copy(u).multiplyScalar(_.x).addScaledVector(h,-y.x).multiplyScalar(D),o[R].add(g),o[C].add(g),o[T].add(g),c[R].add(m),c[C].add(m),c[T].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let R=0,C=v.length;R<C;++R){let T=v[R],D=T.start,P=T.count;for(let I=D,U=D+P;I<U;I+=3)x(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let M=new H,A=new H,w=new H,f=new H;function S(R){w.fromBufferAttribute(s,R),f.copy(w);let C=o[R];M.copy(C),M.sub(w.multiplyScalar(w.dot(C))).normalize(),A.crossVectors(f,C);let D=A.dot(c[R])<0?-1:1;a.setXYZW(R,M.x,M.y,M.z,D)}for(let R=0,C=n.count;R<C;++R)l[R]&&S(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new me(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new H,r=new H,a=new H,o=new H,c=new H,l=new H,d=new H,h=new H;if(t)for(let u=0,p=t.count;u<p;u+=3){let _=t.getX(u+0),y=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,g),d.subVectors(a,r),h.subVectors(s,r),d.cross(h),o.fromBufferAttribute(n,_),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,g),o.add(d),c.add(d),l.add(d),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),d.subVectors(a,r),h.subVectors(s,r),d.cross(h),n.setXYZ(u+0,d.x,d.y,d.z),n.setXYZ(u+1,d.x,d.y,d.z),n.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ke.fromBufferAttribute(t,e),ke.normalize(),t.setXYZ(e,ke.x,ke.y,ke.z)}toNonIndexed(){function t(o,c){let l=o.array,d=o.itemSize,h=o.normalized,u=new l.constructor(c.length*d),p=0,_=0;for(let y=0,g=c.length;y<g;y++){o.isInterleavedBufferAttribute?p=c[y]*o.data.stride+o.offset:p=c[y]*d;for(let m=0;m<d;m++)u[_++]=l[p++]}return new me(u,d,h)}if(this.index===null)return zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let d=0,h=l.length;d<h;d++){let u=l[d],p=t(u,n);c.push(p)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],d=[];for(let h=0,u=l.length;h<u;h++){let p=l[h];d.push(p.toJSON(t.data))}d.length>0&&(s[c]=d,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let d=s[l];this.setAttribute(l,d.clone(e))}let r=t.morphAttributes;for(let l in r){let d=[],h=r[l];for(let u=0,p=h.length;u<p;u++)d.push(h[u].clone(e));this.morphAttributes[l]=d}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,d=a.length;l<d;l++){let h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},yo=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ih,this.updateRanges=[],this.version=0,this.uuid=_s()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Su(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Su(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Su(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=_s()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var rn=new H,Nr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?bl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyMatrix4(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyNormalMatrix(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.transformDirection(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Rr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new me(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Rr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Sd(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):bd(t,this.data.array)}},Sc=new H,dm=new H,fm=new Vt,yn=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Sc.subVectors(n,e).cross(dm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Sc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||fm.getNormalMatrix(t),s=this.coplanarPoint(Sc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},pm=0,Qn=class extends jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pm++}),this.uuid=_s(),this.name="",this.type="Material",this.blending=nr,this.side=Xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Gc,this.blendDst=Kr,this.blendEquation=ps,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Lt(0,0,0),this.blendAlpha=0,this.depthFunc=Xs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ud,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=io,this.stencilZFail=io,this.stencilZPass=io,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){zt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Lt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new yn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Jt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Jt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var _i=new H,bc=new H,Ga=new H,za=new H,Ur=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,_i)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=_i.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(_i.copy(this.origin).addScaledVector(this.direction,e),_i.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){bc.copy(t).add(e).multiplyScalar(.5),Ga.copy(e).sub(t).normalize(),za.copy(this.origin).sub(bc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ga),o=za.dot(this.direction),c=-za.dot(Ga),l=za.lengthSq(),d=Math.abs(1-a*a),h,u,p,_;if(d>0)if(h=a*c-o,u=a*o-c,_=r*d,h>=0)if(u>=-_)if(u<=_){let y=1/d;h*=y,u*=y,p=h*(h+a*u+2*o)+u*(a*h+u+2*c)+l}else u=r,h=Math.max(0,-(a*u+o)),p=-h*h+u*(u+2*c)+l;else u=-r,h=Math.max(0,-(a*u+o)),p=-h*h+u*(u+2*c)+l;else u<=-_?(h=Math.max(0,-(-a*r+o)),u=h>0?-r:Math.min(Math.max(-r,-c),r),p=-h*h+u*(u+2*c)+l):u<=_?(h=0,u=Math.min(Math.max(-r,-c),r),p=u*(u+2*c)+l):(h=Math.max(0,-(a*r+o)),u=h>0?r:Math.min(Math.max(-r,-c),r),p=-h*h+u*(u+2*c)+l);else u=a>0?-r:r,h=Math.max(0,-(a*u+o)),p=-h*h+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(bc).addScaledVector(Ga,u),p}intersectSphere(t,e){if(t.radius<0)return null;_i.subVectors(t.center,this.origin);let n=_i.dot(this.direction),s=_i.dot(_i)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),d>=0?(r=(t.min.y-u.y)*d,a=(t.max.y-u.y)*d):(r=(t.max.y-u.y)*d,a=(t.min.y-u.y)*d),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(t.min.z-u.z)*h,c=(t.max.z-u.z)*h):(o=(t.max.z-u.z)*h,c=(t.min.z-u.z)*h),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,_i)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,d=o.z,h=t.x-a.x,u=t.y-a.y,p=t.z-a.z,_=e.x-a.x,y=e.y-a.y,g=e.z-a.z,m=n.x-a.x,x=n.y-a.y,v=n.z-a.z,M=Math.abs(c),A=Math.abs(l),w=Math.abs(d),f,S,R,C,T,D,P,I,U,O,k,W;if(M>=A&&M>=w?(R=c,D=h,U=_,W=m,c>=0?(f=l,S=d,C=u,T=p,P=y,I=g,O=x,k=v):(f=d,S=l,C=p,T=u,P=g,I=y,O=v,k=x)):A>=w?(R=l,D=u,U=y,W=x,l>=0?(f=d,S=c,C=p,T=h,P=g,I=_,O=v,k=m):(f=c,S=d,C=h,T=p,P=_,I=g,O=m,k=v)):(R=d,D=p,U=g,W=v,d>=0?(f=c,S=l,C=h,T=u,P=_,I=y,O=m,k=x):(f=l,S=c,C=u,T=h,P=y,I=_,O=x,k=m)),R===0)return null;let B=f/R,q=S/R,Z=1/R,st=C-B*D,ct=T-q*D,V=P-B*U,ht=I-q*U,ot=O-B*W,ut=k-q*W,N=ot*ht-ut*V,$=st*ut-ct*ot,Y=V*ct-ht*st;if(s){if(N<0||$<0||Y<0)return null}else if((N<0||$<0||Y<0)&&(N>0||$>0||Y>0))return null;let Q=N+$+Y;if(Q===0)return null;let ft=Z*(N*D+$*U+Y*W);return(Q>0?ft<0:ft>0)?null:this.at(ft/Q,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Fn=class extends Qn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.combine=Bo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},bu=new re,ss=new Ur,Ha=new vi,Eu=new H,Va=new H,Wa=new H,Xa=new H,Ec=new H,qa=new H,wu=new H,Ya=new H,ae=class extends Xe{constructor(t=new Te,e=new Fn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){qa.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let d=o[c],h=r[c];d!==0&&(Ec.fromBufferAttribute(h,t),a?qa.addScaledVector(Ec,d):qa.addScaledVector(Ec.sub(e),d))}e.add(qa)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ha.copy(n.boundingSphere),Ha.applyMatrix4(r),ss.copy(t.ray).recast(t.near),!(Ha.containsPoint(ss.origin)===!1&&(ss.intersectSphere(Ha,Eu)===null||ss.origin.distanceToSquared(Eu)>(t.far-t.near)**2))&&(bu.copy(r).invert(),ss.copy(t.ray).applyMatrix4(bu),!(n.boundingBox!==null&&ss.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ss)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,d=r.attributes.uv1,h=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,y=u.length;_<y;_++){let g=u[_],m=a[g.materialIndex],x=Math.max(g.start,p.start),v=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let M=x,A=v;M<A;M+=3){let w=o.getX(M),f=o.getX(M+1),S=o.getX(M+2);s=Za(this,m,t,n,l,d,h,w,f,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let _=Math.max(0,p.start),y=Math.min(o.count,p.start+p.count);for(let g=_,m=y;g<m;g+=3){let x=o.getX(g),v=o.getX(g+1),M=o.getX(g+2);s=Za(this,a,t,n,l,d,h,x,v,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let _=0,y=u.length;_<y;_++){let g=u[_],m=a[g.materialIndex],x=Math.max(g.start,p.start),v=Math.min(c.count,Math.min(g.start+g.count,p.start+p.count));for(let M=x,A=v;M<A;M+=3){let w=M,f=M+1,S=M+2;s=Za(this,m,t,n,l,d,h,w,f,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let _=Math.max(0,p.start),y=Math.min(c.count,p.start+p.count);for(let g=_,m=y;g<m;g+=3){let x=g,v=g+1,M=g+2;s=Za(this,a,t,n,l,d,h,x,v,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function mm(i,t,e,n,s,r,a,o){let c;if(t.side===cn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===Xi,o),c===null)return null;Ya.copy(o),Ya.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Ya);return l<e.near||l>e.far?null:{distance:l,point:Ya.clone(),object:i}}function Za(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,Va),i.getVertexPosition(c,Wa),i.getVertexPosition(l,Xa);let d=mm(i,t,e,n,Va,Wa,Xa,wu);if(d){let h=new H;Gi.getBarycoord(wu,Va,Wa,Xa,h),s&&(d.uv=Gi.getInterpolatedAttribute(s,o,c,l,h,new Jt)),r&&(d.uv1=Gi.getInterpolatedAttribute(r,o,c,l,h,new Jt)),a&&(d.normal=Gi.getInterpolatedAttribute(a,o,c,l,h,new H),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new H,materialIndex:0};Gi.getNormal(Va,Wa,Xa,u.normal),d.face=u,d.barycoord=h}return d}var os=class extends Ke{constructor(t=null,e=1,n=1,s,r,a,o,c,l=Ie,d=Ie,h,u){super(null,a,o,c,l,d,s,r,h,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Mi=class extends me{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ks=new re,Tu=new re,$a=[],Au=new Un,gm=new re,Sr=new ae,br=new vi,ls=class extends ae{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Mi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,gm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Un),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ks),Au.copy(t.boundingBox).applyMatrix4(ks),this.boundingBox.union(Au)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new vi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ks),br.copy(t.boundingSphere).applyMatrix4(ks),this.boundingSphere.union(br)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Sr.geometry=this.geometry,Sr.material=this.material,Sr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),br.copy(this.boundingSphere),br.applyMatrix4(n),t.ray.intersectsSphere(br)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ks),Tu.multiplyMatrices(n,ks),Sr.matrixWorld=Tu,Sr.raycast(t,$a);for(let a=0,o=$a.length;a<o;a++){let c=$a[a];c.instanceId=r,c.object=this,e.push(c)}$a.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Mi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new os(new Float32Array(s*this.count),s,this.count,Wo,Bn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},rs=new vi,_m=new Jt(.5,.5),Ja=new H,zi=class{constructor(t=new yn,e=new yn,n=new yn,s=new yn,r=new yn,a=new yn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Dn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],d=r[4],h=r[5],u=r[6],p=r[7],_=r[8],y=r[9],g=r[10],m=r[11],x=r[12],v=r[13],M=r[14],A=r[15];if(s[0].setComponents(l-a,p-d,m-_,A-x).normalize(),s[1].setComponents(l+a,p+d,m+_,A+x).normalize(),s[2].setComponents(l+o,p+h,m+y,A+v).normalize(),s[3].setComponents(l-o,p-h,m-y,A-v).normalize(),n)s[4].setComponents(c,u,g,M).normalize(),s[5].setComponents(l-c,p-u,m-g,A-M).normalize();else if(s[4].setComponents(l-c,p-u,m-g,A-M).normalize(),e===Dn)s[5].setComponents(l+c,p+u,m+g,A+M).normalize();else if(e===qs)s[5].setComponents(c,u,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),rs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),rs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(rs)}intersectsSprite(t){rs.center.set(0,0,0);let e=_m.distanceTo(t.center);return rs.radius=.7071067811865476+e,rs.applyMatrix4(t.matrixWorld),this.intersectsSphere(rs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ja.x=s.normal.x>0?t.max.x:t.min.x,Ja.y=s.normal.y>0?t.max.y:t.min.y,Ja.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ja)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ru=new re,vo=class i{constructor(){this.coordinateSystem=Dn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Ru.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new zi),n[s].setFromProjectionMatrix(Ru,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new zi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Mo=class extends Qn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Lt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Cu=new re,Dc=new Ur,Ka=new vi,ja=new H,Fr=class extends Xe{constructor(t=new Te,e=new Mo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ka.copy(n.boundingSphere),Ka.applyMatrix4(s),Ka.radius+=r,t.ray.intersectsSphere(Ka)===!1)return;Cu.copy(s).invert(),Dc.copy(t.ray).applyMatrix4(Cu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,h=n.attributes.position;if(l!==null){let u=Math.max(0,a.start),p=Math.min(l.count,a.start+a.count);for(let _=u,y=p;_<y;_++){let g=l.getX(_);ja.fromBufferAttribute(h,g),Iu(ja,g,c,s,t,e,this)}}else{let u=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let _=u,y=p;_<y;_++)ja.fromBufferAttribute(h,_),Iu(ja,_,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Iu(i,t,e,n,s,r,a){let o=Dc.distanceSqToPoint(i);if(o<e){let c=new H;Dc.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Or=class extends Ke{constructor(t=[],e=ms,n,s,r,a,o,c,l,d){super(t,e,n,s,r,a,o,c,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Mn=class extends Ke{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Si=class extends Ke{constructor(t,e,n=qn,s,r,a,o=Ie,c=Ie,l,d=yi,h=1){if(d!==yi&&d!==Ti)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:h};super(u,s,r,a,o,c,d,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new $s(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Br=class extends Si{constructor(t,e=qn,n=ms,s,r,a=Ie,o=Ie,c,l=yi){let d={width:t,height:t,depth:1},h=[d,d,d,d,d,d];super(t,t,e,n,s,r,a,o,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},kr=class extends Ke{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Xn=class i extends Te{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],d=[],h=[],u=0,p=0;_("z","y","x",-1,-1,n,e,t,a,r,0),_("z","y","x",1,-1,n,e,-t,a,r,1),_("x","z","y",1,1,t,n,e,s,a,2),_("x","z","y",1,-1,t,n,-e,s,a,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new de(l,3)),this.setAttribute("normal",new de(d,3)),this.setAttribute("uv",new de(h,2));function _(y,g,m,x,v,M,A,w,f,S,R){let C=M/f,T=A/S,D=M/2,P=A/2,I=w/2,U=f+1,O=S+1,k=0,W=0,B=new H;for(let q=0;q<O;q++){let Z=q*T-P;for(let st=0;st<U;st++){let ct=st*C-D;B[y]=ct*x,B[g]=Z*v,B[m]=I,l.push(B.x,B.y,B.z),B[y]=0,B[g]=0,B[m]=w>0?1:-1,d.push(B.x,B.y,B.z),h.push(st/f),h.push(1-q/S),k+=1}}for(let q=0;q<S;q++)for(let Z=0;Z<f;Z++){let st=u+Z+U*q,ct=u+Z+U*(q+1),V=u+(Z+1)+U*(q+1),ht=u+(Z+1)+U*q;c.push(st,ct,ht),c.push(ct,V,ht),W+=6}o.addGroup(p,W,R),p+=W,u+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Gr=class i extends Te{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],c=[],l=new H,d=new Jt;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let h=0,u=3;h<=e;h++,u+=3){let p=n+h/e*s;l.x=t*Math.cos(p),l.y=t*Math.sin(p),a.push(l.x,l.y,l.z),o.push(0,0,1),d.x=(a[u]/t+1)/2,d.y=(a[u+1]/t+1)/2,c.push(d.x,d.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new de(a,3)),this.setAttribute("normal",new de(o,3)),this.setAttribute("uv",new de(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},cs=class i extends Te{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let d=[],h=[],u=[],p=[],_=0,y=[],g=n/2,m=0;x(),a===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(d),this.setAttribute("position",new de(h,3)),this.setAttribute("normal",new de(u,3)),this.setAttribute("uv",new de(p,2));function x(){let M=new H,A=new H,w=0,f=(e-t)/n;for(let S=0;S<=r;S++){let R=[],C=S/r,T=C*(e-t)+t;for(let D=0;D<=s;D++){let P=D/s,I=P*c+o,U=Math.sin(I),O=Math.cos(I);A.x=T*U,A.y=-C*n+g,A.z=T*O,h.push(A.x,A.y,A.z),M.set(U,f,O).normalize(),u.push(M.x,M.y,M.z),p.push(P,1-C),R.push(_++)}y.push(R)}for(let S=0;S<s;S++)for(let R=0;R<r;R++){let C=y[R][S],T=y[R+1][S],D=y[R+1][S+1],P=y[R][S+1];(t>0||R!==0)&&(d.push(C,T,P),w+=3),(e>0||R!==r-1)&&(d.push(T,D,P),w+=3)}l.addGroup(m,w,0),m+=w}function v(M){let A=_,w=new Jt,f=new H,S=0,R=M===!0?t:e,C=M===!0?1:-1;for(let D=1;D<=s;D++)h.push(0,g*C,0),u.push(0,C,0),p.push(.5,.5),_++;let T=_;for(let D=0;D<=s;D++){let I=D/s*c+o,U=Math.cos(I),O=Math.sin(I);f.x=R*O,f.y=g*C,f.z=R*U,h.push(f.x,f.y,f.z),u.push(0,C,0),w.x=U*.5+.5,w.y=O*.5*C+.5,p.push(w.x,w.y),_++}for(let D=0;D<s;D++){let P=A+D,I=T+D;M===!0?d.push(I,I+1,P):d.push(I+1,I,P),S+=3}l.addGroup(m,S,M===!0?1:2),m+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var So=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){zt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let d=n[s],u=n[s+1]-d,p=(a-d)/u;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new Jt:new H);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new H,s=[],r=[],a=[],o=new H,c=new re;for(let p=0;p<=t;p++){let _=p/t;s[p]=this.getTangentAt(_,new H)}r[0]=new H,a[0]=new H;let l=Number.MAX_VALUE,d=Math.abs(s[0].x),h=Math.abs(s[0].y),u=Math.abs(s[0].z);d<=l&&(l=d,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),u<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let _=Math.acos(Qt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(o,_))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(Qt(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let _=1;_<=t;_++)r[_].applyMatrix4(c.makeRotationAxis(s[_],p*_)),a[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}};function rh(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,d,h){let u=(a-r)/l-(o-r)/(l+d)+(o-a)/d,p=(o-a)/d-(c-a)/(d+h)+(c-o)/h;u*=d,p*=d,s(a,o,u,p)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Pu=new H,Lu=new H,wc=new rh,Tc=new rh,Ac=new rh,zr=class extends So{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new H){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,d;this.closed||o>0?l=s[(o-1)%r]:(Lu.subVectors(s[0],s[1]).add(s[0]),l=Lu);let h=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?d=s[(o+2)%r]:(Pu.subVectors(s[r-1],s[r-2]).add(s[r-1]),d=Pu),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,_=Math.pow(l.distanceToSquared(h),p),y=Math.pow(h.distanceToSquared(u),p),g=Math.pow(u.distanceToSquared(d),p);y<1e-4&&(y=1),_<1e-4&&(_=y),g<1e-4&&(g=y),wc.initNonuniformCatmullRom(l.x,h.x,u.x,d.x,_,y,g),Tc.initNonuniformCatmullRom(l.y,h.y,u.y,d.y,_,y,g),Ac.initNonuniformCatmullRom(l.z,h.z,u.z,d.z,_,y,g)}else this.curveType==="catmullrom"&&(wc.initCatmullRom(l.x,h.x,u.x,d.x,this.tension),Tc.initCatmullRom(l.y,h.y,u.y,d.y,this.tension),Ac.initCatmullRom(l.z,h.z,u.z,d.z,this.tension));return n.set(wc.calc(c),Tc.calc(c),Ac.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new H().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};var hs=class i extends Te{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,d=c+1,h=t/o,u=e/c,p=[],_=[],y=[],g=[];for(let m=0;m<d;m++){let x=m*u-a;for(let v=0;v<l;v++){let M=v*h-r;_.push(M,-x,0),y.push(0,0,1),g.push(v/o),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let x=0;x<o;x++){let v=x+l*m,M=x+l*(m+1),A=x+1+l*(m+1),w=x+1+l*m;p.push(v,M,w),p.push(M,A,w)}this.setIndex(p),this.setAttribute("position",new de(_,3)),this.setAttribute("normal",new de(y,3)),this.setAttribute("uv",new de(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Hr=class i extends Te{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],c=[],l=[],d=[],h=t,u=(e-t)/s,p=new H,_=new Jt;for(let y=0;y<=s;y++){for(let g=0;g<=n;g++){let m=r+g/n*a;p.x=h*Math.cos(m),p.y=h*Math.sin(m),c.push(p.x,p.y,p.z),l.push(0,0,1),_.x=(p.x/e+1)/2,_.y=(p.y/e+1)/2,d.push(_.x,_.y)}h+=u}for(let y=0;y<s;y++){let g=y*(n+1);for(let m=0;m<n;m++){let x=m+g,v=x,M=x+n+1,A=x+n+2,w=x+1;o.push(v,M,w),o.push(M,A,w)}}this.setIndex(o),this.setAttribute("position",new de(c,3)),this.setAttribute("normal",new de(l,3)),this.setAttribute("uv",new de(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};function xs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Du(s))s.isRenderTargetTexture?(zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Du(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Qe(i){let t={};for(let e=0;e<i.length;e++){let n=xs(i[e]);for(let s in n)t[s]=n[s]}return t}function Du(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function xm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ah(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:se.workingColorSpace}var wd={clone:xs,merge:Qe},ym=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,je=class extends Qn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ym,this.fragmentShader=vm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=xs(t.uniforms),this.uniformsGroups=xm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Lt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Jt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new H().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Se().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Vt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new re().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},bo=class extends je{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ln=class extends Qn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Lt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=oa,this.normalScale=new Jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var us=class extends Qn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=oa,this.normalScale=new Jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.combine=Bo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ks=class extends Qn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=cd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Eo=class extends Qn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Gs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Qa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Hi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},wo=class extends Hi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ic,endingEnd:Ic}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Pc:r=t,o=2*e-n;break;case Lc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Pc:a=t,c=2*n-e;break;case Lc:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,d=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*d,this._offsetNext=a*d}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,d=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,p=this._weightNext,_=(n-e)/(s-e),y=_*_,g=y*_,m=-u*g+2*u*y-u*_,x=(1+u)*g+(-1.5-2*u)*y+(-.5+u)*_+1,v=(-1-p)*g+(1.5+p)*y+.5*_,M=p*g-p*y;for(let A=0;A!==o;++A)r[A]=m*a[d+A]+x*a[l+A]+v*a[c+A]+M*a[h+A];return r}},To=class extends Hi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,d=(n-e)/(s-e),h=1-d;for(let u=0;u!==o;++u)r[u]=a[l+u]*h+a[c+u]*d;return r}},Ao=class extends Hi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ro=class extends Hi{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,d=this.inTangents,h=this.outTangents;if(!d||!h){let _=(n-e)/(s-e),y=1-_;for(let g=0;g!==o;++g)r[g]=a[l+g]*y+a[c+g]*_;return r}let u=o*2,p=t-1;for(let _=0;_!==o;++_){let y=a[l+_],g=a[c+_],m=p*u+_*2,x=h[m],v=h[m+1],M=t*u+_*2,A=d[M],w=d[M+1],f=Sm(n,e,x,A,s);r[_]=Td(f,y,v,w,g)}return r}};function Td(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Mm(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Sm(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Td(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let c=Mm(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Sn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Gs(e,this.TimeBufferType),this.values=Gs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Gs(t.times,Array),values:Gs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Qa(t.settings)&&(n.settings={inTangents:Gs(t.settings.inTangents,Array),outTangents:Gs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ao(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new To(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new wo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ro(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case wr:e=this.InterpolantFactoryMethodDiscrete;break;case po:e=this.InterpolantFactoryMethodLinear;break;case no:e=this.InterpolantFactoryMethodSmooth;break;case Cc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return zt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return wr;case this.InterpolantFactoryMethodLinear:return po;case this.InterpolantFactoryMethodSmooth:return no;case this.InterpolantFactoryMethodBezier:return Cc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Qa(this.settings)&&(Nu(this.settings.inTangents,t),Nu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Qa(this.settings)&&(Uu(this.settings.inTangents,t),Uu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ht("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ht("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){Ht("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){Ht("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&Kp(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Ht("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===no,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],d=t[o+1];if(l!==d&&(o!==1||l!==t[0]))if(s)c=!0;else{let h=o*n,u=h-n,p=h+n;for(let _=0;_!==n;++_){let y=e[h+_];if(y!==e[u+_]||y!==e[p+_]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let h=o*n,u=a*n;for(let p=0;p!==n;++p)e[u+p]=e[h+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Qa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Nu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Uu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Sn.prototype.ValueTypeName="";Sn.prototype.TimeBufferType=Float32Array;Sn.prototype.ValueBufferType=Float32Array;Sn.prototype.DefaultInterpolation=po;var Vi=class extends Sn{constructor(t,e,n){super(t,e,n)}};Vi.prototype.ValueTypeName="bool";Vi.prototype.ValueBufferType=Array;Vi.prototype.DefaultInterpolation=wr;Vi.prototype.InterpolantFactoryMethodLinear=void 0;Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var Co=class extends Sn{constructor(t,e,n,s){super(t,e,n,s)}};Co.prototype.ValueTypeName="color";var Io=class extends Sn{constructor(t,e,n,s){super(t,e,n,s)}};Io.prototype.ValueTypeName="number";var Po=class extends Hi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let d=l+o;l!==d;l+=4)on.slerpFlat(r,0,a,l-o,a,l,c);return r}},Vr=class extends Sn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Po(this.times,this.values,this.getValueSize(),t)}};Vr.prototype.ValueTypeName="quaternion";Vr.prototype.InterpolantFactoryMethodSmooth=void 0;var Wi=class extends Sn{constructor(t,e,n){super(t,e,n)}};Wi.prototype.ValueTypeName="string";Wi.prototype.ValueBufferType=Array;Wi.prototype.DefaultInterpolation=wr;Wi.prototype.InterpolantFactoryMethodLinear=void 0;Wi.prototype.InterpolantFactoryMethodSmooth=void 0;var Lo=class extends Sn{constructor(t,e,n,s){super(t,e,n,s)}};Lo.prototype.ValueTypeName="vector";var so={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Fu(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Fu(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Fu(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Do=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(d){o++,r===!1&&s.onStart!==void 0&&s.onStart(d,a,o),r=!0},this.itemEnd=function(d){a++,s.onProgress!==void 0&&s.onProgress(d,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),c?c(d):d},this.setURLModifier=function(d){return c=d,this},this.addHandler=function(d,h){return l.push(d,h),this},this.removeHandler=function(d){let h=l.indexOf(d);return h!==-1&&l.splice(h,2),this},this.getHandler=function(d){for(let h=0,u=l.length;h<u;h+=2){let p=l[h],_=l[h+1];if(p.global&&(p.lastIndex=0),p.test(d))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ad=new Do,js=class{constructor(t){this.manager=t!==void 0?t:Ad,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};js.DEFAULT_MATERIAL_NAME="__DEFAULT";var zs=new WeakMap,No=class extends js{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=so.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let h=zs.get(a);h===void 0&&(h=[],zs.set(a,h)),h.push({onLoad:e,onError:s})}return a}let o=Ys("img");function c(){d(),e&&e(this);let h=zs.get(this)||[];for(let u=0;u<h.length;u++){let p=h[u];p.onLoad&&p.onLoad(this)}zs.delete(this),r.manager.itemEnd(t)}function l(h){d(),s&&s(h),so.remove(`image:${t}`);let u=zs.get(this)||[];for(let p=0;p<u.length;p++){let _=u[p];_.onError&&_.onError(h)}zs.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function d(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),so.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var Qs=class extends js{constructor(t){super(t)}load(t,e,n,s){let r=new Ke,a=new No(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Wr=class extends Xe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Lt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Xr=class extends Wr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Lt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Rc=new re,Ou=new H,Bu=new H,Uo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Jt(512,512),this.mapType=fn,this.map=null,this.mapPass=null,this.matrix=new re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zi,this._frameExtents=new Jt(1,1),this._viewportCount=1,this._viewports=[new Se(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Ou.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ou),Bu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Bu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Rc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Rc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===qs||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),e.multiply(Rc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},to=new H,eo=new on,Jn=new H,qr=class extends Xe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new re,this.projectionMatrix=new re,this.projectionMatrixInverse=new re,this.coordinateSystem=Dn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(to,eo,Jn),Jn.x===1&&Jn.y===1&&Jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(to,eo,Jn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(to,eo,Jn),Jn.x===1&&Jn.y===1&&Jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(to,eo,Jn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ki=new H,ku=new Jt,Gu=new Jt,De=class extends qr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=mo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(sc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return mo*2*Math.atan(Math.tan(sc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ki.x,ki.y).multiplyScalar(-t/ki.z),ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ki.x,ki.y).multiplyScalar(-t/ki.z)}getViewSize(t,e){return this.getViewBounds(t,ku,Gu),e.subVectors(Gu,ku)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(sc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Yr=class extends qr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=d*this.view.offsetY,c=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Nc=class extends Uo{constructor(){super(new Yr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Zr=class extends Wr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.target=new Xe,this.shadow=new Nc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var bi=class extends Te{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Hs=-90,Vs=1,tr=class extends Xe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new De(Hs,Vs,t,e);s.layers=this.layers,this.add(s);let r=new De(Hs,Vs,t,e);r.layers=this.layers,this.add(r);let a=new De(Hs,Vs,t,e);a.layers=this.layers,this.add(a);let o=new De(Hs,Vs,t,e);o.layers=this.layers,this.add(o);let c=new De(Hs,Vs,t,e);c.layers=this.layers,this.add(c);let l=new De(Hs,Vs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===Dn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===qs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,d]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,d),t.setRenderTarget(h,u,p),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Fo=class extends De{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var oh="\\[\\]\\.:\\/",bm=new RegExp("["+oh+"]","g"),lh="[^"+oh+"]",Em="[^"+oh.replace("\\.","")+"]",wm=/((?:WC+[\/:])*)/.source.replace("WC",lh),Tm=/(WCOD+)?/.source.replace("WCOD",Em),Am=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",lh),Rm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",lh),Cm=new RegExp("^"+wm+Tm+Am+Rm+"$"),Im=["material","materials","bones","map"],Uc=class{constructor(t,e,n){let s=n||ye.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ye=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(bm,"")}static parseTrackName(t){let e=Cm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Im.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){zt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ht("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ht("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===l){l=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ht("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ht("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Ht("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;Ht("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ye.Composite=Uc;ye.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ye.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ye.prototype.GetterByBindingType=[ye.prototype._getValue_direct,ye.prototype._getValue_array,ye.prototype._getValue_arrayElement,ye.prototype._getValue_toArray];ye.prototype.SetterByBindingTypeAndVersioning=[[ye.prototype._setValue_direct,ye.prototype._setValue_direct_setNeedsUpdate,ye.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_array,ye.prototype._setValue_array_setNeedsUpdate,ye.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_arrayElement,ye.prototype._setValue_arrayElement_setNeedsUpdate,ye.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_fromArray,ye.prototype._setValue_fromArray_setNeedsUpdate,ye.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var gM=new Float32Array(1);var $r=class extends yo{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}};var ph=class ph{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};ph.prototype.isMatrix2=!0;var Fc=ph;function ch(i,t,e,n){let s=Pm(n);switch(e){case Kc:return i*t;case Wo:return i*t/s.components*s.byteLength;case Xo:return i*t/s.components*s.byteLength;case Yi:return i*t*2/s.components*s.byteLength;case qo:return i*t*2/s.components*s.byteLength;case jc:return i*t*3/s.components*s.byteLength;case Zn:return i*t*4/s.components*s.byteLength;case rr:return i*t*4/s.components*s.byteLength;case ea:case na:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ia:case sa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Zo:case Jo:return Math.max(i,16)*Math.max(t,8)/4;case Yo:case $o:return Math.max(i,8)*Math.max(t,8)/2;case Ko:case jo:case tl:case el:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Qo:case ra:case nl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case il:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case sl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case rl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case al:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ol:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ll:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case cl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case hl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ul:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case dl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case fl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case pl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ml:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case gl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case _l:case xl:case yl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case vl:case Ml:return Math.ceil(i/4)*Math.ceil(t/4)*8;case aa:case Sl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Pm(i){switch(i){case fn:case ta:return{byteLength:1,components:1};case qi:case Zc:case Yn:return{byteLength:2,components:1};case Ho:case Vo:return{byteLength:2,components:4};case qn:case zo:case Bn:return{byteLength:4,components:1};case $c:case Jc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function $d(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Dm(i){let t=new WeakMap;function e(o,c){let l=o.array,d=o.usage,h=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,d),o.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,c,l){let d=c.array,h=c.updateRanges;if(i.bindBuffer(l,o),h.length===0)i.bufferSubData(l,0,d);else{h.sort((p,_)=>p.start-_.start);let u=0;for(let p=1;p<h.length;p++){let _=h[u],y=h[p];y.start<=_.start+_.count+1?_.count=Math.max(_.count,y.start+y.count-_.start):(++u,h[u]=y)}h.length=u+1;for(let p=0,_=h.length;p<_;p++){let y=h[p];i.bufferSubData(l,y.start*d.BYTES_PER_ELEMENT,d,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let d=t.get(o);(!d||d.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Nm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Um=`#ifdef USE_ALPHAHASH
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
#endif`,Fm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Om=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,km=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Gm=`#ifdef USE_AOMAP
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
#endif`,zm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Hm=`#ifdef USE_BATCHING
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
#endif`,Vm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Wm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Xm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ym=`#ifdef USE_IRIDESCENCE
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
#endif`,Zm=`#ifdef USE_BUMPMAP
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
#endif`,$m=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Jm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Km=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,t0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,e0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,n0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,i0=`#define PI 3.141592653589793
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
} // validated`,s0=`vec3 transformedNormal = objectNormal;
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
#endif`,r0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,a0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,o0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,l0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,c0="gl_FragColor = linearToOutputTexel( gl_FragColor );",h0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,u0=`#ifdef USE_ENVMAP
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
#endif`,d0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,f0=`#ifdef USE_ENVMAP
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
#endif`,p0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,m0=`#ifdef USE_ENVMAP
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
#endif`,g0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,x0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,y0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,v0=`#ifdef USE_GRADIENTMAP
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
}`,M0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,S0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,b0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,E0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,w0=`#ifdef USE_ENVMAP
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
#endif`,T0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,A0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,R0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,C0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,I0=`PhysicalMaterial material;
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
#endif`,P0=`uniform sampler2D dfgLUT;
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
}`,L0=`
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
#endif`,D0=`#if defined( RE_IndirectDiffuse )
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
#endif`,N0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,U0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,F0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,O0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,B0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,k0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,G0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,z0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,H0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,V0=`#if defined( USE_POINTS_UV )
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
#endif`,W0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,X0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,q0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Y0=`#if defined( USE_MORPHCOLORS )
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
#endif`,Z0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$0=`#ifdef USE_MORPHTARGETS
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
#endif`,J0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,K0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,j0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Q0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,eg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ng=`#ifdef USE_NORMALMAP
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
#endif`,ig=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,sg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,rg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ag=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,og=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,lg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,cg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,hg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ug=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,fg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,pg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,mg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_g=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,xg=`float getShadowMask() {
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
}`,yg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,vg=`#ifdef USE_SKINNING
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
#endif`,Mg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Sg=`#ifdef USE_SKINNING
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
#endif`,bg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Eg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,wg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Tg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ag=`#ifdef USE_TRANSMISSION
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
#endif`,Rg=`#ifdef USE_TRANSMISSION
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
#endif`,Cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ig=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Dg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ng=`uniform sampler2D t2D;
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
}`,Ug=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fg=`uniform float backgroundBlurriness;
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
}`,Og=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kg=`#include <common>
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
}`,Gg=`#if DEPTH_PACKING == 3200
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
}`,zg=`#define DISTANCE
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
}`,Hg=`#define DISTANCE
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
}`,Vg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Wg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xg=`uniform float scale;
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
}`,qg=`uniform vec3 diffuse;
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
}`,Yg=`#include <common>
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
}`,Zg=`uniform vec3 diffuse;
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
}`,$g=`#define LAMBERT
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
}`,Jg=`#define LAMBERT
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
}`,Kg=`#define MATCAP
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
}`,jg=`#define MATCAP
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
}`,Qg=`#define NORMAL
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
}`,t_=`#define NORMAL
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
}`,e_=`#define PHONG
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
}`,n_=`#define PHONG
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
}`,i_=`#define STANDARD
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
}`,s_=`#define STANDARD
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
}`,r_=`#define TOON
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
}`,a_=`#define TOON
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
}`,o_=`uniform float size;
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
}`,l_=`uniform vec3 diffuse;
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
}`,c_=`#include <common>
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
}`,h_=`uniform vec3 color;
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
}`,u_=`uniform float rotation;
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
}`,d_=`uniform vec3 diffuse;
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
}`,Kt={alphahash_fragment:Nm,alphahash_pars_fragment:Um,alphamap_fragment:Fm,alphamap_pars_fragment:Om,alphatest_fragment:Bm,alphatest_pars_fragment:km,aomap_fragment:Gm,aomap_pars_fragment:zm,batching_pars_vertex:Hm,batching_vertex:Vm,begin_vertex:Wm,beginnormal_vertex:Xm,bsdfs:qm,iridescence_fragment:Ym,bumpmap_pars_fragment:Zm,clipping_planes_fragment:$m,clipping_planes_pars_fragment:Jm,clipping_planes_pars_vertex:Km,clipping_planes_vertex:jm,color_fragment:Qm,color_pars_fragment:t0,color_pars_vertex:e0,color_vertex:n0,common:i0,defaultnormal_vertex:s0,displacementmap_pars_vertex:r0,displacementmap_vertex:a0,emissivemap_fragment:o0,emissivemap_pars_fragment:l0,colorspace_fragment:c0,colorspace_pars_fragment:h0,envmap_fragment:u0,envmap_common_pars_fragment:d0,envmap_pars_fragment:f0,envmap_pars_vertex:p0,envmap_physical_pars_fragment:w0,envmap_vertex:m0,fog_vertex:g0,fog_pars_vertex:_0,fog_fragment:x0,fog_pars_fragment:y0,gradientmap_pars_fragment:v0,lightmap_pars_fragment:M0,lights_lambert_fragment:S0,lights_lambert_pars_fragment:b0,lights_pars_begin:E0,lights_toon_fragment:T0,lights_toon_pars_fragment:A0,lights_phong_fragment:R0,lights_phong_pars_fragment:C0,lights_physical_fragment:I0,lights_physical_pars_fragment:P0,lights_fragment_begin:L0,lights_fragment_maps:D0,lights_fragment_end:N0,lightprobes_pars_fragment:U0,logdepthbuf_fragment:F0,logdepthbuf_pars_fragment:O0,logdepthbuf_pars_vertex:B0,logdepthbuf_vertex:k0,map_fragment:G0,map_pars_fragment:z0,map_particle_fragment:H0,map_particle_pars_fragment:V0,metalnessmap_fragment:W0,metalnessmap_pars_fragment:X0,morphinstance_vertex:q0,morphcolor_vertex:Y0,morphnormal_vertex:Z0,morphtarget_pars_vertex:$0,morphtarget_vertex:J0,normal_fragment_begin:K0,normal_fragment_maps:j0,normal_pars_fragment:Q0,normal_pars_vertex:tg,normal_vertex:eg,normalmap_pars_fragment:ng,clearcoat_normal_fragment_begin:ig,clearcoat_normal_fragment_maps:sg,clearcoat_pars_fragment:rg,iridescence_pars_fragment:ag,opaque_fragment:og,packing:lg,premultiplied_alpha_fragment:cg,project_vertex:hg,dithering_fragment:ug,dithering_pars_fragment:dg,roughnessmap_fragment:fg,roughnessmap_pars_fragment:pg,shadowmap_pars_fragment:mg,shadowmap_pars_vertex:gg,shadowmap_vertex:_g,shadowmask_pars_fragment:xg,skinbase_vertex:yg,skinning_pars_vertex:vg,skinning_vertex:Mg,skinnormal_vertex:Sg,specularmap_fragment:bg,specularmap_pars_fragment:Eg,tonemapping_fragment:wg,tonemapping_pars_fragment:Tg,transmission_fragment:Ag,transmission_pars_fragment:Rg,uv_pars_fragment:Cg,uv_pars_vertex:Ig,uv_vertex:Pg,worldpos_vertex:Lg,background_vert:Dg,background_frag:Ng,backgroundCube_vert:Ug,backgroundCube_frag:Fg,cube_vert:Og,cube_frag:Bg,depth_vert:kg,depth_frag:Gg,distance_vert:zg,distance_frag:Hg,equirect_vert:Vg,equirect_frag:Wg,linedashed_vert:Xg,linedashed_frag:qg,meshbasic_vert:Yg,meshbasic_frag:Zg,meshlambert_vert:$g,meshlambert_frag:Jg,meshmatcap_vert:Kg,meshmatcap_frag:jg,meshnormal_vert:Qg,meshnormal_frag:t_,meshphong_vert:e_,meshphong_frag:n_,meshphysical_vert:i_,meshphysical_frag:s_,meshtoon_vert:r_,meshtoon_frag:a_,points_vert:o_,points_frag:l_,shadow_vert:c_,shadow_frag:h_,sprite_vert:u_,sprite_frag:d_},wt={common:{diffuse:{value:new Lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Vt}},envmap:{envMap:{value:null},envMapRotation:{value:new Vt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Vt},normalScale:{value:new Jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Lt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0},uvTransform:{value:new Vt}},sprite:{diffuse:{value:new Lt(16777215)},opacity:{value:1},center:{value:new Jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}}},ni={basic:{uniforms:Qe([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:Kt.meshbasic_vert,fragmentShader:Kt.meshbasic_frag},lambert:{uniforms:Qe([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Lt(0)},envMapIntensity:{value:1}}]),vertexShader:Kt.meshlambert_vert,fragmentShader:Kt.meshlambert_frag},phong:{uniforms:Qe([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Lt(0)},specular:{value:new Lt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphong_vert,fragmentShader:Kt.meshphong_frag},standard:{uniforms:Qe([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new Lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag},toon:{uniforms:Qe([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new Lt(0)}}]),vertexShader:Kt.meshtoon_vert,fragmentShader:Kt.meshtoon_frag},matcap:{uniforms:Qe([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:Kt.meshmatcap_vert,fragmentShader:Kt.meshmatcap_frag},points:{uniforms:Qe([wt.points,wt.fog]),vertexShader:Kt.points_vert,fragmentShader:Kt.points_frag},dashed:{uniforms:Qe([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Kt.linedashed_vert,fragmentShader:Kt.linedashed_frag},depth:{uniforms:Qe([wt.common,wt.displacementmap]),vertexShader:Kt.depth_vert,fragmentShader:Kt.depth_frag},normal:{uniforms:Qe([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:Kt.meshnormal_vert,fragmentShader:Kt.meshnormal_frag},sprite:{uniforms:Qe([wt.sprite,wt.fog]),vertexShader:Kt.sprite_vert,fragmentShader:Kt.sprite_frag},background:{uniforms:{uvTransform:{value:new Vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Kt.background_vert,fragmentShader:Kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Vt}},vertexShader:Kt.backgroundCube_vert,fragmentShader:Kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Kt.cube_vert,fragmentShader:Kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Kt.equirect_vert,fragmentShader:Kt.equirect_frag},distance:{uniforms:Qe([wt.common,wt.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Kt.distance_vert,fragmentShader:Kt.distance_frag},shadow:{uniforms:Qe([wt.lights,wt.fog,{color:{value:new Lt(0)},opacity:{value:1}}]),vertexShader:Kt.shadow_vert,fragmentShader:Kt.shadow_frag}};ni.physical={uniforms:Qe([ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Vt},clearcoatNormalScale:{value:new Jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Vt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Vt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Vt},sheen:{value:0},sheenColor:{value:new Lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Vt},transmissionSamplerSize:{value:new Jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Vt},attenuationDistance:{value:0},attenuationColor:{value:new Lt(0)},specularColor:{value:new Lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Vt},anisotropyVector:{value:new Jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Vt}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag};var El={r:0,b:0,g:0},f_=new re,Jd=new Vt;Jd.set(-1,0,0,0,1,0,0,0,1);function p_(i,t,e,n,s,r){let a=new Lt(0),o=s===!0?0:1,c,l,d=null,h=0,u=null;function p(x){let v=x.isScene===!0?x.background:null;if(v&&v.isTexture){let M=x.backgroundBlurriness>0;v=t.get(v,M)}return v}function _(x){let v=!1,M=p(x);M===null?g(a,o):M&&M.isColor&&(g(M,1),v=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?e.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(x,v){let M=p(v);M&&M.isCubeTexture?(l===void 0&&(l=new ae(new Xn(1,1,1),new je({name:"BackgroundCubeMaterial",uniforms:xs(ni.backgroundCube.uniforms),vertexShader:ni.backgroundCube.vertexShader,fragmentShader:ni.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(A,w,f){this.matrixWorld.copyPosition(f.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=M,l.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(f_.makeRotationFromEuler(v.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Jd),l.material.toneMapped=se.getTransfer(M.colorSpace)!==he,(d!==M||h!==M.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,d=M,h=M.version,u=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new ae(new hs(2,2),new je({name:"BackgroundMaterial",uniforms:xs(ni.background.uniforms),vertexShader:ni.background.vertexShader,fragmentShader:ni.background.fragmentShader,side:Xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=se.getTransfer(M.colorSpace)!==he,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(d!==M||h!==M.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,d=M,h=M.version,u=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function g(x,v){x.getRGB(El,ah(i)),e.buffers.color.setClear(El.r,El.g,El.b,v,r)}function m(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,v=1){a.set(x),o=v,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,g(a,o)},render:_,addToRenderList:y,dispose:m}}function m_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(T,D,P,I,U){let O=!1,k=h(T,I,P,D);r!==k&&(r=k,l(r.object)),O=p(T,I,P,U),O&&_(T,I,P,U),U!==null&&t.update(U,i.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,M(T,D,P,I),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function c(){return i.createVertexArray()}function l(T){return i.bindVertexArray(T)}function d(T){return i.deleteVertexArray(T)}function h(T,D,P,I){let U=I.wireframe===!0,O=n[D.id];O===void 0&&(O={},n[D.id]=O);let k=T.isInstancedMesh===!0?T.id:0,W=O[k];W===void 0&&(W={},O[k]=W);let B=W[P.id];B===void 0&&(B={},W[P.id]=B);let q=B[U];return q===void 0&&(q=u(c()),B[U]=q),q}function u(T){let D=[],P=[],I=[];for(let U=0;U<e;U++)D[U]=0,P[U]=0,I[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:P,attributeDivisors:I,object:T,attributes:{},index:null}}function p(T,D,P,I){let U=r.attributes,O=D.attributes,k=0,W=P.getAttributes();for(let B in W)if(W[B].location>=0){let Z=U[B],st=O[B];if(st===void 0&&(B==="instanceMatrix"&&T.instanceMatrix&&(st=T.instanceMatrix),B==="instanceColor"&&T.instanceColor&&(st=T.instanceColor)),Z===void 0||Z.attribute!==st||st&&Z.data!==st.data)return!0;k++}return r.attributesNum!==k||r.index!==I}function _(T,D,P,I){let U={},O=D.attributes,k=0,W=P.getAttributes();for(let B in W)if(W[B].location>=0){let Z=O[B];Z===void 0&&(B==="instanceMatrix"&&T.instanceMatrix&&(Z=T.instanceMatrix),B==="instanceColor"&&T.instanceColor&&(Z=T.instanceColor));let st={};st.attribute=Z,Z&&Z.data&&(st.data=Z.data),U[B]=st,k++}r.attributes=U,r.attributesNum=k,r.index=I}function y(){let T=r.newAttributes;for(let D=0,P=T.length;D<P;D++)T[D]=0}function g(T){m(T,0)}function m(T,D){let P=r.newAttributes,I=r.enabledAttributes,U=r.attributeDivisors;P[T]=1,I[T]===0&&(i.enableVertexAttribArray(T),I[T]=1),U[T]!==D&&(i.vertexAttribDivisor(T,D),U[T]=D)}function x(){let T=r.newAttributes,D=r.enabledAttributes;for(let P=0,I=D.length;P<I;P++)D[P]!==T[P]&&(i.disableVertexAttribArray(P),D[P]=0)}function v(T,D,P,I,U,O,k){k===!0?i.vertexAttribIPointer(T,D,P,U,O):i.vertexAttribPointer(T,D,P,I,U,O)}function M(T,D,P,I){y();let U=I.attributes,O=P.getAttributes(),k=D.defaultAttributeValues;for(let W in O){let B=O[W];if(B.location>=0){let q=U[W];if(q===void 0&&(W==="instanceMatrix"&&T.instanceMatrix&&(q=T.instanceMatrix),W==="instanceColor"&&T.instanceColor&&(q=T.instanceColor)),q!==void 0){let Z=q.normalized,st=q.itemSize,ct=t.get(q);if(ct===void 0)continue;let V=ct.buffer,ht=ct.type,ot=ct.bytesPerElement,ut=ht===i.INT||ht===i.UNSIGNED_INT||q.gpuType===zo;if(q.isInterleavedBufferAttribute){let N=q.data,$=N.isInterleavedBuffer===!0?N.stride:N.itemSize,Y=q.offset;if(N.isInstancedInterleavedBuffer||N.isInstancedBufferAttribute){for(let Q=0;Q<B.locationSize;Q++)m(B.location+Q,N.meshPerAttribute);T.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=N.meshPerAttribute*N.count)}else for(let Q=0;Q<B.locationSize;Q++)g(B.location+Q);i.bindBuffer(i.ARRAY_BUFFER,V);for(let Q=0;Q<B.locationSize;Q++)v(B.location+Q,st/B.locationSize,ht,Z,$*ot,(Y+st/B.locationSize*Q)*ot,ut)}else{if(q.isInstancedBufferAttribute){for(let N=0;N<B.locationSize;N++)m(B.location+N,q.meshPerAttribute);T.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let N=0;N<B.locationSize;N++)g(B.location+N);i.bindBuffer(i.ARRAY_BUFFER,V);for(let N=0;N<B.locationSize;N++)v(B.location+N,st/B.locationSize,ht,Z,st*ot,st/B.locationSize*N*ot,ut)}}else if(k!==void 0){let Z=k[W];if(Z!==void 0)switch(Z.length){case 2:i.vertexAttrib2fv(B.location,Z);break;case 3:i.vertexAttrib3fv(B.location,Z);break;case 4:i.vertexAttrib4fv(B.location,Z);break;default:i.vertexAttrib1fv(B.location,Z)}}}}x()}function A(){R();for(let T in n){let D=n[T];for(let P in D){let I=D[P];for(let U in I){let O=I[U];for(let k in O)d(O[k].object),delete O[k];delete I[U]}}delete n[T]}}function w(T){if(n[T.id]===void 0)return;let D=n[T.id];for(let P in D){let I=D[P];for(let U in I){let O=I[U];for(let k in O)d(O[k].object),delete O[k];delete I[U]}}delete n[T.id]}function f(T){for(let D in n){let P=n[D];for(let I in P){let U=P[I];if(U[T.id]===void 0)continue;let O=U[T.id];for(let k in O)d(O[k].object),delete O[k];delete U[T.id]}}}function S(T){for(let D in n){let P=n[D],I=T.isInstancedMesh===!0?T.id:0,U=P[I];if(U!==void 0){for(let O in U){let k=U[O];for(let W in k)d(k[W].object),delete k[W];delete U[O]}delete P[I],Object.keys(P).length===0&&delete n[D]}}}function R(){C(),a=!0,r!==s&&(r=s,l(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:C,dispose:A,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:f,initAttributes:y,enableAttribute:g,disableUnusedAttributes:x}}function g_(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function a(c,l,d){d!==0&&(i.drawArraysInstanced(n,c,l,d),e.update(l,n,d))}function o(c,l,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,d);let u=0;for(let p=0;p<d;p++)u+=l[p];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function __(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let f=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(f){return!(f!==Zn&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(f){let S=f===Yn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(f!==fn&&f!==Bn&&!S&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(f){if(f==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";f="mediump"}return f==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",d=c(l);d!==l&&(zt("WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&zt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:_,maxTextureSize:y,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:x,maxVaryings:v,maxFragmentUniforms:M,maxSamples:A,samples:w}}function x_(i){let t=this,e=null,n=0,s=!1,r=!1,a=new yn,o=new Vt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let p=h.length!==0||u||n!==0||s;return s=u,n=h.length,p},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){e=d(h,u,0)},this.setState=function(h,u,p){let _=h.clippingPlanes,y=h.clipIntersection,g=h.clipShadows,m=i.get(h);if(!s||_===null||_.length===0||r&&!g)r?d(null):l();else{let x=r?0:n,v=x*4,M=m.clippingState||null;c.value=M,M=d(_,u,v,p);for(let A=0;A!==v;++A)M[A]=e[A];m.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(h,u,p,_){let y=h!==null?h.length:0,g=null;if(y!==0){if(g=c.value,_!==!0||g===null){let m=p+y*4,x=u.matrixWorldInverse;o.getNormalMatrix(x),(g===null||g.length<m)&&(g=new Float32Array(m));for(let v=0,M=p;v!==y;++v,M+=4)a.copy(h[v]).applyMatrix4(x,o),a.normal.toArray(g,M),g[M+3]=a.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,g}}var ha=class extends vn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Or(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Xn(5,5,5),r=new je({name:"CubemapFromEquirect",uniforms:xs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:cn,blending:fs});r.uniforms.tEquirect.value=e;let a=new ae(s,r),o=e.minFilter;return e.minFilter===wi&&(e.minFilter=an),new tr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Rd=256,y_=3,v_=20,Kd=256,jd=16,M_=3,S_=new H,b_=new Lt,or=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new tr(1,10,null),this._boxMesh=new ae(new Xn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=S_}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),d=this._getSourceTarget(!0);e>0&&(d.texture.mipmapsAutoUpdate=!1);let h=c.autoClear,u=c.autoClearColor,p=c.autoClearDepth,_=c.autoClearStencil,y=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,y===null&&(t.background=c.getClearColor(b_));let g=new tr(n,s,d);return g.position.copy(o),g.update(c,t),c.autoClear=h,c.autoClearColor=u,c.autoClearDepth=p,c.autoClearStencil=_,t.background=y,e>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Id(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Rd,Md(t))}_fromTexture(t,e){t.mapping===ms||t.mapping===ir?this._setSize(t.image.length===0?Rd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Cd(t,!1,!1),n=Math.log2(t)-y_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Cd(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===ms||t.mapping===ir?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pd()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Id()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=E_(),this._integrationMaterial=w_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/jd);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-M_)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(Kd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=T_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Cd(i,t,e){return new ha(i,{minFilter:wi,generateMipmaps:t,type:Yn,colorSpace:Tr,depthBuffer:e})}function ua(i,t,e){return new je({name:i,uniforms:t,vertexShader:Kt.cube_vert,fragmentShader:e,side:cn,blending:fs,depthTest:!1,depthWrite:!1})}function E_(){return ua("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Kd}u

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
	`)}function w_(){return ua("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:jd}},`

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
	`)}function T_(){return ua("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${v_}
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
	`)}function Id(){return ua("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Pd(){return ua("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function A_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,p=!1){return u==null?null:p?a(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===sr||p===ko)if(t.has(u)){let _=t.get(u).texture;return o(_,u.mapping)}else{let _=u.image;if(_&&_.height>0){let y=new ha(_.height);return y.fromEquirectangularTexture(i,u),t.set(u,y),u.addEventListener("dispose",l),o(y.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,_=p===sr||p===ko,y=p===ms||p===ir;if(_||y){let g=e.get(u),m=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new or(i)),g=_?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{let x=u.image;return _&&x&&x.height>0||y&&x&&c(x)?(n===null&&(n=new or(i)),g=_?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",d),g.texture):null}}}return u}function o(u,p){return p===sr?u.mapping=ms:p===ko&&(u.mapping=ir),u}function c(u){let p=0,_=6;for(let y=0;y<_;y++)u[y]!==void 0&&p++;return p===_}function l(u){let p=u.target;p.removeEventListener("dispose",l);let _=t.get(p);_!==void 0&&(t.delete(p),_.dispose())}function d(u){let p=u.target;p.removeEventListener("dispose",d);let _=e.get(p);_!==void 0&&(e.delete(p),_.dispose())}function h(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function R_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Er("WebGLRenderer: "+n+" extension not supported."),s}}}function C_(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){c(_.target)}function c(_){_.index!==null&&t.remove(_.index);for(let g in _.attributes)t.remove(_.attributes[g]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);let y=r.get(_);y&&(t.remove(y),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function l(_,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function d(_){let y=_.attributes;for(let g in y)t.update(y[g],i.ARRAY_BUFFER)}function h(_){let y=_.index,g=_.attributes.position,m=0;if(g===void 0)return;let x=y!==null?y.array.length:g.array.length/3-1,v=g.count>=65535?Dr:Lr,M=new v(Math.ceil(x/3)*6,1),A=M.array;if(y!==null){let f=y.array;m=y.version;for(let S=0,R=0;S<x;S+=3){let C=f[S+0],T=f[S+1],D=f[S+2];A[R++]=C,A[R++]=T,A[R++]=T,A[R++]=D,A[R++]=D,A[R++]=C}}else{m=g.version;for(let f=0,S=0;f<x;f+=3){let R=f+0,C=f+1,T=f+2;A[S++]=R,A[S++]=C,A[S++]=C,A[S++]=T,A[S++]=T,A[S++]=R}}M.version=m;let w=r.get(_);w&&t.remove(w),r.set(_,M)}function u(_){let y=r.get(_);if(y){let g=_.index;g!==null&&y.version<g.version&&h(_)}else h(_);return r.get(_)}function p(){for(let _ in s){let y=s[_].deref();y!==void 0&&c(y)}}return{get:l,update:d,getWireframeAttribute:u,dispose:p}}function I_(i,t,e){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function c(h,u){i.drawElements(n,u,r,h*a),e.update(u,n,1)}function l(h,u,p){p!==0&&(i.drawElementsInstanced(n,u,r,h*a,p),e.update(u,n,p))}function d(h,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,h,0,p);let y=0;for(let g=0;g<p;g++)y+=u[g];e.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=d}function P_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Ht("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function L_(i,t,e){let n=new WeakMap,s=new Se;function r(a,o,c){let l=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=d!==void 0?d.length:0,u=n.get(o);if(u===void 0||u.count!==h){let R=function(){f.dispose(),n.delete(o),o.removeEventListener("dispose",R)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],v=0;p===!0&&(v=1),_===!0&&(v=2),y===!0&&(v=3);let M=o.attributes.position.count*v,A=1;M>t.maxTextureSize&&(A=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let w=new Float32Array(M*A*4*h),f=new Cr(w,M,A,h);f.type=Bn,f.needsUpdate=!0;let S=v*4;for(let C=0;C<h;C++){let T=g[C],D=m[C],P=x[C],I=M*A*4*C;for(let U=0;U<T.count;U++){let O=U*S;p===!0&&(s.fromBufferAttribute(T,U),w[I+O+0]=s.x,w[I+O+1]=s.y,w[I+O+2]=s.z,w[I+O+3]=0),_===!0&&(s.fromBufferAttribute(D,U),w[I+O+4]=s.x,w[I+O+5]=s.y,w[I+O+6]=s.z,w[I+O+7]=0),y===!0&&(s.fromBufferAttribute(P,U),w[I+O+8]=s.x,w[I+O+9]=s.y,w[I+O+10]=s.z,w[I+O+11]=P.itemSize===4?s.w:1)}}u={count:h,texture:f,size:new Jt(M,A)},n.set(o,u),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let y=0;y<l.length;y++)p+=l[y];let _=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function D_(i,t,e,n,s){let r=new WeakMap;function a(l){let d=s.render.frame,h=l.geometry,u=t.get(l,h);if(r.get(u)!==d&&(t.update(u),r.set(u,d)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==d&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,d))),l.isSkinnedMesh){let p=l.skeleton;r.get(p)!==d&&(p.update(),r.set(p,d))}return u}function o(){r=new WeakMap}function c(l){let d=l.target;d.removeEventListener("dispose",c),n.releaseStatesOfObject(d),e.remove(d.instanceMatrix),d.instanceColor!==null&&e.remove(d.instanceColor)}return{update:a,dispose:o}}var N_={[zc]:"LINEAR_TONE_MAPPING",[Hc]:"REINHARD_TONE_MAPPING",[Vc]:"CINEON_TONE_MAPPING",[jr]:"ACES_FILMIC_TONE_MAPPING",[Xc]:"AGX_TONE_MAPPING",[qc]:"NEUTRAL_TONE_MAPPING",[Wc]:"CUSTOM_TONE_MAPPING"};function U_(i,t,e,n,s,r){let a=new vn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,d=new Te;d.setAttribute("position",new de([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new de([0,2,0,0,2,0],2));let h=new bo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new ae(d,h),p=new Yr(-1,1,1,-1,0,1),_=null,y=null,g=!1,m,x=null,v=[],M=!1;this.setSize=function(A,w){a.setSize(A,w),o!==null&&o.setSize(A,w),c!==null&&c.setSize(A,w);for(let f=0;f<v.length;f++){let S=v[f];S.setSize&&S.setSize(A,w)}},this.setEffects=function(A){v=A,M=v.length>0&&v[0].isRenderPass===!0;let w=a.width,f=a.height;v.length>0&&o===null&&(o=new vn(w,f,{type:Yn,depthBuffer:!1,stencilBuffer:!1}),c=new vn(w,f,{type:Yn,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&v.some(R=>R.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&l===null&&(l=new Si(w,f),r===!0&&(l.format=Ti,l.type=gs)),a.dispose(),a.depthTexture=S?l:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let R=0;R<v.length;R++){let C=v[R];C.setSize&&C.setSize(w,f),S&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(l)}},this.begin=function(A,w){if(g||A.toneMapping===ti&&v.length===0)return!1;if(x=w,w!==null){let f=w.width,S=w.height;(a.width!==f||a.height!==S)&&this.setSize(f,S)}return M===!1&&A.setRenderTarget(a),m=A.toneMapping,A.toneMapping=ti,!0},this.hasRenderPass=function(){return M},this.end=function(A,w){A.toneMapping=m,g=!0;let f=a,S=o;for(let R=0;R<v.length;R++){let C=v[R];C.enabled!==!1&&(C.render(A,S,f,w),C.needsSwap!==!1&&(f=S,S=S===o?c:o))}if(_!==A.outputColorSpace||y!==A.toneMapping){_=A.outputColorSpace,y=A.toneMapping,h.defines={},se.getTransfer(_)===he&&(h.defines.SRGB_TRANSFER="");let R=N_[y];R&&(h.defines[R]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=f.texture,A.setRenderTarget(x),A.render(u,p),x=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),d.dispose(),h.dispose()}}var Qd=new Ke,tf=new Si(1,1),ef=new Br(1),nf=new Cr,sf=new xo,rf=new Or,Ld=[],Dd=[],Nd=new Float32Array(16),Ud=new Float32Array(9),Fd=new Float32Array(4);function lr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Ld[s];if(r===void 0&&(r=new Float32Array(s),Ld[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ue(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Fe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Al(i,t){let e=Dd[t];e===void 0&&(e=new Int32Array(t),Dd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function F_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function O_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;i.uniform2fv(this.addr,t),Fe(e,t)}}function B_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ue(e,t))return;i.uniform3fv(this.addr,t),Fe(e,t)}}function k_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;i.uniform4fv(this.addr,t),Fe(e,t)}}function G_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Fe(e,t)}else{if(Ue(e,n))return;Fd.set(n),i.uniformMatrix2fv(this.addr,!1,Fd),Fe(e,n)}}function z_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Fe(e,t)}else{if(Ue(e,n))return;Ud.set(n),i.uniformMatrix3fv(this.addr,!1,Ud),Fe(e,n)}}function H_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Fe(e,t)}else{if(Ue(e,n))return;Nd.set(n),i.uniformMatrix4fv(this.addr,!1,Nd),Fe(e,n)}}function V_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function W_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;i.uniform2iv(this.addr,t),Fe(e,t)}}function X_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;i.uniform3iv(this.addr,t),Fe(e,t)}}function q_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;i.uniform4iv(this.addr,t),Fe(e,t)}}function Y_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Z_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;i.uniform2uiv(this.addr,t),Fe(e,t)}}function $_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;i.uniform3uiv(this.addr,t),Fe(e,t)}}function J_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;i.uniform4uiv(this.addr,t),Fe(e,t)}}function Rl(i){return i.version===0&&(i.compareFunction=nh,i.needsUpdate=!0),i}function K_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Rl(tf):r=Qd,e.setTexture2D(t||r,s)}function j_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||sf,s)}function Q_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Rl(ef):r=rf,e.setTextureCube(t||r,s)}function tx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||nf,s)}function ex(i){switch(i){case 5126:return F_;case 35664:return O_;case 35665:return B_;case 35666:return k_;case 35674:return G_;case 35675:return z_;case 35676:return H_;case 5124:case 35670:return V_;case 35667:case 35671:return W_;case 35668:case 35672:return X_;case 35669:case 35673:return q_;case 5125:return Y_;case 36294:return Z_;case 36295:return $_;case 36296:return J_;case 35678:case 36198:case 36298:case 36306:case 35682:return K_;case 35679:case 36299:case 36307:return j_;case 35680:case 36300:case 36308:case 36293:return Q_;case 36289:case 36303:case 36311:case 36292:return tx}}function nx(i,t){i.uniform1fv(this.addr,t)}function ix(i,t){let e=lr(t,this.size,2);i.uniform2fv(this.addr,e)}function sx(i,t){let e=lr(t,this.size,3);i.uniform3fv(this.addr,e)}function rx(i,t){let e=lr(t,this.size,4);i.uniform4fv(this.addr,e)}function ax(i,t){let e=lr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function ox(i,t){let e=lr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function lx(i,t){let e=lr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function hx(i,t){i.uniform1iv(this.addr,t)}function ux(i,t){i.uniform2iv(this.addr,t)}function dx(i,t){i.uniform3iv(this.addr,t)}function px(i,t){i.uniform4iv(this.addr,t)}function mx(i,t){i.uniform1uiv(this.addr,t)}function gx(i,t){i.uniform2uiv(this.addr,t)}function _x(i,t){i.uniform3uiv(this.addr,t)}function xx(i,t){i.uniform4uiv(this.addr,t)}function yx(i,t,e){let n=this.cache,s=t.length,r=Al(e,s);Ue(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Rl(tf):a=Qd;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function vx(i,t,e){let n=this.cache,s=t.length,r=Al(e,s);Ue(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||sf,r[a])}function Mx(i,t,e){let n=this.cache,s=t.length,r=Al(e,s);Ue(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Rl(ef):a=rf;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Sx(i,t,e){let n=this.cache,s=t.length,r=Al(e,s);Ue(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||nf,r[a])}function bx(i){switch(i){case 5126:return nx;case 35664:return ix;case 35665:return sx;case 35666:return rx;case 35674:return ax;case 35675:return ox;case 35676:return lx;case 5124:case 35670:return hx;case 35667:case 35671:return ux;case 35668:case 35672:return dx;case 35669:case 35673:return px;case 5125:return mx;case 36294:return gx;case 36295:return _x;case 36296:return xx;case 35678:case 36198:case 36298:case 36306:case 35682:return yx;case 35679:case 36299:case 36307:return vx;case 35680:case 36300:case 36308:case 36293:return Mx;case 36289:case 36303:case 36311:case 36292:return Sx}}var _h=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=ex(e.type)}},xh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=bx(e.type)}},yh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},mh=/(\w+)(\])?(\[|\.)?/g;function Od(i,t){i.seq.push(t),i.map[t.id]=t}function Ex(i,t,e){let n=i.name,s=n.length;for(mh.lastIndex=0;;){let r=mh.exec(n),a=mh.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Od(e,l===void 0?new _h(o,i,t):new xh(o,i,t));break}else{let h=e.map[o];h===void 0&&(h=new yh(o),Od(e,h)),e=h}}}var ar=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);Ex(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Bd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var wx=37297,Tx=0;function Ax(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var kd=new Vt;function Rx(i){se._getMatrix(kd,se.workingColorSpace,i);let t=`mat3( ${kd.elements.map(e=>e.toFixed(4))} )`;switch(se.getTransfer(i)){case Ar:return[t,"LinearTransferOETF"];case he:return[t,"sRGBTransferOETF"];default:return zt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Gd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Ax(i.getShaderSource(t),o)}else return r}function Cx(i,t){let e=Rx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Ix={[zc]:"Linear",[Hc]:"Reinhard",[Vc]:"Cineon",[jr]:"ACESFilmic",[Xc]:"AgX",[qc]:"Neutral",[Wc]:"Custom"};function Px(i,t){let e=Ix[t];return e===void 0?(zt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var wl=new H;function Lx(){se.getLuminanceCoefficients(wl);let i=wl.x.toFixed(4),t=wl.y.toFixed(4),e=wl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Dx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ca).join(`
`)}function Nx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Ux(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function ca(i){return i!==""}function zd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Hd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Fx=/^[ \t]*#include +<([\w\d./]+)>/gm;function vh(i){return i.replace(Fx,Ox)}function Ox(i,t){let e=Kt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return vh(e)}var Bx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vd(i){return i.replace(Bx,kx)}function kx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Wd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Gx={[ds]:"SHADOWMAP_TYPE_PCF",[er]:"SHADOWMAP_TYPE_VSM"};function zx(i){return Gx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Hx={[ir]:"ENVMAP_MODE_REFRACTION"};function Vx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Hx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Wx={[Bo]:"ENVMAP_BLENDING_MULTIPLY",[ad]:"ENVMAP_BLENDING_MIX",[od]:"ENVMAP_BLENDING_ADD"};function Xx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Wx[i.combine]||"ENVMAP_BLENDING_NONE"}function qx(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=zx(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=Vx(e),h=Xx(e),u=Dx(e),p=Nx(r),_=s.createProgram(),y,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ca).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ca).join(`
`),g.length>0&&(g+=`
`)):(y=[Wd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ca).join(`
`),g=[Wd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+d:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ti?"#define TONE_MAPPING":"",e.toneMapping!==ti?Kt.tonemapping_pars_fragment:"",e.toneMapping!==ti?Px("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Kt.colorspace_pars_fragment,Cx("linearToOutputTexel",e.outputColorSpace),Lx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ca).join(`
`)),a=vh(a),a=zd(a,e),a=Hd(a,e),o=vh(o),o=zd(o,e),o=Hd(o,e),a=Vd(a),o=Vd(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",e.glslVersion===sh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===sh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let x=m+y+a,v=m+g+o,M=Bd(s,s.VERTEX_SHADER,x),A=Bd(s,s.FRAGMENT_SHADER,v);s.attachShader(_,M),s.attachShader(_,A),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function w(C){if(i.debug.checkShaderErrors){let T=s.getProgramInfoLog(_)||"",D=s.getShaderInfoLog(M)||"",P=s.getShaderInfoLog(A)||"",I=T.trim(),U=D.trim(),O=P.trim(),k=!0,W=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,M,A);else{let B=Gd(s,M,"vertex"),q=Gd(s,A,"fragment");Ht("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+I+`
`+B+`
`+q)}else I!==""?zt("WebGLProgram: Program Info Log:",I):(U===""||O==="")&&(W=!1);W&&(C.diagnostics={runnable:k,programLog:I,vertexShader:{log:U,prefix:y},fragmentShader:{log:O,prefix:g}})}s.deleteShader(M),s.deleteShader(A),f=new ar(s,_),S=Ux(s,_)}let f;this.getUniforms=function(){return f===void 0&&w(this),f};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(_,wx)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Tx++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=M,this.fragmentShader=A,this}var Yx=0,Mh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Sh(t),e.set(t,n)),n}},Sh=class{constructor(t){this.id=Yx++,this.code=t,this.usedTimes=0}};function Zx(i){return i===Yi||i===ra||i===aa}function $x(i,t,e,n,s,r){let a=new Ir,o=new Mh,c=new Set,l=[],d=new Map,h=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(f){return c.add(f),f===0?"uv":`uv${f}`}function _(f,S,R,C,T,D){let P=C.fog,I=T.geometry,U=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?C.environment:null,O=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,k=t.get(f.envMap||U,O),W=u[f.type],B=n.precision;f.precision!==null&&(B=n.getMaxPrecision(f.precision),B!==f.precision&&zt("WebGLProgram.getParameters:",f.precision,"not supported, using",B,"instead."));let q=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,Z=q!==void 0?q.length:0,st=0;I.morphAttributes.position!==void 0&&(st=1),I.morphAttributes.normal!==void 0&&(st=2),I.morphAttributes.color!==void 0&&(st=3);let ct,V,ht,ot;if(W){let Et=ni[W];ct=Et.vertexShader,V=Et.fragmentShader}else{ct=f.vertexShader,V=f.fragmentShader;let Et=o.getVertexShaderStage(f),ue=o.getFragmentShaderStage(f);o.update(f,Et,ue),ht=Et.id,ot=ue.id}let ut=i.getRenderTarget(),N=i.state.buffers.depth.getReversed(),$=T.isInstancedMesh===!0,Y=T.isBatchedMesh===!0,Q=!!f.map,ft=!!f.matcap,Ft=!!k,Rt=Ft&&k.isPMREMTexture===!0,Ot=!!f.aoMap,Gt=!!f.lightMap,jt=!!f.bumpMap&&f.wireframe===!1,Zt=!!f.normalMap,Xt=!!f.displacementMap,ee=!!f.emissiveMap,we=!!f.metalnessMap,He=!!f.roughnessMap,Ve=f.anisotropy>0,X=f.clearcoat>0,Pn=f.diffuseRoughness>0,ve=f.dispersion>0,Me=f.retroreflectivity>0,bt=f.iridescence>0,Le=f.sheen>0,kt=f.transmission>0,Wt=Ve&&!!f.anisotropyMap,L=X&&!!f.clearcoatMap,b=X&&!!f.clearcoatNormalMap,K=X&&!!f.clearcoatRoughnessMap,dt=Pn&&!!f.diffuseRoughnessMap,at=bt&&!!f.iridescenceMap,gt=bt&&!!f.iridescenceThicknessMap,Mt=Le&&!!f.sheenColorMap,nt=Le&&!!f.sheenRoughnessMap,it=!!f.specularMap,xt=!!f.specularColorMap,F=!!f.specularIntensityMap,rt=kt&&!!f.transmissionMap,et=kt&&!!f.thicknessMap,yt=!!f.gradientMap,mt=!!f.alphaMap,_t=f.alphaTest>0,Ut=!!f.alphaHash,$t=!!f.extensions,pt=ti;f.toneMapped&&(ut===null||ut.isXRRenderTarget===!0)&&(pt=i.toneMapping);let Bt=Rt?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Yt={shaderID:W,shaderType:f.type,shaderName:f.name,vertexShader:ct,fragmentShader:V,defines:f.defines,customVertexShaderID:ht,customFragmentShaderID:ot,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:B,batching:Y,batchingColor:Y&&T._colorsTexture!==null,instancing:$,instancingColor:$&&T.instanceColor!==null,instancingMorph:$&&T.morphTexture!==null,outputColorSpace:ut===null?i.outputColorSpace:ut.isXRRenderTarget===!0?ut.texture.colorSpace:se.workingColorSpace,alphaToCoverage:!!f.alphaToCoverage,map:Q,matcap:ft,envMap:Ft,envMapMode:Ft&&k.mapping,envMapPMREM:Rt,envMapMaxLod:Rt?Bt.length-1:null,envMapSize:Rt?Bt[0].width:null,aoMap:Ot,lightMap:Gt,bumpMap:jt,normalMap:Zt,displacementMap:Xt,emissiveMap:ee,normalMapObjectSpace:Zt&&f.normalMapType===hd,normalMapTangentSpace:Zt&&f.normalMapType===oa,packedNormalMap:Zt&&f.normalMapType===oa&&Zx(f.normalMap.format),metalnessMap:we,roughnessMap:He,anisotropy:Ve,anisotropyMap:Wt,clearcoat:X,clearcoatMap:L,clearcoatNormalMap:b,clearcoatRoughnessMap:K,diffuseRoughness:Pn,diffuseRoughnessMap:dt,dispersion:ve,retroreflection:Me,iridescence:bt,iridescenceMap:at,iridescenceThicknessMap:gt,sheen:Le,sheenColorMap:Mt,sheenRoughnessMap:nt,specularMap:it,specularColorMap:xt,specularIntensityMap:F,transmission:kt,transmissionMap:rt,thicknessMap:et,gradientMap:yt,opaque:f.transparent===!1&&f.blending===nr&&f.alphaToCoverage===!1,alphaMap:mt,alphaTest:_t,alphaHash:Ut,combine:f.combine,mapUv:Q&&p(f.map.channel),aoMapUv:Ot&&p(f.aoMap.channel),lightMapUv:Gt&&p(f.lightMap.channel),bumpMapUv:jt&&p(f.bumpMap.channel),normalMapUv:Zt&&p(f.normalMap.channel),displacementMapUv:Xt&&p(f.displacementMap.channel),emissiveMapUv:ee&&p(f.emissiveMap.channel),metalnessMapUv:we&&p(f.metalnessMap.channel),roughnessMapUv:He&&p(f.roughnessMap.channel),anisotropyMapUv:Wt&&p(f.anisotropyMap.channel),clearcoatMapUv:L&&p(f.clearcoatMap.channel),clearcoatNormalMapUv:b&&p(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&p(f.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:dt&&p(f.diffuseRoughnessMap.channel),iridescenceMapUv:at&&p(f.iridescenceMap.channel),iridescenceThicknessMapUv:gt&&p(f.iridescenceThicknessMap.channel),sheenColorMapUv:Mt&&p(f.sheenColorMap.channel),sheenRoughnessMapUv:nt&&p(f.sheenRoughnessMap.channel),specularMapUv:it&&p(f.specularMap.channel),specularColorMapUv:xt&&p(f.specularColorMap.channel),specularIntensityMapUv:F&&p(f.specularIntensityMap.channel),transmissionMapUv:rt&&p(f.transmissionMap.channel),thicknessMapUv:et&&p(f.thicknessMap.channel),alphaMapUv:mt&&p(f.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Zt||Ve),vertexNormals:!!I.attributes.normal,vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:T.isPoints===!0&&!!I.attributes.uv&&(Q||mt),fog:!!P,useFog:f.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||I.attributes.normal===void 0&&Zt===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:N,skinning:T.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:st,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:D.filter(Et=>Et.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:f.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:pt,decodeVideoTexture:Q&&f.map.isVideoTexture===!0&&se.getTransfer(f.map.colorSpace)===he,decodeVideoTextureEmissive:ee&&f.emissiveMap.isVideoTexture===!0&&se.getTransfer(f.emissiveMap.colorSpace)===he,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===Ne,flipSided:f.side===cn,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:$t&&f.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&f.extensions.multiDraw===!0||Y)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return Yt.vertexUv1s=c.has(1),Yt.vertexUv2s=c.has(2),Yt.vertexUv3s=c.has(3),c.clear(),Yt}function y(f){let S=[];if(f.shaderID?S.push(f.shaderID):(S.push(f.customVertexShaderID),S.push(f.customFragmentShaderID)),f.defines!==void 0)for(let R in f.defines)S.push(R),S.push(f.defines[R]);return f.isRawShaderMaterial===!1&&(g(S,f),m(S,f),S.push(i.outputColorSpace)),S.push(f.customProgramCacheKey),S.join()}function g(f,S){f.push(S.precision),f.push(S.outputColorSpace),f.push(S.envMapMode),f.push(S.envMapPMREM),f.push(S.envMapMaxLod),f.push(S.envMapSize),f.push(S.mapUv),f.push(S.alphaMapUv),f.push(S.lightMapUv),f.push(S.aoMapUv),f.push(S.bumpMapUv),f.push(S.normalMapUv),f.push(S.displacementMapUv),f.push(S.emissiveMapUv),f.push(S.metalnessMapUv),f.push(S.roughnessMapUv),f.push(S.anisotropyMapUv),f.push(S.clearcoatMapUv),f.push(S.clearcoatNormalMapUv),f.push(S.clearcoatRoughnessMapUv),f.push(S.diffuseRoughnessMapUv),f.push(S.iridescenceMapUv),f.push(S.iridescenceThicknessMapUv),f.push(S.sheenColorMapUv),f.push(S.sheenRoughnessMapUv),f.push(S.specularMapUv),f.push(S.specularColorMapUv),f.push(S.specularIntensityMapUv),f.push(S.transmissionMapUv),f.push(S.thicknessMapUv),f.push(S.combine),f.push(S.fogExp2),f.push(S.sizeAttenuation),f.push(S.morphTargetsCount),f.push(S.numSunLights),f.push(S.numDirLights),f.push(S.numPointLights),f.push(S.numSpotLights),f.push(S.numSpotLightMaps),f.push(S.numHemiLights),f.push(S.numRectAreaLights),f.push(S.numSunLightShadows),f.push(S.numDirLightShadows),f.push(S.numPointLightShadows),f.push(S.numSpotLightShadows),f.push(S.numSpotLightShadowsWithMaps),f.push(S.numLightProbes),f.push(S.numLightProbeGrids),f.push(S.shadowMapType),f.push(S.toneMapping),f.push(S.numClippingPlanes),f.push(S.numClipIntersection),f.push(S.depthPacking)}function m(f,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),f.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),f.push(a.mask)}function x(f){let S=u[f.type],R;if(S){let C=ni[S];R=wd.clone(C.uniforms)}else R=f.uniforms;return R}function v(f,S){let R=d.get(S);return R!==void 0?++R.usedTimes:(R=new qx(i,S,f,s),l.push(R),d.set(S,R)),R}function M(f){if(--f.usedTimes===0){let S=l.indexOf(f);l[S]=l[l.length-1],l.pop(),d.delete(f.cacheKey),f.destroy()}}function A(f){o.remove(f)}function w(){o.dispose()}return{getParameters:_,getProgramCacheKey:y,getUniforms:x,acquireProgram:v,releaseProgram:M,releaseShaderCache:A,programs:l,dispose:w}}function Jx(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Kx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Xd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function qd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,_,y,g,m){let x=i[t];return x===void 0?(x={id:u.id,object:u,geometry:p,material:_,materialVariant:a(u),groupOrder:y,renderOrder:u.renderOrder,z:g,group:m},i[t]=x):(x.id=u.id,x.object=u,x.geometry=p,x.material=_,x.materialVariant=a(u),x.groupOrder=y,x.renderOrder=u.renderOrder,x.z=g,x.group=m),t++,x}function c(u,p,_,y,g,m,x){x.reversedDepth===!0&&(g=-g);let v=o(u,p,_,y,g,m);_.transmission>0?n.push(v):_.transparent===!0?s.push(v):e.push(v)}function l(u,p,_,y,g,m){let x=o(u,p,_,y,g,m);_.transmission>0?n.unshift(x):_.transparent===!0?s.unshift(x):e.unshift(x)}function d(u,p){e.length>1&&e.sort(u||Kx),n.length>1&&n.sort(p||Xd),s.length>1&&s.sort(p||Xd)}function h(){for(let u=t,p=i.length;u<p;u++){let _=i[u];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:h,sort:d}}function jx(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new qd,i.set(n,[a])):s>=r.length?(a=new qd,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Qx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new H,color:new Lt};break;case"SpotLight":e={position:new H,direction:new H,color:new Lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new Lt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new Lt,groundColor:new Lt};break;case"RectAreaLight":e={color:new Lt,position:new H,halfWidth:new H,halfHeight:new H};break}return i[t.id]=e,e}}}function ty(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var ey=0;function ny(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function iy(i){let t=new Qx,e=ty(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new H);let s=new H,r=new re,a=new re;function o(l){let d=0,h=0,u=0;for(let D=0;D<9;D++)n.probe[D].set(0,0,0);let p=0,_=0,y=0,g=0,m=0,x=0,v=0,M=0,A=0,w=0,f=0,S=0,R=0,C=0;l.sort(ny);for(let D=0,P=l.length;D<P;D++){let I=l[D],U=I.color,O=I.intensity,k=I.distance,W=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Yi?W=I.shadow.map.texture:W=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)d+=U.r*O,h+=U.g*O,u+=U.b*O;else if(I.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(I.sh.coefficients[B],O);C++}else if(I.isSunLight){let B=t.get(I);if(B.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let q=I.shadow,Z=e.get(I);Z.shadowIntensity=q.intensity,Z.shadowBias=q.bias,Z.shadowNormalBias=q.normalBias,Z.shadowRadius=q.radius,Z.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),n.sunShadow[_]=Z,n.sunShadowMap[_]=W;let st=q.getViewportCount();for(let ct=0;ct<st;ct++)n.sunShadowMatrix[y+ct]=q.getMatrix(ct),n.sunShadowCascade[y+ct]=q._cascadeData[ct];y+=st,_++}n.sun[p]=B,p++}else if(I.isDirectionalLight){let B=t.get(I);if(B.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let q=I.shadow,Z=e.get(I);Z.shadowIntensity=q.intensity,Z.shadowBias=q.bias,Z.shadowNormalBias=q.normalBias,Z.shadowRadius=q.radius,Z.shadowMapSize=q.mapSize,n.directionalShadow[g]=Z,n.directionalShadowMap[g]=W,n.directionalShadowMatrix[g]=I.shadow.matrix,A++}n.directional[g]=B,g++}else if(I.isSpotLight){let B=t.get(I);B.position.setFromMatrixPosition(I.matrixWorld),B.color.copy(U).multiplyScalar(O),B.distance=k,B.coneCos=Math.cos(I.angle),B.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),B.decay=I.decay,n.spot[x]=B;let q=I.shadow;if(I.map&&(n.spotLightMap[S]=I.map,S++,q.updateMatrices(I),I.castShadow&&R++),n.spotLightMatrix[x]=q.matrix,I.castShadow){let Z=e.get(I);Z.shadowIntensity=q.intensity,Z.shadowBias=q.bias,Z.shadowNormalBias=q.normalBias,Z.shadowRadius=q.radius,Z.shadowMapSize=q.mapSize,n.spotShadow[x]=Z,n.spotShadowMap[x]=W,f++}x++}else if(I.isRectAreaLight){let B=t.get(I);B.color.copy(U).multiplyScalar(O),B.halfWidth.set(I.width*.5,0,0),B.halfHeight.set(0,I.height*.5,0),n.rectArea[v]=B,v++}else if(I.isPointLight){let B=t.get(I);if(B.color.copy(I.color).multiplyScalar(I.intensity),B.distance=I.distance,B.decay=I.decay,I.castShadow){let q=I.shadow,Z=e.get(I);Z.shadowIntensity=q.intensity,Z.shadowBias=q.bias,Z.shadowNormalBias=q.normalBias,Z.shadowRadius=q.radius,Z.shadowMapSize=q.mapSize,Z.shadowCameraNear=q.camera.near,Z.shadowCameraFar=q.camera.far,n.pointShadow[m]=Z,n.pointShadowMap[m]=W,n.pointShadowMatrix[m]=I.shadow.matrix,w++}n.point[m]=B,m++}else if(I.isHemisphereLight){let B=t.get(I);B.skyColor.copy(I.color).multiplyScalar(O),B.groundColor.copy(I.groundColor).multiplyScalar(O),n.hemi[M]=B,M++}}v>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=wt.LTC_FLOAT_1,n.rectAreaLTC2=wt.LTC_FLOAT_2):(n.rectAreaLTC1=wt.LTC_HALF_1,n.rectAreaLTC2=wt.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=h,n.ambient[2]=u;let T=n.hash;(T.sunLength!==p||T.directionalLength!==g||T.pointLength!==m||T.spotLength!==x||T.rectAreaLength!==v||T.hemiLength!==M||T.numSunShadows!==_||T.numDirectionalShadows!==A||T.numPointShadows!==w||T.numSpotShadows!==f||T.numSpotMaps!==S||T.numLightProbes!==C)&&(n.sun.length=p,n.directional.length=g,n.spot.length=x,n.rectArea.length=v,n.point.length=m,n.hemi.length=M,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=f,n.spotShadowMap.length=f,n.spotLightMatrix.length=f+S-R,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=C,T.sunLength=p,T.directionalLength=g,T.pointLength=m,T.spotLength=x,T.rectAreaLength=v,T.hemiLength=M,T.numSunShadows=_,T.numDirectionalShadows=A,T.numPointShadows=w,T.numSpotShadows=f,T.numSpotMaps=S,T.numLightProbes=C,n.version=ey++)}function c(l,d){let h=0,u=0,p=0,_=0,y=0,g=0,m=d.matrixWorldInverse;for(let x=0,v=l.length;x<v;x++){let M=l[x];if(M.isSunLight){let A=n.sun[h];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(m),h++}else if(M.isDirectionalLight){let A=n.directional[u];A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),u++}else if(M.isSpotLight){let A=n.spot[_];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),_++}else if(M.isRectAreaLight){let A=n.rectArea[y];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),A.halfWidth.set(M.width*.5,0,0),A.halfHeight.set(0,M.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),y++}else if(M.isPointLight){let A=n.point[p];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(m),p++}else if(M.isHemisphereLight){let A=n.hemi[g];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(m),g++}}}return{setup:o,setupView:c,state:n}}function Yd(i){let t=new iy(i),e=[],n=[],s=[];function r(h){d.camera=h,e.length=0,n.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):e.push(h)}function o(h){n.push(h)}function c(){t.setup(e),s.sort((h,u)=>h.priority-u.priority||h.id-u.id)}function l(h){t.setupView(e,h)}let d={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function sy(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Yd(i),t.set(s,[o])):r>=a.length?(o=new Yd(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var ry=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ay=`uniform sampler2D shadow_pass;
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
}`,oy=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],ly=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],Zd=new re,la=new H,gh=new H;function cy(i,t,e){let n=new zi,s=new Jt,r=new Jt,a=new Se,o=new Ks,c=new Eo,l={},d=e.maxTextureSize,h={[Xi]:cn,[cn]:Xi,[Ne]:Ne},u=new je({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Jt},radius:{value:4}},vertexShader:ry,fragmentShader:ay}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let _=new Te;_.setAttribute("position",new me(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ae(_,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ds;let m=this.type;this.render=function(w,f,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===Vu&&(zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ds);let R=i.getRenderTarget(),C=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),D=i.state;D.setBlending(fs),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let P=m!==this.type;P&&f.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(U=>U.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,U=w.length;I<U;I++){let O=w[I],k=O.shadow;if(k===void 0){zt("WebGLShadowMap:",O,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let W=k.getFrameExtents();s.multiply(W),r.copy(k.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/W.x),s.x=r.x*W.x,k.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/W.y),s.y=r.y*W.y,k.mapSize.y=r.y));let B=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=B,k.map===null||P===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===er){if(O.isPointLight){zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new vn(s.x,s.y,{format:Yi,type:Yn,minFilter:an,magFilter:an,generateMipmaps:!1}),k.map.texture.name=O.name+".shadowMap",k.map.depthTexture=new Si(s.x,s.y,Bn),k.map.depthTexture.name=O.name+".shadowMapDepth",k.map.depthTexture.format=yi,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Ie,k.map.depthTexture.magFilter=Ie}else O.isPointLight?(k.map=new ha(s.x),k.map.depthTexture=new Br(s.x,qn)):(k.map=new vn(s.x,s.y),k.map.depthTexture=new Si(s.x,s.y,qn)),k.map.depthTexture.name=O.name+".shadowMap",k.map.depthTexture.format=yi,this.type===ds?(k.map.depthTexture.compareFunction=B?eh:th,k.map.depthTexture.minFilter=an,k.map.depthTexture.magFilter=an):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Ie,k.map.depthTexture.magFilter=Ie);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let q=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();O.isPointLight!==!0&&k.updateMatrices(O,S);let Z=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:S.layers;for(let st=0;st<q;st++){let ct=k.getCamera(st);if(O.isPointLight){let V=k.camera,ht=k.matrix,ot=O.distance||V.far;ot!==V.far&&(V.far=ot,V.updateProjectionMatrix()),la.setFromMatrixPosition(O.matrixWorld),V.position.copy(la),gh.copy(V.position),gh.add(oy[st]),V.up.copy(ly[st]),V.lookAt(gh),V.updateMatrixWorld(),ht.makeTranslation(-la.x,-la.y,-la.z),Zd.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Zd,V.coordinateSystem,V.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,st),i.clear();else{st===0&&(i.setRenderTarget(k.map),i.clear());let V=k.getViewport(st);a.set(r.x*V.x,r.y*V.y,r.x*V.z,r.y*V.w),D.viewport(a)}n=k.getFrustum(st),M(f,S,ct,O,Z,this.type)}k.isPointLightShadow!==!0&&this.type===er&&x(k,S),k.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(R,C,T)};function x(w,f){let S=t.update(y);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null?w.mapPass=new vn(s.x,s.y,{format:Yi,type:Yn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(f,null,S,u,y,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value.set(w.map.width,w.map.height),p.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(f,null,S,p,y,null)}function v(w,f,S,R){let C=null,T=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(T!==void 0)C=T;else if(C=S.isPointLight===!0?c:o,i.localClippingEnabled&&f.clipShadows===!0&&Array.isArray(f.clippingPlanes)&&f.clippingPlanes.length!==0||f.displacementMap&&f.displacementScale!==0||f.alphaMap&&f.alphaTest>0||f.map&&f.alphaTest>0||f.alphaToCoverage===!0){let D=C.uuid,P=f.uuid,I=l[D];I===void 0&&(I={},l[D]=I);let U=I[P];U===void 0&&(U=C.clone(),I[P]=U,f.addEventListener("dispose",A)),C=U}if(C.visible=f.visible,C.wireframe=f.wireframe,R===er?C.side=f.shadowSide!==null?f.shadowSide:f.side:C.side=f.shadowSide!==null?f.shadowSide:h[f.side],C.alphaMap=f.alphaMap,C.alphaTest=f.alphaToCoverage===!0?.5:f.alphaTest,C.map=f.map,C.clipShadows=f.clipShadows,C.clippingPlanes=f.clippingPlanes,C.clipIntersection=f.clipIntersection,C.displacementMap=f.displacementMap,C.displacementScale=f.displacementScale,C.displacementBias=f.displacementBias,C.wireframeLinewidth=f.wireframeLinewidth,C.linewidth=f.linewidth,S.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let D=i.properties.get(C);D.light=S}return C}function M(w,f,S,R,C,T){if(w.visible===!1)return;if(w.layers.test(C)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&T===er)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);let I=t.update(w),U=w.material;if(Array.isArray(U)){let O=I.groups;for(let k=0,W=O.length;k<W;k++){let B=O[k],q=U[B.materialIndex];if(q&&q.visible){let Z=v(w,q,R,T);w.onBeforeShadow(i,w,f,S,I,Z,B),i.renderBufferDirect(S,null,I,Z,w,B),w.onAfterShadow(i,w,f,S,I,Z,B)}}}else if(U.visible){let O=v(w,U,R,T);w.onBeforeShadow(i,w,f,S,I,O,null),i.renderBufferDirect(S,null,I,O,w,null),w.onAfterShadow(i,w,f,S,I,O,null)}}let P=w.children;for(let I=0,U=P.length;I<U;I++)M(P[I],f,S,R,C,T)}function A(w){w.target.removeEventListener("dispose",A);for(let S in l){let R=l[S],C=w.target.uuid;C in R&&(R[C].dispose(),delete R[C])}}}function hy(i,t){function e(){let F=!1,rt=new Se,et=null,yt=new Se(0,0,0,0);return{setMask:function(mt){et!==mt&&!F&&(i.colorMask(mt,mt,mt,mt),et=mt)},setLocked:function(mt){F=mt},setClear:function(mt,_t,Ut,$t,pt){pt===!0&&(mt*=$t,_t*=$t,Ut*=$t),rt.set(mt,_t,Ut,$t),yt.equals(rt)===!1&&(i.clearColor(mt,_t,Ut,$t),yt.copy(rt))},reset:function(){F=!1,et=null,yt.set(-1,0,0,0)}}}function n(){let F=!1,rt=!1,et=null,yt=null,mt=null;return{setReversed:function(_t){if(rt!==_t){let Ut=t.get("EXT_clip_control");_t?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT),rt=_t;let $t=mt;mt=null,this.setClear($t)}},getReversed:function(){return rt},setTest:function(_t){_t?N(i.DEPTH_TEST):$(i.DEPTH_TEST)},setMask:function(_t){et!==_t&&!F&&(i.depthMask(_t),et=_t)},setFunc:function(_t){if(rt&&(_t=vd[_t]),yt!==_t){switch(_t){case ro:i.depthFunc(i.NEVER);break;case ao:i.depthFunc(i.ALWAYS);break;case oo:i.depthFunc(i.LESS);break;case Xs:i.depthFunc(i.LEQUAL);break;case lo:i.depthFunc(i.EQUAL);break;case co:i.depthFunc(i.GEQUAL);break;case ho:i.depthFunc(i.GREATER);break;case uo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}yt=_t}},setLocked:function(_t){F=_t},setClear:function(_t){mt!==_t&&(mt=_t,rt&&(_t=1-_t),i.clearDepth(_t))},reset:function(){F=!1,et=null,yt=null,mt=null,rt=!1}}}function s(){let F=!1,rt=null,et=null,yt=null,mt=null,_t=null,Ut=null,$t=null,pt=null;return{setTest:function(Bt){F||(Bt?N(i.STENCIL_TEST):$(i.STENCIL_TEST))},setMask:function(Bt){rt!==Bt&&!F&&(i.stencilMask(Bt),rt=Bt)},setFunc:function(Bt,Yt,Et){(et!==Bt||yt!==Yt||mt!==Et)&&(i.stencilFunc(Bt,Yt,Et),et=Bt,yt=Yt,mt=Et)},setOp:function(Bt,Yt,Et){(_t!==Bt||Ut!==Yt||$t!==Et)&&(i.stencilOp(Bt,Yt,Et),_t=Bt,Ut=Yt,$t=Et)},setLocked:function(Bt){F=Bt},setClear:function(Bt){pt!==Bt&&(i.clearStencil(Bt),pt=Bt)},reset:function(){F=!1,rt=null,et=null,yt=null,mt=null,_t=null,Ut=null,$t=null,pt=null}}}let r=new e,a=new n,o=new s,c={},l=new WeakMap,d={},h={},u={},p=new WeakMap,_=[],y=null,g=!1,m=null,x=null,v=null,M=null,A=null,w=null,f=null,S=new Lt(0,0,0),R=0,C=!1,T=null,D=null,P=null,I=null,U=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,W=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(B)[1]),k=W>=1):B.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),k=W>=2);let q=null,Z={},st=i.getParameter(i.SCISSOR_BOX),ct=i.getParameter(i.VIEWPORT),V=new Se().fromArray(st),ht=new Se().fromArray(ct);function ot(F,rt,et,yt){let mt=new Uint8Array(4),_t=i.createTexture();i.bindTexture(F,_t),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ut=0;Ut<et;Ut++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(rt,0,i.RGBA,1,1,yt,0,i.RGBA,i.UNSIGNED_BYTE,mt):i.texImage2D(rt+Ut,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,mt);return _t}let ut={};ut[i.TEXTURE_2D]=ot(i.TEXTURE_2D,i.TEXTURE_2D,1),ut[i.TEXTURE_CUBE_MAP]=ot(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ut[i.TEXTURE_2D_ARRAY]=ot(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ut[i.TEXTURE_3D]=ot(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),N(i.DEPTH_TEST),a.setFunc(Xs),jt(!1),Zt(Oc),N(i.CULL_FACE),Ot(fs);function N(F){d[F]!==!0&&(i.enable(F),d[F]=!0)}function $(F){d[F]!==!1&&(i.disable(F),d[F]=!1)}function Y(F,rt){return u[F]!==rt?(i.bindFramebuffer(F,rt),u[F]=rt,F===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=rt),F===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=rt),!0):!1}function Q(F,rt){let et=_,yt=!1;if(F){et=p.get(rt),et===void 0&&(et=[],p.set(rt,et));let mt=F.textures;if(et.length!==mt.length||et[0]!==i.COLOR_ATTACHMENT0){for(let _t=0,Ut=mt.length;_t<Ut;_t++)et[_t]=i.COLOR_ATTACHMENT0+_t;et.length=mt.length,yt=!0}}else et[0]!==i.BACK&&(et[0]=i.BACK,yt=!0);yt&&i.drawBuffers(et)}function ft(F){return y!==F?(i.useProgram(F),y=F,!0):!1}let Ft={[ps]:i.FUNC_ADD,[Wu]:i.FUNC_SUBTRACT,[Xu]:i.FUNC_REVERSE_SUBTRACT};Ft[qu]=i.MIN,Ft[Yu]=i.MAX;let Rt={[Zu]:i.ZERO,[On]:i.ONE,[$u]:i.SRC_COLOR,[Gc]:i.SRC_ALPHA,[ed]:i.SRC_ALPHA_SATURATE,[Qu]:i.DST_COLOR,[Ku]:i.DST_ALPHA,[Ju]:i.ONE_MINUS_SRC_COLOR,[Kr]:i.ONE_MINUS_SRC_ALPHA,[td]:i.ONE_MINUS_DST_COLOR,[ju]:i.ONE_MINUS_DST_ALPHA,[nd]:i.CONSTANT_COLOR,[id]:i.ONE_MINUS_CONSTANT_COLOR,[sd]:i.CONSTANT_ALPHA,[rd]:i.ONE_MINUS_CONSTANT_ALPHA};function Ot(F,rt,et,yt,mt,_t,Ut,$t,pt,Bt){if(F===fs){g===!0&&($(i.BLEND),g=!1);return}if(g===!1&&(N(i.BLEND),g=!0),F!==Ei){if(F!==m||Bt!==C){if((x!==ps||A!==ps)&&(i.blendEquation(i.FUNC_ADD),x=ps,A=ps),Bt)switch(F){case nr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Jr:i.blendFunc(i.ONE,i.ONE);break;case Bc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case kc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ht("WebGLState: Invalid blending: ",F);break}else switch(F){case nr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Jr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Bc:Ht("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case kc:Ht("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ht("WebGLState: Invalid blending: ",F);break}v=null,M=null,w=null,f=null,S.set(0,0,0),R=0,m=F,C=Bt}return}mt=mt||rt,_t=_t||et,Ut=Ut||yt,(rt!==x||mt!==A)&&(i.blendEquationSeparate(Ft[rt],Ft[mt]),x=rt,A=mt),(et!==v||yt!==M||_t!==w||Ut!==f)&&(i.blendFuncSeparate(Rt[et],Rt[yt],Rt[_t],Rt[Ut]),v=et,M=yt,w=_t,f=Ut),($t.equals(S)===!1||pt!==R)&&(i.blendColor($t.r,$t.g,$t.b,pt),S.copy($t),R=pt),m=F,C=!1}function Gt(F,rt){F.side===Ne?$(i.CULL_FACE):N(i.CULL_FACE);let et=F.side===cn;rt&&(et=!et),jt(et),F.blending===nr&&F.transparent===!1?Ot(fs):Ot(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let yt=F.stencilWrite;o.setTest(yt),yt&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),ee(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?N(i.SAMPLE_ALPHA_TO_COVERAGE):$(i.SAMPLE_ALPHA_TO_COVERAGE)}function jt(F){T!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),T=F)}function Zt(F){F!==zu?(N(i.CULL_FACE),F!==D&&(F===Oc?i.cullFace(i.BACK):F===Hu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):$(i.CULL_FACE),D=F}function Xt(F){F!==P&&(k&&i.lineWidth(F),P=F)}function ee(F,rt,et){F?(N(i.POLYGON_OFFSET_FILL),(I!==rt||U!==et)&&(I=rt,U=et,a.getReversed()&&(rt=-rt,et=-et),i.polygonOffset(rt,et))):$(i.POLYGON_OFFSET_FILL)}function we(F){F?N(i.SCISSOR_TEST):$(i.SCISSOR_TEST)}function He(F){F===void 0&&(F=i.TEXTURE0+O-1),q!==F&&(i.activeTexture(F),q=F)}function Ve(F,rt,et){et===void 0&&(q===null?et=i.TEXTURE0+O-1:et=q);let yt=Z[et];yt===void 0&&(yt={type:void 0,texture:void 0},Z[et]=yt),(yt.type!==F||yt.texture!==rt)&&(q!==et&&(i.activeTexture(et),q=et),i.bindTexture(F,rt||ut[F]),yt.type=F,yt.texture=rt)}function X(){let F=Z[q];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Pn(){try{i.compressedTexImage2D(...arguments)}catch(F){Ht("WebGLState:",F)}}function ve(){try{i.compressedTexImage3D(...arguments)}catch(F){Ht("WebGLState:",F)}}function Me(){try{i.texSubImage2D(...arguments)}catch(F){Ht("WebGLState:",F)}}function bt(){try{i.texSubImage3D(...arguments)}catch(F){Ht("WebGLState:",F)}}function Le(){try{i.compressedTexSubImage2D(...arguments)}catch(F){Ht("WebGLState:",F)}}function kt(){try{i.compressedTexSubImage3D(...arguments)}catch(F){Ht("WebGLState:",F)}}function Wt(){try{i.texStorage2D(...arguments)}catch(F){Ht("WebGLState:",F)}}function L(){try{i.texStorage3D(...arguments)}catch(F){Ht("WebGLState:",F)}}function b(){try{i.texImage2D(...arguments)}catch(F){Ht("WebGLState:",F)}}function K(){try{i.texImage3D(...arguments)}catch(F){Ht("WebGLState:",F)}}function dt(F){return h[F]!==void 0?h[F]:i.getParameter(F)}function at(F,rt){h[F]!==rt&&(i.pixelStorei(F,rt),h[F]=rt)}function gt(F){V.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),V.copy(F))}function Mt(F){ht.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),ht.copy(F))}function nt(F,rt){let et=l.get(rt);et===void 0&&(et=new WeakMap,l.set(rt,et));let yt=et.get(F);yt===void 0&&(yt=i.getUniformBlockIndex(rt,F.name),i.uniformBlockBinding(rt,yt,yt),et.set(F,yt))}function it(F,rt,et){let mt=l.get(rt).get(F);c[mt]!==et&&(i.bindBufferBase(i.UNIFORM_BUFFER,mt,et),c[mt]=et)}function xt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),d={},h={},q=null,Z={},u={},c={},p=new WeakMap,_=[],y=null,g=!1,m=null,x=null,v=null,M=null,A=null,w=null,f=null,S=new Lt(0,0,0),R=0,C=!1,T=null,D=null,P=null,I=null,U=null,V.set(0,0,i.canvas.width,i.canvas.height),ht.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:N,disable:$,bindFramebuffer:Y,drawBuffers:Q,useProgram:ft,setBlending:Ot,setMaterial:Gt,setFlipSided:jt,setCullFace:Zt,setLineWidth:Xt,setPolygonOffset:ee,setScissorTest:we,activeTexture:He,bindTexture:Ve,unbindTexture:X,compressedTexImage2D:Pn,compressedTexImage3D:ve,texImage2D:b,texImage3D:K,pixelStorei:at,getParameter:dt,updateUBOMapping:nt,uniformBlockBinding:it,texStorage2D:Wt,texStorage3D:L,texSubImage2D:Me,texSubImage3D:bt,compressedTexSubImage2D:Le,compressedTexSubImage3D:kt,scissor:gt,viewport:Mt,reset:xt}}function uy(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Jt,d=new WeakMap,h=new Set,u,p=new WeakMap,_=new Set,y=new FinalizationRegistry(L=>_.delete(L)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(L,b){return g?new OffscreenCanvas(L,b):Ys("canvas")}function x(L,b,K){let dt=1,at=Wt(L);if((at.width>K||at.height>K)&&(dt=K/Math.max(at.width,at.height)),dt<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let gt=Math.floor(dt*at.width),Mt=Math.floor(dt*at.height);u===void 0&&(u=m(gt,Mt));let nt=b?m(gt,Mt):u;return nt.width=gt,nt.height=Mt,nt.getContext("2d").drawImage(L,0,0,gt,Mt),zt("WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+gt+"x"+Mt+")."),nt}else return"data"in L&&zt("WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),L;return L}function v(L){return L.generateMipmaps}function M(L){i.generateMipmap(L)}function A(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(L,b,K,dt,at,gt=!1){if(L!==null){if(i[L]!==void 0)return i[L];zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Mt;dt&&(Mt=t.get("EXT_texture_norm16"),Mt||zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let nt=b;if(b===i.RED&&(K===i.FLOAT&&(nt=i.R32F),K===i.HALF_FLOAT&&(nt=i.R16F),K===i.UNSIGNED_BYTE&&(nt=i.R8),K===i.UNSIGNED_SHORT&&Mt&&(nt=Mt.R16_EXT),K===i.SHORT&&Mt&&(nt=Mt.R16_SNORM_EXT)),b===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(nt=i.R8UI),K===i.UNSIGNED_SHORT&&(nt=i.R16UI),K===i.UNSIGNED_INT&&(nt=i.R32UI),K===i.BYTE&&(nt=i.R8I),K===i.SHORT&&(nt=i.R16I),K===i.INT&&(nt=i.R32I)),b===i.RG&&(K===i.FLOAT&&(nt=i.RG32F),K===i.HALF_FLOAT&&(nt=i.RG16F),K===i.UNSIGNED_BYTE&&(nt=i.RG8),K===i.UNSIGNED_SHORT&&Mt&&(nt=Mt.RG16_EXT),K===i.SHORT&&Mt&&(nt=Mt.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(nt=i.RG8UI),K===i.UNSIGNED_SHORT&&(nt=i.RG16UI),K===i.UNSIGNED_INT&&(nt=i.RG32UI),K===i.BYTE&&(nt=i.RG8I),K===i.SHORT&&(nt=i.RG16I),K===i.INT&&(nt=i.RG32I)),b===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(nt=i.RGB8UI),K===i.UNSIGNED_SHORT&&(nt=i.RGB16UI),K===i.UNSIGNED_INT&&(nt=i.RGB32UI),K===i.BYTE&&(nt=i.RGB8I),K===i.SHORT&&(nt=i.RGB16I),K===i.INT&&(nt=i.RGB32I)),b===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(nt=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(nt=i.RGBA16UI),K===i.UNSIGNED_INT&&(nt=i.RGBA32UI),K===i.BYTE&&(nt=i.RGBA8I),K===i.SHORT&&(nt=i.RGBA16I),K===i.INT&&(nt=i.RGBA32I)),b===i.RGB&&(K===i.UNSIGNED_SHORT&&Mt&&(nt=Mt.RGB16_EXT),K===i.SHORT&&Mt&&(nt=Mt.RGB16_SNORM_EXT),K===i.UNSIGNED_INT_5_9_9_9_REV&&(nt=i.RGB9_E5),K===i.UNSIGNED_INT_10F_11F_11F_REV&&(nt=i.R11F_G11F_B10F)),b===i.RGBA){let it=gt?Ar:se.getTransfer(at);K===i.FLOAT&&(nt=i.RGBA32F),K===i.HALF_FLOAT&&(nt=i.RGBA16F),K===i.UNSIGNED_BYTE&&(nt=it===he?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT&&Mt&&(nt=Mt.RGBA16_EXT),K===i.SHORT&&Mt&&(nt=Mt.RGBA16_SNORM_EXT),K===i.UNSIGNED_SHORT_4_4_4_4&&(nt=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(nt=i.RGB5_A1)}return(nt===i.R16F||nt===i.R32F||nt===i.RG16F||nt===i.RG32F||nt===i.RGBA16F||nt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function f(L,b){let K;return L?b===null||b===qn||b===gs?K=i.DEPTH24_STENCIL8:b===Bn?K=i.DEPTH32F_STENCIL8:b===qi&&(K=i.DEPTH24_STENCIL8,zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===qn||b===gs?K=i.DEPTH_COMPONENT24:b===Bn?K=i.DEPTH_COMPONENT32F:b===qi&&(K=i.DEPTH_COMPONENT16),K}function S(L,b){return v(L)===!0||L.isFramebufferTexture&&L.minFilter!==Ie&&L.minFilter!==an?Math.log2(Math.max(b.width,b.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?b.mipmaps.length:1}function R(L){let b=new WeakRef(L);n.get(L).__ref=b,_.add(b),y.register(L,b,b)}function C(L){let b=n.get(L).__ref;b!==void 0&&(_.delete(b),y.unregister(b))}function T(L){P(L.target)}function D(L){I(L.target)}function P(L){L.removeEventListener("dispose",T),C(L),O(L),L.isVideoTexture&&d.delete(L),L.isHTMLTexture&&h.delete(L)}function I(L){L.removeEventListener("dispose",D),C(L),W(L)}function U(){for(let L of _){let b=L.deref();b!==void 0&&(b.isRenderTarget===!0?I(b):P(b))}_.clear(),h.clear()}function O(L){let b=n.get(L);if(b.__webglInit===void 0)return;let K=L.source,dt=p.get(K);if(dt){let at=dt[b.__cacheKey];at.usedTimes--,at.usedTimes===0&&k(L),Object.keys(dt).length===0&&p.delete(K)}n.remove(L)}function k(L){let b=n.get(L);i.deleteTexture(b.__webglTexture);let K=L.source,dt=p.get(K);delete dt[b.__cacheKey],a.memory.textures--}function W(L){let b=n.get(L);b.__depthDisposeCallback&&b.__depthDisposeCallback();let K=L.depthTexture;if(K&&K.renderTarget===L&&P(K),L.isWebGLCubeRenderTarget)for(let at=0;at<6;at++){if(Array.isArray(b.__webglFramebuffer[at]))for(let gt=0;gt<b.__webglFramebuffer[at].length;gt++)i.deleteFramebuffer(b.__webglFramebuffer[at][gt]);else i.deleteFramebuffer(b.__webglFramebuffer[at]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[at])}else{if(Array.isArray(b.__webglFramebuffer))for(let at=0;at<b.__webglFramebuffer.length;at++)i.deleteFramebuffer(b.__webglFramebuffer[at]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let at=0;at<b.__webglColorRenderbuffer.length;at++)b.__webglColorRenderbuffer[at]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[at]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let dt=L.textures;for(let at=0,gt=dt.length;at<gt;at++){let Mt=n.get(dt[at]);Mt.__webglTexture&&(i.deleteTexture(Mt.__webglTexture),a.memory.textures--),n.remove(dt[at])}n.remove(L)}let B=0;function q(){B=0}function Z(){return B}function st(L){B=L}function ct(){let L=B;return L>=s.maxTextures&&zt("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),B+=1,L}function V(L){let b=[];return b.push(L.wrapS),b.push(L.wrapT),b.push(L.wrapR||0),b.push(L.magFilter),b.push(L.minFilter),b.push(L.anisotropy),b.push(L.internalFormat),b.push(L.format),b.push(L.type),b.push(L.generateMipmaps),b.push(L.mipmapsAutoUpdate),b.push(L.premultiplyAlpha),b.push(L.flipY),b.push(L.unpackAlignment),b.push(L.colorSpace),b.join()}function ht(L,b){let K=n.get(L);if(L.isVideoTexture&&Le(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&K.__version!==L.version){let dt=L.image;if(dt===null)zt("WebGLRenderer: Texture marked for update but no image data found.");else if(dt.complete===!1)zt("WebGLRenderer: Texture marked for update but image is incomplete");else{Gt(K,L,b);return}}else L.isExternalTexture&&(K.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+b)}function ot(L,b){let K=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&K.__version!==L.version){Gt(K,L,b);return}else L.isExternalTexture&&(K.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+b)}function ut(L,b){let K=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&K.__version!==L.version){Gt(K,L,b);return}e.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+b)}function N(L,b){let K=n.get(L);if(L.version>0&&K.__version!==L.version){jt(K,L,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+b)}let $={[dn]:i.REPEAT,[Kn]:i.CLAMP_TO_EDGE,[fo]:i.MIRRORED_REPEAT},Y={[Ie]:i.NEAREST,[ld]:i.NEAREST_MIPMAP_NEAREST,[Qr]:i.NEAREST_MIPMAP_LINEAR,[an]:i.LINEAR,[Go]:i.LINEAR_MIPMAP_NEAREST,[wi]:i.LINEAR_MIPMAP_LINEAR},Q={[dd]:i.NEVER,[nh]:i.ALWAYS,[fd]:i.LESS,[th]:i.LEQUAL,[pd]:i.EQUAL,[eh]:i.GEQUAL,[md]:i.GREATER,[gd]:i.NOTEQUAL};function ft(L,b){if(b.type===Bn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===an||b.magFilter===Go||b.magFilter===Qr||b.magFilter===wi||b.minFilter===an||b.minFilter===Go||b.minFilter===Qr||b.minFilter===wi)&&zt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,$[b.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,$[b.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,$[b.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,Y[b.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,Y[b.minFilter]),b.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,Q[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Ie||b.minFilter!==Qr&&b.minFilter!==wi||b.type===Bn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let K=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Ft(L,b){let K=!1;L.__webglInit===void 0&&(L.__webglInit=!0,b.addEventListener("dispose",T),R(b));let dt=b.source,at=p.get(dt);at===void 0&&(at={},p.set(dt,at));let gt=V(b);if(gt!==L.__cacheKey){at[gt]===void 0&&(at[gt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,K=!0),at[gt].usedTimes++;let Mt=at[L.__cacheKey];Mt!==void 0&&(at[L.__cacheKey].usedTimes--,Mt.usedTimes===0&&k(b)),L.__cacheKey=gt,L.__webglTexture=at[gt].texture}return K}function Rt(L,b,K){return Math.floor(Math.floor(L/K)/b)}function Ot(L,b,K,dt){let gt=L.updateRanges;if(gt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,K,dt,b.data);else{gt.sort((F,rt)=>F.start-rt.start);let Mt=0;for(let F=1;F<gt.length;F++){let rt=gt[Mt],et=gt[F],yt=rt.start+rt.count,mt=Rt(et.start,b.width,4),_t=Rt(rt.start,b.width,4);et.start<=yt+1&&mt===_t&&Rt(et.start+et.count-1,b.width,4)===mt?rt.count=Math.max(rt.count,et.start+et.count-rt.start):(++Mt,gt[Mt]=et)}gt.length=Mt+1;let nt=e.getParameter(i.UNPACK_ROW_LENGTH),it=e.getParameter(i.UNPACK_SKIP_PIXELS),xt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let F=0,rt=gt.length;F<rt;F++){let et=gt[F],yt=Math.floor(et.start/4),mt=Math.ceil(et.count/4),_t=yt%b.width,Ut=Math.floor(yt/b.width),$t=mt,pt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,_t),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ut),e.texSubImage2D(i.TEXTURE_2D,0,_t,Ut,$t,pt,K,dt,b.data)}L.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,nt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,it),e.pixelStorei(i.UNPACK_SKIP_ROWS,xt)}}function Gt(L,b,K){let dt=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(dt=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(dt=i.TEXTURE_3D);let at=Ft(L,b),gt=b.source;e.bindTexture(dt,L.__webglTexture,i.TEXTURE0+K);let Mt=n.get(gt);if(gt.version!==Mt.__version||at===!0){if(e.activeTexture(i.TEXTURE0+K),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let pt=se.getPrimaries(se.workingColorSpace),Bt=b.colorSpace===Ai?null:se.getPrimaries(b.colorSpace),Yt=b.colorSpace===Ai||pt===Bt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt)}e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let it=x(b.image,!1,s.maxTextureSize);it=kt(b,it);let xt=r.convert(b.format,b.colorSpace),F=r.convert(b.type),rt=w(b.internalFormat,xt,F,b.normalized,b.colorSpace,b.isVideoTexture);ft(dt,b);let et,yt=b.mipmaps,mt=b.isVideoTexture!==!0,_t=Mt.__version===void 0||at===!0,Ut=gt.dataReady,$t=S(b,it);if(b.isDepthTexture)rt=f(b.format===Ti,b.type),_t&&(mt?e.texStorage2D(i.TEXTURE_2D,1,rt,it.width,it.height):e.texImage2D(i.TEXTURE_2D,0,rt,it.width,it.height,0,xt,F,null));else if(b.isDataTexture)if(yt.length>0){mt&&_t&&e.texStorage2D(i.TEXTURE_2D,$t,rt,yt[0].width,yt[0].height);for(let pt=0,Bt=yt.length;pt<Bt;pt++)et=yt[pt],mt?Ut&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,et.width,et.height,xt,F,et.data):e.texImage2D(i.TEXTURE_2D,pt,rt,et.width,et.height,0,xt,F,et.data);b.generateMipmaps=!1}else mt?(_t&&e.texStorage2D(i.TEXTURE_2D,$t,rt,it.width,it.height),Ut&&Ot(b,it,xt,F)):e.texImage2D(i.TEXTURE_2D,0,rt,it.width,it.height,0,xt,F,it.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){mt&&_t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,$t,rt,yt[0].width,yt[0].height,it.depth);for(let pt=0,Bt=yt.length;pt<Bt;pt++)if(et=yt[pt],b.format!==Zn)if(xt!==null)if(mt){if(Ut)if(b.layerUpdates.size>0){let Yt=ch(et.width,et.height,b.format,b.type);for(let Et of b.layerUpdates){let ue=et.data.subarray(Et*Yt/et.data.BYTES_PER_ELEMENT,(Et+1)*Yt/et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,Et,et.width,et.height,1,xt,ue)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,0,et.width,et.height,it.depth,xt,et.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,pt,rt,et.width,et.height,it.depth,0,et.data,0,0);else zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else mt?Ut&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,0,et.width,et.height,it.depth,xt,F,et.data):e.texImage3D(i.TEXTURE_2D_ARRAY,pt,rt,et.width,et.height,it.depth,0,xt,F,et.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{mt&&_t&&e.texStorage2D(i.TEXTURE_2D,$t,rt,yt[0].width,yt[0].height);for(let pt=0,Bt=yt.length;pt<Bt;pt++)et=yt[pt],b.format!==Zn?xt!==null?mt?Ut&&e.compressedTexSubImage2D(i.TEXTURE_2D,pt,0,0,et.width,et.height,xt,et.data):e.compressedTexImage2D(i.TEXTURE_2D,pt,rt,et.width,et.height,0,et.data):zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):mt?Ut&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,et.width,et.height,xt,F,et.data):e.texImage2D(i.TEXTURE_2D,pt,rt,et.width,et.height,0,xt,F,et.data)}else if(b.isDataArrayTexture)if(mt){if(_t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,$t,rt,it.width,it.height,it.depth),Ut)if(b.layerUpdates.size>0){let pt=ch(it.width,it.height,b.format,b.type);for(let Bt of b.layerUpdates){let Yt=it.data.subarray(Bt*pt/it.data.BYTES_PER_ELEMENT,(Bt+1)*pt/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Bt,it.width,it.height,1,xt,F,Yt)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,xt,F,it.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,rt,it.width,it.height,it.depth,0,xt,F,it.data);else if(b.isData3DTexture)mt?(_t&&e.texStorage3D(i.TEXTURE_3D,$t,rt,it.width,it.height,it.depth),Ut&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,xt,F,it.data)):e.texImage3D(i.TEXTURE_3D,0,rt,it.width,it.height,it.depth,0,xt,F,it.data);else if(b.isFramebufferTexture){if(_t)if(mt)e.texStorage2D(i.TEXTURE_2D,$t,rt,it.width,it.height);else{let pt=it.width,Bt=it.height;for(let Yt=0;Yt<$t;Yt++)e.texImage2D(i.TEXTURE_2D,Yt,rt,pt,Bt,0,xt,F,null),pt>>=1,Bt>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in i){let pt=i.canvas;if(pt.hasAttribute("layoutsubtree")||pt.setAttribute("layoutsubtree","true"),it.parentNode!==pt){pt.appendChild(it),h.add(b),pt.onpaint=Bt=>{let Yt=Bt.changedElements;for(let Et of h)Yt.includes(Et.image)&&(Et.needsUpdate=!0)},pt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,it);else{let Yt=i.RGBA,Et=i.RGBA,ue=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Yt,Et,ue,it)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(yt.length>0){if(mt&&_t){let pt=Wt(yt[0]);e.texStorage2D(i.TEXTURE_2D,$t,rt,pt.width,pt.height)}for(let pt=0,Bt=yt.length;pt<Bt;pt++)et=yt[pt],mt?Ut&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,xt,F,et):e.texImage2D(i.TEXTURE_2D,pt,rt,xt,F,et);b.generateMipmaps=!1}else if(mt){if(_t){let pt=Wt(it);e.texStorage2D(i.TEXTURE_2D,$t,rt,pt.width,pt.height)}Ut&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,xt,F,it)}else e.texImage2D(i.TEXTURE_2D,0,rt,xt,F,it);v(b)&&b.mipmapsAutoUpdate===!0&&M(dt),Mt.__version=gt.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function jt(L,b,K){if(b.image.length!==6)return;let dt=Ft(L,b),at=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+K);let gt=n.get(at);if(at.version!==gt.__version||dt===!0){e.activeTexture(i.TEXTURE0+K);let Mt=se.getPrimaries(se.workingColorSpace),nt=b.colorSpace===Ai?null:se.getPrimaries(b.colorSpace),it=b.colorSpace===Ai||Mt===nt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);let xt=b.isCompressedTexture||b.image[0].isCompressedTexture,F=b.image[0]&&b.image[0].isDataTexture,rt=[];for(let Et=0;Et<6;Et++)!xt&&!F?rt[Et]=x(b.image[Et],!0,s.maxCubemapSize):rt[Et]=F?b.image[Et].image:b.image[Et],rt[Et]=kt(b,rt[Et]);let et=rt[0],yt=r.convert(b.format,b.colorSpace),mt=r.convert(b.type),_t=w(b.internalFormat,yt,mt,b.normalized,b.colorSpace),Ut=b.isVideoTexture!==!0,$t=gt.__version===void 0||dt===!0,pt=at.dataReady,Bt=S(b,et);ft(i.TEXTURE_CUBE_MAP,b);let Yt;if(b.isDepthTexture){if(_t=f(b.format===Ti,b.type),$t)if(Ut)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,_t,et.width,et.height);else for(let Et=0;Et<6;Et++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,_t,et.width,et.height,0,yt,mt,null)}else if(xt){Ut&&$t&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Bt,_t,et.width,et.height);for(let Et=0;Et<6;Et++){Yt=rt[Et].mipmaps;for(let ue=0;ue<Yt.length;ue++){let Oe=Yt[ue];b.format!==Zn?yt!==null?Ut?pt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ue,0,0,Oe.width,Oe.height,yt,Oe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ue,_t,Oe.width,Oe.height,0,Oe.data):zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ut?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ue,0,0,Oe.width,Oe.height,yt,mt,Oe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ue,_t,Oe.width,Oe.height,0,yt,mt,Oe.data)}}}else{if(Yt=b.mipmaps,Ut&&$t){Yt.length>0&&Bt++;let Et=Wt(rt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Bt,_t,Et.width,Et.height)}for(let Et=0;Et<6;Et++)if(F){Ut?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,rt[Et].width,rt[Et].height,yt,mt,rt[Et].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,_t,rt[Et].width,rt[Et].height,0,yt,mt,rt[Et].data);for(let ue=0;ue<Yt.length;ue++){let Di=Yt[ue].image[Et].image;Ut?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ue+1,0,0,Di.width,Di.height,yt,mt,Di.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ue+1,_t,Di.width,Di.height,0,yt,mt,Di.data)}}else{Ut?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,yt,mt,rt[Et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,_t,yt,mt,rt[Et]);for(let ue=0;ue<Yt.length;ue++){let Oe=Yt[ue];Ut?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ue+1,0,0,yt,mt,Oe.image[Et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ue+1,_t,yt,mt,Oe.image[Et])}}}v(b)&&b.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),gt.__version=at.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function Zt(L,b,K,dt,at,gt){let Mt=r.convert(K.format,K.colorSpace),nt=r.convert(K.type),it=w(K.internalFormat,Mt,nt,K.normalized,K.colorSpace),xt=n.get(b),F=n.get(K);if(F.__renderTarget=b,!xt.__hasExternalTextures){let rt=Math.max(1,b.width>>gt),et=Math.max(1,b.height>>gt);at===i.TEXTURE_3D||at===i.TEXTURE_2D_ARRAY?e.texImage3D(at,gt,it,rt,et,b.depth,0,Mt,nt,null):e.texImage2D(at,gt,it,rt,et,0,Mt,nt,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),bt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,dt,at,F.__webglTexture,0,Me(b)):(at===i.TEXTURE_2D||at>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,dt,at,F.__webglTexture,gt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Xt(L,b,K){if(i.bindRenderbuffer(i.RENDERBUFFER,L),b.depthBuffer){let dt=b.depthTexture,at=dt&&dt.isDepthTexture?dt.type:null,gt=f(b.stencilBuffer,at),Mt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;bt(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Me(b),gt,b.width,b.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,Me(b),gt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,gt,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Mt,i.RENDERBUFFER,L)}else{let dt=b.textures;for(let at=0;at<dt.length;at++){let gt=dt[at],Mt=r.convert(gt.format,gt.colorSpace),nt=r.convert(gt.type),it=w(gt.internalFormat,Mt,nt,gt.normalized,gt.colorSpace);bt(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Me(b),it,b.width,b.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,Me(b),it,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,it,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ee(L,b,K){let dt=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let at=n.get(b.depthTexture);at.__renderTarget=b;let gt=dt?b.depthTexture.image[0]:b.depthTexture.image;(!at.__webglTexture||gt.width!==b.width||gt.height!==b.height)&&(gt.width=b.width,gt.height=b.height,b.depthTexture.needsUpdate=!0),dt?N(b.depthTexture,0):ht(b.depthTexture,0);let Mt=at.__webglTexture,nt=Me(b),it=dt?i.TEXTURE_CUBE_MAP_POSITIVE_X+K:i.TEXTURE_2D,xt=b.depthTexture.format===Ti?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===yi)bt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xt,it,Mt,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,xt,it,Mt,0);else if(b.depthTexture.format===Ti)bt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xt,it,Mt,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,xt,it,Mt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function we(L){let b=n.get(L),K=L.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==L.depthTexture){let dt=L.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),dt){let at=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,dt.removeEventListener("dispose",at)};dt.addEventListener("dispose",at),b.__depthDisposeCallback=at}b.__boundDepthTexture=dt}if(L.depthTexture&&!b.__autoAllocateDepthBuffer)if(K)for(let dt=0;dt<6;dt++)ee(b.__webglFramebuffer[dt],L,dt);else L.texture.mipmaps.length>0?ee(b.__webglFramebuffer[0],L,0):ee(b.__webglFramebuffer,L,0);else if(K){b.__webglDepthbuffer=[];for(let dt=0;dt<6;dt++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[dt]),b.__webglDepthbuffer[dt]===void 0)b.__webglDepthbuffer[dt]=i.createRenderbuffer(),Xt(b.__webglDepthbuffer[dt],L,!1);else{let at=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=b.__webglDepthbuffer[dt];i.bindRenderbuffer(i.RENDERBUFFER,gt),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,gt)}}else if(L.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),Xt(b.__webglDepthbuffer,L,!1);else{let at=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,gt),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,gt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function He(L,b,K){let dt=n.get(L);b!==void 0&&Zt(dt.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&we(L)}function Ve(L){let b=L.texture,K=n.get(L),dt=n.get(b);L.addEventListener("dispose",D),R(L);let at=L.textures,gt=L.isWebGLCubeRenderTarget===!0,Mt=at.length>1;if(Mt||(dt.__webglTexture===void 0&&(dt.__webglTexture=i.createTexture()),dt.__version=b.version,a.memory.textures++),gt){K.__webglFramebuffer=[];for(let nt=0;nt<6;nt++)if(b.mipmaps.length>0){K.__webglFramebuffer[nt]=[];for(let it=0;it<b.mipmaps.length;it++)K.__webglFramebuffer[nt][it]=i.createFramebuffer()}else K.__webglFramebuffer[nt]=i.createFramebuffer()}else{if(b.mipmaps.length>0){K.__webglFramebuffer=[];for(let nt=0;nt<b.mipmaps.length;nt++)K.__webglFramebuffer[nt]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(Mt)for(let nt=0,it=at.length;nt<it;nt++){let xt=n.get(at[nt]);xt.__webglTexture===void 0&&(xt.__webglTexture=i.createTexture(),a.memory.textures++)}if(L.samples>0&&bt(L)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let nt=0;nt<at.length;nt++){let it=at[nt];K.__webglColorRenderbuffer[nt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[nt]);let xt=r.convert(it.format,it.colorSpace),F=r.convert(it.type),rt=w(it.internalFormat,xt,F,it.normalized,it.colorSpace,L.isXRRenderTarget===!0),et=Me(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,et,rt,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+nt,i.RENDERBUFFER,K.__webglColorRenderbuffer[nt])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),Xt(K.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(gt){e.bindTexture(i.TEXTURE_CUBE_MAP,dt.__webglTexture),ft(i.TEXTURE_CUBE_MAP,b);for(let nt=0;nt<6;nt++)if(b.mipmaps.length>0)for(let it=0;it<b.mipmaps.length;it++)Zt(K.__webglFramebuffer[nt][it],L,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,it);else Zt(K.__webglFramebuffer[nt],L,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0);v(b)?M(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(Mt){for(let nt=0,it=at.length;nt<it;nt++){let xt=at[nt],F=n.get(xt),rt=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(rt=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(rt,F.__webglTexture),ft(rt,xt),Zt(K.__webglFramebuffer,L,xt,i.COLOR_ATTACHMENT0+nt,rt,0),v(xt)&&M(rt)}e.unbindTexture()}else{let nt=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(nt=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(nt,dt.__webglTexture),ft(nt,b),b.mipmaps.length>0)for(let it=0;it<b.mipmaps.length;it++)Zt(K.__webglFramebuffer[it],L,b,i.COLOR_ATTACHMENT0,nt,it);else Zt(K.__webglFramebuffer,L,b,i.COLOR_ATTACHMENT0,nt,0);v(b)?M(nt):b.mipmaps.length>0&&i.texParameteri(nt,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}L.depthBuffer&&we(L)}function X(L){let b=L.textures;for(let K=0,dt=b.length;K<dt;K++){let at=b[K];if(v(at)&&at.mipmapsAutoUpdate===!0){let gt=A(L),Mt=n.get(at).__webglTexture;e.bindTexture(gt,Mt),M(gt),e.unbindTexture()}}}let Pn=[];function ve(L){if(L.samples>0){if(bt(L)===!1){let b=L.textures,K=L.width,dt=L.height,at=i.COLOR_BUFFER_BIT,gt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=n.get(L),nt=b.length>1;if(nt)for(let xt=0;xt<b.length;xt++)e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let xt=0;xt<b.length;xt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(at|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(at|=i.STENCIL_BUFFER_BIT)),nt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[xt]);let F=n.get(b[xt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,F,0)}i.blitFramebuffer(0,0,K,dt,0,0,K,dt,at,i.NEAREST),c===!0&&(Pn.length=0,Pn.push(i.COLOR_ATTACHMENT0+xt),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&Pn.push(gt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Pn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),nt)for(let xt=0;xt<b.length;xt++){e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[xt]);let F=n.get(b[xt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,F,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&c){let b=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Me(L){return Math.min(s.maxSamples,L.samples)}function bt(L){let b=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Le(L){let b=a.render.frame;d.get(L)!==b&&(d.set(L,b),L.update())}function kt(L,b){let K=L.colorSpace,dt=L.format,at=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||K!==Tr&&K!==Ai&&(se.getTransfer(K)===he?(dt!==Zn||at!==fn)&&zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ht("WebGLTextures: Unsupported texture color space:",K)),b}function Wt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=ct,this.resetTextureUnits=q,this.getTextureUnits=Z,this.setTextureUnits=st,this.setTexture2D=ht,this.setTexture2DArray=ot,this.setTexture3D=ut,this.setTextureCube=N,this.rebindTextures=He,this.setupRenderTarget=Ve,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=ve,this.setupDepthRenderbuffer=we,this.setupFrameBufferTexture=Zt,this.useMultisampledRTT=bt,this.dispose=U}function dy(i,t){function e(n,s=Ai){let r,a=se.getTransfer(s);if(n===fn)return i.UNSIGNED_BYTE;if(n===Ho)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Vo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===$c)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Jc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ta)return i.BYTE;if(n===Zc)return i.SHORT;if(n===qi)return i.UNSIGNED_SHORT;if(n===zo)return i.INT;if(n===qn)return i.UNSIGNED_INT;if(n===Bn)return i.FLOAT;if(n===Yn)return i.HALF_FLOAT;if(n===Kc)return i.ALPHA;if(n===jc)return i.RGB;if(n===Zn)return i.RGBA;if(n===yi)return i.DEPTH_COMPONENT;if(n===Ti)return i.DEPTH_STENCIL;if(n===Wo)return i.RED;if(n===Xo)return i.RED_INTEGER;if(n===Yi)return i.RG;if(n===qo)return i.RG_INTEGER;if(n===rr)return i.RGBA_INTEGER;if(n===ea||n===na||n===ia||n===sa)if(a===he)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ea)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ea)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===na)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ia)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===sa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Yo||n===Zo||n===$o||n===Jo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Yo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Zo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===$o)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Jo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ko||n===jo||n===Qo||n===tl||n===el||n===ra||n===nl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ko||n===jo)return a===he?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Qo)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===tl)return r.COMPRESSED_R11_EAC;if(n===el)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ra)return r.COMPRESSED_RG11_EAC;if(n===nl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===il||n===sl||n===rl||n===al||n===ol||n===ll||n===cl||n===hl||n===ul||n===dl||n===fl||n===pl||n===ml||n===gl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===il)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===sl)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===rl)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===al)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ol)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ll)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===cl)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===hl)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ul)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===dl)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===fl)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===pl)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ml)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===gl)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===_l||n===xl||n===yl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===_l)return a===he?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===xl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===yl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===vl||n===Ml||n===aa||n===Sl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===vl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ml)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===aa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Sl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===gs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var fy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,py=`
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

}`,bh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new kr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new je({vertexShader:fy,fragmentShader:py,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ae(new hs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Eh=class extends jn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,d=null,h=null,u=null,p=null,_=null,y=typeof XRWebGLBinding<"u",g=new bh,m={},x=e.getContextAttributes(),v=null,M=null,A=[],w=[],f=new Jt,S=null,R=null,C=new De;C.viewport=new Se;let T=new De;T.viewport=new Se;let D=[C,T],P=new Fo,I=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let ht=A[V];return ht===void 0&&(ht=new Js,A[V]=ht),ht.getTargetRaySpace()},this.getControllerGrip=function(V){let ht=A[V];return ht===void 0&&(ht=new Js,A[V]=ht),ht.getGripSpace()},this.getHand=function(V){let ht=A[V];return ht===void 0&&(ht=new Js,A[V]=ht),ht.getHandSpace()};function O(V){let ht=w.indexOf(V.inputSource);if(ht===-1)return;let ot=A[ht];ot!==void 0&&(ot.update(V.inputSource,V.frame,l||a),ot.dispatchEvent({type:V.type,data:V.inputSource}))}function k(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",W);for(let V=0;V<A.length;V++){let ht=w[V];ht!==null&&(w[V]=null,A[V].disconnect(ht))}I=null,U=null,g.reset();for(let V in m)delete m[V];if(t.setRenderTarget(v),p=null,u=null,h=null,s=null,M=null,ct.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(f.width,f.height,!1),R!==null){let V=R.camera;V.fov=R.fov,V.zoom=R.zoom,V.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,n.isPresenting===!0&&zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){o=V,n.isPresenting===!0&&zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(V){l=V},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return h===null&&y&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(V){if(s=V,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",k),s.addEventListener("inputsourceschange",W),x.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(f),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let ot=null,ut=null,N=null;x.depth&&(N=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ot=x.stencil?Ti:yi,ut=x.stencil?gs:qn);let $={colorFormat:e.RGBA8,depthFormat:N,scaleFactor:r};h=this.getBinding(),u=h.createProjectionLayer($),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new vn(u.textureWidth,u.textureHeight,{format:Zn,type:fn,depthTexture:new Si(u.textureWidth,u.textureHeight,ut,void 0,void 0,void 0,void 0,void 0,void 0,ot),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let ot={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,ot),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new vn(p.framebufferWidth,p.framebufferHeight,{format:Zn,type:fn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),ct.setContext(s),ct.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function W(V){for(let ht=0;ht<V.removed.length;ht++){let ot=V.removed[ht],ut=w.indexOf(ot);ut>=0&&(w[ut]=null,A[ut].disconnect(ot))}for(let ht=0;ht<V.added.length;ht++){let ot=V.added[ht],ut=w.indexOf(ot);if(ut===-1){for(let $=0;$<A.length;$++)if($>=w.length){w.push(ot),ut=$;break}else if(w[$]===null){w[$]=ot,ut=$;break}if(ut===-1)break}let N=A[ut];N&&N.connect(ot)}}function B(V,ht){ht===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(ht.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(s===null)return;let ht=V.near,ot=V.far;g.texture!==null&&(g.depthNear>0&&(ht=g.depthNear),g.depthFar>0&&(ot=g.depthFar)),P.near=T.near=C.near=ht,P.far=T.far=C.far=ot,(I!==P.near||U!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),I=P.near,U=P.far),P.layers.mask=V.layers.mask|6,C.layers.mask=P.layers.mask&-5,T.layers.mask=P.layers.mask&-3;let ut=V.parent,N=P.cameras;B(P,ut);for(let $=0;$<N.length;$++)B(N[$],ut);P.projectionMatrix.copy(C.projectionMatrix),P.projectionMatrixInverse.copy(C.projectionMatrixInverse),R===null&&V.isPerspectiveCamera&&(R={camera:V,fov:V.fov,zoom:V.zoom}),q(V,P,ut)};function q(V,ht,ot){ot===null?V.matrix.copy(ht.matrixWorld):(V.matrix.copy(ot.matrixWorld),V.matrix.invert(),V.matrix.multiply(ht.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(ht.projectionMatrix),V.projectionMatrixInverse.copy(ht.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=mo*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(u===null&&p===null))return c},this.setFoveation=function(V){c=V,u!==null&&(u.fixedFoveation=V),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=V)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(P)},this.getCameraTexture=function(V){return m[V]};let Z=null;function st(V,ht){if(d=ht.getViewerPose(l||a),_=ht,d!==null){let ot=d.views;p!==null&&(t.setRenderTargetFramebuffer(M,p.framebuffer),t.setRenderTarget(M));let ut=!1;ot.length!==P.cameras.length&&(P.cameras.length=0,ut=!0);for(let Q=0;Q<ot.length;Q++){let ft=ot[Q],Ft=null;if(p!==null)Ft=p.getViewport(ft);else{let Ot=h.getViewSubImage(u,ft);Ft=Ot.viewport,Q===0&&(t.setRenderTargetTextures(M,Ot.colorTexture,Ot.depthStencilTexture),t.setRenderTarget(M))}let Rt=D[Q];Rt===void 0&&(Rt=new De,Rt.layers.enable(Q),Rt.viewport=new Se,D[Q]=Rt),Rt.matrix.fromArray(ft.transform.matrix),Rt.matrix.decompose(Rt.position,Rt.quaternion,Rt.scale),Rt.projectionMatrix.fromArray(ft.projectionMatrix),Rt.projectionMatrixInverse.copy(Rt.projectionMatrix).invert(),Rt.viewport.set(Ft.x,Ft.y,Ft.width,Ft.height),Q===0&&(P.matrix.copy(Rt.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),ut===!0&&P.cameras.push(Rt)}let N=s.enabledFeatures;if(N&&N.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){h=n.getBinding();let Q=h.getDepthInformation(ot[0]);Q&&Q.isValid&&Q.texture&&g.init(Q,s.renderState)}if(N&&N.includes("camera-access")&&y){t.state.unbindTexture(),h=n.getBinding();for(let Q=0;Q<ot.length;Q++){let ft=ot[Q].camera;if(ft){let Ft=m[ft];Ft||(Ft=new kr,m[ft]=Ft);let Rt=h.getCameraImage(ft);Ft.sourceTexture=Rt}}}}for(let ot=0;ot<A.length;ot++){let ut=w[ot],N=A[ot];ut!==null&&N!==void 0&&N.update(ut,ht,l||a)}Z&&Z(V,ht),ht.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ht}),_=null}let ct=new $d;ct.setAnimationLoop(st),this.setAnimationLoop=function(V){Z=V},this.dispose=function(){}}},my=new re,af=new Vt;af.set(-1,0,0,0,1,0,0,0,1);function gy(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,ah(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,x,v,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),h(g,m)):m.isMeshPhongMaterial?(r(g,m),d(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),u(g,m),m.isMeshPhysicalMaterial&&p(g,m,M)):m.isMeshMatcapMaterial?(r(g,m),_(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),y(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?c(g,m,x,v):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===cn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===cn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let x=t.get(m),v=x.envMap,M=x.envMapRotation;v&&(g.envMap.value=v,g.envMapRotation.value.setFromMatrix4(my.makeRotationFromEuler(M)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(af),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,x,v){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*x,g.scale.value=v*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function d(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function h(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function p(g,m,x){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===cn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function _(g,m){m.matcap&&(g.matcap.value=m.matcap)}function y(g,m){let x=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function _y(i,t,e,n){let s={},r={};function a(x,v){let M=v.program;n.uniformBlockBinding(x,M,s[x.id])}function o(x,v){let M=s[x.id];M===void 0&&(_(x),M=c(x),s[x.id]=M,x.addEventListener("dispose",g));let A=v.program;n.updateUBOMapping(x,A);let w=t.render.frame;r[x.id]!==w&&(l(x),r[x.id]=w)}function c(x){let v=i.createBuffer(),M=x.__size,A=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,M,A),i.bindBuffer(i.UNIFORM_BUFFER,null),v}function l(x){let v=s[x.id],M=x.uniforms,A=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let w=0,f=M.length;w<f;w++){let S=M[w];if(Array.isArray(S))for(let R=0,C=S.length;R<C;R++)d(S[R],w,R,A);else d(S,w,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(x,v,M,A){if(u(x,v,M,A)===!0){let w=x.__offset,f=x.value;if(Array.isArray(f)){let S=0;for(let R=0;R<f.length;R++){let C=f[R],T=y(C,!0);h(C,x.__data,S),S+=T.storage/Float32Array.BYTES_PER_ELEMENT}}else h(f,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,x.__data)}}function h(x,v,M){typeof x=="number"||typeof x=="boolean"?v[M]=x:x.isMatrix3?(v[M]=x.elements[0],v[M+1]=x.elements[1],v[M+2]=x.elements[2],v[M+3]=0,v[M+4]=x.elements[3],v[M+5]=x.elements[4],v[M+6]=x.elements[5],v[M+7]=0,v[M+8]=x.elements[6],v[M+9]=x.elements[7],v[M+10]=x.elements[8],v[M+11]=0):ArrayBuffer.isView(x)?v.set(x.subarray(0,v.length-M),M):x.toArray(v,M)}function u(x,v,M,A){let w=x.value,f=v+"_"+M;if(Array.isArray(w)){A[f]===void 0&&(A[f]=[]);let S=A[f],R=!1;for(let C=0;C<w.length;C++)p(w[C],S,C)===!0&&(R=!0);return R}return p(w,A,f)}function p(x,v,M){if(v[M]===void 0)return typeof x=="number"||typeof x=="boolean"?v[M]=x:ArrayBuffer.isView(x)?v[M]=x.slice():v[M]=x.clone(),!0;{let A=v[M];if(typeof x=="number"||typeof x=="boolean"){if(A!==x)return v[M]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(A.equals(x)===!1)return A.copy(x),!0}}return!1}function _(x){let v=x.uniforms,M=0,A=16;for(let f=0,S=v.length;f<S;f++){let R=Array.isArray(v[f])?v[f]:[v[f]];for(let C=0,T=R.length;C<T;C++){let D=R[C],P=Array.isArray(D.value)?D.value:[D.value],I=Array.isArray(v[f])||Array.isArray(D.value),U=M;for(let k=0,W=P.length;k<W;k++){let B=P[k],q=y(B,I),Z=M%A,st=Z%q.boundary,ct=Z+st;M+=st,ct!==0&&A-ct<q.storage&&(M+=A-ct),k===0&&(U=M),M+=q.storage}let O=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new O((M-U)/Float32Array.BYTES_PER_ELEMENT),D.__offset=U}}let w=M%A;return w>0&&(M+=A-w),x.__size=M,x.__cache={},this}function y(x,v){let M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=16,M.storage=48):x.isMatrix4?(M.boundary=16,M.storage=64):x.isTexture?zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(M.boundary=16,M.storage=x.byteLength):zt("WebGLRenderer: Unsupported uniform value type.",x),v===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(x){let v=x.target;v.removeEventListener("dispose",g),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function m(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:m}}var xy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ei=null;function yy(){return ei===null&&(ei=new os(xy,16,16,Yi,Yn),ei.name="DFG_LUT",ei.minFilter=an,ei.magFilter=an,ei.wrapS=Kn,ei.wrapT=Kn,ei.generateMipmaps=!1,ei.needsUpdate=!0),ei}var Tl=class{constructor(t={}){let{canvas:e=_d(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1,outputBufferType:p=fn}=t;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;let y=p,g=new Set([rr,qo,Xo]),m=new Set([fn,qn,qi,gs,Ho,Vo]),x=new Uint32Array(4),v=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},A=null,w=null,f=[],S=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,T=!1,D=null,P=null,I=null,U=null;this._outputColorSpace=Ge;let O=0,k=0,W=null,B=-1,q=null,Z=new Se,st=new Se,ct=null,V=new Lt(0),ht=0,ot=e.width,ut=e.height,N=1,$=null,Y=null,Q=new Se(0,0,ot,ut),ft=new Se(0,0,ot,ut),Ft=!1,Rt=new zi,Ot=new vo,Gt=!1,jt=!1,Zt=new re,Xt=new H,ee=new Se,we={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},He=!1;function Ve(){return W===null?N:1}let X=n;function Pn(E,z){return e.getContext(E,z)}let ve,Me,bt,Le,kt,Wt,L,b,K,dt,at,gt,Mt,nt,it,xt,F,rt,et,yt,mt,_t,Ut;try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Bt,!1),e.addEventListener("webglcontextrestored",Yt,!1),e.addEventListener("webglcontextcreationerror",Et,!1),X===null){let z="webgl2";if(X=Pn(z,E),X===null)throw Pn(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$t()}catch(E){throw e.removeEventListener("webglcontextlost",Bt,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),Ht("WebGLRenderer: "+E.message),E}function $t(){ve=new R_(X),ve.init(),mt=new dy(X,ve),Me=new __(X,ve,t,mt),bt=new hy(X,ve),Me.reversedDepthBuffer&&u&&bt.buffers.depth.setReversed(!0),P=X.createFramebuffer(),I=X.createFramebuffer(),U=X.createFramebuffer(),Le=new P_(X),kt=new Jx,Wt=new uy(X,ve,bt,kt,Me,mt,Le),L=new A_(C),b=new Dm(X),_t=new m_(X,b),K=new C_(X,b,Le,_t),dt=new D_(X,K,b,_t,Le),rt=new L_(X,Me,Wt),it=new x_(kt),at=new $x(C,L,ve,Me,_t,it),gt=new gy(C,kt),Mt=new jx,nt=new sy(ve),F=new p_(C,L,bt,dt,_,c),xt=new cy(C,dt,Me),Ut=new _y(X,Le,Me,bt),et=new g_(X,ve,Le),yt=new I_(X,ve,Le),Le.programs=at.programs,C.capabilities=Me,C.extensions=ve,C.properties=kt,C.renderLists=Mt,C.shadowMap=xt,C.state=bt,C.info=Le}y!==fn&&(R=new U_(y,e.width,e.height,o,s,r));let pt=new Eh(C,X);this.xr=pt,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){let E=ve.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=ve.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(E){E!==void 0&&(N=E,this.setSize(ot,ut,!1))},this.getSize=function(E){return E.set(ot,ut)},this.setSize=function(E,z,tt=!0){if(pt.isPresenting){zt("WebGLRenderer: Can't change size while VR device is presenting.");return}ot=E,ut=z,e.width=Math.floor(E*N),e.height=Math.floor(z*N),tt===!0&&(e.style.width=E+"px",e.style.height=z+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,E,z)},this.getDrawingBufferSize=function(E){return E.set(ot*N,ut*N).floor()},this.setDrawingBufferSize=function(E,z,tt){ot=E,ut=z,N=tt,e.width=Math.floor(E*tt),e.height=Math.floor(z*tt),this.setViewport(0,0,E,z)},this.setEffects=function(E){if(y===fn){Ht("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let z=0;z<E.length;z++)if(E[z].isOutputPass===!0){zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(Z)},this.getViewport=function(E){return E.copy(Q)},this.setViewport=function(E,z,tt,J){E.isVector4?Q.set(E.x,E.y,E.z,E.w):Q.set(E,z,tt,J),bt.viewport(Z.copy(Q).multiplyScalar(Ve()).round())},this.getScissor=function(E){return E.copy(ft)},this.setScissor=function(E,z,tt,J){E.isVector4?ft.set(E.x,E.y,E.z,E.w):ft.set(E,z,tt,J),bt.scissor(st.copy(ft).multiplyScalar(Ve()).round())},this.getScissorTest=function(){return Ft},this.setScissorTest=function(E){bt.setScissorTest(Ft=E)},this.setOpaqueSort=function(E){$=E},this.setTransparentSort=function(E){Y=E},this.getClearColor=function(E){return E.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor(...arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha(...arguments)},this.clear=function(E=!0,z=!0,tt=!0){let J=0;if(E){let j=!1;if(W!==null){let St=W.texture.format;j=g.has(St)}if(j){let St=W.texture.type,Ct=m.has(St),vt=F.getClearColor(),At=F.getClearAlpha(),Dt=vt.r,qt=vt.g,ne=vt.b;Ct?(x[0]=Dt,x[1]=qt,x[2]=ne,x[3]=At,X.clearBufferuiv(X.COLOR,0,x)):(v[0]=Dt,v[1]=qt,v[2]=ne,v[3]=At,X.clearBufferiv(X.COLOR,0,v))}else J|=X.COLOR_BUFFER_BIT}z&&(J|=X.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),tt&&(J|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&X.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),D=E},this.dispose=function(){e.removeEventListener("webglcontextlost",Bt,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),F.dispose(),Mt.dispose(),nt.dispose(),Wt.dispose(),kt.dispose(),L.dispose(),dt.dispose(),K.dispose(),_t.dispose(),Ut.dispose(),at.dispose(),pt.dispose(),pt.removeEventListener("sessionstart",tu),pt.removeEventListener("sessionend",eu),Qi.stop()};function Bt(E){E.preventDefault(),Rr("WebGLRenderer: Context Lost."),T=!0}function Yt(){Rr("WebGLRenderer: Context Restored."),T=!1;let E=Le.autoReset,z=xt.enabled,tt=xt.autoUpdate,J=xt.needsUpdate,j=xt.type;$t(),Le.autoReset=E,xt.enabled=z,xt.autoUpdate=tt,xt.needsUpdate=J,xt.type=j}function Et(E){Ht("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ue(E){let z=E.target;z.removeEventListener("dispose",ue),Oe(z)}function Oe(E){Di(E),kt.remove(E)}function Di(E){let z=kt.get(E).programs;z!==void 0&&(z.forEach(function(tt){at.releaseProgram(tt)}),E.isShaderMaterial&&at.releaseShaderCache(E))}this.renderBufferDirect=function(E,z,tt,J,j,St){z===null&&(z=we);let Ct=j.isMesh&&j.matrixWorld.determinantAffine()<0,vt=Yp(E,z,tt,J,j);bt.setMaterial(J,Ct);let At=tt.index,Dt=1;if(J.wireframe===!0){if(At=K.getWireframeAttribute(tt),At===void 0)return;Dt=2}let qt=tt.drawRange,ne=tt.attributes.position,It=qt.start*Dt,ie=(qt.start+qt.count)*Dt;St!==null&&(It=Math.max(It,St.start*Dt),ie=Math.min(ie,(St.start+St.count)*Dt)),At!==null?(It=Math.max(It,0),ie=Math.min(ie,At.count)):ne!=null&&(It=Math.max(It,0),ie=Math.min(ie,ne.count));let Re=ie-It;if(Re<0||Re===1/0)return;_t.setup(j,J,vt,tt,At);let ge,pe=et;if(At!==null&&(ge=b.get(At),pe=yt,pe.setIndex(ge)),j.isMesh)J.wireframe===!0?(bt.setLineWidth(J.wireframeLinewidth*Ve()),pe.setMode(X.LINES)):pe.setMode(X.TRIANGLES);else if(j.isLine){let qe=J.linewidth;qe===void 0&&(qe=1),bt.setLineWidth(qe*Ve()),j.isLineSegments?pe.setMode(X.LINES):j.isLineLoop?pe.setMode(X.LINE_LOOP):pe.setMode(X.LINE_STRIP)}else j.isPoints?pe.setMode(X.POINTS):j.isSprite&&pe.setMode(X.TRIANGLES);if(j.isBatchedMesh)if(ve.get("WEBGL_multi_draw"))pe.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let qe=j._multiDrawStarts,Pt=j._multiDrawCounts,sn=j._multiDrawCount,ce=At?b.get(At).bytesPerElement:1,ts=kt.get(J).currentProgram.getUniforms();for(let Ye=0;Ye<sn;Ye++)ts.setValue(X,"_gl_DrawID",Ye),pe.render(qe[Ye]/ce,Pt[Ye])}else if(j.isInstancedMesh)pe.renderInstances(It,Re,j.count);else if(tt.isInstancedBufferGeometry){let qe=tt._maxInstanceCount!==void 0?tt._maxInstanceCount:1/0,Pt=Math.min(tt.instanceCount,qe);pe.renderInstances(It,Re,Pt)}else pe.render(It,Re)};function Qh(E,z,tt,J){D!==null&&E.isNodeMaterial&&D.setObject(J,E),Gt===!0&&it.setState(E,tt,!1),E.transparent===!0&&E.side===Ne&&E.forceSinglePass===!1?(E.side=cn,E.needsUpdate=!0,_r(E,z,J),E.side=Xi,E.needsUpdate=!0,_r(E,z,J),E.side=Ne):_r(E,z,J)}this.compile=function(E,z,tt=null){tt===null&&(tt=E),D!==null&&D.renderStart(E,z,tt),w=nt.get(tt),w.init(z),S.push(w),tt.traverseVisible(function(j){j.isLight&&j.layers.test(z.layers)&&(w.pushLight(j),j.castShadow&&w.pushShadow(j))}),E!==tt&&E.traverseVisible(function(j){j.isLight&&j.layers.test(z.layers)&&(w.pushLight(j),j.castShadow&&w.pushShadow(j))}),w.setupLights(),D!==null&&D.updateLights(w.state.lightsArray),jt=this.localClippingEnabled,Gt=it.init(this.clippingPlanes,jt),Gt===!0&&it.setGlobalState(this.clippingPlanes,z),D!==null&&xt.render(w.state.shadowsArray,tt,z);let J=new Set;return E.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let St=j.material;if(St)if(Array.isArray(St))for(let Ct=0;Ct<St.length;Ct++){let vt=St[Ct];Qh(vt,tt,z,j),J.add(vt)}else Qh(St,tt,z,j),J.add(St)}),w=S.pop(),D!==null&&D.renderEnd(),J},this.compileAsync=function(E,z,tt=null){let J=this.compile(E,z,tt);return new Promise(j=>{function St(){if(J.forEach(function(Ct){let At=kt.get(Ct).currentProgram;(At===void 0||At.isReady())&&J.delete(Ct)}),J.size===0){j(E);return}setTimeout(St,10)}ve.get("KHR_parallel_shader_compile")!==null?St():setTimeout(St,10)})};let nc=null;function Xp(E){nc&&nc(E)}function tu(){Qi.stop()}function eu(){Qi.start()}let Qi=new $d;Qi.setAnimationLoop(Xp),typeof self<"u"&&Qi.setContext(self),this.setAnimationLoop=function(E){nc=E,pt.setAnimationLoop(E),E===null?Qi.stop():Qi.start()},pt.addEventListener("sessionstart",tu),pt.addEventListener("sessionend",eu),this.render=function(E,z){if(z!==void 0&&z.isCamera!==!0){Ht("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;D!==null&&D.renderStart(E,z);let tt=pt.enabled===!0&&pt.isPresenting===!0,J=R!==null&&(W===null||tt)&&R.begin(C,W);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),pt.enabled===!0&&pt.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(pt.cameraAutoUpdate===!0&&pt.updateCamera(z),z=pt.getCamera()),E.isScene===!0&&E.onBeforeRender(C,E,z,W),w=nt.get(E,S.length),w.init(z),w.state.textureUnits=Wt.getTextureUnits(),S.push(w),Zt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?Ot.setFromArrayCamera(z):Rt.setFromProjectionMatrix(Zt,Dn,z.reversedDepth),jt=this.localClippingEnabled,Gt=it.init(this.clippingPlanes,jt),A=Mt.get(E,f.length),A.init(),f.push(A),this.info.render.frame++,pt.enabled===!0&&pt.isPresenting===!0){let Ct=C.xr.getDepthSensingMesh();Ct!==null&&ic(Ct,z,-1/0,C.sortObjects)}ic(E,z,0,C.sortObjects),A.finish(),D!==null&&D.updateLights(w.state.lightsArray),C.sortObjects===!0&&A.sort($,Y),He=pt.enabled===!1||pt.isPresenting===!1||pt.hasDepthSensing()===!1,He&&F.addToRenderList(A,E),this.info.autoReset===!0&&this.info.reset(),Gt===!0&&it.beginShadows();let j=w.state.shadowsArray;if(xt.render(j,E,z),Gt===!0&&it.endShadows(),(J&&R.hasRenderPass())===!1){let Ct=A.opaque,vt=A.transmissive;if(w.setupLights(),z.isArrayCamera){let At=z.cameras;if(vt.length>0)for(let Dt=0,qt=At.length;Dt<qt;Dt++){let ne=At[Dt];iu(Ct,vt,E,ne)}He&&F.render(E);for(let Dt=0,qt=At.length;Dt<qt;Dt++){let ne=At[Dt];nu(A,E,ne,ne.viewport)}}else vt.length>0&&iu(Ct,vt,E,z),He&&F.render(E),nu(A,E,z)}W!==null&&k===0&&(Wt.updateMultisampleRenderTarget(W),Wt.updateRenderTargetMipmap(W)),J&&R.end(C),E.isScene===!0&&E.onAfterRender(C,E,z),_t.resetDefaultState(),B=-1,q=null,S.pop(),S.length>0?(w=S[S.length-1],Wt.setTextureUnits(w.state.textureUnits),Gt===!0&&it.setGlobalState(C.clippingPlanes,w.state.camera)):w=null,f.pop(),f.length>0?A=f[f.length-1]:A=null,D!==null&&D.renderEnd()};function ic(E,z,tt,J){if(E.visible===!1)return;if(E.layers.test(z.layers)){if(E.isGroup)tt=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(z);else if(E.isLight)w.pushLight(E),E.castShadow&&w.pushShadow(E);else if(E.isSprite){let Ct=z.isArrayCamera?Ot:Rt;if(!E.frustumCulled||E.intersectsFrustum(Ct)){J&&ee.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Zt);let vt=dt.update(E),At=E.material;At.visible&&A.push(E,vt,At,tt,ee.z,null,z)}}else if(E.isMesh||E.isLine||E.isPoints){let Ct=z.isArrayCamera?Ot:Rt;if(!E.frustumCulled||E.intersectsFrustum(Ct)){let vt=dt.update(E),At=E.material;if(J&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),ee.copy(E.boundingSphere.center)):(vt.boundingSphere===null&&vt.computeBoundingSphere(),ee.copy(vt.boundingSphere.center)),ee.applyMatrix4(E.matrixWorld).applyMatrix4(Zt)),Array.isArray(At)){let Dt=vt.groups;for(let qt=0,ne=Dt.length;qt<ne;qt++){let It=Dt[qt],ie=At[It.materialIndex];ie&&ie.visible&&A.push(E,vt,ie,tt,ee.z,It,z)}}else At.visible&&A.push(E,vt,At,tt,ee.z,null,z)}}}let St=E.children;for(let Ct=0,vt=St.length;Ct<vt;Ct++)ic(St[Ct],z,tt,J)}function nu(E,z,tt,J){let{opaque:j,transmissive:St,transparent:Ct}=E;w.setupLightsView(tt),Gt===!0&&it.setGlobalState(C.clippingPlanes,tt),J&&bt.viewport(Z.copy(J)),j.length>0&&Pa(j,z,tt),St.length>0&&Pa(St,z,tt),Ct.length>0&&Pa(Ct,z,tt),bt.buffers.depth.setTest(!0),bt.buffers.depth.setMask(!0),bt.buffers.color.setMask(!0),bt.setPolygonOffset(!1)}function iu(E,z,tt,J){if((tt.isScene===!0?tt.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[J.id]===void 0){let It=ve.has("EXT_color_buffer_half_float")||ve.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[J.id]=new vn(1,1,{generateMipmaps:!0,type:It?Yn:fn,minFilter:wi,samples:Math.max(4,Me.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:se.workingColorSpace})}let St=w.state.transmissionRenderTarget[J.id],Ct=J.viewport||Z;St.setSize(Ct.z*C.transmissionResolutionScale,Ct.w*C.transmissionResolutionScale);let vt=C.getRenderTarget(),At=C.getActiveCubeFace(),Dt=C.getActiveMipmapLevel();C.setRenderTarget(St),C.getClearColor(V),ht=C.getClearAlpha(),ht<1&&C.setClearColor(16777215,.5),C.clear(),He&&F.render(tt);let qt=C.toneMapping;C.toneMapping=ti;let ne=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),w.setupLightsView(J),Gt===!0&&it.setGlobalState(C.clippingPlanes,J),Pa(E,tt,J),Wt.updateMultisampleRenderTarget(St),Wt.updateRenderTargetMipmap(St),ve.has("WEBGL_multisampled_render_to_texture")===!1){let It=!1;for(let ie=0,Re=z.length;ie<Re;ie++){let ge=z[ie],{object:pe,geometry:qe,material:Pt,group:sn}=ge;if(Pt.side===Ne&&pe.layers.test(J.layers)){let ce=Pt.side;Pt.side=cn,Pt.needsUpdate=!0,su(pe,tt,J,qe,Pt,sn),Pt.side=ce,Pt.needsUpdate=!0,It=!0}}It===!0&&(Wt.updateMultisampleRenderTarget(St),Wt.updateRenderTargetMipmap(St))}C.setRenderTarget(vt,At,Dt),C.setClearColor(V,ht),ne!==void 0&&(J.viewport=ne),C.toneMapping=qt}function Pa(E,z,tt){let J=z.isScene===!0?z.overrideMaterial:null;for(let j=0,St=E.length;j<St;j++){let Ct=E[j],{object:vt,geometry:At,group:Dt}=Ct,qt=Ct.material;qt.allowOverride===!0&&J!==null&&(qt=J),vt.layers.test(tt.layers)&&su(vt,z,tt,At,qt,Dt)}}function su(E,z,tt,J,j,St){D!==null&&j.isNodeMaterial&&D.setObject(E,j),E.onBeforeRender(C,z,tt,J,j,St),E.modelViewMatrix.multiplyMatrices(tt.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),j.onBeforeRender(C,z,tt,J,E,St),j.transparent===!0&&j.side===Ne&&j.forceSinglePass===!1?(j.side=cn,j.needsUpdate=!0,C.renderBufferDirect(tt,z,J,j,E,St),j.side=Xi,j.needsUpdate=!0,C.renderBufferDirect(tt,z,J,j,E,St),j.side=Ne):C.renderBufferDirect(tt,z,J,j,E,St),E.onAfterRender(C,z,tt,J,j,St)}function ru(E){let z=0;for(let tt of E)tt.texture!==null&&z++;return z}function _r(E,z,tt){z.isScene!==!0&&(z=we);let J=kt.get(E),j=w.state.lights,St=w.state.shadowsArray,Ct=j.state.version,vt=at.getParameters(E,j.state,St,z,tt,w.state.lightProbeGridArray),At=at.getProgramCacheKey(vt),Dt=J.programs;J.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?z.environment:null,J.fog=z.fog;let qt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;J.envMap=L.get(E.envMap||J.environment,qt),J.envMapRotation=J.environment!==null&&E.envMap===null?z.environmentRotation:E.envMapRotation,Dt===void 0&&(E.addEventListener("dispose",ue),Dt=new Map,J.programs=Dt,J.programVariants=new Map);let ne=Dt.get(At);if(ne!==void 0){if(J.currentProgram===ne&&J.lightsStateVersion===Ct)return ou(E,vt),ne}else vt.uniforms=at.getUniforms(E),D!==null&&E.isNodeMaterial&&D.build(E,tt,vt),E.onBeforeCompile(vt,C),ne=at.acquireProgram(vt,At),Dt.set(At,ne),J.uniforms=vt.uniforms;let It=J.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(It.clippingPlanes=it.uniform),ou(E,vt),J.needsLights=$p(E),J.lightsStateVersion=Ct,J.needsLights&&(It.ambientLightColor.value=j.state.ambient,It.lightProbe.value=j.state.probe,It.sunLights.value=j.state.sun,It.sunLightShadows.value=j.state.sunShadow,It.directionalLights.value=j.state.directional,It.directionalLightShadows.value=j.state.directionalShadow,It.spotLights.value=j.state.spot,It.spotLightShadows.value=j.state.spotShadow,It.rectAreaLights.value=j.state.rectArea,It.ltc_1.value=j.state.rectAreaLTC1,It.ltc_2.value=j.state.rectAreaLTC2,It.pointLights.value=j.state.point,It.pointLightShadows.value=j.state.pointShadow,It.hemisphereLights.value=j.state.hemi,It.sunShadowMatrix.value=j.state.sunShadowMatrix,It.sunShadowCascade.value=j.state.sunShadowCascade,It.directionalShadowMatrix.value=j.state.directionalShadowMatrix,It.spotLightMatrix.value=j.state.spotLightMatrix,It.spotLightMap.value=j.state.spotLightMap,It.pointShadowMatrix.value=j.state.pointShadowMatrix),J.numLightProbeGrids=ru(w.state.lightProbeGridArray),J.currentProgram=ne,J.uniformsList=null,ne}function qp(E,z,tt,J,j){let St=kt.get(E),Ct=St.currentProgram.id+","+J+","+j,vt=St.programVariants.get(Ct);return vt===void 0?(vt=_r(E,z,tt),St.programVariants.set(Ct,vt)):(St.currentProgram=vt,St.uniformsList=null,St.outputColorSpace=J,St.toneMapping=j),vt}function au(E){if(E.uniformsList===null){let z=E.currentProgram.getUniforms();E.uniformsList=ar.seqWithValue(z.seq,E.uniforms)}return E.uniformsList}function ou(E,z){let tt=kt.get(E);tt.outputColorSpace=z.outputColorSpace,tt.batching=z.batching,tt.batchingColor=z.batchingColor,tt.instancing=z.instancing,tt.instancingColor=z.instancingColor,tt.instancingMorph=z.instancingMorph,tt.skinning=z.skinning,tt.morphTargets=z.morphTargets,tt.morphNormals=z.morphNormals,tt.morphColors=z.morphColors,tt.morphTargetsCount=z.morphTargetsCount,tt.numClippingPlanes=z.numClippingPlanes,tt.numIntersection=z.numClipIntersection,tt.vertexAlphas=z.vertexAlphas,tt.vertexTangents=z.vertexTangents,tt.toneMapping=z.toneMapping}function Yp(E,z,tt,J,j){z.isScene!==!0&&(z=we),Wt.resetTextureUnits();let St=z.fog,Ct=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?z.environment:null,vt=W===null?C.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:se.workingColorSpace,At=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,Dt=L.get(J.envMap||Ct,At),qt=J.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,ne=!!tt.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),It=!!tt.morphAttributes.position,ie=!!tt.morphAttributes.normal,Re=!!tt.morphAttributes.color,ge=ti;J.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(ge=C.toneMapping);let pe=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,qe=pe!==void 0?pe.length:0,Pt=kt.get(J),sn=w.state.lights;if(Gt===!0&&(jt===!0||E!==q)){let be=E===q&&J.id===B;it.setState(J,E,be)}let ce=!1,ts=!1;J.version===Pt.__version?Pt.needsLights&&Pt.lightsStateVersion!==sn.state.version||j.isBatchedMesh&&Pt.batching===!1||!j.isBatchedMesh&&Pt.batching===!0||j.isBatchedMesh&&Pt.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&Pt.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&Pt.instancing===!1||!j.isInstancedMesh&&Pt.instancing===!0||j.isSkinnedMesh&&Pt.skinning===!1||!j.isSkinnedMesh&&Pt.skinning===!0||j.isInstancedMesh&&Pt.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Pt.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Pt.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Pt.instancingMorph===!1&&j.morphTexture!==null||Pt.envMap!==Dt||J.fog===!0&&Pt.fog!==St||Pt.numClippingPlanes!==void 0&&(Pt.numClippingPlanes!==it.numPlanes||Pt.numIntersection!==it.numIntersection)||Pt.vertexAlphas!==qt||Pt.vertexTangents!==ne||Pt.morphTargets!==It||Pt.morphNormals!==ie||Pt.morphColors!==Re||Pt.morphTargetsCount!==qe||Pt.numLightProbeGrids!==ru(w.state.lightProbeGridArray)?ce=!0:(Pt.outputColorSpace!==vt||Pt.toneMapping!==ge)&&(ts=!0):(ce=!0,Pt.__version=J.version);let Ye=Pt.currentProgram;(ce===!0||ts===!0)&&(Ye=ts===!0?qp(J,z,j,vt,ge):_r(J,z,j),D&&J.isNodeMaterial&&D.onUpdateProgram(J,Ye,Pt));let La=!1,Ni=!1,es=!1,oe=Ye.getUniforms(),We=Pt.uniforms;if(bt.useProgram(Ye.program)&&(La=!0,Ni=!0,es=!0),J.id!==B&&(B=J.id,Ni=!0),La||q!==E){bt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),oe.setValue(X,"projectionMatrix",E.projectionMatrix),oe.setValue(X,"viewMatrix",E.matrixWorldInverse);let Be=oe.map.cameraPosition;Be!==void 0&&Be.setValue(X,Xt.setFromMatrixPosition(E.matrixWorld)),Me.logarithmicDepthBuffer&&oe.setValue(X,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&oe.setValue(X,"isOrthographic",E.isOrthographicCamera===!0),q!==E&&(q=E,Ni=!0,es=!0)}if(Pt.needsLights&&(sn.state.sunShadowMap.length>0&&oe.setValue(X,"sunShadowMap",sn.state.sunShadowMap,Wt),sn.state.directionalShadowMap.length>0&&oe.setValue(X,"directionalShadowMap",sn.state.directionalShadowMap,Wt),sn.state.spotShadowMap.length>0&&oe.setValue(X,"spotShadowMap",sn.state.spotShadowMap,Wt),sn.state.pointShadowMap.length>0&&oe.setValue(X,"pointShadowMap",sn.state.pointShadowMap,Wt)),j.isSkinnedMesh){oe.setOptional(X,j,"bindMatrix"),oe.setOptional(X,j,"bindMatrixInverse");let be=j.skeleton;be&&(be.boneTexture===null&&be.computeBoneTexture(),oe.setValue(X,"boneTexture",be.boneTexture,Wt))}j.isBatchedMesh&&(oe.setOptional(X,j,"batchingTexture"),oe.setValue(X,"batchingTexture",j._matricesTexture,Wt),oe.setOptional(X,j,"batchingIdTexture"),oe.setValue(X,"batchingIdTexture",j._indirectTexture,Wt),oe.setOptional(X,j,"batchingColorTexture"),j._colorsTexture!==null&&oe.setValue(X,"batchingColorTexture",j._colorsTexture,Wt));let zn=tt.morphAttributes;if((zn.position!==void 0||zn.normal!==void 0||zn.color!==void 0)&&rt.update(j,tt,Ye),(Ni||Pt.receiveShadow!==j.receiveShadow)&&(Pt.receiveShadow=j.receiveShadow,oe.setValue(X,"receiveShadow",j.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&z.environment!==null&&(We.envMapIntensity.value=z.environmentIntensity),We.dfgLUT!==void 0&&(We.dfgLUT.value=yy()),Ni){if(oe.setValue(X,"toneMappingExposure",C.toneMappingExposure),Pt.needsLights&&Zp(We,es),St&&J.fog===!0&&gt.refreshFogUniforms(We,St),gt.refreshMaterialUniforms(We,J,N,ut,w.state.transmissionRenderTarget[E.id]),Pt.needsLights&&Pt.numLightProbeGrids>0){let be=M,Be=0;for(let di of w.state.lightProbeGridArray)di.texture!==null&&(be.textures[Be]=di.texture,be.min[Be]=di.boundingBox.min,be.max[Be]=di.boundingBox.max,be.resolution[Be]=di.resolution,Be++);for(let di in be)be[di].length=Be;We.probesSH.value=be.textures,We.probesMin.value=be.min,We.probesMax.value=be.max,We.probesResolution.value=be.resolution}ar.upload(X,au(Pt),We,Wt)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(ar.upload(X,au(Pt),We,Wt),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&oe.setValue(X,"center",j.center),oe.setValue(X,"modelViewMatrix",j.modelViewMatrix),oe.setValue(X,"normalMatrix",j.normalMatrix),oe.setValue(X,"modelMatrix",j.matrixWorld),J.uniformsGroups!==void 0){let be=J.uniformsGroups;for(let Be=0,di=be.length;Be<di;Be++){let cu=be[Be];Ut.update(cu,Ye),Ut.bind(cu,Ye)}}return Ye}function Zp(E,z){E.ambientLightColor.needsUpdate=z,E.lightProbe.needsUpdate=z,E.sunLights.needsUpdate=z,E.sunLightShadows.needsUpdate=z,E.directionalLights.needsUpdate=z,E.directionalLightShadows.needsUpdate=z,E.pointLights.needsUpdate=z,E.pointLightShadows.needsUpdate=z,E.spotLights.needsUpdate=z,E.spotLightShadows.needsUpdate=z,E.rectAreaLights.needsUpdate=z,E.hemisphereLights.needsUpdate=z}function $p(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(E,z,tt){let J=kt.get(E);J.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),kt.get(E.texture).__webglTexture=z,kt.get(E.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:tt,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,z){let tt=kt.get(E);tt.__webglFramebuffer=z,tt.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(E,z=0,tt=0){W=E,O=z,k=tt;let J=null,j=!1,St=!1;if(E){let vt=kt.get(E);if(vt.__useDefaultFramebuffer!==void 0){bt.bindFramebuffer(X.FRAMEBUFFER,vt.__webglFramebuffer),Z.copy(E.viewport),st.copy(E.scissor),ct=E.scissorTest,bt.viewport(Z),bt.scissor(st),bt.setScissorTest(ct),B=-1;return}else if(vt.__webglFramebuffer===void 0)Wt.setupRenderTarget(E);else if(vt.__hasExternalTextures)Wt.rebindTextures(E,kt.get(E.texture).__webglTexture,kt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let qt=E.depthTexture;if(vt.__boundDepthTexture!==qt){if(qt!==null&&kt.has(qt)&&(E.width!==qt.image.width||E.height!==qt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Wt.setupDepthRenderbuffer(E)}}let At=E.texture;(At.isData3DTexture||At.isDataArrayTexture||At.isCompressedArrayTexture)&&(St=!0);let Dt=kt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Dt[z])?J=Dt[z][tt]:J=Dt[z],j=!0):E.samples>0&&Wt.useMultisampledRTT(E)===!1?J=kt.get(E).__webglMultisampledFramebuffer:Array.isArray(Dt)?J=Dt[tt]:J=Dt,Z.copy(E.viewport),st.copy(E.scissor),ct=E.scissorTest}else Z.copy(Q).multiplyScalar(N).floor(),st.copy(ft).multiplyScalar(N).floor(),ct=Ft;if(tt!==0&&(J=P),bt.bindFramebuffer(X.FRAMEBUFFER,J)&&bt.drawBuffers(E,J),bt.viewport(Z),bt.scissor(st),bt.setScissorTest(ct),j){let vt=kt.get(E.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+z,vt.__webglTexture,tt)}else if(St){let vt=z;for(let At=0;At<E.textures.length;At++){let Dt=kt.get(E.textures[At]);X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0+At,Dt.__webglTexture,tt,vt)}}else if(E!==null&&tt!==0){let vt=kt.get(E.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,vt.__webglTexture,tt)}B=-1};function lu(E){let z=kt.get(E);return(z.__readFormat!==E.format||z.__readType!==E.type)&&(z.__readFormat=E.format,z.__readType=E.type,z.__formatReadable=Me.textureFormatReadable(E.format),z.__typeReadable=Me.textureTypeReadable(E.type)),z}this.readRenderTargetPixels=function(E,z,tt,J,j,St,Ct,vt=0){if(!(E&&E.isWebGLRenderTarget)){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=kt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ct!==void 0&&(At=At[Ct],Array.isArray(At)&&(At=At[0])),At){bt.bindFramebuffer(X.FRAMEBUFFER,At);try{let Dt=E.textures[vt],qt=Dt.format,ne=Dt.type;E.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+vt);let It=lu(Dt);if(It.__formatReadable===!1){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(It.__typeReadable===!1){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=E.width-J&&tt>=0&&tt<=E.height-j&&X.readPixels(z,tt,J,j,mt.convert(qt),mt.convert(ne),St)}finally{let Dt=W!==null?kt.get(W).__webglFramebuffer:null;bt.bindFramebuffer(X.FRAMEBUFFER,Dt)}}},this.readRenderTargetPixelsAsync=async function(E,z,tt,J,j,St,Ct,vt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=kt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ct!==void 0&&(At=At[Ct],Array.isArray(At)&&(At=At[0])),At)if(z>=0&&z<=E.width-J&&tt>=0&&tt<=E.height-j){bt.bindFramebuffer(X.FRAMEBUFFER,At);let Dt=E.textures[vt],qt=Dt.format,ne=Dt.type;E.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+vt);let It=lu(Dt);if(It.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(It.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ie=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,ie),X.bufferData(X.PIXEL_PACK_BUFFER,St.byteLength,X.STREAM_READ),X.readPixels(z,tt,J,j,mt.convert(qt),mt.convert(ne),0),X.bindBuffer(X.PIXEL_PACK_BUFFER,null);let Re=W!==null?kt.get(W).__webglFramebuffer:null;bt.bindFramebuffer(X.FRAMEBUFFER,Re);let ge=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await yd(X,ge,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,ie),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,St),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),X.deleteBuffer(ie),X.deleteSync(ge),St}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,z=null,tt=0){let J=Math.pow(2,-tt),j=Math.floor(E.image.width*J),St=Math.floor(E.image.height*J),Ct=z!==null?z.x:0,vt=z!==null?z.y:0;Wt.setTexture2D(E,0),X.copyTexSubImage2D(X.TEXTURE_2D,tt,0,0,Ct,vt,j,St),bt.unbindTexture()},this.copyTextureToTexture=function(E,z,tt=null,J=null,j=0,St=0){let Ct,vt,At,Dt,qt,ne,It,ie,Re,ge=E.isCompressedTexture?E.mipmaps[St]:E.image;if(tt!==null)Ct=tt.max.x-tt.min.x,vt=tt.max.y-tt.min.y,At=tt.isBox3?tt.max.z-tt.min.z:1,Dt=tt.min.x,qt=tt.min.y,ne=tt.isBox3?tt.min.z:0;else{let oe=Math.pow(2,-j);Ct=Math.floor(ge.width*oe),vt=Math.floor(ge.height*oe),E.isDataArrayTexture?At=ge.depth:E.isData3DTexture?At=Math.floor(ge.depth*oe):At=1,Dt=0,qt=0,ne=0}J!==null?(It=J.x,ie=J.y,Re=J.z):(It=0,ie=0,Re=0);let pe=mt.convert(z.format),qe=mt.convert(z.type),Pt;z.isData3DTexture?(Wt.setTexture3D(z,0),Pt=X.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(Wt.setTexture2DArray(z,0),Pt=X.TEXTURE_2D_ARRAY):(Wt.setTexture2D(z,0),Pt=X.TEXTURE_2D),bt.activeTexture(X.TEXTURE0),bt.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,z.flipY),bt.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),bt.pixelStorei(X.UNPACK_ALIGNMENT,z.unpackAlignment);let sn=bt.getParameter(X.UNPACK_ROW_LENGTH),ce=bt.getParameter(X.UNPACK_IMAGE_HEIGHT),ts=bt.getParameter(X.UNPACK_SKIP_PIXELS),Ye=bt.getParameter(X.UNPACK_SKIP_ROWS),La=bt.getParameter(X.UNPACK_SKIP_IMAGES);bt.pixelStorei(X.UNPACK_ROW_LENGTH,ge.width),bt.pixelStorei(X.UNPACK_IMAGE_HEIGHT,ge.height),bt.pixelStorei(X.UNPACK_SKIP_PIXELS,Dt),bt.pixelStorei(X.UNPACK_SKIP_ROWS,qt),bt.pixelStorei(X.UNPACK_SKIP_IMAGES,ne);let Ni=E.isDataArrayTexture||E.isData3DTexture,es=z.isDataArrayTexture||z.isData3DTexture;if(E.isDepthTexture){let oe=kt.get(E),We=kt.get(z),zn=kt.get(oe.__renderTarget),be=kt.get(We.__renderTarget);bt.bindFramebuffer(X.READ_FRAMEBUFFER,zn.__webglFramebuffer),bt.bindFramebuffer(X.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let Be=0;Be<At;Be++)Ni&&(X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,kt.get(E).__webglTexture,j,ne+Be),X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,kt.get(z).__webglTexture,St,Re+Be)),X.blitFramebuffer(Dt,qt,Dt+Ct,qt+vt,It,ie,It+Ct,ie+vt,X.DEPTH_BUFFER_BIT,X.NEAREST);bt.bindFramebuffer(X.READ_FRAMEBUFFER,null),bt.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else if(j!==0||E.isRenderTargetTexture||kt.has(E)){let oe=kt.get(E),We=kt.get(z);bt.bindFramebuffer(X.READ_FRAMEBUFFER,I),bt.bindFramebuffer(X.DRAW_FRAMEBUFFER,U);for(let zn=0;zn<At;zn++)Ni?X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,oe.__webglTexture,j,ne+zn):X.framebufferTexture2D(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,oe.__webglTexture,j),es?X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,We.__webglTexture,St,Re+zn):X.framebufferTexture2D(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,We.__webglTexture,St),j!==0?X.blitFramebuffer(Dt,qt,Dt+Ct,qt+vt,It,ie,It+Ct,ie+vt,X.COLOR_BUFFER_BIT,X.NEAREST):es?X.copyTexSubImage3D(Pt,St,It,ie,Re+zn,Dt,qt,Ct,vt):X.copyTexSubImage2D(Pt,St,It,ie,Dt,qt,Ct,vt);bt.bindFramebuffer(X.READ_FRAMEBUFFER,null),bt.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else es?E.isDataTexture||E.isData3DTexture?X.texSubImage3D(Pt,St,It,ie,Re,Ct,vt,At,pe,qe,ge.data):z.isCompressedArrayTexture?X.compressedTexSubImage3D(Pt,St,It,ie,Re,Ct,vt,At,pe,ge.data):X.texSubImage3D(Pt,St,It,ie,Re,Ct,vt,At,pe,qe,ge):E.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,St,It,ie,Ct,vt,pe,qe,ge.data):E.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,St,It,ie,ge.width,ge.height,pe,ge.data):X.texSubImage2D(X.TEXTURE_2D,St,It,ie,Ct,vt,pe,qe,ge);bt.pixelStorei(X.UNPACK_ROW_LENGTH,sn),bt.pixelStorei(X.UNPACK_IMAGE_HEIGHT,ce),bt.pixelStorei(X.UNPACK_SKIP_PIXELS,ts),bt.pixelStorei(X.UNPACK_SKIP_ROWS,Ye),bt.pixelStorei(X.UNPACK_SKIP_IMAGES,La),St===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&X.generateMipmap(Pt),bt.unbindTexture()},this.initRenderTarget=function(E){kt.get(E).__webglFramebuffer===void 0&&Wt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Wt.setTextureCube(E,0):E.isData3DTexture?Wt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Wt.setTexture2DArray(E,0):Wt.setTexture2D(E,0),bt.unbindTexture()},this.resetState=function(){O=0,k=0,W=null,bt.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Dn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=se._getDrawingBufferColorSpace(t),e.unpackColorSpace=se._getUnpackColorSpace()}};var da=2048;function vy(i,t){let e=Math.ceil(i.length/4/da),n=new t(e*da*4);return n.set(i),{data:n,rows:e}}function of(i,t,e,n){let{data:s,rows:r}=vy(i,t),a=new os(s,da,r,rr,e);return a.internalFormat=n,a.minFilter=a.magFilter=Ie,a.needsUpdate=!0,a}function cf(i){let t=new DataView(i).getUint32(0,!0),e=JSON.parse(new TextDecoder().decode(new Uint8Array(i,4,t))),n=4+t,s=new Uint16Array(i,n,e.tris*3);n+=Math.ceil(s.byteLength/4)*4;let r=new Float32Array(i,n,e.verts*2);n+=r.byteLength;let a=Object.values(e.clips).reduce((d,h)=>d+h[1],0),o=e.verts*12,c=new Uint16Array(e.verts*4*a),l=new Int8Array(e.verts*4*a);for(let d=0;d<a;d++)c.set(new Uint16Array(i,n+d*o,e.verts*4),d*e.verts*4),l.set(new Int8Array(i,n+d*o+e.verts*8,e.verts*4),d*e.verts*4);return{head:e,index:s,uv:r,pos:c,nor:l}}var My=`
uniform highp usampler2D motionPos; uniform highp isampler2D motionNor;
uniform vec3 boxLo, boxSize; uniform int vertCount;
attribute vec3 moment;                               // frame, next frame, blend
ivec2 spot(float frame) { int i = int(frame + .5) * vertCount + gl_VertexID; return ivec2(i % ${da}, i / ${da}); }
vec3 posAt(float f) { return boxLo + vec3(texelFetch(motionPos, spot(f), 0).xyz) / 65535. * boxSize; }
vec3 norAt(float f) { return vec3(texelFetch(motionNor, spot(f), 0).xyz) / 127.; }
`;function lf(i,t){return i.onBeforeCompile=e=>{Object.assign(e.uniforms,t),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
`+My).replace("#include <beginnormal_vertex>","vec3 objectNormal = normalize(mix(norAt(moment.x), norAt(moment.y), moment.z));").replace("#include <begin_vertex>","vec3 transformed = mix(posAt(moment.x), posAt(moment.y), moment.z);")},i.customProgramCacheKey=()=>"crowd",i}var cr=class{constructor(t,e,n,s=0){let{head:r,index:a,uv:o,pos:c,nor:l}=cf(t);this.clips=r.clips,this.max=n;let d=new bi;d.setIndex(new me(a,1)),d.setAttribute("uv",new me(o,2)),d.setAttribute("position",new me(new Float32Array(r.verts*3),3)),d.setAttribute("normal",new me(new Float32Array(r.verts*3),3)),this.moment=new Mi(new Float32Array(n*3),3).setUsage(kn),d.setAttribute("moment",this.moment);let h=r.box[0],u=r.box[1],p={motionPos:{value:of(c,Uint16Array,qi,"RGBA16UI")},motionNor:{value:of(l,Int8Array,ta,"RGBA8I")},boxLo:{value:new H(...h)},boxSize:{value:new H(u[0]-h[0],u[1]-h[1],u[2]-h[2])},vertCount:{value:r.verts}},_=new ln({map:e,roughness:.62});s&&(_.emissive=new Lt(16777215),_.emissiveMap=e,_.emissiveIntensity=s),this.mesh=new ls(d,lf(_,p),n),this.mesh.customDepthMaterial=lf(new Ks({depthPacking:Qc}),p),this.mesh.setColorAt(0,new Lt(1,1,1)),this.mesh.instanceMatrix.setUsage(kn),this.mesh.frustumCulled=!1,this.mesh.castShadow=!0,this.mesh.count=0,this.n=0}begin(){this.n=0}add(t,e,n,s,r,a,o,c,l=!0,d=0){if(this.n>=this.max)return;let h=this.clips[a]||this.clips.walk||this.clips.still,u=this.n++,p=o/h[2]*(l?h[1]:h[1]-1),_=l?(p%h[1]+h[1])%h[1]:Math.max(0,Math.min(h[1]-1,p)),y=Math.floor(_);this.moment.setXYZ(u,h[0]+y,h[0]+(l?(y+1)%h[1]:Math.min(h[1]-1,y+1)),_-y);let g=Math.sin(r)*s,m=Math.cos(r)*s,x=Math.sin(d),v=Math.cos(d);this.mesh.instanceMatrix.array.set([m,0,-g,0,g*x,s*v,m*x,0,g*v,-s*x,m*v,0,t,e,n,1],u*16),this.mesh.instanceColor.array.set([c.r,c.g,c.b],u*3)}end(){this.mesh.count=this.n,this.mesh.instanceMatrix.needsUpdate=this.mesh.instanceColor.needsUpdate=this.moment.needsUpdate=!0}};function hf(i,t){let{head:e,index:n,uv:s,pos:r,nor:a}=cf(i),[o,c]=e.box,l=new Te,d=new Float32Array(e.verts*3),h=new Float32Array(e.verts*3);for(let u=0;u<e.verts;u++)for(let p=0;p<3;p++)d[u*3+p]=o[p]+r[u*4+p]/65535*(c[p]-o[p]),h[u*3+p]=a[u*4+p]/127;return l.setIndex(new me(n.slice(),1)),l.setAttribute("position",new me(d,3)),l.setAttribute("normal",new me(h,3)),l.setAttribute("uv",new me(s.slice(),2)),t.flipY=!1,t.needsUpdate=!0,{geometry:l,material:new ln({map:t,roughness:.62})}}var Sy=["asphalt","paving","paint","concrete","steel","resin","shell","brood","queen","glow"];function uf(i){let t=i;return()=>(t=t*16807%2147483647,t/2147483647)}var Tt=(i,t=1)=>{let e=new Lt(i);return[e.r*t,e.g*t,e.b*t]},Cl=class{constructor(){this.sets={}}quad(t,e,n,s,r,a,o=[1,1,1],c=o){let l=this.sets[t]||(this.sets[t]={p:[],u:[],c:[],i:[]}),d=l.p.length/3;l.p.push(...e,...n,...s,...r),l.u.push(a[0],a[1],a[2],a[1],a[2],a[3],a[0],a[3]),l.c.push(...c,...c,...o,...o),l.i.push(d,d+1,d+2,d,d+2,d+3)}box(t,e,n,s,r,a,o,c,l=c){let d=e-r/2,h=e+r/2,u=s+o/2,p=s-o/2,_=n+a,y=[0,0,1,1];this.quad(t,[d,n,u],[h,n,u],[h,_,u],[d,_,u],y,c,l),this.quad(t,[h,n,p],[d,n,p],[d,_,p],[h,_,p],y,c,l),this.quad(t,[h,n,u],[h,n,p],[h,_,p],[h,_,u],y,c,l),this.quad(t,[d,n,p],[d,n,u],[d,_,u],[d,_,p],y,c,l),this.quad(t,[d,_,u],[h,_,u],[h,_,p],[d,_,p],y,c)}flat(t,e,n,s,r,a,o,c){this.quad(t,[e,a,s],[n,a,s],[n,a,r],[e,a,r],o?[e/o,-s/o,n/o,-r/o]:[0,0,1,1],c)}skin(t,e,n,s=n,r=4,a=null){let o=this.sets[t]||(this.sets[t]={p:[],u:[],c:[],i:[]}),c=o.p.length/3,l=e[0].length;e.forEach((d,h)=>d.forEach((u,p)=>{let _=h/(e.length-1);o.p.push(...u),o.u.push(p/(l-1)*2,a?a(h):h*2/r),o.c.push(...n.map((y,g)=>y+(s[g]-y)*_))}));for(let d=0;d<e.length-1;d++)for(let h=0;h<l-1;h++){let u=c+d*l+h,p=u+1,_=u+l,y=_+1;o.i.push(u,_,p,p,_,y)}}tube(t,e,n,s,r=7,a=null){let o=e.map(l=>new H(l[0],l[1],l[2])),c=new H(0,0,1);this.skin(t,o.map((l,d)=>{let h=new H().subVectors(o[Math.min(o.length-1,d+1)],o[Math.max(0,d-1)]).normalize(),u=new H().crossVectors(h,Math.abs(h.z)>.9?new H(1,0,0):c).normalize(),p=new H().crossVectors(h,u);return Array.from({length:r+1},(_,y)=>{let g=-y/r*Math.PI*2,m=e[d][3];return[l.x+(u.x*Math.cos(g)+p.x*Math.sin(g))*m,l.y+(u.y*Math.cos(g)+p.y*Math.sin(g))*m,l.z+(u.z*Math.cos(g)+p.z*Math.sin(g))*m]})}),n,s,4,a)}horn(t,e,n,s,r,a,o,c,l){this.tube(t,Array.from({length:7},(d,h)=>{let u=h/6;return[e+a*u*u,s*Math.sin(u*1.45)/Math.sin(1.45),n+o*u*u,r*(1-u*.94)]}),c,l)}egg(t,e,n,s,r,a,o,c,l,d=8){this.skin(t,Array.from({length:6},(h,u)=>{let p=-1.57+u/5*3.14;return Array.from({length:d+1},(_,y)=>{let g=y/d*Math.PI*2;return[e+Math.cos(g)*Math.cos(p)*r,n+Math.sin(p)*a,s+Math.sin(g)*Math.cos(p)*o]})}),c,l)}drum(t,e,n,s,r,a,o,c,l=12){this.tube(t,[[e,n,s,r],[e,n+a,s,r]],o,c,l),this.egg(t,e,n+a,s,r,r*.22,r,c||o,c,l)}meshes(t){return Object.entries(this.sets).map(([e,n])=>{let s=new Te;s.setAttribute("position",new de(n.p,3)),s.setAttribute("uv",new de(n.u,2)),s.setAttribute("color",new de(n.c,3)),s.setIndex(n.i),s.computeVertexNormals();let r=new ae(s,t(e));return r.castShadow=!Sy.includes(e),r.receiveShadow=!0,r})}};var df=3,Il=class{constructor(t,e,n,s){this.scene=t,this.blocks=Array.from({length:df},(r,a)=>{let o=new Je,c=new Cl,l=[],d=(h,u,p,_,y,g=0,m=1)=>{let x=s[h];if(!x)return!1;let v=new ae(x.geometry,x.material);return v.position.set(u,.1,p),v.scale.set(_*m,_,_),v.rotation.set(0,y,g),v.castShadow=v.receiveShadow=!0,o.add(v),!0};return d.has=h=>!!s[h],e.build({rnd:uf(911+a*377),pile:c,lights:l,place:d,nth:a},e),this.built=c.meshes(n),o.add(...this.built),o.userData={lights:l,own:this.built},t.add(o),o})}roll(t){let e=56*df;this.blocks.forEach((n,s)=>{n.position.z=((t-s*56)%e+e)%e-e+56+40})}crossings(){return this.blocks.map(t=>t.position.z-13/2)}lights(){return this.blocks.flatMap(t=>t.userData.lights.map(e=>[e[0],e[1],e[2],e[3]+t.position.z,e[4],e[5]]))}clear(){for(let t of this.blocks)this.scene.remove(t),t.userData.own.forEach(e=>e.geometry.dispose())}};var hr=Tt("#a39d8f"),ff=Tt("#98a1ad"),wh=Tt("#252a33"),by="#a9d4ff",Ey=.55;function Pl(i,t){let e=new zr(i.map(r=>new H(...r)),!1,"centripetal"),n=e.getLength(),s=Math.max(3,Math.ceil(n/t));return{long:n,spots:e.getSpacedPoints(s)}}var pf=i=>Math.min(1,.35+5*i,.12+3*(1-i));function ii(i,t,e,n=ff,s=9){let{long:r,spots:a}=Pl(t,e*1.5),o=a.length-1;i.tube("hose",a.map((c,l)=>[c.x,c.y,c.z,e*pf(l/o)]),n,n,s,c=>c/o*r/(e*Ey))}function Ll(i,t,e){let{spots:n}=Pl(t,.55),s=n.length-1;i.tube("oil",n.map((r,a)=>[r.x,r.y,r.z,e*(1-.75*a/s)]),wh,wh,5)}var wy=[.98,1,.74,.7,.76,1,.97],Ty=[.8,.86,.8];function Ri(i,t,e,n,s=1.5,r=9){let{spots:a}=Pl(t,e*.27),o=a.length-1,c=d=>e*pf(d/o),l=(d,h,u,p)=>{let _=a.slice(h,h+u.length);_.length>1&&i.tube(d,_.map((y,g)=>[y.x,y.y,y.z,c(h+g)*u[g]]),p,p,r,y=>y*(d==="hose"?1.5:.16))};for(let d=0;d<o;d+=8){l("bone",d,wy,hr),l("hose",d+6,Ty,wh);let h=a[Math.min(o,d+3)],u=a[Math.max(0,d-1)],p=c(d),_=p*s,y=new H().subVectors(h,u).normalize(),g=new H().crossVectors(y,n).normalize();for(let[m,x]of[[g,1],[g.clone().negate(),1],[n,1.25]]){let v=S=>h.clone().addScaledVector(m,p*.6+_*x*S).addScaledVector(y,-_*.35*S),M=v(0),A=v(.55),w=v(.88),f=v(1);i.tube("bone",[[M.x,M.y,M.z,p*.34],[A.x,A.y,A.z,p*.15],[w.x,w.y,w.z,p*.19],[f.x,f.y,f.z,p*.05]],hr,hr,6,S=>S*.2)}}}function vs(i,t,e,n,s,r,a,o,c){let l=r-a,d=new H(-n,.25,0).normalize(),h=()=>r-1-t()*(l-2),u=_=>s-n*(3.6*_),p=Math.max(1,Math.round(l/9*c));for(let _=0;_<p;_++){let y=h(),g=(t()-.5)*7,m=o*(.75+t()*.35),x=.34+t()*.16;Ri(i,[[s+n*1.6,m+.5,y+g],[s-n*.35,m+.2,y+g*.9],[s-n*.55,m*.62,y+g*.25],[s-n*.5,m*.3,y-g*.15],[u(.35),.5,y],[u(.7),.25,y+g*.4],[u(.95),.05,y+g*.9]],x,d,1.6+t()*1.1),e.push(["glow",s-n*1.2,m*.5,y,by,3])}for(let _=0;_<Math.round(l/3.2*c);_++){let y=h(),g=(t()-.5)*9,m=o*(.35+t()*.6),x=.16+t()*t()*.32,v=.25+t()*.72;ii(i,[[s+n*.8,m,y+g],[s-n*.5,m+.25,y+g*.92],[s-n*(.6+t()*.7),m*.55,y+g*.5],[s-n*.45,1,y],[u(v*.6),x*.9,y-g*.2],[u(v),x*.8,y-g*.55],[u(v*.7),x*.7,y-g*1.05],[s-n*.1,.1,y-g*1.2]],x,t()<.3?hr:ff)}for(let _=0;_<Math.round(l*1.5*c);_++){let y=h(),g=t()*o,m=(t()-.5)*5;Ll(i,t()<.55?[[s-n*.05,g+1.5,y],[s-n*.2,g*.7,y+m*.4],[s-n*.12,g*.4,y+m*.7],[s-n*.3,.1,y+m]]:[[s-n*.1,1.2,y],[s-n*.6,.24,y+m*.3],[u(.6),.2,y+m*.5],[u(.9+t()*.3),.06,y+m]],.05+t()*.1)}}function Dl(i,t,e,n=6,s=2.7){for(let r of[-1,1]){let a=8.6+3.6*.72,o=e-s*(n-1);Ri(i,[[r*a,.1,e+3.4],[r*a,.55,e+1],[r*(a+.15),.7,(e+o)/2],[r*a,.5,o-1],[r*a,.1,o-3.4]],.5,new H(-r,.3,0).normalize(),1.4);for(let c=0;c<n;c++){let l=e-c*s,d=.72+.28*Math.sin((c+.5)/n*Math.PI),h=7.6*d,u=(t()-.5)*.7,p=[[a,.6,.42],[a+.95,h*.3,.4],[a+.85,h*.62,.33],[a-.35,h*.88,.24],[a-2.1,h,.14],[a-3.5,h*.97,.03]],{spots:_}=Pl(p.map(([g,m])=>[r*g,m,l+u*m/h]),.45),y=_.length-1;i.tube("bone",_.map((g,m)=>{let x=m/y*5,v=Math.min(4,Math.floor(x));return[g.x,g.y,g.z,p[v][2]+(p[v+1][2]-p[v][2])*(x-v)]}),hr,hr,9,g=>g*.12);for(let g=0;g<3;g++){let m=h*(.35+t()*.5),x=h*(.3+t()*.5);c<n-1&&Ll(i,[[r*(a+.75),m,l],[r*(a+.55),Math.min(m,x)-.7,l-s/2],[r*(a+.75),x,l-s]],.07+t()*.07)}}for(let c=0;c<3;c++)ii(i,[[r*(a+.6),.3,e+4],[r*(a-.9+c*.6),.5+t(),e-1],[r*(a+.9-c*.7),.9+t()*1.4,(e+o)/2],[r*(a-.6+c*.4),.5,o],[r*(a+.4),.2,o-4]],.2+t()*.12)}}function mf(i){let t=s=>{let r=document.createElement("canvas"),a=r.getContext("2d");r.width=8,r.height=64,s(a);let o=new Mn(r);return o.wrapS=o.wrapT=dn,o},e=t(s=>{let r=s.createLinearGradient(0,0,0,64);r.addColorStop(0,"#0c0e12"),r.addColorStop(.16,"#5d636c"),r.addColorStop(.5,"#ffffff"),r.addColorStop(.84,"#5d636c"),r.addColorStop(1,"#0c0e12"),s.fillStyle=r,s.fillRect(0,0,8,64)});e.colorSpace=Ge;let n=t(s=>{for(let r=0;r<64;r++){let a=Math.cos((r+.5)/64*Math.PI)*.85;s.fillStyle=`rgb(128,${128+a*110},${255*Math.sqrt(1-a*a*.74)})`,s.fillRect(0,r,8,1)}});return new ln({vertexColors:!0,map:e,normalMap:n,color:i,roughness:.3,metalness:.15})}var Ay=Tt("#2b3036"),Th=Tt("#5a646b"),gf=Tt("#6b4533"),Nl={outpost_hut:{h:4.6,out:5,yaw:[.25,Math.PI+.25],stand(i,t,e,n){i.box("plaster",t,0,e,6.4,3.2,8,[.8,.85,.8],[.5,.5,.5]),i.box("flat",t,3.2,e,7.4,.35,9,Tt("#5d6468")),i.box("flat",t-n*3.25,.1,e+2,.12,2.3,1.3,Tt("#39434a")),i.box("glow",t-n*3.25,1.3,e-1.6,.12,1.1,2.4,Tt("#ffd890"))}},neon_tower:{h:15,out:8,stand(){}},spire:{h:24,out:11,stand(i,t,e,n){for(let s=0;s<5;s++){let r=s/5*6.28,a=17+s*3%5*2,o=(c,l)=>[t+Math.cos(r+c*1.9)*(3.6-2.6*c),l,e+Math.sin(r+c*1.9)*(3.6-2.6*c)];Ri(i,[o(-.15,0),o(.1,a*.2),o(.4,a*.45),o(.7,a*.72),o(1,a)],.85-s*.05,new H(Math.cos(r+1),.2,Math.sin(r+1)).normalize(),1.7),ii(i,[o(-.5,.2),o(-.1,a*.12),o(.75,a*.34),o(1.2,a*.55),o(.9,a*.8)],.34)}}},factory_arm:{h:7,out:3.6,yaw:[Math.PI+.35,-.35],stand(i,t,e,n){i.drum("flat",t,0,e,1.5,.9,Th),i.tube("flat",[[t,.9,e,.7],[t+n,4.6,e,.55]],gf),i.tube("flat",[[t+n,4.6,e,.5],[t-n*3,6.2,e,.36]],gf),i.tube("flat",[[t-n*3,6.2,e,.3],[t-n*3.6,4.2,e,.2]],Th)}},reactor_core:{h:8,out:6.5,stand(i,t,e){i.drum("flat",t,0,e,3.2,1.2,Th),i.egg("oil",t,4.2,e,2.7,3.2,2.7,Tt("#252a33"),Tt("#39404c"),14);for(let n=0;n<6;n++){let s=n*1.05,r=Math.cos(s),a=Math.sin(s);ii(i,[[t+r*3,.6,e+a*3],[t+r*4.2,3.4,e+a*4.2],[t+r*2.4,6.6,e+a*2.4],[t,7.6,e]],.34)}}},pod:{h:3.4,out:2,stand(i,t,e){i.drum("flat",t,0,e,1.05,.6,Ay),i.egg("glow",t,2,e,.7,1.3,.7,Tt("#8fa9b4"),Tt("#4c5c66"))}},hive_gate:{h:16,out:3,across:!0,wide:1.4,stand(i,t,e){for(let n of[-1,1])for(let s=0;s<6;s++){let r=s*1.05,a=1.5;ii(i,[[n*(8.6+2.4)+Math.cos(r)*a,0,e+Math.sin(r)*a],[n*(8.6+1.9)+Math.cos(r)*a*.7,7,e+Math.sin(r)*a*.7],[n*(8.6+.8),13.5,e+Math.sin(r)*.5]],.55)}Ri(i,[[-8.6-1.6,12.6,e],[-8.6*.5,14.6,e],[0,15.2,e],[8.6*.5,14.6,e],[8.6+1.6,12.6,e]],.8,new H(0,1,0),1.6)}},shell_spikes:{h:6,out:3.4,stand(i,t,e,n){for(let s=0;s<5;s++)i.horn("bone",t+(s-2)*.8,e+(s%2?.8:-.8),3.4+s*7%4,.4,(s-2)*.7,s%2*1.2,Tt("#4d4a44"),Tt("#a39d8f"))}},egg_cluster:{h:2.2,out:2.6,tint:"#5f6064",wet:.24,stand(i,t,e){for(let n=0;n<9;n++){let s=n*2.4,r=.5*Math.sqrt(n);i.egg("flat",t+Math.cos(s)*r,.8+(1-r/1.6)*.6,e+Math.sin(s)*r,.42,.62,.42,Tt("#3f3933"),Tt("#7d7468"))}}},queen_heart:{h:13,out:9,stand(i,t,e,n){i.egg("oil",t,6,e,2.6,4.6,2.4,Tt("#252a33"),Tt("#39404c"),14);for(let s=0;s<8;s++){let r=s/8*6.28,a=Math.cos(r),o=Math.sin(r);Ri(i,[[t+a*2,.2,e+o*2],[t+a*4,4,e+o*4],[t+a*3.6,8.5,e+o*3.6],[t+a*.8,12,e+o*.8]],.36,new H(a,0,o))}}}};function En(i,t,e,n,s,r=0){let a=Nl[e],o=a.across?0:n*(8.6+a.out),c=a.across?0:a.yaw?a.yaw[n<0?0:1]:n<0?.7:-.7;i(e,o,s,a.h,c+r,0,a.wide)||a.stand(t,o,s,n)}var _f=9.6,Fl=3.2,wn=4.6,Ry=[-6,-24,-39],xf=["brick","office","stone","plaster"],Cy=["#5f5a53","#4d5257","#625a4e","#5b605b"],Ul=["#ff3d8b","#35e0ff","#ffb02e","#8a5bff","#4dff9a"],jb=Tt("#6d5a49"),Qb=Tt("#8a7f5a");function Ms(i,t,e,n,s,r,a,o,c=xf,l=.6){let d=c[Math.floor(t()*c.length)],h=.86+t()*.28,u=t()*.08,p=[h+u,h,h-u],_=p.map(W=>W*.55),y=t()<l,g=y?wn:0,m=g+a*Fl,x=n+e*o,v=Math.floor(t()*3)/3,M=W=>W/_f,A=a*Fl/_f,w=W=>Math.max(1,Math.round(M(W)*3))/3,f=(W,B,q,Z)=>{let st=p.map(V=>V*Z),ct=_.map(V=>V*Z);i.quad(d,[W[0],g,W[1]],[B[0],g,B[1]],[B[0],m,B[1]],[W[0],m,W[1]],[v,0,v+w(q),A],st,ct)},S=s-r,R=e<0?[[n,s],[n,r]]:[[n,r],[n,s]];f(R[0],R[1],S,1);let C=e<0?[[x,s],[n,s]]:[[n,s],[x,s]];f(C[0],C[1],o,.92);let T=e<0?[[n,r],[x,r]]:[[x,r],[n,r]];if(f(T[0],T[1],o,.7),y){let W=Math.max(1,Math.round(S/(wn*2)));i.quad("shops",[R[0][0],0,R[0][1]],[R[1][0],0,R[1][1]],[R[1][0],g,R[1][1]],[R[0][0],g,R[0][1]],[0,0,W,1],[1,1,1],[.6,.6,.6]);for(let[B,q]of[C,T])i.quad("shops",[B[0],0,B[1]],[q[0],0,q[1]],[q[0],g,q[1]],[B[0],g,B[1]],[0,0,Math.max(1,Math.round(o/(wn*2))),1],[.9,.9,.9],[.55,.55,.55]);i.box("flat",(n+x)/2,g-.12,(s+r)/2,o+.5,.34,S+.5,Tt("#8d8478"))}else i.box("flat",(n+x)/2,0,(s+r)/2,o+.24,.7,S+.24,Tt("#6f675d")),i.box("flat",n-e*.02,0,(s+r)/2,.16,2.5,1.5,Tt("#3b2f28"));let D=(n+x)/2,P=(s+r)/2,I=.42,U=.75,O=Tt(Cy[Math.max(0,xf.indexOf(d))]);i.flat("roof",Math.min(n,x),Math.max(n,x),s,r,m,7,[1,1,1]),i.box("flat",n-e*-I/2+0,m-.25,P,I,U,S+.3,O),i.box("flat",x-e*I/2,m-.25,P,I,U,S+.3,O),i.box("flat",D,m-.25,s-I/2+.15,o,U,I,O),i.box("flat",D,m-.25,r+I/2-.15,o,U,I,O);let k=2+Math.floor(t()*5);for(let W=0;W<k;W++){let B=1+t()*1.6,q=1+t()*1.4,Z=.7+t()*.8,st=n+e*(1.8+t()*(o-4)),ct=s-1.8-t()*(S-3.6);i.box("flat",st,m,ct,B,Z,q,Tt(t()<.5?"#7c858c":"#a39b8c"),Tt("#4b4f52")),i.box("flat",st,m+Z,ct,B*.6,.12,q*.6,Tt("#3a4046"))}if(t()<.5&&i.box("flat",n+e*(o*.6),m,r+2.4,3,2.4,3,Tt("#a0907c"),Tt("#6d6255")),t()<.3){let W=n+e*3,B=s-3;for(let[q,Z]of[[-1,-1],[1,-1],[-1,1],[1,1]])i.box("flat",W+q*.8,m,B+Z*.8,.14,1.5,.14,Tt("#4a3a30"));i.box("flat",W,m+1.5,B,2.2,2.1,2.2,Tt("#8b5a3c"),Tt("#5b3a28"))}}function yf(i,t,e,n,s,r,a,o){let c=a||n%2>-1||!i.has("wreck_van")?"wreck_sedan":"wreck_van";if(i.has(c))return i(c,e,n,c==="wreck_van"?2.3:1.45,(s?0:Math.PI/2)+o);let l=Tt(a?"#3a302b":r),d=Tt(a?"#1b1715":"#1d2126"),h=Tt(a?"#0e0c0b":"#33434e"),u=(p,_,y,g,m,x,v,M)=>s?t.box("flat",e+p,_,n+y,g,m,x,v,M):t.box("flat",e+y,_,n+p,x,m,g,v,M);u(0,.35,0,1.9,.62,4.4,l,l.map(p=>p*.6)),u(0,.97,.25,1.62,.5,2.2,h),u(0,1.47,.25,1.56,.1,1.95,l);for(let p of[-1,1])for(let _ of[-1,1])u(p*.88,0,_*1.35,.26,.68,.7,d);u(0,.5,2.2,1.7,.2,.08,Tt("#d9d3c0"))}function Iy(i,t,e,n){if(i("street_lamp",e*(8.6+.7),n,5.2,e<0?0:Math.PI))return;let s=e*(8.6+.7),r=Tt("#4b5258");t.box("flat",s,.15,n,.34,.5,.34,r),t.box("flat",s,.5,n,.16,5.6,.16,r),t.box("flat",s-e*.9,6,n,1.9,.12,.14,r),t.box("lamp",s-e*1.8,5.88,n,.6,.12,.3,[1,1,1])}function Py(i,t,e,n,s,r,a,o){let c=Ul[Math.floor(t()*Ul.length)],l=Ul[Math.floor(t()*Ul.length)],d=wn+o*Fl,h=r-2-t()*3;i.box("flat",s-n*.9,wn+.4,h,1.5,Math.min(5.5,d-wn-.6),.3,Tt("#1a1d24"));for(let p=wn+.7;p<Math.min(wn+5.4,d-.8);p+=1.05)i.box("glow",s-n*.9,p,h,1.2,.72,.38,Tt(c));let u=(r+a)/2-1.5;i.box("flat",s-n*.12,wn+.5,u,.22,1.5,5,Tt("#1a1d24")),i.box("glow",s-n*.2,wn+.68,u,.2,.16,4.6,Tt(l)),i.box("glow",s-n*.2,wn+1.66,u,.2,.16,4.6,Tt(l)),i.box("glow",s-n*.2,wn+1.05,u,.2,.36,3.2,Tt(c)),e.push(["glow",s-n*1.4,wn+2,h,c,6],["glow",s-n*2.4,.4,u,l,7])}function Ol({rnd:i,pile:t,lights:e,place:n,nth:s},r){let o=-13,c=-56;t.flat("asphalt",-8.6,8.6,0,c,0,8,[1,1,1]);for(let u of[-1,1]){let p=u*8.6,_=u*(8.6+3.6),y=u*60,g=(C,T)=>[Math.min(C,T),Math.max(C,T)];t.flat("asphalt",...g(p,y),0,o,0,8,[.95,.95,.95]),t.flat("paving",...g(p,y),o,c,.16,4.8,[1,1,1]);let m=Tt(r.bio?"#66645f":"#a9a69d");t.box("flat",p,0,(o+c)/2,.3,.19,o-c,m),t.box("flat",(p+y)/2,0,o,Math.abs(y-p),.19,.3,m),t.box("flat",(p+y)/2,0,c,Math.abs(y-p),.19,.3,m);let x=o-1.6,v=i()<.5?[.5]:[.34,.68],M=[...v,1],A=x-(c+1.2),w=0;for(let C of M){let T=(C-w)*A,D=1+Math.floor(i()*3)+(r.tall||0),P=x-T+(i()<.35?2.6:.05);Ms(t,i,u,_,x,P,D,11+i()*4,r.fronts),r.neon&&Py(t,i,e,u,_,x,P,D),r.bio&&vs(t,i,e,u,_,x,P,D*Fl+1,r.bio),x-=T,w=C}Ms(t,i,u,u*(8.6+3.6+19),o-2,o-21,3+Math.floor(i()*3),14),Ms(t,i,u,u*(8.6+3.6+19),o-23,c+2,3+Math.floor(i()*3),14);for(let C of Ry)Iy(n,t,u,o+C),e.push(["lamp",u*(8.6+(n.has("street_lamp")?.7:-1.1)),n.has("street_lamp")?4.9:5.7,o+C]);let f=["#c9932b","#7d2f2a","#3c5d78","#7f8a86","#41583f"];if(i()<.8){let C=o-6-i()*26,T=i()<.6;yf(n,t,u*(8.6-.6),C,!0,f[Math.floor(i()*5)],T,(i()-.5)*.7),T&&e.push(["fire",u*(8.6-.6),1.2,C])}if(yf(n,t,u*(8.6+6+i()*6),-3-i()*6,!1,f[Math.floor(i()*5)],i()<.4,(i()-.5)*.9),r.bio){for(let C=0;C<2;C++)n("bio_climber",u*(8.6+3.6-.9),o-5-C*21-i()*9,6+i()*2.5,i()*6.28);for(let C=0;C<3;C++)n("bio_mound",u*(8.6+1.2+i()*1.6),o-2-C*14-i()*8,1+i()*.6,i()*6.28)}n("hydrant",u*(8.6+.8),o-10-i()*4,.85,i()*6);for(let C=0;C<7;C++){let T=i()<.3;n(T?"trashcan":"trashbag",_-u*(.5+i()*.6),o-3-i()*38,T?.95:.5+i()*.25,i()*6.28)}i()<.45&&e.push(["fire",_-u*1.1,.4,o-4-i()*30]);let S=r.bio?["trashbag","sofa","trashcan","television","trashbag","rubble"]:["rubble","boxes","drum","barrier","boxes","drum"],R={rubble:1.3,boxes:1.3,drum:1.2,barrier:1.2,sofa:.9,television:.6,trashbag:.7,trashcan:.95};for(let C=0;C<6;C++){let T=S[Math.floor(i()*S.length)];n(T,p+u*(1.5+i()*1.4),o-3-C*6.5-i()*3,R[T],i()*6.28)}r.bio?n("wreck_sedan",u*(8.6+2.6),-13/2,1.45,.5+i()*.7):n("barrier",u*(8.6+3.2),-13/2,1.3,Math.PI/2+i()*.4),r.van&&s===0&&u>0&&(n("icecream",8.6+1.4,o-17,3.9,2.5,.3),e.push(["smoke",8.6+1.2,2.6,o-15.5])),r.hero&&(s+(u>0?1:0))%2===0&&En(n,t,r.hero,u,o-25)}r.bio&&s!==2&&Dl(t,i,o-14-s*9);let l=r.bio?[.4,.4,.37]:[.86,.85,.8],d=.02,h=(u,p,_,y)=>t.flat("paint",u-p/2,u+p/2,_,y,d,3,l);for(let u of[-.16,.16])h(u,.13,o-4.6,c);for(let u of[-1,1]){h(u*(8.6-1.9),.14,o-4.6,c);for(let p=o-6;p>c+4;p-=6)h(u*3.3,.13,p,p-2.6)}for(let u of[o-.6,3.4-0])for(let p=-8.6+.7;p<8.6;p+=1.05)h(p,.52,u,u-2.8);for(let u of[-1,1])h(u*8.6/2,8.6-.6,o-4.2,o-4.6)}var Gn=-56,Ly=[1,1,1],Bl=[-1,1],Ss=Tt("#59636b"),Sf=Tt("#2f363b"),vf=Tt("#453229"),Ah=Tt("#6e5a2a");function bf(i,t,e,n=9){i.flat(t,-8.6,8.6,0,Gn,0,n,Ly);for(let s of Bl)i.flat(e,Math.min(s*8.6,s*60),Math.max(s*8.6,s*60),0,Gn,.05,n,[.8,.8,.8])}function Ef(i,t,e="paint"){for(let n of Bl)i.flat(e,n*(8.6-1.9)-.08,n*(8.6-1.9)+.08,0,Gn,.025,3,t);for(let n=0;n>Gn;n-=7)i.flat(e,-.09,.09,n,n-3,.025,3,t)}function Mf(i,t,e,n,s){i.tube("flat",[[t,e,0,n],[t,e,Gn,n]],s,s,8)}function wf({rnd:i,pile:t,lights:e,place:n,nth:s},r){bf(t,"concrete","concrete",9),Ef(t,[.5,.47,.34]);for(let a=-8.6+.8;a<8.6;a+=1.5)t.quad("paint",[a,.03,-3],[a+.7,.03,-3],[a+1.4,.03,-4.6],[a+.7,.03,-4.6],[0,0,1,1],Ah);for(let a of Bl){for(let h=-2;h>Gn+2;h-=3.4)if(i()<.8){let u=a*(8.6+.4)+(i()-.5)*.4;t.box("flat",u,0,h,.8,.45,3,Tt("#8d8f8a"),Tt("#5f615d")),t.box("flat",u,.45,h,.42,.65,3,Tt("#a5a7a0")),i()<.5&&t.box("flat",u-a*.22,.55,h,.04,.34,2.4,Ah)}En(n,t,"outpost_hut",a,a<0?-15:-39);let o=a<0?-35:-13,c=a*(8.6+3);for(let h of[-.5,.5])t.box("flat",c,0,o+h,.16,8.6,.16,Ss);for(let h=1;h<8.4;h+=1.2)t.box("flat",c,h,o,.1,.1,1.1,Ss);t.box("flat",c-a*.2,8.4,o,.5,1.1,3,Sf);for(let h of[-.95,0,.95])t.box("glow",c-a*.48,8.6,o+h,.1,.72,.72,Tt("#fff3cf"));e.push(["lamp",c-a*1.4,8.6,o]);let l=a<0?-25:-25-24*(s%2?0:1);for(let h=0;h<3;h++)for(let u=0;u<6-h;u++)t.egg("flat",a*(8.6+2.4),.24+h*.38,l+(u+h/2)*.95,.38,.26,.56,Tt("#8a7a58"),Tt("#b09c74"),6);for(let h=0;h<4;h++)n(["boxes","drum","rubble","barrier"][Math.floor(i()*4)],a*(8.6+2+i()*2.4),-6-h*12-i()*4,1.3,i()*6.28);let d=a*(8.6+13.5);for(let h=0;h>Gn;h-=3.5)t.box("flat",d,0,h,.12,3.2,.12,Ss),t.tube("flat",[[d,3.2,h,.05],[d-a*.6,3.8,h,.05]],Ss,Ss,4);for(let h of[.5,1.2,1.9,2.6,3.2])t.box("flat",d,h,Gn/2,.05,.05,56,Tt("#7c868c"));Ms(t,i,a,a*(8.6+18),-2,-25,2+Math.floor(i()*2),13,["office","brick"],0),Ms(t,i,a,a*(8.6+18),-29,Gn+2,2+Math.floor(i()*3),13,["office","brick"],0),i()<.6&&e.push(["fire",a*(8.6+4),.6,-20-i()*24])}}function Tf({rnd:i,pile:t,lights:e,place:n,nth:s},r){bf(t,"steel","steel",8),Ef(t,[.5,.4,.16]);for(let a of Bl){t.box("flat",a*(8.6+.2),0,Gn/2,.4,.34,56,Ah,Tt("#6b4d12"));let o=(c,l,d)=>{let h=a*(8.6+6.4),u=d*3.2,p=(c+l)/2;Ms(t,i,a,h,c,l,d,13,["factory"],0);for(let _=0;_<3;_++){let y=c-_*(c-l)/3,g=c-(_+1)*(c-l)/3,m=h,x=h+a*13;t.quad("glow",[Math.min(m,x),u+.4,y-.3],[Math.max(m,x),u+.4,y-.3],[Math.max(m,x),u+1.9,y-.9],[Math.min(m,x),u+1.9,y-.9],[0,0,1,1],Tt("#39474a")),t.quad("flat",[Math.min(m,x),u+1.9,y-.9],[Math.max(m,x),u+1.9,y-.9],[Math.max(m,x),u+.3,g],[Math.min(m,x),u+.3,g],[0,0,1,1],vf)}r.bio&&vs(t,i,e,a,h,c,l,u+1,r.bio)};o(-1,-23,2),o(-36,Gn+1,2+s%2),t.tube("flat",[[a*(8.6+14),0,-29.5,1.7],[a*(8.6+14),13,-29.5,1.1]],Tt("#5f463b"),Tt("#3b2d27"),12),t.box("flat",a*(8.6+14),10.6,-29.5,2.8,.5,2.8,Tt("#c9c2b0")),e.push(["smoke",a*(8.6+14),13,-29.5]);for(let[c,l]of[[6.2,-27],[6.2,-32.4]])t.drum("flat",a*(8.6+c),0,l,2.1,4.2,Tt("#5d6462"),Tt("#7b817d")),t.box("flat",a*(8.6+c-2.1),1.9,l,.1,.5,2,Tt("#6d3a22"));Mf(t,a*(8.6+3.4),3.1,.32,vf),Mf(t,a*(8.6+4.2),3.1,.22,Tt("#4b5654"));for(let c=-4;c>Gn;c-=9)t.box("flat",a*(8.6+3.8),0,c,1.5,3,.24,Ss,Sf);(s+(a>0?1:0))%2===0&&En(n,t,"factory_arm",a,-10);for(let c=0;c<4;c++)n(["drum","boxes","drum","barrier"][c],a*(8.6+1.6+i()),-5-c*13-i()*5,1.3,i()*6.28);for(let c of[-14,-44])t.box("flat",a*(8.6+1),0,c,.18,5.4,.18,Ss),t.box("glow",a*(8.6+.8),5.2,c,.6,.3,.6,Tt("#ffb050")),e.push(["lamp",a*(8.6+.6),5.2,c])}}var hn=-56,Ci=[-1,1],ur="#a9d4ff",Rh=Tt("#a39d8f"),Ch=Tt("#4d4a44"),dE=Tt("#4b5257"),fE=Tt("#9fc4dd");function pa(i,t,e,n){i.flat(t,-8.6,8.6,0,hn,0,n,[1,1,1]);for(let s of Ci)i.flat(e,Math.min(s*8.6,s*60),Math.max(s*8.6,s*60),0,hn,.05,n,[.5,.5,.52]),ii(i,[[s*(8.6+.15),.12,.6],[s*(8.6+.35),.16,hn*.33],[s*(8.6+.05),.12,hn*.66],[s*(8.6+.15),.12,hn-.6]],.3,void 0,7)}function ma(i,t,e,n,s,r=[1.7,1.7,1.75]){let a=56/8;for(let o of Ci){let c=o*(8.6+n),l=c+o*1.8,d=r.map(h=>h*.45);for(let h=0;h<8;h++){let u=-h*a,p=u-a,[_,y]=o<0?[u,p]:[p,u];i.quad(e,[c,0,_],[c,0,y],[l,s,y],[l,s,_],[h,0,h+1,s/a],r,d);let g=s*(.95+t()*.2),m=.34+t()*.12;i.tube("bone",[[c,0,u,m*1.5],[c-o*.75,g*.3,u,m],[c-o*.55,g*.65,u,m*.85],[c+o*.7,g,u,m*.6],[c+o*2.4,g*1.06,u,m*.1]],Ch,Rh,8,x=>x*.4)}i.flat(e,Math.min(l,o*60),Math.max(l,o*60),0,hn,s,a,d)}}function Ih(i,t,e,n){for(let s of Ci)for(let r=0;r<e;r++){let a=-t()*56,o=(t()-.5)*9,c=.12+t()*.22,l=8.6+.8+t();ii(i,[[s*(8.6+n),1+t()*2,a],[s*(8.6+n*.7),c,a+o*.3],[s*(l+.6),c,a+o*.7],[s*l,c*.8,a+o]],c,void 0,7)}}function Af({rnd:i,pile:t,lights:e,place:n,nth:s},r){pa(t,"steel","steel",8),ma(t,i,"bio_skin",12.5,10);for(let a of Ci){let o=(s+(a>0?1:0))%2===0;for(let c=-5;c>hn;c-=8)En(n,t,"pod",a,c-2-i()*1.5,i()*.8),e.push(["glow",a*(8.6+1.6),1.8,c-2.5,ur,5]);o&&(En(n,t,"reactor_core",a,-28),e.push(["glow",a*(8.6+5),4.4,-28,ur,13]));for(let c=0;c<4;c++){let l=-8-c*14,d=a*(8.6+9);if(!(o&&Math.abs(l+28)<8)){t.drum("steel",d,0,l,2.2,5.4,[.62,.62,.6],[.8,.8,.78]);for(let h=0;h<3;h++)ii(t,[[d+a*2,6-h,l+1],[d-a*1.6,5.4-h*1.2,l+2],[d-a*2.6,3.2-h*.5,l],[d-a*1.7,1.6,l-2],[d-a*3,.2,l-2.6]],.2+i()*.12,void 0,7)}}Ri(t,[[a*(8.6+11.6),6.2,.4],[a*(8.6+11.2),6.8,hn*.33],[a*(8.6+11.6),5.9,hn*.66],[a*(8.6+11.6),6.2,hn-.4]],.5,new H(-a,.4,0).normalize())}Ih(t,i,5,9)}function Rf({rnd:i,pile:t,lights:e,place:n,nth:s},r){pa(t,"resin","resin",9),ma(t,i,"bio_skin",6.5,9);for(let a of Ci){vs(t,i,e,a,a*(8.6+5.6),-2,hn+2,9,.55);for(let o=0;o<4;o++)n("bio_mound",a*(8.6+1.8+i()),-6-o*13-i()*5,1+i()*.5,i()*6.28)}if(s!==1){En(n,t,"hive_gate",1,-28);for(let a of Ci)e.push(["glow",a*(8.6+1),4,-27,ur,8])}}function Cf({rnd:i,pile:t,lights:e,place:n,nth:s},r){pa(t,"shell","shell",9),ma(t,i,"bio_skin",17,8);for(let a of Ci){for(let o=0;o<4;o++)En(n,t,"shell_spikes",a,-6-o*14-i()*4,i()*6);for(let o=0;o<16;o++){let c=4+i()*8;t.horn("bone",a*(8.6+7+i()*9),-i()*56,c,.22+c*.045,a*(i()-.75)*4,(i()-.5)*4,Ch,Rh)}for(let o=0;o<3;o++){let c=-10-o*17,l=a*(8.6+6.4);for(let d of[0,1])t.horn("bone",l+a*d*4,c-d*5,6.5,.4,0,.6-d,Ch,Rh);for(let d=0;d<7;d++)Ll(t,[[l,1+d*.75,c],[l+a*2,.5+d*.75,c-2.5],[l+a*4,1+d*.75,c-5]],.06)}e.push(["glow",a*(8.6+5),1,-12-i()*30,ur,9])}Ih(t,i,5,12)}function If({rnd:i,pile:t,lights:e,place:n,nth:s},r){pa(t,"brood","brood",8),ma(t,i,"brood",7,8.5,[.95,.88,.88]);for(let a of Ci){for(let o=0;o<9;o++){let c=-3-o*6-i()*2;En(n,t,"egg_cluster",a,c,i()*6),o%3===0&&e.push(["glow",a*(8.6+2.2),1.4,c,"#ffc7a0",5])}vs(t,i,e,a,a*(8.6+6.2),-2,hn+2,8,.4)}}function Pf({rnd:i,pile:t,lights:e,place:n,nth:s},r){pa(t,"queen","queen",10),ma(t,i,"bio_skin",14,11),Dl(t,i,-6,5,3.4);for(let a of Ci){if((s+(a>0?1:0))%2===0)En(n,t,"queen_heart",a,-38),e.push(["glow",a*(8.6+6),6,-36,ur,15]);else for(let o=0;o<5;o++)En(n,t,"egg_cluster",a,-28-o*5.4,i()*6);Ri(t,[[a*(8.6+13),9,.4],[a*(8.6+12),10,hn*.33],[a*(8.6+12.6),8.4,hn*.66],[a*(8.6+13),9,hn-.4]],.75,new H(-a,.3,0).normalize()),e.push(["glow",a*(8.6+3),.6,-14,ur,9])}Ih(t,i,7,11)}var Dy={sky:"#a9c6d8",fog:"#b9c9cf",near:38,far:105,sun:"#fff0d2",sunK:3.1,amb:"#b9cfe6",ground:"#8a7a66",ambK:1.75,windows:0,lamps:0,from:[-22,34,14]},Ph={sky:"#7f8893",fog:"#59616b",near:20,far:86,sun:"#ffd9b4",sunK:3.4,amb:"#8fa3bd",ground:"#33302f",ambK:.9,windows:.55,lamps:.35,air:.85,from:[-13,17,-34]},Ny={sky:"#1b2536",fog:"#26303f",near:28,far:88,sun:"#9fc0ff",sunK:1.7,amb:"#6d80b0",ground:"#5a463c",ambK:2.2,windows:1.6,lamps:1,from:[-18,32,10]},Uy={...Ny,sky:"#1a2029",fog:"#222a35",near:22,far:84,sun:"#a9bfe6",sunK:2.1,amb:"#7284a6",ground:"#2b2a30",ambK:1.3,air:.7,from:[-14,20,-30]},Fy={...Ph,sky:"#5e6660",fog:"#3f4744",near:18,far:78,sun:"#d9e0c0",sunK:2.9,amb:"#83968f",ground:"#2c2f2c",windows:.25,lamps:.25},dr=(i,t,e,n)=>({...Ph,sky:i,fog:i,near:20,far:80,sun:t,sunK:2.3,amb:e,ambK:2.1,ground:"#4a4846",windows:.3,lamps:.5,air:.8,from:[-13,30,-9],...n}),Lf=[{build:wf,light:{...Dy,sky:"#8f9a9f",fog:"#939c9f",near:26,far:100,sun:"#fff1dc",sunK:2.6,ambK:1.1,air:.7},bio:.1},{build:Ol,cross:!0,light:Ph,van:!0,bio:.8},{build:Ol,cross:!0,light:Uy,neon:!0,tall:1,bio:.95,hero:"neon_tower"},{build:Ol,cross:!0,light:Fy,tall:1,bio:1.35,hero:"spire"},{build:Tf,light:dr("#5b5346","#ffd9a8","#9a9080",{windows:.4,lamps:.6}),bio:.7},{build:Af,light:dr("#2f3a3f","#d8ecff","#7f95a3"),bio:1},{build:Rf,light:dr("#39434a","#e4eefc","#8496a6"),bio:1},{build:Cf,light:dr("#4b5454","#f1ecd8","#8b9896",{far:90}),bio:1},{build:If,light:dr("#3a2d2b","#ffdcc4","#957f7a"),bio:1},{build:Pf,light:dr("#262e38","#dcebff","#7888a0",{sunK:2.6}),bio:1}],Df=i=>Lf[(i-1)%Lf.length];var Zi=256;function Oy(){let i=document.createElement("canvas"),t=i.getContext("2d");i.width=i.height=Zi;let e=t.createImageData(Zi,Zi),n=o=>Array.from({length:o*o},(c,l)=>Math.sin(l*127.1+o*311.7)*43758.5453%1).map(Math.abs),s=[[4,.5],[8,.27],[16,.15],[32,.08]].map(([o,c])=>[o,c,n(o)]),r=o=>o*o*(3-2*o);for(let o=0;o<Zi;o++)for(let c=0;c<Zi;c++){let l=0;for(let[h,u,p]of s){let _=c/Zi*h,y=o/Zi*h,g=Math.floor(_),m=Math.floor(y),x=r(_-g),v=r(y-m),M=(A,w)=>p[w%h*h+A%h];l+=u*((M(g,m)*(1-x)+M(g+1,m)*x)*(1-v)+(M(g,m+1)*(1-x)+M(g+1,m+1)*x)*v)}let d=(o*Zi+c)*4;e.data[d]=e.data[d+1]=e.data[d+2]=l*255,e.data[d+3]=255}t.putImageData(e,0,0);let a=new Mn(i);return a.wrapS=a.wrapT=dn,a}var Lh=null;function By(i,t){return Lh=Lh||Oy(),i.onBeforeCompile=e=>{e.uniforms.puddle={value:Lh},e.uniforms.much={value:t},e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vGround;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vGround = position.xz;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vGround; uniform sampler2D puddle; uniform float much;`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        float pool = texture2D(puddle, vGround * .031).r * .66 + texture2D(puddle, vGround.yx * .11).r * .34;
        pool = smoothstep(.63 - much * .2, .75 - much * .2, pool + (1. - diffuseColor.g) * .06);
        diffuseColor.rgb *= mix(.74, .5, pool); roughnessFactor = mix(roughnessFactor * .72, .07, pool);`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
        metalnessFactor = pool * .6; diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * .9 + vec3(.15, .16, .175), pool);   // water seen from above mirrors more than it should, so it reads as wet`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
normal = normalize(mix(normal, nonPerturbedNormal, pool * .8));`)},i.customProgramCacheKey=()=>"wet"+t,i}function Nf({map:i,bump:t,shine:e,plain:n,rain:s=0,metal:r=0,rough:a=.9}){let o=new ln({vertexColors:!0,map:i||null,normalMap:t||null,roughnessMap:e||null,roughness:e?1:a,metalness:r});i||o.color.set(n);for(let c of[i,t,e])c&&(c.wrapS=c.wrapT=dn,c.anisotropy=8);return s?By(o,s):o}function Uf(i,t){t.mapping=sr;let e=new or(i),n=e.fromEquirectangular(t).texture;return e.dispose(),t.dispose(),n}var Ff=["shambler","rotter","runner","shambler","rotter","crawler","rotter","shambler","rotter"],ky={runner:.6,rotter:.72,shambler:.66,crawler:.42},fr=.62,kl=7,Dh=.8,Gy=5,zy=-27,Hy=20,si={near:-17,far:-37,share:.4,open:2.4,every:[5,9],run:1.5,from:13},Of={0:{},1:{reach:4.5,harm:.8,hop:.55},2:{reach:9,far:-13,harm:2.3,push:9},3:{reach:4,harm:.42,splash:1.5,push:5},8:{reach:2.6,far:-40,harm:1.25}},Vy={4:4,5:3,6:1.3,10:1.4,13:3},Nh=.12,Wy=-18,Xy=.45,qy=.16,Yy=.5,Bf=-10,Zy=5,$y=2.5,fe=(i,t)=>i+Math.random()*(t-i),kf=i=>Math.max(0,Math.min(1,i));function Gf({laneX:i,laneZ:t,M:e,LANE:n,shapeOf:s,muzzles:r,limits:a,sound:o,openings:c,burst:l}){let d=[],h=[],u=null,p=null,_=!1,y=1.5,g=0,m=0,x=a().runners,v=null,M=0,A=null,w=4,f=0;function S(N){return N&&Object.assign(N,{_life:(N._life||0)+1,_look:Math.floor(Math.random()*9973),_was:void 0,_lit:0,_stag:0,_up:0,_due:0,_hurt:!1,_in:0,_wall:Math.random()<.4}),N}let R=N=>Ff[N._look%Ff.length],C=N=>N*N*(3-2*N),T=N=>{let $=i(N.x,N.y);return N._in>0?$+(N._side*(8.6+si.from)-$)*C(N._in):$},D=N=>N.e.live&&N.e._life===N.life;function P(N){N._hurt=!0,N._stag=fe(.16,.3),N._lit=.06,fx(N.x,N.y,"#7a1d14");let $=T(N),Y=t(N.y);o.play("hit",$,Y),Math.random()<.4&&o.play("hurt",$,Y)}function I(N,$,Y,Q=G.weapon,ft=null){N._due+=$;let Ft=T(N),Rt=()=>r[Math.floor(Math.random()*r.length)]||[0,0],Ot=Rt(),Gt=Rt(),jt=ft||(Math.abs(Ot[0]-Ft)<Math.abs(Gt[0]-Ft)?Ot:Gt);d.push({e:N,life:N._life,dmg:$,wait:Y,t:0,weapon:Q,x0:jt[0],z0:ft?jt[1]:jt[1]-1})}function U(){let N=0,$=0,Y=0,Q=0,ft=hordeCfg(),Ft=(1+(Number(ft.carry)||0))*((Number(ft.hp)||.1)+(Number(ft.hpLvl)||0)*(G.level-1))*HORDE_CROWD;if(bullets.each(Xt=>{Xt._dealt||(Xt._dealt=!0,!(Xt.grenade||Xt.aoe||Xt.pierce||Xt.burn>0||Xt.poison>0)&&(N+=Math.min(Xt.dmg,Ft),$+=i(Xt.x,Xt.y),Y++,Xt.purple||(Q=Xt.tier)))}),!Y)return;let{reach:Rt=Gy,far:Ot=zy,harm:Gt=1}=Of[Q]||{},jt=$/Y,Zt=[];enemies.each(Xt=>{if(!Xt.horde||Xt.mode===1||Xt.hp<=Xt._due)return;let ee=t(Xt.y),we=Math.abs(T(Xt)-jt);ee>Ot&&(we<Rt||ee>Bf)&&Zt.push([we*1.5-ee*.7+Math.random()*6,Xt])}),Zt.sort((Xt,ee)=>Xt[0]-ee[0]),N*=(Xy+m*qy)*Gt;for(let Xt=0;N>0&&Xt<Zt.length;Xt++){let ee=Zt[Xt][1],we=ee.hp-ee._due;I(ee,we,.02+Math.random()*.22,Q),N-=we}}function O(N){let $=Vy[G.weapon];if(f-=N,!$||f>0)return;f=Nh;let Y=$*G.squad*Nh*(Number(hordeCfg().hp)||.1)*(1+.08*G.meta.dmg)*soldierTierMult(G.meta.soldierTier)*weaponTierMult(G.meta.weaponTier),Q=[];enemies.each(ft=>{ft.horde&&ft.mode!==1&&ft.hp>ft._due&&t(ft.y)>Wy&&Q.push(ft)}),Q.sort((ft,Ft)=>Ft.y-ft.y);for(let ft=0;Y>0&&ft<Q.length;ft++){let Ft=Q[ft].hp-Q[ft]._due;I(Q[ft],Ft,Math.random()*Nh,0),Y-=Ft}}function k(N){let $=T(N),Y=t(N.y),{name:Q,h:ft,yaw:Ft}=s(N),Rt=Math.min(9,(N.vy||60)*.75*e),Ot={name:Q,h:ft,yaw:Ft,x:$,z:Y,y:N._up||0,t:0,wait:0,run:Rt,vx:fe(-.8,.8),vz:0,vy:0,turn:0,pitch:0,flip:0,rate:fe(1.5,2.6),phase:N.t+N._look,leap:!1};if(_)Ot.wait=fe(0,1.5);else if(p){let jt=$-p[0],Zt=Y-p[1],Xt=Math.hypot(jt,Zt)||1,ee=fe(4,9);Ot.vx=jt/Xt*ee,Ot.vz=Zt/Xt*ee-1,Ot.vy=fe(4,9),Ot.flip=fe(-7,7),Ot.wait=0,Ot.turn=fe(-5,5)}else if(M&&N.hp<=0)Ot.vz=-fe(.5,1)*M,Ot.vx=fe(-3,3),Ot.vy=fe(2,5),Ot.flip=fe(-6,2),Ot.turn=fe(-5,5);else if(N.horde&&N.hp>0)Ot.wait=fe(.5,.8),Ot.leap=!0;else switch(N._look%4){case 0:Ot.vz=fe(-5,-2);break;case 1:Ot.vz=Rt*fe(.5,.9),Ot.rate*=1.2;break;case 2:Ot.vz=Rt*.2,Ot.turn=fe(-8,8);break;default:Ot.vz=fe(-1,1.5),Ot.vx*=3}h.push(Ot),Ot.leap?o.play("snarl",$,Y):(o.play("hit",$,Y),o.play("die",$,Y));let Gt=h.length-a().bodies;for(let jt=0,Zt=0;Zt<Gt&&jt<h.length;jt++)h[jt].t<kl-Dh&&!h[jt].wait&&(h[jt].t=kl-Dh,Zt++)}function W(N){let $=[];d=d.filter(Y=>{if(!D(Y))return!1;if(Y.wait>0)return Y.wait-=N,!0;Y.t+=N;let Q=Math.max(2,Y.z0-t(Y.e.y));return(Y.f=Y.t*95/Q)<1?!0:($.push(Y),!1)});for(let Y of $)D(Y)&&B(Y)}function B(N){let{splash:$=0,hop:Y=0,push:Q=0}=Of[N.weapon]||{},ft=T(N.e),Ft=t(N.e.y),Rt=[];($||Y)&&enemies.each(Gt=>{if(Gt===N.e||!Gt.horde||Gt.mode===1||Gt.hp<=0)return;let jt=Math.hypot(T(Gt)-ft,t(Gt.y)-Ft);jt<($||2.6)&&Rt.push([jt,Gt])});let Ot=(Gt,jt)=>{M=Q;try{damageEnemy(Gt,jt,Gt.x,Gt.y)}finally{M=0}};if(N.e._due=Math.max(0,N.e._due-N.dmg),Ot(N.e,N.dmg),$){l(ft,Ft);for(let[,Gt]of Rt)Gt.live&&Ot(Gt,N.dmg)}else if(Y&&Rt.length&&Math.random()<Y){let Gt=Rt.sort((jt,Zt)=>jt[0]-Zt[0])[0][1];I(Gt,Math.max(.01,Gt.hp-Gt._due),0,N.weapon,[ft,Ft])}}function q(N){let $=new Map,Y=[];enemies.each(Q=>{if(Q._in>0){Q._in=Math.max(0,Q._in-N/si.run);return}if(!Q.horde||Q.mode===1)return;let ft=t(Q.y);Q._stag>0&&(Q._stag-=N,Q.y-=Q.vy*.6*N);let Ft=ft<-9?1.6+Math.min(1,(-ft-9)/12)*4.2:1.6;if(Q._stag>0||(Q.y+=Ft*(.8+Q._look%7*.07)*N/e),ft<-44)return;let Rt={e:Q,x:i(Q.x,Q.y),z:ft,px:0,pz:0,under:0},Ot=Math.floor(Rt.x/fr)*4096+Math.floor(ft/fr);Y.push(Rt);let Gt=$.get(Ot);Gt?Gt.push(Rt):$.set(Ot,[Rt])});for(let Q of Y){let ft=Math.floor(Q.x/fr),Ft=Math.floor(Q.z/fr);for(let Zt=-1;Zt<=1;Zt++)for(let Xt=-1;Xt<=1;Xt++)for(let ee of $.get((ft+Zt)*4096+Ft+Xt)||[]){if(ee===Q)continue;let we=Q.x-ee.x,He=Q.z-ee.z,Ve=Math.hypot(we,He);if(Ve>=fr)continue;let X=(fr-Ve)/(Ve||1)*.5;Q.px+=we*X+(Ve?0:.05),Q.pz+=He*X,(He<0||He===0&&Q.e._pi>ee.e._pi)&&Q.under++}let Rt=3.4*N,Ot=Math.max(-Rt,Math.min(Rt,Q.px)),Gt=Math.max(-Rt,Math.min(Rt*.4,Q.pz));Q.e.lane=Math.max(-.95,Math.min(.95,Q.e.lane+Ot/n)),Q.e.y+=Gt/e;let jt=Math.min(1.5,Math.max(0,Q.under-1)*.42);Q.e._up+=(jt-Q.e._up)*Math.min(1,N*5)}}function Z(N,$){h=h.filter(Y=>{if(Y.wait>0)return Y.wait-=N,Y.z+=Y.run*N,Y.leap&&(Y.x+=(i(G.px,playerY())-Y.x)*Math.min(1,N*2.2),Y.y=Math.max(Y.y,Math.sin(kf(1-Y.wait*2.2)*Math.PI)*.9),Y.z>-1&&(Y.wait=0)),Y.wait<=0&&(Y.wait=0,Y.vz=Y.leap?fe(-6,-3):fe(-2,Y.run*.7),Y.turn=fe(-4,4)),!0;if(Y.t+=N,!Y.down&&Y.t>.55/Y.rate*1.6&&Y.y<=.01&&(Y.down=!0,o.play("fall",Y.x,Y.z)),Y.vy-=Hy*N,Y.y+=Y.vy*N,Y.y<=0){Y.y=0,Y.vy=0,Y.flip=0,Y.pitch*=Math.exp(-N*9);let Q=Math.exp(-N*3.4);Y.vx*=Q,Y.vz*=Q,Y.turn*=Q}return Y.x+=Y.vx*N,Y.z+=Y.vz*N+$,Y.yaw+=Y.turn*N,Y.pitch+=Y.flip*N,Y.t<kl&&Y.z<14})}function st(N,$){let Y=c().filter(Q=>Q>si.far&&Q<si.near).flatMap(Q=>[{side:-1,z:Q},{side:1,z:Q}]);if(c().length||(A?(A.t-=N,A.z+=CFG.scrollSpd*e*N,(A.t<=0||A.z>si.near)&&(A=null)):(w-=N)<=0&&(w=fe(...si.every),A={side:Math.random()<.5?-1:1,z:fe(si.far,si.near-9),t:si.open}),Y=A?[A]:[]),!!Y.length)for(let Q of $){if(!Q.live||Q.mode===1||Math.random()>si.share)continue;let ft=Y[Math.floor(Math.random()*Y.length)];Object.assign(Q,{_side:ft.side,_in:fe(.85,1),_climbs:ft===A,y:playerY()+(ft.z+fe(-3.5,3.5))/e}),Q.lane=Q.lane0=ft.side*fe(.1,.92),Q.x=CFG.W/2+Q.lane*roadHalfWidthAtY(Q.y)}}function ct(N){let $=-60,Y=null;g=m=0,enemies.each(Q=>{if(!Q.horde)return;let ft=t(Q.y);g++,ft>Bf&&m++,ft>$&&($=ft,Y=Q)}),Y&&$>-14&&Math.random()<N*3&&o.play("snarl",i(Y.x,Y.y),$),g>40&&Math.random()<N*.4&&o.play("scream",fe(-8,8),-24),y=Math.max($y,Math.min(Zy,y+N*(m<5?.6:m>24?-.6:0))),x+=Math.max(-25*N,Math.min(60*N,a().runners-x)),o.tick(N,g,$)}let{alloc:V,release:ht}=enemies,ot=bullets.alloc;bullets.alloc=()=>{let N=ot();return N&&(N._dealt=!1,N._cars=null),N},enemies.alloc=()=>{let N=S(V());return N&&v&&v.push(N),N},enemies.release=N=>{N.live&&u&&u.x===N.x&&u.y===N.y&&k(N),u=null,ht(N)};let ut=(N,$)=>{window[N]=$(window[N])};return ut("gore",N=>($,Y,Q)=>(u={x:$,y:Y},N($,Y,Q))),ut("aoe",N=>($,Y,Q,ft)=>{p=[i($,Y),t(Y)];try{return N($,Y,Q,ft)}finally{p=null}}),ut("clearHorde",N=>()=>{_=!0,d=[];try{return N()}finally{_=!1}}),ut("damageEnemy",N=>($,Y,Q,ft)=>{if($.horde&&!p&&!$._hurt&&Y>=$.hp&&$.hp>0&&$._look%5<3){P($),$._due=0,I($,$.hp,fe(.05,.24));return}return $.horde?o.hush(()=>N($,Y,Q,ft)):N($,Y,Q,ft)}),ut("update",N=>$=>{if(N($),G.paused||G.state!=="play"&&G.state!=="boss"){o.tick(0,0,-60);return}U(),O($),W($),q($),Z($,G.boss&&G.boss.landed?0:CFG.scrollSpd*e*$),ct($)}),ut("hordeCfg",N=>()=>{let $=N(),Y=y*Math.max(.05,Math.min(1,(x-g)/150));return{...$,rate:$.rate.map(Q=>Q*Y),perSoldier:$.perSoldier*Y,maxRate:$.maxRate*Y,creditEvery:Math.round($.creditEvery*y),recruitEvery:$.recruitEvery*y*.4,pickup:$.pickup/y,bite:$.bite*Yy/y}}),ut("spawnWave",N=>$=>{let Y=v=[];try{N($)}finally{v=null}st($,Y)}),ut("levelStart",N=>(...$)=>(y=1.5,A=null,d=[],h=[],N(...$))),{lookOf:R,stride:N=>ky[N]||.7,entry(N,$,Y){if(N._in>0){let Rt=C(N._in);return{x:T(N),y:N._climbs?3.4*Rt+Math.sin(N._in*Math.PI)*1.4:0,yaw:-N._side*Math.min(1,N._in*2.5)*1.35,pitch:.2}}let Q=kf((-Y-33)/13);if(!Q||!N.horde)return null;let ft=N._look%2?1:-1,Ft=Q*Q*(3-2*Q);return{x:$+(ft*10.8-$)*Ft,y:N._wall?6.5*Q*Q:0,yaw:-ft*Ft*1.1,pitch:N._wall?.7*Ft:0}},shots:N=>{for(let $ of d)!($.wait>0)&&$.f<1&&N($,T($.e),t($.e.y))},fallen:N=>h.forEach($=>N($,Math.max(0,$.t-kl+Dh)*.8)),info:()=>({runners:g,push:+y.toFixed(2),fallen:h.length,shots:d.length})}}var Gl="assets/personal/alien/",Vf="hivewar.mod.alien",Wf={rotter:"stalker",shambler:"stalker",cyber_mutant:"stalker",psychoid:"stalker",runner:"lasher",crawler:"skitter",slime:"skitter",node_spawn:"skitter",brute:"bulwark",armored_dead:"bulwark",mutant_enforcer:"bulwark",zombie_colossus:"bulwark",necro_node:"matriarch",praetorian:"bulwark",soldier:"soldier",egg_cluster:"cocoon",pod:"cocoon",bio_mound:"cocoon"},zf={stalker:"Vhorr Stalker",lasher:"Vhorr Lasher",skitter:"Vhorr Skitter",bulwark:"Vhorr Bulwark"},Hf=["stalker","skitter","stalker","skitter","skitter","stalker","stalker","lasher","skitter","bulwark","bulwark","stalker","bulwark","bulwark","skitter","skitter","stalker"],Jy=["Lost Outpost","Drowned City","Brood Quarter","Spire Growth","Shell Works","Amber Core","Coral Gate","Spiral Halls","The Hatchery","Matriarch\u2019s Throne"],Ky={snarl:["hiss",3],scream:["screech",3],die:["death",3],hurt:["acid",2]},jy=[{sky:"#16393b",fog:"#1f4a4a",sun:"#c9fff0",amb:"#5c9c98",ground:"#4a3a1c"},{sky:"#241d3f",fog:"#30284f",sun:"#cdbcff",amb:"#7a70ad",ground:"#1c4a44"},{sky:"#3d2814",fog:"#4b341c",sun:"#ffdca0",amb:"#a98a5a",ground:"#17413f"}],Qy=()=>{try{return localStorage.getItem(Vf)==="1"}catch{return!1}},mn={on:!1,has:!1,ichor:"#1f7f74"},Xf={};function tv(i,t){let e=i.name;i.name=t,Object.defineProperty(i,"toJSON",{value(){return{...this,name:this.name===t?e:this.name}}})}function qf(i){i("bossName",t=>e=>ev(e.queen)||t(e)),i("drawCodexToast",t=>()=>{["perk","debrief","shop"].includes(G.state)||(G.newCodexTitle=Xf[G.newCodexTitle]||G.newCodexTitle,t())})}async function Yf(){try{mn.has=(await fetch(Gl+"mod.json")).ok}catch{mn.has=!1}mn.on=mn.has&&Qy(),mn.on&&(codexPages(),CODEX.forEach((i,t)=>{Xf[i.name]=zf[Hf[t]],i.name=zf[Hf[t]]||i.name}),Jy.forEach((i,t)=>{EDIT.env[t]&&tv(EDIT.env[t],i)}))}function Zf(i){localStorage.setItem(Vf,i?"1":"0"),location.reload()}var Uh={};async function zl(i,t,e){let n=()=>Promise.all([t.buffer(`${e}${i}.bin`),t.texture(`${e}${i}.jpg`)]),s=mn.on&&Wf[i];if(!s)return n();try{return await(Uh[s]||(Uh[s]=Promise.all([t.buffer(`${Gl}${s}.bin`),t.texture(`${Gl}${s}.jpg`)])))}catch{return console.warn(`mod: ${s} is not made yet`),n()}}var $f=(i,t)=>mn.on?{...i,bio:Math.max(1.2,i.bio||0),light:{...i.light,...jy[(t-1)%3],ambK:Math.max(1.5,i.light.ambK*.95),lamps:Math.max(.5,i.light.lamps)}}:i,Jf=i=>mn.on&&Wf[i]?0:null,ev=i=>mn.on?i?"THE MATRIARCH":"VHORR BULWARK":null;function Kf(i){let t=/^([a-z]+)(\d+)$/.exec(i),e=mn.on&&t&&Ky[t[1]];return e?`${Gl}snd/${e[0]}${(t[2]-1)%e[1]+1}.mp3`:null}var ga={gun:5,hit:6,fall:3,die:8,hurt:3,snarl:5,scream:3,shell:2,blast:2,orb:3,boss_step:3,car_hit:4,car_blast:3,car_land:2},Hl={gun:.4,hit:.34,fall:.3,die:.42,hurt:.3,snarl:.5,scream:.5,shell:.12,blast:.85,roar:.55,orb:.4,boss_step:1.6,car_hit:.35,car_blast:1,car_land:.9},Fh={gun:.02,hit:.045,fall:.07,die:.085,hurt:.16,snarl:.3,scream:2.6,shell:.09,blast:.09,orb:.05,boss_step:.3,car_hit:.06,car_blast:.1,car_land:.1},nv=["fanfare_more","fanfare_weapon"],jf=["firework-launch","firework-burst","firework-willow"],iv=["gate_more","gate_weapon","gate_less"],sv={1:[.34,.07],2:[.42,.07],3:[.5,.09],4:[.95,.4],5:[.28,.55],6:[.8,.2],7:[.75,.2],8:[.42,.1],9:[.5,.12],10:[.3,.8],11:[.6,.15],12:[.7,.2],13:[.5,.15]};for(let[i,[t,e]]of Object.entries(sv))ga[`w${i}_`]=3,Hl[`w${i}_`]=t,Fh[`w${i}_`]=e;var Qf={5:["w5_loop",.42],10:["w10_loop",.36]},tp={nova_pull:.6,nova_blast:1,toxin_cloud:.42,w4_charge:.45};for(let[i,t]of Object.entries(tp))Hl[i]=t,Fh[i]=.12;var rv=26,av=/Die$|^xenohit$|^xenopterahit$|^subterrahit$|^eldritchdie$/;function ep(){let i=null,t=null,e=null,n=0,s=0,r=!1,a=!1,o={name:""},c=0,l={},d={},h=[],u=[],p=()=>!r&&AUDIO.isSfx();document.addEventListener("visibilitychange",()=>{i&&(document.hidden?i.suspend():i.resume()).catch(v=>console.warn("sound",v.message))});async function _(){if(i){i.state==="suspended"&&i.resume();return}i=new(window.AudioContext||window.webkitAudioContext),t=i.createGain();let v=i.createDynamicsCompressor();v.threshold.value=-16,v.ratio.value=6,t.connect(v).connect(i.destination);let M=["roar",...jf,...iv,...nv,...Object.keys(tp),...Object.values(Qf).map(A=>A[0]),...Object.entries(ga).flatMap(([A,w])=>Array.from({length:w},(f,S)=>A+(S+1)))];await Promise.all(M.map(async A=>{try{let w=await fetch(Kf(A)||`assets/${jf.includes(A)?"SFX":"city/snd"}/${A}.mp3`);if(!w.ok)throw new Error(String(w.status));l[A]=await i.decodeAudioData(await w.arrayBuffer())}catch(w){console.warn("sound",A,w.message)}})),l.roar&&(e={src:i.createBufferSource(),gain:i.createGain()},e.src.buffer=l.roar,e.src.loop=!0,e.gain.gain.value=0,e.src.connect(e.gain).connect(t),e.src.start())}function y(v,M=0,A=0,w=1){if(s-(d[v]??-9)<Fh[v])return;d[v]=s;let f=ga[v]?v+(1+Math.floor(Math.random()*ga[v])):v,S=ga[v]?.92+Math.random()*.16:1,R=Hl[v]*w*(.75+Math.random()*.4)/(1+Math.max(0,-A)*.045),C=Math.max(-.8,Math.min(.8,M/9));if(x.keep&&h.push([+s.toFixed(3),f,+R.toFixed(3),+C.toFixed(2),+S.toFixed(2)]),!i||!p()||!l[f]||n>=rv)return;let T=i.createBufferSource(),D=i.createGain();if(T.buffer=l[f],T.playbackRate.value=S,D.gain.value=R,T.connect(D),i.createStereoPanner){let P=i.createStereoPanner();P.pan.value=C,D.connect(P).connect(t)}else D.connect(t);n++,T.onended=()=>{n--},T.start()}function g(v,M,A=0){if(x.keep&&h.push([+s.toFixed(3),v,M,+A.toFixed(2),1]),!i||!p()||!l[v])return;let w=i.createBufferSource(),f=i.createGain();if(w.buffer=l[v],f.gain.value=M,w.connect(f),i.createStereoPanner){let S=i.createStereoPanner();S.pan.value=Math.max(-.8,Math.min(.8,A)),f.connect(S).connect(t)}else f.connect(t);w.start()}let m=AUDIO.sample;AUDIO.sample=(v,M)=>{if(!(a&&av.test(v))){if(x.weapon>0){let A=x.weapon;x.weapon=-1,y(`w${A}_`,0,0);return}if(v==="explosion"||v==="explosion2"||v==="grenade"){y("blast",0,-14);return}if(v==="gun"){let A=Math.min(4,1+Math.floor(G.squad/9));for(let w=0;w<A;w++)u.push([w?w*.045+Math.random()*.03:0,(Math.random()-.5)*8,1/Math.sqrt(A)]);return}x.keep&&h.push([+s.toFixed(3),v,(M&&M.vol)??.3,0,(M&&M.rate)??1]),m(v,M),(v==="mg"||v==="pulse")&&y("shell",1.5,0)}},addEventListener("psdk:adstart",()=>{r=!0}),addEventListener("psdk:adend",()=>{r=!1});for(let v of["pointerdown","keydown","touchend"])addEventListener(v,_,{passive:!0});let x={play:y,clip:g,wake:_,heard:h,keep:!1,weapon:-1,hush(v){a=!0;try{return v()}finally{a=!1}},tick(v,M,A){s+=v,u=u.filter(T=>(T[0]-=v)>0?!0:(y("gun",T[1],0,T[2]),Math.random()<.3&&y("shell",T[1],0),!1));let w=p()&&!G.paused&&!document.hidden&&(G.state==="play"||G.state==="boss"),f=Math.min(1,Math.sqrt(M/260))*(.55+.45*Math.max(0,Math.min(1,1+A/30)))*Hl.roar;x.keep&&h.push([+s.toFixed(3),"roar",+f.toFixed(3),0,1]);let S=w&&enemies.count()+(G.boss?1:0)>0?Qf[G.weapon]:null,R=S?S[0]:"";if(R!==o.name&&(o.src&&(o.gain.gain.setTargetAtTime(0,i.currentTime,.06),o.src.stop(i.currentTime+.4)),o={name:""}),S&&!o.name&&i&&l[R]){let T=i.createBufferSource(),D=i.createGain();T.buffer=l[R],T.loop=!0,D.gain.value=0,D.gain.setTargetAtTime(S[1],i.currentTime,.05),T.connect(D).connect(t),T.start(),o={name:R,src:T,gain:D}}let C=w&&G.weapon===4&&G.ionCharge||0;C>0&&C<c&&y("w4_charge"),c=C,e&&e.gain.gain.setTargetAtTime(w?f:0,i.currentTime,w?.4:.08)},info:()=>({clips:Object.keys(l).length,playing:n,state:i&&i.state,roar:e&&+e.gain.gain.value.toFixed(3)})};return x}var Oh=2600,Bh=11,Vl=class{constructor(t){this.camera=new De(t,1,.05,20),this.scene=new as;let e=new bi,n=this.data=new $r(new Float32Array(Oh*Bh),Bh).setUsage(kn);e.setAttribute("position",new me(new Float32Array([-1,0,0,1,0,0,1,1,0,-1,1,0]),3)),e.setIndex([0,1,2,0,2,3]);for(let[r,a,o]of[["head",3,0],["tail",3,3],["wide",1,6],["tint",3,7],["comet",1,10]])e.setAttribute(r,new Nr(n,a,o));let s=new ae(e,new je({transparent:!0,depthTest:!1,depthWrite:!1,side:Ne,blending:Ei,blendSrc:On,blendDst:On,vertexShader:`attribute vec3 head, tail, tint; attribute float wide, comet; varying vec2 at; varying vec3 c; varying float len, w, tailed;
        void main() {                                                  // a dot or a streak, turned to face you
          vec3 d = tail - head, v = normalize(-(head + tail) * .5); len = length(d); w = wide; c = tint; tailed = comet;
          vec3 dir, side;
          if (len < 1e-5) { side = normalize(cross(v, vec3(0., 1., .001))); dir = cross(side, v); len = 0.; }
          else { dir = d / len; side = cross(dir, v); side = length(side) < 1e-5 ? vec3(1., 0., 0.) : normalize(side); }
          float t = mix(-w, len + w, position.y); at = vec2(position.x * w, t);
          gl_Position = projectionMatrix * viewMatrix * vec4(head + dir * t + side * at.x, 1.); }`,fragmentShader:`varying vec2 at; varying vec3 c; varying float len, w, tailed;
        void main() {
          float dist = length(vec2(at.x, at.y - clamp(at.y, 0., len))) / w, fade = 1., white = .7;
          if (tailed > .5) { float along = clamp(at.y / max(len, 1e-5), 0., 1.); fade = (1. - along) * (1. - along);
            dist = min(length(at) / w, dist / mix(.55, .12, along)); white = .9 * fade * fade; }
          if (dist >= 1.) discard;
          float bright = max(c.r, max(c.g, c.b));
          gl_FragColor = vec4((c * (1. - dist) * (1. - dist) + vec3(1., .97, .9) * bright * exp(-dist * dist * 14.) * white) * fade, 0.); }`}));s.frustumCulled=!1,this.geometry=e,this.scene.add(s)}draw(t,e,n){this.camera.aspect=e,this.camera.updateProjectionMatrix(),n.slice(0,Oh).forEach((s,r)=>this.data.array.set([...s.head,...s.tail,s.wide,...s.col.map(a=>a*s.alpha),s.streak?1:0],r*Bh)),this.geometry.instanceCount=Math.min(Oh,n.length),this.data.needsUpdate=!0,t.render(this.scene,this.camera)}};var np=900,ov=44,ip=1/Math.tan(ov*Math.PI/360),gn={w:1600,h:900,far:10,drop:.09};function sp(){let i=document.createElement("canvas"),t=i.getContext("2d"),e=new H,n=[],s=null;i.id="cityInk";function r(l,d,h){return e.set(l,d,h).project(s.camera),e.z>1||e.z<-1?null:{x:s.x+(e.x+1)/2*s.w,y:(1-e.y)/2*s.h,k:s.k}}function a(l){if(!s.rig){l(i.width,i.height);return}let d=gn.far*s.scale/ip,h=2*d/gn.h,u=-gn.far*s.scale,p=(m,x)=>(e.set((m-gn.w/2)*h,(gn.h/2-x)*h-gn.drop*-u,u).applyMatrix4(s.rig),r(e.x,e.y,e.z)),_=p(0,0),y=p(gn.w,0),g=p(0,gn.h);!_||!y||!g||(t.save(),t.transform((y.x-_.x)/gn.w,(y.y-_.y)/gn.w,(g.x-_.x)/gn.h,(g.y-_.y)/gn.h,_.x,_.y),l(gn.w,gn.h),t.restore())}function o(l,d,h,u,p="#0b0f14",_="900",y=!0){if(!d)return;let g=Math.max(9,h*d.k);t.font=`${y?"italic ":""}${_} ${g}px "Segoe UI",system-ui,sans-serif`,t.lineWidth=Math.max(2,g*.17),t.strokeStyle=p,t.fillStyle=u,t.strokeText(l,d.x,d.y),t.fillText(l,d.x,d.y)}function c(l,d,h,u){if(!l)return;d*=l.k;let p=Math.max(3,5*l.k);t.fillStyle="rgba(8,10,14,.8)",t.fillRect(l.x-d/2-1,l.y-1,d+2,p+2),t.fillStyle=u,t.fillRect(l.x-d/2,l.y,d*Math.max(0,Math.min(1,h)),p)}return{canvas:i,g:t,write:o,bar:c,size(l,d){i.width=l,i.height=d},street(l){n.push([l,!1])},panel(l){n.push([l,!0])},flush(l){t.clearRect(0,0,i.width,i.height);for(s of l){s.k=s.rig?s.h*s.camera.projectionMatrix.elements[5]/(np*ip):s.h/np,t.save(),t.beginPath(),t.rect(s.x,0,s.w,s.h),t.clip(),t.textAlign="center",t.lineJoin="round";for(let[d,h]of n)h?a(d):d(r);t.restore()}n=[]}}}var ri={y:15.5,z:13,lookZ:-11,fov:44},Wl={y:2.03,ahead:.3,fov:66,lookDown:.045},rp=.6,ap=5,op=.45,lp={start:26,full:.6},cp={tilt:.4,giant:3},dp=.82,_a=(i,t=0,e=1)=>Math.max(t,Math.min(e,i)),hp=i=>i*i*(3-2*i),up=()=>(G.state==="play"||G.state==="boss")&&!G.paused;function fp(){let i=new De(ri.fov,1,1,220),t=new De(ri.fov,1,1,220),e=[0,1].map(()=>{let f=new De;return f.matrixAutoUpdate=!1,f}),n=new re,s=new H,r=new H,a=new on,o=new on,c=new H(1,0,0),l=new H(1,1,1),d=new H,h=new re,u=0,p=0,_=0,y=null,g=f=>{u=_a(u+f)},m=f=>f.target&&f.target.closest&&f.target.closest("input,textarea,select,#forge,#forgeBtn,#hud,#spawnTool"),x=f=>f.touches?f.touches[0]:f,v=f=>{y=m(f)?null:{x:x(f).clientX,y:x(f).clientY,on:!1}},M=f=>{if(!y||!up())return;let{clientX:S,clientY:R}=x(f),C=Math.abs(S-y.x),T=Math.abs(R-y.y);if(!(!y.on&&Math.max(C,T)<lp.start)){if(C>T){y={x:S,y:R,on:y.on};return}y.on&&g((y.y-R)/(innerHeight*lp.full)),y={x:S,y:R,on:!0}}},A=()=>{y=null};for(let[f,S]of[["touchstart",v],["touchmove",M],["touchend",A],["touchcancel",A],["mousedown",v],["mousemove",M],["mouseup",A]])addEventListener(f,S,{passive:!0});addEventListener("wheel",f=>{up()&&!m(f)&&g(-Math.sign(f.deltaY)*.07)},{passive:!0});let w={ArrowUp:1,KeyW:1,ArrowDown:-1,KeyS:-1};return addEventListener("keydown",f=>{w[f.code]&&!m(f)&&(_=w[f.code])}),addEventListener("keyup",f=>{w[f.code]===_&&(_=0)}),addEventListener("blur",()=>{_=0,y=null}),{camera:i,high:t,eyes:e,rig:n,get zoom(){return p},get scale(){return 1+(cp.giant-1)*(1-hp(p))},hold:(f,S)=>g(f*S/ap),set(f){u=p=_a(f)},place(f,S,R,C,T,D,P){_&&g(_*f/ap);let I=_a((u-p)*Math.min(1,f*6),-op*f,op*f);p=Math.abs(u-p)<5e-4?u:p+I;let U=1-(1-p)**1.6,O=hp(_a((p-rp)/(1-rp)));s.set(S,ri.y*T,ri.z*T),r.set(R,Wl.y,C-Wl.ahead),t.position.copy(s),t.lookAt(S*.8,0,ri.lookZ*(1+(T-1)*.72)),t.updateMatrixWorld(),d.lerpVectors(s,r,U),i.position.copy(d),i.quaternion.copy(t.quaternion).slerp(o.setFromAxisAngle(c,-Wl.lookDown),O);let k=D*(1-.8*p);i.position.x+=(Math.random()-.5)*k,i.position.y+=(Math.random()-.5)*k;let W=ri.fov+(Wl.fov-ri.fov)*O,B=_a(d.distanceTo(r)/5,.08,1);return(W!==i.fov||B!==i.near)&&(i.fov=W,i.near=B,i.updateProjectionMatrix()),i.updateMatrixWorld(),P&&this.placeEyes(P,B,1-O),U},placeEyes(f,S,R){let C=this.scale;n.compose(d,a.setFromAxisAngle(c,-cp.tilt*R),l),f.forEach((T,D)=>{let P=e[D];h.compose(r.set(T[0]*C,T[1]*C,T[2]*C),a.set(T[3],T[4],T[5],T[6]),l),P.matrixWorld.multiplyMatrices(n,h),P.matrixWorldInverse.copy(P.matrixWorld).invert(),P.matrix.copy(P.matrixWorld),P.matrixWorldAutoUpdate=!1,P.near=S,P.far=220,P.projectionMatrix.makePerspective(T[7]*S,T[8]*S,T[9]*S,T[10]*S,S,P.far),P.projectionMatrixInverse.copy(P.projectionMatrix).invert()})}}}var pp=2.7,mp=150,gp=1.5,lv=46,kh={gap:.045,fall:.34,high:7},hv={more:{light:"#37b4ff",words:"#8fe0ff",edge:"#062a47",sound:"gate_more"},weapon:{light:"#ffb52e",words:"#ffd76a",edge:"#3d2203",sound:"gate_weapon"},less:{light:"#ff2f16",words:"#ff6a4c",edge:"#3a0903",sound:"gate_less"},same:{light:"#8fa3b0",words:"#d6e2ea",edge:"#1b242b",sound:null}},ze=(i,t)=>i+Math.random()*(t-i),Tn=i=>Math.max(0,Math.min(1,i)),Gh=i=>1-(1-Tn(i))**3,uv=i=>Math.abs(i)===1?"SOLDIER":"SOLDIERS";function _p(i,t,e,n){if(i.kind.startsWith("wpn")){let c=t.weapon===e.weapon;return{look:"weapon",big:WEAPONS[e.weapon].name.toUpperCase(),small:c?"ALREADY YOURS":"NEW WEAPON",icon:e.weapon,from:t.squad,to:e.squad}}let s=e.squad-t.squad,r=e.squad>=n&&(i.kind==="mul"?i.val>1:i.val>s);if(!s)return{look:"same",big:r?"SQUAD FULL":"NO CHANGE",small:"",from:t.squad,to:e.squad};let a=(s>0?"+":"\u2212")+Math.abs(s),o=i.kind==="mul"&&s>0;return{look:s>0?"more":"less",big:o?"\xD7"+i.val:a,small:(o?a+" ":"")+uv(s)+(r?" \xB7 SQUAD FULL":""),from:t.squad,to:e.squad}}function dv(){let i=document.createElement("canvas"),t=i.getContext("2d");i.width=256,i.height=128;for(let n=0;n<256;n+=2){let s=t.createLinearGradient(0,128,0,128*ze(0,.55)),r=ze(.12,.75);s.addColorStop(0,`rgba(255,255,255,${r})`),s.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=s,t.fillRect(n,0,2,128)}let e=new Mn(i);return e.wrapS=dn,e}function xp({scene:i,sound:t,ink:e,glow:n}){let s=T=>new Fn({transparent:!0,depthWrite:!1,blending:Jr,side:Ne,toneMapped:!1,...T}),r=new Te;r.setAttribute("position",new de([-.5,-.4,0,.5,-.2,0,-.1,.6,0],3));let a=new ls(r,s({opacity:.85}),mp);a.setColorAt(0,new Lt),a.frustumCulled=!1,a.count=0;let o=new ae(new cs(1,1,1,40,1,!0),s({map:dv()})),c=()=>{let T=new ae(new Hr(.86,1,56),s({}));return T.rotation.x=-Math.PI/2,T},l=c(),d=[c(),c(),c()],h=[a,o,l,...d];for(let T of h)T.visible=!1,T.renderOrder=3,i.add(T);let u=new re,p=new on,_=new Nn,y=new H,g=new H,m=new Lt,x=new Lt,v=null,M=[],A=[];function w(T,D){let P=hv[T.look];v={...T,...P,t:0,wide:D.x1-D.x0},M=T.look==="same"?[]:Array.from({length:mp},()=>{let I=ze(D.x0,D.x1),U=ze(.1,1.9),O=(I-(D.x0+D.x1)/2)/(D.x1-D.x0);return{x:I,y:U,z:D.z,vx:O*9+ze(-2,2),vy:ze(1.5,8.5),vz:ze(-9,5),a:ze(0,6),b:ze(0,6),va:ze(-9,9),vb:ze(-9,9),size:ze(.16,.6),white:Math.random()<.25}}),A=T.look==="same"?[]:Array.from({length:lv},()=>({x:ze(-6,6),y:ze(.6,5.5),z:ze(-20,-9),wait:ze(0,.75),to:ze(-1,1),size:ze(.35,.9)})),P.sound&&t.clip(P.sound,.75)}function f(T){if(a.visible=T<gp,a.count=a.visible?M.length:0,!a.visible)return;let D=1-(T/gp)**2;M.forEach((P,I)=>{let U=P.y+P.vy*T-8.5*T*T;u.compose(y.set(P.x+P.vx*T,Math.max(.05,U),P.z+P.vz*T),p.setFromEuler(_.set(P.a+P.va*T,P.b+P.vb*T,0)),g.setScalar(P.size*D)),a.setMatrixAt(I,u),a.setColorAt(I,P.white?x.setScalar(1.3*D):x.copy(m).multiplyScalar(1.5*D))}),a.instanceMatrix.needsUpdate=a.instanceColor.needsUpdate=!0}function S(T,D,P,I){let U=1-.75*I,O=Gh(T/.5),k=1-Tn((T-.7)/1.1),W=v.look!=="less";o.visible=k>0&&I<.7,o.position.set(D,3.6*O,1),o.scale.set(P+1.1,7.2*O,2.6),o.rotation.y=T*1.1,o.material.color.copy(m),o.material.opacity=.62*k*U;let B=Tn(T/.75);l.visible=B<1,l.position.set(D,.1,.4),l.scale.setScalar(1+15*Gh(B)),l.material.color.copy(m),l.material.opacity=.9*(1-B),d.forEach((Z,st)=>{let ct=Tn((T-.12-st*.2)/.9);Z.visible=ct>0&&ct<1,Z.position.set(D,W?.2+ct*5.2:4.6*(1-ct),1),Z.scale.set((P+1.5)*(1-ct*.25),3*(1-ct*.25),1),Z.material.color.copy(m),Z.material.opacity=.85*Math.sin(ct*Math.PI)*U});let q=Tn(1-T/.3)*U;q>0&&(n.add(D,1.4,-.6,13,m.r,m.g,m.b,.75*q),n.add(D,1.2,-.6,5,1,1,1,.8*q));for(let Z of A){let st=(T-Z.wait)/.7;if(st<=0||st>=1)continue;let ct=W?st*st:1-st*st,V=D+Z.to*P;n.add(Z.x+D+(V-Z.x-D)*ct,Z.y+(1.2-Z.y)*ct,Z.z*(1-ct)-.5,Z.size,m.r,m.g,m.b,.9*Math.sin(st*Math.PI)),n.add(Z.x+D+(V-Z.x-D)*ct,Z.y+(1.2-Z.y)*ct,Z.z*(1-ct)-.5,Z.size*.35,1,1,1,Math.sin(st*Math.PI))}}function R(T,D){let{t:P,big:I,small:U,from:O,to:k,icon:W}=v,B=e.g,q=D/900,Z=T/D<.8,st=P<.22?2.6-1.6*Gh(P/.22):1+.1*Math.sin(Tn((P-.22)/.2)*Math.PI),ct=Tn((P-pp+.45)/.45);if(B.save(),B.globalAlpha=Math.min(Tn(P/.08),1-ct),B.translate(T/2,D*(W!=null?.5:Z?.4:.37)-ct*60*q),B.textBaseline="alphabetic",W!=null&&IMGS.weaponIcons&&IMGS.weaponIcons.ok){let ot=IMGS.weaponIcons.height,ut=190*q*st;B.drawImage(IMGS.weaponIcons.img||IMGS.weaponIcons,W*ot,0,ot,ot,-ut/2,-ut-78*q,ut,ut)}let V=T*.9/q,ht=Math.min(W!=null?92:150,V/(I.length*.66));if(e.write(I,{x:0,y:0,k:q*st},ht,v.words,v.edge),U&&e.write(U,{x:0,y:56*q,k:q},Math.min(44,V/(U.length*.66)),"#ffffff",v.edge),O!==k){let ot=Tn((P-.3)/.8),ut=Math.round(O+(k-O)*ot);B.textAlign="right",e.write(String(O),{x:-34*q,y:116*q,k:q},40,"#b9c6cf",v.edge),B.textAlign="center",e.write("\u203A",{x:0,y:114*q,k:q},46,v.words,v.edge),B.textAlign="left",e.write(String(ut),{x:34*q,y:116*q,k:q*(1+.35*Math.sin(ot*Math.PI))},48,"#ffffff",v.edge)}B.restore()}function C(T,D){let P=.6*(1-Tn(v.t/.8));if(P<=0)return;let I=e.g,U=I.createRadialGradient(T/2,D/2,Math.min(T,D)*.42,T/2,D/2,Math.hypot(T,D)*.54);U.addColorStop(0,"rgba(0,0,0,0)"),U.addColorStop(1,v.light),I.save(),I.globalAlpha=P,I.fillStyle=U,I.fillRect(0,0,T,D),I.restore()}return{start:w,stop(){v=null;for(let T of h)T.visible=!1},get busy(){return!!v},count:T=>v&&v.from!==v.to&&v.to===T?{n:Math.round(v.from+(v.to-v.from)*Tn((v.t-.3)/.8)),swell:1+.5*Math.sin(Tn(v.t/1.1)*Math.PI)}:{n:T,swell:1},arrive(T,D){if(!v||v.to<=v.from||T<D)return null;let P=(v.t-.18-(T-D)*kh.gap)/kh.fall;return P>=1.6?null:{up:P>=1?0:(1-Tn(P)**2)*kh.high,hidden:P<=0,lit:P>=1?1-(P-1)/.6:.5}},from:()=>v?v.from:0,draw(T,D,P,I,U){if(v){if(v.t+=T,v.t>=pp){this.stop();return}m.set(v.light),f(v.t),v.look!=="same"&&S(v.t,D,P,I),!U&&v.look!=="same"&&e.panel(C),e.panel(R)}}}}var xa=Math.PI*2,fv=-34,Nt={fire:[1,.5,.12],amber:[1,.72,.3],blue:[.15,.55,1],ice:[.45,.85,1],violet:[.68,.28,1],lava:[1,.33,.05],sun:[1,.85,.35],teal:[.1,1,.8],red:[1,.22,.1],acid:[.42,1,.12],purple:[.75,.3,1]},bs={time:.6,reach:4.2,pull:7,wide:1.45},Es={time:3.6,wide:2.7,bite:.16},ai=(i,t)=>i+Math.random()*(t-i);function yp({lines:i,glow:t,smoke:e,sound:n,laneX:s,laneZ:r,M:a,muzzles:o,LANE:c}){let l=[],d=[],h=[],u=(x,v)=>{let M=playerY()+v/a;return[CFG.W/2+x/c*roadHalfWidthAtY(M),M]},p=(x,v,M,A,w,f=.7)=>e({x,y:v,z:M,t:0,life:f,size:A,dark:w}),_={0:(x,v,M)=>i.add(x,1.36,v+1.1,x,1.36,v-1.1,.1*M,Nt.amber),1:(x,v,M)=>{let A=.24*Math.cos(v*.9),w=.24*Math.cos((v-1)*.9);for(let f of[1,-1])i.add(x+A*f,1.36,v+.6,x+w*f,1.36,v-.6,.14*M,Nt.blue);t.add(x,1.36,v,1.2*M,...Nt.blue,.55)},2:(x,v,M)=>{i.add(x,1.36,v+.5,x,1.36,v-.45,.09*M,Nt.violet),t.add(x,1.36,v,.6*M,...Nt.violet,.6)},3:(x,v,M,A)=>{let w=1+.15*Math.sin(A*40+x);t.add(x,1.36,v,2.3*w*M,...Nt.lava,.75),t.add(x,1.36,v,1.15*w*M,1,.75,.3,1);for(let f=1;f<4;f++)t.add(x+ai(-.1,.1),1.36-f*.06,v+f*.5,(1.1-f*.24)*M,...Nt.lava,.6-f*.13)},4:(x,v,M,A)=>{i.add(x,1.36,-1,x,1.36,v,1.15*M,Nt.sun,.9),i.add(x,1.36,-1,x,1.36,v,.4*M,[1,1,1],1),t.add(x,1.36,v,6*M,...Nt.sun,.8),t.add(x,1.36,v,2.6*M,1,1,1,1),t.add(x,.1,v,9,...Nt.sun,.3);for(let w=0;w<3;w++)i.bolt(x,1.36,v*w/3-1,x+Math.sin(A*30+w)*.6,1.36,v*(w+1)/3,.07*M,Nt.ice,.8,.8)},5:(x,v,M,A,w)=>{let f=1-w.life/(WEAPONS[5].life||.42),S=(.7+f*3.1)*(.6+.4*M),R=1.36+f*.7;t.add(x+ai(-.15,.15),R,v,S,1,.55-f*.32,.12*(1-f),.62*(1-f*.55)),f<.35&&t.add(x,1.36,v,S*.6,.5,.7,1,.5),f>.8&&Math.random()<.06&&p(x,R+.5,v,1.5,.06,.9)},6:(x,v,M,A)=>{let w=Math.min(-.6,v+15);i.add(x,1.36,w,x,1.36,v,.2*M,Nt.ice),i.add(x,1.36,w,x,1.36,v,.75*M,Nt.blue,.35,0);for(let f=0;f<12;f++){let S=f/12,R=S*20+A*14,C=R+1.67,T=.36*M,D=(v-w)/12;i.add(x+Math.cos(R)*T,1.36+Math.sin(R)*T,w+f*D,x+Math.cos(C)*T,1.36+Math.sin(C)*T,w+(f+1)*D,.06*M,Nt.ice,.9)}t.add(x,1.36,v,1.8*M,...Nt.ice,1)},7:(x,v,M)=>{y(x,v,M,1,Nt.fire),Math.random()<.8&&p(x,1.36,v+1.3,.75,.32,.8)},8:(x,v,M)=>{for(let A=0;A<3;A++)i.add(x,1.36,v+A*.85,x,1.36,v+A*.85-.6,.15*M,Nt.teal);t.add(x,1.36,v-.4,1*M,...Nt.teal,.8)},9:(x,v,M)=>{y(x,v,M,.55,Nt.red),Math.random()<.6&&p(x,1.36,v+.7,.4,.4,.6)},10:()=>{},11:()=>{},12:(x,v,M,A)=>{t.add(x,1.36,v,3*M,...Nt.sun,.55),t.add(x,1.36,v,.9*M,.05,.02,.1,1);for(let w=0;w<6;w++){let f=A*9+w*xa/6,S=.62*M;i.add(x+Math.cos(f)*S,1.36+Math.sin(f)*S,v,x+Math.cos(f-.9)*S,1.36+Math.sin(f-.9)*S,v+.35,.09*M,Nt.sun)}},13:(x,v,M)=>{i.add(x,1.36,v+.9,x,1.36,v-.5,.13*M,Nt.acid),t.add(x,1.36,v,1.3*M,...Nt.acid,.7),Math.random()<.5&&t.add(x+ai(-.2,.2),ai(.2,1),v+ai(.5,1.8),.4,...Nt.acid,.7)}};function y(x,v,M,A,w){i.add(x,1.36,v+.5*A,x,1.36,v-.7*A,.16*A*M,[.75,.78,.8],1,.6),i.add(x,1.36,v+(.5+ai(1.4,2.2))*A,x,1.36,v+.35*A,.24*A*M,w),t.add(x,1.36,v+.7*A,2.2*A*M,...w,.9),t.add(x,.1,v,4*A,...w,.25)}let g={0:[Nt.amber,.055,1.6],1:[Nt.blue,.09,.9],2:[Nt.violet,.07,.6],3:[Nt.lava,.16,.7],8:[Nt.teal,.08,1.1]};function m(x){let v=s(G.px,playerY()),M=.85+Math.random()*.3,A=G.boss?Math.min(-6,r(G.boss.y+130)):fv;for(let[w,f]of o.slice(0,7))i.add(w,1.36,f-1,v,1.36,-4.5,.07*x,Nt.blue,.9);i.add(v,1.36,-4.3,v,1.36,A,.2*M*x,Nt.ice),i.add(v,1.36,-4.3,v,1.36,A,.85*M*x,Nt.blue,.4,0),t.add(v,1.36,-4.5,2*M*x,...Nt.ice,.9),t.add(v,1.36,A,2.6*M,...Nt.ice,.9);for(let w=0;w<5;w++){let f=ai(-6,A);i.add(v,1.36,f,v+ai(-.9,.9),ai(.4,2.4),f+ai(-.6,.6),.05,Nt.ice,.9)}}return{clear(){l=[],d=[],h=[]},pull(x){l.push({x:s(x.x,x.y),z:r(x.y),t:0,aoe:x.aoe,dmg:x.dmg,seen:new Set}),n.play("nova_pull",s(x.x,x.y),r(x.y))},update(x,v){l=l.filter(M=>{if(M.t+=x,M.z+=v,enemies.each(f=>{if(f.mode===1)return;let S=M.x-s(f.x,f.y),R=M.z-r(f.y),C=Math.hypot(S,R),T=f.horde?1:.25;C>bs.reach||C<.4||(f.lane=Math.max(-.95,Math.min(.95,f.lane+S/C*bs.pull*T*x/c)),f.y+=R/C*bs.pull*T*x/a)}),M.t<bs.time)return!0;let[A,w]=u(M.x,M.z);return boom(A,w,1.9),queueBlast(A,w,M.aoe*bs.wide,M.dmg),G.shake=Math.max(G.shake,8),n.play("nova_blast",M.x,M.z),h.push({kind:"ring",x:M.x,z:M.z,t:0,life:.45}),!1}),bullets.each(M=>{if(M.tier!==13||M.purple||!(M.poison>0))return;let A=s(M.x,M.y),w=r(M.y),f=w<-26;f||enemies.each(S=>{!f&&S.mode!==1&&Math.abs(s(S.x,S.y)-A)<.9&&Math.abs(r(S.y)-w)<.9&&(f=!0)}),f&&(d.push({x:A,z:w,t:0,next:0,dmg:M.dmg}),n.play("toxin_cloud",A,w),bullets.release(M))}),d.length>14&&(d=d.slice(-14)),d=d.filter(M=>(M.t+=x,M.z+=v,M.next-=x,M.next<=0&&(M.next=Es.bite,enemies.each(A=>{if(A.mode===1)return;let w=s(A.x,A.y)-M.x,f=r(A.y)-M.z;w*w+f*f<Es.wide*Es.wide&&damageEnemy(A,M.dmg*Es.bite*1.6,A.x,A.y)})),M.t<Es.time&&M.z<6)),h=h.filter(M=>(M.t+=x,M.z+=v,M.t<M.life))},draw(x,v){let M=1-.55*x,A=G.t,w=G.weapon;if(bullets.each(f=>{let S=s(f.x,f.y),R=r(f.y);if(!(R<-56||!f.vis&&!f.grenade)){if(f.purple){i.add(S,2.2,R+.8,S,1.6,R-.6,.1*M,Nt.purple);return}if(f.grenade&&!f.rocketArt){y(S,R,M,1.5,Nt.fire);return}(_[f.tier]||_[0])(S,R,M,A,f)}}),w===10&&v&&m(M),w===4&&G.ionCharge>0){let f=s(G.px,playerY()),S=G.ionCharge*G.ionCharge;t.add(f,2.1,-2,(.6+4*S)*M,...Nt.sun,.75),t.add(f,2.1,-2,(.2+1.6*S)*M,1,1,1,1);for(let R=0;R<7;R++){let C=R*xa/7+A*3,T=1-(A*1.6+R*.3)%1,D=.5+T*2.4;i.add(f+Math.cos(C)*D,2.1+Math.sin(C)*D*.7,-2,f+Math.cos(C)*D*.7,2.1+Math.sin(C)*D*.5,-2,.05,Nt.sun,S)}}for(let f of l){let S=f.t/bs.time;t.add(f.x,1.4,f.z,6.5*(1-S*.6),...Nt.sun,.5),t.add(f.x,1.4,f.z,1.2+S,1,1,.9,1);for(let R=0;R<14;R++){let C=R*xa/14+S*7,T=bs.reach*(1-(S*1.3+R*.13)%1),D=C+.35;i.add(f.x+Math.cos(C)*T,.7,f.z+Math.sin(C)*T,f.x+Math.cos(D)*T*.75,1.1,f.z+Math.sin(D)*T*.75,.1,Nt.sun,.9)}}for(let f of h){let S=f.t/f.life,R=1+S*7,C=1-S;for(let T=0;T<24;T++){let D=T*xa/24,P=D+xa/24;i.add(f.x+Math.cos(D)*R,.5,f.z+Math.sin(D)*R,f.x+Math.cos(P)*R,.5,f.z+Math.sin(P)*R,.35*C,Nt.sun,C)}}for(let f of d){let S=Math.min(1,f.t*4,(Es.time-f.t)*1.5);for(let R=0;R<9;R++){let C=R*2.4+A*.5,T=Es.wide*Math.sqrt(R/9)*.85;t.add(f.x+Math.cos(C)*T,.5+.35*Math.sin(A*2+R),f.z+Math.sin(C)*T,2.4,.2,.62,.06,.3*S)}for(let R=0;R<4;R++){let C=(A*.9+R/4)%1,T=R*1.9+Math.floor(A*.9+R/4)*2.3;t.add(f.x+Math.cos(T)*1.6,.3+C*1.4,f.z+Math.sin(T)*1.6,.3,...Nt.acid,S*(1-C))}}},tracer(x,v,M,A,w,f,S){let[R,C,T]=g[x]||[this.color(),.07,1],D=A-v,P=w-M,I=Math.hypot(D,P)||1,U=v+D*f,O=M+P*f;i.add(U-D/I*T,1.36,O-P/I*T,U,1.36,O,C*S,R)},lightning(x,v,M,A,w){i.bolt(x,1.3,v,M,1,A,.14,Nt.violet,w,.45),t.add(M,1,A,1.6,...Nt.violet,w*.8)},color:()=>(g[G.weapon]||[[Nt.amber,Nt.blue,Nt.violet,Nt.lava,Nt.sun,Nt.fire,Nt.ice,Nt.fire,Nt.teal,Nt.red,Nt.ice,Nt.violet,Nt.sun,Nt.acid][G.weapon]||Nt.amber])[0]}}var pv=`attribute vec3 a; attribute vec3 b; attribute vec4 tint; attribute vec2 shape; varying vec4 c; varying vec2 at; varying float hot;
void main(){ vec4 p = modelViewMatrix * vec4(a,1.), q = modelViewMatrix * vec4(b,1.); vec3 d = q.xyz - p.xyz; vec4 e = mix(p, q, position.y);
  vec3 n = normalize(cross(length(d) > .0001 ? normalize(d) : vec3(0.,0.,1.), normalize(-e.xyz)) + vec3(.00001)); e.xyz += n * position.x * shape.x;
  c = tint; hot = shape.y; at = position.xy; gl_Position = projectionMatrix * e; }`,mv=`varying vec4 c; varying vec2 at; varying float hot;
void main(){ float d = abs(at.x), ends = smoothstep(0., .12, at.y) * smoothstep(1., .9, at.y), halo = pow(1. - d, 2.2), core = smoothstep(.34, .08, d) * hot;
  gl_FragColor = vec4((c.rgb * halo + vec3(core)) * c.a * ends, 1.); }`,Xl=class{constructor(t){this.max=t,this.n=0;let e=new bi,n=s=>{let r=new Mi(new Float32Array(t*s),s);return r.setUsage(kn),r};e.setAttribute("position",new de([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]);for(let[s,r]of[["a",3],["b",3],["tint",4],["shape",2]])e.setAttribute(s,n(r));this.mesh=new ae(e,new je({vertexShader:pv,fragmentShader:mv,transparent:!0,depthWrite:!1,side:Ne,blending:Ei,blendSrc:On,blendDst:On})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=3}add(t,e,n,s,r,a,o,[c,l,d],h=1,u=1){if(this.n>=this.max)return;let p=this.n++,{a:_,b:y,tint:g,shape:m}=this.mesh.geometry.attributes;_.setXYZ(p,t,e,n),y.setXYZ(p,s,r,a),g.setXYZW(p,c,l,d,h),m.setXY(p,o,u)}bolt(t,e,n,s,r,a,o,c,l=1,d=.35){let h=Math.max(3,Math.min(9,Math.round(Math.hypot(s-t,a-n)*1.4))),u=t,p=e,_=n;for(let y=1;y<=h;y++){let g=y/h,m=y<h?d:0,x=t+(s-t)*g+(Math.random()-.5)*2*m,v=e+(r-e)*g+(Math.random()-.5)*m,M=n+(a-n)*g+(Math.random()-.5)*2*m;this.add(u,p,_,x,v,M,o,c,l),y<h&&Math.random()<.3&&this.add(x,v,M,x+(Math.random()-.5)*1.6,v+(Math.random()-.3),M+(Math.random()-.5)*1.6,o*.5,c,l*.7),[u,p,_]=[x,v,M]}}end(){let t=this.mesh.geometry;t.instanceCount=this.n,this.mesh.visible=this.n>0,this.n=0;for(let e of["a","b","tint","shape"])t.attributes[e].needsUpdate=!0}};var ql='"Segoe UI",system-ui,sans-serif',ya="#d9cfb4",zh="#8d9396",tn="#ffb347",va="#6fe3ff",Ma="#8dff9a",Hh="#ff5a43",Pe={top:268,step:176,h:160,x:34},vp={"Chain Lightning":["Hits can fork into the bodies nearby","#b48bff"],"Drone Escort":["Two drones circle the squad and shoot","#6fe3ff"],"Orbital Laser":["A strike from above into the thick of them","#ff8a4a"],"Acid Rounds":["Every hit keeps burning through","#9dff4f"],Magnet:["Orbs fly to you from much further","#ffd35c"],Overclock:["The whole squad fires faster","#ff5f7a"],"Shield Matrix":["Takes the first hits for the squad","#5cb8ff"]},$i=i=>Math.max(0,Math.min(1,i)),Yl=i=>1-(1-$i(i))**3,Vh=i=>{let t=$i(i);return 1+2.2*(t-1)**3+1.2*(t-1)**2},Ii=()=>performance.now()/1e3;function Mp({hook:i,sound:t,ready:e}){let n={},s=Object.fromEntries(["steel","bone"].map(P=>{let I=new Image;return I.src=`assets/city/${P}.jpg`,[P,I]})),r={state:"",at:0},a=[],o=null,c=()=>(r.state!==G.state&&(r={state:G.state,at:Ii()},a=[],o=null),Ii()-r.at);function l(P,I,U,O,k,{align:W="center",weight:B=900,italic:q=!1,glow:Z=0,edge:st=0,max:ct=0}={}){for(cx.textAlign=W,cx.font=`${q?"italic ":""}${B} ${O}px ${ql}`;ct&&O>9&&cx.measureText(P).width>ct;)cx.font=`${q?"italic ":""}${B} ${--O}px ${ql}`;st&&(cx.lineJoin="round",cx.lineWidth=st,cx.strokeStyle="#07090b",cx.strokeText(P,I,U)),Z&&(cx.shadowColor=k,cx.shadowBlur=Z),cx.fillStyle=k,cx.fillText(P,I,U),cx.shadowBlur=0}function d(P,I,U,O,k){let W=Vh(k/.45);if(W<=0)return;for(cx.save(),cx.translate(CFG.W/2,I),cx.scale(W,W),cx.textAlign="center",cx.font=`italic 900 ${U}px ${ql}`;cx.measureText(P).width>CFG.W-50;)cx.font=`italic 900 ${--U}px ${ql}`;let B=cx.createLinearGradient(0,-U*.75,0,U*.1);[[0,"#ffffff"],[.42,"#c9ccc8"],[.5,"#6b6f70"],[.62,"#b9ad92"],[1,O]].forEach(st=>B.addColorStop(...st)),cx.lineJoin="round",cx.lineWidth=U*.24,cx.strokeStyle="#06080a",cx.shadowColor=O,cx.shadowBlur=30,cx.strokeText(P,0,0),cx.shadowBlur=0,cx.fillStyle=B,cx.fillText(P,0,0);let q=k*.45%1.6*CFG.W-CFG.W*.55;cx.globalCompositeOperation="source-atop",cx.restore();let Z=210*W;cx.fillStyle=O,cx.globalAlpha=.8,cx.fillRect(CFG.W/2-Z,I+U*.36,Z*2,2),cx.globalAlpha=1,cx.fillStyle="#fff",cx.fillRect(CFG.W/2-Z+$i(q/CFG.W+.5)*Z*2-14,I+U*.36,28,2)}function h(P,I,U,O,k,{lit:W=0,ribs:B=!0}={}){let q=s.steel.complete&&s.steel.naturalWidth&&s.bone.complete&&s.bone.naturalWidth,Z=[Math.round(U),Math.round(O),B,!!q].join();if(!n[Z]){let st=n[Z]=document.createElement("canvas"),ct=2,V=st.getContext("2d");st.width=U*ct,st.height=O*ct,V.scale(ct,ct);let ht=Math.min(16,O*.28),ot=Y=>{V.beginPath(),V.moveTo(ht+Y,Y),V.lineTo(U-Y,Y),V.lineTo(U-Y,O-ht-Y),V.lineTo(U-ht-Y,O-Y),V.lineTo(Y,O-Y),V.lineTo(Y,ht+Y),V.closePath()};if(ot(0),V.fillStyle="#23211d",V.fill(),V.save(),ot(0),V.clip(),q&&(V.globalAlpha=.9,V.drawImage(s.bone,0,0,512,512*O/U,0,0,U,O),V.globalAlpha=1),B)for(let Y=8;Y<U;Y+=13)V.fillStyle="rgba(0,0,0,.5)",V.fillRect(Y,0,3,O),V.fillStyle="rgba(255,240,210,.16)",V.fillRect(Y+3,0,1.5,O);let ut=V.createLinearGradient(0,0,U,O);ut.addColorStop(0,"rgba(40,30,18,.15)"),ut.addColorStop(.5,"rgba(24,18,10,.6)"),ut.addColorStop(1,"rgba(60,44,24,.3)"),V.fillStyle=ut,V.fillRect(0,0,U,O),V.restore();let N=O>70?7:3;ot(N),V.fillStyle="#0b0e11",V.fill(),V.save(),ot(N),V.clip(),q&&(V.globalAlpha=.5,V.drawImage(s.steel,0,0,700,700*O/U,0,0,U,O),V.globalAlpha=1);let $=V.createLinearGradient(0,0,0,O);$.addColorStop(0,"rgba(150,170,180,.22)"),$.addColorStop(.25,"rgba(10,14,18,.35)"),$.addColorStop(1,"rgba(2,3,5,.82)"),V.fillStyle=$,V.fillRect(0,0,U,O),V.restore(),ot(N),V.lineWidth=1,V.strokeStyle="rgba(0,0,0,.9)",V.stroke(),ot(N+1.2),V.strokeStyle="rgba(255,255,255,.12)",V.stroke()}if(W&&k){let st=Z+k,ct=40,V=n[st];if(!V){V=n[st]=document.createElement("canvas"),V.width=U+ct*2,V.height=O+ct*2;let ot=V.getContext("2d");ot.shadowColor=k,ot.shadowBlur=30;for(let ut=0;ut<2;ut++)ot.drawImage(n[Z],ct,ct,U,O)}let ht=cx.globalAlpha;cx.globalAlpha=ht*Math.min(1,W),cx.drawImage(V,P-ct,I-ct),cx.globalAlpha=ht}if(cx.drawImage(n[Z],P,I,U,O),k){let st=cx.globalAlpha;cx.globalAlpha=st*Math.min(1,.35+.65*W),cx.fillStyle=k,cx.fillRect(P+20,I+3,U*.24,2),cx.fillRect(P+U-20-U*.24,I+O-5,U*.24,2),cx.globalAlpha=st}}function u(P,I,U=.4){cx.clearRect(-20,-20,CFG.W+40,CFG.H+40);let O=Ii(),k=`radial-gradient(circle at 50% ${Math.round(U*100)}%, ${P}40, ${P}10 45%, transparent 75%), rgba(5,8,11,${G.state==="perk"?I:1})`;p.dataset.back!==k&&(p.dataset.back=k,p.style.background=k),cx.save(),cx.globalCompositeOperation="lighter",cx.translate(CFG.W/2,CFG.H*U),cx.fillStyle=P;for(let W=0;W<12;W++){let B=W*Math.PI/6+O*.07;cx.globalAlpha=.035+.02*Math.sin(O+W*2),cx.beginPath(),cx.moveTo(0,0),cx.lineTo(Math.cos(B)*900,Math.sin(B)*900),cx.lineTo(Math.cos(B+.16)*900,Math.sin(B+.16)*900),cx.fill()}cx.restore(),cx.save(),cx.globalCompositeOperation="lighter",a.length<46&&a.push({x:Math.random()*CFG.W,y:CFG.H+10,v:30+Math.random()*90,r:.8+Math.random()*2,p:Math.random()*6,t:O}),a=a.filter(W=>W.y-(O-W.t)*W.v>-10);for(let W of a)cx.globalAlpha=.35+.35*Math.sin(O*4+W.p),cx.fillStyle=P,cx.beginPath(),cx.arc(W.x+Math.sin(O+W.p)*14,W.y-(O-W.t)*W.v,W.r,0,7),cx.fill();cx.restore(),cx.globalAlpha=1}let p=document.createElement("div");p.style.cssText="position:fixed;inset:0;z-index:1;display:none;pointer-events:none",document.body.appendChild(p);let _=["perk","debrief","shop","win","dead"],y=!1,g=!1;function m(){c();let P=e()&&_.includes(G.state)&&!G.paused,I=e()&&!!G.paused;if(I!==g&&(g=I,I?(p.style.background="rgba(4,6,8,.62)",p.dataset.back="",p.style.display="block"):P||(p.style.display="none")),P){let U=innerHeight-cv.clientHeight;cv.style.transform=U>8?`translateY(${Math.round(U*.42)}px)`:""}P!==y&&(y=P,p.style.display=P||I?"block":"none",document.body.classList.toggle("between",P),P||(cv.style.transform=""))}i("draw",P=>()=>{m(),P()});let x=(P,I,U,O,k)=>{let W=IMGS[P];if(!W||!W.ok||I===void 0)return!1;let B=W.height;return cx.drawImage(W.img||W,I*B,0,B,B,U-k/2,O-k/2,k,k),!0};function v(P,I,U,O,k){cx.save(),cx.translate(P,I),cx.globalCompositeOperation="lighter";let W=cx.createRadialGradient(0,0,4,0,0,U*1.25);W.addColorStop(0,O+"99"),W.addColorStop(1,O+"00"),cx.fillStyle=W,cx.fillRect(-U*1.3,-U*1.3,U*2.6,U*2.6),cx.strokeStyle=O;for(let[B,q,Z,st]of[[1,2.5,3,.7],[.84,1.2,7,-1.1]]){cx.lineWidth=q;for(let ct=0;ct<Z;ct++){let V=k*st+ct*6.283/Z;cx.beginPath(),cx.arc(0,0,U*B,V,V+6.283/Z*.62),cx.stroke()}}cx.restore()}function M(P,I,U,O){if(cx.save(),cx.translate(I,U),cx.strokeStyle=cx.fillStyle=O,cx.lineWidth=7,cx.lineCap="round",cx.shadowColor=O,cx.shadowBlur=14,P==="Magnet")cx.beginPath(),cx.arc(0,-4,20,Math.PI,0),cx.lineTo(20,20),cx.moveTo(-20,-4),cx.lineTo(-20,20),cx.stroke(),cx.fillStyle="#fff",cx.fillRect(-24,14,8,9),cx.fillRect(16,14,8,9);else for(let k=0;k<3;k++)cx.beginPath(),cx.moveTo(-18+k*14,-18),cx.lineTo(-4+k*14,0),cx.lineTo(-18+k*14,18),cx.stroke();cx.restore()}function A(){let P=c(),I=Ii();u(tn,.72,.46),d("CHOOSE A POWER",178,48,tn,P),P>.3&&l("The squad grows stronger",CFG.W/2,226,17,zh,{weight:600}),perkChoices.forEach((U,O)=>{let k=Yl((P-.16-O*.11)/.38);if(k<=0)return;let[W,B]=vp[U]||["",va],q=Pe.top+O*Pe.step,Z=CFG.W-Pe.x*2,st=G.perks[U]||0,ct=.35+.25*Math.sin(I*2.4+O*1.3),V=o&&o.i===O,ht=o&&!V?1-$i((I-o.at)/.2):1;if(cx.save(),cx.globalAlpha=k*ht,cx.translate((1-k)*(O%2?420:-420),0),V){let N=1+.06*Math.sin($i((I-o.at)/.35)*Math.PI);cx.translate(CFG.W/2,q+Pe.h/2),cx.scale(N,N),cx.translate(-CFG.W/2,-q-Pe.h/2)}h(Pe.x,q,Z,Pe.h,B,{lit:V?1.6:ct});let ot=Pe.x+82,ut=q+Pe.h/2;v(ot,ut,58,B,I+O),x("perkIcons",PERK_ICON[U],ot,ut,92)||M(U,ot,ut,B),l(U.toUpperCase(),Pe.x+160,q+58,27,"#ffffff",{align:"left",edge:5,max:Z-180}),l(W,Pe.x+160,q+86,16,"#c3cbd0",{align:"left",weight:600,max:Z-180});for(let N=0;N<BAL.perks.maxRank;N++){let $=Pe.x+162+N*46,Y=N===st;cx.fillStyle=N<st||Y?B:"#22282d",cx.globalAlpha=k*ht*(Y?.45+.55*Math.abs(Math.sin(I*4)):1),cx.beginPath(),cx.moveTo($+6,q+110),cx.lineTo($+40,q+110),cx.lineTo($+34,q+122),cx.lineTo($,q+122),cx.fill()}cx.globalAlpha=k*ht,l(st?"RANK "+(st+1):"NEW",Pe.x+Z-26,q+122,15,st?ya:B,{align:"right"}),cx.restore(),cx.globalAlpha=1}),P>1&&(cx.globalAlpha=.55+.45*Math.sin(I*3),l("TAP ONE",CFG.W/2,Pe.top+3*Pe.step+34,17,ya),cx.globalAlpha=1)}function w(P){if(o||c()<.45)return;let I=Math.floor((P-Pe.top)/Pe.step),U=perkChoices[I];I<0||!U||(P-Pe.top)%Pe.step>Pe.h||(o={i:I,at:Ii()},AUDIO.sample("perk"),t.clip("fanfare_weapon",.6),setTimeout(()=>{o=null,G.state==="perk"&&(G.perks[U]=Math.min(BAL.perks.maxRank,(G.perks[U]||0)+1),announce(U.toUpperCase()+" ONLINE",(vp[U]||[])[1]||va),G.state=G.boss?"boss":"play")},380))}function f(){let P=Math.min(G.debriefT,900),I=Ii(),U=debriefRows(),O=U.find(ot=>ot.big),k=tn,W=34,B=CFG.W-68;u(k,.62,.34),d("LEVEL "+(G.mode==="endless"?G.loop:G.level-1),128,62,k,P+.05),d("CLEARED",186,40,k,P-.12);let q=$i((P-.35)/1.1),Z=Math.round(O.value*(1-(1-q)**3));if(P<900&&q>0&&q<1&&G.debriefLastVal.total!==Z&&(G.debriefLastVal.total=Z,debriefTone(Z)),P>.3){let ot=Yl((P-.3)/.3),ut=q>=1?Math.max(0,1-(P-1.45)/.4):0;cx.save(),cx.translate(W,0),cx.scale(Math.max(.01,ot),1),h(0,226,B,158,k,{lit:.4+ut}),cx.restore(),ot>.95&&(v(CFG.W/2,300,64+ut*40,k,I),l(Z.toLocaleString("en-US"),CFG.W/2,326,84+ut*16,"#ffffff",{edge:12,glow:22,italic:!0,max:B-60}),l("KILLS",CFG.W/2,362,18,tn))}let st=U.filter(ot=>!ot.big&&ot.kind!==void 0).slice(0,5),ct=Math.max(1,...st.map(ot=>ot.value));st.forEach((ot,ut)=>{let N=Yl((P-1.5-ut*.12)/.4),$=424+(5-st.length)*17+ut*38;if(N<=0)return;cx.globalAlpha=N,l(ot.label,W+10,$,17,"#d5dadc",{align:"left",weight:700,max:176}),cx.fillStyle="#12171b",cx.fillRect(W+196,$-12,190,11);let Y=cx.createLinearGradient(W+196,0,W+386,0);Y.addColorStop(0,"#7a2416"),Y.addColorStop(1,"#ff8a4a"),cx.fillStyle=Y,cx.fillRect(W+196,$-12,190*Math.max(.03,Math.sqrt(ot.value/ct))*N,11),l(Math.round(ot.value*N).toLocaleString("en-US"),W+B-8,$,19,"#ffffff",{align:"right"}),cx.globalAlpha=1});let V=[["SOLDIERS",Math.max(0,Math.round(G.squad)),va],["LIFE ORBS",G.lvlBio||0,"#5cb8ff"],["GOLD ORBS",G.lvlOrbs||0,"#ffd35c"],["CREDITS",G.lvlCredits||0,Ma]],ht=(B-14)/2;V.forEach(([ot,ut,N],$)=>{let Y=Vh((P-2.1-$*.14)/.35),Q=W+$%2*(ht+14),ft=622+Math.floor($/2)*92;Y<=0||(cx.save(),cx.translate(Q+ht/2,ft+40),cx.scale(Y,Y),cx.translate(-Q-ht/2,-ft-40),h(Q,ft,ht,80,N,{lit:.35}),l(Math.round(ut*$i((P-2.1-$*.14)/.6)).toLocaleString("en-US"),Q+ht/2,ft+44,34,"#ffffff",{edge:6,glow:10}),l(ot,Q+ht/2,ft+65,13,N),cx.restore())}),G.debriefDone?S("ARMORY",822,tn,I):P>.8&&l("TAP TO SKIP",CFG.W/2,872,14,zh)}function S(P,I,U,O){let k=.6+.4*Math.sin(O*3.4);h(50,I,CFG.W-100,62,U,{lit:k}),l(P,CFG.W/2-10,I+41,27,"#ffffff",{edge:5,max:CFG.W-170});for(let W=0;W<3;W++){cx.globalAlpha=.25+.75*$i(1-Math.abs(O*2.2%4-W)),cx.strokeStyle=U,cx.lineWidth=4;let B=CFG.W-116+W*13;cx.beginPath(),cx.moveTo(B,I+21),cx.lineTo(B+9,I+31),cx.lineTo(B,I+41),cx.stroke()}cx.globalAlpha=1}function R(){let P=c(),I=Ii(),U=armColW(),O=armRowH(),k=Math.max(28,O-4),W=G.meta.startWeapon||0,B=[va,tn,"#c9a2ff"];u("#5c86a0",.9,.3),d("ARMORY",74,46,tn,P),v(CFG.W/2-128,140,44,tn,I),x("weaponIcons",W,CFG.W/2-128,140+Math.sin(I*2)*3,92),l(WEAPONS[W].name.toUpperCase(),CFG.W/2-66,136,22,"#ffffff",{align:"left",edge:5,max:230}),l(G.credits.toLocaleString("en-US")+" CREDITS",CFG.W/2-66,163,20,Ma,{align:"left",glow:8}),G.ratingPending&&drawRatingBanner(RATING_SHOP_Y,RATING_BANNER_H),ARMORY_COLS.forEach((q,Z)=>{let st=armColX(Z),ct=B[Z];l(q.title,st+U/2,ARM_TOP-9,15,ct,{glow:8}),armCells(Z).forEach((V,ht)=>{let ot=Yl((P-.1-Z*.05-ht*.025)/.3);if(ot<=0)return;let ut=ARM_TOP+ht*O;if(cx.globalAlpha=ot,V.type==="gun"){let N=V.gun,$=weaponOwned(N),Y=W===N,Q=$||G.credits>=startWeaponPrice(N);h(st,ut,U,k,Y?tn:$?"#a08a5c":Q?Ma:"",{lit:Y?.9:.1,ribs:!1}),cx.globalAlpha=ot*(Q?1:.4),x("weaponIcons",N,st+23,ut+k/2,Math.min(38,k)),l(WEAPONS[N].name,st+43,ut+k*.45,13,Y?"#fff":"#d5dadc",{align:"left",weight:800,max:U-50}),l(Y?"IN HAND":$?"OWNED":startWeaponPrice(N).toLocaleString("en-US"),st+43,ut+k*.84,12,Y?tn:$?ya:Q?Ma:Hh,{align:"left"})}else{let{it:N}=V,$=G.meta[N.k]||0,Y=shopPrice(N),Q=$>=N.max,ft=!Q&&G.credits>=Y;h(st,ut,U,k,ft?ct:Q?tn:"",{lit:ft?.35:.1,ribs:!1}),cx.globalAlpha=ot*(ft||Q?1:.55),l(N.name,st+10,ut+k*.42,13,"#ffffff",{align:"left",weight:800,max:U-18}),l(Q?"FULL":Y.toLocaleString("en-US"),st+10,ut+k*.8,12,Q?tn:ft?Ma:Hh,{align:"left"});let Ft=Math.min(8,(U-70)/N.max);for(let Rt=0;Rt<N.max;Rt++)cx.fillStyle=Rt<$?ct:"#2a3137",cx.fillRect(st+U-9-(N.max-Rt)*Ft,ut+k*.62,Ft-1.5,6)}cx.globalAlpha=1})}),S("DEPLOY  LEVEL "+G.level,ARM_DEPLOY_Y,tn,I)}function C(P){let I=c(),U=Ii(),O=P?tn:Hh;u(O,.8,.36),d(P?"HIVE PURGED":"SQUAD LOST",262,60,O,I);let k=[["TIME",Math.max(0,G.endElapsed||0).toFixed(1)+" s"],["KILLS",G.kills.toLocaleString("en-US")],["CREDITS",Math.max(0,G.credits-G.creditsStart).toLocaleString("en-US")],["SCORE",endlessScore().toLocaleString("en-US")]],W=(CFG.W-82)/2;k.forEach(([B,q],Z)=>{let st=Vh((I-.35-Z*.12)/.35),ct=34+Z%2*(W+14),V=340+Math.floor(Z/2)*106;st<=0||(cx.save(),cx.translate(ct+W/2,V+46),cx.scale(st,st),cx.translate(-ct-W/2,-V-46),h(ct,V,W,92,O,{lit:.3}),l(q,ct+W/2,V+52,34,"#fff",{edge:6,max:W-30}),l(B,ct+W/2,V+76,13,ya),cx.restore())}),!P&&!G.reviveUsed&&S("WATCH AD TO REVIVE",632,va,U),P&&G.ratingPending&&drawRatingBanner(RATING_WIN_Y,RATING_BANNER_H),l("TAP TO GO BACK TO THE TITLE",CFG.W/2,800,15,zh)}function T(){let P=Ii();h(70,366,CFG.W-140,150,tn,{lit:.5+.3*Math.sin(P*2)}),d("PAUSED",446,52,tn,9),l("TAP TO GO ON",CFG.W/2,494,15,ya),G.pauseHintDrawn=1}let D=(P,I)=>i(P,U=>(...O)=>{if(!e())return U(...O);cx.save();try{return I(...O)}finally{cx.restore()}});D("drawPerks",A),D("drawDebrief",f),D("drawShop",R),D("drawEndScreen",C),D("drawPausedOverlay",T),i("pickPerk",P=>(I,U)=>e()?w((U-cv.getBoundingClientRect().top)/scale):P(I,U))}var Sp={car_sedan:1.45,car_pickup:1.8,car_truck:2.9,car_bus:3,wreck_sedan:1.45,wreck_van:2.3},gv=2.2,bp=7,_v=[6,11],Wh=-60,xv=16,yv=5,Ep={base:13,level:2},wp=17,vv=1.9,Mv=3,_e=(i,t)=>i+Math.random()*(t-i);function Tp({scene:i,props:t,glow:e,smoke:n,sound:s,laneX:r,laneZ:a,M:o,LANE:c,bar:l,ink:d}){let h=Object.keys(Sp).filter(f=>t[f]),u=(f,S,R)=>s.play(f,S.x,S.z,R),p=Object.fromEntries(h.map(f=>{let{geometry:S,material:R}=t[f],C=R.clone(),T=new Un().setFromBufferAttribute(S.attributes.position),D=T.getSize(new H);return C.color.set("#4a403a"),C.roughness=.95,[f,{geometry:S,material:R,burnt:C,size:D,mid:T.getCenter(new H)}]})),_=[],y=bp,g=f=>playerY()+f/o,m=(f,S)=>CFG.W/2+f/c*roadHalfWidthAtY(S);function x(f,S,R,C){let T=p[f],D=Sp[f],P=new Je,I=new ae(T.geometry,T.material);I.castShadow=I.receiveShadow=!0,I.scale.setScalar(D),I.position.copy(T.mid).multiplyScalar(-D),P.add(I),i.add(P);let U=Math.abs(Math.cos(C)),O=Math.abs(Math.sin(C)),k=T.size.x*D,W=T.size.z*D,B=D>gv,q=(Ep.base+Ep.level*G.level)*squadPower(Math.max(1,G.squad))*(B?2:1);_.push({name:f,spot:P,body:I,h:D,big:B,x:S,z:R,y:D/2,yaw:C,roll:0,halfX:(k*U+W*O)/2,halfZ:(W*U+k*O)/2,hp:q,full:q,t:0,hit:0,state:"stands"})}function v(f){if(G.state!=="play"||!h.length||(y-=f)>0)return;if(_.length>=yv||gates.some(C=>C.live&&Math.abs(a(C.y+C.h)-Wh)<9)){y=1;return}y=_e(..._v);let S=Math.random()<.5?-1:1,R=()=>h[Math.floor(Math.random()*h.length)];x(R(),S*_e(1,5),Wh,_e(-.5,.5)+(Math.random()<.35?Math.PI/2:0)),G.level>2&&Math.random()<.35&&x(R(),-S*_e(3.5,5.6),Wh-_e(5,8),_e(-.5,.5))}function M(f,S=0){let R=Math.sign(S||f.x||_e(-1,1))||1,C=g(f.z),T=m(f.x,C);f.state="flies",f.hp=0,f.t=0,f.body.material=p[f.name].burnt,f.vy=_e(9,11.5)*(f.big?.85:1);let D=2*f.vy/wp;f.vx=(R*(8.6+vv+f.h*.3)-f.x)/D,f.vz=_e(-3,0),f.spin=-R*Math.PI*(f.big?1:3)/D,f.twist=_e(-1.2,1.2),aoe(T,C,f.big?150:115,30);for(let P=0;P<9;P++)n({x:f.x+_e(-1.5,1.5),y:_e(.3,2),z:f.z+_e(-1.5,1.5),t:0,life:_e(.8,1.8),size:_e(1.6,3),dark:.1});for(let P=0;P<3;P++){let I=pickups.alloc();I&&Object.assign(I,{x:T+_e(-40,40),y:C+_e(-20,30),kind:P?1:0})}G.shake=Math.max(G.shake,f.big?11:8),G.credits+=f.big?12:6,u("car_blast",f)}function A(f){bullets.each(S=>{if(f.state!=="stands")return;let R=a(S.y),C=r(S.x,S.y);if(!(Math.abs(C-f.x)>f.halfX+.25||R>f.z+f.halfZ+.4||R<f.z-f.halfZ-.9)&&S._cars!==f){f.hp-=S.dmg*(S.burn>0?3:1),f.hit=.12;for(let T=0;T<3;T++)e.add(C+_e(-.3,.3),_e(.5,f.h),f.z+f.halfZ,_e(.3,.8),1,.75,.35,1);u("car_hit",f),S.grenade&&grenadeBlast(S),S.pierce?S._cars=f:bullets.release(S),f.hp<=0&&M(f)}})}function w(f,S){for(let R of _)if(R.t+=f,R.z+=S,R.hit=Math.max(0,R.hit-f),R.state==="stands"){A(R),enemies.each(T=>{let D=a(T.y),P=r(T.x,T.y)-R.x,I=R.halfX+.35;D<R.z-R.halfZ-1.6||D>R.z+R.halfZ||Math.abs(P)>I||(T.lane=Math.max(-.95,Math.min(.95,T.lane+(P<0?-1:1)*5*f/c)))});let C=r(G.px,playerY())-R.x;R.state==="stands"&&R.z+R.halfZ>-.6&&R.z-R.halfZ<2.5&&Math.abs(C)<R.halfX+1.1&&(loseUnits(Mv+Math.floor(G.level/2)+(R.big?2:0),G.px,playerY(),"vehicle"),M(R,-C))}else if(R.state==="flies"&&(R.vy-=wp*f,R.x+=R.vx*f,R.y+=R.vy*f,R.z+=R.vz*f,R.roll+=R.spin*f,R.yaw+=R.twist*f,R.y<=R.h/2&&R.vy<0)){u("car_land",R),G.shake=Math.max(G.shake,5);for(let C=0;C<6;C++)n({x:R.x+_e(-2,2),y:.2,z:R.z+_e(-2,2),t:0,life:_e(.6,1.2),size:_e(1.2,2.2),dark:.3});Object.assign(R,{state:"burns",y:R.h/2,t:0,roll:Math.round(R.roll/Math.PI)*Math.PI+_e(-.12,.12)})}_=_.filter(R=>R.z<xv?!0:(i.remove(R.spot),!1))}return{clear(){_.forEach(f=>i.remove(f.spot)),_=[],y=bp},update(f,S){v(f),w(f,S)},add:x,list:()=>_,draw(){for(let f of _){let S=f.hit*.25;f.spot.position.set(f.x+_e(-S,S),f.y,f.z),f.spot.rotation.set(0,f.yaw,0),f.spot.rotateOnWorldAxis(Sv,f.roll);let R=f.state==="stands"?Math.max(0,1-f.hp/f.full-.35)/.65:1;if(R>0)for(let C=0;C<5;C++){let T=(G.t*1.1+C/5+f.full)%1;e.add(f.x+Math.sin(C*9+G.t*4)*.5,f.y+T*2.2,f.z+Math.cos(C*7)*.5,2*(1-T*.7)*R,1,.42,.08,.6*(1-T))}if(f.state==="flies"&&f.t<.35){let C=1-f.t/.35;e.add(f.x,1,f.z,11*(1.3-C*.5),1,.5,.15,C),e.add(f.x,1.2,f.z,5,1,.95,.75,C)}if(R>0&&Math.random()<.12&&n({x:f.x,y:f.y+.6,z:f.z,t:0,life:1.4,size:1.5,dark:.08}),f.state==="stands"&&f.hp<f.full){let{x:C,z:T,h:D,hp:P,full:I}=f;d.street(U=>l(U(C,D+.7,T),62,P/I,"#ff9a2b"))}}}}}var Sv=new H(0,0,1);var bv=2.35,Ap=5.6,Rp=1.75,Ev=1.6,wv=17,Tv=8,Av=1.1,Rv=.8,Sa={y:1.92,z:-1.95};function Cv(){let i=new Je,t=(e,n,s,r,a,o,c)=>{let l=new ae(new Xn(e,n,s),new ln({color:c}));l.position.set(r,a,o),l.castShadow=!0,i.add(l)};for(let e of[-1,1])t(.75,.85,4.2,e*1.15,.45,0,"#23282c");return t(2.1,.75,3.9,0,.85,0,"#2c3a4a"),t(1.6,.6,1.9,0,1.5,.2,"#33445a"),t(.26,.26,2.9,0,1.55,-2,"#2b3338"),i}function Cp({scene:i,model:t,glow:e,smoke:n}){let s=[-1,1].map(o=>{let c=new Je;if(t){let l=new ae(t.geometry,t.material);l.castShadow=l.receiveShadow=!0,l.scale.setScalar(bv),l.rotation.y=Math.PI,c.add(l)}else c.add(Cv());return c.visible=!1,i.add(c),{side:o,spot:c}}),r=0,a=0;return{draw(o,c){let l=G.vehicleT,d=l>0;for(let{spot:_}of s)_.visible=d;if(!d){a=r=0;return}G.vehicleFire>a+.2&&(r=1),a=G.vehicleFire,r=Math.max(0,r-o*3.2);let h=Math.min(1,(Tv-l)/Av),u=Math.max(0,1-l/Rv),p=Math.max((1-h)**2,u*u);for(let{side:_,spot:y}of s){let g=Math.max(-8.6+Rp,Math.min(8.6-Rp,c+_*Ap)),m=Ev+p*wv+r*r*.45;if(y.position.set(g,.02+Math.abs(Math.sin(G.t*23+_))*.025,m),y.rotation.set(r*.05+Math.sin(G.t*9+_)*.006,Math.max(-.12,Math.min(.12,(c+_*Ap-g)*-.03)),Math.sin(G.t*11+_*2)*.008),r>.55){let x=(r-.55)/.45;e.add(g,Sa.y,m+Sa.z-.3,3.4*x,1,.6,.25,x),e.add(g,Sa.y,m+Sa.z,1.4,1,.95,.8,x),e.add(g,.1,m+Sa.z,7,.6,.3,.1,.5*x)}Math.random()<o*9&&n({x:g+(Math.random()-.5)*1.6,y:.3,z:m+2.2,t:0,life:.9+Math.random()*.5,size:.9,dark:.2})}}}}var gr=.06,Rs=6.4,Iv=62,Pv=1.5,Ip=[["rotter","shambler"],["slime"],["cyber_mutant"],["node_spawn"],["crawler"],["psychoid"],["shambler"],["runner"],["crawler"],["brute"],["armored_dead"],["necro_node"],["mutant_enforcer"],["zombie_colossus"],["slime"],["node_spawn"],["rotter"]],Lv={rotter:420,shambler:420,runner:520,crawler:260,slime:60,cyber_mutant:80,node_spawn:60,psychoid:30,brute:60,armored_dead:80,necro_node:12,mutant_enforcer:40,zombie_colossus:12,praetorian:2},Dv={node_spawn:.9,psychoid:.8},Nv=["rubble","boxes","drum","barrier","barrel","icecream","street_lamp","hydrant","trashbag","trashcan","sofa","television","wreck_sedan","wreck_van","car_sedan","car_pickup","car_truck","car_bus","tank","bio_climber","bio_mound",...Object.keys(Nl)],Np=["brick","office","stone","plaster","factory"],Pp={brick:"#9a5a44",office:"#8d949c",stone:"#b0a08a",plaster:"#a9ab9a",factory:"#7a5f50",shops:"#6f675d",asphalt:"#55585a",paving:"#8a857c",roof:"#6b6860",concrete:"#8f918c",steel:"#565e63",resin:"#3f463c",shell:"#335250",brood:"#6e4e5c",queen:"#2e5054",bio_skin:"#2a2f36",bone:"#c9c4b8"},Uv=["brick","office","stone","plaster","shops","roof","asphalt","paving","bio_skin","bone","resin","shell","brood","queen","concrete","steel","factory"],Fv={asphalt:.5,paving:.35,steel:.25,resin:.3,queen:.4},Ov=new Lt,Bv=new Lt("#26280f"),nw=new Lt("#ffa04a"),iw=new Lt("#ffc27a"),Lp=[[.15,.6,1],[1,.72,.15]],kv=.088,Ca=[{sharp:1.5,shadow:2048,bodies:260,swarm:10,runners:700},{sharp:1.15,shadow:1024,bodies:110,swarm:7,runners:380},{sharp:.9,shadow:1024,bodies:60,swarm:5,runners:240},{sharp:.75,shadow:0,bodies:30,swarm:3,runners:150}],Gv=1/42,zv=2.5,Hv=[1,.86,.72,.6],Vv=1.74,Wv={across:128,up:64,sure:[1,0,1,1],bits:6},Xv=`
body.between #hud,body.between #forgeBtn,body.between #spawnBtn{display:none!important}body.city,body.between{min-height:100vh}
body.city #hud{left:0!important;top:0!important;width:100vw!important;transform:none!important}
body.vr #hud,body.vr #game,body.vr #questPointer,body.vr #forgeBtn,body.vr #spawnBtn{visibility:hidden!important}
body.city #hud,body.city #hud .ctrls{pointer-events:none!important}body.city #hud button{pointer-events:auto!important}
body.city #hud .lvl{color:#fff!important;font-size:15px!important;text-shadow:0 2px 3px #000!important;opacity:.85}
body.city #hud .wpnName{font-size:15px!important;color:#fff!important;text-shadow:0 2px 3px #000!important}
@media (min-aspect-ratio:1/1){
 body.city #hud .row1,body.city #hud .row2{display:flex!important;justify-content:flex-start!important;gap:16px;width:auto!important;margin:0!important;padding:10px 0 0 18px!important}
 body.city #hud .cash,body.city #hud .lvl,body.city #hud .squad{margin:0!important;position:static!important;flex:none!important;transform:none!important}
 body.city #hud .cash{order:2}body.city #hud .lvl{order:3}
 body.city #hud .ctrls{position:fixed!important;left:auto!important;right:14px!important;top:12px!important}
}`,Yh=i=>document.querySelector(i),pr={buffer:i=>fetch(i).then(t=>{if(!t.ok)throw new Error(`${i}: ${t.status}`);return t.arrayBuffer()}),data:i=>new Qs().loadAsync(i),texture:i=>new Qs().loadAsync(i).then(t=>(t.colorSpace=Ge,t))},tc=[],xe=sp(),un=fp(),{camera:Ki}=un,{write:Rn,bar:Up}=xe,Li=/Android|iPhone|iPad|Mobi/i.test(navigator.userAgent)?1:0,mr=0,Ea=0,ui=!1,Zl=!1,le,Ae,As,nn,wa,oi={},Ta,ws,te,li,$l,Fp,Ia,ji,Jl,hi,Op,Aa,ci=!1,Zh=0,Bp=0,kp=1,$h=null,Ji,Ra,Pi=null,Jh=0,ba=[],Kl=[],jl=[],Xh=0,qh=0,An=0,Dp=0,Kh=new Lt(1,1,1),Gp=new Lt(3,2.6,2.2),Cn=new Lt,Ql=new H,sw=new re,Ee=(i,t)=>(i-CFG.W/2)/roadHalfWidthAtY(t)*Rs,en=i=>(i-playerY())*gr,qv={brick:[[.178,.497,.822],[.145,.475,.805],.1,.16],office:[[.18,.5,.825],[.155,.475,.815],.19,.18],factory:[[.229,.505,.772],[.16,.49,.83],.15,.29],stone:[[.17,.5,.825],[.17,.495,.82],.12,.19],plaster:[[.2,.5,.79],[.15,.475,.8],.11,.17]},Yv=[1,5,6];function Zv(i,t){let n=document.createElement("canvas"),s=n.getContext("2d"),[r,a,o,c]=qv[i];n.width=n.height=512,s.fillStyle="#000",s.fillRect(0,0,512,512);for(let d of Yv){let h=(r[d%3]-o/2)*512,u=(a[Math.floor(d/3)]-c/2)*512;s.globalCompositeOperation="source-over",s.fillStyle="#eeb378",s.fillRect(h,u,o*512,c*512),s.globalCompositeOperation="overlay",s.drawImage(t,h/512*t.width,u/512*t.height,o*t.width,c*t.height,h,u,o*512,c*512)}let l=new Mn(n);return l.wrapS=l.wrapT=dn,l.colorSpace=Ge,l}function $v(){let i=document.createElement("canvas"),t=i.getContext("2d");i.width=i.height=64;let e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.35,"rgba(255,255,255,.55)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),new Mn(i)}function Jv(){let i=document.createElement("canvas"),t=i.getContext("2d");i.width=i.height=128,t.fillStyle="#fff",t.fillRect(0,0,128,128),t.globalCompositeOperation="destination-out";for(let n=0;n<260;n++)t.globalAlpha=.25+Math.random()*.5,t.fillRect(Math.random()*128,Math.random()*128,1+Math.random()*7,1+Math.random()*4);let e=new Mn(i);return e.wrapS=e.wrapT=dn,e}var ec=class{constructor(t,e,n){this.max=t,this.n=0;let s=new Te;this.p=new Float32Array(t*3),this.c=new Float32Array(t*4),this.s=new Float32Array(t),s.setAttribute("position",new me(this.p,3).setUsage(kn)),s.setAttribute("tint",new me(this.c,4).setUsage(kn)),s.setAttribute("size",new me(this.s,1).setUsage(kn)),this.points=new Fr(s,new je({uniforms:{map:{value:e},px:{value:1}},transparent:!0,depthWrite:!1,blending:n,vertexShader:"attribute vec4 tint; attribute float size; uniform float px; varying vec4 c; void main(){ c = tint; vec4 e = modelViewMatrix * vec4(position,1.); gl_Position = projectionMatrix * e; vec4 n = projectionMatrix * vec4(e.xy, min(-.2, e.z + size * .75), 1.); gl_Position.z = n.z / n.w * gl_Position.w; gl_PointSize = size * px / -e.z; }",fragmentShader:"uniform sampler2D map; varying vec4 c; void main(){ gl_FragColor = c * texture2D(map, gl_PointCoord).a; }"})),this.points.frustumCulled=!1}add(t,e,n,s,r,a,o,c){if(this.n>=this.max)return;let l=this.n++;this.p.set([t,e,n],l*3),this.c.set([r*c,a*c,o*c,c],l*4),this.s[l]=s}end(){let t=this.points.geometry;t.setDrawRange(0,this.n),this.n=0;for(let e of["position","tint","size"])t.attributes[e].needsUpdate=!0}};function Kv(){return Array.from({length:10},()=>{let i=new Je,t=new us({color:"#59636b"}),e=new ae(new hs(1,1),new Fn({transparent:!0,opacity:.5,side:Ne,depthWrite:!1})),n=new ae(new Xn(1,.16,.2),new Fn),s=[0,1].map(()=>{let r=new ae(new Xn(.36,2,.42),t);return r.castShadow=!0,r});return i.add(e,n,...s),i.userData={sheet:e,bar:n,posts:s},i.visible=!1,Ae.add(i),i})}var $n=ep(),Ts=Gf({laneX:Ee,laneZ:en,M:gr,LANE:Rs,shapeOf:Hp,muzzles:tc,limits:()=>Ca[Li],sound:$n,burst:(i,t)=>{jl.push({x:i,z:t,t:0})},openings:()=>Pi&&Pi.cross&&As?As.crossings():[]});async function jv(){await Yf();let i="assets/city/";le=new Tl({antialias:!0,alpha:!0,powerPreference:"high-performance"}),le.shadowMap.enabled=!0,le.shadowMap.type=ds,le.toneMapping=jr,le.toneMappingExposure=1.12,le.domElement.id="city",le.localClippingEnabled=!0;let t=document.createElement("style");t.textContent=Xv,document.head.appendChild(t);for(let[h,u]of[[le.domElement,0],[xe.canvas,1]])h.style.cssText=`position:fixed;left:0;top:0;width:100vw;height:100vh;z-index:${u};display:none;pointer-events:none`,document.body.appendChild(h);Ae=new as,Ae.fog=new Pr("#fff",30,100),wa=new Xr("#fff","#888",1.4),nn=new Zr("#fff",3),nn.castShadow=!0,Object.assign(nn.shadow.camera,{left:-34,right:34,top:40,bottom:-34,near:1,far:120}),nn.shadow.bias=-8e-4,nn.shadow.normalBias=.05,Ae.add(wa,nn,nn.target);let e=(h,u)=>u.catch(p=>(console.warn(`city: ${h} is missing, a plain shape stands in`,p),null)),[n,s]=await Promise.all([Promise.all(Object.keys(Pp).map(async h=>{let u=p=>Uv.includes(h)?e(h+p,pr.data(`${i}${h}${p}.jpg`)):null;return[h,...await Promise.all([e(h,pr.texture(`${i}${h}.jpg`)),u("_n"),u("_r")])]})),Promise.all(Nv.map(async h=>[h,await e(h,zl(h,pr,i))]))]);Ra={flat:new ln({vertexColors:!0,roughness:.78}),glow:new Fn({vertexColors:!0}),lamp:new Fn({color:"#ffd9a0"}),hose:mf("#a8b0bb"),oil:new ln({vertexColors:!0,roughness:.22,metalness:.4}),paint:new us({vertexColors:!0,map:Jv(),transparent:!0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})};for(let[h,u,p,_]of n){let y=Ra[h]=Nf({map:u,bump:p,shine:_,plain:Pp[h],rain:Fv[h]});u&&Np.includes(h)&&(y.emissive.set("#ffffff"),y.emissiveMap=Zv(h,u.image))}let r=await e("sky",pr.texture(`${i}sky.jpg`));r&&(Ae.environment=Uf(le,r)),Ji=Object.fromEntries(s.filter(([,h])=>h).map(([h,u])=>[h,hf(...u)]));for(let[h,{tint:u,wet:p}]of Object.entries(Nl))Ji[h]&&(u&&Ji[h].material.color.set(u),p&&(Ji[h].material.roughness=p));await Promise.all(Object.entries(Lv).map(async([h,u])=>{let[p,_]=await zl(h,pr,i);_.flipY=!1,_.needsUpdate=!0,oi[h]=new cr(p,_,u,.12)}));let[a,o]=await zl("soldier",pr,i);o.flipY=!1,o.needsUpdate=!0,Ta=new cr(a,o,60,.1),ws=new cr(a,o,1,.1),ws.mesh.material.clippingPlanes=[new yn(new H(0,-1,0),Vv)],ws.mesh.material.side=Ne;for(let h of[...Object.values(oi),Ta,ws])Ae.add(h.mesh);let c=$v();te=new ec(900,c,Ei),te.points.material.blendSrc=On,te.points.material.blendDst=On,li=new ec(620,c,Ei),li.points.material.blendSrc=On,li.points.material.blendDst=Kr,li.points.renderOrder=1,te.points.renderOrder=2,Ae.add(li.points,te.points),Jl=new Xl(1600),Ae.add(Jl.mesh);let l=h=>{!G.paused&&G.state!=="perk"&&ba.push(h)};ji=yp({lines:Jl,glow:te,smoke:l,sound:$n,laneX:Ee,laneZ:en,M:gr,muzzles:tc,LANE:Rs}),$l=Kv(),Ji.tank?.material.color.set("#93aed8"),Fp=Cp({scene:Ae,model:Ji.tank,glow:te,smoke:l}),Ia=Tp({scene:Ae,props:Ji,glow:te,smoke:l,sound:$n,laneX:Ee,laneZ:en,M:gr,LANE:Rs,bar:Up,ink:xe}),hi=xp({scene:Ae,sound:$n,ink:xe,glow:te});let d=()=>{let h=new ae(new Gr(1,40),new Fn({transparent:!0,opacity:.4,depthWrite:!1}));return h.rotation.x=-Math.PI/2,h.visible=!1,Ae.add(h),h};Aa=[d(),d()],Op=Array.from({length:6},()=>{let h=new ae(new cs(.6,.6,1.6,14),new us({color:"#a34b2a"}));return h.rotation.z=Math.PI/2,h.visible=!1,h.castShadow=!0,Ae.add(h),h}),addEventListener("resize",jh),zp(Li),Object.assign(Yh("#game").style,{background:"transparent",position:"relative",zIndex:2}),ui=!0}function jh(){let i=innerWidth,t=innerHeight,e=devicePixelRatio||1,n=ci?e*Hv[Li]:Math.min(e,Ca[Li].sharp);le.setPixelRatio(n),le.setSize(i,t,!1),le.setViewport(0,0,i,t);let s=ci?e:1;xe.size(Math.round(i*s),Math.round(t*s)),Ki.aspect=un.high.aspect=i/t,Ki.userData.back=ci?1:Math.max(1,1.02/Ki.aspect),un.high.updateProjectionMatrix(),Ki.updateProjectionMatrix()}function zp(i){Li=i;let{shadow:t}=Ca[i];nn.castShadow=t>0,HORDE_CROWD=Ca[i].swarm,WEAPONS[11].jumps=4+2*HORDE_CROWD,t&&(nn.shadow.mapSize.set(t,t),nn.shadow.map&&(nn.shadow.map.dispose(),nn.shadow.map=null)),mr=Ea=0,jh()}function Qv(i){window.CITY3D.steady||i<=0||i>1||document.hidden||(mr+=i,Ea++,!(mr<zv)&&(mr/Ea>Gv&&Li<Ca.length-1?zp(Li+1):mr=Ea=0))}function tM(i){if(i===Jh)return;Jh=i,Pi=$f(Df(i),i),As&&As.clear(),As=new Il(Ae,Pi,e=>Ra[e],Ji);let t=Pi.light;Ae.background=new Lt(t.sky),Ae.fog.color.set(t.fog),wa.color.set(t.amb),wa.groundColor.set(t.ground),wa.intensity=t.ambK,Ae.environmentIntensity=t.air??.35,nn.color.set(t.sun),nn.intensity=t.sunK,nn.position.set(...t.from).add(Ql.set(0,0,-14)),nn.target.position.set(0,0,-14);for(let e of Np)Ra[e].emissiveIntensity=t.windows;Ra.lamp.color.set(t.lamps?"#ffd08a":"#d8d4c4")}function Hp(i){let t=Ip[i.kind]||Ip[0],e=i.horde?Ts.lookOf(i):t[i._pi%t.length],n=i.r*kv*(i.horde?e==="runner"?.76:1.12:1.2)*(.9+i._look%9*.028),s=Math.max(-.7,Math.min(.7,(An-Ee(i.x,i.y))*.06))+(i._look%7-3)*.05;return{name:e,h:n,yaw:s}}function eM(i){for(let e of Object.values(oi))e.begin();enemies.each(e=>{if(e.mode===1)return;let{name:n,h:s,yaw:r}=Hp(e),a=en(e.y),o=Ee(e.x,e.y),c=e.hp<(e._was??e.hp);e._was=e.hp,c?e._lit=.07:e._lit>0&&(e._lit-=i);let l=1.15+e._look%11*.05,d=e._lit>0?Gp:e.buffed?Cn.set("#e3b6ff"):e.acidT>0?Cn.set("#b7ff9a"):Cn.setRGB(l,l,l*.96);if(e.burnT>0&&a>-40){let u=(G.t*1.7+e._look*.13)%1;te.add(o+Math.sin(e._look+G.t*5)*.2,.5+u*s*.8,a,1.1*(1-u*.5),1,.45,.08,.7*(1-u))}if(e.horde){let u=Ts.entry(e,o,a),p=oi[n].clips.walk[2]/Ts.stride(n),_=e._stag>0?e._stag*2.6:0;oi[n].add(u?u.x:o,(u?u.y:0)+e._up+.02,a,s,r+(u?u.yaw:0)+_*(e._look%2?1:-1),a>-10?"attack":"walk",(e.t+e._look)*p,d,!0,u&&u.pitch?u.pitch:.2-_);return}let h=Ts.entry(e,o,a);if(oi[n].add(h?h.x:o,(h?h.y:0)+(Jf(n)??Dv[n]??0)+.02,a,s,r+(h?h.yaw:0),e.mode===2||a>-1.6?"attack":"walk",e.t+e._pi*.37,d),e.hp<e.maxhp){let u=e.hp/e.maxhp;xe.street(p=>Up(p(o,s+.5,a),34+s*6,u,"#ff4b38"))}});let t=G.boss;if(t&&!t.goneAt){let e=300*ENT(BOSS_KINDS[t.kind].id).scale,n=Math.min(-7,en(t.y+e*.45)),s=Ee(t.x,t.y+e*.45),r=t.queen?"necro_node":t.kind==="praetorian"?"praetorian":"zombie_colossus",a=7.4*e/300,o=t.dead?"die":t.attack?"attack":"walk";oi[r].add(s,0,n,a,0,o,t.dead?1.6-Math.max(0,G.bossKillT||0):t.attack?t.attackClock:t.t,Kh,!t.dead&&!t.attack),nM(t,s,n,a)}else Aa.forEach(e=>{e.visible=!1});Ts.fallen((e,n)=>{e.wait>0?oi[e.name].add(e.x,e.y+.02,e.z,e.h,e.yaw,e.leap?"attack":"walk",e.phase+(e.leap?.8-e.wait:-e.wait),Kh,!0,.25):oi[e.name].add(e.x,e.y+.02-n,e.z,e.h,e.yaw,"die",e.t*e.rate,Cn.setScalar(Math.max(.42,1-e.t*.3)),!1,e.pitch)});for(let e of Object.values(oi))e.end()}function nM(i,t,e,n){if(!i.dead&&i.maxhp>0&&xe.panel((l,d)=>{let h=Math.min(520,l*.6),u=(l-h)/2,p=l>d?40:112,{g:_}=xe;_.fillStyle="rgba(8,10,14,.78)",_.fillRect(u-3,p-3,h+6,20),_.fillStyle="#d5281f",_.fillRect(u,p,h*Math.max(0,i.hp/i.maxhp),14),Rn(bossName(i),{x:l/2,y:p-9,k:1},19,"#ffe2dc")}),Aa.forEach(l=>{l.visible=!1}),i.dead||!i.attack)return;let s=BOSS_ATTACKS[i.attack],r=i.attackClock>=s.tele,a=playerY(),o=Math.min(1,i.attackClock/s.tele),c=(l,d,h,u)=>{l.visible=!0,l.position.set(d,.06,.4),l.scale.set(h,u,1),l.material.color.set(r?"#fff":s.col),l.material.opacity=r?.75:.18+.4*o};s.half?c(Aa[0],Ee(i.attackX,a),s.half/roadHalfWidthAtY(a)*Rs,1.9):bossCuts(i).forEach((l,d)=>{if(c(Aa[d],Ee(l,a),42/roadHalfWidthAtY(a)*Rs,2.6),r)for(let h=0;h<7;h++)te.add(Ee(l,a),.4+h*.5,.4,1.5,1,.45,.4,.8)})}var iM=new Lt(1.9,2.1,2.7);function sM(i){let t=squadShown(G.squad),e=playerY(),n=roadHalfWidthAtY(e);An=Ee(G.px,e);let s=Math.max(-.45,Math.min(.45,(An-Dp)/Math.max(i,.001)*.035));Dp=An;let r=Cn.set(SOLDIER_TIER_COLORS[Math.min(G.meta.soldierTier||1,SOLDIER_TIER_COLORS.length)-1]).clone().lerp(Kh,.75).multiply(iM),a=G.boss&&G.boss.landed,o=WEAPONS[G.weapon],c=new Lt().setRGB(...ji.color()),l=Math.floor((Math.min(7,t)-1)/2),d=un.zoom>dp,h=squadShown(hi.from()),u=1-.6*un.zoom;Ta.begin(),ws.begin(),tc.length=0,kp=Math.min(7,t)*.55;for(let m=0;m<t;m++){let x=Math.floor(m/7),v=m-x*7,M=Math.min(7,t-x*7),A=v-(M-1)/2,w=Math.sin(m*12.9898)*.16,f=An+A*(t>10?1.02:1.2)+w,S=x*1.42+Math.abs(A)*.3+Math.cos(m*78.2)*.16,R=hi.arrive(m,h);if(!(R&&R.hidden)&&(R&&R.lit>0&&te.add(f,1.1+R.up,S,2.6,.25,.7,1,R.lit*u),m===l&&(Zh+=(f-An-Zh)*Math.min(1,i*5),Bp=S),(d&&m===l?ws:Ta).add(f,.02+(R?R.up:0),S,2.2,Math.PI-s,"walk",a?.02:G.t+m*.13,G.squadFlash>0||R&&R.lit>.6?Gp:r),m<21&&tc.push([f+.14,S]),Math.sin(G.t*o.rof*6.283+m*2.1)>.35)){let C=(.7+Math.random()*.6)*(m===l?u:1);te.add(f+.16,1.53,S-1.45,.62*C,c.r,c.g,c.b,.85),te.add(f+.16,1.53,S-1.95,.5*C,c.r,c.g,c.b,.8),te.add(f+.14,1.36,S-1.2,.36*C,1,.92,.7,1),te.add(f+.14,.1,S-1.6,4,c.r*.4,c.g*.4,c.b*.4,.22*u)}}if(Ta.end(),ws.end(),G.state==="perk")return;let{n:p,swell:_}=hi.count(G.squad),y=An;d||xe.street(m=>Rn(String(p),m(y,2.9,0),34*_,"#ffffff","#0c3a55")),Fp.draw(i,An);let g=2*(G.perks["Drone Escort"]||0);for(let m=0;m<g;m++){let x=G.t*2.6+m*6.283/g;te.add(An+Math.cos(x)*3,3,.8+Math.sin(x)*2,1.1,.3,.95,1,1)}}function rM(){let i=1-.55*un.zoom,t=!G.paused&&(!!G.boss||enemies.count()>0);ji.draw(un.zoom,t),Ts.shots((e,n,s)=>ji.tracer(e.weapon,e.x0,e.z0,n,s,e.f||0,i))}function aM(){$l.forEach(t=>{t.visible=!1});let i=0;for(let t of gates){if(!t.live||i>=$l.length)continue;let e=t.y+t.h,n=en(e);if(n<-52)continue;let s=gateRect({lane:t.lane,y:e}),r=Ee(s.x,e),a=Ee(s.x+s.w,e),o=$l[i++],{sheet:c,bar:l,posts:d}=o.userData,h=a-r,u=t.kind==="add"&&t.val>=0||t.kind==="mul"&&t.val>=1||t.kind.startsWith("wpn"),p=t.spent?"#6b7278":u?"#1fa8ff":"#ff3a1c";o.visible=!0,o.position.set((r+a)/2,0,n),c.scale.set(h,1.7,1),c.position.y=.95,c.material.color.set(p),c.material.opacity=t.spent?.2:.55,l.scale.set(h,1,1),l.position.y=1.85,l.material.color.set(t.spent?"#8b9298":u?"#a8e6ff":"#ffc0a8"),d.forEach((w,f)=>w.position.set((f?1:-1)*h/2,1,0));let _=(r+a)/2,{kind:y,val:g,spent:m,wpnId:x}=t,v=y.startsWith("wpn")&&!m&&IMGS.weaponIcons&&IMGS.weaponIcons.ok,M=x??Math.min(WEAPON_LAST,G.weapon+1+g),A=3.1+Math.sin(G.t*3)*.12;v&&te.add(_,3.1,n,4.5,.12,.5,.8,.6),xe.street(w=>{let f=w(_,.95,n),S=w(_,2,n);if(!f||!S)return;let R=Math.max(17,Math.abs(f.y-S.y)/f.k*1.25);if(xe.g.textBaseline="middle",v){let C=IMGS.weaponIcons.height,T=R*3*f.k,D=w(_,A,n);D&&xe.g.drawImage(IMGS.weaponIcons.img||IMGS.weaponIcons,M*C,0,C,C,D.x-T/2,D.y-T/2,T,T),Rn((WEAPONS[M]||WEAPONS[0]).name,f,R*.55,"#fff","#07304d")}else Rn(m?"0":y==="add"?g>=0?"+"+g:String(g):"x"+g,f,R,"#fff",u?"#07304d":"#4d0f06");xe.g.textBaseline="alphabetic"})}}function oM(i){pickups.each(e=>{let n=Lp[e.kind],s=Ee(e.x,e.y),r=en(e.y),a=1+.18*Math.sin(G.t*6+e.x),o=.9+.18*Math.sin(G.t*3+e.x);te.add(s,o,r,2.6*a,...n,.5),te.add(s,o,r,1.15,...n,1),te.add(s,o,r,.5,1,1,1,1),te.add(s,.08,r,2.2,...n,.35);for(let c=1;c<5;c++)te.add(s,o+c*.55,r,.42-c*.05,...n,.5-c*.09)}),jl=jl.filter(e=>(e.t+=i)<.22).slice(-40);for(let e of jl){let n=e.t/.22;te.add(e.x,1,e.z,1.6+n*2.6,1,.42,.08,.7*(1-n)),te.add(e.x,1,e.z,1.1*(1-n),1,.9,.6,1-n)}Kl=Kl.filter(e=>(e.t+=i)<.45);for(let e of Kl){let n=e.t/.45;for(let s=0;s<6;s++){let r=s*1.05+n*5,a=.4+n*1.3;te.add(An+Math.cos(r)*a,.5+n*2.4,Math.sin(r)*a,.7*(1-n),...Lp[e.kind],1-n)}}for(let e of strikes){let n=1-Math.max(0,Math.min(1,e.t/(e.boom?.42:.6))),s=Ee(e.x,e.y),r=en(e.y),a=e.r*.034;if(te.add(s,1+n*1.2,r,a*(2.2+3.2*n),1,.62-.3*n,.22,1-n),te.add(s,1,r,a*1.6,1,.95,.8,Math.max(0,1-n*2.2)),!e.smoked){e.smoked=!0;for(let o=0;o<5;o++)ba.push({x:s+(Math.random()-.5)*a,y:.8,z:r+(Math.random()-.5)*a,t:0,life:1.1+Math.random()*.6,size:a*1.6,dark:.16})}if(!e.boom)for(let o=0;o<9;o++)te.add(s,o*2.2,r,2.4*(1-n),.6,.9,1,1-n)}for(let e of arcs)ji.lightning(Ee(e.x1,e.y1),en(e.y1),Ee(e.x2,e.y2),en(e.y2),Math.min(1,e.t/.14));let t=0;splats.each(e=>{t++>420||(e.spark?te.add(Ee(e.x,e.y),.8,en(e.y),.35,1,.65,.25,Math.max(0,e.a)):(Cn.set(e._col||(e.red?"#a02018":"#4c9a2a")).lerp(mn.on?Ov.set(mn.ichor):Bv,.8),li.add(Ee(e.x,e.y),.35,en(e.y),.16+e.r*.07,Cn.r,Cn.g,Cn.b,Math.max(0,e.a))))});for(let e of As.lights())e[3]>-75&&e[3]<14&&lM(...e);ba=ba.filter(e=>(e.t+=i)<e.life).slice(-160);for(let e of ba){let n=e.t/e.life;li.add(e.x,e.y+n*2.4,e.z,e.size*(1+n*1.6),e.dark,e.dark*.95,e.dark*.9,.2*(1-n))}Op.forEach((e,n)=>{let s=rollers[n];e.visible=!!s,s&&(e.position.set(Ee(s.x,s.y),.6,en(s.y)),e.rotation.x=G.t*6,e.material.color.set(s.armored?"#565d66":"#a34b2a"))}),xe.street(e=>dmgnums.each(n=>Rn(String(n.val),e(Ee(n.x,n.y),2.4,en(n.y)),24,n.val>=10?"#ff9a2b":"#ffffff","#3a1604")))}function lM(i,t,e,n,s,r){let{lamps:a}=Pi.light;if(i==="glow"){Cn.set(s);let c=(Pi.bio?.1:.34)+.05*Math.sin(G.t*2.4+t+n*.3);te.add(t,e,n,r,Cn.r,Cn.g,Cn.b,c);return}if(i==="lamp"){a&&(te.add(t,e,n,2.6,1,.72,.36,.8*a),te.add(t,.3,n,9,.5,.32,.14,.42*a));return}if(i==="fire"){for(let c=0;c<6;c++){let l=(G.t*.9+c/6+t)%1;te.add(t+Math.sin(c*9+G.t*3)*.5,e+l*2.4,n+Math.cos(c*7)*.4,1.7*(1-l*.7),1,.36+.14*(1-l),.05,.42*(1-l))}te.add(t,.4,n,11+Math.sin(G.t*13+t)*.6,.5,.17,.03,a?.5:.22)}let o=i==="fire"?2:0;for(let c=0;c<7;c++){let l=(G.t*.16+c/7)%1;li.add(t+l*3.4+Math.sin(c*5)*.4,e+o+l*10,n-l*2,2.2+l*5.5,.09,.08,.08,.42*Math.sin(l*3.14))}}function cM(){G.state!=="play"||G.boss||xe.panel((i,t)=>{let{g:e}=xe,n=Math.min(320,i*.34),s=(i-n)/2,r=i>t?18:104,a=Math.max(0,Math.min(1,G.levelT/levelDuration(G.level-1)));e.fillStyle="rgba(8,10,14,.7)",e.fillRect(s-3,r-3,n+6,15),e.fillStyle="#e8b21c",e.fillRect(s,r,n*a,9),Rn("\u2620",{x:s+n+18,y:r+11,k:1},20,"#ff6a52","#0b0f14","900",!1)})}function hM(i){let{g:t}=xe,e=1,n=(EDIT.env[G.level-1]||{}).name||"LEVEL "+G.level;t.textAlign="left",Rn(`\u2B21 ${hi.count(G.squad).n}`,{x:330,y:92,k:e},40,"#8fe0ff"),Rn(WEAPONS[G.weapon].name,{x:330,y:130,k:e},24,"#ffffff"),t.textAlign="right",Rn(`${G.credits} CR`,{x:i-330,y:92,k:e},32,"#ffd75e"),Rn(n,{x:i-330,y:130,k:e},22,"#ffffff"),t.textAlign="center",G.streak>1&&G.streakT>0&&(Rn(String(G.streak),{x:i/2,y:148,k:e},58,"#ffffff"),Rn("KILL STREAK",{x:i/2,y:176,k:e},18,"#99ffff")),G.cueT>0&&G.cueText&&!hi.busy&&(t.globalAlpha=Math.min(1,G.cueT*1.25),Rn(G.cueText,{x:i/2,y:300,k:e},Math.min(64,i*1.1/G.cueText.length),G.cueCol),t.globalAlpha=1)}function uM(i){let t=innerWidth,e=innerHeight,n=d=>{for(let h of[te,li])h.points.material.uniforms.px.value=d},s=e*le.getPixelRatio()/2;if(!i){n(s*Ki.projectionMatrix.elements[5]),le.render(Ae,Ki),xe.flush([{camera:Ki,x:0,w:xe.canvas.width,h:xe.canvas.height}]);return}let r=xe.canvas.width/2;le.setScissorTest(!0),le.shadowMap.autoUpdate=!1,le.shadowMap.needsUpdate=!0,un.eyes.forEach((d,h)=>{le.setViewport(h*t/2,0,t/2,e),le.setScissor(h*t/2,0,t/2,e),n(s*d.projectionMatrix.elements[5]),le.render(Ae,d)}),le.shadowMap.autoUpdate=!0;let{across:a,up:o,sure:c,bits:l}=Wv;[...c,...Array.from({length:l},(d,h)=>i.id>>h&1)].forEach((d,h)=>{le.setScissor(h*t/a,0,t/a,e/o),le.setClearColor(d?16777215:0,1),le.clear(!0,!1,!1)}),le.setScissorTest(!1),le.setViewport(0,0,t,e),xe.flush(un.eyes.map((d,h)=>({camera:d,x:h*r,w:r,h:xe.canvas.height,rig:un.rig,scale:un.scale})))}function Vp(i){i!==ci&&(ci=i,document.body.classList.toggle("vr",i),jh(),mr=Ea=0,window.CITY3D.onVr&&window.CITY3D.onVr(i))}function dM(){if(!ui||!["play","boss","perk"].includes(G.state))return!1;Zl=!0;let i=window.CITY3D.eyes;Vp(!!i&&!G.paused&&G.state!=="perk");let t=performance.now()/1e3,e=G.paused||G.state==="perk",n=e?0:Math.min(.05,t-Xh);e||Qv(t-Xh),Xh=t,le.domElement.style.display=xe.canvas.style.display="block",document.body.classList.add("city"),tM(G.level),As.roll((G.scrollT||0)*CFG.scrollSpd*gr);let s=ci?0:Math.min(1,(G.shake||0)*.02),r=Ki.userData.back;qh+=(An*.32-qh)*Math.min(1,n*5);let a=un.place(n,qh,An+Zh,Bp,r,s,ci?i.pair:null),o=Math.hypot(ri.y,ri.z)*(r-1)*(1-a);return Ae.fog.near=Pi.light.near+o,Ae.fog.far=Pi.light.far+o,aM(),sM(n),eM(n),rM(),Ia.draw(),oM(n),cM(),ci&&xe.panel(hM),hi.draw(n,An,kp,un.zoom,ci),te.end(),li.end(),Jl.end(),uM(ci?i:null),!0}function In(i,t){let e=window[i];window[i]=t(e)}In("draw",i=>function(){if(Zl=!1,i(),!ui)return;let e=le.domElement;if(Zl||(Vp(!1),hi.stop()),Zl){e.style.zIndex=0;return}document.body.classList.remove("city"),xe.canvas.style.display="none",SHOW.busy||(e.style.display="none")});var fM=new Vl(SHOW.FOV),pM=SHOW.paint;SHOW.sound=$n.clip;SHOW.paint=i=>{if(!ui){pM(i);return}let t=le.domElement;SHOW.amount=[1,1,.7,.5][Li]??.5,!["play","boss","perk"].includes(G.state)&&(t.style.display=i?"block":"none",i&&(t.style.zIndex=3,le.setClearColor(0,0),fM.draw(le,innerWidth/innerHeight,i)))};In("update",i=>t=>{if(i(t),ui&&!G.paused&&(G.state==="play"||G.state==="boss")){let e=G.boss&&G.boss.landed?0:CFG.scrollSpd*gr*t;Ia.update(t,e),ji.update(t,e)}});In("grenadeBlast",i=>t=>{ui&&t.tier===12&&t.rocketArt?ji.pull(t):i(t)});In("fire",i=>t=>{$n.weapon=G.weapon;try{i(t)}finally{$n.weapon=-1}});qf(In);Mp({hook:In,sound:$n,ready:()=>ui});In("worldCfg",i=>()=>({...i(),approachMul:Pv}));In("gatePass",i=>t=>{if(!ui||t.spent){i(t);return}let e=t.y+t.h,n=gateRect({lane:t.lane,y:e}),s={squad:G.squad,weapon:G.weapon};$h=t;try{i(t)}finally{$h=null}G.squad>0&&hi.start(_p(t,s,{squad:G.squad,weapon:G.weapon},CFG.squadMax),{x0:Ee(n.x,e),x1:Ee(n.x+n.w,e),z:Math.min(0,en(e))})});In("sfx",i=>t=>{$h&&t==="gate"||i(t)});var mM=new H;for(let i of["startRun","levelStart"])In(i,t=>(...e)=>(hi?.stop(),Ia?.clear(),ji?.clear(),t(...e)));In("px2game",i=>t=>{if(!ui||!["play","boss"].includes(G.state))return i(t);let{high:e}=un;Ql.set(t.clientX/innerWidth*2-1,mM.set(0,0,0).project(e).y,.5).unproject(e).sub(e.position);let n=e.position.x+Ql.x*(-e.position.y/Ql.y);return CFG.W/2+n/Rs*roadHalfWidthAtY(playerY())});CFG.scrollSpd=Iv;In("orbTaken",()=>i=>{Kl.push({kind:i.kind,t:0}),$n.play("orb",0,0)});In("bossStep",()=>i=>{G.shake=Math.max(G.shake,5),$n.play("boss_step",Ee(i.x,i.y),en(i.y))});var Wp=new Image;Wp.src="assets/city/logo.webp";window.CITY3D={render:dM,mod:mn,setMod:Zf,sound:$n,logo:Wp,view:un,get cars(){return Ia},eyes:null,onVr:null,info:()=>ui&&{calls:le.info.render.calls,triangles:le.info.render.triangles,place:Jh,quality:Li,...Ts.info()}};jv().catch(i=>{console.error("city: "+(i&&i.stack||i))}).finally(()=>Yh("#boot")&&Yh("#boot").remove());})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
