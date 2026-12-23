(()=>{var So=1e3,dr=1001,bo=1002,Si=1003,xd=1004;var _d=1005;var wi=1006,Md=1007;var cn=1008;var pr=1009,Sd=1010,bd=1011,Uh=1012,wd=1013,Ur=1014,dn=1015,ir=1016,Fh=1017,Bh=1018,Lo=1020,Td=35902,Do=35899,Ad=1021,No=1022,da=1023,Ja=1026,en=1027,Ed=1028,Oh=1029,tn=1030,kh=1031;var zh=1033,Cd=33776,Rd=33777,Pd=33778,Id=33779,Ld=35840,Dd=35841,Nd=35842,Ud=35843,Fd=36196,Bd=37492,Od=37496,kd=37488,zd=37489,Gd=37490,Hd=37491,Vd=37808,Wd=37809,Xd=37810,jd=37811,qd=37812,Yd=37813,Zd=37814,Jd=37815,Kd=37816,$d=37817,Qd=37818,ep=37819,tp=37820,ip=37821,rp=36492,ap=36494,sp=36495,np=36283,op=36284,lp=36285,hp=36286;var rn=2300,wo=2301,jn=2302,wl=2303,Tl=2400,Al=2401,El=2402;var up=3200;var Vi="srgb",To="srgb-linear",an="linear",sn="srgb";var qn=7680;var Gh=35044,pn=35048;var Fr=2e3;function cp(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function dp(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function nn(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function pp(){let e=nn("canvas");return e.style.display="block",e}var Cl={},pa=null;function on(...e){let t="THREE."+e.shift();pa?pa("log",t,...e):console.log(t,...e)}function Hh(e){let t=e[0];if(typeof t=="string"&&t.startsWith("TSL:")){let i=e[1];i&&i.isStackTrace?e[0]+=" "+i.getLocation():e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function Pt(...e){e=Hh(e);let t="THREE."+e.shift();if(pa)pa("warn",t,...e);else{let i=e[0];i&&i.isStackTrace?console.warn(i.getError(t)):console.warn(t,...e)}}function Dt(...e){e=Hh(e);let t="THREE."+e.shift();if(pa)pa("error",t,...e);else{let i=e[0];i&&i.isStackTrace?console.error(i.getError(t)):console.error(t,...e)}}function Js(...e){let t=e.join(" ");t in Cl||(Cl[t]=!0,Pt(...e))}function mp(e,t,i){return new Promise(function(r,a){function s(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:a();break;case e.TIMEOUT_EXPIRED:setTimeout(s,i);break;default:r()}}setTimeout(s,i)})}var fp={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},Or=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i!==void 0&&i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let a=r.indexOf(t);a!==-1&&r.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let a=0,s=r.length;a<s;a++)r[a].call(this,e);e.target=null}}},fi="00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff".split("."),Rl=1234567,ua=Math.PI/180,Ka=180/Math.PI;function fr(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(fi[e&255]+fi[e>>8&255]+fi[e>>16&255]+fi[e>>24&255]+"-"+fi[t&255]+fi[t>>8&255]+"-"+fi[t>>16&15|64]+fi[t>>24&255]+"-"+fi[i&63|128]+fi[i>>8&255]+"-"+fi[i>>16&255]+fi[i>>24&255]+fi[r&255]+fi[r>>8&255]+fi[r>>16&255]+fi[r>>24&255]).toLowerCase()}function Vt(e,t,i){return Math.max(t,Math.min(i,e))}function Uo(e,t){return(e%t+t)%t}function gp(e,t,i,r,a){return r+(e-t)*(a-r)/(i-t)}function vp(e,t,i){return e===t?0:(i-e)/(t-e)}function qa(e,t,i){return(1-i)*e+i*t}function yp(e,t,i,r){return qa(e,t,1-Math.exp(-i*r))}function xp(e,t=1){return t-Math.abs(Uo(e,t*2)-t)}function _p(e,t,i){return e<=t?0:e>=i?1:(e=(e-t)/(i-t),e*e*(3-2*e))}function Mp(e,t,i){return e<=t?0:e>=i?1:(e=(e-t)/(i-t),e*e*e*(e*(e*6-15)+10))}function Sp(e,t){return e+Math.floor(Math.random()*(t-e+1))}function bp(e,t){return e+Math.random()*(t-e)}function wp(e){return e*(.5-Math.random())}function Tp(e){e!==void 0&&(Rl=e);let t=Rl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ap(e){return e*ua}function Ep(e){return e*Ka}function Cp(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function Rp(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function Vh(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function Pp(e,t,i,r,a){let s=Math.cos,n=Math.sin,o=s(i/2),l=n(i/2),h=s((t+r)/2),c=n((t+r)/2),p=s((t-r)/2),d=n((t-r)/2),u=s((r-t)/2),f=n((r-t)/2);switch(a){case"XYX":e.set(o*c,l*p,l*d,o*h);break;case"YZY":e.set(l*d,o*c,l*p,o*h);break;case"ZXZ":e.set(l*p,l*d,o*c,o*h);break;case"XZX":e.set(o*c,l*f,l*u,o*h);break;case"YXY":e.set(l*u,o*c,l*f,o*h);break;case"ZYZ":e.set(l*f,l*u,o*c,o*h);break;default:Pt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+a)}}function mn(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Fo(e,t){if(t.constructor===Float32Array)return e;let i=mn(t);if(i===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(e/i,-1)}function Bo(e,t){if(t.constructor===Float32Array)return e;let i=mn(t);if(i===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(e*i)}var Nt={DEG2RAD:ua,RAD2DEG:Ka,generateUUID:fr,clamp:Vt,euclideanModulo:Uo,mapLinear:gp,inverseLerp:vp,lerp:qa,damp:yp,pingpong:xp,smoothstep:_p,smootherstep:Mp,randInt:Sp,randFloat:bp,randFloatSpread:wp,seededRandom:Tp,degToRad:Ap,radToDeg:Ep,isPowerOfTwo:Cp,ceilPowerOfTwo:Rp,floorPowerOfTwo:Vh,setQuaternionFromProperEuler:Pp,normalize:Bo,denormalize:Fo},Ve=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Vt(this.x,e.x,t.x),this.y=Vt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Vt(this.x,e,t),this.y=Vt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Vt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Vt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),a=this.x-e.x,s=this.y-e.y;return this.x=a*i-s*r+e.x,this.y=a*r+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},gr=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,a,s,n){let o=i[r+0],l=i[r+1],h=i[r+2],c=i[r+3],p=a[s+0],d=a[s+1],u=a[s+2],f=a[s+3];if(c!==f||o!==p||l!==d||h!==u){let x=o*p+l*d+h*u+c*f;x<0&&(p=-p,d=-d,u=-u,f=-f,x=-x);let g=1-n;if(x<.9995){let m=Math.acos(x),_=Math.sin(m);g=Math.sin(g*m)/_,n=Math.sin(n*m)/_,o=o*g+p*n,l=l*g+d*n,h=h*g+u*n,c=c*g+f*n}else{o=o*g+p*n,l=l*g+d*n,h=h*g+u*n,c=c*g+f*n;let m=1/Math.sqrt(o*o+l*l+h*h+c*c);o*=m,l*=m,h*=m,c*=m}}e[t]=o,e[t+1]=l,e[t+2]=h,e[t+3]=c}static multiplyQuaternionsFlat(e,t,i,r,a,s){let n=i[r],o=i[r+1],l=i[r+2],h=i[r+3],c=a[s],p=a[s+1],d=a[s+2],u=a[s+3];return e[t]=n*u+h*c+o*d-l*p,e[t+1]=o*u+h*p+l*c-n*d,e[t+2]=l*u+h*d+n*p-o*c,e[t+3]=h*u-n*c-o*p-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,a=e._z,s=e._order,n=Math.cos,o=Math.sin,l=n(i/2),h=n(r/2),c=n(a/2),p=o(i/2),d=o(r/2),u=o(a/2);switch(s){case"XYZ":this._x=p*h*c+l*d*u,this._y=l*d*c-p*h*u,this._z=l*h*u+p*d*c,this._w=l*h*c-p*d*u;break;case"YXZ":this._x=p*h*c+l*d*u,this._y=l*d*c-p*h*u,this._z=l*h*u-p*d*c,this._w=l*h*c+p*d*u;break;case"ZXY":this._x=p*h*c-l*d*u,this._y=l*d*c+p*h*u,this._z=l*h*u+p*d*c,this._w=l*h*c-p*d*u;break;case"ZYX":this._x=p*h*c-l*d*u,this._y=l*d*c+p*h*u,this._z=l*h*u-p*d*c,this._w=l*h*c+p*d*u;break;case"YZX":this._x=p*h*c+l*d*u,this._y=l*d*c+p*h*u,this._z=l*h*u-p*d*c,this._w=l*h*c-p*d*u;break;case"XZY":this._x=p*h*c-l*d*u,this._y=l*d*c-p*h*u,this._z=l*h*u+p*d*c,this._w=l*h*c+p*d*u;break;default:Pt("Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],a=t[8],s=t[1],n=t[5],o=t[9],l=t[2],h=t[6],c=t[10],p=i+n+c;if(p>0){let d=.5/Math.sqrt(p+1);this._w=.25/d,this._x=(h-o)*d,this._y=(a-l)*d,this._z=(s-r)*d}else if(i>n&&i>c){let d=2*Math.sqrt(1+i-n-c);this._w=(h-o)/d,this._x=.25*d,this._y=(r+s)/d,this._z=(a+l)/d}else if(n>c){let d=2*Math.sqrt(1+n-i-c);this._w=(a-l)/d,this._x=(r+s)/d,this._y=.25*d,this._z=(o+h)/d}else{let d=2*Math.sqrt(1+c-i-n);this._w=(s-r)/d,this._x=(a+l)/d,this._y=(o+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Vt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,a=e._z,s=e._w,n=t._x,o=t._y,l=t._z,h=t._w;return this._x=i*h+s*n+r*l-a*o,this._y=r*h+s*o+a*n-i*l,this._z=a*h+s*l+i*o-r*n,this._w=s*h-i*n-r*o-a*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,a=e._z,s=e._w,n=this.dot(e);n<0&&(i=-i,r=-r,a=-a,s=-s,n=-n);let o=1-t;if(n<.9995){let l=Math.acos(n),h=Math.sin(l);o=Math.sin(o*l)/h,t=Math.sin(t*l)/h,this._x=this._x*o+i*t,this._y=this._y*o+r*t,this._z=this._z*o+a*t,this._w=this._w*o+s*t,this._onChangeCallback()}else this._x=this._x*o+i*t,this._y=this._y*o+r*t,this._z=this._z*o+a*t,this._w=this._w*o+s*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Pl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Pl.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*r,this.y=a[1]*t+a[4]*i+a[7]*r,this.z=a[2]*t+a[5]*i+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=e.elements,s=1/(a[3]*t+a[7]*i+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*r+a[12])*s,this.y=(a[1]*t+a[5]*i+a[9]*r+a[13])*s,this.z=(a[2]*t+a[6]*i+a[10]*r+a[14])*s,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,a=e.x,s=e.y,n=e.z,o=e.w,l=2*(s*r-n*i),h=2*(n*t-a*r),c=2*(a*i-s*t);return this.x=t+o*l+s*c-n*h,this.y=i+o*h+n*l-a*c,this.z=r+o*c+a*h-s*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r,this.y=a[1]*t+a[5]*i+a[9]*r,this.z=a[2]*t+a[6]*i+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Vt(this.x,e.x,t.x),this.y=Vt(this.y,e.y,t.y),this.z=Vt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Vt(this.x,e,t),this.y=Vt(this.y,e,t),this.z=Vt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Vt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,a=e.z,s=t.x,n=t.y,o=t.z;return this.x=r*o-a*n,this.y=a*s-i*o,this.z=i*n-r*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Yn.copy(this).projectOnVector(e),this.sub(Yn)}reflect(e){return this.sub(Yn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Vt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Yn=new P,Pl=new gr,Ft=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,r,a,s,n,o,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,n,o,l)}set(e,t,i,r,a,s,n,o,l){let h=this.elements;return h[0]=e,h[1]=r,h[2]=n,h[3]=t,h[4]=a,h[5]=o,h[6]=i,h[7]=s,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,s=i[0],n=i[3],o=i[6],l=i[1],h=i[4],c=i[7],p=i[2],d=i[5],u=i[8],f=r[0],x=r[3],g=r[6],m=r[1],_=r[4],w=r[7],M=r[2],E=r[5],A=r[8];return a[0]=s*f+n*m+o*M,a[3]=s*x+n*_+o*E,a[6]=s*g+n*w+o*A,a[1]=l*f+h*m+c*M,a[4]=l*x+h*_+c*E,a[7]=l*g+h*w+c*A,a[2]=p*f+d*m+u*M,a[5]=p*x+d*_+u*E,a[8]=p*g+d*w+u*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],n=e[5],o=e[6],l=e[7],h=e[8];return t*s*h-t*n*l-i*a*h+i*n*o+r*a*l-r*s*o}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],n=e[5],o=e[6],l=e[7],h=e[8],c=h*s-n*l,p=n*o-h*a,d=l*a-s*o,u=t*c+i*p+r*d;if(u===0)return this.set(0,0,0,0,0,0,0,0,0);let f=1/u;return e[0]=c*f,e[1]=(r*l-h*i)*f,e[2]=(n*i-r*s)*f,e[3]=p*f,e[4]=(h*t-r*o)*f,e[5]=(r*a-n*t)*f,e[6]=d*f,e[7]=(i*o-l*t)*f,e[8]=(s*t-i*a)*f,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,a,s,n){let o=Math.cos(a),l=Math.sin(a);return this.set(i*o,i*l,-i*(o*s+l*n)+s+e,-r*l,r*o,-r*(-l*s+o*n)+n+t,0,0,1),this}scale(e,t){return Js("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Zn.makeScale(e,t)),this}rotate(e){return Js("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Zn.makeRotation(-e)),this}translate(e,t){return Js("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Zn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Zn=new Ft,Il=new Ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ll=new Ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ip(){let e={enabled:!0,workingColorSpace:To,spaces:{},convert:function(a,s,n){return this.enabled===!1||s===n||!s||!n||(this.spaces[s].transfer==="srgb"&&(a.r=mr(a.r),a.g=mr(a.g),a.b=mr(a.b)),this.spaces[s].primaries!==this.spaces[n].primaries&&(a.applyMatrix3(this.spaces[s].toXYZ),a.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer==="srgb"&&(a.r=ca(a.r),a.g=ca(a.g),a.b=ca(a.b))),a},workingToColorSpace:function(a,s){return this.convert(a,this.workingColorSpace,s)},colorSpaceToWorking:function(a,s){return this.convert(a,s,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===""?an:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,s=this.workingColorSpace){return a.fromArray(this.spaces[s].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,s,n){return a.copy(this.spaces[n].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[To]:{primaries:t,whitePoint:r,transfer:an,toXYZ:Il,fromXYZ:Ll,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:Vi},outputColorSpaceConfig:{drawingBufferColorSpace:Vi}},[Vi]:{primaries:t,whitePoint:r,transfer:sn,toXYZ:Il,fromXYZ:Ll,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:Vi}}}),e}var qt=Ip();function mr(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function ca(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var qr,Lp=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{qr===void 0&&(qr=nn("canvas")),qr.width=e.width,qr.height=e.height;let r=qr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=qr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=nn("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let s=0;s<a.length;s++)a[s]=mr(a[s]/255)*255;return i.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(mr(t[i]/255)*255):t[i]=mr(t[i]);return{data:t,width:e.width,height:e.height}}return Pt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Dp=0,Oo=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Dp++}),this.uuid=fr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let s=0,n=r.length;s<n;s++)r[s].isDataTexture?a.push(Jn(r[s].image)):a.push(Jn(r[s]))}else a=Jn(r);i.url=a}return t||(e.images[this.uuid]=i),i}};function Jn(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?Lp.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(Pt("Texture: Unable to serialize Texture."),{})}var Np=0,Kn=new P,Fi=class Ks extends Or{constructor(t=Ks.DEFAULT_IMAGE,i=Ks.DEFAULT_MAPPING,r=dr,a=dr,s=wi,n=cn,o=da,l=pr,h=Ks.DEFAULT_ANISOTROPY,c=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Np++}),this.uuid=fr(),this.name="",this.source=new Oo(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=a,this.magFilter=s,this.minFilter=n,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ve(0,0),this.repeat=new Ve(1,1),this.center=new Ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ft,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Kn).x}get height(){return this.source.getSize(Kn).y}get depth(){return this.source.getSize(Kn).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let i in t){let r=t[i];if(r===void 0){Pt(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}let a=this[i];if(a===void 0){Pt(`Texture.setValues(): property '${i}' does not exist.`);continue}a&&r&&a.isVector2&&r.isVector2||a&&r&&a.isVector3&&r.isVector3||a&&r&&a.isMatrix3&&r.isMatrix3?a.copy(r):this[i]=r}}toJSON(t){let i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(t.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==300)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case So:t.x-=Math.floor(t.x);break;case dr:t.x=t.x<0?0:1;break;case bo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x-=Math.floor(t.x)}if(t.y<0||t.y>1)switch(this.wrapT){case So:t.y-=Math.floor(t.y);break;case dr:t.y=t.y<0?0:1;break;case bo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y-=Math.floor(t.y)}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Fi.DEFAULT_IMAGE=null,Fi.DEFAULT_MAPPING=300,Fi.DEFAULT_ANISOTROPY=1;var Zt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=this.w,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r+s[12]*a,this.y=s[1]*t+s[5]*i+s[9]*r+s[13]*a,this.z=s[2]*t+s[6]*i+s[10]*r+s[14]*a,this.w=s[3]*t+s[7]*i+s[11]*r+s[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,a,s=.01,n=.1,o=e.elements,l=o[0],h=o[4],c=o[8],p=o[1],d=o[5],u=o[9],f=o[2],x=o[6],g=o[10];if(Math.abs(h-p)<s&&Math.abs(c-f)<s&&Math.abs(u-x)<s){if(Math.abs(h+p)<n&&Math.abs(c+f)<n&&Math.abs(u+x)<n&&Math.abs(l+d+g-3)<n)return this.set(1,0,0,0),this;t=Math.PI;let _=(l+1)/2,w=(d+1)/2,M=(g+1)/2,E=(h+p)/4,A=(c+f)/4,v=(u+x)/4;return _>w&&_>M?_<s?(i=0,r=.707106781,a=.707106781):(i=Math.sqrt(_),r=E/i,a=A/i):w>M?w<s?(i=.707106781,r=0,a=.707106781):(r=Math.sqrt(w),i=E/r,a=v/r):M<s?(i=.707106781,r=.707106781,a=0):(a=Math.sqrt(M),i=A/a,r=v/a),this.set(i,r,a,t),this}let m=Math.sqrt((x-u)*(x-u)+(c-f)*(c-f)+(p-h)*(p-h));return Math.abs(m)<.001&&(m=1),this.x=(x-u)/m,this.y=(c-f)/m,this.z=(p-h)/m,this.w=Math.acos((l+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Vt(this.x,e.x,t.x),this.y=Vt(this.y,e.y,t.y),this.z=Vt(this.z,e.z,t.z),this.w=Vt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Vt(this.x,e,t),this.y=Vt(this.y,e,t),this.z=Vt(this.z,e,t),this.w=Vt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Vt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Up=class extends Or{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Zt(0,0,e,t),this.scissorTest=!1,this.viewport=new Zt(0,0,e,t),this.textures=[];let r=i.count;for(let a=0;a<r;a++)this.textures[a]=new Fi({width:e,height:t,depth:i.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:wi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Oo(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ti=class extends Up{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Wh=class extends Fi{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Si,this.minFilter=Si,this.wrapR=dr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Fp=class extends Fi{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Si,this.minFilter=Si,this.wrapR=dr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Bt=class Xh{static{this.prototype.isMatrix4=!0}constructor(t,i,r,a,s,n,o,l,h,c,p,d,u,f,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,r,a,s,n,o,l,h,c,p,d,u,f,x,g)}set(t,i,r,a,s,n,o,l,h,c,p,d,u,f,x,g){let m=this.elements;return m[0]=t,m[4]=i,m[8]=r,m[12]=a,m[1]=s,m[5]=n,m[9]=o,m[13]=l,m[2]=h,m[6]=c,m[10]=p,m[14]=d,m[3]=u,m[7]=f,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Xh().fromArray(this.elements)}copy(t){let i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(t){let i=this.elements,r=t.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(t){let i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,r){return this.determinantAffine()===0?(t.set(1,0,0),i.set(0,1,0),r.set(0,0,1),this):(t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this)}makeBasis(t,i,r){return this.set(t.x,i.x,r.x,0,t.y,i.y,r.y,0,t.z,i.z,r.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let i=this.elements,r=t.elements,a=1/Yr.setFromMatrixColumn(t,0).length(),s=1/Yr.setFromMatrixColumn(t,1).length(),n=1/Yr.setFromMatrixColumn(t,2).length();return i[0]=r[0]*a,i[1]=r[1]*a,i[2]=r[2]*a,i[3]=0,i[4]=r[4]*s,i[5]=r[5]*s,i[6]=r[6]*s,i[7]=0,i[8]=r[8]*n,i[9]=r[9]*n,i[10]=r[10]*n,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){let i=this.elements,r=t.x,a=t.y,s=t.z,n=Math.cos(r),o=Math.sin(r),l=Math.cos(a),h=Math.sin(a),c=Math.cos(s),p=Math.sin(s);if(t.order==="XYZ"){let d=n*c,u=n*p,f=o*c,x=o*p;i[0]=l*c,i[4]=-l*p,i[8]=h,i[1]=u+f*h,i[5]=d-x*h,i[9]=-o*l,i[2]=x-d*h,i[6]=f+u*h,i[10]=n*l}else if(t.order==="YXZ"){let d=l*c,u=l*p,f=h*c,x=h*p;i[0]=d+x*o,i[4]=f*o-u,i[8]=n*h,i[1]=n*p,i[5]=n*c,i[9]=-o,i[2]=u*o-f,i[6]=x+d*o,i[10]=n*l}else if(t.order==="ZXY"){let d=l*c,u=l*p,f=h*c,x=h*p;i[0]=d-x*o,i[4]=-n*p,i[8]=f+u*o,i[1]=u+f*o,i[5]=n*c,i[9]=x-d*o,i[2]=-n*h,i[6]=o,i[10]=n*l}else if(t.order==="ZYX"){let d=n*c,u=n*p,f=o*c,x=o*p;i[0]=l*c,i[4]=f*h-u,i[8]=d*h+x,i[1]=l*p,i[5]=x*h+d,i[9]=u*h-f,i[2]=-h,i[6]=o*l,i[10]=n*l}else if(t.order==="YZX"){let d=n*l,u=n*h,f=o*l,x=o*h;i[0]=l*c,i[4]=x-d*p,i[8]=f*p+u,i[1]=p,i[5]=n*c,i[9]=-o*c,i[2]=-h*c,i[6]=u*p+f,i[10]=d-x*p}else if(t.order==="XZY"){let d=n*l,u=n*h,f=o*l,x=o*h;i[0]=l*c,i[4]=-p,i[8]=h*c,i[1]=d*p+x,i[5]=n*c,i[9]=u*p-f,i[2]=f*p-u,i[6]=o*c,i[10]=x*p+d}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Bp,t,Op)}lookAt(t,i,r){let a=this.elements;return Pi.subVectors(t,i),Pi.lengthSq()===0&&(Pi.z=1),Pi.normalize(),_r.crossVectors(r,Pi),_r.lengthSq()===0&&(Math.abs(r.z)===1?Pi.x+=1e-4:Pi.z+=1e-4,Pi.normalize(),_r.crossVectors(r,Pi)),_r.normalize(),xs.crossVectors(Pi,_r),a[0]=_r.x,a[4]=xs.x,a[8]=Pi.x,a[1]=_r.y,a[5]=xs.y,a[9]=Pi.y,a[2]=_r.z,a[6]=xs.z,a[10]=Pi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let r=t.elements,a=i.elements,s=this.elements,n=r[0],o=r[4],l=r[8],h=r[12],c=r[1],p=r[5],d=r[9],u=r[13],f=r[2],x=r[6],g=r[10],m=r[14],_=r[3],w=r[7],M=r[11],E=r[15],A=a[0],v=a[4],b=a[8],C=a[12],O=a[1],L=a[5],z=a[9],ne=a[13],B=a[2],Z=a[6],ae=a[10],$=a[14],xe=a[3],te=a[7],de=a[11],fe=a[15];return s[0]=n*A+o*O+l*B+h*xe,s[4]=n*v+o*L+l*Z+h*te,s[8]=n*b+o*z+l*ae+h*de,s[12]=n*C+o*ne+l*$+h*fe,s[1]=c*A+p*O+d*B+u*xe,s[5]=c*v+p*L+d*Z+u*te,s[9]=c*b+p*z+d*ae+u*de,s[13]=c*C+p*ne+d*$+u*fe,s[2]=f*A+x*O+g*B+m*xe,s[6]=f*v+x*L+g*Z+m*te,s[10]=f*b+x*z+g*ae+m*de,s[14]=f*C+x*ne+g*$+m*fe,s[3]=_*A+w*O+M*B+E*xe,s[7]=_*v+w*L+M*Z+E*te,s[11]=_*b+w*z+M*ae+E*de,s[15]=_*C+w*ne+M*$+E*fe,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){let t=this.elements,i=t[0],r=t[4],a=t[8],s=t[12],n=t[1],o=t[5],l=t[9],h=t[13],c=t[2],p=t[6],d=t[10],u=t[14],f=t[3],x=t[7],g=t[11],m=t[15],_=l*u-h*d,w=o*u-h*p,M=o*d-l*p,E=n*u-h*c,A=n*d-l*c,v=n*p-o*c;return i*(x*_-g*w+m*M)-r*(f*_-g*E+m*A)+a*(f*w-x*E+m*v)-s*(f*M-x*A+g*v)}determinantAffine(){let t=this.elements,i=t[0],r=t[4],a=t[8],s=t[1],n=t[5],o=t[9],l=t[2],h=t[6],c=t[10];return i*(n*c-o*h)-r*(s*c-o*l)+a*(s*h-n*l)}transpose(){let t=this.elements,i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,r){let a=this.elements;return t.isVector3?(a[12]=t.x,a[13]=t.y,a[14]=t.z):(a[12]=t,a[13]=i,a[14]=r),this}invert(){let t=this.elements,i=t[0],r=t[1],a=t[2],s=t[3],n=t[4],o=t[5],l=t[6],h=t[7],c=t[8],p=t[9],d=t[10],u=t[11],f=t[12],x=t[13],g=t[14],m=t[15],_=i*o-r*n,w=i*l-a*n,M=i*h-s*n,E=r*l-a*o,A=r*h-s*o,v=a*h-s*l,b=c*x-p*f,C=c*g-d*f,O=c*m-u*f,L=p*g-d*x,z=p*m-u*x,ne=d*m-u*g,B=_*ne-w*z+M*L+E*O-A*C+v*b;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Z=1/B;return t[0]=(o*ne-l*z+h*L)*Z,t[1]=(a*z-r*ne-s*L)*Z,t[2]=(x*v-g*A+m*E)*Z,t[3]=(d*A-p*v-u*E)*Z,t[4]=(l*O-n*ne-h*C)*Z,t[5]=(i*ne-a*O+s*C)*Z,t[6]=(g*M-f*v-m*w)*Z,t[7]=(c*v-d*M+u*w)*Z,t[8]=(n*z-o*O+h*b)*Z,t[9]=(r*O-i*z-s*b)*Z,t[10]=(f*A-x*M+m*_)*Z,t[11]=(p*M-c*A-u*_)*Z,t[12]=(o*C-n*L-l*b)*Z,t[13]=(i*L-r*C+a*b)*Z,t[14]=(x*w-f*E-g*_)*Z,t[15]=(c*E-p*w+d*_)*Z,this}scale(t){let i=this.elements,r=t.x,a=t.y,s=t.z;return i[0]*=r,i[4]*=a,i[8]*=s,i[1]*=r,i[5]*=a,i[9]*=s,i[2]*=r,i[6]*=a,i[10]*=s,i[3]*=r,i[7]*=a,i[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],r=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],a=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,r,a))}makeTranslation(t,i,r){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(t){let i=Math.cos(t),r=Math.sin(t);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){let r=Math.cos(i),a=Math.sin(i),s=1-r,n=t.x,o=t.y,l=t.z,h=s*n,c=s*o;return this.set(h*n+r,h*o-a*l,h*l+a*o,0,h*o+a*l,c*o+r,c*l-a*n,0,h*l-a*o,c*l+a*n,s*l*l+r,0,0,0,0,1),this}makeScale(t,i,r){return this.set(t,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(t,i,r,a,s,n){return this.set(1,r,s,0,t,1,n,0,i,a,1,0,0,0,0,1),this}compose(t,i,r){let a=this.elements,s=i._x,n=i._y,o=i._z,l=i._w,h=s+s,c=n+n,p=o+o,d=s*h,u=s*c,f=s*p,x=n*c,g=n*p,m=o*p,_=l*h,w=l*c,M=l*p,E=r.x,A=r.y,v=r.z;return a[0]=(1-(x+m))*E,a[1]=(u+M)*E,a[2]=(f-w)*E,a[3]=0,a[4]=(u-M)*A,a[5]=(1-(d+m))*A,a[6]=(g+_)*A,a[7]=0,a[8]=(f+w)*v,a[9]=(g-_)*v,a[10]=(1-(d+x))*v,a[11]=0,a[12]=t.x,a[13]=t.y,a[14]=t.z,a[15]=1,this}decompose(t,i,r){let a=this.elements;t.x=a[12],t.y=a[13],t.z=a[14];let s=this.determinantAffine();if(s===0)return r.set(1,1,1),i.identity(),this;let n=Yr.set(a[0],a[1],a[2]).length(),o=Yr.set(a[4],a[5],a[6]).length(),l=Yr.set(a[8],a[9],a[10]).length();s<0&&(n=-n),zi.copy(this);let h=1/n,c=1/o,p=1/l;return zi.elements[0]*=h,zi.elements[1]*=h,zi.elements[2]*=h,zi.elements[4]*=c,zi.elements[5]*=c,zi.elements[6]*=c,zi.elements[8]*=p,zi.elements[9]*=p,zi.elements[10]*=p,i.setFromRotationMatrix(zi),r.x=n,r.y=o,r.z=l,this}makePerspective(t,i,r,a,s,n,o=Fr,l=!1){let h=this.elements,c=2*s/(i-t),p=2*s/(r-a),d=(i+t)/(i-t),u=(r+a)/(r-a),f,x;if(l)f=s/(n-s),x=n*s/(n-s);else if(o===2e3)f=-(n+s)/(n-s),x=-2*n*s/(n-s);else if(o===2001)f=-n/(n-s),x=-n*s/(n-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=d,h[12]=0,h[1]=0,h[5]=p,h[9]=u,h[13]=0,h[2]=0,h[6]=0,h[10]=f,h[14]=x,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,i,r,a,s,n,o=Fr,l=!1){let h=this.elements,c=2/(i-t),p=2/(r-a),d=-(i+t)/(i-t),u=-(r+a)/(r-a),f,x;if(l)f=1/(n-s),x=n/(n-s);else if(o===2e3)f=-2/(n-s),x=-(n+s)/(n-s);else if(o===2001)f=-1/(n-s),x=-s/(n-s);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=0,h[12]=d,h[1]=0,h[5]=p,h[9]=0,h[13]=u,h[2]=0,h[6]=0,h[10]=f,h[14]=x,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let i=this.elements,r=t.elements;for(let a=0;a<16;a++)if(i[a]!==r[a])return!1;return!0}fromArray(t,i=0){for(let r=0;r<16;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){let r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t[i+9]=r[9],t[i+10]=r[10],t[i+11]=r[11],t[i+12]=r[12],t[i+13]=r[13],t[i+14]=r[14],t[i+15]=r[15],t}},Yr=new P,zi=new Bt,Bp=new P(0,0,0),Op=new P(1,1,1),_r=new P,xs=new P,Pi=new P,Dl=new Bt,Nl=new gr,Tr=class jh{constructor(t=0,i=0,r=0,a=jh.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=r,this._order=a}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,r,a=this._order){return this._x=t,this._y=i,this._z=r,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,r=!0){let a=t.elements,s=a[0],n=a[4],o=a[8],l=a[1],h=a[5],c=a[9],p=a[2],d=a[6],u=a[10];switch(i){case"XYZ":this._y=Math.asin(Vt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,u),this._z=Math.atan2(-n,s)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Vt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-p,s),this._z=0);break;case"ZXY":this._x=Math.asin(Vt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-p,u),this._z=Math.atan2(-n,h)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Vt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-n,h));break;case"YZX":this._z=Math.asin(Vt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-p,s)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-Vt(n,-1,1)),Math.abs(n)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-c,u),this._y=0);break;default:Pt("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,r){return Dl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Dl,i,r)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return Nl.setFromEuler(this),this.setFromQuaternion(Nl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Tr.DEFAULT_ORDER="XYZ";var ko=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&(1<<e|0))}},kp=0,Ul=new P,Zr=new gr,or=new Bt,_s=new P,Ba=new P,zp=new P,Gp=new gr,Fl=new P(1,0,0),Bl=new P(0,1,0),Ol=new P(0,0,1),kl={type:"added"},Hp={type:"removed"},Jr={type:"childadded",child:null},$n={type:"childremoved",child:null},Wi=class $s extends Or{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:kp++}),this.uuid=fr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=$s.DEFAULT_UP.clone();let t=new P,i=new Tr,r=new gr,a=new P(1,1,1);function s(){r.setFromEuler(i,!1)}function n(){i.setFromQuaternion(r,void 0,!1)}i._onChange(s),r._onChange(n),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new Bt},normalMatrix:{value:new Ft}}),this.matrix=new Bt,this.matrixWorld=new Bt,this.matrixAutoUpdate=$s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=$s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ko,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return Zr.setFromAxisAngle(t,i),this.quaternion.multiply(Zr),this}rotateOnWorldAxis(t,i){return Zr.setFromAxisAngle(t,i),this.quaternion.premultiply(Zr),this}rotateX(t){return this.rotateOnAxis(Fl,t)}rotateY(t){return this.rotateOnAxis(Bl,t)}rotateZ(t){return this.rotateOnAxis(Ol,t)}translateOnAxis(t,i){return Ul.copy(t).applyQuaternion(this.quaternion),this.position.add(Ul.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(Fl,t)}translateY(t){return this.translateOnAxis(Bl,t)}translateZ(t){return this.translateOnAxis(Ol,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(or.copy(this.matrixWorld).invert())}lookAt(t,i,r){t.isVector3?_s.copy(t):_s.set(t,i,r);let a=this.parent;this.updateWorldMatrix(!0,!1),Ba.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?or.lookAt(Ba,_s,this.up):or.lookAt(_s,Ba,this.up),this.quaternion.setFromRotationMatrix(or),a&&(or.extractRotation(a.matrixWorld),Zr.setFromRotationMatrix(or),this.quaternion.premultiply(Zr.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(Dt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(kl),Jr.child=t,this.dispatchEvent(Jr),Jr.child=null):Dt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}let i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(Hp),$n.child=t,this.dispatchEvent($n),$n.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),or.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),or.multiply(t.parent.matrixWorld)),t.applyMatrix4(or),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(kl),Jr.child=t,this.dispatchEvent(Jr),Jr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let r=0,a=this.children.length;r<a;r++){let s=this.children[r].getObjectByProperty(t,i);if(s!==void 0)return s}}getObjectsByProperty(t,i,r=[]){this[t]===i&&r.push(this);let a=this.children;for(let s=0,n=a.length;s<n;s++)a[s].getObjectsByProperty(t,i,r);return r}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ba,t,zp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ba,Gp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverseVisible(t)}traverseAncestors(t){let i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let i=t.x,r=t.y,a=t.z,s=this.matrix.elements;s[12]+=i-s[0]*i-s[4]*r-s[8]*a,s[13]+=r-s[1]*i-s[5]*r-s[9]*a,s[14]+=a-s[2]*i-s[6]*r-s[10]*a}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateMatrixWorld(t)}updateWorldMatrix(t,i,r=!1){let a=this.parent;if(t===!0&&a!==null&&a.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||r)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,r=!0),i===!0){let s=this.children;for(let n=0,o=s.length;n<o;n++)s[n].updateWorldMatrix(!1,!0,r)}}toJSON(t){let i=t===void 0||typeof t=="string",r={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let a={};a.uuid=this.uuid,a.type=this.type,a.name=this.name,a.castShadow=this.castShadow,a.receiveShadow=this.receiveShadow,a.visible=this.visible,a.frustumCulled=this.frustumCulled,a.renderOrder=this.renderOrder,a.static=this.static,a.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.pivot!==null&&(a.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(o=>({...o})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(t),a.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let p=l[h];s(t.shapes,p)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(s(t.materials,this.material[l]));a.material=o}else a.material=s(t.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];a.animations.push(s(t.animations,l))}}if(i){let o=n(t.geometries),l=n(t.materials),h=n(t.textures),c=n(t.images),p=n(t.shapes),d=n(t.skeletons),u=n(t.animations),f=n(t.nodes);o.length>0&&(r.geometries=o),l.length>0&&(r.materials=l),h.length>0&&(r.textures=h),c.length>0&&(r.images=c),p.length>0&&(r.shapes=p),d.length>0&&(r.skeletons=d),u.length>0&&(r.animations=u),f.length>0&&(r.nodes=f)}return r.object=a,r;function n(o){let l=[];for(let h in o){let c=o[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot===null?null:t.pivot.clone(),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let r=0;r<t.children.length;r++){let a=t.children[r];this.add(a.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Wi.DEFAULT_UP=new P(0,1,0),Wi.DEFAULT_MATRIX_AUTO_UPDATE=!0,Wi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ha=class extends Wi{constructor(){super(),this.isGroup=!0,this.type="Group"}},Vp={type:"move"},Qn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ha,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ha,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ha,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,a=null,s=null,n=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){s=!0;for(let d of e.hand.values()){let u=t.getJointPose(d,i),f=this._getHandJoint(l,d);u!==null&&(f.matrix.fromArray(u.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=u.radius),f.visible=u!==null}let h=l.joints["index-finger-tip"],c=l.joints["thumb-tip"],p=h.position.distanceTo(c.position);l.inputState.pinching&&p>.025?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&p<=.015&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:e,target:this})));n!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(n.matrix.fromArray(r.transform.matrix),n.matrix.decompose(n.position,n.quaternion,n.scale),n.matrixWorldNeedsUpdate=!0,r.linearVelocity?(n.hasLinearVelocity=!0,n.linearVelocity.copy(r.linearVelocity)):n.hasLinearVelocity=!1,r.angularVelocity?(n.hasAngularVelocity=!0,n.angularVelocity.copy(r.angularVelocity)):n.hasAngularVelocity=!1,this.dispatchEvent(Vp)))}return n!==null&&(n.visible=r!==null),o!==null&&(o.visible=a!==null),l!==null&&(l.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new ha;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},qh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mr={h:0,s:0,l:0},Ms={h:0,s:0,l:0};function eo(e,t,i){return i<0&&(i+=1),i>1&&--i,i<1/6?e+(t-e)*6*i:i<1/2?t:i<2/3?e+(t-e)*6*(2/3-i):e}var jt=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Vi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,qt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=qt.workingColorSpace){return this.r=e,this.g=t,this.b=i,qt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=qt.workingColorSpace){if(e=Uo(e,1),t=Vt(t,0,1),i=Vt(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,s=2*i-a;this.r=eo(s,a,e+1/3),this.g=eo(s,a,e),this.b=eo(s,a,e-1/3)}return qt.colorSpaceToWorking(this,r),this}setStyle(e,t=Vi){function i(a){a!==void 0&&parseFloat(a)<1&&Pt("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,s=r[1],n=r[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(n))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(n))return i(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(n))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:Pt("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);Pt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Vi){let i=qh[e.toLowerCase()];return i===void 0?Pt("Color: Unknown color "+e):this.setHex(i,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=mr(e.r),this.g=mr(e.g),this.b=mr(e.b),this}copyLinearToSRGB(e){return this.r=ca(e.r),this.g=ca(e.g),this.b=ca(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Vi){return qt.workingToColorSpace(gi.copy(this),e),Math.round(Vt(gi.r*255,0,255))*65536+Math.round(Vt(gi.g*255,0,255))*256+Math.round(Vt(gi.b*255,0,255))}getHexString(e=Vi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=qt.workingColorSpace){qt.workingToColorSpace(gi.copy(this),t);let i=gi.r,r=gi.g,a=gi.b,s=Math.max(i,r,a),n=Math.min(i,r,a),o,l,h=(n+s)/2;if(n===s)o=0,l=0;else{let c=s-n;switch(l=h<=.5?c/(s+n):c/(2-s-n),s){case i:o=(r-a)/c+(r<a?6:0);break;case r:o=(a-i)/c+2;break;case a:o=(i-r)/c+4}o/=6}return e.h=o,e.s=l,e.l=h,e}getRGB(e,t=qt.workingColorSpace){return qt.workingToColorSpace(gi.copy(this),t),e.r=gi.r,e.g=gi.g,e.b=gi.b,e}getStyle(e=Vi){qt.workingToColorSpace(gi.copy(this),e);let t=gi.r,i=gi.g,r=gi.b;return e==="srgb"?`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,i){return this.getHSL(Mr),this.setHSL(Mr.h+e,Mr.s+t,Mr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Mr),e.getHSL(Ms);let i=qa(Mr.h,Ms.h,t),r=qa(Mr.s,Ms.s,t),a=qa(Mr.l,Ms.l,t);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*r,this.g=a[1]*t+a[4]*i+a[7]*r,this.b=a[2]*t+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},gi=new jt;jt.NAMES=qh;var Yh=class extends Wi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Tr,this.environmentIntensity=1,this.environmentRotation=new Tr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Gi=new P,lr=new P,to=new P,hr=new P,Kr=new P,$r=new P,zl=new P,io=new P,ro=new P,ao=new P,so=new Zt,no=new Zt,oo=new Zt,na=class oa{constructor(t=new P,i=new P,r=new P){this.a=t,this.b=i,this.c=r}static getNormal(t,i,r,a){a.subVectors(r,i),Gi.subVectors(t,i),a.cross(Gi);let s=a.lengthSq();return s>0?a.multiplyScalar(1/Math.sqrt(s)):a.set(0,0,0)}static getBarycoord(t,i,r,a,s){Gi.subVectors(a,i),lr.subVectors(r,i),to.subVectors(t,i);let n=Gi.dot(Gi),o=Gi.dot(lr),l=Gi.dot(to),h=lr.dot(lr),c=lr.dot(to),p=n*h-o*o;if(p===0)return s.set(0,0,0),null;let d=1/p,u=(h*l-o*c)*d,f=(n*c-o*l)*d;return s.set(1-u-f,f,u)}static containsPoint(t,i,r,a){return this.getBarycoord(t,i,r,a,hr)!==null&&hr.x>=0&&hr.y>=0&&hr.x+hr.y<=1}static getInterpolation(t,i,r,a,s,n,o,l){return this.getBarycoord(t,i,r,a,hr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,hr.x),l.addScaledVector(n,hr.y),l.addScaledVector(o,hr.z),l)}static getInterpolatedAttribute(t,i,r,a,s,n){return so.setScalar(0),no.setScalar(0),oo.setScalar(0),so.fromBufferAttribute(t,i),no.fromBufferAttribute(t,r),oo.fromBufferAttribute(t,a),n.setScalar(0),n.addScaledVector(so,s.x),n.addScaledVector(no,s.y),n.addScaledVector(oo,s.z),n}static isFrontFacing(t,i,r,a){return Gi.subVectors(r,i),lr.subVectors(t,i),Gi.cross(lr).dot(a)<0}set(t,i,r){return this.a.copy(t),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(t,i,r,a){return this.a.copy(t[i]),this.b.copy(t[r]),this.c.copy(t[a]),this}setFromAttributeAndIndices(t,i,r,a){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,r),this.c.fromBufferAttribute(t,a),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Gi.subVectors(this.c,this.b),lr.subVectors(this.a,this.b),Gi.cross(lr).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return oa.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return oa.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,r,a,s){return oa.getInterpolation(t,this.a,this.b,this.c,i,r,a,s)}containsPoint(t){return oa.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return oa.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){let r=this.a,a=this.b,s=this.c,n,o;Kr.subVectors(a,r),$r.subVectors(s,r),io.subVectors(t,r);let l=Kr.dot(io),h=$r.dot(io);if(l<=0&&h<=0)return i.copy(r);ro.subVectors(t,a);let c=Kr.dot(ro),p=$r.dot(ro);if(c>=0&&p<=c)return i.copy(a);let d=l*p-c*h;if(d<=0&&l>=0&&c<=0&&l-c>0)return n=l/(l-c),i.copy(r).addScaledVector(Kr,n);ao.subVectors(t,s);let u=Kr.dot(ao),f=$r.dot(ao);if(f>=0&&u<=f)return i.copy(s);let x=u*h-l*f;if(x<=0&&h>=0&&f<=0)return o=h/(h-f),i.copy(r).addScaledVector($r,o);let g=c*f-u*p;if(g<=0&&p-c>=0&&u-f>=0)return zl.subVectors(s,a),o=(p-c)/(p-c+(u-f)),i.copy(a).addScaledVector(zl,o);let m=1/(g+x+d);return n=x*m,o=d*m,i.copy(r).addScaledVector(Kr,n).addScaledVector($r,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ar=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Hi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Hi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Hi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let s=0,n=a.count;s<n;s++)e.isMesh===!0?e.getVertexPosition(s,Hi):Hi.fromBufferAttribute(a,s),Hi.applyMatrix4(e.matrixWorld),this.expandByPoint(Hi);else e.boundingBox===void 0?(i.boundingBox===null&&i.computeBoundingBox(),Ss.copy(i.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Ss.copy(e.boundingBox)),Ss.applyMatrix4(e.matrixWorld),this.union(Ss)}let r=e.children;for(let a=0,s=r.length;a<s;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Hi),Hi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Oa),bs.subVectors(this.max,Oa),Qr.subVectors(e.a,Oa),ea.subVectors(e.b,Oa),ta.subVectors(e.c,Oa),Sr.subVectors(ea,Qr),br.subVectors(ta,ea),Pr.subVectors(Qr,ta);let t=[0,-Sr.z,Sr.y,0,-br.z,br.y,0,-Pr.z,Pr.y,Sr.z,0,-Sr.x,br.z,0,-br.x,Pr.z,0,-Pr.x,-Sr.y,Sr.x,0,-br.y,br.x,0,-Pr.y,Pr.x,0];return!lo(t,Qr,ea,ta,bs)||(t=[1,0,0,0,1,0,0,0,1],!lo(t,Qr,ea,ta,bs))?!1:(ws.crossVectors(Sr,br),t=[ws.x,ws.y,ws.z],lo(t,Qr,ea,ta,bs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Hi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Hi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ur[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ur[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ur[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ur[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ur[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ur[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ur[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ur[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ur),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ur=[new P,new P,new P,new P,new P,new P,new P,new P],Hi=new P,Ss=new Ar,Qr=new P,ea=new P,ta=new P,Sr=new P,br=new P,Pr=new P,Oa=new P,bs=new P,ws=new P,Ir=new P;function lo(e,t,i,r,a){for(let s=0,n=e.length-3;s<=n;s+=3){Ir.fromArray(e,s);let o=a.x*Math.abs(Ir.x)+a.y*Math.abs(Ir.y)+a.z*Math.abs(Ir.z),l=t.dot(Ir),h=i.dot(Ir),c=r.dot(Ir);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}var R1=Wp();function Wp(){let e=new ArrayBuffer(4),t=new Float32Array(e),i=new Uint32Array(e),r=new Uint32Array(512),a=new Uint32Array(512);for(let l=0;l<256;++l){let h=l-127;h<-27?(r[l]=0,r[l|256]=32768,a[l]=24,a[l|256]=24):h<-14?(r[l]=1024>>-h-14,r[l|256]=1024>>-h-14|32768,a[l]=-h-1,a[l|256]=-h-1):h<=15?(r[l]=h+15<<10,r[l|256]=h+15<<10|32768,a[l]=13,a[l|256]=13):h<128?(r[l]=31744,r[l|256]=64512,a[l]=24,a[l|256]=24):(r[l]=31744,r[l|256]=64512,a[l]=13,a[l|256]=13)}let s=new Uint32Array(2048),n=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let h=l<<13,c=0;for(;!(h&8388608);)h<<=1,c-=8388608;h&=-8388609,c+=947912704,s[l]=h|c}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)n[l]=l<<23;n[31]=1199570944,n[32]=2147483648;for(let l=33;l<63;++l)n[l]=2147483648+(l-32<<23);n[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:i,baseTable:r,shiftTable:a,mantissaTable:s,exponentTable:n,offsetTable:o}}var ni=new P,Ts=new Ve,Xp=0,ei=class extends Or{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Xp++}),this.name="",this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=i,this.usage=Gh,this.updateRanges=[],this.gpuType=dn,this.version=0,this._normalizationScale=e===void 0?void 0:mn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ts.fromBufferAttribute(this,t),Ts.applyMatrix3(e),this.setXY(t,Ts.x,Ts.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)ni.fromBufferAttribute(this,t),ni.applyMatrix3(e),this.setXYZ(t,ni.x,ni.y,ni.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)ni.fromBufferAttribute(this,t),ni.applyMatrix4(e),this.setXYZ(t,ni.x,ni.y,ni.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)ni.fromBufferAttribute(this,t),ni.applyNormalMatrix(e),this.setXYZ(t,ni.x,ni.y,ni.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)ni.fromBufferAttribute(this,t),ni.transformDirection(e),this.setXYZ(t,ni.x,ni.y,ni.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t===void 0?Fo(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Bo(e,this.array):Math.round(e*t)}};var Zh=class extends ei{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Jh=class extends ei{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var It=class extends ei{constructor(e,t,i){super(new Float32Array(e),t,i)}},jp=new Ar,ka=new P,ho=new P,yi=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t===void 0?jp.setFromPoints(e).getCenter(i):i.copy(t);let r=0;for(let a=0,s=e.length;a<s;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ka.subVectors(e,this.center);let t=ka.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(ka,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ho.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ka.copy(e.center).add(ho)),this.expandByPoint(ka.copy(e.center).sub(ho))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},qp=0,Ni=new Bt,uo=new Wi,ia=new P,Ii=new Ar,za=new Ar,ci=new P,$t=class Kh extends Or{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qp++}),this.uuid=fr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return this.index=Array.isArray(t)?new(cp(t)?Jh:Zh)(t,1):t,this}setIndirect(t,i=0){return this.indirect=t,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,r=0){this.groups.push({start:t,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){let i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);let r=this.attributes.normal;if(r!==void 0){let s=new Ft().getNormalMatrix(t);r.applyNormalMatrix(s),r.needsUpdate=!0}let a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(t),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ni.makeRotationFromQuaternion(t),this.applyMatrix4(Ni),this}rotateX(t){return Ni.makeRotationX(t),this.applyMatrix4(Ni),this}rotateY(t){return Ni.makeRotationY(t),this.applyMatrix4(Ni),this}rotateZ(t){return Ni.makeRotationZ(t),this.applyMatrix4(Ni),this}translate(t,i,r){return Ni.makeTranslation(t,i,r),this.applyMatrix4(Ni),this}scale(t,i,r){return Ni.makeScale(t,i,r),this.applyMatrix4(Ni),this}lookAt(t){return uo.lookAt(t),uo.updateMatrix(),this.applyMatrix4(uo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ia).negate(),this.translate(ia.x,ia.y,ia.z),this}setFromPoints(t){let i=this.getAttribute("position");if(i===void 0){let r=[];for(let a=0,s=t.length;a<s;a++){let n=t[a];r.push(n.x,n.y,n.z||0)}this.setAttribute("position",new It(r,3))}else{let r=Math.min(t.length,i.count);for(let a=0;a<r;a++){let s=t[a];i.setXYZ(a,s.x,s.y,s.z||0)}t.length>i.count&&Pt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ar);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Dt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let r=0,a=i.length;r<a;r++){let s=i[r];Ii.setFromBufferAttribute(s),this.morphTargetsRelative?(ci.addVectors(this.boundingBox.min,Ii.min),this.boundingBox.expandByPoint(ci),ci.addVectors(this.boundingBox.max,Ii.max),this.boundingBox.expandByPoint(ci)):(this.boundingBox.expandByPoint(Ii.min),this.boundingBox.expandByPoint(Ii.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Dt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new yi);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Dt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let r=this.boundingSphere.center;if(Ii.setFromBufferAttribute(t),i)for(let s=0,n=i.length;s<n;s++){let o=i[s];za.setFromBufferAttribute(o),this.morphTargetsRelative?(ci.addVectors(Ii.min,za.min),Ii.expandByPoint(ci),ci.addVectors(Ii.max,za.max),Ii.expandByPoint(ci)):(Ii.expandByPoint(za.min),Ii.expandByPoint(za.max))}Ii.getCenter(r);let a=0;for(let s=0,n=t.count;s<n;s++)ci.fromBufferAttribute(t,s),a=Math.max(a,r.distanceToSquared(ci));if(i)for(let s=0,n=i.length;s<n;s++){let o=i[s],l=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)ci.fromBufferAttribute(o,h),l&&(ia.fromBufferAttribute(t,h),ci.add(ia)),a=Math.max(a,r.distanceToSquared(ci))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&Dt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){Dt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let r=i.position,a=i.normal,s=i.uv,n=this.getAttribute("tangent");(n===void 0||n.count!==r.count)&&(n=new ei(new Float32Array(4*r.count),4),this.setAttribute("tangent",n));let o=[],l=[],h=new Uint8Array(r.count);for(let C=0;C<r.count;C++)o[C]=new P,l[C]=new P;let c=new P,p=new P,d=new P,u=new Ve,f=new Ve,x=new Ve,g=new P,m=new P;function _(C,O,L){h[C]=h[O]=h[L]=1,c.fromBufferAttribute(r,C),p.fromBufferAttribute(r,O),d.fromBufferAttribute(r,L),u.fromBufferAttribute(s,C),f.fromBufferAttribute(s,O),x.fromBufferAttribute(s,L),p.sub(c),d.sub(c),f.sub(u),x.sub(u);let z=1/(f.x*x.y-x.x*f.y);isFinite(z)&&(g.copy(p).multiplyScalar(x.y).addScaledVector(d,-f.y).multiplyScalar(z),m.copy(d).multiplyScalar(f.x).addScaledVector(p,-x.x).multiplyScalar(z),o[C].add(g),o[O].add(g),o[L].add(g),l[C].add(m),l[O].add(m),l[L].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let C=0,O=w.length;C<O;++C){let L=w[C],z=L.start,ne=L.count;for(let B=z,Z=z+ne;B<Z;B+=3)_(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let M=new P,E=new P,A=new P,v=new P;function b(C){A.fromBufferAttribute(a,C),v.copy(A);let O=o[C];M.copy(O),M.sub(A.multiplyScalar(A.dot(O))).normalize(),E.crossVectors(v,O);let L=E.dot(l[C])<0?-1:1;n.setXYZW(C,M.x,M.y,M.z,L)}for(let C=0,O=r.count;C<O;++C)h[C]&&b(C);this._transformed=!0}computeVertexNormals(){let t=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0||r.count!==i.count)r=new ei(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let d=0,u=r.count;d<u;d++)r.setXYZ(d,0,0,0);let a=new P,s=new P,n=new P,o=new P,l=new P,h=new P,c=new P,p=new P;if(t)for(let d=0,u=t.count;d<u;d+=3){let f=t.getX(d+0),x=t.getX(d+1),g=t.getX(d+2);a.fromBufferAttribute(i,f),s.fromBufferAttribute(i,x),n.fromBufferAttribute(i,g),c.subVectors(n,s),p.subVectors(a,s),c.cross(p),o.fromBufferAttribute(r,f),l.fromBufferAttribute(r,x),h.fromBufferAttribute(r,g),o.add(c),l.add(c),h.add(c),r.setXYZ(f,o.x,o.y,o.z),r.setXYZ(x,l.x,l.y,l.z),r.setXYZ(g,h.x,h.y,h.z)}else for(let d=0,u=i.count;d<u;d+=3)a.fromBufferAttribute(i,d+0),s.fromBufferAttribute(i,d+1),n.fromBufferAttribute(i,d+2),c.subVectors(n,s),p.subVectors(a,s),c.cross(p),r.setXYZ(d+0,c.x,c.y,c.z),r.setXYZ(d+1,c.x,c.y,c.z),r.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let i=0,r=t.count;i<r;i++)ci.fromBufferAttribute(t,i),ci.normalize(),t.setXYZ(i,ci.x,ci.y,ci.z)}toNonIndexed(){function t(o,l){let h=o.array,c=o.itemSize,p=o.normalized,d=new h.constructor(l.length*c),u=0,f=0;for(let x=0,g=l.length;x<g;x++){u=o.isInterleavedBufferAttribute?l[x]*o.data.stride+o.offset:l[x]*c;for(let m=0;m<c;m++)d[f++]=h[u++]}return new ei(d,c,p)}if(this.index===null)return Pt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let i=new Kh,r=this.index.array,a=this.attributes;for(let o in a){let l=a[o],h=t(l,r);i.setAttribute(o,h)}let s=this.morphAttributes;for(let o in s){let l=[],h=s[o];for(let c=0,p=h.length;c<p;c++){let d=h[c],u=t(d,r);l.push(u)}i.morphAttributes[o]=l}i.morphTargetsRelative=this.morphTargetsRelative;let n=this.groups;for(let o=0,l=n.length;o<l;o++){let h=n[o];i.addGroup(h.start,h.count,h.materialIndex)}return i}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});let r=this.attributes;for(let l in r){let h=r[l];t.data.attributes[l]=h.toJSON(t.data)}let a={},s=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let p=0,d=h.length;p<d;p++){let u=h[p];c.push(u.toJSON(t.data))}c.length>0&&(a[l]=c,s=!0)}s&&(t.data.morphAttributes=a,t.data.morphTargetsRelative=this.morphTargetsRelative);let n=this.groups;n.length>0&&(t.data.groups=JSON.parse(JSON.stringify(n)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let i={};this.name=t.name;let r=t.index;r!==null&&this.setIndex(r.clone());let a=t.attributes;for(let h in a){let c=a[h];this.setAttribute(h,c.clone(i))}let s=t.morphAttributes;for(let h in s){let c=[],p=s[h];for(let d=0,u=p.length;d<u;d++)c.push(p[d].clone(i));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;let n=t.groups;for(let h=0,c=n.length;h<c;h++){let p=n[h];this.addGroup(p.start,p.count,p.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},$h=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=Gh,this.updateRanges=[],this.version=0,this.uuid=fr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,a=this.stride;r<a;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Gl(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Gl(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Gl(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=fr()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+":"+e.byteOffset+":"+e.byteLength}var _i=new P,is=class Qh{constructor(t,i,r,a=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=i,this.offset=r,this.normalized=a,this._normalizationScale=t===void 0?void 0:mn(t.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let i=0,r=this.data.count;i<r;i++)_i.fromBufferAttribute(this,i),_i.applyMatrix4(t),this.setXYZ(i,_i.x,_i.y,_i.z);return this}applyNormalMatrix(t){for(let i=0,r=this.count;i<r;i++)_i.fromBufferAttribute(this,i),_i.applyNormalMatrix(t),this.setXYZ(i,_i.x,_i.y,_i.z);return this}transformDirection(t){for(let i=0,r=this.count;i<r;i++)_i.fromBufferAttribute(this,i),_i.transformDirection(t),this.setXYZ(i,_i.x,_i.y,_i.z);return this}getComponent(t,i){let r=this.array[t*this.data.stride+this.offset+i];return this.normalized&&(r=this._denormalize(r)),r}setComponent(t,i,r){return this.normalized&&(r=this._normalize(r)),this.data.array[t*this.data.stride+this.offset+i]=r,this}setX(t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset]=i,this}setY(t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+1]=i,this}setZ(t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+2]=i,this}setW(t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+3]=i,this}getX(t){let i=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(i=this._denormalize(i)),i}getY(t){let i=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(i=this._denormalize(i)),i}getZ(t){let i=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(i=this._denormalize(i)),i}getW(t){let i=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(i=this._denormalize(i)),i}setXY(t,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(i=this._normalize(i),r=this._normalize(r)),this.data.array[t+0]=i,this.data.array[t+1]=r,this}setXYZ(t,i,r,a){return t=t*this.data.stride+this.offset,this.normalized&&(i=this._normalize(i),r=this._normalize(r),a=this._normalize(a)),this.data.array[t+0]=i,this.data.array[t+1]=r,this.data.array[t+2]=a,this}setXYZW(t,i,r,a,s){return t=t*this.data.stride+this.offset,this.normalized&&(i=this._normalize(i),r=this._normalize(r),a=this._normalize(a),s=this._normalize(s)),this.data.array[t+0]=i,this.data.array[t+1]=r,this.data.array[t+2]=a,this.data.array[t+3]=s,this}clone(t){if(t===void 0){on("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let i=[];for(let r=0;r<this.count;r++){let a=r*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)i.push(this.data.array[a+s])}return new ei(new this.array.constructor(i),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Qh(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){on("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let i=[];for(let r=0;r<this.count;r++){let a=r*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)i.push(this.data.array[a+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:i,normalized:this.normalized}}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let i=this._normalizationScale;return i===void 0?Fo(t,this.data.array):Math.max(t/i,-1)}_normalize(t){let i=this._normalizationScale;return i===void 0?Bo(t,this.data.array):Math.round(t*i)}},co=new P,Yp=new P,Zp=new Ft,Qi=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=co.subVectors(i,t).cross(Yp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(co),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/a;return i===!0&&(s<0||s>1)?null:t.copy(e.start).addScaledVector(r,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Zp.getNormalMatrix(e),r=this.coplanarPoint(co).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Jp=0,va=class extends Or{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jp++}),this.uuid=fr(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new jt(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qn,this.stencilZFail=qn,this.stencilZPass=qn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Pt(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Pt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(a){let s=[];for(let n in a){let o=a[n];delete o.metadata,s.push(o)}return s}if(t){let a=r(e.textures),s=r(e.images);a.length>0&&(i.textures=a),s.length>0&&(i.images=s)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new jt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Qi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors=="number"?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ve().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ve().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=Array(r);for(let a=0;a!==r;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var P1=new P,I1=new P,L1=new P,D1=new Ve,N1=new Ve,U1=new Bt,F1=new P,B1=new P,O1=new P,k1=new Ve,z1=new Ve,G1=new Ve;var H1=new P,V1=new P;var cr=new P,po=new P,As=new P,Es=new P,rs=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,cr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=cr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(cr.copy(this.origin).addScaledVector(this.direction,t),cr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){po.copy(e).add(t).multiplyScalar(.5),As.copy(t).sub(e).normalize(),Es.copy(this.origin).sub(po);let a=e.distanceTo(t)*.5,s=-this.direction.dot(As),n=Es.dot(this.direction),o=-Es.dot(As),l=Es.lengthSq(),h=Math.abs(1-s*s),c,p,d,u;if(h>0)if(c=s*o-n,p=s*n-o,u=a*h,c>=0)if(p>=-u)if(p<=u){let f=1/h;c*=f,p*=f,d=c*(c+s*p+2*n)+p*(s*c+p+2*o)+l}else p=a,c=Math.max(0,-(s*p+n)),d=-c*c+p*(p+2*o)+l;else p=-a,c=Math.max(0,-(s*p+n)),d=-c*c+p*(p+2*o)+l;else p<=-u?(c=Math.max(0,-(-s*a+n)),p=c>0?-a:Math.min(Math.max(-a,-o),a),d=-c*c+p*(p+2*o)+l):p<=u?(c=0,p=Math.min(Math.max(-a,-o),a),d=p*(p+2*o)+l):(c=Math.max(0,-(s*a+n)),p=c>0?a:Math.min(Math.max(-a,-o),a),d=-c*c+p*(p+2*o)+l);else p=s>0?-a:a,c=Math.max(0,-(s*p+n)),d=-c*c+p*(p+2*o)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,c),r&&r.copy(po).addScaledVector(As,p),d}intersectSphere(e,t){if(e.radius<0)return null;cr.subVectors(e.center,this.origin);let i=cr.dot(this.direction),r=cr.dot(cr)-i*i,a=e.radius*e.radius;if(r>a)return null;let s=Math.sqrt(a-r),n=i-s,o=i+s;return o<0?null:n<0?this.at(o,t):this.at(n,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,a,s,n,o,l=1/this.direction.x,h=1/this.direction.y,c=1/this.direction.z,p=this.origin;return l>=0?(i=(e.min.x-p.x)*l,r=(e.max.x-p.x)*l):(i=(e.max.x-p.x)*l,r=(e.min.x-p.x)*l),h>=0?(a=(e.min.y-p.y)*h,s=(e.max.y-p.y)*h):(a=(e.max.y-p.y)*h,s=(e.min.y-p.y)*h),i>s||a>r||((a>i||isNaN(i))&&(i=a),(s<r||isNaN(r))&&(r=s),c>=0?(n=(e.min.z-p.z)*c,o=(e.max.z-p.z)*c):(n=(e.max.z-p.z)*c,o=(e.min.z-p.z)*c),i>o||n>r)||((n>i||i!==i)&&(i=n),(o<r||r!==r)&&(r=o),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,cr)!==null}intersectTriangle(e,t,i,r,a){let s=this.origin,n=this.direction,o=n.x,l=n.y,h=n.z,c=e.x-s.x,p=e.y-s.y,d=e.z-s.z,u=t.x-s.x,f=t.y-s.y,x=t.z-s.z,g=i.x-s.x,m=i.y-s.y,_=i.z-s.z,w=Math.abs(o),M=Math.abs(l),E=Math.abs(h),A,v,b,C,O,L,z,ne,B,Z,ae,$;if(w>=M&&w>=E?(b=o,L=c,B=u,$=g,o>=0?(A=l,v=h,C=p,O=d,z=f,ne=x,Z=m,ae=_):(A=h,v=l,C=d,O=p,z=x,ne=f,Z=_,ae=m)):M>=E?(b=l,L=p,B=f,$=m,l>=0?(A=h,v=o,C=d,O=c,z=x,ne=u,Z=_,ae=g):(A=o,v=h,C=c,O=d,z=u,ne=x,Z=g,ae=_)):(b=h,L=d,B=x,$=_,h>=0?(A=o,v=l,C=c,O=p,z=u,ne=f,Z=g,ae=m):(A=l,v=o,C=p,O=c,z=f,ne=u,Z=m,ae=g)),b===0)return null;let xe=A/b,te=v/b,de=1/b,fe=C-xe*L,ot=O-te*L,pe=z-xe*B,Ce=ne-te*B,Xe=Z-xe*$,nt=ae-te*$,Ke=Xe*Ce-nt*pe,De=fe*nt-ot*Xe,_t=pe*ot-Ce*fe;if(r){if(Ke<0||De<0||_t<0)return null}else if((Ke<0||De<0||_t<0)&&(Ke>0||De>0||_t>0))return null;let yt=Ke+De+_t;if(yt===0)return null;let tt=de*(Ke*L+De*B+_t*$);return(yt>0?tt<0:tt>0)?null:this.at(tt/yt,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Kp=class extends va{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Hl=new Bt,Lr=new rs,Cs=new yi,Vl=new P,Rs=new P,Ps=new P,Is=new P,mo=new P,Ls=new P,Wl=new P,Ds=new P,vi=class extends Wi{constructor(e=new $t,t=new Kp){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let s=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,a=i.morphAttributes.position,s=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let n=this.morphTargetInfluences;if(a&&n){Ls.set(0,0,0);for(let o=0,l=a.length;o<l;o++){let h=n[o],c=a[o];h!==0&&(mo.fromBufferAttribute(c,e),s?Ls.addScaledVector(mo,h):Ls.addScaledVector(mo.sub(t),h))}t.add(Ls)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Cs.copy(i.boundingSphere),Cs.applyMatrix4(a),Lr.copy(e.ray).recast(e.near),!(Cs.containsPoint(Lr.origin)===!1&&(Lr.intersectSphere(Cs,Vl)===null||Lr.origin.distanceToSquared(Vl)>(e.far-e.near)**2))&&(Hl.copy(a).invert(),Lr.copy(e.ray).applyMatrix4(Hl),(i.boundingBox===null||Lr.intersectsBox(i.boundingBox)!==!1)&&this._computeIntersections(e,t,Lr)))}_computeIntersections(e,t,i){let r,a=this.geometry,s=this.material,n=a.index,o=a.attributes.position,l=a.attributes.uv,h=a.attributes.uv1,c=a.attributes.normal,p=a.groups,d=a.drawRange;if(n!==null)if(Array.isArray(s))for(let u=0,f=p.length;u<f;u++){let x=p[u],g=s[x.materialIndex],m=Math.max(x.start,d.start),_=Math.min(n.count,Math.min(x.start+x.count,d.start+d.count));for(let w=m,M=_;w<M;w+=3){let E=n.getX(w),A=n.getX(w+1),v=n.getX(w+2);r=Ns(this,g,e,i,l,h,c,E,A,v),r&&(r.faceIndex=Math.floor(w/3),r.face.materialIndex=x.materialIndex,t.push(r))}}else{let u=Math.max(0,d.start),f=Math.min(n.count,d.start+d.count);for(let x=u,g=f;x<g;x+=3){let m=n.getX(x),_=n.getX(x+1),w=n.getX(x+2);r=Ns(this,s,e,i,l,h,c,m,_,w),r&&(r.faceIndex=Math.floor(x/3),t.push(r))}}else if(o!==void 0)if(Array.isArray(s))for(let u=0,f=p.length;u<f;u++){let x=p[u],g=s[x.materialIndex],m=Math.max(x.start,d.start),_=Math.min(o.count,Math.min(x.start+x.count,d.start+d.count));for(let w=m,M=_;w<M;w+=3){let E=w,A=w+1,v=w+2;r=Ns(this,g,e,i,l,h,c,E,A,v),r&&(r.faceIndex=Math.floor(w/3),r.face.materialIndex=x.materialIndex,t.push(r))}}else{let u=Math.max(0,d.start),f=Math.min(o.count,d.start+d.count);for(let x=u,g=f;x<g;x+=3){let m=x,_=x+1,w=x+2;r=Ns(this,s,e,i,l,h,c,m,_,w),r&&(r.faceIndex=Math.floor(x/3),t.push(r))}}}};function $p(e,t,i,r,a,s,n,o){let l;if(l=t.side===1?r.intersectTriangle(n,s,a,!0,o):r.intersectTriangle(a,s,n,t.side===0,o),l===null)return null;Ds.copy(o),Ds.applyMatrix4(e.matrixWorld);let h=i.ray.origin.distanceTo(Ds);return h<i.near||h>i.far?null:{distance:h,point:Ds.clone(),object:e}}function Ns(e,t,i,r,a,s,n,o,l,h){e.getVertexPosition(o,Rs),e.getVertexPosition(l,Ps),e.getVertexPosition(h,Is);let c=$p(e,t,i,r,Rs,Ps,Is,Wl);if(c){let p=new P;na.getBarycoord(Wl,Rs,Ps,Is,p),a&&(c.uv=na.getInterpolatedAttribute(a,o,l,h,p,new Ve)),s&&(c.uv1=na.getInterpolatedAttribute(s,o,l,h,p,new Ve)),n&&(c.normal=na.getInterpolatedAttribute(n,o,l,h,p,new P),c.normal.dot(r.direction)>0&&c.normal.multiplyScalar(-1));let d={a:o,b:l,c:h,normal:new P,materialIndex:0};na.getNormal(Rs,Ps,Is,d.normal),c.face=d,c.barycoord=p}return c}var W1=new Zt,X1=new Zt,j1=new Zt,q1=new Zt,Y1=new Bt,Z1=new P,J1=new yi,K1=new Bt,$1=new rs;var Qp=class extends Fi{constructor(e=null,t=1,i=1,r,a,s,n,o,l=Si,h=Si,c,p){super(null,s,n,o,l,h,r,a,c,p),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Q1=new Bt,ey=new Bt;var ty=new Bt,iy=new Bt;var ry=new Ar,ay=new Bt,sy=new vi,ny=new yi;var Dr=new yi,em=new Ve(.5,.5),Us=new P,$a=class{constructor(e=new Qi,t=new Qi,i=new Qi,r=new Qi,a=new Qi,s=new Qi){this.planes=[e,t,i,r,a,s]}set(e,t,i,r,a,s){let n=this.planes;return n[0].copy(e),n[1].copy(t),n[2].copy(i),n[3].copy(r),n[4].copy(a),n[5].copy(s),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Fr,i=!1){let r=this.planes,a=e.elements,s=a[0],n=a[1],o=a[2],l=a[3],h=a[4],c=a[5],p=a[6],d=a[7],u=a[8],f=a[9],x=a[10],g=a[11],m=a[12],_=a[13],w=a[14],M=a[15];if(r[0].setComponents(l-s,d-h,g-u,M-m).normalize(),r[1].setComponents(l+s,d+h,g+u,M+m).normalize(),r[2].setComponents(l+n,d+c,g+f,M+_).normalize(),r[3].setComponents(l-n,d-c,g-f,M-_).normalize(),i)r[4].setComponents(o,p,x,w).normalize(),r[5].setComponents(l-o,d-p,g-x,M-w).normalize();else if(r[4].setComponents(l-o,d-p,g-x,M-w).normalize(),t===2e3)r[5].setComponents(l+o,d+p,g+x,M+w).normalize();else if(t===2001)r[5].setComponents(o,p,x,w).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Dr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Dr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Dr)}intersectsSprite(e){return Dr.center.set(0,0,0),Dr.radius=.7071067811865476+em.distanceTo(e.center),Dr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Dr)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Us.x=r.normal.x>0?e.max.x:e.min.x,Us.y=r.normal.y>0?e.max.y:e.min.y,Us.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Us)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Xl=new Bt,eu=class tu{constructor(){this.coordinateSystem=Fr,this._frustums=[],this._count=0}setFromArrayCamera(t){let i=t.cameras,r=this._frustums;for(let a=0;a<i.length;a++){let s=i[a];Xl.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),r[a]===void 0&&(r[a]=new $a),r[a].setFromProjectionMatrix(Xl,s.coordinateSystem,s.reversedDepth)}return this._count=i.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsObject(t))return!0;return!1}intersectsSprite(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsSphere(t))return!0;return!1}intersectsBox(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsBox(t))return!0;return!1}containsPoint(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let i=this._frustums,r=t._frustums;for(let a=0;a<t._count;a++)i[a]===void 0&&(i[a]=new $a),i[a].copy(r[a]);return this._count=t._count,this}clone(){return new tu().copy(this)}};var tm=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,i,r){let a=this.pool,s=this.list;this.index>=a.length&&a.push({start:-1,count:-1,z:-1,index:-1});let n=a[this.index];s.push(n),this.index++,n.start=e,n.count=t,n.z=i,n.index=r}reset(){this.list.length=0,this.index=0}},oy=new Bt,ly=new jt(1,1,1),hy=new $a,uy=new eu,cy=new Ar,dy=new yi,py=new P,my=new P,fy=new P,gy=new P,vy=new tm,yy=new vi;var zo=class extends va{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new jt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ln=new P,hn=new P,jl=new Bt,Ga=new rs,Fs=new yi,fo=new P,ql=new P,iu=class extends Wi{constructor(e=new $t,t=new zo){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,a=t.count;r<a;r++)ln.fromBufferAttribute(t,r-1),hn.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=ln.distanceTo(hn);e.setAttribute("lineDistance",new It(i,1))}else Pt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.matrixWorld,a=e.params.Line.threshold,s=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Fs.copy(i.boundingSphere),Fs.applyMatrix4(r),Fs.radius+=a,e.ray.intersectsSphere(Fs)===!1)return;jl.copy(r).invert(),Ga.copy(e.ray).applyMatrix4(jl);let n=a/((this.scale.x+this.scale.y+this.scale.z)/3),o=n*n,l=this.isLineSegments?2:1,h=i.index,c=i.attributes.position;if(h!==null){let p=Math.max(0,s.start),d=Math.min(h.count,s.start+s.count);for(let u=p,f=d-1;u<f;u+=l){let x=h.getX(u),g=h.getX(u+1),m=Bs(this,e,Ga,o,x,g,u);m&&t.push(m)}if(this.isLineLoop){let u=h.getX(d-1),f=h.getX(p),x=Bs(this,e,Ga,o,u,f,d-1);x&&t.push(x)}}else{let p=Math.max(0,s.start),d=Math.min(c.count,s.start+s.count);for(let u=p,f=d-1;u<f;u+=l){let x=Bs(this,e,Ga,o,u,u+1,u);x&&t.push(x)}if(this.isLineLoop){let u=Bs(this,e,Ga,o,d-1,p,d-1);u&&t.push(u)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let s=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}};function Bs(e,t,i,r,a,s,n){let o=e.geometry.attributes.position;if(ln.fromBufferAttribute(o,a),hn.fromBufferAttribute(o,s),i.distanceSqToSegment(ln,hn,fo,ql)>r)return;fo.applyMatrix4(e.matrixWorld);let l=t.ray.origin.distanceTo(fo);if(!(l<t.near||l>t.far))return{distance:l,point:ql.clone().applyMatrix4(e.matrixWorld),index:n,face:null,faceIndex:null,barycoord:null,object:e}}var xy=new P,_y=new P;var im=class extends va{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new jt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Yl=new Bt,Ao=new rs,Os=new yi,ks=new P,kr=class extends Wi{constructor(e=new $t,t=new im){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.matrixWorld,a=e.params.Points.threshold,s=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Os.copy(i.boundingSphere),Os.applyMatrix4(r),Os.radius+=a,e.ray.intersectsSphere(Os)===!1)return;Yl.copy(r).invert(),Ao.copy(e.ray).applyMatrix4(Yl);let n=a/((this.scale.x+this.scale.y+this.scale.z)/3),o=n*n,l=i.index,h=i.attributes.position;if(l!==null){let c=Math.max(0,s.start),p=Math.min(l.count,s.start+s.count);for(let d=c,u=p;d<u;d++){let f=l.getX(d);ks.fromBufferAttribute(h,f),Zl(ks,f,o,r,e,t,this)}}else{let c=Math.max(0,s.start),p=Math.min(h.count,s.start+s.count);for(let d=c,u=p;d<u;d++)ks.fromBufferAttribute(h,d),Zl(ks,d,o,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let s=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}};function Zl(e,t,i,r,a,s,n){let o=Ao.distanceSqToPoint(e);if(o<i){let l=new P;Ao.closestPointToPoint(e,l),l.applyMatrix4(r);let h=a.ray.origin.distanceTo(l);if(h<a.near||h>a.far)return;s.push({distance:h,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:n})}}var ru=class extends Fi{constructor(e=[],t=301,i,r,a,s,n,o,l,h){super(e,t,i,r,a,s,n,o,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},au=class extends Fi{constructor(e,t,i,r,a,s,n,o,l){super(e,t,i,r,a,s,n,o,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ma=class extends Fi{constructor(e,t,i=Ur,r,a,s,n=Si,o=Si,l,h=Ja,c=1){if(h!==1026&&h!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super({width:e,height:t,depth:c},r,a,s,n,o,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Oo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},su=class extends ma{constructor(e,t=Ur,i=301,r,a,s=Si,n=Si,o,l=Ja){let h={width:e,height:e,depth:1},c=[h,h,h,h,h,h];super(e,e,t,i,r,a,s,n,o,l),this.image=c,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},nu=class extends Fi{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},fn=class ou extends $t{constructor(t=1,i=1,r=1,a=1,s=1,n=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:r,widthSegments:a,heightSegments:s,depthSegments:n};let o=this;a=Math.floor(a),s=Math.floor(s),n=Math.floor(n);let l=[],h=[],c=[],p=[],d=0,u=0;f("z","y","x",-1,-1,r,i,t,n,s,0),f("z","y","x",1,-1,r,i,-t,n,s,1),f("x","z","y",1,1,t,r,i,a,n,2),f("x","z","y",1,-1,t,r,-i,a,n,3),f("x","y","z",1,-1,t,i,r,a,s,4),f("x","y","z",-1,-1,t,i,-r,a,s,5),this.setIndex(l),this.setAttribute("position",new It(h,3)),this.setAttribute("normal",new It(c,3)),this.setAttribute("uv",new It(p,2));function f(x,g,m,_,w,M,E,A,v,b,C){let O=M/v,L=E/b,z=M/2,ne=E/2,B=A/2,Z=v+1,ae=b+1,$=0,xe=0,te=new P;for(let de=0;de<ae;de++){let fe=de*L-ne;for(let ot=0;ot<Z;ot++)te[x]=(ot*O-z)*_,te[g]=fe*w,te[m]=B,h.push(te.x,te.y,te.z),te[x]=0,te[g]=0,te[m]=A>0?1:-1,c.push(te.x,te.y,te.z),p.push(ot/v),p.push(1-de/b),$+=1}for(let de=0;de<b;de++)for(let fe=0;fe<v;fe++){let ot=d+fe+Z*de,pe=d+fe+Z*(de+1),Ce=d+(fe+1)+Z*(de+1),Xe=d+(fe+1)+Z*de;l.push(ot,pe,Xe),l.push(pe,Ce,Xe),xe+=6}o.addGroup(u,xe,C),u+=xe,d+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ou(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},rm=class lu extends $t{constructor(t=1,i=1,r=4,a=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:i,capSegments:r,radialSegments:a,heightSegments:s},i=Math.max(0,i),r=Math.max(1,Math.floor(r)),a=Math.max(3,Math.floor(a)),s=Math.max(1,Math.floor(s));let n=[],o=[],l=[],h=[],c=i/2,p=Math.PI/2*t,d=i,u=2*p+d,f=r*2+s,x=a+1,g=new P,m=new P;for(let _=0;_<=f;_++){let w=0,M=0,E=0,A=0;if(_<=r){let C=_/r,O=C*Math.PI/2;M=-c-t*Math.cos(O),E=t*Math.sin(O),A=-t*Math.cos(O),w=C*p}else if(_<=r+s){let C=(_-r)/s;M=-c+C*i,E=t,A=0,w=p+C*d}else{let C=(_-r-s)/r,O=C*Math.PI/2;M=c+t*Math.sin(O),E=t*Math.cos(O),A=t*Math.sin(O),w=p+d+C*p}let v=Math.max(0,Math.min(1,w/u)),b=0;_===0?b=.5/a:_===f&&(b=-.5/a);for(let C=0;C<=a;C++){let O=C/a,L=O*Math.PI*2,z=Math.sin(L),ne=Math.cos(L);m.x=-E*ne,m.y=M,m.z=E*z,o.push(m.x,m.y,m.z),g.set(-E*ne,A,E*z),g.normalize(),l.push(g.x,g.y,g.z),h.push(O+b,v)}if(_>0){let C=(_-1)*x;for(let O=0;O<a;O++){let L=C+O,z=C+O+1,ne=_*x+O,B=_*x+O+1;n.push(L,z,ne),n.push(z,B,ne)}}}this.setIndex(n),this.setAttribute("position",new It(o,3)),this.setAttribute("normal",new It(l,3)),this.setAttribute("uv",new It(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new lu(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Go=class hu extends $t{constructor(t=1,i=32,r=0,a=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:i,thetaStart:r,thetaLength:a},i=Math.max(3,i);let s=[],n=[],o=[],l=[],h=new P,c=new Ve;n.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let p=0,d=3;p<=i;p++,d+=3){let u=r+p/i*a;h.x=t*Math.cos(u),h.y=t*Math.sin(u),n.push(h.x,h.y,h.z),o.push(0,0,1),c.x=(n[d]/t+1)/2,c.y=(n[d+1]/t+1)/2,l.push(c.x,c.y)}for(let p=1;p<=i;p++)s.push(p,p+1,0);this.setIndex(s),this.setAttribute("position",new It(n,3)),this.setAttribute("normal",new It(o,3)),this.setAttribute("uv",new It(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hu(t.radius,t.segments,t.thetaStart,t.thetaLength)}},uu=class cu extends $t{constructor(t=1,i=1,r=1,a=32,s=1,n=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:i,height:r,radialSegments:a,heightSegments:s,openEnded:n,thetaStart:o,thetaLength:l};let h=this;a=Math.floor(a),s=Math.floor(s);let c=[],p=[],d=[],u=[],f=0,x=[],g=r/2,m=0;_(),n===!1&&(t>0&&w(!0),i>0&&w(!1)),this.setIndex(c),this.setAttribute("position",new It(p,3)),this.setAttribute("normal",new It(d,3)),this.setAttribute("uv",new It(u,2));function _(){let M=new P,E=new P,A=0,v=(i-t)/r;for(let b=0;b<=s;b++){let C=[],O=b/s,L=O*(i-t)+t;for(let z=0;z<=a;z++){let ne=z/a,B=ne*l+o,Z=Math.sin(B),ae=Math.cos(B);E.x=L*Z,E.y=-O*r+g,E.z=L*ae,p.push(E.x,E.y,E.z),M.set(Z,v,ae).normalize(),d.push(M.x,M.y,M.z),u.push(ne,1-O),C.push(f++)}x.push(C)}for(let b=0;b<a;b++)for(let C=0;C<s;C++){let O=x[C][b],L=x[C+1][b],z=x[C+1][b+1],ne=x[C][b+1];(t>0||C!==0)&&(c.push(O,L,ne),A+=3),(i>0||C!==s-1)&&(c.push(L,z,ne),A+=3)}h.addGroup(m,A,0),m+=A}function w(M){let E=f,A=new Ve,v=new P,b=0,C=M===!0?t:i,O=M===!0?1:-1;for(let z=1;z<=a;z++)p.push(0,g*O,0),d.push(0,O,0),u.push(.5,.5),f++;let L=f;for(let z=0;z<=a;z++){let ne=z/a*l+o,B=Math.cos(ne),Z=Math.sin(ne);v.x=C*Z,v.y=g*O,v.z=C*B,p.push(v.x,v.y,v.z),d.push(0,O,0),A.x=B*.5+.5,A.y=Z*.5*O+.5,u.push(A.x,A.y),f++}for(let z=0;z<a;z++){let ne=E+z,B=L+z;M===!0?c.push(B,B+1,ne):c.push(B+1,B,ne),b+=3}h.addGroup(m,b,M===!0?1:2),m+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new cu(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},am=class du extends uu{constructor(t=1,i=1,r=32,a=1,s=!1,n=0,o=Math.PI*2){super(0,t,i,r,a,s,n,o),this.type="ConeGeometry",this.parameters={radius:t,height:i,radialSegments:r,heightSegments:a,openEnded:s,thetaStart:n,thetaLength:o}}static fromJSON(t){return new du(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},as=class pu extends $t{constructor(t=[],i=[],r=1,a=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:i,radius:r,detail:a};let s=[],n=[];o(a),h(r),c(),this.setAttribute("position",new It(s,3)),this.setAttribute("normal",new It(s.slice(),3)),this.setAttribute("uv",new It(n,2)),a===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let w=new P,M=new P,E=new P;for(let A=0;A<i.length;A+=3)u(i[A+0],w),u(i[A+1],M),u(i[A+2],E),l(w,M,E,_)}function l(_,w,M,E){let A=E+1,v=[];for(let b=0;b<=A;b++){v[b]=[];let C=_.clone().lerp(M,b/A),O=w.clone().lerp(M,b/A),L=A-b;for(let z=0;z<=L;z++)z===0&&b===A?v[b][z]=C:v[b][z]=C.clone().lerp(O,z/L)}for(let b=0;b<A;b++)for(let C=0;C<2*(A-b)-1;C++){let O=Math.floor(C/2);C%2==0?(d(v[b][O+1]),d(v[b+1][O]),d(v[b][O])):(d(v[b][O+1]),d(v[b+1][O+1]),d(v[b+1][O]))}}function h(_){let w=new P;for(let M=0;M<s.length;M+=3)w.x=s[M+0],w.y=s[M+1],w.z=s[M+2],w.normalize().multiplyScalar(_),s[M+0]=w.x,s[M+1]=w.y,s[M+2]=w.z}function c(){let _=new P;for(let w=0;w<s.length;w+=3){_.x=s[w+0],_.y=s[w+1],_.z=s[w+2];let M=g(_)/2/Math.PI+.5,E=m(_)/Math.PI+.5;n.push(M,1-E)}f(),p()}function p(){for(let _=0;_<n.length;_+=6){let w=n[_+0],M=n[_+2],E=n[_+4];Math.max(w,M,E)>.9&&Math.min(w,M,E)<.1&&(w<.2&&(n[_+0]+=1),M<.2&&(n[_+2]+=1),E<.2&&(n[_+4]+=1))}}function d(_){s.push(_.x,_.y,_.z)}function u(_,w){let M=_*3;w.x=t[M+0],w.y=t[M+1],w.z=t[M+2]}function f(){let _=new P,w=new P,M=new P,E=new P,A=new Ve,v=new Ve,b=new Ve;for(let C=0,O=0;C<s.length;C+=9,O+=6){_.set(s[C+0],s[C+1],s[C+2]),w.set(s[C+3],s[C+4],s[C+5]),M.set(s[C+6],s[C+7],s[C+8]),A.set(n[O+0],n[O+1]),v.set(n[O+2],n[O+3]),b.set(n[O+4],n[O+5]),E.copy(_).add(w).add(M).divideScalar(3);let L=g(E);x(A,O+0,_,L),x(v,O+2,w,L),x(b,O+4,M,L)}}function x(_,w,M,E){E<0&&_.x===1&&(n[w]=_.x-1),M.x===0&&M.z===0&&(n[w]=E/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pu(t.vertices,t.indices,t.radius,t.detail)}},sm=class mu extends as{constructor(t=1,i=0){let r=(1+Math.sqrt(5))/2,a=1/r,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-a,-r,0,-a,r,0,a,-r,0,a,r,-a,-r,0,-a,r,0,a,-r,0,a,r,0,-r,0,-a,r,0,-a,-r,0,a,r,0,a];super(s,[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],t,i),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new mu(t.radius,t.detail)}},zs=new P,Gs=new P,go=new P,Hs=new na,nm=class extends $t{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=1e4,r=Math.cos(ua*t),a=e.getIndex(),s=e.getAttribute("position"),n=a?a.count:s.count,o=[0,0,0],l=["a","b","c"],h=[,,,],c=new Map,p=[];for(let d=0;d<n;d+=3){a?(o[0]=a.getX(d),o[1]=a.getX(d+1),o[2]=a.getX(d+2)):(o[0]=d,o[1]=d+1,o[2]=d+2);let{a:u,b:f,c:x}=Hs;if(u.fromBufferAttribute(s,o[0]),f.fromBufferAttribute(s,o[1]),x.fromBufferAttribute(s,o[2]),Hs.getNormal(go),h[0]=`${Math.round(u.x*i)},${Math.round(u.y*i)},${Math.round(u.z*i)}`,h[1]=`${Math.round(f.x*i)},${Math.round(f.y*i)},${Math.round(f.z*i)}`,h[2]=`${Math.round(x.x*i)},${Math.round(x.y*i)},${Math.round(x.z*i)}`,h[0]!==h[1]&&h[1]!==h[2]&&h[2]!==h[0])for(let g=0;g<3;g++){let m=(g+1)%3,_=h[g],w=h[m],M=Hs[l[g]],E=Hs[l[m]],A=`${_}_${w}`,v=`${w}_${_}`,b=c.get(v);b?(go.dot(b.normal)<=r&&(p.push(M.x,M.y,M.z),p.push(E.x,E.y,E.z)),c.set(v,null)):c.has(A)||c.set(A,{index0:o[g],index1:o[m],normal:go.clone()})}}for(let d of c.values())if(d){let{index0:u,index1:f}=d;zs.fromBufferAttribute(s,u),Gs.fromBufferAttribute(s,f),p.push(zs.x,zs.y,zs.z),p.push(Gs.x,Gs.y,Gs.z)}this.setAttribute("position",new It(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},rr=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Pt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),a=0;t.push(0);for(let s=1;s<=e;s++)i=this.getPoint(s/e),a+=i.distanceTo(r),t.push(a),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,a=i.length,s;s=t||e*i[a-1];let n=0,o=a-1,l;for(;n<=o;)if(r=Math.floor(n+(o-n)/2),l=i[r]-s,l<0)n=r+1;else if(l>0)o=r-1;else{o=r;break}if(r=o,i[r]===s)return r/(a-1);let h=i[r],c=i[r+1]-h,p=(s-h)/c;return(r+p)/(a-1)}getTangent(e,t){let i=1e-4,r=e-i,a=e+i;r<0&&(r=0),a>1&&(a=1);let s=this.getPoint(r),n=this.getPoint(a),o=t||(s.isVector2?new Ve:new P);return o.copy(n).sub(s).normalize(),o}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new P,r=[],a=[],s=[],n=new P,o=new Bt;for(let d=0;d<=e;d++){let u=d/e;r[d]=this.getTangentAt(u,new P)}a[0]=new P,s[0]=new P;let l=Number.MAX_VALUE,h=Math.abs(r[0].x),c=Math.abs(r[0].y),p=Math.abs(r[0].z);h<=l&&(l=h,i.set(1,0,0)),c<=l&&(l=c,i.set(0,1,0)),p<=l&&i.set(0,0,1),n.crossVectors(r[0],i).normalize(),a[0].crossVectors(r[0],n),s[0].crossVectors(r[0],a[0]);for(let d=1;d<=e;d++){if(a[d]=a[d-1].clone(),s[d]=s[d-1].clone(),n.crossVectors(r[d-1],r[d]),n.length()>2**-52){n.normalize();let u=Math.acos(Vt(r[d-1].dot(r[d]),-1,1));a[d].applyMatrix4(o.makeRotationAxis(n,u))}s[d].crossVectors(r[d],a[d])}if(t===!0){let d=Math.acos(Vt(a[0].dot(a[e]),-1,1));d/=e,r[0].dot(n.crossVectors(a[0],a[e]))>0&&(d=-d);for(let u=1;u<=e;u++)a[u].applyMatrix4(o.makeRotationAxis(r[u],d*u)),s[u].crossVectors(r[u],a[u])}return{tangents:r,normals:a,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Ho=class extends rr{constructor(e=0,t=0,i=1,r=1,a=0,s=Math.PI*2,n=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=s,this.aClockwise=n,this.aRotation=o}getPoint(e,t=new Ve){let i=t,r=Math.PI*2,a=this.aEndAngle-this.aStartAngle,s=Math.abs(a)<2**-52;for(;a<0;)a+=r;for(;a>r;)a-=r;a<2**-52&&(a=s?0:r),this.aClockwise===!0&&!s&&(a===r?a=-r:a-=r);let n=this.aStartAngle+e*a,o=this.aX+this.xRadius*Math.cos(n),l=this.aY+this.yRadius*Math.sin(n);if(this.aRotation!==0){let h=Math.cos(this.aRotation),c=Math.sin(this.aRotation),p=o-this.aX,d=l-this.aY;o=p*h-d*c+this.aX,l=p*c+d*h+this.aY}return i.set(o,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},om=class extends Ho{constructor(e,t,i,r,a,s){super(e,t,i,i,r,a,s),this.isArcCurve=!0,this.type="ArcCurve"}};function Vo(){let e=0,t=0,i=0,r=0;function a(s,n,o,l){e=s,t=o,i=-3*s+3*n-2*o-l,r=2*s-2*n+o+l}return{initCatmullRom:function(s,n,o,l,h){a(n,o,h*(o-s),h*(l-n))},initNonuniformCatmullRom:function(s,n,o,l,h,c,p){let d=(n-s)/h-(o-s)/(h+c)+(o-n)/c,u=(o-n)/c-(l-n)/(c+p)+(l-o)/p;d*=c,u*=c,a(n,o,d,u)},calc:function(s){let n=s*s,o=n*s;return e+t*s+i*n+r*o}}}var Jl=new P,Kl=new P,vo=new Vo,yo=new Vo,xo=new Vo,Wo=class extends rr{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new P){let i=t,r=this.points,a=r.length,s=(a-+!this.closed)*e,n=Math.floor(s),o=s-n;this.closed?n+=n>0?0:(Math.floor(Math.abs(n)/a)+1)*a:o===0&&n===a-1&&(n=a-2,o=1);let l,h;this.closed||n>0?l=r[(n-1)%a]:(Kl.subVectors(r[0],r[1]).add(r[0]),l=Kl);let c=r[n%a],p=r[(n+1)%a];if(this.closed||n+2<a?h=r[(n+2)%a]:(Jl.subVectors(r[a-1],r[a-2]).add(r[a-1]),h=Jl),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,u=l.distanceToSquared(c)**+d,f=c.distanceToSquared(p)**+d,x=p.distanceToSquared(h)**+d;f<1e-4&&(f=1),u<1e-4&&(u=f),x<1e-4&&(x=f),vo.initNonuniformCatmullRom(l.x,c.x,p.x,h.x,u,f,x),yo.initNonuniformCatmullRom(l.y,c.y,p.y,h.y,u,f,x),xo.initNonuniformCatmullRom(l.z,c.z,p.z,h.z,u,f,x)}else this.curveType==="catmullrom"&&(vo.initCatmullRom(l.x,c.x,p.x,h.x,this.tension),yo.initCatmullRom(l.y,c.y,p.y,h.y,this.tension),xo.initCatmullRom(l.z,c.z,p.z,h.z,this.tension));return i.set(vo.calc(o),yo.calc(o),xo.calc(o)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new P().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function $l(e,t,i,r,a){let s=(r-t)*.5,n=(a-i)*.5,o=e*e,l=e*o;return(2*i-2*r+s+n)*l+(-3*i+3*r-2*s-n)*o+s*e+i}function lm(e,t){let i=1-e;return i*i*t}function hm(e,t){return 2*(1-e)*e*t}function um(e,t){return e*e*t}function Ya(e,t,i,r){return lm(e,t)+hm(e,i)+um(e,r)}function cm(e,t){let i=1-e;return i*i*i*t}function dm(e,t){let i=1-e;return 3*i*i*e*t}function pm(e,t){return 3*(1-e)*e*e*t}function mm(e,t){return e*e*e*t}function Za(e,t,i,r,a){return cm(e,t)+dm(e,i)+pm(e,r)+mm(e,a)}var fu=class extends rr{constructor(e=new Ve,t=new Ve,i=new Ve,r=new Ve){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new Ve){let i=t,r=this.v0,a=this.v1,s=this.v2,n=this.v3;return i.set(Za(e,r.x,a.x,s.x,n.x),Za(e,r.y,a.y,s.y,n.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},fm=class extends rr{constructor(e=new P,t=new P,i=new P,r=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new P){let i=t,r=this.v0,a=this.v1,s=this.v2,n=this.v3;return i.set(Za(e,r.x,a.x,s.x,n.x),Za(e,r.y,a.y,s.y,n.y),Za(e,r.z,a.z,s.z,n.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},gu=class extends rr{constructor(e=new Ve,t=new Ve){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ve){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ve){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},gm=class extends rr{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vu=class extends rr{constructor(e=new Ve,t=new Ve,i=new Ve){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Ve){let i=t,r=this.v0,a=this.v1,s=this.v2;return i.set(Ya(e,r.x,a.x,s.x),Ya(e,r.y,a.y,s.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yu=class extends rr{constructor(e=new P,t=new P,i=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new P){let i=t,r=this.v0,a=this.v1,s=this.v2;return i.set(Ya(e,r.x,a.x,s.x),Ya(e,r.y,a.y,s.y),Ya(e,r.z,a.z,s.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xu=class extends rr{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ve){let i=t,r=this.points,a=(r.length-1)*e,s=Math.floor(a),n=a-s,o=r[s===0?s:s-1],l=r[s],h=r[s>r.length-2?r.length-1:s+1],c=r[s>r.length-3?r.length-1:s+2];return i.set($l(n,o.x,l.x,h.x,c.x),$l(n,o.y,l.y,h.y,c.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new Ve().fromArray(r))}return this}},un=Object.freeze({__proto__:null,ArcCurve:om,CatmullRomCurve3:Wo,CubicBezierCurve:fu,CubicBezierCurve3:fm,EllipseCurve:Ho,LineCurve:gu,LineCurve3:gm,QuadraticBezierCurve:vu,QuadraticBezierCurve3:yu,SplineCurve:xu}),vm=class extends rr{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new un[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),a=0;for(;a<r.length;){if(r[a]>=i){let s=r[a]-i,n=this.curves[a],o=n.getLength(),l=o===0?0:1-s/o;return n.getPointAt(l,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,a=this.curves;r<a.length;r++){let s=a[r],n=s.isEllipseCurve?e*2:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?e*s.points.length:e,o=s.getPoints(n);for(let l=0;l<o.length;l++){let h=o[l];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new un[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},Ql=class extends vm{constructor(e){super(),this.type="Path",this.currentPoint=new Ve,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new gu(this.currentPoint.clone(),new Ve(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let a=new vu(this.currentPoint.clone(),new Ve(e,t),new Ve(i,r));return this.curves.push(a),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,a,s){let n=new fu(this.currentPoint.clone(),new Ve(e,t),new Ve(i,r),new Ve(a,s));return this.curves.push(n),this.currentPoint.set(a,s),this}splineThru(e){let t=new xu([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,a,s){let n=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(e+n,t+o,i,r,a,s),this}absarc(e,t,i,r,a,s){return this.absellipse(e,t,i,i,r,a,s),this}ellipse(e,t,i,r,a,s,n,o){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,i,r,a,s,n,o),this}absellipse(e,t,i,r,a,s,n,o){let l=new Ho(e,t,i,r,a,s,n,o);if(this.curves.length>0){let c=l.getPoint(0);c.equals(this.currentPoint)||this.lineTo(c.x,c.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},_u=class extends Ql{constructor(e){super(e),this.uuid=fr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new Ql().fromJSON(r))}return this}};function ym(e,t,i=2){let r=t&&t.length,a=r?t[0]*i:e.length,s=Mu(e,0,a,i,!0),n=[];if(!s||s.next===s.prev)return n;let o,l,h;if(r&&(s=bm(e,t,s,i)),e.length>80*i){o=e[0],l=e[1];let c=o,p=l;for(let d=i;d<a;d+=i){let u=e[d],f=e[d+1];u<o&&(o=u),f<l&&(l=f),u>c&&(c=u),f>p&&(p=f)}h=Math.max(c-o,p-l),h=h===0?0:32767/h}return Qa(s,n,i,o,l,h,0),n}function Mu(e,t,i,r,a){let s;if(a===Nm(e,t,i,r)>0)for(let n=t;n<i;n+=r)s=eh(n/r|0,e[n],e[n+1],s);else for(let n=i-r;n>=t;n-=r)s=eh(n/r|0,e[n],e[n+1],s);return s&&fa(s,s.next)&&(ts(s),s=s.next),s}function Br(e,t){if(!e)return e;t||=e;let i=e,r;do if(r=!1,!i.steiner&&(fa(i,i.next)||ri(i.prev,i,i.next)===0)){if(ts(i),i=t=i.prev,i===i.next)break;r=!0}else i=i.next;while(r||i!==t);return t}function Qa(e,t,i,r,a,s,n){if(!e)return;!n&&s&&Cm(e,r,a,s);let o=e;for(;e.prev!==e.next;){let l=e.prev,h=e.next;if(s?_m(e,r,a,s):xm(e)){t.push(l.i,e.i,h.i),ts(e),e=h.next,o=h.next;continue}if(e=h,e===o){n?n===1?(e=Mm(Br(e),t),Qa(e,t,i,r,a,s,2)):n===2&&Sm(e,t,i,r,a,s):Qa(Br(e),t,i,r,a,s,1);break}}}function xm(e){let t=e.prev,i=e,r=e.next;if(ri(t,i,r)>=0)return!1;let a=t.x,s=i.x,n=r.x,o=t.y,l=i.y,h=r.y,c=Math.min(a,s,n),p=Math.min(o,l,h),d=Math.max(a,s,n),u=Math.max(o,l,h),f=r.next;for(;f!==t;){if(f.x>=c&&f.x<=d&&f.y>=p&&f.y<=u&&Xa(a,o,s,l,n,h,f.x,f.y)&&ri(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function _m(e,t,i,r){let a=e.prev,s=e,n=e.next;if(ri(a,s,n)>=0)return!1;let o=a.x,l=s.x,h=n.x,c=a.y,p=s.y,d=n.y,u=Math.min(o,l,h),f=Math.min(c,p,d),x=Math.max(o,l,h),g=Math.max(c,p,d),m=Eo(u,f,t,i,r),_=Eo(x,g,t,i,r),w=e.prevZ,M=e.nextZ;for(;w&&w.z>=m&&M&&M.z<=_;){if(w.x>=u&&w.x<=x&&w.y>=f&&w.y<=g&&w!==a&&w!==n&&Xa(o,c,l,p,h,d,w.x,w.y)&&ri(w.prev,w,w.next)>=0||(w=w.prevZ,M.x>=u&&M.x<=x&&M.y>=f&&M.y<=g&&M!==a&&M!==n&&Xa(o,c,l,p,h,d,M.x,M.y)&&ri(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;w&&w.z>=m;){if(w.x>=u&&w.x<=x&&w.y>=f&&w.y<=g&&w!==a&&w!==n&&Xa(o,c,l,p,h,d,w.x,w.y)&&ri(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;M&&M.z<=_;){if(M.x>=u&&M.x<=x&&M.y>=f&&M.y<=g&&M!==a&&M!==n&&Xa(o,c,l,p,h,d,M.x,M.y)&&ri(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Mm(e,t){let i=e;do{let r=i.prev,a=i.next.next;!fa(r,a)&&bu(r,i,i.next,a)&&es(r,a)&&es(a,r)&&(t.push(r.i,i.i,a.i),ts(i),ts(i.next),i=e=a),i=i.next}while(i!==e);return Br(i)}function Sm(e,t,i,r,a,s){let n=e;do{let o=n.next.next;for(;o!==n.prev;){if(n.i!==o.i&&Im(n,o)){let l=wu(n,o);n=Br(n,n.next),l=Br(l,l.next),Qa(n,t,i,r,a,s,0),Qa(l,t,i,r,a,s,0);return}o=o.next}n=n.next}while(n!==e)}function bm(e,t,i,r){let a=[];for(let s=0,n=t.length;s<n;s++){let o=Mu(e,t[s]*r,s<n-1?t[s+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),a.push(Pm(o))}a.sort(wm);for(let s=0;s<a.length;s++)i=Tm(a[s],i);return i}function wm(e,t){let i=e.x-t.x;return i===0&&(i=e.y-t.y,i===0&&(i=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x))),i}function Tm(e,t){let i=Am(e,t);if(!i)return t;let r=wu(i,e);return Br(r,r.next),Br(i,i.next)}function Am(e,t){let i=t,r=e.x,a=e.y,s=-1/0,n;if(fa(e,i))return i;do{if(fa(e,i.next))return i.next;if(a<=i.y&&a>=i.next.y&&i.next.y!==i.y){let p=i.x+(a-i.y)*(i.next.x-i.x)/(i.next.y-i.y);if(p<=r&&p>s&&(s=p,n=i.x<i.next.x?i:i.next,p===r))return n}i=i.next}while(i!==t);if(!n)return null;let o=n,l=n.x,h=n.y,c=1/0;i=n;do{if(r>=i.x&&i.x>=l&&r!==i.x&&Su(a<h?r:s,a,l,h,a<h?s:r,a,i.x,i.y)){let p=Math.abs(a-i.y)/(r-i.x);es(i,e)&&(p<c||p===c&&(i.x>n.x||i.x===n.x&&Em(n,i)))&&(n=i,c=p)}i=i.next}while(i!==o);return n}function Em(e,t){return ri(e.prev,e,t.prev)<0&&ri(t.next,e,e.next)<0}function Cm(e,t,i,r){let a=e;do a.z===0&&(a.z=Eo(a.x,a.y,t,i,r)),a.prevZ=a.prev,a.nextZ=a.next,a=a.next;while(a!==e);a.prevZ.nextZ=null,a.prevZ=null,Rm(a)}function Rm(e){let t,i=1;do{let r=e,a;e=null;let s=null;for(t=0;r;){t++;let n=r,o=0;for(let h=0;h<i&&(o++,n=n.nextZ,n);h++);let l=i;for(;o>0||l>0&&n;)o!==0&&(l===0||!n||r.z<=n.z)?(a=r,r=r.nextZ,o--):(a=n,n=n.nextZ,l--),s?s.nextZ=a:e=a,a.prevZ=s,s=a;r=n}s.nextZ=null,i*=2}while(t>1);return e}function Eo(e,t,i,r,a){return e=(e-i)*a|0,t=(t-r)*a|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function Pm(e){let t=e,i=e;do(t.x<i.x||t.x===i.x&&t.y<i.y)&&(i=t),t=t.next;while(t!==e);return i}function Su(e,t,i,r,a,s,n,o){return(a-n)*(t-o)>=(e-n)*(s-o)&&(e-n)*(r-o)>=(i-n)*(t-o)&&(i-n)*(s-o)>=(a-n)*(r-o)}function Xa(e,t,i,r,a,s,n,o){return(e!==n||t!==o)&&Su(e,t,i,r,a,s,n,o)}function Im(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!Lm(e,t)&&(es(e,t)&&es(t,e)&&Dm(e,t)&&(ri(e.prev,e,t.prev)||ri(e,t.prev,t))||fa(e,t)&&ri(e.prev,e,e.next)>0&&ri(t.prev,t,t.next)>0)}function ri(e,t,i){return(t.y-e.y)*(i.x-t.x)-(t.x-e.x)*(i.y-t.y)}function fa(e,t){return e.x===t.x&&e.y===t.y}function bu(e,t,i,r){let a=Ws(ri(e,t,i)),s=Ws(ri(e,t,r)),n=Ws(ri(i,r,e)),o=Ws(ri(i,r,t));return!!(a!==s&&n!==o||a===0&&Vs(e,i,t)||s===0&&Vs(e,r,t)||n===0&&Vs(i,e,r)||o===0&&Vs(i,t,r))}function Vs(e,t,i){return t.x<=Math.max(e.x,i.x)&&t.x>=Math.min(e.x,i.x)&&t.y<=Math.max(e.y,i.y)&&t.y>=Math.min(e.y,i.y)}function Ws(e){return e>0?1:e<0?-1:0}function Lm(e,t){let i=e;do{if(i.i!==e.i&&i.next.i!==e.i&&i.i!==t.i&&i.next.i!==t.i&&bu(i,i.next,e,t))return!0;i=i.next}while(i!==e);return!1}function es(e,t){return ri(e.prev,e,e.next)<0?ri(e,t,e.next)>=0&&ri(e,e.prev,t)>=0:ri(e,t,e.prev)<0||ri(e,e.next,t)<0}function Dm(e,t){let i=e,r=!1,a=(e.x+t.x)/2,s=(e.y+t.y)/2;do i.y>s!=i.next.y>s&&i.next.y!==i.y&&a<(i.next.x-i.x)*(s-i.y)/(i.next.y-i.y)+i.x&&(r=!r),i=i.next;while(i!==e);return r}function wu(e,t){let i=Co(e.i,e.x,e.y),r=Co(t.i,t.x,t.y),a=e.next,s=t.prev;return e.next=t,t.prev=e,i.next=a,a.prev=i,r.next=i,i.prev=r,s.next=r,r.prev=s,r}function eh(e,t,i,r){let a=Co(e,t,i);return r?(a.next=r.next,a.prev=r,r.next.prev=a,r.next=a):(a.prev=a,a.next=a),a}function ts(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function Co(e,t,i){return{i:e,x:t,y:i,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Nm(e,t,i,r){let a=0;for(let s=t,n=i-r;s<i;s+=r)a+=(e[n]-e[s])*(e[s+1]+e[n+1]),n=s;return a}var Um=class{static triangulate(e,t,i=2){return ym(e,t,i)}},Nr=class Tu{static area(t){let i=t.length,r=0;for(let a=i-1,s=0;s<i;a=s++)r+=t[a].x*t[s].y-t[s].x*t[a].y;return r*.5}static isClockWise(t){return Tu.area(t)<0}static triangulateShape(t,i){let r=[],a=[],s=[];th(t),ih(r,t);let n=t.length;i.forEach(th);for(let l=0;l<i.length;l++)a.push(n),n+=i[l].length,ih(r,i[l]);let o=Um.triangulate(r,a);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function th(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function ih(e,t){for(let i=0;i<t.length;i++)e.push(t[i].x),e.push(t[i].y)}var Fm=class Au extends $t{constructor(t=new _u([new Ve(.5,.5),new Ve(-.5,.5),new Ve(-.5,-.5),new Ve(.5,-.5)]),i={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:i},t=Array.isArray(t)?t:[t];let r=this,a=[],s=[];for(let o=0,l=t.length;o<l;o++){let h=t[o];n(h)}this.setAttribute("position",new It(a,3)),this.setAttribute("uv",new It(s,2)),this.computeVertexNormals();function n(o){let l=[],h=i.curveSegments===void 0?12:i.curveSegments,c=i.steps===void 0?1:i.steps,p=i.depth===void 0?1:i.depth,d=i.bevelEnabled===void 0||i.bevelEnabled,u=i.bevelThickness===void 0?.2:i.bevelThickness,f=i.bevelSize===void 0?u-.1:i.bevelSize,x=i.bevelOffset===void 0?0:i.bevelOffset,g=i.bevelSegments===void 0?3:i.bevelSegments,m=i.extrudePath,_=i.UVGenerator===void 0?Bm:i.UVGenerator,w,M=!1,E,A,v,b;if(m){w=m.getSpacedPoints(c),M=!0,d=!1;let Pe=m.isCatmullRomCurve3?m.closed:!1;E=m.computeFrenetFrames(c,Pe),A=new P,v=new P,b=new P}d||(g=0,u=0,f=0,x=0);let C=o.extractPoints(h),O=C.shape,L=C.holes;if(!Nr.isClockWise(O)){O=O.reverse();for(let Pe=0,Be=L.length;Pe<Be;Pe++){let Oe=L[Pe];Nr.isClockWise(Oe)&&(L[Pe]=Oe.reverse())}}function z(Pe){let Be=Pe[0];for(let Oe=1;Oe<=Pe.length;Oe++){let Q=Oe%Pe.length,$e=Pe[Q],ct=$e.x-Be.x,gt=$e.y-Be.y,Et=ct*ct+gt*gt,Lt=Math.max(Math.abs($e.x),Math.abs($e.y),Math.abs(Be.x),Math.abs(Be.y));if(Et<=10000000000000001e-36*Lt*Lt){Pe.splice(Q,1),Oe--;continue}Be=$e}}z(O),L.forEach(z);let ne=L.length,B=O;for(let Pe=0;Pe<ne;Pe++){let Be=L[Pe];O=O.concat(Be)}function Z(Pe,Be,Oe){return Be||Dt("ExtrudeGeometry: vec does not exist"),Pe.clone().addScaledVector(Be,Oe)}let ae=O.length;function $(Pe,Be,Oe){let Q,$e,ct,gt=Pe.x-Be.x,Et=Pe.y-Be.y,Lt=Oe.x-Pe.x,Wt=Oe.y-Pe.y,W=gt*gt+Et*Et,Kt=gt*Wt-Et*Lt;if(Math.abs(Kt)>2**-52){let wt=Math.sqrt(W),Yt=Math.sqrt(Lt*Lt+Wt*Wt),Ze=Be.x-Et/wt,Xt=Be.y+gt/wt,vt=Oe.x-Wt/Yt,Mt=Oe.y+Lt/Yt,N=((vt-Ze)*Wt-(Mt-Xt)*Lt)/(gt*Wt-Et*Lt);Q=Ze+gt*N-Pe.x,$e=Xt+Et*N-Pe.y;let T=Q*Q+$e*$e;if(T<=2)return new Ve(Q,$e);ct=Math.sqrt(T/2)}else{let wt=!1;gt>2**-52?Lt>2**-52&&(wt=!0):gt<-(2**-52)?Lt<-(2**-52)&&(wt=!0):Math.sign(Et)===Math.sign(Wt)&&(wt=!0),wt?(Q=-Et,$e=gt,ct=Math.sqrt(W)):(Q=gt,$e=Et,ct=Math.sqrt(W/2))}return new Ve(Q/ct,$e/ct)}let xe=[];for(let Pe=0,Be=B.length,Oe=Be-1,Q=Pe+1;Pe<Be;Pe++,Oe++,Q++)Oe===Be&&(Oe=0),Q===Be&&(Q=0),xe[Pe]=$(B[Pe],B[Oe],B[Q]);let te=[],de,fe=xe.concat();for(let Pe=0,Be=ne;Pe<Be;Pe++){let Oe=L[Pe];de=[];for(let Q=0,$e=Oe.length,ct=$e-1,gt=Q+1;Q<$e;Q++,ct++,gt++)ct===$e&&(ct=0),gt===$e&&(gt=0),de[Q]=$(Oe[Q],Oe[ct],Oe[gt]);te.push(de),fe=fe.concat(de)}let ot;if(g===0)ot=Nr.triangulateShape(B,L);else{let Pe=[],Be=[];for(let Oe=0;Oe<g;Oe++){let Q=Oe/g,$e=u*Math.cos(Q*Math.PI/2),ct=f*Math.sin(Q*Math.PI/2)+x;for(let gt=0,Et=B.length;gt<Et;gt++){let Lt=Z(B[gt],xe[gt],ct);De(Lt.x,Lt.y,-$e),Q===0&&Pe.push(Lt)}for(let gt=0,Et=ne;gt<Et;gt++){let Lt=L[gt];de=te[gt];let Wt=[];for(let W=0,Kt=Lt.length;W<Kt;W++){let wt=Z(Lt[W],de[W],ct);De(wt.x,wt.y,-$e),Q===0&&Wt.push(wt)}Q===0&&Be.push(Wt)}}ot=Nr.triangulateShape(Pe,Be)}let pe=ot.length,Ce=f+x;for(let Pe=0;Pe<ae;Pe++){let Be=d?Z(O[Pe],fe[Pe],Ce):O[Pe];M?(v.copy(E.normals[0]).multiplyScalar(Be.x),A.copy(E.binormals[0]).multiplyScalar(Be.y),b.copy(w[0]).add(v).add(A),De(b.x,b.y,b.z)):De(Be.x,Be.y,0)}for(let Pe=1;Pe<=c;Pe++)for(let Be=0;Be<ae;Be++){let Oe=d?Z(O[Be],fe[Be],Ce):O[Be];M?(v.copy(E.normals[Pe]).multiplyScalar(Oe.x),A.copy(E.binormals[Pe]).multiplyScalar(Oe.y),b.copy(w[Pe]).add(v).add(A),De(b.x,b.y,b.z)):De(Oe.x,Oe.y,p/c*Pe)}for(let Pe=g-1;Pe>=0;Pe--){let Be=Pe/g,Oe=u*Math.cos(Be*Math.PI/2),Q=f*Math.sin(Be*Math.PI/2)+x;for(let $e=0,ct=B.length;$e<ct;$e++){let gt=Z(B[$e],xe[$e],Q);De(gt.x,gt.y,p+Oe)}for(let $e=0,ct=L.length;$e<ct;$e++){let gt=L[$e];de=te[$e];for(let Et=0,Lt=gt.length;Et<Lt;Et++){let Wt=Z(gt[Et],de[Et],Q);M?De(Wt.x,Wt.y+w[c-1].y,w[c-1].x+Oe):De(Wt.x,Wt.y,p+Oe)}}}Xe(),nt();function Xe(){let Pe=a.length/3;if(d){let Be=0,Oe=ae*Be;for(let Q=0;Q<pe;Q++){let $e=ot[Q];_t($e[2]+Oe,$e[1]+Oe,$e[0]+Oe)}Be=c+g*2,Oe=ae*Be;for(let Q=0;Q<pe;Q++){let $e=ot[Q];_t($e[0]+Oe,$e[1]+Oe,$e[2]+Oe)}}else{for(let Be=0;Be<pe;Be++){let Oe=ot[Be];_t(Oe[2],Oe[1],Oe[0])}for(let Be=0;Be<pe;Be++){let Oe=ot[Be];_t(Oe[0]+ae*c,Oe[1]+ae*c,Oe[2]+ae*c)}}r.addGroup(Pe,a.length/3-Pe,0)}function nt(){let Pe=a.length/3,Be=0;Ke(B,Be),Be+=B.length;for(let Oe=0,Q=L.length;Oe<Q;Oe++){let $e=L[Oe];Ke($e,Be),Be+=$e.length}r.addGroup(Pe,a.length/3-Pe,1)}function Ke(Pe,Be){let Oe=Pe.length;for(;--Oe>=0;){let Q=Oe,$e=Oe-1;$e<0&&($e=Pe.length-1);for(let ct=0,gt=c+g*2;ct<gt;ct++){let Et=ae*ct,Lt=ae*(ct+1);yt(Be+Q+Et,Be+$e+Et,Be+$e+Lt,Be+Q+Lt)}}}function De(Pe,Be,Oe){l.push(Pe),l.push(Be),l.push(Oe)}function _t(Pe,Be,Oe){tt(Pe),tt(Be),tt(Oe);let Q=a.length/3,$e=_.generateTopUV(r,a,Q-3,Q-2,Q-1);Ut($e[0]),Ut($e[1]),Ut($e[2])}function yt(Pe,Be,Oe,Q){tt(Pe),tt(Be),tt(Q),tt(Be),tt(Oe),tt(Q);let $e=a.length/3,ct=_.generateSideWallUV(r,a,$e-6,$e-3,$e-2,$e-1);Ut(ct[0]),Ut(ct[1]),Ut(ct[3]),Ut(ct[1]),Ut(ct[2]),Ut(ct[3])}function tt(Pe){a.push(l[Pe*3+0]),a.push(l[Pe*3+1]),a.push(l[Pe*3+2])}function Ut(Pe){s.push(Pe.x),s.push(Pe.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),i=this.parameters.shapes,r=this.parameters.options;return Om(i,r,t)}static fromJSON(t,i){let r=[];for(let s=0,n=t.shapes.length;s<n;s++){let o=i[t.shapes[s]];r.push(o)}let a=t.options.extrudePath;return a!==void 0&&(t.options.extrudePath=new un[a.type]().fromJSON(a)),new Au(r,t.options)}},Bm={generateTopUV:function(e,t,i,r,a){let s=t[i*3],n=t[i*3+1],o=t[r*3],l=t[r*3+1],h=t[a*3],c=t[a*3+1];return[new Ve(s,n),new Ve(o,l),new Ve(h,c)]},generateSideWallUV:function(e,t,i,r,a,s){let n=t[i*3],o=t[i*3+1],l=t[i*3+2],h=t[r*3],c=t[r*3+1],p=t[r*3+2],d=t[a*3],u=t[a*3+1],f=t[a*3+2],x=t[s*3],g=t[s*3+1],m=t[s*3+2];return Math.abs(o-c)<Math.abs(n-h)?[new Ve(n,1-l),new Ve(h,1-p),new Ve(d,1-f),new Ve(x,1-m)]:[new Ve(o,1-l),new Ve(c,1-p),new Ve(u,1-f),new Ve(g,1-m)]}};function Om(e,t,i){if(i.shapes=[],Array.isArray(e))for(let r=0,a=e.length;r<a;r++){let s=e[r];i.shapes.push(s.uuid)}else i.shapes.push(e.uuid);return i.options=Object.assign({},t),t.extrudePath!==void 0&&(i.options.extrudePath=t.extrudePath.toJSON()),i}var km=class Eu extends as{constructor(t=1,i=0){let r=(1+Math.sqrt(5))/2,a=[-1,r,0,1,r,0,-1,-r,0,1,-r,0,0,-1,r,0,1,r,0,-1,-r,0,1,-r,r,0,-1,r,0,1,-r,0,-1,-r,0,1];super(a,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],t,i),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new Eu(t.radius,t.detail)}},zm=class Cu extends $t{constructor(t=[new Ve(0,-.5),new Ve(.5,0),new Ve(0,.5)],i=12,r=0,a=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:i,phiStart:r,phiLength:a},i=Math.floor(i),a=Vt(a,0,Math.PI*2);let s=[],n=[],o=[],l=[],h=[],c=1/i,p=new P,d=new Ve,u=new P,f=new P,x=new P,g=0,m=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:g=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,u.x=m*1,u.y=-g,u.z=m*0,x.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:g=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,u.x=m*1,u.y=-g,u.z=m*0,f.copy(u),u.x+=x.x,u.y+=x.y,u.z+=x.z,u.normalize(),l.push(u.x,u.y,u.z),x.copy(f)}for(let _=0;_<=i;_++){let w=r+_*c*a,M=Math.sin(w),E=Math.cos(w);for(let A=0;A<=t.length-1;A++){p.x=t[A].x*M,p.y=t[A].y,p.z=t[A].x*E,n.push(p.x,p.y,p.z),d.x=_/i,d.y=A/(t.length-1),o.push(d.x,d.y);let v=l[3*A+0]*M,b=l[3*A+1],C=l[3*A+0]*E;h.push(v,b,C)}}for(let _=0;_<i;_++)for(let w=0;w<t.length-1;w++){let M=w+_*t.length,E=M,A=M+t.length,v=M+t.length+1,b=M+1;s.push(E,A,b),s.push(v,b,A)}this.setIndex(s),this.setAttribute("position",new It(n,3)),this.setAttribute("uv",new It(o,2)),this.setAttribute("normal",new It(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Cu(t.points,t.segments,t.phiStart,t.phiLength)}},Gm=class Ru extends as{constructor(t=1,i=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],t,i),this.type="OctahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new Ru(t.radius,t.detail)}},zr=class Pu extends $t{constructor(t=1,i=1,r=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:r,heightSegments:a};let s=t/2,n=i/2,o=Math.floor(r),l=Math.floor(a),h=o+1,c=l+1,p=t/o,d=i/l,u=[],f=[],x=[],g=[];for(let m=0;m<c;m++){let _=m*d-n;for(let w=0;w<h;w++){let M=w*p-s;f.push(M,-_,0),x.push(0,0,1),g.push(w/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<o;_++){let w=_+h*m,M=_+h*(m+1),E=_+1+h*(m+1),A=_+1+h*m;u.push(w,M,A),u.push(M,E,A)}this.setIndex(u),this.setAttribute("position",new It(f,3)),this.setAttribute("normal",new It(x,3)),this.setAttribute("uv",new It(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pu(t.width,t.height,t.widthSegments,t.heightSegments)}},Hm=class Iu extends $t{constructor(t=.5,i=1,r=32,a=1,s=0,n=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:i,thetaSegments:r,phiSegments:a,thetaStart:s,thetaLength:n},r=Math.max(3,r),a=Math.max(1,a);let o=[],l=[],h=[],c=[],p=t,d=(i-t)/a,u=new P,f=new Ve;for(let x=0;x<=a;x++){for(let g=0;g<=r;g++){let m=s+g/r*n;u.x=p*Math.cos(m),u.y=p*Math.sin(m),l.push(u.x,u.y,u.z),h.push(0,0,1),f.x=(u.x/i+1)/2,f.y=(u.y/i+1)/2,c.push(f.x,f.y)}p+=d}for(let x=0;x<a;x++){let g=x*(r+1);for(let m=0;m<r;m++){let _=m+g,w=_,M=_+r+1,E=_+r+2,A=_+1;o.push(w,M,A),o.push(M,E,A)}}this.setIndex(o),this.setAttribute("position",new It(l,3)),this.setAttribute("normal",new It(h,3)),this.setAttribute("uv",new It(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Iu(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Vm=class Lu extends $t{constructor(t=new _u([new Ve(0,.5),new Ve(-.5,-.5),new Ve(.5,-.5)]),i=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:i};let r=[],a=[],s=[],n=[],o=0,l=0;if(Array.isArray(t)===!1)h(t);else for(let c=0;c<t.length;c++)h(t[c]),this.addGroup(o,l,c),o+=l,l=0;this.setIndex(r),this.setAttribute("position",new It(a,3)),this.setAttribute("normal",new It(s,3)),this.setAttribute("uv",new It(n,2));function h(c){let p=a.length/3,d=c.extractPoints(i),u=d.shape,f=d.holes;Nr.isClockWise(u)===!1&&(u=u.reverse());for(let g=0,m=f.length;g<m;g++){let _=f[g];Nr.isClockWise(_)===!0&&(f[g]=_.reverse())}let x=Nr.triangulateShape(u,f);for(let g=0,m=f.length;g<m;g++){let _=f[g];u=u.concat(_)}for(let g=0,m=u.length;g<m;g++){let _=u[g];a.push(_.x,_.y,0),s.push(0,0,1),n.push(_.x,_.y)}for(let g=0,m=x.length;g<m;g++){let _=x[g],w=_[0]+p,M=_[1]+p,E=_[2]+p;r.push(w,M,E),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),i=this.parameters.shapes;return Wm(i,t)}static fromJSON(t,i){let r=[];for(let a=0,s=t.shapes.length;a<s;a++){let n=i[t.shapes[a]];r.push(n)}return new Lu(r,t.curveSegments)}};function Wm(e,t){if(t.shapes=[],Array.isArray(e))for(let i=0,r=e.length;i<r;i++){let a=e[i];t.shapes.push(a.uuid)}else t.shapes.push(e.uuid);return t}var Xo=class Du extends $t{constructor(t=1,i=32,r=16,a=0,s=Math.PI*2,n=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:i,heightSegments:r,phiStart:a,phiLength:s,thetaStart:n,thetaLength:o},i=Math.max(3,Math.floor(i)),r=Math.max(2,Math.floor(r));let l=Math.min(n+o,Math.PI),h=0,c=[],p=new P,d=new P,u=[],f=[],x=[],g=[];for(let m=0;m<=r;m++){let _=[],w=m/r,M=n+w*o,E=t*Math.cos(M),A=Math.sqrt(t*t-E*E),v=0;m===0&&n===0?v=.5/i:m===r&&l===Math.PI&&(v=-.5/i);for(let b=0;b<=i;b++){let C=b/i,O=a+C*s;p.x=-A*Math.cos(O),p.y=E,p.z=A*Math.sin(O),f.push(p.x,p.y,p.z),d.copy(p).normalize(),x.push(d.x,d.y,d.z),g.push(C+v,1-w),_.push(h++)}c.push(_)}for(let m=0;m<r;m++)for(let _=0;_<i;_++){let w=c[m][_+1],M=c[m][_],E=c[m+1][_],A=c[m+1][_+1];(m!==0||n>0)&&u.push(w,M,A),(m!==r-1||l<Math.PI)&&u.push(M,E,A)}this.setIndex(u),this.setAttribute("position",new It(f,3)),this.setAttribute("normal",new It(x,3)),this.setAttribute("uv",new It(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Du(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Xm=class Nu extends as{constructor(t=1,i=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],t,i),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new Nu(t.radius,t.detail)}},jm=class Uu extends $t{constructor(t=1,i=.4,r=12,a=48,s=Math.PI*2,n=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:i,radialSegments:r,tubularSegments:a,arc:s,thetaStart:n,thetaLength:o},r=Math.floor(r),a=Math.floor(a);let l=[],h=[],c=[],p=[],d=new P,u=new P,f=new P;for(let x=0;x<=r;x++){let g=n+x/r*o;for(let m=0;m<=a;m++){let _=m/a*s;u.x=(t+i*Math.cos(g))*Math.cos(_),u.y=(t+i*Math.cos(g))*Math.sin(_),u.z=i*Math.sin(g),h.push(u.x,u.y,u.z),d.x=t*Math.cos(_),d.y=t*Math.sin(_),f.subVectors(u,d).normalize(),c.push(f.x,f.y,f.z),p.push(m/a),p.push(x/r)}}for(let x=1;x<=r;x++)for(let g=1;g<=a;g++){let m=(a+1)*x+g-1,_=(a+1)*(x-1)+g-1,w=(a+1)*(x-1)+g,M=(a+1)*x+g;l.push(m,_,M),l.push(_,w,M)}this.setIndex(l),this.setAttribute("position",new It(h,3)),this.setAttribute("normal",new It(c,3)),this.setAttribute("uv",new It(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Uu(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},qm=class Fu extends $t{constructor(t=1,i=.4,r=64,a=8,s=2,n=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:i,tubularSegments:r,radialSegments:a,p:s,q:n},r=Math.floor(r),a=Math.floor(a);let o=[],l=[],h=[],c=[],p=new P,d=new P,u=new P,f=new P,x=new P,g=new P,m=new P;for(let w=0;w<=r;++w){let M=w/r*s*Math.PI*2;_(M,s,n,t,u),_(M+.01,s,n,t,f),g.subVectors(f,u),m.addVectors(f,u),x.crossVectors(g,m),m.crossVectors(x,g),x.normalize(),m.normalize();for(let E=0;E<=a;++E){let A=E/a*Math.PI*2,v=-i*Math.cos(A),b=i*Math.sin(A);p.x=u.x+(v*m.x+b*x.x),p.y=u.y+(v*m.y+b*x.y),p.z=u.z+(v*m.z+b*x.z),l.push(p.x,p.y,p.z),d.subVectors(p,u).normalize(),h.push(d.x,d.y,d.z),c.push(w/r),c.push(E/a)}}for(let w=1;w<=r;w++)for(let M=1;M<=a;M++){let E=(a+1)*(w-1)+(M-1),A=(a+1)*w+(M-1),v=(a+1)*w+M,b=(a+1)*(w-1)+M;o.push(E,A,b),o.push(A,v,b)}this.setIndex(o),this.setAttribute("position",new It(l,3)),this.setAttribute("normal",new It(h,3)),this.setAttribute("uv",new It(c,2));function _(w,M,E,A,v){let b=Math.cos(w),C=Math.sin(w),O=E/M*w,L=Math.cos(O);v.x=A*(2+L)*.5*b,v.y=A*(2+L)*C*.5,v.z=A*Math.sin(O)*.5}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fu(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}},Ym=class Bu extends $t{constructor(t=new yu(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),i=64,r=1,a=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:i,radius:r,radialSegments:a,closed:s};let n=t.computeFrenetFrames(i,s);this.tangents=n.tangents,this.normals=n.normals,this.binormals=n.binormals;let o=new P,l=new P,h=new Ve,c=new P,p=[],d=[],u=[],f=[];x(),this.setIndex(f),this.setAttribute("position",new It(p,3)),this.setAttribute("normal",new It(d,3)),this.setAttribute("uv",new It(u,2));function x(){for(let w=0;w<i;w++)g(w);g(s===!1?i:0),_(),m()}function g(w){c=t.getPointAt(w/i,c);let M=n.normals[w],E=n.binormals[w];for(let A=0;A<=a;A++){let v=A/a*Math.PI*2,b=Math.sin(v),C=-Math.cos(v);l.x=C*M.x+b*E.x,l.y=C*M.y+b*E.y,l.z=C*M.z+b*E.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=c.x+r*l.x,o.y=c.y+r*l.y,o.z=c.z+r*l.z,p.push(o.x,o.y,o.z)}}function m(){for(let w=1;w<=i;w++)for(let M=1;M<=a;M++){let E=(a+1)*(w-1)+(M-1),A=(a+1)*w+(M-1),v=(a+1)*w+M,b=(a+1)*(w-1)+M;f.push(E,A,b),f.push(A,v,b)}}function _(){for(let w=0;w<=i;w++)for(let M=0;M<=a;M++)h.x=w/i,h.y=M/a,u.push(h.x,h.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Bu(new un[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},Zm=class extends $t{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,r=new P,a=new P;if(e.index!==null){let s=e.attributes.position,n=e.index,o=e.groups;o.length===0&&(o=[{start:0,count:n.count,materialIndex:0}]);for(let l=0,h=o.length;l<h;++l){let c=o[l],p=c.start,d=c.count;for(let u=p,f=p+d;u<f;u+=3)for(let x=0;x<3;x++){let g=n.getX(u+x),m=n.getX(u+(x+1)%3);r.fromBufferAttribute(s,g),a.fromBufferAttribute(s,m),rh(r,a,i)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}}else{let s=e.attributes.position;for(let n=0,o=s.count/3;n<o;n++)for(let l=0;l<3;l++){let h=3*n+l,c=3*n+(l+1)%3;r.fromBufferAttribute(s,h),a.fromBufferAttribute(s,c),rh(r,a,i)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}this.setAttribute("position",new It(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function rh(e,t,i){let r=`${e.x},${e.y},${e.z}-${t.x},${t.y},${t.z}`,a=`${t.x},${t.y},${t.z}-${e.x},${e.y},${e.z}`;return i.has(r)===!0||i.has(a)===!0?!1:(i.add(r),i.add(a),!0)}var My=Object.freeze({__proto__:null,BoxGeometry:fn,CapsuleGeometry:rm,CircleGeometry:Go,ConeGeometry:am,CylinderGeometry:uu,DodecahedronGeometry:sm,EdgesGeometry:nm,ExtrudeGeometry:Fm,IcosahedronGeometry:km,LatheGeometry:zm,OctahedronGeometry:Gm,PlaneGeometry:zr,PolyhedronGeometry:as,RingGeometry:Hm,ShapeGeometry:Vm,SphereGeometry:Xo,TetrahedronGeometry:Xm,TorusGeometry:jm,TorusKnotGeometry:qm,TubeGeometry:Ym,WireframeGeometry:Zm});function ga(e){let t={};for(let i in e){t[i]={};for(let r in e[i]){let a=e[i][r];if(ah(a))a.isRenderTargetTexture?(Pt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][r]=null):t[i][r]=a.clone();else if(Array.isArray(a))if(ah(a[0])){let s=[];for(let n=0,o=a.length;n<o;n++)s[n]=a[n].clone();t[i][r]=s}else t[i][r]=a.slice();else t[i][r]=a}}return t}function Mi(e){let t={};for(let i=0;i<e.length;i++){let r=ga(e[i]);for(let a in r)t[a]=r[a]}return t}function ah(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Jm(e){let t=[];for(let i=0;i<e.length;i++)t.push(e[i].clone());return t}function Ou(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:qt.workingColorSpace}var Km={clone:ga,merge:Mi},$m=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ti=class extends va{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$m,this.fragmentShader=Qm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ga(e.uniforms),this.uniformsGroups=Jm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new jt().setHex(r.value);break;case"v2":this.uniforms[i].value=new Ve().fromArray(r.value);break;case"v3":this.uniforms[i].value=new P().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Zt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new Ft().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Bt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ef=class extends ti{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var tf=class extends va{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=up,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},rf=class extends va{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ra(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function Xs(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var ss=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(i):r,this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],a=t[i-1];i:{e:{let s;t:{r:if(!(e<r)){for(let n=i+2;;){if(r===void 0){if(e<a)break r;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===n)break;if(a=r,r=t[++i],e<r)break e}s=t.length;break t}if(!(e>=a)){let n=t[1];e<n&&(i=2,a=n);for(let o=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===o)break;if(r=a,a=t[--i-1],e>=a)break e}s=i,i=0;break t}break i}for(;i<s;){let n=i+s>>>1;e<t[n]?s=n:i=n+1}if(r=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,r)}return this.interpolate_(i,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=e*r;for(let s=0;s!==r;++s)t[s]=i[a+s];return t}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},af=class extends ss{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Tl,endingEnd:Tl}}intervalChanged_(e,t,i){let r=this.parameterPositions,a=e-2,s=e+1,n=r[a],o=r[s];if(n===void 0)switch(this.getSettings_().endingStart){case Al:a=e,n=2*t-i;break;case El:a=r.length-2,n=t+r[a]-r[a+1];break;default:a=e,n=i}if(o===void 0)switch(this.getSettings_().endingEnd){case Al:s=e,o=2*i-t;break;case El:s=1,o=i+r[1]-r[0];break;default:s=e-1,o=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-n),this._weightNext=l/(o-i),this._offsetPrev=a*h,this._offsetNext=s*h}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,n=this.valueSize,o=e*n,l=o-n,h=this._offsetPrev,c=this._offsetNext,p=this._weightPrev,d=this._weightNext,u=(i-t)/(r-t),f=u*u,x=f*u,g=-p*x+2*p*f-p*u,m=(1+p)*x+(-1.5-2*p)*f+(-.5+p)*u+1,_=(-1-d)*x+(1.5+d)*f+.5*u,w=d*x-d*f;for(let M=0;M!==n;++M)a[M]=g*s[h+M]+m*s[l+M]+_*s[o+M]+w*s[c+M];return a}},sf=class extends ss{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,n=this.valueSize,o=e*n,l=o-n,h=(i-t)/(r-t),c=1-h;for(let p=0;p!==n;++p)a[p]=s[l+p]*c+s[o+p]*h;return a}},nf=class extends ss{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},of=class extends ss{interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,n=this.valueSize,o=e*n,l=o-n,h=this.inTangents,c=this.outTangents;if(!h||!c){let u=(i-t)/(r-t),f=1-u;for(let x=0;x!==n;++x)a[x]=s[l+x]*f+s[o+x]*u;return a}let p=n*2,d=e-1;for(let u=0;u!==n;++u){let f=s[l+u],x=s[o+u],g=d*p+u*2,m=c[g],_=c[g+1],w=e*p+u*2,M=h[w],E=h[w+1],A=hf(i,t,m,M,r);a[u]=ku(A,f,_,E,x)}return a}};function ku(e,t,i,r,a){let s=1-e;return s*s*s*t+3*s*s*e*i+3*s*e*e*r+e*e*e*a}function lf(e,t,i,r,a){let s=1-e;return 3*s*s*(i-t)+6*s*e*(r-i)+3*e*e*(a-r)}function hf(e,t,i,r,a){let s=(e-t)/(a-t);for(let n=0;n<8;n++){let o=ku(s,t,i,r,a)-e;if(Math.abs(o)<1e-10)break;let l=lf(s,t,i,r,a);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var tr=class{constructor(e,t,i,r){if(e===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ra(t,this.TimeBufferType),this.values=ra(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ra(e.times,Array),values:ra(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),Xs(e.settings)&&(i.settings={inTangents:ra(e.settings.inTangents,Array),outTangents:ra(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new nf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new sf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new af(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new of(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case rn:t=this.InterpolantFactoryMethodDiscrete;break;case wo:t=this.InterpolantFactoryMethodLinear;break;case jn:t=this.InterpolantFactoryMethodSmooth;break;case wl:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(i);return Pt("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return rn;case this.InterpolantFactoryMethodLinear:return wo;case this.InterpolantFactoryMethodSmooth:return jn;case this.InterpolantFactoryMethodBezier:return wl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e;Xs(this.settings)&&(sh(this.settings.inTangents,e),sh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;Xs(this.settings)&&(nh(this.settings.inTangents,e),nh(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,r=i.length,a=0,s=r-1;for(;a!==r&&i[a]<e;)++a;for(;s!==-1&&i[s]>t;)--s;if(++s,a!==0||s!==r){a>=s&&(s=Math.max(s,1),a=s-1);let n=this.getValueSize();this.times=i.slice(a,s),this.values=this.values.slice(a*n,s*n)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Dt("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,a=i.length;a===0&&(Dt("KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let n=0;n!==a;n++){let o=i[n];if(typeof o=="number"&&isNaN(o)){Dt("KeyframeTrack: Time is not a valid number.",this,n,o),e=!1;break}if(s!==null&&s>o){Dt("KeyframeTrack: Out of order keys.",this,n,o,s),e=!1;break}s=o}if(r!==void 0&&dp(r))for(let n=0,o=r.length;n!==o;++n){let l=r[n];if(isNaN(l)){Dt("KeyframeTrack: Value is not a valid number.",this,n,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===jn,a=e.length-1,s=1;for(let n=1;n<a;++n){let o=!1,l=e[n];if(l!==e[n+1]&&(n!==1||l!==e[0]))if(r)o=!0;else{let h=n*i,c=h-i,p=h+i;for(let d=0;d!==i;++d){let u=t[h+d];if(u!==t[c+d]||u!==t[p+d]){o=!0;break}}}if(o){if(n!==s){e[s]=e[n];let h=n*i,c=s*i;for(let p=0;p!==i;++p)t[c+p]=t[h+p]}++s}}if(a>0){e[s]=e[a];for(let n=a*i,o=s*i,l=0;l!==i;++l)t[o+l]=t[n+l];++s}return s===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,s),this.values=t.slice(0,s*i)),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,Xs(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function sh(e,t){for(let i=0,r=e.length;i!==r;i+=2)e[i]+=t}function nh(e,t){for(let i=0,r=e.length;i!==r;i+=2)e[i]*=t}tr.prototype.ValueTypeName="",tr.prototype.TimeBufferType=Float32Array,tr.prototype.ValueBufferType=Float32Array,tr.prototype.DefaultInterpolation=wo;var Ha=class extends tr{constructor(e,t,i){super(e,t,i)}};Ha.prototype.ValueTypeName="bool",Ha.prototype.ValueBufferType=Array,Ha.prototype.DefaultInterpolation=rn,Ha.prototype.InterpolantFactoryMethodLinear=void 0,Ha.prototype.InterpolantFactoryMethodSmooth=void 0;var uf=class extends tr{constructor(e,t,i,r){super(e,t,i,r)}};uf.prototype.ValueTypeName="color";var cf=class extends tr{constructor(e,t,i,r){super(e,t,i,r)}};cf.prototype.ValueTypeName="number";var df=class extends ss{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,n=this.valueSize,o=(i-t)/(r-t),l=e*n;for(let h=l+n;l!==h;l+=4)gr.slerpFlat(a,0,s,l-n,s,l,o);return a}},oh=class extends tr{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new df(this.times,this.values,this.getValueSize(),e)}};oh.prototype.ValueTypeName="quaternion",oh.prototype.InterpolantFactoryMethodSmooth=void 0;var Va=class extends tr{constructor(e,t,i){super(e,t,i)}};Va.prototype.ValueTypeName="string",Va.prototype.ValueBufferType=Array,Va.prototype.DefaultInterpolation=rn,Va.prototype.InterpolantFactoryMethodLinear=void 0,Va.prototype.InterpolantFactoryMethodSmooth=void 0;var pf=class extends tr{constructor(e,t,i,r){super(e,t,i,r)}};pf.prototype.ValueTypeName="vector";var mf=class{constructor(e,t,i){let r=this,a=!1,s=0,n=0,o,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){n++,a===!1&&r.onStart!==void 0&&r.onStart(h,s,n),a=!0},this.itemEnd=function(h){s++,r.onProgress!==void 0&&r.onProgress(h,s,n),s===n&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),o?o(h):h},this.setURLModifier=function(h){return o=h,this},this.addHandler=function(h,c){return l.push(h,c),this},this.removeHandler=function(h){let c=l.indexOf(h);return c!==-1&&l.splice(c,2),this},this.getHandler=function(h){for(let c=0,p=l.length;c<p;c+=2){let d=l[c],u=l[c+1];if(d.global&&(d.lastIndex=0),d.test(h))return u}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},ff=new mf,gf=class{constructor(e){this.manager=e===void 0?ff:e,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,a){i.load(e,r,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};gf.DEFAULT_MATERIAL_NAME="__DEFAULT";var Sy=new Bt,by=new P,wy=new P;var js=new P,qs=new gr,Ki=new P,jo=class extends Wi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Bt,this.projectionMatrix=new Bt,this.projectionMatrixInverse=new Bt,this.coordinateSystem=Fr,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(js,qs,Ki),Ki.x===1&&Ki.y===1&&Ki.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(js,qs,Ki.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(js,qs,Ki),Ki.x===1&&Ki.y===1&&Ki.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(js,qs,Ki.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},wr=new P,lh=new Ve,hh=new Ve,Ui=class extends jo{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ka*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ua*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ka*2*Math.atan(Math.tan(ua*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){wr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(wr.x,wr.y).multiplyScalar(-e/wr.z),wr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(wr.x,wr.y).multiplyScalar(-e/wr.z)}getViewSize(e,t){return this.getViewBounds(e,lh,hh),t.subVectors(hh,lh)}setViewOffset(e,t,i,r,a,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ua*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,a=-.5*r,s=this.view;if(this.view!==null&&this.view.enabled){let o=s.fullWidth,l=s.fullHeight;a+=s.offsetX*r/o,t-=s.offsetY*i/l,r*=s.width/o,i*=s.height/l}let n=this.filmOffset;n!==0&&(a+=e*n/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var qo=class extends jo{constructor(e=-1,t=1,i=1,r=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=i-e,s=i+e,n=r+t,o=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,s=a+l*this.view.width,n-=h*this.view.offsetY,o=n-h*this.view.height}this.projectionMatrix.makeOrthographic(a,s,n,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Ty=new Bt,Ay=new Bt,Ey=new Bt;var aa=-90,sa=1,Ro=class extends Wi{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ui(aa,sa,e,t);r.layers=this.layers,this.add(r);let a=new Ui(aa,sa,e,t);a.layers=this.layers,this.add(a);let s=new Ui(aa,sa,e,t);s.layers=this.layers,this.add(s);let n=new Ui(aa,sa,e,t);n.layers=this.layers,this.add(n);let o=new Ui(aa,sa,e,t);o.layers=this.layers,this.add(o);let l=new Ui(aa,sa,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,a,s,n,o]=t;for(let l of t)this.remove(l);if(e===2e3)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),n.up.set(0,1,0),n.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===2001)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),n.up.set(0,-1,0),n.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,s,n,o,l,h]=this.children,c=e.getRenderTarget(),p=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),u=e.xr.enabled;e.xr.enabled=!1;let f=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let x=!1;x=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(i,0,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,1,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,2,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,n),e.setRenderTarget(i,3,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,4,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=f,e.setRenderTarget(i,5,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(c,p,d),e.xr.enabled=u,i.texture.needsPMREMUpdate=!0}},vf=class extends Ui{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Cy=new P,Ry=new gr,Py=new P,Iy=new P,Ly=new P;var Dy=new P,Ny=new gr,Uy=new P,Fy=new P;var yf="\\[\\]\\.:\\/",xf=RegExp("[\\[\\]\\.:\\/]","g"),Yo="[^\\[\\]\\.:\\/]",_f="[^"+yf.replace("\\.","")+"]",Mf="((?:WC+[\\/:])*)".replace("WC",Yo),Sf="(WCOD+)?".replace("WCOD",_f),bf="(?:\\.(WC+)(?:\\[(.+)\\])?)?".replace("WC",Yo),wf="\\.(WC+)(?:\\[(.+)\\])?".replace("WC",Yo),Tf=RegExp("^"+Mf+Sf+bf+wf+"$"),Af=["material","materials","bones","map"],Ef=class{constructor(e,t,i){let r=i||ai.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=i.length;r!==a;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},ai=class la{constructor(t,i,r){this.path=i,this.parsedPath=r||la.parseTrackName(i),this.node=la.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,i,r){return t&&t.isAnimationObjectGroup?new la.Composite(t,i,r):new la(t,i,r)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(xf,"")}static parseTrackName(t){let i=Tf.exec(t);if(i===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let r={nodeName:i[2],objectName:i[3],objectIndex:i[4],propertyName:i[5],propertyIndex:i[6]},a=r.nodeName&&r.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){let s=r.nodeName.substring(a+1);Af.indexOf(s)!==-1&&(r.nodeName=r.nodeName.substring(0,a),r.objectName=s)}if(r.propertyName===null||r.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return r}static findNode(t,i){if(i===void 0||i===""||i==="."||i===-1||i===t.name||i===t.uuid)return t;if(t.skeleton){let r=t.skeleton.getBoneByName(i);if(r!==void 0)return r}if(t.children){let r=function(s){for(let n=0;n<s.length;n++){let o=s[n];if(o.name===i||o.uuid===i)return o;let l=r(o.children);if(l)return l}return null},a=r(t.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,i){t[i]=this.targetObject[this.propertyName]}_getValue_array(t,i){let r=this.resolvedProperty;for(let a=0,s=r.length;a!==s;++a)t[i++]=r[a]}_getValue_arrayElement(t,i){t[i]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,i){this.resolvedProperty.toArray(t,i)}_setValue_direct(t,i){this.targetObject[this.propertyName]=t[i]}_setValue_direct_setNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,i){let r=this.resolvedProperty;for(let a=0,s=r.length;a!==s;++a)r[a]=t[i++]}_setValue_array_setNeedsUpdate(t,i){let r=this.resolvedProperty;for(let a=0,s=r.length;a!==s;++a)r[a]=t[i++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,i){let r=this.resolvedProperty;for(let a=0,s=r.length;a!==s;++a)r[a]=t[i++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,i){this.resolvedProperty[this.propertyIndex]=t[i]}_setValue_arrayElement_setNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,i){this.resolvedProperty.fromArray(t,i)}_setValue_fromArray_setNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,i){this.bind(),this.getValue(t,i)}_setValue_unbound(t,i){this.bind(),this.setValue(t,i)}bind(){let t=this.node,i=this.parsedPath,r=i.objectName,a=i.propertyName,s=i.propertyIndex;if(t||(t=la.findNode(this.rootNode,i.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Pt("PropertyBinding: No target node found for track: "+this.path+".");return}if(r){let h=i.objectIndex;switch(r){case"materials":if(!t.material){Dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Dt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Dt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===h){h=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Dt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[r]===void 0){Dt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[r]}if(h!==void 0){if(t[h]===void 0){Dt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let n=t[a];if(n===void 0){let h=i.nodeName;Dt("PropertyBinding: Trying to update property for track: "+h+"."+a+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(a==="morphTargetInfluences"){if(!t.geometry){Dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=n,this.propertyIndex=s}else n.fromArray!==void 0&&n.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=n):Array.isArray(n)?(l=this.BindingType.EntireArray,this.resolvedProperty=n):this.propertyName=a;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ai.Composite=Ef,ai.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},ai.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},ai.prototype.GetterByBindingType=[ai.prototype._getValue_direct,ai.prototype._getValue_array,ai.prototype._getValue_arrayElement,ai.prototype._getValue_toArray],ai.prototype.SetterByBindingTypeAndVersioning=[[ai.prototype._setValue_direct,ai.prototype._setValue_direct_setNeedsUpdate,ai.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ai.prototype._setValue_array,ai.prototype._setValue_array_setNeedsUpdate,ai.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ai.prototype._setValue_arrayElement,ai.prototype._setValue_arrayElement_setNeedsUpdate,ai.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ai.prototype._setValue_fromArray,ai.prototype._setValue_fromArray_setNeedsUpdate,ai.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var By=new Float32Array(1);var uh=new Bt,zu=class{constructor(e,t,i=0,r=1/0){this.ray=new rs(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new ko,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Dt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return uh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(uh),this}intersectObject(e,t=!0,i=[]){return Po(e,this,i,t),i.sort(ch),i}intersectObjects(e,t=!0,i=[]){for(let r=0,a=e.length;r<a;r++)Po(e[r],this,i,t);return i.sort(ch),i}};function ch(e,t){return e.distance-t.distance}function Po(e,t,i,r){let a=!0;if(e.layers.test(t.layers)&&e.raycast(t,i)===!1&&(a=!1),a===!0&&r===!0){let s=e.children;for(let n=0,o=s.length;n<o;n++)Po(s[n],t,i,!0)}}var Oy=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,r){let a=this.elements;return a[0]=e,a[2]=t,a[1]=i,a[3]=r,this}},ky=new Ve;var zy=new P,Gy=new P,Hy=new P,Vy=new P,Wy=new P,Xy=new P,jy=new P;var qy=new P;var Yy=new P,Zy=new Bt,Jy=new Bt;var Ky=new P,$y=new jt,Qy=new jt;var ex=new P,tx=new P,ix=new P;var rx=new P,ax=new jo;var sx=new Ar;var nx=new P;function dh(e,t,i,r){let a=Cf(r);switch(i){case Ad:return e*t;case Ed:return e*t/a.components*a.byteLength;case Oh:return e*t/a.components*a.byteLength;case tn:return e*t*2/a.components*a.byteLength;case kh:return e*t*2/a.components*a.byteLength;case No:return e*t*3/a.components*a.byteLength;case da:return e*t*4/a.components*a.byteLength;case zh:return e*t*4/a.components*a.byteLength;case Cd:case Rd:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Pd:case Id:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Dd:case Ud:return Math.max(e,16)*Math.max(t,8)/4;case Ld:case Nd:return Math.max(e,8)*Math.max(t,8)/2;case Fd:case Bd:case kd:case zd:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Od:case Gd:case Hd:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Vd:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Wd:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Xd:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case jd:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case qd:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Yd:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Zd:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Jd:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Kd:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case $d:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Qd:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case ep:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case tp:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case ip:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case rp:case ap:case sp:return Math.ceil(e/4)*Math.ceil(t/4)*16;case np:case op:return Math.ceil(e/4)*Math.ceil(t/4)*8;case lp:case hp:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${i} format.`)}function Cf(e){switch(e){case pr:case Sd:return{byteLength:1,components:1};case Uh:case bd:case ir:return{byteLength:2,components:1};case Fh:case Bh:return{byteLength:2,components:4};case Ur:case wd:case dn:return{byteLength:4,components:1};case Td:case Do:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}})),typeof window<"u"&&(window.__THREE__?Pt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Gu(){let e=null,t=!1,i=null,r=null;function a(s,n){r=e.requestAnimationFrame(a),i(s,n)}return{start:function(){t!==!0&&i!==null&&e!==null&&(r=e.requestAnimationFrame(a),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(s){i=s},setContext:function(s){e=s}}}function Rf(e){let t=new WeakMap;function i(o,l){let h=o.array,c=o.usage,p=h.byteLength,d=e.createBuffer();e.bindBuffer(l,d),e.bufferData(l,h,c),o.onUploadCallback();let u;if(h instanceof Float32Array)u=e.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)u=e.HALF_FLOAT;else if(h instanceof Uint16Array)u=o.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(h instanceof Int16Array)u=e.SHORT;else if(h instanceof Uint32Array)u=e.UNSIGNED_INT;else if(h instanceof Int32Array)u=e.INT;else if(h instanceof Int8Array)u=e.BYTE;else if(h instanceof Uint8Array)u=e.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)u=e.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:u,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:p}}function r(o,l,h){let c=l.array,p=l.updateRanges;if(e.bindBuffer(h,o),p.length===0)e.bufferSubData(h,0,c);else{p.sort((u,f)=>u.start-f.start);let d=0;for(let u=1;u<p.length;u++){let f=p[d],x=p[u];x.start<=f.start+f.count+1?f.count=Math.max(f.count,x.start+x.count-f.start):(++d,p[d]=x)}p.length=d+1;for(let u=0,f=p.length;u<f;u++){let x=p[u];e.bufferSubData(h,x.start*c.BYTES_PER_ELEMENT,c,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function a(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(e.deleteBuffer(l.buffer),t.delete(o))}function n(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let c=t.get(o);(!c||c.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=t.get(o);if(h===void 0)t.set(o,i(o,l));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(h.buffer,o,l),h.version=o.version}}return{get:a,remove:s,update:n}}var Ht={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:"gl_FragColor = linearToOutputTexel( gl_FragColor );",colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
}`,lights_fragment_begin:`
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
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
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},ht={common:{diffuse:{value:new jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ft}},envmap:{envMap:{value:null},envMapRotation:{value:new Ft},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ft},normalScale:{value:new Ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new jt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0},uvTransform:{value:new Ft}},sprite:{diffuse:{value:new jt(16777215)},opacity:{value:1},center:{value:new Ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}}},er={basic:{uniforms:Mi([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.fog]),vertexShader:Ht.meshbasic_vert,fragmentShader:Ht.meshbasic_frag},lambert:{uniforms:Mi([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new jt(0)},envMapIntensity:{value:1}}]),vertexShader:Ht.meshlambert_vert,fragmentShader:Ht.meshlambert_frag},phong:{uniforms:Mi([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new jt(0)},specular:{value:new jt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ht.meshphong_vert,fragmentShader:Ht.meshphong_frag},standard:{uniforms:Mi([ht.common,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.roughnessmap,ht.metalnessmap,ht.fog,ht.lights,{emissive:{value:new jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag},toon:{uniforms:Mi([ht.common,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.gradientmap,ht.fog,ht.lights,{emissive:{value:new jt(0)}}]),vertexShader:Ht.meshtoon_vert,fragmentShader:Ht.meshtoon_frag},matcap:{uniforms:Mi([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,{matcap:{value:null}}]),vertexShader:Ht.meshmatcap_vert,fragmentShader:Ht.meshmatcap_frag},points:{uniforms:Mi([ht.points,ht.fog]),vertexShader:Ht.points_vert,fragmentShader:Ht.points_frag},dashed:{uniforms:Mi([ht.common,ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ht.linedashed_vert,fragmentShader:Ht.linedashed_frag},depth:{uniforms:Mi([ht.common,ht.displacementmap]),vertexShader:Ht.depth_vert,fragmentShader:Ht.depth_frag},normal:{uniforms:Mi([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,{opacity:{value:1}}]),vertexShader:Ht.meshnormal_vert,fragmentShader:Ht.meshnormal_frag},sprite:{uniforms:Mi([ht.sprite,ht.fog]),vertexShader:Ht.sprite_vert,fragmentShader:Ht.sprite_frag},background:{uniforms:{uvTransform:{value:new Ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ht.background_vert,fragmentShader:Ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ft}},vertexShader:Ht.backgroundCube_vert,fragmentShader:Ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ht.cube_vert,fragmentShader:Ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ht.equirect_vert,fragmentShader:Ht.equirect_frag},distance:{uniforms:Mi([ht.common,ht.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ht.distance_vert,fragmentShader:Ht.distance_frag},shadow:{uniforms:Mi([ht.lights,ht.fog,{color:{value:new jt(0)},opacity:{value:1}}]),vertexShader:Ht.shadow_vert,fragmentShader:Ht.shadow_frag}};er.physical={uniforms:Mi([er.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ft},clearcoatNormalScale:{value:new Ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ft},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ft},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ft},sheen:{value:0},sheenColor:{value:new jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ft},transmissionSamplerSize:{value:new Ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ft},attenuationDistance:{value:0},attenuationColor:{value:new jt(0)},specularColor:{value:new jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ft},anisotropyVector:{value:new Ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ft}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag};var Ys={r:0,b:0,g:0},Pf=new Bt,Hu=new Ft;Hu.set(-1,0,0,0,1,0,0,0,1);function If(e,t,i,r,a,s){let n=new jt(0),o=a===!0?0:1,l,h,c=null,p=0,d=null;function u(_){let w=_.isScene===!0?_.background:null;if(w&&w.isTexture){let M=_.backgroundBlurriness>0;w=t.get(w,M)}return w}function f(_){let w=!1,M=u(_);M===null?g(n,o):M&&M.isColor&&(g(M,1),w=!0);let E=e.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,s):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,s),(e.autoClear||w)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function x(_,w){let M=u(w);M&&M.isCubeTexture?(h===void 0&&(h=new vi(new fn(1,1,1),new ti({name:"BackgroundCubeMaterial",uniforms:ga(er.backgroundCube.uniforms),vertexShader:er.backgroundCube.vertexShader,fragmentShader:er.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,A,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),h.material.uniforms.envMap.value=M,h.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Pf.makeRotationFromEuler(w.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(Hu),h.material.toneMapped=qt.getTransfer(M.colorSpace)!==sn,(c!==M||p!==M.version||d!==e.toneMapping)&&(h.material.needsUpdate=!0,c=M,p=M.version,d=e.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new vi(new zr(2,2),new ti({name:"BackgroundMaterial",uniforms:ga(er.background.uniforms),vertexShader:er.background.vertexShader,fragmentShader:er.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=qt.getTransfer(M.colorSpace)!==sn,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(c!==M||p!==M.version||d!==e.toneMapping)&&(l.material.needsUpdate=!0,c=M,p=M.version,d=e.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function g(_,w){_.getRGB(Ys,Ou(e)),i.buffers.color.setClear(Ys.r,Ys.g,Ys.b,w,s)}function m(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return n},setClearColor:function(_,w=1){n.set(_),o=w,g(n,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,g(n,o)},render:f,addToRenderList:x,dispose:m}}function Lf(e,t){let i=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},a=d(null),s=a,n=!1;function o(L,z,ne,B,Z){let ae=!1,$=p(L,B,ne,z);s!==$&&(s=$,h(s.object)),ae=u(L,B,ne,Z),ae&&f(L,B,ne,Z),Z!==null&&t.update(Z,e.ELEMENT_ARRAY_BUFFER),(ae||n)&&(n=!1,M(L,z,ne,B),Z!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(Z).buffer))}function l(){return e.createVertexArray()}function h(L){return e.bindVertexArray(L)}function c(L){return e.deleteVertexArray(L)}function p(L,z,ne,B){let Z=B.wireframe===!0,ae=r[z.id];ae===void 0&&(ae={},r[z.id]=ae);let $=L.isInstancedMesh===!0?L.id:0,xe=ae[$];xe===void 0&&(xe={},ae[$]=xe);let te=xe[ne.id];te===void 0&&(te={},xe[ne.id]=te);let de=te[Z];return de===void 0&&(de=d(l()),te[Z]=de),de}function d(L){let z=[],ne=[],B=[];for(let Z=0;Z<i;Z++)z[Z]=0,ne[Z]=0,B[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:ne,attributeDivisors:B,object:L,attributes:{},index:null}}function u(L,z,ne,B){let Z=s.attributes,ae=z.attributes,$=0,xe=ne.getAttributes();for(let te in xe)if(xe[te].location>=0){let de=Z[te],fe=ae[te];if(fe===void 0&&(te==="instanceMatrix"&&L.instanceMatrix&&(fe=L.instanceMatrix),te==="instanceColor"&&L.instanceColor&&(fe=L.instanceColor)),de===void 0||de.attribute!==fe||fe&&de.data!==fe.data)return!0;$++}return s.attributesNum!==$||s.index!==B}function f(L,z,ne,B){let Z={},ae=z.attributes,$=0,xe=ne.getAttributes();for(let te in xe)if(xe[te].location>=0){let de=ae[te];de===void 0&&(te==="instanceMatrix"&&L.instanceMatrix&&(de=L.instanceMatrix),te==="instanceColor"&&L.instanceColor&&(de=L.instanceColor));let fe={};fe.attribute=de,de&&de.data&&(fe.data=de.data),Z[te]=fe,$++}s.attributes=Z,s.attributesNum=$,s.index=B}function x(){let L=s.newAttributes;for(let z=0,ne=L.length;z<ne;z++)L[z]=0}function g(L){m(L,0)}function m(L,z){let ne=s.newAttributes,B=s.enabledAttributes,Z=s.attributeDivisors;ne[L]=1,B[L]===0&&(e.enableVertexAttribArray(L),B[L]=1),Z[L]!==z&&(e.vertexAttribDivisor(L,z),Z[L]=z)}function _(){let L=s.newAttributes,z=s.enabledAttributes;for(let ne=0,B=z.length;ne<B;ne++)z[ne]!==L[ne]&&(e.disableVertexAttribArray(ne),z[ne]=0)}function w(L,z,ne,B,Z,ae,$){$===!0?e.vertexAttribIPointer(L,z,ne,Z,ae):e.vertexAttribPointer(L,z,ne,B,Z,ae)}function M(L,z,ne,B){x();let Z=B.attributes,ae=ne.getAttributes(),$=z.defaultAttributeValues;for(let xe in ae){let te=ae[xe];if(te.location>=0){let de=Z[xe];if(de===void 0&&(xe==="instanceMatrix"&&L.instanceMatrix&&(de=L.instanceMatrix),xe==="instanceColor"&&L.instanceColor&&(de=L.instanceColor)),de!==void 0){let fe=de.normalized,ot=de.itemSize,pe=t.get(de);if(pe===void 0)continue;let Ce=pe.buffer,Xe=pe.type,nt=pe.bytesPerElement,Ke=Xe===e.INT||Xe===e.UNSIGNED_INT||de.gpuType===1013;if(de.isInterleavedBufferAttribute){let De=de.data,_t=De.isInterleavedBuffer===!0?De.stride:De.itemSize,yt=de.offset;if(De.isInstancedInterleavedBuffer||De.isInstancedBufferAttribute){for(let tt=0;tt<te.locationSize;tt++)m(te.location+tt,De.meshPerAttribute);L.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=De.meshPerAttribute*De.count)}else for(let tt=0;tt<te.locationSize;tt++)g(te.location+tt);e.bindBuffer(e.ARRAY_BUFFER,Ce);for(let tt=0;tt<te.locationSize;tt++)w(te.location+tt,ot/te.locationSize,Xe,fe,_t*nt,(yt+ot/te.locationSize*tt)*nt,Ke)}else{if(de.isInstancedBufferAttribute){for(let De=0;De<te.locationSize;De++)m(te.location+De,de.meshPerAttribute);L.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let De=0;De<te.locationSize;De++)g(te.location+De);e.bindBuffer(e.ARRAY_BUFFER,Ce);for(let De=0;De<te.locationSize;De++)w(te.location+De,ot/te.locationSize,Xe,fe,ot*nt,ot/te.locationSize*De*nt,Ke)}}else if($!==void 0){let fe=$[xe];if(fe!==void 0)switch(fe.length){case 2:e.vertexAttrib2fv(te.location,fe);break;case 3:e.vertexAttrib3fv(te.location,fe);break;case 4:e.vertexAttrib4fv(te.location,fe);break;default:e.vertexAttrib1fv(te.location,fe)}}}}_()}function E(){C();for(let L in r){let z=r[L];for(let ne in z){let B=z[ne];for(let Z in B){let ae=B[Z];for(let $ in ae)c(ae[$].object),delete ae[$];delete B[Z]}}delete r[L]}}function A(L){if(r[L.id]===void 0)return;let z=r[L.id];for(let ne in z){let B=z[ne];for(let Z in B){let ae=B[Z];for(let $ in ae)c(ae[$].object),delete ae[$];delete B[Z]}}delete r[L.id]}function v(L){for(let z in r){let ne=r[z];for(let B in ne){let Z=ne[B];if(Z[L.id]===void 0)continue;let ae=Z[L.id];for(let $ in ae)c(ae[$].object),delete ae[$];delete Z[L.id]}}}function b(L){for(let z in r){let ne=r[z],B=L.isInstancedMesh===!0?L.id:0,Z=ne[B];if(Z!==void 0){for(let ae in Z){let $=Z[ae];for(let xe in $)c($[xe].object),delete $[xe];delete Z[ae]}delete ne[B],Object.keys(ne).length===0&&delete r[z]}}}function C(){O(),n=!0,s!==a&&(s=a,h(s.object))}function O(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:o,reset:C,resetDefaultState:O,dispose:E,releaseStatesOfGeometry:A,releaseStatesOfObject:b,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:g,disableUnusedAttributes:_}}function Df(e,t,i){let r;function a(l){r=l}function s(l,h){e.drawArrays(r,l,h),i.update(h,r,1)}function n(l,h,c){c!==0&&(e.drawArraysInstanced(r,l,h,c),i.update(h,r,c))}function o(l,h,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,l,0,h,0,c);let p=0;for(let d=0;d<c;d++)p+=h[d];i.update(p,r,1)}this.setMode=a,this.render=s,this.renderInstances=n,this.renderMultiDraw=o}function Nf(e,t,i,r){let a;function s(){if(a!==void 0)return a;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");a=e.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function n(v){return v===1023||r.convert(v)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function o(v){let b=v===1016&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==1009&&v!==1015&&!b&&r.convert(v)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=i.precision===void 0?"highp":i.precision,c=l(h);c!==h&&(Pt("WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let p=i.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.logarithmicDepthBuffer===!0&&p===!1;i.reversedDepthBuffer===!0&&p===!1&&Pt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),i.logarithmicDepthBuffer===!0&&p===!0&&Pt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),_=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),w=e.getParameter(e.MAX_VARYING_VECTORS),M=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),E=e.getParameter(e.MAX_SAMPLES),A=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:n,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:d,reversedDepthBuffer:p,maxTextures:u,maxVertexTextures:f,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:_,maxVaryings:w,maxFragmentUniforms:M,maxSamples:E,samples:A}}function Uf(e){let t=this,i=null,r=0,a=!1,s=!1,n=new Qi,o=new Ft,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,d){let u=p.length!==0||d||r!==0||a;return a=d,r=p.length,u},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(p,d){i=c(p,d,0)},this.setState=function(p,d,u){let f=p.clippingPlanes,x=p.clipIntersection,g=p.clipShadows,m=e.get(p);if(!a||f===null||f.length===0||s&&!g)s?c(null):h();else{let _=s?0:r,w=_*4,M=m.clippingState||null;l.value=M,M=c(f,d,w,u);for(let E=0;E!==w;++E)M[E]=i[E];m.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function h(){l.value!==i&&(l.value=i,l.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function c(p,d,u,f){let x=p===null?0:p.length,g=null;if(x!==0){if(g=l.value,f!==!0||g===null){let m=u+x*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<m)&&(g=new Float32Array(m));for(let w=0,M=u;w!==x;++w,M+=4)n.copy(p[w]).applyMatrix4(_,o),n.normal.toArray(g,M),g[M+3]=n.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}var Zo=class extends Ti{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new ru(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new fn(5,5,5),a=new ti({name:"CubemapFromEquirect",uniforms:ga(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:1,blending:0});a.uniforms.tEquirect.value=t;let s=new vi(r,a),n=t.minFilter;return t.minFilter===1008&&(t.minFilter=wi),new Ro(1,10,this).update(e,s),t.minFilter=n,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,i,r);e.setRenderTarget(a)}},ph=256,Ff=3,Bf=20,Vu=256,Wu=16,Of=3,kf=new P,zf=new jt,mh=class Xu{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ro(1,10,null),this._boxMesh=new vi(new fn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,i=0,r=.1,a=100,s={}){let{size:n=256,position:o=kf}=s,l=this._renderer;this._setSize(n);let h=this._allocateTarget(),c=this._getSourceTarget(!0);i>0&&(c.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,d=l.autoClearColor,u=l.autoClearDepth,f=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(zf));let g=new Ro(r,a,c);return g.position.copy(o),g.update(l,t),l.autoClear=p,l.autoClearColor=d,l.autoClearDepth=u,l.autoClearStencil=f,t.background=x,i>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(h,i)),this._applyPMREM(h),h}fromEquirectangular(t,i=null){return this._fromTexture(t,i)}fromCubemap(t,i=null){return this._fromTexture(t,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,i){return i>0?1-Math.sqrt(1-t/i):0}_setSize(t){this._cubeSize=Math.max(ph,Vh(t))}_fromTexture(t,i){t.mapping===301||t.mapping===302?this._setSize(t.image.length===0?ph:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let r=i||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(r),r}_allocateTarget(){let t=this._cubeSize,i=fh(t,!1,!1),r=Math.log2(t)-Ff;for(let a=0;a<=r;a++)i.texture.mipmaps.push({width:t>>a,height:t>>a});return i.texture.name="PMREM",i.texture.isPMREMTexture=!0,i}_getSourceTarget(t=!1){let i=this._cubeSize,r=this._sourceTarget;return(r===null||r.width!==i||t&&r.depthBuffer===!1)&&(r!==null&&r.dispose(),this._sourceTarget=fh(i,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,i,r){let a=this._boxMesh,s=this._cubeCamera;a.material=r,s.renderTarget=t,s.activeMipmapLevel=i;let n=t.width>>i;t.viewport.set(0,0,n,n),s.update(this._renderer,a),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let i;t.mapping===301||t.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=vh()),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=gh()),i=this._equirectMaterial),i.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,i)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Gf(),this._integrationMaterial=Hf());let i=this._cubeSize,r=t.texture.mipmaps.length-1,a=this._ggxMaterial.uniforms;a.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(i/Wu);for(let n=0;n<=r;n++){let o=Xu.lodToRoughness(n,r);if(n>r-Of)s.roughness.value=o,this._renderCube(t,n,this._integrationMaterial);else{let l=o>0?Math.log2(i)+.5*Math.log2(6/(Vu*o**4))+.5:0;a.roughness.value=o,a.lodBias.value=l,this._renderCube(t,n,this._ggxMaterial)}}}_blur(t,i){this._blurMaterial===null&&(this._blurMaterial=Vf());let r=this._blurMaterial,a=r.uniforms,s=this._sourceTarget;a.sigma.value=Math.min(i,Math.PI)/Math.SQRT2,a.envMap.value=s.texture,this._renderCube(t,0,r),a.envMap.value=t.texture,this._renderCube(s,0,r)}};function fh(e,t,i){return new Zo(e,{minFilter:cn,generateMipmaps:t,type:ir,colorSpace:To,depthBuffer:i})}function ns(e,t,i){return new ti({name:e,uniforms:t,vertexShader:Ht.cube_vert,fragmentShader:i,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Gf(){return ns("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Vu}u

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
	`)}function Hf(){return ns("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Wu}},`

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
	`)}function Vf(){return ns("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Bf}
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
	`)}function gh(){return ns("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function vh(){return ns("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Wf(e){let t=new WeakMap,i=new WeakMap,r=null;function a(d,u=!1){return d==null?null:u?n(d):s(d)}function s(d){if(d&&d.isTexture){let u=d.mapping;if(u===303||u===304){if(t.has(d)){let f=t.get(d).texture;return o(f,d.mapping)}{let f=d.image;if(f&&f.height>0){let x=new Zo(f.height);return x.fromEquirectangularTexture(e,d),t.set(d,x),d.addEventListener("dispose",h),o(x.texture,d.mapping)}return null}}}return d}function n(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let u=d.mapping,f=u===303||u===304,x=u===301||u===302;if(f||x){let g=i.get(d),m=g===void 0?0:g.texture.pmremVersion;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return r===null&&(r=new mh(e)),g=f?r.fromEquirectangular(d,g):r.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,i.set(d,g),g.texture;if(g!==void 0)return g.texture;{let _=d.image;return f&&_&&_.height>0||x&&_&&l(_)?(r===null&&(r=new mh(e)),g=f?r.fromEquirectangular(d):r.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,i.set(d,g),d.addEventListener("dispose",c),g.texture):null}}}return d}function o(d,u){return u===303?d.mapping=301:u===304&&(d.mapping=302),d}function l(d){let u=0;for(let f=0;f<6;f++)d[f]!==void 0&&u++;return u===6}function h(d){let u=d.target;u.removeEventListener("dispose",h);let f=t.get(u);f!==void 0&&(t.delete(u),f.dispose())}function c(d){let u=d.target;u.removeEventListener("dispose",c);let f=i.get(u);f!==void 0&&(i.delete(u),f.dispose())}function p(){t=new WeakMap,i=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:a,dispose:p}}function Xf(e){let t={};function i(r){if(t[r]!==void 0)return t[r];let a=e.getExtension(r);return t[r]=a,a}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){let a=i(r);return a===null&&Js("WebGLRenderer: "+r+" extension not supported."),a}}}function jf(e,t,i,r){let a={},s=new WeakMap,n=new FinalizationRegistry(f=>delete a[f]);function o(f){l(f.target)}function l(f){f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete a[f.id],n.unregister(f);let x=s.get(f);x&&(t.remove(x),s.delete(f)),r.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,i.memory.geometries--}function h(f,x){return a[x.id]===void 0&&(x.addEventListener("dispose",o),a[x.id]=new WeakRef(x),n.register(x,x.id,x),i.memory.geometries++),x}function c(f){let x=f.attributes;for(let g in x)t.update(x[g],e.ARRAY_BUFFER)}function p(f){let x=f.index,g=f.attributes.position,m=0;if(g===void 0)return;let _=x===null?g.array.length/3-1:x.array.length,w=new(g.count>=65535?Jh:Zh)(Math.ceil(_/3)*6,1),M=w.array;if(x!==null){let A=x.array;m=x.version;for(let v=0,b=0;v<_;v+=3){let C=A[v+0],O=A[v+1],L=A[v+2];M[b++]=C,M[b++]=O,M[b++]=O,M[b++]=L,M[b++]=L,M[b++]=C}}else{m=g.version;for(let A=0,v=0;A<_;A+=3){let b=A+0,C=A+1,O=A+2;M[v++]=b,M[v++]=C,M[v++]=C,M[v++]=O,M[v++]=O,M[v++]=b}}w.version=m;let E=s.get(f);E&&t.remove(E),s.set(f,w)}function d(f){let x=s.get(f);if(x){let g=f.index;g!==null&&x.version<g.version&&p(f)}else p(f);return s.get(f)}function u(){for(let f in a){let x=a[f].deref();x!==void 0&&l(x)}}return{get:h,update:c,getWireframeAttribute:d,dispose:u}}function qf(e,t,i){let r;function a(p){r=p}let s,n;function o(p){s=p.type,n=p.bytesPerElement}function l(p,d){e.drawElements(r,d,s,p*n),i.update(d,r,1)}function h(p,d,u){u!==0&&(e.drawElementsInstanced(r,d,s,p*n,u),i.update(d,r,u))}function c(p,d,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,d,0,s,p,0,u);let f=0;for(let x=0;x<u;x++)f+=d[x];i.update(f,r,1)}this.setMode=a,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=c}function Yf(e){let t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(s,n,o){switch(i.calls++,n){case e.TRIANGLES:i.triangles+=s/3*o;break;case e.LINES:i.lines+=s/2*o;break;case e.LINE_STRIP:i.lines+=o*(s-1);break;case e.LINE_LOOP:i.lines+=o*s;break;case e.POINTS:i.points+=o*s;break;default:Dt("WebGLInfo: Unknown draw mode:",n)}}function a(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:a,update:r}}function Zf(e,t,i){let r=new WeakMap,a=new Zt;function s(n,o,l){let h=n.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=c===void 0?0:c.length,d=r.get(o);if(d===void 0||d.count!==p){let C=function(){v.dispose(),r.delete(o),o.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();let u=o.morphAttributes.position!==void 0,f=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],w=0;u===!0&&(w=1),f===!0&&(w=2),x===!0&&(w=3);let M=o.attributes.position.count*w,E=1;M>t.maxTextureSize&&(E=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let A=new Float32Array(M*E*4*p),v=new Wh(A,M,E,p);v.type=dn,v.needsUpdate=!0;let b=w*4;for(let O=0;O<p;O++){let L=g[O],z=m[O],ne=_[O],B=M*E*4*O;for(let Z=0;Z<L.count;Z++){let ae=Z*b;u===!0&&(a.fromBufferAttribute(L,Z),A[B+ae+0]=a.x,A[B+ae+1]=a.y,A[B+ae+2]=a.z,A[B+ae+3]=0),f===!0&&(a.fromBufferAttribute(z,Z),A[B+ae+4]=a.x,A[B+ae+5]=a.y,A[B+ae+6]=a.z,A[B+ae+7]=0),x===!0&&(a.fromBufferAttribute(ne,Z),A[B+ae+8]=a.x,A[B+ae+9]=a.y,A[B+ae+10]=a.z,A[B+ae+11]=ne.itemSize===4?a.w:1)}}d={count:p,texture:v,size:new Ve(M,E)},r.set(o,d),o.addEventListener("dispose",C)}if(n.isInstancedMesh===!0&&n.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",n.morphTexture,i);else{let u=0;for(let x=0;x<h.length;x++)u+=h[x];let f=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(e,"morphTargetBaseInfluence",f),l.getUniforms().setValue(e,"morphTargetInfluences",h)}l.getUniforms().setValue(e,"morphTargetsTexture",d.texture,i),l.getUniforms().setValue(e,"morphTargetsTextureSize",d.size)}return{update:s}}function Jf(e,t,i,r,a){let s=new WeakMap;function n(h){let c=a.render.frame,p=h.geometry,d=t.get(h,p);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),s.get(h)!==c&&(i.update(h.instanceMatrix,e.ARRAY_BUFFER),h.instanceColor!==null&&i.update(h.instanceColor,e.ARRAY_BUFFER),s.set(h,c))),h.isSkinnedMesh){let u=h.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return d}function o(){s=new WeakMap}function l(h){let c=h.target;c.removeEventListener("dispose",l),r.releaseStatesOfObject(c),i.remove(c.instanceMatrix),c.instanceColor!==null&&i.remove(c.instanceColor)}return{update:n,dispose:o}}var Kf={1:"LINEAR_TONE_MAPPING",2:"REINHARD_TONE_MAPPING",3:"CINEON_TONE_MAPPING",4:"ACES_FILMIC_TONE_MAPPING",6:"AGX_TONE_MAPPING",7:"NEUTRAL_TONE_MAPPING",5:"CUSTOM_TONE_MAPPING"};function $f(e,t,i,r,a,s){let n=new Ti(t,i,{type:e,depthBuffer:a,stencilBuffer:s,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,h=null,c=new $t;c.setAttribute("position",new It([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new It([0,2,0,0,2,0],2));let p=new ef({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new vi(c,p),u=new qo(-1,1,1,-1,0,1),f=null,x=null,g=!1,m,_=null,w=[],M=!1;this.setSize=function(E,A){n.setSize(E,A),o!==null&&o.setSize(E,A),l!==null&&l.setSize(E,A);for(let v=0;v<w.length;v++){let b=w[v];b.setSize&&b.setSize(E,A)}},this.setEffects=function(E){w=E,M=w.length>0&&w[0].isRenderPass===!0;let A=n.width,v=n.height;w.length>0&&o===null&&(o=new Ti(A,v,{type:ir,depthBuffer:!1,stencilBuffer:!1}),l=new Ti(A,v,{type:ir,depthBuffer:!1,stencilBuffer:!1}));let b=a===!0&&w.some(C=>C.needsDepthTexture===!0);b!==(n.depthTexture!==null)&&(b===!0&&h===null&&(h=new ma(A,v),s===!0&&(h.format=en,h.type=Lo)),n.dispose(),n.depthTexture=b?h:null,n.resolveDepthBuffer=b,n.storeMultisampledDepthBuffer=b);for(let C=0;C<w.length;C++){let O=w[C];O.setSize&&O.setSize(A,v),b&&O.needsDepthTexture===!0&&O.setDepthTexture&&O.setDepthTexture(h)}},this.begin=function(E,A){if(g||E.toneMapping===0&&w.length===0)return!1;if(_=A,A!==null){let v=A.width,b=A.height;(n.width!==v||n.height!==b)&&this.setSize(v,b)}return M===!1&&E.setRenderTarget(n),m=E.toneMapping,E.toneMapping=0,!0},this.hasRenderPass=function(){return M},this.end=function(E,A){E.toneMapping=m,g=!0;let v=n,b=o;for(let C=0;C<w.length;C++){let O=w[C];O.enabled!==!1&&(O.render(E,b,v,A),O.needsSwap!==!1&&(v=b,b=b===o?l:o))}if(f!==E.outputColorSpace||x!==E.toneMapping){f=E.outputColorSpace,x=E.toneMapping,p.defines={},qt.getTransfer(f)==="srgb"&&(p.defines.SRGB_TRANSFER="");let C=Kf[x];C&&(p.defines[C]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=v.texture,E.setRenderTarget(_),E.render(d,u),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){n.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c.dispose(),p.dispose()}}var ju=new Fi,qu=new ma(1,1),Yu=new su(1),Zu=new Wh,Ju=new Fp,Ku=new ru,yh=[],xh=[],_h=new Float32Array(16),Mh=new Float32Array(9),Sh=new Float32Array(4);function ya(e,t,i){let r=e[0];if(r<=0||r>0)return e;let a=t*i,s=yh[a];if(s===void 0&&(s=new Float32Array(a),yh[a]=s),t!==0){r.toArray(s,0);for(let n=1,o=0;n!==t;++n)o+=i,e[n].toArray(s,o)}return s}function li(e,t){if(e.length!==t.length)return!1;for(let i=0,r=e.length;i<r;i++)if(e[i]!==t[i])return!1;return!0}function hi(e,t){for(let i=0,r=t.length;i<r;i++)e[i]=t[i]}function gn(e,t){let i=xh[t];i===void 0&&(i=new Int32Array(t),xh[t]=i);for(let r=0;r!==t;++r)i[r]=e.allocateTextureUnit();return i}function Qf(e,t){let i=this.cache;i[0]!==t&&(e.uniform1f(this.addr,t),i[0]=t)}function e0(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(li(i,t))return;e.uniform2fv(this.addr,t),hi(i,t)}}function t0(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(li(i,t))return;e.uniform3fv(this.addr,t),hi(i,t)}}function i0(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(li(i,t))return;e.uniform4fv(this.addr,t),hi(i,t)}}function r0(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(li(i,t))return;e.uniformMatrix2fv(this.addr,!1,t),hi(i,t)}else{if(li(i,r))return;Sh.set(r),e.uniformMatrix2fv(this.addr,!1,Sh),hi(i,r)}}function a0(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(li(i,t))return;e.uniformMatrix3fv(this.addr,!1,t),hi(i,t)}else{if(li(i,r))return;Mh.set(r),e.uniformMatrix3fv(this.addr,!1,Mh),hi(i,r)}}function s0(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(li(i,t))return;e.uniformMatrix4fv(this.addr,!1,t),hi(i,t)}else{if(li(i,r))return;_h.set(r),e.uniformMatrix4fv(this.addr,!1,_h),hi(i,r)}}function n0(e,t){let i=this.cache;i[0]!==t&&(e.uniform1i(this.addr,t),i[0]=t)}function o0(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(li(i,t))return;e.uniform2iv(this.addr,t),hi(i,t)}}function l0(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(li(i,t))return;e.uniform3iv(this.addr,t),hi(i,t)}}function h0(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(li(i,t))return;e.uniform4iv(this.addr,t),hi(i,t)}}function u0(e,t){let i=this.cache;i[0]!==t&&(e.uniform1ui(this.addr,t),i[0]=t)}function c0(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(li(i,t))return;e.uniform2uiv(this.addr,t),hi(i,t)}}function d0(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(li(i,t))return;e.uniform3uiv(this.addr,t),hi(i,t)}}function p0(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(li(i,t))return;e.uniform4uiv(this.addr,t),hi(i,t)}}function vn(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function m0(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a);let s;s=this.type===e.SAMPLER_2D_SHADOW?vn(qu):ju,i.setTexture2D(t||s,a)}function f0(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTexture3D(t||Ju,a)}function g0(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a);let s;s=this.type===e.SAMPLER_CUBE_SHADOW?vn(Yu):Ku,i.setTextureCube(t||s,a)}function v0(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTexture2DArray(t||Zu,a)}function y0(e){switch(e){case 5126:return Qf;case 35664:return e0;case 35665:return t0;case 35666:return i0;case 35674:return r0;case 35675:return a0;case 35676:return s0;case 5124:case 35670:return n0;case 35667:case 35671:return o0;case 35668:case 35672:return l0;case 35669:case 35673:return h0;case 5125:return u0;case 36294:return c0;case 36295:return d0;case 36296:return p0;case 35678:case 36198:case 36298:case 36306:case 35682:return m0;case 35679:case 36299:case 36307:return f0;case 35680:case 36300:case 36308:case 36293:return g0;case 36289:case 36303:case 36311:case 36292:return v0}}function x0(e,t){e.uniform1fv(this.addr,t)}function _0(e,t){let i=ya(t,this.size,2);e.uniform2fv(this.addr,i)}function M0(e,t){let i=ya(t,this.size,3);e.uniform3fv(this.addr,i)}function S0(e,t){let i=ya(t,this.size,4);e.uniform4fv(this.addr,i)}function b0(e,t){let i=ya(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,i)}function w0(e,t){let i=ya(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,i)}function T0(e,t){let i=ya(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,i)}function A0(e,t){e.uniform1iv(this.addr,t)}function E0(e,t){e.uniform2iv(this.addr,t)}function C0(e,t){e.uniform3iv(this.addr,t)}function R0(e,t){e.uniform4iv(this.addr,t)}function P0(e,t){e.uniform1uiv(this.addr,t)}function I0(e,t){e.uniform2uiv(this.addr,t)}function L0(e,t){e.uniform3uiv(this.addr,t)}function D0(e,t){e.uniform4uiv(this.addr,t)}function N0(e,t,i){let r=this.cache,a=t.length,s=gn(i,a);li(r,s)||(e.uniform1iv(this.addr,s),hi(r,s));let n;n=this.type===e.SAMPLER_2D_SHADOW?vn(qu):ju;for(let o=0;o!==a;++o)i.setTexture2D(t[o]||n,s[o])}function U0(e,t,i){let r=this.cache,a=t.length,s=gn(i,a);li(r,s)||(e.uniform1iv(this.addr,s),hi(r,s));for(let n=0;n!==a;++n)i.setTexture3D(t[n]||Ju,s[n])}function F0(e,t,i){let r=this.cache,a=t.length,s=gn(i,a);li(r,s)||(e.uniform1iv(this.addr,s),hi(r,s));let n;n=this.type===e.SAMPLER_CUBE_SHADOW?vn(Yu):Ku;for(let o=0;o!==a;++o)i.setTextureCube(t[o]||n,s[o])}function B0(e,t,i){let r=this.cache,a=t.length,s=gn(i,a);li(r,s)||(e.uniform1iv(this.addr,s),hi(r,s));for(let n=0;n!==a;++n)i.setTexture2DArray(t[n]||Zu,s[n])}function O0(e){switch(e){case 5126:return x0;case 35664:return _0;case 35665:return M0;case 35666:return S0;case 35674:return b0;case 35675:return w0;case 35676:return T0;case 5124:case 35670:return A0;case 35667:case 35671:return E0;case 35668:case 35672:return C0;case 35669:case 35673:return R0;case 5125:return P0;case 36294:return I0;case 36295:return L0;case 36296:return D0;case 35678:case 36198:case 36298:case 36306:case 35682:return N0;case 35679:case 36299:case 36307:return U0;case 35680:case 36300:case 36308:case 36293:return F0;case 36289:case 36303:case 36311:case 36292:return B0}}var k0=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=y0(t.type)}},z0=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=O0(t.type)}},G0=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let a=0,s=r.length;a!==s;++a){let n=r[a];n.setValue(e,t[n.id],i)}}},_o=/(\w+)(\])?(\[|\.)?/g;function bh(e,t){e.seq.push(t),e.map[t.id]=t}function H0(e,t,i){let r=e.name,a=r.length;for(_o.lastIndex=0;;){let s=_o.exec(r),n=_o.lastIndex,o=s[1],l=s[2]==="]",h=s[3];if(l&&(o|=0),h===void 0||h==="["&&n+2===a){bh(i,h===void 0?new k0(o,e,t):new z0(o,e,t));break}{let c=i.map[o];c===void 0&&(c=new G0(o),bh(i,c)),i=c}}}var Qs=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let n=e.getActiveUniform(t,s);H0(n,e.getUniformLocation(t,n.name),this)}let r=[],a=[];for(let s of this.seq)s.type===e.SAMPLER_2D_SHADOW||s.type===e.SAMPLER_CUBE_SHADOW||s.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(s):a.push(s);r.length>0&&(this.seq=r.concat(a))}setValue(e,t,i,r){let a=this.map[t];a!==void 0&&a.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let a=0,s=t.length;a!==s;++a){let n=t[a],o=i[n.id];o.needsUpdate!==!1&&n.setValue(e,o.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,a=e.length;r!==a;++r){let s=e[r];s.id in t&&i.push(s)}return i}};function wh(e,t,i){let r=e.createShader(t);return e.shaderSource(r,i),e.compileShader(r),r}var V0=37297,W0=0;function X0(e,t){let i=e.split(`
`),r=[],a=Math.max(t-6,0),s=Math.min(t+6,i.length);for(let n=a;n<s;n++){let o=n+1;r.push(`${o===t?">":" "} ${o}: ${i[n]}`)}return r.join(`
`)}var Th=new Ft;function j0(e){qt._getMatrix(Th,qt.workingColorSpace,e);let t=`mat3( ${Th.elements.map(i=>i.toFixed(4))} )`;switch(qt.getTransfer(e)){case an:return[t,"LinearTransferOETF"];case sn:return[t,"sRGBTransferOETF"];default:return Pt("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function Ah(e,t,i){let r=e.getShaderParameter(t,e.COMPILE_STATUS),a=(e.getShaderInfoLog(t)||"").trim();if(r&&a==="")return"";let s=/ERROR: 0:(\d+)/.exec(a);if(s){let n=parseInt(s[1]);return i.toUpperCase()+`

`+a+`

`+X0(e.getShaderSource(t),n)}return a}function q0(e,t){let i=j0(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${i[1]}( vec4( ${i[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Y0={1:"Linear",2:"Reinhard",3:"Cineon",4:"ACESFilmic",6:"AgX",7:"Neutral",5:"Custom"};function Z0(e,t){let i=Y0[t];return i===void 0?(Pt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}var Zs=new P;function J0(){return qt.getLuminanceCoefficients(Zs),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${Zs.x.toFixed(4)}, ${Zs.y.toFixed(4)}, ${Zs.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function K0(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ja).join(`
`)}function $0(e){let t=[];for(let i in e){let r=e[i];r!==!1&&t.push("#define "+i+" "+r)}return t.join(`
`)}function Q0(e,t){let i={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let a=0;a<r;a++){let s=e.getActiveAttrib(t,a),n=s.name,o=1;s.type===e.FLOAT_MAT2&&(o=2),s.type===e.FLOAT_MAT3&&(o=3),s.type===e.FLOAT_MAT4&&(o=4),i[n]={type:s.type,location:e.getAttribLocation(t,n),locationSize:o}}return i}function ja(e){return e!==""}function Eh(e,t){let i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ch(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var eg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Io(e){return e.replace(eg,tg)}function tg(e,t){let i=Ht[t];if(i===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Io(i)}var ig=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rh(e){return e.replace(ig,rg)}function rg(e,t,i,r){let a="";for(let s=parseInt(t);s<parseInt(i);s++)a+=r.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return a}function Ph(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var ag={1:"SHADOWMAP_TYPE_PCF",3:"SHADOWMAP_TYPE_VSM"};function sg(e){return ag[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ng={302:"ENVMAP_MODE_REFRACTION"};function og(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":ng[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var lg={0:"ENVMAP_BLENDING_MULTIPLY",1:"ENVMAP_BLENDING_MIX",2:"ENVMAP_BLENDING_ADD"};function hg(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":lg[e.combine]||"ENVMAP_BLENDING_NONE"}function ug(e,t,i,r){let a=e.getContext(),s=i.defines,n=i.vertexShader,o=i.fragmentShader,l=sg(i),h=i.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=og(i),p=hg(i),d=K0(i),u=$0(s),f=a.createProgram(),x,g,m=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(x=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,u].filter(ja).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,u].filter(ja).join(`
`),g.length>0&&(g+=`
`)):(x=[Ph(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,u,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+c:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+i.diffuseRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ja).join(`
`),g=[Ph(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,u,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+h:"",i.envMap?"#define "+c:"",i.envMap?"#define "+p:"",i.envMapPMREM?"#define ENVMAP_MAX_LOD "+i.envMapMaxLod+".0":"",i.envMapPMREM?"#define ENVMAP_SIZE "+i.envMapSize+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.retroreflection?"#define USE_RETROREFLECTION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping===0?"":"#define TONE_MAPPING",i.toneMapping===0?"":Ht.tonemapping_pars_fragment,i.toneMapping===0?"":Z0("toneMapping",i.toneMapping),i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",Ht.colorspace_pars_fragment,q0("linearToOutputTexel",i.outputColorSpace),J0(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(ja).join(`
`)),n=Io(n),n=Eh(n,i),n=Ch(n,i),o=Io(o),o=Eh(o,i),o=Ch(o,i),n=Rh(n),o=Rh(o),i.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",i.glslVersion==="300 es"?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion==="300 es"?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=m+x+n,w=m+g+o,M=wh(a,a.VERTEX_SHADER,_),E=wh(a,a.FRAGMENT_SHADER,w);a.attachShader(f,M),a.attachShader(f,E),i.index0AttributeName===void 0?i.hasPositionAttribute===!0&&a.bindAttribLocation(f,0,"position"):a.bindAttribLocation(f,0,i.index0AttributeName),a.linkProgram(f);function A(O){if(e.debug.checkShaderErrors){let L=a.getProgramInfoLog(f)||"",z=a.getShaderInfoLog(M)||"",ne=a.getShaderInfoLog(E)||"",B=L.trim(),Z=z.trim(),ae=ne.trim(),$=!0,xe=!0;if(a.getProgramParameter(f,a.LINK_STATUS)===!1)if($=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(a,f,M,E);else{let te=Ah(a,M,"vertex"),de=Ah(a,E,"fragment");Dt("WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(f,a.VALIDATE_STATUS)+`

Material Name: `+O.name+`
Material Type: `+O.type+`

Program Info Log: `+B+`
`+te+`
`+de)}else B===""?(Z===""||ae==="")&&(xe=!1):Pt("WebGLProgram: Program Info Log:",B);xe&&(O.diagnostics={runnable:$,programLog:B,vertexShader:{log:Z,prefix:x},fragmentShader:{log:ae,prefix:g}})}a.deleteShader(M),a.deleteShader(E),v=new Qs(a,f),b=Q0(a,f)}let v;this.getUniforms=function(){return v===void 0&&A(this),v};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let C=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=a.getProgramParameter(f,V0)),C},this.destroy=function(){r.releaseStatesOfProgram(this),a.deleteProgram(f),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=W0++,this.cacheKey=t,this.usedTimes=1,this.program=f,this.vertexShader=M,this.fragmentShader=E,this}var cg=0,dg=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new pg(e),t.set(e,i)),i}},pg=class{constructor(e){this.id=cg++,this.code=e,this.usedTimes=0}};function mg(e){return e===1030||e===37490||e===36285}function fg(e,t,i,r,a,s){let n=new ko,o=new dg,l=new Set,h=[],c=new Map,p=r.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(v){return l.add(v),v===0?"uv":`uv${v}`}function f(v,b,C,O,L,z){let ne=O.fog,B=L.geometry,Z=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?O.environment:null,ae=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,$=t.get(v.envMap||Z,ae),xe=d[v.type],te=r.precision;v.precision!==null&&(te=r.getMaxPrecision(v.precision),te!==v.precision&&Pt("WebGLProgram.getParameters:",v.precision,"not supported, using",te,"instead."));let de=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,fe=de===void 0?0:de.length,ot=0;B.morphAttributes.position!==void 0&&(ot=1),B.morphAttributes.normal!==void 0&&(ot=2),B.morphAttributes.color!==void 0&&(ot=3);let pe,Ce,Xe,nt;if(xe){let We=er[xe];pe=We.vertexShader,Ce=We.fragmentShader}else{pe=v.vertexShader,Ce=v.fragmentShader;let We=o.getVertexShaderStage(v),Ct=o.getFragmentShaderStage(v);o.update(v,We,Ct),Xe=We.id,nt=Ct.id}let Ke=e.getRenderTarget(),De=e.state.buffers.depth.getReversed(),_t=L.isInstancedMesh===!0,yt=L.isBatchedMesh===!0,tt=!!v.map,Ut=!!v.matcap,Pe=!!$,Be=Pe&&$.isPMREMTexture===!0,Oe=!!v.aoMap,Q=!!v.lightMap,$e=!!v.bumpMap&&v.wireframe===!1,ct=!!v.normalMap,gt=!!v.displacementMap,Et=!!v.emissiveMap,Lt=!!v.metalnessMap,Wt=!!v.roughnessMap,W=v.anisotropy>0,Kt=v.clearcoat>0,wt=v.diffuseRoughness>0,Yt=v.dispersion>0,Ze=v.retroreflectivity>0,Xt=v.iridescence>0,vt=v.sheen>0,Mt=v.transmission>0,N=W&&!!v.anisotropyMap,T=Kt&&!!v.clearcoatMap,y=Kt&&!!v.clearcoatNormalMap,R=Kt&&!!v.clearcoatRoughnessMap,j=wt&&!!v.diffuseRoughnessMap,H=Xt&&!!v.iridescenceMap,X=Xt&&!!v.iridescenceThicknessMap,J=vt&&!!v.sheenColorMap,U=vt&&!!v.sheenRoughnessMap,Y=!!v.specularMap,_e=!!v.specularColorMap,I=!!v.specularIntensityMap,K=Mt&&!!v.transmissionMap,ue=Mt&&!!v.thicknessMap,me=!!v.gradientMap,ye=!!v.alphaMap,be=v.alphaTest>0,Ge=!!v.alphaHash,ge=!!v.extensions,Re=0;v.toneMapped&&(Ke===null||Ke.isXRRenderTarget===!0)&&(Re=e.toneMapping);let je=Be?$.isCompressedCubeTexture?$.image[0].mipmaps:$.mipmaps:null,Qe={shaderID:xe,shaderType:v.type,shaderName:v.name,vertexShader:pe,fragmentShader:Ce,defines:v.defines,customVertexShaderID:Xe,customFragmentShaderID:nt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:te,batching:yt,batchingColor:yt&&L._colorsTexture!==null,instancing:_t,instancingColor:_t&&L.instanceColor!==null,instancingMorph:_t&&L.morphTexture!==null,outputColorSpace:Ke===null?e.outputColorSpace:Ke.isXRRenderTarget===!0?Ke.texture.colorSpace:qt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:tt,matcap:Ut,envMap:Pe,envMapMode:Pe&&$.mapping,envMapPMREM:Be,envMapMaxLod:Be?je.length-1:null,envMapSize:Be?je[0].width:null,aoMap:Oe,lightMap:Q,bumpMap:$e,normalMap:ct,displacementMap:gt,emissiveMap:Et,normalMapObjectSpace:ct&&v.normalMapType===1,normalMapTangentSpace:ct&&v.normalMapType===0,packedNormalMap:ct&&v.normalMapType===0&&mg(v.normalMap.format),metalnessMap:Lt,roughnessMap:Wt,anisotropy:W,anisotropyMap:N,clearcoat:Kt,clearcoatMap:T,clearcoatNormalMap:y,clearcoatRoughnessMap:R,diffuseRoughness:wt,diffuseRoughnessMap:j,dispersion:Yt,retroreflection:Ze,iridescence:Xt,iridescenceMap:H,iridescenceThicknessMap:X,sheen:vt,sheenColorMap:J,sheenRoughnessMap:U,specularMap:Y,specularColorMap:_e,specularIntensityMap:I,transmission:Mt,transmissionMap:K,thicknessMap:ue,gradientMap:me,opaque:v.transparent===!1&&v.blending===1&&v.alphaToCoverage===!1,alphaMap:ye,alphaTest:be,alphaHash:Ge,combine:v.combine,mapUv:tt&&u(v.map.channel),aoMapUv:Oe&&u(v.aoMap.channel),lightMapUv:Q&&u(v.lightMap.channel),bumpMapUv:$e&&u(v.bumpMap.channel),normalMapUv:ct&&u(v.normalMap.channel),displacementMapUv:gt&&u(v.displacementMap.channel),emissiveMapUv:Et&&u(v.emissiveMap.channel),metalnessMapUv:Lt&&u(v.metalnessMap.channel),roughnessMapUv:Wt&&u(v.roughnessMap.channel),anisotropyMapUv:N&&u(v.anisotropyMap.channel),clearcoatMapUv:T&&u(v.clearcoatMap.channel),clearcoatNormalMapUv:y&&u(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:R&&u(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:j&&u(v.diffuseRoughnessMap.channel),iridescenceMapUv:H&&u(v.iridescenceMap.channel),iridescenceThicknessMapUv:X&&u(v.iridescenceThicknessMap.channel),sheenColorMapUv:J&&u(v.sheenColorMap.channel),sheenRoughnessMapUv:U&&u(v.sheenRoughnessMap.channel),specularMapUv:Y&&u(v.specularMap.channel),specularColorMapUv:_e&&u(v.specularColorMap.channel),specularIntensityMapUv:I&&u(v.specularIntensityMap.channel),transmissionMapUv:K&&u(v.transmissionMap.channel),thicknessMapUv:ue&&u(v.thicknessMap.channel),alphaMapUv:ye&&u(v.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(ct||W),vertexNormals:!!B.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!B.attributes.uv&&(tt||ye),fog:!!ne,useFog:v.fog===!0,fogExp2:!!ne&&ne.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||B.attributes.normal===void 0&&ct===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:De,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:fe,morphTextureStride:ot,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:z.filter(We=>We.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:v.dithering,shadowMapEnabled:e.shadowMap.enabled&&C.length>0,shadowMapType:e.shadowMap.type,toneMapping:Re,decodeVideoTexture:tt&&v.map.isVideoTexture===!0&&qt.getTransfer(v.map.colorSpace)==="srgb",decodeVideoTextureEmissive:Et&&v.emissiveMap.isVideoTexture===!0&&qt.getTransfer(v.emissiveMap.colorSpace)==="srgb",premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===2,flipSided:v.side===1,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:ge&&v.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ge&&v.extensions.multiDraw===!0||yt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Qe.vertexUv1s=l.has(1),Qe.vertexUv2s=l.has(2),Qe.vertexUv3s=l.has(3),l.clear(),Qe}function x(v){let b=[];if(v.shaderID?b.push(v.shaderID):(b.push(v.customVertexShaderID),b.push(v.customFragmentShaderID)),v.defines!==void 0)for(let C in v.defines)b.push(C),b.push(v.defines[C]);return v.isRawShaderMaterial===!1&&(g(b,v),m(b,v),b.push(e.outputColorSpace)),b.push(v.customProgramCacheKey),b.join()}function g(v,b){v.push(b.precision),v.push(b.outputColorSpace),v.push(b.envMapMode),v.push(b.envMapPMREM),v.push(b.envMapMaxLod),v.push(b.envMapSize),v.push(b.mapUv),v.push(b.alphaMapUv),v.push(b.lightMapUv),v.push(b.aoMapUv),v.push(b.bumpMapUv),v.push(b.normalMapUv),v.push(b.displacementMapUv),v.push(b.emissiveMapUv),v.push(b.metalnessMapUv),v.push(b.roughnessMapUv),v.push(b.anisotropyMapUv),v.push(b.clearcoatMapUv),v.push(b.clearcoatNormalMapUv),v.push(b.clearcoatRoughnessMapUv),v.push(b.diffuseRoughnessMapUv),v.push(b.iridescenceMapUv),v.push(b.iridescenceThicknessMapUv),v.push(b.sheenColorMapUv),v.push(b.sheenRoughnessMapUv),v.push(b.specularMapUv),v.push(b.specularColorMapUv),v.push(b.specularIntensityMapUv),v.push(b.transmissionMapUv),v.push(b.thicknessMapUv),v.push(b.combine),v.push(b.fogExp2),v.push(b.sizeAttenuation),v.push(b.morphTargetsCount),v.push(b.numSunLights),v.push(b.numDirLights),v.push(b.numPointLights),v.push(b.numSpotLights),v.push(b.numSpotLightMaps),v.push(b.numHemiLights),v.push(b.numRectAreaLights),v.push(b.numSunLightShadows),v.push(b.numDirLightShadows),v.push(b.numPointLightShadows),v.push(b.numSpotLightShadows),v.push(b.numSpotLightShadowsWithMaps),v.push(b.numLightProbes),v.push(b.numLightProbeGrids),v.push(b.shadowMapType),v.push(b.toneMapping),v.push(b.numClippingPlanes),v.push(b.numClipIntersection),v.push(b.depthPacking)}function m(v,b){n.disableAll(),b.instancing&&n.enable(0),b.instancingColor&&n.enable(1),b.instancingMorph&&n.enable(2),b.matcap&&n.enable(3),b.envMap&&n.enable(4),b.normalMapObjectSpace&&n.enable(5),b.normalMapTangentSpace&&n.enable(6),b.clearcoat&&n.enable(7),b.iridescence&&n.enable(8),b.alphaTest&&n.enable(9),b.vertexColors&&n.enable(10),b.vertexAlphas&&n.enable(11),b.vertexUv1s&&n.enable(12),b.vertexUv2s&&n.enable(13),b.vertexUv3s&&n.enable(14),b.vertexTangents&&n.enable(15),b.anisotropy&&n.enable(16),b.alphaHash&&n.enable(17),b.batching&&n.enable(18),b.dispersion&&n.enable(19),b.retroreflection&&n.enable(24),b.diffuseRoughness&&n.enable(25),b.batchingColor&&n.enable(20),b.gradientMap&&n.enable(21),b.packedNormalMap&&n.enable(22),b.vertexNormals&&n.enable(23),v.push(n.mask),n.disableAll(),b.fog&&n.enable(0),b.useFog&&n.enable(1),b.flatShading&&n.enable(2),b.logarithmicDepthBuffer&&n.enable(3),b.reversedDepthBuffer&&n.enable(4),b.skinning&&n.enable(5),b.morphTargets&&n.enable(6),b.morphNormals&&n.enable(7),b.morphColors&&n.enable(8),b.premultipliedAlpha&&n.enable(9),b.shadowMapEnabled&&n.enable(10),b.doubleSided&&n.enable(11),b.flipSided&&n.enable(12),b.useDepthPacking&&n.enable(13),b.dithering&&n.enable(14),b.transmission&&n.enable(15),b.sheen&&n.enable(16),b.opaque&&n.enable(17),b.pointsUvs&&n.enable(18),b.decodeVideoTexture&&n.enable(19),b.decodeVideoTextureEmissive&&n.enable(20),b.alphaToCoverage&&n.enable(21),b.numLightProbeGrids>0&&n.enable(22),b.hasPositionAttribute&&n.enable(23),v.push(n.mask)}function _(v){let b=d[v.type],C;if(b){let O=er[b];C=Km.clone(O.uniforms)}else C=v.uniforms;return C}function w(v,b){let C=c.get(b);return C===void 0?(C=new ug(e,b,v,a),h.push(C),c.set(b,C)):++C.usedTimes,C}function M(v){if(--v.usedTimes===0){let b=h.indexOf(v);h[b]=h[h.length-1],h.pop(),c.delete(v.cacheKey),v.destroy()}}function E(v){o.remove(v)}function A(){o.dispose()}return{getParameters:f,getProgramCacheKey:x,getUniforms:_,acquireProgram:w,releaseProgram:M,releaseShaderCache:E,programs:h,dispose:A}}function gg(){let e=new WeakMap;function t(n){return e.has(n)}function i(n){let o=e.get(n);return o===void 0&&(o={},e.set(n,o)),o}function r(n){e.delete(n)}function a(n,o,l){e.get(n)[o]=l}function s(){e=new WeakMap}return{has:t,get:i,remove:r,update:a,dispose:s}}function vg(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Ih(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Lh(){let e=[],t=0,i=[],r=[],a=[];function s(){t=0,i.length=0,r.length=0,a.length=0}function n(d){let u=0;return d.isInstancedMesh&&(u+=2),d.isSkinnedMesh&&(u+=1),u}function o(d,u,f,x,g,m){let _=e[t];return _===void 0?(_={id:d.id,object:d,geometry:u,material:f,materialVariant:n(d),groupOrder:x,renderOrder:d.renderOrder,z:g,group:m},e[t]=_):(_.id=d.id,_.object=d,_.geometry=u,_.material=f,_.materialVariant=n(d),_.groupOrder=x,_.renderOrder=d.renderOrder,_.z=g,_.group=m),t++,_}function l(d,u,f,x,g,m,_){_.reversedDepth===!0&&(g=-g);let w=o(d,u,f,x,g,m);f.transmission>0?r.push(w):f.transparent===!0?a.push(w):i.push(w)}function h(d,u,f,x,g,m){let _=o(d,u,f,x,g,m);f.transmission>0?r.unshift(_):f.transparent===!0?a.unshift(_):i.unshift(_)}function c(d,u){i.length>1&&i.sort(d||vg),r.length>1&&r.sort(u||Ih),a.length>1&&a.sort(u||Ih)}function p(){for(let d=t,u=e.length;d<u;d++){let f=e[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:i,transmissive:r,transparent:a,init:s,push:l,unshift:h,finish:p,sort:c}}function yg(){let e=new WeakMap;function t(r,a){let s=e.get(r),n;return s===void 0?(n=new Lh,e.set(r,[n])):a>=s.length?(n=new Lh,s.push(n)):n=s[a],n}function i(){e=new WeakMap}return{get:t,dispose:i}}function xg(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={direction:new P,color:new jt};break;case"SpotLight":i={position:new P,direction:new P,color:new jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new P,color:new jt,distance:0,decay:0};break;case"HemisphereLight":i={direction:new P,skyColor:new jt,groundColor:new jt};break;case"RectAreaLight":i={color:new jt,position:new P,halfWidth:new P,halfHeight:new P}}return e[t.id]=i,i}}}function _g(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=i,i}}}var Mg=0;function Sg(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function bg(e){let t=new xg,i=_g(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)r.probe.push(new P);let a=new P,s=new Bt,n=new Bt;function o(h){let c=0,p=0,d=0;for(let z=0;z<9;z++)r.probe[z].set(0,0,0);let u=0,f=0,x=0,g=0,m=0,_=0,w=0,M=0,E=0,A=0,v=0,b=0,C=0,O=0;h.sort(Sg);for(let z=0,ne=h.length;z<ne;z++){let B=h[z],Z=B.color,ae=B.intensity,$=B.distance,xe=null;if(B.shadow&&B.shadow.map&&(xe=B.shadow.map.texture.format===1030?B.shadow.map.texture:B.shadow.map.depthTexture||B.shadow.map.texture),B.isAmbientLight)c+=Z.r*ae,p+=Z.g*ae,d+=Z.b*ae;else if(B.isLightProbe){for(let te=0;te<9;te++)r.probe[te].addScaledVector(B.sh.coefficients[te],ae);O++}else if(B.isSunLight){let te=t.get(B);if(te.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let de=B.shadow,fe=i.get(B);fe.shadowIntensity=de.intensity,fe.shadowBias=de.bias,fe.shadowNormalBias=de.normalBias,fe.shadowRadius=de.radius,fe.shadowMapSize.copy(de.mapSize).multiply(de.getFrameExtents()),r.sunShadow[f]=fe,r.sunShadowMap[f]=xe;let ot=de.getViewportCount();for(let pe=0;pe<ot;pe++)r.sunShadowMatrix[x+pe]=de.getMatrix(pe),r.sunShadowCascade[x+pe]=de._cascadeData[pe];x+=ot,f++}r.sun[u]=te,u++}else if(B.isDirectionalLight){let te=t.get(B);if(te.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let de=B.shadow,fe=i.get(B);fe.shadowIntensity=de.intensity,fe.shadowBias=de.bias,fe.shadowNormalBias=de.normalBias,fe.shadowRadius=de.radius,fe.shadowMapSize=de.mapSize,r.directionalShadow[g]=fe,r.directionalShadowMap[g]=xe,r.directionalShadowMatrix[g]=B.shadow.matrix,E++}r.directional[g]=te,g++}else if(B.isSpotLight){let te=t.get(B);te.position.setFromMatrixPosition(B.matrixWorld),te.color.copy(Z).multiplyScalar(ae),te.distance=$,te.coneCos=Math.cos(B.angle),te.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),te.decay=B.decay,r.spot[_]=te;let de=B.shadow;if(B.map&&(r.spotLightMap[b]=B.map,b++,de.updateMatrices(B),B.castShadow&&C++),r.spotLightMatrix[_]=de.matrix,B.castShadow){let fe=i.get(B);fe.shadowIntensity=de.intensity,fe.shadowBias=de.bias,fe.shadowNormalBias=de.normalBias,fe.shadowRadius=de.radius,fe.shadowMapSize=de.mapSize,r.spotShadow[_]=fe,r.spotShadowMap[_]=xe,v++}_++}else if(B.isRectAreaLight){let te=t.get(B);te.color.copy(Z).multiplyScalar(ae),te.halfWidth.set(B.width*.5,0,0),te.halfHeight.set(0,B.height*.5,0),r.rectArea[w]=te,w++}else if(B.isPointLight){let te=t.get(B);if(te.color.copy(B.color).multiplyScalar(B.intensity),te.distance=B.distance,te.decay=B.decay,B.castShadow){let de=B.shadow,fe=i.get(B);fe.shadowIntensity=de.intensity,fe.shadowBias=de.bias,fe.shadowNormalBias=de.normalBias,fe.shadowRadius=de.radius,fe.shadowMapSize=de.mapSize,fe.shadowCameraNear=de.camera.near,fe.shadowCameraFar=de.camera.far,r.pointShadow[m]=fe,r.pointShadowMap[m]=xe,r.pointShadowMatrix[m]=B.shadow.matrix,A++}r.point[m]=te,m++}else if(B.isHemisphereLight){let te=t.get(B);te.skyColor.copy(B.color).multiplyScalar(ae),te.groundColor.copy(B.groundColor).multiplyScalar(ae),r.hemi[M]=te,M++}}w>0&&(e.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=ht.LTC_FLOAT_1,r.rectAreaLTC2=ht.LTC_FLOAT_2):(r.rectAreaLTC1=ht.LTC_HALF_1,r.rectAreaLTC2=ht.LTC_HALF_2)),r.ambient[0]=c,r.ambient[1]=p,r.ambient[2]=d;let L=r.hash;(L.sunLength!==u||L.directionalLength!==g||L.pointLength!==m||L.spotLength!==_||L.rectAreaLength!==w||L.hemiLength!==M||L.numSunShadows!==f||L.numDirectionalShadows!==E||L.numPointShadows!==A||L.numSpotShadows!==v||L.numSpotMaps!==b||L.numLightProbes!==O)&&(r.sun.length=u,r.directional.length=g,r.spot.length=_,r.rectArea.length=w,r.point.length=m,r.hemi.length=M,r.sunShadow.length=f,r.sunShadowMap.length=f,r.sunShadowMatrix.length=x,r.sunShadowCascade.length=x,r.directionalShadow.length=E,r.directionalShadowMap.length=E,r.directionalShadowMatrix.length=E,r.pointShadow.length=A,r.pointShadowMap.length=A,r.pointShadowMatrix.length=A,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+b-C,r.spotLightMap.length=b,r.numSpotLightShadowsWithMaps=C,r.numLightProbes=O,L.sunLength=u,L.directionalLength=g,L.pointLength=m,L.spotLength=_,L.rectAreaLength=w,L.hemiLength=M,L.numSunShadows=f,L.numDirectionalShadows=E,L.numPointShadows=A,L.numSpotShadows=v,L.numSpotMaps=b,L.numLightProbes=O,r.version=Mg++)}function l(h,c){let p=0,d=0,u=0,f=0,x=0,g=0,m=c.matrixWorldInverse;for(let _=0,w=h.length;_<w;_++){let M=h[_];if(M.isSunLight){let E=r.sun[p];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(m),p++}else if(M.isDirectionalLight){let E=r.directional[d];E.direction.setFromMatrixPosition(M.matrixWorld),a.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(a),E.direction.transformDirection(m),d++}else if(M.isSpotLight){let E=r.spot[f];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(m),E.direction.setFromMatrixPosition(M.matrixWorld),a.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(a),E.direction.transformDirection(m),f++}else if(M.isRectAreaLight){let E=r.rectArea[x];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(m),n.identity(),s.copy(M.matrixWorld),s.premultiply(m),n.extractRotation(s),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),E.halfWidth.applyMatrix4(n),E.halfHeight.applyMatrix4(n),x++}else if(M.isPointLight){let E=r.point[u];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(m),u++}else if(M.isHemisphereLight){let E=r.hemi[g];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:r}}function Dh(e){let t=new bg(e),i=[],r=[],a=[];function s(p){c.camera=p,i.length=0,r.length=0,a.length=0}function n(p){p.isLightProbeGrid?a.push(p):i.push(p)}function o(p){r.push(p)}function l(){t.setup(i),a.sort((p,d)=>p.priority-d.priority||p.id-d.id)}function h(p){t.setupView(i,p)}let c={lightsArray:i,shadowsArray:r,lightProbeGridArray:a,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:c,setupLights:l,setupLightsView:h,pushLight:n,pushShadow:o}}function wg(e){let t=new WeakMap;function i(a,s=0){let n=t.get(a),o;return n===void 0?(o=new Dh(e),t.set(a,[o])):s>=n.length?(o=new Dh(e),n.push(o)):o=n[s],o}function r(){t=new WeakMap}return{get:i,dispose:r}}var Tg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ag=`uniform sampler2D shadow_pass;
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
}`,Eg=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],Cg=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],Nh=new Bt,Wa=new P,Mo=new P;function Rg(e,t,i){let r=new $a,a=new Ve,s=new Ve,n=new Zt,o=new tf,l=new rf,h={},c=i.maxTextureSize,p={0:1,1:0,2:2},d=new ti({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ve},radius:{value:4}},vertexShader:Tg,fragmentShader:Ag}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let f=new $t;f.setAttribute("position",new ei(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new vi(f,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let m=this.type;this.render=function(A,v,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;this.type===2&&(Pt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=1);let C=e.getRenderTarget(),O=e.getActiveCubeFace(),L=e.getActiveMipmapLevel(),z=e.state;z.setBlending(0),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let ne=m!==this.type;ne&&v.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(Z=>Z.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,Z=A.length;B<Z;B++){let ae=A[B],$=ae.shadow;if($===void 0){Pt("WebGLShadowMap:",ae,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;a.copy($.mapSize);let xe=$.getFrameExtents();a.multiply(xe),s.copy($.mapSize),(a.x>c||a.y>c)&&(a.x>c&&(s.x=Math.floor(c/xe.x),a.x=s.x*xe.x,$.mapSize.x=s.x),a.y>c&&(s.y=Math.floor(c/xe.y),a.y=s.y*xe.y,$.mapSize.y=s.y));let te=e.state.buffers.depth.getReversed();if($.camera._reversedDepth=te,$.map===null||ne===!0){if($.map!==null&&($.map.depthTexture!==null&&($.map.depthTexture.dispose(),$.map.depthTexture=null),$.map.dispose()),this.type===3){if(ae.isPointLight){Pt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}$.map=new Ti(a.x,a.y,{format:tn,type:ir,minFilter:wi,magFilter:wi,generateMipmaps:!1}),$.map.texture.name=ae.name+".shadowMap",$.map.depthTexture=new ma(a.x,a.y,dn),$.map.depthTexture.name=ae.name+".shadowMapDepth",$.map.depthTexture.format=Ja,$.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=Si,$.map.depthTexture.magFilter=Si}else ae.isPointLight?($.map=new Zo(a.x),$.map.depthTexture=new su(a.x,Ur)):($.map=new Ti(a.x,a.y),$.map.depthTexture=new ma(a.x,a.y,Ur)),$.map.depthTexture.name=ae.name+".shadowMap",$.map.depthTexture.format=Ja,this.type===1?($.map.depthTexture.compareFunction=te?518:515,$.map.depthTexture.minFilter=wi,$.map.depthTexture.magFilter=wi):($.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=Si,$.map.depthTexture.magFilter=Si);$.camera.updateProjectionMatrix()}$.map.isWebGLCubeRenderTarget!==!0&&($.map.width!==a.x||$.map.height!==a.y)&&$.map.setSize(a.x,a.y);let de=$.map.isWebGLCubeRenderTarget?6:$.getViewportCount();ae.isPointLight!==!0&&$.updateMatrices(ae,b);let fe=$.camera.layers.mask&4294967294?$.camera.layers:b.layers;for(let ot=0;ot<de;ot++){let pe=$.getCamera(ot);if(ae.isPointLight){let Ce=$.camera,Xe=$.matrix,nt=ae.distance||Ce.far;nt!==Ce.far&&(Ce.far=nt,Ce.updateProjectionMatrix()),Wa.setFromMatrixPosition(ae.matrixWorld),Ce.position.copy(Wa),Mo.copy(Ce.position),Mo.add(Eg[ot]),Ce.up.copy(Cg[ot]),Ce.lookAt(Mo),Ce.updateMatrixWorld(),Xe.makeTranslation(-Wa.x,-Wa.y,-Wa.z),Nh.multiplyMatrices(Ce.projectionMatrix,Ce.matrixWorldInverse),$._frustum.setFromProjectionMatrix(Nh,Ce.coordinateSystem,Ce.reversedDepth)}if($.map.isWebGLCubeRenderTarget)e.setRenderTarget($.map,ot),e.clear();else{ot===0&&(e.setRenderTarget($.map),e.clear());let Ce=$.getViewport(ot);n.set(s.x*Ce.x,s.y*Ce.y,s.x*Ce.z,s.y*Ce.w),z.viewport(n)}r=$.getFrustum(ot),M(v,b,pe,ae,fe,this.type)}$.isPointLightShadow!==!0&&this.type===3&&_($,b),$.needsUpdate=!1}m=this.type,g.needsUpdate=!1,e.setRenderTarget(C,O,L)};function _(A,v){let b=t.update(x);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,u.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),A.mapPass===null?A.mapPass=new Ti(a.x,a.y,{format:tn,type:ir}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),d.uniforms.shadow_pass.value=A.map.depthTexture,d.uniforms.resolution.value.set(A.map.width,A.map.height),d.uniforms.radius.value=A.radius,e.setRenderTarget(A.mapPass),e.clear(),e.renderBufferDirect(v,null,b,d,x,null),u.uniforms.shadow_pass.value=A.mapPass.texture,u.uniforms.resolution.value.set(A.map.width,A.map.height),u.uniforms.radius.value=A.radius,e.setRenderTarget(A.map),e.clear(),e.renderBufferDirect(v,null,b,u,x,null)}function w(A,v,b,C){let O=null,L=b.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(L!==void 0)O=L;else if(O=b.isPointLight===!0?l:o,e.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let z=O.uuid,ne=v.uuid,B=h[z];B===void 0&&(B={},h[z]=B);let Z=B[ne];Z===void 0&&(Z=O.clone(),B[ne]=Z,v.addEventListener("dispose",E)),O=Z}if(O.visible=v.visible,O.wireframe=v.wireframe,C===3?O.side=v.shadowSide===null?v.side:v.shadowSide:O.side=v.shadowSide===null?p[v.side]:v.shadowSide,O.alphaMap=v.alphaMap,O.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,O.map=v.map,O.clipShadows=v.clipShadows,O.clippingPlanes=v.clippingPlanes,O.clipIntersection=v.clipIntersection,O.displacementMap=v.displacementMap,O.displacementScale=v.displacementScale,O.displacementBias=v.displacementBias,O.wireframeLinewidth=v.wireframeLinewidth,O.linewidth=v.linewidth,b.isPointLight===!0&&O.isMeshDistanceMaterial===!0){let z=e.properties.get(O);z.light=b}return O}function M(A,v,b,C,O,L){if(A.visible===!1)return;if(A.layers.test(O)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&L===3)&&(!A.frustumCulled||A.intersectsFrustum(r))){A.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,A.matrixWorld);let ne=t.update(A),B=A.material;if(Array.isArray(B)){let Z=ne.groups;for(let ae=0,$=Z.length;ae<$;ae++){let xe=Z[ae],te=B[xe.materialIndex];if(te&&te.visible){let de=w(A,te,C,L);A.onBeforeShadow(e,A,v,b,ne,de,xe),e.renderBufferDirect(b,null,ne,de,A,xe),A.onAfterShadow(e,A,v,b,ne,de,xe)}}}else if(B.visible){let Z=w(A,B,C,L);A.onBeforeShadow(e,A,v,b,ne,Z,null),e.renderBufferDirect(b,null,ne,Z,A,null),A.onAfterShadow(e,A,v,b,ne,Z,null)}}let z=A.children;for(let ne=0,B=z.length;ne<B;ne++)M(z[ne],v,b,C,O,L)}function E(A){A.target.removeEventListener("dispose",E);for(let v in h){let b=h[v],C=A.target.uuid;C in b&&(b[C].dispose(),delete b[C])}}}function Pg(e,t){function i(){let I=!1,K=new Zt,ue=null,me=new Zt(0,0,0,0);return{setMask:function(ye){ue!==ye&&!I&&(e.colorMask(ye,ye,ye,ye),ue=ye)},setLocked:function(ye){I=ye},setClear:function(ye,be,Ge,ge,Re){Re===!0&&(ye*=ge,be*=ge,Ge*=ge),K.set(ye,be,Ge,ge),me.equals(K)===!1&&(e.clearColor(ye,be,Ge,ge),me.copy(K))},reset:function(){I=!1,ue=null,me.set(-1,0,0,0)}}}function r(){let I=!1,K=!1,ue=null,me=null,ye=null;return{setReversed:function(be){if(K!==be){let Ge=t.get("EXT_clip_control");be?Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.ZERO_TO_ONE_EXT):Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.NEGATIVE_ONE_TO_ONE_EXT),K=be;let ge=ye;ye=null,this.setClear(ge)}},getReversed:function(){return K},setTest:function(be){be?De(e.DEPTH_TEST):_t(e.DEPTH_TEST)},setMask:function(be){ue!==be&&!I&&(e.depthMask(be),ue=be)},setFunc:function(be){if(K&&(be=fp[be]),me!==be){switch(be){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}me=be}},setLocked:function(be){I=be},setClear:function(be){ye!==be&&(ye=be,K&&(be=1-be),e.clearDepth(be))},reset:function(){I=!1,ue=null,me=null,ye=null,K=!1}}}function a(){let I=!1,K=null,ue=null,me=null,ye=null,be=null,Ge=null,ge=null,Re=null;return{setTest:function(je){I||(je?De(e.STENCIL_TEST):_t(e.STENCIL_TEST))},setMask:function(je){K!==je&&!I&&(e.stencilMask(je),K=je)},setFunc:function(je,Qe,We){(ue!==je||me!==Qe||ye!==We)&&(e.stencilFunc(je,Qe,We),ue=je,me=Qe,ye=We)},setOp:function(je,Qe,We){(be!==je||Ge!==Qe||ge!==We)&&(e.stencilOp(je,Qe,We),be=je,Ge=Qe,ge=We)},setLocked:function(je){I=je},setClear:function(je){Re!==je&&(e.clearStencil(je),Re=je)},reset:function(){I=!1,K=null,ue=null,me=null,ye=null,be=null,Ge=null,ge=null,Re=null}}}let s=new i,n=new r,o=new a,l={},h=new WeakMap,c={},p={},d={},u=new WeakMap,f=[],x=null,g=!1,m=null,_=null,w=null,M=null,E=null,A=null,v=null,b=new jt(0,0,0),C=0,O=!1,L=null,z=null,ne=null,B=null,Z=null,ae=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,xe=0,te=e.getParameter(e.VERSION);te.indexOf("WebGL")===-1?te.indexOf("OpenGL ES")!==-1&&(xe=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),$=xe>=2):(xe=parseFloat(/^WebGL (\d)/.exec(te)[1]),$=xe>=1);let de=null,fe={},ot=e.getParameter(e.SCISSOR_BOX),pe=e.getParameter(e.VIEWPORT),Ce=new Zt().fromArray(ot),Xe=new Zt().fromArray(pe);function nt(I,K,ue,me){let ye=new Uint8Array(4),be=e.createTexture();e.bindTexture(I,be),e.texParameteri(I,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(I,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Ge=0;Ge<ue;Ge++)I===e.TEXTURE_3D||I===e.TEXTURE_2D_ARRAY?e.texImage3D(K,0,e.RGBA,1,1,me,0,e.RGBA,e.UNSIGNED_BYTE,ye):e.texImage2D(K+Ge,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,ye);return be}let Ke={};Ke[e.TEXTURE_2D]=nt(e.TEXTURE_2D,e.TEXTURE_2D,1),Ke[e.TEXTURE_CUBE_MAP]=nt(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ke[e.TEXTURE_2D_ARRAY]=nt(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Ke[e.TEXTURE_3D]=nt(e.TEXTURE_3D,e.TEXTURE_3D,1,1),s.setClear(0,0,0,1),n.setClear(1),o.setClear(0),De(e.DEPTH_TEST),n.setFunc(3),$e(!1),ct(1),De(e.CULL_FACE),Oe(0);function De(I){c[I]!==!0&&(e.enable(I),c[I]=!0)}function _t(I){c[I]!==!1&&(e.disable(I),c[I]=!1)}function yt(I,K){return d[I]!==K&&(e.bindFramebuffer(I,K),d[I]=K,I===e.DRAW_FRAMEBUFFER&&(d[e.FRAMEBUFFER]=K),I===e.FRAMEBUFFER&&(d[e.DRAW_FRAMEBUFFER]=K),!0)}function tt(I,K){let ue=f,me=!1;if(I){ue=u.get(K),ue===void 0&&(ue=[],u.set(K,ue));let ye=I.textures;if(ue.length!==ye.length||ue[0]!==e.COLOR_ATTACHMENT0){for(let be=0,Ge=ye.length;be<Ge;be++)ue[be]=e.COLOR_ATTACHMENT0+be;ue.length=ye.length,me=!0}}else ue[0]!==e.BACK&&(ue[0]=e.BACK,me=!0);me&&e.drawBuffers(ue)}function Ut(I){return x!==I&&(e.useProgram(I),x=I,!0)}let Pe={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};Pe[103]=e.MIN,Pe[104]=e.MAX;let Be={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function Oe(I,K,ue,me,ye,be,Ge,ge,Re,je){if(I===0){g===!0&&(_t(e.BLEND),g=!1);return}if(g===!1&&(De(e.BLEND),g=!0),I!==5){if(I!==m||je!==O){if((_!==100||E!==100)&&(e.blendEquation(e.FUNC_ADD),_=100,E=100),je)switch(I){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Dt("WebGLState: Invalid blending: ",I)}else switch(I){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:Dt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case 4:Dt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Dt("WebGLState: Invalid blending: ",I)}w=null,M=null,A=null,v=null,b.set(0,0,0),C=0,m=I,O=je}return}ye||=K,be||=ue,Ge||=me,(K!==_||ye!==E)&&(e.blendEquationSeparate(Pe[K],Pe[ye]),_=K,E=ye),(ue!==w||me!==M||be!==A||Ge!==v)&&(e.blendFuncSeparate(Be[ue],Be[me],Be[be],Be[Ge]),w=ue,M=me,A=be,v=Ge),(ge.equals(b)===!1||Re!==C)&&(e.blendColor(ge.r,ge.g,ge.b,Re),b.copy(ge),C=Re),m=I,O=!1}function Q(I,K){I.side===2?_t(e.CULL_FACE):De(e.CULL_FACE);let ue=I.side===1;K&&(ue=!ue),$e(ue),I.blending===1&&I.transparent===!1?Oe(0):Oe(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),n.setFunc(I.depthFunc),n.setTest(I.depthTest),n.setMask(I.depthWrite),s.setMask(I.colorWrite);let me=I.stencilWrite;o.setTest(me),me&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Et(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?De(e.SAMPLE_ALPHA_TO_COVERAGE):_t(e.SAMPLE_ALPHA_TO_COVERAGE)}function $e(I){L!==I&&(I?e.frontFace(e.CW):e.frontFace(e.CCW),L=I)}function ct(I){I===0?_t(e.CULL_FACE):(De(e.CULL_FACE),I!==z&&(I===1?e.cullFace(e.BACK):I===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),z=I}function gt(I){I!==ne&&($&&e.lineWidth(I),ne=I)}function Et(I,K,ue){I?(De(e.POLYGON_OFFSET_FILL),(B!==K||Z!==ue)&&(B=K,Z=ue,n.getReversed()&&(K=-K,ue=-ue),e.polygonOffset(K,ue))):_t(e.POLYGON_OFFSET_FILL)}function Lt(I){I?De(e.SCISSOR_TEST):_t(e.SCISSOR_TEST)}function Wt(I){I===void 0&&(I=e.TEXTURE0+ae-1),de!==I&&(e.activeTexture(I),de=I)}function W(I,K,ue){ue===void 0&&(ue=de===null?e.TEXTURE0+ae-1:de);let me=fe[ue];me===void 0&&(me={type:void 0,texture:void 0},fe[ue]=me),(me.type!==I||me.texture!==K)&&(de!==ue&&(e.activeTexture(ue),de=ue),e.bindTexture(I,K||Ke[I]),me.type=I,me.texture=K)}function Kt(){let I=fe[de];I!==void 0&&I.type!==void 0&&(e.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function wt(){try{e.compressedTexImage2D(...arguments)}catch(I){Dt("WebGLState:",I)}}function Yt(){try{e.compressedTexImage3D(...arguments)}catch(I){Dt("WebGLState:",I)}}function Ze(){try{e.texSubImage2D(...arguments)}catch(I){Dt("WebGLState:",I)}}function Xt(){try{e.texSubImage3D(...arguments)}catch(I){Dt("WebGLState:",I)}}function vt(){try{e.compressedTexSubImage2D(...arguments)}catch(I){Dt("WebGLState:",I)}}function Mt(){try{e.compressedTexSubImage3D(...arguments)}catch(I){Dt("WebGLState:",I)}}function N(){try{e.texStorage2D(...arguments)}catch(I){Dt("WebGLState:",I)}}function T(){try{e.texStorage3D(...arguments)}catch(I){Dt("WebGLState:",I)}}function y(){try{e.texImage2D(...arguments)}catch(I){Dt("WebGLState:",I)}}function R(){try{e.texImage3D(...arguments)}catch(I){Dt("WebGLState:",I)}}function j(I){return p[I]===void 0?e.getParameter(I):p[I]}function H(I,K){p[I]!==K&&(e.pixelStorei(I,K),p[I]=K)}function X(I){Ce.equals(I)===!1&&(e.scissor(I.x,I.y,I.z,I.w),Ce.copy(I))}function J(I){Xe.equals(I)===!1&&(e.viewport(I.x,I.y,I.z,I.w),Xe.copy(I))}function U(I,K){let ue=h.get(K);ue===void 0&&(ue=new WeakMap,h.set(K,ue));let me=ue.get(I);me===void 0&&(me=e.getUniformBlockIndex(K,I.name),e.uniformBlockBinding(K,me,me),ue.set(I,me))}function Y(I,K,ue){let me=h.get(K).get(I);l[me]!==ue&&(e.bindBufferBase(e.UNIFORM_BUFFER,me,ue),l[me]=ue)}function _e(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),n.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),c={},p={},de=null,fe={},d={},l={},u=new WeakMap,f=[],x=null,g=!1,m=null,_=null,w=null,M=null,E=null,A=null,v=null,b=new jt(0,0,0),C=0,O=!1,L=null,z=null,ne=null,B=null,Z=null,Ce.set(0,0,e.canvas.width,e.canvas.height),Xe.set(0,0,e.canvas.width,e.canvas.height),s.reset(),n.reset(),o.reset()}return{buffers:{color:s,depth:n,stencil:o},enable:De,disable:_t,bindFramebuffer:yt,drawBuffers:tt,useProgram:Ut,setBlending:Oe,setMaterial:Q,setFlipSided:$e,setCullFace:ct,setLineWidth:gt,setPolygonOffset:Et,setScissorTest:Lt,activeTexture:Wt,bindTexture:W,unbindTexture:Kt,compressedTexImage2D:wt,compressedTexImage3D:Yt,texImage2D:y,texImage3D:R,pixelStorei:H,getParameter:j,updateUBOMapping:U,uniformBlockBinding:Y,texStorage2D:N,texStorage3D:T,texSubImage2D:Ze,texSubImage3D:Xt,compressedTexSubImage2D:vt,compressedTexSubImage3D:Mt,scissor:X,viewport:J,reset:_e}}function Ig(e,t,i,r,a,s,n){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Ve,c=new WeakMap,p=new Set,d,u=new WeakMap,f=new Set,x=new FinalizationRegistry(T=>f.delete(T)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(T,y){return g?new OffscreenCanvas(T,y):nn("canvas")}function _(T,y,R){let j=1,H=N(T);if((H.width>R||H.height>R)&&(j=R/Math.max(H.width,H.height)),j<1){if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let X=Math.floor(j*H.width),J=Math.floor(j*H.height);d===void 0&&(d=m(X,J));let U=y?m(X,J):d;return U.width=X,U.height=J,U.getContext("2d").drawImage(T,0,0,X,J),Pt("WebGLRenderer: Texture has been resized from ("+H.width+"x"+H.height+") to ("+X+"x"+J+")."),U}return"data"in T&&Pt("WebGLRenderer: Image in DataTexture is too big ("+H.width+"x"+H.height+")."),T}return T}function w(T){return T.generateMipmaps}function M(T){e.generateMipmap(T)}function E(T){return T.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?e.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function A(T,y,R,j,H,X=!1){if(T!==null){if(e[T]!==void 0)return e[T];Pt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let J;j&&(J=t.get("EXT_texture_norm16"),J||Pt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let U=y;if(y===e.RED&&(R===e.FLOAT&&(U=e.R32F),R===e.HALF_FLOAT&&(U=e.R16F),R===e.UNSIGNED_BYTE&&(U=e.R8),R===e.UNSIGNED_SHORT&&J&&(U=J.R16_EXT),R===e.SHORT&&J&&(U=J.R16_SNORM_EXT)),y===e.RED_INTEGER&&(R===e.UNSIGNED_BYTE&&(U=e.R8UI),R===e.UNSIGNED_SHORT&&(U=e.R16UI),R===e.UNSIGNED_INT&&(U=e.R32UI),R===e.BYTE&&(U=e.R8I),R===e.SHORT&&(U=e.R16I),R===e.INT&&(U=e.R32I)),y===e.RG&&(R===e.FLOAT&&(U=e.RG32F),R===e.HALF_FLOAT&&(U=e.RG16F),R===e.UNSIGNED_BYTE&&(U=e.RG8),R===e.UNSIGNED_SHORT&&J&&(U=J.RG16_EXT),R===e.SHORT&&J&&(U=J.RG16_SNORM_EXT)),y===e.RG_INTEGER&&(R===e.UNSIGNED_BYTE&&(U=e.RG8UI),R===e.UNSIGNED_SHORT&&(U=e.RG16UI),R===e.UNSIGNED_INT&&(U=e.RG32UI),R===e.BYTE&&(U=e.RG8I),R===e.SHORT&&(U=e.RG16I),R===e.INT&&(U=e.RG32I)),y===e.RGB_INTEGER&&(R===e.UNSIGNED_BYTE&&(U=e.RGB8UI),R===e.UNSIGNED_SHORT&&(U=e.RGB16UI),R===e.UNSIGNED_INT&&(U=e.RGB32UI),R===e.BYTE&&(U=e.RGB8I),R===e.SHORT&&(U=e.RGB16I),R===e.INT&&(U=e.RGB32I)),y===e.RGBA_INTEGER&&(R===e.UNSIGNED_BYTE&&(U=e.RGBA8UI),R===e.UNSIGNED_SHORT&&(U=e.RGBA16UI),R===e.UNSIGNED_INT&&(U=e.RGBA32UI),R===e.BYTE&&(U=e.RGBA8I),R===e.SHORT&&(U=e.RGBA16I),R===e.INT&&(U=e.RGBA32I)),y===e.RGB&&(R===e.UNSIGNED_SHORT&&J&&(U=J.RGB16_EXT),R===e.SHORT&&J&&(U=J.RGB16_SNORM_EXT),R===e.UNSIGNED_INT_5_9_9_9_REV&&(U=e.RGB9_E5),R===e.UNSIGNED_INT_10F_11F_11F_REV&&(U=e.R11F_G11F_B10F)),y===e.RGBA){let Y=X?an:qt.getTransfer(H);R===e.FLOAT&&(U=e.RGBA32F),R===e.HALF_FLOAT&&(U=e.RGBA16F),R===e.UNSIGNED_BYTE&&(U=Y==="srgb"?e.SRGB8_ALPHA8:e.RGBA8),R===e.UNSIGNED_SHORT&&J&&(U=J.RGBA16_EXT),R===e.SHORT&&J&&(U=J.RGBA16_SNORM_EXT),R===e.UNSIGNED_SHORT_4_4_4_4&&(U=e.RGBA4),R===e.UNSIGNED_SHORT_5_5_5_1&&(U=e.RGB5_A1)}return(U===e.R16F||U===e.R32F||U===e.RG16F||U===e.RG32F||U===e.RGBA16F||U===e.RGBA32F)&&t.get("EXT_color_buffer_float"),U}function v(T,y){let R;return T?y===null||y===1014||y===1020?R=e.DEPTH24_STENCIL8:y===1015?R=e.DEPTH32F_STENCIL8:y===1012&&(R=e.DEPTH24_STENCIL8,Pt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===1014||y===1020?R=e.DEPTH_COMPONENT24:y===1015?R=e.DEPTH_COMPONENT32F:y===1012&&(R=e.DEPTH_COMPONENT16),R}function b(T,y){return w(T)===!0||T.isFramebufferTexture&&T.minFilter!==1003&&T.minFilter!==1006?Math.log2(Math.max(y.width,y.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?y.mipmaps.length:1}function C(T){let y=new WeakRef(T);r.get(T).__ref=y,f.add(y),x.register(T,y,y)}function O(T){let y=r.get(T).__ref;y!==void 0&&(f.delete(y),x.unregister(y))}function L(T){ne(T.target)}function z(T){B(T.target)}function ne(T){T.removeEventListener("dispose",L),O(T),ae(T),T.isVideoTexture&&c.delete(T),T.isHTMLTexture&&p.delete(T)}function B(T){T.removeEventListener("dispose",z),O(T),xe(T)}function Z(){for(let T of f){let y=T.deref();y!==void 0&&(y.isRenderTarget===!0?B(y):ne(y))}f.clear(),p.clear()}function ae(T){let y=r.get(T);if(y.__webglInit===void 0)return;let R=T.source,j=u.get(R);if(j){let H=j[y.__cacheKey];H.usedTimes--,H.usedTimes===0&&$(T),Object.keys(j).length===0&&u.delete(R)}r.remove(T)}function $(T){let y=r.get(T);e.deleteTexture(y.__webglTexture);let R=T.source,j=u.get(R);delete j[y.__cacheKey],n.memory.textures--}function xe(T){let y=r.get(T);y.__depthDisposeCallback&&y.__depthDisposeCallback();let R=T.depthTexture;if(R&&R.renderTarget===T&&ne(R),T.isWebGLCubeRenderTarget)for(let H=0;H<6;H++){if(Array.isArray(y.__webglFramebuffer[H]))for(let X=0;X<y.__webglFramebuffer[H].length;X++)e.deleteFramebuffer(y.__webglFramebuffer[H][X]);else e.deleteFramebuffer(y.__webglFramebuffer[H]);y.__webglDepthbuffer&&e.deleteRenderbuffer(y.__webglDepthbuffer[H])}else{if(Array.isArray(y.__webglFramebuffer))for(let H=0;H<y.__webglFramebuffer.length;H++)e.deleteFramebuffer(y.__webglFramebuffer[H]);else e.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&e.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&e.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let H=0;H<y.__webglColorRenderbuffer.length;H++)y.__webglColorRenderbuffer[H]&&e.deleteRenderbuffer(y.__webglColorRenderbuffer[H]);y.__webglDepthRenderbuffer&&e.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let j=T.textures;for(let H=0,X=j.length;H<X;H++){let J=r.get(j[H]);J.__webglTexture&&(e.deleteTexture(J.__webglTexture),n.memory.textures--),r.remove(j[H])}r.remove(T)}let te=0;function de(){te=0}function fe(){return te}function ot(T){te=T}function pe(){let T=te;return T>=a.maxTextures&&Pt("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+a.maxTextures),te+=1,T}function Ce(T){let y=[];return y.push(T.wrapS),y.push(T.wrapT),y.push(T.wrapR||0),y.push(T.magFilter),y.push(T.minFilter),y.push(T.anisotropy),y.push(T.internalFormat),y.push(T.format),y.push(T.type),y.push(T.generateMipmaps),y.push(T.mipmapsAutoUpdate),y.push(T.premultiplyAlpha),y.push(T.flipY),y.push(T.unpackAlignment),y.push(T.colorSpace),y.join()}function Xe(T,y){let R=r.get(T);if(T.isVideoTexture&&vt(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&R.__version!==T.version){let j=T.image;if(j===null)Pt("WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)Pt("WebGLRenderer: Texture marked for update but image is incomplete");else{Q(R,T,y);return}}else T.isExternalTexture&&(R.__webglTexture=T.sourceTexture?T.sourceTexture:null);i.bindTexture(e.TEXTURE_2D,R.__webglTexture,e.TEXTURE0+y)}function nt(T,y){let R=r.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&R.__version!==T.version){Q(R,T,y);return}T.isExternalTexture&&(R.__webglTexture=T.sourceTexture?T.sourceTexture:null),i.bindTexture(e.TEXTURE_2D_ARRAY,R.__webglTexture,e.TEXTURE0+y)}function Ke(T,y){let R=r.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&R.__version!==T.version){Q(R,T,y);return}i.bindTexture(e.TEXTURE_3D,R.__webglTexture,e.TEXTURE0+y)}function De(T,y){let R=r.get(T);if(T.version>0&&R.__version!==T.version){$e(R,T,y);return}i.bindTexture(e.TEXTURE_CUBE_MAP,R.__webglTexture,e.TEXTURE0+y)}let _t={[So]:e.REPEAT,[dr]:e.CLAMP_TO_EDGE,[bo]:e.MIRRORED_REPEAT},yt={[Si]:e.NEAREST,[xd]:e.NEAREST_MIPMAP_NEAREST,[_d]:e.NEAREST_MIPMAP_LINEAR,[wi]:e.LINEAR,[Md]:e.LINEAR_MIPMAP_NEAREST,[cn]:e.LINEAR_MIPMAP_LINEAR},tt={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function Ut(T,y){if(y.type===1015&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===1006||y.magFilter===1007||y.magFilter===1005||y.magFilter===1008||y.minFilter===1006||y.minFilter===1007||y.minFilter===1005||y.minFilter===1008)&&Pt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(T,e.TEXTURE_WRAP_S,_t[y.wrapS]),e.texParameteri(T,e.TEXTURE_WRAP_T,_t[y.wrapT]),(T===e.TEXTURE_3D||T===e.TEXTURE_2D_ARRAY)&&e.texParameteri(T,e.TEXTURE_WRAP_R,_t[y.wrapR]),e.texParameteri(T,e.TEXTURE_MAG_FILTER,yt[y.magFilter]),e.texParameteri(T,e.TEXTURE_MIN_FILTER,yt[y.minFilter]),y.compareFunction&&(e.texParameteri(T,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(T,e.TEXTURE_COMPARE_FUNC,tt[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===1003||y.minFilter!==1005&&y.minFilter!==1008||y.type===1015&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||r.get(y).__currentAnisotropy){let R=t.get("EXT_texture_filter_anisotropic");e.texParameterf(T,R.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,a.getMaxAnisotropy())),r.get(y).__currentAnisotropy=y.anisotropy}}}function Pe(T,y){let R=!1;T.__webglInit===void 0&&(T.__webglInit=!0,y.addEventListener("dispose",L),C(y));let j=y.source,H=u.get(j);H===void 0&&(H={},u.set(j,H));let X=Ce(y);if(X!==T.__cacheKey){H[X]===void 0&&(H[X]={texture:e.createTexture(),usedTimes:0},n.memory.textures++,R=!0),H[X].usedTimes++;let J=H[T.__cacheKey];J!==void 0&&(H[T.__cacheKey].usedTimes--,J.usedTimes===0&&$(y)),T.__cacheKey=X,T.__webglTexture=H[X].texture}return R}function Be(T,y,R){return Math.floor(Math.floor(T/R)/y)}function Oe(T,y,R,j){let H=T.updateRanges;if(H.length===0)i.texSubImage2D(e.TEXTURE_2D,0,0,0,y.width,y.height,R,j,y.data);else{H.sort((_e,I)=>_e.start-I.start);let X=0;for(let _e=1;_e<H.length;_e++){let I=H[X],K=H[_e],ue=I.start+I.count,me=Be(K.start,y.width,4),ye=Be(I.start,y.width,4);K.start<=ue+1&&me===ye&&Be(K.start+K.count-1,y.width,4)===me?I.count=Math.max(I.count,K.start+K.count-I.start):(++X,H[X]=K)}H.length=X+1;let J=i.getParameter(e.UNPACK_ROW_LENGTH),U=i.getParameter(e.UNPACK_SKIP_PIXELS),Y=i.getParameter(e.UNPACK_SKIP_ROWS);i.pixelStorei(e.UNPACK_ROW_LENGTH,y.width);for(let _e=0,I=H.length;_e<I;_e++){let K=H[_e],ue=Math.floor(K.start/4),me=Math.ceil(K.count/4),ye=ue%y.width,be=Math.floor(ue/y.width),Ge=me;i.pixelStorei(e.UNPACK_SKIP_PIXELS,ye),i.pixelStorei(e.UNPACK_SKIP_ROWS,be),i.texSubImage2D(e.TEXTURE_2D,0,ye,be,Ge,1,R,j,y.data)}T.clearUpdateRanges(),i.pixelStorei(e.UNPACK_ROW_LENGTH,J),i.pixelStorei(e.UNPACK_SKIP_PIXELS,U),i.pixelStorei(e.UNPACK_SKIP_ROWS,Y)}}function Q(T,y,R){let j=e.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(j=e.TEXTURE_2D_ARRAY),y.isData3DTexture&&(j=e.TEXTURE_3D);let H=Pe(T,y),X=y.source;i.bindTexture(j,T.__webglTexture,e.TEXTURE0+R);let J=r.get(X);if(X.version!==J.__version||H===!0){if(i.activeTexture(e.TEXTURE0+R),!(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)){let ge=qt.getPrimaries(qt.workingColorSpace),Re=y.colorSpace===""?null:qt.getPrimaries(y.colorSpace),je=y.colorSpace===""||ge===Re?e.NONE:e.BROWSER_DEFAULT_WEBGL;i.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,je)}i.pixelStorei(e.UNPACK_ALIGNMENT,y.unpackAlignment);let U=_(y.image,!1,a.maxTextureSize);U=Mt(y,U);let Y=s.convert(y.format,y.colorSpace),_e=s.convert(y.type),I=A(y.internalFormat,Y,_e,y.normalized,y.colorSpace,y.isVideoTexture);Ut(j,y);let K,ue=y.mipmaps,me=y.isVideoTexture!==!0,ye=J.__version===void 0||H===!0,be=X.dataReady,Ge=b(y,U);if(y.isDepthTexture)I=v(y.format===en,y.type),ye&&(me?i.texStorage2D(e.TEXTURE_2D,1,I,U.width,U.height):i.texImage2D(e.TEXTURE_2D,0,I,U.width,U.height,0,Y,_e,null));else if(y.isDataTexture)if(ue.length>0){me&&ye&&i.texStorage2D(e.TEXTURE_2D,Ge,I,ue[0].width,ue[0].height);for(let ge=0,Re=ue.length;ge<Re;ge++)K=ue[ge],me?be&&i.texSubImage2D(e.TEXTURE_2D,ge,0,0,K.width,K.height,Y,_e,K.data):i.texImage2D(e.TEXTURE_2D,ge,I,K.width,K.height,0,Y,_e,K.data);y.generateMipmaps=!1}else me?(ye&&i.texStorage2D(e.TEXTURE_2D,Ge,I,U.width,U.height),be&&Oe(y,U,Y,_e)):i.texImage2D(e.TEXTURE_2D,0,I,U.width,U.height,0,Y,_e,U.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){me&&ye&&i.texStorage3D(e.TEXTURE_2D_ARRAY,Ge,I,ue[0].width,ue[0].height,U.depth);for(let ge=0,Re=ue.length;ge<Re;ge++)if(K=ue[ge],y.format!==1023)if(Y!==null)if(me){if(be)if(y.layerUpdates.size>0){let je=dh(K.width,K.height,y.format,y.type);for(let Qe of y.layerUpdates){let We=K.data.subarray(Qe*je/K.data.BYTES_PER_ELEMENT,(Qe+1)*je/K.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ge,0,0,Qe,K.width,K.height,1,Y,We)}}else i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ge,0,0,0,K.width,K.height,U.depth,Y,K.data)}else i.compressedTexImage3D(e.TEXTURE_2D_ARRAY,ge,I,K.width,K.height,U.depth,0,K.data,0,0);else Pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else me?be&&i.texSubImage3D(e.TEXTURE_2D_ARRAY,ge,0,0,0,K.width,K.height,U.depth,Y,_e,K.data):i.texImage3D(e.TEXTURE_2D_ARRAY,ge,I,K.width,K.height,U.depth,0,Y,_e,K.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{me&&ye&&i.texStorage2D(e.TEXTURE_2D,Ge,I,ue[0].width,ue[0].height);for(let ge=0,Re=ue.length;ge<Re;ge++)K=ue[ge],y.format===1023?me?be&&i.texSubImage2D(e.TEXTURE_2D,ge,0,0,K.width,K.height,Y,_e,K.data):i.texImage2D(e.TEXTURE_2D,ge,I,K.width,K.height,0,Y,_e,K.data):Y===null?Pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):me?be&&i.compressedTexSubImage2D(e.TEXTURE_2D,ge,0,0,K.width,K.height,Y,K.data):i.compressedTexImage2D(e.TEXTURE_2D,ge,I,K.width,K.height,0,K.data)}else if(y.isDataArrayTexture)if(me){if(ye&&i.texStorage3D(e.TEXTURE_2D_ARRAY,Ge,I,U.width,U.height,U.depth),be)if(y.layerUpdates.size>0){let ge=dh(U.width,U.height,y.format,y.type);for(let Re of y.layerUpdates){let je=U.data.subarray(Re*ge/U.data.BYTES_PER_ELEMENT,(Re+1)*ge/U.data.BYTES_PER_ELEMENT);i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,Re,U.width,U.height,1,Y,_e,je)}y.clearLayerUpdates()}else i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,U.width,U.height,U.depth,Y,_e,U.data)}else i.texImage3D(e.TEXTURE_2D_ARRAY,0,I,U.width,U.height,U.depth,0,Y,_e,U.data);else if(y.isData3DTexture)me?(ye&&i.texStorage3D(e.TEXTURE_3D,Ge,I,U.width,U.height,U.depth),be&&i.texSubImage3D(e.TEXTURE_3D,0,0,0,0,U.width,U.height,U.depth,Y,_e,U.data)):i.texImage3D(e.TEXTURE_3D,0,I,U.width,U.height,U.depth,0,Y,_e,U.data);else if(y.isFramebufferTexture){if(ye)if(me)i.texStorage2D(e.TEXTURE_2D,Ge,I,U.width,U.height);else{let ge=U.width,Re=U.height;for(let je=0;je<Ge;je++)i.texImage2D(e.TEXTURE_2D,je,I,ge,Re,0,Y,_e,null),ge>>=1,Re>>=1}}else if(y.isHTMLTexture){if("texElementImage2D"in e){let ge=e.canvas;if(ge.hasAttribute("layoutsubtree")||ge.setAttribute("layoutsubtree","true"),U.parentNode!==ge){ge.appendChild(U),p.add(y),ge.onpaint=Re=>{let je=Re.changedElements;for(let Qe of p)je.includes(Qe.image)&&(Qe.needsUpdate=!0)},ge.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,U);else{let Re=e.RGBA,je=e.RGBA,Qe=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,Re,je,Qe,U)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(ue.length>0){if(me&&ye){let ge=N(ue[0]);i.texStorage2D(e.TEXTURE_2D,Ge,I,ge.width,ge.height)}for(let ge=0,Re=ue.length;ge<Re;ge++)K=ue[ge],me?be&&i.texSubImage2D(e.TEXTURE_2D,ge,0,0,Y,_e,K):i.texImage2D(e.TEXTURE_2D,ge,I,Y,_e,K);y.generateMipmaps=!1}else if(me){if(ye){let ge=N(U);i.texStorage2D(e.TEXTURE_2D,Ge,I,ge.width,ge.height)}be&&i.texSubImage2D(e.TEXTURE_2D,0,0,0,Y,_e,U)}else i.texImage2D(e.TEXTURE_2D,0,I,Y,_e,U);w(y)&&y.mipmapsAutoUpdate===!0&&M(j),J.__version=X.version,y.onUpdate&&y.onUpdate(y)}T.__version=y.version}function $e(T,y,R){if(y.image.length!==6)return;let j=Pe(T,y),H=y.source;i.bindTexture(e.TEXTURE_CUBE_MAP,T.__webglTexture,e.TEXTURE0+R);let X=r.get(H);if(H.version!==X.__version||j===!0){i.activeTexture(e.TEXTURE0+R);let J=qt.getPrimaries(qt.workingColorSpace),U=y.colorSpace===""?null:qt.getPrimaries(y.colorSpace),Y=y.colorSpace===""||J===U?e.NONE:e.BROWSER_DEFAULT_WEBGL;i.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(e.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Y);let _e=y.isCompressedTexture||y.image[0].isCompressedTexture,I=y.image[0]&&y.image[0].isDataTexture,K=[];for(let We=0;We<6;We++)!_e&&!I?K[We]=_(y.image[We],!0,a.maxCubemapSize):K[We]=I?y.image[We].image:y.image[We],K[We]=Mt(y,K[We]);let ue=K[0],me=s.convert(y.format,y.colorSpace),ye=s.convert(y.type),be=A(y.internalFormat,me,ye,y.normalized,y.colorSpace),Ge=y.isVideoTexture!==!0,ge=X.__version===void 0||j===!0,Re=H.dataReady,je=b(y,ue);Ut(e.TEXTURE_CUBE_MAP,y);let Qe;if(y.isDepthTexture){if(be=v(y.format===en,y.type),ge)if(Ge)i.texStorage2D(e.TEXTURE_CUBE_MAP,1,be,ue.width,ue.height);else for(let We=0;We<6;We++)i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+We,0,be,ue.width,ue.height,0,me,ye,null)}else if(_e){Ge&&ge&&i.texStorage2D(e.TEXTURE_CUBE_MAP,je,be,ue.width,ue.height);for(let We=0;We<6;We++){Qe=K[We].mipmaps;for(let Ct=0;Ct<Qe.length;Ct++){let Rt=Qe[Ct];y.format===1023?Ge?Re&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+We,Ct,0,0,Rt.width,Rt.height,me,ye,Rt.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+We,Ct,be,Rt.width,Rt.height,0,me,ye,Rt.data):me===null?Pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ge?Re&&i.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+We,Ct,0,0,Rt.width,Rt.height,me,Rt.data):i.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+We,Ct,be,Rt.width,Rt.height,0,Rt.data)}}}else{if(Qe=y.mipmaps,Ge&&ge){Qe.length>0&&je++;let We=N(K[0]);i.texStorage2D(e.TEXTURE_CUBE_MAP,je,be,We.width,We.height)}for(let We=0;We<6;We++)if(I){Ge?Re&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+We,0,0,0,K[We].width,K[We].height,me,ye,K[We].data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+We,0,be,K[We].width,K[We].height,0,me,ye,K[We].data);for(let Ct=0;Ct<Qe.length;Ct++){let Rt=Qe[Ct].image[We].image;Ge?Re&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+We,Ct+1,0,0,Rt.width,Rt.height,me,ye,Rt.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+We,Ct+1,be,Rt.width,Rt.height,0,me,ye,Rt.data)}}else{Ge?Re&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+We,0,0,0,me,ye,K[We]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+We,0,be,me,ye,K[We]);for(let Ct=0;Ct<Qe.length;Ct++){let Rt=Qe[Ct];Ge?Re&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+We,Ct+1,0,0,me,ye,Rt.image[We]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+We,Ct+1,be,me,ye,Rt.image[We])}}}w(y)&&y.mipmapsAutoUpdate===!0&&M(e.TEXTURE_CUBE_MAP),X.__version=H.version,y.onUpdate&&y.onUpdate(y)}T.__version=y.version}function ct(T,y,R,j,H,X){let J=s.convert(R.format,R.colorSpace),U=s.convert(R.type),Y=A(R.internalFormat,J,U,R.normalized,R.colorSpace),_e=r.get(y),I=r.get(R);if(I.__renderTarget=y,!_e.__hasExternalTextures){let K=Math.max(1,y.width>>X),ue=Math.max(1,y.height>>X);H===e.TEXTURE_3D||H===e.TEXTURE_2D_ARRAY?i.texImage3D(H,X,Y,K,ue,y.depth,0,J,U,null):i.texImage2D(H,X,Y,K,ue,0,J,U,null)}i.bindFramebuffer(e.FRAMEBUFFER,T),Xt(y)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,j,H,I.__webglTexture,0,Ze(y)):(H===e.TEXTURE_2D||H>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&H<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,j,H,I.__webglTexture,X),i.bindFramebuffer(e.FRAMEBUFFER,null)}function gt(T,y,R){if(e.bindRenderbuffer(e.RENDERBUFFER,T),y.depthBuffer){let j=y.depthTexture,H=j&&j.isDepthTexture?j.type:null,X=v(y.stencilBuffer,H),J=y.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Xt(y)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ze(y),X,y.width,y.height):R?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ze(y),X,y.width,y.height):e.renderbufferStorage(e.RENDERBUFFER,X,y.width,y.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,J,e.RENDERBUFFER,T)}else{let j=y.textures;for(let H=0;H<j.length;H++){let X=j[H],J=s.convert(X.format,X.colorSpace),U=s.convert(X.type),Y=A(X.internalFormat,J,U,X.normalized,X.colorSpace);Xt(y)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ze(y),Y,y.width,y.height):R?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ze(y),Y,y.width,y.height):e.renderbufferStorage(e.RENDERBUFFER,Y,y.width,y.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Et(T,y,R){let j=y.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(e.FRAMEBUFFER,T),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let H=r.get(y.depthTexture);H.__renderTarget=y;let X=j?y.depthTexture.image[0]:y.depthTexture.image;(!H.__webglTexture||X.width!==y.width||X.height!==y.height)&&(X.width=y.width,X.height=y.height,y.depthTexture.needsUpdate=!0),j?De(y.depthTexture,0):Xe(y.depthTexture,0);let J=H.__webglTexture,U=Ze(y),Y=j?e.TEXTURE_CUBE_MAP_POSITIVE_X+R:e.TEXTURE_2D,_e=y.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(y.depthTexture.format===1026)Xt(y)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,_e,Y,J,0,U):e.framebufferTexture2D(e.FRAMEBUFFER,_e,Y,J,0);else if(y.depthTexture.format===1027)Xt(y)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,_e,Y,J,0,U):e.framebufferTexture2D(e.FRAMEBUFFER,_e,Y,J,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Lt(T){let y=r.get(T),R=T.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==T.depthTexture){let j=T.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),j){let H=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,j.removeEventListener("dispose",H)};j.addEventListener("dispose",H),y.__depthDisposeCallback=H}y.__boundDepthTexture=j}if(T.depthTexture&&!y.__autoAllocateDepthBuffer)if(R)for(let j=0;j<6;j++)Et(y.__webglFramebuffer[j],T,j);else T.texture.mipmaps.length>0?Et(y.__webglFramebuffer[0],T,0):Et(y.__webglFramebuffer,T,0);else if(R){y.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(i.bindFramebuffer(e.FRAMEBUFFER,y.__webglFramebuffer[j]),y.__webglDepthbuffer[j]===void 0)y.__webglDepthbuffer[j]=e.createRenderbuffer(),gt(y.__webglDepthbuffer[j],T,!1);else{let H=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,X=y.__webglDepthbuffer[j];e.bindRenderbuffer(e.RENDERBUFFER,X),e.framebufferRenderbuffer(e.FRAMEBUFFER,H,e.RENDERBUFFER,X)}}else if(T.texture.mipmaps.length>0?i.bindFramebuffer(e.FRAMEBUFFER,y.__webglFramebuffer[0]):i.bindFramebuffer(e.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=e.createRenderbuffer(),gt(y.__webglDepthbuffer,T,!1);else{let j=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,H=y.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,H),e.framebufferRenderbuffer(e.FRAMEBUFFER,j,e.RENDERBUFFER,H)}i.bindFramebuffer(e.FRAMEBUFFER,null)}function Wt(T,y,R){let j=r.get(T);y!==void 0&&ct(j.__webglFramebuffer,T,T.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),R!==void 0&&Lt(T)}function W(T){let y=T.texture,R=r.get(T),j=r.get(y);T.addEventListener("dispose",z),C(T);let H=T.textures,X=T.isWebGLCubeRenderTarget===!0,J=H.length>1;if(J||(j.__webglTexture===void 0&&(j.__webglTexture=e.createTexture()),j.__version=y.version,n.memory.textures++),X){R.__webglFramebuffer=[];for(let U=0;U<6;U++)if(y.mipmaps.length>0){R.__webglFramebuffer[U]=[];for(let Y=0;Y<y.mipmaps.length;Y++)R.__webglFramebuffer[U][Y]=e.createFramebuffer()}else R.__webglFramebuffer[U]=e.createFramebuffer()}else{if(y.mipmaps.length>0){R.__webglFramebuffer=[];for(let U=0;U<y.mipmaps.length;U++)R.__webglFramebuffer[U]=e.createFramebuffer()}else R.__webglFramebuffer=e.createFramebuffer();if(J)for(let U=0,Y=H.length;U<Y;U++){let _e=r.get(H[U]);_e.__webglTexture===void 0&&(_e.__webglTexture=e.createTexture(),n.memory.textures++)}if(T.samples>0&&Xt(T)===!1){R.__webglMultisampledFramebuffer=e.createFramebuffer(),R.__webglColorRenderbuffer=[],i.bindFramebuffer(e.FRAMEBUFFER,R.__webglMultisampledFramebuffer);for(let U=0;U<H.length;U++){let Y=H[U];R.__webglColorRenderbuffer[U]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,R.__webglColorRenderbuffer[U]);let _e=s.convert(Y.format,Y.colorSpace),I=s.convert(Y.type),K=A(Y.internalFormat,_e,I,Y.normalized,Y.colorSpace,T.isXRRenderTarget===!0),ue=Ze(T);e.renderbufferStorageMultisample(e.RENDERBUFFER,ue,K,T.width,T.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+U,e.RENDERBUFFER,R.__webglColorRenderbuffer[U])}e.bindRenderbuffer(e.RENDERBUFFER,null),T.depthBuffer&&(R.__webglDepthRenderbuffer=e.createRenderbuffer(),gt(R.__webglDepthRenderbuffer,T,!0)),i.bindFramebuffer(e.FRAMEBUFFER,null)}}if(X){i.bindTexture(e.TEXTURE_CUBE_MAP,j.__webglTexture),Ut(e.TEXTURE_CUBE_MAP,y);for(let U=0;U<6;U++)if(y.mipmaps.length>0)for(let Y=0;Y<y.mipmaps.length;Y++)ct(R.__webglFramebuffer[U][Y],T,y,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+U,Y);else ct(R.__webglFramebuffer[U],T,y,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+U,0);w(y)?M(e.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),i.unbindTexture()}else if(J){for(let U=0,Y=H.length;U<Y;U++){let _e=H[U],I=r.get(_e),K=e.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(K=T.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(K,I.__webglTexture),Ut(K,_e),ct(R.__webglFramebuffer,T,_e,e.COLOR_ATTACHMENT0+U,K,0),w(_e)&&M(K)}i.unbindTexture()}else{let U=e.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(U=T.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(U,j.__webglTexture),Ut(U,y),y.mipmaps.length>0)for(let Y=0;Y<y.mipmaps.length;Y++)ct(R.__webglFramebuffer[Y],T,y,e.COLOR_ATTACHMENT0,U,Y);else ct(R.__webglFramebuffer,T,y,e.COLOR_ATTACHMENT0,U,0);w(y)?M(U):y.mipmaps.length>0&&e.texParameteri(U,e.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),i.unbindTexture()}T.depthBuffer&&Lt(T)}function Kt(T){let y=T.textures;for(let R=0,j=y.length;R<j;R++){let H=y[R];if(w(H)&&H.mipmapsAutoUpdate===!0){let X=E(T),J=r.get(H).__webglTexture;i.bindTexture(X,J),M(X),i.unbindTexture()}}}let wt=[];function Yt(T){if(T.samples>0){if(Xt(T)===!1){let y=T.textures,R=T.width,j=T.height,H=e.COLOR_BUFFER_BIT,X=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,J=r.get(T),U=y.length>1;if(U)for(let Y=0;Y<y.length;Y++)i.bindFramebuffer(e.FRAMEBUFFER,J.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Y,e.RENDERBUFFER,null),i.bindFramebuffer(e.FRAMEBUFFER,J.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Y,e.TEXTURE_2D,null,0);i.bindFramebuffer(e.READ_FRAMEBUFFER,J.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?i.bindFramebuffer(e.DRAW_FRAMEBUFFER,J.__webglFramebuffer[0]):i.bindFramebuffer(e.DRAW_FRAMEBUFFER,J.__webglFramebuffer);for(let Y=0;Y<y.length;Y++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(H|=e.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(H|=e.STENCIL_BUFFER_BIT)),U){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,J.__webglColorRenderbuffer[Y]);let _e=r.get(y[Y]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,_e,0)}e.blitFramebuffer(0,0,R,j,0,0,R,j,H,e.NEAREST),l===!0&&(wt.length=0,wt.push(e.COLOR_ATTACHMENT0+Y),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&wt.push(X),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,wt))}if(i.bindFramebuffer(e.READ_FRAMEBUFFER,null),i.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),U)for(let Y=0;Y<y.length;Y++){i.bindFramebuffer(e.FRAMEBUFFER,J.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Y,e.RENDERBUFFER,J.__webglColorRenderbuffer[Y]);let _e=r.get(y[Y]).__webglTexture;i.bindFramebuffer(e.FRAMEBUFFER,J.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Y,e.TEXTURE_2D,_e,0)}i.bindFramebuffer(e.DRAW_FRAMEBUFFER,J.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&l){let y=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[y])}}}function Ze(T){return Math.min(a.maxSamples,T.samples)}function Xt(T){let y=r.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function vt(T){let y=n.render.frame;c.get(T)!==y&&(c.set(T,y),T.update())}function Mt(T,y){let R=T.colorSpace,j=T.format,H=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||R!=="srgb-linear"&&R!==""&&(qt.getTransfer(R)==="srgb"?(j!==1023||H!==1009)&&Pt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Dt("WebGLTextures: Unsupported texture color space:",R)),y}function N(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(h.width=T.naturalWidth||T.width,h.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(h.width=T.displayWidth,h.height=T.displayHeight):(h.width=T.width,h.height=T.height),h}this.allocateTextureUnit=pe,this.resetTextureUnits=de,this.getTextureUnits=fe,this.setTextureUnits=ot,this.setTexture2D=Xe,this.setTexture2DArray=nt,this.setTexture3D=Ke,this.setTextureCube=De,this.rebindTextures=Wt,this.setupRenderTarget=W,this.updateRenderTargetMipmap=Kt,this.updateMultisampleRenderTarget=Yt,this.setupDepthRenderbuffer=Lt,this.setupFrameBufferTexture=ct,this.useMultisampledRTT=Xt,this.dispose=Z}function Lg(e,t){function i(r,a=""){let s,n=qt.getTransfer(a);if(r===1009)return e.UNSIGNED_BYTE;if(r===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(r===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(r===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(r===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(r===1010)return e.BYTE;if(r===1011)return e.SHORT;if(r===1012)return e.UNSIGNED_SHORT;if(r===1013)return e.INT;if(r===1014)return e.UNSIGNED_INT;if(r===1015)return e.FLOAT;if(r===1016)return e.HALF_FLOAT;if(r===1021)return e.ALPHA;if(r===1022)return e.RGB;if(r===1023)return e.RGBA;if(r===1026)return e.DEPTH_COMPONENT;if(r===1027)return e.DEPTH_STENCIL;if(r===1028)return e.RED;if(r===1029)return e.RED_INTEGER;if(r===1030)return e.RG;if(r===1031)return e.RG_INTEGER;if(r===1033)return e.RGBA_INTEGER;if(r===33776||r===33777||r===33778||r===33779)if(n==="srgb")if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(r===33776)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===33777)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===33778)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===33779)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(r===33776)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===33777)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===33778)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===33779)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===35840||r===35841||r===35842||r===35843)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(r===35840)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===35841)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===35842)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===35843)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===36196||r===37492||r===37496||r===37488||r===37489||r===37490||r===37491)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(r===36196||r===37492)return n==="srgb"?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(r===37496)return n==="srgb"?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(r===37488)return s.COMPRESSED_R11_EAC;if(r===37489)return s.COMPRESSED_SIGNED_R11_EAC;if(r===37490)return s.COMPRESSED_RG11_EAC;if(r===37491)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(r===37808||r===37809||r===37810||r===37811||r===37812||r===37813||r===37814||r===37815||r===37816||r===37817||r===37818||r===37819||r===37820||r===37821)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(r===37808)return n==="srgb"?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===37809)return n==="srgb"?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===37810)return n==="srgb"?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===37811)return n==="srgb"?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===37812)return n==="srgb"?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===37813)return n==="srgb"?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===37814)return n==="srgb"?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===37815)return n==="srgb"?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===37816)return n==="srgb"?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===37817)return n==="srgb"?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===37818)return n==="srgb"?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===37819)return n==="srgb"?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===37820)return n==="srgb"?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===37821)return n==="srgb"?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===36492||r===36494||r===36495)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(r===36492)return n==="srgb"?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===36494)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===36495)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===36283||r===36284||r===36285||r===36286)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(r===36283)return s.COMPRESSED_RED_RGTC1_EXT;if(r===36284)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===36285)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===36286)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===1020?e.UNSIGNED_INT_24_8:e[r]===void 0?null:e[r]}return{convert:i}}var Dg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ng=`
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

}`,Ug=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new nu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new ti({vertexShader:Dg,fragmentShader:Ng,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new vi(new zr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Fg=class extends Or{constructor(e,t){super();let i=this,r=null,a=1,s=null,n="local-floor",o=1,l=null,h=null,c=null,p=null,d=null,u=null,f=typeof XRWebGLBinding<"u",x=new Ug,g={},m=t.getContextAttributes(),_=null,w=null,M=[],E=[],A=new Ve,v=null,b=null,C=new Ui;C.viewport=new Zt;let O=new Ui;O.viewport=new Zt;let L=[C,O],z=new vf,ne=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(pe){let Ce=M[pe];return Ce===void 0&&(Ce=new Qn,M[pe]=Ce),Ce.getTargetRaySpace()},this.getControllerGrip=function(pe){let Ce=M[pe];return Ce===void 0&&(Ce=new Qn,M[pe]=Ce),Ce.getGripSpace()},this.getHand=function(pe){let Ce=M[pe];return Ce===void 0&&(Ce=new Qn,M[pe]=Ce),Ce.getHandSpace()};function Z(pe){let Ce=E.indexOf(pe.inputSource);if(Ce===-1)return;let Xe=M[Ce];Xe!==void 0&&(Xe.update(pe.inputSource,pe.frame,l||s),Xe.dispatchEvent({type:pe.type,data:pe.inputSource}))}function ae(){r.removeEventListener("select",Z),r.removeEventListener("selectstart",Z),r.removeEventListener("selectend",Z),r.removeEventListener("squeeze",Z),r.removeEventListener("squeezestart",Z),r.removeEventListener("squeezeend",Z),r.removeEventListener("end",ae),r.removeEventListener("inputsourceschange",$);for(let pe=0;pe<M.length;pe++){let Ce=E[pe];Ce!==null&&(E[pe]=null,M[pe].disconnect(Ce))}ne=null,B=null,x.reset();for(let pe in g)delete g[pe];if(e.setRenderTarget(_),d=null,p=null,c=null,r=null,w=null,ot.stop(),i.isPresenting=!1,e.setPixelRatio(v),e.setSize(A.width,A.height,!1),b!==null){let pe=b.camera;pe.fov=b.fov,pe.zoom=b.zoom,pe.updateProjectionMatrix(),b=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(pe){a=pe,i.isPresenting===!0&&Pt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(pe){n=pe,i.isPresenting===!0&&Pt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||s},this.setReferenceSpace=function(pe){l=pe},this.getBaseLayer=function(){return p===null?d:p},this.getBinding=function(){return c===null&&f&&(c=new XRWebGLBinding(r,t)),c},this.getFrame=function(){return u},this.getSession=function(){return r},this.setSession=async function(pe){if(r=pe,r!==null){if(_=e.getRenderTarget(),r.addEventListener("select",Z),r.addEventListener("selectstart",Z),r.addEventListener("selectend",Z),r.addEventListener("squeeze",Z),r.addEventListener("squeezestart",Z),r.addEventListener("squeezeend",Z),r.addEventListener("end",ae),r.addEventListener("inputsourceschange",$),m.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(A),f&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ce=null,Xe=null,nt=null;m.depth&&(nt=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ce=m.stencil?en:Ja,Xe=m.stencil?Lo:Ur);let Ke={colorFormat:t.RGBA8,depthFormat:nt,scaleFactor:a};c=this.getBinding(),p=c.createProjectionLayer(Ke),r.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),w=new Ti(p.textureWidth,p.textureHeight,{format:da,type:pr,depthTexture:new ma(p.textureWidth,p.textureHeight,Xe,void 0,void 0,void 0,void 0,void 0,void 0,Ce),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let Ce={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:a};d=new XRWebGLLayer(r,t,Ce),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),w=new Ti(d.framebufferWidth,d.framebufferHeight,{format:da,type:pr,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(o),l=null,s=await r.requestReferenceSpace(n),ot.setContext(r),ot.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function $(pe){for(let Ce=0;Ce<pe.removed.length;Ce++){let Xe=pe.removed[Ce],nt=E.indexOf(Xe);nt>=0&&(E[nt]=null,M[nt].disconnect(Xe))}for(let Ce=0;Ce<pe.added.length;Ce++){let Xe=pe.added[Ce],nt=E.indexOf(Xe);if(nt===-1){for(let De=0;De<M.length;De++)if(De>=E.length){E.push(Xe),nt=De;break}else if(E[De]===null){E[De]=Xe,nt=De;break}if(nt===-1)break}let Ke=M[nt];Ke&&Ke.connect(Xe)}}function xe(pe,Ce){Ce===null?pe.matrixWorld.copy(pe.matrix):pe.matrixWorld.multiplyMatrices(Ce.matrixWorld,pe.matrix),pe.matrixWorldInverse.copy(pe.matrixWorld).invert()}this.updateCamera=function(pe){if(r===null)return;let Ce=pe.near,Xe=pe.far;x.texture!==null&&(x.depthNear>0&&(Ce=x.depthNear),x.depthFar>0&&(Xe=x.depthFar)),z.near=O.near=C.near=Ce,z.far=O.far=C.far=Xe,(ne!==z.near||B!==z.far)&&(r.updateRenderState({depthNear:z.near,depthFar:z.far}),ne=z.near,B=z.far),z.layers.mask=pe.layers.mask|6,C.layers.mask=z.layers.mask&-5,O.layers.mask=z.layers.mask&-3;let nt=pe.parent,Ke=z.cameras;xe(z,nt);for(let De=0;De<Ke.length;De++)xe(Ke[De],nt);z.projectionMatrix.copy(C.projectionMatrix),z.projectionMatrixInverse.copy(C.projectionMatrixInverse),b===null&&pe.isPerspectiveCamera&&(b={camera:pe,fov:pe.fov,zoom:pe.zoom}),te(pe,z,nt)};function te(pe,Ce,Xe){Xe===null?pe.matrix.copy(Ce.matrixWorld):(pe.matrix.copy(Xe.matrixWorld),pe.matrix.invert(),pe.matrix.multiply(Ce.matrixWorld)),pe.matrix.decompose(pe.position,pe.quaternion,pe.scale),pe.updateMatrixWorld(!0),pe.projectionMatrix.copy(Ce.projectionMatrix),pe.projectionMatrixInverse.copy(Ce.projectionMatrixInverse),pe.isPerspectiveCamera&&(pe.fov=Ka*2*Math.atan(1/pe.projectionMatrix.elements[5]),pe.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(p!==null||d!==null)return o},this.setFoveation=function(pe){o=pe,p!==null&&(p.fixedFoveation=pe),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=pe)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(z)},this.getCameraTexture=function(pe){return g[pe]};let de=null;function fe(pe,Ce){if(h=Ce.getViewerPose(l||s),u=Ce,h!==null){let Xe=h.views;d!==null&&(e.setRenderTargetFramebuffer(w,d.framebuffer),e.setRenderTarget(w));let nt=!1;Xe.length!==z.cameras.length&&(z.cameras.length=0,nt=!0);for(let De=0;De<Xe.length;De++){let _t=Xe[De],yt=null;if(d!==null)yt=d.getViewport(_t);else{let Ut=c.getViewSubImage(p,_t);yt=Ut.viewport,De===0&&(e.setRenderTargetTextures(w,Ut.colorTexture,Ut.depthStencilTexture),e.setRenderTarget(w))}let tt=L[De];tt===void 0&&(tt=new Ui,tt.layers.enable(De),tt.viewport=new Zt,L[De]=tt),tt.matrix.fromArray(_t.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(_t.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(yt.x,yt.y,yt.width,yt.height),De===0&&(z.matrix.copy(tt.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),nt===!0&&z.cameras.push(tt)}let Ke=r.enabledFeatures;if(Ke&&Ke.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&f){c=i.getBinding();let De=c.getDepthInformation(Xe[0]);De&&De.isValid&&De.texture&&x.init(De,r.renderState)}if(Ke&&Ke.includes("camera-access")&&f){e.state.unbindTexture(),c=i.getBinding();for(let De=0;De<Xe.length;De++){let _t=Xe[De].camera;if(_t){let yt=g[_t];yt||(yt=new nu,g[_t]=yt);let tt=c.getCameraImage(_t);yt.sourceTexture=tt}}}}for(let Xe=0;Xe<M.length;Xe++){let nt=E[Xe],Ke=M[Xe];nt!==null&&Ke!==void 0&&Ke.update(nt,Ce,l||s)}de&&de(pe,Ce),Ce.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Ce}),u=null}let ot=new Gu;ot.setAnimationLoop(fe),this.setAnimationLoop=function(pe){de=pe},this.dispose=function(){}}},Bg=new Bt,$u=new Ft;$u.set(-1,0,0,0,1,0,0,0,1);function Og(e,t){function i(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function r(g,m){m.color.getRGB(g.fogColor.value,Ou(e)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function a(g,m,_,w,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?s(g,m):m.isMeshLambertMaterial?(s(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(s(g,m),p(g,m)):m.isMeshPhongMaterial?(s(g,m),c(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(s(g,m),d(g,m),m.isMeshPhysicalMaterial&&u(g,m,M)):m.isMeshMatcapMaterial?(s(g,m),f(g,m)):m.isMeshDepthMaterial?s(g,m):m.isMeshDistanceMaterial?(s(g,m),x(g,m)):m.isMeshNormalMaterial?s(g,m):m.isLineBasicMaterial?(n(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,_,w):m.isSpriteMaterial?h(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,i(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,i(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,i(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===1&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,i(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===1&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,i(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,i(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,i(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let _=t.get(m),w=_.envMap,M=_.envMapRotation;w&&(g.envMap.value=w,g.envMapRotation.value.setFromMatrix4(Bg.makeRotationFromEuler(M)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply($u),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,i(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,i(m.aoMap,g.aoMapTransform))}function n(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,i(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,_,w){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*_,g.scale.value=w*.5,m.map&&(g.map.value=m.map,i(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,i(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,i(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,i(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function p(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,i(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,i(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function u(g,m,_){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,i(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,i(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,i(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,i(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,i(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,i(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===1&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,i(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,i(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,i(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,i(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,i(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,i(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,i(m.specularIntensityMap,g.specularIntensityMapTransform))}function f(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let _=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:a}}function kg(e,t,i,r){let a={},s={};function n(_,w){let M=w.program;r.uniformBlockBinding(_,M,a[_.id])}function o(_,w){let M=a[_.id];M===void 0&&(f(_),M=l(_),a[_.id]=M,_.addEventListener("dispose",g));let E=w.program;r.updateUBOMapping(_,E);let A=t.render.frame;s[_.id]!==A&&(h(_),s[_.id]=A)}function l(_){let w=e.createBuffer(),M=_.__size,E=_.usage;return e.bindBuffer(e.UNIFORM_BUFFER,w),e.bufferData(e.UNIFORM_BUFFER,M,E),e.bindBuffer(e.UNIFORM_BUFFER,null),w}function h(_){let w=a[_.id],M=_.uniforms,E=_.__cache;e.bindBuffer(e.UNIFORM_BUFFER,w);for(let A=0,v=M.length;A<v;A++){let b=M[A];if(Array.isArray(b))for(let C=0,O=b.length;C<O;C++)c(b[C],A,C,E);else c(b,A,0,E)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function c(_,w,M,E){if(d(_,w,M,E)===!0){let A=_.__offset,v=_.value;if(Array.isArray(v)){let b=0;for(let C=0;C<v.length;C++){let O=v[C],L=x(O,!0);p(O,_.__data,b),b+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else p(v,_.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,A,_.__data)}}function p(_,w,M){typeof _=="number"||typeof _=="boolean"?w[M]=_:_.isMatrix3?(w[M]=_.elements[0],w[M+1]=_.elements[1],w[M+2]=_.elements[2],w[M+3]=0,w[M+4]=_.elements[3],w[M+5]=_.elements[4],w[M+6]=_.elements[5],w[M+7]=0,w[M+8]=_.elements[6],w[M+9]=_.elements[7],w[M+10]=_.elements[8],w[M+11]=0):ArrayBuffer.isView(_)?w.set(_.subarray(0,w.length-M),M):_.toArray(w,M)}function d(_,w,M,E){let A=_.value,v=w+"_"+M;if(Array.isArray(A)){E[v]===void 0&&(E[v]=[]);let b=E[v],C=!1;for(let O=0;O<A.length;O++)u(A[O],b,O)===!0&&(C=!0);return C}return u(A,E,v)}function u(_,w,M){if(w[M]===void 0)return w[M]=typeof _=="number"||typeof _=="boolean"?_:ArrayBuffer.isView(_)?_.slice():_.clone(),!0;{let E=w[M];if(typeof _=="number"||typeof _=="boolean"){if(E!==_)return w[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(E.equals(_)===!1)return E.copy(_),!0}}return!1}function f(_){let w=_.uniforms,M=0;for(let A=0,v=w.length;A<v;A++){let b=Array.isArray(w[A])?w[A]:[w[A]];for(let C=0,O=b.length;C<O;C++){let L=b[C],z=Array.isArray(L.value)?L.value:[L.value],ne=Array.isArray(w[A])||Array.isArray(L.value),B=M;for(let Z=0,ae=z.length;Z<ae;Z++){let $=z[Z],xe=x($,ne),te=M%16,de=te%xe.boundary,fe=te+de;M+=de,fe!==0&&16-fe<xe.storage&&(M+=16-fe),Z===0&&(B=M),M+=xe.storage}L.__data=new(L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array)((M-B)/Float32Array.BYTES_PER_ELEMENT),L.__offset=B}}let E=M%16;return E>0&&(M+=16-E),_.__size=M,_.__cache={},this}function x(_,w){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?Pt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):Pt("WebGLRenderer: Unsupported uniform value type.",_),w===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(_){let w=_.target;w.removeEventListener("dispose",g),e.deleteBuffer(a[w.id]),delete a[w.id],delete s[w.id]}function m(){for(let _ in a)e.deleteBuffer(a[_]);a={},s={}}return{bind:n,update:o,dispose:m}}var zg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),$i=null;function Gg(){return $i===null&&($i=new Qp(zg,16,16,tn,ir),$i.name="DFG_LUT",$i.minFilter=wi,$i.magFilter=wi,$i.wrapS=dr,$i.wrapT=dr,$i.generateMipmaps=!1,$i.needsUpdate=!0),$i}var Qu=class{constructor(e={}){let{canvas:t=pp(),context:i=null,depth:r=!0,stencil:a=!1,alpha:s=!1,antialias:n=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:c=!1,reversedDepthBuffer:p=!1,outputBufferType:d=pr}=e;this.isWebGLRenderer=!0;let u;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=i.getContextAttributes().alpha}else u=s;let f=d,x=new Set([zh,kh,Oh]),g=new Set([pr,Ur,Uh,Lo,Fh,Bh]),m=new Uint32Array(4),_=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[]},M=null,E=null,A=[],v=[],b=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,O=!1,L=null,z=null,ne=null,B=null;this._outputColorSpace=Vi;let Z=0,ae=0,$=null,xe=-1,te=null,de=new Zt,fe=new Zt,ot=null,pe=new jt(0),Ce=0,Xe=t.width,nt=t.height,Ke=1,De=null,_t=null,yt=new Zt(0,0,Xe,nt),tt=new Zt(0,0,Xe,nt),Ut=!1,Pe=new $a,Be=new eu,Oe=!1,Q=!1,$e=new Bt,ct=new P,gt=new Zt,Et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Lt=!1;function Wt(){return $===null?Ke:1}let W=i;function Kt(S,D){return t.getContext(S,D)}let wt,Yt,Ze,Xt,vt,Mt,N,T,y,R,j,H,X,J,U,Y,_e,I,K,ue,me,ye,be;try{let S={alpha:!0,depth:r,stencil:a,antialias:n,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:c};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r187"),t.addEventListener("webglcontextlost",Re,!1),t.addEventListener("webglcontextrestored",je,!1),t.addEventListener("webglcontextcreationerror",Qe,!1),W===null){let D="webgl2";if(W=Kt(D,S),W===null)throw Kt(D)?Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ge()}catch(S){throw t.removeEventListener("webglcontextlost",Re,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",Qe,!1),Dt("WebGLRenderer: "+S.message),S}function Ge(){wt=new Xf(W),wt.init(),me=new Lg(W,wt),Yt=new Nf(W,wt,e,me),Ze=new Pg(W,wt),Yt.reversedDepthBuffer&&p&&Ze.buffers.depth.setReversed(!0),z=W.createFramebuffer(),ne=W.createFramebuffer(),B=W.createFramebuffer(),Xt=new Yf(W),vt=new gg,Mt=new Ig(W,wt,Ze,vt,Yt,me,Xt),N=new Wf(C),T=new Rf(W),ye=new Lf(W,T),y=new jf(W,T,Xt,ye),R=new Jf(W,y,T,ye,Xt),I=new Zf(W,Yt,Mt),U=new Uf(vt),j=new fg(C,N,wt,Yt,ye,U),H=new Og(C,vt),X=new yg,J=new wg(wt),_e=new If(C,N,Ze,R,u,o),Y=new Rg(C,R,Yt),be=new kg(W,Xt,Yt,Ze),K=new Df(W,wt,Xt),ue=new qf(W,wt,Xt),Xt.programs=j.programs,C.capabilities=Yt,C.extensions=wt,C.properties=vt,C.renderLists=X,C.shadowMap=Y,C.state=Ze,C.info=Xt}f!==1009&&(b=new $f(f,t.width,t.height,n,r,a));let ge=new Fg(C,W);this.xr=ge,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let S=wt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=wt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return Ke},this.setPixelRatio=function(S){S!==void 0&&(Ke=S,this.setSize(Xe,nt,!1))},this.getSize=function(S){return S.set(Xe,nt)},this.setSize=function(S,D,V=!0){if(ge.isPresenting){Pt("WebGLRenderer: Can't change size while VR device is presenting.");return}Xe=S,nt=D,t.width=Math.floor(S*Ke),t.height=Math.floor(D*Ke),V===!0&&(t.style.width=S+"px",t.style.height=D+"px"),b!==null&&b.setSize(t.width,t.height),this.setViewport(0,0,S,D)},this.getDrawingBufferSize=function(S){return S.set(Xe*Ke,nt*Ke).floor()},this.setDrawingBufferSize=function(S,D,V){Xe=S,nt=D,Ke=V,t.width=Math.floor(S*V),t.height=Math.floor(D*V),this.setViewport(0,0,S,D)},this.setEffects=function(S){if(f===1009){Dt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let D=0;D<S.length;D++)if(S[D].isOutputPass===!0){Pt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}b.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(de)},this.getViewport=function(S){return S.copy(yt)},this.setViewport=function(S,D,V,G){S.isVector4?yt.set(S.x,S.y,S.z,S.w):yt.set(S,D,V,G),Ze.viewport(de.copy(yt).multiplyScalar(Wt()).round())},this.getScissor=function(S){return S.copy(tt)},this.setScissor=function(S,D,V,G){S.isVector4?tt.set(S.x,S.y,S.z,S.w):tt.set(S,D,V,G),Ze.scissor(fe.copy(tt).multiplyScalar(Wt()).round())},this.getScissorTest=function(){return Ut},this.setScissorTest=function(S){Ze.setScissorTest(Ut=S)},this.setOpaqueSort=function(S){De=S},this.setTransparentSort=function(S){_t=S},this.getClearColor=function(S){return S.copy(_e.getClearColor())},this.setClearColor=function(){_e.setClearColor(...arguments)},this.getClearAlpha=function(){return _e.getClearAlpha()},this.setClearAlpha=function(){_e.setClearAlpha(...arguments)},this.clear=function(S=!0,D=!0,V=!0){let G=0;if(S){let k=!1;if($!==null){let oe=$.texture.format;k=x.has(oe)}if(k){let oe=$.texture.type,ce=g.has(oe),re=_e.getClearColor(),q=_e.getClearAlpha(),he=re.r,ve=re.g,Se=re.b;ce?(m[0]=he,m[1]=ve,m[2]=Se,m[3]=q,W.clearBufferuiv(W.COLOR,0,m)):(_[0]=he,_[1]=ve,_[2]=Se,_[3]=q,W.clearBufferiv(W.COLOR,0,_))}else G|=W.COLOR_BUFFER_BIT}D&&(G|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),V&&(G|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&W.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),L=S},this.dispose=function(){t.removeEventListener("webglcontextlost",Re,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",Qe,!1),_e.dispose(),X.dispose(),J.dispose(),Mt.dispose(),vt.dispose(),N.dispose(),R.dispose(),y.dispose(),ye.dispose(),be.dispose(),j.dispose(),ge.dispose(),ge.removeEventListener("sessionstart",se),ge.removeEventListener("sessionend",le),Me.stop()};function Re(S){S.preventDefault(),on("WebGLRenderer: Context Lost."),O=!0}function je(){on("WebGLRenderer: Context Restored."),O=!1;let S=Xt.autoReset,D=Y.enabled,V=Y.autoUpdate,G=Y.needsUpdate,k=Y.type;Ge(),Xt.autoReset=S,Y.enabled=D,Y.autoUpdate=V,Y.needsUpdate=G,Y.type=k}function Qe(S){Dt("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function We(S){let D=S.target;D.removeEventListener("dispose",We),Ct(D)}function Ct(S){Rt(S),vt.remove(S)}function Rt(S){let D=vt.get(S).programs;D!==void 0&&(D.forEach(function(V){j.releaseProgram(V)}),S.isShaderMaterial&&j.releaseShaderCache(S))}this.renderBufferDirect=function(S,D,V,G,k,oe){D===null&&(D=Et);let ce=k.isMesh&&k.matrixWorld.determinantAffine()<0,re=Ne(S,D,V,G,k);Ze.setMaterial(G,ce);let q=V.index,he=1;if(G.wireframe===!0){if(q=y.getWireframeAttribute(V),q===void 0)return;he=2}let ve=V.drawRange,Se=V.attributes.position,ie=ve.start*he,qe=(ve.start+ve.count)*he;oe!==null&&(ie=Math.max(ie,oe.start*he),qe=Math.min(qe,(oe.start+oe.count)*he)),q===null?Se!=null&&(ie=Math.max(ie,0),qe=Math.min(qe,Se.count)):(ie=Math.max(ie,0),qe=Math.min(qe,q.count));let Le=qe-ie;if(Le<0||Le===1/0)return;ye.setup(k,G,re,V,q);let Ye,ze=K;if(q!==null&&(Ye=T.get(q),ze=ue,ze.setIndex(Ye)),k.isMesh)G.wireframe===!0?(Ze.setLineWidth(G.wireframeLinewidth*Wt()),ze.setMode(W.LINES)):ze.setMode(W.TRIANGLES);else if(k.isLine){let st=G.linewidth;st===void 0&&(st=1),Ze.setLineWidth(st*Wt()),k.isLineSegments?ze.setMode(W.LINES):k.isLineLoop?ze.setMode(W.LINE_LOOP):ze.setMode(W.LINE_STRIP)}else k.isPoints?ze.setMode(W.POINTS):k.isSprite&&ze.setMode(W.TRIANGLES);if(k.isBatchedMesh)if(wt.get("WEBGL_multi_draw"))ze.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let st=k._multiDrawStarts,Ee=k._multiDrawCounts,Ue=k._multiDrawCount,dt=q?T.get(q).bytesPerElement:1,et=vt.get(G).currentProgram.getUniforms();for(let xt=0;xt<Ue;xt++)et.setValue(W,"_gl_DrawID",xt),ze.render(st[xt]/dt,Ee[xt])}else if(k.isInstancedMesh)ze.renderInstances(ie,Le,k.count);else if(V.isInstancedBufferGeometry){let st=V._maxInstanceCount===void 0?1/0:V._maxInstanceCount,Ee=Math.min(V.instanceCount,st);ze.renderInstances(ie,Le,Ee)}else ze.render(ie,Le)};function Qt(S,D,V,G){L!==null&&S.isNodeMaterial&&L.setObject(G,S),Oe===!0&&U.setState(S,V,!1),S.transparent===!0&&S.side===2&&S.forceSinglePass===!1?(S.side=1,S.needsUpdate=!0,we(S,D,G),S.side=0,S.needsUpdate=!0,we(S,D,G),S.side=2):we(S,D,G)}this.compile=function(S,D,V=null){V===null&&(V=S),L!==null&&L.renderStart(S,D,V),E=J.get(V),E.init(D),v.push(E),V.traverseVisible(function(k){k.isLight&&k.layers.test(D.layers)&&(E.pushLight(k),k.castShadow&&E.pushShadow(k))}),S!==V&&S.traverseVisible(function(k){k.isLight&&k.layers.test(D.layers)&&(E.pushLight(k),k.castShadow&&E.pushShadow(k))}),E.setupLights(),L!==null&&L.updateLights(E.state.lightsArray),Q=this.localClippingEnabled,Oe=U.init(this.clippingPlanes,Q),Oe===!0&&U.setGlobalState(this.clippingPlanes,D),L!==null&&Y.render(E.state.shadowsArray,V,D);let G=new Set;return S.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let oe=k.material;if(oe)if(Array.isArray(oe))for(let ce=0;ce<oe.length;ce++){let re=oe[ce];Qt(re,V,D,k),G.add(re)}else Qt(oe,V,D,k),G.add(oe)}),E=v.pop(),L!==null&&L.renderEnd(),G},this.compileAsync=function(S,D,V=null){let G=this.compile(S,D,V);return new Promise(k=>{function oe(){if(G.forEach(function(ce){let re=vt.get(ce).currentProgram;(re===void 0||re.isReady())&&G.delete(ce)}),G.size===0){k(S);return}setTimeout(oe,10)}wt.get("KHR_parallel_shader_compile")===null?setTimeout(oe,10):oe()})};let di=null;function Ie(S){di&&di(S)}function se(){Me.stop()}function le(){Me.start()}let Me=new Gu;Me.setAnimationLoop(Ie),typeof self<"u"&&Me.setContext(self),this.setAnimationLoop=function(S){di=S,ge.setAnimationLoop(S),S===null?Me.stop():Me.start()},ge.addEventListener("sessionstart",se),ge.addEventListener("sessionend",le),this.render=function(S,D){if(D!==void 0&&D.isCamera!==!0){Dt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;L!==null&&L.renderStart(S,D);let V=ge.enabled===!0&&ge.isPresenting===!0,G=b!==null&&($===null||V)&&b.begin(C,$);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),ge.enabled===!0&&ge.isPresenting===!0&&(b===null||b.isCompositing()===!1)&&(ge.cameraAutoUpdate===!0&&ge.updateCamera(D),D=ge.getCamera()),S.isScene===!0&&S.onBeforeRender(C,S,D,$),E=J.get(S,v.length),E.init(D),E.state.textureUnits=Mt.getTextureUnits(),v.push(E),$e.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?Be.setFromArrayCamera(D):Pe.setFromProjectionMatrix($e,Fr,D.reversedDepth),Q=this.localClippingEnabled,Oe=U.init(this.clippingPlanes,Q),M=X.get(S,A.length),M.init(),A.push(M),this.info.render.frame++,ge.enabled===!0&&ge.isPresenting===!0){let oe=C.xr.getDepthSensingMesh();oe!==null&&Te(oe,D,-1/0,C.sortObjects)}Te(S,D,0,C.sortObjects),M.finish(),L!==null&&L.updateLights(E.state.lightsArray),C.sortObjects===!0&&M.sort(De,_t),Lt=ge.enabled===!1||ge.isPresenting===!1||ge.hasDepthSensing()===!1,Lt&&_e.addToRenderList(M,S),this.info.autoReset===!0&&this.info.reset(),Oe===!0&&U.beginShadows();let k=E.state.shadowsArray;if(Y.render(k,S,D),Oe===!0&&U.endShadows(),(G&&b.hasRenderPass())===!1){let oe=M.opaque,ce=M.transmissive;if(E.setupLights(),D.isArrayCamera){let re=D.cameras;if(ce.length>0)for(let q=0,he=re.length;q<he;q++){let ve=re[q];ee(oe,ce,S,ve)}Lt&&_e.render(S);for(let q=0,he=re.length;q<he;q++){let ve=re[q];F(M,S,ve,ve.viewport)}}else ce.length>0&&ee(oe,ce,S,D),Lt&&_e.render(S),F(M,S,D)}$!==null&&ae===0&&(Mt.updateMultisampleRenderTarget($),Mt.updateRenderTargetMipmap($)),G&&b.end(C),S.isScene===!0&&S.onAfterRender(C,S,D),ye.resetDefaultState(),xe=-1,te=null,v.pop(),v.length>0?(E=v[v.length-1],Mt.setTextureUnits(E.state.textureUnits),Oe===!0&&U.setGlobalState(C.clippingPlanes,E.state.camera)):E=null,A.pop(),M=A.length>0?A[A.length-1]:null,L!==null&&L.renderEnd()};function Te(S,D,V,G){if(S.visible===!1)return;if(S.layers.test(D.layers)){if(S.isGroup)V=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(D);else if(S.isLight)E.pushLight(S),S.castShadow&&E.pushShadow(S);else if(S.isSprite){let oe=D.isArrayCamera?Be:Pe;if(!S.frustumCulled||S.intersectsFrustum(oe)){G&&gt.setFromMatrixPosition(S.matrixWorld).applyMatrix4($e);let ce=R.update(S),re=S.material;re.visible&&M.push(S,ce,re,V,gt.z,null,D)}}else if(S.isMesh||S.isLine||S.isPoints){let oe=D.isArrayCamera?Be:Pe;if(!S.frustumCulled||S.intersectsFrustum(oe)){let ce=R.update(S),re=S.material;if(G&&(S.boundingSphere===void 0?(ce.boundingSphere===null&&ce.computeBoundingSphere(),gt.copy(ce.boundingSphere.center)):(S.boundingSphere===null&&S.computeBoundingSphere(),gt.copy(S.boundingSphere.center)),gt.applyMatrix4(S.matrixWorld).applyMatrix4($e)),Array.isArray(re)){let q=ce.groups;for(let he=0,ve=q.length;he<ve;he++){let Se=q[he],ie=re[Se.materialIndex];ie&&ie.visible&&M.push(S,ce,ie,V,gt.z,Se,D)}}else re.visible&&M.push(S,ce,re,V,gt.z,null,D)}}}let k=S.children;for(let oe=0,ce=k.length;oe<ce;oe++)Te(k[oe],D,V,G)}function F(S,D,V,G){let{opaque:k,transmissive:oe,transparent:ce}=S;E.setupLightsView(V),Oe===!0&&U.setGlobalState(C.clippingPlanes,V),G&&Ze.viewport(de.copy(G)),k.length>0&&He(k,D,V),oe.length>0&&He(oe,D,V),ce.length>0&&He(ce,D,V),Ze.buffers.depth.setTest(!0),Ze.buffers.depth.setMask(!0),Ze.buffers.color.setMask(!0),Ze.setPolygonOffset(!1)}function ee(S,D,V,G){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[G.id]===void 0){let Se=wt.has("EXT_color_buffer_half_float")||wt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[G.id]=new Ti(1,1,{generateMipmaps:!0,type:Se?ir:pr,minFilter:cn,samples:Math.max(4,Yt.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:qt.workingColorSpace})}let k=E.state.transmissionRenderTarget[G.id],oe=G.viewport||de;k.setSize(oe.z*C.transmissionResolutionScale,oe.w*C.transmissionResolutionScale);let ce=C.getRenderTarget(),re=C.getActiveCubeFace(),q=C.getActiveMipmapLevel();C.setRenderTarget(k),C.getClearColor(pe),Ce=C.getClearAlpha(),Ce<1&&C.setClearColor(16777215,.5),C.clear(),Lt&&_e.render(V);let he=C.toneMapping;C.toneMapping=0;let ve=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),E.setupLightsView(G),Oe===!0&&U.setGlobalState(C.clippingPlanes,G),He(S,V,G),Mt.updateMultisampleRenderTarget(k),Mt.updateRenderTargetMipmap(k),wt.has("WEBGL_multisampled_render_to_texture")===!1){let Se=!1;for(let ie=0,qe=D.length;ie<qe;ie++){let{object:Le,geometry:Ye,material:ze,group:st}=D[ie];if(ze.side===2&&Le.layers.test(G.layers)){let Ee=ze.side;ze.side=1,ze.needsUpdate=!0,ut(Le,V,G,Ye,ze,st),ze.side=Ee,ze.needsUpdate=!0,Se=!0}}Se===!0&&(Mt.updateMultisampleRenderTarget(k),Mt.updateRenderTargetMipmap(k))}C.setRenderTarget(ce,re,q),C.setClearColor(pe,Ce),ve!==void 0&&(G.viewport=ve),C.toneMapping=he}function He(S,D,V){let G=D.isScene===!0?D.overrideMaterial:null;for(let k=0,oe=S.length;k<oe;k++){let ce=S[k],{object:re,geometry:q,group:he}=ce,ve=ce.material;ve.allowOverride===!0&&G!==null&&(ve=G),re.layers.test(V.layers)&&ut(re,D,V,q,ve,he)}}function ut(S,D,V,G,k,oe){L!==null&&k.isNodeMaterial&&L.setObject(S,k),S.onBeforeRender(C,D,V,G,k,oe),S.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),k.onBeforeRender(C,D,V,G,S,oe),k.transparent===!0&&k.side===2&&k.forceSinglePass===!1?(k.side=1,k.needsUpdate=!0,C.renderBufferDirect(V,D,G,k,S,oe),k.side=0,k.needsUpdate=!0,C.renderBufferDirect(V,D,G,k,S,oe),k.side=2):C.renderBufferDirect(V,D,G,k,S,oe),S.onAfterRender(C,D,V,G,k,oe)}function ke(S){let D=0;for(let V of S)V.texture!==null&&D++;return D}function we(S,D,V){D.isScene!==!0&&(D=Et);let G=vt.get(S),k=E.state.lights,oe=E.state.shadowsArray,ce=k.state.version,re=j.getParameters(S,k.state,oe,D,V,E.state.lightProbeGridArray),q=j.getProgramCacheKey(re),he=G.programs;G.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?D.environment:null,G.fog=D.fog;let ve=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;G.envMap=N.get(S.envMap||G.environment,ve),G.envMapRotation=G.environment!==null&&S.envMap===null?D.environmentRotation:S.envMapRotation,he===void 0&&(S.addEventListener("dispose",We),he=new Map,G.programs=he,G.programVariants=new Map);let Se=he.get(q);if(Se!==void 0){if(G.currentProgram===Se&&G.lightsStateVersion===ce)return Je(S,re),Se}else re.uniforms=j.getUniforms(S),L!==null&&S.isNodeMaterial&&L.build(S,V,re),S.onBeforeCompile(re,C),Se=j.acquireProgram(re,q),he.set(q,Se),G.uniforms=re.uniforms;let ie=G.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(ie.clippingPlanes=U.uniform),Je(S,re),G.needsLights=St(S),G.lightsStateVersion=ce,G.needsLights&&(ie.ambientLightColor.value=k.state.ambient,ie.lightProbe.value=k.state.probe,ie.sunLights.value=k.state.sun,ie.sunLightShadows.value=k.state.sunShadow,ie.directionalLights.value=k.state.directional,ie.directionalLightShadows.value=k.state.directionalShadow,ie.spotLights.value=k.state.spot,ie.spotLightShadows.value=k.state.spotShadow,ie.rectAreaLights.value=k.state.rectArea,ie.ltc_1.value=k.state.rectAreaLTC1,ie.ltc_2.value=k.state.rectAreaLTC2,ie.pointLights.value=k.state.point,ie.pointLightShadows.value=k.state.pointShadow,ie.hemisphereLights.value=k.state.hemi,ie.sunShadowMatrix.value=k.state.sunShadowMatrix,ie.sunShadowCascade.value=k.state.sunShadowCascade,ie.directionalShadowMatrix.value=k.state.directionalShadowMatrix,ie.spotLightMatrix.value=k.state.spotLightMatrix,ie.spotLightMap.value=k.state.spotLightMap,ie.pointShadowMatrix.value=k.state.pointShadowMatrix),G.numLightProbeGrids=ke(E.state.lightProbeGridArray),G.currentProgram=Se,G.uniformsList=null,Se}function rt(S,D,V,G,k){let oe=vt.get(S),ce=oe.currentProgram.id+","+G+","+k,re=oe.programVariants.get(ce);return re===void 0?(re=we(S,D,V),oe.programVariants.set(ce,re)):(oe.currentProgram=re,oe.uniformsList=null,oe.outputColorSpace=G,oe.toneMapping=k),re}function Ae(S){if(S.uniformsList===null){let D=S.currentProgram.getUniforms();S.uniformsList=Qs.seqWithValue(D.seq,S.uniforms)}return S.uniformsList}function Je(S,D){let V=vt.get(S);V.outputColorSpace=D.outputColorSpace,V.batching=D.batching,V.batchingColor=D.batchingColor,V.instancing=D.instancing,V.instancingColor=D.instancingColor,V.instancingMorph=D.instancingMorph,V.skinning=D.skinning,V.morphTargets=D.morphTargets,V.morphNormals=D.morphNormals,V.morphColors=D.morphColors,V.morphTargetsCount=D.morphTargetsCount,V.numClippingPlanes=D.numClippingPlanes,V.numIntersection=D.numClipIntersection,V.vertexAlphas=D.vertexAlphas,V.vertexTangents=D.vertexTangents,V.toneMapping=D.toneMapping}function Ne(S,D,V,G,k){D.isScene!==!0&&(D=Et),Mt.resetTextureUnits();let oe=D.fog,ce=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?D.environment:null,re=$===null?C.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:qt.workingColorSpace,q=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,he=N.get(G.envMap||ce,q),ve=G.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Se=!!V.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),ie=!!V.morphAttributes.position,qe=!!V.morphAttributes.normal,Le=!!V.morphAttributes.color,Ye=0;G.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Ye=C.toneMapping);let ze=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,st=ze===void 0?0:ze.length,Ee=vt.get(G),Ue=E.state.lights;if(Oe===!0&&(Q===!0||S!==te)){let At=S===te&&G.id===xe;U.setState(G,S,At)}let dt=!1,et=!1;G.version===Ee.__version?Ee.needsLights&&Ee.lightsStateVersion!==Ue.state.version||k.isBatchedMesh&&Ee.batching===!1||!k.isBatchedMesh&&Ee.batching===!0||k.isBatchedMesh&&Ee.batchingColor===!0&&k._colorsTexture===null||k.isBatchedMesh&&Ee.batchingColor===!1&&k._colorsTexture!==null||k.isInstancedMesh&&Ee.instancing===!1||!k.isInstancedMesh&&Ee.instancing===!0||k.isSkinnedMesh&&Ee.skinning===!1||!k.isSkinnedMesh&&Ee.skinning===!0||k.isInstancedMesh&&Ee.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Ee.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Ee.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Ee.instancingMorph===!1&&k.morphTexture!==null?dt=!0:Ee.envMap===he?G.fog===!0&&Ee.fog!==oe||Ee.numClippingPlanes!==void 0&&(Ee.numClippingPlanes!==U.numPlanes||Ee.numIntersection!==U.numIntersection)?dt=!0:Ee.vertexAlphas===ve&&Ee.vertexTangents===Se&&Ee.morphTargets===ie&&Ee.morphNormals===qe&&Ee.morphColors===Le&&Ee.morphTargetsCount===st&&Ee.numLightProbeGrids===ke(E.state.lightProbeGridArray)?(Ee.outputColorSpace!==re||Ee.toneMapping!==Ye)&&(et=!0):dt=!0:dt=!0:(dt=!0,Ee.__version=G.version);let xt=Ee.currentProgram;(dt===!0||et===!0)&&(xt=et===!0?rt(G,D,k,re,Ye):we(G,D,k),L&&G.isNodeMaterial&&L.onUpdateProgram(G,xt,Ee));let Tt=!1,ft=!1,Ot=!1,mt=xt.getUniforms(),kt=Ee.uniforms;if(Ze.useProgram(xt.program)&&(Tt=!0,ft=!0,Ot=!0),G.id!==xe&&(xe=G.id,ft=!0),Tt||te!==S){Ze.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),mt.setValue(W,"projectionMatrix",S.projectionMatrix),mt.setValue(W,"viewMatrix",S.matrixWorldInverse);let At=mt.map.cameraPosition;At!==void 0&&At.setValue(W,ct.setFromMatrixPosition(S.matrixWorld)),Yt.logarithmicDepthBuffer&&mt.setValue(W,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&mt.setValue(W,"isOrthographic",S.isOrthographicCamera===!0),te!==S&&(te=S,ft=!0,Ot=!0)}if(Ee.needsLights&&(Ue.state.sunShadowMap.length>0&&mt.setValue(W,"sunShadowMap",Ue.state.sunShadowMap,Mt),Ue.state.directionalShadowMap.length>0&&mt.setValue(W,"directionalShadowMap",Ue.state.directionalShadowMap,Mt),Ue.state.spotShadowMap.length>0&&mt.setValue(W,"spotShadowMap",Ue.state.spotShadowMap,Mt),Ue.state.pointShadowMap.length>0&&mt.setValue(W,"pointShadowMap",Ue.state.pointShadowMap,Mt)),k.isSkinnedMesh){mt.setOptional(W,k,"bindMatrix"),mt.setOptional(W,k,"bindMatrixInverse");let At=k.skeleton;At&&(At.boneTexture===null&&At.computeBoneTexture(),mt.setValue(W,"boneTexture",At.boneTexture,Mt))}k.isBatchedMesh&&(mt.setOptional(W,k,"batchingTexture"),mt.setValue(W,"batchingTexture",k._matricesTexture,Mt),mt.setOptional(W,k,"batchingIdTexture"),mt.setValue(W,"batchingIdTexture",k._indirectTexture,Mt),mt.setOptional(W,k,"batchingColorTexture"),k._colorsTexture!==null&&mt.setValue(W,"batchingColorTexture",k._colorsTexture,Mt));let zt=V.morphAttributes;if((zt.position!==void 0||zt.normal!==void 0||zt.color!==void 0)&&I.update(k,V,xt),(ft||Ee.receiveShadow!==k.receiveShadow)&&(Ee.receiveShadow=k.receiveShadow,mt.setValue(W,"receiveShadow",k.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&D.environment!==null&&(kt.envMapIntensity.value=D.environmentIntensity),kt.dfgLUT!==void 0&&(kt.dfgLUT.value=Gg()),ft){if(mt.setValue(W,"toneMappingExposure",C.toneMappingExposure),Ee.needsLights&&at(kt,Ot),oe&&G.fog===!0&&H.refreshFogUniforms(kt,oe),H.refreshMaterialUniforms(kt,G,Ke,nt,E.state.transmissionRenderTarget[S.id]),Ee.needsLights&&Ee.numLightProbeGrids>0){let At=w,Gt=0;for(let Jt of E.state.lightProbeGridArray)Jt.texture!==null&&(At.textures[Gt]=Jt.texture,At.min[Gt]=Jt.boundingBox.min,At.max[Gt]=Jt.boundingBox.max,At.resolution[Gt]=Jt.resolution,Gt++);for(let Jt in At)At[Jt].length=Gt;kt.probesSH.value=At.textures,kt.probesMin.value=At.min,kt.probesMax.value=At.max,kt.probesResolution.value=At.resolution}Qs.upload(W,Ae(Ee),kt,Mt)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Qs.upload(W,Ae(Ee),kt,Mt),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&mt.setValue(W,"center",k.center),mt.setValue(W,"modelViewMatrix",k.modelViewMatrix),mt.setValue(W,"normalMatrix",k.normalMatrix),mt.setValue(W,"modelMatrix",k.matrixWorld),G.uniformsGroups!==void 0){let At=G.uniformsGroups;for(let Gt=0,Jt=At.length;Gt<Jt;Gt++){let pi=At[Gt];be.update(pi,xt),be.bind(pi,xt)}}return xt}function at(S,D){S.ambientLightColor.needsUpdate=D,S.lightProbe.needsUpdate=D,S.sunLights.needsUpdate=D,S.sunLightShadows.needsUpdate=D,S.directionalLights.needsUpdate=D,S.directionalLightShadows.needsUpdate=D,S.pointLights.needsUpdate=D,S.pointLightShadows.needsUpdate=D,S.spotLights.needsUpdate=D,S.spotLightShadows.needsUpdate=D,S.rectAreaLights.needsUpdate=D,S.hemisphereLights.needsUpdate=D}function St(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return ae},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(S,D,V){let G=vt.get(S);G.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),vt.get(S.texture).__webglTexture=D,vt.get(S.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:V,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,D){let V=vt.get(S);V.__webglFramebuffer=D,V.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(S,D=0,V=0){$=S,Z=D,ae=V;let G=null,k=!1,oe=!1;if(S){let ce=vt.get(S);if(ce.__useDefaultFramebuffer!==void 0){Ze.bindFramebuffer(W.FRAMEBUFFER,ce.__webglFramebuffer),de.copy(S.viewport),fe.copy(S.scissor),ot=S.scissorTest,Ze.viewport(de),Ze.scissor(fe),Ze.setScissorTest(ot),xe=-1;return}if(ce.__webglFramebuffer===void 0)Mt.setupRenderTarget(S);else if(ce.__hasExternalTextures)Mt.rebindTextures(S,vt.get(S.texture).__webglTexture,vt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let he=S.depthTexture;if(ce.__boundDepthTexture!==he){if(he!==null&&vt.has(he)&&(S.width!==he.image.width||S.height!==he.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Mt.setupDepthRenderbuffer(S)}}let re=S.texture;(re.isData3DTexture||re.isDataArrayTexture||re.isCompressedArrayTexture)&&(oe=!0);let q=vt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(G=Array.isArray(q[D])?q[D][V]:q[D],k=!0):G=S.samples>0&&Mt.useMultisampledRTT(S)===!1?vt.get(S).__webglMultisampledFramebuffer:Array.isArray(q)?q[V]:q,de.copy(S.viewport),fe.copy(S.scissor),ot=S.scissorTest}else de.copy(yt).multiplyScalar(Ke).floor(),fe.copy(tt).multiplyScalar(Ke).floor(),ot=Ut;if(V!==0&&(G=z),Ze.bindFramebuffer(W.FRAMEBUFFER,G)&&Ze.drawBuffers(S,G),Ze.viewport(de),Ze.scissor(fe),Ze.setScissorTest(ot),k){let ce=vt.get(S.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+D,ce.__webglTexture,V)}else if(oe){let ce=D;for(let re=0;re<S.textures.length;re++){let q=vt.get(S.textures[re]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+re,q.__webglTexture,V,ce)}}else if(S!==null&&V!==0){let ce=vt.get(S.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,ce.__webglTexture,V)}xe=-1};function it(S){let D=vt.get(S);return(D.__readFormat!==S.format||D.__readType!==S.type)&&(D.__readFormat=S.format,D.__readType=S.type,D.__formatReadable=Yt.textureFormatReadable(S.format),D.__typeReadable=Yt.textureTypeReadable(S.type)),D}this.readRenderTargetPixels=function(S,D,V,G,k,oe,ce,re=0){if(!(S&&S.isWebGLRenderTarget)){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let q=vt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&ce!==void 0&&(q=q[ce],Array.isArray(q)&&(q=q[0])),q){Ze.bindFramebuffer(W.FRAMEBUFFER,q);try{let he=S.textures[re],ve=he.format,Se=he.type;S.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+re);let ie=it(he);if(ie.__formatReadable===!1){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ie.__typeReadable===!1){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=S.width-G&&V>=0&&V<=S.height-k&&W.readPixels(D,V,G,k,me.convert(ve),me.convert(Se),oe)}finally{let he=$===null?null:vt.get($).__webglFramebuffer;Ze.bindFramebuffer(W.FRAMEBUFFER,he)}}},this.readRenderTargetPixelsAsync=async function(S,D,V,G,k,oe,ce,re=0){if(!(S&&S.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let q=vt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&ce!==void 0&&(q=q[ce],Array.isArray(q)&&(q=q[0])),q){if(D>=0&&D<=S.width-G&&V>=0&&V<=S.height-k){Ze.bindFramebuffer(W.FRAMEBUFFER,q);let he=S.textures[re],ve=he.format,Se=he.type;S.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+re);let ie=it(he);if(ie.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ie.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let qe=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,qe),W.bufferData(W.PIXEL_PACK_BUFFER,oe.byteLength,W.STREAM_READ),W.readPixels(D,V,G,k,me.convert(ve),me.convert(Se),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null);let Le=$===null?null:vt.get($).__webglFramebuffer;Ze.bindFramebuffer(W.FRAMEBUFFER,Le);let Ye=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await mp(W,Ye,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,qe),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,oe),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(qe),W.deleteSync(Ye),oe}throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,D=null,V=0){let G=2**-V,k=Math.floor(S.image.width*G),oe=Math.floor(S.image.height*G),ce=D===null?0:D.x,re=D===null?0:D.y;Mt.setTexture2D(S,0),W.copyTexSubImage2D(W.TEXTURE_2D,V,0,0,ce,re,k,oe),Ze.unbindTexture()},this.copyTextureToTexture=function(S,D,V=null,G=null,k=0,oe=0){let ce,re,q,he,ve,Se,ie,qe,Le,Ye=S.isCompressedTexture?S.mipmaps[oe]:S.image;if(V!==null)ce=V.max.x-V.min.x,re=V.max.y-V.min.y,q=V.isBox3?V.max.z-V.min.z:1,he=V.min.x,ve=V.min.y,Se=V.isBox3?V.min.z:0;else{let mt=2**-k;ce=Math.floor(Ye.width*mt),re=Math.floor(Ye.height*mt),q=S.isDataArrayTexture?Ye.depth:S.isData3DTexture?Math.floor(Ye.depth*mt):1,he=0,ve=0,Se=0}G===null?(ie=0,qe=0,Le=0):(ie=G.x,qe=G.y,Le=G.z);let ze=me.convert(D.format),st=me.convert(D.type),Ee;D.isData3DTexture?(Mt.setTexture3D(D,0),Ee=W.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(Mt.setTexture2DArray(D,0),Ee=W.TEXTURE_2D_ARRAY):(Mt.setTexture2D(D,0),Ee=W.TEXTURE_2D),Ze.activeTexture(W.TEXTURE0),Ze.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,D.flipY),Ze.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),Ze.pixelStorei(W.UNPACK_ALIGNMENT,D.unpackAlignment);let Ue=Ze.getParameter(W.UNPACK_ROW_LENGTH),dt=Ze.getParameter(W.UNPACK_IMAGE_HEIGHT),et=Ze.getParameter(W.UNPACK_SKIP_PIXELS),xt=Ze.getParameter(W.UNPACK_SKIP_ROWS),Tt=Ze.getParameter(W.UNPACK_SKIP_IMAGES);Ze.pixelStorei(W.UNPACK_ROW_LENGTH,Ye.width),Ze.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Ye.height),Ze.pixelStorei(W.UNPACK_SKIP_PIXELS,he),Ze.pixelStorei(W.UNPACK_SKIP_ROWS,ve),Ze.pixelStorei(W.UNPACK_SKIP_IMAGES,Se);let ft=S.isDataArrayTexture||S.isData3DTexture,Ot=D.isDataArrayTexture||D.isData3DTexture;if(S.isDepthTexture){let mt=vt.get(S),kt=vt.get(D),zt=vt.get(mt.__renderTarget),At=vt.get(kt.__renderTarget);Ze.bindFramebuffer(W.READ_FRAMEBUFFER,zt.__webglFramebuffer),Ze.bindFramebuffer(W.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let Gt=0;Gt<q;Gt++)ft&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,vt.get(S).__webglTexture,k,Se+Gt),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,vt.get(D).__webglTexture,oe,Le+Gt)),W.blitFramebuffer(he,ve,he+ce,ve+re,ie,qe,ie+ce,qe+re,W.DEPTH_BUFFER_BIT,W.NEAREST);Ze.bindFramebuffer(W.READ_FRAMEBUFFER,null),Ze.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(k!==0||S.isRenderTargetTexture||vt.has(S)){let mt=vt.get(S),kt=vt.get(D);Ze.bindFramebuffer(W.READ_FRAMEBUFFER,ne),Ze.bindFramebuffer(W.DRAW_FRAMEBUFFER,B);for(let zt=0;zt<q;zt++)ft?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,mt.__webglTexture,k,Se+zt):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,mt.__webglTexture,k),Ot?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,kt.__webglTexture,oe,Le+zt):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,kt.__webglTexture,oe),k===0?Ot?W.copyTexSubImage3D(Ee,oe,ie,qe,Le+zt,he,ve,ce,re):W.copyTexSubImage2D(Ee,oe,ie,qe,he,ve,ce,re):W.blitFramebuffer(he,ve,he+ce,ve+re,ie,qe,ie+ce,qe+re,W.COLOR_BUFFER_BIT,W.NEAREST);Ze.bindFramebuffer(W.READ_FRAMEBUFFER,null),Ze.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else Ot?S.isDataTexture||S.isData3DTexture?W.texSubImage3D(Ee,oe,ie,qe,Le,ce,re,q,ze,st,Ye.data):D.isCompressedArrayTexture?W.compressedTexSubImage3D(Ee,oe,ie,qe,Le,ce,re,q,ze,Ye.data):W.texSubImage3D(Ee,oe,ie,qe,Le,ce,re,q,ze,st,Ye):S.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,oe,ie,qe,ce,re,ze,st,Ye.data):S.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,oe,ie,qe,Ye.width,Ye.height,ze,Ye.data):W.texSubImage2D(W.TEXTURE_2D,oe,ie,qe,ce,re,ze,st,Ye);Ze.pixelStorei(W.UNPACK_ROW_LENGTH,Ue),Ze.pixelStorei(W.UNPACK_IMAGE_HEIGHT,dt),Ze.pixelStorei(W.UNPACK_SKIP_PIXELS,et),Ze.pixelStorei(W.UNPACK_SKIP_ROWS,xt),Ze.pixelStorei(W.UNPACK_SKIP_IMAGES,Tt),oe===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&W.generateMipmap(Ee),Ze.unbindTexture()},this.initRenderTarget=function(S){vt.get(S).__webglFramebuffer===void 0&&Mt.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Mt.setTextureCube(S,0):S.isData3DTexture?Mt.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Mt.setTexture2DArray(S,0):Mt.setTexture2D(S,0),Ze.unbindTexture()},this.resetState=function(){Z=0,ae=0,$=null,Ze.reset(),ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=qt._getDrawingBufferColorSpace(e),t.unpackColorSpace=qt._getUnpackColorSpace()}};var Hg=["ultra","high","medium","low","minimal"],ec={ultra:{id:"ultra",label:"\u6781\u81F4",summary:"\u5168\u7279\u6548\u5448\u73B0\uFF0C\u6C89\u6D78\u4F53\u9A8C\u62C9\u6EE1\u3002",dockRefraction:"rgb",wall:{animate:!0,tileLimit:144,wideTileLimit:336,overscan:300,tilt:12,depth:160,hoverLift:12,hoverPauseMs:200,arrival:!0,cullIntervalMs:60},background:{shader:!0,neural:!0,maxPixels:24e4,neuralMaxPixels:13e4},space:{quality:"high",antialias:!0,lyricRipple:!0,lyricParticles:420,dprScale:1,lyricLayer:"webgl",particleScale:1,starRiverParticles:1400,particleBloom:!0,particleRichNoise:!0,workshopGrid:320,workshopParticles:1,matterDetail:28,matterCloseDetail:!0,blackHoleScale:1,blackHoleAaTaps:6,blackHoleDiskDetail:"full",blackHoleBloomTiers:3,blackHoleSkyTwinkle:!0,christmasTreeDensityScale:1,christmasTreeDprCap:2,christmasTreeBloom:!0,christmasTreeBaubleScale:1,christmasTreePyroScale:1},card:{quality:"high",breathing:!0,idleFreeze:!1,travel:!0,depthLayers:!0},recordWall:{minPixelRatio:2,maxPixelRatio:3,scrollPixelBudget:28e5,reflection:!0,reflectionMaxEdge:1024,parallax:!0,antialias:!0}},high:{id:"high",label:"\u9AD8\u54C1\u8D28",summary:"\u4FDD\u7559\u5173\u952E\u89C6\u89C9\u6548\u679C\uFF0C\u753B\u8D28\u4E0E\u6027\u80FD\u517C\u5177\u3002",dockRefraction:"single",wall:{animate:!0,tileLimit:120,wideTileLimit:240,overscan:240,tilt:9,depth:120,hoverLift:8,hoverPauseMs:200,arrival:!0,cullIntervalMs:60},background:{shader:!0,neural:!0,maxPixels:2e5,neuralMaxPixels:1e5},space:{quality:"high",antialias:!0,lyricRipple:!0,lyricParticles:360,dprScale:1,lyricLayer:"webgl",particleScale:.85,starRiverParticles:1e3,particleBloom:!0,particleRichNoise:!0,workshopGrid:240,workshopParticles:1,matterDetail:24,matterCloseDetail:!0,blackHoleScale:1,blackHoleAaTaps:4,blackHoleDiskDetail:"full",blackHoleBloomTiers:3,blackHoleSkyTwinkle:!0,christmasTreeDensityScale:.88,christmasTreeDprCap:1.6,christmasTreeBloom:!0,christmasTreeBaubleScale:1,christmasTreePyroScale:1},card:{quality:"high",breathing:!0,idleFreeze:!1,travel:!0,depthLayers:!0},recordWall:{minPixelRatio:1.5,maxPixelRatio:2.25,scrollPixelBudget:22e5,reflection:!0,reflectionMaxEdge:768,parallax:!0,antialias:!0}},medium:{id:"medium",label:"\u5747\u8861",summary:"\u9002\u914D\u66F4\u591A\u8BBE\u5907\uFF0C\u63D0\u9AD8\u7A33\u5B9A\u4F53\u9A8C\u3002",dockRefraction:"single",wall:{animate:!0,tileLimit:96,wideTileLimit:180,overscan:180,tilt:6,depth:80,hoverLift:4,hoverPauseMs:160,arrival:!1,cullIntervalMs:90},background:{shader:!0,neural:!1,maxPixels:16e4,neuralMaxPixels:0},space:{quality:"balanced",antialias:!1,lyricRipple:!0,lyricParticles:260,dprScale:1,lyricLayer:"webgl",particleScale:.7,starRiverParticles:700,particleBloom:!0,particleRichNoise:!0,workshopGrid:168,workshopParticles:.5,matterDetail:18,matterCloseDetail:!0,blackHoleScale:1,blackHoleAaTaps:3,blackHoleDiskDetail:"medium",blackHoleBloomTiers:2,blackHoleSkyTwinkle:!0,christmasTreeDensityScale:.72,christmasTreeDprCap:1.35,christmasTreeBloom:!0,christmasTreeBaubleScale:.75,christmasTreePyroScale:.8},card:{quality:"high",breathing:!1,idleFreeze:!0,travel:!0,depthLayers:!0},recordWall:{minPixelRatio:1,maxPixelRatio:1.75,scrollPixelBudget:16e5,reflection:!0,reflectionMaxEdge:512,parallax:!0,antialias:!1}},low:{id:"low",label:"\u6D41\u7545",summary:"\u8F7B\u91CF\u7279\u6548\uFF0C\u64CD\u4F5C\u66F4\u987A\u6ED1\u3002",dockRefraction:"single",wall:{animate:!0,tileLimit:72,wideTileLimit:120,overscan:120,tilt:0,depth:0,hoverLift:0,hoverPauseMs:0,arrival:!1,cullIntervalMs:120},background:{shader:!0,neural:!1,maxPixels:11e4,neuralMaxPixels:0},space:{quality:"eco",antialias:!1,lyricRipple:!0,lyricParticles:180,dprScale:1,lyricLayer:"webgl",particleScale:.55,starRiverParticles:400,particleBloom:!1,particleRichNoise:!1,workshopGrid:112,workshopParticles:.25,matterDetail:12,matterCloseDetail:!1,blackHoleScale:1,blackHoleAaTaps:2,blackHoleDiskDetail:"lite",blackHoleBloomTiers:1,blackHoleSkyTwinkle:!1,christmasTreeDensityScale:.56,christmasTreeDprCap:1.15,christmasTreeBloom:!0,christmasTreeBaubleScale:.55,christmasTreePyroScale:.6},card:{quality:"low",breathing:!1,idleFreeze:!0,travel:!0,depthLayers:!0},recordWall:{minPixelRatio:1,maxPixelRatio:1.25,scrollPixelBudget:11e5,reflection:!1,reflectionMaxEdge:256,parallax:!1,antialias:!1}},minimal:{id:"minimal",label:"\u7701\u7535",summary:"\u6700\u4F4E\u8D44\u6E90\u6D88\u8017\uFF0C\u7EED\u822A\u66F4\u6301\u4E45\u3002",dockRefraction:"single",wall:{animate:!1,tileLimit:48,wideTileLimit:72,overscan:80,tilt:0,depth:0,hoverLift:0,hoverPauseMs:0,arrival:!1,cullIntervalMs:240},background:{shader:!1,neural:!1,maxPixels:0,neuralMaxPixels:0},space:{quality:"eco",antialias:!1,lyricRipple:!1,lyricParticles:120,dprScale:1,lyricLayer:"dom",particleScale:.38,starRiverParticles:0,particleBloom:!1,particleRichNoise:!1,workshopGrid:64,workshopParticles:0,matterDetail:8,matterCloseDetail:!1,blackHoleScale:1,blackHoleAaTaps:1,blackHoleDiskDetail:"lite",blackHoleBloomTiers:0,blackHoleSkyTwinkle:!1,christmasTreeDensityScale:.4,christmasTreeDprCap:1,christmasTreeBloom:!1,christmasTreeBaubleScale:.35,christmasTreePyroScale:.35},card:{quality:"low",breathing:!1,idleFreeze:!0,travel:!1,depthLayers:!1},recordWall:{minPixelRatio:1,maxPixelRatio:1,scrollPixelBudget:8e5,reflection:!1,reflectionMaxEdge:256,parallax:!1,antialias:!1}}};function Vg(e){return typeof e=="string"&&Hg.includes(e)}function tc(e){return Vg(e)?ec[e]:ec.ultra}var Wg=150,Xg=1500;function rc(e){let t=!1;return i=>{if(t)return;t=!0,e.dispose();let r=!0,a=0,s=window.setTimeout(n,i?Xg:Wg);function n(){r&&(r=!1,window.cancelAnimationFrame(a),window.clearTimeout(s),e.forceContextLoss())}let o=()=>{r&&(a=window.requestAnimationFrame(()=>{a=window.requestAnimationFrame(n)}))};i?i.then(o,o):o()}}var Jo={presetFormat:"lumen-arboris-studio-v2",exportedAt:"2026-12-07T11:28:41.818Z",camMode:"rembrandt",act:0,params:{ringRibbonMode:1,ringRibbonTurns:2.5,ringRibbonSpan:.75,ringClearZone:.65,ringCoilOpacity:.54,ringCoilBlur:1,ringRadius:.59,ringTilt:0,ringOpen:.04,ringLyricSize:.75,ringFocus:0,ringSpacing:-.09,ringOffsetX:0,ringOffsetY:.08,ringGlow:.4,ringDepthBlur:.2,ringBackOpacity:.46,ringPulse:0,ringRail:0,ringGap:1.6,ringTrail:.93,ringAhead:.88,ringFollow:1,ringFollowCam:1,ringTranslation:1,ringTranslationScale:.65,flightLyricSize:1.11,flightHeight:-.18,flightLyricPreview:2,flightLyricDistance:31,flightAnchor:1,flightSpread:1.48,flightTilt:.5,flightHover:.05,flightFade:3,flightFocusBlur:.65,flightScatter:0,flightGlow:.75,flightPop:.15,flightEmphasis:0,flightWordDepth:0,flightLayout:0,flightStagger:0,flightArc:0,flightArcDepth:0,flightSizeLock:.58,flightWave:.3,flightTranslation:1,flightTranslationScale:.65,pointerAvoidEnabled:1,particleDensity:1,renderScale:2,treeGrainSize:1.11,litVolumeBoost:2.2,halationStrength:.2,lightAzimuthDeg:0,lightElevationDeg:75,lightIntensity:1.18,lightRange:2.28,backLightIntensity:1.3,backLightAzOffset:190,backLightElevationDeg:58,backLightRange:2.18,backLightWarmth:.92,chiaroscuro:1.61,rembrandtTri:.7,backLayerGlow:2.5,lakeReflection:0,bloomStrength:.4,bloomRadius:.92,bloomThreshold:1.58,baubleCount:45,baubleRadius:.5,baubleGrainSize:1.75,baubleBrightness:1.2,baubleSpin:0,garlandBrightness:.5,garlandTwinkle:1.1,ornamentCount:0,ornamentSize:.85,ornamentCover:.85,ornamentGlow:1,auroraEnabled:0,auroraIntensity:.5,auroraBaseHeight:1,auroraSpan:.76,auroraSpacing:.65,auroraIrregularity:1.3,auroraWaviness:1.2,auroraSpeed:.9,auroraHueShift:-.08,auroraViolet:.55,moonBrightness:0,santaIntervalSec:60,starRingEnabled:1,starRingCount:7,starRingInnerRadius:30,starRingRadius:151,starRingGap:.4,starRingCluster:0,starRingBrightness:1.5,starRingGrainSize:2.36,starRingSpeed:.15,starRingHeight:4,starRingThickness:3,starRingColorMix:.46,starRingEntranceGlow:2.5,starBrightness:3,starDensity:1.9,starSize:.65,starTwinkleSpeed:1.35,starTwinkleAmp:.52,starBreathAmp:.7,starBreathSpeed:.1,ribbonBrightness:2.55,ribbonSpeed:1.7,breathAmp:.2,breathSpeed:.85,crownBrightness:.95,pyroDensity:1.05,pyroScaleMin:.3,pyroScaleMax:1,pyroSpreadRange:2.6,pyroGrainSize:1.65,pyroBrightness:1.15,rhythmAmount:.4,pyroBeatSync:1,relayBaubles:.6,relayGarland:.85,relayGroups:3,relayBeats:2,relayIdle:2.8,fpvSpeedMult:.32,droneSmoothness:2.15,droneTreeFocus:.88,droneBankLimit:.18,droneFovDynamic:0}},jg=[{id:"orbit-lyrics",title:"\u73AF\u7ED5 \xB7 \u661F\u5E26\u4E0E\u5706\u73AF\u6B4C\u8BCD",camMode:"rembrandt",collapsed:!1,items:[{key:"ringRibbonMode",label:"\u661F\u5E26\u87BA\u65CB\u9020\u578B\uFF08\u5173=\u7ECF\u5178\u5706\u73AF\uFF09",type:"toggle",min:0,max:1,step:1,def:1,unit:""},{key:"ringRibbonTurns",label:"\u87BA\u65CB\u7F20\u7ED5\u5708\u6570",min:1.5,max:5.5,step:.05,def:2.6,unit:" \u5708"},{key:"ringRibbonSpan",label:"\u87BA\u65CB\u4E0A\u4E0B\u8DE8\u5EA6",min:.45,max:1,step:.01,def:.81,unit:"%"},{key:"ringClearZone",label:"\u5C45\u4E2D\u6E05\u6670\u533A\u8303\u56F4",min:.1,max:1,step:.01,def:.56,unit:"%"},{key:"ringCoilOpacity",label:"\u4E0A\u4E0B\u5708\u538B\u6697\u660E\u5EA6",min:.05,max:1,step:.01,def:.51,unit:"%"},{key:"ringCoilBlur",label:"\u4E0A\u4E0B\u5708\u6A21\u7CCA\u5EA6",min:0,max:12,step:.25,def:1,unit:" px"},{key:"ringRadius",label:"\u73AF\u7ED5\u534A\u5F84",min:.5,max:1.5,step:.01,def:.62,unit:"\xD7"},{key:"ringTilt",label:"\u73AF\u9762\u503E\u89D2",min:0,max:60,step:1,def:0,unit:"\xB0"},{key:"ringOpen",label:"\u73AF\u9762\u4FEF\u89D2",min:.02,max:.3,step:.01,def:.04,unit:""},{key:"ringLyricSize",label:"\u57FA\u7840\u5B57\u53F7",min:.45,max:1.6,step:.01,def:.6,unit:"\xD7"},{key:"ringFocus",label:"\u5531\u8BCD\u653E\u5927",min:0,max:1.5,step:.01,def:0,unit:"\xD7"},{key:"ringSpacing",label:"\u5B57\u8DDD",min:-.15,max:.5,step:.01,def:-.08,unit:" em"},{key:"ringOffsetX",label:"\u73AF\u524D\u65B9\u4F4D\u504F\u79FB",min:-.4,max:.4,step:.01,def:0,unit:"%"},{key:"ringOffsetY",label:"\u5706\u73AF\u4E0A\u4E0B\u4F4D\u7F6E",min:-.4,max:.4,step:.01,def:.08,unit:"%"},{key:"ringGlow",label:"\u5531\u8BCD\u8F89\u5149",min:0,max:2,step:.05,def:.45,unit:"\xD7"},{key:"ringDepthBlur",label:"\u73AF\u540E\u865A\u5316",min:0,max:2,step:.05,def:.55,unit:"\xD7"},{key:"ringBackOpacity",label:"\u73AF\u540E\u4EAE\u5EA6",min:0,max:1,step:.01,def:1,unit:"%"},{key:"ringPulse",label:"\u4F4E\u9891\u5F8B\u52A8",min:0,max:1.5,step:.05,def:0,unit:"\xD7"},{key:"ringRail",label:"\u5149\u73AF\u8F68\u8FF9",min:0,max:1,step:.01,def:0,unit:"%"},{key:"ringGap",label:"\u53E5\u95F4\u95F4\u9694",min:.5,max:8,step:.1,def:3,unit:" \u5B57"},{key:"ringTrail",label:"\u5DF2\u5531\u5C3E\u8FF9\u957F\u5EA6",min:.15,max:1,step:.01,def:1,unit:"%"},{key:"ringAhead",label:"\u540E\u7EED\u9884\u544A\u957F\u5EA6",min:.1,max:1,step:.01,def:1,unit:"%"},{key:"ringFollow",label:"\u8F6C\u901F\u67D4\u6ED1",min:0,max:1,step:.01,def:.72,unit:"%"},{key:"ringFollowCam",label:"\u73AF\u968F\u955C\u5934\u56DE\u6B63",min:0,max:1,step:.01,def:1,unit:"%"},{key:"ringTranslation",label:"\u663E\u793A\u6B4C\u8BCD\u8BD1\u6587",type:"toggle",min:0,max:1,step:1,def:1,unit:""},{key:"ringTranslationScale",label:"\u8BD1\u6587\u5B57\u53F7\u6BD4\u4F8B",min:.45,max:.85,step:.01,def:.58,unit:"\xD7"}]},{id:"flight-lyrics",title:"\u822A\u62CD \xB7 \u7A7F\u884C\u8DDF\u5531",camMode:"fpv-auto",collapsed:!1,items:[{key:"flightLyricSize",label:"\u6B4C\u8BCD\u5B57\u53F7",min:.6,max:1.6,step:.01,def:1.11,unit:"\xD7"},{key:"flightHeight",label:"\u6B4C\u8BCD\u9AD8\u5EA6",min:-.35,max:.25,step:.01,def:-.2,unit:"%"},{key:"flightLyricPreview",label:"\u4E0B\u4E00\u53E5\u63D0\u524D\u51FA\u73B0",min:0,max:5,step:.1,def:2,unit:" \u79D2"},{key:"flightLyricDistance",label:"\u60AC\u505C\u8DDD\u79BB",min:12,max:60,step:1,def:31,unit:""},{key:"flightAnchor",label:"\u4E16\u754C\u951A\u5B9A",min:0,max:1,step:.01,def:1,unit:"%"},{key:"flightSpread",label:"\u9519\u843D\u5E45\u5EA6",min:0,max:1.6,step:.01,def:1.48,unit:"\xD7"},{key:"flightTilt",label:"\u900F\u89C6\u503E\u89D2",min:0,max:2,step:.05,def:.5,unit:"\xD7"},{key:"flightHover",label:"\u60AC\u505C\u6D6E\u52A8",min:0,max:2,step:.05,def:.05,unit:"\xD7"},{key:"flightFade",label:"\u6DE1\u5165\u6DE1\u51FA\u65F6\u957F",min:.4,max:4,step:.1,def:3,unit:" \u79D2"},{key:"flightFocusBlur",label:"\u51FA\u5165\u573A\u865A\u5316",min:0,max:2,step:.05,def:.65,unit:"\xD7"},{key:"flightScatter",label:"\u6BCF\u53E5\u666F\u6DF1\u6563\u8BCD",min:0,max:3,step:1,def:0,unit:" \u4E2A"},{key:"flightGlow",label:"\u5531\u8BCD\u8F89\u5149",min:0,max:2,step:.05,def:.8,unit:"\xD7"},{key:"flightPop",label:"\u5B57\u8BCD\u5F39\u5165\u5E45\u5EA6",min:0,max:2,step:.05,def:.15,unit:"\xD7"},{key:"flightEmphasis",label:"\u5531\u8BCD\u5F3A\u8C03",min:0,max:2,step:.05,def:.05,unit:"\xD7"},{key:"flightWordDepth",label:"\u8BCD\u95F4\u666F\u6DF1",min:0,max:2,step:.05,def:0,unit:"\xD7"},{key:"flightLayout",label:"\u6392\u7248\u6837\u5F0F\uFF080\u81EA\u52A8 1\u5355\u884C 2\u53CC\u884C\u53E0\u6392 3\u9636\u68AF\uFF09",min:0,max:3,step:1,def:0,unit:""},{key:"flightStagger",label:"\u9010\u5B57\u95F4\u9694",min:0,max:80,step:5,def:0,unit:" \u6BEB\u79D2"},{key:"flightArc",label:"\u6B4C\u8BCD\u5F27\u5EA6",min:0,max:2,step:.05,def:0,unit:"\xD7"},{key:"flightArcDepth",label:"\u5F27\u9762\u7EB5\u6DF1",min:0,max:2,step:.05,def:0,unit:"\xD7"},{key:"flightSizeLock",label:"\u8FD1\u666F\u5B57\u53F7\u7A33\u5B9A",min:0,max:1,step:.01,def:.58,unit:"%"},{key:"flightWave",label:"\u539F\u751F\u6CE2\u6D6A\u5E45\u5EA6",min:0,max:2,step:.05,def:.3,unit:"\xD7"},{key:"flightTranslation",label:"\u663E\u793A\u6B4C\u8BCD\u8BD1\u6587",type:"toggle",min:0,max:1,step:1,def:1,unit:""},{key:"flightTranslationScale",label:"\u8BD1\u6587\u5B57\u53F7\u6BD4\u4F8B",min:.35,max:.85,step:.01,def:.45,unit:"\xD7"}]},{id:"perf",title:"\u6027\u80FD\u4E0E\u7C92\u5B50\u7EC6\u817B\u5EA6",collapsed:!1,items:[{key:"pointerAvoidEnabled",label:"\u9F20\u6807\u7C92\u5B50\u907F\u5149",type:"toggle",min:0,max:1,step:1,def:1,unit:""},{key:"particleDensity",label:"\u5168\u5C40\u7C92\u5B50\u5BC6\u5EA6\u6BD4\u4F8B",min:.2,max:1,step:.01,def:.69,unit:"x"},{key:"renderScale",label:"\u6E32\u67D3\u5206\u8FA8\u7387\u500D\u7387",min:.65,max:2,step:.05,def:2,unit:"x"},{key:"treeGrainSize",label:"\u6811\u4F53\u5FAE\u5C18\u57FA\u7840\u5C3A\u5BF8",min:.45,max:2.2,step:.02,def:.79,unit:"x"},{key:"litVolumeBoost",label:"\u53D7\u5149\u9762\u7C92\u5B50\u653E\u5927\u5EA6",min:0,max:3.2,step:.05,def:2.45,unit:"x"},{key:"halationStrength",label:"\u53D7\u5149\u9762\u67D4\u7126\u5FAE\u6EA2\u5149",min:0,max:3,step:.05,def:0,unit:"x"}]},{id:"light",title:"\u53CC\u9762\u4F26\u52C3\u6717\u4E0E\u5168\u5C40\u5149\u573A",collapsed:!1,items:[{key:"lightAzimuthDeg",label:"\u6B63\u9762\u4F26\u52C3\u6717\u65B9\u4F4D\u89D2",min:-180,max:180,step:1,def:13,unit:"\xB0"},{key:"lightElevationDeg",label:"\u6B63\u9762\u4F26\u52C3\u6717\u4FEF\u4EF0\u89D2",min:5,max:85,step:1,def:75,unit:"\xB0"},{key:"lightIntensity",label:"\u6B63\u9762\u4F26\u52C3\u6717\u5149\u4EAE\u5EA6",min:0,max:2.8,step:.02,def:1.18,unit:"x"},{key:"lightRange",label:"\u6B63\u9762\u4F26\u52C3\u6717\u5149\u8303\u56F4",min:.4,max:3.2,step:.02,def:2.28,unit:"x"},{key:"backLightIntensity",label:"\u80CC\u9762\u4F26\u52C3\u6717\u5149\u4EAE\u5EA6",min:0,max:2.8,step:.02,def:1.12,unit:"x"},{key:"backLightAzOffset",label:"\u80CC\u9762\u4E3B\u5149\u6C34\u5E73\u504F\u79FB",min:90,max:270,step:1,def:180,unit:"\xB0"},{key:"backLightElevationDeg",label:"\u80CC\u9762\u4F26\u52C3\u6717\u4FEF\u4EF0\u89D2",min:5,max:85,step:1,def:58,unit:"\xB0"},{key:"backLightRange",label:"\u80CC\u9762\u4F26\u52C3\u6717\u5149\u8303\u56F4",min:.4,max:3.2,step:.02,def:2.18,unit:"x"},{key:"backLightWarmth",label:"\u80CC\u9762\u4F26\u52C3\u6717\u6696\u91D1\u5EA6",min:0,max:1.5,step:.05,def:.92,unit:""},{key:"chiaroscuro",label:"\u660E\u6697\u4EA4\u754C\u5BF9\u6BD4\u5EA6",min:.25,max:2.5,step:.02,def:1.71,unit:""},{key:"rembrandtTri",label:"\u6697\u90E8\u4E09\u89D2\u5149\u6591\u5F3A\u5EA6",min:0,max:2.4,step:.05,def:.6,unit:"x"},{key:"backLayerGlow",label:"\u6697\u810A\u8FB9\u7F18\u8865\u5149\u7EC6\u8282",min:0,max:3.5,step:.05,def:2.5,unit:"x"},{key:"lakeReflection",label:"\u9ED1\u66DC\u51B0\u6E56\u53CD\u5149\u5F3A\u5EA6",min:0,max:2,step:.05,def:0,unit:"x"},{key:"bloomStrength",label:"\u5168\u5C40\u80F6\u7247\u8F89\u5149\u5F3A\u5EA6",min:0,max:1.5,step:.02,def:.54,unit:""},{key:"bloomRadius",label:"\u8F89\u5149\u67D4\u548C\u6269\u6563\u534A\u5F84",min:.1,max:1.3,step:.02,def:.92,unit:""},{key:"bloomThreshold",label:"\u8F89\u5149\u89E6\u53D1\u4EAE\u5EA6\u9608\u503C",min:.4,max:2,step:.02,def:1.58,unit:""}]},{id:"decor",title:"\u5FAE\u7C92\u5F69\u7403\u4E0E\u6811\u8EAB\u706F\u5E26",collapsed:!1,items:[{key:"baubleCount",label:"\u5FAE\u7C92\u5408\u6210\u5F69\u7403\u6570\u91CF",min:0,max:64,step:1,def:45,unit:"\u9897"},{key:"baubleRadius",label:"\u5F69\u7403\u7403\u4F53\u7F16\u7EC7\u534A\u5F84",min:.3,max:2.2,step:.02,def:.3,unit:"x"},{key:"baubleGrainSize",label:"\u5F69\u7403\u7EC4\u6210\u5FAE\u7C92\u7C97\u7EC6",min:.45,max:3,step:.01,def:1.97,unit:"x"},{key:"baubleBrightness",label:"\u5FAE\u7C92\u5F69\u7403\u53D1\u5149\u4EAE\u5EA6",min:0,max:3.8,step:.05,def:1.2,unit:"x"},{key:"baubleSpin",label:"\u5F69\u7403\u5FAE\u7C92\u81EA\u8F6C\u901F\u5EA6",min:0,max:2.5,step:.05,def:0,unit:"x"},{key:"garlandBrightness",label:"\u6811\u8EAB\u7F20\u7ED5\u706F\u5E26\u4EAE\u5EA6",min:0,max:3.8,step:.05,def:2.05,unit:"x"},{key:"garlandTwinkle",label:"\u706F\u5E26\u547C\u5438\u95EA\u70C1\u901F\u7387",min:0,max:3.2,step:.05,def:1.1,unit:"x"}]},{id:"ornaments",title:"\u5C01\u9762\u5F69\u7403",collapsed:!1,items:[{key:"ornamentCount",label:"\u6302\u51FA\u7684\u5C01\u9762\u6570\u91CF",min:0,max:8,step:1,def:0,unit:" \u4E2A"},{key:"ornamentSize",label:"\u5C01\u9762\u5F69\u7403\u5927\u5C0F",min:.5,max:1.6,step:.01,def:1,unit:"\xD7"},{key:"ornamentCover",label:"\u5C01\u9762\u4E0D\u900F\u660E\u5EA6",min:.3,max:1,step:.01,def:.85,unit:"%"},{key:"ornamentGlow",label:"\u5149\u6655\u4E0E\u5FAE\u7C92\u73AF\u4EAE\u5EA6",min:0,max:2,step:.05,def:1,unit:"\xD7"}]},{id:"aurora",title:"\u6781\u5149\u5929\u5E55\u4E0E\u6708\u4E0B\u9A6F\u9E7F",collapsed:!1,items:[{key:"auroraEnabled",label:"\u6781\u5149\u5929\u5E55\u6548\u679C\u5F00\u5173",type:"toggle",min:0,max:1,step:1,def:1,unit:""},{key:"auroraIntensity",label:"\u6781\u5149\u5929\u5E55\u6574\u4F53\u4EAE\u5EA6",min:0,max:3.2,step:.05,def:.65,unit:"x"},{key:"auroraBaseHeight",label:"\u6781\u5149\u4E0B\u65B9\u7559\u7A7A\u9AD8\u5EA6",min:.08,max:1,step:.01,def:.74,unit:"%"},{key:"auroraSpan",label:"\u6781\u5149\u4E0A\u65B9\u5EF6\u5C55\u8DE8\u5EA6",min:.2,max:1,step:.01,def:.39,unit:"%"},{key:"auroraSpacing",label:"\u6781\u5149\u95F4\u9694\u7559\u767D\u8DE8\u5EA6",min:.4,max:2.5,step:.05,def:.85,unit:"x"},{key:"auroraIrregularity",label:"\u6781\u5149\u5F62\u6001\u4E0D\u89C4\u5219\u5EA6",min:.1,max:3,step:.05,def:.35,unit:"x"},{key:"auroraWaviness",label:"\u6781\u5149\u5E55\u5E03\u873F\u8712\u6298\u53E0",min:.2,max:2.5,step:.05,def:.9,unit:"x"},{key:"auroraSpeed",label:"\u6781\u5149\u5F8B\u52A8\u6D41\u6DCC\u901F\u5EA6",min:.05,max:2.5,step:.05,def:.9,unit:"x"},{key:"auroraHueShift",label:"\u6781\u5149\u8272\u5F69\u8272\u76F8\u504F\u79FB",min:-1,max:1,step:.02,def:-.06,unit:""},{key:"auroraViolet",label:"\u9AD8\u7A7A\u66AE\u7D2B\u6E10\u53D8\u6BD4\u4F8B",min:0,max:1.5,step:.05,def:1.2,unit:"x"},{key:"moonBrightness",label:"\u8FDC\u7A7A\u660E\u6708\u4E0E\u6708\u534E",min:0,max:2.5,step:.05,def:0,unit:"x"},{key:"santaIntervalSec",label:"\u9A6F\u9E7F\u8FC7\u6708\u968F\u673A\u5468\u671F",min:20,max:180,step:5,def:60,unit:"\u79D2"}]},{id:"star-rings",title:"\u6811\u5E95\u591A\u5C42\u672B\u5730\u661F\u73AF",collapsed:!1,items:[{key:"starRingEnabled",label:"\u6811\u5E95\u591A\u5C42\u661F\u73AF\u5F00\u5173",type:"toggle",min:0,max:1,step:1,def:1,unit:""},{key:"starRingCount",label:"\u661F\u73AF\u540C\u5FC3\u5C42\u6570",min:2,max:7,step:1,def:6,unit:" \u5C42"},{key:"starRingInnerRadius",label:"\u5185\u5708\u865A\u7A7A\u7559\u767D\u534A\u5F84",min:18,max:85,step:1,def:26,unit:""},{key:"starRingRadius",label:"\u661F\u73AF\u5916\u5F84\u6269\u5C55\u8303\u56F4",min:85,max:280,step:1,def:151,unit:""},{key:"starRingGap",label:"\u73AF\u95F4\u65AD\u5C42\u7559\u767D\u6BD4\u4F8B",min:.12,max:.78,step:.01,def:.45,unit:"%"},{key:"starRingCluster",label:"\u672B\u5730\u661F\u5C7F\u56E2\u7C07\u5EA6",min:0,max:1.5,step:.02,def:.14,unit:"x"},{key:"starRingBrightness",label:"\u661F\u73AF\u53D1\u5149\u8F89\u5EA6",min:0,max:4.5,step:.05,def:.45,unit:"x"},{key:"starRingGrainSize",label:"\u661F\u73AF\u5FAE\u7C92\u7C97\u7EC6",min:.4,max:2.8,step:.02,def:2.36,unit:"x"},{key:"starRingSpeed",label:"\u661F\u73AF\u5DEE\u901F\u516C\u8F6C\u901F\u7387",min:0,max:2.5,step:.05,def:.35,unit:"x"},{key:"starRingHeight",label:"\u661F\u73AF\u60AC\u6D6E\u9AD8\u5EA6",min:.6,max:14,step:.2,def:8,unit:""},{key:"starRingThickness",label:"\u661F\u73AF\u539A\u5EA6\u4E0E\u8D77\u4F0F",min:.2,max:3.5,step:.05,def:2.5,unit:"x"},{key:"starRingColorMix",label:"\u661F\u73AF\u51B7\u6696\u661F\u7802\u8272\u8C03",min:0,max:1,step:.02,def:.46,unit:"%"},{key:"starRingEntranceGlow",label:"\u661F\u73AF\u51FA\u573A\u6D9F\u6F2A\u8F89\u5149",min:0,max:3.5,step:.05,def:2.5,unit:"x"}]},{id:"sky-stars",title:"\u591C\u7A7A\u80CC\u666F\u661F\u5E55\u95EA\u70C1\u4E0E\u547C\u5438",collapsed:!1,items:[{key:"starBrightness",label:"\u80CC\u666F\u661F\u5E55\u6574\u4F53\u4EAE\u5EA6",min:0,max:3,step:.05,def:.4,unit:"x"},{key:"starDensity",label:"\u80CC\u666F\u661F\u661F\u5BC6\u5EA6",min:.1,max:2.5,step:.05,def:1.8,unit:"x"},{key:"starSize",label:"\u80CC\u666F\u661F\u70B9\u5C3A\u5BF8",min:.4,max:2.2,step:.05,def:.65,unit:"x"},{key:"starTwinkleSpeed",label:"\u661F\u661F\u95EA\u70C1\u9891\u7387",min:0,max:3.5,step:.05,def:1.15,unit:"x"},{key:"starTwinkleAmp",label:"\u661F\u661F\u95EA\u70C1\u5E45\u5EA6",min:0,max:1,step:.02,def:.68,unit:"%"},{key:"starBreathAmp",label:"\u661F\u5E55\u6574\u4F53\u547C\u5438\u5E45\u5EA6",min:0,max:1,step:.02,def:.7,unit:"%"},{key:"starBreathSpeed",label:"\u661F\u5E55\u547C\u5438\u5F8B\u52A8\u901F\u7387",min:.05,max:3,step:.05,def:.1,unit:"x"}]},{id:"flow",title:"\u73AF\u7ED5\u661F\u5E26\u4E0E\u6811\u9876\u661F\u5195",collapsed:!0,items:[{key:"ribbonBrightness",label:"\u5916\u56F4\u4E1D\u7EF8\u661F\u5E26\u4EAE\u5EA6",min:0,max:3,step:.05,def:2.55,unit:"x"},{key:"ribbonSpeed",label:"\u5916\u56F4\u661F\u5E26\u73AF\u7ED5\u901F\u5EA6",min:0,max:3,step:.05,def:1.7,unit:"x"},{key:"breathAmp",label:"\u4E0A\u4E0B\u547C\u5438\u8D77\u4F0F\u5E45\u5EA6",min:0,max:2.4,step:.05,def:.2,unit:"x"},{key:"breathSpeed",label:"\u547C\u5438\u5F8B\u52A8\u5FEB\u6162\u9891\u7387",min:.2,max:2.4,step:.05,def:.85,unit:"x"},{key:"crownBrightness",label:"\u6811\u9876\u661F\u5195\u5149\u8292\u5F3A\u5EA6",min:.2,max:3.2,step:.05,def:.95,unit:"x"}]},{id:"pyro",title:"\u70DF\u82B1\u591A\u7EF4\u968F\u673A\u63A7\u5236",collapsed:!0,items:[{key:"pyroDensity",label:"\u70DF\u82B1\u7EFD\u653E\u9891\u7387\u5BC6\u5EA6",min:0,max:2.8,step:.05,def:.95,unit:"x"},{key:"pyroScaleMin",label:"\u70DF\u82B1\u968F\u673A\u6700\u5C0F\u4F53\u79EF",min:.2,max:1.5,step:.05,def:.3,unit:"x"},{key:"pyroScaleMax",label:"\u70DF\u82B1\u968F\u673A\u6700\u5927\u4F53\u79EF",min:.6,max:3.8,step:.05,def:1,unit:"x"},{key:"pyroSpreadRange",label:"\u70DF\u82B1\u7A7A\u95F4\u4F4D\u7F6E\u8DE8\u5EA6",min:.4,max:3.2,step:.05,def:2.6,unit:"x"},{key:"pyroGrainSize",label:"\u70DF\u82B1\u7C92\u5B50\u7C97\u7EC6\u5C3A\u5EA6",min:.5,max:3.2,step:.05,def:1.65,unit:"x"},{key:"pyroBrightness",label:"\u70DF\u82B1\u53D1\u5149\u8F89\u5EA6",min:.3,max:2.8,step:.05,def:1.15,unit:"x"}]},{id:"rhythm",title:"\u542C\u6B4C\u5F8B\u52A8\u4E0E\u70DF\u82B1\u8E29\u62CD",collapsed:!1,items:[{key:"rhythmAmount",label:"\u6574\u4F53\u5F8B\u52A8\u5F3A\u5EA6",min:0,max:1.5,step:.05,def:.4,unit:"x"},{key:"pyroBeatSync",label:"\u70DF\u82B1\u8E29\u62CD\u7EFD\u653E",type:"toggle",min:0,max:1,step:1,def:1,unit:""}]},{id:"relay",title:"\u706F\u5E26\u4E0E\u5F69\u7403\u4EA4\u66FF\u660E\u6697",collapsed:!1,items:[{key:"relayBaubles",label:"\u5FAE\u7C92\u5F69\u7403\u4EA4\u66FF\u5E45\u5EA6",min:0,max:1,step:.01,def:.7,unit:"%"},{key:"relayGarland",label:"\u706F\u5E26\u4EA4\u66FF\u5E45\u5EA6",min:0,max:1,step:.01,def:.85,unit:"%"},{key:"relayGroups",label:"\u4EA4\u66FF\u5206\u7EC4\u6570",min:2,max:5,step:1,def:3,unit:" \u7EC4"},{key:"relayBeats",label:"\u6BCF\u51E0\u62CD\u4EA4\u63A5\u4E00\u6B21",min:1,max:8,step:1,def:2,unit:" \u62CD"},{key:"relayIdle",label:"\u65E0\u97F3\u4E50\u65F6\u4EA4\u63A5\u5468\u671F",min:1,max:8,step:.1,def:2.8,unit:" \u79D2"}]},{id:"drone",title:"\u73AF\u6811\u822A\u62CD\u8FD0\u955C\u53C2\u6570",collapsed:!0,items:[{key:"fpvSpeedMult",label:"\u822A\u62CD\u5DE1\u822A\u63A8\u8FDB\u901F\u5EA6",min:.1,max:2,step:.02,def:.38,unit:"x"},{key:"droneSmoothness",label:"\u4E91\u53F0\u589E\u7A33\u5E73\u6ED1\u963B\u5C3C",min:.3,max:3.5,step:.05,def:2.15,unit:"x"},{key:"droneTreeFocus",label:"\u955C\u5934\u805A\u7126\u5723\u8BDE\u6811\u5EA6",min:.4,max:1,step:.02,def:.88,unit:""},{key:"droneBankLimit",label:"\u8FC7\u5F2F\u6C34\u5E73\u4FA7\u503E\u5E45\u5EA6",min:0,max:1.5,step:.02,def:.18,unit:"x"},{key:"droneFovDynamic",label:"\u901F\u5EA6\u5E7F\u89D2\u547C\u5438\u5E45\u5EA6",min:0,max:1.5,step:.02,def:0,unit:"x"}]}];function ac(e,t,i){if(!Number.isFinite(t))return i;let r=Math.max(e.min,Math.min(e.max,t));return e.type==="toggle"?+(r>.5):r}var qg=Jo.params&&typeof Jo.params=="object"?Jo.params:{},sc={},nc={};for(let e of jg)for(let t of e.items){let i=qg[t.key],r=typeof i=="number"?ac(t,i,t.def):t.def,a=r===t.def?t:{...t,def:r};sc[t.key]=a,nc[t.key]=r}var _n=Object.freeze(sc),Yg=Object.freeze(nc);function Mn(){return{...Yg}}function Ko(e,t){let i=_n[e];return ac(i,t,i.def)}function oc(){return{frames:0,windowStartMs:-1,lastSampleMs:-1}}function $o(e){e.frames=0,e.windowStartMs=-1,e.lastSampleMs=-1}function lc(e,t,i=.55){if(!Number.isFinite(t))return null;if(e.lastSampleMs<0||t<e.lastSampleMs||t-e.lastSampleMs>1500)return e.windowStartMs=t,e.lastSampleMs=t,e.frames=0,null;if(e.lastSampleMs=t,e.windowStartMs<0)return e.windowStartMs=t,e.frames=0,null;e.frames++;let r=(t-e.windowStartMs)/1e3;if(r>=i){let a=e.frames/r;return e.frames=0,e.windowStartMs=t,a}return null}var xn=16e3,hc=.2;function xa(e,t,i){return e<t?t:e>i?i:e}function yn(e,t,i){return e+(t-e)*i}function ic(e,t,i){let r=xa((i-e)/(t-e),0,1);return r*r*(3-2*r)}function uc(e,t){let i=ic(.04,.82,e),r=(1-e)*.42+.14,a=yn(92,142,ic(0,1,e));t.pos.x=Math.sin(r)*a,t.pos.y=yn(5.5,13.5,e),t.pos.z=Math.cos(r)*a,t.look.x=0,t.look.y=yn(88,52,i),t.look.z=0}function cc(e){let t=[];for(let s=Math.max(1,e.length-6);s<e.length;s++)t.push(e[s]-e[s-1]);if(t.length<4)return 0;let i=t.slice(-4),r=[...i].sort((s,n)=>s-n),a=(r[1]+r[2])/2;for(let s of i)if(s<.28||s>1.3||Math.abs(s-a)>.16*a)return 0;return a}var Qo=[{hMin:.02,hMax:.96,turns:2.25,azStart:.2,rMult:1.18,eccX:1.16,eccZ:.92,tiltX:.07,breath:3.8,col:[1.62,1.18,.54]},{hMin:.1,hMax:.99,turns:1.88,azStart:2.75,rMult:1.28,eccX:.9,eccZ:1.18,tiltX:-.08,breath:4.5,col:[1.78,1.42,.9]},{hMin:.01,hMax:.26,turns:.92,azStart:4.55,rMult:1.42,eccX:1.22,eccZ:.95,tiltX:.04,breath:2.8,col:[1.42,1.02,.46]}];function dc(e,t,i,r=0,a=0){let s=Qo[t],n=yn(s.hMin,s.hMax,i),o=(4.2+38*Math.max(.03,1-n*.92)**.86)*s.rMult,l=s.azStart-i*Math.PI*2*s.turns-.22*Math.sin(i*Math.PI*3+t*1.7);return e.x=Math.cos(l)*(o*s.eccX+r),e.z=Math.sin(l)*(o*s.eccZ+r),e.y=Math.max(.5,2.2+n*96+Math.sin(l*2+t)*(2.2*(1-n*.5))-a-e.x*s.tiltX),e}function Zg(e=1592639710){let t=e>>>0;return()=>{t=t+1831565813>>>0;let i=Math.imul(t^t>>>15,1|t);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296}}function pc(){let e=Zg(539365895),t=new Float32Array(xn*12),i=[],r=0;for(let o=0;o<448;o++){let l=xa(((o+.15+.7*e())/448)**.78,5e-4,.9994),h=Math.floor(e()*19),c=((h/19*Math.PI*2+Math.sin(h*2.17)*.24+(e()-.5)*(.28+.55*e()**1.6))%(Math.PI*2)+Math.PI*2)%(Math.PI*2),p=e(),d=p<.22?5.8+e()*5.6:p<.7?2.6+e()*3.1:1.1+e()*1.5,u=p<.22?.88+e()*.22:p<.7?.52+e()*.34:.26+e()*.26,f=(e()-.5)*.62*(1.05-u*.45),x=p<.22?1.55+e()*.95:p<.7?.95+e()*.65:.48+e()*.42,g=d*u;r+=g,i.push({bandU:l,az:c,arcSpan:d,radScale:u,radBias:f,depthRoot:x,hash:e(),temp:e(),weight:g})}let a=new Float64Array(448),s=0;for(let o=0;o<448;o++)s+=i[o].weight/r,a[o]=s;let n=o=>{let l=0,h=447;for(;l<h;){let c=l+h>>>1;a[c]<o?l=c+1:h=c}return i[l]};for(let o=0;o<xn;o++){let l=o*12;if(e()<.83){let h=n(e()),c=e()*Math.PI*2,p=1+.26*Math.sin(c*3+h.hash*6.28)+.16*Math.cos(c*5-h.hash*9.4),d=e()**.58*p,u=Math.min(1.25,d),f=xa(1-u/1.12,0,1),x=Math.cos(c)*u*h.arcSpan,g=xa(Math.sin(c)*u*h.radScale,-1,1),m=e()<.64?(e()-.35)*.36*(.4+.6*f):-(e()**.85)*h.depthRoot*f**.85,_=(.12+.24*e()**3.1)*(.82+.36*f);t[l]=h.bandU,t[l+1]=h.az,t[l+2]=x,t[l+3]=g,t[l+4]=m,t[l+5]=_,t[l+6]=1,t[l+7]=f,t[l+8]=e(),t[l+9]=h.hash,t[l+10]=h.radBias,t[l+11]=xa(h.temp*.65+e()*.35,0,1)}else{let h=xa(e()**.78,5e-4,.9994),c=e()*Math.PI*2,p=(e()-.5)*28,d=(e()-.5)*1.85,u=(e()-.5)*.95,f=.09+e()**2.8*.16;t[l]=h,t[l+1]=c,t[l+2]=p,t[l+3]=d,t[l+4]=u,t[l+5]=f,t[l+6]=0,t[l+7]=.15*e(),t[l+8]=e(),t[l+9]=e(),t[l+10]=(e()-.5)*.5,t[l+11]=e()}}return t}function mc(){let e=document.createElement("canvas");e.width=480,e.height=110;let t=e.getContext("2d");if(!t)return e;let i=document.createElement("canvas");i.width=160,i.height=110;let r=i.getContext("2d",{willReadFrequently:!0});if(!r)return e;let a=(n,o)=>{r.clearRect(0,0,160,110),r.save(),r.scale(.5,.5),r.translate(0,-2.2),r.fillStyle="#ff0000",r.shadowColor="#ff0000",r.shadowBlur=4.5,n(r),r.restore();let l=r.getImageData(0,0,160,110);r.clearRect(0,0,160,110),r.save(),r.scale(.5,.5),r.fillStyle="#ffffff",n(r),r.restore();let h=r.getImageData(0,0,160,110),c=t.createImageData(160,110);for(let p=0;p<c.data.length;p+=4){let d=h.data[p+3],u=Math.max(0,l.data[p+3]-d*.68);c.data[p]=Math.min(255,u*1.6),c.data[p+1]=0,c.data[p+2]=0,c.data[p+3]=d}t.putImageData(c,o,0)};a(n=>{n.save(),n.translate(22,24),n.beginPath(),n.moveTo(32,118),n.bezierCurveTo(22,82,36,56,66,58),n.bezierCurveTo(96,60,118,92,168,90),n.bezierCurveTo(205,88,224,64,246,54),n.bezierCurveTo(264,46,276,58,266,72),n.bezierCurveTo(254,86,244,112,222,126),n.lineTo(54,128),n.closePath(),n.fill(),n.lineWidth=5.5,n.strokeStyle=n.fillStyle,n.lineCap="round",n.beginPath(),n.moveTo(18,146),n.lineTo(238,146),n.bezierCurveTo(268,146,286,122,280,98),n.bezierCurveTo(276,84,262,88,266,100),n.stroke(),n.beginPath(),n.moveTo(76,124),n.lineTo(76,146),n.moveTo(192,124),n.lineTo(198,146),n.stroke(),n.beginPath(),n.arc(82,62,30,0,Math.PI*2),n.arc(60,72,22,0,Math.PI*2),n.fill(),n.beginPath(),n.ellipse(154,68,26,30,-.15,0,Math.PI*2),n.fill(),n.beginPath(),n.arc(162,34,15,0,Math.PI*2),n.fill(),n.beginPath(),n.moveTo(170,36),n.quadraticCurveTo(188,46,178,60),n.quadraticCurveTo(164,58,160,44),n.fill(),n.beginPath(),n.moveTo(148,28),n.quadraticCurveTo(132,10,114,22),n.quadraticCurveTo(134,24,168,24),n.fill(),n.beginPath(),n.arc(111,24,5.5,0,Math.PI*2),n.fill(),n.lineWidth=9,n.beginPath(),n.moveTo(168,56),n.quadraticCurveTo(196,52,214,60),n.stroke(),n.restore()},0);let s=(n,o)=>{n.save(),n.translate(36,26),n.beginPath(),n.ellipse(122,96,48,21,-.08,0,Math.PI*2),n.fill(),n.beginPath(),n.moveTo(76,88),n.quadraticCurveTo(58,76,62,96),n.quadraticCurveTo(70,98,78,94),n.fill(),n.beginPath(),n.moveTo(154,86),n.quadraticCurveTo(176,58,186,44),n.lineTo(202,54),n.quadraticCurveTo(192,82,166,104),n.closePath(),n.fill(),n.beginPath(),n.ellipse(204,48,19,10,.18,0,Math.PI*2),n.fill(),n.beginPath(),n.ellipse(182,40,9,4,-.65,0,Math.PI*2),n.fill(),n.strokeStyle=n.fillStyle,n.lineCap="round",n.lineWidth=4.2,n.beginPath(),n.moveTo(190,40),n.bezierCurveTo(176,18,152,8,134,6),n.moveTo(174,24),n.lineTo(182,8),n.moveTo(160,14),n.lineTo(164,-2),n.moveTo(146,9),n.lineTo(146,-4),n.stroke(),n.lineWidth=6,o===0?(n.beginPath(),n.moveTo(158,104),n.lineTo(196,122),n.lineTo(222,114),n.stroke(),n.beginPath(),n.moveTo(150,106),n.lineTo(182,134),n.lineTo(168,148),n.stroke(),n.beginPath(),n.moveTo(86,102),n.lineTo(50,126),n.lineTo(24,138),n.stroke(),n.beginPath(),n.moveTo(96,106),n.lineTo(68,136),n.lineTo(48,152),n.stroke()):(n.beginPath(),n.moveTo(156,104),n.lineTo(170,134),n.lineTo(148,150),n.stroke(),n.beginPath(),n.moveTo(148,106),n.lineTo(186,128),n.lineTo(202,142),n.stroke(),n.beginPath(),n.moveTo(88,104),n.lineTo(106,136),n.lineTo(92,156),n.stroke(),n.beginPath(),n.moveTo(96,106),n.lineTo(76,136),n.lineTo(64,156),n.stroke()),n.restore()};return a(n=>s(n,0),160),a(n=>s(n,1),320),i.width=0,i.height=0,e}var el=[6,10,14,18,22];function fc(e){let t=e/3,i=[];for(let s=0;s<e;s++)i.push(.39894*Math.exp(-.5*s*s/(t*t))/t);let r=[],a=[];for(let s=1;s<e;s+=2){let n=i[s],o=s+1<e?i[s+1]:0,l=n+o;r.push((s*n+(s+1)*o)/l),a.push(l)}return{centerWeight:i[0],offsets:new Float32Array(r),weights:new Float32Array(a),pairCount:r.length}}var tl=[{densityMult:1,dprMult:1},{densityMult:.78,dprMult:.9},{densityMult:.58,dprMult:.78},{densityMult:.42,dprMult:.68}],Jg=2,Kg=36,$g=5,Qg=58,ev=22,tv=60;function gc(){let e=0,t=0,i=0,r=0,a=0,s=-1/0;function n(l){if(l.genesisActive)return a=l.realTime,i=0,r=0,!1;let h=Number.isFinite(l.frameRateLimit)&&l.frameRateLimit>0?l.frameRateLimit:0,c=h>0&&h<24;if(!l.enabled||l.realTime-a<Jg||l.documentHidden||!l.windowFocused||c||l.windowTainted)return i=0,r=0,!1;let p=h>0?Math.min(h,60):60,d=p>=55?Kg:Math.max(12,Math.round(p*.6)),u=p>=55?Qg:Math.max(d+2,Math.round(p*.93));return l.fps<d&&e<tl.length-1?(i++,r=0,i>=$g&&(e++,i=0,l.realTime-s<tv&&(t=Math.max(t,e)),!0)):l.fps>=u&&e>t?(r++,i=0,r>=ev&&(e--,r=0,s=l.realTime,!0)):(i=0,r=0,!1)}function o(){let l=e!==0;return e=0,t=0,i=0,r=0,s=-1/0,l}return{sample:n,reset:o,densityMult:()=>tl[e].densityMult,dprMult:()=>tl[e].dprMult,scaled:()=>e>0,tierIndex:()=>e}}var iv=new qo(-1,1,1,-1,0,1),rv=new class extends $t{constructor(){super(),this.setAttribute("position",new It([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new It([0,2,0,0,2,0],2))}},il=class{constructor(e){this._mesh=new vi(rv,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,iv)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},vc=96,os=100.5,av=38,_a=88e3,Ma=25e3,sv=64,nv=220,ov=14080,yc=11200,Li=24e3,Ai=6,Sn=new P(-.43,.41,-.804).normalize(),bn=`
  vec3 fastFluidWave(vec3 p, float t) {
    vec3 a = sin(p.yzx * 0.048 + vec3(t * 0.52, -t * 0.41, t * 0.37));
    vec3 b = cos(p.zxy * 0.082 - vec3(t * 0.33, t * 0.47, -t * 0.29));
    return (a * 0.65 + b * 0.35);
  }

  float organicBreath(float bClock, float spatialPhase) {
    float w1 = sin(bClock - spatialPhase);
    float w2 = sin(bClock * 1.618 - spatialPhase * 1.4 + 1.1);
    return w1 * 0.68 + w2 * 0.32;
  }
`;function wn(e,t,i){let r=t*Math.max(5,Math.round(9-e*4))+i*2.39996+Math.sin(t*2)*.65,a=.76+.24*(.5+.5*Math.cos(r))**1.4,s=1+.13*Math.sin(t*2+e*4.5)+.08*Math.cos(t*3-e*6.5);return av*Math.max(.02,1-e*.96)**.87*s*a}function lv(e){try{let t=e.getExtension("WEBGL_debug_renderer_info"),i=String(t?e.getParameter(t.UNMASKED_RENDERER_WEBGL):e.getParameter(e.RENDERER)||"").toLowerCase();return/swiftshader|llvmpipe|software rasterizer|microsoft basic render/.test(i)}catch{return!1}}var vr=[{primary:[2.55,1.74,.65],secondary:[.65,1.58,2.85],flash:[1.35,.94,.4]},{primary:[2.7,.84,1.15],secondary:[2.55,1.98,1.1],flash:[1.35,.62,.72]},{primary:[.62,1.52,2.9],secondary:[2.15,1.1,2.8],flash:[.52,.92,1.5]},{primary:[2.8,.4,.52],secondary:[2.6,1.84,.66],flash:[1.45,.4,.36]},{primary:[.42,2.5,1.52],secondary:[2.48,1.92,.82],flash:[.42,1.3,.92]},{primary:[2.65,1.32,.48],secondary:[.45,2.25,2.45],flash:[1.35,.8,.42]},{primary:[1.95,.72,2.85],secondary:[2.7,2.25,1.65],flash:[1.1,.55,1.45]},{primary:[2.75,2.55,2.25],secondary:[2.55,.95,.65],flash:[1.35,1.25,1.1]},{primary:[1.25,2.55,.75],secondary:[.75,1.35,2.85],flash:[.75,1.35,.65]}];function xc(e){let{canvas:t,onTelemetry:i,onError:r}=e,a=Mn();if(e.initialParams){for(let[Ie,se]of Object.entries(e.initialParams))if(Ie in _n&&typeof se=="number"){let le=Ie;a[le]=Ko(le,se)}}let s=!1,n=null,o=0,l=Math.max(1,t.clientWidth||1280),h=Math.max(1,t.clientHeight||800),c=Math.max(1,typeof window<"u"&&window.devicePixelRatio||1),p=e.initialVisualQualityId,d=!1,u={simTime:0,realTime:0,breathClock:0,timeScale:e.initialBulletTime?.16:1,targetTimeScale:e.initialBulletTime?.16:1,genesis:0,genesisActive:!0,genesisClock:0,genesisCelebrated:!1,genesisIgnited:!1,crownBurst:0,cloudFade:0,ringFirst:!0,camMode:e.initialCamMode==="fpv-auto"?"fpv-auto":"rembrandt",autoPerfGuard:e.initialAutoPerfGuard!==!1,perfDensityMult:1,perfDprMult:1,pointerNDC:new Ve(0,.04),pointerSmooth:new Ve(0,.04),pointerWorld:new P(0,42,22),isPointerDown:!1,holdCharge:0,shockwaveTime:-99,shockwaveOrigin:new P(0,38,0)},f={bass:0,energy:0,pulse:0,beatAge:9,beatAmp:0,lastBeat:0,live:!1},x={bass:0,energy:0,beat:0},g={phase:0,rate:1/2.8},m={pos:new P,look:new P},_=oc(),w=60,M=0,E=!1,A=a.pyroDensity,v=gc(),b=[],C=[],O=[],L=new Qu({canvas:t,antialias:!1,powerPreference:"high-performance",stencil:!1,depth:!0}),z=lv(L.getContext()),ne=rc(L),B=Ie=>{Ie.preventDefault(),!s&&(n="\u7A7A\u95F4\u56FE\u5F62\u8FDE\u63A5\u5DF2\u4E2D\u65AD\uFF0C\u53EF\u79BB\u5F00\u7A7A\u95F4\u540E\u91CD\u8BD5",r?.(Error(n)))};t.addEventListener("webglcontextlost",B);function Z(){if(z)return{densityCap:.45,dprCap:1,bloomAllowed:!1,baubleScale:.35,pyroScale:.35};if(d)return{densityCap:1,dprCap:2,bloomAllowed:!0,baubleScale:1,pyroScale:1};let Ie=tc(p).space;return{densityCap:Ie.christmasTreeDensityScale,dprCap:Ie.christmasTreeDprCap,bloomAllowed:Ie.christmasTreeBloom,baubleScale:Ie.christmasTreeBaubleScale,pyroScale:Ie.christmasTreePyroScale}}function ae(Ie){let se=Z(),le=Math.min(a.renderScale,se.dprCap);return Nt.clamp(Math.min(Math.max(1,Ie),le)*u.perfDprMult,.55,2)}let $=ae(c);L.setPixelRatio($),L.setSize(l,h,!1),L.setClearColor(131847,1);let xe=new Yh,te=new Ui(53,l/h,1,720),de=new Bt;te.position.set(18,13,144);let fe=L.capabilities.isWebGL2&&L.extensions.has("EXT_color_buffer_float"),ot=fe||L.extensions.has("EXT_color_buffer_half_float"),pe=fe?No:da,Ce=fe?Do:ot?ir:pr,Xe=Math.max(1,Math.floor(l*$)),nt=Math.max(1,Math.floor(h*$)),Ke=new Ti(Xe,nt,{type:Ce,format:pe,depthBuffer:!0,stencilBuffer:!1});Ke.texture.generateMipmaps=!1;function De(Ie,se,le,Me,Te,F,ee,He,ut,ke=!0){let we=el.length,rt=`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,Ae=(Ee,Ue)=>{let dt=new Ti(Math.max(1,Ee),Math.max(1,Ue),{type:ut,format:He,depthBuffer:!1,stencilBuffer:!1});return dt.texture.generateMipmaps=!1,dt},Je=Math.max(1,Ie),Ne=Math.max(1,se),at=Math.max(1,le),St=Math.max(1,Me),it=(Ee,Ue,dt,et)=>{let xt=Math.max(1,Math.round(dt/2)),Tt=Math.max(1,Math.round(et/2)),ft=Math.max(xt,Math.ceil(Ee/2)),Ot=Math.max(Tt,Math.ceil(Ue/2));return{brightW:xt,brightH:Tt,ds1W:ft,ds1H:Ot,ds2W:Math.max(xt,Math.ceil(ft/2)),ds2H:Math.max(Tt,Math.ceil(Ot/2))}},S=it(Je,Ne,at,St),D=Ae(ke?S.ds1W:1,ke?S.ds1H:1),V=Ae(ke?S.ds2W:1,ke?S.ds2H:1),G=Ae(ke?S.brightW:1,ke?S.brightH:1),k=[],oe=[],ce=[],re=S.brightW,q=S.brightH;for(let Ee=0;Ee<we;Ee++){k.push(Ae(ke?re:1,ke?q:1)),oe.push(Ae(ke?re:1,ke?q:1));let Ue=fc(el[Ee]),dt=Array.from({length:Ue.pairCount},(Tt,ft)=>Ue.offsets[ft]),et=Array.from({length:Ue.pairCount},(Tt,ft)=>Ue.weights[ft]),xt=new ti({uniforms:{colorTexture:{value:null},invSize:{value:new Ve(1/re,1/q)},direction:{value:new Ve(1,0)},centerWeight:{value:Ue.centerWeight},offsets:{value:dt},weights:{value:et}},vertexShader:rt,fragmentShader:`
        #include <common>
        varying vec2 vUv;
        uniform sampler2D colorTexture;
        uniform vec2 invSize;
        uniform vec2 direction;
        uniform float centerWeight;
        uniform float offsets[${Ue.pairCount}];
        uniform float weights[${Ue.pairCount}];

        vec3 sampleInBounds(vec2 uv) {
          vec3 s = texture2D(colorTexture, uv).rgb;
          float inMask = step(0.0, uv.x) * step(uv.x, 1.0) * step(0.0, uv.y) * step(uv.y, 1.0);
          return s * inMask;
        }

        void main() {
          vec3 diffuseSum = sampleInBounds(vUv) * centerWeight;
          vec2 stepDir = direction * invSize;
          for (int i = 0; i < ${Ue.pairCount}; i++) {
            vec2 off = stepDir * offsets[i];
            float w = weights[i];
            diffuseSum += (sampleInBounds(vUv + off) + sampleInBounds(vUv - off)) * w;
          }
          gl_FragColor = vec4(diffuseSum, 1.0);
        }
      `});ce.push(xt),re=Math.max(1,Math.round(re/2)),q=Math.max(1,Math.round(q/2))}let he=new ti({uniforms:{tDiffuse:{value:null},uThreshold:{value:ee},uKnee:{value:Math.max(.14,ee*.15)},uInvSrc:{value:new Ve(1/Je,1/Ne)}},vertexShader:rt,fragmentShader:`
      uniform sampler2D tDiffuse;
      uniform float uThreshold;
      uniform float uKnee;
      uniform vec2 uInvSrc;
      varying vec2 vUv;

      vec3 evalHighPassTap(vec2 uv) {
        vec3 raw = max(texture2D(tDiffuse, uv).rgb, vec3(0.0));
        float inMask = step(0.0, uv.x) * step(uv.x, 1.0) * step(0.0, uv.y) * step(uv.y, 1.0);
        vec3 rgb = raw * inMask;
        float lum = dot(rgb, vec3(0.2126, 0.7152, 0.0722));
        float halfKnee = max(0.14, uKnee);
        float alpha = smoothstep(uThreshold - halfKnee, uThreshold + halfKnee, lum);
        float excess = max(0.0, lum - 18.0);
        float cappedLum = 18.0 + (excess * 18.0) / (18.0 + excess);
        float fireflyScale = lum > 18.0 ? cappedLum / max(lum, 0.0001) : 1.0;
        return rgb * (alpha * fireflyScale);
      }

      void main() {
        vec2 h = uInvSrc * 0.5;
        vec3 avg = (
          evalHighPassTap(vUv + vec2(-h.x, -h.y)) +
          evalHighPassTap(vUv + vec2( h.x, -h.y)) +
          evalHighPassTap(vUv + vec2(-h.x,  h.y)) +
          evalHighPassTap(vUv + vec2( h.x,  h.y))
        ) * 0.25;
        gl_FragColor = vec4(avg, 1.0);
      }
    `}),ve=new ti({uniforms:{tDiffuse:{value:null},uInvSrc:{value:new Ve(1/S.ds1W,1/S.ds1H)}},vertexShader:rt,fragmentShader:`
      uniform sampler2D tDiffuse;
      uniform vec2 uInvSrc;
      varying vec2 vUv;

      vec3 sampleInBounds(vec2 uv) {
        vec3 s = max(texture2D(tDiffuse, uv).rgb, vec3(0.0));
        float inMask = step(0.0, uv.x) * step(uv.x, 1.0) * step(0.0, uv.y) * step(uv.y, 1.0);
        return s * inMask;
      }

      void main() {
        float dx = uInvSrc.x;
        float dy = uInvSrc.y;
        vec3 a = sampleInBounds(vUv + vec2(-2.0 * dx, -2.0 * dy));
        vec3 b = sampleInBounds(vUv + vec2( 0.0,      -2.0 * dy));
        vec3 c = sampleInBounds(vUv + vec2( 2.0 * dx, -2.0 * dy));
        vec3 d = sampleInBounds(vUv + vec2(-2.0 * dx,  0.0));
        vec3 e = sampleInBounds(vUv);
        vec3 f = sampleInBounds(vUv + vec2( 2.0 * dx,  0.0));
        vec3 g = sampleInBounds(vUv + vec2(-2.0 * dx,  2.0 * dy));
        vec3 h = sampleInBounds(vUv + vec2( 0.0,       2.0 * dy));
        vec3 i = sampleInBounds(vUv + vec2( 2.0 * dx,  2.0 * dy));

        vec3 j = sampleInBounds(vUv + vec2(-dx, -dy));
        vec3 k = sampleInBounds(vUv + vec2( dx, -dy));
        vec3 l = sampleInBounds(vUv + vec2(-dx,  dy));
        vec3 m = sampleInBounds(vUv + vec2( dx,  dy));

        vec3 sum =
          (j + k + l + m) * 0.125 +
          e * 0.125 +
          (b + d + f + h) * 0.0625 +
          (a + c + g + i) * 0.03125;
        gl_FragColor = vec4(sum, 1.0);
      }
    `}),Se=new ti({uniforms:{blurTexture1:{value:oe[0].texture},blurTexture2:{value:oe[1].texture},blurTexture3:{value:oe[2].texture},blurTexture4:{value:oe[3].texture},blurTexture5:{value:oe[4].texture},bloomStrength:{value:Te},bloomRadius:{value:F}},vertexShader:rt,fragmentShader:`
      varying vec2 vUv;
      uniform sampler2D blurTexture1;
      uniform sampler2D blurTexture2;
      uniform sampler2D blurTexture3;
      uniform sampler2D blurTexture4;
      uniform sampler2D blurTexture5;
      uniform float bloomStrength;
      uniform float bloomRadius;

      float lerpBloomFactor(const in float factor) {
        return mix(factor, 1.2 - factor, bloomRadius);
      }

      void main() {
        vec3 bloom = 3.0 * bloomStrength * (
          lerpBloomFactor(1.0) * texture2D(blurTexture1, vUv).rgb +
          lerpBloomFactor(0.8) * texture2D(blurTexture2, vUv).rgb +
          lerpBloomFactor(0.6) * texture2D(blurTexture3, vUv).rgb +
          lerpBloomFactor(0.4) * texture2D(blurTexture4, vUv).rgb +
          lerpBloomFactor(0.2) * texture2D(blurTexture5, vUv).rgb
        );
        gl_FragColor = vec4(bloom, max(bloom.r, max(bloom.g, bloom.b)));
      }
    `}),ie=new Ve(1,0),qe=new Ve(0,1),Le=new jt(0,0,0),Ye=new jt,ze=new il;class st{enabled=ke;strength=Te;radius=F;threshold=ee;parked=!ke;get outputTexture(){return k[0].texture}parkTargets(){if(!this.parked){this.parked=!0,D.setSize(1,1),V.setSize(1,1),G.setSize(1,1);for(let Ue=0;Ue<we;Ue++)k[Ue].setSize(1,1),oe[Ue].setSize(1,1)}}setBloomViewport(Ue,dt,et,xt){if(Je=Math.max(1,Math.round(Ue)),Ne=Math.max(1,Math.round(dt)),at=Math.max(1,Math.round(et)),St=Math.max(1,Math.round(xt)),!this.enabled){this.parkTargets();return}this.parked=!1;let Tt=it(Je,Ne,at,St);D.setSize(Tt.ds1W,Tt.ds1H),V.setSize(Tt.ds2W,Tt.ds2H),G.setSize(Tt.brightW,Tt.brightH);let ft=Tt.brightW,Ot=Tt.brightH;for(let mt=0;mt<we;mt++)k[mt].setSize(ft,Ot),oe[mt].setSize(ft,Ot),ce[mt].uniforms.invSize.value.set(1/ft,1/Ot),ft=Math.max(1,Math.round(ft/2)),Ot=Math.max(1,Math.round(Ot/2))}renderBloom(Ue,dt){(this.parked||dt.width!==Je||dt.height!==Ne)&&this.setBloomViewport(dt.width,dt.height,at,St),Ue.getClearColor(Ye);let et=Ue.getClearAlpha(),xt=Ue.autoClear;Ue.autoClear=!1,Ue.setClearColor(Le,0),he.uniforms.tDiffuse.value=dt.texture,he.uniforms.uThreshold.value=this.threshold,he.uniforms.uKnee.value=Math.max(.14,this.threshold*.15),he.uniforms.uInvSrc.value.set(1/Math.max(1,dt.width),1/Math.max(1,dt.height)),ze.material=he,Ue.setRenderTarget(D),Ue.clear(),ze.render(Ue),ve.uniforms.tDiffuse.value=D.texture,ve.uniforms.uInvSrc.value.set(1/Math.max(1,D.width),1/Math.max(1,D.height)),ze.material=ve,Ue.setRenderTarget(V),Ue.clear(),ze.render(Ue),ve.uniforms.tDiffuse.value=V.texture,ve.uniforms.uInvSrc.value.set(1/Math.max(1,V.width),1/Math.max(1,V.height)),Ue.setRenderTarget(G),Ue.clear(),ze.render(Ue);let Tt=G;for(let ft=0;ft<we;ft++)ze.material=ce[ft],ce[ft].uniforms.colorTexture.value=Tt.texture,ce[ft].uniforms.direction.value=ie,Ue.setRenderTarget(k[ft]),Ue.clear(),ze.render(Ue),ce[ft].uniforms.colorTexture.value=k[ft].texture,ce[ft].uniforms.direction.value=qe,Ue.setRenderTarget(oe[ft]),Ue.clear(),ze.render(Ue),Tt=oe[ft];Se.uniforms.bloomStrength.value=this.strength,Se.uniforms.bloomRadius.value=this.radius,ze.material=Se,Ue.setRenderTarget(k[0]),Ue.clear(),ze.render(Ue),Ue.setClearColor(Ye,et),Ue.autoClear=xt}dispose(){D.dispose(),V.dispose(),G.dispose();for(let Ue=0;Ue<we;Ue++)k[Ue].dispose(),oe[Ue].dispose(),ce[Ue].dispose();he.dispose(),ve.dispose(),Se.dispose(),ze.dispose()}}return new st}let _t=Z().bloomAllowed&&a.bloomStrength>.005,yt=De(Ke.width,Ke.height,Math.max(1,Math.floor(l*.35)),Math.max(1,Math.floor(h*.35)),a.bloomStrength,a.bloomRadius,a.bloomThreshold,pe,Ce,_t),tt=new ti({depthTest:!1,depthWrite:!1,uniforms:{tDiffuse:{value:Ke.texture},tBloom:{value:yt.outputTexture},uTime:{value:0},uSpeedWarp:{value:0},uBloomEnabled:{value:+!!_t}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform sampler2D tDiffuse;
      uniform sampler2D tBloom;
      uniform float uTime;
      uniform float uSpeedWarp;
      uniform float uBloomEnabled;
      varying vec2 vUv;

      vec3 acesFilm(vec3 x) {
        return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0);
      }

      vec3 sampleCombined(vec2 uv, bool bloomOn) {
        vec3 s = texture2D(tDiffuse, uv).rgb;
        if (bloomOn) s += texture2D(tBloom, uv).rgb;
        return s;
      }

      void main() {
        bool bloomOn = uBloomEnabled > 0.5;
        vec3 col;
        if (uSpeedWarp > 0.04) {
          vec2 centered = vUv - 0.5;
          vec2 dir = centered * dot(centered, centered) * uSpeedWarp * 0.012;
          col = vec3(
            sampleCombined(vUv + dir, bloomOn).r,
            sampleCombined(vUv, bloomOn).g,
            sampleCombined(vUv - dir, bloomOn).b
          );
        } else {
          col = sampleCombined(vUv, bloomOn);
        }

        col = acesFilm(max(vec3(0.0), col * 1.06));
        col = exp2(log2(max(col, vec3(1e-6))) * 0.54054054);

        // Matches index.html #vignette radial-gradient(ellipse at 50% 48%, transparent 56%, rgba(1,2,6,0.48) 88%, rgba(0,0,0,0.84) 100%)
        float vr = length((vUv - vec2(0.5, 0.52)) / vec2(0.7071, 0.7354));
        float vigMid = clamp((vr - 0.56) / 0.32, 0.0, 1.0);
        float vigFar = clamp((vr - 0.88) / 0.12, 0.0, 1.0);
        float vigAlpha = vr < 0.88 ? mix(0.0, 0.48, vigMid) : mix(0.48, 0.84, vigFar);
        vec3 vigTint = mix(vec3(0.00392, 0.00784, 0.02353), vec3(0.0), vigFar);
        col = mix(col, vigTint, vigAlpha);

        vec3 gp = fract((gl_FragCoord.xyx + fract(uTime * 19.0) * 131.0) * 0.1031);
        gp += dot(gp, gp.yzx + 33.33);
        float grain = (fract((gp.x + gp.y) * gp.z) - 0.5) * 0.011;
        gl_FragColor = vec4(col + grain, 1.0);
      }
    `}),Ut=new il(tt),Pe={uniforms:tt.uniforms,render(Ie){tt.uniforms.tDiffuse.value=Ke.texture,tt.uniforms.tBloom.value=yt.outputTexture,tt.uniforms.uBloomEnabled.value=+!!yt.enabled,Ie.setRenderTarget(null),Ut.render(Ie)},dispose(){Ut.dispose(),tt.dispose()}},Be=Array.from({length:Ai},()=>new P(0,-500,0)),Oe=Array.from({length:Ai},()=>new P(0,0,0)),Q={uTime:{value:0},uBreathClock:{value:0},uGenesis:{value:0},uGenesisFx:{value:new Zt},uAudio:{value:new Zt(0,0,9,0)},uKeyDir:{value:new P(.06,.96,.25).normalize()},uBackKeyDir:{value:new P(-.06,.85,-.52).normalize()},uLakeDrawn:{value:0},uLightIntensity:{value:a.lightIntensity},uLightRange:{value:a.lightRange},uBackLightIntensity:{value:a.backLightIntensity},uBackLightRange:{value:a.backLightRange},uBackLightWarmth:{value:a.backLightWarmth},uChiaroscuro:{value:a.chiaroscuro},uRembrandtTri:{value:a.rembrandtTri},uBackLayerGlow:{value:a.backLayerGlow},uLakeReflection:{value:a.lakeReflection},uTreeGrainSize:{value:a.treeGrainSize},uLitVolumeBoost:{value:a.litVolumeBoost},uHalationStrength:{value:a.halationStrength},uPerfEnergyComp:{value:1},uBaubleCount:{value:a.baubleCount},uBaubleRadius:{value:a.baubleRadius},uBaubleGrainSize:{value:a.baubleGrainSize},uBaubleBrightness:{value:a.baubleBrightness},uBaubleSpin:{value:a.baubleSpin},uGarlandBrightness:{value:a.garlandBrightness},uGarlandTwinkle:{value:a.garlandTwinkle},uRibbonBrightness:{value:a.ribbonBrightness},uRibbonSpeed:{value:a.ribbonSpeed},uBreathAmp:{value:a.breathAmp},uCrownBrightness:{value:a.crownBrightness},uPyroGrainSize:{value:a.pyroGrainSize},uPyroBrightness:{value:a.pyroBrightness},uAuroraIntensity:{value:a.auroraEnabled>.5?a.auroraIntensity:0},uAuroraSpeed:{value:a.auroraSpeed},uAuroraParams:{value:new Zt(a.auroraBaseHeight,a.auroraSpan,a.auroraSpacing,a.auroraIrregularity)},uAuroraColorParams:{value:new Zt(a.auroraHueShift,a.auroraViolet,a.auroraWaviness,a.starDensity)},uStarFieldParams:{value:new Zt(a.starBrightness,a.starSize,a.starTwinkleSpeed,a.starTwinkleAmp)},uStarBreathAndRingA:{value:new Zt(a.starBreathAmp,a.starBreathSpeed,a.starRingEnabled>.5?a.starRingBrightness:0,a.starRingCount)},uStarRingParamsB:{value:new Zt(a.starRingInnerRadius,a.starRingRadius,a.starRingGap,a.starRingCluster)},uStarRingParamsC:{value:new Zt(a.starRingSpeed,a.starRingHeight,a.starRingThickness,a.starRingGrainSize)},uStarRingParamsD:{value:new Zt(a.starRingColorMix,a.starRingEntranceGlow,+(a.pointerAvoidEnabled>.5),0)},uMoonBrightness:{value:a.moonBrightness},uMoonDir:{value:Sn.clone()},uShockTime:{value:-99},uShockOrigin:{value:new P(0,38,0)},uPointerPos:{value:new P(0,42,22)},uHoldCharge:{value:0},uDronePos:{value:new P(18,13,144)},uDroneVel:{value:new P(0,0,0)},uPixelRatio:{value:$},uActiveLights:{value:1},uDynLightPos:{value:Be},uDynLightCol:{value:Oe}};function $e(){let Ie=Nt.degToRad(a.lightAzimuthDeg),se=Nt.degToRad(a.lightElevationDeg),le=Math.cos(se);Q.uKeyDir.value.set(Math.sin(Ie)*le,Math.sin(se),Math.cos(Ie)*le).normalize();let Me=Nt.degToRad(a.lightAzimuthDeg+a.backLightAzOffset),Te=Nt.degToRad(a.backLightElevationDeg),F=Math.cos(Te);Q.uBackKeyDir.value.set(Math.sin(Me)*F,Math.sin(Te),Math.cos(Me)*F).normalize()}$e();let ct=new Ti(512,512,{type:Ce,format:pe,depthBuffer:!1,stencilBuffer:!1});ct.texture.generateMipmaps=!1;let gt=new ti({depthTest:!1,depthWrite:!1,uniforms:{uTime:Q.uTime,uGenesis:Q.uGenesis,uAuroraIntensity:Q.uAuroraIntensity,uAuroraSpeed:Q.uAuroraSpeed,uAuroraParams:Q.uAuroraParams,uAuroraColorParams:Q.uAuroraColorParams},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uGenesis;
      uniform float uAuroraIntensity;
      uniform float uAuroraSpeed;
      uniform vec4 uAuroraParams;
      uniform vec4 uAuroraColorParams;
      varying vec2 vUv;

      float safeSmooth(float edge0, float edge1, float x) {
        float t = clamp((x - edge0) / (edge1 - edge0), 0.0, 1.0);
        return t * t * (3.0 - 2.0 * t);
      }

      float hash21Sky(vec2 p) {
        p = fract(p * vec2(127.1, 311.7));
        p += dot(p, p + 34.23);
        return fract(p.x * p.y);
      }

      float auroraNoise2(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        vec2 q = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
        float a = hash21Sky(i);
        float b = hash21Sky(i + vec2(1.0, 0.0));
        float c = hash21Sky(i + vec2(0.0, 1.0));
        float d = hash21Sky(i + vec2(1.0, 1.0));
        return mix(mix(a, b, q.x), mix(c, d, q.x), q.y);
      }

      float auroraFbm(vec2 p) {
        float v = 0.0;
        float amp = 0.54;
        for (int k = 0; k < 3; k++) {
          v += amp * auroraNoise2(p);
          p = vec2(p.x * 1.62 - p.y * 1.18, p.x * 1.18 + p.y * 1.62) + vec2(11.3, 7.1);
          amp *= 0.48;
        }
        return v;
      }

      vec3 rotateAuroraHue(vec3 col, float shift) {
        if (abs(shift) < 0.001) return col;
        float ang = shift * 2.25;
        vec3 k = vec3(0.57735027);
        float ca = cos(ang);
        float sa = sin(ang);
        return max(vec3(0.0), col * ca + cross(k, col) * sa + k * dot(k, col) * (1.0 - ca));
      }

      vec3 evalSingleIrregularCurtain(
        vec2 uCirc,
        float dirY,
        float t,
        float seedOff,
        float baseCenter,
        float spanH,
        float spacing,
        float irreg,
        float waviness,
        float violetAmt,
        float rayFreqScale
      ) {
        float rotAng = seedOff * 0.73;
        float cr = cos(rotAng);
        float sr = sin(rotAng);
        vec2 hRot = vec2(uCirc.x * cr - uCirc.y * sr, uCirc.x * sr + uCirc.y * cr);
        float tiltAmt = min(waviness, 1.5) * 0.105;
        vec2 hAligned = hRot + vec2((dirY - baseCenter) * tiltAmt, -(dirY - baseCenter) * tiltAmt * 0.65);
        vec2 sBase = hAligned * (2.45 / spacing);
        float w1 = auroraFbm(sBase * 0.86 + vec2(t * 0.042, seedOff + 2.3));
        float w2 = auroraFbm(sBase * 0.94 + vec2(seedOff + 7.9 - t * 0.036, 4.1 + t * 0.029));
        vec2 s = sBase + (vec2(w1, w2) - vec2(0.48)) * (0.92 * irreg);

        float patchField = auroraFbm(s * 0.84 - vec2(t * 0.026, seedOff + 11.4)) * 0.64
          + auroraNoise2(s * 1.75 + vec2(t * 0.038, seedOff + 5.7)) * 0.36;
        float breakGate = clamp(0.450 + 0.11 * (spacing - 1.0), 0.24, 0.68);
        float patchMask = pow(max(safeSmooth(breakGate, breakGate + 0.19, patchField), 0.0), 1.32);
        if (patchMask < 0.003) return vec3(0.0);

        float foldField = auroraFbm(s * 1.14 + vec2(t * 0.046, seedOff + 15.1));
        float foldCenter = 0.47 + (auroraNoise2(s * 0.68 - vec2(t * 0.021, seedOff + 19.6)) - 0.5) * (0.28 * waviness);
        float foldW = mix(0.032, 0.096, auroraNoise2(s * 1.12 + vec2(seedOff + 9.2, -t * 0.032)));
        float ribbon = exp(-pow(max(abs(foldField - foldCenter) / max(0.025, foldW), 0.0), 1.50));
        if (ribbon < 0.004) return vec3(0.0);

        float irregSoft = irreg / (1.0 + 0.38 * irreg);
        float hemDiag = (hAligned.x * 0.048 - hAligned.y * 0.030) * min(waviness, 1.45);
        float hemWave = hemDiag
          + (auroraFbm(s * 1.18 + vec2(t * 0.036, seedOff + 3.8)) - 0.47) * (0.105 * irregSoft * min(waviness, 1.4))
          + (auroraNoise2(s * 2.25 - vec2(t * 0.052, seedOff + 8.3)) - 0.50) * (0.040 * irregSoft);
        float hemY = max(0.22, baseCenter + hemWave);
        float dy = dirY - hemY;

        float sigmaBelow = (0.040 + 0.022 * ribbon) * (0.85 + 0.25 * spanH);
        float belowDist = max(0.0, -dy) / max(0.025, sigmaBelow);
        float bottomMist = exp(-pow(belowDist, 1.80)) * safeSmooth(0.14, 0.28, dirY);
        if (bottomMist < 0.0015) return vec3(0.0);

        float pillarH = auroraNoise2(s * 1.55 - vec2(t * 0.031, seedOff + 17.2));
        float localSpan = max(0.11, spanH * 0.42 * (0.58 + 0.82 * pillarH));
        float alt = max(0.0, dy) / localSpan;
        float upwardFade = safeSmooth(0.996, 0.82, dirY);
        float verticalProfile = (1.28 * exp(-alt * 5.0) + 0.84 * exp(-pow(alt, 1.06) * 2.25)) * upwardFade;
        if (verticalProfile < 0.002) return vec3(0.0);

        vec2 uRay = vec2(
          (hAligned.x * 0.82 + hAligned.y * 0.57) * ((17.5 + 5.8 * irreg) * rayFreqScale) + (w1 - 0.48) * (3.2 * waviness),
          alt * 0.36 - t * 0.36 + seedOff
        );
        float rN1 = auroraNoise2(uRay + vec2(t * 0.14, 0.0));
        float rN2 = auroraNoise2(vec2(uRay.x * 2.15 - t * 0.22, alt * 0.60 - t * 0.52 - seedOff * 1.3));
        float rayField = rN1 * 0.62 + rN2 * 0.38;
        float rayStrength = clamp(0.58 + 0.34 * irreg, 0.30, 0.96);
        float rawRays = mix(0.22, pow(max(safeSmooth(0.25, 0.84, rayField), 0.0), 1.52) * 1.72, rayStrength);
        float rayEmergence = safeSmooth(-0.028, 0.045, dy);
        float pleatedRays = mix(0.56, rawRays, rayEmergence);

        float lum = ribbon * patchMask * bottomMist * verticalProfile * pleatedRays;

        float colorDrift = auroraNoise2(s * 0.88 + vec2(seedOff + 23.4, t * 0.02));
        vec3 cHemCore = vec3(0.36, 1.06, 0.84);
        vec3 cJade    = mix(vec3(0.10, 0.90, 0.72), vec3(0.12, 0.82, 0.92), colorDrift * 0.55);
        vec3 cCyan    = vec3(0.09, 0.56, 0.94);
        vec3 cViolet  = mix(vec3(0.24, 0.42, 0.90), vec3(0.74, 0.24, 0.92), clamp(violetAmt, 0.0, 1.45));
        vec3 cRose    = vec3(0.88, 0.25, 0.62);

        vec3 midCol = alt < 0.20
          ? mix(cJade, cCyan, alt / 0.20)
          : mix(cCyan, mix(cViolet, cRose, safeSmooth(0.38, 0.92, alt) * (0.48 + 0.32 * colorDrift)), clamp((alt - 0.20) / 0.52, 0.0, 1.0));
        float coreMix = clamp(exp(-alt * 5.8) * 0.62 + safeSmooth(0.02, -0.05, dy) * 0.38, 0.0, 0.86);
        vec3 finalTint = mix(midCol, cHemCore, coreMix);
        return finalTint * lum;
      }

      vec3 evalAuroraCurtains(vec3 dir, float t) {
        if (dir.y <= 0.12) return vec3(0.0);
        float baseH    = uAuroraParams.x;
        float spanH    = uAuroraParams.y;
        float spacing  = max(0.40, uAuroraParams.z);
        float irreg    = uAuroraParams.w;
        float hueShift = uAuroraColorParams.x;
        float violet   = uAuroraColorParams.y;
        float waviness = uAuroraColorParams.z;

        float baseCenter = 0.17 + baseH * 0.36;
        vec2 uCirc = dir.xz * inversesqrt(max(dot(dir.xz, dir.xz), 0.014));
        vec3 c1 = evalSingleIrregularCurtain(uCirc, dir.y, t, 0.35, baseCenter, spanH, spacing, irreg, waviness, violet, 1.0);
        float c1Occ = 1.0 - 0.82 * safeSmooth(0.04, 0.38, max(c1.r, max(c1.g, c1.b)));
        float farBase = max(0.22, baseCenter - 0.032);
        vec3 c2 = evalSingleIrregularCurtain(uCirc, dir.y, t * 0.82 + 4.1, 13.8, farBase, spanH * 0.86, spacing * 1.16, irreg * 1.05, waviness, violet * 1.16, 1.32) * (0.58 * c1Occ);

        vec3 rawCol = rotateAuroraHue(c1 + c2, hueShift);
        return rawCol / (vec3(1.0) + rawCol * 0.56);
      }

      void main() {
        if (uAuroraIntensity <= 0.01) {
          gl_FragColor = vec4(0.0);
          return;
        }
        vec2 q = (vUv - vec2(0.5)) / 0.48;
        float q2 = dot(q, q);
        if (q2 > 1.02) {
          gl_FragColor = vec4(0.0);
          return;
        }
        float inv = 1.0 / (1.0 + q2);
        vec3 dir = vec3(2.0 * q.x * inv, (1.0 - q2) * inv, 2.0 * q.y * inv);
        if (dir.y <= 0.015) {
          gl_FragColor = vec4(0.0);
          return;
        }
        float auroraReveal = safeSmooth(0.08, 0.62, uGenesis);
        vec3 col = evalAuroraCurtains(dir, uTime * uAuroraSpeed) * (0.90 * uAuroraIntensity * auroraReveal);
        gl_FragColor = vec4(col, 1.0);
      }
    `});C.push(gt);let Et=new il(gt),Lt=new Xo(480,24,16),Wt=new ti({side:1,depthTest:!0,depthWrite:!1,depthFunc:3,uniforms:{uTime:Q.uTime,uBreathClock:Q.uBreathClock,uGenesis:Q.uGenesis,uKeyDir:Q.uKeyDir,uLakeDrawn:Q.uLakeDrawn,uAuroraIntensity:Q.uAuroraIntensity,tAuroraLut:{value:ct.texture},uAuroraColorParams:Q.uAuroraColorParams,uStarFieldParams:Q.uStarFieldParams,uStarBreathAndRingA:Q.uStarBreathAndRingA,uMoonBrightness:Q.uMoonBrightness,uMoonDir:Q.uMoonDir,uActiveLights:Q.uActiveLights,uDynLightPos:Q.uDynLightPos,uDynLightCol:Q.uDynLightCol},vertexShader:`
      varying vec3 vWorldPos;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        vec4 clip = projectionMatrix * viewMatrix * wp;
        gl_Position = clip.xyww;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uBreathClock;
      uniform float uGenesis;
      uniform vec3 uKeyDir;
      uniform float uLakeDrawn;
      uniform float uAuroraIntensity;
      uniform sampler2D tAuroraLut;
      uniform vec4 uAuroraColorParams;
      uniform vec4 uStarFieldParams;
      uniform vec4 uStarBreathAndRingA;
      uniform float uMoonBrightness;
      uniform vec3 uMoonDir;
      uniform int uActiveLights;
      uniform vec3 uDynLightPos[${Ai}];
      uniform vec3 uDynLightCol[${Ai}];
      varying vec3 vWorldPos;

      float safeSmooth(float edge0, float edge1, float x) {
        float t = clamp((x - edge0) / (edge1 - edge0), 0.0, 1.0);
        return t * t * (3.0 - 2.0 * t);
      }

      float organicBreathSky(float bClock, float spatialPhase) {
        float w1 = sin(bClock - spatialPhase);
        float w2 = sin(bClock * 1.618 - spatialPhase * 1.4 + 1.1);
        return w1 * 0.68 + w2 * 0.32;
      }

      float hash31(vec3 p) {
        p = fract(p * 0.1031);
        p += dot(p, p.yzx + 31.32);
        return fract((p.x + p.y) * p.z);
      }

      vec3 evalSkyStars(vec3 dir) {
        float starBright = uStarFieldParams.x;
        if (dir.y <= 0.015 || starBright <= 0.005) return vec3(0.0);

        float starDensity = clamp(uAuroraColorParams.w, 0.10, 2.50);

        float grid1 = 215.0;
        vec3 cell1 = floor(dir * grid1);
        float rnd1 = hash31(cell1);
        float thresh1 = clamp(1.0 - 0.0032 * starDensity, 0.986, 0.9996);
        bool hit1 = rnd1 > thresh1;

        float grid2 = 345.0;
        vec3 cell2 = floor(dir * grid2 + vec3(17.3, 9.1, 23.7));
        float rnd2 = hash31(cell2);
        float thresh2 = clamp(1.0 - 0.0068 * starDensity, 0.975, 0.9994);
        bool hit2 = rnd2 > thresh2;

        if (!hit1 && !hit2) return vec3(0.0);

        float starSize     = clamp(uStarFieldParams.y, 0.40, 2.20);
        float twinkleSpeed = uStarFieldParams.z;
        float twinkleAmp   = clamp(uStarFieldParams.w, 0.0, 1.0);
        float breathAmp    = clamp(uStarBreathAndRingA.x, 0.0, 1.0);
        float breathSpeed  = uStarBreathAndRingA.y;

        vec3 acc = vec3(0.0);

        if (hit1) {
          vec3 jit1 = vec3(fract(rnd1 * 13.7), fract(rnd1 * 29.3), fract(rnd1 * 47.1)) * 0.56 + vec3(0.22);
          vec3 center1 = normalize((cell1 + jit1) / grid1);
          float d1 = length(dir - center1) * grid1 / starSize;
          float core1 = safeSmooth(0.42, 0.0, d1) + exp(-d1 * d1 * 14.0) * 0.55;
          float tw1Raw = 0.5 + 0.5 * (
            sin(uTime * twinkleSpeed * (1.7 + fract(rnd1 * 11.3) * 3.8) + rnd1 * 91.7) * 0.66 +
            cos(uTime * twinkleSpeed * (3.1 + fract(rnd1 * 23.9) * 4.4) - rnd1 * 53.1) * 0.34
          );
          float tw1 = mix(1.0, 0.14 + 1.28 * pow(max(tw1Raw, 0.0), 1.45), twinkleAmp);
          float temp1 = fract(rnd1 * 19.3);
          vec3 tint1 = mix(vec3(0.64, 0.80, 1.05), vec3(1.06, 0.88, 0.68), temp1);
          acc += tint1 * core1 * tw1 * 0.92;
        }

        if (hit2) {
          vec3 center2 = normalize((cell2 + vec3(0.5)) / grid2);
          float d2 = length(dir - center2) * grid2 / (0.85 * starSize + 0.15);
          float core2 = safeSmooth(0.38, 0.0, d2);
          float tw2Raw = 0.5 + 0.5 * sin(uTime * twinkleSpeed * (1.1 + fract(rnd2 * 17.1) * 2.9) + rnd2 * 73.0);
          float tw2 = mix(1.0, 0.25 + 1.05 * tw2Raw, twinkleAmp * 0.82);
          vec3 tint2 = mix(vec3(0.58, 0.74, 0.98), vec3(0.98, 0.90, 0.78), fract(rnd2 * 31.7));
          acc += tint2 * core2 * tw2 * 0.54;
        }

        float horizonFade = safeSmooth(0.015, 0.17, dir.y);
        float genReveal   = safeSmooth(0.02, 0.38, uGenesis);
        float skyPhase    = dir.x * 2.3 + dir.z * 1.9 + dir.y * 3.1;
        float breathWave  = 0.5 + 0.5 * organicBreathSky(uBreathClock * breathSpeed, skyPhase);
        float macroBreath = mix(1.0, 0.34 + 0.96 * breathWave, breathAmp);

        return acc * (starBright * macroBreath * horizonFade * genReveal);
      }

      void main() {
        vec3 dir = normalize(vWorldPos);
        vec3 horizonCol = vec3(0.005, 0.009, 0.019);

        if (dir.y < -0.0001 && uLakeDrawn < 0.5) {
          float tPlane = -cameraPosition.y / dir.y;
          vec2 hitXZ = cameraPosition.xz + dir.xz * tPlane;
          float r = length(hitXZ);
          float horizonBlend = smoothstep(135.0, 445.0, r);
          vec3 baseCol = vec3(0.0022, 0.0042, 0.009);
          gl_FragColor = vec4(mix(baseCol, horizonCol, horizonBlend), 1.0);
          return;
        }

        float h = clamp(dir.y, 0.0, 1.0);
        vec3 zenithCol  = vec3(0.001, 0.0018, 0.0055);
        vec3 col = mix(horizonCol, zenithCol, pow(h, 0.52));

        col += evalSkyStars(dir);

        vec3 rayDir = normalize(vWorldPos - cameraPosition);
        if (rayDir.y > 0.06 && uAuroraIntensity > 0.01) {
          vec2 stereoUv = (rayDir.xz / (1.0 + max(rayDir.y, 0.0))) * 0.48 + vec2(0.5);
          col += texture2D(tAuroraLut, stereoUv).rgb;
        }

        if (uMoonBrightness > 0.01 && dir.y > 0.0) {
          float cosM = dot(dir, uMoonDir);
          if (cosM > 0.88) {
            float angM = acos(clamp(cosM, -1.0, 1.0));
            float moonRadius = 0.047;

            float haloWide  = exp(-angM * 11.5) * 0.14;
            float haloTight = exp(-max(0.0, angM - moonRadius * 0.85) * 38.0) * 0.34;
            col += vec3(0.68, 0.76, 0.92) * haloWide * uMoonBrightness;
            col += vec3(0.98, 0.92, 0.78) * haloTight * uMoonBrightness;

            if (angM < moonRadius * 1.05) {
              float diskMask = safeSmooth(moonRadius * 1.03, moonRadius * 0.95, angM);
              float rNorm = clamp(angM / moonRadius, 0.0, 1.0);
              float limb = pow(max(0.0, 1.0 - rNorm * rNorm * 0.55), 0.45);

              vec3 mRight = normalize(cross(vec3(0.0, 1.0, 0.0), uMoonDir));
              vec3 mUp    = cross(uMoonDir, mRight);
              vec2 mUv    = vec2(dot(dir, mRight), dot(dir, mUp)) / moonRadius;

              float maria1 = sin(mUv.x * 3.1 + 0.6) * cos(mUv.y * 2.7 - 0.3);
              float maria2 = sin(mUv.x * 6.4 - mUv.y * 4.8 + 1.2) * 0.5;
              float surface = 0.86 + 0.14 * safeSmooth(-0.4, 0.6, maria1 + maria2 * 0.6);

              vec3 moonSurface = vec3(1.42, 1.34, 1.14) * limb * surface * uMoonBrightness;
              col = mix(col, moonSurface, diskMask);
            }
          }
        }

        if (uActiveLights > 1) {
          for (int i = 1; i < ${Ai}; i++) {
            if (i >= uActiveLights) break;
            vec3 lCol = uDynLightCol[i];
            vec3 lp = uDynLightPos[i];
            float ang = max(0.0, dot(dir, lp * inversesqrt(max(dot(lp, lp), 0.001))));
            col += lCol * pow(ang, 80.0) * 0.014;
          }
        }

        gl_FragColor = vec4(col, 1.0);
      }
    `});b.push(Lt),C.push(Wt);let W=new vi(Lt,Wt);W.renderOrder=0,xe.add(W);let Kt=new Go(460,48);Kt.rotateX(-Math.PI/2);let wt=new ti({uniforms:{uTime:Q.uTime,uGenesis:Q.uGenesis,uKeyDir:Q.uKeyDir,uLakeReflection:Q.uLakeReflection,uShockTime:Q.uShockTime,uActiveLights:Q.uActiveLights,uDynLightPos:Q.uDynLightPos,uDynLightCol:Q.uDynLightCol},vertexShader:`
      varying vec3 vWorldPos;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uGenesis;
      uniform vec3 uKeyDir;
      uniform float uLakeReflection;
      uniform float uShockTime;
      uniform int uActiveLights;
      uniform vec3 uDynLightPos[${Ai}];
      uniform vec3 uDynLightCol[${Ai}];
      varying vec3 vWorldPos;

      float hash21(vec2 p) {
        p = fract(p * vec2(123.34, 456.21));
        p += dot(p, p + 45.32);
        return fract(p.x * p.y);
      }

      float iceNoise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x),
          mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x),
          f.y
        );
      }

      void main() {
        vec2 xz = vWorldPos.xz;
        float r = length(xz);
        vec3 horizonCol = vec3(0.005, 0.009, 0.019);
        if (r > 445.0) {
          gl_FragColor = vec4(horizonCol, 1.0);
          return;
        }

        float horizonBlend = smoothstep(135.0, 445.0, r);
        vec3 baseCol = vec3(0.0022, 0.0042, 0.009);
        float shockAge = uTime - uShockTime;

        if (uLakeReflection <= 0.005) {
          if (shockAge > 0.0 && shockAge < 4.5) {
            float wave = exp(-abs(r - shockAge * 36.0) * 0.32) * (1.0 - shockAge / 4.5);
            baseCol += vec3(0.85, 0.60, 0.26) * wave * 0.38;
          }
          gl_FragColor = vec4(mix(baseCol, horizonCol, horizonBlend), 1.0);
          return;
        }

        float n1 = iceNoise(xz * 0.18 + vec2(uTime * 0.014, 0.0));
        vec3 toCam = cameraPosition - vWorldPos;
        vec3 viewDir = toCam * inversesqrt(max(dot(toCam, toCam), 0.001));
        float fresnel = pow(1.0 - max(0.0, viewDir.y), 3.0);

        vec3 col = baseCol + n1 * 0.0025;
        vec3 iceN = normalize(vec3((n1 - 0.5) * 0.08, 1.0, (fract(n1 * 7.3) - 0.5) * 0.08));
        vec3 reflDir = reflect(-viewDir, iceN);

        float rH2 = max(dot(reflDir.xz, reflDir.xz), 0.0001);
        float tAxis = -dot(xz, reflDir.xz) / rH2;
        if (tAxis > 0.0 && reflDir.y > 0.001 && r < 220.0) {
          float yHit = tAxis * reflDir.y;
          if (yHit > 0.5 && yHit < 104.0) {
            vec2 hitXZ = xz + reflDir.xz * tAxis;
            float dPerp = length(hitXZ);
            float hNorm = clamp(yHit / 98.0, 0.0, 1.0);
            float rTree = 38.0 * pow(max(0.02, 1.0 - hNorm * 0.96), 0.87) * (0.86 + 0.14 * sin(hNorm * 106.8));
            float inSil = smoothstep(rTree + 2.5, rTree - 2.0, dPerp) * uGenesis;
            if (inSil > 0.01) {
              vec2 kh = normalize(uKeyDir.xz + vec2(0.0001));
              float litSide = smoothstep(-rTree * 0.5, rTree * 0.6, dot(hitXZ, kh));
              vec3 tRefl = mix(vec3(0.018, 0.036, 0.042), vec3(0.22, 0.145, 0.055), litSide) * inSil;
              col += (tRefl / (1.0 + tRefl * 3.5)) * exp(-r * 0.012) * (0.3 + 0.7 * fresnel) * uLakeReflection;
            }
          }
        }

        if (shockAge > 0.0 && shockAge < 4.5) {
          float wave = exp(-abs(r - shockAge * 36.0) * 0.32) * (1.0 - shockAge / 4.5);
          col += vec3(0.85, 0.60, 0.26) * wave * 0.45;
        }

        for (int i = 0; i < ${Ai}; i++) {
          if (i >= uActiveLights) break;
          vec3 toLight = uDynLightPos[i] - vWorldPos;
          float dist2 = dot(toLight, toLight);
          vec3 lDir = toLight * inversesqrt(max(dist2, 0.001));
          float spec = pow(max(0.0, dot(reflDir, lDir)), 20.0);
          float diff = max(0.0, lDir.y) / (1.0 + dist2 * 0.00055);
          col += uDynLightCol[i] * (spec * 0.42 + diff * 0.06) * (0.35 + 0.65 * fresnel) * uLakeReflection;
        }

        gl_FragColor = vec4(mix(col, horizonCol, horizonBlend), 1.0);
      }
    `});b.push(Kt),C.push(wt);let Yt=new vi(Kt,wt);Yt.renderOrder=-2,xe.add(Yt);let Ze=null;function Xt(){let Ie=new $t,se=new Float32Array(_a*3),le=new Float32Array(_a*3),Me=new Float32Array(_a*3),Te=new Float32Array(_a*4),F=new P;for(let ut=0;ut<_a;ut++){let ke=ut*3,we=ut*4,rt=Math.random(),Ae=Math.random()**4,Je=ut*.61803398875%1,Ne=0,at=0,St=0,it=0,S=.15,D=.5,V=.5,G=.5,k=.5;if(Je<.1){it=1;let oe=ut%6;at=.5+Math.random()**1.2*(vc*.95);let ce=at/vc,re=Math.exp(-at*.22)*(9.5+3.5*Math.sin(oe*2.1)),q=oe/6*Math.PI*2+ce*4.2+Math.sin(ce*6+oe)*.45,he=((1.8+2.2*Math.sin(ce*Math.PI))*(1-ce*.88)**.72+re)*Math.random()**.55;Ne=Math.cos(q)*he+Math.sin(ce*4.2)*1.4*(1-ce*.7),St=Math.sin(q)*he+Math.cos(ce*3.8)*1.2*(1-ce*.7),D=.14,F.set(Math.cos(q),.35,Math.sin(q)).normalize(),V=.48,G=.26,k=.08,S=.14+Ae*.3}else{it=0;let oe=Math.floor(Math.random()**.85*17),ce=Math.random()*Math.PI*2,re=.022*Math.sin(ce*2+oe*1.3)+.015*Math.cos(ce*3-oe*1.9),q=Math.random()**2.4,he=Nt.clamp((oe+.82-q*.72)/17+re,.01,.995),ve=wn(he,ce,oe);D=.18+Math.random()**.56*.82;let Se=D*ve,ie=ce+D**1.4*.34,qe=D**1.65*(5.6*(1-he*.68))-D**4.2*1.1,Le=(.16+q*.55)*(.45+(1-he)*.65);Ne=Math.cos(ie)*Se+(Math.random()-.5)*Le*.7,St=Math.sin(ie)*Se+(Math.random()-.5)*Le*.7,at=3.5+he*92.8-qe-q*(1.1+(1-he)*1.4)+(Math.random()-.5)*Le;let Ye=Nt.lerp(.78,-.25,q);F.set(Math.cos(ie)*.68,Ye,Math.sin(ie)*.68).normalize();let ze=(1-q)*D**.8;V=ze,G=.4+.6*D,k=Math.random(),S=.13+Ae*(.31+ze*.39)}se[ke]=Ne,se[ke+1]=Math.max(.25,at),se[ke+2]=St,le[ke]=F.x,le[ke+1]=F.y,le[ke+2]=F.z,Me[ke]=V,Me[ke+1]=G,Me[ke+2]=k,Te[we]=it,Te[we+1]=S,Te[we+2]=rt,Te[we+3]=D}Ie.setAttribute("position",new ei(se,3)),Ie.setAttribute("aNormal",new ei(le,3)),Ie.setAttribute("aColor",new ei(Me,3)),Ie.setAttribute("aMeta",new ei(Te,4)),Ie.boundingSphere=new yi(new P(0,52,0),190),Ze=Ie;let ee=new ti({uniforms:{...Q},vertexShader:`
        attribute vec3 aNormal;
        attribute vec3 aColor;
        attribute vec4 aMeta;

        uniform float uTime;
        uniform float uBreathClock;
        uniform float uGenesis;
        uniform vec3 uKeyDir;
        uniform vec3 uBackKeyDir;
        uniform float uLightIntensity;
        uniform float uLightRange;
        uniform float uBackLightIntensity;
        uniform float uBackLightRange;
        uniform float uBackLightWarmth;
        uniform float uChiaroscuro;
        uniform float uRembrandtTri;
        uniform float uBackLayerGlow;
        uniform float uGarlandBrightness;
        uniform float uTreeGrainSize;
        uniform float uLitVolumeBoost;
        uniform float uHalationStrength;
        uniform float uPerfEnergyComp;
        uniform float uBreathAmp;
        uniform float uShockTime;
        uniform vec3 uShockOrigin;
        uniform vec3 uPointerPos;
        uniform float uHoldCharge;
        uniform vec3 uDronePos;
        uniform vec3 uDroneVel;
        uniform float uPixelRatio;
        uniform int uActiveLights;
        uniform vec4 uGenesisFx;
        uniform vec4 uAudio;
        uniform vec4 uStarRingParamsD;
        uniform vec3 uDynLightPos[${Ai}];
        uniform vec3 uDynLightCol[${Ai}];

        varying vec3 vFinalColor;
        varying float vHalationMix;

        ${bn}

        float evalRembrandtKey(vec3 pos, vec3 N, vec3 L, float envR, float hNorm, float lRange, float lIntensity, float triStrength) {
          vec2 keyH = normalize(L.xz + vec2(0.00015, -0.00011));
          vec2 sideH = vec2(-keyH.y, keyH.x);
          float alongL = dot(pos.xz, keyH);
          float acrossL = dot(pos.xz, sideH);
          float halfChord = sqrt(max(0.0, envR * envR - min(acrossL * acrossL, envR * envR)));

          float depthInCanopy = clamp((halfChord - alongL) / max(1.85 * envR * lRange, 1.0), 0.0, 1.0);
          float canopyShadow = exp(-depthInCanopy * uChiaroscuro * 3.2);

          float cheekX = smoothstep(0.16 * envR, 0.44 * envR, acrossL) * smoothstep(0.88 * envR, 0.52 * envR, acrossL);
          float cheekZ = smoothstep(-0.52 * envR, -0.02 * envR, alongL) * smoothstep(0.24 * envR, -0.04 * envR, alongL);
          float cheekY = smoothstep(0.20, 0.52, hNorm) * smoothstep(0.92, 0.60, hNorm);
          float rTri = cheekX * cheekZ * cheekY * 0.72 * triStrength;

          float keyVis = clamp(canopyShadow + rTri, 0.0, 1.0);
          float ndl = clamp(dot(N, L) * 0.62 + 0.38, 0.0, 1.0);
          return clamp(keyVis * ndl * lIntensity, 0.0, 1.45);
        }

        void main() {
          float uCloudFade = uGenesisFx.y;
          float uBass = uAudio.x;
          float uPulse = uAudio.y;
          float role      = aMeta.x;
          float microSize = aMeta.y * uTreeGrainSize;
          float seed      = aMeta.z;
          float radial    = aMeta.w;

          vec3 targetPos = position;
          float hNorm = clamp(targetPos.y / 96.0, 0.0, 1.0);

          // Entrance: a slowly turning cloud of stardust condenses onto the boughs, top first, along a two-turn helix.
          vec3 pos = targetPos;
          float genProgress = 1.0;
          float gArrive = 1.0;
          float gFlash = 0.0;
          float gGrain = 1.0;
          float gVis = 1.0;
          if (uGenesis < 0.999) {
            float gAz = atan(targetPos.z, targetPos.x);
            float gHelix = fract(gAz / 6.28318 + hNorm * 2.0);
            float gDelay = 0.10 + (1.0 - hNorm) * 0.40 + gHelix * 0.05 + seed * 0.05;
            genProgress = clamp((uGenesis - gDelay) / 0.20, 0.0, 1.0);
            float gOut = pow(1.0 - genProgress, 2.6);
            float gSeed = fract(seed * 91.7 + radial * 17.3);
            float gAng = gAz + gOut * (2.4 + seed * 2.6 + 0.7 * sin(uTime * 0.13 + seed * 6.283));
            float gRad = length(targetPos.xz) + gOut * (26.0 + gSeed * 62.0);
            pos = vec3(cos(gAng) * gRad, targetPos.y + gOut * gOut * (14.0 + seed * 46.0), sin(gAng) * gRad);
            float gTw = fract(seed * 57.3 + uTime * 0.35);
            float gTwin = smoothstep(0.70, 0.78, gTw) * smoothstep(1.0, 0.94, gTw);
            gArrive = smoothstep(0.0, 0.6, genProgress);
            gFlash = 17.6 * pow(genProgress, 6.0) * (1.0 - genProgress);
            gGrain = mix(gTwin, 1.0, gArrive);
            gVis = mix(0.26 * uCloudFade, 1.0, gArrive) + gFlash * 0.8;
            if (gGrain < 0.10 || gVis < 0.004) {
              gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
              gl_PointSize = 0.0;
              return;
            }
          }

          float azPhase = atan(pos.z, pos.x);
          float spatialPhase = hNorm * 3.0 + radial * 1.2 + sin(azPhase * 2.0) * 0.5;
          float breath = organicBreath(uBreathClock, spatialPhase);
          float breathCrest = 0.5 + 0.5 * breath;

          float rootAnchor = smoothstep(0.0, 0.10, hNorm);
          pos.y += breath * (0.95 + radial * 2.15) * rootAnchor * uBreathAmp;
          pos.y += uPulse * 0.22 * radial * rootAnchor;
          pos.xz *= 1.0 + breath * (0.018 + radial * 0.036) * rootAnchor * uBreathAmp + uBass * 0.006 * rootAnchor * radial;

          vec3 gentleDrift = fastFluidWave(pos, uTime);
          pos += gentleDrift * (0.14 + radial * 0.28) * rootAnchor;

          if (uStarRingParamsD.z > 0.5) {
            vec3 toPtr = pos - uPointerPos;
            float dPtr2 = dot(toPtr, toPtr);
            if (dPtr2 < 484.0) {
              float dPtr = sqrt(dPtr2);
              float wPtr = pow(1.0 - dPtr / 22.0, 2.0);
              vec3 dirP = toPtr / max(dPtr, 0.001);
              vec3 swirlDir = vec3(dirP.z, 0.0, -dirP.x);
              pos += swirlDir * wPtr * (1.8 + uHoldCharge * 4.5) + dirP * wPtr * (0.8 - uHoldCharge * 4.2);
            }
          }

          float shockAge = uTime - uShockTime;
          float shockFlash = 0.0;
          if (shockAge > 0.0 && shockAge < 3.8) {
            vec3 diffShock = pos - uShockOrigin;
            float dShock = sqrt(max(dot(diffShock, diffShock), 0.001));
            shockFlash = exp(-abs(dShock - shockAge * 42.0) * 0.22) * (1.0 - shockAge / 3.8);
            pos += (diffShock / dShock) * shockFlash * 3.0;
          }

          vec3 toDrone = pos - uDronePos;
          float dDrone2 = dot(toDrone, toDrone);
          if (dDrone2 < 72.25) {
            float dDrone = sqrt(dDrone2);
            float wake = pow(1.0 - dDrone / 8.5, 2.2) * clamp(length(uDroneVel) * 0.04, 0.15, 1.4);
            pos += (toDrone / max(dDrone, 0.001)) * wake * 1.8;
          }

          vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
          float viewDist = -mvPos.z;
          if (viewDist < 0.35) {
            gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
            gl_PointSize = 0.0;
            return;
          }

          vec3 N = normalize(aNormal + vec3(0.0, 0.0001, 0.0));
          vec3 toCam = cameraPosition - pos;
          vec3 V = toCam * inversesqrt(max(dot(toCam, toCam), 0.001));
          float envR = max(2.5, 38.0 * pow(max(0.03, 1.0 - hNorm * 0.96), 0.87));

          float litFront = evalRembrandtKey(pos, N, uKeyDir,     envR, hNorm, uLightRange,     uLightIntensity,     uRembrandtTri);
          float litBack  = evalRembrandtKey(pos, N, uBackKeyDir, envR, hNorm, uBackLightRange, uBackLightIntensity, uRembrandtTri);

          float litExp = max(litFront, litBack) + min(litFront, litBack) * 0.28;
          float backDominance = litBack / max(litFront + litBack, 0.001);

          float crest = aColor.r;
          float varSeed = aColor.b;
          float lit = clamp(litExp * (0.76 + 0.44 * crest), 0.0, 1.0);

          vec3 cShadow     = mix(vec3(0.008, 0.020, 0.028), vec3(0.014, 0.036, 0.032), varSeed);
          vec3 cTerminator = mix(vec3(0.042, 0.125, 0.078), vec3(0.22, 0.115, 0.034), 0.45 + 0.35 * crest);
          vec3 frontGold   = mix(vec3(0.78, 0.52, 0.18),    vec3(1.25, 0.87, 0.37),   crest);
          vec3 backCool    = mix(vec3(0.46, 0.62, 0.78),    vec3(0.92, 0.96, 1.08),   crest);
          vec3 backAmber   = mix(vec3(0.84, 0.46, 0.14),    vec3(1.32, 0.80, 0.30),   crest);
          vec3 backGold    = uBackLightWarmth < 1.0
            ? mix(backCool, frontGold, uBackLightWarmth)
            : mix(frontGold, backAmber, clamp(uBackLightWarmth - 1.0, 0.0, 1.0));
          vec3 cLitGold    = mix(frontGold, backGold, backDominance);
          vec3 cIncandesc  = mix(vec3(2.05, 1.68, 1.08), mix(vec3(1.65, 1.80, 2.05), vec3(2.10, 1.62, 0.98), clamp(uBackLightWarmth, 0.0, 1.0)), backDominance * 0.65);

          vec3 rampCol = (lit < 0.26)
            ? mix(cShadow, cTerminator, smoothstep(0.0, 0.26, lit))
            : (lit < 0.68 ? mix(cTerminator, cLitGold, smoothstep(0.26, 0.68, lit))
                          : mix(cLitGold, cIncandesc, smoothstep(0.68, 1.0, lit)));

          if (role > 0.8) {
            float pulse = 0.55 + 0.45 * sin(pos.y * 0.15 - uTime * 1.6 + seed * 6.28);
            rampCol = mix(vec3(0.025, 0.035, 0.035), vec3(0.95, 0.46, 0.12) * pulse, 0.38 + 0.62 * lit);
          }

          vec3 hVec1 = uKeyDir + V;
          vec3 H1 = hVec1 * inversesqrt(max(dot(hVec1, hVec1), 0.001));
          vec3 hVec2 = uBackKeyDir + V;
          vec3 H2 = hVec2 * inversesqrt(max(dot(hVec2, hVec2), 0.001));
          float spec1 = pow(max(0.0, dot(N, H1)), 30.0) * smoothstep(0.20, 0.85, litFront);
          float spec2 = pow(max(0.0, dot(N, H2)), 30.0) * smoothstep(0.20, 0.85, litBack);
          rampCol += vec3(1.75, 1.38, 0.82) * (spec1 + spec2 * 0.88) * (0.32 + 0.88 * crest);

          float grazingRim = pow(1.0 - abs(dot(N, V)), 2.2);
          vec3 rimCol = mix(vec3(0.06, 0.12, 0.18), vec3(0.25, 0.20, 0.13), crest * 0.75);
          rampCol += rimCol * grazingRim * smoothstep(0.55, 0.99, radial) * 0.48 * uBackLayerGlow;

          float garlandPhase = fract(hNorm * 13.5 - azPhase / 6.28318);
          float nearGarland = exp(-abs(garlandPhase - 0.5) * 9.5) * smoothstep(0.50, 0.96, radial);
          rampCol += vec3(0.38, 0.20, 0.06) * nearGarland * uGarlandBrightness * (0.32 + 0.48 * uBackLayerGlow) * 0.52 * (1.0 + 0.4 * uPulse);

          float innerMask = smoothstep(0.82, 0.15, radial) * smoothstep(2.0, 12.0, pos.y);
          rampCol += vec3(0.22, 0.09, 0.025) * innerMask * (0.45 + 0.45 * breathCrest);

          for (int i = 0; i < ${Ai}; i++) {
            if (i >= uActiveLights) break;
            vec3 toL = uDynLightPos[i] - pos;
            float dist2 = dot(toL, toL);
            float atten = 1.0 / (1.0 + dist2 * (i == 0 ? 0.0045 : 0.00040));
            float dNdl = max(0.0, dot(N, toL * inversesqrt(max(dist2, 0.001))) * 0.7 + 0.3);
            rampCol += uDynLightCol[i] * dNdl * atten * 0.24;
          }

          rampCol += vec3(1.2, 0.84, 0.36) * shockFlash;

          float heroGrain = pow(seed, 3.2);
          float litVolumeScale = 0.78 + pow(clamp(litExp, 0.0, 1.25), 1.35) * (0.85 + heroGrain * 1.35) * uLitVolumeBoost;

          float rawSize = microSize * litVolumeScale * gGrain * uPixelRatio * (200.0 / max(viewDist, 0.65));
          float minRaster = 1.25;
          float subEnergy = (rawSize < minRaster) ? pow(max(rawSize / minRaster, 0.0), 1.30) : 1.0;
          float energy = subEnergy * uPerfEnergyComp * 1.12 * smoothstep(0.35, 1.5, viewDist) * gVis * (1.0 + 0.06 * uPulse * (0.35 + 0.65 * crest));

          if (uGenesis < 0.999) {
            rampCol = mix(vec3(0.56, 0.67, 0.92), rampCol, smoothstep(0.45, 1.0, genProgress)) + vec3(1.25, 0.98, 0.56) * gFlash;
          }
          vFinalColor = rampCol * energy;
          vHalationMix = smoothstep(0.35, 0.95, lit) * 0.46 * uHalationStrength * gArrive;

          gl_PointSize = clamp(max(rawSize, minRaster), 1.25, 10.5);
          gl_Position = projectionMatrix * mvPos;
        }
      `,fragmentShader:`
        varying vec3 vFinalColor;
        varying float vHalationMix;
        void main() {
          vec2 uv = gl_PointCoord * 2.0 - 1.0;
          float r2 = dot(uv, uv);
          if (r2 > 1.0) discard;
          float edge = 1.0 - r2;
          float core = exp(-r2 * 4.2);
          if (vHalationMix > 0.001) {
            core += exp(-r2 * 1.65) * vHalationMix;
          }
          float profile = core * smoothstep(0.0, 0.22, edge);
          gl_FragColor = vec4(vFinalColor * clamp(profile, 0.0, 1.35), 1.0);
        }
      `});b.push(Ie),C.push(ee);let He=new kr(Ie,ee);He.frustumCulled=!1,He.renderOrder=-1,xe.add(He)}Xt();let vt=null,Mt=null;function N(){let Ie=pc(),se=new $h(Ie,12),le=new $t;le.setAttribute("position",new is(se,3,0)),le.setAttribute("aRingCoord",new is(se,4,0)),le.setAttribute("aShapeMeta",new is(se,4,4)),le.setAttribute("aSeedColor",new is(se,4,8)),le.boundingSphere=new yi(new P(0,4,0),340),vt=le;let Me=new ti({transparent:!0,depthTest:!0,depthWrite:!1,blending:2,uniforms:{...Q},vertexShader:`
        attribute vec4 aRingCoord;
        attribute vec4 aShapeMeta;
        attribute vec4 aSeedColor;

        uniform float uTime;
        uniform float uBreathClock;
        uniform float uGenesis;
        uniform float uPixelRatio;
        uniform float uPerfEnergyComp;
        uniform vec3 uPointerPos;
        uniform float uHoldCharge;
        uniform float uShockTime;
        uniform vec4 uGenesisFx;
        uniform vec4 uAudio;
        uniform vec4 uStarBreathAndRingA;
        uniform vec4 uStarRingParamsB;
        uniform vec4 uStarRingParamsC;
        uniform vec4 uStarRingParamsD;

        varying vec3 vCol;
        varying float vCore;

        ${bn}

        float safeSmoothRing(float edge0, float edge1, float x) {
          float t = clamp((x - edge0) / (edge1 - edge0), 0.0, 1.0);
          return t * t * (3.0 - 2.0 * t);
        }

        void main() {
          float uRingBright = uStarBreathAndRingA.z;
          if (uRingBright <= 0.004) {
            gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
            gl_PointSize = 0.0;
            vCol = vec3(0.0);
            vCore = 0.0;
            return;
          }

          float uCrownBurst = uGenesisFx.x;
          float uBass       = uAudio.x;
          float uPulse      = uAudio.y;

          float nBands       = max(2.0, floor(uStarBreathAndRingA.w + 0.5));
          float rInner       = uStarRingParamsB.x;
          float rOuter       = max(rInner + 24.0, uStarRingParamsB.y);
          float ringGap      = clamp(uStarRingParamsB.z, 0.10, 0.82);
          float clusterAmt   = clamp(uStarRingParamsB.w, 0.0, 1.50);
          float ringSpeed    = uStarRingParamsC.x;
          float ringHeight   = uStarRingParamsC.y;
          float ringThick    = uStarRingParamsC.z;
          float grainScale   = uStarRingParamsC.w;
          float colorMix     = clamp(uStarRingParamsD.x, 0.0, 1.0);
          float entranceGlow = uStarRingParamsD.y;

          float bandU        = aRingCoord.x;
          float islandAz     = aRingCoord.y;
          float localAzArc   = aRingCoord.z;
          float localRadFrac = aRingCoord.w;
          float localY       = aShapeMeta.x;
          float microSize    = aShapeMeta.y;
          float role         = aShapeMeta.z;
          float islandCore   = aShapeMeta.w;
          float seed         = aSeedColor.x;
          float islandHash   = aSeedColor.y;
          float islandBias   = aSeedColor.z;
          float tempBias     = aSeedColor.w;

          float scaledB = clamp(bandU, 0.0, 0.9999) * nBands;
          float bIdx    = floor(scaledB);
          float inBand  = fract(scaledB) - 0.5;
          float bFrac   = (bIdx + 0.5) / nBands;

          float gProg   = 1.0;
          float gOut    = 0.0;
          float gFade   = 1.0;
          float gScale  = 1.0;
          float gRipple = 0.0;
          if (uGenesis < 0.999) {
            float gDelay = 0.44 + bFrac * 0.34 + islandHash * 0.05 + seed * 0.03;
            gProg = clamp((uGenesis - gDelay) / 0.22, 0.0, 1.0);
            if (gProg <= 0.002) {
              gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
              gl_PointSize = 0.0;
              vCol = vec3(0.0);
              vCore = 0.0;
              return;
            }
            gOut    = pow(1.0 - gProg, 2.75);
            gFade   = safeSmoothRing(0.0, 0.30, gProg);
            gScale  = mix(0.35, 1.0, safeSmoothRing(0.0, 0.55, gProg));
            gRipple = 4.6 * pow(gProg, 2.3) * pow(1.0 - gProg, 1.85) * entranceGlow;
          }

          float totalSpan = rOuter - rInner;
          float pitch     = totalSpan / nBands;
          float bandWidth = pitch * (1.0 - ringGap);
          float centerR   = rInner + totalSpan * pow(bFrac, 1.06);

          float clustTight     = clamp(clusterAmt, 0.0, 1.45);
          float islandSpreadAz = role > 0.5 ? mix(3.6, 0.82, clamp(clustTight, 0.0, 1.15)) : 1.4;
          float islandSpreadR  = role > 0.5 ? mix(0.48, 0.34, clamp(clustTight, 0.0, 1.0)) : 0.55;
          float radStagger     = role > 0.5 ? islandBias * bandWidth * mix(0.15, 0.52, clamp(clustTight, 0.0, 1.0)) : inBand * bandWidth * 0.82;
          float targetR        = max(14.0, centerR + radStagger + localRadFrac * bandWidth * islandSpreadR);
          float azOffset       = (localAzArc * islandSpreadAz) / max(targetR, 18.0);

          float omega     = -ringSpeed * 0.068 / pow(0.42 + bFrac, 0.62);
          float baseTheta = islandAz + azOffset + uTime * omega;

          float theta = baseTheta + gOut * (1.28 + (1.0 - bFrac) * 0.78);
          float rad   = mix(max(16.0, targetR * 0.54), targetR, 1.0 - gOut);

          float breath      = organicBreath(uBreathClock * 0.90, bIdx * 1.65 + islandAz * 2.0);
          float islandFloat = (sin(islandAz * 3.0 + bIdx * 2.3 - uTime * 0.28 + islandHash * 6.28) * 0.58 + breath * 0.52) * ringThick;
          float terraceY    = bFrac * 3.2 * ringThick;
          float yBase       = ringHeight + terraceY + (localY * mix(0.45, 1.0, clamp(clustTight, 0.0, 1.0))) * ringThick + islandFloat;
          float yEntr       = gOut * gOut * (4.8 + (1.0 - bFrac) * 7.8);
          float yRhy        = (uBass * 0.48 + uPulse * 0.32) * (1.0 - bFrac * 0.45);
          vec3 pos          = vec3(cos(theta) * rad, max(0.52, yBase + yEntr + yRhy), sin(theta) * rad);

          if (uStarRingParamsD.z > 0.5) {
            vec3 toPtr = pos - uPointerPos;
            float dPtr2 = dot(toPtr, toPtr);
            if (dPtr2 < 484.0) {
              float dPtr = sqrt(dPtr2);
              float wPtr = pow(max(0.0, 1.0 - dPtr / 22.0), 2.0);
              pos += vec3(toPtr.z, 0.0, -toPtr.x) * 0.09 * wPtr * (1.4 + uHoldCharge * 3.2);
            }
          }

          vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
          float viewDist = -mvPos.z;
          if (viewDist < 0.45) {
            gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
            gl_PointSize = 0.0;
            vCol = vec3(0.0);
            vCore = 0.0;
            return;
          }

          float shockAge = uTime - uShockTime;
          float shockWave = 0.0;
          if (shockAge > 0.0 && shockAge < 4.8) {
            shockWave = exp(-abs(rad - shockAge * 40.0) * 0.13) * (1.0 - shockAge / 4.8) * 1.45;
          }

          float beatWave = 1.0 + (0.24 * uBass + 0.32 * uPulse) * (0.55 + 0.45 * sin(bFrac * 8.5 - uTime * 3.4));
          float twinkle  = 0.72 + 0.28 * sin(uTime * (1.4 + seed * 2.8) + seed * 62.8);

          vec3 warmCore  = mix(vec3(1.28, 1.02, 0.64), vec3(1.88, 1.62, 1.14), islandCore);
          vec3 coolEnd   = mix(vec3(0.52, 0.74, 1.28), vec3(0.92, 0.62, 1.36), tempBias * 0.72 + bFrac * 0.28);
          vec3 baseTint  = mix(warmCore, coolEnd, clamp(colorMix * (1.14 - 0.50 * islandCore) + (1.0 - role) * 0.32, 0.0, 1.0));
          vec3 flashTint = vec3(1.72, 1.48, 1.04) * (gRipple + shockWave + uCrownBurst * 0.90 * (1.0 - bFrac * 0.5));

          float roleGain  = role > 0.5 ? (0.82 + 0.72 * islandCore) : mix(0.26, 0.04, clamp(clustTight, 0.0, 1.0));
          float distAtten = safeSmoothRing(330.0, 85.0, rad) * 0.28 + 0.72;

          float rawSize = microSize * grainScale * gScale * uPixelRatio * (430.0 / max(viewDist, 0.8));
          float minR = 1.28;
          float subE = (rawSize < minR) ? max(0.46, pow(max(rawSize / minR, 0.0), 0.68)) : 1.0;

          vCol = (baseTint * beatWave * twinkle + flashTint) * (1.375 * uRingBright * roleGain * distAtten * gFade * subE * uPerfEnergyComp * safeSmoothRing(0.45, 2.0, viewDist));
          vCore = islandCore;
          gl_PointSize = clamp(max(rawSize, minR), 1.28, 11.5);
          gl_Position = projectionMatrix * mvPos;
        }
      `,fragmentShader:`
        varying vec3 vCol;
        varying float vCore;
        void main() {
          vec2 uv = gl_PointCoord * 2.0 - 1.0;
          float r2 = dot(uv, uv);
          float mask = max(0.0, 1.0 - r2);
          float profile = (exp(-r2 * 5.2) * 0.86 + exp(-r2 * 1.8) * (0.20 + 0.22 * vCore)) * smoothstep(0.0, 0.24, mask);
          gl_FragColor = vec4(vCol * profile, profile);
        }
      `});b.push(le),C.push(Me);let Te=new kr(le,Me);Te.frustumCulled=!1,Mt=Te,xe.add(Te)}N();let T=null;function y(){let Ie=25280,se=new $t,le=new Float32Array(Ie*3),Me=new Float32Array(Ie*3),Te=new Float32Array(Ie*3),F=new Float32Array(Ie*4),ee=[{shell:[1.55,.24,.34],core:[2.1,1.25,.85]},{shell:[.32,1.05,2.05],core:[1.65,2.15,2.55]},{shell:[1.65,1.15,.36],core:[2.35,1.95,1.15]},{shell:[.22,1.45,.78],core:[1.85,1.65,.65]},{shell:[1.18,.45,1.95],core:[2.15,1.45,1.95]}],He=0;for(let we=0;we<sv;we++){let rt=(we*.61803398875+.08)%.88+.04,Ae=Math.floor(rt*17),Je=(Ae+.76)/17,Ne=we*2.3999632+Math.sin(Ae*1.7)*.4,at=wn(Je,Ne,Ae),St=.74+we%5*.052,it=St*at,S=Ne+St**1.4*.34,D=St**1.65*(5.6*(1-Je*.68))-St**4.2*1.1,V=(1.35+we%3*.32)*(1.08-Je*.42),G=Math.cos(S)*it,k=Math.sin(S)*it,oe=3.5+Je*92.8-D-V*1.05,ce=ee[we%ee.length];for(let re=0;re<nv;re++){let q=He*3,he=He*4,ve=0,Se=0,ie=0,qe=1,Le=1,Ye=1,ze=.14,st=0;if(re<156){let Ee=1-re/156*2,Ue=Math.sqrt(Math.max(0,1-Ee*Ee)),dt=re*2.3999632+Ee*2.2,et=.94+Math.random()*.12;ve=Math.cos(dt)*Ue*V*et,Se=Ee*V*et,ie=Math.sin(dt)*Ue*V*et;let xt=.75+.48*(.5+.5*Math.sin(dt*3+Ee*5))**2;qe=ce.shell[0]*xt,Le=ce.shell[1]*xt,Ye=ce.shell[2]*xt,ze=.12+Math.random()**3*.16,st=0}else if(re<198){let Ee=Math.random()*Math.PI*2,Ue=Math.acos(2*Math.random()-1),dt=Math.random()**.8*V*.52;ve=Math.sin(Ue)*Math.cos(Ee)*dt,Se=Math.cos(Ue)*dt,ie=Math.sin(Ue)*Math.sin(Ee)*dt,qe=ce.core[0],Le=ce.core[1],Ye=ce.core[2],ze=.14+Math.random()*.15,st=1}else{if(re>=211){let Ee=(re-211)/9;ve=(Math.random()-.5)*.06,Se=V*(1.02+Ee*.65),ie=(Math.random()-.5)*.06,ze=.09}else{let Ee=re/13*Math.PI*2,Ue=V*.24;ve=Math.cos(Ee)*Ue,Se=V*.98+Math.random()*.12,ie=Math.sin(Ee)*Ue,ze=.12}qe=1.65,Le=1.22,Ye=.52,st=2}le[q]=G,le[q+1]=oe,le[q+2]=k,Me[q]=ve,Me[q+1]=Se,Me[q+2]=ie,Te[q]=qe,Te[q+1]=Le,Te[q+2]=Ye,F[he]=we,F[he+1]=ze,F[he+2]=Math.random(),F[he+3]=st,He++}}for(let we=0;we<yc;we++){let rt=He*3,Ae=He*4,Je=we%3!=2&&Math.floor(we*.66)<4200,Ne=0,at=0,St=!1;if(Je){let he=Math.floor(we/14)%420,ve=we%7;Ne=(he*.61803398875+.02)%1,St=ve>=3,at=St?.24+Math.random()*.42:Math.random()*.13}else Ne=we*.61803398875%1;let it=.025+Ne**.94*.92,S=Ne*Math.PI*2*13.5,D=wn(it,S,Math.floor(it*17))*.96,V=Math.abs(Math.sin(S*4)),G=V**1.6*(2.35*(1-it*.62)),k=D+(1-V)*.45,oe=.92**1.65*(5.6*(1-it*.68))-.85,ce=Math.cos(S)*k,re=Math.sin(S)*k,q=3.6+it*92.8-oe-G;if(Je){let he=Math.random()*Math.PI*2,ve=Math.acos(2*Math.random()-1);ce+=Math.sin(ve)*Math.cos(he)*at,q+=Math.cos(ve)*at-.12,re+=Math.sin(ve)*Math.sin(he)*at;let Se=we%5==0?[1.9,1.66,1.2]:[2.2,1.42,.54],ie=St?.46:1.22;Te[rt]=Se[0]*ie,Te[rt+1]=Se[1]*ie,Te[rt+2]=Se[2]*ie,F[Ae]=-1,F[Ae+1]=St?.34:.16,F[Ae+2]=Ne,F[Ae+3]=St?4:3}else ce+=(Math.random()-.5)*.24,q+=(Math.random()-.5)*.24,re+=(Math.random()-.5)*.24,Te[rt]=1.12,Te[rt+1]=.76,Te[rt+2]=.3,F[Ae]=-1,F[Ae+1]=.11+Math.random()*.08,F[Ae+2]=Ne,F[Ae+3]=5;le[rt]=ce,le[rt+1]=Math.max(.4,q),le[rt+2]=re,Me[rt]=0,Me[rt+1]=0,Me[rt+2]=0,He++}se.setAttribute("position",new ei(le,3)),se.setAttribute("aOffset",new ei(Me,3)),se.setAttribute("aColor",new ei(Te,3)),se.setAttribute("aMeta",new ei(F,4)),se.boundingSphere=new yi(new P(0,52,0),190),T=se;let ut=new ti({transparent:!0,depthTest:!0,depthWrite:!1,blending:2,uniforms:{...Q},vertexShader:`
        attribute vec3 aOffset;
        attribute vec3 aColor;
        attribute vec4 aMeta;

        uniform float uTime;
        uniform float uBreathClock;
        uniform float uGenesis;
        uniform vec3 uKeyDir;
        uniform vec3 uBackKeyDir;
        uniform float uLightIntensity;
        uniform float uBackLightIntensity;
        uniform float uBreathAmp;
        uniform float uBaubleCount;
        uniform float uBaubleRadius;
        uniform float uBaubleGrainSize;
        uniform float uBaubleBrightness;
        uniform float uBaubleSpin;
        uniform float uGarlandBrightness;
        uniform float uGarlandTwinkle;
        uniform float uPerfEnergyComp;
        uniform vec3 uPointerPos;
        uniform float uHoldCharge;
        uniform float uPixelRatio;
        uniform float uShockTime;
        uniform vec3 uShockOrigin;
        uniform vec4 uAudio;
        uniform vec4 uGenesisFx;
        uniform vec4 uStarRingParamsD;

        varying vec3 vCol;
        varying float vSoft;

        ${bn}

        float relayLevel(float phase, float slot, float groups) {
          float x = fract((phase - slot) / groups);
          float d = min(x, 1.0 - x) * groups;
          return smoothstep(1.0, 0.25, d);
        }

        void main() {
          float uRelayPhase = uAudio.z;
          float uRelayBaubles = uAudio.w;
          float uRelayGarland = uGenesisFx.z;
          float uRelayGroups = uGenesisFx.w;
          float globeIdx = aMeta.x;
          float bSize    = aMeta.y;
          float seed     = aMeta.z;
          float pRole    = aMeta.w;

          if (globeIdx >= 0.0 && globeIdx >= uBaubleCount) {
            gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
            gl_PointSize = 0.0;
            return;
          }

          vec3 anchor = position;
          float hNorm = clamp(anchor.y / 96.0, 0.0, 1.0);
          float genProgress = 1.0;
          if (uGenesis < 0.999) {
            bool gIsGlobe = globeIdx >= 0.0;
            float gDelay = 0.17 + (1.0 - hNorm) * 0.40 + (gIsGlobe ? 0.05 + fract(globeIdx * 0.618) * 0.05 : fract(seed * 7.31) * 0.035);
            genProgress = clamp((uGenesis - gDelay) / (gIsGlobe ? 0.10 : 0.07), 0.0, 1.0);
            if (genProgress <= 0.01) {
              gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
              gl_PointSize = 0.0;
              return;
            }
          }

          float azPhase = atan(anchor.z, anchor.x);
          float spatialPhase = hNorm * 3.0 + 0.95 + sin(azPhase * 2.0) * 0.5;
          float breath = organicBreath(uBreathClock, spatialPhase);
          float rootAnchor = smoothstep(0.0, 0.10, hNorm);
          anchor.y += breath * 2.75 * rootAnchor * uBreathAmp;
          anchor.xz *= 1.0 + breath * 0.048 * rootAnchor * uBreathAmp;
          anchor += fastFluidWave(anchor, uTime) * 0.34 * rootAnchor;

          vec3 dShockVec = anchor - uShockOrigin;
          float dShock = sqrt(max(dot(dShockVec, dShockVec), 0.001));
          float shockAge = uTime - uShockTime;
          float shockFlash = 0.0;
          if (shockAge > 0.0 && shockAge < 3.8) { shockFlash = exp(-abs(dShock - shockAge * 42.0) * 0.22) * (1.0 - shockAge / 3.8); }

          vec3 pos = anchor;
          float bright = 1.0;
          float grainScale = 1.0;
          vSoft = 0.0;

          if (globeIdx >= 0.0) {
            vec3 local = aOffset * uBaubleRadius;
            if (pRole < 1.8 && uBaubleSpin > 0.001) {
              float spin = uTime * 0.75 * uBaubleSpin + globeIdx * 1.3;
              float cs = cos(spin), sn = sin(spin);
              local.xz = mat2(cs, -sn, sn, cs) * local.xz;
            }
            float lvB = relayLevel(uRelayPhase, mod(globeIdx, uRelayGroups), uRelayGroups);
            local *= 1.0 + 0.10 * uRelayBaubles * lvB;
            float gq = (genProgress - 0.55) / 0.18;
            pos += local * (smoothstep(0.0, 0.55, genProgress) * (1.0 + 0.38 * exp(-gq * gq)));
            grainScale = uBaubleGrainSize;

            vec3 localN = local * inversesqrt(max(dot(local, local), 0.0001));
            float frontL = max(0.0, dot(localN, uKeyDir)) * clamp(uLightIntensity, 0.2, 1.6);
            float backL  = max(0.0, dot(localN, uBackKeyDir)) * clamp(uBackLightIntensity, 0.0, 1.6);
            float globeLight = 0.46 + 0.68 * max(frontL, backL);
            float shimmer = 0.78 + 0.30 * sin(uTime * 3.6 + seed * 25.0);
            bright = uBaubleBrightness * globeLight * shimmer * (1.0 + 1.5 * shockFlash) * mix(1.0 - 0.72 * uRelayBaubles, 1.0 + 0.45 * uRelayBaubles, lvB);
            vSoft = (pRole > 0.5 && pRole < 1.5) ? 0.55 : 0.15;
          } else {
            float tw = 0.62 + 0.38 * sin(uTime * 3.2 * uGarlandTwinkle + seed * 37.7);
            float runWave = 0.78 + 0.28 * sin(seed * 31.4 - uTime * 1.8 * uGarlandTwinkle);
            float lvG = relayLevel(uRelayPhase + 0.5, floor(fract(seed * 13.7) * uRelayGroups), uRelayGroups);
            bright = uGarlandBrightness * mix(tw * runWave, 1.0, uRelayGarland) * uPerfEnergyComp * (1.0 + 1.5 * shockFlash);
            bright *= mix(1.0 - 0.72 * uRelayGarland, 1.0 + 0.45 * uRelayGarland, lvG);
            vSoft = pRole > 3.5 && pRole < 4.5 ? 0.80 : 0.20;
          }

          if (uStarRingParamsD.z > 0.5) {
            vec3 toPtr = pos - uPointerPos;
            float dPtr2 = dot(toPtr, toPtr);
            if (dPtr2 < 400.0) {
              float w = pow(1.0 - sqrt(dPtr2) / 20.0, 2.0);
              pos += vec3(toPtr.z, 0.0, -toPtr.x) * 0.08 * w * (1.5 + uHoldCharge * 3.0);
            }
          }

          vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
          float viewDist = -mvPos.z;
          if (viewDist < 0.35) {
            gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
            gl_PointSize = 0.0;
            return;
          }

          float rawSize = bSize * grainScale * uPixelRatio * (200.0 / max(viewDist, 0.6));
          float minR = 1.25;
          float subE = (rawSize < minR) ? pow(max(rawSize / minR, 0.0), 1.2) : 1.0;

          vCol = aColor * bright * subE * smoothstep(0.35, 1.6, viewDist) * genProgress * (1.0 + 6.4 * genProgress * (1.0 - genProgress));
          gl_PointSize = clamp(max(rawSize, minR), 1.25, 12.5);
          gl_Position = projectionMatrix * mvPos;
        }
      `,fragmentShader:`
        varying vec3 vCol;
        varying float vSoft;
        void main() {
          vec2 uv = gl_PointCoord * 2.0 - 1.0;
          float r2 = dot(uv, uv);
          float mask = max(0.0, 1.0 - r2);
          float glow = mix(exp(-r2 * 5.0), mask * mask, vSoft) * smoothstep(0.0, 0.25, mask);
          gl_FragColor = vec4(vCol * glow, 1.0);
        }
      `});b.push(se),C.push(ut);let ke=new kr(se,ut);ke.frustumCulled=!1,xe.add(ke)}y();let R=null;function j(){let Ie=new $t,se=new Float32Array(Ma*3),le=new Float32Array(Ma*3),Me=new Float32Array(Ma*4),Te=new Float32Array(Ma*4),F={x:0,y:0,z:0};for(let ut=0;ut<Ma;ut++){let ke=ut*3,we=ut*4,rt=ut*.61803398875%1,Ae=0,Je=0,Ne=0,at=1,St=1,it=1,S=0,D=.15,V=Math.random(),G=0,k=0,oe=0,ce=0,re=1;if(rt<.12){S=4;let q=Math.floor(Math.random()**.86*17),he=Math.random()*Math.PI*2,ve=.022*Math.sin(he*2+q*1.3)+.015*Math.cos(he*3-q*1.9),Se=Nt.clamp((q+.8-Math.random()**2.8*.35)/17+ve,.02,.99),ie=wn(Se,he,q),qe=.44+Math.random()**.65*.56,Le=qe*ie,Ye=he+qe**1.4*.34,ze=qe**1.65*(5.6*(1-Se*.68))-qe**4.2*1.1;Ae=Math.cos(Ye)*Le,Ne=Math.sin(Ye)*Le,Je=3.6+Se*92.8-ze,at=1.25,St=.88,it=.4,D=.6+Math.random()**2.4*1.35,G=qe,k=Math.cos(Ye),oe=Math.sin(Ye)}else if(rt<.74){S=0;let q=Math.random(),he=q<.5?0:q<.84?1:2,ve=Qo[he],Se=Math.random(),ie=.22+1.35*(.5+.5*Math.sin(Se*Math.PI*4+he*2.1))**2,qe=Math.random()**2.6*(Math.random()<.5?-1:1)*ie,Le=Math.random()**2.8*1.85*ie;dc(F,he,Se,qe,Le),Ae=F.x,Je=F.y,Ne=F.z;let Ye=Math.sin(Se*Math.PI)*(.62+.82*Math.exp(-Math.abs(qe)*2.2-Le*.8));at=ve.col[0]*Ye,St=ve.col[1]*Ye,it=ve.col[2]*Ye,D=.13+Math.random()**3.6*.46,G=Se,ce=he,re=ve.breath}else if(rt<.92){S=1;let q=Math.random()**2,he=ut%9,ve=he/9*Math.PI*2+Math.sin(q*4.5+he)*.35;if(Math.random()<.68){let qe=(ut%2==0?11.5:-5.5)*q,Le=(1-q)**.65*(.25+1.6*q**.85);Ae=Math.cos(ve+q*1.8)*Le+(Math.random()-.5)*.28,Ne=Math.sin(ve+q*1.8)*Le+(Math.random()-.5)*.28,Je=os+qe}else{let qe=(1.6+Math.random()**1.3*6.8)*(.88+.22*Math.sin(ve*2));Ae=Math.cos(ve)*qe,Ne=Math.sin(ve)*qe,Je=os+Ae*.34-Ne*.17+(Math.random()-.5)*.45}let Se=(1-q)**1.35,ie=.45+Se*2.55;at=1.12*ie,St=.88*ie,it=.5*ie,D=.12+Se*.38,G=q,ce=he,re=1.8}else if(Math.random()<.48){S=2;let q=Math.random()*Math.PI*2,he=8+Math.random()**.9*46;Ae=Math.cos(q)*he,Ne=Math.sin(q)*he,Je=Math.random()*34,at=1.5,St=.85,it=.3,D=.13+Math.random()**3*.3,G=he/54,re=3.2}else S=3,Ae=(Math.random()-.5)*180,Je=Math.random()*140,Ne=(Math.random()-.5)*180,at=.58,St=.48,it=.32,D=.11+Math.random()**3*.22,G=Math.random(),re=2;se[ke]=Ae,se[ke+1]=Je,se[ke+2]=Ne,le[ke]=at,le[ke+1]=St,le[ke+2]=it,Me[we]=S,Me[we+1]=D,Me[we+2]=V,Me[we+3]=G,Te[we]=k,Te[we+1]=oe,Te[we+2]=ce,Te[we+3]=re}Ie.setAttribute("position",new ei(se,3)),Ie.setAttribute("aColor",new ei(le,3)),Ie.setAttribute("aMeta",new ei(Me,4)),Ie.setAttribute("aExtra",new ei(Te,4)),Ie.boundingSphere=new yi(new P(0,60,0),260),R=Ie;let ee=new ti({transparent:!0,depthTest:!0,depthWrite:!1,blending:2,uniforms:{...Q},vertexShader:`
        attribute vec3 aColor;
        attribute vec4 aMeta;
        attribute vec4 aExtra;

        uniform float uTime;
        uniform float uBreathClock;
        uniform float uGenesis;
        uniform vec3 uKeyDir;
        uniform vec3 uBackKeyDir;
        uniform float uLightIntensity;
        uniform float uLightRange;
        uniform float uBackLightIntensity;
        uniform float uBackLightRange;
        uniform float uChiaroscuro;
        uniform float uHalationStrength;
        uniform float uPerfEnergyComp;
        uniform float uRibbonBrightness;
        uniform float uRibbonSpeed;
        uniform float uBreathAmp;
        uniform float uCrownBrightness;
        uniform float uPixelRatio;
        uniform vec4 uGenesisFx;
        uniform vec4 uAudio;

        varying vec3 vColor;
        varying float vIsHalation;

        ${bn}

        void main() {
          float uCrownBurst = uGenesisFx.x;
          float uBass = uAudio.x;
          float uPulse = uAudio.y;
          float pType       = aMeta.x;
          float microSize   = aMeta.y;
          float phase       = aMeta.z;
          float param       = aMeta.w;
          float streamId    = aExtra.z;
          float breathScale = aExtra.w;

          vec3 pos = position;
          float alpha = 1.0;
          vIsHalation = 0.0;

          if (pType > 3.5) {
            if (uHalationStrength <= 0.002) {
              gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
              gl_PointSize = 0.0;
              return;
            }
            vIsHalation = 1.0;
            float hNorm = clamp(pos.y / 96.0, 0.0, 1.0);
            float genProgress = clamp((uGenesis - (0.15 + (1.0 - hNorm) * 0.40)) / 0.20, 0.0, 1.0);
            float azPhase = atan(pos.z, pos.x);
            float breath = organicBreath(uBreathClock, hNorm * 3.0 + param * 1.2 + sin(azPhase * 2.0) * 0.5);
            float rootAnchor = smoothstep(0.0, 0.10, hNorm);
            pos.y += breath * (0.95 + param * 2.15) * rootAnchor * uBreathAmp;
            pos.xz *= 1.0 + breath * (0.018 + param * 0.036) * rootAnchor * uBreathAmp;

            float envR = max(2.5, 38.0 * pow(max(0.03, 1.0 - hNorm * 0.96), 0.87));
            vec3 surfN = normalize(vec3(aExtra.x * 0.7, 0.65, aExtra.y * 0.7));

            vec2 kH1 = normalize(uKeyDir.xz + vec2(0.0001));
            float al1 = dot(pos.xz, kH1);
            float ac1 = dot(pos.xz, vec2(-kH1.y, kH1.x));
            float hc1 = sqrt(max(0.0, envR * envR - min(ac1 * ac1, envR * envR)));
            float vis1 = exp(-clamp((hc1 - al1) / max(1.85 * envR * uLightRange, 1.0), 0.0, 1.0) * uChiaroscuro * 3.8);
            float sun1 = pow(clamp(vis1 * max(0.0, dot(surfN, uKeyDir)) * uLightIntensity, 0.0, 1.1), 2.0);

            vec2 kH2 = normalize(uBackKeyDir.xz + vec2(-0.0001));
            float al2 = dot(pos.xz, kH2);
            float ac2 = dot(pos.xz, vec2(-kH2.y, kH2.x));
            float hc2 = sqrt(max(0.0, envR * envR - min(ac2 * ac2, envR * envR)));
            float vis2 = exp(-clamp((hc2 - al2) / max(1.85 * envR * uBackLightRange, 1.0), 0.0, 1.0) * uChiaroscuro * 3.8);
            float sun2 = pow(clamp(vis2 * max(0.0, dot(surfN, uBackKeyDir)) * uBackLightIntensity, 0.0, 1.1), 2.0);

            alpha = max(sun1, sun2) * 0.34 * uHalationStrength * smoothstep(0.2, 0.85, genProgress);
            if (alpha < 0.003) {
              gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
              gl_PointSize = 0.0;
              return;
            }
          } else if (pType < 0.5) {
            float orbitSpeed = (0.095 + streamId * 0.022) * uRibbonSpeed;
            float orbitAng = -uTime * orbitSpeed;
            float cs = cos(orbitAng), sn = sin(orbitAng);
            pos.xz = mat2(cs, -sn, sn, cs) * pos.xz;

            float hNorm = clamp(pos.y / 100.0, 0.0, 1.0);
            float breathWave = organicBreath(uBreathClock * 1.05, param * 7.5 + streamId * 2.1);
            pos.y = max(0.5, pos.y + breathWave * breathScale * uBreathAmp);
            pos.xz *= 1.0 + 0.045 * breathWave * uBreathAmp;

            float tide = 0.55 + 0.45 * sin(param * 12.56 + uTime * 1.65 * uRibbonSpeed + streamId * 2.0);
            float gR = uGenesis - (0.12 + (1.0 - hNorm) * 0.40);
            float gHead = (gR - 0.035) / 0.03;
            alpha = tide * 0.88 * uRibbonBrightness * uPerfEnergyComp * smoothstep(0.0, 0.10, gR) * (1.0 + 2.4 * exp(-gHead * gHead));
            alpha *= 1.0 + 0.15 * uBass;
          } else if (pType < 1.5) {
            vec3 rel = pos - vec3(0.0, ${os.toFixed(1)}, 0.0);
            float rot = -uTime * 0.18;
            float cs = cos(rot), sn = sin(rot);
            rel.xz = mat2(cs, -sn, sn, cs) * rel.xz;
            rel.y += organicBreath(uBreathClock, param * 2.0) * 1.1 * uBreathAmp;
            pos = vec3(0.0, ${os.toFixed(1)}, 0.0) + rel;
            alpha = (smoothstep(0.04, 0.14, uGenesis) * 0.35 + smoothstep(0.78, 0.84, uGenesis) * 0.65) * (1.0 + 2.2 * uCrownBurst) * (0.68 + 0.32 * sin(uTime * 3.0 + phase * 12.0)) * 0.82 * uCrownBrightness * uPerfEnergyComp;
            alpha *= 1.0 + 0.18 * uPulse;
          } else if (pType < 2.5) {
            float cycle = fract(phase + uTime * 0.015);
            pos.y = 0.5 + cycle * 36.0 + organicBreath(uBreathClock, param * 3.5) * 1.8 * uBreathAmp;
            pos.x += sin(uTime * 0.35 + phase * 18.0) * 1.2;
            pos.z += cos(uTime * 0.31 + phase * 14.0) * 1.2;
            alpha = smoothstep(0.0, 0.12, cycle) * smoothstep(1.0, 0.65, cycle) * smoothstep(0.60, 0.92, uGenesis) * 0.76;
          } else {
            pos.y = mod(pos.y - uTime * 1.2 + organicBreath(uBreathClock * 0.8, param * 6.28) * 1.5, 140.0);
            vec3 rel = pos - vec3(0.0, 48.0, 0.0);
            float alongBeam = dot(rel, uKeyDir);
            float distAxis = length(rel - uKeyDir * alongBeam);
            float inBeam = smoothstep(36.0, 6.0, distAxis) * smoothstep(-20.0, 30.0, alongBeam);
            alpha = (0.04 + inBeam * 0.20) * smoothstep(0.0, 6.0, pos.y) * smoothstep(0.50, 0.95, uGenesis);
          }

          vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
          float viewDist = -mvPos.z;
          if (viewDist < 0.35 || alpha < 0.002) {
            gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
            gl_PointSize = 0.0;
            return;
          }

          float rawSize = microSize * uPixelRatio * ((vIsHalation > 0.5 ? 235.0 : 205.0) / max(viewDist, 0.6));
          float minR = 1.25;
          float subEnergy = (rawSize < minR) ? pow(max(rawSize / minR, 0.0), 1.15) : 1.0;

          vColor = aColor * alpha * subEnergy * smoothstep(0.35, 1.8, viewDist);
          gl_PointSize = clamp(max(rawSize, minR), 1.25, vIsHalation > 0.5 ? 18.0 : 11.0);
          gl_Position = projectionMatrix * mvPos;
        }
      `,fragmentShader:`
        varying vec3 vColor;
        varying float vIsHalation;
        void main() {
          vec2 uv = gl_PointCoord * 2.0 - 1.0;
          float r2 = dot(uv, uv);
          float mask = max(0.0, 1.0 - r2);
          float glow = vIsHalation > 0.5
            ? (mask * mask * mask)
            : ((exp(-r2 * 6.5) * 0.85 + exp(-r2 * 1.9) * 0.32) * smoothstep(0.0, 0.28, mask));
          gl_FragColor = vec4(vColor * glow, 1.0);
        }
      `});b.push(Ie),C.push(ee);let He=new kr(Ie,ee);He.frustumCulled=!1,xe.add(He)}j();let H=new zr(88,88),X=new ti({transparent:!0,depthTest:!0,depthWrite:!1,blending:2,uniforms:{uTime:Q.uTime,uGenesis:Q.uGenesis,uCrownBrightness:Q.uCrownBrightness,uGenesisFx:Q.uGenesisFx,uAudio:Q.uAudio},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv * 2.0 - 1.0;
        vec4 mvCenter = modelViewMatrix * vec4(0.0, ${os.toFixed(1)}, 0.0, 1.0);
        mvCenter.xy += position.xy;
        mvCenter.z = min(mvCenter.z + 6.8, -0.8);
        gl_Position = projectionMatrix * mvCenter;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uGenesis;
      uniform float uCrownBrightness;
      uniform vec4 uGenesisFx;
      uniform vec4 uAudio;
      varying vec2 vUv;
      void main() {
        float d = length(vUv);
        if (d >= 1.0) {
          gl_FragColor = vec4(0.0);
          return;
        }
        float edgeWindow = pow(clamp(1.0 - d, 0.0, 1.0), 2.8);
        vec2 sc = vUv * 3.1;
        float ds = length(sc);
        float core    = exp(-ds * 5.2) * 0.58 + exp(-ds * 1.85) * 0.16;
        float streakH = exp(-abs(sc.y) * 34.0) * exp(-abs(sc.x) * 2.15) * 0.48;
        float streakV = exp(-abs(sc.x) * 38.0) * exp(-abs(sc.y) * 2.45) * 0.34;
        float vis = (smoothstep(0.04, 0.14, uGenesis) * 0.30 + smoothstep(0.78, 0.84, uGenesis) * 0.70) * (1.0 + 2.0 * uGenesisFx.x) * (0.86 + 0.14 * sin(uTime * 0.88)) * uCrownBrightness;
        vis *= 1.0 + 0.14 * uAudio.y + 0.05 * uAudio.x;
        gl_FragColor = vec4(vec3(1.16, 0.91, 0.53) * (core + streakH + streakV) * edgeWindow * vis, 1.0);
      }
    `});b.push(H),C.push(X);let J=new vi(H,X);J.frustumCulled=!1,J.renderOrder=12,xe.add(J);class U{active=!1;progress=0;duration=12;nextTriggerRealTime=16+Math.random()*5;dirSign=1;slope=.12;verticalOffset=0;moonDist=342;moonCenter=Sn.clone().multiplyScalar(342);rightBasis=new P().crossVectors(new P(0,1,0),Sn).normalize();upBasis=new P().crossVectors(Sn,this.rightBasis).normalize();atlasTex=null;group=new ha;units=[];dustPos;dustPosAttr;dustMat;reinPos;reinAttr;reinMat;pTmp=new P;pAhead=new P;constructor(){this.group.visible=!1,this.group.renderOrder=4,xe.add(this.group);let se=rt=>{let Ae=new ti({transparent:!0,depthWrite:!1,depthTest:!0,side:2,uniforms:{uTex:{value:null},uCell:{value:rt},uFlipX:{value:1},uOpacity:{value:1}},vertexShader:`
            varying vec2 vUv;
            void main() {
              vUv = uv;
              gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
            }
          `,fragmentShader:`
            uniform sampler2D uTex;
            uniform float uCell;
            uniform float uFlipX;
            uniform float uOpacity;
            varying vec2 vUv;
            void main() {
              float lx = uFlipX > 0.0 ? vUv.x : (1.0 - vUv.x);
              float u = (uCell + clamp(lx, 0.01, 0.99)) / 3.0;
              vec4 texel = texture2D(uTex, vec2(u, vUv.y));
              float sil = texel.a;
              float rim = texel.r;
              if (sil < 0.02 && rim < 0.02) discard;

              vec3 darkBody = vec3(0.010, 0.015, 0.028);
              vec3 goldRim  = vec3(1.35, 1.12, 0.74) * rim * 0.92;
              float outAlpha = clamp(sil * 0.96 + rim * 0.55, 0.0, 1.0) * uOpacity;
              gl_FragColor = vec4(darkBody * sil + goldRim, outAlpha);
            }
          `});return C.push(Ae),Ae},le=new zr(7.2,4.2);b.push(le);let Me=se(0),Te=new vi(le,Me);Te.frustumCulled=!1,this.group.add(Te),this.units.push({mesh:Te,mat:Me,isSleigh:!0,lag:0,sideY:0,phase:0});let F=new zr(4.5,3.3);b.push(F);for(let rt=0;rt<6;rt++){let Ae=Math.floor(rt/2),Je=rt%2==0?1:-1,Ne=se(1),at=new vi(F,Ne);at.frustumCulled=!1,this.group.add(at),this.units.push({mesh:at,mat:Ne,isSleigh:!1,lag:5.4+Ae*4.4+(Je>0?.45:-.25),sideY:Je*.55,phase:Ae*1.35+(Je>0?0:.7)})}let ee=new $t;this.dustPos=new Float32Array(426);let He=new Float32Array(426);for(let rt=0;rt<142;rt++)He[rt*3]=rt===0?0:Math.random(),He[rt*3+1]=Math.random()*Math.PI*2,He[rt*3+2]=+(rt===0);this.dustPosAttr=new ei(this.dustPos,3),this.dustPosAttr.setUsage(pn),ee.setAttribute("position",this.dustPosAttr),ee.setAttribute("aMeta",new ei(He,3)),ee.boundingSphere=new yi(this.moonCenter.clone(),160),b.push(ee),this.dustMat=new ti({transparent:!0,depthTest:!0,depthWrite:!1,blending:2,uniforms:{uTime:Q.uTime,uPixelRatio:Q.uPixelRatio,uOpacity:{value:1}},vertexShader:`
          attribute vec3 aMeta;
          uniform float uTime;
          uniform float uPixelRatio;
          uniform float uOpacity;
          varying vec3 vCol;
          void main() {
            vec4 mv = modelViewMatrix * vec4(position, 1.0);
            float isRudolph = aMeta.z;
            float tw = 0.55 + 0.45 * sin(uTime * 7.5 + aMeta.y * 5.0);
            if (isRudolph > 0.5) {
              vCol = vec3(3.2, 0.35, 0.25) * uOpacity;
              gl_PointSize = clamp(5.2 * uPixelRatio, 2.5, 9.0);
            } else {
              float fade = (1.0 - aMeta.x) * tw * uOpacity;
              vCol = mix(vec3(1.85, 1.45, 0.72), vec3(1.15, 1.45, 1.95), aMeta.x * 0.45) * fade * 0.95;
              gl_PointSize = clamp((1.6 + (1.0 - aMeta.x) * 2.2) * uPixelRatio, 1.2, 5.5);
            }
            gl_Position = projectionMatrix * mv;
          }
        `,fragmentShader:`
          varying vec3 vCol;
          void main() {
            vec2 uv = gl_PointCoord * 2.0 - 1.0;
            float r2 = dot(uv, uv);
            float m = max(0.0, 1.0 - r2);
            gl_FragColor = vec4(vCol * m * m, 1.0);
          }
        `}),C.push(this.dustMat);let ut=new kr(ee,this.dustMat);ut.frustumCulled=!1,this.group.add(ut);let ke=new $t;this.reinPos=new Float32Array(48),this.reinAttr=new ei(this.reinPos,3),this.reinAttr.setUsage(pn),ke.setAttribute("position",this.reinAttr),ke.boundingSphere=new yi(this.moonCenter.clone(),160),b.push(ke),this.reinMat=new zo({color:16768926,transparent:!0,opacity:.45,blending:2,depthWrite:!1}),C.push(this.reinMat);let we=new iu(ke,this.reinMat);we.frustumCulled=!1,this.group.add(we)}ensureAtlas(){if(this.atlasTex)return;let se=mc(),le=new au(se);le.minFilter=wi,le.magFilter=wi,le.generateMipmaps=!1,le.needsUpdate=!0,this.atlasTex=le,O.push(le);for(let Me of this.units)Me.mat.uniforms.uTex.value=le}evalPathPoint(se,le,Me){let Te=se*this.dirSign,F=Math.sin(se*.085-le*2.6)*1.15,ee=se*se*-.0022,He=this.verticalOffset+se*this.slope+ee+F;return Me.copy(this.moonCenter).addScaledVector(this.rightBasis,Te).addScaledVector(this.upBasis,He),Me}triggerFlyby(){this.ensureAtlas(),this.active=!0,this.progress=0,this.duration=11.8+Math.random()*2.4,this.dirSign=Math.random()<.5?1:-1,this.slope=(Math.random()-.38)*.22,this.verticalOffset=(Math.random()-.5)*9,this.group.visible=!0,this.nextTriggerRealTime=u.realTime+a.santaIntervalSec*(.92+Math.random()*.16)}update(se){if(!this.active){u.genesis>=.95&&u.realTime>=this.nextTriggerRealTime&&this.triggerFlyby();return}if(this.progress+=se/this.duration,this.progress>=1){this.active=!1,this.group.visible=!1;return}let le=Math.min(1,this.progress*5.5)*Math.min(1,(1-this.progress)*5.5),Me=Nt.lerp(-58,58,this.progress);for(let F=0;F<this.units.length;F++){let ee=this.units[F],He=Me+ee.lag,ut=ee.isSleigh?Math.sin(u.realTime*4.2)*.25:Math.sin(u.realTime*8.6+ee.phase)*.48;this.evalPathPoint(He,u.realTime,this.pTmp),this.evalPathPoint(He+1.5,u.realTime,this.pAhead),this.pTmp.addScaledVector(this.upBasis,ee.sideY+ut),ee.mesh.position.copy(this.pTmp),ee.mesh.lookAt(te.position);let ke=this.pAhead.y-this.pTmp.y,we=Nt.clamp(ke*.18,-.35,.35)*this.dirSign;ee.mesh.rotateZ(we),ee.mat.uniforms.uFlipX.value=this.dirSign>0?1:-1,ee.mat.uniforms.uOpacity.value=le,ee.isSleigh||(ee.mat.uniforms.uCell.value=Math.sin(u.realTime*8.6+ee.phase)>0?1:2)}for(let F=0;F<16;F++){let ee=Me+F/15*14.8;this.evalPathPoint(ee,u.realTime,this.pTmp),this.reinPos[F*3]=this.pTmp.x,this.reinPos[F*3+1]=this.pTmp.y+.15,this.reinPos[F*3+2]=this.pTmp.z}this.reinAttr.needsUpdate=!0,this.reinMat.opacity=.42*le;let Te=this.units[this.units.length-2];this.pTmp.copy(Te.mesh.position).addScaledVector(this.rightBasis,this.dirSign*2.05).addScaledVector(this.upBasis,.65),this.dustPos[0]=this.pTmp.x,this.dustPos[1]=this.pTmp.y,this.dustPos[2]=this.pTmp.z;for(let F=1;F<142;F++){let ee=F/141,He=Me-2.2-ee*34;this.evalPathPoint(He,u.realTime,this.pTmp);let ut=Math.sin(u.realTime*3.5+F*1.7)*(.4+ee*2.4),ke=ee*ee*3.8;this.pTmp.addScaledVector(this.upBasis,ut-ke),this.dustPos[F*3]=this.pTmp.x,this.dustPos[F*3+1]=this.pTmp.y,this.dustPos[F*3+2]=this.pTmp.z}this.dustPosAttr.needsUpdate=!0,this.dustMat.uniforms.uOpacity.value=le}}let Y=new U;class _e{cursor=0;highWaterMark=0;activeUntilTime=-1;geo=new $t;aOrigin=new Float32Array(Li*3);aVel=new Float32Array(Li*3);aColor=new Float32Array(Li*3);aTiming=new Float32Array(Li*4);aStyle=new Float32Array(Li*3);attrOrigin;attrVel;attrColor;attrTiming;attrStyle;mat;points;pendingShells=[];activeFlashes=[];nextAutoVolley=1.8;beatTimes=[];beatPeriod=0;bursts=[];finaleQueue=[];rotEuler=new Tr;rotMat=new Bt;ringEuler=new Tr;ringRot=new Bt;vTmp=new P;constructor(){for(let le=0;le<Li;le++)this.aTiming[le*4]=-100,this.aTiming[le*4+1]=1;let se=(le,Me)=>{let Te=new ei(le,Me);return Te.setUsage(pn),Te};this.attrOrigin=se(this.aOrigin,3),this.attrVel=se(this.aVel,3),this.attrColor=se(this.aColor,3),this.attrTiming=se(this.aTiming,4),this.attrStyle=se(this.aStyle,3),this.geo.setAttribute("position",this.attrOrigin),this.geo.setAttribute("aVel",this.attrVel),this.geo.setAttribute("aColor",this.attrColor),this.geo.setAttribute("aTiming",this.attrTiming),this.geo.setAttribute("aStyle",this.attrStyle),this.geo.boundingSphere=new yi(new P(0,85,0),560),this.geo.setDrawRange(0,0),b.push(this.geo),this.mat=new ti({transparent:!0,depthTest:!0,depthWrite:!1,blending:2,uniforms:{uTime:Q.uTime,uPixelRatio:Q.uPixelRatio,uPyroGrainSize:Q.uPyroGrainSize,uPyroBrightness:Q.uPyroBrightness},vertexShader:`
          attribute vec3 aVel;
          attribute vec3 aColor;
          attribute vec4 aTiming;
          attribute vec3 aStyle;

          uniform float uTime;
          uniform float uPixelRatio;
          uniform float uPyroGrainSize;
          uniform float uPyroBrightness;

          varying vec3 vColor;

          void main() {
            float t0   = aTiming.x;
            float life = aTiming.y;
            float age = uTime - t0;
            if (age < 0.0 || age > life) {
              gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
              gl_PointSize = 0.0;
              return;
            }

            float drag = aTiming.z;
            float grav = aTiming.w;
            float normAge = age / life;
            float k = max(drag, 0.05);
            float E = (1.0 - exp(-k * age)) / k;
            vec3 pos = position + aVel * E + vec3(0.0, -grav * (age - E) / k, 0.0);

            pos.x += sin(age * 1.5 + aStyle.z * 6.28 + pos.y * 0.05) * age * 0.85;
            pos.z += cos(age * 1.2 + aStyle.z * 9.42 + pos.x * 0.04) * age * 0.75;
            if (pos.y < 0.35) pos.y = 0.35 + (0.35 - pos.y) * 0.25;

            vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
            float viewDist = -mvPos.z;
            if (viewDist < 0.4) {
              gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
              gl_PointSize = 0.0;
              return;
            }

            float strobe = 1.0;
            if (aStyle.y > 0.5 && normAge > 0.38) {
              strobe = step(0.38, fract(sin(floor(uTime * 24.0) * 19.7 + aStyle.z * 91.3) * 43758.5));
            }

            float fade = pow(clamp(1.0 - normAge, 0.0, 1.0), 1.25) * smoothstep(0.0, 0.03, normAge);
            vec3 hotCore = mix(vec3(4.2, 3.8, 3.0), aColor * 1.65, smoothstep(0.0, 0.15, normAge));
            vec3 col = mix(hotCore, aColor * vec3(1.55, 1.05, 0.62), smoothstep(0.55, 1.0, normAge));
            if (aStyle.y > 0.5 && normAge > 0.48) {
              col = mix(col, vec3(4.5, 4.3, 4.0), 0.75);
            }

            float rawSz = aStyle.x * uPyroGrainSize * (1.0 - normAge * 0.42) * uPixelRatio * (260.0 / max(viewDist, 0.5));
            float minR = 1.30;
            float subE = rawSz < minR ? pow(max(rawSz / minR, 0.0), 1.08) : 1.0;

            vColor = col * (fade * strobe * subE * uPyroBrightness * smoothstep(0.35, 1.8, viewDist));
            gl_PointSize = clamp(max(rawSz, minR), 1.30, 11.5);
            gl_Position = projectionMatrix * mvPos;
          }
        `,fragmentShader:`
          varying vec3 vColor;
          void main() {
            vec2 uv = gl_PointCoord * 2.0 - 1.0;
            float r2 = dot(uv, uv);
            float mask = max(0.0, 1.0 - r2);
            gl_FragColor = vec4(vColor * exp(-r2 * 4.5) * smoothstep(0.0, 0.25, mask), 1.0);
          }
        `}),C.push(this.mat),this.points=new kr(this.geo,this.mat),this.points.frustumCulled=!1,this.points.visible=!1,xe.add(this.points)}pickRandomShellType(){let se=Math.random();return se<.24?"kamuro":se<.41?"peony":se<.56?"chrysanthemum":se<.69?"horsetail":se<.8?"saturn":se<.9?"crossette":"spiral"}randomScale(){let se=Math.min(a.pyroScaleMin,a.pyroScaleMax),le=Math.max(a.pyroScaleMin,a.pyroScaleMax);return se+Math.random()**1.15*(le-se)}emitParticle(se,le,Me,Te,F,ee,He,ut,ke,we,rt,Ae,Je,Ne,at,St){u.simTime>this.activeUntilTime&&(this.cursor=0,this.highWaterMark=0);let it=this.cursor,S=it*3,D=it*4;this.aOrigin[S]=se,this.aOrigin[S+1]=le,this.aOrigin[S+2]=Me,this.aVel[S]=Te,this.aVel[S+1]=F,this.aVel[S+2]=ee,this.aColor[S]=He,this.aColor[S+1]=ut,this.aColor[S+2]=ke,this.aTiming[D]=we,this.aTiming[D+1]=rt,this.aTiming[D+2]=Ae,this.aTiming[D+3]=Je,this.aStyle[S]=Ne,this.aStyle[S+1]=at,this.aStyle[S+2]=St===void 0?Math.random():St,this.activeUntilTime=Math.max(this.activeUntilTime,we+rt+.15),this.cursor=(this.cursor+1)%Li,this.highWaterMark<Li&&(this.highWaterMark=this.cursor===0?Li:Math.max(this.highWaterMark,this.cursor),this.geo.setDrawRange(0,this.highWaterMark)),this.points.visible=!0}commitBufferRange(se,le){if(le<=0)return;let Me=[this.attrOrigin,this.attrVel,this.attrColor,this.attrTiming,this.attrStyle];for(let Te of Me){let F=Te.itemSize;if(typeof Te.addUpdateRange=="function")if(le>=Li)Te.addUpdateRange(0,Li*F);else if(se+le<=Li)Te.addUpdateRange(se*F,le*F);else{let ee=Li-se;Te.addUpdateRange(se*F,ee*F),Te.addUpdateRange(0,(le-ee)*F)}Te.needsUpdate=!0}}launchShell({startX:se=0,startZ:le=-42,targetX:Me=0,targetY:Te=104,targetZ:F=-32,flightTime:ee=1,grid:He=0,shellType:ut="kamuro",paletteIdx:ke=0,scale:we=1}){u.simTime>this.activeUntilTime&&(this.cursor=0,this.highWaterMark=0);let rt=this.cursor,Ae=0,Je=u.simTime;if(He&&this.synced()){let V=this.beatGridAfter(Je+.7,He);V&&(ee=V-Je)}let Ne=Math.random()<.35,at=1+Math.random()*2.4,St=14+Math.random()*14,it=(Math.random()-.5)*16,S=(Math.random()-.5)*12,D=Math.max(22,Math.floor(38*u.perfDensityMult));for(let V=0;V<D;V++){let G=V/D,k=Je+G*ee,oe=Math.sin(G*Math.PI),ce=Nt.lerp(se,Me,G)+oe*it,re=Nt.lerp(le,F,G)+oe*S,q=.8+(Te-.8)*(1-(1-G)**(1.75+Math.random()*.3));Ne&&(ce+=Math.cos(G*St)*at*(1-G*.5),re+=Math.sin(G*St)*at*(1-G*.5)),this.emitParticle(ce,q,re,(Math.random()-.5)*3,-2.2-Math.random()*3.5,(Math.random()-.5)*3,2.5,1.85,.88,k,.36+Math.random()*.32,1.8,6,(V===D-1?.58:.26)*Math.sqrt(we),0),Ae++}this.commitBufferRange(rt,Ae),this.pendingShells.push({burstTime:Je+ee,x:Me,y:Te,z:F,shellType:ut,paletteIdx:ke,scale:we})}noteBeat(se){this.beatTimes.push(se),this.beatTimes.length>9&&this.beatTimes.shift(),this.beatPeriod=cc(this.beatTimes)}reset(){this.finaleQueue.length=0,this.pendingShells.length=0,this.activeFlashes.length=0,this.points.visible=!1,this.cursor=0,this.highWaterMark=0,this.activeUntilTime=-1,this.geo.setDrawRange(0,0);for(let se=1;se<Ai;se++)Oe[se].set(0,0,0);this.beatTimes.length=0,this.beatPeriod=0}beatGridAfter(se,le){let Me=this.beatTimes[this.beatTimes.length-1];if(!this.beatPeriod||Me===void 0||u.simTime-Me>2.5*this.beatPeriod)return 0;let Te=this.beatPeriod/le;return Me+Math.ceil((se-Me)/Te)*Te}synced(){return f.live&&a.pyroBeatSync>.5&&Math.abs(u.timeScale-1)<.1}explodeShell({x:se,y:le,z:Me,shellType:Te,paletteIdx:F,scale:ee,isSubCluster:He=!1}){He||(this.bursts.push(u.simTime),this.bursts.length>8&&this.bursts.shift());let ut=vr[F%vr.length],ke=()=>.82+Math.random()*.38,we={primary:[ut.primary[0]*ke(),ut.primary[1]*ke(),ut.primary[2]*ke()],secondary:[ut.secondary[0]*ke(),ut.secondary[1]*ke(),ut.secondary[2]*ke()],flash:ut.flash},rt=Z(),Ae=Nt.clamp(a.particleDensity*u.perfDensityMult*rt.densityCap*1.15,.25,1),Je=.72+Math.random()*.58,Ne=.72+Math.random()*.58,at=.72+Math.random()*.56,St=.72+Math.random()*.58;this.rotEuler.set((Math.random()-.5)*2.2,Math.random()*Math.PI*2,(Math.random()-.5)*2.2),this.rotMat.makeRotationFromEuler(this.rotEuler);let it=(Math.random()-.5)*8.5,S=(Math.random()-.5)*8.5;u.simTime>this.activeUntilTime&&(this.cursor=0,this.highWaterMark=0);let D=this.cursor,V=0,G=u.simTime;if(Te==="crossette"&&!He){let k=5+Math.floor(Math.random()*4);for(let oe=0;oe<k;oe++){let ce=Math.random()*Math.PI*2,re=(Math.random()-.35)*1.5,q=(15+Math.random()*26)*ee,he=se+Math.cos(ce)*Math.cos(re)*q,ve=Math.max(24,le+Math.sin(re)*q),Se=Me+Math.sin(ce)*Math.cos(re)*q,ie=.12+Math.random()*.45;for(let qe=0;qe<6;qe++){let Le=qe/6;this.emitParticle(Nt.lerp(se,he,Le),Nt.lerp(le,ve,Le),Nt.lerp(Me,Se,Le),0,-2,0,we.primary[0],we.primary[1],we.primary[2],G+Le*ie,.35,1.5,5,.34*Je,0),V++}this.pendingShells.push({burstTime:G+ie,x:he,y:ve,z:Se,shellType:Math.random()<.5?"peony":"chrysanthemum",paletteIdx:(F+oe%3)%vr.length,scale:(.4+Math.random()*.34)*ee,isSubCluster:!0})}}else if(Te==="horsetail"){let k=(Math.random()-.5)*24,oe=(Math.random()-.5)*24,ce=Math.floor((135+Math.random()*65)*Math.min(ee,1.5)*Ae);for(let re=0;re<ce;re++){let q=Math.random()*Math.PI*2,he=Math.random()**.7*(15+Math.random()*15)*ee,ve=Math.cos(q)*he+k,Se=(12+Math.random()*24)*ee,ie=Math.sin(q)*he+oe,qe=.72+Math.random()*.58,Le=3.4+Math.random()*1.6,Ye=Math.random()<.24?we.secondary:we.primary,ze=Math.random();for(let st=0;st<5;st++){let Ee=st*.042,Ue=1-st*.14;this.emitParticle(se,le,Me,ve,Se,ie,Ye[0]*Ue,Ye[1]*Ue,Ye[2]*Ue,G+Ee,Le-Ee*.7,qe,11.5,(st===0?.44:.26-st*.02)*Je*Math.sqrt(ee),+(st===0&&re%3==0),ze),V++}}}else if(Te==="spiral"){let k=3+Math.floor(Math.random()*5),oe=Math.random()<.5?1:-1,ce=Math.floor(165*Math.min(ee,1.5)*Ae);for(let re=0;re<ce;re++){let q=re%k,he=.14+Math.random()**.75*.86,ve=q/k*Math.PI*2+oe*he*3.8+(Math.random()-.5)*.25,Se=he*44*ee;this.vTmp.set(Math.cos(ve)*Se,(Math.random()-.5)*6.5,Math.sin(ve)*Se).applyMatrix4(this.rotMat);let ie=he<.42?we.secondary:we.primary,qe=Math.random();for(let Le=0;Le<4;Le++){let Ye=Le*.036;this.emitParticle(se,le,Me,this.vTmp.x+it,this.vTmp.y,this.vTmp.z+S,ie[0]*(1-Le*.16),ie[1]*(1-Le*.16),ie[2]*(1-Le*.16),G+Ye,2.5+Math.random()*.8-Ye,1.25,5.8,(Le===0?.44:.24)*Je*Math.sqrt(ee),+(Le===0),qe),V++}}}else if(Te==="chrysanthemum"){let k=Math.floor((155+Math.random()*60)*Math.min(ee,1.5)*Ae);for(let oe=0;oe<k;oe++){let ce=Math.random()*2-1,re=Math.random()*Math.PI*2,q=Math.sqrt(1-ce*ce),he=(28+Math.random()**.6*28)*ee;this.vTmp.set(q*Math.cos(re)*he*Ne,ce*he*at,q*Math.sin(re)*he*St).applyMatrix4(this.rotMat);let ve=.82+Math.random()*.58,Se=oe%4==0?we.secondary:we.primary,ie=Math.random();for(let qe=0;qe<4;qe++){let Le=qe*.032,Ye=1-qe*.15;this.emitParticle(se,le,Me,this.vTmp.x+it,this.vTmp.y+2,this.vTmp.z+S,Se[0]*Ye,Se[1]*Ye,Se[2]*Ye,G+Le,2.4+Math.random()*.8-Le,ve,5.4,(qe===0?.46:.25-qe*.02)*Je*Math.sqrt(ee),+(qe===0),ie),V++}}}else if(Te==="saturn"){let k=Math.floor(120*Math.min(ee,1.45)*Ae);for(let re=0;re<k;re++){let q=Math.random()*2-1,he=Math.random()*Math.PI*2,ve=Math.sqrt(1-q*q),Se=(18+Math.random()*13)*ee,ie=Math.random();for(let qe=0;qe<3;qe++)this.emitParticle(se,le,Me,ve*Math.cos(he)*Se+it,q*Se,ve*Math.sin(he)*Se+S,we.primary[0],we.primary[1],we.primary[2],G+qe*.035,2.4+Math.random()*.6,1.32,6.2,(qe===0?.44:.24)*Je*Math.sqrt(ee),+(qe===0),ie),V++}let oe=Math.random()<.48?2:1,ce=Math.floor(96*Ae);for(let re=0;re<oe;re++){this.ringEuler.set((Math.random()-.5)*2.4,Math.random()*3.14,(Math.random()-.5)*2.4),this.ringRot.makeRotationFromEuler(this.ringEuler);for(let q=0;q<ce;q++){let he=q/ce*Math.PI*2+Math.random()*.05,ve=(38+(Math.random()-.5)*8)*ee;this.vTmp.set(Math.cos(he)*ve,0,Math.sin(he)*ve).applyMatrix4(this.ringRot);let Se=Math.random();for(let ie=0;ie<3;ie++)this.emitParticle(se,le,Me,this.vTmp.x+it,this.vTmp.y,this.vTmp.z+S,we.secondary[0],we.secondary[1],we.secondary[2],G+ie*.035,2.8,1.25,5,(ie===0?.45:.24)*Je*Math.sqrt(ee),1,Se),V++}}}else{let k=Te==="kamuro",oe=Math.floor((165+Math.random()*55)*Math.min(ee,1.5)*Ae),ce=k?5:4;for(let re=0;re<oe;re++){let q=re<oe*(.2+Math.random()*.18),he=Math.random()*2-1,ve=Math.random()*Math.PI*2,Se=Math.sqrt(1-he*he),ie=.65+.68*Math.random(),qe=(q?17:35)*ie*ee;this.vTmp.set(Se*Math.cos(ve)*qe*Ne,he*qe*at,Se*Math.sin(ve)*qe*St).applyMatrix4(this.rotMat);let Le=q?we.secondary:we.primary,Ye=(k?.92:1.08)+Math.random()*.54,ze=k?3.4+Math.random()*1.5:2.5+Math.random()*1,st=Math.random();for(let Ee=0;Ee<ce;Ee++){let Ue=Ee*.038,dt=1-Ee*.14;this.emitParticle(se,le,Me,this.vTmp.x+it,this.vTmp.y+(k?4:2.2),this.vTmp.z+S,Le[0]*dt,Le[1]*dt,Le[2]*dt,G+Ue,ze-Ue*.7,Ye,k?7.6:6.4,(Ee===0?.46:.26-Ee*.024)*Je*Math.sqrt(ee),!q&&Ee===0&&(k||re%3==0)?1:0,st),V++}}}this.commitBufferRange(D,V),this.activeFlashes.push({x:se,y:le,z:Me,r:we.flash[0],g:we.flash[1],b:we.flash[2],birth:G,duration:Te==="kamuro"||Te==="horsetail"?3.8:2.4,power:(He?1.5:3.4)*ee*a.pyroBrightness}),this.activeFlashes.length>8&&this.activeFlashes.shift()}launchCastleFanVolley(se=Math.floor(Math.random()*vr.length)){let le=5+Math.floor(Math.random()*4),Me=Math.floor(Math.random()*3),Te=a.pyroSpreadRange;for(let F=0;F<le;F++){let ee=F/(le-1)*2-1,He=Me===0?Math.abs(ee)*.18:Me===1?F/le*.45:(le-1-F)/le*.45;this.finaleQueue.push({fireAt:u.simTime+He+Math.random()*.08,opts:{startX:ee*(24+Math.random()*14)*Te,startZ:-26-Math.random()*20,targetX:ee*(64+Math.random()*26)*Te+(Math.random()-.5)*12,targetY:118-Math.abs(ee)*(26+Math.random()*22)+(Math.random()-.5)*16,targetZ:-18-Math.random()*38*Te,flightTime:.85+Math.random()*.35,grid:2,shellType:this.pickRandomShellType(),paletteIdx:(se+Math.floor(Math.random()*3))%vr.length,scale:this.randomScale()}})}}launchAheadOfDrone(se,le){let Me=38+Math.random()*18,Te=Nt.clamp(se.x+le.x*Me+(Math.random()-.5)*20,-110,110),F=Nt.clamp(se.y+le.y*Me+(Math.random()-.2)*20,32,148),ee=Nt.clamp(se.z+le.z*Me+(Math.random()-.5)*20,-110,110);this.launchShell({startX:Te*.55+(Math.random()-.5)*14,startZ:ee*.55,targetX:Te,targetY:F,targetZ:ee,flightTime:.65+Math.random()*.25,grid:2,shellType:this.pickRandomShellType(),paletteIdx:Math.floor(Math.random()*vr.length),scale:this.randomScale()})}update(){let se=u.simTime,le=a.pyroSpreadRange;for(let ee=this.finaleQueue.length-1;ee>=0;ee--)se>=this.finaleQueue[ee].fireAt&&(this.launchShell(this.finaleQueue[ee].opts),this.finaleQueue.splice(ee,1));for(let ee=this.pendingShells.length-1;ee>=0;ee--)se>=this.pendingShells[ee].burstTime&&(this.explodeShell(this.pendingShells[ee]),this.pendingShells.splice(ee,1));if(this.points.visible&&se>this.activeUntilTime&&this.pendingShells.length===0&&(this.points.visible=!1,this.cursor=0,this.highWaterMark=0,this.geo.setDrawRange(0,0)),u.genesis>=1&&A>.05&&se>=this.nextAutoVolley){let ee=this.synced(),He=(1.05+Math.random()**1.3*3.6)/Math.max(A,.2)*(ee?Nt.lerp(1.35,.75,Nt.clamp(f.energy,0,1)):1);this.nextAutoVolley=se+He;let ut=Math.random();if(ut<.15)this.launchCastleFanVolley();else if(ut<.52){let ke=Math.random()*Math.PI*2,we=(26+Math.random()*64)*le;this.launchShell({startX:Math.cos(ke)*we*.45+(Math.random()-.5)*18,startZ:Math.sin(ke)*we*.45+(Math.random()-.5)*18,targetX:Math.cos(ke)*we,targetY:38+Math.random()*112,targetZ:Math.sin(ke)*we,flightTime:.76+Math.random()*.58,grid:1,shellType:this.pickRandomShellType(),paletteIdx:Math.floor(Math.random()*vr.length),scale:this.randomScale()})}else{let ke=2+Math.floor(Math.random()*2);for(let we=0;we<ke;we++){let rt=Math.random()*Math.PI*2,Ae=(26+Math.random()*68)*le,Je=se+we*(.14+Math.random()*.4);this.finaleQueue.push({fireAt:Je,opts:{startX:Math.cos(rt)*Ae*.5+(Math.random()-.5)*16,startZ:Math.sin(rt)*Ae*.5+(Math.random()-.5)*16,targetX:Math.cos(rt)*Ae,targetY:40+Math.random()*110,targetZ:Math.sin(rt)*Ae,flightTime:.74+Math.random()*.55,grid:2,shellType:this.pickRandomShellType(),paletteIdx:Math.floor(Math.random()*vr.length),scale:this.randomScale()}})}}}let Me=a.pointerAvoidEnabled>.5;Be[0].copy(u.pointerWorld);let Te=Me?.65+u.holdCharge*1.9:0;Oe[0].set(1*Te,.7*Te,.28*Te);for(let ee=1;ee<Ai;ee++)Oe[ee].set(0,0,0);let F=1;for(let ee=this.activeFlashes.length-1;ee>=0;ee--){let He=this.activeFlashes[ee],ut=se-He.birth;if(ut>He.duration){this.activeFlashes.splice(ee,1);continue}if(F<Ai){let ke=(1-ut/He.duration)**1.8*Math.min(1,ut*14);Be[F].set(He.x,He.y,He.z),Oe[F].set(He.r*He.power*ke,He.g*He.power*ke,He.b*He.power*ke),F++}}Q.uActiveLights.value=!Me&&F===1?0:F}}let I=new _e;class K{pos=new P(18,13,144);vel=new P;prevPos=new P(18,13,144);lookTarget=new P(0,52,0);smoothBank=0;fov=53;autoT=0;lastPyroCueSegment=-1;spline=new Wo([new P(12,15,94),new P(44,19,52),new P(42,28,6),new P(16,38,-38),new P(-26,47,-32),new P(-38,55,6),new P(-22,63,34),new P(18,71,30),new P(32,79,-8),new P(-6,84,-34),new P(-34,78,-4),new P(-36,62,38),new P(-22,42,68),new P(-6,24,88)],!0,"centripetal",.5);orbitAz=.18;orbitEl=.075;orbitDist=144;orbitVelAz=0;orbitVelEl=0;desiredPos=new P;desiredLook=new P;upAxis=new P(0,1,0);rightVec=new P;pathGaze=new P;treeGaze=new P;dir1=new P;dir2=new P;pNow=new P;pNext=new P;pFar=new P;update(se){let le=Math.min(se,.05);this.prevPos.copy(this.pos);let Me=u.pointerSmooth.x,Te=u.pointerSmooth.y,F=0,ee=53;if(u.camMode==="fpv-auto")if(u.genesis<.88)uc(u.genesis,m),this.desiredPos.copy(m.pos),this.desiredLook.copy(m.look);else{this.autoT=(this.autoT+le*.0165*a.fpvSpeedMult)%1,this.spline.getPointAt(this.autoT,this.pNow),this.spline.getPointAt((this.autoT+.035)%1,this.pNext),this.spline.getPointAt((this.autoT+.075)%1,this.pFar),this.rightVec.subVectors(this.pNext,this.pNow).cross(this.upAxis).normalize(),this.desiredPos.copy(this.pNow).addScaledVector(this.rightVec,Me*4.2),this.desiredPos.y=Math.max(3.5,this.desiredPos.y+Te*3.5),this.pathGaze.copy(this.pNext).lerp(this.pFar,.35),this.dir1.subVectors(this.pNext,this.pNow).normalize(),this.dir2.subVectors(this.pFar,this.pNext).normalize();let it=this.dir1.z*this.dir2.x-this.dir1.x*this.dir2.z;F=Nt.clamp((it*2-Me*.14)*a.droneBankLimit,-.42,.42);let S=this.vel.length();ee=Nt.clamp(53+S*.22*a.droneFovDynamic,49,68);let D=Math.floor(this.autoT*14);(D===8||D===9)&&D!==this.lastPyroCueSegment?(this.lastPyroCueSegment=D,A>.05&&I.launchAheadOfDrone(this.desiredPos,this.dir1)):D<6&&(this.lastPyroCueSegment=D)}else{u.isPointerDown||(this.orbitAz-=.042*le),this.orbitAz+=this.orbitVelAz,this.orbitEl=Nt.clamp(this.orbitEl+this.orbitVelEl,.03,1.12),this.orbitVelAz*=.91,this.orbitVelEl*=.91;let it=Nt.clamp(this.orbitDist*.86,36,140),S=Math.max(.11,this.orbitEl),D=u.genesisActive?Nt.smoothstep(u.genesis,.04,.82):1;u.genesisActive&&(it*=Nt.lerp(.8,1,D)),this.desiredPos.set(Math.sin(this.orbitAz)*Math.cos(S)*it,Math.max(4,Math.sin(S)*it+8.5),Math.cos(this.orbitAz)*Math.cos(S)*it),this.desiredLook.set(0,u.genesisActive?Nt.lerp(86,52,D):52,0),F=0,ee=52}u.ringFirst&&(u.ringFirst=!1,u.genesisActive&&(this.pos.copy(this.desiredPos),this.lookTarget.copy(this.desiredLook)));let He=4.2/Math.max(a.droneSmoothness,.25),ut=1-Math.exp(-le*He);if(this.pos.lerp(this.desiredPos,ut),u.camMode==="fpv-auto"&&u.genesis>=.88){let it=Math.hypot(this.pos.x,this.pos.z),S=Nt.smoothstep(it,50,82),D=Nt.clamp(this.pos.y*.58+31,46,82);this.treeGaze.set(0,Nt.lerp(D,52,S),0);let V=(1-a.droneTreeFocus)*.65;this.desiredLook.set(Nt.lerp(this.treeGaze.x,this.pathGaze.x,V),this.treeGaze.y,Nt.lerp(this.treeGaze.z,this.pathGaze.z,V))}let ke=1-Math.exp(-le*(He*.92));this.lookTarget.lerp(this.desiredLook,ke),this.vel.subVectors(this.pos,this.prevPos).divideScalar(Math.max(le,.001)),this.smoothBank=Nt.lerp(this.smoothBank,F,1-Math.exp(-le*4)),this.fov=Nt.lerp(this.fov,ee,1-Math.exp(-le*3.8)),te.fov=this.fov,te.updateProjectionMatrix(),te.position.copy(this.pos);let we=this.lookTarget.x-this.pos.x,rt=this.lookTarget.z-this.pos.z,Ae=Math.hypot(we,rt),Je=Ae>1e-4?-rt/Ae:1,Ne=Ae>1e-4?we/Ae:0,at=Math.sin(this.smoothBank);te.up.set(Je*at,Math.cos(this.smoothBank),Ne*at).normalize(),te.lookAt(this.lookTarget),Q.uDronePos.value.copy(this.pos),Q.uDroneVel.value.copy(this.vel);let St=this.vel.length();Pe.uniforms.uSpeedWarp.value=Nt.clamp((St-24)/55*a.droneFovDynamic,0,.8)}}let ue=new K;function me(Ie,se,le){l=Math.max(1,Math.round(Ie)),h=Math.max(1,Math.round(se)),$=le;let Me=Math.max(1,Math.floor(l*$)),Te=Math.max(1,Math.floor(h*$));Q.uPixelRatio.value=$,te.aspect=l/h,te.updateProjectionMatrix(),L.setPixelRatio($),L.setSize(l,h,!1),Ke.setSize(Me,Te),yt.setBloomViewport(Me,Te,Math.max(1,Math.floor(l*.35)),Math.max(1,Math.floor(h*.35)))}function ye(Ie=!1){$e();let se=Z(),le=Nt.clamp(a.particleDensity*u.perfDensityMult*se.densityCap,.15,1),Me=(.75/Math.max(le,.18))**.34;Q.uPerfEnergyComp.value=Me,A=a.pyroDensity*se.pyroScale,Q.uLightIntensity.value=a.lightIntensity,Q.uLightRange.value=a.lightRange,Q.uBackLightIntensity.value=a.backLightIntensity,Q.uBackLightRange.value=a.backLightRange,Q.uBackLightWarmth.value=a.backLightWarmth,Q.uChiaroscuro.value=a.chiaroscuro,Q.uRembrandtTri.value=a.rembrandtTri,Q.uBackLayerGlow.value=a.backLayerGlow,Q.uLakeReflection.value=a.lakeReflection,Q.uTreeGrainSize.value=a.treeGrainSize,Q.uLitVolumeBoost.value=a.litVolumeBoost,Q.uHalationStrength.value=a.halationStrength,Q.uBaubleCount.value=a.baubleCount>0?Math.max(1,Math.round(a.baubleCount*se.baubleScale)):0,Q.uBaubleRadius.value=a.baubleRadius,Q.uBaubleGrainSize.value=a.baubleGrainSize,Q.uBaubleBrightness.value=a.baubleBrightness,Q.uBaubleSpin.value=a.baubleSpin,Q.uGarlandBrightness.value=a.garlandBrightness,Q.uGarlandTwinkle.value=a.garlandTwinkle,Q.uRibbonBrightness.value=a.ribbonBrightness,Q.uRibbonSpeed.value=a.ribbonSpeed,Q.uBreathAmp.value=a.breathAmp,Q.uCrownBrightness.value=a.crownBrightness,Q.uPyroGrainSize.value=a.pyroGrainSize,Q.uPyroBrightness.value=a.pyroBrightness,Q.uAuroraIntensity.value=a.auroraEnabled>.5?a.auroraIntensity:0,Q.uAuroraSpeed.value=a.auroraSpeed,Q.uAuroraParams.value.set(a.auroraBaseHeight,a.auroraSpan,a.auroraSpacing,a.auroraIrregularity),Q.uAuroraColorParams.value.set(a.auroraHueShift,a.auroraViolet,a.auroraWaviness,a.starDensity),Q.uStarFieldParams.value.set(a.starBrightness,a.starSize,a.starTwinkleSpeed,a.starTwinkleAmp),Q.uStarBreathAndRingA.value.set(a.starBreathAmp,a.starBreathSpeed,a.starRingEnabled>.5?a.starRingBrightness:0,a.starRingCount),Q.uStarRingParamsB.value.set(a.starRingInnerRadius,a.starRingRadius,a.starRingGap,a.starRingCluster),Q.uStarRingParamsC.value.set(a.starRingSpeed,a.starRingHeight,a.starRingThickness,a.starRingGrainSize),Q.uStarRingParamsD.value.set(a.starRingColorMix,a.starRingEntranceGlow,+(a.pointerAvoidEnabled>.5),0),Q.uMoonBrightness.value=a.moonBrightness;let Te=se.bloomAllowed&&a.bloomStrength>.005;if(yt.enabled=Te,Te||yt.parkTargets(),yt.strength=a.bloomStrength,yt.radius=a.bloomRadius,yt.threshold=a.bloomThreshold,Ze&&Ze.setDrawRange(0,Math.floor(_a*le)),vt&&vt.setDrawRange(0,Math.floor(xn*le)),Mt&&(Mt.visible=a.starRingEnabled>.5&&a.starRingBrightness>.004),R&&R.setDrawRange(0,Math.floor(Ma*le)),T){let F=Math.floor(yc*le);T.setDrawRange(0,Math.min(ov+F,25280))}if(!Ie){let F=ae(c);Math.abs(F-$)>.015&&me(l,h,F)}}ye();let be=new zu,Ge=new Qi(new P(0,0,1),0),ge=new P,Re=new P,je=0,Qe=0,We=0,Ct=new Ve;function Rt(Ie,se,le){le.width<=0||le.height<=0||(u.pointerNDC.x=(Ie-le.left)/le.width*2-1,u.pointerNDC.y=-((se-le.top)/le.height)*2+1,te.getWorldDirection(Re),Ge.setFromNormalAndCoplanarPoint(Re.negate(),ue.lookTarget),be.setFromCamera(u.pointerNDC,te),be.ray.intersectPlane(Ge,ge)&&(ge.y=Nt.clamp(ge.y,1.2,145),u.pointerWorld.lerp(ge,.35)))}function Qt(){i?.({fps:w,perfScaled:u.perfDensityMult<.96,bulletTime:u.targetTimeScale<.5,autoPerfGuard:u.autoPerfGuard})}function di(Ie){if(s||n)return;let se=Ie.visualQualityId!==p;se&&(p=Ie.visualQualityId,v.reset(),u.perfDensityMult=v.densityMult(),u.perfDprMult=v.dprMult(),$o(_),E=!1);let le=Ie.frameRateLimit??Ie.targetFps??0,Me=typeof le=="number"&&Number.isFinite(le)&&le>0?le:0;Me!==M&&(M=Me,$o(_),E=!1),c=Math.max(1,Ie.deviceDpr||1);let Te=Math.max(1,Math.round(Ie.width)),F=Math.max(1,Math.round(Ie.height));se&&ye(!0);let ee=ae(c);(Te!==l||F!==h||Math.abs(ee-$)>.015)&&me(Te,F,ee);let He=Math.min(Math.max(Ie.dt,1e-4),.05);u.realTime+=He;let ut=typeof document<"u"&&document.hidden,ke=typeof document>"u"||typeof document.hasFocus!="function"||document.hasFocus();(ut||!ke||Me>0&&Me<24||u.genesisActive)&&(E=!0);let we=typeof performance<"u"?performance.now():Date.now(),rt=lc(_,we);if(rt!==null){w=Math.round(rt);let at=v.sample({enabled:u.autoPerfGuard,fps:w,realTime:u.realTime,genesisActive:u.genesisActive,documentHidden:ut,windowFocused:ke,frameRateLimit:Me,windowTainted:E});E=!1,at&&(u.perfDensityMult=v.densityMult(),u.perfDprMult=v.dprMult(),ye()),Qt()}u.timeScale=Nt.lerp(u.timeScale,u.targetTimeScale,1-Math.exp(-He*6));let Ae=He*u.timeScale;u.simTime+=Ae,u.breathClock+=Ae*.88*a.breathSpeed,u.pointerSmooth.lerp(u.pointerNDC,1-Math.exp(-He*5.5)),u.genesisActive&&(u.genesisClock+=He,u.genesis=Nt.clamp(u.genesisClock/6,0,1),u.cloudFade=Nt.smoothstep(u.genesisClock,0,.5),!u.genesisIgnited&&u.genesis>=.8&&(u.genesisIgnited=!0,u.crownBurst=1,u.shockwaveTime=u.simTime,u.shockwaveOrigin.set(0,100,0),Q.uShockTime.value=u.simTime,Q.uShockOrigin.value.set(0,100,0),A>.05&&I.launchCastleFanVolley()),u.genesis>=1&&(u.genesisActive=!1,u.genesisCelebrated||(u.genesisCelebrated=!0,A>.05&&I.launchCastleFanVolley()))),u.isPointerDown&&a.pointerAvoidEnabled>.5?u.holdCharge=Math.min(1,u.holdCharge+He*.85):u.holdCharge=Math.max(0,u.holdCharge-He*3),Q.uHoldCharge.value=u.holdCharge,u.crownBurst*=Math.exp(-He/.9);{let at=Ie.audio,St=!!at&&at.inputActive,it=f,S=St?at.bass:0;it.bass+=(S-it.bass)*(1-Math.exp(-He*(S>it.bass?18:6))),it.energy+=((St?at.energy:0)-it.energy)*(1-Math.exp(-He*4)),it.pulse*=Math.exp(-He*6.5),it.beatAge=Math.min(9,it.beatAge+He);let D=St?at.beat:0;D>it.lastBeat+.08&&D>.2&&(it.pulse=Math.max(it.pulse,D),it.beatAmp=D,it.beatAge=0,Math.abs(u.timeScale-1)<.1&&I.noteBeat(u.simTime)),it.lastBeat=D,it.live=St;let V=it.live&&I.beatPeriod>0?1/(I.beatPeriod*a.relayBeats):1/a.relayIdle;g.rate+=(V-g.rate)*(1-Math.exp(-He*1.5)),g.phase+=He*g.rate,g.phase>=120&&(g.phase-=120);let G=a.rhythmAmount;Q.uAudio.value.set(it.bass*G,it.pulse*G,g.phase,a.relayBaubles),Q.uGenesisFx.value.set(u.crownBurst,u.cloudFade,a.relayGarland,a.relayGroups),x.bass=it.bass,x.energy=it.energy,x.beat=it.pulse}Q.uTime.value=u.simTime,Q.uBreathClock.value=u.breathClock,Q.uGenesis.value=u.genesis,Q.uPointerPos.value.copy(u.pointerWorld),Pe.uniforms.uTime.value=u.realTime,ue.update(He),I.update(),Y.update(He);let Je=u.simTime-u.shockwaveTime,Ne=a.lakeReflection>.005||Je>0&&Je<4.5;return Yt.visible=Ne,Q.uLakeDrawn.value=+!!Ne,J.visible=a.crownBrightness>.001&&u.genesis>=.04,Q.uAuroraIntensity.value>.01&&(L.setRenderTarget(ct),Et.render(L)),L.setRenderTarget(Ke),L.render(xe,te),yt.enabled&&yt.renderBloom(L,Ke),Pe.render(L),o++,de.multiplyMatrices(te.projectionMatrix,te.matrixWorldInverse),{width:l,height:h,viewProjection:de.elements,view:te.matrixWorldInverse.elements,focalLengthPx:te.projectionMatrix.elements[5]*h/2,cameraX:te.position.x,cameraY:te.position.y,cameraZ:te.position.z,time:u.simTime,genesis:u.genesis,breathClock:u.breathClock,breathAmp:a.breathAmp,ribbonSpeed:a.ribbonSpeed,audio:x}}return{draw:di,setCamMode(Ie){(Ie==="fpv-auto"||Ie==="rembrandt")&&(u.camMode=Ie)},setParams(Ie,se){let le=!1;for(let[Me,Te]of Object.entries(Ie)){if(!(Me in _n)||typeof Te!="number")continue;let F=Me,ee=Ko(F,Te);(F==="particleDensity"||F==="renderScale")&&Math.abs(ee-a[F])>1e-5&&(le=!0),a[F]=ee}(le||se?.manualPerf)&&(v.reset(),u.perfDensityMult=v.densityMult(),u.perfDprMult=v.dprMult(),se?.manualPerf&&(d=!0)),ye(),Qt()},setAutoPerfGuard(Ie){u.autoPerfGuard=!!Ie;let se=v.reset();u.perfDensityMult=v.densityMult(),u.perfDprMult=v.dprMult(),se&&ye(),Qt()},setBulletTime(Ie){u.targetTimeScale=Ie?.16:1,Qt()},triggerGenesisReplay(){u.genesis=0,u.genesisClock=0,u.genesisActive=!0,u.genesisCelebrated=!1,u.genesisIgnited=!1,u.crownBurst=0,u.cloudFade=0,u.ringFirst=!0,I.reset(),u.shockwaveTime=-99,Q.uShockTime.value=-99},onPointerMove(Ie,se,le){if(!s&&(Rt(Ie,se,le),u.isPointerDown&&u.camMode==="rembrandt")){let Me=Ie-je,Te=se-Qe;ue.orbitVelAz-=Me*55e-5,ue.orbitVelEl+=Te*45e-5,je=Ie,Qe=se}},onPointerDown(Ie,se,le){s||(u.isPointerDown=!0,je=Ie,Qe=se,We=performance.now(),Ct.set(Ie,se),Rt(Ie,se,le))},onPointerUp(Ie,se,le){if(s||!u.isPointerDown)return;u.isPointerDown=!1;let Me=performance.now()-We,Te=Math.hypot(Ie-Ct.x,se-Ct.y);u.holdCharge>.32&&Te<12&&a.pointerAvoidEnabled>.5?(u.shockwaveTime=u.simTime,u.shockwaveOrigin.copy(u.pointerWorld),Q.uShockTime.value=u.simTime,Q.uShockOrigin.value.copy(u.pointerWorld),a.pyroDensity>.05&&I.launchCastleFanVolley()):Me<280&&Te<10&&a.pyroDensity>.05&&I.launchShell({startX:u.pointerWorld.x*.45+(Math.random()-.5)*16,startZ:u.pointerWorld.z*.45-20,targetX:Nt.clamp(u.pointerWorld.x,-110,110),targetY:Nt.clamp(Math.max(44,u.pointerWorld.y),44,152),targetZ:Nt.clamp(u.pointerWorld.z,-90,50),flightTime:hc,shellType:I.pickRandomShellType(),paletteIdx:Math.floor(Math.random()*vr.length),scale:I.randomScale()}),u.holdCharge=0},onPointerCancel(){u.isPointerDown=!1,u.holdCharge=0},onWheel(Ie){s||u.camMode!=="rembrandt"||(ue.orbitDist=Nt.clamp(ue.orbitDist+Ie*.065,32,195))},snapshot(){return{ready:!s&&!n,renderCount:o,error:n,camMode:u.camMode,fps:w,perfScaled:u.perfDensityMult<.96,bulletTime:u.targetTimeScale<.5,autoPerfGuard:u.autoPerfGuard,genesis:u.genesis,softwareRenderer:z,backend:"webgl2-three",rhythm:{live:f.live,period:I.beatPeriod,beats:I.beatTimes.length,bursts:I.bursts.slice(),lastBeat:I.beatTimes[I.beatTimes.length-1]??null}}},dispose(Ie){if(!s){s=!0,t.removeEventListener("webglcontextlost",B),I.finaleQueue.length=0,I.pendingShells.length=0,I.activeFlashes.length=0;for(let se of b)se.dispose();for(let se of C)se.dispose();for(let se of O)se.dispose();Et.dispose(),ct.dispose(),yt.dispose(),Pe.dispose(),Ke.dispose(),ne(Ie)}}}}var us=(function(){var e=(s,n=0,o=1)=>Math.max(n,Math.min(o,s)),t=s=>e(s,0,1),i=(s,n,o)=>s+(n-s)*o;function r(s,n,o){let l=t((o-s)/(n-s));return l*l*(3-2*l)}var a=e;return{m:e,h:i,g:r,v:t,b:a}})(),pt=us.m,bt=us.h,lt=us.g,Er=us.v,Sa=us.b;function hv(e){return typeof e=="number"&&Number.isFinite(e)&&Math.abs(e)<=36e3}var Tn=(function(e){function t(n){let o=n.words;if(!o?.length)return[];let l=o.map(d=>d.text).join("");if(l.trim()!==n.text||!o.every((d,u)=>e(d.time)&&d.time>=n.time&&(!u||d.time>=o[u-1].time)&&(d.endTime===void 0||e(d.endTime)&&d.endTime>d.time)))return[];let h=l.length-l.trimStart().length,c=[],p=0;for(let d of o){let u=Math.max(0,Math.min(n.text.length,p-h));p+=d.text.length;let f=Math.max(u,Math.min(n.text.length,p-h));f>u&&c.push({time:d.time,...d.endTime===void 0?{}:{endTime:d.endTime},text:n.text.slice(u,f),start:u,end:f})}return c}function i(n){return!n.transliteration||!n.transliterationWords?.length?[]:t({time:n.time,endTime:n.endTime,text:n.transliteration,words:n.transliterationWords})}function r(n,o){if(!Number.isFinite(o))return-1;let l=0,h=n.length;for(;l<h;){let c=l+h>>>1;n[c].time<=o?l=c+1:h=c}return l-1}function a(n,o){let l=r(n,o);if(l<0)return{first:-1,last:-1};let h=0,c=l;for(;h<c;){let p=h+c>>>1;n[p].time<n[l].time?h=p+1:c=p}return{first:h,last:l}}function s(n,o){let l=n[o];if(l)return l.endTime===void 0?n[r(n,l.time)+1]?.time:l.endTime}return{span:t,translit:i,lineEnd:s,findRange:a}})(hv),ba=Tn.span,bc=Tn.translit,al=Tn.lineEnd,uv=Tn.findRange,oi={lines:[],key:"",time:0,duration:0,playing:!1,trackId:""},_c=null,Mc="",rl=null;function cv(e,t){if(e===_c&&t===Mc&&rl)return rl;let i=e.map(r=>{let a=Number(r.t)||0,s=Number(r.duration),n={time:a,text:String(r.text||"")};return Number.isFinite(s)&&s>0&&(n.endTime=a+s),r.translation&&(n.translation=String(r.translation)),Array.isArray(r.characters)&&r.characters.length&&(n.words=r.characters.map(o=>{let l=Number(o.t),h=Number.isFinite(l)?l:a,c=Math.max(.05,Number(o.d)||.05);return{time:h,endTime:Math.max(h+.001,h+c),text:String(o.text||"")}})),n}).filter(r=>r.text).sort((r,a)=>r.time-a.time);return _c=e,Mc=t,rl=i,i}function An(e,t,i,r){let a=NaN,s=0,n="",o="",l=null,h=0,c=!1;function p(){Number.isFinite(a)&&r(null),a=NaN,s=0}function d(x){if(!x&&!t){p();return}let g=oi.lines;if(!Array.isArray(g)||!g.length){p();return}let m=Number(oi.time);if(!Number.isFinite(m)){p();return}let _=cv(g,oi.key),w=performance.now()/1e3,M=s?w-s:1/60,E=oi.trackId,A=oi.key,v=Number(oi.duration)||0,b=!Number.isFinite(a)||n!==E||o!==A||l!==_||m<a-.07||Math.abs(m-a)>Math.max(.72,M*4);a=m,s=w,n=E,o=A,l=_;let C=uv(_,m),O=al(_,C.first)??(v>0?v:1/0),L=C.last+1,z=Math.min(_[L]?_[L].time:1/0,O+.35);r({projection:x||null,lines:_,index:m<z?C.first:-1,nextIndex:L<_.length?L:-1,width:x?.width??i.clientWidth,height:x?.height??i.clientHeight,trackId:E,time:m,end:O,dt:Math.min(.12,M),playing:!!oi.playing,reducedMotion:!!t,reset:b,titleFallback:!1})}if(!t)return e.on("christmas-projection",d);let u=null,f=()=>{c||(d(u),h=requestAnimationFrame(f))};return h=requestAnimationFrame(f),()=>{c=!0,cancelAnimationFrame(h)}}var ls=null;function Sc(e,t,i){return{type:e,props:t?Object.assign({},t):{},key:i===void 0?null:i}}var Xi={jsx:Sc,jsxs:Sc,Fragment:"__fragment__"},ui={useRef(e){return ls.useRef(e)},useLayoutEffect(e,t){ls.effect(e,t,!0)},useEffect(e,t){ls.effect(e,t,!1)}};function dv(e,t){if(!e||!t||e.length!==t.length)return!0;for(let i=0;i<e.length;i++)if(!Object.is(e[i],t[i]))return!0;return!1}function wc(e,t,i){for(let[r,a]of Object.entries(t||{}))if(!(r==="children"||r==="ref")){if(r.startsWith("on")&&typeof a=="function"){e.addEventListener(r.slice(2).toLowerCase(),a);continue}if(r==="style"&&a&&typeof a=="object"){for(let[s,n]of Object.entries(a))e.style[s]=n;continue}if(r==="className"){i?e.setAttribute("class",a):e.className=a;continue}if(r==="hidden"){e.hidden=!!a;continue}if(r==="strokeWidth"){e.setAttribute("stroke-width",a);continue}if(r==="strokeLinecap"){e.setAttribute("stroke-linecap",a);continue}if(r==="strokeLinejoin"){e.setAttribute("stroke-linejoin",a);continue}a==null||a===!1||(a===!0?e.setAttribute(r,""):e.setAttribute(r,String(a)))}}function hs(e){if(e==null||e===!1)return document.createComment("");if(typeof e=="string"||typeof e=="number")return document.createTextNode(String(e));if(Array.isArray(e)){let s=document.createDocumentFragment();for(let n of e)s.appendChild(hs(n));return s}if(typeof e.type=="function")return hs(e.type(e.props||{}));let t=e.type,i=t==="svg"||t==="path"||t==="g"||t==="circle",r=i?document.createElementNS("http://www.w3.org/2000/svg",t):document.createElement(t);wc(r,e.props,i);let a=e.props?.children;if(a!=null){let s=Array.isArray(a)?a:[a];for(let n of s)r.appendChild(hs(n))}return r}function Tc(e,t,i){let r=[],a=0,s=null,n=i,o=[],l=[],h={useRef(u){let f=a++;return r[f]||(r[f]={current:u}),r[f]},effect(u,f,x){let g=a++,m=r[g],_=m&&m.effectDeps,w=m&&m.cleanup,M=!m||dv(_,f);r[g]={kind:"effect",effectDeps:f?f.slice():null,cleanup:w,fn:u,prevCleanup:w},M&&(x?o:l).push(r[g])}};function c(u){for(let f of u){typeof f.prevCleanup=="function"&&f.prevCleanup();let x=f.fn();f.cleanup=typeof x=="function"?x:void 0,f.prevCleanup=void 0}u.length=0}function p(u){n=u,a=0,o=[],l=[],ls=h;let f;try{f=e(n)}finally{ls=null}s||(s=document.createElement(f.type||"div"),wc(s,f.props,!1),f.props.ref&&typeof f.props.ref=="object"&&(f.props.ref.current=s),t.appendChild(s)),c(o),c(l)}function d(){for(let u=r.length-1;u>=0;u--){let f=r[u];if(f&&typeof f.cleanup=="function"){try{f.cleanup()}catch(x){console.warn("[ChristmasStarRiver] \u6B4C\u8BCD\u6E05\u7406\u5F02\u5E38",x)}f.cleanup=null}}r.length=0,s&&(s.remove(),s=null)}return p(n),{get element(){return s},update(u){p(u)},unmount:d}}function pv(e,t,i,r,a,s={x:0,y:0,depth:0,facing:0,pixelsPerUnit:0,reveal:0}){let n=e.viewProjection,o=t*n[3]+i*n[7]+r*n[11]+n[15];s.depth=o;let l=o>.5?1/o:0;s.x=(1+(t*n[0]+i*n[4]+r*n[8]+n[12])*l)*e.width/2,s.y=(1-(t*n[1]+i*n[5]+r*n[9]+n[13])*l)*e.height/2;let h=e.cameraX-t,c=e.cameraZ-r;return s.facing=(t*h+r*c)/Math.max(1e-6,Math.hypot(t,r)*Math.hypot(h,c)),s.pixelsPerUnit=e.focalLengthPx*l,s.reveal=l>0?a:0,s}function Aa(e,t,i,r,a){return pv(e,t,i,r,1,a)}function Wc(e,t,i){for(let r=0;r<e.length;r++){let a=e[r],s=a.endTime??e[r+1]?.time??t??i;a.endTime=s!==void 0&&Number.isFinite(s)?Math.max(a.time+.05,s):a.time+.05}return e}function Vr(e,t){return Wc(ba(e),e.endTime,t)}function mv(e,t){return Wc(bc(e),e.endTime,t)}function ar(e,t,i){let r=pt((i-e)/(t-e));return r*r*r*(r*(r*6-15)+10)}function Wr(e,t,i,r){let a=e.time,s=e.endTime??a+.05;if(r)return{sung:+(t>=a),crest:0,lift:0};let n=Math.max(.06,s-a),o=i?.015:Math.min(.075,.3*n),l=pt(.48*n,.15,.34),h=ar(a-o,a+l,t),c=ar(a-o,a+Math.min(l,.22),t),p=1-ar(s-.05,s+.26,t);return{sung:h,crest:h>.003?c*p*.92:0,lift:ar(a,a+.09,t)*(1-ar(s,s+.18,t))}}function Cr(e,t){let i=e.createElement("span");return i.className="christmas-lyric-glyph",i.textContent=t,i.dataset.ink=t,{node:i,sung:-1,crest:-1,lift:-1}}function xr(e,t,i,r,a){if(e.sung===0&&e.crest===0&&e.lift===0&&i<t.time-.075)return 0;if(e.sung===100&&e.crest===0&&e.lift===0&&i>=Math.max((t.endTime??t.time+.05)+.26,t.time+.34))return 1;let s=Wr(t,i,r,a),n=Math.round(s.sung*100),o=Math.round(s.crest*100),l=Math.round(s.lift*100);return n!==e.sung&&(e.node.style.setProperty("--sung",n+"%"),n>0?e.node.dataset.lit="1":delete e.node.dataset.lit,e.sung=n),o!==e.crest&&(e.node.style.setProperty("--crest",o+"%"),e.crest=o),l!==e.lift&&(e.node.style.setProperty("--lyric-lift",String(l/100)),l>0?e.node.dataset.lifting="1":delete e.node.dataset.lifting,e.lift=l),s.sung}function fv(e,t,i,r){return i<e?0:r?1:!Number.isFinite(t)||t<=e?ar(e,e+.34,i):ar(0,1.45,pt((i-e)/(t-e))*1.9425)}function yr(e,t,i,r,a){let s=Math.round(fv(t.time,i,r,a)*100)+"%";e.style.getPropertyValue("--line-sung")!==s&&e.style.setProperty("--line-sung",s)}var gv=new Set(["\u7EAF\u97F3\u4E50\u8BF7\u6B23\u8D4F","\u6682\u65E0\u6B4C\u8BCD","\u6682\u65E0\u6B4C\u8BCD\u656C\u8BF7\u671F\u5F85","\u6B64\u6B4C\u66F2\u4E3A\u6CA1\u6709\u586B\u8BCD\u7684\u7EAF\u97F3\u4E50\u8BF7\u60A8\u6B23\u8D4F"]);function gl(e){if(typeof e!="string")return"";let t=e.replace(/\s+/g," ").trim();if(!t)return"";let i=t.replace(/[\s/\\—\-_~～·•,，.。!！?？:：;；'"“”‘’()（）[\]【】<>《》]/g,"");return!i||gv.has(i)?"":t}function vv(e,t,i=e.length){let r=e[t];if(!r)return"";let a=r.text.replace(/\s+/g," ").trim().toLocaleLowerCase(),s=gl(r.translation);if(s&&s.toLocaleLowerCase()!==a)return s;let n=Math.min(e.length,Math.max(t+1,i));for(let o=t+1;o<n&&e[o].time===r.time;o++){let l=gl(e[o].text);if(l&&l.toLocaleLowerCase()!==a)return l}return""}function ms(e,t,i=e.length,r="translation",a){if(r==="off")return{text:"",spans:[]};if(r==="translation")return{text:vv(e,t,i),spans:[]};let s=e[t];if(!s||typeof s.transliteration!="string")return{text:"",spans:[]};let n=s.transliteration.trim(),o=gl(n);if(!o)return{text:"",spans:[]};let l=mv(s,a);return l.length>0?{text:n,spans:l}:{text:o,spans:[]}}function Pa(e,t,i){if(t.length>0){let s=t[0].time,n=t[t.length-1].endTime??e.endTime??i??s+.6;return{start:s,end:Number.isFinite(n)?Math.max(s+.08,n):s+3.2}}let r=e.time,a=e.endTime??i;return{start:r,end:a!==void 0&&Number.isFinite(a)?Math.max(r+.08,a):r+3.2}}function fs(e,t,i,r){let a=Pa(e,t,i);if(r<=a.start)return 0;if(r>=a.end)return 1;if(!t.length)return pt((r-a.start)/Math.max(.08,a.end-a.start));let s=0;for(let o=0;o<t.length;o++)s+=Math.max(1,t[o].end-t[o].start);let n=0;for(let o=0;o<t.length;o++){let l=t[o],h=Math.max(1,l.end-l.start),c=l.time,p=Math.max(c+.04,l.endTime??t[o+1]?.time??a.end);if(r<=c)return pt(n/s);if(r<p)return pt((n+h*pt((r-c)/(p-c)))/s);n+=h}return 1}var yv=/\s+|[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}]|[^\s\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}]+/gu;function xl(e,t,i,r,a){let s=Math.max(1,Array.from(i).length),n=(h,c)=>{let p=Ac(h),d=c;for(let u of p){let f=Array.from(u).length,x=pt((d+f*.5)/s,0,1);if(d+=f,/^\s+$/.test(u))t.append(e.createTextNode(u));else{let g=Cr(e,u);g.node.dataset.subInk="",t.append(g.node),a.push({ink:g,u:x})}}};if(!r.length){n(i,0);return}let o=0,l=0;for(let h of r){if(h.start>o){let p=i.slice(o,h.start);n(p,l),l+=Array.from(p).length}let c=i.slice(h.start,h.end);for(let p of Ac(c)){let d=Array.from(p).length,u=pt((l+d*.5)/s,0,1);if(l+=d,/^\s+$/.test(p))t.append(e.createTextNode(p));else if(p){let f=Cr(e,p);f.node.dataset.subInk="",t.append(f.node),a.push({ink:f,u,span:h})}}o=Math.max(o,h.end)}o<i.length&&n(i.slice(o),l)}function _l(e,t,i,r,a,s){for(let n=0;n<e.length;n++){let o=e[n];o.span?xr(o.ink,o.span,a,n===0,s):Sl(o.ink,o.u,t,i,r,a,s)}}function Ac(e){return e.match(yv)??(e?[e]:[])}function Ml(e,t,i,r,a,s){if(s)return{sung:+(a>=i),crest:0,lift:0};if(a<=i-.04)return{sung:0,crest:0,lift:0};if(a>=r+.32)return{sung:1,crest:0,lift:0};let n=.24,o=pt(t),l=pt(e),h=-.24+o*1.48,c=ar(l-n,l+n,h),p=ar(i-.03,i+.14,a)*(1-ar(r-.04,r+.28,a)),d=Math.abs(h-l)/(n*1.45),u=d<1?(1-d*d)**2:0;return{sung:c,crest:c>.004?u*p*.76:0,lift:u*p*.48}}function Sl(e,t,i,r,a,s,n){if(e.sung===0&&e.crest===0&&e.lift===0&&s<=r-.05)return 0;if(e.sung===100&&e.crest===0&&e.lift===0&&s>=a+.34)return 1;let o=Ml(t,i,r,a,s,n),l=Math.round(o.sung*100),h=Math.round(o.crest*100),c=Math.round(o.lift*100);return l!==e.sung&&(e.node.style.setProperty("--sung",l+"%"),l>0?e.node.dataset.lit="1":delete e.node.dataset.lit,e.sung=l),h!==e.crest&&(e.node.style.setProperty("--crest",h+"%"),e.crest=h),c!==e.lift&&(e.node.style.setProperty("--lyric-lift",String(c/100)),c>0?e.node.dataset.lifting="1":delete e.node.dataset.lifting,e.lift=c),o.sung}var ps=[0,1,1.8,2.8,4.2,6,8.5,11.5,15.5,21,28];function Xc(e){if(!(e>=.32))return 0;let t=Math.min(30,e*1.72),i=1,r=Math.abs(t-ps[1]);for(let a=2;a<ps.length;a++){let s=Math.abs(t-ps[a]);s<r&&(r=s,i=a)}return i}var xv=.665;function Ec(e,t,i){return pt(Math.min(t*.036,e*.031),16,30)*i.flightLyricSize}function _v(e,t,i,r,a){return a.x=e[0]*t+e[4]*i+e[8]*r+e[12],a.y=e[1]*t+e[5]*i+e[9]*r+e[13],a.z=e[2]*t+e[6]*i+e[10]*r+e[14],a}function Mv(e,t,i,r,a){let s=t-e[12],n=i-e[13],o=r-e[14];return a.x=e[0]*s+e[1]*n+e[2]*o,a.y=e[4]*s+e[5]*n+e[6]*o,a.z=e[8]*s+e[9]*n+e[10]*o,a}var Sv={x:0,y:0,z:0};function Ei(e,t,i,r,a,s={x:0,y:0,depth:0}){let n=_v(e,a.x,a.y,a.z,Sv),o=-n.z;return s.depth=o,s.x=i/2+t*n.x/o,s.y=r/2-t*n.y/o,s}function wa(e,t,i,r,a,s,n,o={x:0,y:0,z:0}){return Mv(e,(a-i/2)*n/t,-(s-r/2)*n/t,-n,o)}function vl(e){return{right:{x:e[0],y:e[4],z:e[8]},up:{x:e[1],y:e[5],z:e[9]},back:{x:e[2],y:e[6],z:e[10]}}}var bv={x:0,y:0,z:0},wv={x:0,y:0,z:0};function Cc(e,t,i){return i.x=e[0]*t.x+e[4]*t.y+e[8]*t.z,i.y=e[1]*t.x+e[5]*t.y+e[9]*t.z,i.z=e[2]*t.x+e[6]*t.y+e[10]*t.z,i}function gs(e,t,i,r,a=Array(16).fill(0)){let s=Cc(e,t,bv),n=Cc(e,i,wv),o=s.y*n.z-s.z*n.y,l=s.z*n.x-s.x*n.z,h=s.x*n.y-s.y*n.x;return a[0]=s.x*r,a[1]=-s.y*r,a[2]=s.z*r,a[3]=0,a[4]=-n.x*r,a[5]=n.y*r,a[6]=-n.z*r,a[7]=0,a[8]=o,a[9]=-l,a[10]=h,a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,a}function jc(e){let t=i=>Math.round(i*1e4)/1e4;return`${t(e[0])},${t(e[1])},${t(e[2])},0,${t(e[4])},${t(e[5])},${t(e[6])},0,${t(e[8])},${t(e[9])},${t(e[10])},0,0,0,0,1`}function In(e,t,i){return`translate3d(${Math.round(e*50)/50}px,${Math.round(t*50)/50}px,0) translate(-50%,-50%) matrix3d(${jc(i)})`}function Tv(e,t,i=!1){return e.map((r,a)=>{let s=r.time,n=e[a+1];if(!i)return{start:s,vocalEnd:r.vocalEnd,appear:a?Math.max(e[a-1].time,s-t):s-t,release:n?Math.min(n.time+.25,r.vocalEnd+1.2):r.vocalEnd+.9};let o=a?Math.max(e[a-1].time,s-t):Math.min(0,s-t),l=n?Math.max(s,n.time-t):1/0,h=n?Math.min(n.time+.25,Math.max(r.vocalEnd+1.2,n.time-.12,l+.25)):1/0;return{start:s,vocalEnd:r.vocalEnd,appear:o,release:h}})}function Rc(e,t,i,r={alpha:0,blur:0}){let a=lt(0,i.flightFade,t-e.appear),s=lt(-.15,.35,t-e.start),n=lt(0,i.flightFade,t-e.release);return r.alpha=bt(.48*a,1,s)*(1-n),r.blur=i.flightFocusBlur*(bt(2.2,.75,a)*(1-s)+6*n),r}function Av(e,t,i,r={alpha:0,blur:0,dy:0,dz:0}){let a=Math.max(.25,i.flightFade),s=lt(.09,.09+a*.86,t-e.appear),n=lt(-.16,.32,t-e.start),o=lt(.03,.03+a*.86,t-e.release);return r.alpha=s*bt(.56,.96,n)*(1-o),r.blur=i.flightFocusBlur*(bt(2,.45,s)*(1-n)+5.2*o),r.dy=(1-s)*4.5-1.2*o,r.dz=-3.6*i.flightWordDepth,r}function Ea(e,t,i){let r=Math.cos(i),a=Math.sin(i),s=1-r,n=t.x*e.x+t.y*e.y+t.z*e.z,o=t.y*e.z-t.z*e.y,l=t.z*e.x-t.x*e.z,h=t.x*e.y-t.y*e.x;return{x:e.x*r+o*a+t.x*n*s,y:e.y*r+l*a+t.y*n*s,z:e.z*r+h*a+t.z*n*s}}function sl(e,t,i,r=.14){let a=i-t;if(a<=0)return t;let s=Math.min(r*a,a*.5);return s<=0?pt(e,t,i):e>i-s?i-s+s*(1-Math.exp(-(e-(i-s))/s)):e<t+s?t+s-s*(1-Math.exp(-(t+s-e)/s)):e}function Pc(e,t,i){let r=lt(-.25,.3,t-e.start),a=lt(0,i.flightFade,t-e.release),s=bt(bt(1.12,.9,r),.94,a),n=bt(bt(1.55,1.12,r),1.18,a),o=(1-i.flightSizeLock)**2;return{lo:s*(.15/s)**o,hi:n*(6/n)**o}}function qc(e,t,i,r){let a=e.y*t.z-e.z*t.y,s=e.z*t.x-e.x*t.z,n=e.x*t.y-e.y*t.x,o=pt(a*i.x+s*i.y+n*i.z,-1,1),l=Math.acos(o),h=Math.max(0,r)*Math.PI/180;if(l<=h)return{right:e,up:t};let c=s*i.z-n*i.y,p=n*i.x-a*i.z,d=a*i.y-s*i.x,u=Math.hypot(c,p,d),f=u>1e-6?{x:c/u,y:p/u,z:d/u}:t,x=l-h;return{right:Ea(e,f,x),up:Ea(t,f,x)}}function Yc(e,t,i,r){let a=e.y*t.z-e.z*t.y,s=e.z*t.x-e.x*t.z,n=e.x*t.y-e.y*t.x,o=Math.hypot(a,s,n);if(o<1e-6)return{right:e,up:t};let l={x:a/o,y:s/o,z:n/o},h=l.x*i.x+l.y*i.y+l.z*i.z,c=i.x-l.x*h,p=i.y-l.y*h,d=i.z-l.z*h,u=Math.hypot(c,p,d);if(u<1e-4)return{right:e,up:t};let f={x:c/u,y:p/u,z:d/u},x=t.y*f.z-t.z*f.y,g=t.z*f.x-t.x*f.z,m=t.x*f.y-t.y*f.x,_=Math.atan2(l.x*x+l.y*g+l.z*m,t.x*f.x+t.y*f.y+t.z*f.z),w=Math.max(0,r)*Math.PI/180;if(Math.abs(_)<=w)return{right:e,up:t};let M=_-Math.sign(_)*w;return{right:Ea(e,l,M),up:Ea(t,l,M)}}function Ev(e,t,i){let r=lt(-.25,.3,t-e.start);return bt(Math.min(i,.84)*.88,i,r)}function Ic(e,t,i,r,a,s){let n=t>0?Math.max(0,e-r):t<0?Math.max(0,i-e):0;return e+s*(1-lt(0,a,n))*t}var Cv=[0,-18,10,-8,16,-12],Zc=e=>e>=1?1:bt(1-Math.exp(-7*e)*(Math.cos(9*e)+7/9*Math.sin(9*e)),1,lt(.85,1,e));function Rv(e,t,i,r,a={alpha:0,blur:0,scale:1,z:0,flip:0,emphasis:0}){let s=Math.max(.05,(e.endTime??e.time+.4)-e.time),n=pt(s*.6,.18,.42),o=t-e.time;if(o<=0)return a.alpha=.22,a.blur=1.5,a.scale=.92,a.z=-26*r.flightWordDepth,a.flip=18*r.flightPop,a.emphasis=0,a;let l=pt(o/n,0,1),h=Zc(l),c=Math.sin(Math.PI*l)*(1-l)*1.72*.1*r.flightPop,p=r.flightEmphasis*lt(0,.12,o)*(1-lt(0,.2,o-s)),d=s>.8?.02*Math.sin(o*3+i)*p:0;return a.alpha=bt(.22,1,lt(0,.6,l)),a.blur=1.5*(1-lt(0,.8,l)),a.scale=(bt(.92,1,h)+c)*(1+.16*p+d),a.z=bt(-26*r.flightWordDepth,0,h)+14*p,a.flip=18*r.flightPop*(1-h),a.emphasis=p,a}function Pv(e,t,i,r,a={alpha:1,blur:0,drift:0}){let s=lt(0,r.flightFade*.7,t-i-e*.06);return a.alpha=1-s,a.blur=r.flightFocusBlur*6*s,a.drift=s,a}function Lc(e,t,i,r,a,s={R:0,sigma:1,sag:0,flat:!0}){let n=(i%2+2)%2==0?1:-1;if(e<=1||t<=1)return s.R=0,s.sigma=n,s.sag=0,s.flat=!0,s;let o=a.flightArc*r*pt(.16+e/t*.045,.22,.78);if(o<.001)return s.R=0,s.sigma=n,s.sag=0,s.flat=!0,s;let l=e/o;return s.R=l,s.sigma=n,s.sag=l*(1-Math.cos(o*.5)),s.flat=!1,s}function Iv(e,t,i,r={dx:0,dy:0,rot:0,z:0}){if(t.flat||t.R<=0)return r.dx=0,r.dy=0,r.rot=0,r.z=0,r;let a=e/t.R,s=t.R*(1-Math.cos(a));return r.dx=t.R*Math.sin(a)-e+(t.sigma<0?.06*e*Math.abs(a):0),r.dy=t.sigma*(s-t.sag*.5),r.rot=t.sigma*a,r.z=-.55*i.flightArcDepth*s,r}function Lv(e,t,i){return .55+.45*lt(-.2,.45,t-e.start)+.35*lt(0,i.flightFade*.7,t-e.release)}function Dv(e,t,i,r,a={slide:0,lift:0,curl:0}){let s=Math.max(.05,(e.endTime??e.time+.4)-e.time),n=pt(s*.6,.18,.42),o=t-e.time,l=r.flightPop;if(o<=0)return a.slide=-.38*l,a.lift=-.12,a.curl=14*l,a;let h=pt(o/n,0,1),c=Zc(h),p=r.flightEmphasis*lt(0,.12,o)*(1-lt(0,.2,o-s));return a.slide=-.38*l*(1-c),a.lift=-.12*(1-c)+.1*l*Math.sin(Math.PI*h)*(1-h)*1.72+.18*p+.03*Math.sin(t*2.1-i*.55)*lt(0,.6,o-s),a.curl=14*l*(1-c),a}function Nv(e,t,i,r,a,s,n={dy:0,dz:0,rotY:0,rotZ:0}){let o=s.flightWave;if(!(o>1e-4)||!(i>1))return n.dy=0,n.dz=0,n.rotY=0,n.rotZ=0,n;let l=.46/i,h=e*l-a*3.5+r*.65,c=Math.sin(h)*.72+Math.sin(h*1.7+.8)*.28,p=Math.cos(h)*.72+1.7*Math.cos(h*1.7+.8)*.28,d=.24*i*o,u=.15*i*o;return n.dz=c*d,n.dy=c*u,n.rotY=pt(-Math.atan(d*l*p)*180/Math.PI*.72,-11,11),n.rotZ=pt(Math.atan(u*l*p)*180/Math.PI*.9,-9,9),n}function Uv(e,t){let i=e.length,r=Array(i).fill(0);if(i<=1)return r;let a=Array.from({length:i},(n,o)=>o).sort((n,o)=>e[n].rank-e[o].rank||n-o),s=[];for(let n of a){let o=e[n];if(o.rank===0){s.push({cx:o.cx,cy:o.cy,hw:o.hw,hh:o.hh});continue}let l=c=>{for(let p of s)if(Math.abs(o.cx-p.cx)<o.hw+p.hw&&Math.abs(c-p.cy)<o.hh+p.hh+t-1e-6)return p;return null},h=o.cy;for(let c=0;c<s.length+1;c++){let p=!1;for(let d of s){if(Math.abs(o.cx-d.cx)>=o.hw+d.hw)continue;let u=h-d.cy,f=o.hh+d.hh+t;if(Math.abs(u)<f-1e-6){let x=Math.abs(u)>1e-6?Math.sign(u):o.rank===1?1:-1;h+=x*(f-Math.abs(u)),p=!0}}if(!p)break}if(l(h)){let c=g=>{let m=o.cy;for(let _=0;_<=s.length;_++){let w=!1;for(let M of s){if(Math.abs(o.cx-M.cx)>=o.hw+M.hw)continue;let E=o.hh+M.hh+t;Math.abs(m-M.cy)<E-1e-6&&(m=M.cy+g*E,w=!0)}if(!w)break}return m},p=c(1),d=c(-1),u=o.rank===1,f=Math.abs(p-o.cy),x=Math.abs(d-o.cy);h=Math.abs(f-x)<1e-6?u?p:d:f<x?p:d}r[n]=h-o.cy,s.push({cx:o.cx,cy:h,hw:o.hw,hh:o.hh})}return r}function Fv(e,t,i,r){let a=Math.round(e);return a>=1?a===3&&i>=3?3:a===2&&i>=2?2:1:i<3||r<6||[1,2,3][t%3]===3&&i<3?1:[1,2,3][t%3]}var Dc=/[，,。\.！!？?；;、—…~～\s།་]$/,Bv=/[，,。\.！!？?；;、—…།]$/,Ov=/་$/,kv=/^[་།]/,zv=/^[的了着过吗呢吧啊呀哦么地得]/,Gv=/^[起到住成出下上来去掉开]/,Hv=/^[也却但而就又再才还把被让给向从]/,Vv=/[A-Za-z0-9'’]$/,Wv=/^[A-Za-z0-9'’]/,Xv=/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}]/u,jv=new RegExp("\\p{Mn}","u");function Bn(e){let t=0;for(let i of e)jv.test(i)||(/\s/.test(i)?t+=.32:Xv.test(i)?t+=1:/[.,!?;:'"’‘`ilI1|]/.test(i)?t+=.36:t+=.56);return t}function Jc(e){let t=e.length,i=Array(t+1).fill(0),r=Array(t+1).fill(0),a="";for(let l=0;l<t;l++)i[l+1]=i[l]+Bn(e[l].text),a+=e[l].text,r[l+1]=a.length;let s=new Set;if(Ln&&a.length>0)for(let l of Ln.segment(a))s.add(l.index);let n=Array(t).fill(0),o=Array(t).fill(!1);for(let l=1;l<t;l++){let h=e[l-1],c=e[l],p=h.text,d=c.text,u=p.trim(),f=d.trim(),x=0;Vv.test(p)&&Wv.test(d)&&(o[l]=!0,x-=120),Bv.test(u)?x+=9:(/\s$/.test(p)||u===""||Ov.test(u))&&(x+=3.2),f===""&&(x-=6),kv.test(f)&&(x-=8),zv.test(f)&&(x-=5.2),Gv.test(f)&&(x-=2.4),Hv.test(f)&&(x+=2.6);let g=c.time-(h.endTime??h.time);g>.06&&(x+=Math.min(5.5,g*8.5)),s.size>0&&(s.has(r[l])?x+=3.6:!/\s/.test(p)&&!/\s/.test(d)&&(x-=4.2)),n[l]=x}return{cumW:i,scores:n,hardBad:o}}function Hr(e,t,i){let r="";for(let a=t;a<i;a++)r+=e[a].text;return Math.max(.6,Bn(r.trim()))}function Kc(e,t){let i=e.length;if(i===0)return[];if(t<=1||i<2)return[{start:0,end:i,widthEm:Hr(e,0,i)}];let{cumW:r,scores:a,hardBad:s}=Jc(e),n=Math.max(.6,r[i]),o=[];for(let u=1;u<i;u++)s[u]||o.push(u);let l=o.length?o:Array.from({length:i-1},(u,f)=>f+1);if(t===2||l.length<2){let u=l[0],f=-1/0;for(let x of l){let g=r[x],m=n-g,_=g/n,w=a[x]-Math.abs(_-.48)*7.5;g<1.55&&(w-=(1.55-g)*14),m<1.55&&(w-=(1.55-m)*14),w>f&&(f=w,u=x)}return[{start:0,end:u,widthEm:Hr(e,0,u)},{start:u,end:i,widthEm:Hr(e,u,i)}]}let h=l[0],c=l[1],p=-1/0,d=n/3;for(let u=0;u<l.length-1;u++){let f=l[u],x=r[f];if(!(x<1.15&&n>=5))for(let g=u+1;g<l.length;g++){let m=l[g],_=r[m]-x,w=n-r[m],M=a[f]+a[m],E=(Math.abs(x-d)+Math.abs(_-d)+Math.abs(w-d))/n;M-=E*6,x<1.65&&(M-=(1.65-x)*16),_<1.65&&(M-=(1.65-_)*16),w<1.65&&(M-=(1.65-w)*16),Dc.test(e[f-1].text)&&Dc.test(e[m-1].text)&&(M+=1.5),M>p&&(p=M,h=f,c=m)}}return[{start:0,end:h,widthEm:Hr(e,0,h)},{start:h,end:c,widthEm:Hr(e,h,c)},{start:c,end:i,widthEm:Hr(e,c,i)}]}var qv=[{dir:1,scales:[.9,1.12],z:[-12,14],stride:1.16},{dir:-1,scales:[1.09,.91],z:[11,-11],stride:1.14},{dir:1,scales:[1.07,.92],z:[9,-12],stride:1.2},{dir:-1,scales:[.9,1.11],z:[-11,14],stride:1.18}],Yv=[{kind:"cascade",dir:1,scales:[.9,1.12,.96],z:[-12,14,-2],strides:[.92,1.28]},{kind:"counter",dir:1,scales:[.94,1.09,.92],z:[-6,14,-12],strides:[1.26,-.58]},{kind:"cascade",dir:-1,scales:[.89,1.03,1.11],z:[-13,2,14],strides:[1.22,.9]},{kind:"cascade",dir:1,scales:[.88,1,1.12],z:[-14,2,15],strides:[.86,1.34]}];function Zv(e,t){if(!e.length)return[];let i=e.reduce((m,_)=>m+Bn(_.text),0),r=Jc(e).hardBad.slice(1).filter(m=>!m).length,a=Kc(e,e.length<3||i<3.6||r<1?1:i>=10.2&&r>=2&&e.length>=4?3:2);if(a.length===1)return[{start:a[0].start,end:a[0].end,xEm:0,scale:1,z:0,widthEm:a[0].widthEm}];let s=(t%4+4)%4,n,o,l=Array(a.length).fill(0),h=Array(a.length).fill(0);if(a.length===2){let m=qv[s];n=m.scales,o=m.z,h[0]=a[0].widthEm*n[0],h[1]=a[1].widthEm*n[1];let _=Math.max(1.55,.42*h[0])*m.stride,w=Math.max(1.3,.36*h[1])*m.stride;if(m.dir>0){let M=Math.max(_,h[0]+w-h[1]);h[0]>1.6&&(M=Math.min(M,h[0]-.42)),l[0]=0,l[1]=M}else{let M=h[0],E=Math.min(M-w,-_+h[1]);h[0]>1.6&&(E=Math.max(E,.42)),l[0]=0,l[1]=E-h[1]}}else{let m=Yv[s];n=m.scales,o=m.z;for(let _=0;_<3;_++)h[_]=a[_].widthEm*n[_];if(l[0]=0,m.kind==="counter"){let _=Math.min(Math.max(1.6,.44*h[0])*m.strides[0],Math.max(1.4,h[0]-.4));l[1]=Math.max(_,h[0]+1.15-h[1]),l[1]=Math.min(l[1],h[0]-.4);let w=l[1]+h[1]*.5,M=h[0]*.5;l[2]=bt(M,w,.58)+.45-h[2]*.5}else if(m.dir>0)for(let _=1;_<3;_++){let w=m.strides[_-1],M=Math.max(1.25,.32*h[_-1])*w,E=Math.max(1,.28*h[_])*w,A=l[_-1]+h[_-1],v=Math.max(l[_-1]+M,A+E-h[_]);h[_-1]>1.5&&(v=Math.min(v,A-.48)),l[_]=v}else for(let _=1;_<3;_++){let w=m.strides[_-1],M=Math.max(1.25,.32*h[_])*w,E=Math.max(1,.28*h[_-1])*w,A=l[_-1]+h[_-1],v=Math.min(A-E,l[_-1]-M+h[_]);h[_-1]>1.5&&(v=Math.max(v,l[_-1]+.48)),l[_]=v-h[_]}}let c=1/0,p=-1/0,d=0;for(let m=0;m<a.length;m++)c=Math.min(c,l[m]),p=Math.max(p,l[m]+h[m]),d=Math.max(d,h[m]);let u=(c+p)*.5,f=p-c,x=14.2,g=f>x?pt((x-d)/Math.max(.01,f-d),.42,1):1;return a.map((m,_)=>({start:m.start,end:m.end,xEm:(l[_]+h[_]*.5-u)*g,scale:n[_],z:o[_],widthEm:h[_]}))}function Jv(e,t,i){return t.length?e===3?Zv(t,i):e===2||t.reduce((r,a)=>r+Bn(a.text),0)>12.5&&t.length>=2?Kc(t,2).map(r=>({...r,xEm:0,scale:1,z:0})):[{start:0,end:t.length,xEm:0,scale:1,z:0,widthEm:Hr(t,0,t.length)}]:[]}var Kv=[.92,1.38,1.82],$v=[-3.5,4,-1.5,5.5,-4.5,2.5],Qv=[-.26,.25,-.16,.28,-.22,.18];function e1(e,t,i,r,a,s,n=0){let o=(a%6+6)%6,l=vl(r),h=Math.max(24,Math.hypot(e,i)),c=Math.atan2(e,i),p=t-l.back.y*h,d=pt(s.flightSpread,0,1.5),u=pt(p-.05*h-s.flightHeight*38+$v[o]*d,18,78),f=pt((u-2.2)/96,.04,.9),x=38*Math.max(.03,1-f*.96)**.87,g=x+4.8+o%2*1.8,m=.35+.65*pt(d,0,1.3),_=c+n+Qv[o]*m,w={x:Math.sin(_)*g,y:u,z:Math.cos(_)*g},M={x:Math.cos(_),y:0,z:-Math.sin(_)},E=Math.hypot(.12,1),A={x:-.12*Math.sin(_)/E,y:1/E,z:-.12*Math.cos(_)/E},v=4+8*s.flightTilt,b=.8+2*s.flightTilt,C=qc(M,A,l.back,v),O=Yc(C.right,C.up,l.up,b);return{P:w,rightW:O.right,upW:O.up,rCanopy:x,rShell:g,yTree:u}}var t1=new Set("\u7684 \u4E86 \u7740 \u8FC7 \u5728 \u662F \u548C \u4E0E \u4E5F \u90FD \u5C31 \u624D \u53C8 \u8FD8 \u628A \u88AB \u8BA9 \u7ED9 \u5BF9 \u5411 \u4ECE \u5230 \u8FD9 \u90A3 \u4F60 \u6211 \u4ED6 \u5979 \u5B83 \u4EEC \u5417 \u5462 \u5427 \u554A \u5440 \u54E6 \u4E48 \u4E00\u4E2A \u6CA1\u6709 \u4EC0\u4E48 \u600E\u4E48 \u6211\u4EEC \u4F60\u4EEC \u4ED6\u4EEC \u81EA\u5DF1 \u4E0D\u662F \u5C31\u662F \u8FD8\u662F the and you your for with that this from have will just into over when what where they them then than were been".split(" ")),Ln=typeof Intl.Segmenter=="function"?new Intl.Segmenter("zh",{granularity:"word"}):null,Ca=typeof Intl.Segmenter=="function"?new Intl.Segmenter(void 0,{granularity:"grapheme"}):null,i1=/^[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}]+$/u;function r1(e){return e?Ca?Array.from(Ca.segment(e),t=>t.segment):Array.from(e):[]}function a1(e,t){if(t.length<=1||!Ca||!e)return[...t];let i=new Set([0,e.length]);for(let a of Ca.segment(e))i.add(a.index);let r=[];for(let a=0;a<t.length;a++){let s=t[a],n=r[r.length-1];if(n&&n.end===s.start&&!i.has(s.start)){let o=s.endTime!==void 0&&(n.endTime===void 0||s.endTime>n.endTime)?s.endTime:n.endTime;r[r.length-1]={...n,text:n.text+s.text,end:s.end,...o===void 0?{}:{endTime:o}}}else r.push(s)}return r}function s1(e){let t=[];if(Ln)for(let r of Ln.segment(e))r.isWordLike&&t.push({text:r.segment,start:r.index});else for(let r of e.matchAll(/[\p{Script=Han}]{1,2}|[A-Za-z]+/gu))t.push({text:r[0],start:r.index??0});let i=[];for(let{text:r,start:a}of t){if(t1.has(r.toLowerCase()))continue;let s=Array.from(r).length,n=0;i1.test(r)&&s>=2&&s<=4?n=s===2?1:.9:/^[A-Za-z]+$/.test(r)&&s>=4&&(n=s===4?.6:.8),n&&i.push({text:r,start:a,end:a+r.length,score:n})}return i}var En=e=>e.reduce((t,i)=>!t||i.score>t.score?i:t,null);function n1(e,t,i,r,a){if(a<=0)return[];let s=e.text,n=Math.max(1,s.length);if((Ca?Array.from(Ca.segment(s)).length:Array.from(s).length)<4)return[];let o=s1(s).filter(d=>d.text!==s.trim());if(!o.length)return[];let l=d=>(d.start+d.end)/2/n,h=r%2?1:-1,c=[];if(a>=2){let d=En(o.filter(f=>l(f)<=.6)),u=En(o.filter(f=>l(f)>=.4&&f!==d&&f.text!==d?.text&&(!d||f.start>=d.end||f.end<=d.start)));d&&c.push({token:d,side:-1}),u&&c.push({token:u,side:1})}if(c.length<1){let d=En(o);d&&c.push({token:d,side:h})}if(a>=3&&c.length<3){let d=c.map(f=>f.token),u=En(o.filter(f=>!d.some(x=>x===f||x.text===f.text||f.start<x.end&&f.end>x.start)));u&&c.push({token:u,side:c.length%2?1:-1})}let p=Number.isFinite(i)?i-e.time:NaN;return c.map(({token:d,side:u})=>{let f=t.filter(m=>m.start<d.end&&m.end>d.start);if(f.length){let m=f[f.length-1];return{text:d.text,side:u,time:f[0].time,endTime:m.endTime??m.time+.4,timed:!0}}let x=Number.isFinite(p)?e.time+d.start/n*p:e.time,g=Number.isFinite(p)?e.time+d.end/n*p:e.time+.4;return{text:d.text,side:u,time:x,endTime:g,timed:!1}})}var nl=Math.PI/180;function o1(e,t,i=0){return{cx:0,cy:36+e.ringOffsetY*60,cz:0,radius:52*e.ringRadius*(1+.05*e.ringPulse*Er(i)),fontW:4*e.ringLyricSize,az:t+e.ringOffsetX*150*nl,pitch:e.ringOpen*115*nl,tilt:e.ringTilt*nl}}function ol(e,t,i,r,a){let s=Math.cos(e.pitch),n=Math.sin(e.pitch),o=i*s-r*n,l=i*n+r*s,h=Math.cos(e.tilt),c=Math.sin(e.tilt),p=t*h-o*c,d=t*c+o*h,u=Math.cos(e.az),f=Math.sin(e.az);return a.x=p*u+l*f,a.y=d,a.z=-p*f+l*u,a}function ll(e,t,i={p:{x:0,y:0,z:0},tangent:{x:0,y:0,z:0},up:{x:0,y:0,z:0}}){return ol(e,Math.sin(t)*e.radius,0,Math.cos(t)*e.radius,i.p),i.p.x+=e.cx,i.p.y+=e.cy,i.p.z+=e.cz,ol(e,Math.cos(t),0,-Math.sin(t),i.tangent),ol(e,0,1,0,i.up),i}function $c(e,t){return Math.atan2(Math.sin(t-e),Math.cos(t-e))}function Qc(e,t,i,r){return e+$c(e,t)*(1-Math.exp(-i*r*1.1))}function Dn(e,t,i){return pt((e-(t-i))/Math.max(1e-6,2*i),0,1)}function Nn(e,t){let i=Math.cosh(e/t);return 1/(i*i)}function Un(e,t,i){return e+i*t*Math.tanh(e/t)}function ed(e,t,i,r){let a=e*pt(t,.36,.85),s=i*.72,n=.5*e*(1+i*r),o=.5*a*(1+s*r),l=e*(.18+.06*r);return{subFontW:a,subFocusGain:s,offsetWorld:n+o+l}}var Nc=.5;function td(e,t,i,r,a){let s=[],n=0;return e.forEach((o,l)=>{let h=o.line.time,c=t[l],p=i[l],d=a?.[l]&&a[l].glyphs.length>0?a[l]:null,u=d?Math.max(o.width,d.width):o.width,f=(u-o.width)*.5,x=d?(u-d.width)*.5:0;s.push({phrase:o,offset:n,width:u,start:h,vocalEnd:c,end:p,first:f+yl(o,h,p),last:f+yl(o,c,p),mainLead:f,subPhrase:d,subLead:x}),n+=u+r}),{lines:s,gapPx:r}}function l1(e,t){let{lines:i,gapPx:r}=e;if(!i.length)return 0;let a=0,s=i.length;for(;a<s;){let x=a+s>>>1;i[x].start<=t?a=x+1:s=x}let n=a-1;if(n<0)return i[0].offset+i[0].first-r*Er((i[0].start-t)/1.2);let o=i[n];if(t<o.vocalEnd){let x=o.offset+(o.mainLead??0)+yl(o.phrase,t,o.end),g=i[n-1];return g&&o.start-g.vocalEnd<=.001&&t-o.start<Nc?bt(g.offset+g.last,x,lt(0,1,(t-o.start)/Nc)):x}let l=o.offset+o.last,h=i[n+1],c=t-o.vocalEnd;if(!h)return l+Math.min(r,c*40);let p=h.offset+h.first,d=h.start-o.vocalEnd;if(d<=3)return bt(l,p,Er(c/Math.max(d,.001)));let u=Math.min((p-l)*.6,(d-1.6)*40),f=d-1.6;return c<f?l+u*c/f:bt(l+u,p,lt(0,1,(c-f)/1.6))}function id(e,t,i){let r=0;for(let a=0;a<7;a++)r+=l1(e,t-i+i*2*a/6);return r/7}function Fn(e,t,i,r){if(!e||r>=0)return 1;let a=e.tx-e.bx,s=e.ty-e.by,n=pt(((t-e.bx)*a+(i-e.by)*s)/Math.max(1e-6,a*a+s*s),0,1.02),o=Math.hypot(t-(e.bx+n*a),i-(e.by+n*s)),l=38*Math.max(.02,1-n*.96)**.87*e.ppu;return 1-.62*(1-lt(.75*l,1.05*l,o))*lt(0,.35,-r)}var hl=/[\p{Script_Extensions=Arabic}\p{Script_Extensions=Syriac}\p{Script_Extensions=Devanagari}]/u,Uc=typeof Intl.Segmenter=="function"?new Intl.Segmenter(void 0,{granularity:"grapheme"}):null;function h1(e,t){let i=Uc?Array.from(Uc.segment(e),s=>s.segment):Array.from(e);if(!hl.test(e))return i;let r=[],a=0;for(let s of i)!t.has(a)&&hl.test(s)&&hl.test(r.at(-1)??"")?r[r.length-1]+=s:r.push(s),a+=s.length;return r}function rd(e,t){if(!e.length||!t.length)return[];let i=[];for(let r=0;r<t.length;r++){let a=t[r];if(a.first<0||a.first>=e.length)continue;let s=e[a.first].center,n=pt(a.last,a.first,e.length-1),o=i[i.length-1];if(o&&(a.span.time<=o.time||s<=o.pos)){n>o.last&&(o.last=n),a.span.endTime!==void 0&&(o.endTime===void 0||a.span.endTime>o.endTime)&&(o.endTime=a.span.endTime);continue}i.push({time:a.span.time,endTime:a.span.endTime,pos:s,last:n})}return i}function Ra(e,t,i,r=e.endTime??1/0){let a=[],s=t.map(c=>({span:c,first:-1,last:-1})),n=r;for(let c=s.length-1;c>=0;c--){let p=s[c].span,d=s[c+1];d&&d.span.time!==p.time&&(n=d.span.time);let u=p.endTime??(Number.isFinite(n)?n:p.time+.05);s[c].span={...p,endTime:Math.min(u,n)}}let o=0,l=0,h=0;for(let c of h1(e.text,new Set(t.map(p=>p.start)))){let p=l+c.length,d=a.length;for(;h<s.length&&s[h].span.end<=l;)h++;let u=-1,f,x=h;for(;x<s.length&&s[x].span.start<p;){let m=s[x];m.span.end>l&&(u===-1&&(u=x),m.first===-1&&(m.first=d),m.last=d,x>u&&m.span.end<=p&&m.span.endTime!==void 0&&(f=f===void 0?m.span.endTime:Math.max(f,m.span.endTime))),x++}if(u!==-1&&f!==void 0){let m=s[u].span;(m.endTime===void 0||f>m.endTime)&&(s[u].span={...m,endTime:f})}let g=Math.max(1,i(c));a.push({text:c,center:o+g*.5,word:u}),o+=g,l=p}if(a.length>0&&s.length>0){let c=s.find(p=>p.first!==-1)?.first??0;for(let p=0;p<s.length;p++)s[p].first===-1?(s[p].first=c,s[p].last=c):c=s[p].last}return{glyphs:a,words:s,line:e,width:o,knots:rd(a,s)}}function yl(e,t,i){let{glyphs:r,words:a,line:s}=e;if(r.length===0)return 0;let n=r[0].center,o=r[r.length-1].center;if(!a.length){let m=Math.max(0,t-s.time);return Number.isFinite(i)&&i>s.time?bt(n,o,Er(m/(i-s.time))):Math.min(o,n+m*48)}let l=e.knots??rd(r,a);if(!l.length)return n;let h=0,c=l.length;for(;h<c;){let m=h+c>>>1;l[m].time<=t?h=m+1:c=m}let p=Math.max(0,h-1),d=l[p],u=l[p+1],f=d.pos,x=u?u.pos:r[d.last]?.center??o,g=u?u.time:d.endTime??i;return t<=d.time||!Number.isFinite(g)||g<=d.time?f:bt(f,x,Er((t-d.time)/(g-d.time)))}var ji=72,Fc=48,Bc=(e,t)=>Math.round(e/t)*t,Cn="http://www.w3.org/2000/svg",ul=11,cl=()=>({x:0,y:0,depth:0,facing:0,pixelsPerUnit:0,reveal:0});function u1(e,t,i,r,a,s,n,o){let l=e.ownerDocument,h=l.createElement("div");h.className="christmas-orbit-lyrics__line",h.dataset.lyricIndex=String(i),h.setAttribute("aria-hidden","true"),e.append(h);let c=ba(t),p=Vr(t,r),d=Pa(t,p,r);h.classList.toggle("christmas-lyric-plain",c.length===0);let u=[],f=Ra(t,c,a,r),x={element:h,phrase:f,subPhrase:null,spans:p,vocalStart:d.start,vocalEnd:d.end,transText:s,end:r,z:"",nodes:new Map,subNodes:new Map,stillTokens:u,stillStructKey:""};if(f.glyphs.forEach((g,m)=>ad(x,m)),s){let g=l.createElement("span");g.className="christmas-orbit-lyrics__still-sub",g.style.fontSize=pt(o,.45,.85).toFixed(3)+"em",xl(l,g,s,n,u),h.append(g)}return x}function c1(e,t,i,r,a,s,n,o,l){let h=e.ownerDocument.createElement("div");return h.className="christmas-orbit-lyrics__line",h.dataset.lyricIndex=String(o),h.setAttribute("aria-hidden","true"),e.append(h),h.classList.toggle("christmas-lyric-plain",t.words.length===0),{element:h,phrase:t,subPhrase:i,spans:r,vocalStart:a,vocalEnd:s,transText:n,end:l,z:"",nodes:new Map,subNodes:new Map,stillTokens:[],stillStructKey:""}}function ad(e,t){let i=e.nodes.get(t);if(i)return i;let{text:r}=e.phrase.glyphs[t],a=e.element.ownerDocument,s=a.createElement("span");s.className="christmas-orbit-lyrics__glyph",s.dataset.glyphIndex=String(t);let n=Cr(a,r);return s.append(n.node),e.element.append(s),i={anchor:s,ink:n,transform:"",opacity:"",z:"",blurBucket:0,defocusMode:"",focus:!1},e.nodes.set(t,i),i}function cs(e,t){let i=e.nodes.get(t);i&&(i.anchor.remove(),e.nodes.delete(t))}function d1(e,t){let i=e.subNodes.get(t);if(i)return i;let{text:r}=e.subPhrase.glyphs[t],a=e.element.ownerDocument,s=a.createElement("span");s.className="christmas-orbit-lyrics__glyph",s.dataset.sub="",s.dataset.subGlyphIndex=String(t);let n=Cr(a,r);return n.node.dataset.subInk="",s.append(n.node),e.element.append(s),i={anchor:s,ink:n,transform:"",opacity:"",z:"",blurBucket:0,defocusMode:"",focus:!1},e.subNodes.set(t,i),i}function Oc(e,t,i,r){let a=t>.15?Xc(t/Math.max(i,.09)):0;if(a===0)return e.defocusMode!==""&&(delete e.anchor.dataset.defocus,e.defocusMode="",e.blurBucket=0),!1;let s=r>=.48?"sung":"rest";return s!==e.defocusMode&&(e.anchor.dataset.defocus=s,e.defocusMode=s),a!==e.blurBucket&&(e.anchor.style.setProperty("--glyph-blur",ps[a]+"px"),e.blurBucket=a),!0}function ds(e,t){let i=e.subNodes.get(t);i&&(i.anchor.remove(),e.subNodes.delete(t))}function sd({stageEvents:e,active:t,reducedMotion:i,params:r,auxMode:a="translation"}){let s=(0,ui.useRef)(null),n=(0,ui.useRef)(r),o=(0,ui.useRef)(a),l=(0,ui.useRef)(null);return(0,ui.useLayoutEffect)(()=>{n.current=r,o.current=a,l.current?.()},[r,a]),(0,ui.useEffect)(()=>{let h=s.current;if(!t||!h)return;let c=h.ownerDocument,p=c.createElement("canvas").getContext("2d"),d=c.createElementNS(Cn,"svg"),u=c.createElementNS(Cn,"g"),f=c.createElementNS(Cn,"path"),x=c.createElementNS(Cn,"path");d.setAttribute("class","christmas-orbit-lyrics__rail"),d.setAttribute("aria-hidden","true"),u.append(f,x),d.append(u);let g=c.createElement("div");g.className="christmas-orbit-lyrics__lines",h.replaceChildren(d,g);let m=getComputedStyle(h),_=m.fontFamily,w=m.fontWeight,M=new Map,E=new Map,A=new Map,v={p:{x:0,y:0,z:0},tangent:{x:0,y:0,z:0},up:{x:0,y:0,z:0}},b={p:{x:0,y:0,z:0},tangent:{x:0,y:0,z:0},up:{x:0,y:0,z:0}},C={x:0,y:0,depth:0},O={x:0,y:0,depth:0},L={x:0,y:0,depth:0},z={x:1,y:0,z:0},ne={x:0,y:0,z:0},B={x:0,y:0,z:0},Z=Array(16).fill(0),ae=NaN,$="",xe=cl(),te=cl(),de=cl(),fe=[],ot=new Map,pe=[],Ce=[],Xe=[],nt=[],Ke=0,De=!1,_t="",yt="",tt="",Ut=1/0,Pe=null,Be="",Oe="",Q="",$e="",ct=null,gt=20;function Et(){g.replaceChildren(),A.clear(),h.hidden=!0,h.removeAttribute("aria-label"),delete h.dataset.line,delete h.dataset.reading,Ke=0,De=!1,Pe=null,_t="",ae=NaN}function Lt(N){let T=M.get(N);if(T!==void 0)return T;let y=p?.measureText(N).width??gt*N.length;return M.set(N,y),y}function Wt(N,T){let y=E.get(N);if(y!==void 0)return y;let R=p?.measureText(N).width??T*N.length;return E.set(N,R),R}function W(N){let T=N.toFixed(2)+"px";T!==yt&&(h.style.fontSize=T,yt=T)}function Kt(N){let T=String(N);T!==tt&&(h.style.setProperty("--tree-lyric-glow",T),tt=T)}function wt(){Be!=="none"&&(d.style.display="none",Be="none")}function Yt(N,T){return T.lines[fe[N]].endTime??(N+1<fe.length?T.lines[fe[N+1]].time:N===ot.get(T.index)?T.end:1/0)}function Ze(N){let T=n.current;W(pt(Math.min(N.width*.038,N.height*.058),20,58)*T.ringLyricSize),Kt(T.ringGlow);let y=ot.get(N.index);if(y===void 0){A.size&&Et(),h.hidden=!0;return}let R=fe[y],j=y+1<fe.length?fe[y+1]:N.lines.length,H=(T.ringTranslation??1)>.5?o.current:"off",X=pt(T.ringTranslationScale??.58,.45,.85),J=Yt(y,N),U=ms(N.lines,R,j,H,J),Y=U.text,_e=`${H}|${X.toFixed(2)}`;h.hidden=!1,h.dataset.line=String(R),h.setAttribute("aria-label",Y?`${N.lines[R].text}\uFF08${Y}\uFF09`:N.lines[R].text);for(let[ye,be]of A)(ye!==y||be.stillStructKey!==_e)&&(be.element.remove(),A.delete(ye));let I=A.get(y);I||(I=u1(g,N.lines[R],R,J,()=>1,Y,U.spans,X),I.stillStructKey=_e,A.set(y,I));let{words:K,glyphs:ue,line:me}=I.phrase;if(K.length||yr(I.element,me,J,N.time,!0),ue.forEach((ye,be)=>{let Ge=K[ye.word];Ge&&xr(I.nodes.get(be).ink,Ge.span,N.time,ye.word===0,!0)}),I.stillTokens.length>0){let ye=fs(me,I.spans,J,N.time);_l(I.stillTokens,ye,I.vocalStart,I.vocalEnd,N.time,!0)}}function Xt(N){if(ct=N,!N){Et();return}if((N.reset||N.lines!==pe)&&Et(),N.lines!==pe&&(pe=N.lines,fe=[],ot=new Map,Ut=1/0,pe.forEach((Ae,Je)=>{(Je===0||pe[Je-1].time!==Ae.time)&&fe.push(Je),ot.set(Je,fe.length-1)})),N.reducedMotion){Ze(N);return}let T=n.current,y=N.time,R=N.projection;if(!R){h.hidden=!0;return}let j=R.view,H=R.focalLengthPx,X=N.width,J=N.height,U=Math.atan2(R.cameraX,R.cameraZ);ae=Number.isNaN(ae)?U:Qc(ae,U,N.dt,T.ringFollowCam);let Y=o1(T,ae,R.audio?.bass??0),_e=Aa(R,0,0,0,te),I=Aa(R,0,96,0,de),K=Aa(R,0,Y.cy,0,xe);if(K.depth<=0){h.hidden=!0,wt();return}let ue={bx:_e.x,by:_e.y,tx:I.x,ty:I.y,ppu:K.pixelsPerUnit},me=H.toFixed(1)+"px";me!==$&&(h.style.setProperty("--orbit-perspective",me),$=me),ot.get(N.index)===fe.length-1&&Number.isFinite(N.end)&&N.end!==Ut&&(Ut=N.end);let ye=(T.ringTranslation??1)>.5?o.current:"off",be=ye!=="off",Ge=pt(T.ringTranslationScale??.58,.45,.85),ge=[T.ringSpacing,T.ringGap,ye,Ge.toFixed(3),Ut,fe.length].join("|");if(ge!==_t||!Pe){_t=ge,gt=ji,M.clear(),E.clear();for(let D of A.values())D.element.remove();A.clear(),p&&(p.font=`${w} ${ji}px ${_}`);let Ae=ji*(.1+T.ringSpacing),Je=D=>Lt(D)+Ae,Ne=[],at=[],St=[],it=[],S=[];if(Ce=[],Xe=[],nt=[],fe.forEach((D,V)=>{let G=N.lines[D],k=G.endTime??(V+1<fe.length?N.lines[fe[V+1]].time:Ut);Number.isFinite(k)||(k=G.time+4);let oe=ba(G),ce=Vr(G,k),re=Pa(G,ce,k),q=Ra(G,oe,Je,k),he=q.words[q.words.length-1],ve=V+1<fe.length?fe[V+1]:N.lines.length,Se=ms(N.lines,D,ve,ye,k);Ne.push(q),S.push(k),Ce.push(ce),Xe.push(re.start),nt.push(Se.text),St.push(Se.spans),it.push(he?Math.min(he.span.endTime??k,k):k),at.push(null)}),be&&nt.some(Boolean)){let D=ji*Ge;p&&(p.font=`540 ${D.toFixed(2)}px ${_}`);let V=D*(.08+T.ringSpacing*.85),G=k=>Wt(k,D)+V;nt.forEach((k,oe)=>{k&&(at[oe]=Ra({text:k,time:Ne[oe].line.time,endTime:S[oe]},St[oe],G,S[oe]))})}Pe=td(Ne,it,S,T.ringGap*ji,at)}W(ji*(1+T.ringFocus)),Kt(T.ringGlow);let Re=Pe,je=Re.lines;if(!je.length){h.hidden=!0,wt();return}let Qe=N.titleFallback?je[0].offset+je[0].mainLead+je[0].phrase.width*.5:id(Re,y,.05+.3*T.ringFollow),We=0,Ct=je.length;for(;We<Ct;){let Ae=We+Ct>>>1;je[Ae].start<=y?We=Ae+1:Ct=Ae}let Rt=We-1,Qt=lt(.55,.9,R.genesis);if(Ke=De?Sa(Ke,Qt,5,N.dt):Qt,De=!0,Ke<.004){h.hidden=!0,wt();return}h.hidden=!1;let di=Rt>=0?Rt:0,Ie=fe[di],se=nt[di],le=se?`${N.lines[Ie].text}\uFF08${se}\uFF09`:N.lines[Ie].text;h.dataset.line!==String(Ie)&&(h.dataset.line=String(Ie)),h.getAttribute("aria-label")!==le&&h.setAttribute("aria-label",le),h.dataset.reading=Qe.toFixed(1),h.dataset.az=(Y.az*180/Math.PI).toFixed(1);let Me=Y.fontW/ji,Te=Me/Y.radius,F=T.ringTrail*Math.PI*Y.radius/Me,ee=T.ringAhead*Math.PI*Y.radius/Me,He=0;{let Ae=0,Je=je.length;for(;Ae<Je;){let Ne=Ae+Je>>>1;je[Ne].offset+je[Ne].width>=Qe-F?Je=Ne:Ae=Ne+1}He=Ae}let ut=He-1;for(;ut+1<je.length&&je[ut+1].offset<=Qe+ee;)ut++;for(let[Ae,Je]of A)(Ae<He||Ae>ut)&&(Je.element.remove(),A.delete(Ae));let ke=1.05*ji,we=K.depth,rt=ji*(1+T.ringFocus);for(let Ae=He;Ae<=ut;Ae++){let Je=je[Ae],Ne=A.get(Ae);Ne||(Ne=c1(g,Je.phrase,Je.subPhrase,Ce[Ae],Xe[Ae],Je.vocalEnd,nt[Ae],fe[Ae],Je.end),A.set(Ae,Ne));let{phrase:at,element:St}=Ne,{glyphs:it,words:S,line:D}=at;if(!it.length)continue;S.length||yr(St,D,Ne.end,N.titleFallback?Math.max(D.time,y):y,N.titleFallback);let V=0;for(let G=0;G<it.length;G++){let k=it[G];if(!k.text.trim()){let ii=S[k.word];ii&&(V=Wr(ii.span,y,k.word===0,!1).sung),cs(Ne,G);continue}let oe=Je.offset+Je.mainLead+k.center-Qe,ce=S[k.word],re;re=S.length?ce?V=Wr(ce.span,y,k.word===0,!1).sung:V:N.titleFallback?1:1-lt(-.6*ji,.6*ji,oe);let q=Un(oe,ke,T.ringFocus)*Te;if(Math.abs(q)>Math.PI*1.02){cs(Ne,G);continue}let he=oe<0?1-lt(.35*F,F,-oe):1-lt(.45*ee,ee,oe);if(he<=.004){cs(Ne,G);continue}ll(Y,q,v),Ei(j,H,X,J,v.p,C);let ve=C.depth;if(!(ve>4)){cs(Ne,G);continue}let Se=v.tangent,ie=v.up,qe=Se.y*ie.z-Se.z*ie.y,Le=Se.z*ie.x-Se.x*ie.z,Ye=Se.x*ie.y-Se.y*ie.x,ze=R.cameraX-v.p.x,st=R.cameraY-v.p.y,Ee=R.cameraZ-v.p.z,Ue=(qe*ze+Le*st+Ye*Ee)/Math.max(1e-6,Math.hypot(ze,st,Ee));z.x=Ue<0?-Se.x:Se.x,z.y=Ue<0?-Se.y:Se.y,z.z=Ue<0?-Se.z:Se.z;let dt=Nn(oe,ke),et=Y.fontW*H/ve*(1+T.ringFocus*dt)/rt;ne.y=v.p.y,Ei(j,H,X,J,ne,O);let xt=pt((ve-O.depth)/(Y.radius*.3),0,1),Tt=Dn(ve,we,Y.radius),ft=1-Tt,Ot=dt*lt(.25,.65,ft),mt=Ke*he*bt(T.ringBackOpacity,1,lt(.12,.8,ft))*bt(bt(.52,.94,re),1,Ot)*lt(.04,.45,Math.abs(Ue))*Fn(ue,C.x,C.y,-.35*xt)*lt(0,40,Math.min(C.x,X-C.x));if(mt<.012){cs(Ne,G);continue}let kt=Bc(T.ringDepthBlur*7*Tt**1.15*(1-.6*Ot),.25),zt=ad(Ne,G);gs(j,z,ie,et,Z);let At=In(C.x,C.y,Z),Gt=(Math.round(mt*200)/200).toFixed(3),Jt=String(Math.round(480/Math.max(ve,4))+(Ot>.5?200:0)),pi=zt.anchor.style;At!==zt.transform&&(pi.transform=At,zt.transform=At),Gt!==zt.opacity&&(pi.opacity=Gt,zt.opacity=Gt),Jt!==zt.z&&(pi.zIndex=Jt,zt.z=Jt);let mi=dt>.5;mi!==zt.focus&&(zt.anchor.toggleAttribute("data-focus",mi),zt.focus=mi),!Oc(zt,kt,et,re)&&ce&&xr(zt.ink,ce.span,y,k.word===0,!1)}if(Ne.subPhrase&&Ne.subPhrase.glyphs.length>0){let G=Ne.subPhrase.glyphs,k=Ne.subPhrase.words,oe=Math.max(1,Ne.subPhrase.width),ce=Ae<Rt?1:Ae>Rt?0:fs(D,Ne.spans,Ne.end,y),re=Ae<Rt?Ne.vocalEnd+1:Ae>Rt?Ne.vocalStart-1:y;for(let q=0;q<G.length;q++){let he=G[q];if(!he.text.trim()){ds(Ne,q);continue}let ve=Je.offset+Je.subLead+he.center-Qe,Se=Nn(ve,ke),ie=ed(Y.fontW,Ge,T.ringFocus,Se),qe=Un(ve,ke,ie.subFocusGain)*Te;if(Math.abs(qe)>Math.PI*1.02){ds(Ne,q);continue}let Le=ve<0?1-lt(.35*F,F,-ve):1-lt(.45*ee,ee,ve);if(Le<=.004){ds(Ne,q);continue}ll(Y,qe,v),B.x=v.p.x-v.up.x*ie.offsetWorld,B.y=v.p.y-v.up.y*ie.offsetWorld,B.z=v.p.z-v.up.z*ie.offsetWorld,Ei(j,H,X,J,B,C);let Ye=C.depth;if(!(Ye>4)){ds(Ne,q);continue}let ze=v.tangent,st=v.up,Ee=ze.y*st.z-ze.z*st.y,Ue=ze.z*st.x-ze.x*st.z,dt=ze.x*st.y-ze.y*st.x,et=R.cameraX-B.x,xt=R.cameraY-B.y,Tt=R.cameraZ-B.z,ft=(Ee*et+Ue*xt+dt*Tt)/Math.max(1e-6,Math.hypot(et,xt,Tt));z.x=ft<0?-ze.x:ze.x,z.y=ft<0?-ze.y:ze.y,z.z=ft<0?-ze.z:ze.z;let Ot=ie.subFontW*H/Ye*(1+ie.subFocusGain*Se)/rt;ne.y=B.y,Ei(j,H,X,J,ne,O);let mt=pt((Ye-O.depth)/(Y.radius*.3),0,1),kt=Dn(Ye,we,Y.radius),zt=1-kt,At=Se*lt(.25,.65,zt),Gt=pt(he.center/oe,0,1),Jt=k[he.word],pi=Jt?Wr(Jt.span,y,he.word===0,!1).sung:Ml(Gt,ce,Ne.vocalStart,Ne.vocalEnd,re,!1).sung,mi=ft<0?.42:1,ii=Ke*Le*mi*bt(T.ringBackOpacity*.58,1,lt(.18,.78,zt))*bt(bt(.62,.94,pi),.98,At)*.92*lt(.04,.45,Math.abs(ft))*Fn(ue,C.x,C.y,-.35*mt)*lt(0,40,Math.min(C.x,X-C.x));if(ii<.028){ds(Ne,q);continue}let bi=Bc(T.ringDepthBlur*6.5*kt**1.15*(1-.6*At),.25),si=d1(Ne,q);gs(j,z,st,Ot,Z);let Di=In(C.x,C.y,Z),Bi=(Math.round(ii*200)/200).toFixed(3),Oi=String(Math.round(480/Math.max(Ye,4))+(At>.5?195:0)),Ci=si.anchor.style;Di!==si.transform&&(Ci.transform=Di,si.transform=Di),Bi!==si.opacity&&(Ci.opacity=Bi,si.opacity=Bi),Oi!==si.z&&(Ci.zIndex=Oi,si.z=Oi);let Yi=Se>.5;Yi!==si.focus&&(si.anchor.toggleAttribute("data-focus",Yi),si.focus=Yi),Oc(si,bi,Ot,pi)||(Jt?xr(si.ink,Jt.span,y,he.word===0,!1):Sl(si.ink,Gt,ce,Ne.vocalStart,Ne.vocalEnd,re,!1))}}}vt(Y,T,Ke,Qe*Me*K.pixelsPerUnit,U,j,H,X,J)}function vt(N,T,y,R,j,H,X,J,U){let Y=T.ringRail*y;if(Y<.01){wt();return}Be!==""&&(d.style.display="",Be="");let _e=$c(N.az,j),I=ye=>{let be="",Ge=!1;for(let ge=0;ge<=Fc;ge++){if(ll(N,ye+Math.PI*ge/Fc,b),Ei(H,X,J,U,b.p,L),!(L.depth>4)){Ge=!1;continue}be+=(Ge?"L":"M")+L.x.toFixed(1)+" "+L.y.toFixed(1),Ge=!0}return be};x.setAttribute("d",I(_e-Math.PI/2)),f.setAttribute("d",I(_e+Math.PI/2));let K=(.85*Y).toFixed(3),ue=(.42*Y).toFixed(3);K!==Q&&(x.style.opacity=K,Q=K),ue!==$e&&(f.style.opacity=ue,$e=ue);let me=((R%ul+ul)%ul).toFixed(1);me!==Oe&&(x.style.strokeDashoffset=me,f.style.strokeDashoffset=me,Oe=me)}l.current=()=>{ct&&Xt({...ct,reset:!1,dt:0})};let Mt=An(e,i,h,Xt);return()=>{Mt(),l.current=null,Et(),h.replaceChildren()}},[e,t,i]),(0,Xi.jsx)("div",{ref:s,role:"img",hidden:!0,className:"christmas-orbit-lyrics christmas-lyric-type","data-still":i||void 0})}var dl=Math.PI/180;function nd(){return{px:new Float64Array(321),py:new Float64Array(321),pz:new Float64Array(321),tx:new Float64Array(321),ty:new Float64Array(321),tz:new Float64Array(321),rad:new Float64Array(321),phi:new Float64Array(321),cumS:new Float64Array(321),totalLength:1,sFocus:.5,uFocus:.55,focusRadius:32,cy:43,fontW:4,az:0}}function p1(e,t,i=0,r=0,a=0,s=nd()){let n=.46*pt(e.ringRibbonSpan,.45,1),o=pt(.49+n,.58,.95),l=pt(.49-n,.03,.4),h=pt(.55-e.ringOffsetY*.5,.22,.8),c=pt(e.ringRibbonTurns,1.5,5.5),p=t+e.ringOffsetX*150*dl,d=Math.cos(p),u=Math.sin(p),f=(e.ringOpen-.11)*36*dl,x=(e.ringTilt-16)*.35*dl,g=Math.cos(f),m=Math.sin(f),_=Math.cos(x),w=Math.sin(x),M=1.22*e.ringRadius*(1+.05*e.ringPulse*Er(i)),E=.14*Math.sin(h*Math.PI*3),A=bt(o,l,h),v=2.2+A*96,b=(4.2+38*Math.max(.03,1-A*.92)**.86)*M;s.uFocus=h,s.focusRadius=b,s.cy=v,s.fontW=4*e.ringLyricSize,s.az=p;for(let z=0;z<=320;z++){let ne=z/320,B=bt(o,l,ne),Z=(4.2+38*Math.max(.03,1-B*.92)**.86)*M,ae=(h-ne)*Math.PI*2*c-(.14*Math.sin(ne*Math.PI*3)-E),$=a>0?(.68*Math.sin(r*1.05-ne*7.5)+.32*Math.sin(r*1.7-ne*10.5+1.1))*a:0,xe=Z*(1+.035*$),te=Math.sin(ae)*xe*1.08,de=Math.cos(ae)*xe*.96,fe=2.2+B*96+Math.sin(ae*2)*(1.6*(1-B*.5))+te*.065+$*2.2-v,ot=fe*g-de*m,pe=fe*m+de*g,Ce=te*_-ot*w,Xe=te*w+ot*_,nt=Ce*d+pe*u,Ke=Xe+v,De=-Ce*u+pe*d;if(s.px[z]=nt,s.py[z]=Ke,s.pz[z]=De,s.rad[z]=xe,s.phi[z]=ae,z===0)s.cumS[0]=0;else{let _t=nt-s.px[z-1],yt=Ke-s.py[z-1],tt=De-s.pz[z-1];s.cumS[z]=s.cumS[z-1]+Math.hypot(_t,yt,tt)}}for(let z=0;z<=320;z++){let ne=Math.max(0,z-1),B=Math.min(320,z+1),Z=s.px[ne]-s.px[B],ae=s.py[ne]-s.py[B],$=s.pz[ne]-s.pz[B],xe=Math.max(1e-8,Math.hypot(Z,ae,$));s.tx[z]=Z/xe,s.ty[z]=ae/xe,s.tz[z]=$/xe}s.totalLength=Math.max(1e-4,s.cumS[320]);let C=h*320,O=Math.min(319,Math.max(0,Math.floor(C))),L=C-O;return s.sFocus=bt(s.cumS[O],s.cumS[O+1],L),s}function pl(e,t,i={p:{x:0,y:0,z:0},tangent:{x:0,y:0,z:0},up:{x:0,y:1,z:0},localRadius:34,phi:0,u:.5,valid:!0}){let r=e.sFocus-t;i.valid=r>=0&&r<=e.totalLength;let a=pt(r,0,e.totalLength),s=e.cumS,n=0,o=320;for(;n+1<o;){let L=n+o>>>1;s[L]<=a?n=L:o=L}let l=Math.max(1e-8,s[n+1]-s[n]),h=pt((a-s[n])/l,0,1),c=bt(e.px[n],e.px[n+1],h),p=bt(e.py[n],e.py[n+1],h),d=bt(e.pz[n],e.pz[n+1],h),u=bt(e.rad[n],e.rad[n+1],h);i.p.x=c,i.p.y=p,i.p.z=d,i.localRadius=u,i.phi=bt(e.phi[n],e.phi[n+1],h),i.u=(n+h)/320;let f=bt(e.tx[n],e.tx[n+1],h),x=bt(e.ty[n],e.ty[n+1],h),g=bt(e.tz[n],e.tz[n+1],h),m=Math.max(1e-8,Math.hypot(f,x,g));f/=m,x/=m,g/=m,i.tangent.x=f,i.tangent.y=x,i.tangent.z=g;let _=c,w=.2*u,M=d,E=_*f+w*x+M*g,A=_-E*f,v=w-E*x,b=M-E*g,C=Math.hypot(A,v,b);C>1e-6?(A/=C,v/=C,b/=C):(A=0,v=0,b=1),i.up.x=v*g-b*x,i.up.y=b*f-A*g,i.up.z=A*x-v*f;let O=Math.max(1e-8,Math.hypot(i.up.x,i.up.y,i.up.z));return i.up.x/=O,i.up.y/=O,i.up.z/=O,i}function kc(e,t,i={opacity:1,blur:0,coilT:0}){let r=Math.max(0,e),a=.05+.36*pt(t.ringClearZone,.05,1),s=.48+.72*pt(t.ringClearZone,.05,1),n=lt(a,a+s,r);return i.coilT=n,i.opacity=bt(1,pt(t.ringCoilOpacity,.05,1),n),i.blur=Math.max(0,t.ringCoilBlur)*n**1.05,i}var qi=72,zc=144,Gc=(e,t)=>Math.round(e/t)*t,Rn="http://www.w3.org/2000/svg",m1=11,ml=()=>({x:0,y:0,depth:0,facing:0,pixelsPerUnit:0,reveal:0});function f1(e,t,i,r,a,s,n,o){let l=e.ownerDocument,h=l.createElement("div");h.className="christmas-orbit-lyrics__line",h.dataset.lyricIndex=String(i),h.setAttribute("aria-hidden","true"),e.append(h);let c=ba(t),p=Vr(t,r),d=Pa(t,p,r);h.classList.toggle("christmas-lyric-plain",c.length===0);let u=[],f=Ra(t,c,a,r),x={element:h,phrase:f,subPhrase:null,spans:p,vocalStart:d.start,vocalEnd:d.end,transText:s,end:r,z:"",nodes:new Map,subNodes:new Map,stillTokens:u,stillStructKey:""};if(f.glyphs.forEach((g,m)=>od(x,m)),s){let g=l.createElement("span");g.className="christmas-orbit-lyrics__still-sub",g.style.fontSize=pt(o,.45,.85).toFixed(3)+"em",xl(l,g,s,n,u),h.append(g)}return x}function g1(e,t,i,r,a,s,n,o,l){let h=e.ownerDocument.createElement("div");return h.className="christmas-orbit-lyrics__line",h.dataset.lyricIndex=String(o),h.setAttribute("aria-hidden","true"),e.append(h),h.classList.toggle("christmas-lyric-plain",t.words.length===0),{element:h,phrase:t,subPhrase:i,spans:r,vocalStart:a,vocalEnd:s,transText:n,end:l,z:"",nodes:new Map,subNodes:new Map,stillTokens:[],stillStructKey:""}}function od(e,t){let i=e.nodes.get(t);if(i)return i;let{text:r}=e.phrase.glyphs[t],a=e.element.ownerDocument,s=a.createElement("span");s.className="christmas-orbit-lyrics__glyph",s.dataset.glyphIndex=String(t);let n=Cr(a,r);return s.append(n.node),e.element.append(s),i={anchor:s,ink:n,transform:"",opacity:"",z:"",blurBucket:0,defocusMode:"",focus:!1},e.nodes.set(t,i),i}function Ta(e,t){let i=e.nodes.get(t);i&&(i.anchor.remove(),e.nodes.delete(t))}function v1(e,t){let i=e.subNodes.get(t);if(i)return i;let{text:r}=e.subPhrase.glyphs[t],a=e.element.ownerDocument,s=a.createElement("span");s.className="christmas-orbit-lyrics__glyph",s.dataset.sub="",s.dataset.subGlyphIndex=String(t);let n=Cr(a,r);return n.node.dataset.subInk="",s.append(n.node),e.element.append(s),i={anchor:s,ink:n,transform:"",opacity:"",z:"",blurBucket:0,defocusMode:"",focus:!1},e.subNodes.set(t,i),i}function Hc(e,t,i,r){let a=t>=.35?Xc(t/Math.max(i,.12)):0;if(a===0)return e.defocusMode!==""&&(delete e.anchor.dataset.defocus,e.defocusMode="",e.blurBucket=0),!1;let s=r>=.48?"sung":"rest";return s!==e.defocusMode&&(e.anchor.dataset.defocus=s,e.defocusMode=s),a!==e.blurBucket&&(e.anchor.style.setProperty("--glyph-blur",ps[a]+"px"),e.blurBucket=a),!0}function Gr(e,t){let i=e.subNodes.get(t);i&&(i.anchor.remove(),e.subNodes.delete(t))}function ld({stageEvents:e,active:t,reducedMotion:i,params:r,auxMode:a="translation"}){let s=(0,ui.useRef)(null),n=(0,ui.useRef)(r),o=(0,ui.useRef)(a),l=(0,ui.useRef)(null);return(0,ui.useLayoutEffect)(()=>{n.current=r,o.current=a,l.current?.()},[r,a]),(0,ui.useEffect)(()=>{let h=s.current;if(!t||!h)return;let c=h.ownerDocument,p=c.createElement("canvas").getContext("2d"),d=c.createElementNS(Rn,"svg"),u=c.createElementNS(Rn,"g"),f=c.createElementNS(Rn,"path"),x=c.createElementNS(Rn,"path");d.setAttribute("class","christmas-orbit-lyrics__rail"),d.setAttribute("aria-hidden","true"),u.append(f,x),d.append(u);let g=c.createElement("div");g.className="christmas-orbit-lyrics__lines",h.replaceChildren(d,g);let m=getComputedStyle(h),_=m.fontFamily,w=m.fontWeight,M=new Map,E=new Map,A=new Map,v=nd(),b={p:{x:0,y:0,z:0},tangent:{x:0,y:0,z:0},up:{x:0,y:1,z:0},localRadius:34,phi:0,u:.5,valid:!0},C={p:{x:0,y:0,z:0},tangent:{x:0,y:0,z:0},up:{x:0,y:1,z:0},localRadius:34,phi:0,u:.5,valid:!0},O={opacity:1,blur:0,coilT:0},L={x:0,y:0,depth:0},z={x:0,y:0,depth:0},ne={x:0,y:0,depth:0},B={x:0,y:0,depth:0},Z={x:1,y:0,z:0},ae={x:0,y:0,z:0},$={x:0,y:0,z:0},xe={x:0,y:0,z:0},te=Array(16).fill(0),de=NaN,fe="",ot=ml(),pe=ml(),Ce=ml(),Xe=[],nt=new Map,Ke=[],De=[],_t=[],yt=[],tt=0,Ut=!1,Pe="",Be="",Oe="",Q=1/0,$e=null,ct="",gt="",Et="",Lt="",Wt="",W="",Kt=null,wt=20;function Yt(){g.replaceChildren(),A.clear(),h.hidden=!0,h.removeAttribute("aria-label"),delete h.dataset.line,delete h.dataset.reading,delete h.dataset.flow,tt=0,Ut=!1,$e=null,Pe="",de=NaN,Wt="",W=""}function Ze(X){let J=M.get(X);if(J!==void 0)return J;let U=p?.measureText(X).width??wt*X.length;return M.set(X,U),U}function Xt(X,J){let U=E.get(X);if(U!==void 0)return U;let Y=p?.measureText(X).width??J*X.length;return E.set(X,Y),Y}function vt(X){let J=X.toFixed(2)+"px";J!==Be&&(h.style.fontSize=J,Be=J)}function Mt(X){let J=String(X);J!==Oe&&(h.style.setProperty("--tree-lyric-glow",J),Oe=J)}function N(){ct!=="none"&&(d.style.display="none",ct="none")}function T(X,J){return J.lines[Xe[X]].endTime??(X+1<Xe.length?J.lines[Xe[X+1]].time:X===nt.get(J.index)?J.end:1/0)}function y(X){let J=n.current;vt(pt(Math.min(X.width*.038,X.height*.058),20,58)*J.ringLyricSize),Mt(J.ringGlow);let U=nt.get(X.index);if(U===void 0){A.size&&Yt(),h.hidden=!0;return}let Y=Xe[U],_e=U+1<Xe.length?Xe[U+1]:X.lines.length,I=(J.ringTranslation??1)>.5?o.current:"off",K=pt(J.ringTranslationScale??.58,.45,.85),ue=T(U,X),me=ms(X.lines,Y,_e,I,ue),ye=me.text,be=`${I}|${K.toFixed(2)}`;h.hidden=!1,h.dataset.line=String(Y),h.setAttribute("aria-label",ye?`${X.lines[Y].text}\uFF08${ye}\uFF09`:X.lines[Y].text);for(let[Qe,We]of A)(Qe!==U||We.stillStructKey!==be)&&(We.element.remove(),A.delete(Qe));let Ge=A.get(U);Ge||(Ge=f1(g,X.lines[Y],Y,ue,()=>1,ye,me.spans,K),Ge.stillStructKey=be,A.set(U,Ge));let{words:ge,glyphs:Re,line:je}=Ge.phrase;if(ge.length||yr(Ge.element,je,ue,X.time,!0),Re.forEach((Qe,We)=>{let Ct=ge[Qe.word];Ct&&xr(Ge.nodes.get(We).ink,Ct.span,X.time,Qe.word===0,!0)}),Ge.stillTokens.length>0){let Qe=fs(je,Ge.spans,ue,X.time);_l(Ge.stillTokens,Qe,Ge.vocalStart,Ge.vocalEnd,X.time,!0)}}function R(X){if(Kt=X,!X){Yt();return}if((X.reset||X.lines!==Ke)&&Yt(),X.lines!==Ke&&(Ke=X.lines,Xe=[],nt=new Map,Q=1/0,Ke.forEach((re,q)=>{(q===0||Ke[q-1].time!==re.time)&&Xe.push(q),nt.set(q,Xe.length-1)})),X.reducedMotion){y(X);return}let J=n.current,U=X.time,Y=X.projection;if(!Y){h.hidden=!0;return}let _e=Y.view,I=Y.focalLengthPx,K=X.width,ue=X.height,me=Math.atan2(Y.cameraX,Y.cameraZ);de=Number.isNaN(de)?me:Qc(de,me,X.dt,J.ringFollowCam),p1(J,de,Y.audio?.bass??0,Y.breathClock??0,Y.breathAmp??0,v);let ye=Aa(Y,0,0,0,pe),be=Aa(Y,0,96,0,Ce),Ge=Aa(Y,0,v.cy,0,ot);if(Ge.depth<=0){h.hidden=!0,N();return}let ge={bx:ye.x,by:ye.y,tx:be.x,ty:be.y,ppu:Ge.pixelsPerUnit},Re=I.toFixed(1)+"px";Re!==fe&&(h.style.setProperty("--orbit-perspective",Re),fe=Re),nt.get(X.index)===Xe.length-1&&Number.isFinite(X.end)&&X.end!==Q&&(Q=X.end);let je=(J.ringTranslation??1)>.5?o.current:"off",Qe=je!=="off",We=pt(J.ringTranslationScale??.58,.45,.85),Ct=.92*pt(J.ringRibbonSpan,.45,1)*96/Math.max(1.5,J.ringRibbonTurns),Rt=We*pt(Ct/12,.72,1),Qt=[J.ringSpacing,J.ringGap,je,Rt.toFixed(3),Q,Xe.length].join("|");if(Qt!==Pe||!$e){Pe=Qt,wt=qi,M.clear(),E.clear();for(let Le of A.values())Le.element.remove();A.clear(),p&&(p.font=`${w} ${qi}px ${_}`);let re=qi*(.1+J.ringSpacing),q=Le=>Ze(Le)+re,he=[],ve=[],Se=[],ie=[],qe=[];if(De=[],_t=[],yt=[],Xe.forEach((Le,Ye)=>{let ze=X.lines[Le],st=ze.endTime??(Ye+1<Xe.length?X.lines[Xe[Ye+1]].time:Q);Number.isFinite(st)||(st=ze.time+4);let Ee=ba(ze),Ue=Vr(ze,st),dt=Pa(ze,Ue,st),et=Ra(ze,Ee,q,st),xt=et.words[et.words.length-1],Tt=Ye+1<Xe.length?Xe[Ye+1]:X.lines.length,ft=ms(X.lines,Le,Tt,je,st);he.push(et),qe.push(st),De.push(Ue),_t.push(dt.start),yt.push(ft.text),Se.push(ft.spans),ie.push(xt?Math.min(xt.span.endTime??st,st):st),ve.push(null)}),Qe&&yt.some(Boolean)){let Le=qi*Rt;p&&(p.font=`540 ${Le.toFixed(2)}px ${_}`);let Ye=Le*(.08+J.ringSpacing*.85),ze=st=>Xt(st,Le)+Ye;yt.forEach((st,Ee)=>{st&&(ve[Ee]=Ra({text:st,time:he[Ee].line.time,endTime:qe[Ee]},Se[Ee],ze,qe[Ee]))})}$e=td(he,ie,qe,J.ringGap*qi*.68,ve)}vt(qi*(1+J.ringFocus)),Mt(J.ringGlow);let di=$e,Ie=di.lines,se=Ie.length;if(!se){h.hidden=!0,N();return}let le=X.titleFallback?Ie[0].offset+Ie[0].mainLead+Ie[0].phrase.width*.5:id(di,U,.05+.3*J.ringFollow),Me=0,Te=se;for(;Me<Te;){let re=Me+Te>>>1;Ie[re].start<=U?Me=re+1:Te=re}let F=Me-1,ee=lt(.55,.9,Y.genesis);if(tt=Ut?Sa(tt,ee,5,X.dt):ee,Ut=!0,tt<.004){h.hidden=!0,N();return}h.hidden=!1;let He=F>=0?F:0,ut=Xe[He],ke=yt[He],we=ke?`${X.lines[ut].text}\uFF08${ke}\uFF09`:X.lines[ut].text;h.dataset.line!==String(ut)&&(h.dataset.line=String(ut)),h.getAttribute("aria-label")!==we&&h.setAttribute("aria-label",we);let rt=le.toFixed(1);rt!==Wt&&(h.dataset.reading=rt,h.dataset.flow=rt,Wt=rt);let Ae=(v.az*180/Math.PI).toFixed(1);Ae!==W&&(h.dataset.az=Ae,W=Ae);let Je=v.fontW/qi,Ne=Math.max(10,Math.min(v.sFocus-1,(.62+.38*J.ringAhead)*(v.sFocus-1))),at=Math.max(10,Math.min(v.totalLength-v.sFocus-1,(.55+.45*J.ringTrail)*(v.totalLength-v.sFocus-1))),St=Ne/Je,it=at/Je,S=1.05*qi,D=qi*(1+J.ringFocus),V=Ie[se-1],G=Math.max(288,V.offset+V.width+di.gapPx),k=se>=2?Math.floor((le-it)/G)*se-se:0,oe=se>=2?Math.ceil((le+St)/G)*se+se-1:se-1,ce=new Set;for(let re=k;re<=oe;re++){let q=Math.floor(re/se),he=re-q*se,ve=Ie[he],Se=ve.offset+q*G;if(Se+ve.width<le-it||Se>le+St)continue;ce.add(re);let ie=A.get(re);ie||(ie=g1(g,ve.phrase,ve.subPhrase,De[he],_t[he],ve.vocalEnd,yt[he],Xe[he],ve.end),A.set(re,ie));let{phrase:qe,element:Le}=ie,{glyphs:Ye,words:ze,line:st}=qe;if(!Ye.length)continue;let Ee=q!==0;ze.length||(X.titleFallback?yr(Le,st,ie.end,Math.max(st.time,U),!0):q<0?yr(Le,st,ie.end,ie.end+1,!1):q>0?yr(Le,st,ie.end,st.time-1,!1):yr(Le,st,ie.end,U,!1));let Ue=0;for(let dt=0;dt<Ye.length;dt++){let et=Ye[dt];if(!et.text.trim()){let Fa=ze[et.word],zn=q<0?ie.end+1:q>0?st.time-1:U;Fa&&(Ue=Wr(Fa.span,zn,et.word===0,!1).sung),Ta(ie,dt);continue}let xt=Se+ve.mainLead+et.center-le,Tt=Un(xt,S,J.ringFocus)*Je;if(Tt>Ne||Tt<-at){Ta(ie,dt);continue}let ft=Tt>=0?1-lt(.8*Ne,Ne,Tt):1-lt(.8*at,at,-Tt);if(ft<=.004){Ta(ie,dt);continue}if(pl(v,Tt,b),!b.valid){Ta(ie,dt);continue}Ei(_e,I,K,ue,b.p,L);let Ot=L.depth;if(!(Ot>4)||L.y<-64||L.y>ue+64){Ta(ie,dt);continue}let mt=ze[et.word],kt=q<0?ie.end+1:q>0?st.time-1:U,zt;zt=ze.length?mt?Ue=Wr(mt.span,kt,et.word===0,!1).sung:Ue:X.titleFallback||q<0||q===0&&he<F?1:q>0||he>F?0:1-lt(-.6*qi,.6*qi,et.center-(U-ve.start)/Math.max(.2,ie.end-ve.start)*ve.width);let At=b.tangent,Gt=b.up,Jt=At.y*Gt.z-At.z*Gt.y,pi=At.z*Gt.x-At.x*Gt.z,mi=At.x*Gt.y-At.y*Gt.x,ii=Y.cameraX-b.p.x,bi=Y.cameraY-b.p.y,si=Y.cameraZ-b.p.z,Di=(Jt*ii+pi*bi+mi*si)/Math.max(1e-6,Math.hypot(ii,bi,si));Z.x=Di<0?-At.x:At.x,Z.y=Di<0?-At.y:At.y,Z.z=Di<0?-At.z:At.z;let Bi=Ee?0:Nn(xt,S);kc(Math.abs(b.phi)/(Math.PI*2),J,O);let Oi=v.fontW*I/Ot*(1+J.ringFocus*Bi)/D,Ci=Math.max(8,b.localRadius);ae.y=b.p.y,Ei(_e,I,K,ue,ae,z);let Yi=pt((Ot-z.depth)/(Ci*.3),0,1),ki=Dn(Ot,z.depth,Ci),sr=1-ki,Zi=(1-O.coilT)*lt(.24,.68,sr),Xr=Bi*lt(.25,.65,sr),Rr=bt(.66,.96,zt),Ji=bt(bt(Rr,.94,O.coilT*.85),1,Math.max(Xr,Zi*.65)),nr=bt(Fn(ge,L.x,L.y,-.35*Yi),1,O.coilT*.45*sr),vs=tt*ft*O.opacity*bt(J.ringBackOpacity,1,lt(.12,.8,sr))*Ji*lt(.04,.45,Math.abs(Di))*nr*lt(0,40,Math.min(L.x,K-L.x))*lt(0,28,Math.min(L.y,ue-L.y));if(vs<(O.coilT>.35?.018:.01)){Ta(ie,dt);continue}let ys=J.ringDepthBlur*6.5*ki**1.2*(1-.92*Zi),jr=Gc(O.blur+ys,.25),xi=od(ie,dt);gs(_e,Z,Gt,Oi,te);let Ia=In(L.x,L.y,te),La=(Math.round(vs*200)/200).toFixed(3),Da=String(Math.round(480/Math.max(Ot,4))+(Zi>.5?240:0)),Na=xi.anchor.style;Ia!==xi.transform&&(Na.transform=Ia,xi.transform=Ia),La!==xi.opacity&&(Na.opacity=La,xi.opacity=La),Da!==xi.z&&(Na.zIndex=Da,xi.z=Da);let Ua=Bi>.5;Ua!==xi.focus&&(xi.anchor.toggleAttribute("data-focus",Ua),xi.focus=Ua),!Hc(xi,jr,Oi,zt)&&mt&&xr(xi.ink,mt.span,kt,et.word===0,!1)}if(ie.subPhrase&&ie.subPhrase.glyphs.length>0){let dt=ie.subPhrase.glyphs,et=ie.subPhrase.words,xt=Math.max(1,ie.subPhrase.width),Tt,ft;q<0||q===0&&he<F?(Tt=ie.vocalEnd+1,ft=1):q>0||q===0&&he>F?(Tt=ie.vocalStart-1,ft=0):(Tt=U,ft=fs(st,ie.spans,ie.end,U));let Ot=q<0?ie.end+1:q>0?st.time-1:U;for(let mt=0;mt<dt.length;mt++){let kt=dt[mt];if(!kt.text.trim()){Gr(ie,mt);continue}let zt=Se+ve.subLead+kt.center-le,At=Ee?0:Nn(zt,S),Gt=ed(v.fontW,Rt,J.ringFocus,At),Jt=Un(zt,S,Gt.subFocusGain)*Je;if(Jt>Ne||Jt<-at){Gr(ie,mt);continue}let pi=Jt>=0?1-lt(.8*Ne,Ne,Jt):1-lt(.8*at,at,-Jt);if(pi<=.004){Gr(ie,mt);continue}if(pl(v,Jt,b),!b.valid){Gr(ie,mt);continue}xe.x=b.p.x-b.up.x*Gt.offsetWorld,xe.y=b.p.y-b.up.y*Gt.offsetWorld,xe.z=b.p.z-b.up.z*Gt.offsetWorld,Ei(_e,I,K,ue,xe,L);let mi=L.depth;if(!(mi>4)||L.y<-64||L.y>ue+64){Gr(ie,mt);continue}let ii=b.tangent,bi=b.up,si=ii.y*bi.z-ii.z*bi.y,Di=ii.z*bi.x-ii.x*bi.z,Bi=ii.x*bi.y-ii.y*bi.x,Oi=Y.cameraX-xe.x,Ci=Y.cameraY-xe.y,Yi=Y.cameraZ-xe.z,ki=(si*Oi+Di*Ci+Bi*Yi)/Math.max(1e-6,Math.hypot(Oi,Ci,Yi));if(Z.x=ki<0?-ii.x:ii.x,Z.y=ki<0?-ii.y:ii.y,Z.z=ki<0?-ii.z:ii.z,kc(Math.abs(b.phi)/(Math.PI*2),J,O),O.coilT>.55&&ki<-.12){Gr(ie,mt);continue}let sr=Gt.subFontW*I/mi*(1+Gt.subFocusGain*At)/D,Zi=Math.max(8,b.localRadius);ae.y=xe.y,Ei(_e,I,K,ue,ae,z);let Xr=pt((mi-z.depth)/(Zi*.3),0,1),Rr=Dn(mi,z.depth,Zi),Ji=1-Rr,nr=(1-O.coilT)*lt(.24,.68,Ji),vs=At*lt(.25,.65,Ji),ys=pt(kt.center/xt,0,1),jr=et[kt.word],xi=jr?Wr(jr.span,Ot,kt.word===0,!1).sung:Ml(ys,ft,ie.vocalStart,ie.vocalEnd,Tt,!1).sung,Ia=bt(.68,.96,xi),La=bt(bt(Ia,.88,O.coilT*.85),.98,Math.max(vs,nr*.65))*.92,Da=ki<0?.38:1,Na=(1-.75*O.coilT*Xr)*Da,Ua=bt(Fn(ge,L.x,L.y,-.35*Xr),1,O.coilT*.45*Ji),Fa=tt*pi*O.opacity*Na*bt(J.ringBackOpacity*.55,1,lt(.2,.78,Ji))*La*lt(.04,.45,Math.abs(ki))*Ua*lt(0,40,Math.min(L.x,K-L.x))*lt(0,28,Math.min(L.y,ue-L.y));if(Fa<.042){Gr(ie,mt);continue}let zn=J.ringDepthBlur*6.5*Rr**1.2*(1-.92*nr),yd=Gc(O.blur+zn,.25),Ri=v1(ie,mt);gs(_e,Z,bi,sr,te);let Gn=In(L.x,L.y,te),Hn=(Math.round(Fa*200)/200).toFixed(3),Vn=String(Math.round(480/Math.max(mi,4))+(nr>.5?235:0)),Wn=Ri.anchor.style;Gn!==Ri.transform&&(Wn.transform=Gn,Ri.transform=Gn),Hn!==Ri.opacity&&(Wn.opacity=Hn,Ri.opacity=Hn),Vn!==Ri.z&&(Wn.zIndex=Vn,Ri.z=Vn);let Xn=At>.5;Xn!==Ri.focus&&(Ri.anchor.toggleAttribute("data-focus",Xn),Ri.focus=Xn),Hc(Ri,yd,sr,xi)||(jr?xr(Ri.ink,jr.span,Ot,kt.word===0,!1):Sl(Ri.ink,ys,ft,ie.vocalStart,ie.vocalEnd,Tt,!1))}}}for(let[re,q]of A)ce.has(re)||(q.element.remove(),A.delete(re));j(v,J,tt,le*Je*Ge.pixelsPerUnit,Ne,at,_e,I,K,ue)}function j(X,J,U,Y,_e,I,K,ue,me,ye){let be=J.ringRail*U;if(be<.01){N();return}ct!==""&&(d.style.display="",ct="");let Ge="",ge="",Re=!1,je=!1;for(let Rt=0;Rt<=zc;Rt++){if(pl(X,bt(_e,-I,Rt/zc),C),!C.valid){Re=!1,je=!1;continue}if(Ei(K,ue,me,ye,C.p,ne),!(ne.depth>4)){Re=!1,je=!1;continue}$.y=C.p.y,Ei(K,ue,me,ye,$,B);let Qt=ne.x.toFixed(1)+" "+ne.y.toFixed(1);ne.depth<=B.depth?(Ge+=(Re?"L":"M")+Qt,Re=!0,je=!1):(ge+=(je?"L":"M")+Qt,je=!0,Re=!1)}x.setAttribute("d",Ge),f.setAttribute("d",ge);let Qe=(-Y%m1).toFixed(2);Qe!==gt&&(x.style.strokeDashoffset=f.style.strokeDashoffset=Qe,gt=Qe);let We=(be*bt(J.ringCoilOpacity,1,.35)).toFixed(3),Ct=(be*J.ringBackOpacity*J.ringCoilOpacity*.75).toFixed(3);We!==Et&&(x.style.opacity=We,Et=We),Ct!==Lt&&(f.style.opacity=Ct,Lt=Ct)}l.current=()=>{Kt&&R({...Kt,reset:!1,dt:0})};let H=An(e,i,h,R);return()=>{H(),l.current=null,Yt(),h.replaceChildren()}},[e,t,i]),(0,Xi.jsx)("div",{className:"christmas-orbit-lyrics christmas-ribbon-lyrics christmas-lyric-type","data-orbit-shape":"ribbon","data-still":i||void 0,ref:s,role:"img"})}var Pn=Math.PI/180,Vc=180/Math.PI,fl=(e,t)=>Math.round(e/t)*t,y1=/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}]/u;function hd({stageEvents:e,active:t,reducedMotion:i,params:r,auxMode:a="translation"}){let s=(0,ui.useRef)(null),n=(0,ui.useRef)(r),o=(0,ui.useRef)(a),l=(0,ui.useRef)(null);return(0,ui.useLayoutEffect)(()=>{n.current=r,o.current=a,l.current?.()},[r,a]),(0,ui.useEffect)(()=>{let h=s.current;if(!t||!h)return;let c=h.ownerDocument,p=new Map,d=new Map,u={x:0,y:0,depth:0},f={x:0,y:0,depth:0},x={alpha:0,blur:0},g={alpha:0,blur:0,dy:0,dz:0},m={alpha:0,blur:0,scale:1,z:0,flip:0,emphasis:0},_={alpha:1,blur:0,drift:0},w={dx:0,dy:0,rot:0,z:0},M={slide:0,lift:0,curl:0},E={dy:0,dz:0,rotY:0,rotZ:0},A={R:0,sigma:1,sag:0,flat:!0},v={x:0,y:0,z:0},b={x:0,y:0,z:0},C={x:0,y:0},O=Array(16).fill(0),L={time:0,endTime:void 0},z=[],ne=new Map,B=[],Z=[],ae=[],$="",xe=1/0,te=0,de="",fe="",ot="",pe="",Ce="",Xe=!1,nt=0,Ke=NaN,De=0,_t=null;function yt(N){N.el.remove(),p.delete(N.key)}function tt(){h.replaceChildren(),p.clear(),d.clear(),h.removeAttribute("aria-label"),delete h.dataset.line,Xe=!1,C.x=0,C.y=0,Ke=NaN,De=0,$=""}function Ut(N,T){return al(T.lines,z[N])??(N+1<z.length?T.lines[z[N+1]].time:xe)}function Pe(N,T,y){let R=[T,xe,y,"resident"].join("|");R!==$&&($=R,d.clear(),ae=z.map((j,H)=>Ut(H,N)),Z=Tv(z.map((j,H)=>{let X=N.lines[j],J=Vr(X,ae[H]),U=J[J.length-1],Y=U?U.endTime??ae[H]:ae[H];return{time:X.time,vocalEnd:Number.isFinite(Y)?Math.max(Y,X.time+.3):X.time+4}}),T,!0))}function Be(N){let T=String(N);T!==Ce&&(h.style.setProperty("--tree-lyric-glow",T),Ce=T)}function Oe(N,T,y,R){return h.append(R),{key:N,kind:T,ordinal:y,raw:z[y],el:R,words:[],spans:[],P:{x:0,y:0,z:0},rightW:{x:1,y:0,z:0},upW:{x:0,y:1,z:0},gain:1,lastX:0,lastY:0,depth:1,placed:!1,mountedAt:te,far:!1,seen:0,role:"",transform:"",opacity:"",filter:"",z:"",halfW:0,halfH:0,sepY:0,leaves:[],blocks:[],rows:[],structKey:"",blockKey:"",plainMainEl:null,transEl:null,transTokens:[],transText:"",transTransform:"",transOpacity:"",transFilter:"",vocalStart:0,vocalEnd:0}}function Q(N,T){let y=parseFloat(ot)||32;for(let R of N.rows){R.widthPx=R.el.offsetWidth;let j=parseFloat(getComputedStyle(R.el).fontSize);R.fontPx=Number.isFinite(j)&&j>1?j:y*R.scale,R.sag=Lc(R.widthPx,R.fontPx,N.ordinal,1.35,T,A).sag}for(let R of N.leaves){let j=N.rows[R.row];if(!j){R.u=0;continue}let H=j.el.offsetLeft+j.el.offsetWidth*.5;R.u=R.blockEl.offsetLeft+R.el.offsetLeft+R.el.offsetWidth*.5-H}}function $e(N){let T=parseFloat(ot)||32,y=N.el.offsetWidth*.5,R=0,j=T;for(let H of N.rows){let X=H.el.offsetWidth*.5+Math.abs(H.xEm)*T;X>y&&(y=X),H.sag>R&&(R=H.sag),H.fontPx>j&&(j=H.fontPx)}N.halfW=y,N.halfH=N.el.offsetHeight*.5+(N.rows.length?R*.5+(.22+.16*n.current.flightWave)*j:0)}function ct(N){let T=(N.flightTranslation??1)>.5?o.current:"off",y=(N.flightTranslationScale??.62).toFixed(2);return`${N.flightLayout}|${T}|${y}`}function gt(N,T,y,R){if(!T)return;let j=c.createElement("div");j.className="christmas-flight-translation",j.style.fontSize=pt(R.flightTranslationScale??.62,.45,.85).toFixed(3)+"em",xl(c,j,T,y,N.transTokens),N.el.append(j),N.transEl=j}function Et(N,T,y,R){let j=z[y],H=T.lines[j],X=y+1<z.length?z[y+1]:T.lines.length,J=(R.flightTranslation??1)>.5?o.current:"off",U=ms(T.lines,j,X,J,ae[y]),Y=U.text,_e=N.el;_e.replaceChildren(),_e.classList.remove("christmas-lyric-plain"),delete _e.dataset.flightLayout,N.words=[],N.leaves=[],N.blocks=[],N.rows=[],N.blockKey="",N.plainMainEl=null,N.transEl=null,N.transTokens=[],N.transText=Y,N.transTransform="",N.transOpacity="",N.transFilter="",N.structKey=ct(R);let I=a1(H.text,Vr(H,ae[y]));N.spans=I;let K=Pa(H,I,ae[y]);if(N.vocalStart=K.start,N.vocalEnd=K.end,!I.length){if(Y){_e.dataset.flightLayout="1";let Re=c.createElement("div");Re.className="christmas-flight-row christmas-lyric-plain",Re.textContent=H.text,_e.append(Re),N.plainMainEl=Re,gt(N,Y,U.spans,R)}else _e.classList.add("christmas-lyric-plain"),_e.textContent=H.text;$e(N);return}let ue=Fv(R.flightLayout,y,I.length,H.text.length);_e.dataset.flightLayout=String(ue);let me=0;ue===2&&I.forEach((Re,je)=>{(Re.endTime??Re.time)-Re.time>(I[me].endTime??I[me].time)-I[me].time&&(me=je)});let ye=Jv(ue,I,y),be=ye.length>1,Ge=ue===3?.65:1;ye.forEach((Re,je)=>{let Qe=c.createElement("div");Qe.className="christmas-flight-row",ue===3&&(Qe.dataset.stairRow=String(je)),Math.abs(Re.scale-1)>.005&&(Qe.style.fontSize=Re.scale.toFixed(3)+"em"),_e.append(Qe),N.rows.push({el:Qe,xEm:Re.xEm,z:Re.z,scale:Re.scale,transform:"",widthPx:0,fontPx:32,sag:0,plan:{R:0,sigma:1,sag:0,flat:!0}});for(let We=Re.start;We<Re.end;We++){let Ct=I[We],Rt=c.createElement("span");Rt.className="christmas-flight-wordblock",ue===2&&We===me&&(Rt.style.fontSize="1.35em");let Qt=Ct.text;be&&We===Re.start&&(Qt=Qt.replace(/^\s+/,"")),be&&We===Re.end-1&&(Qt=Qt.replace(/\s+$/,""));let di=y1.test(Qt);(Qt?r1(Qt):[""]).forEach((Ie,se)=>{let le=c.createElement("span");le.className="christmas-flight-char";let Me=Cr(c,Ie);le.append(Me.node),Rt.append(le),N.leaves.push({el:le,blockEl:Rt,word:We,char:se,row:je,u:0,frac:0,cjk:di,ink:Me,transform:"",opacity:"",filter:""})}),Qe.append(Rt),N.blocks.push({el:Rt,word:We,zScale:Ge,transform:""}),N.words.push({glyph:N.leaves[N.leaves.length-1].ink,span:Ct})}});let ge=N.leaves.length;for(let Re=0;Re<ge;Re++)N.leaves[Re].frac=ge>1?Re/(ge-1):0;gt(N,Y,U.spans,R),Q(N,R),$e(N)}function Lt(N,T){let y=z[T],R=c.createElement("div");R.className="christmas-flight-line",R.dataset.flightIndex=String(y),R.setAttribute("aria-hidden","true");let j=Oe("L:"+T,"line",T,R);return Et(j,N,T,n.current),j}function Wt(N,T,y){let R=c.createElement("div");R.className="christmas-flight-line christmas-flight-word",R.dataset.flightIndex=String(z[N]),R.setAttribute("aria-hidden","true");let j=Cr(c,y.text);R.append(j.node),y.timed||R.classList.add("christmas-lyric-plain");let H=Oe("W:"+N+":"+T,"word",N,R);return H.side=y,H.words=[{glyph:j,span:{text:y.text,start:0,end:y.text.length,time:y.time,endTime:Math.max(y.endTime,y.time+.05)}}],H.role="word",H}function W(N,T,y){let R=d.get(T);if(!R){let j=N.lines[z[T]];R=n1(j,Vr(j,ae[T]),ae[T],T,y),d.set(T,R)}return R}function Kt(N,T,y,R,j){let H=N.el.style;T!==N.transform&&(H.transform=T,N.transform=T),y!==N.opacity&&(H.opacity=y,N.opacity=y),R!==N.filter&&(H.filter=R,N.filter=R),j!==N.z&&(H.zIndex=j,N.z=j)}function wt(N,T,y,R=!1){if(N.kind==="word"){if(!N.side)return;N.side.timed?xr(N.words[0].glyph,N.words[0].span,y,!1,R):yr(N.el,T,ae[N.ordinal],y,R);return}if(!(!R&&y<Z[N.ordinal].start-.15)){if(!N.words.length)yr(N.plainMainEl??N.el,T,ae[N.ordinal],y,R);else for(let j of N.leaves)xr(j.ink,N.words[j.word].span,y,j.word===0,R);if(N.transTokens.length>0){let j=fs(T,N.spans,ae[N.ordinal],y);_l(N.transTokens,j,N.vocalStart,N.vocalEnd,y,R)}}}function Yt(N,T,y,R,j,H,X,J,U,Y,_e){let I=pt(De*Y*U.flightAnchor*.55,-.32,.32),K=e1(T,y,R,j,N.ordinal,U,I);N.P.x=K.P.x,N.P.y=K.P.y,N.P.z=K.P.z,N.rightW=K.rightW,N.upW=K.upW,N.gain=U.flightAnchor,Ei(j,H,X,J,N.P,u);let ue=Math.max(30,u.depth),me=Math.min(.42*X,N.halfW*1.04+.06*X),ye=Math.min(.32*J,N.halfH+.05*J),be=pt(u.x,Math.max(.22*X,Math.min(me,X-me)),Math.min(.78*X,Math.max(me,X-me))),Ge=Math.max(.34*J,ye+.06*J),ge=Math.max(.36*J,.72*J-ye*.5),Re=pt(u.y,Ge,ge),je=[];for(let Qe of p.values())Qe!==N&&Qe.kind==="line"&&Qe.placed&&je.push({cx:Qe.lastX,cy:Qe.lastY,hw:Qe.halfW*.96,hh:Qe.halfH*.96,rank:0});if(je.length>0){je.push({cx:be,cy:Re,hw:N.halfW*.96,hh:N.halfH*.96,rank:1});let Qe=Uv(je,.48*_e);Re=pt(Re+Qe[Qe.length-1],Math.max(.22*J,ye+.04*J),Math.max(.24*J,.8*J-ye*.5))}wa(j,H,X,J,be,Re,ue,b),N.P.x=b.x,N.P.y=b.y,N.P.z=b.z,N.lastX=be,N.lastY=Re,N.depth=ue,N.sepY=0,N.placed=!0}function Ze(N,T,y,R,j,H,X,J,U,Y,_e,I){let K=C.x*U,ue=C.y*U;N.gain=H.flightAnchor*Math.min(1,I*R/Math.max(1,Math.abs(K)));let me=pt(X.x-K*N.gain,-.04*R,1.04*R),ye=pt(X.y-ue*N.gain,.24*j,.86*j);wa(T,y,R,j,me,ye,J,b),N.P.x=b.x,N.P.y=b.y,N.P.z=b.z,N.lastX=me,N.lastY=ye,N.depth=J,N.placed=!1;let be=vl(T),Ge=Y*Pn-.6*Math.atan((me-X.x)/y),ge=_e*Pn+.6*Math.atan((ye-X.y)/y),Re=Ea(be.right,be.up,Ge);N.rightW=Re,N.upW=Ea(be.up,Re,-ge)}function Xt(N){let T=n.current;Be(T.flightGlow);let y=Ec(N.width,N.height,T)+"px";y!==ot&&(h.style.fontSize=y,ot=y);let R=ne.get(N.index);if(R===void 0&&z.length>0){let Y=0,_e=z.length;for(;Y<_e;){let I=Y+_e>>>1;N.lines[z[I]].time<=N.time?Y=I+1:_e=I}R=Math.max(0,Y-1)}for(let Y of[...p.values()])Y.ordinal!==R&&yt(Y);if(R===void 0){h.removeAttribute("aria-label"),delete h.dataset.line;return}ae.length||(ae=z.map((Y,_e)=>Ut(_e,N)));let j=z[R],H=ct(T),X=p.get("L:"+R);X?X.structKey!==H&&Et(X,N,R,T):(X=Lt(N,R),p.set(X.key,X)),h.dataset.line=String(j),h.setAttribute("aria-label",X.transText?`${N.lines[j].text}\uFF08${X.transText}\uFF09`:N.lines[j].text),X.el.dataset.flightRole="focus",wt(X,N.lines[j],N.time,!0);let J=[...X.words].reverse().find(Y=>N.time>=Y.span.time)?.glyph.node,U=X.el;if(U.scrollHeight>U.clientHeight){let Y=U.scrollHeight-U.clientHeight;U.scrollTop=J?pt(J.offsetTop-38,0,Y):0}}function vt(N){if(_t=N,!N){tt();return}(N.reset||N.lines!==B)&&tt(),N.lines!==B&&(B=N.lines,z=[],ne=new Map,xe=1/0,ae=[],B.forEach((F,ee)=>{(ee===0||B[ee-1].time!==F.time)&&z.push(ee),ne.set(ee,z.length-1)}));let T=N.projection;if(N.reducedMotion||!T){Xt(N);return}let y=n.current,R=N.time,j=N.width,H=N.height,X=T.view,J=T.focalLengthPx,U=y.flightLyricDistance;te+=N.dt;let Y=z.length-1;ne.get(N.index)===Y&&Number.isFinite(N.end)&&N.end!==xe&&(xe=N.end,$=""),Pe(N,y.flightLyricPreview,y.flightScatter);let _e=j+"x"+H;if(_e!==de){de=_e;for(let F of[...p.values()])yt(F);Xe=!1}let I=J.toFixed(1);(!fe||Math.abs(J-Number(fe))>.5)&&(fe=I);let K=Ec(j,H,y),ue=K.toFixed(2)+"px",me=ue!==ot;me&&(h.style.fontSize=ue,ot=ue);let ye=y.flightArc.toFixed(3),be=ye!==pe;be&&(pe=ye),Be(y.flightGlow);let Ge=N.playing&&T.genesis>=1,ge=lt(.55,.9,T.genesis),Re=Math.max(22,U*1.75),je=Math.atan2(T.cameraX,T.cameraZ);if(Number.isNaN(Ke))Ke=je;else if(Ge&&N.dt>0){let F=Math.atan2(Math.sin(je-Ke),Math.cos(je-Ke));De=Sa(De,F/Math.max(N.dt,.001),3,N.dt),Ke=je}let Qe={x:j/2,y:H*(xv+y.flightHeight)};if(!Xe)wa(X,J,j,H,Qe.x,Qe.y,Re,v),Xe=!0;else{if(Ge&&N.dt>0){Ei(X,J,j,H,v,f);let F=f.x-Qe.x,ee=f.y-Qe.y;f.depth>.05*Re&&Math.hypot(F,ee)<.35*H&&(C.x=Sa(C.x,F/Math.max(N.dt,.001),3,N.dt),C.y=Sa(C.y,ee/Math.max(N.dt,.001),3,N.dt))}wa(X,J,j,H,Qe.x,Qe.y,Re,v)}let We=-1;{let F=0,ee=Z.length;for(;F<ee;){let He=F+ee>>>1;Z[He].appear<=R?F=He+1:ee=He}We=F-1}nt++;for(let F=Math.max(0,We-3);F<=We;F++){let ee=Z[F];if(R>=ee.release+y.flightFade+1)continue;let He=p.get("L:"+F);if(!He){He=Lt(N,F);let ut=pt((ee.start+Math.min(ee.vocalEnd,ee.release))/2-R,0,2.6);Yt(He,T.cameraX,T.cameraY,T.cameraZ,X,J,j,H,y,ut,K),p.set(He.key,He)}He.seen=nt,W(N,F,y.flightScatter).slice(0,y.flightScatter).forEach((ut,ke)=>{let we=Math.min(ee.release,ee.vocalEnd+1.4);if(R>=we+y.flightFade+.6)return;let rt="W:"+F+":"+ke,Ae=p.get(rt);if(!Ae){Ae=Wt(F,ke,ut);let Je=(F+ke)%3,Ne={x:j/2+ut.side*(.24+.05*ke)*j,y:H*(.32+.09*Je)},at=Re*Kv[Je],St=Math.sin((F*5+ke*3+1)*2.399);Ze(Ae,X,J,j,H,y,Ne,at,Math.max(0,ut.time-R),y.flightTilt*9*St,y.flightTilt*8*Math.sin((F*3+ke*7+2)*1.713),.3),Ae.far=at>1.3*Re,p.set(rt,Ae)}Ae.seen=nt})}for(let[F,ee]of p)ee.seen!==nt&&(ee.el.remove(),p.delete(F));let Ct=-1,Rt="",Qt=ct(y),di=vl(X),Ie=di.back,se=di.up,le=4+8*y.flightTilt,Me=.8+2*y.flightTilt;for(let F of p.values()){let ee=Z[F.ordinal],He=N.lines[F.raw];F.kind==="line"&&(F.structKey===Qt?(me||be)&&(Q(F,y),$e(F)):Et(F,N,F.ordinal,y)),Ei(X,J,j,H,F.P,u);let ut=!F.placed,ke=u.x,we=u.y,rt=F.kind==="line"?Math.max(30,u.depth):Math.max(24,u.depth),Ae=rt;if(ut||Ge)if(F.kind==="line"){u.depth<=12&&!ut&&(ke=F.lastX,we=F.lastY);let Le=Pc(ee,R,y);Ae=Re*sl(rt/Re,Le.lo,Le.hi),Ge&&R>ee.vocalEnd+1&&(rt=bt(rt,Ae,lt(1,2.8,R-ee.vocalEnd)*Math.min(1,N.dt*2.2)))}else Ae=Re*sl(rt/Re,.9,2);else{rt=F.depth;let Le=Pc(ee,R,y);Ae=Re*sl(rt/Re,Le.lo,Le.hi)}let Je=Math.min(1,Re/Math.max(Ae,.35*Re)),Ne=F.kind==="line"&&F.ordinal===0&&R<ee.start,at=F.kind==="line"?Ne?bt(Je*.94,Je,lt(-.25,.3,R-ee.start)):Ev(ee,R,Je):Math.min(Je,.92);if(ut){if(F.placed=!0,F.kind==="line"){let Le=Math.sin((Me+1)*Pn),Ye=Math.min(.42*j,F.halfW*at*1.05+.055*j),ze=Math.min(.32*H,(F.halfH+F.halfW*Le)*at+.04*H),st=Math.max(ze,.12*H+ze*.85);ke=pt(ke,Math.min(Ye,j-Ye),Math.max(Ye,j-Ye)),we=pt(we,Math.min(st,H-ze),Math.max(st,H-ze))}}else if(Ge)if(F.kind==="line"){let Le=1-.78*lt(-.08,y.flightFade*.55,R-ee.release),Ye=1-lt(-.12,.1,R-ee.release),ze=F.gain*Le,st=F.gain*Ye,Ee=Math.sin((Me+1)*Pn),Ue=Math.min(.42*j,F.halfW*at*1.05+.055*j),dt=Math.min(.32*H,(F.halfH+F.halfW*Ee)*at+.04*H),et=Math.max(dt,.12*H+dt*.85),xt=.05*j,Tt=.05*H,ft=Math.max(.22*j,Ue+xt),Ot=Math.min(.78*j,j-Ue-xt),mt=Math.max(.32*H,et+Tt),kt=Math.min(.74*H,H-dt-Tt);ke=Ic(F.lastX,ke-F.lastX,Math.min(ft,Ot),Math.max(ft,Ot),xt,ze),we=Ic(F.lastY,we-F.lastY,Math.min(mt,kt),Math.max(mt,kt),Tt,st),ke=pt(ke,Math.min(Ue,j-Ue),Math.max(Ue,j-Ue)),we=pt(we,Math.min(et,H-dt),Math.max(et,H-dt))}else ke=F.lastX+F.gain*.55*(ke-F.lastX),we=F.lastY+F.gain*.55*(we-F.lastY);else ke=F.lastX,we=F.lastY;if(!(rt>10)){Kt(F,F.transform,"0","none",F.z);continue}if(Ge||!Number.isFinite(F.lastX)?wa(X,J,j,H,ke,we,rt,b):wa(X,J,j,H,ke,we,F.depth,b),F.P.x=b.x,F.P.y=b.y,F.P.z=b.z,F.lastX=ke,F.lastY=we,F.depth=rt,F.kind==="line"&&Ge){let Le=qc(F.rightW,F.upW,Ie,le),Ye=Yc(Le.right,Le.up,se,Me);F.rightW=Ye.right,F.upW=Ye.up}let St=N.titleFallback?Math.max(R,ee.start+.35):R,it=F.kind==="line"&&F.leaves.length>0;if(F.kind==="line")Rc(it?{appear:ee.appear,start:ee.start,release:1/0}:ee,St,y,x);else{let Le=Math.min(ee.release,ee.vocalEnd+1.4);Rc({appear:ee.appear,start:F.side.time,release:Le},R,y,x),x.alpha*=.5*lt(.12*H,.24*H,we)*lt(.42*Re,.85*Re,rt),F.far&&(x.blur+=1.5*y.flightFocusBlur)}gs(X,F.rightW,F.upW,at,O);let S=F.kind==="line"?1-lt(-.1,.35,R-ee.release):1,D=it?0:y.flightWave*2.4*(Math.sin(te*3.5-F.ordinal)*.72+Math.sin(te*5.95+.8)*.28),V=(y.flightHover*1.6*Math.sin(R*.85+F.ordinal*1.7)+D)*S,G=y.flightHover*.32*Math.sin(R*.65+F.ordinal)+(it?0:y.flightWave*.6*Math.cos(te*3.5-F.ordinal)),k=lt(0,.3,te-F.mountedAt),oe=lt(-.06*j,.04*j,Math.min(ke,j-ke)),ce=jc(O),re=Ne?x.blur*.25:x.blur,q=fl(Math.min(re/Math.max(at,.55),8),.25),he=F.kind==="word"?"word":R<ee.start-.15&&!Ne?"wait":R<ee.release?"focus":"release",ve=lt(0,y.flightFade,R-ee.appear),Se=Ne?bt(.84*ve,x.alpha,lt(-.15,.35,R-ee.start)):x.alpha,ie=(it?ve:Se)*k*ge*oe;if(it){let Le=y.flightWordDepth+"|"+y.flightLayout;if(Le!==F.blockKey){F.blockKey=Le;for(let et of F.rows){let xt=Math.abs(et.xEm)>.001?(et.xEm/et.scale).toFixed(3)+"em":"0",Tt=(et.z*y.flightWordDepth).toFixed(1)+"px",ft=xt==="0"&&Tt==="0.0px"?"":`translate3d(${xt},0,${Tt})`;ft!==et.transform&&(et.el.style.transform=ft,et.transform=ft)}for(let et of F.blocks){let xt=`translate3d(0,0,${(Cv[et.word%6]*et.zScale*.22*y.flightWordDepth).toFixed(1)}px)`;xt!==et.transform&&(et.el.style.transform=xt,et.transform=xt)}}let Ye=Lv(ee,R,y);for(let et of F.rows)Lc(et.widthPx,et.fontPx,F.ordinal,Ye,y,et.plan);let ze=y.flightFocusBlur*bt(1.4,0,ve)*(Ne?.18:1-lt(-.15,.35,R-ee.start)),st=Ne?ve*.88:lt(-.2,.15,R-ee.start)*(1-lt(0,.25,R-ee.release)),Ee=Math.hypot(C.x,C.y),Ue=Ee>1?C.x/Ee:-1,dt=Er(y.flightArc);for(let et of F.leaves){let xt=F.words[et.word].span,Tt=et.cjk?y.flightStagger:y.flightStagger*.35;L.time=xt.time+et.char*Tt/1e3,L.endTime=xt.endTime,Rv(L,R,et.word,y,m),Pv(et.word,R,ee.release,y,_);let ft=F.rows[et.row];Iv(et.u,ft.plan,y,w),Dv(L,R,et.word,y,M),Nv(et.u,ft.widthPx,ft.fontPx,et.row,te,y,E);let Ot=M.slide*.42+.06*dt*y.flightPop*_.drift,mt=(M.curl+10*_.drift)*dt,kt=M.lift*.5,zt=ft.fontPx,At=Ot*zt,Gt=kt*zt,Jt=w.rot,pi=Math.cos(Jt),mi=Math.sin(Jt),ii=dt*(.6+.4*Math.abs(Math.sin(et.word*2.7+et.char)))*8*y.flightPop*_.drift/Math.max(at,.55),bi=w.dx+At*pi+Gt*mi+Ue*ii,si=w.dy+At*mi-Gt*pi+E.dy,Di=w.z+m.z*.32+E.dz,Bi=Jt*Vc+mt+E.rotZ,Oi=m.flip*.32,Ci=`translate3d(${bi.toFixed(2)}px,${si.toFixed(2)}px,${Di.toFixed(2)}px) rotateZ(${Bi.toFixed(2)}deg) rotateY(${E.rotY.toFixed(2)}deg) rotateX(${Oi.toFixed(2)}deg) scale(${m.scale.toFixed(3)})`,Yi=lt(0,.35,R-ee.appear-et.frac*.35),ki=bt(m.alpha,Math.max(.78,m.alpha),st),sr=m.blur*(1-.85*st),Zi=(ie*Yi*ki*_.alpha).toFixed(3),Xr=Math.max(ze,sr*y.flightFocusBlur)+_.blur,Rr=fl(Math.min(Xr/Math.max(at,.55),8),.25),Ji=Rr>.15?`blur(${Rr.toFixed(2)}px)`:"none",nr=et.el.style;Ci!==et.transform&&(nr.transform=Ci,et.transform=Ci),Zi!==et.opacity&&(nr.opacity=Zi,et.opacity=Zi),Ji!==et.filter&&(nr.filter=Ji,et.filter=Ji)}if(F.transEl){Av(ee,R,y,g);let et=y.flightWave*.85*Math.sin(te*3.2-F.ordinal-.6)*S,xt=`translate3d(0,${(g.dy+et).toFixed(2)}px,${g.dz.toFixed(2)}px)`,Tt=Ne?Math.max(g.alpha,ve*.76):g.alpha,ft=Ne?g.blur*.22:g.blur,Ot=(Tt*k*ge*oe).toFixed(3),mt=fl(Math.min(ft/Math.max(at,.55),8),.25),kt=mt>.15?`blur(${mt.toFixed(2)}px)`:"none",zt=F.transEl.style;xt!==F.transTransform&&(zt.transform=xt,F.transTransform=xt),Ot!==F.transOpacity&&(zt.opacity=Ot,F.transOpacity=Ot),kt!==F.transFilter&&(zt.filter=kt,F.transFilter=kt)}}else if(F.transEl){let Le=`translate3d(0,0,${(-3.6*y.flightWordDepth).toFixed(2)}px)`,Ye=bt(.72,.9,lt(-.15,.3,R-ee.start)).toFixed(3),ze=F.transEl.style;Le!==F.transTransform&&(ze.transform=Le,F.transTransform=Le),Ye!==F.transOpacity&&(ze.opacity=Ye,F.transOpacity=Ye),F.transFilter!=="none"&&(ze.filter="none",F.transFilter="none")}let qe=`translate3d(${ke.toFixed(2)}px,${(we+V).toFixed(2)}px,0) translate(-50%,-50%) perspective(${fe}px) matrix3d(${ce}) rotate(${G.toFixed(2)}deg)`;F.kind==="line"&&it?Kt(F,qe,"1","none",String(Math.round(1e3*at))):Kt(F,qe,ie.toFixed(3),x.blur>.15&&q>0?`blur(${q.toFixed(2)}px)`:"none",String(Math.round(1e3*at))),F.role!==he&&(F.el.dataset.flightRole=he,F.role=he),F.kind==="line"&&he==="focus"&&F.raw>=Ct&&(Ct=F.raw,Rt=F.transText),wt(F,He,N.titleFallback?Math.max(He.time,R):R,N.titleFallback)}h.dataset.camPitch=(Math.asin(pt(-Ie.y,-1,1))*Vc).toFixed(2);let Te=Ct>=0?Rt?`${N.lines[Ct].text}\uFF08${Rt}\uFF09`:N.lines[Ct].text:"";Ct>=0?(h.dataset.line!==String(Ct)&&(h.dataset.line=String(Ct)),h.getAttribute("aria-label")!==Te&&h.setAttribute("aria-label",Te)):h.hasAttribute("data-line")&&(delete h.dataset.line,h.removeAttribute("aria-label"))}l.current=()=>{_t&&vt({..._t,reset:!1,dt:0})};let Mt=An(e,i,h,vt);return()=>{Mt(),l.current=null,tt()}},[e,t,i]),(0,Xi.jsx)("div",{className:"christmas-flight-lyrics christmas-lyric-type","data-still":i||void 0,ref:s,role:"img"})}function ud(){return(0,Xi.jsxs)("svg",{width:"18",height:"18",viewBox:"0 0 20 20",fill:"none","aria-hidden":"true",focusable:"false",children:[(0,Xi.jsx)("path",{d:"M6.15142 0.674797C6.97378 1.49716 7.43485 1.95822 8.25721 2.78058",stroke:"currentColor",strokeWidth:"1.35285",strokeLinecap:"round",strokeLinejoin:"round"}),(0,Xi.jsx)("path",{d:"M8.25714 2.78049H4.88789C2.56184 2.78049 0.676321 4.66601 0.676321 6.99206V7.41321",stroke:"currentColor",strokeWidth:"1.35285",strokeLinecap:"round",strokeLinejoin:"round"}),(0,Xi.jsx)("path",{d:"M13.8425 19.3252L11.7367 17.2194",stroke:"currentColor",strokeWidth:"1.35285",strokeLinecap:"round",strokeLinejoin:"round"}),(0,Xi.jsx)("path",{d:"M11.7368 17.2195H15.106C17.4321 17.2195 19.3176 15.334 19.3176 13.0079V12.5868",stroke:"currentColor",strokeWidth:"1.35285",strokeLinecap:"round",strokeLinejoin:"round"}),(0,Xi.jsx)("path",{d:"M11.3117 5.78049C11.763 5.78049 12.1958 5.95977 12.5149 6.27889C12.834 6.59801 13.0133 7.03083 13.0133 7.48213V12.5871C13.0133 13.0384 12.834 13.4712 12.5149 13.7903C12.1958 14.1094 11.763 14.2887 11.3117 14.2887H6.20672C5.75542 14.2887 5.3226 14.1094 5.00348 13.7903C4.68436 13.4712 4.50508 13.0384 4.50508 12.5871V7.48213C4.50508 7.03083 4.68436 6.59801 5.00348 6.27889C5.3226 5.95977 5.75542 5.78049 6.20672 5.78049H11.3117ZM15.7555 7.07289C15.8196 7.03026 15.894 7.0058 15.9708 7.00212C16.0477 6.99845 16.1241 7.01569 16.192 7.05201C16.2598 7.08833 16.3165 7.14237 16.3561 7.20837C16.3956 7.27438 16.4165 7.34988 16.4166 7.42683V12.6424C16.4165 12.7193 16.3956 12.7948 16.3561 12.8608C16.3165 12.9268 16.2598 12.9809 16.192 13.0172C16.1241 13.0535 16.0477 13.0707 15.9708 13.0671C15.894 13.0634 15.8196 13.0389 15.7555 12.9963L13.8641 11.7362V8.33295L15.7555 7.07289Z",fill:"currentColor"})]})}var cd=`.pf-christmas-root {
  --kw-palette-frost-300: #cad6e5;
  --kw-palette-aurora-300: #33c9ff;
  --kw-palette-surface-white: #ffffff;
  --kw-palette-slate-500: #757b85;
  --kw-christmas-drawer-solid: #080a10;
  --kw-christmas-gold: #ebd09e;
  --kw-christmas-gold-bright: #ffe8be;
  --kw-christmas-ink: #f3ede2;
  --kw-christmas-ink-muted: #f3ede2b8;
  --kw-christmas-glass-hover: #141720d6;
  --kw-christmas-border-strong: #ffe0a6ad;
  --kw-palette-night-1000: #000000;
  --kw-palette-wave-lilac: #d9cbff;
  --kw-palette-vip-super-fill-day: #c7906b;
  --surface-ink: #e9edf2;
  --surface-line: #ffffff1c;
  --surface-glass-solid: #171a20;
  --wave-ease: linear(0.000000,0.000002,0.000019,0.000063,0.000148,0.000289,0.000500,0.000794,0.001185,0.001687,0.002315,0.003081,0.004000,0.005086,0.006352,0.007813,0.009481,0.011373,0.013500,0.015877,0.018519,0.021437,0.024648,0.028164,0.032000,0.036169,0.040685,0.045563,0.050815,0.056456,0.062500,0.068961,0.075852,0.083188,0.090981,0.099248,0.108000,0.117252,0.127019,0.137313,0.148148,0.159539,0.171500,0.184044,0.197185,0.210938,0.225315,0.240331,0.256000,0.272336,0.289352,0.307062,0.325481,0.344623,0.364500,0.385127,0.406519,0.428687,0.451648,0.475414,0.500000,0.524586,0.548352,0.571313,0.593481,0.614873,0.635500,0.655377,0.674519,0.692937,0.710648,0.727664,0.744000,0.759669,0.774685,0.789063,0.802815,0.815956,0.828500,0.840461,0.851852,0.862688,0.872981,0.882748,0.892000,0.900752,0.909019,0.916813,0.924148,0.931039,0.937500,0.943544,0.949185,0.954438,0.959315,0.963831,0.968000,0.971836,0.975352,0.978563,0.981481,0.984123,0.986500,0.988627,0.990519,0.992188,0.993648,0.994914,0.996000,0.996919,0.997685,0.998313,0.998815,0.999206,0.999500,0.999711,0.999852,0.999938,0.999981,0.999998,1.000000);
}
.pf-christmas-root .wave-christmas-cam-toggle {
z-index: 6;
  background: color-mix(in srgb, var(--surface-ink) 5%, transparent);
  -webkit-backdrop-filter: blur(4.5px);
  width: 36px;
  height: 36px;
  color: var(--surface-ink);
  cursor: pointer;
  opacity: 1;
  transition:
    opacity 0.42s var(--wave-ease),
    translate 0.42s var(--wave-ease),
    background 0.2s var(--wave-ease),
    transform 0.14s var(--wave-ease);
  -webkit-app-region: no-drag;
  border: 0;
  border-radius: 50%;
  place-items: center;
  padding: 0;
  display: grid;
  position: absolute;
  top: 180px;
  right: 51px;
}

.pf-christmas-root .wave-christmas-cam-toggle:before {
content: "";
  border-radius: inherit;
  background: linear-gradient(
    136.7deg,
    color-mix(in srgb, var(--surface-ink) 20%, transparent) 0%,
    color-mix(in srgb, var(--surface-ink) 5%, transparent) 30.3%,
    color-mix(in srgb, var(--surface-ink) 5%, transparent) 62.5%,
    color-mix(in srgb, var(--surface-ink) 10%, transparent) 100%
  );
  -webkit-mask:
    linear-gradient(var(--surface-ink) 0 0) content-box,
    linear-gradient(var(--surface-ink) 0 0);
  mask:
    linear-gradient(var(--surface-ink) 0 0) content-box,
    linear-gradient(var(--surface-ink) 0 0);
  pointer-events: none;
  padding: 0.9px;
  position: absolute;
  inset: 0;
  -webkit-mask-composite: xor;
  mask-composite: exclude;
}

.pf-christmas-root .wave-christmas-cam-toggle svg {
opacity: 0.7;
  transition: opacity 0.2s var(--wave-ease);
  display: block;
}

.pf-christmas-root .wave-christmas-cam-toggle:hover {
background: color-mix(in srgb, var(--surface-ink) 12%, transparent);
}

.pf-christmas-root .wave-christmas-cam-toggle:hover svg {
opacity: 0.95;
}

.pf-christmas-root .wave-christmas-cam-toggle:active {
transform: scale(0.95);
}

.pf-christmas-root .wave-christmas-cam-toggle:focus-visible {
outline: 1px solid color-mix(in srgb, var(--surface-ink) 63%, transparent);
  outline-offset: 2px;
}

.pf-christmas-root[data-immersive-controls="hidden"] .wave-christmas-cam-toggle {
opacity: 0;
  pointer-events: none;
  translate: 7px;
}

.pf-christmas-root[data-immersive-controls="hidden"] .wave-christmas-cam-toggle:focus-visible {
opacity: 1;
  pointer-events: auto;
  translate: 0;
}

@media (max-width: 850px) {
.pf-christmas-root .wave-christmas-cam-toggle {
right: 24px;
}
}

.pf-christmas-root .wave-christmas-cam-toast {
top: var(--classic-sheet-toolbar-top, 24px);
  z-index: 8;
  border: 1px solid var(--surface-line);
  background: var(--surface-glass-solid);
  color: var(--surface-ink);
  white-space: nowrap;
  pointer-events: none;
  animation: wave-christmas-cam-toast 0.22s var(--wave-ease) both;
  border-radius: 14px;
  padding: 9px 16px;
  font-size: 11px;
  position: absolute;
  left: 50%;
  transform: translate(-50%);
}

@keyframes wave-christmas-cam-toast {
0% {
    opacity: 0;
    transform: translate(-50%, -4px);
  }
  to {
    opacity: 1;
    transform: translate(-50%);
  }
}

.pf-christmas-root .christmas-lyric-type {
--tree-lyric-tint: color-mix(in srgb, var(--kw-palette-frost-300) 68%, var(--kw-palette-aurora-300));
  --tree-lyric-paper: var(--kw-palette-surface-white);
  --tree-lyric-rest: color-mix(in srgb, var(--kw-palette-frost-300) 80%, var(--kw-palette-slate-500));
  --tree-lyric-shade: var(--kw-christmas-drawer-solid);
  --tree-lyric-glow: 1;
  letter-spacing: 0.022em;
  color: var(--tree-lyric-rest);
  text-shadow: none;
  font-family:
    MiSans,
    PingFang SC,
    SF Pro Display,
    Segoe UI Variable Display,
    HarmonyOS Sans SC,
    Microsoft YaHei UI,
    sans-serif;
  font-weight: 650;
  line-height: 1.22;
}

.pf-christmas-root .christmas-lyric-glyph {
white-space: pre;
  color: var(--tree-lyric-rest);
  text-shadow:
    0 0 0.05em color-mix(in srgb, var(--tree-lyric-shade) 72%, transparent),
    0 0.03em 0.26em color-mix(in srgb, var(--tree-lyric-shade) 46%, transparent);
  transform-origin: 50% 80%;
  transform: translateY(calc(-2.8px * var(--lyric-lift, 0))) scale(calc(1 + 0.042 * var(--lyric-lift, 0)));
  display: inline-block;
  position: relative;
}

.pf-christmas-root .christmas-lyric-glyph:not([data-lifting]) {
transform: none;
}

.pf-christmas-root .christmas-lyric-glyph:not([data-lit]):after {
content: none;
}

.pf-christmas-root .christmas-lyric-glyph:after {
content: attr(data-ink) / "";
  pointer-events: none;
  color: #0000;
  text-shadow:
    0 0 0.08em color-mix(in srgb, var(--tree-lyric-paper) calc(30% * var(--tree-lyric-glow)), transparent),
    0 0 0.32em
      color-mix(
        in srgb,
        var(--tree-lyric-tint) calc((20% + var(--crest, 0%) * 0.5) * var(--tree-lyric-glow)),
        transparent
      ),
    0 0 0.85em
      color-mix(in srgb, var(--tree-lyric-tint) calc(var(--crest, 0%) * 0.34 * var(--tree-lyric-glow)), transparent);
  background: linear-gradient(
    180deg,
    var(--tree-lyric-paper) 16%,
    color-mix(in srgb, var(--tree-lyric-paper) 80%, var(--tree-lyric-tint)) 53%,
    color-mix(
        in srgb,
        color-mix(in srgb, var(--tree-lyric-paper) 40%, var(--tree-lyric-tint)),
        var(--tree-lyric-paper) var(--crest, 0%)
      )
      92%
  );
  opacity: var(--sung, 0%);
  -webkit-background-clip: text;
  background-clip: text;
  position: absolute;
  inset: 0;
}

.pf-christmas-root .christmas-lyric-plain,
.pf-christmas-root .christmas-lyric-plain .christmas-lyric-glyph:not([data-sub-ink]) {
color: color-mix(in srgb, var(--tree-lyric-rest), var(--tree-lyric-paper) var(--line-sung, 0%));
  text-shadow: none;
}

.pf-christmas-root .christmas-orbit-lyrics {
z-index: 4;
  pointer-events: none;
  -webkit-user-select: none;
  user-select: none;
  contain: layout style;
  position: absolute;
  inset: 0;
  overflow: hidden;
}

.pf-christmas-root .christmas-orbit-lyrics[hidden] {
visibility: hidden;
  display: block;
}

.pf-christmas-root .christmas-orbit-lyrics__lines {
perspective: var(--orbit-perspective, none);
  perspective-origin: 50%;
  position: absolute;
  inset: 0;
}

.pf-christmas-root .christmas-orbit-lyrics__line {
position: absolute;
  inset: 0;
}

.pf-christmas-root .christmas-orbit-lyrics:not([data-still]) .christmas-orbit-lyrics__line {
display: contents;
}

.pf-christmas-root .christmas-orbit-lyrics__rail {
pointer-events: none;
  width: 100%;
  height: 100%;
  position: absolute;
  inset: 0;
  overflow: visible;
}

.pf-christmas-root .christmas-orbit-lyrics__rail path {
fill: none;
  stroke: color-mix(in srgb, var(--tree-lyric-paper) 55%, var(--tree-lyric-tint));
  stroke-width: 2px;
  stroke-linecap: round;
  stroke-dasharray: 0.6 10.4;
  vector-effect: non-scaling-stroke;
}

.pf-christmas-root .christmas-orbit-lyrics[data-still] .christmas-orbit-lyrics__rail {
display: none;
}

.pf-christmas-root .christmas-orbit-lyrics__glyph {
white-space: pre;
  transform-origin: 50%;
  will-change: auto;
  backface-visibility: hidden;
  line-height: 1.2;
  display: inline-block;
  position: absolute;
  top: 0;
  left: 0;
}

.pf-christmas-root .christmas-orbit-lyrics__glyph[data-focus] {
will-change: transform, opacity;
}

.pf-christmas-root .christmas-orbit-lyrics__glyph[data-defocus="rest"] {
--defocus-ink: var(--tree-lyric-rest);
}

.pf-christmas-root .christmas-orbit-lyrics__glyph[data-defocus="sung"] {
--defocus-ink: color-mix(in srgb, var(--tree-lyric-paper) 84%, var(--tree-lyric-tint));
}

.pf-christmas-root .christmas-orbit-lyrics__glyph[data-defocus] .christmas-lyric-glyph {
color: #0000;
  text-shadow:
    0 0 var(--glyph-blur, 2px) var(--defocus-ink),
    0 0 calc(var(--glyph-blur, 2px) + 0.14em) color-mix(in srgb, var(--tree-lyric-shade) 54%, transparent);
  transform: none;
}

.pf-christmas-root .christmas-orbit-lyrics__glyph[data-defocus] .christmas-lyric-glyph:after {
content: none;
}

.pf-christmas-root .christmas-orbit-lyrics__glyph[data-sub] {
--tree-lyric-rest: color-mix(in srgb, var(--kw-palette-frost-300) 82%, var(--kw-palette-surface-white));
  font-weight: 560;
}

.pf-christmas-root .christmas-orbit-lyrics__glyph[data-sub] .christmas-lyric-glyph {
text-shadow:
    0 0 0.08em color-mix(in srgb, var(--tree-lyric-shade) 88%, transparent),
    0 0.04em 0.32em color-mix(in srgb, var(--tree-lyric-shade) 66%, transparent);
}

.pf-christmas-root .christmas-orbit-lyrics__still-sub {
letter-spacing: 0.03em;
  opacity: 0.92;
  --tree-lyric-rest: color-mix(in srgb, var(--kw-palette-frost-300) 84%, var(--kw-palette-surface-white));
  margin-top: 0.28em;
  font-size: 0.62em;
  font-weight: 560;
  line-height: 1.36;
  display: block;
}

.pf-christmas-root .christmas-orbit-lyrics[data-still] .christmas-orbit-lyrics__line {
text-align: center;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  text-wrap: balance;
  width: max-content;
  max-width: 84%;
  line-height: 1.55;
  inset: 64% auto auto 50%;
  transform: translate(-50%, -50%);
}

.pf-christmas-root .christmas-orbit-lyrics[data-still] .christmas-orbit-lyrics__glyph {
white-space: pre-wrap;
  position: static;
}

.pf-christmas-root .christmas-flight-lyrics {
z-index: 4;
  pointer-events: none;
  -webkit-user-select: none;
  user-select: none;
  contain: layout style;
  position: absolute;
  inset: 0;
  overflow: hidden;
}

.pf-christmas-root .christmas-flight-line {
transform-origin: 50%;
  text-align: center;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  text-wrap: balance;
  will-change: transform;
  backface-visibility: hidden;
  width: max-content;
  max-width: min(76vw, 20em);
  transform-style: preserve-3d;
  padding: 0.1em 0.16em;
  line-height: 1.26;
  position: absolute;
  top: 0;
  left: 0;
}

.pf-christmas-root .christmas-flight-word,
.pf-christmas-root .christmas-lyric-plain {
will-change: transform, opacity, filter;
}

.pf-christmas-root .christmas-flight-line[data-flight-layout] {
flex-direction: column;
  align-items: center;
  gap: 0.32em;
  display: flex;
}

.pf-christmas-root .christmas-flight-line[data-flight-layout="3"] {
letter-spacing: 0.025em;
  max-width: min(86vw, 26em);
  line-height: 1.24;
}

.pf-christmas-root .christmas-flight-row {
white-space: pre;
  transform-style: preserve-3d;
  justify-content: center;
  align-items: baseline;
  display: flex;
}

.pf-christmas-root .christmas-flight-wordblock {
transform-style: preserve-3d;
  display: inline-block;
  position: relative;
}

.pf-christmas-root .christmas-flight-char {
transform-origin: 50% 62%;
  transform-style: preserve-3d;
  will-change: transform, opacity, filter;
  backface-visibility: hidden;
  padding-inline: 0.018em;
  display: inline-block;
}

.pf-christmas-root .christmas-flight-word {
white-space: pre;
  font-size: 0.72em;
}

.pf-christmas-root .christmas-flight-translation {
letter-spacing: 0.03em;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  text-wrap: balance;
  max-width: min(74vw, 28em);
  transform-style: preserve-3d;
  will-change: transform, opacity;
  backface-visibility: hidden;
  --tree-lyric-rest: color-mix(in srgb, var(--kw-palette-frost-300) 84%, var(--kw-palette-surface-white));
  margin-top: 0.08em;
  font-weight: 560;
  line-height: 1.34;
  display: block;
}

.pf-christmas-root .christmas-flight-translation .christmas-lyric-glyph {
text-shadow:
    0 0 0.08em color-mix(in srgb, var(--tree-lyric-shade) 90%, transparent),
    0 0.04em 0.34em color-mix(in srgb, var(--tree-lyric-shade) 70%, transparent);
}

.pf-christmas-root .christmas-flight-lyrics[data-still] .christmas-flight-line {
max-width: min(72vw, 26em);
  max-height: 7.2em;
  top: 64%;
  left: 50%;
  overflow: hidden;
  transform: translate(-50%, -50%);
}

.pf-christmas-root .christmas-flight-lyrics[data-still] .christmas-flight-row {
font-size: 1em;
  transform: none;
}

.pf-christmas-root .christmas-flight-lyrics[data-still] .christmas-flight-char {
transform: none;
}

.pf-christmas-root .christmas-flight-lyrics[data-still] .christmas-flight-translation {
opacity: 0.88;
  filter: none;
  transform: none;
}

.pf-christmas-root .christmas-queue-ornaments {
z-index: 3;
  pointer-events: none;
  position: absolute;
  inset: 0;
  overflow: hidden;
}

.pf-christmas-root .christmas-ornament {
--enamel: var(--kw-christmas-gold);
  width: 44px;
  height: 44px;
  color: var(--kw-christmas-ink);
  transform-origin: 50%;
  pointer-events: auto;
  cursor: pointer;
  -webkit-app-region: no-drag;
  -webkit-tap-highlight-color: transparent;
  -webkit-user-select: none;
  user-select: none;
  will-change: transform, opacity;
  background: 0 0;
  border: 0;
  outline: none;
  padding: 0;
  position: absolute;
  top: -22px;
  left: -22px;
}

.pf-christmas-root .christmas-ornament[hidden],
.pf-christmas-root .christmas-queue-ornaments[hidden] {
display: none;
}

.pf-christmas-root .christmas-ornament:disabled {
cursor: default;
}

.pf-christmas-root .christmas-ornament[data-ornament-slot="1"],
.pf-christmas-root .christmas-ornament[data-ornament-slot="6"] {
--enamel: var(--kw-palette-wave-lilac);
}

.pf-christmas-root .christmas-ornament[data-ornament-slot="2"],
.pf-christmas-root .christmas-ornament[data-ornament-slot="4"] {
--enamel: var(--kw-palette-frost-300);
}

.pf-christmas-root .christmas-ornament[data-ornament-slot="3"],
.pf-christmas-root .christmas-ornament[data-ornament-slot="7"] {
--enamel: var(--kw-palette-vip-super-fill-day);
}

.pf-christmas-root .christmas-ornament__sway {
transform-origin: 50%;
  will-change: transform;
  position: absolute;
  inset: 0;
}

.pf-christmas-root .christmas-ornament__halo {
pointer-events: none;
  mix-blend-mode: screen;
  background: radial-gradient(circle, color-mix(in srgb, var(--enamel) 34%, transparent), transparent 68%);
  opacity: calc((0.42 + 0.5 * var(--ornament-beat, 0)) * var(--ornament-glow, 1));
  border-radius: 50%;
  position: absolute;
  inset: -12px;
}

.pf-christmas-root .christmas-ornament__ring {
pointer-events: none;
  mix-blend-mode: screen;
  border-style: dotted;
  border-color: color-mix(in srgb, var(--enamel) 80%, var(--kw-palette-surface-white));
  border-radius: 50%;
  position: absolute;
}

.pf-christmas-root .christmas-ornament__ring--a {
opacity: calc(0.75 * var(--ornament-glow, 1));
  border-width: 1.6px;
  animation: 26s linear infinite christmas-ornament-orbit;
  inset: 3px;
}

.pf-christmas-root .christmas-ornament__ring--b {
opacity: calc(0.4 * var(--ornament-glow, 1));
  border-width: 1.2px;
  animation: 41s linear infinite reverse christmas-ornament-orbit;
  inset: -2px;
}

@keyframes christmas-ornament-orbit {
to {
    rotate: 360deg;
  }
}

.pf-christmas-root .christmas-ornament__ball {
isolation: isolate;
  width: 30px;
  height: 30px;
  opacity: var(--ornament-cover, 0.85);
  -webkit-mask-image: radial-gradient(circle, var(--kw-palette-night-1000) 56%, transparent 74%);
  -webkit-mask-image: radial-gradient(circle, var(--kw-palette-night-1000) 56%, transparent 74%);
  mask-image: radial-gradient(circle, var(--kw-palette-night-1000) 56%, transparent 74%);
  transition: scale 0.2s var(--wave-ease);
  border-radius: 50%;
  position: absolute;
  top: 7px;
  left: 7px;
  overflow: hidden;
}

.pf-christmas-root .christmas-ornament__ball img {
object-fit: cover;
  filter: saturate(1.05) brightness(1.02);
  width: 112%;
  height: 112%;
  display: block;
  position: absolute;
  inset: -6%;
}

.pf-christmas-root .christmas-ornament[aria-current] {
--enamel: var(--kw-christmas-gold-bright);
}

.pf-christmas-root .christmas-ornament[aria-current] .christmas-ornament__ball {
scale: calc(1.15 + 0.04 * var(--ornament-beat, 0));
  will-change: scale;
}

.pf-christmas-root .christmas-ornament[aria-current] .christmas-ornament__ring--a {
opacity: var(--ornament-glow, 1);
}

.pf-christmas-root .christmas-ornament[data-playing] .christmas-ornament__ball img {
animation: 18s linear infinite christmas-ornament-turn;
}

@keyframes christmas-ornament-turn {
to {
    rotate: 360deg;
  }
}

.pf-christmas-root .christmas-ornament:is(:hover, :focus-visible) .christmas-ornament__ball {
scale: 1.18;
}

.pf-christmas-root .christmas-ornament:focus-visible .christmas-ornament__ball {
outline: 2px solid var(--kw-christmas-gold-bright);
  outline-offset: 3px;
}

.pf-christmas-root .christmas-ornament:disabled .christmas-ornament__ball img {
filter: grayscale(0.7) brightness(0.7);
}

.pf-christmas-root .christmas-ornament__mark {
z-index: 1;
  width: 10px;
  height: 10px;
  color: var(--kw-christmas-gold-bright);
  background: var(--kw-christmas-glass-hover);
  border: 0.7px solid var(--kw-christmas-border-strong);
  border-radius: 50%;
  justify-content: center;
  align-items: center;
  gap: 1.4px;
  display: flex;
  position: absolute;
  bottom: 4px;
  right: 4px;
}

.pf-christmas-root .christmas-ornament__mark i {
background: currentColor;
  border-radius: 1px;
  width: 1.5px;
  height: 4px;
}

.pf-christmas-root .christmas-ornament__mark i:nth-child(2) {
height: 7px;
}

.pf-christmas-root .christmas-ornament[data-playing] .christmas-ornament__mark i {
animation: 0.72s ease-in-out infinite alternate christmas-ornament-playing;
}

.pf-christmas-root .christmas-ornament__mark i:nth-child(2) {
animation-delay: -430ms;
}

.pf-christmas-root .christmas-ornament__mark i:nth-child(3) {
animation-delay: -210ms;
}

@keyframes christmas-ornament-playing {
0% {
    transform: scaleY(0.48);
  }
  to {
    transform: scaleY(1.14);
  }
}

.pf-christmas-root .christmas-ornament__caption {
box-sizing: border-box;
  background: var(--kw-christmas-glass-hover);
  width: max-content;
  max-width: 160px;
  color: var(--kw-christmas-ink);
  text-align: center;
  opacity: 0;
  pointer-events: none;
  border-radius: 8px;
  padding: 4px 9px;
  line-height: 1.4;
  transition: opacity 0.16s;
  position: absolute;
  top: calc(100% + 2px);
  left: 50%;
  translate: -50%;
}

.pf-christmas-root .christmas-ornament__caption > * {
text-overflow: ellipsis;
  white-space: nowrap;
  display: block;
  overflow: hidden;
}

.pf-christmas-root .christmas-ornament__caption strong {
font-size: 11px;
  font-weight: 600;
}

.pf-christmas-root .christmas-ornament__caption span {
color: var(--kw-christmas-ink-muted);
  font-size: 9px;
}

.pf-christmas-root .christmas-ornament:is(:hover, :focus-visible) .christmas-ornament__caption {
opacity: 1;
}
`;var kn=8,_1=2200;function M1(){let e=new Map;return{on(t,i){let r=e.get(t);return r||(r=new Set,e.set(t,r)),r.add(i),()=>{r.delete(i),r.size||e.delete(t)}},emit(t,i){let r=e.get(t);if(r)for(let a of[...r])try{a(i)}catch(s){console.warn("[ChristmasStarRiver] \u4E8B\u4EF6\u56DE\u8C03\u5F02\u5E38",t,s)}}}}var Fe={rootEl:null,canvasEl:null,renderer:null,camMode:"rembrandt",params:null,lyricHandle:null,lyricComp:null,camBtn:null,toastEl:null,toastTimer:0,activePointerId:null,stageEvents:null,cssStyleEl:null,retryAfter:0,listenersBound:!1};function md(e){return!!(e&&Number(e.preset)===kn)}function S1(){if(Fe.cssStyleEl&&Fe.cssStyleEl.isConnected)return;let e=document.createElement("style");e.id="pf-christmas-star-river-style",e.textContent=cd,document.head.appendChild(e),Fe.cssStyleEl=e}function b1(){let e=(Fe.params.ringRibbonMode??1)>.5;return Fe.camMode==="rembrandt"?e?ld:sd:hd}function dd(){return{stageEvents:Fe.stageEvents,active:!0,reducedMotion:!1,params:Fe.params,auxMode:"translation"}}function fd(e){if(!Fe.rootEl)return;let t=b1();if(!e&&Fe.lyricHandle&&Fe.lyricComp===t){Fe.lyricHandle.update(dd());return}if(Fe.lyricHandle){try{Fe.lyricHandle.unmount()}catch(i){console.warn("[ChristmasStarRiver] \u65E7\u6B4C\u8BCD\u5378\u8F7D\u5F02\u5E38",i)}Fe.lyricHandle=null}Fe.lyricComp=t;try{Fe.lyricHandle=Tc(t,Fe.rootEl,dd())}catch(i){console.warn("[ChristmasStarRiver] \u6B4C\u8BCD\u7EC4\u4EF6\u6302\u8F7D\u5F02\u5E38",i),Fe.lyricHandle=null}}function pd(e){return!!(e instanceof Element&&e.closest("[data-space-controls]"))}function w1(e){e.addEventListener("pointermove",i=>{let r=Fe.activePointerId;Fe.renderer&&(r!==null&&i.pointerId!==r||r===null&&pd(i.target)||Fe.renderer.onPointerMove(i.clientX,i.clientY,e.getBoundingClientRect()))}),e.addEventListener("pointerdown",i=>{if(!(!Fe.renderer||i.button!==0)&&!(Fe.activePointerId!==null||pd(i.target))){Fe.activePointerId=i.pointerId;try{e.setPointerCapture(i.pointerId)}catch{}Fe.renderer.onPointerDown(i.clientX,i.clientY,e.getBoundingClientRect())}});let t=i=>{if(Fe.activePointerId===null||i.pointerId!==Fe.activePointerId)return;let r=Fe.activePointerId;Fe.activePointerId=null;try{e.hasPointerCapture(r)&&e.releasePointerCapture(r)}catch{}Fe.renderer&&(i.type==="pointercancel"?Fe.renderer.onPointerCancel():Fe.renderer.onPointerUp(i.clientX,i.clientY,e.getBoundingClientRect()))};e.addEventListener("pointerup",t),e.addEventListener("pointercancel",t),e.addEventListener("lostpointercapture",i=>{Fe.activePointerId!==null&&i.pointerId===Fe.activePointerId&&(Fe.activePointerId=null,Fe.renderer?.onPointerCancel())}),e.addEventListener("wheel",i=>{if(!Fe.renderer||i.defaultPrevented||i.target instanceof Element&&i.target.closest('[data-space-controls],input,textarea,select,[contenteditable]:not([contenteditable="false"]),[role="textbox"],[role="slider"],[role="spinbutton"]'))return;i.preventDefault();let r=e.clientHeight||window.innerHeight,a=Math.max(-180,Math.min(180,i.deltaY*(i.deltaMode===1?16:i.deltaMode===2?r:1)));Fe.renderer.onWheel(a)},{passive:!1})}function gd(){if(!Fe.camBtn)return;let e=Fe.camBtn,t=(Fe.camMode==="rembrandt"?"fpv-auto":"rembrandt")=="fpv-auto"?"\u8FD1\u666F":"\u5168\u666F";e.setAttribute("aria-pressed",String(Fe.camMode==="fpv-auto")),e.setAttribute("aria-label",`\u5207\u6362\u89C6\u89D2\u4E3A${t}`),e.title=`\u5207\u6362\u4E3A${t}`}function T1(e){if(!Fe.rootEl)return;Fe.toastEl&&(Fe.toastEl.remove(),Fe.toastEl=null),Fe.toastTimer&&(clearTimeout(Fe.toastTimer),Fe.toastTimer=0);let t=document.createElement("div");t.className="wave-christmas-cam-toast",t.setAttribute("role","status"),t.setAttribute("aria-live","polite"),t.textContent=e,Fe.rootEl.appendChild(t),Fe.toastEl=t,Fe.toastTimer=setTimeout(()=>{Fe.toastEl===t&&(t.remove(),Fe.toastEl=null),Fe.toastTimer=0},_1)}function A1(){if(!Fe.renderer)return;let e=(Fe.camMode==="rembrandt"?"fpv-auto":"rembrandt")=="fpv-auto"?"\u8FD1\u666F":"\u5168\u666F",t=Fe.camMode==="rembrandt"?"fpv-auto":"rembrandt";Fe.camMode=t,Fe.renderer.setCamMode(t),gd(),T1(`\u5DF2\u5207\u6362\u4E3A${e}`),fd(!1)}function vd(){if(Fe.rootEl&&Fe.renderer)return!0;if(performance.now()<Fe.retryAfter)return!1;S1();let t=document.createElement("div");t.className="pf-christmas-root wave-space",t.setAttribute("aria-label","\u5723\u8BDE\u661F\u6CB3"),t.style.cssText="position:fixed;inset:0;z-index:2;overflow:hidden;background:#020307;pointer-events:auto;";let i=document.createElement("canvas");i.dataset.waveChristmasTree="true",i.dataset.waveChristmasTreeBackend="webgl2",i.setAttribute("aria-hidden","true"),i.style.cssText="position:absolute;inset:0;z-index:0;width:100%;height:100%;display:block;pointer-events:none;background:#020307",t.appendChild(i),document.body.appendChild(t),Fe.rootEl=t,Fe.canvasEl=i,Fe.params=Mn(),Fe.stageEvents=M1();try{Fe.renderer=xc({canvas:i,initialCamMode:Fe.camMode,initialParams:Fe.params,initialAutoPerfGuard:!0,initialBulletTime:!1,initialVisualQualityId:"ultra",onTelemetry:()=>{},onError:a=>{console.warn("[ChristmasStarRiver] \u6E32\u67D3\u5668\u62A5\u9519",a)}})}catch(a){return console.warn("[ChristmasStarRiver] \u521D\u59CB\u5316\u5931\u8D25",a),t.remove(),Fe.rootEl=null,Fe.canvasEl=null,Fe.renderer=null,Fe.retryAfter=performance.now()+5e3,!1}w1(t);let r=document.createElement("button");return r.type="button",r.className="wave-christmas-cam-toggle",r.setAttribute("data-space-controls","true"),r.appendChild(hs(ud())),r.addEventListener("click",a=>{a.stopPropagation(),A1()}),t.appendChild(r),Fe.camBtn=r,gd(),fd(!0),!0}function bl(){if(Fe.toastTimer&&(clearTimeout(Fe.toastTimer),Fe.toastTimer=0),Fe.toastEl=null,Fe.lyricHandle){try{Fe.lyricHandle.unmount()}catch(e){console.warn("[ChristmasStarRiver] \u6B4C\u8BCD\u5378\u8F7D\u5F02\u5E38",e)}Fe.lyricHandle=null,Fe.lyricComp=null}if(Fe.renderer){try{Fe.renderer.dispose()}catch(e){console.warn("[ChristmasStarRiver] \u6E32\u67D3\u5668\u9500\u6BC1\u5F02\u5E38",e)}Fe.renderer=null}Fe.rootEl&&(Fe.rootEl.remove(),Fe.rootEl=null),Fe.canvasEl=null,Fe.camBtn=null,Fe.activePointerId=null;try{Fe.stageEvents?.emit("christmas-projection",null)}catch{}Fe.stageEvents=null,Fe.camMode="rembrandt",oi.lines=[],oi.key="",oi.time=0,oi.duration=0,oi.playing=!1,oi.trackId=""}var On={inputActive:!0,bass:0,energy:0,beat:0};function E1(e,t){if(!md(t?.fx)){(Fe.rootEl||Fe.renderer)&&bl();return}if(!vd()||!Fe.renderer||!Fe.rootEl)return;let r=t.lyrics;r&&(oi.lines=r.lines||[],oi.key=r.key||"",oi.time=Number(r.time)||0,oi.duration=Number(r.duration)||0,oi.playing=!!r.playing,oi.trackId=String(r.trackId||""));let a=!!(r&&r.playing),s=null;if(a){let o=t.audio||{};On.bass=Math.max(0,Math.min(1,Number(o.bass)||0)),On.energy=Math.max(0,Math.min(1,Number(o.energy)||0)),On.beat=Math.max(0,Math.min(1,Number(o.beat)||0)),s=On}let n=Fe.renderer.draw({dt:Number(e)>0?Number(e):1/60,width:Fe.rootEl.clientWidth||window.innerWidth,height:Fe.rootEl.clientHeight||window.innerHeight,deviceDpr:window.devicePixelRatio||1,visualQualityId:"ultra",frameRateLimit:0,audio:s});Fe.stageEvents.emit("christmas-projection",n||null)}function C1(e,t){Number(t)===kn?vd():Number(e)===kn&&Fe.rootEl&&bl()}window.MineradioChristmasStarRiver={INDEX:kn,isActive:md,update:E1,clear:bl,onPresetChange:C1,triggerGenesisReplay(){Fe.renderer?.triggerGenesisReplay()}};})();
