(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const wo="180",lh=0,jo=1,ch=2,gc=1,_c=2,Fn=3,ti=0,qe=1,on=2,Zn=0,_i=1,tn=2,Ko=3,Jo=4,hh=5,fi=100,uh=101,dh=102,fh=103,ph=104,mh=200,gh=201,_h=202,vh=203,Ca=204,Ra=205,xh=206,yh=207,Mh=208,bh=209,Sh=210,wh=211,Eh=212,Th=213,Ah=214,Pa=0,Da=1,La=2,Ki=3,Ia=4,Ua=5,Na=6,Fa=7,vc=0,Ch=1,Rh=2,jn=0,Ph=1,Dh=2,Lh=3,xc=4,Ih=5,Uh=6,Nh=7,yc=300,Ji=301,Qi=302,ka=303,Oa=304,Pr=306,Sr=1e3,mi=1001,za=1002,en=1003,Fh=1004,Fs=1005,Sn=1006,Fr=1007,gi=1008,Tn=1009,Mc=1010,bc=1011,bs=1012,Eo=1013,yi=1014,wn=1015,Cs=1016,To=1017,Ao=1018,Ss=1020,Sc=35902,wc=35899,Ec=1021,Tc=1022,pn=1023,ws=1026,Es=1027,Co=1028,Ro=1029,Ac=1030,Po=1031,Do=1033,_r=33776,vr=33777,xr=33778,yr=33779,Ba=35840,Ha=35841,Ga=35842,Va=35843,Wa=36196,Xa=37492,qa=37496,$a=37808,Ya=37809,Za=37810,ja=37811,Ka=37812,Ja=37813,Qa=37814,to=37815,eo=37816,no=37817,io=37818,so=37819,ro=37820,ao=37821,oo=36492,lo=36494,co=36495,ho=36283,uo=36284,fo=36285,po=36286,kh=3200,Oh=3201,Cc=0,zh=1,kn="",Re="srgb",ts="srgb-linear",wr="linear",oe="srgb",Ri=7680,Qo=519,Bh=512,Hh=513,Gh=514,Rc=515,Vh=516,Wh=517,Xh=518,qh=519,mo=35044,tl="300 es",En=2e3,Er=2001;class ns{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const Oe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],kr=Math.PI/180,go=180/Math.PI;function Kn(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Oe[i&255]+Oe[i>>8&255]+Oe[i>>16&255]+Oe[i>>24&255]+"-"+Oe[t&255]+Oe[t>>8&255]+"-"+Oe[t>>16&15|64]+Oe[t>>24&255]+"-"+Oe[e&63|128]+Oe[e>>8&255]+"-"+Oe[e>>16&255]+Oe[e>>24&255]+Oe[n&255]+Oe[n>>8&255]+Oe[n>>16&255]+Oe[n>>24&255]).toLowerCase()}function qt(i,t,e){return Math.max(t,Math.min(e,i))}function $h(i,t){return(i%t+t)%t}function Or(i,t,e){return(1-e)*i+e*t}function bn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function le(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class mt{constructor(t=0,e=0){mt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Rs{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3];const d=r[a+0],f=r[a+1],g=r[a+2],_=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=_;return}if(u!==_||l!==d||c!==f||h!==g){let m=1-o;const p=l*d+c*f+h*g+u*_,M=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){const A=Math.sqrt(y),E=Math.atan2(A,p*M);m=Math.sin(m*E)/A,o=Math.sin(o*E)/A}const x=o*M;if(l=l*m+d*x,c=c*m+f*x,h=h*m+g*x,u=u*m+_*x,m===1-o){const A=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=A,c*=A,h*=A,u*=A}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-o*f,t[e+2]=c*g+h*f+o*d-l*u,t[e+3]=h*g-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){const f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){const f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(qt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(t=0,e=0,n=0){D.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(el.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(el.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this.z=qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this.z=qt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return zr.copy(this).projectOnVector(t),this.sub(zr)}reflect(t){return this.sub(zr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const zr=new D,el=new Rs;class zt{constructor(t,e,n,s,r,a,o,l,c){zt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],_=s[0],m=s[3],p=s[6],M=s[1],y=s[4],x=s[7],A=s[2],E=s[5],T=s[8];return r[0]=a*_+o*M+l*A,r[3]=a*m+o*y+l*E,r[6]=a*p+o*x+l*T,r[1]=c*_+h*M+u*A,r[4]=c*m+h*y+u*E,r[7]=c*p+h*x+u*T,r[2]=d*_+f*M+g*A,r[5]=d*m+f*y+g*E,r[8]=d*p+f*x+g*T,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,g=e*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=u*_,t[1]=(s*c-h*n)*_,t[2]=(o*n-s*a)*_,t[3]=d*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Br.makeScale(t,e)),this}rotate(t){return this.premultiply(Br.makeRotation(-t)),this}translate(t,e){return this.premultiply(Br.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Br=new zt;function Pc(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Tr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Yh(){const i=Tr("canvas");return i.style.display="block",i}const nl={};function Ts(i){i in nl||(nl[i]=!0,console.warn(i))}function Zh(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const il=new zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),sl=new zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function jh(){const i={enabled:!0,workingColorSpace:ts,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===oe&&(s.r=On(s.r),s.g=On(s.g),s.b=On(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===oe&&(s.r=ji(s.r),s.g=ji(s.g),s.b=ji(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===kn?wr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ts("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ts("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ts]:{primaries:t,whitePoint:n,transfer:wr,toXYZ:il,fromXYZ:sl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Re},outputColorSpaceConfig:{drawingBufferColorSpace:Re}},[Re]:{primaries:t,whitePoint:n,transfer:oe,toXYZ:il,fromXYZ:sl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Re}}}),i}const Qt=jh();function On(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ji(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Pi;class Kh{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Pi===void 0&&(Pi=Tr("canvas")),Pi.width=t.width,Pi.height=t.height;const s=Pi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Pi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Tr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=On(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(On(e[n]/255)*255):e[n]=On(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Jh=0;class Lo{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Jh++}),this.uuid=Kn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Hr(s[a].image)):r.push(Hr(s[a]))}else r=Hr(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Hr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Kh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Qh=0;const Gr=new D;class Be extends ns{constructor(t=Be.DEFAULT_IMAGE,e=Be.DEFAULT_MAPPING,n=mi,s=mi,r=Sn,a=gi,o=pn,l=Tn,c=Be.DEFAULT_ANISOTROPY,h=kn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qh++}),this.uuid=Kn(),this.name="",this.source=new Lo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new mt(0,0),this.repeat=new mt(1,1),this.center=new mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Gr).x}get height(){return this.source.getSize(Gr).y}get depth(){return this.source.getSize(Gr).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==yc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Sr:t.x=t.x-Math.floor(t.x);break;case mi:t.x=t.x<0?0:1;break;case za:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Sr:t.y=t.y-Math.floor(t.y);break;case mi:t.y=t.y<0?0:1;break;case za:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Be.DEFAULT_IMAGE=null;Be.DEFAULT_MAPPING=yc;Be.DEFAULT_ANISOTROPY=1;class ce{constructor(t=0,e=0,n=0,s=1){ce.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(c+1)/2,x=(f+1)/2,A=(p+1)/2,E=(h+d)/4,T=(u+_)/4,C=(g+m)/4;return y>x&&y>A?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=E/n,r=T/n):x>A?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=E/s,r=C/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=T/r,s=C/r),this.set(n,s,r,e),this}let M=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(u-_)/M,this.z=(d-h)/M,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this.z=qt(this.z,t.z,e.z),this.w=qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this.z=qt(this.z,t,e),this.w=qt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class tu extends ns{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Sn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ce(0,0,t,e),this.scissorTest=!1,this.viewport=new ce(0,0,t,e);const s={width:t,height:e,depth:n.depth},r=new Be(s);this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:Sn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Lo(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Mi extends tu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Dc extends Be{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class eu extends Be{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Si{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(un.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(un.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=un.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,un):un.fromBufferAttribute(r,a),un.applyMatrix4(t.matrixWorld),this.expandByPoint(un);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ks.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ks.copy(n.boundingBox)),ks.applyMatrix4(t.matrixWorld),this.union(ks)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,un),un.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(rs),Os.subVectors(this.max,rs),Di.subVectors(t.a,rs),Li.subVectors(t.b,rs),Ii.subVectors(t.c,rs),Hn.subVectors(Li,Di),Gn.subVectors(Ii,Li),ii.subVectors(Di,Ii);let e=[0,-Hn.z,Hn.y,0,-Gn.z,Gn.y,0,-ii.z,ii.y,Hn.z,0,-Hn.x,Gn.z,0,-Gn.x,ii.z,0,-ii.x,-Hn.y,Hn.x,0,-Gn.y,Gn.x,0,-ii.y,ii.x,0];return!Vr(e,Di,Li,Ii,Os)||(e=[1,0,0,0,1,0,0,0,1],!Vr(e,Di,Li,Ii,Os))?!1:(zs.crossVectors(Hn,Gn),e=[zs.x,zs.y,zs.z],Vr(e,Di,Li,Ii,Os))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,un).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(un).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Rn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Rn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Rn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Rn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Rn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Rn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Rn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Rn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Rn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Rn=[new D,new D,new D,new D,new D,new D,new D,new D],un=new D,ks=new Si,Di=new D,Li=new D,Ii=new D,Hn=new D,Gn=new D,ii=new D,rs=new D,Os=new D,zs=new D,si=new D;function Vr(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){si.fromArray(i,r);const o=s.x*Math.abs(si.x)+s.y*Math.abs(si.y)+s.z*Math.abs(si.z),l=t.dot(si),c=e.dot(si),h=n.dot(si);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const nu=new Si,as=new D,Wr=new D;class wi{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):nu.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;as.subVectors(t,this.center);const e=as.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(as,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Wr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(as.copy(t.center).add(Wr)),this.expandByPoint(as.copy(t.center).sub(Wr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Pn=new D,Xr=new D,Bs=new D,Vn=new D,qr=new D,Hs=new D,$r=new D;class Io{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Pn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Pn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Pn.copy(this.origin).addScaledVector(this.direction,e),Pn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Xr.copy(t).add(e).multiplyScalar(.5),Bs.copy(e).sub(t).normalize(),Vn.copy(this.origin).sub(Xr);const r=t.distanceTo(e)*.5,a=-this.direction.dot(Bs),o=Vn.dot(this.direction),l=-Vn.dot(Bs),c=Vn.lengthSq(),h=Math.abs(1-a*a);let u,d,f,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){const _=1/h;u*=_,d*=_,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Xr).addScaledVector(Bs,d),f}intersectSphere(t,e){Pn.subVectors(t.center,this.origin);const n=Pn.dot(this.direction),s=Pn.dot(Pn)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Pn)!==null}intersectTriangle(t,e,n,s,r){qr.subVectors(e,t),Hs.subVectors(n,t),$r.crossVectors(qr,Hs);let a=this.direction.dot($r),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Vn.subVectors(this.origin,t);const l=o*this.direction.dot(Hs.crossVectors(Vn,Hs));if(l<0)return null;const c=o*this.direction.dot(qr.cross(Vn));if(c<0||l+c>a)return null;const h=-o*Vn.dot($r);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class re{constructor(t,e,n,s,r,a,o,l,c,h,u,d,f,g,_,m){re.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,d,f,g,_,m)}set(t,e,n,s,r,a,o,l,c,h,u,d,f,g,_,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new re().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Ui.setFromMatrixColumn(t,0).length(),r=1/Ui.setFromMatrixColumn(t,1).length(),a=1/Ui.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=a*h,f=a*u,g=o*h,_=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-_*c,e[9]=-o*l,e[2]=_-d*c,e[6]=g+f*c,e[10]=a*l}else if(t.order==="YXZ"){const d=l*h,f=l*u,g=c*h,_=c*u;e[0]=d+_*o,e[4]=g*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-g,e[6]=_+d*o,e[10]=a*l}else if(t.order==="ZXY"){const d=l*h,f=l*u,g=c*h,_=c*u;e[0]=d-_*o,e[4]=-a*u,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*h,e[9]=_-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const d=a*h,f=a*u,g=o*h,_=o*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+_,e[1]=l*u,e[5]=_*c+d,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const d=a*l,f=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=_-d*u,e[8]=g*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-_*u}else if(t.order==="XZY"){const d=a*l,f=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+_,e[5]=a*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=o*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(iu,t,su)}lookAt(t,e,n){const s=this.elements;return Ke.subVectors(t,e),Ke.lengthSq()===0&&(Ke.z=1),Ke.normalize(),Wn.crossVectors(n,Ke),Wn.lengthSq()===0&&(Math.abs(n.z)===1?Ke.x+=1e-4:Ke.z+=1e-4,Ke.normalize(),Wn.crossVectors(n,Ke)),Wn.normalize(),Gs.crossVectors(Ke,Wn),s[0]=Wn.x,s[4]=Gs.x,s[8]=Ke.x,s[1]=Wn.y,s[5]=Gs.y,s[9]=Ke.y,s[2]=Wn.z,s[6]=Gs.z,s[10]=Ke.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],M=n[3],y=n[7],x=n[11],A=n[15],E=s[0],T=s[4],C=s[8],S=s[12],v=s[1],P=s[5],I=s[9],k=s[13],H=s[2],V=s[6],X=s[10],j=s[14],G=s[3],lt=s[7],dt=s[11],Tt=s[15];return r[0]=a*E+o*v+l*H+c*G,r[4]=a*T+o*P+l*V+c*lt,r[8]=a*C+o*I+l*X+c*dt,r[12]=a*S+o*k+l*j+c*Tt,r[1]=h*E+u*v+d*H+f*G,r[5]=h*T+u*P+d*V+f*lt,r[9]=h*C+u*I+d*X+f*dt,r[13]=h*S+u*k+d*j+f*Tt,r[2]=g*E+_*v+m*H+p*G,r[6]=g*T+_*P+m*V+p*lt,r[10]=g*C+_*I+m*X+p*dt,r[14]=g*S+_*k+m*j+p*Tt,r[3]=M*E+y*v+x*H+A*G,r[7]=M*T+y*P+x*V+A*lt,r[11]=M*C+y*I+x*X+A*dt,r[15]=M*S+y*k+x*j+A*Tt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+r*l*u-s*c*u-r*o*d+n*c*d+s*o*f-n*l*f)+_*(+e*l*f-e*c*d+r*a*d-s*a*f+s*c*h-r*l*h)+m*(+e*c*u-e*o*f-r*a*u+n*a*f+r*o*h-n*c*h)+p*(-s*o*h-e*l*u+e*o*d+s*a*u-n*a*d+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],_=t[13],m=t[14],p=t[15],M=u*m*c-_*d*c+_*l*f-o*m*f-u*l*p+o*d*p,y=g*d*c-h*m*c-g*l*f+a*m*f+h*l*p-a*d*p,x=h*_*c-g*u*c+g*o*f-a*_*f-h*o*p+a*u*p,A=g*u*l-h*_*l-g*o*d+a*_*d+h*o*m-a*u*m,E=e*M+n*y+s*x+r*A;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/E;return t[0]=M*T,t[1]=(_*d*r-u*m*r-_*s*f+n*m*f+u*s*p-n*d*p)*T,t[2]=(o*m*r-_*l*r+_*s*c-n*m*c-o*s*p+n*l*p)*T,t[3]=(u*l*r-o*d*r-u*s*c+n*d*c+o*s*f-n*l*f)*T,t[4]=y*T,t[5]=(h*m*r-g*d*r+g*s*f-e*m*f-h*s*p+e*d*p)*T,t[6]=(g*l*r-a*m*r-g*s*c+e*m*c+a*s*p-e*l*p)*T,t[7]=(a*d*r-h*l*r+h*s*c-e*d*c-a*s*f+e*l*f)*T,t[8]=x*T,t[9]=(g*u*r-h*_*r-g*n*f+e*_*f+h*n*p-e*u*p)*T,t[10]=(a*_*r-g*o*r+g*n*c-e*_*c-a*n*p+e*o*p)*T,t[11]=(h*o*r-a*u*r-h*n*c+e*u*c+a*n*f-e*o*f)*T,t[12]=A*T,t[13]=(h*_*s-g*u*s+g*n*d-e*_*d-h*n*m+e*u*m)*T,t[14]=(g*o*s-a*_*s-g*n*l+e*_*l+a*n*m-e*o*m)*T,t[15]=(a*u*s-h*o*s+h*n*l-e*u*l-a*n*d+e*o*d)*T,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,g=r*u,_=a*h,m=a*u,p=o*u,M=l*c,y=l*h,x=l*u,A=n.x,E=n.y,T=n.z;return s[0]=(1-(_+p))*A,s[1]=(f+x)*A,s[2]=(g-y)*A,s[3]=0,s[4]=(f-x)*E,s[5]=(1-(d+p))*E,s[6]=(m+M)*E,s[7]=0,s[8]=(g+y)*T,s[9]=(m-M)*T,s[10]=(1-(d+_))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=Ui.set(s[0],s[1],s[2]).length();const a=Ui.set(s[4],s[5],s[6]).length(),o=Ui.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],dn.copy(this);const c=1/r,h=1/a,u=1/o;return dn.elements[0]*=c,dn.elements[1]*=c,dn.elements[2]*=c,dn.elements[4]*=h,dn.elements[5]*=h,dn.elements[6]*=h,dn.elements[8]*=u,dn.elements[9]*=u,dn.elements[10]*=u,e.setFromRotationMatrix(dn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=En,l=!1){const c=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s);let g,_;if(l)g=r/(a-r),_=a*r/(a-r);else if(o===En)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Er)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=En,l=!1){const c=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s);let g,_;if(l)g=1/(a-r),_=a/(a-r);else if(o===En)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===Er)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Ui=new D,dn=new re,iu=new D(0,0,0),su=new D(1,1,1),Wn=new D,Gs=new D,Ke=new D,rl=new re,al=new Rs;class An{constructor(t=0,e=0,n=0,s=An.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(qt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-qt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(qt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return rl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(rl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return al.setFromEuler(this),this.setFromQuaternion(al,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}An.DEFAULT_ORDER="XYZ";class Uo{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let ru=0;const ol=new D,Ni=new Rs,Dn=new re,Vs=new D,os=new D,au=new D,ou=new Rs,ll=new D(1,0,0),cl=new D(0,1,0),hl=new D(0,0,1),ul={type:"added"},lu={type:"removed"},Fi={type:"childadded",child:null},Yr={type:"childremoved",child:null};class Ee extends ns{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ru++}),this.uuid=Kn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ee.DEFAULT_UP.clone();const t=new D,e=new An,n=new Rs,s=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new re},normalMatrix:{value:new zt}}),this.matrix=new re,this.matrixWorld=new re,this.matrixAutoUpdate=Ee.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ee.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Uo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ni.setFromAxisAngle(t,e),this.quaternion.multiply(Ni),this}rotateOnWorldAxis(t,e){return Ni.setFromAxisAngle(t,e),this.quaternion.premultiply(Ni),this}rotateX(t){return this.rotateOnAxis(ll,t)}rotateY(t){return this.rotateOnAxis(cl,t)}rotateZ(t){return this.rotateOnAxis(hl,t)}translateOnAxis(t,e){return ol.copy(t).applyQuaternion(this.quaternion),this.position.add(ol.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ll,t)}translateY(t){return this.translateOnAxis(cl,t)}translateZ(t){return this.translateOnAxis(hl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Dn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Vs.copy(t):Vs.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),os.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Dn.lookAt(os,Vs,this.up):Dn.lookAt(Vs,os,this.up),this.quaternion.setFromRotationMatrix(Dn),s&&(Dn.extractRotation(s.matrixWorld),Ni.setFromRotationMatrix(Dn),this.quaternion.premultiply(Ni.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ul),Fi.child=t,this.dispatchEvent(Fi),Fi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(lu),Yr.child=t,this.dispatchEvent(Yr),Yr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Dn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Dn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Dn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ul),Fi.child=t,this.dispatchEvent(Fi),Fi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(os,t,au),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(os,ou,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Ee.DEFAULT_UP=new D(0,1,0);Ee.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ee.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const fn=new D,Ln=new D,Zr=new D,In=new D,ki=new D,Oi=new D,dl=new D,jr=new D,Kr=new D,Jr=new D,Qr=new ce,ta=new ce,ea=new ce;class ln{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),fn.subVectors(t,e),s.cross(fn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){fn.subVectors(s,e),Ln.subVectors(n,e),Zr.subVectors(t,e);const a=fn.dot(fn),o=fn.dot(Ln),l=fn.dot(Zr),c=Ln.dot(Ln),h=Ln.dot(Zr),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,In)===null?!1:In.x>=0&&In.y>=0&&In.x+In.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,In)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,In.x),l.addScaledVector(a,In.y),l.addScaledVector(o,In.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Qr.setScalar(0),ta.setScalar(0),ea.setScalar(0),Qr.fromBufferAttribute(t,e),ta.fromBufferAttribute(t,n),ea.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Qr,r.x),a.addScaledVector(ta,r.y),a.addScaledVector(ea,r.z),a}static isFrontFacing(t,e,n,s){return fn.subVectors(n,e),Ln.subVectors(t,e),fn.cross(Ln).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return fn.subVectors(this.c,this.b),Ln.subVectors(this.a,this.b),fn.cross(Ln).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ln.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return ln.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return ln.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return ln.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ln.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;ki.subVectors(s,n),Oi.subVectors(r,n),jr.subVectors(t,n);const l=ki.dot(jr),c=Oi.dot(jr);if(l<=0&&c<=0)return e.copy(n);Kr.subVectors(t,s);const h=ki.dot(Kr),u=Oi.dot(Kr);if(h>=0&&u<=h)return e.copy(s);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(ki,a);Jr.subVectors(t,r);const f=ki.dot(Jr),g=Oi.dot(Jr);if(g>=0&&f<=g)return e.copy(r);const _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(Oi,o);const m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return dl.subVectors(r,s),o=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(dl,o);const p=1/(m+_+d);return a=_*p,o=d*p,e.copy(n).addScaledVector(ki,a).addScaledVector(Oi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Lc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xn={h:0,s:0,l:0},Ws={h:0,s:0,l:0};function na(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class J{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Re){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Qt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Qt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Qt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Qt.workingColorSpace){if(t=$h(t,1),e=qt(e,0,1),n=qt(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=na(a,r,t+1/3),this.g=na(a,r,t),this.b=na(a,r,t-1/3)}return Qt.colorSpaceToWorking(this,s),this}setStyle(t,e=Re){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Re){const n=Lc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=On(t.r),this.g=On(t.g),this.b=On(t.b),this}copyLinearToSRGB(t){return this.r=ji(t.r),this.g=ji(t.g),this.b=ji(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Re){return Qt.workingToColorSpace(ze.copy(this),t),Math.round(qt(ze.r*255,0,255))*65536+Math.round(qt(ze.g*255,0,255))*256+Math.round(qt(ze.b*255,0,255))}getHexString(t=Re){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Qt.workingColorSpace){Qt.workingToColorSpace(ze.copy(this),e);const n=ze.r,s=ze.g,r=ze.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Qt.workingColorSpace){return Qt.workingToColorSpace(ze.copy(this),e),t.r=ze.r,t.g=ze.g,t.b=ze.b,t}getStyle(t=Re){Qt.workingToColorSpace(ze.copy(this),t);const e=ze.r,n=ze.g,s=ze.b;return t!==Re?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Xn),this.setHSL(Xn.h+t,Xn.s+e,Xn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Xn),t.getHSL(Ws);const n=Or(Xn.h,Ws.h,e),s=Or(Xn.s,Ws.s,e),r=Or(Xn.l,Ws.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ze=new J;J.NAMES=Lc;let cu=0;class Ei extends ns{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:cu++}),this.uuid=Kn(),this.name="",this.type="Material",this.blending=_i,this.side=ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ca,this.blendDst=Ra,this.blendEquation=fi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new J(0,0,0),this.blendAlpha=0,this.depthFunc=Ki,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ri,this.stencilZFail=Ri,this.stencilZPass=Ri,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==_i&&(n.blending=this.blending),this.side!==ti&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ca&&(n.blendSrc=this.blendSrc),this.blendDst!==Ra&&(n.blendDst=this.blendDst),this.blendEquation!==fi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ki&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Qo&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ri&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ri&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ri&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class As extends Ei{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new J(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=vc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ce=new D,Xs=new mt;let hu=0;class Pe{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=mo,this.updateRanges=[],this.gpuType=wn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Xs.fromBufferAttribute(this,e),Xs.applyMatrix3(t),this.setXY(e,Xs.x,Xs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix3(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix4(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyNormalMatrix(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.transformDirection(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=bn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=le(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=bn(e,this.array)),e}setX(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=bn(e,this.array)),e}setY(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=bn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=bn(e,this.array)),e}setW(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=le(e,this.array),n=le(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=le(e,this.array),n=le(n,this.array),s=le(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=le(e,this.array),n=le(n,this.array),s=le(s,this.array),r=le(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==mo&&(t.usage=this.usage),t}}class Ic extends Pe{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Uc extends Pe{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class se extends Pe{constructor(t,e,n){super(new Float32Array(t),e,n)}}let uu=0;const rn=new re,ia=new Ee,zi=new D,Je=new Si,ls=new Si,Ne=new D;class Ae extends ns{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:uu++}),this.uuid=Kn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Pc(t)?Uc:Ic)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new zt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return rn.makeRotationFromQuaternion(t),this.applyMatrix4(rn),this}rotateX(t){return rn.makeRotationX(t),this.applyMatrix4(rn),this}rotateY(t){return rn.makeRotationY(t),this.applyMatrix4(rn),this}rotateZ(t){return rn.makeRotationZ(t),this.applyMatrix4(rn),this}translate(t,e,n){return rn.makeTranslation(t,e,n),this.applyMatrix4(rn),this}scale(t,e,n){return rn.makeScale(t,e,n),this.applyMatrix4(rn),this}lookAt(t){return ia.lookAt(t),ia.updateMatrix(),this.applyMatrix4(ia.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zi).negate(),this.translate(zi.x,zi.y,zi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new se(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Si);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];Je.setFromBufferAttribute(r),this.morphTargetsRelative?(Ne.addVectors(this.boundingBox.min,Je.min),this.boundingBox.expandByPoint(Ne),Ne.addVectors(this.boundingBox.max,Je.max),this.boundingBox.expandByPoint(Ne)):(this.boundingBox.expandByPoint(Je.min),this.boundingBox.expandByPoint(Je.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){const n=this.boundingSphere.center;if(Je.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];ls.setFromBufferAttribute(o),this.morphTargetsRelative?(Ne.addVectors(Je.min,ls.min),Je.expandByPoint(Ne),Ne.addVectors(Je.max,ls.max),Je.expandByPoint(Ne)):(Je.expandByPoint(ls.min),Je.expandByPoint(ls.max))}Je.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ne.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ne));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ne.fromBufferAttribute(o,c),l&&(zi.fromBufferAttribute(t,c),Ne.add(zi)),s=Math.max(s,n.distanceToSquared(Ne))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Pe(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let C=0;C<n.count;C++)o[C]=new D,l[C]=new D;const c=new D,h=new D,u=new D,d=new mt,f=new mt,g=new mt,_=new D,m=new D;function p(C,S,v){c.fromBufferAttribute(n,C),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,v),d.fromBufferAttribute(r,C),f.fromBufferAttribute(r,S),g.fromBufferAttribute(r,v),h.sub(c),u.sub(c),f.sub(d),g.sub(d);const P=1/(f.x*g.y-g.x*f.y);isFinite(P)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(P),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(P),o[C].add(_),o[S].add(_),o[v].add(_),l[C].add(m),l[S].add(m),l[v].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let C=0,S=M.length;C<S;++C){const v=M[C],P=v.start,I=v.count;for(let k=P,H=P+I;k<H;k+=3)p(t.getX(k+0),t.getX(k+1),t.getX(k+2))}const y=new D,x=new D,A=new D,E=new D;function T(C){A.fromBufferAttribute(s,C),E.copy(A);const S=o[C];y.copy(S),y.sub(A.multiplyScalar(A.dot(S))).normalize(),x.crossVectors(E,S);const P=x.dot(l[C])<0?-1:1;a.setXYZW(C,y.x,y.y,y.z,P)}for(let C=0,S=M.length;C<S;++C){const v=M[C],P=v.start,I=v.count;for(let k=P,H=P+I;k<H;k+=3)T(t.getX(k+0)),T(t.getX(k+1)),T(t.getX(k+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Pe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const s=new D,r=new D,a=new D,o=new D,l=new D,c=new D,h=new D,u=new D;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ne.fromBufferAttribute(t,e),Ne.normalize(),t.setXYZ(e,Ne.x,Ne.y,Ne.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h);let f=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new Pe(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ae,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,n);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const fl=new re,ri=new Io,qs=new wi,pl=new D,$s=new D,Ys=new D,Zs=new D,sa=new D,js=new D,ml=new D,Ks=new D;class fe extends Ee{constructor(t=new Ae,e=new As){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){js.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],u=r[l];h!==0&&(sa.fromBufferAttribute(u,t),a?js.addScaledVector(sa,h):js.addScaledVector(sa.sub(e),h))}e.add(js)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),qs.copy(n.boundingSphere),qs.applyMatrix4(r),ri.copy(t.ray).recast(t.near),!(qs.containsPoint(ri.origin)===!1&&(ri.intersectSphere(qs,pl)===null||ri.origin.distanceToSquared(pl)>(t.far-t.near)**2))&&(fl.copy(r).invert(),ri.copy(t.ray).applyMatrix4(fl),!(n.boundingBox!==null&&ri.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ri)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=a[m.materialIndex],M=Math.max(m.start,f.start),y=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let x=M,A=y;x<A;x+=3){const E=o.getX(x),T=o.getX(x+1),C=o.getX(x+2);s=Js(this,p,t,n,c,h,u,E,T,C),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const M=o.getX(m),y=o.getX(m+1),x=o.getX(m+2);s=Js(this,a,t,n,c,h,u,M,y,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=a[m.materialIndex],M=Math.max(m.start,f.start),y=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let x=M,A=y;x<A;x+=3){const E=x,T=x+1,C=x+2;s=Js(this,p,t,n,c,h,u,E,T,C),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const M=m,y=m+1,x=m+2;s=Js(this,a,t,n,c,h,u,M,y,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function du(i,t,e,n,s,r,a,o){let l;if(t.side===qe?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===ti,o),l===null)return null;Ks.copy(o),Ks.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Ks);return c<e.near||c>e.far?null:{distance:c,point:Ks.clone(),object:i}}function Js(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,$s),i.getVertexPosition(l,Ys),i.getVertexPosition(c,Zs);const h=du(i,t,e,n,$s,Ys,Zs,ml);if(h){const u=new D;ln.getBarycoord(ml,$s,Ys,Zs,u),s&&(h.uv=ln.getInterpolatedAttribute(s,o,l,c,u,new mt)),r&&(h.uv1=ln.getInterpolatedAttribute(r,o,l,c,u,new mt)),a&&(h.normal=ln.getInterpolatedAttribute(a,o,l,c,u,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new D,materialIndex:0};ln.getNormal($s,Ys,Zs,d.normal),h.face=d,h.barycoord=u}return h}class ge extends Ae{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new se(c,3)),this.setAttribute("normal",new se(h,3)),this.setAttribute("uv",new se(u,2));function g(_,m,p,M,y,x,A,E,T,C,S){const v=x/T,P=A/C,I=x/2,k=A/2,H=E/2,V=T+1,X=C+1;let j=0,G=0;const lt=new D;for(let dt=0;dt<X;dt++){const Tt=dt*P-k;for(let Xt=0;Xt<V;Xt++){const ue=Xt*v-I;lt[_]=ue*M,lt[m]=Tt*y,lt[p]=H,c.push(lt.x,lt.y,lt.z),lt[_]=0,lt[m]=0,lt[p]=E>0?1:-1,h.push(lt.x,lt.y,lt.z),u.push(Xt/T),u.push(1-dt/C),j+=1}}for(let dt=0;dt<C;dt++)for(let Tt=0;Tt<T;Tt++){const Xt=d+Tt+V*dt,ue=d+Tt+V*(dt+1),_e=d+(Tt+1)+V*(dt+1),te=d+(Tt+1)+V*dt;l.push(Xt,ue,te),l.push(ue,_e,te),G+=6}o.addGroup(f,G,S),f+=G,d+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ge(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function es(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function We(i){const t={};for(let e=0;e<i.length;e++){const n=es(i[e]);for(const s in n)t[s]=n[s]}return t}function fu(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Nc(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Qt.workingColorSpace}const pu={clone:es,merge:We};var mu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class _n extends Ei{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mu,this.fragmentShader=gu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=es(t.uniforms),this.uniformsGroups=fu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Fc extends Ee{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new re,this.projectionMatrix=new re,this.projectionMatrixInverse=new re,this.coordinateSystem=En,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const qn=new D,gl=new mt,_l=new mt;class Qe extends Fc{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=go*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(kr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return go*2*Math.atan(Math.tan(kr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){qn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(qn.x,qn.y).multiplyScalar(-t/qn.z),qn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(qn.x,qn.y).multiplyScalar(-t/qn.z)}getViewSize(t,e){return this.getViewBounds(t,gl,_l),e.subVectors(_l,gl)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(kr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Bi=-90,Hi=1;class _u extends Ee{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Qe(Bi,Hi,t,e);s.layers=this.layers,this.add(s);const r=new Qe(Bi,Hi,t,e);r.layers=this.layers,this.add(r);const a=new Qe(Bi,Hi,t,e);a.layers=this.layers,this.add(a);const o=new Qe(Bi,Hi,t,e);o.layers=this.layers,this.add(o);const l=new Qe(Bi,Hi,t,e);l.layers=this.layers,this.add(l);const c=new Qe(Bi,Hi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===En)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Er)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class kc extends Be{constructor(t=[],e=Ji,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class vu extends Mi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new kc(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ge(5,5,5),r=new _n({name:"CubemapFromEquirect",uniforms:es(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:qe,blending:Zn});r.uniforms.tEquirect.value=e;const a=new fe(s,r),o=e.minFilter;return e.minFilter===gi&&(e.minFilter=Sn),new _u(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}class Bt extends Ee{constructor(){super(),this.isGroup=!0,this.type="Group"}}const xu={type:"move"};class ra{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Bt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Bt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Bt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(xu)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Bt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class No{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new J(t),this.density=e}clone(){return new No(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class yu extends Ee{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new An,this.environmentIntensity=1,this.environmentRotation=new An,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Mu{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=mo,this.updateRanges=[],this.version=0,this.uuid=Kn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Kn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Kn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ve=new D;class Ar{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix4(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyNormalMatrix(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.transformDirection(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=bn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=le(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=bn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=bn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=bn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=bn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=le(e,this.array),n=le(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=le(e,this.array),n=le(n,this.array),s=le(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=le(e,this.array),n=le(n,this.array),s=le(s,this.array),r=le(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Pe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Ar(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Jn extends Ei{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new J(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Gi;const cs=new D,Vi=new D,Wi=new D,Xi=new mt,hs=new mt,Oc=new re,Qs=new D,us=new D,tr=new D,vl=new mt,aa=new mt,xl=new mt;class vi extends Ee{constructor(t=new Jn){if(super(),this.isSprite=!0,this.type="Sprite",Gi===void 0){Gi=new Ae;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Mu(e,5);Gi.setIndex([0,1,2,0,2,3]),Gi.setAttribute("position",new Ar(n,3,0,!1)),Gi.setAttribute("uv",new Ar(n,2,3,!1))}this.geometry=Gi,this.material=t,this.center=new mt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Vi.setFromMatrixScale(this.matrixWorld),Oc.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Wi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Vi.multiplyScalar(-Wi.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;er(Qs.set(-.5,-.5,0),Wi,a,Vi,s,r),er(us.set(.5,-.5,0),Wi,a,Vi,s,r),er(tr.set(.5,.5,0),Wi,a,Vi,s,r),vl.set(0,0),aa.set(1,0),xl.set(1,1);let o=t.ray.intersectTriangle(Qs,us,tr,!1,cs);if(o===null&&(er(us.set(-.5,.5,0),Wi,a,Vi,s,r),aa.set(0,1),o=t.ray.intersectTriangle(Qs,tr,us,!1,cs),o===null))return;const l=t.ray.origin.distanceTo(cs);l<t.near||l>t.far||e.push({distance:l,point:cs.clone(),uv:ln.getInterpolation(cs,Qs,us,tr,vl,aa,xl,new mt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function er(i,t,e,n,s,r){Xi.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(hs.x=r*Xi.x-s*Xi.y,hs.y=s*Xi.x+r*Xi.y):hs.copy(Xi),i.copy(t),i.x+=hs.x,i.y+=hs.y,i.applyMatrix4(Oc)}class bu extends Be{constructor(t=null,e=1,n=1,s,r,a,o,l,c=en,h=en,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class yl extends Pe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const qi=new re,Ml=new re,nr=[],bl=new Si,Su=new re,ds=new fe,fs=new wi;class Cr extends fe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new yl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Su)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Si),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,qi),bl.copy(t.boundingBox).applyMatrix4(qi),this.boundingBox.union(bl)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new wi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,qi),fs.copy(t.boundingSphere).applyMatrix4(qi),this.boundingSphere.union(fs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(ds.geometry=this.geometry,ds.material=this.material,ds.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fs.copy(this.boundingSphere),fs.applyMatrix4(n),t.ray.intersectsSphere(fs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,qi),Ml.multiplyMatrices(n,qi),ds.matrixWorld=Ml,ds.raycast(t,nr);for(let a=0,o=nr.length;a<o;a++){const l=nr[a];l.instanceId=r,l.object=this,e.push(l)}nr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new yl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new bu(new Float32Array(s*this.count),s,this.count,Co,wn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const oa=new D,wu=new D,Eu=new zt;class ui{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=oa.subVectors(n,e).cross(wu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(oa),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Eu.getNormalMatrix(t),s=this.coplanarPoint(oa).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ai=new wi,Tu=new mt(.5,.5),ir=new D;class Fo{constructor(t=new ui,e=new ui,n=new ui,s=new ui,r=new ui,a=new ui){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=En,n=!1){const s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],_=r[9],m=r[10],p=r[11],M=r[12],y=r[13],x=r[14],A=r[15];if(s[0].setComponents(c-a,f-h,p-g,A-M).normalize(),s[1].setComponents(c+a,f+h,p+g,A+M).normalize(),s[2].setComponents(c+o,f+u,p+_,A+y).normalize(),s[3].setComponents(c-o,f-u,p-_,A-y).normalize(),n)s[4].setComponents(l,d,m,x).normalize(),s[5].setComponents(c-l,f-d,p-m,A-x).normalize();else if(s[4].setComponents(c-l,f-d,p-m,A-x).normalize(),e===En)s[5].setComponents(c+l,f+d,p+m,A+x).normalize();else if(e===Er)s[5].setComponents(l,d,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ai.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ai.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ai)}intersectsSprite(t){ai.center.set(0,0,0);const e=Tu.distanceTo(t.center);return ai.radius=.7071067811865476+e,ai.applyMatrix4(t.matrixWorld),this.intersectsSphere(ai)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(ir.x=s.normal.x>0?t.max.x:t.min.x,ir.y=s.normal.y>0?t.max.y:t.min.y,ir.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ir)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class ko extends Ei{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new J(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Sl=new re,_o=new Io,sr=new wi,rr=new D;class Oo extends Ee{constructor(t=new Ae,e=new ko){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),sr.copy(n.boundingSphere),sr.applyMatrix4(s),sr.radius+=r,t.ray.intersectsSphere(sr)===!1)return;Sl.copy(s).invert(),_o.copy(t.ray).applyMatrix4(Sl);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=d,_=f;g<_;g++){const m=c.getX(g);rr.fromBufferAttribute(u,m),wl(rr,m,l,s,t,e,this)}}else{const d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let g=d,_=f;g<_;g++)rr.fromBufferAttribute(u,g),wl(rr,g,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function wl(i,t,e,n,s,r,a){const o=_o.distanceSqToPoint(i);if(o<e){const l=new D;_o.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class Ti extends Be{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class zc extends Be{constructor(t,e,n=yi,s,r,a,o=en,l=en,c,h=ws,u=1){if(h!==ws&&h!==Es)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:u};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Lo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Bc extends Be{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Dr extends Ae{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const a=[],o=[],l=[],c=[],h=e/2,u=Math.PI/2*t,d=e,f=2*u+d,g=n*2+r,_=s+1,m=new D,p=new D;for(let M=0;M<=g;M++){let y=0,x=0,A=0,E=0;if(M<=n){const S=M/n,v=S*Math.PI/2;x=-h-t*Math.cos(v),A=t*Math.sin(v),E=-t*Math.cos(v),y=S*u}else if(M<=n+r){const S=(M-n)/r;x=-h+S*e,A=t,E=0,y=u+S*d}else{const S=(M-n-r)/n,v=S*Math.PI/2;x=h+t*Math.sin(v),A=t*Math.cos(v),E=t*Math.sin(v),y=u+d+S*u}const T=Math.max(0,Math.min(1,y/f));let C=0;M===0?C=.5/s:M===g&&(C=-.5/s);for(let S=0;S<=s;S++){const v=S/s,P=v*Math.PI*2,I=Math.sin(P),k=Math.cos(P);p.x=-A*k,p.y=x,p.z=A*I,o.push(p.x,p.y,p.z),m.set(-A*k,E,A*I),m.normalize(),l.push(m.x,m.y,m.z),c.push(v+C,T)}if(M>0){const S=(M-1)*_;for(let v=0;v<s;v++){const P=S+v,I=S+v+1,k=M*_+v,H=M*_+v+1;a.push(P,I,k),a.push(I,H,k)}}}this.setIndex(a),this.setAttribute("position",new se(o,3)),this.setAttribute("normal",new se(l,3)),this.setAttribute("uv",new se(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Dr(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class bi extends Ae{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],a=[],o=[],l=[],c=new D,h=new mt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const f=n+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new se(a,3)),this.setAttribute("normal",new se(o,3)),this.setAttribute("uv",new se(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new bi(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class ie extends Ae{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],d=[],f=[];let g=0;const _=[],m=n/2;let p=0;M(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new se(u,3)),this.setAttribute("normal",new se(d,3)),this.setAttribute("uv",new se(f,2));function M(){const x=new D,A=new D;let E=0;const T=(e-t)/n;for(let C=0;C<=r;C++){const S=[],v=C/r,P=v*(e-t)+t;for(let I=0;I<=s;I++){const k=I/s,H=k*l+o,V=Math.sin(H),X=Math.cos(H);A.x=P*V,A.y=-v*n+m,A.z=P*X,u.push(A.x,A.y,A.z),x.set(V,T,X).normalize(),d.push(x.x,x.y,x.z),f.push(k,1-v),S.push(g++)}_.push(S)}for(let C=0;C<s;C++)for(let S=0;S<r;S++){const v=_[S][C],P=_[S+1][C],I=_[S+1][C+1],k=_[S][C+1];(t>0||S!==0)&&(h.push(v,P,k),E+=3),(e>0||S!==r-1)&&(h.push(P,I,k),E+=3)}c.addGroup(p,E,0),p+=E}function y(x){const A=g,E=new mt,T=new D;let C=0;const S=x===!0?t:e,v=x===!0?1:-1;for(let I=1;I<=s;I++)u.push(0,m*v,0),d.push(0,v,0),f.push(.5,.5),g++;const P=g;for(let I=0;I<=s;I++){const H=I/s*l+o,V=Math.cos(H),X=Math.sin(H);T.x=S*X,T.y=m*v,T.z=S*V,u.push(T.x,T.y,T.z),d.push(0,v,0),E.x=V*.5+.5,E.y=X*.5*v+.5,f.push(E.x,E.y),g++}for(let I=0;I<s;I++){const k=A+I,H=P+I;x===!0?h.push(H,H+1,k):h.push(H+1,H,k),C+=3}c.addGroup(p,C,x===!0?1:2),p+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ie(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Qn extends ie{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new Qn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Lr extends Ae{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new se(r,3)),this.setAttribute("normal",new se(r.slice(),3)),this.setAttribute("uv",new se(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(M){const y=new D,x=new D,A=new D;for(let E=0;E<e.length;E+=3)f(e[E+0],y),f(e[E+1],x),f(e[E+2],A),l(y,x,A,M)}function l(M,y,x,A){const E=A+1,T=[];for(let C=0;C<=E;C++){T[C]=[];const S=M.clone().lerp(x,C/E),v=y.clone().lerp(x,C/E),P=E-C;for(let I=0;I<=P;I++)I===0&&C===E?T[C][I]=S:T[C][I]=S.clone().lerp(v,I/P)}for(let C=0;C<E;C++)for(let S=0;S<2*(E-C)-1;S++){const v=Math.floor(S/2);S%2===0?(d(T[C][v+1]),d(T[C+1][v]),d(T[C][v])):(d(T[C][v+1]),d(T[C+1][v+1]),d(T[C+1][v]))}}function c(M){const y=new D;for(let x=0;x<r.length;x+=3)y.x=r[x+0],y.y=r[x+1],y.z=r[x+2],y.normalize().multiplyScalar(M),r[x+0]=y.x,r[x+1]=y.y,r[x+2]=y.z}function h(){const M=new D;for(let y=0;y<r.length;y+=3){M.x=r[y+0],M.y=r[y+1],M.z=r[y+2];const x=m(M)/2/Math.PI+.5,A=p(M)/Math.PI+.5;a.push(x,1-A)}g(),u()}function u(){for(let M=0;M<a.length;M+=6){const y=a[M+0],x=a[M+2],A=a[M+4],E=Math.max(y,x,A),T=Math.min(y,x,A);E>.9&&T<.1&&(y<.2&&(a[M+0]+=1),x<.2&&(a[M+2]+=1),A<.2&&(a[M+4]+=1))}}function d(M){r.push(M.x,M.y,M.z)}function f(M,y){const x=M*3;y.x=t[x+0],y.y=t[x+1],y.z=t[x+2]}function g(){const M=new D,y=new D,x=new D,A=new D,E=new mt,T=new mt,C=new mt;for(let S=0,v=0;S<r.length;S+=9,v+=6){M.set(r[S+0],r[S+1],r[S+2]),y.set(r[S+3],r[S+4],r[S+5]),x.set(r[S+6],r[S+7],r[S+8]),E.set(a[v+0],a[v+1]),T.set(a[v+2],a[v+3]),C.set(a[v+4],a[v+5]),A.copy(M).add(y).add(x).divideScalar(3);const P=m(A);_(E,v+0,M,P),_(T,v+2,y,P),_(C,v+4,x,P)}}function _(M,y,x,A){A<0&&M.x===1&&(a[y]=M.x-1),x.x===0&&x.z===0&&(a[y]=A/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Lr(t.vertices,t.indices,t.radius,t.details)}}class Ps extends Lr{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ps(t.radius,t.detail)}}class Bn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);const h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new mt:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new D,s=[],r=[],a=[],o=new D,l=new re;for(let f=0;f<=t;f++){const g=f/t;s[f]=this.getTangentAt(g,new D)}r[0]=new D,a[0]=new D;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(qt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(qt(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Hc extends Bn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new mt){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Au extends Hc{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function zo(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){const a=r*r,o=a*r;return i+t*r+e*a+n*o}}}const ar=new D,la=new zo,ca=new zo,ha=new zo;class Gc extends Bn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new D){const n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(ar.subVectors(s[0],s[1]).add(s[0]),c=ar);const u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(ar.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ar),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),la.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,_,m),ca.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,_,m),ha.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(la.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),ca.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),ha.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(la.calc(l),ca.calc(l),ha.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function El(i,t,e,n,s){const r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Cu(i,t){const e=1-i;return e*e*t}function Ru(i,t){return 2*(1-i)*i*t}function Pu(i,t){return i*i*t}function xs(i,t,e,n){return Cu(i,t)+Ru(i,e)+Pu(i,n)}function Du(i,t){const e=1-i;return e*e*e*t}function Lu(i,t){const e=1-i;return 3*e*e*i*t}function Iu(i,t){return 3*(1-i)*i*i*t}function Uu(i,t){return i*i*i*t}function ys(i,t,e,n,s){return Du(i,t)+Lu(i,e)+Iu(i,n)+Uu(i,s)}class Nu extends Bn{constructor(t=new mt,e=new mt,n=new mt,s=new mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new mt){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ys(t,s.x,r.x,a.x,o.x),ys(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Fu extends Bn{constructor(t=new D,e=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new D){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ys(t,s.x,r.x,a.x,o.x),ys(t,s.y,r.y,a.y,o.y),ys(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class ku extends Bn{constructor(t=new mt,e=new mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new mt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ou extends Bn{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class zu extends Bn{constructor(t=new mt,e=new mt,n=new mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new mt){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(xs(t,s.x,r.x,a.x),xs(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Vc extends Bn{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(xs(t,s.x,r.x,a.x),xs(t,s.y,r.y,a.y),xs(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Bu extends Bn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new mt){const n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(El(o,l.x,c.x,h.x,u.x),El(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new mt().fromArray(s))}return this}}var Hu=Object.freeze({__proto__:null,ArcCurve:Au,CatmullRomCurve3:Gc,CubicBezierCurve:Nu,CubicBezierCurve3:Fu,EllipseCurve:Hc,LineCurve:ku,LineCurve3:Ou,QuadraticBezierCurve:zu,QuadraticBezierCurve3:Vc,SplineCurve:Bu});class Ds extends Lr{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ds(t.radius,t.detail)}}class Ai extends Ae{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,f=[],g=[],_=[],m=[];for(let p=0;p<h;p++){const M=p*d-a;for(let y=0;y<c;y++){const x=y*u-r;g.push(x,-M,0),_.push(0,0,1),m.push(y/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<o;M++){const y=M+c*p,x=M+c*(p+1),A=M+1+c*(p+1),E=M+1+c*p;f.push(y,x,E),f.push(x,A,E)}this.setIndex(f),this.setAttribute("position",new se(g,3)),this.setAttribute("normal",new se(_,3)),this.setAttribute("uv",new se(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ai(t.width,t.height,t.widthSegments,t.heightSegments)}}class hn extends Ae{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new D,d=new D,f=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){const M=[],y=p/n;let x=0;p===0&&a===0?x=.5/e:p===n&&l===Math.PI&&(x=-.5/e);for(let A=0;A<=e;A++){const E=A/e;u.x=-t*Math.cos(s+E*r)*Math.sin(a+y*o),u.y=t*Math.cos(a+y*o),u.z=t*Math.sin(s+E*r)*Math.sin(a+y*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(E+x,1-y),M.push(c++)}h.push(M)}for(let p=0;p<n;p++)for(let M=0;M<e;M++){const y=h[p][M+1],x=h[p][M],A=h[p+1][M],E=h[p+1][M+1];(p!==0||a>0)&&f.push(y,x,E),(p!==n-1||l<Math.PI)&&f.push(x,A,E)}this.setIndex(f),this.setAttribute("position",new se(g,3)),this.setAttribute("normal",new se(_,3)),this.setAttribute("uv",new se(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hn(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class mn extends Ae{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const a=[],o=[],l=[],c=[],h=new D,u=new D,d=new D;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){const _=g/s*r,m=f/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(_),u.y=(t+e*Math.cos(m))*Math.sin(_),u.z=e*Math.sin(m),o.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){const _=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,M=(s+1)*f+g;a.push(_,m,M),a.push(m,p,M)}this.setIndex(a),this.setAttribute("position",new se(o,3)),this.setAttribute("normal",new se(l,3)),this.setAttribute("uv",new se(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new mn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Bo extends Ae{constructor(t=new Vc(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new D,l=new D,c=new mt;let h=new D;const u=[],d=[],f=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new se(u,3)),this.setAttribute("normal",new se(d,3)),this.setAttribute("uv",new se(f,2));function _(){for(let y=0;y<e;y++)m(y);m(r===!1?e:0),M(),p()}function m(y){h=t.getPointAt(y/e,h);const x=a.normals[y],A=a.binormals[y];for(let E=0;E<=s;E++){const T=E/s*Math.PI*2,C=Math.sin(T),S=-Math.cos(T);l.x=S*x.x+C*A.x,l.y=S*x.y+C*A.y,l.z=S*x.z+C*A.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function p(){for(let y=1;y<=e;y++)for(let x=1;x<=s;x++){const A=(s+1)*(y-1)+(x-1),E=(s+1)*y+(x-1),T=(s+1)*y+x,C=(s+1)*(y-1)+x;g.push(A,E,C),g.push(E,T,C)}}function M(){for(let y=0;y<=e;y++)for(let x=0;x<=s;x++)c.x=y/e,c.y=x/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Bo(new Hu[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class $e extends Ei{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new J(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new J(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Cc,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Gu extends Ei{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=kh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Vu extends Ei{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Ho extends Ee{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new J(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Wu extends Ho{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ee.DEFAULT_UP),this.updateMatrix(),this.groundColor=new J(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const ua=new re,Tl=new D,Al=new D;class Wc{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new mt(512,512),this.mapType=Tn,this.map=null,this.mapPass=null,this.matrix=new re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fo,this._frameExtents=new mt(1,1),this._viewportCount=1,this._viewports=[new ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Tl.setFromMatrixPosition(t.matrixWorld),e.position.copy(Tl),Al.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Al),e.updateMatrixWorld(),ua.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ua,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ua)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Cl=new re,ps=new D,da=new D;class Xu extends Wc{constructor(){super(new Qe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new mt(4,2),this._viewportCount=6,this._viewports=[new ce(2,1,1,1),new ce(0,1,1,1),new ce(3,1,1,1),new ce(1,1,1,1),new ce(3,0,1,1),new ce(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),ps.setFromMatrixPosition(t.matrixWorld),n.position.copy(ps),da.copy(n.position),da.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(da),n.updateMatrixWorld(),s.makeTranslation(-ps.x,-ps.y,-ps.z),Cl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Cl,n.coordinateSystem,n.reversedDepth)}}class Rr extends Ho{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Xu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Xc extends Fc{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class qu extends Wc{constructor(){super(new Xc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Rl extends Ho{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ee.DEFAULT_UP),this.updateMatrix(),this.target=new Ee,this.shadow=new qu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class $u extends Qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class Yu{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}const Pl=new re;class Zu{constructor(t,e,n=0,s=1/0){this.ray=new Io(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Uo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Pl.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Pl),this}intersectObject(t,e=!0,n=[]){return vo(t,this,n,e),n.sort(Dl),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)vo(t[s],this,n,e);return n.sort(Dl),n}}function Dl(i,t){return i.distance-t.distance}function vo(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)vo(r[a],t,e,!0)}}function Ll(i,t,e,n){const s=ju(n);switch(e){case Ec:return i*t;case Co:return i*t/s.components*s.byteLength;case Ro:return i*t/s.components*s.byteLength;case Ac:return i*t*2/s.components*s.byteLength;case Po:return i*t*2/s.components*s.byteLength;case Tc:return i*t*3/s.components*s.byteLength;case pn:return i*t*4/s.components*s.byteLength;case Do:return i*t*4/s.components*s.byteLength;case _r:case vr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case xr:case yr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ha:case Va:return Math.max(i,16)*Math.max(t,8)/4;case Ba:case Ga:return Math.max(i,8)*Math.max(t,8)/2;case Wa:case Xa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case qa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case $a:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ya:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Za:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ja:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ka:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ja:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Qa:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case to:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case eo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case no:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case io:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case so:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ro:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ao:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case oo:case lo:case co:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ho:case uo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case fo:case po:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ju(i){switch(i){case Tn:case Mc:return{byteLength:1,components:1};case bs:case bc:case Cs:return{byteLength:2,components:1};case To:case Ao:return{byteLength:2,components:4};case yi:case Eo:case wn:return{byteLength:4,components:1};case Sc:case wc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:wo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=wo);function qc(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Ku(i){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],_=u[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const _=u[f];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Ju=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Qu=`#ifdef USE_ALPHAHASH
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
#endif`,td=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ed=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,nd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,id=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,sd=`#ifdef USE_AOMAP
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
#endif`,rd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ad=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,od=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ld=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,cd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,hd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ud=`#ifdef USE_IRIDESCENCE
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
#endif`,dd=`#ifdef USE_BUMPMAP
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
#endif`,fd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,pd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,md=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,gd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_d=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,vd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,xd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,yd=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Md=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,bd=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Sd=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,wd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ed=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Td=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ad=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Cd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Rd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Pd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Dd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ld=`#ifdef USE_ENVMAP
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
#endif`,Ud=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Nd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Fd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,kd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Od=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zd=`#ifdef USE_GRADIENTMAP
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
}`,Bd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Hd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Gd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Vd=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,Wd=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Xd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,qd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$d=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Yd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Zd=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,jd=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Jd=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Qd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,tf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ef=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,rf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,af=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,of=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,lf=`#if defined( USE_POINTS_UV )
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
#endif`,cf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,hf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,uf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,df=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ff=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pf=`#ifdef USE_MORPHTARGETS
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
#endif`,mf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,_f=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,vf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Mf=`#ifdef USE_NORMALMAP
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
#endif`,bf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Sf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ef=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Tf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Af=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Cf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Rf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Pf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Df=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Lf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,If=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Uf=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Nf=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,Ff=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,kf=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Of=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zf=`#ifdef USE_SKINNING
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
#endif`,Bf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Hf=`#ifdef USE_SKINNING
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
#endif`,Gf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Vf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Wf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Xf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,qf=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,$f=`#ifdef USE_TRANSMISSION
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
#endif`,Yf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Jf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Qf=`uniform sampler2D t2D;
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
}`,tp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ep=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,np=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ip=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sp=`#include <common>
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
}`,rp=`#if DEPTH_PACKING == 3200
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
}`,ap=`#define DISTANCE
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
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,lp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,cp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hp=`uniform float scale;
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
}`,up=`uniform vec3 diffuse;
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
}`,dp=`#include <common>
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
}`,fp=`uniform vec3 diffuse;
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
}`,pp=`#define LAMBERT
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
}`,mp=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,gp=`#define MATCAP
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
}`,_p=`#define MATCAP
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
}`,vp=`#define NORMAL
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
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,yp=`#define PHONG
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
}`,Mp=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,bp=`#define STANDARD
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
}`,Sp=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,wp=`#define TOON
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
}`,Ep=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Tp=`uniform float size;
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
}`,Ap=`uniform vec3 diffuse;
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
}`,Cp=`#include <common>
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
}`,Rp=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Pp=`uniform float rotation;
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
}`,Dp=`uniform vec3 diffuse;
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
}`,Gt={alphahash_fragment:Ju,alphahash_pars_fragment:Qu,alphamap_fragment:td,alphamap_pars_fragment:ed,alphatest_fragment:nd,alphatest_pars_fragment:id,aomap_fragment:sd,aomap_pars_fragment:rd,batching_pars_vertex:ad,batching_vertex:od,begin_vertex:ld,beginnormal_vertex:cd,bsdfs:hd,iridescence_fragment:ud,bumpmap_pars_fragment:dd,clipping_planes_fragment:fd,clipping_planes_pars_fragment:pd,clipping_planes_pars_vertex:md,clipping_planes_vertex:gd,color_fragment:_d,color_pars_fragment:vd,color_pars_vertex:xd,color_vertex:yd,common:Md,cube_uv_reflection_fragment:bd,defaultnormal_vertex:Sd,displacementmap_pars_vertex:wd,displacementmap_vertex:Ed,emissivemap_fragment:Td,emissivemap_pars_fragment:Ad,colorspace_fragment:Cd,colorspace_pars_fragment:Rd,envmap_fragment:Pd,envmap_common_pars_fragment:Dd,envmap_pars_fragment:Ld,envmap_pars_vertex:Id,envmap_physical_pars_fragment:Wd,envmap_vertex:Ud,fog_vertex:Nd,fog_pars_vertex:Fd,fog_fragment:kd,fog_pars_fragment:Od,gradientmap_pars_fragment:zd,lightmap_pars_fragment:Bd,lights_lambert_fragment:Hd,lights_lambert_pars_fragment:Gd,lights_pars_begin:Vd,lights_toon_fragment:Xd,lights_toon_pars_fragment:qd,lights_phong_fragment:$d,lights_phong_pars_fragment:Yd,lights_physical_fragment:Zd,lights_physical_pars_fragment:jd,lights_fragment_begin:Kd,lights_fragment_maps:Jd,lights_fragment_end:Qd,logdepthbuf_fragment:tf,logdepthbuf_pars_fragment:ef,logdepthbuf_pars_vertex:nf,logdepthbuf_vertex:sf,map_fragment:rf,map_pars_fragment:af,map_particle_fragment:of,map_particle_pars_fragment:lf,metalnessmap_fragment:cf,metalnessmap_pars_fragment:hf,morphinstance_vertex:uf,morphcolor_vertex:df,morphnormal_vertex:ff,morphtarget_pars_vertex:pf,morphtarget_vertex:mf,normal_fragment_begin:gf,normal_fragment_maps:_f,normal_pars_fragment:vf,normal_pars_vertex:xf,normal_vertex:yf,normalmap_pars_fragment:Mf,clearcoat_normal_fragment_begin:bf,clearcoat_normal_fragment_maps:Sf,clearcoat_pars_fragment:wf,iridescence_pars_fragment:Ef,opaque_fragment:Tf,packing:Af,premultiplied_alpha_fragment:Cf,project_vertex:Rf,dithering_fragment:Pf,dithering_pars_fragment:Df,roughnessmap_fragment:Lf,roughnessmap_pars_fragment:If,shadowmap_pars_fragment:Uf,shadowmap_pars_vertex:Nf,shadowmap_vertex:Ff,shadowmask_pars_fragment:kf,skinbase_vertex:Of,skinning_pars_vertex:zf,skinning_vertex:Bf,skinnormal_vertex:Hf,specularmap_fragment:Gf,specularmap_pars_fragment:Vf,tonemapping_fragment:Wf,tonemapping_pars_fragment:Xf,transmission_fragment:qf,transmission_pars_fragment:$f,uv_pars_fragment:Yf,uv_pars_vertex:Zf,uv_vertex:jf,worldpos_vertex:Kf,background_vert:Jf,background_frag:Qf,backgroundCube_vert:tp,backgroundCube_frag:ep,cube_vert:np,cube_frag:ip,depth_vert:sp,depth_frag:rp,distanceRGBA_vert:ap,distanceRGBA_frag:op,equirect_vert:lp,equirect_frag:cp,linedashed_vert:hp,linedashed_frag:up,meshbasic_vert:dp,meshbasic_frag:fp,meshlambert_vert:pp,meshlambert_frag:mp,meshmatcap_vert:gp,meshmatcap_frag:_p,meshnormal_vert:vp,meshnormal_frag:xp,meshphong_vert:yp,meshphong_frag:Mp,meshphysical_vert:bp,meshphysical_frag:Sp,meshtoon_vert:wp,meshtoon_frag:Ep,points_vert:Tp,points_frag:Ap,shadow_vert:Cp,shadow_frag:Rp,sprite_vert:Pp,sprite_frag:Dp},ot={common:{diffuse:{value:new J(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new zt}},envmap:{envMap:{value:null},envMapRotation:{value:new zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new zt},normalScale:{value:new mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new J(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new J(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0},uvTransform:{value:new zt}},sprite:{diffuse:{value:new J(16777215)},opacity:{value:1},center:{value:new mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}}},Mn={basic:{uniforms:We([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.fog]),vertexShader:Gt.meshbasic_vert,fragmentShader:Gt.meshbasic_frag},lambert:{uniforms:We([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new J(0)}}]),vertexShader:Gt.meshlambert_vert,fragmentShader:Gt.meshlambert_frag},phong:{uniforms:We([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new J(0)},specular:{value:new J(1118481)},shininess:{value:30}}]),vertexShader:Gt.meshphong_vert,fragmentShader:Gt.meshphong_frag},standard:{uniforms:We([ot.common,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.roughnessmap,ot.metalnessmap,ot.fog,ot.lights,{emissive:{value:new J(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag},toon:{uniforms:We([ot.common,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.gradientmap,ot.fog,ot.lights,{emissive:{value:new J(0)}}]),vertexShader:Gt.meshtoon_vert,fragmentShader:Gt.meshtoon_frag},matcap:{uniforms:We([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,{matcap:{value:null}}]),vertexShader:Gt.meshmatcap_vert,fragmentShader:Gt.meshmatcap_frag},points:{uniforms:We([ot.points,ot.fog]),vertexShader:Gt.points_vert,fragmentShader:Gt.points_frag},dashed:{uniforms:We([ot.common,ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Gt.linedashed_vert,fragmentShader:Gt.linedashed_frag},depth:{uniforms:We([ot.common,ot.displacementmap]),vertexShader:Gt.depth_vert,fragmentShader:Gt.depth_frag},normal:{uniforms:We([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,{opacity:{value:1}}]),vertexShader:Gt.meshnormal_vert,fragmentShader:Gt.meshnormal_frag},sprite:{uniforms:We([ot.sprite,ot.fog]),vertexShader:Gt.sprite_vert,fragmentShader:Gt.sprite_frag},background:{uniforms:{uvTransform:{value:new zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Gt.background_vert,fragmentShader:Gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new zt}},vertexShader:Gt.backgroundCube_vert,fragmentShader:Gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Gt.cube_vert,fragmentShader:Gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Gt.equirect_vert,fragmentShader:Gt.equirect_frag},distanceRGBA:{uniforms:We([ot.common,ot.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Gt.distanceRGBA_vert,fragmentShader:Gt.distanceRGBA_frag},shadow:{uniforms:We([ot.lights,ot.fog,{color:{value:new J(0)},opacity:{value:1}}]),vertexShader:Gt.shadow_vert,fragmentShader:Gt.shadow_frag}};Mn.physical={uniforms:We([Mn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new zt},clearcoatNormalScale:{value:new mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new zt},sheen:{value:0},sheenColor:{value:new J(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new zt},transmissionSamplerSize:{value:new mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new zt},attenuationDistance:{value:0},attenuationColor:{value:new J(0)},specularColor:{value:new J(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new zt},anisotropyVector:{value:new mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new zt}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag};const or={r:0,b:0,g:0},oi=new An,Lp=new re;function Ip(i,t,e,n,s,r,a){const o=new J(0);let l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?e:t).get(x)),x}function _(y){let x=!1;const A=g(y);A===null?p(o,l):A&&A.isColor&&(p(A,1),x=!0);const E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,x){const A=g(x);A&&(A.isCubeTexture||A.mapping===Pr)?(h===void 0&&(h=new fe(new ge(1,1,1),new _n({name:"BackgroundCubeMaterial",uniforms:es(Mn.backgroundCube.uniforms),vertexShader:Mn.backgroundCube.vertexShader,fragmentShader:Mn.backgroundCube.fragmentShader,side:qe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,T,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),oi.copy(x.backgroundRotation),oi.x*=-1,oi.y*=-1,oi.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(oi.y*=-1,oi.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Lp.makeRotationFromEuler(oi)),h.material.toneMapped=Qt.getTransfer(A.colorSpace)!==oe,(u!==A||d!==A.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=A,d=A.version,f=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new fe(new Ai(2,2),new _n({name:"BackgroundMaterial",uniforms:es(Mn.background.uniforms),vertexShader:Mn.background.vertexShader,fragmentShader:Mn.background.fragmentShader,side:ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=Qt.getTransfer(A.colorSpace)!==oe,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||d!==A.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=A,d=A.version,f=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,x){y.getRGB(or,Nc(i)),n.buffers.color.setClear(or.r,or.g,or.b,x,a)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,x=1){o.set(y),l=x,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(o,l)},render:_,addToRenderList:m,dispose:M}}function Up(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,a=!1;function o(v,P,I,k,H){let V=!1;const X=u(k,I,P);r!==X&&(r=X,c(r.object)),V=f(v,k,I,H),V&&g(v,k,I,H),H!==null&&t.update(H,i.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,x(v,P,I,k),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return i.createVertexArray()}function c(v){return i.bindVertexArray(v)}function h(v){return i.deleteVertexArray(v)}function u(v,P,I){const k=I.wireframe===!0;let H=n[v.id];H===void 0&&(H={},n[v.id]=H);let V=H[P.id];V===void 0&&(V={},H[P.id]=V);let X=V[k];return X===void 0&&(X=d(l()),V[k]=X),X}function d(v){const P=[],I=[],k=[];for(let H=0;H<e;H++)P[H]=0,I[H]=0,k[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:I,attributeDivisors:k,object:v,attributes:{},index:null}}function f(v,P,I,k){const H=r.attributes,V=P.attributes;let X=0;const j=I.getAttributes();for(const G in j)if(j[G].location>=0){const dt=H[G];let Tt=V[G];if(Tt===void 0&&(G==="instanceMatrix"&&v.instanceMatrix&&(Tt=v.instanceMatrix),G==="instanceColor"&&v.instanceColor&&(Tt=v.instanceColor)),dt===void 0||dt.attribute!==Tt||Tt&&dt.data!==Tt.data)return!0;X++}return r.attributesNum!==X||r.index!==k}function g(v,P,I,k){const H={},V=P.attributes;let X=0;const j=I.getAttributes();for(const G in j)if(j[G].location>=0){let dt=V[G];dt===void 0&&(G==="instanceMatrix"&&v.instanceMatrix&&(dt=v.instanceMatrix),G==="instanceColor"&&v.instanceColor&&(dt=v.instanceColor));const Tt={};Tt.attribute=dt,dt&&dt.data&&(Tt.data=dt.data),H[G]=Tt,X++}r.attributes=H,r.attributesNum=X,r.index=k}function _(){const v=r.newAttributes;for(let P=0,I=v.length;P<I;P++)v[P]=0}function m(v){p(v,0)}function p(v,P){const I=r.newAttributes,k=r.enabledAttributes,H=r.attributeDivisors;I[v]=1,k[v]===0&&(i.enableVertexAttribArray(v),k[v]=1),H[v]!==P&&(i.vertexAttribDivisor(v,P),H[v]=P)}function M(){const v=r.newAttributes,P=r.enabledAttributes;for(let I=0,k=P.length;I<k;I++)P[I]!==v[I]&&(i.disableVertexAttribArray(I),P[I]=0)}function y(v,P,I,k,H,V,X){X===!0?i.vertexAttribIPointer(v,P,I,H,V):i.vertexAttribPointer(v,P,I,k,H,V)}function x(v,P,I,k){_();const H=k.attributes,V=I.getAttributes(),X=P.defaultAttributeValues;for(const j in V){const G=V[j];if(G.location>=0){let lt=H[j];if(lt===void 0&&(j==="instanceMatrix"&&v.instanceMatrix&&(lt=v.instanceMatrix),j==="instanceColor"&&v.instanceColor&&(lt=v.instanceColor)),lt!==void 0){const dt=lt.normalized,Tt=lt.itemSize,Xt=t.get(lt);if(Xt===void 0)continue;const ue=Xt.buffer,_e=Xt.type,te=Xt.bytesPerElement,$=_e===i.INT||_e===i.UNSIGNED_INT||lt.gpuType===Eo;if(lt.isInterleavedBufferAttribute){const Q=lt.data,gt=Q.stride,It=lt.offset;if(Q.isInstancedInterleavedBuffer){for(let Et=0;Et<G.locationSize;Et++)p(G.location+Et,Q.meshPerAttribute);v.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let Et=0;Et<G.locationSize;Et++)m(G.location+Et);i.bindBuffer(i.ARRAY_BUFFER,ue);for(let Et=0;Et<G.locationSize;Et++)y(G.location+Et,Tt/G.locationSize,_e,dt,gt*te,(It+Tt/G.locationSize*Et)*te,$)}else{if(lt.isInstancedBufferAttribute){for(let Q=0;Q<G.locationSize;Q++)p(G.location+Q,lt.meshPerAttribute);v.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let Q=0;Q<G.locationSize;Q++)m(G.location+Q);i.bindBuffer(i.ARRAY_BUFFER,ue);for(let Q=0;Q<G.locationSize;Q++)y(G.location+Q,Tt/G.locationSize,_e,dt,Tt*te,Tt/G.locationSize*Q*te,$)}}else if(X!==void 0){const dt=X[j];if(dt!==void 0)switch(dt.length){case 2:i.vertexAttrib2fv(G.location,dt);break;case 3:i.vertexAttrib3fv(G.location,dt);break;case 4:i.vertexAttrib4fv(G.location,dt);break;default:i.vertexAttrib1fv(G.location,dt)}}}}M()}function A(){C();for(const v in n){const P=n[v];for(const I in P){const k=P[I];for(const H in k)h(k[H].object),delete k[H];delete P[I]}delete n[v]}}function E(v){if(n[v.id]===void 0)return;const P=n[v.id];for(const I in P){const k=P[I];for(const H in k)h(k[H].object),delete k[H];delete P[I]}delete n[v.id]}function T(v){for(const P in n){const I=n[P];if(I[v.id]===void 0)continue;const k=I[v.id];for(const H in k)h(k[H].object),delete k[H];delete I[v.id]}}function C(){S(),a=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:S,dispose:A,releaseStatesOfGeometry:E,releaseStatesOfProgram:T,initAttributes:_,enableAttribute:m,disableUnusedAttributes:M}}function Np(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,n,1)}function l(c,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)a(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*d[_];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Fp(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const T=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(T){return!(T!==pn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){const C=T===Cs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==Tn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==wn&&!C)}function l(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:A,maxSamples:E}}function kp(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new ui,o=new zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{const M=r?0:n,y=M*4;let x=p.clippingState||null;l.value=x,x=h(g,d,y,f);for(let A=0;A!==y;++A)x[A]=e[A];p.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const p=f+_*4,M=d.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,x=f;y!==_;++y,x+=4)a.copy(u[y]).applyMatrix4(M,o),a.normal.toArray(m,x),m[x+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function Op(i){let t=new WeakMap;function e(a,o){return o===ka?a.mapping=Ji:o===Oa&&(a.mapping=Qi),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===ka||o===Oa)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new vu(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const Zi=4,Il=[.125,.215,.35,.446,.526,.582],pi=20,fa=new Xc,Ul=new J;let pa=null,ma=0,ga=0,_a=!1;const di=(1+Math.sqrt(5))/2,$i=1/di,Nl=[new D(-di,$i,0),new D(di,$i,0),new D(-$i,0,di),new D($i,0,di),new D(0,di,-$i),new D(0,di,$i),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],zp=new D;class Fl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:a=256,position:o=zp}=r;pa=this._renderer.getRenderTarget(),ma=this._renderer.getActiveCubeFace(),ga=this._renderer.getActiveMipmapLevel(),_a=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ol(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(pa,ma,ga),this._renderer.xr.enabled=_a,t.scissorTest=!1,lr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ji||t.mapping===Qi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),pa=this._renderer.getRenderTarget(),ma=this._renderer.getActiveCubeFace(),ga=this._renderer.getActiveMipmapLevel(),_a=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Sn,minFilter:Sn,generateMipmaps:!1,type:Cs,format:pn,colorSpace:ts,depthBuffer:!1},s=kl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=kl(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Bp(r)),this._blurMaterial=Hp(r,t,e)}return s}_compileMaterial(t){const e=new fe(this._lodPlanes[0],t);this._renderer.compile(e,fa)}_sceneToCubeUV(t,e,n,s,r){const l=new Qe(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Ul),u.toneMapping=jn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));const _=new As({name:"PMREM.Background",side:qe,depthWrite:!1,depthTest:!1}),m=new fe(new ge,_);let p=!1;const M=t.background;M?M.isColor&&(_.color.copy(M),t.background=null,p=!0):(_.color.copy(Ul),p=!0);for(let y=0;y<6;y++){const x=y%3;x===0?(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[y],r.y,r.z)):x===1?(l.up.set(0,0,c[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[y],r.z)):(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[y]));const A=this._cubeSize;lr(s,x*A,y>2?A:0,A,A),u.setRenderTarget(s),p&&u.render(m,l),u.render(t,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=M}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Ji||t.mapping===Qi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=zl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ol());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new fe(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;lr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,fa)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Nl[(s-r-1)%Nl.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new fe(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*pi-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):pi;m>pi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${pi}`);const p=[];let M=0;for(let T=0;T<pi;++T){const C=T/_,S=Math.exp(-C*C/2);p.push(S),T===0?M+=S:T<m&&(M+=2*S)}for(let T=0;T<p.length;T++)p[T]=p[T]/M;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:y}=this;d.dTheta.value=g,d.mipInt.value=y-n;const x=this._sizeLods[s],A=3*x*(s>y-Zi?s-y+Zi:0),E=4*(this._cubeSize-x);lr(e,A,E,3*x,2*x),l.setRenderTarget(e),l.render(u,fa)}}function Bp(i){const t=[],e=[],n=[];let s=i;const r=i-Zi+1+Il.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let l=1/o;a>i-Zi?l=Il[a-i+Zi-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,_=3,m=2,p=1,M=new Float32Array(_*g*f),y=new Float32Array(m*g*f),x=new Float32Array(p*g*f);for(let E=0;E<f;E++){const T=E%3*2/3-1,C=E>2?0:-1,S=[T,C,0,T+2/3,C,0,T+2/3,C+1,0,T,C,0,T+2/3,C+1,0,T,C+1,0];M.set(S,_*g*E),y.set(d,m*g*E);const v=[E,E,E,E,E,E];x.set(v,p*g*E)}const A=new Ae;A.setAttribute("position",new Pe(M,_)),A.setAttribute("uv",new Pe(y,m)),A.setAttribute("faceIndex",new Pe(x,p)),t.push(A),s>Zi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function kl(i,t,e){const n=new Mi(i,t,e);return n.texture.mapping=Pr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function lr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Hp(i,t,e){const n=new Float32Array(pi),s=new D(0,1,0);return new _n({name:"SphericalGaussianBlur",defines:{n:pi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Go(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Zn,depthTest:!1,depthWrite:!1})}function Ol(){return new _n({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Go(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Zn,depthTest:!1,depthWrite:!1})}function zl(){return new _n({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Go(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Zn,depthTest:!1,depthWrite:!1})}function Go(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Gp(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===ka||l===Oa,h=l===Ji||l===Qi;if(c||h){let u=t.get(o);const d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new Fl(i)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const f=o.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new Fl(i)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Vp(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Ts("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Wp(i,t,e,n){const s={},r=new WeakMap;function a(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete s[d.id];const f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const f in d)t.update(d[f],i.ARRAY_BUFFER)}function c(u){const d=[],f=u.index,g=u.attributes.position;let _=0;if(f!==null){const M=f.array;_=f.version;for(let y=0,x=M.length;y<x;y+=3){const A=M[y+0],E=M[y+1],T=M[y+2];d.push(A,E,E,T,T,A)}}else if(g!==void 0){const M=g.array;_=g.version;for(let y=0,x=M.length/3-1;y<x;y+=3){const A=y+0,E=y+1,T=y+2;d.push(A,E,E,T,T,A)}}else return;const m=new(Pc(d)?Uc:Ic)(d,1);m.version=_;const p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Xp(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*a),e.update(f,n,1)}function c(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*a,g),e.update(f,n,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function u(d,f,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/a,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,_,0,g);let p=0;for(let M=0;M<g;M++)p+=f[M]*_[M];e.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function qp(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function $p(i,t,e){const n=new WeakMap,s=new ce;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(o);if(d===void 0||d.count!==u){let v=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",v)};var f=v;d!==void 0&&d.texture.dispose();const g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],M=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let x=0;g===!0&&(x=1),_===!0&&(x=2),m===!0&&(x=3);let A=o.attributes.position.count*x,E=1;A>t.maxTextureSize&&(E=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);const T=new Float32Array(A*E*4*u),C=new Dc(T,A,E,u);C.type=wn,C.needsUpdate=!0;const S=x*4;for(let P=0;P<u;P++){const I=p[P],k=M[P],H=y[P],V=A*E*4*P;for(let X=0;X<I.count;X++){const j=X*S;g===!0&&(s.fromBufferAttribute(I,X),T[V+j+0]=s.x,T[V+j+1]=s.y,T[V+j+2]=s.z,T[V+j+3]=0),_===!0&&(s.fromBufferAttribute(k,X),T[V+j+4]=s.x,T[V+j+5]=s.y,T[V+j+6]=s.z,T[V+j+7]=0),m===!0&&(s.fromBufferAttribute(H,X),T[V+j+8]=s.x,T[V+j+9]=s.y,T[V+j+10]=s.z,T[V+j+11]=H.itemSize===4?s.w:1)}}d={count:u,texture:C,size:new mt(A,E)},n.set(o,d),o.addEventListener("dispose",v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const _=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Yp(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}const $c=new Be,Bl=new zc(1,1),Yc=new Dc,Zc=new eu,jc=new kc,Hl=[],Gl=[],Vl=new Float32Array(16),Wl=new Float32Array(9),Xl=new Float32Array(4);function is(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Hl[s];if(r===void 0&&(r=new Float32Array(s),Hl[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Le(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ie(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ir(i,t){let e=Gl[t];e===void 0&&(e=new Int32Array(t),Gl[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Zp(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function jp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;i.uniform2fv(this.addr,t),Ie(e,t)}}function Kp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Le(e,t))return;i.uniform3fv(this.addr,t),Ie(e,t)}}function Jp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;i.uniform4fv(this.addr,t),Ie(e,t)}}function Qp(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ie(e,t)}else{if(Le(e,n))return;Xl.set(n),i.uniformMatrix2fv(this.addr,!1,Xl),Ie(e,n)}}function t0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ie(e,t)}else{if(Le(e,n))return;Wl.set(n),i.uniformMatrix3fv(this.addr,!1,Wl),Ie(e,n)}}function e0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ie(e,t)}else{if(Le(e,n))return;Vl.set(n),i.uniformMatrix4fv(this.addr,!1,Vl),Ie(e,n)}}function n0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function i0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;i.uniform2iv(this.addr,t),Ie(e,t)}}function s0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;i.uniform3iv(this.addr,t),Ie(e,t)}}function r0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;i.uniform4iv(this.addr,t),Ie(e,t)}}function a0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function o0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;i.uniform2uiv(this.addr,t),Ie(e,t)}}function l0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;i.uniform3uiv(this.addr,t),Ie(e,t)}}function c0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;i.uniform4uiv(this.addr,t),Ie(e,t)}}function h0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Bl.compareFunction=Rc,r=Bl):r=$c,e.setTexture2D(t||r,s)}function u0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Zc,s)}function d0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||jc,s)}function f0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Yc,s)}function p0(i){switch(i){case 5126:return Zp;case 35664:return jp;case 35665:return Kp;case 35666:return Jp;case 35674:return Qp;case 35675:return t0;case 35676:return e0;case 5124:case 35670:return n0;case 35667:case 35671:return i0;case 35668:case 35672:return s0;case 35669:case 35673:return r0;case 5125:return a0;case 36294:return o0;case 36295:return l0;case 36296:return c0;case 35678:case 36198:case 36298:case 36306:case 35682:return h0;case 35679:case 36299:case 36307:return u0;case 35680:case 36300:case 36308:case 36293:return d0;case 36289:case 36303:case 36311:case 36292:return f0}}function m0(i,t){i.uniform1fv(this.addr,t)}function g0(i,t){const e=is(t,this.size,2);i.uniform2fv(this.addr,e)}function _0(i,t){const e=is(t,this.size,3);i.uniform3fv(this.addr,e)}function v0(i,t){const e=is(t,this.size,4);i.uniform4fv(this.addr,e)}function x0(i,t){const e=is(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function y0(i,t){const e=is(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function M0(i,t){const e=is(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function b0(i,t){i.uniform1iv(this.addr,t)}function S0(i,t){i.uniform2iv(this.addr,t)}function w0(i,t){i.uniform3iv(this.addr,t)}function E0(i,t){i.uniform4iv(this.addr,t)}function T0(i,t){i.uniform1uiv(this.addr,t)}function A0(i,t){i.uniform2uiv(this.addr,t)}function C0(i,t){i.uniform3uiv(this.addr,t)}function R0(i,t){i.uniform4uiv(this.addr,t)}function P0(i,t,e){const n=this.cache,s=t.length,r=Ir(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),Ie(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||$c,r[a])}function D0(i,t,e){const n=this.cache,s=t.length,r=Ir(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),Ie(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Zc,r[a])}function L0(i,t,e){const n=this.cache,s=t.length,r=Ir(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),Ie(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||jc,r[a])}function I0(i,t,e){const n=this.cache,s=t.length,r=Ir(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),Ie(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Yc,r[a])}function U0(i){switch(i){case 5126:return m0;case 35664:return g0;case 35665:return _0;case 35666:return v0;case 35674:return x0;case 35675:return y0;case 35676:return M0;case 5124:case 35670:return b0;case 35667:case 35671:return S0;case 35668:case 35672:return w0;case 35669:case 35673:return E0;case 5125:return T0;case 36294:return A0;case 36295:return C0;case 36296:return R0;case 35678:case 36198:case 36298:case 36306:case 35682:return P0;case 35679:case 36299:case 36307:return D0;case 35680:case 36300:case 36308:case 36293:return L0;case 36289:case 36303:case 36311:case 36292:return I0}}class N0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=p0(e.type)}}class F0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=U0(e.type)}}class k0{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const va=/(\w+)(\])?(\[|\.)?/g;function ql(i,t){i.seq.push(t),i.map[t.id]=t}function O0(i,t,e){const n=i.name,s=n.length;for(va.lastIndex=0;;){const r=va.exec(n),a=va.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){ql(e,c===void 0?new N0(o,i,t):new F0(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new k0(o),ql(e,u)),e=u}}}class Mr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);O0(r,a,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function $l(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const z0=37297;let B0=0;function H0(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const Yl=new zt;function G0(i){Qt._getMatrix(Yl,Qt.workingColorSpace,i);const t=`mat3( ${Yl.elements.map(e=>e.toFixed(4))} )`;switch(Qt.getTransfer(i)){case wr:return[t,"LinearTransferOETF"];case oe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Zl(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+H0(i.getShaderSource(t),o)}else return r}function V0(i,t){const e=G0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function W0(i,t){let e;switch(t){case Ph:e="Linear";break;case Dh:e="Reinhard";break;case Lh:e="Cineon";break;case xc:e="ACESFilmic";break;case Uh:e="AgX";break;case Nh:e="Neutral";break;case Ih:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const cr=new D;function X0(){Qt.getLuminanceCoefficients(cr);const i=cr.x.toFixed(4),t=cr.y.toFixed(4),e=cr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function q0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vs).join(`
`)}function $0(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Y0(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function vs(i){return i!==""}function jl(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Kl(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Z0=/^[ \t]*#include +<([\w\d./]+)>/gm;function xo(i){return i.replace(Z0,K0)}const j0=new Map;function K0(i,t){let e=Gt[t];if(e===void 0){const n=j0.get(t);if(n!==void 0)e=Gt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return xo(e)}const J0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Jl(i){return i.replace(J0,Q0)}function Q0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ql(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function tm(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===gc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===_c?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Fn&&(t="SHADOWMAP_TYPE_VSM"),t}function em(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ji:case Qi:t="ENVMAP_TYPE_CUBE";break;case Pr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function nm(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Qi&&(t="ENVMAP_MODE_REFRACTION"),t}function im(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case vc:t="ENVMAP_BLENDING_MULTIPLY";break;case Ch:t="ENVMAP_BLENDING_MIX";break;case Rh:t="ENVMAP_BLENDING_ADD";break}return t}function sm(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function rm(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=tm(e),c=em(e),h=nm(e),u=im(e),d=sm(e),f=q0(e),g=$0(r),_=s.createProgram();let m,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(vs).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(vs).join(`
`),p.length>0&&(p+=`
`)):(m=[Ql(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vs).join(`
`),p=[Ql(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==jn?"#define TONE_MAPPING":"",e.toneMapping!==jn?Gt.tonemapping_pars_fragment:"",e.toneMapping!==jn?W0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Gt.colorspace_pars_fragment,V0("linearToOutputTexel",e.outputColorSpace),X0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(vs).join(`
`)),a=xo(a),a=jl(a,e),a=Kl(a,e),o=xo(o),o=jl(o,e),o=Kl(o,e),a=Jl(a),o=Jl(o),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===tl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===tl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=M+m+a,x=M+p+o,A=$l(s,s.VERTEX_SHADER,y),E=$l(s,s.FRAGMENT_SHADER,x);s.attachShader(_,A),s.attachShader(_,E),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function T(P){if(i.debug.checkShaderErrors){const I=s.getProgramInfoLog(_)||"",k=s.getShaderInfoLog(A)||"",H=s.getShaderInfoLog(E)||"",V=I.trim(),X=k.trim(),j=H.trim();let G=!0,lt=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,A,E);else{const dt=Zl(s,A,"vertex"),Tt=Zl(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+V+`
`+dt+`
`+Tt)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(X===""||j==="")&&(lt=!1);lt&&(P.diagnostics={runnable:G,programLog:V,vertexShader:{log:X,prefix:m},fragmentShader:{log:j,prefix:p}})}s.deleteShader(A),s.deleteShader(E),C=new Mr(s,_),S=Y0(s,_)}let C;this.getUniforms=function(){return C===void 0&&T(this),C};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(_,z0)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=B0++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=A,this.fragmentShader=E,this}let am=0;class om{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new lm(t),e.set(t,n)),n}}class lm{constructor(t){this.id=am++,this.code=t,this.usedTimes=0}}function cm(i,t,e,n,s,r,a){const o=new Uo,l=new om,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,v,P,I,k){const H=I.fog,V=k.geometry,X=S.isMeshStandardMaterial?I.environment:null,j=(S.isMeshStandardMaterial?e:t).get(S.envMap||X),G=j&&j.mapping===Pr?j.image.height:null,lt=g[S.type];S.precision!==null&&(f=s.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));const dt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Tt=dt!==void 0?dt.length:0;let Xt=0;V.morphAttributes.position!==void 0&&(Xt=1),V.morphAttributes.normal!==void 0&&(Xt=2),V.morphAttributes.color!==void 0&&(Xt=3);let ue,_e,te,$;if(lt){const ee=Mn[lt];ue=ee.vertexShader,_e=ee.fragmentShader}else ue=S.vertexShader,_e=S.fragmentShader,l.update(S),te=l.getVertexShaderID(S),$=l.getFragmentShaderID(S);const Q=i.getRenderTarget(),gt=i.state.buffers.depth.getReversed(),It=k.isInstancedMesh===!0,Et=k.isBatchedMesh===!0,Kt=!!S.map,ke=!!S.matcap,L=!!j,ve=!!S.aoMap,Nt=!!S.lightMap,Dt=!!S.bumpMap,xt=!!S.normalMap,xe=!!S.displacementMap,yt=!!S.emissiveMap,Ht=!!S.metalnessMap,Ue=!!S.roughnessMap,Te=S.anisotropy>0,R=S.clearcoat>0,b=S.dispersion>0,O=S.iridescence>0,q=S.sheen>0,K=S.transmission>0,W=Te&&!!S.anisotropyMap,wt=R&&!!S.clearcoatMap,st=R&&!!S.clearcoatNormalMap,Mt=R&&!!S.clearcoatRoughnessMap,bt=O&&!!S.iridescenceMap,nt=O&&!!S.iridescenceThicknessMap,ut=q&&!!S.sheenColorMap,Pt=q&&!!S.sheenRoughnessMap,St=!!S.specularMap,ct=!!S.specularColorMap,Ot=!!S.specularIntensityMap,U=K&&!!S.transmissionMap,it=K&&!!S.thicknessMap,rt=!!S.gradientMap,pt=!!S.alphaMap,tt=S.alphaTest>0,Y=!!S.alphaHash,vt=!!S.extensions;let Ut=jn;S.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Ut=i.toneMapping);const de={shaderID:lt,shaderType:S.type,shaderName:S.name,vertexShader:ue,fragmentShader:_e,defines:S.defines,customVertexShaderID:te,customFragmentShaderID:$,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:Et,batchingColor:Et&&k._colorsTexture!==null,instancing:It,instancingColor:It&&k.instanceColor!==null,instancingMorph:It&&k.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Q===null?i.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:ts,alphaToCoverage:!!S.alphaToCoverage,map:Kt,matcap:ke,envMap:L,envMapMode:L&&j.mapping,envMapCubeUVHeight:G,aoMap:ve,lightMap:Nt,bumpMap:Dt,normalMap:xt,displacementMap:d&&xe,emissiveMap:yt,normalMapObjectSpace:xt&&S.normalMapType===zh,normalMapTangentSpace:xt&&S.normalMapType===Cc,metalnessMap:Ht,roughnessMap:Ue,anisotropy:Te,anisotropyMap:W,clearcoat:R,clearcoatMap:wt,clearcoatNormalMap:st,clearcoatRoughnessMap:Mt,dispersion:b,iridescence:O,iridescenceMap:bt,iridescenceThicknessMap:nt,sheen:q,sheenColorMap:ut,sheenRoughnessMap:Pt,specularMap:St,specularColorMap:ct,specularIntensityMap:Ot,transmission:K,transmissionMap:U,thicknessMap:it,gradientMap:rt,opaque:S.transparent===!1&&S.blending===_i&&S.alphaToCoverage===!1,alphaMap:pt,alphaTest:tt,alphaHash:Y,combine:S.combine,mapUv:Kt&&_(S.map.channel),aoMapUv:ve&&_(S.aoMap.channel),lightMapUv:Nt&&_(S.lightMap.channel),bumpMapUv:Dt&&_(S.bumpMap.channel),normalMapUv:xt&&_(S.normalMap.channel),displacementMapUv:xe&&_(S.displacementMap.channel),emissiveMapUv:yt&&_(S.emissiveMap.channel),metalnessMapUv:Ht&&_(S.metalnessMap.channel),roughnessMapUv:Ue&&_(S.roughnessMap.channel),anisotropyMapUv:W&&_(S.anisotropyMap.channel),clearcoatMapUv:wt&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:st&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Mt&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:bt&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:nt&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:ut&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:Pt&&_(S.sheenRoughnessMap.channel),specularMapUv:St&&_(S.specularMap.channel),specularColorMapUv:ct&&_(S.specularColorMap.channel),specularIntensityMapUv:Ot&&_(S.specularIntensityMap.channel),transmissionMapUv:U&&_(S.transmissionMap.channel),thicknessMapUv:it&&_(S.thicknessMap.channel),alphaMapUv:pt&&_(S.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(xt||Te),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!V.attributes.uv&&(Kt||pt),fog:!!H,useFog:S.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:gt,skinning:k.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:Tt,morphTextureStride:Xt,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ut,decodeVideoTexture:Kt&&S.map.isVideoTexture===!0&&Qt.getTransfer(S.map.colorSpace)===oe,decodeVideoTextureEmissive:yt&&S.emissiveMap.isVideoTexture===!0&&Qt.getTransfer(S.emissiveMap.colorSpace)===oe,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===on,flipSided:S.side===qe,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:vt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(vt&&S.extensions.multiDraw===!0||Et)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return de.vertexUv1s=c.has(1),de.vertexUv2s=c.has(2),de.vertexUv3s=c.has(3),c.clear(),de}function p(S){const v=[];if(S.shaderID?v.push(S.shaderID):(v.push(S.customVertexShaderID),v.push(S.customFragmentShaderID)),S.defines!==void 0)for(const P in S.defines)v.push(P),v.push(S.defines[P]);return S.isRawShaderMaterial===!1&&(M(v,S),y(v,S),v.push(i.outputColorSpace)),v.push(S.customProgramCacheKey),v.join()}function M(S,v){S.push(v.precision),S.push(v.outputColorSpace),S.push(v.envMapMode),S.push(v.envMapCubeUVHeight),S.push(v.mapUv),S.push(v.alphaMapUv),S.push(v.lightMapUv),S.push(v.aoMapUv),S.push(v.bumpMapUv),S.push(v.normalMapUv),S.push(v.displacementMapUv),S.push(v.emissiveMapUv),S.push(v.metalnessMapUv),S.push(v.roughnessMapUv),S.push(v.anisotropyMapUv),S.push(v.clearcoatMapUv),S.push(v.clearcoatNormalMapUv),S.push(v.clearcoatRoughnessMapUv),S.push(v.iridescenceMapUv),S.push(v.iridescenceThicknessMapUv),S.push(v.sheenColorMapUv),S.push(v.sheenRoughnessMapUv),S.push(v.specularMapUv),S.push(v.specularColorMapUv),S.push(v.specularIntensityMapUv),S.push(v.transmissionMapUv),S.push(v.thicknessMapUv),S.push(v.combine),S.push(v.fogExp2),S.push(v.sizeAttenuation),S.push(v.morphTargetsCount),S.push(v.morphAttributeCount),S.push(v.numDirLights),S.push(v.numPointLights),S.push(v.numSpotLights),S.push(v.numSpotLightMaps),S.push(v.numHemiLights),S.push(v.numRectAreaLights),S.push(v.numDirLightShadows),S.push(v.numPointLightShadows),S.push(v.numSpotLightShadows),S.push(v.numSpotLightShadowsWithMaps),S.push(v.numLightProbes),S.push(v.shadowMapType),S.push(v.toneMapping),S.push(v.numClippingPlanes),S.push(v.numClipIntersection),S.push(v.depthPacking)}function y(S,v){o.disableAll(),v.supportsVertexTextures&&o.enable(0),v.instancing&&o.enable(1),v.instancingColor&&o.enable(2),v.instancingMorph&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),v.dispersion&&o.enable(20),v.batchingColor&&o.enable(21),v.gradientMap&&o.enable(22),S.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),S.push(o.mask)}function x(S){const v=g[S.type];let P;if(v){const I=Mn[v];P=pu.clone(I.uniforms)}else P=S.uniforms;return P}function A(S,v){let P;for(let I=0,k=h.length;I<k;I++){const H=h[I];if(H.cacheKey===v){P=H,++P.usedTimes;break}}return P===void 0&&(P=new rm(i,v,S,r),h.push(P)),P}function E(S){if(--S.usedTimes===0){const v=h.indexOf(S);h[v]=h[h.length-1],h.pop(),S.destroy()}}function T(S){l.remove(S)}function C(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:A,releaseProgram:E,releaseShaderCache:T,programs:h,dispose:C}}function hm(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function um(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function tc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function ec(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,d,f,g,_,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),t++,p}function o(u,d,f,g,_,m){const p=a(u,d,f,g,_,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(u,d,f,g,_,m){const p=a(u,d,f,g,_,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||um),n.length>1&&n.sort(d||tc),s.length>1&&s.sort(d||tc)}function h(){for(let u=t,d=i.length;u<d;u++){const f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function dm(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new ec,i.set(n,[a])):s>=r.length?(a=new ec,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function fm(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new J};break;case"SpotLight":e={position:new D,direction:new D,color:new J,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new J,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new J,groundColor:new J};break;case"RectAreaLight":e={color:new J,position:new D,halfWidth:new D,halfHeight:new D};break}return i[t.id]=e,e}}}function pm(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let mm=0;function gm(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function _m(i){const t=new fm,e=pm(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);const s=new D,r=new re,a=new re;function o(c){let h=0,u=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,M=0,y=0,x=0,A=0,E=0,T=0;c.sort(gm);for(let S=0,v=c.length;S<v;S++){const P=c[S],I=P.color,k=P.intensity,H=P.distance,V=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=I.r*k,u+=I.g*k,d+=I.b*k;else if(P.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(P.sh.coefficients[X],k);T++}else if(P.isDirectionalLight){const X=t.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const j=P.shadow,G=e.get(P);G.shadowIntensity=j.intensity,G.shadowBias=j.bias,G.shadowNormalBias=j.normalBias,G.shadowRadius=j.radius,G.shadowMapSize=j.mapSize,n.directionalShadow[f]=G,n.directionalShadowMap[f]=V,n.directionalShadowMatrix[f]=P.shadow.matrix,M++}n.directional[f]=X,f++}else if(P.isSpotLight){const X=t.get(P);X.position.setFromMatrixPosition(P.matrixWorld),X.color.copy(I).multiplyScalar(k),X.distance=H,X.coneCos=Math.cos(P.angle),X.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),X.decay=P.decay,n.spot[_]=X;const j=P.shadow;if(P.map&&(n.spotLightMap[A]=P.map,A++,j.updateMatrices(P),P.castShadow&&E++),n.spotLightMatrix[_]=j.matrix,P.castShadow){const G=e.get(P);G.shadowIntensity=j.intensity,G.shadowBias=j.bias,G.shadowNormalBias=j.normalBias,G.shadowRadius=j.radius,G.shadowMapSize=j.mapSize,n.spotShadow[_]=G,n.spotShadowMap[_]=V,x++}_++}else if(P.isRectAreaLight){const X=t.get(P);X.color.copy(I).multiplyScalar(k),X.halfWidth.set(P.width*.5,0,0),X.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=X,m++}else if(P.isPointLight){const X=t.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),X.distance=P.distance,X.decay=P.decay,P.castShadow){const j=P.shadow,G=e.get(P);G.shadowIntensity=j.intensity,G.shadowBias=j.bias,G.shadowNormalBias=j.normalBias,G.shadowRadius=j.radius,G.shadowMapSize=j.mapSize,G.shadowCameraNear=j.camera.near,G.shadowCameraFar=j.camera.far,n.pointShadow[g]=G,n.pointShadowMap[g]=V,n.pointShadowMatrix[g]=P.shadow.matrix,y++}n.point[g]=X,g++}else if(P.isHemisphereLight){const X=t.get(P);X.skyColor.copy(P.color).multiplyScalar(k),X.groundColor.copy(P.groundColor).multiplyScalar(k),n.hemi[p]=X,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ot.LTC_FLOAT_1,n.rectAreaLTC2=ot.LTC_FLOAT_2):(n.rectAreaLTC1=ot.LTC_HALF_1,n.rectAreaLTC2=ot.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const C=n.hash;(C.directionalLength!==f||C.pointLength!==g||C.spotLength!==_||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==M||C.numPointShadows!==y||C.numSpotShadows!==x||C.numSpotMaps!==A||C.numLightProbes!==T)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=x+A-E,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=T,C.directionalLength=f,C.pointLength=g,C.spotLength=_,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=M,C.numPointShadows=y,C.numSpotShadows=x,C.numSpotMaps=A,C.numLightProbes=T,n.version=mm++)}function l(c,h){let u=0,d=0,f=0,g=0,_=0;const m=h.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){const y=c[p];if(y.isDirectionalLight){const x=n.directional[u];x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),u++}else if(y.isSpotLight){const x=n.spot[f];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),f++}else if(y.isRectAreaLight){const x=n.rectArea[g];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),g++}else if(y.isPointLight){const x=n.point[d];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){const x=n.hemi[_];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(m),_++}}}return{setup:o,setupView:l,state:n}}function nc(i){const t=new _m(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function vm(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new nc(i),t.set(s,[o])):r>=a.length?(o=new nc(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const xm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ym=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Mm(i,t,e){let n=new Fo;const s=new mt,r=new mt,a=new ce,o=new Gu({depthPacking:Oh}),l=new Vu,c={},h=e.maxTextureSize,u={[ti]:qe,[qe]:ti,[on]:on},d=new _n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new mt},radius:{value:4}},vertexShader:xm,fragmentShader:ym}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new Ae;g.setAttribute("position",new Pe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new fe(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=gc;let p=this.type;this.render=function(E,T,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;const S=i.getRenderTarget(),v=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),I=i.state;I.setBlending(Zn),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const k=p!==Fn&&this.type===Fn,H=p===Fn&&this.type!==Fn;for(let V=0,X=E.length;V<X;V++){const j=E[V],G=j.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);const lt=G.getFrameExtents();if(s.multiply(lt),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/lt.x),s.x=r.x*lt.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/lt.y),s.y=r.y*lt.y,G.mapSize.y=r.y)),G.map===null||k===!0||H===!0){const Tt=this.type!==Fn?{minFilter:en,magFilter:en}:{};G.map!==null&&G.map.dispose(),G.map=new Mi(s.x,s.y,Tt),G.map.texture.name=j.name+".shadowMap",G.camera.updateProjectionMatrix()}i.setRenderTarget(G.map),i.clear();const dt=G.getViewportCount();for(let Tt=0;Tt<dt;Tt++){const Xt=G.getViewport(Tt);a.set(r.x*Xt.x,r.y*Xt.y,r.x*Xt.z,r.y*Xt.w),I.viewport(a),G.updateMatrices(j,Tt),n=G.getFrustum(),x(T,C,G.camera,j,this.type)}G.isPointLightShadow!==!0&&this.type===Fn&&M(G,C),G.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(S,v,P)};function M(E,T){const C=t.update(_);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Mi(s.x,s.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(T,null,C,d,_,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(T,null,C,f,_,null)}function y(E,T,C,S){let v=null;const P=C.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(P!==void 0)v=P;else if(v=C.isPointLight===!0?l:o,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){const I=v.uuid,k=T.uuid;let H=c[I];H===void 0&&(H={},c[I]=H);let V=H[k];V===void 0&&(V=v.clone(),H[k]=V,T.addEventListener("dispose",A)),v=V}if(v.visible=T.visible,v.wireframe=T.wireframe,S===Fn?v.side=T.shadowSide!==null?T.shadowSide:T.side:v.side=T.shadowSide!==null?T.shadowSide:u[T.side],v.alphaMap=T.alphaMap,v.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,v.map=T.map,v.clipShadows=T.clipShadows,v.clippingPlanes=T.clippingPlanes,v.clipIntersection=T.clipIntersection,v.displacementMap=T.displacementMap,v.displacementScale=T.displacementScale,v.displacementBias=T.displacementBias,v.wireframeLinewidth=T.wireframeLinewidth,v.linewidth=T.linewidth,C.isPointLight===!0&&v.isMeshDistanceMaterial===!0){const I=i.properties.get(v);I.light=C}return v}function x(E,T,C,S,v){if(E.visible===!1)return;if(E.layers.test(T.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&v===Fn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,E.matrixWorld);const k=t.update(E),H=E.material;if(Array.isArray(H)){const V=k.groups;for(let X=0,j=V.length;X<j;X++){const G=V[X],lt=H[G.materialIndex];if(lt&&lt.visible){const dt=y(E,lt,S,v);E.onBeforeShadow(i,E,T,C,k,dt,G),i.renderBufferDirect(C,null,k,dt,E,G),E.onAfterShadow(i,E,T,C,k,dt,G)}}}else if(H.visible){const V=y(E,H,S,v);E.onBeforeShadow(i,E,T,C,k,V,null),i.renderBufferDirect(C,null,k,V,E,null),E.onAfterShadow(i,E,T,C,k,V,null)}}const I=E.children;for(let k=0,H=I.length;k<H;k++)x(I[k],T,C,S,v)}function A(E){E.target.removeEventListener("dispose",A);for(const C in c){const S=c[C],v=E.target.uuid;v in S&&(S[v].dispose(),delete S[v])}}}const bm={[Pa]:Da,[La]:Na,[Ia]:Fa,[Ki]:Ua,[Da]:Pa,[Na]:La,[Fa]:Ia,[Ua]:Ki};function Sm(i,t){function e(){let U=!1;const it=new ce;let rt=null;const pt=new ce(0,0,0,0);return{setMask:function(tt){rt!==tt&&!U&&(i.colorMask(tt,tt,tt,tt),rt=tt)},setLocked:function(tt){U=tt},setClear:function(tt,Y,vt,Ut,de){de===!0&&(tt*=Ut,Y*=Ut,vt*=Ut),it.set(tt,Y,vt,Ut),pt.equals(it)===!1&&(i.clearColor(tt,Y,vt,Ut),pt.copy(it))},reset:function(){U=!1,rt=null,pt.set(-1,0,0,0)}}}function n(){let U=!1,it=!1,rt=null,pt=null,tt=null;return{setReversed:function(Y){if(it!==Y){const vt=t.get("EXT_clip_control");Y?vt.clipControlEXT(vt.LOWER_LEFT_EXT,vt.ZERO_TO_ONE_EXT):vt.clipControlEXT(vt.LOWER_LEFT_EXT,vt.NEGATIVE_ONE_TO_ONE_EXT),it=Y;const Ut=tt;tt=null,this.setClear(Ut)}},getReversed:function(){return it},setTest:function(Y){Y?Q(i.DEPTH_TEST):gt(i.DEPTH_TEST)},setMask:function(Y){rt!==Y&&!U&&(i.depthMask(Y),rt=Y)},setFunc:function(Y){if(it&&(Y=bm[Y]),pt!==Y){switch(Y){case Pa:i.depthFunc(i.NEVER);break;case Da:i.depthFunc(i.ALWAYS);break;case La:i.depthFunc(i.LESS);break;case Ki:i.depthFunc(i.LEQUAL);break;case Ia:i.depthFunc(i.EQUAL);break;case Ua:i.depthFunc(i.GEQUAL);break;case Na:i.depthFunc(i.GREATER);break;case Fa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}pt=Y}},setLocked:function(Y){U=Y},setClear:function(Y){tt!==Y&&(it&&(Y=1-Y),i.clearDepth(Y),tt=Y)},reset:function(){U=!1,rt=null,pt=null,tt=null,it=!1}}}function s(){let U=!1,it=null,rt=null,pt=null,tt=null,Y=null,vt=null,Ut=null,de=null;return{setTest:function(ee){U||(ee?Q(i.STENCIL_TEST):gt(i.STENCIL_TEST))},setMask:function(ee){it!==ee&&!U&&(i.stencilMask(ee),it=ee)},setFunc:function(ee,Cn,xn){(rt!==ee||pt!==Cn||tt!==xn)&&(i.stencilFunc(ee,Cn,xn),rt=ee,pt=Cn,tt=xn)},setOp:function(ee,Cn,xn){(Y!==ee||vt!==Cn||Ut!==xn)&&(i.stencilOp(ee,Cn,xn),Y=ee,vt=Cn,Ut=xn)},setLocked:function(ee){U=ee},setClear:function(ee){de!==ee&&(i.clearStencil(ee),de=ee)},reset:function(){U=!1,it=null,rt=null,pt=null,tt=null,Y=null,vt=null,Ut=null,de=null}}}const r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,M=null,y=null,x=null,A=null,E=null,T=new J(0,0,0),C=0,S=!1,v=null,P=null,I=null,k=null,H=null;const V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,j=0;const G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(G)[1]),X=j>=1):G.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),X=j>=2);let lt=null,dt={};const Tt=i.getParameter(i.SCISSOR_BOX),Xt=i.getParameter(i.VIEWPORT),ue=new ce().fromArray(Tt),_e=new ce().fromArray(Xt);function te(U,it,rt,pt){const tt=new Uint8Array(4),Y=i.createTexture();i.bindTexture(U,Y),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let vt=0;vt<rt;vt++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(it,0,i.RGBA,1,1,pt,0,i.RGBA,i.UNSIGNED_BYTE,tt):i.texImage2D(it+vt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,tt);return Y}const $={};$[i.TEXTURE_2D]=te(i.TEXTURE_2D,i.TEXTURE_2D,1),$[i.TEXTURE_CUBE_MAP]=te(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[i.TEXTURE_2D_ARRAY]=te(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),$[i.TEXTURE_3D]=te(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Q(i.DEPTH_TEST),a.setFunc(Ki),Dt(!1),xt(jo),Q(i.CULL_FACE),ve(Zn);function Q(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function gt(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function It(U,it){return u[U]!==it?(i.bindFramebuffer(U,it),u[U]=it,U===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=it),U===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=it),!0):!1}function Et(U,it){let rt=f,pt=!1;if(U){rt=d.get(it),rt===void 0&&(rt=[],d.set(it,rt));const tt=U.textures;if(rt.length!==tt.length||rt[0]!==i.COLOR_ATTACHMENT0){for(let Y=0,vt=tt.length;Y<vt;Y++)rt[Y]=i.COLOR_ATTACHMENT0+Y;rt.length=tt.length,pt=!0}}else rt[0]!==i.BACK&&(rt[0]=i.BACK,pt=!0);pt&&i.drawBuffers(rt)}function Kt(U){return g!==U?(i.useProgram(U),g=U,!0):!1}const ke={[fi]:i.FUNC_ADD,[uh]:i.FUNC_SUBTRACT,[dh]:i.FUNC_REVERSE_SUBTRACT};ke[fh]=i.MIN,ke[ph]=i.MAX;const L={[mh]:i.ZERO,[gh]:i.ONE,[_h]:i.SRC_COLOR,[Ca]:i.SRC_ALPHA,[Sh]:i.SRC_ALPHA_SATURATE,[Mh]:i.DST_COLOR,[xh]:i.DST_ALPHA,[vh]:i.ONE_MINUS_SRC_COLOR,[Ra]:i.ONE_MINUS_SRC_ALPHA,[bh]:i.ONE_MINUS_DST_COLOR,[yh]:i.ONE_MINUS_DST_ALPHA,[wh]:i.CONSTANT_COLOR,[Eh]:i.ONE_MINUS_CONSTANT_COLOR,[Th]:i.CONSTANT_ALPHA,[Ah]:i.ONE_MINUS_CONSTANT_ALPHA};function ve(U,it,rt,pt,tt,Y,vt,Ut,de,ee){if(U===Zn){_===!0&&(gt(i.BLEND),_=!1);return}if(_===!1&&(Q(i.BLEND),_=!0),U!==hh){if(U!==m||ee!==S){if((p!==fi||x!==fi)&&(i.blendEquation(i.FUNC_ADD),p=fi,x=fi),ee)switch(U){case _i:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case tn:i.blendFunc(i.ONE,i.ONE);break;case Ko:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Jo:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case _i:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case tn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ko:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Jo:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}M=null,y=null,A=null,E=null,T.set(0,0,0),C=0,m=U,S=ee}return}tt=tt||it,Y=Y||rt,vt=vt||pt,(it!==p||tt!==x)&&(i.blendEquationSeparate(ke[it],ke[tt]),p=it,x=tt),(rt!==M||pt!==y||Y!==A||vt!==E)&&(i.blendFuncSeparate(L[rt],L[pt],L[Y],L[vt]),M=rt,y=pt,A=Y,E=vt),(Ut.equals(T)===!1||de!==C)&&(i.blendColor(Ut.r,Ut.g,Ut.b,de),T.copy(Ut),C=de),m=U,S=!1}function Nt(U,it){U.side===on?gt(i.CULL_FACE):Q(i.CULL_FACE);let rt=U.side===qe;it&&(rt=!rt),Dt(rt),U.blending===_i&&U.transparent===!1?ve(Zn):ve(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);const pt=U.stencilWrite;o.setTest(pt),pt&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),yt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?Q(i.SAMPLE_ALPHA_TO_COVERAGE):gt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Dt(U){v!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),v=U)}function xt(U){U!==lh?(Q(i.CULL_FACE),U!==P&&(U===jo?i.cullFace(i.BACK):U===ch?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):gt(i.CULL_FACE),P=U}function xe(U){U!==I&&(X&&i.lineWidth(U),I=U)}function yt(U,it,rt){U?(Q(i.POLYGON_OFFSET_FILL),(k!==it||H!==rt)&&(i.polygonOffset(it,rt),k=it,H=rt)):gt(i.POLYGON_OFFSET_FILL)}function Ht(U){U?Q(i.SCISSOR_TEST):gt(i.SCISSOR_TEST)}function Ue(U){U===void 0&&(U=i.TEXTURE0+V-1),lt!==U&&(i.activeTexture(U),lt=U)}function Te(U,it,rt){rt===void 0&&(lt===null?rt=i.TEXTURE0+V-1:rt=lt);let pt=dt[rt];pt===void 0&&(pt={type:void 0,texture:void 0},dt[rt]=pt),(pt.type!==U||pt.texture!==it)&&(lt!==rt&&(i.activeTexture(rt),lt=rt),i.bindTexture(U,it||$[U]),pt.type=U,pt.texture=it)}function R(){const U=dt[lt];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function b(){try{i.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function O(){try{i.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function q(){try{i.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function K(){try{i.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function W(){try{i.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function wt(){try{i.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function st(){try{i.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Mt(){try{i.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function bt(){try{i.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function nt(){try{i.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ut(U){ue.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),ue.copy(U))}function Pt(U){_e.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),_e.copy(U))}function St(U,it){let rt=c.get(it);rt===void 0&&(rt=new WeakMap,c.set(it,rt));let pt=rt.get(U);pt===void 0&&(pt=i.getUniformBlockIndex(it,U.name),rt.set(U,pt))}function ct(U,it){const pt=c.get(it).get(U);l.get(it)!==pt&&(i.uniformBlockBinding(it,pt,U.__bindingPointIndex),l.set(it,pt))}function Ot(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},lt=null,dt={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,M=null,y=null,x=null,A=null,E=null,T=new J(0,0,0),C=0,S=!1,v=null,P=null,I=null,k=null,H=null,ue.set(0,0,i.canvas.width,i.canvas.height),_e.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Q,disable:gt,bindFramebuffer:It,drawBuffers:Et,useProgram:Kt,setBlending:ve,setMaterial:Nt,setFlipSided:Dt,setCullFace:xt,setLineWidth:xe,setPolygonOffset:yt,setScissorTest:Ht,activeTexture:Ue,bindTexture:Te,unbindTexture:R,compressedTexImage2D:b,compressedTexImage3D:O,texImage2D:bt,texImage3D:nt,updateUBOMapping:St,uniformBlockBinding:ct,texStorage2D:st,texStorage3D:Mt,texSubImage2D:q,texSubImage3D:K,compressedTexSubImage2D:W,compressedTexSubImage3D:wt,scissor:ut,viewport:Pt,reset:Ot}}function wm(i,t,e,n,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new mt,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,b){return f?new OffscreenCanvas(R,b):Tr("canvas")}function _(R,b,O){let q=1;const K=Te(R);if((K.width>O||K.height>O)&&(q=O/Math.max(K.width,K.height)),q<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const W=Math.floor(q*K.width),wt=Math.floor(q*K.height);u===void 0&&(u=g(W,wt));const st=b?g(W,wt):u;return st.width=W,st.height=wt,st.getContext("2d").drawImage(R,0,0,W,wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+W+"x"+wt+")."),st}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),R;return R}function m(R){return R.generateMipmaps}function p(R){i.generateMipmap(R)}function M(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(R,b,O,q,K=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let W=b;if(b===i.RED&&(O===i.FLOAT&&(W=i.R32F),O===i.HALF_FLOAT&&(W=i.R16F),O===i.UNSIGNED_BYTE&&(W=i.R8)),b===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(W=i.R8UI),O===i.UNSIGNED_SHORT&&(W=i.R16UI),O===i.UNSIGNED_INT&&(W=i.R32UI),O===i.BYTE&&(W=i.R8I),O===i.SHORT&&(W=i.R16I),O===i.INT&&(W=i.R32I)),b===i.RG&&(O===i.FLOAT&&(W=i.RG32F),O===i.HALF_FLOAT&&(W=i.RG16F),O===i.UNSIGNED_BYTE&&(W=i.RG8)),b===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(W=i.RG8UI),O===i.UNSIGNED_SHORT&&(W=i.RG16UI),O===i.UNSIGNED_INT&&(W=i.RG32UI),O===i.BYTE&&(W=i.RG8I),O===i.SHORT&&(W=i.RG16I),O===i.INT&&(W=i.RG32I)),b===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(W=i.RGB8UI),O===i.UNSIGNED_SHORT&&(W=i.RGB16UI),O===i.UNSIGNED_INT&&(W=i.RGB32UI),O===i.BYTE&&(W=i.RGB8I),O===i.SHORT&&(W=i.RGB16I),O===i.INT&&(W=i.RGB32I)),b===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(W=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(W=i.RGBA16UI),O===i.UNSIGNED_INT&&(W=i.RGBA32UI),O===i.BYTE&&(W=i.RGBA8I),O===i.SHORT&&(W=i.RGBA16I),O===i.INT&&(W=i.RGBA32I)),b===i.RGB&&(O===i.UNSIGNED_INT_5_9_9_9_REV&&(W=i.RGB9_E5),O===i.UNSIGNED_INT_10F_11F_11F_REV&&(W=i.R11F_G11F_B10F)),b===i.RGBA){const wt=K?wr:Qt.getTransfer(q);O===i.FLOAT&&(W=i.RGBA32F),O===i.HALF_FLOAT&&(W=i.RGBA16F),O===i.UNSIGNED_BYTE&&(W=wt===oe?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT_4_4_4_4&&(W=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(W=i.RGB5_A1)}return(W===i.R16F||W===i.R32F||W===i.RG16F||W===i.RG32F||W===i.RGBA16F||W===i.RGBA32F)&&t.get("EXT_color_buffer_float"),W}function x(R,b){let O;return R?b===null||b===yi||b===Ss?O=i.DEPTH24_STENCIL8:b===wn?O=i.DEPTH32F_STENCIL8:b===bs&&(O=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===yi||b===Ss?O=i.DEPTH_COMPONENT24:b===wn?O=i.DEPTH_COMPONENT32F:b===bs&&(O=i.DEPTH_COMPONENT16),O}function A(R,b){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==en&&R.minFilter!==Sn?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function E(R){const b=R.target;b.removeEventListener("dispose",E),C(b),b.isVideoTexture&&h.delete(b)}function T(R){const b=R.target;b.removeEventListener("dispose",T),v(b)}function C(R){const b=n.get(R);if(b.__webglInit===void 0)return;const O=R.source,q=d.get(O);if(q){const K=q[b.__cacheKey];K.usedTimes--,K.usedTimes===0&&S(R),Object.keys(q).length===0&&d.delete(O)}n.remove(R)}function S(R){const b=n.get(R);i.deleteTexture(b.__webglTexture);const O=R.source,q=d.get(O);delete q[b.__cacheKey],a.memory.textures--}function v(R){const b=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(b.__webglFramebuffer[q]))for(let K=0;K<b.__webglFramebuffer[q].length;K++)i.deleteFramebuffer(b.__webglFramebuffer[q][K]);else i.deleteFramebuffer(b.__webglFramebuffer[q]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[q])}else{if(Array.isArray(b.__webglFramebuffer))for(let q=0;q<b.__webglFramebuffer.length;q++)i.deleteFramebuffer(b.__webglFramebuffer[q]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let q=0;q<b.__webglColorRenderbuffer.length;q++)b.__webglColorRenderbuffer[q]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[q]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const O=R.textures;for(let q=0,K=O.length;q<K;q++){const W=n.get(O[q]);W.__webglTexture&&(i.deleteTexture(W.__webglTexture),a.memory.textures--),n.remove(O[q])}n.remove(R)}let P=0;function I(){P=0}function k(){const R=P;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),P+=1,R}function H(R){const b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function V(R,b){const O=n.get(R);if(R.isVideoTexture&&Ht(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&O.__version!==R.version){const q=R.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(O,R,b);return}}else R.isExternalTexture&&(O.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+b)}function X(R,b){const O=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&O.__version!==R.version){$(O,R,b);return}e.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+b)}function j(R,b){const O=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&O.__version!==R.version){$(O,R,b);return}e.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+b)}function G(R,b){const O=n.get(R);if(R.version>0&&O.__version!==R.version){Q(O,R,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+b)}const lt={[Sr]:i.REPEAT,[mi]:i.CLAMP_TO_EDGE,[za]:i.MIRRORED_REPEAT},dt={[en]:i.NEAREST,[Fh]:i.NEAREST_MIPMAP_NEAREST,[Fs]:i.NEAREST_MIPMAP_LINEAR,[Sn]:i.LINEAR,[Fr]:i.LINEAR_MIPMAP_NEAREST,[gi]:i.LINEAR_MIPMAP_LINEAR},Tt={[Bh]:i.NEVER,[qh]:i.ALWAYS,[Hh]:i.LESS,[Rc]:i.LEQUAL,[Gh]:i.EQUAL,[Xh]:i.GEQUAL,[Vh]:i.GREATER,[Wh]:i.NOTEQUAL};function Xt(R,b){if(b.type===wn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Sn||b.magFilter===Fr||b.magFilter===Fs||b.magFilter===gi||b.minFilter===Sn||b.minFilter===Fr||b.minFilter===Fs||b.minFilter===gi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,lt[b.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,lt[b.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,lt[b.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,dt[b.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,dt[b.minFilter]),b.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Tt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===en||b.minFilter!==Fs&&b.minFilter!==gi||b.type===wn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const O=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function ue(R,b){let O=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",E));const q=b.source;let K=d.get(q);K===void 0&&(K={},d.set(q,K));const W=H(b);if(W!==R.__cacheKey){K[W]===void 0&&(K[W]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,O=!0),K[W].usedTimes++;const wt=K[R.__cacheKey];wt!==void 0&&(K[R.__cacheKey].usedTimes--,wt.usedTimes===0&&S(b)),R.__cacheKey=W,R.__webglTexture=K[W].texture}return O}function _e(R,b,O){return Math.floor(Math.floor(R/O)/b)}function te(R,b,O,q){const W=R.updateRanges;if(W.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,O,q,b.data);else{W.sort((nt,ut)=>nt.start-ut.start);let wt=0;for(let nt=1;nt<W.length;nt++){const ut=W[wt],Pt=W[nt],St=ut.start+ut.count,ct=_e(Pt.start,b.width,4),Ot=_e(ut.start,b.width,4);Pt.start<=St+1&&ct===Ot&&_e(Pt.start+Pt.count-1,b.width,4)===ct?ut.count=Math.max(ut.count,Pt.start+Pt.count-ut.start):(++wt,W[wt]=Pt)}W.length=wt+1;const st=i.getParameter(i.UNPACK_ROW_LENGTH),Mt=i.getParameter(i.UNPACK_SKIP_PIXELS),bt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let nt=0,ut=W.length;nt<ut;nt++){const Pt=W[nt],St=Math.floor(Pt.start/4),ct=Math.ceil(Pt.count/4),Ot=St%b.width,U=Math.floor(St/b.width),it=ct,rt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ot),i.pixelStorei(i.UNPACK_SKIP_ROWS,U),e.texSubImage2D(i.TEXTURE_2D,0,Ot,U,it,rt,O,q,b.data)}R.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,st),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Mt),i.pixelStorei(i.UNPACK_SKIP_ROWS,bt)}}function $(R,b,O){let q=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(q=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(q=i.TEXTURE_3D);const K=ue(R,b),W=b.source;e.bindTexture(q,R.__webglTexture,i.TEXTURE0+O);const wt=n.get(W);if(W.version!==wt.__version||K===!0){e.activeTexture(i.TEXTURE0+O);const st=Qt.getPrimaries(Qt.workingColorSpace),Mt=b.colorSpace===kn?null:Qt.getPrimaries(b.colorSpace),bt=b.colorSpace===kn||st===Mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);let nt=_(b.image,!1,s.maxTextureSize);nt=Ue(b,nt);const ut=r.convert(b.format,b.colorSpace),Pt=r.convert(b.type);let St=y(b.internalFormat,ut,Pt,b.colorSpace,b.isVideoTexture);Xt(q,b);let ct;const Ot=b.mipmaps,U=b.isVideoTexture!==!0,it=wt.__version===void 0||K===!0,rt=W.dataReady,pt=A(b,nt);if(b.isDepthTexture)St=x(b.format===Es,b.type),it&&(U?e.texStorage2D(i.TEXTURE_2D,1,St,nt.width,nt.height):e.texImage2D(i.TEXTURE_2D,0,St,nt.width,nt.height,0,ut,Pt,null));else if(b.isDataTexture)if(Ot.length>0){U&&it&&e.texStorage2D(i.TEXTURE_2D,pt,St,Ot[0].width,Ot[0].height);for(let tt=0,Y=Ot.length;tt<Y;tt++)ct=Ot[tt],U?rt&&e.texSubImage2D(i.TEXTURE_2D,tt,0,0,ct.width,ct.height,ut,Pt,ct.data):e.texImage2D(i.TEXTURE_2D,tt,St,ct.width,ct.height,0,ut,Pt,ct.data);b.generateMipmaps=!1}else U?(it&&e.texStorage2D(i.TEXTURE_2D,pt,St,nt.width,nt.height),rt&&te(b,nt,ut,Pt)):e.texImage2D(i.TEXTURE_2D,0,St,nt.width,nt.height,0,ut,Pt,nt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){U&&it&&e.texStorage3D(i.TEXTURE_2D_ARRAY,pt,St,Ot[0].width,Ot[0].height,nt.depth);for(let tt=0,Y=Ot.length;tt<Y;tt++)if(ct=Ot[tt],b.format!==pn)if(ut!==null)if(U){if(rt)if(b.layerUpdates.size>0){const vt=Ll(ct.width,ct.height,b.format,b.type);for(const Ut of b.layerUpdates){const de=ct.data.subarray(Ut*vt/ct.data.BYTES_PER_ELEMENT,(Ut+1)*vt/ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,Ut,ct.width,ct.height,1,ut,de)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,0,ct.width,ct.height,nt.depth,ut,ct.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,tt,St,ct.width,ct.height,nt.depth,0,ct.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?rt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,0,ct.width,ct.height,nt.depth,ut,Pt,ct.data):e.texImage3D(i.TEXTURE_2D_ARRAY,tt,St,ct.width,ct.height,nt.depth,0,ut,Pt,ct.data)}else{U&&it&&e.texStorage2D(i.TEXTURE_2D,pt,St,Ot[0].width,Ot[0].height);for(let tt=0,Y=Ot.length;tt<Y;tt++)ct=Ot[tt],b.format!==pn?ut!==null?U?rt&&e.compressedTexSubImage2D(i.TEXTURE_2D,tt,0,0,ct.width,ct.height,ut,ct.data):e.compressedTexImage2D(i.TEXTURE_2D,tt,St,ct.width,ct.height,0,ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?rt&&e.texSubImage2D(i.TEXTURE_2D,tt,0,0,ct.width,ct.height,ut,Pt,ct.data):e.texImage2D(i.TEXTURE_2D,tt,St,ct.width,ct.height,0,ut,Pt,ct.data)}else if(b.isDataArrayTexture)if(U){if(it&&e.texStorage3D(i.TEXTURE_2D_ARRAY,pt,St,nt.width,nt.height,nt.depth),rt)if(b.layerUpdates.size>0){const tt=Ll(nt.width,nt.height,b.format,b.type);for(const Y of b.layerUpdates){const vt=nt.data.subarray(Y*tt/nt.data.BYTES_PER_ELEMENT,(Y+1)*tt/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Y,nt.width,nt.height,1,ut,Pt,vt)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,ut,Pt,nt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,St,nt.width,nt.height,nt.depth,0,ut,Pt,nt.data);else if(b.isData3DTexture)U?(it&&e.texStorage3D(i.TEXTURE_3D,pt,St,nt.width,nt.height,nt.depth),rt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,ut,Pt,nt.data)):e.texImage3D(i.TEXTURE_3D,0,St,nt.width,nt.height,nt.depth,0,ut,Pt,nt.data);else if(b.isFramebufferTexture){if(it)if(U)e.texStorage2D(i.TEXTURE_2D,pt,St,nt.width,nt.height);else{let tt=nt.width,Y=nt.height;for(let vt=0;vt<pt;vt++)e.texImage2D(i.TEXTURE_2D,vt,St,tt,Y,0,ut,Pt,null),tt>>=1,Y>>=1}}else if(Ot.length>0){if(U&&it){const tt=Te(Ot[0]);e.texStorage2D(i.TEXTURE_2D,pt,St,tt.width,tt.height)}for(let tt=0,Y=Ot.length;tt<Y;tt++)ct=Ot[tt],U?rt&&e.texSubImage2D(i.TEXTURE_2D,tt,0,0,ut,Pt,ct):e.texImage2D(i.TEXTURE_2D,tt,St,ut,Pt,ct);b.generateMipmaps=!1}else if(U){if(it){const tt=Te(nt);e.texStorage2D(i.TEXTURE_2D,pt,St,tt.width,tt.height)}rt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ut,Pt,nt)}else e.texImage2D(i.TEXTURE_2D,0,St,ut,Pt,nt);m(b)&&p(q),wt.__version=W.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function Q(R,b,O){if(b.image.length!==6)return;const q=ue(R,b),K=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+O);const W=n.get(K);if(K.version!==W.__version||q===!0){e.activeTexture(i.TEXTURE0+O);const wt=Qt.getPrimaries(Qt.workingColorSpace),st=b.colorSpace===kn?null:Qt.getPrimaries(b.colorSpace),Mt=b.colorSpace===kn||wt===st?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);const bt=b.isCompressedTexture||b.image[0].isCompressedTexture,nt=b.image[0]&&b.image[0].isDataTexture,ut=[];for(let Y=0;Y<6;Y++)!bt&&!nt?ut[Y]=_(b.image[Y],!0,s.maxCubemapSize):ut[Y]=nt?b.image[Y].image:b.image[Y],ut[Y]=Ue(b,ut[Y]);const Pt=ut[0],St=r.convert(b.format,b.colorSpace),ct=r.convert(b.type),Ot=y(b.internalFormat,St,ct,b.colorSpace),U=b.isVideoTexture!==!0,it=W.__version===void 0||q===!0,rt=K.dataReady;let pt=A(b,Pt);Xt(i.TEXTURE_CUBE_MAP,b);let tt;if(bt){U&&it&&e.texStorage2D(i.TEXTURE_CUBE_MAP,pt,Ot,Pt.width,Pt.height);for(let Y=0;Y<6;Y++){tt=ut[Y].mipmaps;for(let vt=0;vt<tt.length;vt++){const Ut=tt[vt];b.format!==pn?St!==null?U?rt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,vt,0,0,Ut.width,Ut.height,St,Ut.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,vt,Ot,Ut.width,Ut.height,0,Ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,vt,0,0,Ut.width,Ut.height,St,ct,Ut.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,vt,Ot,Ut.width,Ut.height,0,St,ct,Ut.data)}}}else{if(tt=b.mipmaps,U&&it){tt.length>0&&pt++;const Y=Te(ut[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,pt,Ot,Y.width,Y.height)}for(let Y=0;Y<6;Y++)if(nt){U?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,ut[Y].width,ut[Y].height,St,ct,ut[Y].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,Ot,ut[Y].width,ut[Y].height,0,St,ct,ut[Y].data);for(let vt=0;vt<tt.length;vt++){const de=tt[vt].image[Y].image;U?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,vt+1,0,0,de.width,de.height,St,ct,de.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,vt+1,Ot,de.width,de.height,0,St,ct,de.data)}}else{U?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,St,ct,ut[Y]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,Ot,St,ct,ut[Y]);for(let vt=0;vt<tt.length;vt++){const Ut=tt[vt];U?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,vt+1,0,0,St,ct,Ut.image[Y]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,vt+1,Ot,St,ct,Ut.image[Y])}}}m(b)&&p(i.TEXTURE_CUBE_MAP),W.__version=K.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function gt(R,b,O,q,K,W){const wt=r.convert(O.format,O.colorSpace),st=r.convert(O.type),Mt=y(O.internalFormat,wt,st,O.colorSpace),bt=n.get(b),nt=n.get(O);if(nt.__renderTarget=b,!bt.__hasExternalTextures){const ut=Math.max(1,b.width>>W),Pt=Math.max(1,b.height>>W);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?e.texImage3D(K,W,Mt,ut,Pt,b.depth,0,wt,st,null):e.texImage2D(K,W,Mt,ut,Pt,0,wt,st,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),yt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,q,K,nt.__webglTexture,0,xe(b)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,q,K,nt.__webglTexture,W),e.bindFramebuffer(i.FRAMEBUFFER,null)}function It(R,b,O){if(i.bindRenderbuffer(i.RENDERBUFFER,R),b.depthBuffer){const q=b.depthTexture,K=q&&q.isDepthTexture?q.type:null,W=x(b.stencilBuffer,K),wt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=xe(b);yt(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,st,W,b.width,b.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,st,W,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,W,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,wt,i.RENDERBUFFER,R)}else{const q=b.textures;for(let K=0;K<q.length;K++){const W=q[K],wt=r.convert(W.format,W.colorSpace),st=r.convert(W.type),Mt=y(W.internalFormat,wt,st,W.colorSpace),bt=xe(b);O&&yt(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,bt,Mt,b.width,b.height):yt(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,bt,Mt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Mt,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Et(R,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const q=n.get(b.depthTexture);q.__renderTarget=b,(!q.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),V(b.depthTexture,0);const K=q.__webglTexture,W=xe(b);if(b.depthTexture.format===ws)yt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0,W):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0);else if(b.depthTexture.format===Es)yt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0,W):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function Kt(R){const b=n.get(R),O=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){const q=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),q){const K=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,q.removeEventListener("dispose",K)};q.addEventListener("dispose",K),b.__depthDisposeCallback=K}b.__boundDepthTexture=q}if(R.depthTexture&&!b.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");const q=R.texture.mipmaps;q&&q.length>0?Et(b.__webglFramebuffer[0],R):Et(b.__webglFramebuffer,R)}else if(O){b.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[q]),b.__webglDepthbuffer[q]===void 0)b.__webglDepthbuffer[q]=i.createRenderbuffer(),It(b.__webglDepthbuffer[q],R,!1);else{const K=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,W=b.__webglDepthbuffer[q];i.bindRenderbuffer(i.RENDERBUFFER,W),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,W)}}else{const q=R.texture.mipmaps;if(q&&q.length>0?e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),It(b.__webglDepthbuffer,R,!1);else{const K=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,W=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,W),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,W)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ke(R,b,O){const q=n.get(R);b!==void 0&&gt(q.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&Kt(R)}function L(R){const b=R.texture,O=n.get(R),q=n.get(b);R.addEventListener("dispose",T);const K=R.textures,W=R.isWebGLCubeRenderTarget===!0,wt=K.length>1;if(wt||(q.__webglTexture===void 0&&(q.__webglTexture=i.createTexture()),q.__version=b.version,a.memory.textures++),W){O.__webglFramebuffer=[];for(let st=0;st<6;st++)if(b.mipmaps&&b.mipmaps.length>0){O.__webglFramebuffer[st]=[];for(let Mt=0;Mt<b.mipmaps.length;Mt++)O.__webglFramebuffer[st][Mt]=i.createFramebuffer()}else O.__webglFramebuffer[st]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){O.__webglFramebuffer=[];for(let st=0;st<b.mipmaps.length;st++)O.__webglFramebuffer[st]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(wt)for(let st=0,Mt=K.length;st<Mt;st++){const bt=n.get(K[st]);bt.__webglTexture===void 0&&(bt.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&yt(R)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let st=0;st<K.length;st++){const Mt=K[st];O.__webglColorRenderbuffer[st]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[st]);const bt=r.convert(Mt.format,Mt.colorSpace),nt=r.convert(Mt.type),ut=y(Mt.internalFormat,bt,nt,Mt.colorSpace,R.isXRRenderTarget===!0),Pt=xe(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Pt,ut,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.RENDERBUFFER,O.__webglColorRenderbuffer[st])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),It(O.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(W){e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture),Xt(i.TEXTURE_CUBE_MAP,b);for(let st=0;st<6;st++)if(b.mipmaps&&b.mipmaps.length>0)for(let Mt=0;Mt<b.mipmaps.length;Mt++)gt(O.__webglFramebuffer[st][Mt],R,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Mt);else gt(O.__webglFramebuffer[st],R,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0);m(b)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(wt){for(let st=0,Mt=K.length;st<Mt;st++){const bt=K[st],nt=n.get(bt);let ut=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ut=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ut,nt.__webglTexture),Xt(ut,bt),gt(O.__webglFramebuffer,R,bt,i.COLOR_ATTACHMENT0+st,ut,0),m(bt)&&p(ut)}e.unbindTexture()}else{let st=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(st=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(st,q.__webglTexture),Xt(st,b),b.mipmaps&&b.mipmaps.length>0)for(let Mt=0;Mt<b.mipmaps.length;Mt++)gt(O.__webglFramebuffer[Mt],R,b,i.COLOR_ATTACHMENT0,st,Mt);else gt(O.__webglFramebuffer,R,b,i.COLOR_ATTACHMENT0,st,0);m(b)&&p(st),e.unbindTexture()}R.depthBuffer&&Kt(R)}function ve(R){const b=R.textures;for(let O=0,q=b.length;O<q;O++){const K=b[O];if(m(K)){const W=M(R),wt=n.get(K).__webglTexture;e.bindTexture(W,wt),p(W),e.unbindTexture()}}}const Nt=[],Dt=[];function xt(R){if(R.samples>0){if(yt(R)===!1){const b=R.textures,O=R.width,q=R.height;let K=i.COLOR_BUFFER_BIT;const W=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=n.get(R),st=b.length>1;if(st)for(let bt=0;bt<b.length;bt++)e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer);const Mt=R.texture.mipmaps;Mt&&Mt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let bt=0;bt<b.length;bt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),st){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,wt.__webglColorRenderbuffer[bt]);const nt=n.get(b[bt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,nt,0)}i.blitFramebuffer(0,0,O,q,0,0,O,q,K,i.NEAREST),l===!0&&(Nt.length=0,Dt.length=0,Nt.push(i.COLOR_ATTACHMENT0+bt),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Nt.push(W),Dt.push(W),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Dt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Nt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),st)for(let bt=0;bt<b.length;bt++){e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,wt.__webglColorRenderbuffer[bt]);const nt=n.get(b[bt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,nt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){const b=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function xe(R){return Math.min(s.maxSamples,R.samples)}function yt(R){const b=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ht(R){const b=a.render.frame;h.get(R)!==b&&(h.set(R,b),R.update())}function Ue(R,b){const O=R.colorSpace,q=R.format,K=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||O!==ts&&O!==kn&&(Qt.getTransfer(O)===oe?(q!==pn||K!==Tn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),b}function Te(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=I,this.setTexture2D=V,this.setTexture2DArray=X,this.setTexture3D=j,this.setTextureCube=G,this.rebindTextures=ke,this.setupRenderTarget=L,this.updateRenderTargetMipmap=ve,this.updateMultisampleRenderTarget=xt,this.setupDepthRenderbuffer=Kt,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=yt}function Em(i,t){function e(n,s=kn){let r;const a=Qt.getTransfer(s);if(n===Tn)return i.UNSIGNED_BYTE;if(n===To)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ao)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Sc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===wc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Mc)return i.BYTE;if(n===bc)return i.SHORT;if(n===bs)return i.UNSIGNED_SHORT;if(n===Eo)return i.INT;if(n===yi)return i.UNSIGNED_INT;if(n===wn)return i.FLOAT;if(n===Cs)return i.HALF_FLOAT;if(n===Ec)return i.ALPHA;if(n===Tc)return i.RGB;if(n===pn)return i.RGBA;if(n===ws)return i.DEPTH_COMPONENT;if(n===Es)return i.DEPTH_STENCIL;if(n===Co)return i.RED;if(n===Ro)return i.RED_INTEGER;if(n===Ac)return i.RG;if(n===Po)return i.RG_INTEGER;if(n===Do)return i.RGBA_INTEGER;if(n===_r||n===vr||n===xr||n===yr)if(a===oe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===_r)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===_r)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===vr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===xr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===yr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ba||n===Ha||n===Ga||n===Va)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ba)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ha)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ga)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Va)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Wa||n===Xa||n===qa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Wa||n===Xa)return a===oe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===qa)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===$a||n===Ya||n===Za||n===ja||n===Ka||n===Ja||n===Qa||n===to||n===eo||n===no||n===io||n===so||n===ro||n===ao)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===$a)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ya)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Za)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ja)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ka)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ja)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Qa)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===to)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===eo)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===no)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===io)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===so)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ro)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ao)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===oo||n===lo||n===co)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===oo)return a===oe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===lo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===co)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ho||n===uo||n===fo||n===po)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ho)return r.COMPRESSED_RED_RGTC1_EXT;if(n===uo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===fo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===po)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ss?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const Tm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Am=`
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

}`;class Cm{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Bc(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new _n({vertexShader:Tm,fragmentShader:Am,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new fe(new Ai(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Rm extends ns{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null;const _=typeof XRWebGLBinding<"u",m=new Cm,p={},M=e.getContextAttributes();let y=null,x=null;const A=[],E=[],T=new mt;let C=null;const S=new Qe;S.viewport=new ce;const v=new Qe;v.viewport=new ce;const P=[S,v],I=new $u;let k=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let Q=A[$];return Q===void 0&&(Q=new ra,A[$]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function($){let Q=A[$];return Q===void 0&&(Q=new ra,A[$]=Q),Q.getGripSpace()},this.getHand=function($){let Q=A[$];return Q===void 0&&(Q=new ra,A[$]=Q),Q.getHandSpace()};function V($){const Q=E.indexOf($.inputSource);if(Q===-1)return;const gt=A[Q];gt!==void 0&&(gt.update($.inputSource,$.frame,c||a),gt.dispatchEvent({type:$.type,data:$.inputSource}))}function X(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",j);for(let $=0;$<A.length;$++){const Q=E[$];Q!==null&&(E[$]=null,A[$].disconnect(Q))}k=null,H=null,m.reset();for(const $ in p)delete p[$];t.setRenderTarget(y),f=null,d=null,u=null,s=null,x=null,te.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",X),s.addEventListener("inputsourceschange",j),M.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(T),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let gt=null,It=null,Et=null;M.depth&&(Et=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,gt=M.stencil?Es:ws,It=M.stencil?Ss:yi);const Kt={colorFormat:e.RGBA8,depthFormat:Et,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Kt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),x=new Mi(d.textureWidth,d.textureHeight,{format:pn,type:Tn,depthTexture:new zc(d.textureWidth,d.textureHeight,It,void 0,void 0,void 0,void 0,void 0,void 0,gt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const gt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,gt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new Mi(f.framebufferWidth,f.framebufferHeight,{format:pn,type:Tn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),te.setContext(s),te.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function j($){for(let Q=0;Q<$.removed.length;Q++){const gt=$.removed[Q],It=E.indexOf(gt);It>=0&&(E[It]=null,A[It].disconnect(gt))}for(let Q=0;Q<$.added.length;Q++){const gt=$.added[Q];let It=E.indexOf(gt);if(It===-1){for(let Kt=0;Kt<A.length;Kt++)if(Kt>=E.length){E.push(gt),It=Kt;break}else if(E[Kt]===null){E[Kt]=gt,It=Kt;break}if(It===-1)break}const Et=A[It];Et&&Et.connect(gt)}}const G=new D,lt=new D;function dt($,Q,gt){G.setFromMatrixPosition(Q.matrixWorld),lt.setFromMatrixPosition(gt.matrixWorld);const It=G.distanceTo(lt),Et=Q.projectionMatrix.elements,Kt=gt.projectionMatrix.elements,ke=Et[14]/(Et[10]-1),L=Et[14]/(Et[10]+1),ve=(Et[9]+1)/Et[5],Nt=(Et[9]-1)/Et[5],Dt=(Et[8]-1)/Et[0],xt=(Kt[8]+1)/Kt[0],xe=ke*Dt,yt=ke*xt,Ht=It/(-Dt+xt),Ue=Ht*-Dt;if(Q.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Ue),$.translateZ(Ht),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Et[10]===-1)$.projectionMatrix.copy(Q.projectionMatrix),$.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{const Te=ke+Ht,R=L+Ht,b=xe-Ue,O=yt+(It-Ue),q=ve*L/R*Te,K=Nt*L/R*Te;$.projectionMatrix.makePerspective(b,O,q,K,Te,R),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function Tt($,Q){Q===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(Q.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let Q=$.near,gt=$.far;m.texture!==null&&(m.depthNear>0&&(Q=m.depthNear),m.depthFar>0&&(gt=m.depthFar)),I.near=v.near=S.near=Q,I.far=v.far=S.far=gt,(k!==I.near||H!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),k=I.near,H=I.far),I.layers.mask=$.layers.mask|6,S.layers.mask=I.layers.mask&3,v.layers.mask=I.layers.mask&5;const It=$.parent,Et=I.cameras;Tt(I,It);for(let Kt=0;Kt<Et.length;Kt++)Tt(Et[Kt],It);Et.length===2?dt(I,S,v):I.projectionMatrix.copy(S.projectionMatrix),Xt($,I,It)};function Xt($,Q,gt){gt===null?$.matrix.copy(Q.matrixWorld):($.matrix.copy(gt.matrixWorld),$.matrix.invert(),$.matrix.multiply(Q.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(Q.projectionMatrix),$.projectionMatrixInverse.copy(Q.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=go*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function($){l=$,d!==null&&(d.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function($){return p[$]};let ue=null;function _e($,Q){if(h=Q.getViewerPose(c||a),g=Q,h!==null){const gt=h.views;f!==null&&(t.setRenderTargetFramebuffer(x,f.framebuffer),t.setRenderTarget(x));let It=!1;gt.length!==I.cameras.length&&(I.cameras.length=0,It=!0);for(let L=0;L<gt.length;L++){const ve=gt[L];let Nt=null;if(f!==null)Nt=f.getViewport(ve);else{const xt=u.getViewSubImage(d,ve);Nt=xt.viewport,L===0&&(t.setRenderTargetTextures(x,xt.colorTexture,xt.depthStencilTexture),t.setRenderTarget(x))}let Dt=P[L];Dt===void 0&&(Dt=new Qe,Dt.layers.enable(L),Dt.viewport=new ce,P[L]=Dt),Dt.matrix.fromArray(ve.transform.matrix),Dt.matrix.decompose(Dt.position,Dt.quaternion,Dt.scale),Dt.projectionMatrix.fromArray(ve.projectionMatrix),Dt.projectionMatrixInverse.copy(Dt.projectionMatrix).invert(),Dt.viewport.set(Nt.x,Nt.y,Nt.width,Nt.height),L===0&&(I.matrix.copy(Dt.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),It===!0&&I.cameras.push(Dt)}const Et=s.enabledFeatures;if(Et&&Et.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();const L=u.getDepthInformation(gt[0]);L&&L.isValid&&L.texture&&m.init(L,s.renderState)}if(Et&&Et.includes("camera-access")&&_){t.state.unbindTexture(),u=n.getBinding();for(let L=0;L<gt.length;L++){const ve=gt[L].camera;if(ve){let Nt=p[ve];Nt||(Nt=new Bc,p[ve]=Nt);const Dt=u.getCameraImage(ve);Nt.sourceTexture=Dt}}}}for(let gt=0;gt<A.length;gt++){const It=E[gt],Et=A[gt];It!==null&&Et!==void 0&&Et.update(It,Q,c||a)}ue&&ue($,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),g=null}const te=new qc;te.setAnimationLoop(_e),this.setAnimationLoop=function($){ue=$},this.dispose=function(){}}}const li=new An,Pm=new re;function Dm(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Nc(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,y,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,x)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,M,y):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===qe&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===qe&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const M=t.get(p),y=M.envMap,x=M.envMapRotation;y&&(m.envMap.value=y,li.copy(x),li.x*=-1,li.y*=-1,li.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(li.y*=-1,li.z*=-1),m.envMapRotation.value.setFromMatrix4(Pm.makeRotationFromEuler(li)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,M,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=y*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===qe&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const M=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Lm(i,t,e,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,y){const x=y.program;n.uniformBlockBinding(M,x)}function c(M,y){let x=s[M.id];x===void 0&&(g(M),x=h(M),s[M.id]=x,M.addEventListener("dispose",m));const A=y.program;n.updateUBOMapping(M,A);const E=t.render.frame;r[M.id]!==E&&(d(M),r[M.id]=E)}function h(M){const y=u();M.__bindingPointIndex=y;const x=i.createBuffer(),A=M.__size,E=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,A,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,x),x}function u(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){const y=s[M.id],x=M.uniforms,A=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let E=0,T=x.length;E<T;E++){const C=Array.isArray(x[E])?x[E]:[x[E]];for(let S=0,v=C.length;S<v;S++){const P=C[S];if(f(P,E,S,A)===!0){const I=P.__offset,k=Array.isArray(P.value)?P.value:[P.value];let H=0;for(let V=0;V<k.length;V++){const X=k[V],j=_(X);typeof X=="number"||typeof X=="boolean"?(P.__data[0]=X,i.bufferSubData(i.UNIFORM_BUFFER,I+H,P.__data)):X.isMatrix3?(P.__data[0]=X.elements[0],P.__data[1]=X.elements[1],P.__data[2]=X.elements[2],P.__data[3]=0,P.__data[4]=X.elements[3],P.__data[5]=X.elements[4],P.__data[6]=X.elements[5],P.__data[7]=0,P.__data[8]=X.elements[6],P.__data[9]=X.elements[7],P.__data[10]=X.elements[8],P.__data[11]=0):(X.toArray(P.__data,H),H+=j.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,I,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(M,y,x,A){const E=M.value,T=y+"_"+x;if(A[T]===void 0)return typeof E=="number"||typeof E=="boolean"?A[T]=E:A[T]=E.clone(),!0;{const C=A[T];if(typeof E=="number"||typeof E=="boolean"){if(C!==E)return A[T]=E,!0}else if(C.equals(E)===!1)return C.copy(E),!0}return!1}function g(M){const y=M.uniforms;let x=0;const A=16;for(let T=0,C=y.length;T<C;T++){const S=Array.isArray(y[T])?y[T]:[y[T]];for(let v=0,P=S.length;v<P;v++){const I=S[v],k=Array.isArray(I.value)?I.value:[I.value];for(let H=0,V=k.length;H<V;H++){const X=k[H],j=_(X),G=x%A,lt=G%j.boundary,dt=G+lt;x+=lt,dt!==0&&A-dt<j.storage&&(x+=A-dt),I.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=x,x+=j.storage}}}const E=x%A;return E>0&&(x+=A-E),M.__size=x,M.__cache={},this}function _(M){const y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=48,y.storage=48):M.isMatrix4?(y.boundary=64,y.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),y}function m(M){const y=M.target;y.removeEventListener("dispose",m);const x=a.indexOf(y.__bindingPointIndex);a.splice(x,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(const M in s)i.deleteBuffer(s[M]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}class Im{constructor(t={}){const{canvas:e=Yh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const M=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=jn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let A=!1;this._outputColorSpace=Re;let E=0,T=0,C=null,S=-1,v=null;const P=new ce,I=new ce;let k=null;const H=new J(0);let V=0,X=e.width,j=e.height,G=1,lt=null,dt=null;const Tt=new ce(0,0,X,j),Xt=new ce(0,0,X,j);let ue=!1;const _e=new Fo;let te=!1,$=!1;const Q=new re,gt=new D,It=new ce,Et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Kt=!1;function ke(){return C===null?G:1}let L=n;function ve(w,N){return e.getContext(w,N)}try{const w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${wo}`),e.addEventListener("webglcontextlost",rt,!1),e.addEventListener("webglcontextrestored",pt,!1),e.addEventListener("webglcontextcreationerror",tt,!1),L===null){const N="webgl2";if(L=ve(N,w),L===null)throw ve(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Nt,Dt,xt,xe,yt,Ht,Ue,Te,R,b,O,q,K,W,wt,st,Mt,bt,nt,ut,Pt,St,ct,Ot;function U(){Nt=new Vp(L),Nt.init(),St=new Em(L,Nt),Dt=new Fp(L,Nt,t,St),xt=new Sm(L,Nt),Dt.reversedDepthBuffer&&d&&xt.buffers.depth.setReversed(!0),xe=new qp(L),yt=new hm,Ht=new wm(L,Nt,xt,yt,Dt,St,xe),Ue=new Op(x),Te=new Gp(x),R=new Ku(L),ct=new Up(L,R),b=new Wp(L,R,xe,ct),O=new Yp(L,b,R,xe),nt=new $p(L,Dt,Ht),st=new kp(yt),q=new cm(x,Ue,Te,Nt,Dt,ct,st),K=new Dm(x,yt),W=new dm,wt=new vm(Nt),bt=new Ip(x,Ue,Te,xt,O,f,l),Mt=new Mm(x,O,Dt),Ot=new Lm(L,xe,Dt,xt),ut=new Np(L,Nt,xe),Pt=new Xp(L,Nt,xe),xe.programs=q.programs,x.capabilities=Dt,x.extensions=Nt,x.properties=yt,x.renderLists=W,x.shadowMap=Mt,x.state=xt,x.info=xe}U();const it=new Rm(x,L);this.xr=it,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const w=Nt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=Nt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(w){w!==void 0&&(G=w,this.setSize(X,j,!1))},this.getSize=function(w){return w.set(X,j)},this.setSize=function(w,N,z=!0){if(it.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=w,j=N,e.width=Math.floor(w*G),e.height=Math.floor(N*G),z===!0&&(e.style.width=w+"px",e.style.height=N+"px"),this.setViewport(0,0,w,N)},this.getDrawingBufferSize=function(w){return w.set(X*G,j*G).floor()},this.setDrawingBufferSize=function(w,N,z){X=w,j=N,G=z,e.width=Math.floor(w*z),e.height=Math.floor(N*z),this.setViewport(0,0,w,N)},this.getCurrentViewport=function(w){return w.copy(P)},this.getViewport=function(w){return w.copy(Tt)},this.setViewport=function(w,N,z,B){w.isVector4?Tt.set(w.x,w.y,w.z,w.w):Tt.set(w,N,z,B),xt.viewport(P.copy(Tt).multiplyScalar(G).round())},this.getScissor=function(w){return w.copy(Xt)},this.setScissor=function(w,N,z,B){w.isVector4?Xt.set(w.x,w.y,w.z,w.w):Xt.set(w,N,z,B),xt.scissor(I.copy(Xt).multiplyScalar(G).round())},this.getScissorTest=function(){return ue},this.setScissorTest=function(w){xt.setScissorTest(ue=w)},this.setOpaqueSort=function(w){lt=w},this.setTransparentSort=function(w){dt=w},this.getClearColor=function(w){return w.copy(bt.getClearColor())},this.setClearColor=function(){bt.setClearColor(...arguments)},this.getClearAlpha=function(){return bt.getClearAlpha()},this.setClearAlpha=function(){bt.setClearAlpha(...arguments)},this.clear=function(w=!0,N=!0,z=!0){let B=0;if(w){let F=!1;if(C!==null){const et=C.texture.format;F=et===Do||et===Po||et===Ro}if(F){const et=C.texture.type,ht=et===Tn||et===yi||et===bs||et===Ss||et===To||et===Ao,_t=bt.getClearColor(),ft=bt.getClearAlpha(),Rt=_t.r,Lt=_t.g,At=_t.b;ht?(g[0]=Rt,g[1]=Lt,g[2]=At,g[3]=ft,L.clearBufferuiv(L.COLOR,0,g)):(_[0]=Rt,_[1]=Lt,_[2]=At,_[3]=ft,L.clearBufferiv(L.COLOR,0,_))}else B|=L.COLOR_BUFFER_BIT}N&&(B|=L.DEPTH_BUFFER_BIT),z&&(B|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",rt,!1),e.removeEventListener("webglcontextrestored",pt,!1),e.removeEventListener("webglcontextcreationerror",tt,!1),bt.dispose(),W.dispose(),wt.dispose(),yt.dispose(),Ue.dispose(),Te.dispose(),O.dispose(),ct.dispose(),Ot.dispose(),q.dispose(),it.dispose(),it.removeEventListener("sessionstart",xn),it.removeEventListener("sessionend",Wo),ei.stop()};function rt(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function pt(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const w=xe.autoReset,N=Mt.enabled,z=Mt.autoUpdate,B=Mt.needsUpdate,F=Mt.type;U(),xe.autoReset=w,Mt.enabled=N,Mt.autoUpdate=z,Mt.needsUpdate=B,Mt.type=F}function tt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Y(w){const N=w.target;N.removeEventListener("dispose",Y),vt(N)}function vt(w){Ut(w),yt.remove(w)}function Ut(w){const N=yt.get(w).programs;N!==void 0&&(N.forEach(function(z){q.releaseProgram(z)}),w.isShaderMaterial&&q.releaseShaderCache(w))}this.renderBufferDirect=function(w,N,z,B,F,et){N===null&&(N=Et);const ht=F.isMesh&&F.matrixWorld.determinant()<0,_t=nh(w,N,z,B,F);xt.setMaterial(B,ht);let ft=z.index,Rt=1;if(B.wireframe===!0){if(ft=b.getWireframeAttribute(z),ft===void 0)return;Rt=2}const Lt=z.drawRange,At=z.attributes.position;let Yt=Lt.start*Rt,ae=(Lt.start+Lt.count)*Rt;et!==null&&(Yt=Math.max(Yt,et.start*Rt),ae=Math.min(ae,(et.start+et.count)*Rt)),ft!==null?(Yt=Math.max(Yt,0),ae=Math.min(ae,ft.count)):At!=null&&(Yt=Math.max(Yt,0),ae=Math.min(ae,At.count));const Se=ae-Yt;if(Se<0||Se===1/0)return;ct.setup(F,B,_t,z,ft);let pe,he=ut;if(ft!==null&&(pe=R.get(ft),he=Pt,he.setIndex(pe)),F.isMesh)B.wireframe===!0?(xt.setLineWidth(B.wireframeLinewidth*ke()),he.setMode(L.LINES)):he.setMode(L.TRIANGLES);else if(F.isLine){let Ct=B.linewidth;Ct===void 0&&(Ct=1),xt.setLineWidth(Ct*ke()),F.isLineSegments?he.setMode(L.LINES):F.isLineLoop?he.setMode(L.LINE_LOOP):he.setMode(L.LINE_STRIP)}else F.isPoints?he.setMode(L.POINTS):F.isSprite&&he.setMode(L.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)Ts("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),he.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(Nt.get("WEBGL_multi_draw"))he.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{const Ct=F._multiDrawStarts,Me=F._multiDrawCounts,Jt=F._multiDrawCount,Ze=ft?R.get(ft).bytesPerElement:1,Ci=yt.get(B).currentProgram.getUniforms();for(let je=0;je<Jt;je++)Ci.setValue(L,"_gl_DrawID",je),he.render(Ct[je]/Ze,Me[je])}else if(F.isInstancedMesh)he.renderInstances(Yt,Se,F.count);else if(z.isInstancedBufferGeometry){const Ct=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,Me=Math.min(z.instanceCount,Ct);he.renderInstances(Yt,Se,Me)}else he.render(Yt,Se)};function de(w,N,z){w.transparent===!0&&w.side===on&&w.forceSinglePass===!1?(w.side=qe,w.needsUpdate=!0,Ns(w,N,z),w.side=ti,w.needsUpdate=!0,Ns(w,N,z),w.side=on):Ns(w,N,z)}this.compile=function(w,N,z=null){z===null&&(z=w),p=wt.get(z),p.init(N),y.push(p),z.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),w!==z&&w.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),p.setupLights();const B=new Set;return w.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;const et=F.material;if(et)if(Array.isArray(et))for(let ht=0;ht<et.length;ht++){const _t=et[ht];de(_t,z,F),B.add(_t)}else de(et,z,F),B.add(et)}),p=y.pop(),B},this.compileAsync=function(w,N,z=null){const B=this.compile(w,N,z);return new Promise(F=>{function et(){if(B.forEach(function(ht){yt.get(ht).currentProgram.isReady()&&B.delete(ht)}),B.size===0){F(w);return}setTimeout(et,10)}Nt.get("KHR_parallel_shader_compile")!==null?et():setTimeout(et,10)})};let ee=null;function Cn(w){ee&&ee(w)}function xn(){ei.stop()}function Wo(){ei.start()}const ei=new qc;ei.setAnimationLoop(Cn),typeof self<"u"&&ei.setContext(self),this.setAnimationLoop=function(w){ee=w,it.setAnimationLoop(w),w===null?ei.stop():ei.start()},it.addEventListener("sessionstart",xn),it.addEventListener("sessionend",Wo),this.render=function(w,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(it.cameraAutoUpdate===!0&&it.updateCamera(N),N=it.getCamera()),w.isScene===!0&&w.onBeforeRender(x,w,N,C),p=wt.get(w,y.length),p.init(N),y.push(p),Q.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),_e.setFromProjectionMatrix(Q,En,N.reversedDepth),$=this.localClippingEnabled,te=st.init(this.clippingPlanes,$),m=W.get(w,M.length),m.init(),M.push(m),it.enabled===!0&&it.isPresenting===!0){const et=x.xr.getDepthSensingMesh();et!==null&&Ur(et,N,-1/0,x.sortObjects)}Ur(w,N,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(lt,dt),Kt=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,Kt&&bt.addToRenderList(m,w),this.info.render.frame++,te===!0&&st.beginShadows();const z=p.state.shadowsArray;Mt.render(z,w,N),te===!0&&st.endShadows(),this.info.autoReset===!0&&this.info.reset();const B=m.opaque,F=m.transmissive;if(p.setupLights(),N.isArrayCamera){const et=N.cameras;if(F.length>0)for(let ht=0,_t=et.length;ht<_t;ht++){const ft=et[ht];qo(B,F,w,ft)}Kt&&bt.render(w);for(let ht=0,_t=et.length;ht<_t;ht++){const ft=et[ht];Xo(m,w,ft,ft.viewport)}}else F.length>0&&qo(B,F,w,N),Kt&&bt.render(w),Xo(m,w,N);C!==null&&T===0&&(Ht.updateMultisampleRenderTarget(C),Ht.updateRenderTargetMipmap(C)),w.isScene===!0&&w.onAfterRender(x,w,N),ct.resetDefaultState(),S=-1,v=null,y.pop(),y.length>0?(p=y[y.length-1],te===!0&&st.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function Ur(w,N,z,B){if(w.visible===!1)return;if(w.layers.test(N.layers)){if(w.isGroup)z=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(N);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||_e.intersectsSprite(w)){B&&It.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Q);const ht=O.update(w),_t=w.material;_t.visible&&m.push(w,ht,_t,z,It.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||_e.intersectsObject(w))){const ht=O.update(w),_t=w.material;if(B&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),It.copy(w.boundingSphere.center)):(ht.boundingSphere===null&&ht.computeBoundingSphere(),It.copy(ht.boundingSphere.center)),It.applyMatrix4(w.matrixWorld).applyMatrix4(Q)),Array.isArray(_t)){const ft=ht.groups;for(let Rt=0,Lt=ft.length;Rt<Lt;Rt++){const At=ft[Rt],Yt=_t[At.materialIndex];Yt&&Yt.visible&&m.push(w,ht,Yt,z,It.z,At)}}else _t.visible&&m.push(w,ht,_t,z,It.z,null)}}const et=w.children;for(let ht=0,_t=et.length;ht<_t;ht++)Ur(et[ht],N,z,B)}function Xo(w,N,z,B){const F=w.opaque,et=w.transmissive,ht=w.transparent;p.setupLightsView(z),te===!0&&st.setGlobalState(x.clippingPlanes,z),B&&xt.viewport(P.copy(B)),F.length>0&&Us(F,N,z),et.length>0&&Us(et,N,z),ht.length>0&&Us(ht,N,z),xt.buffers.depth.setTest(!0),xt.buffers.depth.setMask(!0),xt.buffers.color.setMask(!0),xt.setPolygonOffset(!1)}function qo(w,N,z,B){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[B.id]===void 0&&(p.state.transmissionRenderTarget[B.id]=new Mi(1,1,{generateMipmaps:!0,type:Nt.has("EXT_color_buffer_half_float")||Nt.has("EXT_color_buffer_float")?Cs:Tn,minFilter:gi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Qt.workingColorSpace}));const et=p.state.transmissionRenderTarget[B.id],ht=B.viewport||P;et.setSize(ht.z*x.transmissionResolutionScale,ht.w*x.transmissionResolutionScale);const _t=x.getRenderTarget(),ft=x.getActiveCubeFace(),Rt=x.getActiveMipmapLevel();x.setRenderTarget(et),x.getClearColor(H),V=x.getClearAlpha(),V<1&&x.setClearColor(16777215,.5),x.clear(),Kt&&bt.render(z);const Lt=x.toneMapping;x.toneMapping=jn;const At=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),p.setupLightsView(B),te===!0&&st.setGlobalState(x.clippingPlanes,B),Us(w,z,B),Ht.updateMultisampleRenderTarget(et),Ht.updateRenderTargetMipmap(et),Nt.has("WEBGL_multisampled_render_to_texture")===!1){let Yt=!1;for(let ae=0,Se=N.length;ae<Se;ae++){const pe=N[ae],he=pe.object,Ct=pe.geometry,Me=pe.material,Jt=pe.group;if(Me.side===on&&he.layers.test(B.layers)){const Ze=Me.side;Me.side=qe,Me.needsUpdate=!0,$o(he,z,B,Ct,Me,Jt),Me.side=Ze,Me.needsUpdate=!0,Yt=!0}}Yt===!0&&(Ht.updateMultisampleRenderTarget(et),Ht.updateRenderTargetMipmap(et))}x.setRenderTarget(_t,ft,Rt),x.setClearColor(H,V),At!==void 0&&(B.viewport=At),x.toneMapping=Lt}function Us(w,N,z){const B=N.isScene===!0?N.overrideMaterial:null;for(let F=0,et=w.length;F<et;F++){const ht=w[F],_t=ht.object,ft=ht.geometry,Rt=ht.group;let Lt=ht.material;Lt.allowOverride===!0&&B!==null&&(Lt=B),_t.layers.test(z.layers)&&$o(_t,N,z,ft,Lt,Rt)}}function $o(w,N,z,B,F,et){w.onBeforeRender(x,N,z,B,F,et),w.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),F.onBeforeRender(x,N,z,B,w,et),F.transparent===!0&&F.side===on&&F.forceSinglePass===!1?(F.side=qe,F.needsUpdate=!0,x.renderBufferDirect(z,N,B,F,w,et),F.side=ti,F.needsUpdate=!0,x.renderBufferDirect(z,N,B,F,w,et),F.side=on):x.renderBufferDirect(z,N,B,F,w,et),w.onAfterRender(x,N,z,B,F,et)}function Ns(w,N,z){N.isScene!==!0&&(N=Et);const B=yt.get(w),F=p.state.lights,et=p.state.shadowsArray,ht=F.state.version,_t=q.getParameters(w,F.state,et,N,z),ft=q.getProgramCacheKey(_t);let Rt=B.programs;B.environment=w.isMeshStandardMaterial?N.environment:null,B.fog=N.fog,B.envMap=(w.isMeshStandardMaterial?Te:Ue).get(w.envMap||B.environment),B.envMapRotation=B.environment!==null&&w.envMap===null?N.environmentRotation:w.envMapRotation,Rt===void 0&&(w.addEventListener("dispose",Y),Rt=new Map,B.programs=Rt);let Lt=Rt.get(ft);if(Lt!==void 0){if(B.currentProgram===Lt&&B.lightsStateVersion===ht)return Zo(w,_t),Lt}else _t.uniforms=q.getUniforms(w),w.onBeforeCompile(_t,x),Lt=q.acquireProgram(_t,ft),Rt.set(ft,Lt),B.uniforms=_t.uniforms;const At=B.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(At.clippingPlanes=st.uniform),Zo(w,_t),B.needsLights=sh(w),B.lightsStateVersion=ht,B.needsLights&&(At.ambientLightColor.value=F.state.ambient,At.lightProbe.value=F.state.probe,At.directionalLights.value=F.state.directional,At.directionalLightShadows.value=F.state.directionalShadow,At.spotLights.value=F.state.spot,At.spotLightShadows.value=F.state.spotShadow,At.rectAreaLights.value=F.state.rectArea,At.ltc_1.value=F.state.rectAreaLTC1,At.ltc_2.value=F.state.rectAreaLTC2,At.pointLights.value=F.state.point,At.pointLightShadows.value=F.state.pointShadow,At.hemisphereLights.value=F.state.hemi,At.directionalShadowMap.value=F.state.directionalShadowMap,At.directionalShadowMatrix.value=F.state.directionalShadowMatrix,At.spotShadowMap.value=F.state.spotShadowMap,At.spotLightMatrix.value=F.state.spotLightMatrix,At.spotLightMap.value=F.state.spotLightMap,At.pointShadowMap.value=F.state.pointShadowMap,At.pointShadowMatrix.value=F.state.pointShadowMatrix),B.currentProgram=Lt,B.uniformsList=null,Lt}function Yo(w){if(w.uniformsList===null){const N=w.currentProgram.getUniforms();w.uniformsList=Mr.seqWithValue(N.seq,w.uniforms)}return w.uniformsList}function Zo(w,N){const z=yt.get(w);z.outputColorSpace=N.outputColorSpace,z.batching=N.batching,z.batchingColor=N.batchingColor,z.instancing=N.instancing,z.instancingColor=N.instancingColor,z.instancingMorph=N.instancingMorph,z.skinning=N.skinning,z.morphTargets=N.morphTargets,z.morphNormals=N.morphNormals,z.morphColors=N.morphColors,z.morphTargetsCount=N.morphTargetsCount,z.numClippingPlanes=N.numClippingPlanes,z.numIntersection=N.numClipIntersection,z.vertexAlphas=N.vertexAlphas,z.vertexTangents=N.vertexTangents,z.toneMapping=N.toneMapping}function nh(w,N,z,B,F){N.isScene!==!0&&(N=Et),Ht.resetTextureUnits();const et=N.fog,ht=B.isMeshStandardMaterial?N.environment:null,_t=C===null?x.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:ts,ft=(B.isMeshStandardMaterial?Te:Ue).get(B.envMap||ht),Rt=B.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,Lt=!!z.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),At=!!z.morphAttributes.position,Yt=!!z.morphAttributes.normal,ae=!!z.morphAttributes.color;let Se=jn;B.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Se=x.toneMapping);const pe=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,he=pe!==void 0?pe.length:0,Ct=yt.get(B),Me=p.state.lights;if(te===!0&&($===!0||w!==v)){const Ge=w===v&&B.id===S;st.setState(B,w,Ge)}let Jt=!1;B.version===Ct.__version?(Ct.needsLights&&Ct.lightsStateVersion!==Me.state.version||Ct.outputColorSpace!==_t||F.isBatchedMesh&&Ct.batching===!1||!F.isBatchedMesh&&Ct.batching===!0||F.isBatchedMesh&&Ct.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Ct.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Ct.instancing===!1||!F.isInstancedMesh&&Ct.instancing===!0||F.isSkinnedMesh&&Ct.skinning===!1||!F.isSkinnedMesh&&Ct.skinning===!0||F.isInstancedMesh&&Ct.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Ct.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Ct.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Ct.instancingMorph===!1&&F.morphTexture!==null||Ct.envMap!==ft||B.fog===!0&&Ct.fog!==et||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==st.numPlanes||Ct.numIntersection!==st.numIntersection)||Ct.vertexAlphas!==Rt||Ct.vertexTangents!==Lt||Ct.morphTargets!==At||Ct.morphNormals!==Yt||Ct.morphColors!==ae||Ct.toneMapping!==Se||Ct.morphTargetsCount!==he)&&(Jt=!0):(Jt=!0,Ct.__version=B.version);let Ze=Ct.currentProgram;Jt===!0&&(Ze=Ns(B,N,F));let Ci=!1,je=!1,ss=!1;const be=Ze.getUniforms(),nn=Ct.uniforms;if(xt.useProgram(Ze.program)&&(Ci=!0,je=!0,ss=!0),B.id!==S&&(S=B.id,je=!0),Ci||v!==w){xt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),be.setValue(L,"projectionMatrix",w.projectionMatrix),be.setValue(L,"viewMatrix",w.matrixWorldInverse);const Ye=be.map.cameraPosition;Ye!==void 0&&Ye.setValue(L,gt.setFromMatrixPosition(w.matrixWorld)),Dt.logarithmicDepthBuffer&&be.setValue(L,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&be.setValue(L,"isOrthographic",w.isOrthographicCamera===!0),v!==w&&(v=w,je=!0,ss=!0)}if(F.isSkinnedMesh){be.setOptional(L,F,"bindMatrix"),be.setOptional(L,F,"bindMatrixInverse");const Ge=F.skeleton;Ge&&(Ge.boneTexture===null&&Ge.computeBoneTexture(),be.setValue(L,"boneTexture",Ge.boneTexture,Ht))}F.isBatchedMesh&&(be.setOptional(L,F,"batchingTexture"),be.setValue(L,"batchingTexture",F._matricesTexture,Ht),be.setOptional(L,F,"batchingIdTexture"),be.setValue(L,"batchingIdTexture",F._indirectTexture,Ht),be.setOptional(L,F,"batchingColorTexture"),F._colorsTexture!==null&&be.setValue(L,"batchingColorTexture",F._colorsTexture,Ht));const sn=z.morphAttributes;if((sn.position!==void 0||sn.normal!==void 0||sn.color!==void 0)&&nt.update(F,z,Ze),(je||Ct.receiveShadow!==F.receiveShadow)&&(Ct.receiveShadow=F.receiveShadow,be.setValue(L,"receiveShadow",F.receiveShadow)),B.isMeshGouraudMaterial&&B.envMap!==null&&(nn.envMap.value=ft,nn.flipEnvMap.value=ft.isCubeTexture&&ft.isRenderTargetTexture===!1?-1:1),B.isMeshStandardMaterial&&B.envMap===null&&N.environment!==null&&(nn.envMapIntensity.value=N.environmentIntensity),je&&(be.setValue(L,"toneMappingExposure",x.toneMappingExposure),Ct.needsLights&&ih(nn,ss),et&&B.fog===!0&&K.refreshFogUniforms(nn,et),K.refreshMaterialUniforms(nn,B,G,j,p.state.transmissionRenderTarget[w.id]),Mr.upload(L,Yo(Ct),nn,Ht)),B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(Mr.upload(L,Yo(Ct),nn,Ht),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&be.setValue(L,"center",F.center),be.setValue(L,"modelViewMatrix",F.modelViewMatrix),be.setValue(L,"normalMatrix",F.normalMatrix),be.setValue(L,"modelMatrix",F.matrixWorld),B.isShaderMaterial||B.isRawShaderMaterial){const Ge=B.uniformsGroups;for(let Ye=0,Nr=Ge.length;Ye<Nr;Ye++){const ni=Ge[Ye];Ot.update(ni,Ze),Ot.bind(ni,Ze)}}return Ze}function ih(w,N){w.ambientLightColor.needsUpdate=N,w.lightProbe.needsUpdate=N,w.directionalLights.needsUpdate=N,w.directionalLightShadows.needsUpdate=N,w.pointLights.needsUpdate=N,w.pointLightShadows.needsUpdate=N,w.spotLights.needsUpdate=N,w.spotLightShadows.needsUpdate=N,w.rectAreaLights.needsUpdate=N,w.hemisphereLights.needsUpdate=N}function sh(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(w,N,z){const B=yt.get(w);B.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),yt.get(w.texture).__webglTexture=N,yt.get(w.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:z,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,N){const z=yt.get(w);z.__webglFramebuffer=N,z.__useDefaultFramebuffer=N===void 0};const rh=L.createFramebuffer();this.setRenderTarget=function(w,N=0,z=0){C=w,E=N,T=z;let B=!0,F=null,et=!1,ht=!1;if(w){const ft=yt.get(w);if(ft.__useDefaultFramebuffer!==void 0)xt.bindFramebuffer(L.FRAMEBUFFER,null),B=!1;else if(ft.__webglFramebuffer===void 0)Ht.setupRenderTarget(w);else if(ft.__hasExternalTextures)Ht.rebindTextures(w,yt.get(w.texture).__webglTexture,yt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const At=w.depthTexture;if(ft.__boundDepthTexture!==At){if(At!==null&&yt.has(At)&&(w.width!==At.image.width||w.height!==At.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ht.setupDepthRenderbuffer(w)}}const Rt=w.texture;(Rt.isData3DTexture||Rt.isDataArrayTexture||Rt.isCompressedArrayTexture)&&(ht=!0);const Lt=yt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Lt[N])?F=Lt[N][z]:F=Lt[N],et=!0):w.samples>0&&Ht.useMultisampledRTT(w)===!1?F=yt.get(w).__webglMultisampledFramebuffer:Array.isArray(Lt)?F=Lt[z]:F=Lt,P.copy(w.viewport),I.copy(w.scissor),k=w.scissorTest}else P.copy(Tt).multiplyScalar(G).floor(),I.copy(Xt).multiplyScalar(G).floor(),k=ue;if(z!==0&&(F=rh),xt.bindFramebuffer(L.FRAMEBUFFER,F)&&B&&xt.drawBuffers(w,F),xt.viewport(P),xt.scissor(I),xt.setScissorTest(k),et){const ft=yt.get(w.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+N,ft.__webglTexture,z)}else if(ht){const ft=N;for(let Rt=0;Rt<w.textures.length;Rt++){const Lt=yt.get(w.textures[Rt]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Rt,Lt.__webglTexture,z,ft)}}else if(w!==null&&z!==0){const ft=yt.get(w.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,ft.__webglTexture,z)}S=-1},this.readRenderTargetPixels=function(w,N,z,B,F,et,ht,_t=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ft=yt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ht!==void 0&&(ft=ft[ht]),ft){xt.bindFramebuffer(L.FRAMEBUFFER,ft);try{const Rt=w.textures[_t],Lt=Rt.format,At=Rt.type;if(!Dt.textureFormatReadable(Lt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Dt.textureTypeReadable(At)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=w.width-B&&z>=0&&z<=w.height-F&&(w.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+_t),L.readPixels(N,z,B,F,St.convert(Lt),St.convert(At),et))}finally{const Rt=C!==null?yt.get(C).__webglFramebuffer:null;xt.bindFramebuffer(L.FRAMEBUFFER,Rt)}}},this.readRenderTargetPixelsAsync=async function(w,N,z,B,F,et,ht,_t=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ft=yt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ht!==void 0&&(ft=ft[ht]),ft)if(N>=0&&N<=w.width-B&&z>=0&&z<=w.height-F){xt.bindFramebuffer(L.FRAMEBUFFER,ft);const Rt=w.textures[_t],Lt=Rt.format,At=Rt.type;if(!Dt.textureFormatReadable(Lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Dt.textureTypeReadable(At))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Yt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Yt),L.bufferData(L.PIXEL_PACK_BUFFER,et.byteLength,L.STREAM_READ),w.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+_t),L.readPixels(N,z,B,F,St.convert(Lt),St.convert(At),0);const ae=C!==null?yt.get(C).__webglFramebuffer:null;xt.bindFramebuffer(L.FRAMEBUFFER,ae);const Se=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Zh(L,Se,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Yt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,et),L.deleteBuffer(Yt),L.deleteSync(Se),et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,N=null,z=0){const B=Math.pow(2,-z),F=Math.floor(w.image.width*B),et=Math.floor(w.image.height*B),ht=N!==null?N.x:0,_t=N!==null?N.y:0;Ht.setTexture2D(w,0),L.copyTexSubImage2D(L.TEXTURE_2D,z,0,0,ht,_t,F,et),xt.unbindTexture()};const ah=L.createFramebuffer(),oh=L.createFramebuffer();this.copyTextureToTexture=function(w,N,z=null,B=null,F=0,et=null){et===null&&(F!==0?(Ts("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),et=F,F=0):et=0);let ht,_t,ft,Rt,Lt,At,Yt,ae,Se;const pe=w.isCompressedTexture?w.mipmaps[et]:w.image;if(z!==null)ht=z.max.x-z.min.x,_t=z.max.y-z.min.y,ft=z.isBox3?z.max.z-z.min.z:1,Rt=z.min.x,Lt=z.min.y,At=z.isBox3?z.min.z:0;else{const sn=Math.pow(2,-F);ht=Math.floor(pe.width*sn),_t=Math.floor(pe.height*sn),w.isDataArrayTexture?ft=pe.depth:w.isData3DTexture?ft=Math.floor(pe.depth*sn):ft=1,Rt=0,Lt=0,At=0}B!==null?(Yt=B.x,ae=B.y,Se=B.z):(Yt=0,ae=0,Se=0);const he=St.convert(N.format),Ct=St.convert(N.type);let Me;N.isData3DTexture?(Ht.setTexture3D(N,0),Me=L.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Ht.setTexture2DArray(N,0),Me=L.TEXTURE_2D_ARRAY):(Ht.setTexture2D(N,0),Me=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,N.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,N.unpackAlignment);const Jt=L.getParameter(L.UNPACK_ROW_LENGTH),Ze=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Ci=L.getParameter(L.UNPACK_SKIP_PIXELS),je=L.getParameter(L.UNPACK_SKIP_ROWS),ss=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,pe.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,pe.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Rt),L.pixelStorei(L.UNPACK_SKIP_ROWS,Lt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,At);const be=w.isDataArrayTexture||w.isData3DTexture,nn=N.isDataArrayTexture||N.isData3DTexture;if(w.isDepthTexture){const sn=yt.get(w),Ge=yt.get(N),Ye=yt.get(sn.__renderTarget),Nr=yt.get(Ge.__renderTarget);xt.bindFramebuffer(L.READ_FRAMEBUFFER,Ye.__webglFramebuffer),xt.bindFramebuffer(L.DRAW_FRAMEBUFFER,Nr.__webglFramebuffer);for(let ni=0;ni<ft;ni++)be&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,yt.get(w).__webglTexture,F,At+ni),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,yt.get(N).__webglTexture,et,Se+ni)),L.blitFramebuffer(Rt,Lt,ht,_t,Yt,ae,ht,_t,L.DEPTH_BUFFER_BIT,L.NEAREST);xt.bindFramebuffer(L.READ_FRAMEBUFFER,null),xt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(F!==0||w.isRenderTargetTexture||yt.has(w)){const sn=yt.get(w),Ge=yt.get(N);xt.bindFramebuffer(L.READ_FRAMEBUFFER,ah),xt.bindFramebuffer(L.DRAW_FRAMEBUFFER,oh);for(let Ye=0;Ye<ft;Ye++)be?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,sn.__webglTexture,F,At+Ye):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,sn.__webglTexture,F),nn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ge.__webglTexture,et,Se+Ye):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ge.__webglTexture,et),F!==0?L.blitFramebuffer(Rt,Lt,ht,_t,Yt,ae,ht,_t,L.COLOR_BUFFER_BIT,L.NEAREST):nn?L.copyTexSubImage3D(Me,et,Yt,ae,Se+Ye,Rt,Lt,ht,_t):L.copyTexSubImage2D(Me,et,Yt,ae,Rt,Lt,ht,_t);xt.bindFramebuffer(L.READ_FRAMEBUFFER,null),xt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else nn?w.isDataTexture||w.isData3DTexture?L.texSubImage3D(Me,et,Yt,ae,Se,ht,_t,ft,he,Ct,pe.data):N.isCompressedArrayTexture?L.compressedTexSubImage3D(Me,et,Yt,ae,Se,ht,_t,ft,he,pe.data):L.texSubImage3D(Me,et,Yt,ae,Se,ht,_t,ft,he,Ct,pe):w.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,et,Yt,ae,ht,_t,he,Ct,pe.data):w.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,et,Yt,ae,pe.width,pe.height,he,pe.data):L.texSubImage2D(L.TEXTURE_2D,et,Yt,ae,ht,_t,he,Ct,pe);L.pixelStorei(L.UNPACK_ROW_LENGTH,Jt),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ze),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ci),L.pixelStorei(L.UNPACK_SKIP_ROWS,je),L.pixelStorei(L.UNPACK_SKIP_IMAGES,ss),et===0&&N.generateMipmaps&&L.generateMipmap(Me),xt.unbindTexture()},this.initRenderTarget=function(w){yt.get(w).__webglFramebuffer===void 0&&Ht.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Ht.setTextureCube(w,0):w.isData3DTexture?Ht.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Ht.setTexture2DArray(w,0):Ht.setTexture2D(w,0),xt.unbindTexture()},this.resetState=function(){E=0,T=0,C=null,xt.reset(),ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return En}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=Qt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Qt._getUnpackColorSpace()}}const at={playRadius:68,base:{x:0,z:-6},spawn:{x:2.6,z:9.6,yaw:.1,pitch:-.035},pond:{x:-22,z:11},container:{x:-4.4,z:-11.6,rot:.16},shelter:{x:4.9,z:-11.6,rot:-.06},fireBarrel:{x:.2,z:-5.2},radioTower:{x:13.5,z:-23},car:{x:15.5,z:1.8,rot:-.55}},cn={dayLength:168,startHour:14.5,nightStart:20,nightEnd:5.5,rescueDay:3,rescueHour:6},me={radius:.42,eyeHeight:1.68,crouchHeight:1.08,walkSpeed:4.4,sprintSpeed:6.9,crouchSpeed:2.3,jumpSpeed:6.4,gravity:19,maxHealth:100,maxStamina:100,hungerDrain:.27,thirstDrain:.38,staminaSprint:11},we={wood:{name:"Wood",icon:"wood",desc:"Sturdy timber from the valley pines."},stone:{name:"Stone",icon:"stone",desc:"Sharp-edged rock. Good for tool heads."},cloth:{name:"Cloth",icon:"cloth",desc:"Torn fabric, useful for wraps and bandages."},scrap:{name:"Scrap",icon:"scrap",desc:"Bent metal from the old world."},berries:{name:"Berries",icon:"berries",desc:"A handful of wild berries. +9 hunger.",cat:"food"},canned_food:{name:"Canned Food",icon:"canned",desc:"Old but sealed. +38 hunger.",cat:"food"},raw_meat:{name:"Raw Meat",icon:"rawMeat",desc:"Cook it on a fire. Eating it raw is a bad idea.",cat:"food"},cooked_meat:{name:"Cooked Meat",icon:"cookedMeat",desc:"Hot and filling. +46 hunger, +8 health.",cat:"food"},dirty_water:{name:"Dirty Water",icon:"dirtyWater",desc:"Unsafe to drink. Boil it on a lit fire.",cat:"drink"},clean_water:{name:"Boiled Water",icon:"cleanWater",desc:"Clean and safe. +46 thirst.",cat:"drink"},ammo:{name:"Scrap Ammo",icon:"ammo",desc:"Hand-loaded rounds for the pipe rifle."},bandage:{name:"Bandage",icon:"bandage",desc:"Restores 34 health over 4 seconds.",cat:"medical"},hatchet:{name:"Stone Hatchet",icon:"hatchet",desc:"Chops trees quickly and hits hard.",cat:"tool"},spear:{name:"Wooden Spear",icon:"spear",desc:"Long reach. High damage. Keep them at bay.",cat:"tool"},rifle:{name:"Pipe Rifle",icon:"rifle",desc:"Slow, loud, deadly. Uses Scrap Ammo.",cat:"tool"},torch:{name:"Torch",icon:"torch",desc:"Lights the dark and keeps the cold away.",cat:"tool"},campfire_kit:{name:"Campfire Kit",icon:"campfire",desc:"Deployable fire. Warmth, light, cooking.",cat:"kit"},barricade_kit:{name:"Barricade",icon:"barricade",desc:"A scrap-reinforced wall that slows the horde.",cat:"kit"}},Um=["wood","stone","cloth","scrap","ammo","berries","canned_food","raw_meat","cooked_meat","dirty_water","clean_water","bandage","campfire_kit","barricade_kit"],Nm={wood:2,stone:0,cloth:2,scrap:0,ammo:0,berries:2,canned_food:0,raw_meat:0,cooked_meat:0,dirty_water:1,clean_water:0,bandage:1,campfire_kit:0,barricade_kit:0,hatchet:0,spear:0,rifle:0,torch:0},br=[{id:"hatchet",out:"hatchet",group:"GEAR",cost:{wood:3,stone:2,cloth:1}},{id:"spear",out:"spear",group:"GEAR",cost:{wood:4,stone:1,cloth:1}},{id:"rifle",out:"rifle",group:"GEAR",cost:{scrap:5,wood:3,cloth:2}},{id:"ammo",out:"ammo",group:"GEAR",yield:5,cost:{scrap:2,stone:1}},{id:"torch",out:"torch",group:"GEAR",cost:{wood:2,cloth:1}},{id:"bandage",out:"bandage",group:"SUPPLIES",cost:{cloth:2}},{id:"campfire",out:"campfire_kit",group:"SUPPLIES",kit:!0,cost:{wood:4,stone:3}},{id:"barricade",out:"barricade_kit",group:"SUPPLIES",kit:!0,cost:{wood:4,scrap:2}},{id:"boil",out:"clean_water",name:"Boil Water",group:"COOKING",needFire:!0,cost:{dirty_water:1}},{id:"cook",out:"cooked_meat",name:"Cook Meat",group:"COOKING",needFire:!0,cost:{raw_meat:1}}],Kc={hatchet:{name:"Stone Hatchet",icon:"hatchet",blurb:"Fast wood harvesting. Reliable in a scrap."},spear:{name:"Wooden Spear",icon:"spear",blurb:"Longer reach and heavy thrusts."},rifle:{name:"Pipe Rifle",icon:"rifle",blurb:"One-shot power. Craft ammo to feed it."},ammo:{name:"Scrap Ammo ×5",icon:"ammo",blurb:"Five rounds for the pipe rifle."},torch:{name:"Torch",icon:"torch",blurb:"Warmth and light on the move."},bandage:{name:"Bandage",icon:"bandage",blurb:"Heals 34 health over 4 seconds."},campfire:{name:"Campfire Kit",icon:"campfire",blurb:"Place it to cook, warm up and keep the dark back."},barricade:{name:"Barricade",icon:"barricade",blurb:"Deployable wall. Zombies must break it down."},boil:{name:"Boil Water",icon:"cleanWater",blurb:"Turns Dirty Water into safe Boiled Water."},cook:{name:"Cook Meat",icon:"cookedMeat",blurb:"Turns Raw Meat into a filling meal."}},yo={fists:{id:"fists",name:"Bare Hands",damage:12,range:2.15,cooldown:.5,stamina:4,nodeDamage:11,nodeYield:.5,swing:.34,knock:2.6},hatchet:{id:"hatchet",name:"Stone Hatchet",damage:34,range:2.5,cooldown:.58,stamina:6,nodeDamage:48,nodeYield:1.4,swing:.38,knock:3.4},spear:{id:"spear",name:"Wooden Spear",damage:52,range:3.25,cooldown:.7,stamina:8,nodeDamage:30,nodeYield:.7,swing:.44,knock:5.2},torch:{id:"torch",name:"Torch",damage:24,range:2.35,cooldown:.62,stamina:5,nodeDamage:21,nodeYield:.5,swing:.38,knock:3,fire:!0},rifle:{id:"rifle",name:"Pipe Rifle",damage:82,range:62,cooldown:.82,stamina:0,nodeDamage:9,nodeYield:.35,headMult:2.5,knock:7,ranged:!0,alertRadius:40}},an=[{slot:1,type:"tool",item:"hatchet",icon:"hatchet",label:"Hatchet",fallbackIcon:"hatchet"},{slot:2,type:"tool",item:"spear",icon:"spear",label:"Spear"},{slot:3,type:"tool",item:"rifle",icon:"rifle",label:"Pipe Rifle",count:"ammo"},{slot:4,type:"tool",item:"torch",icon:"torch",label:"Torch"},{slot:5,type:"consume",id:"bandage",icon:"bandage",label:"Bandage"},{slot:6,type:"consume",id:"food",icon:"food",label:"Food"},{slot:7,type:"consume",id:"water",icon:"water",label:"Water"},{slot:8,type:"build",item:"campfire_kit",icon:"campfire",label:"Campfire"},{slot:9,type:"build",item:"barricade_kit",icon:"barricade",label:"Barricade"}],Fm={tree:{name:"Pine Tree",action:"Chop",hp:112,baseYield:1.3,bonus:4,bonusItem:"wood",item:"wood",respawn:150,radius:.62,hitY:1.4},deadtree:{name:"Dead Tree",action:"Chop",hp:84,baseYield:1.2,bonus:3,bonusItem:"wood",item:"wood",respawn:160,radius:.52,hitY:1.5},rock:{name:"Boulder",action:"Mine",hp:100,baseYield:1.15,bonus:3,bonusItem:"stone",item:"stone",respawn:160,radius:1},scrap:{name:"Scrap Pile",action:"Salvage",hp:80,baseYield:1,bonus:2,bonusItem:"scrap",item:"scrap",respawn:145,radius:.9},bush:{name:"Berry Bush",action:"Pick",hp:36,baseYield:1,bonus:2,bonusItem:"berries",item:"berries",respawn:105,radius:.72}},xa={walker:{id:"walker",name:"Walker",hp:68,speed:2.05,damage:10,attackRange:1.5,radius:.42,detect:22,attackCooldown:1.35,windup:.4,scale:1,score:10,skin:8885627,shirt:6116935,pants:3882301,eye:16761165},runner:{id:"runner",name:"Runner",hp:46,speed:4.3,damage:8,attackRange:1.45,radius:.38,detect:30,attackCooldown:1.05,windup:.28,scale:.94,score:18,skin:10133897,shirt:8141615,pants:3027768,eye:16742973},brute:{id:"brute",name:"Brute",hp:215,speed:1.72,damage:24,attackRange:1.95,radius:.62,detect:24,attackCooldown:1.85,windup:.55,scale:1.36,score:40,skin:7240296,shirt:4012856,pants:2829356,eye:16730926}},km=[{x:17,z:-25,type:"walker"},{x:-27,z:-13,type:"walker"},{x:26,z:5,type:"walker"},{x:-14,z:21,type:"walker"},{x:21,z:23,type:"walker"},{x:34,z:-6,type:"walker"},{x:7,z:-33,type:"runner"},{x:-33,z:27,type:"walker"},{x:36,z:28,type:"walker"}],Om=[{label:"Supply Crate",loot:{scrap:[2,3],cloth:[1,2],canned_food:1,ammo:[2,3]}},{label:"Supply Crate",loot:{scrap:[2,3],cloth:2,berries:2,raw_meat:1}},{label:"Medical Box",loot:{bandage:2,cloth:[2,3],canned_food:1}},{label:"Cooler",loot:{raw_meat:2,canned_food:1,dirty_water:1}},{label:"Supply Crate",loot:{scrap:[3,4],ammo:[4,6],canned_food:1,cloth:1}},{label:"Supply Crate",loot:{scrap:[2,3],wood:3,cloth:1,clean_water:1}}],Ft=(i,t,e)=>Math.min(e,Math.max(t,i)),gn=(i,t,e)=>i+(t-i)*e,De=(i,t,e)=>{const n=Ft((e-i)/(t-i),0,1);return n*n*(3-2*n)},jt=(i,t,e,n)=>gn(i,t,1-Math.exp(-e*n)),$t=Math.PI*2;function zm(i,t){let e=(t-i)%$t;return e>Math.PI&&(e-=$t),e<-Math.PI&&(e+=$t),e}function Bm(i,t,e,n){return i+zm(i,t)*(1-Math.exp(-e*n))}function He(i){let t=i>>>0;return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function hr(i,t){const e=Math.sin(i*127.1+t*311.7)*43758.5453123;return e-Math.floor(e)}function Vo(i,t){const e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,a=s*s*(3-2*s),o=r*r*(3-2*r),l=hr(e,n),c=hr(e+1,n),h=hr(e,n+1),u=hr(e+1,n+1);return gn(gn(l,c,a),gn(h,u,a),o)}function Ms(i,t,e=4){let n=0,s=.5,r=1;for(let a=0;a<e;a++)n+=s*Vo(i*r,t*r),r*=2.03,s*=.5;return n}function Hm(i){const t=Math.floor(i)%24,e=Math.floor((i-Math.floor(i))*60);return`${String(t).padStart(2,"0")}:${String(e).padStart(2,"0")}`}function Mo(i){const t=Math.max(0,Math.floor(i));return`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`}function ur(i,t=Math.random){let e=0;for(const s in i)e+=i[s];let n=t()*e;for(const s in i)if(n-=i[s],n<=0)return s;return Object.keys(i)[0]}function Fe(i,t){const e=document.createElement("canvas");return e.width=i,e.height=t,e}function vn(i,{repeat:t=null,srgb:e=!0,aniso:n=4}={}){const s=new Ti(i);return s.wrapS=s.wrapT=Sr,t&&s.repeat.set(t[0],t[1]),s.colorSpace=e?Re:kn,s.anisotropy=n,s.needsUpdate=!0,s}function Gm(i,t,e,n,s,r=30){for(let a=-1;a<=1;a++)for(let o=-1;o<=1;o++){const l=e+a*t,c=n+o*t;l<-r||l>t+r||c<-r||c>t+r||s(l,c)}}function Ls(i,t,e,n,s=.06,r=1800){for(let a=0;a<r;a++){const o=n()*t,l=n()*e,c=.5+n()*2.6,h=Math.floor(n()*255);i.fillStyle=`rgba(${h},${h},${h},${s})`,i.beginPath(),i.arc(o,l,c,0,Math.PI*2),i.fill()}}function Vm(){const t=Fe(512,512),e=t.getContext("2d"),n=He(1337);e.fillStyle="#c4c1b8",e.fillRect(0,0,512,512);for(let s=0;s<90;s++){const r=n()*512,a=n()*512,o=22+n()*70,l=n()>.5?255:60;Gm(e,512,r,a,(c,h)=>{const u=e.createRadialGradient(c,h,0,c,h,o);u.addColorStop(0,`rgba(${l},${l},${l},${.07+n()*.05})`),u.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=u,e.beginPath(),e.arc(c,h,o,0,Math.PI*2),e.fill()},o+5)}for(let s=0;s<3800;s++){const r=n()*512,a=n()*512,o=2+n()*7,l=-Math.PI/2+(n()-.5)*1.2,c=n()>.5?225:70;e.strokeStyle=`rgba(${c},${c},${c},${.16+n()*.22})`,e.lineWidth=.8+n()*1.2,e.beginPath(),e.moveTo(r,a),e.lineTo(r+Math.cos(l)*o,a+Math.sin(l)*o),e.stroke()}for(let s=0;s<1500;s++){const r=n()*512,a=n()*512,o=.6+n()*2.4,l=60+Math.floor(n()*160);e.fillStyle=`rgba(${l},${l},${l},${.22+n()*.25})`,e.beginPath(),e.ellipse(r,a,o,o*(.5+n()*.6),n()*3,0,Math.PI*2),e.fill()}for(let s=0;s<50;s++){let r=n()*512,a=n()*512;e.strokeStyle=`rgba(40,36,30,${.16+n()*.16})`,e.lineWidth=.7+n()*1.2,e.beginPath(),e.moveTo(r,a);for(let o=0;o<4;o++)r+=(n()-.5)*28,a+=(n()-.5)*28,e.lineTo(r,a);e.stroke()}return vn(t,{repeat:[30,30],aniso:8})}function Wm(){const t=Fe(256,256),e=t.getContext("2d"),n=He(4242);e.fillStyle="#9a7149",e.fillRect(0,0,256,256);const s=4,r=256/s;for(let a=0;a<s;a++){const o=a*r,l=.86+n()*.25;e.fillStyle=`rgba(${Math.floor(150*l)},${Math.floor(108*l)},${Math.floor(68*l)},0.8)`,e.fillRect(0,o,256,r);for(let c=0;c<36;c++){const h=o+3+n()*(r-6),u=n()>.35;e.strokeStyle=u?`rgba(52,32,18,${.1+n()*.22})`:`rgba(220,180,130,${.06+n()*.12})`,e.lineWidth=.6+n()*1.3,e.beginPath(),e.moveTo(n()*40,h),e.bezierCurveTo(80,h+(n()-.5)*6,170,h+(n()-.5)*7,256,h+(n()-.5)*4),e.stroke()}for(let c=0;c<2;c++){const h=20+n()*216,u=o+14+n()*(r-28);for(let d=7;d>0;d-=1.7)e.strokeStyle=`rgba(48,28,15,${.32-d*.025})`,e.lineWidth=1,e.beginPath(),e.ellipse(h,u,d*1.9,d*.85,0,0,Math.PI*2),e.stroke()}e.fillStyle="rgba(22,14,9,0.72)",e.fillRect(0,o,256,3),e.fillStyle="rgba(255,220,170,0.13)",e.fillRect(0,o+3,256,2);for(const c of[18,238])e.fillStyle="rgba(35,30,28,0.85)",e.beginPath(),e.arc(c,o+r*.5,2.6,0,Math.PI*2),e.fill()}return Ls(e,256,256,n,.05,700),vn(t,{aniso:4})}function Xm(){const e=Fe(128,256),n=e.getContext("2d"),s=He(9191);n.fillStyle="#5f4a36",n.fillRect(0,0,128,256);for(let r=0;r<900;r++){const a=s()*128,o=s()*256,l=8+s()*42,c=s()>.35;n.strokeStyle=c?`rgba(28,18,10,${.18+s()*.35})`:`rgba(160,130,96,${.08+s()*.16})`,n.lineWidth=.8+s()*2.4,n.beginPath(),n.moveTo(a,o),n.bezierCurveTo(a+(s()-.5)*7,o+l*.33,a+(s()-.5)*8,o+l*.66,a+(s()-.5)*5,o+l),n.stroke()}for(let r=0;r<14;r++)n.fillStyle=`rgba(88,102,58,${.12+s()*.14})`,n.beginPath(),n.ellipse(s()*128,s()*256,6+s()*10,12+s()*20,s(),0,Math.PI*2),n.fill();return vn(e,{aniso:2})}function ci({base:i="#7f7b72",rust:t=.55,ribs:e=16,seed:n=1,rustColor:s=[176,86,44],bottomGrime:r=.35}={}){const o=Fe(512,512),l=o.getContext("2d"),c=He(n);if(l.fillStyle=i,l.fillRect(0,0,512,512),e>0){const u=512/e;for(let d=0;d<e;d++){const f=d*u,g=l.createLinearGradient(f,0,f+u,0);g.addColorStop(0,"rgba(0,0,0,0.36)"),g.addColorStop(.22,"rgba(255,255,255,0.16)"),g.addColorStop(.55,"rgba(255,255,255,0.03)"),g.addColorStop(.82,"rgba(0,0,0,0.18)"),g.addColorStop(1,"rgba(0,0,0,0.4)"),l.fillStyle=g,l.fillRect(f,0,u,512)}}for(let u=0;u<26;u++){const d=c()*512,f=c()*512,g=30+c()*90,_=l.createRadialGradient(d,f,0,d,f,g);_.addColorStop(0,c()>.5?"rgba(255,255,255,0.08)":"rgba(0,0,0,0.14)"),_.addColorStop(1,"rgba(0,0,0,0)"),l.fillStyle=_,l.fillRect(d-g,f-g,g*2,g*2)}const h=Math.floor(46*t)+8;for(let u=0;u<h;u++){let f=c()<.45?c()<.5?c()*70:512-c()*70:c()*512,g=c()<.55?512*.55+c()*512*.45:c()*512;const _=10+c()*52,m=He(n*97+u*131);for(let p=0;p<11;p++){const M=m()*Math.PI*2,y=m()*_*.65,x=_*(.2+m()*.45),A=f+Math.cos(M)*y,E=g+Math.sin(M)*y,T=.62+m()*.52,C=s,S=l.createRadialGradient(A,E,0,A,E,x);S.addColorStop(0,`rgba(${Math.min(255,C[0]*T+20)},${Math.min(255,C[1]*T)},${Math.min(255,C[2]*T*.85)},${.5+m()*.35})`),S.addColorStop(.65,`rgba(${C[0]*.55*T},${C[1]*.5*T},${C[2]*.45*T},${.3+m()*.25})`),S.addColorStop(1,"rgba(60,30,18,0)"),l.fillStyle=S,l.beginPath(),l.arc(A,E,x,0,Math.PI*2),l.fill()}}for(let u=0;u<16*t+4;u++){const d=c()*512,f=c()*512*.75,g=24+c()*120,_=l.createLinearGradient(d,f,d,f+g);_.addColorStop(0,`rgba(${s[0]*.75},${s[1]*.55},${s[2]*.4},0.42)`),_.addColorStop(1,"rgba(50,26,16,0)"),l.fillStyle=_,l.fillRect(d,f,1.5+c()*3.5,g)}for(let u=0;u<48;u++){const d=c()*512,f=c()*512,g=10+c()*60,_=(c()-.5)*.9;l.strokeStyle=`rgba(235,230,220,${.08+c()*.2})`,l.lineWidth=.7+c()*1.1,l.beginPath(),l.moveTo(d,f),l.lineTo(d+Math.cos(_)*g,f+Math.sin(_)*g),l.stroke()}if(r>0){const u=l.createLinearGradient(0,368.64,0,512);u.addColorStop(0,"rgba(20,15,10,0)"),u.addColorStop(1,`rgba(20,15,10,${r})`),l.fillStyle=u,l.fillRect(0,0,512,512)}return Ls(l,512,512,c,.09,1600),vn(o,{aniso:4})}function qm(){const t=Fe(256,256),e=t.getContext("2d"),n=He(777);e.fillStyle="#a3a099",e.fillRect(0,0,256,256);for(let s=0;s<42;s++){const r=n()*256,a=n()*256,o=14+n()*55,l=e.createRadialGradient(r,a,0,r,a,o);l.addColorStop(0,n()>.5?"rgba(60,56,50,0.14)":"rgba(235,230,220,0.12)"),l.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=l,e.fillRect(r-o,a-o,o*2,o*2)}for(let s=0;s<9;s++){let r=n()*256,a=n()*256;e.strokeStyle="rgba(35,32,28,0.45)",e.lineWidth=1+n(),e.beginPath(),e.moveTo(r,a);for(let o=0;o<6;o++)r+=(n()-.5)*50,a+=(n()-.5)*50,e.lineTo(r,a);e.stroke()}return Ls(e,256,256,n,.1,2400),vn(t,{aniso:4})}function ic({base:i="#8d8469",seed:t=23,blood:e=0}={}){const s=Fe(256,256),r=s.getContext("2d"),a=He(t);r.fillStyle=i,r.fillRect(0,0,256,256),r.globalAlpha=.1;for(let o=0;o<256;o+=3)r.fillStyle=o%6===0?"#ffffff":"#000000",r.fillRect(o,0,1,256),r.fillRect(0,o,256,1);r.globalAlpha=1;for(let o=0;o<22;o++){const l=a()*256,c=a()*256,h=10+a()*46,u=r.createRadialGradient(l,c,0,l,c,h);u.addColorStop(0,a()>.5?"rgba(30,24,18,0.22)":"rgba(255,245,220,0.12)"),u.addColorStop(1,"rgba(0,0,0,0)"),r.fillStyle=u,r.fillRect(l-h,c-h,h*2,h*2)}for(let o=0;o<4;o++){const l=20+a()*176,c=20+a()*176,h=26+a()*40;r.fillStyle="rgba(40,34,24,0.25)",r.fillRect(l,c,h,h*.8),r.strokeStyle="rgba(220,205,170,0.35)",r.setLineDash([4,4]),r.strokeRect(l+2,c+2,h-4,h*.8-4),r.setLineDash([])}for(let o=0;o<e*9;o++){const l=a()*256,c=a()*256,h=8+a()*34,u=r.createRadialGradient(l,c,0,l,c,h);u.addColorStop(0,`rgba(72,18,12,${.45+a()*.3})`),u.addColorStop(.6,"rgba(52,14,10,0.3)"),u.addColorStop(1,"rgba(40,10,8,0)"),r.fillStyle=u,r.beginPath(),r.arc(l,c,h,0,Math.PI*2),r.fill()}return Ls(r,256,256,a,.06,1e3),vn(s,{aniso:2})}function $m(){const t=Fe(128,128),e=t.getContext("2d"),n=He(808);e.fillStyle="#b7bfa7",e.fillRect(0,0,128,128);for(let s=0;s<65;s++){const r=n()*128,a=n()*128,o=3+n()*16,l=e.createRadialGradient(r,a,0,r,a,o),c=n()>.35;l.addColorStop(0,c?`rgba(60,68,52,${.2+n()*.25})`:`rgba(150,125,125,${.14+n()*.18})`),l.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=l,e.beginPath(),e.arc(r,a,o,0,Math.PI*2),e.fill()}for(let s=0;s<10;s++){let r=n()*128,a=n()*128;e.strokeStyle=`rgba(46,58,58,${.25+n()*.2})`,e.lineWidth=.7+n()*.9,e.beginPath(),e.moveTo(r,a);for(let o=0;o<5;o++)r+=(n()-.5)*26,a+=(n()-.5)*26,e.lineTo(r,a);e.stroke()}for(let s=0;s<7;s++){const r=n()*128,a=n()*128,o=4+n()*12,l=e.createRadialGradient(r,a,0,r,a,o);l.addColorStop(0,"rgba(85,20,16,0.55)"),l.addColorStop(1,"rgba(60,14,12,0)"),e.fillStyle=l,e.beginPath(),e.arc(r,a,o,0,Math.PI*2),e.fill()}return vn(t,{aniso:2})}function Ym(){const t=Fe(256,256),e=t.getContext("2d"),n=He(5150);e.fillStyle="#a9a59d",e.fillRect(0,0,256,256);for(let s=0;s<80;s++){const r=n()*256,a=n()*256,o=8+n()*44,l=e.createRadialGradient(r,a,0,r,a,o);l.addColorStop(0,n()>.45?"rgba(50,48,44,0.22)":"rgba(235,228,215,0.16)"),l.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=l,e.fillRect(r-o,a-o,o*2,o*2)}for(let s=0;s<18;s++){let r=n()*256,a=n()*256;e.strokeStyle=`rgba(30,28,25,${.3+n()*.3})`,e.lineWidth=.8+n()*1.6,e.beginPath(),e.moveTo(r,a);for(let o=0;o<4;o++)r+=(n()-.5)*38,a+=(n()-.5)*38,e.lineTo(r,a);e.stroke()}return Ls(e,256,256,n,.12,2200),vn(t,{aniso:2})}function Zm(){const t=Fe(128,128),e=t.getContext("2d"),n=He(303);e.fillStyle="#7c8467",e.fillRect(0,0,128,128);for(let s=0;s<320;s++){const r=n()*128,a=n()*128,o=4+n()*12,l=n()*Math.PI;e.strokeStyle=n()>.5?`rgba(25,36,22,${.25+n()*.3})`:`rgba(200,205,150,${.12+n()*.2})`,e.lineWidth=1+n()*2,e.beginPath(),e.moveTo(r,a),e.lineTo(r+Math.cos(l)*o,a+Math.sin(l)*o),e.stroke()}return vn(t,{aniso:2})}function sc(i="rgba(255,250,220,1)",t="rgba(255,170,60,0.7)",e="rgba(255,90,20,0)"){const s=Fe(128,128),r=s.getContext("2d"),a=r.createRadialGradient(128/2,128/2,0,128/2,128/2,128/2);a.addColorStop(0,i),a.addColorStop(.28,t),a.addColorStop(1,e),r.fillStyle=a,r.fillRect(0,0,128,128);const o=new Ti(s);return o.colorSpace=Re,o}function jm(){const e=Fe(128,192),n=e.getContext("2d"),s=He(551);n.save(),n.beginPath(),n.moveTo(64,8),n.bezierCurveTo(86,58,118,96,106,142),n.bezierCurveTo(98,176,78,188,64,188),n.bezierCurveTo(44,188,24,172,20,142),n.bezierCurveTo(14,104,46,82,48,56),n.bezierCurveTo(54,74,58,80,64,8),n.closePath(),n.clip();let r=n.createLinearGradient(0,0,0,192);r.addColorStop(0,"rgba(255,120,20,0.55)"),r.addColorStop(.35,"rgba(255,160,40,0.95)"),r.addColorStop(.7,"rgba(255,210,90,1)"),r.addColorStop(1,"rgba(255,240,190,1)"),n.fillStyle=r,n.fillRect(0,0,128,192),r=n.createRadialGradient(64,148,2,64,142,58),r.addColorStop(0,"rgba(255,255,235,1)"),r.addColorStop(.5,"rgba(255,230,140,0.6)"),r.addColorStop(1,"rgba(255,160,40,0)"),n.fillStyle=r,n.fillRect(0,0,128,192);for(let o=0;o<16;o++){const l=34+s()*60,c=70+s()*100;r=n.createRadialGradient(l,c,0,l,c,14+s()*16),r.addColorStop(0,"rgba(255,110,20,0.35)"),r.addColorStop(1,"rgba(255,90,10,0)"),n.fillStyle=r,n.fillRect(l-32,c-32,64,64)}n.restore();const a=new Ti(e);return a.colorSpace=Re,a}function Km(){const t=Fe(128,128),e=t.getContext("2d"),n=e.createRadialGradient(128/2,128/2,4,128/2,128/2,128/2);n.addColorStop(0,"rgba(255,255,255,0.65)"),n.addColorStop(.5,"rgba(255,255,255,0.25)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,e.fillRect(0,0,128,128);const s=new Ti(t);return s.colorSpace=Re,s}function Jm(){const t=Fe(32,32),e=t.getContext("2d"),n=e.createRadialGradient(32/2,32/2,0,32/2,32/2,32/2);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.35,"rgba(220,232,255,0.7)"),n.addColorStop(1,"rgba(180,200,255,0)"),e.fillStyle=n,e.fillRect(0,0,32,32);const s=new Ti(t);return s.colorSpace=Re,s}function Qm(){const t=Fe(32,32),e=t.getContext("2d"),n=e.createRadialGradient(32/2,32/2,0,32/2,32/2,32/2);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.55,"rgba(255,255,255,0.75)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,e.fillRect(0,0,32,32);const s=new Ti(t);return s.colorSpace=Re,s}function tg(){const e=Fe(512,256),n=e.getContext("2d"),s=He(88);n.fillStyle="#2f5a45",n.fillRect(0,0,512,256);for(let r=0;r<240;r++)n.fillStyle=`rgba(${s()>.5?"210,200,160":"30,35,25"},${.03+s()*.1})`,n.beginPath(),n.arc(s()*512,s()*256,2+s()*18,0,Math.PI*2),n.fill();n.strokeStyle="#d9d2b8",n.lineWidth=8,n.strokeRect(14,14,484,228),n.fillStyle="#e6dfc6",n.textAlign="center",n.font='700 66px Impact, "Arial Narrow", sans-serif',n.fillText("ROTWOOD",512/2,104),n.font='700 44px Impact, "Arial Narrow", sans-serif',n.fillText("VALLEY",512/2,152),n.font="600 25px Arial, sans-serif",n.fillText("POP. 214  ·  EST. 1968",512/2,196);for(let r=0;r<14;r++){const a=s()*512,o=s()*256,l=6+s()*24,c=n.createRadialGradient(a,o,0,a,o,l);c.addColorStop(0,"rgba(120,62,32,0.6)"),c.addColorStop(1,"rgba(90,45,24,0)"),n.fillStyle=c,n.fillRect(a-l,o-l,l*2,l*2)}return vn(e,{aniso:4})}function rc(i,{w:t=512,h:e=256,bg:n="#6d5d45",fg:s="#e9e1c9",font:r='700 64px Impact, "Arial Narrow", sans-serif',seed:a=3}={}){const o=Fe(t,e),l=o.getContext("2d"),c=He(a);l.fillStyle=n,l.fillRect(0,0,t,e);for(let u=0;u<e;u+=e/4){l.fillStyle="rgba(0,0,0,0.3)",l.fillRect(0,u,t,3);for(let d=0;d<16;d++){l.strokeStyle=`rgba(0,0,0,${.05+c()*.1})`,l.lineWidth=1+c()*2,l.beginPath();const f=u+6+c()*(e/4-12);l.moveTo(0,f),l.lineTo(t,f+(c()-.5)*8),l.stroke()}}for(let u=0;u<36;u++)l.fillStyle=`rgba(${c()>.5?"240,230,200":"30,22,14"},${.03+c()*.09})`,l.beginPath(),l.arc(c()*t,c()*e,4+c()*26,0,Math.PI*2),l.fill();l.fillStyle=s,l.textAlign="center",l.textBaseline="middle";const h=e/(i.length+.6);i.forEach((u,d)=>{const f=u.size||64;l.font=u.font||r.replace(/\d+px/,`${f}px`),u.color?l.fillStyle=u.color:l.fillStyle=s,l.fillText(u.text??u,t/2,h*(d+.82))});for(let u=0;u<22;u++){const d=c()*t,f=c()*e;l.strokeStyle=`rgba(20,14,10,${.15+c()*.25})`,l.lineWidth=1+c()*2,l.beginPath(),l.moveTo(d,f),l.lineTo(d+(c()-.5)*80,f+(c()-.5)*26),l.stroke()}return vn(o,{aniso:4})}function dr(i,{color:t="#d8d3c4",alpha:e=.72,w:n=512,h:s=160,font:r='700 96px Impact, "Arial Narrow", sans-serif'}={}){const a=Fe(n,s),o=a.getContext("2d"),l=He(i.length*31+7);o.clearRect(0,0,n,s),o.font=r,o.textAlign="center",o.textBaseline="middle",o.fillStyle=t,o.globalAlpha=e,o.fillText(i,n/2,s/2+4),o.globalCompositeOperation="destination-out";for(let h=0;h<420;h++)o.fillStyle=`rgba(0,0,0,${.25+l()*.6})`,o.beginPath(),o.arc(l()*n,l()*s,.6+l()*4.5,0,Math.PI*2),o.fill();o.globalCompositeOperation="source-over";const c=new Ti(a);return c.colorSpace=Re,c.anisotropy=4,c}class ya{constructor(t,{max:e=400,texture:n,blending:s=_i,depthWrite:r=!1,renderOrder:a=4}={}){this.max=e,this.cursor=0,this.pos=new Float32Array(e*3),this.col=new Float32Array(e*3),this.size=new Float32Array(e),this.alpha=new Float32Array(e),this.vel=new Float32Array(e*3),this.life=new Float32Array(e),this.maxLife=new Float32Array(e),this.gravity=new Float32Array(e),this.drag=new Float32Array(e),this.size0=new Float32Array(e),this.size1=new Float32Array(e),this.alpha0=new Float32Array(e),this.alpha1=new Float32Array(e);for(let l=0;l<e;l++)this.pos[l*3+1]=-9999;const o=new Ae;o.setAttribute("position",new Pe(this.pos,3)),o.setAttribute("aColor",new Pe(this.col,3)),o.setAttribute("aSize",new Pe(this.size,1)),o.setAttribute("aAlpha",new Pe(this.alpha,1)),o.boundingSphere=new wi(new D,9999),this.material=new _n({uniforms:{uMap:{value:n},uScale:{value:600},uAdditive:{value:s===tn?1:0}},vertexShader:`
        attribute vec3 aColor;
        attribute float aSize;
        attribute float aAlpha;
        uniform float uScale;
        varying vec3 vColor;
        varying float vAlpha;
        void main() {
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_Position = projectionMatrix * mv;
          gl_PointSize = clamp(aSize * uScale / max(0.2, -mv.z), 1.0, 220.0);
          vColor = aColor;
          vAlpha = aAlpha;
        }
      `,fragmentShader:`
        uniform sampler2D uMap;
        uniform float uAdditive;
        varying vec3 vColor;
        varying float vAlpha;
        void main() {
          vec4 t = texture2D(uMap, gl_PointCoord);
          float a = t.a * vAlpha;
          if (a < 0.008) discard;
          vec3 c = mix(vColor * t.rgb, vColor * t.rgb * a, uAdditive);
          gl_FragColor = vec4(c, a);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `,transparent:!0,depthWrite:r,blending:s}),this.points=new Oo(o,this.material),this.points.frustumCulled=!1,this.points.renderOrder=a,t.add(this.points),this.geo=o,this._c=new J}emit(t,e,n,{count:s=6,color:r=16777215,colorJitter:a=.08,speed:o=2.2,up:l=1.6,spread:c=.4,size:h=.1,sizeEnd:u=null,life:d=.7,lifeJitter:f=.3,gravity:g=9.5,drag:_=.6,alpha:m=1,alphaEnd:p=0,dir:M=null,radius:y=.08,additive:x=!1}={}){this._c.set(r);for(let A=0;A<s;A++){const E=this.cursor;this.cursor=(this.cursor+1)%this.max;const T=Math.random()*Math.PI*2,C=Math.sqrt(Math.random())*y;this.pos[E*3]=t+Math.cos(T)*C,this.pos[E*3+1]=e+(Math.random()-.3)*y,this.pos[E*3+2]=n+Math.sin(T)*C;let S,v,P;if(M){const H=o*(.5+Math.random());S=M.x*H+(Math.random()-.5)*c*2.5,v=M.y*H+Math.random()*l*.6,P=M.z*H+(Math.random()-.5)*c*2.5}else{const H=Math.random()*Math.PI*2,V=o*(.35+Math.random()*.85);S=Math.cos(H)*V*c,P=Math.sin(H)*V*c,v=l*(.35+Math.random()*.9)}this.vel[E*3]=S,this.vel[E*3+1]=v,this.vel[E*3+2]=P;const I=d*(1-f+Math.random()*f*2);this.life[E]=I,this.maxLife[E]=I,this.gravity[E]=g,this.drag[E]=_;const k=1+(Math.random()-.5)*a*2;this.col[E*3]=this._c.r*k,this.col[E*3+1]=this._c.g*k,this.col[E*3+2]=this._c.b*k,this.size0[E]=h,this.size1[E]=u??h,this.alpha0[E]=m,this.alpha1[E]=p,this.size[E]=h,this.alpha[E]=m}}update(t,e,n){const s=e.fov*Math.PI/180;this.material.uniforms.uScale.value=n*.5/Math.tan(s*.5);for(let r=0;r<this.max;r++){if(this.life[r]<=0)continue;if(this.life[r]-=t,this.life[r]<=0){this.pos[r*3+1]=-9999,this.alpha[r]=0;continue}const a=1-this.life[r]/this.maxLife[r],o=Math.exp(-this.drag[r]*t);this.vel[r*3]*=o,this.vel[r*3+1]=this.vel[r*3+1]*o-this.gravity[r]*t,this.vel[r*3+2]*=o,this.pos[r*3]+=this.vel[r*3]*t,this.pos[r*3+1]+=this.vel[r*3+1]*t,this.pos[r*3+2]+=this.vel[r*3+2]*t,this.size[r]=this.size0[r]+(this.size1[r]-this.size0[r])*a,this.alpha[r]=this.alpha0[r]+(this.alpha1[r]-this.alpha0[r])*a}this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.aColor.needsUpdate=!0,this.geo.attributes.aSize.needsUpdate=!0,this.geo.attributes.aAlpha.needsUpdate=!0}}const Xe=new J,ac=new J;function Is(i){return 3.9+Math.sin(i*.055+.2)*4.2+Math.sin(i*.13+.4)*1.15}function eg(i,t){return Math.sin(i*.052+.3)*Math.cos(t*.048-.4)*2+Math.sin(i*.125+1.7)*Math.cos(t*.108-.6)*.85+Math.sin((i+t)*.034+.8)*1.25+(Ms((i+90)*.028,(t+90)*.028,3)-.5)*2.4}function Jc(i,t){let e=eg(i,t);const n=Math.hypot(i-at.base.x,t-at.base.z),s=1-De(15,29,n);e=gn(e,0,s);const r=Math.hypot(i,t),a=De(61,98,r);return e+=a*a*26+a*(Ms((i+20)*.055,(t-15)*.055,3)-.45)*13,e}function kt(i,t){let e=Jc(i,t);const n=Math.hypot(i-at.pond.x,t-at.pond.z),s=1-De(2.4,7.9,n+(Vo(i*.25,t*.25)-.5)*1.2);return e-=s*2.15,e}const Un={grassA:new J(10656878),grassB:new J(8620638),dry:new J(11772275),dirt:new J(10257250),path:new J(11704950),baseDirt:new J(9467992),rock:new J(9801605),highRock:new J(8748919),mud:new J(7100996)};function ng(i,t){const s=new Ai(240,240,156,156);s.rotateX(-Math.PI/2);const r=s.attributes.position,a=new Float32Array(r.count*3);for(let c=0;c<r.count;c++){const h=r.getX(c),u=r.getZ(c),d=kt(h,u);r.setY(c,d);const f=Ms(h*.045+11.3,u*.045-3.1,3),g=Ms(h*.11-7.1,u*.11+5.4,3),_=Vo(h*.9,u*.9);Xe.copy(Un.grassA).lerp(Un.grassB,De(.32,.68,f)),Xe.lerp(Un.dry,De(.52,.8,g)*.62),Xe.lerp(Un.dirt,De(.6,.82,Ms(h*.075+10,u*.075-4,3))*.55);const m=Is(h),p=Math.abs(u-m)+(g-.5)*1.3+(_-.5)*.5,M=(1-De(1.15,2.65,p))*(.82+.18*_);Xe.lerp(Un.path,Ft(M,0,1)*.95);const y=Math.hypot(h-at.base.x,u-at.base.z),x=1-De(7.5,13.5,y+(g-.5)*4.5);Xe.lerp(Un.baseDirt,x*.88);const A=Math.hypot(h-at.pond.x,u-at.pond.z),E=1-De(5.2,9.6,A+(f-.5)*2.2);Xe.lerp(Un.mud,E*.86);const T=Math.hypot(h,u),C=1.4,S=kt(h+C,u)-kt(h-C,u),v=kt(h,u+C)-kt(h,u-C),P=Math.sqrt(S*S+v*v)/(2*C);let I=De(.24,.58,P);I=Math.max(I,De(55,68,T)*.85);const k=De(60,82,T);I=Math.max(I,k*.9),ac.copy(Un.rock).lerp(Un.highRock,De(.45,.8,g+k*.3)),Xe.lerp(ac,Ft(I,0,1));const H=.88+.24*_;a[c*3]=Xe.r*H,a[c*3+1]=Xe.g*H,a[c*3+2]=Xe.b*H}s.setAttribute("color",new Pe(a,3)),s.computeVertexNormals(),s.computeBoundingSphere();const o=new $e({map:t,bumpMap:t,bumpScale:.55,vertexColors:!0,roughness:.97,metalness:0,color:16777215}),l=new fe(s,o);return l.receiveShadow=!0,l.name="terrain",i.add(l),l}function ig(i,t){const e={uSunDir:{value:new D(0,1,0)},uMoonDir:{value:new D(0,1,0)},uZenith:{value:new J(4026271)},uHorizon:{value:new J(15122318)},uGround:{value:new J(8812638)},uSunColor:{value:new J(16767140)},uCloudLit:{value:new J(16769208)},uCloudDark:{value:new J(8549242)},uNight:{value:0},uTime:{value:0}},n=new _n({uniforms:e,side:qe,depthWrite:!1,depthTest:!1,fog:!1,vertexShader:`
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform vec3 uSunDir, uMoonDir, uZenith, uHorizon, uGround, uSunColor, uCloudLit, uCloudDark;
      uniform float uNight, uTime;
      varying vec3 vDir;

      float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123); }
      float noise(vec2 p) {
        vec2 i = floor(p); vec2 f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
                   mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
      }
      float fbm(vec2 p) {
        float v = 0.0; float a = 0.5;
        for (int i = 0; i < 5; i++) { v += a * noise(p); p = p * 2.03 + vec2(13.7, 7.1); a *= 0.5; }
        return v;
      }

      void main() {
        vec3 d = normalize(vDir);
        float h = d.y;
        float up = clamp(h, 0.0, 1.0);
        float sd = max(dot(d, uSunDir), 0.0);

        vec3 col = mix(uHorizon, uZenith, pow(up, 0.43));
        // warm sun-side horizon glow
        col = mix(col, uSunColor * 1.06, exp(-abs(h) * 6.5) * pow(sd, 2.6) * 0.62 * (1.0 - uNight * 0.86));
        if (h < 0.0) col = mix(col, uGround, smoothstep(0.0, -0.17, h));

        // layered cloud deck projected on the dome
        vec2 cp = d.xz / (max(h, 0.02) + 0.22) * 1.1 + vec2(uTime * 0.006, 0.0);
        float f1 = fbm(cp * 1.3 + vec2(4.1, 2.3));
        float f2 = fbm(cp * 3.1 - vec2(1.7, 5.2));
        float cover = smoothstep(0.47, 0.70, f1 * 0.75 + f2 * 0.32);
        float mask = smoothstep(0.012, 0.13, h) * (1.0 - smoothstep(0.58, 0.98, up));
        float lit = pow(sd, 2.3);
        vec3 cCol = mix(uCloudDark, uCloudLit, clamp(0.25 + lit * 0.9 + (f2 - 0.5) * 0.55, 0.0, 1.0));
        col = mix(col, cCol, cover * mask * 0.68);

        // sun: disc + bloom + faint corona
        vec3 sun = uSunColor * (pow(sd, 1800.0) * 26.0 + pow(sd, 160.0) * 1.1 + pow(sd, 28.0) * 0.28 + pow(sd, 6.0) * 0.08);
        col += sun * smoothstep(-0.06, 0.02, uSunDir.y);

        // moon at night
        float md = max(dot(d, uMoonDir), 0.0);
        vec3 moon = vec3(0.72, 0.82, 1.0) * (pow(md, 2800.0) * 12.0 + pow(md, 130.0) * 0.38 + pow(md, 14.0) * 0.07);
        col += moon * uNight;

        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `}),s=new fe(new hn(400,32,18),n);s.frustumCulled=!1,s.renderOrder=-100,i.add(s);const r=850,a=new Float32Array(r*3);for(let h=0;h<r;h++){const u=Math.random()*$t,d=.05+Math.random()*.95,f=Math.sqrt(1-d*d);a[h*3]=Math.cos(u)*f*380,a[h*3+1]=d*380,a[h*3+2]=Math.sin(u)*f*380}const o=new Ae;o.setAttribute("position",new Pe(a,3));const l=new ko({map:t,size:2.1,sizeAttenuation:!1,transparent:!0,opacity:0,depthWrite:!1,blending:tn,color:14411775,fog:!1}),c=new Oo(o,l);return c.frustumCulled=!1,c.renderOrder=-90,i.add(c),{sky:s,stars:c,starMat:l,uniforms:e}}function sg(i,t){const e={uTime:{value:0},uDeep:{value:new J(1847602)},uShallow:{value:new J(4152147)},uSky:{value:new J(9414325)},uSunDir:{value:new D(0,1,0)},uSunColor:{value:new J(16767140)},uFogColor:{value:new J(13152652)},uFogDensity:{value:.01}},n=new _n({uniforms:e,transparent:!0,depthWrite:!1,vertexShader:`
      uniform float uTime;
      varying vec3 vWorld;
      void main() {
        vec3 p = position;
        vec4 wp = modelMatrix * vec4(p, 1.0);
        wp.y += sin(wp.x * 1.6 + uTime * 1.2) * 0.025 + cos(wp.z * 1.9 - uTime * 0.9) * 0.02;
        vWorld = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform float uTime, uFogDensity;
      uniform vec3 uDeep, uShallow, uSky, uSunDir, uSunColor, uFogColor;
      varying vec3 vWorld;
      void main() {
        vec2 p = vWorld.xz;
        float t = uTime;
        float h = sin(p.x * 1.45 + t * 1.1) * 0.5 + sin(p.y * 1.95 - t * 0.8) * 0.38 + sin((p.x + p.y) * 2.9 + t * 1.7) * 0.12;
        float dx = cos(p.x * 1.45 + t * 1.1) * 1.45 * 0.5 + cos((p.x + p.y) * 2.9 + t * 1.7) * 2.9 * 0.12;
        float dz = cos(p.y * 1.95 - t * 0.8) * 1.95 * 0.38 + cos((p.x + p.y) * 2.9 + t * 1.7) * 2.9 * 0.12;
        vec3 n = normalize(vec3(-dx * 0.085, 1.0, -dz * 0.085));
        vec3 viewDir = normalize(cameraPosition - vWorld);
        float fres = pow(1.0 - max(dot(viewDir, n), 0.0), 3.0);
        vec3 col = mix(uDeep, uShallow, 0.5 + 0.5 * h);
        col = mix(col, uSky, clamp(fres * 0.85, 0.0, 0.85));
        float spec = pow(max(dot(reflect(-viewDir, n), uSunDir), 0.0), 110.0);
        col += uSunColor * spec * 2.6;
        float glint = pow(max(dot(reflect(-viewDir, n), uSunDir), 0.0), 14.0);
        col += uSunColor * glint * 0.18;
        float dist = length(cameraPosition - vWorld);
        float fog = 1.0 - exp(-uFogDensity * uFogDensity * dist * dist);
        col = mix(col, uFogColor, clamp(fog, 0.0, 1.0));
        gl_FragColor = vec4(col, 0.9);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `}),s=new Ai(21,21,40,40);s.rotateX(-Math.PI/2);const r=new fe(s,n);return r.position.set(at.pond.x,t,at.pond.z),r.renderOrder=2,i.add(r),{mesh:r,uniforms:e}}function oc(i,t=5){const e=[],n=[];for(let r=0;r<t;r++){const a=i()*Math.PI,o=(i()-.5)*.26,l=(i()-.5)*.26,c=.032+i()*.028,h=.28+i()*.4,u=(i()-.5)*.24,d=(i()-.5)*.24,f=Math.cos(a)*c,g=Math.sin(a)*c,_=o+u,m=l+d;e.push(o-f,0,l-g,o+f,0,l+g,_,h,m),e.push(_,h,m,o+f*.55+u*.4,h*.55,l+g*.55+d*.4,o-f*.55+u*.4,h*.55,l-g*.55+d*.4);for(let p=0;p<6;p++)n.push(0,1,0)}const s=new Ae;return s.setAttribute("position",new se(e,3)),s.setAttribute("normal",new se(n,3)),s}function rg(i,t,e,n=2600){const s=oc(t,6),r=new $e({color:16777215,roughness:1,metalness:0,side:on}),a=new Cr(s,r,n);a.castShadow=!1,a.receiveShadow=!0,a.frustumCulled=!1;const o=new Ee,l=[9869415,11380851,8357721,12035700,9340246,7239760].map(m=>new J(m)),c=(m,p)=>{if(Math.hypot(m-at.base.x,p-at.base.z)<10.5||Math.abs(p-Is(m))<2)return!0;const y=Math.hypot(m-at.pond.x,p-at.pond.z);return y<6.2&&kt(m,p)<e+.05||y<3.2};let h=0,u=0;for(;h<n&&u<n*30;){u++;const m=Math.sqrt(t())*66,p=t()*$t,M=Math.cos(p)*m,y=Math.sin(p)*m;if(c(M,y))continue;const x=kt(M,y);o.position.set(M,x-.02,y),o.rotation.set(0,t()*$t,0);const A=.65+t()*1.15;o.scale.set(A,A*(.75+t()*.7),A),o.updateMatrix(),a.setMatrixAt(h,o.matrix),Xe.copy(l[Math.floor(t()*l.length)]),Xe.multiplyScalar(.85+t()*.3),a.setColorAt(h,Xe),h++}a.count=h,a.instanceMatrix.needsUpdate=!0,a.instanceColor&&(a.instanceColor.needsUpdate=!0),i.add(a);const d=oc(t,4),f=new Cr(d,r.clone(),150);f.castShadow=!1,f.frustumCulled=!1;let g=0,_=0;for(;g<150&&_<4e3;){_++;const m=t()*$t,p=5.2+t()*2.9,M=at.pond.x+Math.cos(m)*p,y=at.pond.z+Math.sin(m)*p,x=kt(M,y);if(x<e-.18||x>e+.55)continue;o.position.set(M,x-.03,y),o.rotation.set(0,t()*$t,0);const A=1.3+t()*1.1;o.scale.set(A*.8,A*1.9,A*.8),o.updateMatrix(),f.setMatrixAt(g,o.matrix),Xe.setHex(t()>.5?9407066:7830096).multiplyScalar(.85+t()*.3),f.setColorAt(g,Xe),g++}return f.count=g,f.instanceMatrix.needsUpdate=!0,f.instanceColor&&(f.instanceColor.needsUpdate=!0),i.add(f),a}function ag(i,t,e=52){const n=new ie(.24,.5,5.2,6),s=[new Qn(2.35,3.4,8),new Qn(1.85,3,8),new Qn(1.25,2.6,8)],r=new $e({color:5916468,roughness:1}),a=new $e({color:16777215,roughness:1,flatShading:!0}),o=new Cr(n,r,e),l=s.map(g=>new Cr(g,a,e));o.castShadow=!0,l.forEach(g=>{g.castShadow=!0,g.receiveShadow=!0});const c=new Ee,h=[5990478,6845012,5464136,7631954,6384207].map(g=>new J(g)),u=[];let d=0,f=0;for(;d<e&&f<e*40;){f++;const g=t()*$t,_=56+t()*27,m=Math.cos(g)*_,p=Math.sin(g)*_;if(Math.abs(p-Is(m))<3.4)continue;const M=kt(m,p),y=.9+t()*.65;u.push({x:m,z:p,r:.75*y});const x=t()*$t;c.position.set(m,M+2.2*y,p),c.rotation.set(0,x,0),c.scale.set(y,y,y),c.updateMatrix(),o.setMatrixAt(d,c.matrix);const A=h[Math.floor(t()*h.length)].clone().multiplyScalar(.85+t()*.3),E=[{y:4.2,x:0,z:0,sx:1},{y:6.1,x:(t()-.5)*.4,z:(t()-.5)*.4,sx:.95},{y:7.8,x:(t()-.5)*.3,z:(t()-.5)*.3,sx:.9}];for(let T=0;T<3;T++){const C=E[T];c.position.set(m+C.x*y,M+C.y*y,p+C.z*y),c.rotation.set(0,x+T*1.1,0),c.scale.set(y*C.sx,y*(.95+T*.05),y*C.sx),c.updateMatrix(),l[T].setMatrixAt(d,c.matrix),l[T].setColorAt(d,A)}d++}return o.count=d,l.forEach(g=>{g.count=d,g.instanceMatrix.needsUpdate=!0,g.instanceColor&&(g.instanceColor.needsUpdate=!0),g.frustumCulled=!1,i.add(g)}),o.instanceMatrix.needsUpdate=!0,o.frustumCulled=!1,i.add(o),u}function og(i,t){const n=new Float32Array(660),s=new Float32Array(220);for(let l=0;l<220;l++)n[l*3]=(Math.random()-.5)*34,n[l*3+1]=.5+Math.random()*6.5,n[l*3+2]=(Math.random()-.5)*34,s[l]=Math.random()*100;const r=new Ae;r.setAttribute("position",new Pe(n,3));const a=new ko({map:t,size:.085,transparent:!0,opacity:.5,depthWrite:!1,color:16769716,blending:tn,sizeAttenuation:!0,fog:!0}),o=new Oo(r,a);return o.frustumCulled=!1,o.renderOrder=3,i.add(o),{points:o,positions:n,seeds:s,count:220}}const yn=(i=0,t=0,e=0)=>new D(i,t,e),fr=new D,lg=new D(0,1,0);function Vt(i,t,e,n=0,s=0,r=0,a=0,o=0,l=0,c=!0,h=!0){const u=new fe(t,e);return u.position.set(n,s,r),u.rotation.set(a,o,l),u.castShadow=c,u.receiveShadow=h,i.add(u),u}function Z(i,t,e,n,s,r,a,o,l=0,c=0,h=0,u=!0,d=!0){return Vt(i,new ge(t,e,n),s,r,a,o,l,c,h,u,d)}function ye(i,t,e,n,s,r,a,o,l=0,c=0,h=0,u=10,d=!0,f=!0){return Vt(i,new ie(t,e,n,u),s,r,a,o,l,c,h,d,f)}function ms(i,t,e,n,s,r=6,a=!0){fr.subVectors(e,t);const o=fr.length(),l=new fe(new ie(n,n,o,r),s);return l.position.copy(t).addScaledVector(fr,.5),l.quaternion.setFromUnitVectors(lg,fr.normalize()),l.castShadow=a,l.receiveShadow=!0,i.add(l),l}function zn(i,t,e,n,s,r,a,o=0,l=0,c=0,h=!1,u=!1){return Vt(i,new Ai(t,e),n,s,r,a,o,l,c,h,u)}function cg(i,t,e,n=.95){const s=new Jn({map:i,color:16777215,transparent:!0,opacity:n,depthWrite:!1,blending:tn,fog:!1}),r=new vi(s);return r.scale.set(t,e,1),r.renderOrder=6,r}function hg(i,t,e){const n=new Bt,s=6.4,r=2.62,a=2.6;Z(n,s,r,a,i.container,0,r/2+.08,0),Z(n,2.98,r-.24,.07,i.containerDoor,-1.52,r/2+.08,a/2+.035),Z(n,2.98,r-.24,.07,i.containerDoor,1.52,r/2+.08,a/2+.035);for(const o of[-2.76,-.62,.62,2.76])ye(n,.035,.035,r-.22,i.metalDark,o,r/2+.08,a/2+.085,0,0,0,6);for(const o of[-1,1])Z(n,.34,.06,.07,i.metalDark,o,1.28,a/2+.095),Z(n,.34,.06,.07,i.metalDark,o,1.5,a/2+.095);for(const o of[-1,1])Z(n,.18,r+.2,.2,i.metalDark,o*(s/2+.02),r/2+.1,a/2+.02),Z(n,.18,r+.2,.2,i.metalDark,o*(s/2+.02),r/2+.1,-a/2-.02),Z(n,.16,.16,a+.16,i.metalDark,o*(s/2+.02),.12,0),Z(n,.16,.16,a+.16,i.metalDark,o*(s/2+.02),r+.1,0);for(const o of[-1,1])Z(n,s+.28,.17,.17,i.metalDark,0,.11,o*(a/2+.03));return Z(n,s+.3,.11,a+.3,i.roof,0,r+.22,0),Z(n,1.1,.52,.8,i.woodDark,1.7,r+.52,.35,0,.25,0),Z(n,.8,.4,.65,i.wood,.55,r+.46,.3,0,-.15,0),ye(n,.2,.2,1.5,i.clothTarp,-1.4,r+.42,-.45,0,0,Math.PI/2,10),t&&zn(n,2.5,.52,new As({map:t,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),.3,2.32,a/2+.075),e&&zn(n,2.4,.95,new As({map:e,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),-s/2-.07,1.45,.1,0,-Math.PI/2,0),Z(n,1.25,1.35,.08,i.woodDark,2.7,.72,a/2+.42,-.24,.1,.02),Z(n,.22,1.7,.06,i.wood,-3.05,.82,a/2+.34,-.18,.2,.1),n}function ug(i,t){const e=new Bt,n=[[-2.85,3.22,-1.9,.2],[2.85,3.22,-1.9,.2],[-2.85,2.66,1.9,.2],[2.85,2.66,1.9,.2]];for(const[r,a,o,l]of n)Z(e,l,a,l,i.woodDark,r,a/2,o,.015,.05,.012);Z(e,6.3,.16,.18,i.woodDark,0,3.12,-1.9),Z(e,6.3,.16,.18,i.woodDark,0,2.56,1.9),Z(e,.16,.16,4.25,i.woodDark,-2.85,2.92,0,.165,0,0),Z(e,.16,.16,4.25,i.woodDark,2.85,2.92,0,.165,0,0),Z(e,6.7,.075,4.75,i.roof,0,2.98,.08,.165,0,0),Z(e,2.2,.05,4.8,i.metalRust,-1.65,3.04,.08,.165,0,.01),Z(e,5.7,2.55,.07,i.metalGrey,0,1.5,-1.96),Z(e,.14,2.8,.14,i.woodDark,.1,1.4,-1.9);const s=i.clothTarp;zn(e,3.9,2.35,s,-2.93,1.56,-.02,0,Math.PI/2,.02,!0,!0),zn(e,1.5,1.35,i.clothTarp,2.87,1.92,-1.2,0,-Math.PI/2,.05,!0,!0);for(let r=0;r<5;r++)Z(e,.05,.05,.06,i.metalDark,-2.9,.62+r*.48,-1.75+r*.86);Z(e,3.1,.11,1.02,i.wood,.25,1.02,-1.2),Z(e,2.95,.07,.86,i.woodDark,.25,.36,-1.2);for(const r of[-1.33,1.33])for(const a of[-.38,.38])Z(e,.11,1,.11,i.woodDark,.25+r,.5,-1.2+a);Z(e,3.1,.8,.06,i.woodDark,.25,1.5,-1.76),Z(e,.06,.5,.04,i.metalGrey,-.75,1.52,-1.71),ye(e,.11,.11,.04,i.metalGrey,-.75,1.82,-1.7,Math.PI/2,0,0,8),Z(e,.42,.2,.045,i.metalGrey,-.15,1.55,-1.71,0,0,.55),Z(e,.07,.36,.045,i.wood,-.15,1.38,-1.7,0,0,.55),Z(e,.5,.07,.04,i.wood,.65,1.64,-1.71),Z(e,.24,.11,.07,i.metalDark,.65,1.65,-1.69),Z(e,.72,.28,.34,i.rustRed,-.85,1.22,-1.32),Z(e,.76,.05,.37,i.metalDark,-.85,1.38,-1.32),Z(e,.3,.05,.07,i.metalDark,-.85,1.43,-1.32),Z(e,.24,.2,.22,i.metalDark,.82,1.18,-1.22),Z(e,.44,.07,.1,i.metalGrey,.82,1.22,-1.08),ye(e,.03,.03,.38,i.metalGrey,.82,1.24,-.92,0,0,Math.PI/2,6),ye(e,.09,.09,.55,i.clothRed,.05,1.13,-1.36,0,0,Math.PI/2,8),ye(e,.055,.075,.3,i.bottle,1.32,1.23,-1.28,0,0,0,8),Z(e,.5,.035,.16,i.metalRust,.1,1.1,-.98,0,.4,0),Z(e,.28,.035,.12,i.metalGrey,.42,1.08,-1.06,0,-.3,0),ye(e,.25,.23,.08,i.wood,1.72,.56,.35,0,0,0,12);for(const[r,a]of[[-.17,-.15],[.17,-.15],[-.17,.15],[.17,.15]])Z(e,.055,.56,.055,i.woodDark,1.72+r,.28,.35+a,r*.22,0,-r*.2);return ye(e,.35,.35,.9,i.woodDark,-2.1,.45,.65,0,0,0,12),ye(e,.365,.365,.07,i.metalDark,-2.1,.25,.65,0,0,0,12),ye(e,.365,.365,.07,i.metalDark,-2.1,.72,.65,0,0,0,12),Z(e,.025,.46,.025,i.metalDark,.9,2.4,1.45,0,0,0,!1),Z(e,.2,.05,.2,i.metalDark,.9,2.17,1.45),Z(e,.17,.24,.17,i.lanternGlass,.9,2.03,1.45,0,0,0,!1),Z(e,.2,.05,.2,i.metalDark,.9,1.89,1.45),e.userData.lanternLocal=yn(.9,2.02,1.45),e.userData.lanternSprite=(()=>{const r=new vi(new Jn({map:t,color:16757854,transparent:!0,opacity:.55,depthWrite:!1,blending:tn,fog:!1}));return r.position.set(.9,2.02,1.45),r.scale.set(1.3,1.3,1),e.add(r),r})(),e}function dg(i){const t=new Bt;ye(t,.43,.43,1,i.drum,0,.5,0,0,0,0,18),Vt(t,new mn(.435,.035,6,20),i.metalDark,0,1,0,Math.PI/2,0,0),Vt(t,new mn(.44,.03,6,20),i.metalDark,0,.28,0,Math.PI/2,0,0),Vt(t,new mn(.44,.03,6,20),i.metalDark,0,.72,0,Math.PI/2,0,0),Vt(t,new bi(.39,18),i.coalBed,0,.955,0,-Math.PI/2,0,0,!1,!1);for(let n=0;n<6;n++){const s=n/6*$t+.2;Z(t,.12,.07,.03,i.emberGlow,Math.cos(s)*.425,.27,Math.sin(s)*.425,0,-s+Math.PI/2,0,!1,!1)}const e=new Ps(.16,0);for(let n=0;n<8;n++){const s=n/8*$t+.3;Vt(t,e,n%2?i.rock:i.rockDark,Math.cos(s)*.68,.07,Math.sin(s)*.68,n*.7,n*1.3,n*.4,!0,!0).scale.set(1.1,.65,.9)}return ye(t,.07,.08,1.25,i.bark,.72,.52,-.25,.38,0,-.5,7),ye(t,.065,.075,1.1,i.barkDark,-.68,.45,.32,.2,0,.6,7),Vt(t,new mn(.1,.022,5,10,Math.PI),i.metalDark,.44,.66,0,0,Math.PI/2,Math.PI/2),t}function fg(i,t){const e=new Bt;Z(e,3.2,.28,3.2,i.concrete,0,.14,0),Z(e,3.6,1.8,.16,i.concrete,0,.9,-1.5);const n=[[-1,-1],[1,-1],[1,1],[-1,1]],s=[.35,2.55,4.75,6.95,9.1],r=c=>1.15-(c-.35)/8.75*.86;for(const[c,h]of n)ms(e,yn(c*1.15,.35,h*1.15),yn(c*.29,9.1,h*.29),.055,i.metalDark);for(let c=0;c<s.length;c++){const h=s[c],u=r(h),d=n.map(([f,g])=>yn(f*u,h,g*u));for(let f=0;f<4;f++)ms(e,d[f],d[(f+1)%4],.032,i.metalGrey,5);if(c<s.length-1){const f=s[c+1],g=r(f);for(let _=0;_<4;_++){const m=yn(n[_][0]*u,h,n[_][1]*u),p=yn(n[(_+1)%4][0]*g,f,n[(_+1)%4][1]*g);ms(e,m,p,.022,i.metalDark,4);const M=yn(n[(_+1)%4][0]*u,h,n[(_+1)%4][1]*u),y=yn(n[_][0]*g,f,n[_][1]*g);ms(e,M,y,.022,i.metalDark,4)}}}Z(e,1.15,.09,1.15,i.metalDark,0,9.15,0),ye(e,.035,.05,2.4,i.metalGrey,0,10.3,0,0,0,0,7);const a=Vt(e,new hn(.44,10,6,0,Math.PI*2,0,Math.PI/2.6),i.metalGrey,.55,8.1,.35,1,.4,.4);a.material=i.metalGrey,ms(e,yn(.25,7.9,.15),yn(.42,8.05,.28),.035,i.metalDark,5);const o=new fe(new hn(.12,10,8),i.emissiveRed);o.position.set(0,11.56,0),e.add(o),e.userData.beacon=o;const l=new $e({map:t,roughness:.8,metalness:.05});return Z(e,2,.92,.08,i.woodDark,0,2.5,1.55,-.08,0,0),zn(e,1.95,.88,l,0,2.5,1.6,-.08,0,0),Z(e,.1,2.1,.1,i.woodDark,-.7,1.05,1.52),Z(e,.1,2.1,.1,i.woodDark,.7,1.05,1.52),e}function pg(i){const t=new Bt;Z(t,3.95,.55,1.62,i.car,0,.86,0),Z(t,3.6,.3,1.5,i.metalDark,0,.52,0),Z(t,1.3,.16,1.5,i.car,1.28,1.2,0,0,0,.025),Z(t,1.95,.72,1.46,i.car,-.28,1.48,0),Z(t,1.78,.09,1.4,i.car,-.28,1.86,0,0,0,-.02),Z(t,.05,.78,1.38,i.glass,.69,1.48,0,0,0,-.5),Z(t,1.5,.46,.04,i.glass,-.3,1.54,.735),Z(t,1.5,.46,.04,i.glass,-.3,1.54,-.735),Z(t,.05,.46,1.34,i.glass,-1.24,1.54,0);for(const s of[-1,1])Z(t,.09,.66,.07,i.car,.42,1.5,s*.73,0,0,.2),Z(t,.1,.68,.07,i.car,-.32,1.5,s*.74),Z(t,.1,.68,.07,i.car,-1.04,1.5,s*.74);Z(t,.14,.18,1.7,i.metalGrey,2.02,.64,0),Z(t,.14,.18,1.7,i.metalGrey,-2.02,.64,0),Z(t,.03,.18,.45,i.woodLight,2.1,.68,0);const e=new ie(.37,.37,.27,14),n=new ie(.18,.18,.285,10);for(const[s,r]of[[-1.22,.82],[-1.22,-.82],[1.25,.82],[1.25,-.82]])Vt(t,e,i.rubber,s,.4,r,Math.PI/2,0,0),Vt(t,n,i.metalRust,s,.386,r,Math.PI/2,0,0);return Z(t,1.5,.05,.08,i.metalDark,-.28,1.97,.52),Z(t,1.5,.05,.08,i.metalDark,-.28,1.97,-.52),Z(t,.75,.36,.55,i.woodDark,-.4,2.14,.05,0,.2,.03),Z(t,1.28,.03,1.3,i.metalRust,1.26,1.29,0,0,0,-.02),Z(t,3.3,.05,.04,i.metalGrey,0,1.02,.82),t}function mg(i,t){const e=new Bt;for(const s of[-.82,.82])ye(e,.055,.065,2.9,i.metalGrey,s,1.45,0,0,0,0,8),ye(e,.13,.16,.18,i.concrete,s,.09,0);Z(e,2.85,1.45,.06,i.metalDark,0,2.18,.02,0,0,.02);const n=new $e({map:t,roughness:.72,metalness:.2});zn(e,2.8,1.4,n,0,2.18,.065,0,0,.02);for(const[s,r]of[[-.7,2.35],[.9,1.85],[.35,2.65]])ye(e,.045,.045,.02,i.metalDark,s,r,.08,Math.PI/2,0,0,8,!1);return e}function gg(i,t){const e=new Bt;for(const s of[-1.85,1.85])Z(e,.24,3.9,.24,i.woodDark,s,1.95,0,0,0,.025),Z(e,.16,2.4,.16,i.woodDark,s,1.15,.65,-.5,0,0);Z(e,4.8,2.05,.14,i.woodDark,0,3.05,.02,0,0,-.02);const n=new $e({map:t,roughness:.9,metalness:.02});return zn(e,4.72,1.98,n,0,3.05,.1,0,0,-.02),Z(e,5.1,.16,.1,i.wood,0,3.82,.02,0,0,-.02),Z(e,4.8,.14,.1,i.wood,0,2.25,.03,0,0,-.02),Z(e,.3,1.1,.07,i.wood,2.55,2.8,.02,0,0,-.35),e}function _g(i){const t=new Bt;ye(t,.13,.19,8,i.poleWood,0,4,0,0,0,0,8),Z(t,.14,.16,2.6,i.poleWood,0,7.35,0),Z(t,.1,.7,.1,i.poleWood,0,7,0,.65,0,0);for(const e of[-1.05,0,1.05])ye(t,.055,.075,.18,i.metalGrey,0,7.52,e,0,0,0,7);return Z(t,.34,.46,.02,i.paper,.04,2.5,.165,0,0,.06,!1,!1),Z(t,.28,.1,.025,i.rustRed,.04,2.62,.17,0,0,.06,!1,!1),t}function vg(i,t=4.2){const e=new Bt,n=Math.max(2,Math.round(t/1.5)+1);for(let s=0;s<n;s++){const r=-t/2+s/(n-1)*t,a=1+s*37%5*.06;Z(e,.14,a,.14,i.woodDark,r,a/2,0,(s*13%3-1)*.05,0,(s*7%3-1)*.06)}return Z(e,t+.2,.13,.07,i.wood,.1,.72,.08,0,0,.035+(Math.round(t)%2?.01:.02)),Z(e,t*.72,.12,.07,i.wood,-t*.1,.38,.085,0,0,-.04),Z(e,t*.6,.1,.06,i.woodDark,t*.24,1.02,.09,0,0,.14),e}function xg(i,t){const e=new Bt;Z(e,.98,.6,.74,i.wood,0,.33,0);for(const s of[-.38,.38]){Z(e,1.04,.09,.06,i.woodDark,0,.07,s),Z(e,1.04,.09,.06,i.woodDark,0,.6,s);for(const r of[-.48,.48])Z(e,.08,.62,.06,i.woodDark,r,.34,s)}for(const s of[-.44,.44])Z(e,.06,.62,.8,i.metalRust,s,.34,0,0,0,0,!0,!0);Z(e,1,.07,.04,i.woodDark,0,.35,.405,0,0,.52),zn(e,.5,.2,new $e({map:t,transparent:!0,roughness:.9}),0,.36,.415);const n=new Bt;return n.position.set(0,.64,-.38),Z(n,1.03,.09,.78,i.woodDark,0,.045,.39),Z(n,1.06,.045,.07,i.metalRust,0,.1,.06),Z(n,1.06,.045,.07,i.metalRust,0,.1,.72),e.add(n),e.userData.lid=n,e}function yg(i){const t=new Bt;return ye(t,.4,.4,1.05,i.drumBlue,0,.525,0,0,0,0,16),Vt(t,new mn(.4,.035,6,20),i.metalDark,0,1.05,0,Math.PI/2,0,0),Vt(t,new mn(.405,.028,6,20),i.metalDark,0,.3,0,Math.PI/2,0,0),Vt(t,new mn(.405,.028,6,20),i.metalDark,0,.75,0,Math.PI/2,0,0),Vt(t,new bi(.34,18),i.waterDark,0,1.045,0,-Math.PI/2,0,0,!1,!1),ye(t,.035,.035,.2,i.metalGrey,0,.36,.44,Math.PI/2,0,0,7),Z(t,.04,.14,.04,i.metalDark,0,.44,.5),Z(t,.13,.035,.04,i.metalDark,0,.51,.5),Vt(t,new bi(.36,16),i.puddle,.05,.025,.35,-Math.PI/2,0,0,!1,!1),t}function Mg(i){const t=new Bt;Vt(t,new bi(.78,18),i.ash,0,.025,0,-Math.PI/2,0,0,!1,!0);const e=new Ps(.17,0);for(let n=0;n<10;n++){const s=n/10*$t;Vt(t,e,n%2?i.rock:i.rockDark,Math.cos(s)*.64,.085,Math.sin(s)*.64,s*1.3,s*.7,n,!0,!0).scale.set(1.15,.68,.9)}for(let n=0;n<5;n++){const s=n/5*Math.PI+.15;ye(t,.075,.085,1.02,n%2?i.bark:i.barkDark,Math.cos(s)*.1,.19+n*.025,Math.sin(s)*.1,Math.PI/2-.3,s,0,7)}return Vt(t,new bi(.26,12),i.coalBed,0,.12,0,-Math.PI/2,0,0,!1,!1),t}function bg(i){const t=new Bt,e=He(9001),n=[-1.36,-.82,-.27,.27,.82,1.36];for(let s=0;s<n.length;s++){const r=1.62+(s%2?.24:.05)+e()*.14,a=.38+e()*.09;Z(t,a,r,.13+e()*.04,s%2?i.wood:i.woodDark,n[s],r/2,(e()-.5)*.06,0,0,(e()-.5)*.08)}Z(t,3.24,.17,.11,i.woodDark,0,.52,.16,0,0,.025),Z(t,3.22,.17,.11,i.wood,0,1.3,.17,0,0,-.03),Z(t,1.55,1.08,.045,i.metalRust,.72,.92,.215,0,0,.05);for(const[s,r]of[[.08,.48],[1.36,.48],[.08,1.36],[1.36,1.36],[.72,.92]])ye(t,.035,.035,.03,i.metalDark,s,r,.25,Math.PI/2,0,0,6,!1);Z(t,3.4,.13,.1,i.woodDark,0,1,-.16,0,0,.38);for(const s of[-1.22,-.15,1.15])ye(t,.015,.07,.55,i.metalGrey,s,1.82,.02,0,0,s*.05,6);return zn(t,.5,.62,i.clothRed,-1.05,1.42,.225,0,0,.08,!0,!1),t}function Qc(i,t,e,{baseY:n=1,scale:s=1,lightDistance:r=15,lightIntensity:a=28}={}){const o=new Jn({map:e,color:16747069,transparent:!0,opacity:.42,depthWrite:!1,blending:tn,fog:!1}),l=new vi(o);l.position.set(0,n+.35*s,0),l.scale.set(3.6*s,3*s,1),l.renderOrder=5,i.add(l);const c=[],h=[[0,.52,0,.74,1.25,.96],[-.16,.34,.06,.48,.86,.82],[.17,.36,-.04,.5,.92,.85],[.02,.28,.16,.42,.74,.8]];for(let d=0;d<h.length;d++){const[f,g,_,m,p,M]=h[d],y=cg(t,m*s,p*s,M);y.position.set(f*s,n+g*s,_*s),i.add(y),c.push({sprite:y,x:f*s,y:n+g*s,z:_*s,sx:m*s,sy:p*s,op:M,phase:d*1.93})}const u=new Rr(16748357,a,r,1.8);return u.position.set(0,n+.65*s,0),i.add(u),{glow:l,flames:c,light:u}}const Yi=(i=0,t=0,e=0)=>new D(i,t,e),pr=new D,Sg=new D(0,1,0);function Ma(i,t,e,n,s,r,a=5){pr.subVectors(e,t);const o=pr.length(),l=new fe(new ie(s,n,o,a),r);return l.position.copy(t).addScaledVector(pr,.5),l.quaternion.setFromUnitVectors(Sg,pr.clone().normalize()),l.castShadow=!0,l.receiveShadow=!0,i.add(l),l}function wg(i,t=Math.random){const e=new Bt,n=(t()-.5)*.06,s=3.5+t()*.7,r=Vt(e,new ie(.2,.42,s,8),i.bark,n*3,s/2,0,n,t()*$t,(t()-.5)*.04);r.receiveShadow=!0;for(let l=0;l<4;l++){const c=l/4*$t+t()*.7;Vt(e,new Qn(.13,.55,5),i.bark,Math.cos(c)*.3,.1,Math.sin(c)*.3,0,-c,1.15)}const a=[{y:3.05,r:2.05,hgt:2.2},{y:4.05,r:1.74,hgt:2.05},{y:5,r:1.38,hgt:1.92},{y:5.88,r:1,hgt:1.68},{y:6.62,r:.62,hgt:1.4}],o=[i.pineA,i.pineB,i.pineC];return a.forEach((l,c)=>{const h=Vt(e,new Qn(l.r*(.9+t()*.22),l.hgt*(.9+t()*.2),9,1),o[(c+Math.floor(t()*2))%3],(t()-.5)*.24,l.y+(t()-.5)*.18,(t()-.5)*.24,0,t()*$t,(t()-.5)*.06);h.receiveShadow=!0}),e}function Eg(i,t=Math.random){const e=new Bt,n=4+t()*.9;Vt(e,new ie(.15,.4,n,7),i.barkDark,0,n/2,0,.03,t()*$t,(t()-.5)*.09);const s=t()>.5?i.barkDark:i.deadWood,r=4+Math.floor(t()*2);for(let a=0;a<r;a++){const o=a/r*$t+t()*1,l=n*(.36+a*.11),c=1.3+t()*1.35,h=.45+t()*.85,u=Math.cos(o)*c,d=Math.sin(o)*c,f=Yi(0,l,0),g=Yi(u,l+h,d);Ma(e,f,g,.12,.045,s,5);const _=1+Math.floor(t()*2);for(let m=0;m<_;m++){const p=.55+t()*.3,M=Yi(u*p,l+h*p,d*p),y=o+(t()>.5?1:-1)*(.5+t()*.6),x=.45+t()*.55;Ma(e,M,Yi(M.x+Math.cos(y)*x,M.y+.25+t()*.45,M.z+Math.sin(y)*x),.04,.012,s,4)}}return Ma(e,Yi(0,n-.1,0),Yi((t()-.5)*.5,n+.6,(t()-.5)*.5),.1,.025,s,5),e}function Tg(i,t=Math.random){const e=new Bt,n=new Ps(1,1),s=n.attributes.position;for(let h=0;h<s.count;h++){const u=s.getX(h),d=s.getY(h),f=s.getZ(h),g=.86+.26*Math.sin(u*5.3+d*3.1+f*7.7+t()*2);s.setXYZ(h,u*g,d*g,f*g)}n.computeVertexNormals();const r=.9+t()*.35,a=.72+t()*.28,o=.85+t()*.3,l=Vt(e,n,i.rock,0,a*.52,0,0,t()*$t,0);l.scale.set(r,a,o),l.receiveShadow=!0;for(let h=0;h<2;h++){const u=t()*$t,d=.26+t()*.2;Vt(e,n,h?i.rock:i.rockDark,Math.cos(u)*(r+.05),d*.42,Math.sin(u)*(o-.05),t(),t()*$t,0).scale.set(d,d*.75,d*.9)}return Vt(e,new Ds(.34,0),i.moss,-r*.45,.05,o*.35,0,t()*$t,0,!1,!0).scale.set(1.3,.28,1),e}function Ag(i,t=Math.random){const e=new Bt,n=t()*$t;Vt(e,new ge(1.55,.055,1.05),i.metalRust,0,.22,0,.09,n,.06),Vt(e,new ge(1.15,.05,.82),i.metalGrey,.18,.36,-.08,-.06,n+.7,.12),Vt(e,new ge(.9,.045,.62),i.rustRed,-.3,.42,.22,.14,n-.5,-.1),Vt(e,new ie(.055,.055,1.55,7),i.metalDark,-.1,.5,.15,Math.PI/2-.22,n+1,.2),Vt(e,new ie(.04,.04,1.15,7),i.metalGrey,.32,.4,-.3,Math.PI/2+.15,n+2.1,.1),Vt(e,new mn(.31,.125,7,14),i.rubber,.42,.29,.32,Math.PI/2-.2,n,.15),Vt(e,new ge(.42,.32,.36),i.metalDark,-.42,.4,-.28,.15,n+.4,.1),Vt(e,new ie(.1,.1,.2,8),i.metalRust,-.42,.6,-.25,0,n,0);for(let s=0;s<3;s++)Vt(e,new ge(.06,.07,.8),i.metalGrey,-.6+s*.15,.36+s*.03,.02,0,n+.3,.06);return e}function Cg(i,t=Math.random){const e=new Bt,n=new Ds(.42,1),s=[],r=6;for(let l=0;l<r;l++){const c=l/r*$t+t()*.4,h=l===0?0:.3+t()*.22,u=.72+t()*.45,d=Vt(e,n,l%3===0?i.bushLeaf:l%3===1?i.pineB:i.pineC,Math.cos(c)*h,.48+(l===0?.3:t()*.32),Math.sin(c)*h,t()*.6,t()*$t,t()*.3);d.scale.set(u,u*.86,u),s.push({m:d,x:d.position.x,y:d.position.y,z:d.position.z,r:.42*u})}for(let l=0;l<3;l++){const c=t()*$t;Vt(e,new ie(.028,.05,.55,5),i.barkDark,Math.cos(c)*.14,.27,Math.sin(c)*.14,(t()-.5)*.5,0,(t()-.5)*.5)}const a=[],o=new hn(.072,7,6);for(let l=0;l<16;l++){const c=s[l%s.length],h=t()*$t,u=(t()-.2)*.9,d=c.x+Math.cos(h)*Math.cos(u)*c.r*.95,f=c.y+Math.sin(u)*c.r*.85,g=c.z+Math.sin(h)*Math.cos(u)*c.r*.95,_=Vt(e,o,i.berry,d,f,g,0,0,0,!1,!1);_.scale.setScalar(.85+t()*.4),a.push(_)}return{group:e,berries:a,leafGeo:n}}function Rg(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Ae;let c=0;for(let h=0;h<i.length;++h){const u=i[h];let d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0;const u=[];for(let d=0;d<i.length;++d){const f=i[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(const h in r){const u=lc(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in a){const u=a[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){const f=[];for(let _=0;_<a[h].length;++_)f.push(a[h][_][d]);const g=lc(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function lc(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){const h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const a=new t(r),o=new Pe(a,e,n);let l=0;for(let c=0;c<i.length;++c){const h=i[c];if(h.isInterleavedBufferAttribute){const u=l/e;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<e;g++){const _=h.getComponent(d,g);o.setComponent(d+u,g,_)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}function Pg(i,t,{keep:e=null}={}){const n=new Map;for(const r of i){if(!r.isMesh||r.userData.noMerge||e&&!e(r))continue;const a=r.material.uuid+(r.castShadow?"c":"n")+(r.receiveShadow?"r":"n");n.has(a)||n.set(a,{material:r.material,geos:[],cast:!1,receive:!1,meshes:[]});const o=n.get(a);o.cast||(o.cast=r.castShadow),o.receive||(o.receive=r.receiveShadow),o.meshes.push(r)}const s=[];for(const r of n.values()){const a=[];for(const c of r.meshes){c.updateMatrix();let h=c.geometry.index?c.geometry.toNonIndexed():c.geometry.clone();h.applyMatrix4(c.matrix);for(const u of Object.keys(h.attributes))["position","normal","uv"].includes(u)||h.deleteAttribute(u);a.push(h)}if(!a.length)continue;const o=a.length===1?a[0]:Rg(a,!1);if(!o){a.forEach(c=>c.dispose());continue}o.computeBoundingSphere(),o.computeBoundingBox();const l=new fe(o,r.material);l.castShadow=r.cast,l.receiveShadow=r.receive,s.push(l)}for(const r of n.values())for(const a of r.meshes)t.remove(a);for(const r of s)t.add(r);return s}function xi(i,t={}){return Pg(i.children.slice(),i,t)}const cc=i=>1-Math.pow(1-Ft(i,0,1),3),hc=new J;new D;const bo=[{x:3,z:-11.1,loot:0},{x:-9.4,z:-8.3,loot:1},{x:-16,z:6.3,loot:2},{x:17.6,z:4.4,loot:3},{x:25.8,z:17.6,loot:4},{x:11,z:-20.4,loot:5}],th=[{x:7.9,z:-6.9},{x:-16.6,z:14.4},{x:12.2,z:4.9}],uc=[["tree",7.6,12.6,1.04],["tree",-5.6,5.6,1.1],["tree",9.4,-3.2,.96],["deadtree",-11.8,6.4,1],["rock",5.2,4.2,1],["rock",-8.4,7.6,.96],["scrap",11.2,4.8,1],["scrap",-9.8,-3.8,1],["bush",-8.6,8.6,1],["bush",12.4,11,1],["bush",-15.6,7.2,1]];function Dg(i){Lg(i),Ig(i),Ug(i),Ng(i),Fg(i)}function Lg(i){const{scene:t,M:e,tex:n}=i,s=hg(e,n.stencilA,n.stencilB);s.position.set(at.container.x,kt(at.container.x,at.container.z),at.container.z),s.rotation.y=at.container.rot,xi(s),t.add(s);for(const u of[-1.9,0,1.9])i.addLocalCollider(s,u,0,1.74,{kind:"container"});const r=ug(e,n.glow);r.position.set(at.shelter.x,kt(at.shelter.x,at.shelter.z),at.shelter.z),r.rotation.y=at.shelter.rot,xi(r),t.add(r),i.addLocalCollider(r,.25,-1.2,1.38,{kind:"shelter"}),i.addLocalCollider(r,-2.85,1.9,.26,{kind:"post"}),i.addLocalCollider(r,2.85,1.9,.26,{kind:"post"}),i.addLocalCollider(r,-2.1,.65,.5,{kind:"shelter"});for(const u of[-1.6,0,1.6])i.addLocalCollider(r,u,-1.95,1,{kind:"shelter"});i.addLocalCollider(r,-2.93,-.7,1.25,{kind:"shelter"}),i.addLocalCollider(r,-2.93,.8,1.25,{kind:"shelter"}),r.updateMatrixWorld(!0);const a=r.localToWorld(r.userData.lanternLocal.clone());i.lanternPos=a,i.lanternSprite=r.userData.lanternSprite,i.lanternLight.position.copy(a);const o=dg(e);o.position.set(at.fireBarrel.x,kt(at.fireBarrel.x,at.fireBarrel.z),at.fireBarrel.z),o.rotation.y=.55,xi(o),t.add(o);const l=Qc(o,n.flame,n.glow,{baseY:1,scale:1.02,lightDistance:17,lightIntensity:32}),c=i.addCollider(at.fireBarrel.x,at.fireBarrel.z,.66,{kind:"firebarrel"}),h={kind:"barrel",x:o.position.x,y:o.position.y,z:o.position.z,radius:7.7,fuel:1/0,maxFuel:1/0,cook:!0,permanent:!0,group:o,visuals:l,phase:.7,smokeTimer:0,emberTimer:0,active:!0,collider:c};i.fires.push(h),i.baseFire=h}function Yn(i){xi(i,{keep:t=>!t.userData.noMerge})}function Ig(i){const{scene:t,M:e,tex:n}=i,s=fg(e,n.towerSign),r=at.radioTower.x,a=at.radioTower.z;s.position.set(r,kt(r,a),a),s.rotation.y=.1;const o=s.userData.beacon;o&&(o.userData.noMerge=!0),Yn(s),t.add(s);const l=new Jn({map:n.glow,color:16726564,transparent:!0,opacity:.4,depthWrite:!1,blending:tn,fog:!1}),c=new vi(l);c.position.copy(o.position),c.scale.set(4.2,4.2,1),c.renderOrder=7,s.add(c),i.beacon={mesh:o,glow:c,mat:l},i.addLocalCollider(s,0,0,1.95,{kind:"tower"});const h=pg(e);h.position.set(at.car.x,kt(at.car.x,at.car.z),at.car.z),h.rotation.y=at.car.rot,Yn(h),t.add(h);for(const A of[-1.05,1.05])i.addLocalCollider(h,A,0,1.18,{kind:"car"});const u=mg(e,n.roadSign),d=6.9,f=2.6;u.position.set(d,kt(d,f),f),u.rotation.y=-.5,Yn(u),t.add(u);for(const A of[-.82,.82])i.addLocalCollider(u,A,0,.24,{kind:"sign"});const g=gg(e,n.billboard),_=-13.6,m=-3.4;g.position.set(_,kt(_,m),m),g.rotation.y=.18,Yn(g),t.add(g);for(const A of[-1.85,1.85])i.addLocalCollider(g,A,-.2,.42,{kind:"billboard"});const p=[-46,-28,-10,8,26,44],M=[],y=new $e({color:1710102,roughness:.85,metalness:.2});for(const A of p){const E=Is(A)+4.7,T=kt(A,E),C=_g(e);C.position.set(A,T,E),Yn(C),t.add(C),i.addCollider(A,E,.32,{kind:"pole"}),M.push({x:A,y:T+7.55,z:E,top:T+7.45})}for(let A=0;A<M.length-1;A++)for(const E of[-1.05,1.05]){const T=M[A],C=M[A+1],S=new D((T.x+C.x)/2,(T.y+C.y)/2-.95,(T.z+C.z)/2+E),v=new Gc([new D(T.x,T.y,T.z+E),S,new D(C.x,C.y,C.z+E)]),P=new fe(new Bo(v,14,.019,3,!1),y);P.castShadow=!1,t.add(P)}const x=[[-11.6,4.5,.4,4.4],[11.9,-2.9,-.5,4.2],[-17.9,-1.2,.95,3.6]];for(const[A,E,T,C]of x){const S=vg(e,C);S.position.set(A,kt(A,E),E),S.rotation.y=T,Yn(S),t.add(S)}}function Ug(i){const t=[],e=(a,o,l)=>t.push({x:a,z:o,d:l});for(const a of bo)e(a.x,a.z,3.2);for(const a of th)e(a.x,a.z,2.9);for(const[,a,o]of uc)e(a,o,2.6);e(at.fireBarrel.x,at.fireBarrel.z,3.6),e(6.9,2.6,3.6),e(-13.6,-3.4,4.8),e(at.car.x,at.car.z,6.2),e(at.radioTower.x,at.radioTower.z,5.6),e(2.5,-7,2.6);for(const[a,o,l,c]of uc)dc(i,a,o,l,{s:c});const n=i.rng,s=(a,o,l)=>{const c=Math.hypot(a,o);if(c>56||c<14||Math.hypot(a-at.base.x,o-at.base.z)<15.5||Math.hypot(a-at.pond.x,o-at.pond.z)<9.2||Math.abs(o-Is(a))<3||kt(a,o)<i.waterLevel+.7)return!1;const u=kt(a+.9,o)-kt(a-.9,o),d=kt(a,o+.9)-kt(a,o-.9);if(Math.hypot(u,d)/1.8>.62)return!1;for(const f of t)if(Math.hypot(a-f.x,o-f.z)<Math.max(l,f.d))return!1;return!0},r=[["tree",18,3.6],["deadtree",6,3.6],["rock",12,2.7],["scrap",8,2.9],["bush",8,2.7]];for(const[a,o,l]of r){let c=0,h=0;for(;c<o&&h<900;){h++;const u=14+Math.sqrt(n())*42,d=n()*$t,f=Math.cos(d)*u,g=Math.sin(d)*u;s(f,g,l)&&(dc(i,a,f,g,{}),e(f,g,l),c++)}}}function Ng(i){const{scene:t,M:e,tex:n}=i;for(let s=0;s<bo.length;s++){const r=bo[s],a=Om[r.loot],o=xg(e,a.label==="Medical Box"?n.crateLabelMed:n.crateLabel),l=kt(r.x,r.z);o.position.set(r.x,l,r.z),o.rotation.y=(s%2?-1:1)*.22+s*.31,t.add(o);const c=i.addCollider(r.x,r.z,.76,{kind:"crate"}),h={type:"crate",label:a.label,x:r.x,z:r.z,y:l,group:o,lid:o.userData.lid,opened:!1,lidT:0,lootDef:a.loot,collider:c,aimActive:!0};c.ref=h,o.traverse(u=>{u.isMesh&&i.registerAim(u,"crate",h)}),i.interactables.push(h)}for(const s of th){const r=yg(e),a=kt(s.x,s.z);r.position.set(s.x,a,s.z),r.rotation.y=Math.atan2(at.base.x-s.x,at.base.z-s.z)+Math.PI;const o=r.children.find(h=>h.isMesh&&h.material===e.waterDark);o&&(o.userData.noMerge=!0),Yn(r),t.add(r);const l=i.addCollider(s.x,s.z,.52,{kind:"barrel"}),c={type:"water",label:"Water Barrel",x:s.x,z:s.z,y:a,group:r,charges:3,maxCharges:3,collider:l,aimActive:!0,waterMesh:o};l.ref=c,r.traverse(h=>{h.isMesh&&i.registerAim(h,"water",c)}),i.interactables.push(c)}}function Fg(i){const{scene:t,M:e}=i,n=new Bt,s=kt(2.6,-7);n.position.set(2.6,s,-7),n.rotation.y=.5;const r=new ie(.115,.12,1.45,7),a=[[-.48,.13],[-.16,.13],[.16,.13],[.48,.13],[-.32,.36],[0,.36],[.32,.36],[-.16,.58],[.16,.58]];for(let o=0;o<a.length;o++){const[l,c]=a[o],h=new fe(r,o%3===0?e.barkDark:e.bark);h.rotation.z=Math.PI/2,h.position.set(o%2*.08-.04,c,l),h.castShadow=!0,h.receiveShadow=!0,n.add(h)}Yn(n),t.add(n),i.addCollider(2.6,-7,.85,{kind:"woodstack"})}function dc(i,t,e,n,s={}){const r=i.rng,a=Fm[t],o=r()*$t;let l,c=[];const h=i.M;if(t==="tree"?l=wg(h,r):t==="deadtree"?l=Eg(h,r):t==="rock"?l=Tg(h,r):t==="scrap"?l=Ag(h,r):t==="bush"&&(l=Cg(h,r).group),xi(l),t==="bush"){c=l.children.filter(m=>m.isMesh&&m.material===h.berry);for(const m of c)m.userData.noMerge=!0}const u=s.s??(t==="tree"?.86+r()*.28:t==="deadtree"?.88+r()*.25:t==="rock"?.88+r()*.26:t==="scrap"?.92+r()*.18:.9+r()*.24),d=kt(e,n);l.position.set(e,d,n),l.rotation.y=o,l.scale.setScalar(u),i.scene.add(l);const f=(t==="tree"?.52:t==="deadtree"?.46:t==="rock"?.9:t==="scrap"?.82:.62)*u,g=i.addCollider(e,n,f,{kind:"node"}),_={kind:t,cfg:a,x:e,z:n,y:d,baseY:d,baseYaw:o,baseScale:u,group:l,hp:a.hp,maxHp:a.hp,state:"alive",active:!0,shake:0,animT:0,respawn:0,phase:r()*$t,berries:c,collider:g};g.ref=_,_.hitMeshes=l.children.filter(m=>m.isMesh);for(const m of _.hitMeshes)i.registerAim(m,"node",_);return i.harvestNodes.push(_),_}function kg(i,t,e,n){const{debris:s,glow:r}=i,a=e?.x??t.x,o=e?.y??t.y+1.2,l=e?.z??t.z;t.kind==="tree"||t.kind==="deadtree"?(s.emit(a,o,l,{count:11,color:11568212,speed:3.6,up:2.2,spread:.8,size:.095,life:.8,gravity:10,radius:.3}),s.emit(a,o+.4,l,{count:9,color:t.kind==="tree"?7305804:7956047,speed:2.6,up:1.2,spread:1,size:.15,life:1.25,gravity:3.5,drag:1.6,radius:.7}),n&&s.emit(t.x,t.y+1.2,t.z,{count:22,color:7635023,speed:4.5,up:2,spread:1.3,size:.18,life:1.5,gravity:3.2,drag:1.3,radius:1.4})):t.kind==="rock"?(s.emit(a,o,l,{count:12,color:10196363,speed:3.8,up:2.2,spread:.8,size:.085,life:.7,gravity:11,radius:.25}),s.emit(a,o,l,{count:5,color:7301730,speed:2.2,up:1.5,spread:.7,size:.16,life:1.1,gravity:6,drag:1,radius:.2})):t.kind==="scrap"?(s.emit(a,o,l,{count:8,color:10447427,speed:3.4,up:2,spread:.8,size:.085,life:.75,gravity:10,radius:.3}),r.emit(a,o,l,{count:12,color:16756821,speed:4.6,up:2.4,spread:.9,size:.065,sizeEnd:.01,life:.55,gravity:6,drag:.8,radius:.15,alpha:1,alphaEnd:.1})):t.kind==="bush"&&(s.emit(a,o,l,{count:9,color:7174732,speed:2.2,up:1.5,spread:.9,size:.11,life:.9,gravity:4.5,drag:1.4,radius:.4}),s.emit(a,o,l,{count:7,color:11676206,speed:2.8,up:1.8,spread:.8,size:.075,life:.9,gravity:10,radius:.3}))}const So={hitNode(i,t,e,n){if(!i||!i.active||i.state!=="alive")return null;const s=i.cfg;i.hp-=t.nodeDamage,i.shake=.26;const r=Math.max(1,Math.round(s.baseYield*t.nodeYield));let a=0,o=!1;if(i.hp<=0){if(o=!0,a=s.bonus,i.active=!1,i.collider.active=!1,i.animT=0,i.kind==="tree"||i.kind==="deadtree")i.state="falling",i.fallYaw=Math.atan2(e.player.pos.x-i.x,e.player.pos.z-i.z),Number.isFinite(i.fallYaw)||(i.fallYaw=i.baseYaw),i.group.rotation.y=i.fallYaw;else if(i.state="depleted",i.kind==="bush")for(const l of i.berries)l.visible=!1}return kg(this,i,n,o),e.audio.harvest(i.kind,o),{item:s.item,count:r,bonusItem:s.bonusItem,bonus:a,depleted:o,name:s.name}},updateNode(i,t,e){const n=i.group;if(i.state==="alive"){i.shake>0&&(i.shake=Math.max(0,i.shake-t),n.rotation.z=Math.sin((.26-i.shake)*68)*.04*(i.shake/.26),i.shake===0&&(n.rotation.z=0));return}if(i.state==="falling"){i.animT+=t;const s=Ft(i.animT/.95,0,1);n.rotation.x=1.36*(s*s),s>=1&&(i.state="fallen",i.animT=0)}else if(i.state==="fallen")i.animT+=t,i.animT>2.4&&(i.state="sinking",i.animT=0);else if(i.state==="sinking"){i.animT+=t;const s=Ft(i.animT/.7,0,1);n.scale.setScalar(Math.max(.02,i.baseScale*(1-s))),n.position.y=i.baseY-s*1,s>=1&&(i.state="gone",n.visible=!1,i.respawn=i.cfg.respawn)}else if(i.state==="depleted"){i.animT+=t;const s=Ft(i.animT/.55,0,1);n.scale.setScalar(Math.max(.02,i.baseScale*(1-s))),n.position.y=i.baseY-s*.35,s>=1&&(i.state="gone",n.visible=!1,i.respawn=i.cfg.respawn)}else if(i.state==="gone"){if(i.respawn-=t,i.respawn<=0&&Math.hypot(e.x-i.x,e.z-i.z)>6.5){i.state="regrow",i.animT=0,i.hp=i.maxHp,n.visible=!0,n.position.set(i.x,i.baseY,i.z),n.rotation.set(0,i.baseYaw,0),n.scale.setScalar(.05);for(const r of i.berries)r.visible=!0}}else if(i.state==="regrow"){i.animT+=t;const s=Ft(i.animT/1.25,0,1),r=i.baseScale*(.08+.92*De(0,1,s));n.scale.setScalar(r),i.collider.active=s>.65,s>=1&&(n.scale.setScalar(i.baseScale),i.state="alive",i.active=!0,i.collider.active=!0)}},openCrate(i){if(!i||i.opened)return null;i.opened=!0,i.aimActive=!1,i.lidT=0;const t={};for(const[n,s]of Object.entries(i.lootDef.loot)){const r=Array.isArray(s)?s[0]+Math.floor(Math.random()*(s[1]-s[0]+1)):s;r>0&&(t[n]=r)}const e=i.y+.55;return this.debris.emit(i.x,e,i.z,{count:12,color:13352344,speed:2.6,up:2.3,spread:.7,size:.085,life:.95,gravity:7.5,drag:1.2,radius:.3}),this.glow.emit(i.x,e,i.z,{count:10,color:16764794,speed:1.8,up:2.2,spread:.7,size:.055,sizeEnd:.01,life:.8,gravity:-.5,drag:1.2,radius:.25,alpha:.9,alphaEnd:.05}),t},useWaterBarrel(i){return!i||i.charges<=0?!1:(i.charges--,i.charges<=0&&(i.aimActive=!1),i.waterMesh&&(i.waterMesh.visible=i.charges>0),this.debris.emit(i.x,i.y+.9,i.z,{count:10,color:9418685,speed:1.2,up:1.6,spread:.5,size:.06,life:.6,gravity:9,radius:.25}),!0)},placeCampfire(i,t){const e=kt(i,t),n=Mg(this.M);n.position.set(i,e,t),n.rotation.y=Math.random()*$t,xi(n),this.scene.add(n);const s=Qc(n,this.tex.flame,this.tex.glow,{baseY:.28,scale:.95,lightDistance:16,lightIntensity:30}),r=this.addCollider(i,t,.64,{kind:"campfire"}),a={kind:"campfire",x:i,y:e,z:t,radius:6.6,fuel:180,maxFuel:180,cook:!0,permanent:!1,group:n,visuals:s,phase:Math.random()*$t,smokeTimer:0,emberTimer:0,active:!0,collider:r};return this.fires.push(a),this.debris.emit(i,e+.25,t,{count:14,color:14267005,speed:3.2,up:1.8,spread:.9,size:.085,life:.7,gravity:8.5,radius:.4}),a},placeBarricade(i,t,e){const n=kt(i,t),s=bg(this.M);s.position.set(i,n,t),s.rotation.y=e,xi(s),this.scene.add(s);const r=this.addCollider(i,t,1.42,{kind:"barricade"}),a={type:"barricade",kind:"barricade",label:"Barricade",x:i,z:t,y:n,rot:e,hp:300,maxHp:300,group:s,collider:r,aimActive:!0,shake:0,dead:!1,deadT:0,removed:!1};r.ref=a;for(const o of s.children)o.isMesh&&this.registerAim(o,"barricade",a);return this.barricades.push(a),a},damageBarricade(i,t,e){!i||i.dead||(i.hp=Math.max(0,i.hp-t),i.shake=.28,this.debris.emit(i.x+(Math.random()-.5)*1.8,i.y+1.1,i.z+(Math.random()-.5)*.3,{count:10,color:10976338,speed:3.2,up:2,spread:.9,size:.09,life:.8,gravity:9.5,radius:.3}),i.hp<=0&&(i.dead=!0,i.aimActive=!1,i.collider.active=!1,i.deadT=0,e?.onBarricadeDestroyed?.(i)))},updateContent(i,t,e,n,s){const r=this,a=r.playerPos||{x:0,z:0};for(const l of r.harvestNodes)r.updateNode(l,i,a);for(const l of r.fires){if(l.fuel!==1/0&&l.fuel>0&&(l.fuel=Math.max(0,l.fuel-i),l.fuel<=0)){l.active=!1;for(const f of l.visuals.flames)f.sprite.visible=!1;l.visuals.glow.visible=!1,l.visuals.light.intensity=0,r.smoke.emit(l.x,l.y+1.2,l.z,{count:14,color:7170146,speed:.4,up:2,spread:.35,size:.4,sizeEnd:2,life:2.6,gravity:-.35,drag:.8,alpha:.4,alphaEnd:0,radius:.3}),r.onFireOut?.(l)}if(!l.active)continue;const c=l.phase,h=.84+.11*Math.sin(t*11.3+c)+.07*Math.sin(t*23.7+c*2.1)+.05*Math.sin(t*37.1+c*.7),u=l.visuals;u.flames.forEach((f,g)=>{const _=f.sprite;_.visible=!0;const m=.9+.16*Math.sin(t*(9+g*1.7)+f.phase+c),p=.86+.28*Math.max(0,Math.sin(t*(10.5+g*1.3)+f.phase*2.2+c));_.scale.set(f.sx*m,f.sy*p,1),_.position.x=f.x+Math.sin(t*7.3+f.phase+c)*.035,_.position.y=f.y+Math.sin(t*12.1+f.phase*1.7+c)*.035,_.material.opacity=f.op*(.82+.2*h)}),u.glow.visible=!0,u.glow.material.opacity=(.2+.14*e.nightAmt)*(.82+.3*h);const d=(l.kind==="barrel"?3.7:3.2)*(.92+.14*h);u.glow.scale.set(d,d*.82,1),u.light.intensity=(6+8*e.dayFactor+30*e.nightAmt)*(.82+.24*h)*(l.kind==="barrel"?1.05:.95),l.smokeTimer-=i,l.smokeTimer<=0&&(l.smokeTimer=.15+Math.random()*.07,hc.setHex(10196364).multiplyScalar(.38+.62*e.dayFactor),r.smoke.emit(l.x+(Math.random()-.5)*.22,l.y+(l.kind==="barrel"?1.25:.66),l.z+(Math.random()-.5)*.22,{count:1,color:hc.getHex(),colorJitter:.04,speed:.25,up:.8*(.7+Math.random()*.6),spread:.35,size:.3,sizeEnd:1.5,life:2.5,lifeJitter:.25,gravity:-.22,drag:.85,alpha:.34+.08*e.nightAmt,alphaEnd:0,radius:.1})),l.emberTimer-=i,l.emberTimer<=0&&(l.emberTimer=.065+Math.random()*.05,r.glow.emit(l.x+(Math.random()-.5)*.35,l.y+(l.kind==="barrel"?1.15:.55),l.z+(Math.random()-.5)*.35,{count:1,color:16748086,speed:1.6,up:1.8,spread:.45,size:.06,sizeEnd:.012,life:.95,lifeJitter:.35,gravity:-.35,drag:.7,alpha:1,alphaEnd:.05,radius:.16}))}const o=r.beacon;if(o){const l=Math.pow(Math.max(0,Math.sin(t*2.5+.5)),6);o.mat.opacity=(.16+e.nightAmt*.84)*(.22+l*.9);const c=3.6+l*1.1;o.glow.scale.set(c,c,1),o.mesh.material.emissiveIntensity=1.2+l*5.5}if(r.lanternLight){const l=.9+.1*Math.sin(t*15.3)+.04*Math.sin(t*31.7);if(r.lanternLight.intensity=(1.2+e.nightAmt*9.5)*l,r.lanternSprite){r.lanternSprite.material.opacity=.1+e.nightAmt*.55*l;const c=1+e.nightAmt*.5;r.lanternSprite.scale.set(c,c,1)}}for(const l of r.interactables)l.type==="crate"&&(l.opened&&l.lidT<1?(l.lidT=Math.min(1,l.lidT+i*2.8),l.lid&&(l.lid.rotation.x=-cc(l.lidT)*1.95)):!l.opened&&l.lid&&(l.lid.rotation.x=0,l.lidT=0));for(const l of r.barricades){if(l.removed)continue;const c=l.group;if(l.shake>0&&(l.shake=Math.max(0,l.shake-i),c.rotation.z=Math.sin((.28-l.shake)*64)*.035*(l.shake/.28),l.shake===0&&(c.rotation.z=0)),l.dead){l.deadT+=i;const h=Ft(l.deadT/.65,0,1);c.rotation.x=-cc(h)*1.35,c.position.y=l.y-h*.18,l.deadT>2.6&&(c.visible=!1,l.removed=!0)}}r.barricades.length>16&&(r.barricades=r.barricades.filter(l=>!l.removed))},resetContent(){const i=this;for(const t of i.fires){if(t.permanent){t.fuel=1/0,t.active=!0;continue}i.scene.remove(t.group),t.collider.active=!1}i.fires=i.fires.filter(t=>t.permanent);for(const t of i.barricades)i.scene.remove(t.group),t.collider.active=!1;i.barricades=[],i.aimMeshes=i.aimMeshes.filter(t=>t.userData.aim&&t.userData.aim.type!=="barricade");for(const t of i.harvestNodes){t.state="alive",t.active=!0,t.hp=t.maxHp,t.shake=0,t.respawn=0,t.group.visible=!0,t.group.position.set(t.x,t.baseY,t.z),t.group.rotation.set(0,t.baseYaw,0),t.group.scale.setScalar(t.baseScale),t.collider.active=!0;for(const e of t.berries)e.visible=!0}for(const t of i.interactables)t.type==="crate"?(t.opened=!1,t.lidT=0,t.aimActive=!0,t.collider.active=!0,t.lid&&(t.lid.rotation.x=0)):t.type==="water"&&(t.charges=t.maxCharges,t.aimActive=!0,t.collider.active=!0,t.waterMesh&&(t.waterMesh.visible=!0))}},fc=new J;class eh{constructor(t){this.scene=t,this.rng=He(20261228),this.colliders=[],this.aimMeshes=[],this.harvestNodes=[],this.interactables=[],this.fires=[],this.barricades=[],this.onFireOut=null,this.time=0,this._buildTextures(),this._buildMaterials(),this.fog=new No(13152652,.011),t.fog=this.fog,this.waterLevel=Jc(at.pond.x,at.pond.z)-1.02,this.terrain=ng(t,this.tex.ground),this.sky=ig(t,this.tex.star),this.water=sg(t,this.waterLevel),rg(t,this.rng,this.waterLevel,2400);const e=ag(t,this.rng,52);for(const n of e)this.addCollider(n.x,n.z,n.r,{kind:"bgTree"});this.dust=og(t,this.tex.particle),this.debris=new ya(t,{max:520,texture:this.tex.particle,renderOrder:4}),this.smoke=new ya(t,{max:300,texture:this.tex.smoke,renderOrder:5}),this.glow=new ya(t,{max:360,texture:this.tex.particle,blending:tn,renderOrder:6}),this._buildLights(),Dg(this)}terrainHeightAt(t,e){return kt(t,e)}isWaterAt(t,e){return Math.hypot(t-at.pond.x,e-at.pond.z)<8.5&&kt(t,e)<this.waterLevel-.02}addCollider(t,e,n,s={}){const r={x:t,z:e,r:n,active:!0,kind:"prop",...s};return this.colliders.push(r),r}addLocalCollider(t,e,n,s,r={}){const a=Math.cos(t.rotation.y),o=Math.sin(t.rotation.y),l=t.position.x+e*a+n*o,c=t.position.z-e*o+n*a;return this.addCollider(l,c,s,r)}registerAim(t,e,n){t.userData.aim={type:e,data:n},this.aimMeshes.push(t)}_buildTextures(){const t=this.tex={};t.ground=Vm(),t.ground.repeat.set(36,36),t.wood=Wm(),t.bark=Xm(),t.rust=ci({base:"#8d8176",rust:.64,ribs:14,seed:11}),t.roof=ci({base:"#98948b",rust:.48,ribs:20,seed:17}),t.container=ci({base:"#5d7b77",rust:.62,ribs:16,seed:23}),t.containerDoor=ci({base:"#55716e",rust:.74,ribs:16,seed:29,bottomGrime:.5}),t.drum=ci({base:"#6d5040",rust:.86,ribs:0,seed:31}),t.drumBlue=ci({base:"#4e6670",rust:.56,ribs:0,seed:37,rustColor:[152,84,46]}),t.car=ci({base:"#7b5140",rust:.92,ribs:0,seed:41,bottomGrime:.5}),t.concrete=qm(),t.clothTarp=ic({base:"#837e64",seed:23}),t.clothRed=ic({base:"#8c4d3a",seed:41,blood:.2}),t.skin=$m(),t.rock=Ym(),t.foliage=Zm(),t.glow=sc(),t.glowBlue=sc("rgba(225,240,255,1)","rgba(120,160,255,0.6)","rgba(60,90,200,0)"),t.flame=jm(),t.smoke=Km(),t.star=Jm(),t.particle=Qm(),t.roadSign=tg(),t.billboard=rc([{text:"QUARANTINE",size:84},{text:"NO EXIT  ·  SECTOR 07",size:38}],{bg:"#5d5c4e",fg:"#dad0b4",seed:5}),t.towerSign=rc([{text:"RESCUE BEACON",size:50},{text:"HOLD OUT UNTIL DAWN",size:30}],{bg:"#374846",fg:"#d8d3c0",seed:9}),t.stencilA=dr("ROTWOOD 07"),t.stencilB=dr("FREIGHT",{alpha:.5}),t.crateLabel=dr("SUPPLY",{color:"#2a2118",alpha:.82,w:256,h:112,font:'700 76px Impact, "Arial Narrow", sans-serif'}),t.crateLabelMed=dr("MED",{color:"#3a1a14",alpha:.86,w:256,h:112,font:'700 86px Impact, "Arial Narrow", sans-serif'})}_buildMaterials(){const t=this.tex,e=s=>new $e(s),n=this.M={};n.wood=e({map:t.wood,bumpMap:t.wood,bumpScale:.035,roughness:.9}),n.woodDark=e({map:t.wood,color:9931390,bumpMap:t.wood,bumpScale:.035,roughness:.93}),n.woodLight=e({map:t.wood,color:16774370,roughness:.88}),n.poleWood=e({map:t.wood,color:8748144,roughness:.96}),n.rustRed=e({color:9059629,roughness:.72,metalness:.25}),n.bark=e({map:t.bark,roughness:1}),n.barkDark=e({map:t.bark,color:9407108,roughness:1}),n.deadWood=e({map:t.bark,color:12038310,roughness:1}),n.pineA=e({map:t.foliage,color:8161119,roughness:1,flatShading:!0}),n.pineB=e({map:t.foliage,color:6714704,roughness:1,flatShading:!0}),n.pineC=e({map:t.foliage,color:9145180,roughness:1,flatShading:!0}),n.bushLeaf=e({map:t.foliage,color:6189392,roughness:1,flatShading:!0}),n.moss=e({color:7238469,roughness:1,flatShading:!0}),n.berry=e({color:11871016,roughness:.42,emissive:3474693}),n.metalDark=e({map:t.rust,color:7828076,metalness:.55,roughness:.68,bumpMap:t.rust,bumpScale:.04}),n.metalGrey=e({map:t.roof,color:11907238,metalness:.58,roughness:.6,bumpMap:t.roof,bumpScale:.04}),n.metalRust=e({map:t.rust,metalness:.45,roughness:.78,bumpMap:t.rust,bumpScale:.05}),n.roof=e({map:t.roof,color:13683649,metalness:.5,roughness:.65,bumpMap:t.roof,bumpScale:.06}),n.container=e({map:t.container,metalness:.4,roughness:.74,bumpMap:t.container,bumpScale:.07}),n.containerDoor=e({map:t.containerDoor,metalness:.45,roughness:.72,bumpMap:t.containerDoor,bumpScale:.07}),n.drum=e({map:t.drum,roughness:.8,metalness:.45}),n.drumBlue=e({map:t.drumBlue,roughness:.7,metalness:.45}),n.car=e({map:t.car,bumpMap:t.car,bumpScale:.06,metalness:.4,roughness:.78}),n.concrete=e({map:t.concrete,bumpMap:t.concrete,bumpScale:.05,roughness:.95}),n.rock=e({map:t.rock,bumpMap:t.rock,bumpScale:.08,roughness:.96,flatShading:!0}),n.rockDark=e({map:t.rock,color:10130572,bumpMap:t.rock,bumpScale:.08,roughness:.96,flatShading:!0}),n.clothTarp=e({map:t.clothTarp,bumpMap:t.clothTarp,bumpScale:.03,roughness:1,side:on}),n.clothRed=e({map:t.clothRed,roughness:1,side:on}),n.rubber=e({color:1776410,roughness:.94}),n.glass=e({color:1516586,roughness:.16,metalness:.4,transparent:!0,opacity:.74}),n.waterDark=e({color:2243125,roughness:.12,metalness:.4}),n.puddle=e({color:2505275,roughness:.08,metalness:.55,transparent:!0,opacity:.78}),n.ash=e({color:2762273,roughness:1}),n.coalBed=e({color:2363144,emissive:16734746,emissiveIntensity:1.4,roughness:.95}),n.emberGlow=e({color:1772551,emissive:16735770,emissiveIntensity:2,roughness:.8}),n.emissiveRed=e({color:3671556,emissive:16723738,emissiveIntensity:3.5,roughness:.4}),n.lanternGlass=e({color:5913368,emissive:16757854,emissiveIntensity:2.3,roughness:.3,transparent:!0,opacity:.9}),n.bottle=e({color:3231802,roughness:.22,metalness:.1,transparent:!0,opacity:.85}),n.paper=e({color:12958366,roughness:.92})}_buildLights(){this.hemi=new Wu(10994399,6969407,1.05),this.scene.add(this.hemi);const t=this.sun=new Rl(16767140,3.1);t.castShadow=!0,t.shadow.mapSize.set(2048,2048);const e=t.shadow.camera;e.left=-36,e.right=36,e.top=36,e.bottom=-36,e.near=1,e.far=145,e.updateProjectionMatrix(),t.shadow.bias=-45e-5,t.shadow.normalBias=.045,this.scene.add(t),this.scene.add(t.target);const n=this.moon=new Rl(9414360,0);this.scene.add(n),this.scene.add(n.target),this.lanternLight=new Rr(16757854,0,10,2),this.scene.add(this.lanternLight)}applyEnv(t,e,n){const s=this.sky;s.sky.position.copy(e.position),s.stars.position.copy(e.position);const r=s.uniforms;r.uSunDir.value.copy(t.sunDir),r.uMoonDir.value.copy(t.moonDir),r.uZenith.value.copy(t.zenith),r.uHorizon.value.copy(t.horizon),r.uGround.value.copy(t.groundColor),r.uSunColor.value.copy(t.sunColor),r.uCloudLit.value.copy(t.cloudLit),r.uCloudDark.value.copy(t.cloudDark),r.uNight.value=t.nightAmt,r.uTime.value=this.time,s.starMat.opacity=Math.pow(t.nightAmt,1.5)*.95,this.fog.color.copy(t.fogColor),this.fog.density=t.fogDensity,this.sun.color.copy(t.sunColor),this.sun.intensity=t.sunIntensity,this.sun.position.copy(n).addScaledVector(t.lightDir,58),this.sun.target.position.copy(n),this.sun.target.updateMatrixWorld(),this.moon.position.copy(n).addScaledVector(t.moonDir,52),this.moon.target.position.copy(n),this.moon.target.updateMatrixWorld(),this.moon.intensity=t.moonIntensity,this.hemi.color.copy(t.hemiSky),this.hemi.groundColor.copy(t.hemiGround),this.hemi.intensity=t.hemiIntensity;const a=this.water.uniforms;a.uTime.value=this.time,a.uDeep.value.setHex(1847602).lerp(fc.setHex(462101),t.nightAmt),a.uShallow.value.setHex(4612954).lerp(fc.setHex(1385267),t.nightAmt),a.uSky.value.copy(t.horizon).lerp(t.zenith,.45),a.uSunDir.value.copy(t.lightDir),a.uSunColor.value.copy(t.sunColor).multiplyScalar(.35+t.dayFactor*.65),a.uFogColor.value.copy(t.fogColor),a.uFogDensity.value=t.fogDensity}updateContent(t,e,n,s,r){So.updateContent.call(this,t,e,n,s,r)}update(t,e,n,s,r,a){this.time=e,this.applyEnv(n,s,r),this.updateContent(t,e,n,s,a);const o=a.domElement.clientHeight||window.innerHeight;if(this.debris.update(t,s,o),this.smoke.update(t,s,o),this.glow.update(t,s,o),this.dust){const{positions:l,seeds:c,count:h}=this.dust,u=s.position.x,d=s.position.y,f=s.position.z;for(let g=0;g<h;g++){let _=l[g*3],m=l[g*3+1],p=l[g*3+2];const M=c[g];_+=t*(.25+M%1*.35),m+=Math.sin(e*.6+M)*t*.12,p+=t*.12*Math.cos(e*.3+M),_-u>17?_-=34:_-u<-17&&(_+=34),p-f>17?p-=34:p-f<-17&&(p+=34),m-d>7.5?m-=7:m-d<-1&&(m+=7),l[g*3]=_,l[g*3+1]=m,l[g*3+2]=p}this.dust.points.geometry.attributes.position.needsUpdate=!0}}reset(){So.resetContent.call(this)}}Object.assign(eh.prototype,So);const Og={walker:[10129014,8030348,9857624,8553591,9207179],runner:[11032648,10112318,11558984],brute:[7038816,6052438]};function gs(i,t,e=2,n=6){return new Dr(i,t,e,n)}class zg{constructor(t,e,n){this.scene=t,this.world=e,this.game=n,this.zombies=[],this.spawnTimer=6,this.elapsed=0;const s=r=>new $e(r);this.baseSkin=s({map:e.tex.skin,color:16777215,roughness:.86}),this.baseShirt=s({map:e.tex.clothTarp,color:16777215,roughness:.95}),this.pants=s({map:e.tex.clothTarp,color:5593950,roughness:.95}),this.boots=s({color:2564895,roughness:.9}),this.dark=s({color:2757906,roughness:.85}),this.blood=s({color:5444623,roughness:.62}),this.eyeMats={};for(const r of Object.keys(xa))this.eyeMats[r]=new As({color:xa[r].eye,toneMapped:!1,fog:!1});this.geo={torso:gs(.255,.38,3,8),pelvis:new ge(.43,.25,.27),neck:new ie(.075,.09,.14,7),head:new Ds(.212,1),eye:new hn(.034,6,5),mouth:new ge(.11,.045,.05),upperArm:gs(.075,.23,2,6),lowerArm:gs(.062,.23,2,6),hand:new hn(.078,6,5),thigh:gs(.096,.23,2,6),shin:gs(.08,.24,2,6),foot:new ge(.16,.1,.29),rag:new ge(.17,.36,.035),bloodPatch:new hn(.09,6,5)},this.tmpV=new D}_part(t,e,n,s,r,a,o=1,l=1,c=1,h=0,u=0,d=0,f=null,g=!1){const _=new fe(t,e);return _.position.set(s,r,a),_.scale.set(o,l,c),_.rotation.set(h,u,d),_.castShadow=!0,_.receiveShadow=!0,f&&(_.userData.part=f),g&&(_.userData.hitTarget=!0),n.add(_),_}spawn(t,e,n,s={}){const r=xa[t],a=this.baseSkin.clone();a.color.setHex(s.skinColor||(t==="walker"?12963762:t==="runner"?14210754:11187100));const o=this.baseShirt.clone(),l=Og[t];o.color.setHex(l[Math.floor(Math.random()*l.length)]);const c=this.eyeMats[t],h=this.geo,u=new Bt,d=new Bt;u.add(d);const f=this._part(h.torso,o,d,0,1.24,0,1.08,1,.72,0,0,0,"torso",!0);this._part(h.pelvis,this.pants,d,0,.9,0,1,1,1,0,0,0,"pelvis",!0),this._part(h.rag,o,d,-.14,.79,.12,1,.9+Math.random()*.5,1,.12,.2,.1),this._part(h.rag,o,d,.15,.8,.1,1,.8+Math.random()*.5,1,.1,-.25,-.08),this._part(h.rag,o,d,.02,.8,-.14,1.15,.85+Math.random()*.4,1,-.12,0,.04),this._part(h.rag,o,d,-.2,.83,-.04,.9,.8,1,0,1.2,-.15),this._part(h.bloodPatch,this.blood,f,.08,.02,.2,.9,1.5,.25,0,0,.25),this._part(h.bloodPatch,this.blood,f,-.06,-.2,.19,.65,.8,.22,0,0,-.2),this._part(h.neck,a,d,0,1.66,.01,1,1,1);const g=new Bt;g.position.set(0,1.77,.03),d.add(g);const _=this._part(h.head,a,g,0,.08,0,.94,1.12,.95,0,0,0,"head",!0);_.rotation.set(.08,0,.05),this._part(h.mouth,a,g,0,.19,.155,1.35,1,1.4,.2,0,0),this._part(h.mouth,this.dark,g,0,.015,.197,1,.85,.5,.18,0,0),this._part(h.eye,c,g,-.076,.115,.185,1,.8,.6),this._part(h.eye,c,g,.076,.115,.185,1,.8,.6);const m=new Bt;m.position.set(-.335,1.52,0),d.add(m),this._part(h.upperArm,o,m,0,-.2,0,1.1,1,1,0,0,0,null,!0);const p=new Bt;p.position.set(0,-.39,0),m.add(p),this._part(h.lowerArm,a,p,0,-.18,0,1,1,1,0,0,0,null,!0),this._part(h.hand,a,p,0,-.385,.01,.95,1.15,.8);const M=new Bt;M.position.set(.335,1.52,0),d.add(M),this._part(h.upperArm,o,M,0,-.2,0,1.1,1,1,0,0,0,null,!0);const y=new Bt;y.position.set(0,-.39,0),M.add(y),this._part(h.lowerArm,a,y,0,-.18,0,1,1,1,0,0,0,null,!0),this._part(h.hand,a,y,0,-.385,.01,.95,1.15,.8);const x=v=>{const P=new Bt;P.position.set(v*.145,.88,0),d.add(P),this._part(h.thigh,this.pants,P,0,-.21,0,1.05,1,1,0,0,0,"leg",!0);const I=new Bt;return I.position.set(0,-.43,0),P.add(I),this._part(h.shin,a,I,0,-.2,0,.95,1,.95,0,0,0,"leg",!0),this._part(h.foot,this.boots,I,0,-.42,.06,1,1,1),{hip:P,knee:I}},A=x(-1),E=x(1),T=t==="brute"?1.14:1;u.scale.set(r.scale*T,r.scale,r.scale*(t==="brute"?1.08:1));const C=kt(e,n);u.position.set(e,C,n),u.rotation.y=s.yaw??Math.random()*$t;const S={type:t,cfg:r,alive:!0,removed:!1,root:u,body:d,head:g,headMesh:_,torso:f,armL:m,armR:M,foreL:p,foreR:y,legL:A,legR:E,skinMat:a,shirtMat:o,eyeMat:c,x:e,z:n,y:C,yaw:u.rotation.y,radius:r.radius,hp:r.hp*(s.hpMul||1),maxHp:r.hp*(s.hpMul||1),state:"wander",attackT:0,attackHit:!1,attackCd:0,barAttackT:0,blockBar:null,phase:Math.random()*$t,chaseTimer:0,wanderTarget:null,wanderTimer:0,idleTimer:Math.random()*2,hitFlash:0,staggerT:0,knock:new D,deadT:0,groanTimer:2+Math.random()*8,moving:!1,moveAmt:0,animAttack:0,hitMeshes:[],homeX:e,homeZ:n,onFire:0};return d.traverse(v=>{v.isMesh&&v.userData.hitTarget&&(v.userData.zombie=S,S.hitMeshes.push(v))}),this.scene.add(u),this.zombies.push(S),S}reset(){for(const t of this.zombies)this.scene.remove(t.root),t.skinMat.dispose(),t.shirtMat.dispose();this.zombies=[],this.spawnTimer=7;for(const t of km)this.spawn(t.type,t.x,t.z)}get aliveCount(){let t=0;for(const e of this.zombies)e.alive&&t++;return t}getHitMeshes(){const t=[];for(const e of this.zombies)if(e.alive)for(const n of e.hitMeshes)t.push(n);return t}alertNoise(t,e,n){for(const s of this.zombies)s.alive&&Math.hypot(s.x-t,s.z-e)<n&&(s.chaseTimer=Math.max(s.chaseTimer,10))}pickType(t){return t.night?t.day>=2?ur({walker:.52,runner:.28,brute:.2}):ur({walker:.72,runner:.28}):t.day>=2?ur({walker:.7,runner:.2,brute:.1}):ur({walker:.82,runner:.18})}findSpawnPoint(t,e,n){for(let s=0;s<28;s++){const r=Math.random()*$t,a=e+Math.random()*(n-e),o=t.x+Math.cos(r)*a,l=t.z+Math.sin(r)*a;if(Math.hypot(o,l)>at.playRadius-2||Math.hypot(o-at.pond.x,l-at.pond.z)<8.8||Math.abs(l-(3.9+Math.sin(o*.055+.2)*4.2+Math.sin(o*.13+.4)*1.15))<1.8)continue;let c=!1;for(const h of this.world.colliders)if(h.active&&Math.hypot(o-h.x,l-h.z)<h.r+.9){c=!0;break}if(!c)return{x:o,z:l}}return null}spawnAtPlayerRing(t,e,n,s){const r=this.findSpawnPoint(e,n,s);return r?this.spawn(t,r.x,r.z):null}spawnWave(t,e,n,s=17,r=27){let a=0;for(let o=0;o<t;o++){const l=this.pickType(n),c=this.spawnAtPlayerRing(l,e,s,r);c&&(c.chaseTimer=6,a++)}return a}removeZombie(t){this.scene.remove(t.root),t.skinMat.dispose(),t.shirtMat.dispose();const e=this.zombies.indexOf(t);e>=0&&this.zombies.splice(e,1)}update(t,e,n,s){this.elapsed=e;const a=s.player.pos;if(s.state==="playing"){this.spawnTimer-=t;const l=13+Math.min(3,(n.day-1)*2),c=n.night?l:7;if(this.spawnTimer<=0&&(this.spawnTimer=n.night?4.2+Math.random()*1.8:9+Math.random()*3,this.aliveCount<c)){const h=this.pickType(n),u=this.spawnAtPlayerRing(h,a,27,n.night?42:38);u&&n.night&&(u.chaseTimer=2)}}const o=1+n.nightAmt*.08;for(let l=this.zombies.length-1;l>=0;l--){const c=this.zombies[l];this._updateZombie(c,t,e,n,s,o),c.removed&&this.removeZombie(c)}}_updateZombie(t,e,n,s,r,a){const o=t.cfg,l=r.player,c=t.root;if(t.hitFlash>0){t.hitFlash=Math.max(0,t.hitFlash-e*4.2);const v=t.hitFlash*t.hitFlash;t.skinMat.emissive.setHex(16734762),t.shirtMat.emissive.setHex(16730656),t.skinMat.emissiveIntensity=v*2.3,t.shirtMat.emissiveIntensity=v*1.6}if(!t.alive){t.deadT+=e;const v=Ft(t.deadT/.72,0,1);c.rotation.x=-1.48*(v*v);const P=kt(t.x,t.z);if(t.deadT>2.7){const I=Ft((t.deadT-2.7)/1.7,0,1);c.position.y=P-I*I*1.25,I>=1&&(t.removed=!0)}return}const h=l.pos.x-t.x,u=l.pos.z-t.z,d=Math.hypot(h,u)||1e-4,f=h/d,g=u/d;if(t.staggerT>0){t.staggerT-=e,this._applyMotion(t,e,!1,0,0,0,r),this._animate(t,e,n,0,0,!0);return}t.attackCd=Math.max(0,t.attackCd-e);const _=s.night?1.28:.72,m=o.detect*_*(l.sprinting?1.3:1)*(l.crouching?.7:1)*(l.torchLit?1.15:1);d<m&&(t.chaseTimer=4.5),t.chaseTimer>0&&(t.chaseTimer-=e);const p=t.chaseTimer>0;let M=0,y=0,x=0,A=f,E=g,T=!1,C=0;if(t.blockBar=null,p){if(d>1.8)for(const v of this.world.barricades){if(v.dead||v.removed)continue;const P=v.x-t.x,I=v.z-t.z,k=Math.hypot(P,I)||1e-4;if(k<2.75&&P/k*f+I/k*g>.45){t.blockBar=v;break}}if(t.blockBar){const v=t.blockBar;A=v.x-t.x,E=v.z-t.z,t.barAttackT+=e;const P=1.15;C=t.barAttackT%P/P,T=!0,t.animAttack=1,t.barAttackT>=P&&(t.barAttackT-=P,this.world.damageBarricade(v,o.damage*1.25,r),r.audio.zAttack()),t.state="chase",this._applyMotion(t,e,!1,0,0,0,r),this._animate(t,e,n,0,C,!1,!0);return}t.barAttackT=0,t.state==="attack"?(t.attackT+=e,A=h,E=u,T=!0,C=Ft(t.attackT/(o.windup+.3),0,1),!t.attackHit&&t.attackT>=o.windup&&(t.attackHit=!0,d<=o.attackRange+.8&&r.hurtPlayer(o.damage,t),r.audio.zAttack()),t.attackT>=o.windup+.34&&(t.state="chase",t.attackT=0,t.attackHit=!1,t.attackCd=o.attackCooldown)):d<=o.attackRange&&t.attackCd<=0?(t.state="attack",t.attackT=0,t.attackHit=!1,T=!0,C=0):(t.state="chase",d>o.attackRange*.82&&(M=o.speed*a*(t.type==="runner"&&s.night?1.04:1),y=f,x=g))}else if(t.state="wander",t.wanderTimer>0){if(t.wanderTimer-=e,t.wanderTarget){const v=t.wanderTarget.x-t.x,P=t.wanderTarget.z-t.z,I=Math.hypot(v,P);I>.8?(y=v/I,x=P/I,A=y,E=x,M=o.speed*.28):t.wanderTimer=0}}else if(t.idleTimer-=e,t.idleTimer<=0){const v=Math.random()*$t,P=2.5+Math.random()*6,I=t.homeX+Math.cos(v)*P,k=t.homeZ+Math.sin(v)*P,H=Math.hypot(I-at.pond.x,k-at.pond.z);t.wanderTarget={x:I,z:k},t.wanderTimer=H<7?0:4+Math.random()*4,t.idleTimer=2.5+Math.random()*4.5}const S=Math.atan2(A,E);if(t.yaw=Bm(t.yaw,S,p?9:4,e),c.rotation.y=t.yaw,M>0){let v=0,P=0;for(const k of this.zombies){if(k===t||!k.alive)continue;const H=t.x-k.x,V=t.z-k.z,X=Math.hypot(H,V),j=t.radius+k.radius+.35;if(X<j&&X>.001){const G=(j-X)*1.5;v+=H/X*G,P+=V/X*G}}y+=v,x+=P;const I=Math.hypot(y,x)||1;y/=I,x/=I}if(this._applyMotion(t,e,M>0,y*M,x*M,0,r),t.moving=M>0,t.moveAmt=jt(t.moveAmt,M>0?Ft(M/o.speed,.35,1.2):0,8,e),t.animAttack=T&&!t.blockBar&&t.state==="attack"?1:0,this._animate(t,e,n,C,t.moveAmt,!1,!1,T&&t.state==="attack"),t.groanTimer-=e,t.groanTimer<=0&&(t.groanTimer=5+Math.random()*8,d<30)){const v=Math.cos(l.yaw),P=-Math.sin(l.yaw),I=Ft(((t.x-l.pos.x)*v+(t.z-l.pos.z)*P)/15,-1,1);r.audio.groan(t.type,I,d>15)}}_applyMotion(t,e,n,s,r,a,o){const l=this.world;t.x+=(s+t.knock.x)*e,t.z+=(r+t.knock.z)*e,t.knock.multiplyScalar(Math.exp(-7*e));const c=t.radius,h=l.colliders;for(let M=0;M<h.length;M++){const y=h[M];if(!y.active)continue;const x=t.x-y.x,A=t.z-y.z,E=y.r+c*.85,T=x*x+A*A;if(T<E*E){const C=Math.sqrt(T)||1e-4;t.x=y.x+x/C*E,t.z=y.z+A/C*E}}const u=t.x-o.player.pos.x,d=t.z-o.player.pos.z,f=Math.hypot(u,d),g=c*.9+.3;f<g&&f>1e-4&&(t.x=o.player.pos.x+u/f*g,t.z=o.player.pos.z+d/f*g);const _=Math.hypot(t.x,t.z),m=at.playRadius+3;_>m&&(t.x=t.x/_*m,t.z=t.z/_*m);const p=kt(t.x,t.z);t.y=jt(t.y,p,14,e),t.root.position.set(t.x,t.y,t.z)}_animate(t,e,n,s,r,a,o=!1,l=!1){t.cfg;const c=t.body,h=t.phase+(t._walkPhase=(t._walkPhase||0)+e*(2.6+r*5.4)),u=r,d=Math.sin(h),f=.62*u;t.legL.hip.rotation.x=jt(t.legL.hip.rotation.x,d*f+.04,14,e),t.legR.hip.rotation.x=jt(t.legR.hip.rotation.x,-d*f+.04,14,e),t.legL.knee.rotation.x=jt(t.legL.knee.rotation.x,Math.max(0,-d*.78*u)+.08*u+.04,14,e),t.legR.knee.rotation.x=jt(t.legR.knee.rotation.x,Math.max(0,d*.78*u)+.08*u+.04,14,e);const g=Math.abs(Math.sin(h))*.045*u,_=t.type==="runner"?.24:t.type==="brute"?.12:.09;let m=0;t.state==="attack"?m=Math.sin(Ft(s,0,1)*Math.PI)*.26:o&&(m=Math.sin(Ft(s,0,1)*Math.PI)*.14),c.position.y=jt(c.position.y,g-(t.staggerT>0?.03:0),12,e),c.rotation.x=jt(c.rotation.x,_+m+(t.staggerT>0?-.2:0),10,e),c.rotation.z=jt(c.rotation.z,d*.055*u+Math.sin(n*1.3+t.phase)*.02,8,e);let p=-1.13+Math.sin(h)*.08*u,M=-1.13-Math.sin(h)*.08*u;if(l||o){const x=Ft(s,0,1),A=t.type==="brute"?.42:.34;if(x<A){const E=x/A;p=M=gn(-1.13,-2.5,E*E)}else{const E=Ft((x-A)/(1-A),0,1);p=M=gn(-2.5,-.42,Math.min(1,E*1.7))}}else a&&(p=-.7,M=-.9);t.type==="brute"?(t.armL.rotation.z=jt(t.armL.rotation.z,-.28+Math.sin(h*.5)*.05,8,e),t.armR.rotation.z=jt(t.armR.rotation.z,.28-Math.sin(h*.5)*.05,8,e)):(t.armL.rotation.z=jt(t.armL.rotation.z,-.13,8,e),t.armR.rotation.z=jt(t.armR.rotation.z,.13,8,e)),t.armL.rotation.x=jt(t.armL.rotation.x,p+Math.sin(n*2.1+t.phase)*.04,16,e),t.armR.rotation.x=jt(t.armR.rotation.x,M+Math.sin(n*2.4+t.phase+1.1)*.04,16,e);const y=t.type==="runner"?-.55:-.22;t.foreL.rotation.x=jt(t.foreL.rotation.x,y+Math.sin(n*3+t.phase)*.06,10,e),t.foreR.rotation.x=jt(t.foreR.rotation.x,y+Math.sin(n*3.3+t.phase+.7)*.06,10,e),t.foreL.rotation.z=-.06,t.foreR.rotation.z=.06,t.head.rotation.y=Math.sin(n*2.1+t.phase*1.7)*.16+(t.type==="runner"?Math.sin(n*6.3+t.phase)*.1:0),t.head.rotation.z=Math.sin(n*1.6+t.phase*.6)*.09,t.head.rotation.x=Math.sin(n*2.9+t.phase)*.05+(t.type==="runner"?-.12:0)}}const Zt={dayZenith:new J(4026271),dayHorizon:new J(15122318),dayFog:new J(13152652),dayGround:new J(8812638),dayHemiSky:new J(10994399),dayHemiGround:new J(6969407),daySun:new J(16767140),dayCloudLit:new J(16769208),dayCloudDark:new J(8549242),goldZenith:new J(5139856),goldHorizon:new J(16034397),goldFog:new J(13671013),goldGround:new J(8414796),goldHemiSky:new J(14855548),goldHemiGround:new J(6047282),goldSun:new J(16756835),goldCloudLit:new J(16757356),goldCloudDark:new J(6968672),nightZenith:new J(330260),nightHorizon:new J(1319219),nightFog:new J(988964),nightGround:new J(658965),nightHemiSky:new J(3360619),nightHemiGround:new J(1381135),nightSun:new J(8361666),nightCloudLit:new J(3951459),nightCloudDark:new J(1120549)};function ba(){return{elapsed:0,hour:cn.startHour,day:1,night:!1,dayFactor:1,nightAmt:0,justNightfall:!1,sunDir:new D(0,1,0),lightDir:new D(0,1,0),moonDir:new D(0,1,0),sunColor:new J,zenith:new J,horizon:new J,fogColor:new J,groundColor:new J,hemiSky:new J,hemiGround:new J,cloudLit:new J,cloudDark:new J,sunIntensity:3,moonIntensity:0,hemiIntensity:1,fogDensity:.01,exposure:1.05,lightWarmth:.5}}function Nn(i,t,e,n){return i.copy(t).lerp(e,n),i}function Sa(i,t){i.elapsed=t;const e=cn.startHour+t/cn.dayLength*24;i.day=Math.floor(e/24)+1,i.hour=(e%24+24)%24,i.night=i.hour>=cn.nightStart||i.hour<cn.nightEnd;const n=(i.hour-6)/12*Math.PI,s=Math.sin(n),r=Math.cos(n),a=De(-.3,.08,s);i.dayFactor=a,i.nightAmt=1-a;const o=Ft(1-De(.06,.62,Math.max(s,0)),0,1);i.lightWarmth=o;const l=s>0?.055+.54*Math.pow(s,2.2):s*.42;i.sunDir.set(r*.9,l,-.7-.14*r).normalize(),i.lightDir.set(r*.9,Math.max(l,.14)+.06,-.7-.14*r).normalize(),i.moonDir.set(-r*.75,Math.max(-s,.22)+.2,.55+.1*r).normalize(),o>0?(Nn(i.zenith,Zt.dayZenith,Zt.goldZenith,o*.75),Nn(i.horizon,Zt.dayHorizon,Zt.goldHorizon,o*.88),Nn(i.fogColor,Zt.dayFog,Zt.goldFog,o*.82),Nn(i.groundColor,Zt.dayGround,Zt.goldGround,o*.8),Nn(i.hemiSky,Zt.dayHemiSky,Zt.goldHemiSky,o*.85),Nn(i.hemiGround,Zt.dayHemiGround,Zt.goldHemiGround,o*.8),Nn(i.sunColor,Zt.daySun,Zt.goldSun,o*.95),Nn(i.cloudLit,Zt.dayCloudLit,Zt.goldCloudLit,o*.9),Nn(i.cloudDark,Zt.dayCloudDark,Zt.goldCloudDark,o*.8)):(i.zenith.copy(Zt.dayZenith),i.horizon.copy(Zt.dayHorizon),i.fogColor.copy(Zt.dayFog),i.groundColor.copy(Zt.dayGround),i.hemiSky.copy(Zt.dayHemiSky),i.hemiGround.copy(Zt.dayHemiGround),i.sunColor.copy(Zt.daySun),i.cloudLit.copy(Zt.dayCloudLit),i.cloudDark.copy(Zt.dayCloudDark));const c=1-a;return i.zenith.lerp(Zt.nightZenith,c),i.horizon.lerp(Zt.nightHorizon,c),i.fogColor.lerp(Zt.nightFog,c),i.groundColor.lerp(Zt.nightGround,c),i.hemiSky.lerp(Zt.nightHemiSky,c),i.hemiGround.lerp(Zt.nightHemiGround,c),i.cloudLit.lerp(Zt.nightCloudLit,c),i.cloudDark.lerp(Zt.nightCloudDark,c),i.sunIntensity=3.25*De(-.02,.24,s),i.moonIntensity=.62*Math.pow(c,1.2),i.hemiIntensity=gn(.42,1.12,a),i.fogDensity=gn(.0165,.0102,a),i.exposure=gn(1.14,1.02,a),i}class Bg{constructor(){this.ctx=null,this.master=null,this.muted=!1,this.volume=.7,this.ambientGain=null,this.nightGain=null,this.started=!1}init(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;try{this.ctx=new t}catch{return}const e=this.ctx;this.master=e.createGain(),this.master.gain.value=this.muted?0:this.volume;const n=e.createDynamicsCompressor();n.threshold.value=-16,n.knee.value=18,n.ratio.value=5,n.attack.value=.004,n.release.value=.18,this.master.connect(n),n.connect(e.destination);const s=e.sampleRate*2,r=e.createBuffer(1,s,e.sampleRate),a=r.getChannelData(0);for(let o=0;o<s;o++)a[o]=Math.random()*2-1;this.noiseBuf=r,this._startAmbient(),this.started=!0}_startAmbient(){const t=this.ctx,e=t.createBufferSource();e.buffer=this.noiseBuf,e.loop=!0;const n=t.createBiquadFilter();n.type="lowpass",n.frequency.value=380,n.Q.value=.4;const s=t.createBiquadFilter();s.type="highpass",s.frequency.value=70,this.ambientGain=t.createGain(),this.ambientGain.gain.value=.085,e.connect(n),n.connect(s),s.connect(this.ambientGain),this.ambientGain.connect(this.master),e.start(0);const r=t.createOscillator();r.frequency.value=.09;const a=t.createGain();a.gain.value=130,r.connect(a),a.connect(n.frequency),r.start(0);const o=t.createOscillator();o.frequency.value=.13;const l=t.createGain();l.gain.value=.028,o.connect(l),l.connect(this.ambientGain.gain),o.start(0);const c=t.createBufferSource();c.buffer=this.noiseBuf,c.loop=!0;const h=t.createBiquadFilter();h.type="bandpass",h.frequency.value=2100,h.Q.value=.5;const u=t.createGain();u.gain.value=.016,c.connect(h),h.connect(u),u.connect(this.master),c.start(0);const d=t.createOscillator();d.frequency.value=.21;const f=t.createGain();f.gain.value=.01,d.connect(f),f.connect(u.gain),d.start(0),this.nightGain=t.createGain(),this.nightGain.gain.value=0,this.nightGain.connect(this.master);const g=t.createOscillator();g.type="triangle",g.frequency.value=49;const _=t.createOscillator();_.type="sine",_.frequency.value=73.4;const m=t.createBiquadFilter();m.type="lowpass",m.frequency.value=180;const p=t.createGain();p.gain.value=.55,g.connect(m),_.connect(m),m.connect(p),p.connect(this.nightGain),g.start(0),_.start(0)}setMuted(t){this.muted=t,this.master&&this.master.gain.setTargetAtTime(t?0:this.volume,this.ctx.currentTime,.05)}setVolume(t){this.volume=t,this.master&&!this.muted&&this.master.gain.setTargetAtTime(t,this.ctx.currentTime,.05)}setNight(t){this.nightGain&&this.nightGain.gain.setTargetAtTime(.05*t,this.ctx.currentTime,1.2)}_tone({freq:t=440,end:e=null,type:n="sine",dur:s=.15,gain:r=.1,attack:a=.005,delay:o=0,curve:l=2,detune:c=0}){if(!this.ctx)return;const h=this.ctx,u=h.currentTime+o,d=h.createOscillator();d.type=n,d.frequency.setValueAtTime(Math.max(20,t),u),c&&(d.detune.value=c),e!=null&&d.frequency.exponentialRampToValueAtTime(Math.max(20,e),u+s);const f=h.createGain();f.gain.setValueAtTime(1e-4,u),f.gain.linearRampToValueAtTime(r,u+a),f.gain.exponentialRampToValueAtTime(1e-4,u+s),d.connect(f),f.connect(this.master),d.start(u),d.stop(u+s+.03)}_noise({dur:t=.12,gain:e=.1,type:n="lowpass",freq:s=800,end:r=null,q:a=.8,delay:o=0,attack:l=.004,curve:c=2,rate:h=1}){if(!this.ctx)return;const u=this.ctx,d=u.currentTime+o,f=u.createBufferSource();f.buffer=this.noiseBuf,f.loop=!0,f.playbackRate.value=h;const g=u.createBiquadFilter();g.type=n,g.frequency.setValueAtTime(Math.max(30,s),d),r!=null&&g.frequency.exponentialRampToValueAtTime(Math.max(30,r),d+t),g.Q.value=a;const _=u.createGain();_.gain.setValueAtTime(1e-4,d),_.gain.linearRampToValueAtTime(e,d+l),_.gain.exponentialRampToValueAtTime(1e-4,d+t),f.connect(g),g.connect(_),_.connect(this.master);const m=Math.max(0,this.noiseBuf.duration-t*h-.02);f.start(d,Math.random()*m,t+.05)}ui(){this._tone({freq:540,end:700,type:"triangle",dur:.06,gain:.045})}step(t="dirt",e=!1){const n=e?.075:.05;t==="water"?(this._noise({dur:.2,gain:n*1.3,type:"bandpass",freq:520+Math.random()*280,end:260,q:.9}),this._noise({dur:.12,gain:n*.6,type:"highpass",freq:1600,delay:.03})):(this._noise({dur:.085,gain:n*(.85+Math.random()*.3),type:"lowpass",freq:360+Math.random()*220,end:140,q:.7}),this._tone({freq:75+Math.random()*20,end:45,type:"sine",dur:.06,gain:n*.65}),this._noise({dur:.05,gain:n*.25,type:"highpass",freq:2300,delay:.01}))}swing(){this._noise({dur:.19,gain:.085,type:"bandpass",freq:320,end:1100,q:1.3})}collect(){this._tone({freq:520+Math.random()*80,end:760,type:"sine",dur:.07,gain:.045})}craft(){this._noise({dur:.09,gain:.11,type:"highpass",freq:1700,q:.7}),this._tone({freq:330,end:260,type:"triangle",dur:.16,gain:.12}),this._tone({freq:640,end:520,type:"triangle",dur:.13,gain:.06,delay:.1})}harvest(t,e){t==="tree"||t==="deadtree"?(this._tone({freq:120+Math.random()*25,end:62,type:"sine",dur:.14,gain:.2}),this._noise({dur:.08,gain:.13,type:"bandpass",freq:750,end:300,q:.8}),e&&(this._noise({dur:.55,gain:.16,type:"lowpass",freq:900,end:150,q:.6,delay:.55}),this._tone({freq:70,end:38,type:"sine",dur:.5,gain:.22,delay:.62}))):t==="rock"?(this._tone({freq:290+Math.random()*40,end:190,type:"square",dur:.06,gain:.055}),this._noise({dur:.08,gain:.14,type:"bandpass",freq:1500,end:600,q:1.2}),this._tone({freq:110,end:60,type:"sine",dur:.1,gain:.12})):t==="scrap"?(this._tone({freq:620,end:470,type:"triangle",dur:.35,gain:.085}),this._tone({freq:930,end:760,type:"square",dur:.2,gain:.03}),this._noise({dur:.16,gain:.13,type:"bandpass",freq:2300,end:900,q:1.4})):(this._noise({dur:.16,gain:.08,type:"highpass",freq:1700,q:.5}),this._noise({dur:.1,gain:.045,type:"bandpass",freq:900,q:.8,delay:.08}))}hitZombie(t=!1,e=!1){this._tone({freq:t?150:115,end:48,type:"sine",dur:.14,gain:.24}),this._noise({dur:.12,gain:.17,type:"lowpass",freq:820,end:240,q:.9}),this._noise({dur:.07,gain:.09,type:"bandpass",freq:t?1100:700,q:1.2,delay:.015}),e&&this.zombieDeath()}shoot(){this._noise({dur:.28,gain:.42,type:"lowpass",freq:4200,end:320,q:.6}),this._noise({dur:.06,gain:.25,type:"highpass",freq:1900,q:.5}),this._tone({freq:125,end:42,type:"sine",dur:.22,gain:.34}),this._noise({dur:.5,gain:.085,type:"lowpass",freq:900,end:180,q:.4,delay:.09})}dryFire(){this._tone({freq:900,end:500,type:"square",dur:.035,gain:.035})}hurt(){this._tone({freq:95,end:48,type:"sine",dur:.22,gain:.28}),this._noise({dur:.17,gain:.15,type:"bandpass",freq:520,end:190,q:1}),this._tone({freq:160,end:100,type:"sawtooth",dur:.16,gain:.05,delay:.02})}groan(t="walker",e=0,n=!1){if(!this.ctx)return;const s=this.ctx,r=s.currentTime,a=t==="brute"?58:t==="runner"?135:88,o=t==="runner"?.55:.85+Math.random()*.35,l=a*(.85+Math.random()*.3),c=s.createOscillator();c.type="sawtooth",c.frequency.setValueAtTime(l,r),c.frequency.linearRampToValueAtTime(l*(.72+Math.random()*.2),r+o*.6),c.frequency.linearRampToValueAtTime(l*(.55+Math.random()*.2),r+o);const h=s.createOscillator();h.frequency.value=5.5+Math.random()*3;const u=s.createGain();u.gain.value=l*.05,h.connect(u),u.connect(c.frequency);const d=s.createBiquadFilter();d.type="bandpass",d.frequency.setValueAtTime(t==="brute"?260:430,r),d.frequency.linearRampToValueAtTime(t==="brute"?340:620,r+o*.4),d.frequency.linearRampToValueAtTime(240,r+o),d.Q.value=2.6;const f=s.createGain(),g=n?.05:.11;f.gain.setValueAtTime(1e-4,r),f.gain.linearRampToValueAtTime(g,r+.12),f.gain.setValueAtTime(g*.8,r+o*.55),f.gain.exponentialRampToValueAtTime(1e-4,r+o);let _=f;if(s.createStereoPanner){const m=s.createStereoPanner();m.pan.value=Math.max(-1,Math.min(1,e)),f.connect(m),_=m}c.connect(d),d.connect(f),_.connect(this.master),c.start(r),h.start(r),c.stop(r+o+.05),h.stop(r+o+.05),this._noise({dur:o*.7,gain:g*.35,type:"bandpass",freq:700,end:350,q:1.5})}zombieDeath(){this.ctx&&(this.ctx.currentTime,this._tone({freq:150,end:55,type:"sawtooth",dur:.55,gain:.1,attack:.02}),this._noise({dur:.35,gain:.1,type:"lowpass",freq:600,end:160,q:.8}))}zAttack(){this._noise({dur:.15,gain:.11,type:"bandpass",freq:450,end:220,q:1.1}),this._tone({freq:110,end:70,type:"sawtooth",dur:.18,gain:.06})}eat(){this._noise({dur:.11,gain:.09,type:"bandpass",freq:1200,q:.9}),this._noise({dur:.1,gain:.07,type:"bandpass",freq:850,q:.9,delay:.12}),this._tone({freq:420,end:560,type:"sine",dur:.12,gain:.045,delay:.3})}drink(){for(let t=0;t<3;t++)this._tone({freq:260+t*30,end:180,type:"sine",dur:.14,gain:.08,delay:t*.17});this._noise({dur:.32,gain:.035,type:"lowpass",freq:500,q:.6})}bandage(){this._noise({dur:.42,gain:.075,type:"highpass",freq:1300,end:2300,q:.5}),this._noise({dur:.2,gain:.06,type:"bandpass",freq:700,q:.8,delay:.3}),this._tone({freq:330,end:440,type:"sine",dur:.25,gain:.04,delay:.45})}place(){this._tone({freq:105,end:52,type:"sine",dur:.18,gain:.25}),this._noise({dur:.14,gain:.14,type:"lowpass",freq:600,end:180,q:.7})}fireLight(){this._noise({dur:.7,gain:.13,type:"lowpass",freq:250,end:1500,q:.5})}fireOut(){this._noise({dur:.7,gain:.1,type:"highpass",freq:2200,end:700,q:.5})}deny(){this._tone({freq:180,end:140,type:"square",dur:.09,gain:.04})}nightfall(){this._tone({freq:73.4,end:55,type:"sawtooth",dur:2.2,gain:.085,attack:.35}),this._tone({freq:110,end:82.4,type:"sine",dur:2.4,gain:.07,attack:.4,delay:.2}),this._noise({dur:1.8,gain:.05,type:"lowpass",freq:280,q:.6})}rescue(){[261.6,329.6,392,523.3,659.3,784].forEach((e,n)=>{this._tone({freq:e,type:"triangle",dur:1.6,gain:.075,attack:.06,delay:n*.14}),this._tone({freq:e*.5,type:"sine",dur:2,gain:.06,attack:.08,delay:n*.14})})}death(){this._tone({freq:110,end:42,type:"sawtooth",dur:2,gain:.16,attack:.05}),this._tone({freq:164,end:55,type:"sine",dur:2.4,gain:.12,attack:.08,delay:.1}),this._noise({dur:1.8,gain:.1,type:"lowpass",freq:500,end:90,q:.6})}}const Wt=(i,t="")=>`<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${t}>${i}</svg>`,pc={hatchet:Wt(`
    <path d="M14 41 31 13" stroke-width="4.2"/>
    <path d="M11 42.5 16.5 39" />
    <path d="M25 8c6.5-2.4 12 .4 15.5 8.5-5 1.2-11.5 3.6-17.5 9.3l-5.6-5.4C20.4 15 22.3 10.8 25 8Z" fill="currentColor" fill-opacity=".18"/>
    <path d="M21.8 20.6 25 26" stroke-width="1.8"/>
    <path d="M26.5 30.5 31 29.6" stroke-width="1.8"/>
  `),spear:Wt(`
    <path d="M8 41 35 11" stroke-width="3.5"/>
    <path d="M31.5 7.2 43 5 40.8 16.5 35 11Z" fill="currentColor" fill-opacity=".22"/>
    <path d="M28.8 17.2 34.4 21.8M25.4 21 30.7 25.2" stroke-width="1.8"/>
  `),rifle:Wt(`
    <path d="M4.5 29.5 13 24l8.5 2.2L41 22.6l2.5 4.8-17.8 4.2-5.2 2.8-1.2 6.1-6.6.7 1.8-8.6-8.5.6Z" fill="currentColor" fill-opacity=".16"/>
    <path d="M28.5 24.2 31 18.7l7.5-.5 1.7 4.5" />
    <circle cx="35" cy="19.5" r="1.2" fill="currentColor"/>
    <path d="M17 32.2 22 30" stroke-width="1.8"/>
  `),torch:Wt(`
    <path d="M17 42 26 25" stroke-width="4"/>
    <path d="M20 26.5 31 31" stroke-width="2.6"/>
    <path d="M27.5 24c-4-4.5-1.5-7.8 1.8-12 4.2 3 8 6.8 4.8 12-1.2 2-4 3.2-6.6 0Z" fill="currentColor" fill-opacity=".25"/>
    <path d="M29 21.5c-1.4-2-.3-3.7 1.2-5.7 1.8 1.8 3.2 3.6 1.6 5.7" stroke-width="1.8"/>
  `),bandage:Wt(`
    <rect x="7" y="18" width="31" height="18" rx="6" transform="rotate(-32 22 27)" fill="currentColor" fill-opacity=".14"/>
    <path d="M18 21.5 26.5 27M16.5 25l8.5 5.5" stroke-width="1.8"/>
    <path d="M34.5 10.5v9M30 15h9" stroke-width="2.8"/>
  `),food:Wt(`
    <path d="M14 16.5h20l1.8 20.5a3.5 3.5 0 0 1-3.5 3.8H15.7a3.5 3.5 0 0 1-3.5-3.8Z" fill="currentColor" fill-opacity=".16"/>
    <ellipse cx="24" cy="16.5" rx="10" ry="3.6"/>
    <path d="M12.8 25.5c6 2.8 16.5 2.7 22.5 0M13.5 34.8c5.5-2.2 15.5-2.2 21 0" stroke-width="1.8"/>
    <path d="M21 30.2c1.6 2.6 4.4 2.6 6 0" />
  `),water:Wt(`
    <path d="M19 8h10M21 8v6.5l-6.2 8.2A12.5 12.5 0 0 0 23.8 42h.4A12.5 12.5 0 0 0 33.2 22.7L27 14.5V8" fill="currentColor" fill-opacity=".14"/>
    <path d="M14.5 28.5c3.2-2.2 6.2 2.2 9.5 0s6.3 2.2 9.5 0" stroke-width="2"/>
    <path d="M20.5 34.5c2.3 1.4 4.7 1.4 7 0" stroke-width="1.8"/>
  `),campfire:Wt(`
    <path d="M10 39 37 32M14 32l21 8" stroke-width="4"/>
    <path d="M24 8c-1.5 6-9 9-8 17 1 4.5 4.5 7 8 7s7-2.5 8-7c1-5.2-2.5-8.6-4.5-11.5-.7 2.5-2 3.7-3.5 4.5.8-3.5.8-6.5 0-10Z" fill="currentColor" fill-opacity=".22"/>
    <path d="M24 32c-2.4-.6-3.5-2.7-2.4-4.9.8-1.6 1.8-2.5 3-4.2 1.3 2.1 3.6 3.5 3.2 6.1-.3 1.9-1.7 3-3.8 3Z" stroke-width="1.8"/>
  `),barricade:Wt(`
    <path d="M7 16h34v8H7zM7 29h34v8H7z" fill="currentColor" fill-opacity=".16"/>
    <path d="M13 11v29M35 11v29" stroke-width="3.2"/>
    <path d="M10 30 36 17M11 28l24 13" stroke-width="2.2"/>
    <path d="M16 11l4-4 5 5 5-4 4 4" stroke-width="2"/>
  `),wood:Wt(`
    <path d="M6 31.5 27 15l15 3.5-21 17Z" fill="currentColor" fill-opacity=".14"/>
    <path d="M27 15c3.6 2.2 6.6 3 15 3.5M21 28.5c3.5-2.5 15-10 21-13.5" stroke-width="1.8"/>
    <path d="M9 17.5 28 8l13 4-20 11.5Z" fill="currentColor" fill-opacity=".14"/>
    <path d="M28 8c4.2 2 7.6 2.5 13 4" />
    <circle cx="12.5" cy="29.5" r="2.4" stroke-width="1.6"/>
  `),stone:Wt(`
    <path d="M10 31 15.5 14 30 8.5 41 20l-3.5 17-16.5 5.5Z" fill="currentColor" fill-opacity=".16"/>
    <path d="M15.5 14 25 22l16-2M25 22l-4 20M25 22l12.5 15" stroke-width="1.8"/>
  `),cloth:Wt(`
    <path d="M8.5 17.5 33 9l7.5 12.5L39 35l-24.5 5.5L6 28Z" fill="currentColor" fill-opacity=".14"/>
    <path d="M8.5 17.5 29 22.5 40.5 21.5M29 22.5l-3.5 17.5M29 22.5 35 15" stroke-width="1.8"/>
    <path d="M13.5 27.5c2 1.7 4 1.3 6-.8" stroke-width="1.6"/>
  `),scrap:Wt(`
    <path d="M8 15.5 22 8l8 5.5-5 7-8.5-2-6.5 5Z" fill="currentColor" fill-opacity=".16"/>
    <path d="M27 33.5 32 23l9 2.5-2 12.5-8.5 3Z" fill="currentColor" fill-opacity=".16"/>
    <circle cx="19.5" cy="27.5" r="6.5" fill="currentColor" fill-opacity=".12"/>
    <circle cx="19.5" cy="27.5" r="2.2" />
    <path d="M19.5 18.2v2.7M19.5 34.1v2.7M10.2 27.5h2.7M26.1 27.5h2.7M13.1 21.1l1.9 1.9M24 32l1.9 1.9M25.9 21.1 24 23M15 32l-1.9 1.9" stroke-width="2"/>
  `),berries:Wt(`
    <path d="M24 18c-2-7-8-10-13-8 2 5 6 8 13 8Z" fill="currentColor" fill-opacity=".2"/>
    <path d="M24 18c3-6 8-8 13-6-1.5 5-6 7.5-13 6Z" fill="currentColor" fill-opacity=".2"/>
    <circle cx="16" cy="27" r="6.5" fill="currentColor" fill-opacity=".2"/>
    <circle cx="30" cy="26" r="6" fill="currentColor" fill-opacity=".2"/>
    <circle cx="23" cy="36" r="6.2" fill="currentColor" fill-opacity=".2"/>
  `),canned:Wt(`
    <path d="M13 15.5h22l1.5 22a3.5 3.5 0 0 1-3.5 3.7H15a3.5 3.5 0 0 1-3.5-3.7Z" fill="currentColor" fill-opacity=".16"/>
    <ellipse cx="24" cy="15.5" rx="11" ry="4"/>
    <path d="M12.4 23.5h23.2M13 35.5h22" stroke-width="1.8"/>
    <path d="M24 27c-2.7 2.8-3.8 4.5-3.8 6a3.8 3.8 0 0 0 7.6 0c0-1.5-1.1-3.2-3.8-6Z" fill="currentColor" stroke-width="1.6"/>
  `),rawMeat:Wt(`
    <path d="M31.5 11.5c5.5-2.2 10.5 2.8 8.3 8.3-1.3 3.2-4.5 5.3-7.3 8.1L20.8 39.6a6.5 6.5 0 0 1-9.2-9.2L23.3 18.7c2.8-2.8 4.9-6 8.2-7.2Z" fill="currentColor" fill-opacity=".16"/>
    <path d="M15.5 32.5a4 4 0 0 0 4 2M26.5 20.5c2.1.2 4 2.1 4.2 4.2" stroke-width="1.8"/>
  `),cookedMeat:Wt(`
    <path d="M31.5 13.5c5.5-2.2 10.5 2.8 8.3 8.3-1.3 3.2-4.5 5.3-7.3 8.1L21.8 39.6a6.5 6.5 0 0 1-9.2-9.2L23.3 19.7c2.8-2.8 4.9-5 8.2-6.2Z" fill="currentColor" fill-opacity=".26"/>
    <path d="M12 25c2.6-1.6 5.2-1.2 7.4 1M19.5 34.5c3.6-.5 6.9-2.9 9.2-6.5" stroke-width="1.8"/>
    <path d="M18 7.5c-1.2 2 .6 3.1 0 5M24.5 5.5c-1.4 2.3.7 3.5 0 5.6" stroke-width="1.8"/>
  `),dirtyWater:Wt(`
    <path d="M19 8h10M21 8v6.5l-6.2 8.2A12.5 12.5 0 0 0 23.8 42h.4A12.5 12.5 0 0 0 33.2 22.7L27 14.5V8" fill="currentColor" fill-opacity=".14"/>
    <path d="M14.5 29c3.2-2.2 6.2 2.2 9.5 0s6.3 2.2 9.5 0" stroke-width="2"/>
    <path d="M19.5 35c1.5 1 3 1 4.5 0M24 34.8h.1" stroke-width="2"/>
    <path d="M35 34.5c1.8 2.2 2.7 3.5 2.7 4.6a2.7 2.7 0 0 1-5.4 0c0-1.1.9-2.4 2.7-4.6Z" fill="currentColor" stroke-width="1.6"/>
  `),cleanWater:Wt(`
    <path d="M19 8h10M21 8v6.5l-6.2 8.2A12.5 12.5 0 0 0 23.8 42h.4A12.5 12.5 0 0 0 33.2 22.7L27 14.5V8" fill="currentColor" fill-opacity=".14"/>
    <path d="M24 23.5c-3.7 4-5.3 6.3-5.3 8.5a5.3 5.3 0 0 0 10.6 0c0-2.2-1.6-4.5-5.3-8.5Z" fill="currentColor" fill-opacity=".25"/>
    <path d="M35.5 33c1.4 1.8 2.1 2.8 2.1 3.7a2.1 2.1 0 0 1-4.2 0c0-.9.7-1.9 2.1-3.7Z" fill="currentColor" stroke-width="1.5"/>
  `),ammo:Wt(`
    <path d="M12 39V22c0-4 2.5-6.5 4.5-11 2 4.5 4.5 7 4.5 11v17Z" fill="currentColor" fill-opacity=".18"/>
    <path d="M27 39V22c0-4 2.5-6.5 4.5-11 2 4.5 4.5 7 4.5 11v17Z" fill="currentColor" fill-opacity=".18"/>
    <path d="M9.5 39h17M24.5 39h17M10.5 32h15M25.5 32h15" stroke-width="2"/>
  `),lock:Wt(`
    <rect x="11" y="21" width="26" height="19" rx="4" fill="currentColor" fill-opacity=".14"/>
    <path d="M16.5 21v-5.5a7.5 7.5 0 0 1 15 0V21"/>
    <circle cx="24" cy="30.5" r="2.4" fill="currentColor"/>
  `),skull:Wt(`
    <path d="M24 7c-9 0-15 6-15 14 0 5 2.7 8.2 6 10v6c0 1.7 1.3 3 3 3h12c1.7 0 3-1.3 3-3v-6c3.3-1.8 6-5 6-10 0-8-6-14-15-14Z" fill="currentColor" fill-opacity=".12"/>
    <circle cx="17.5" cy="23" r="3.4" fill="currentColor"/>
    <circle cx="30.5" cy="23" r="3.4" fill="currentColor"/>
    <path d="M24 27.5 21.5 33h5ZM21 40v-3M27 40v-3" />
  `),heart:Wt('<path d="M24 40S7.5 30.5 7.5 18.7A8.8 8.8 0 0 1 24 13.5a8.8 8.8 0 0 1 16.5 5.2C40.5 30.5 24 40 24 40Z" fill="currentColor" fill-opacity=".22"/>'),bag:Wt(`
    <path d="M10 17h28l3 22a3 3 0 0 1-3 3.4H10A3 3 0 0 1 7 39Z" fill="currentColor" fill-opacity=".14"/>
    <path d="M17 19v-5.5a7 7 0 0 1 14 0V19"/>
    <path d="M16 29h16v8H16z" stroke-width="1.8"/>
  `),sound:Wt('<path d="M7 19h8l10-8v26l-10-8H7Z" fill="currentColor" fill-opacity=".18"/><path d="M31 17.5a9.5 9.5 0 0 1 0 13M35.5 12.5a16 16 0 0 1 0 23"/>'),mute:Wt('<path d="M7 19h8l10-8v26l-10-8H7Z" fill="currentColor" fill-opacity=".18"/><path d="m32 18 10 12M42 18 32 30"/>'),pause:Wt('<rect x="12" y="10" width="8" height="28" rx="2" fill="currentColor"/><rect x="28" y="10" width="8" height="28" rx="2" fill="currentColor"/>'),play:Wt('<path d="M15 9.5 39 24 15 38.5Z" fill="currentColor" fill-opacity=".2"/>'),close:Wt('<path d="M11 11 37 37M37 11 11 37" stroke-width="3.2"/>'),hammer:Wt(`
    <path d="M14 41 30 19" stroke-width="4"/>
    <path d="M22 8.5 39 15l-4.5 10.5-6.5-2.5 2-4.5-6-2.6Z" fill="currentColor" fill-opacity=".2"/>
  `),shield:Wt('<path d="M24 6 39 12v11c0 9-6.5 15.5-15 19-8.5-3.5-15-10-15-19V12Z" fill="currentColor" fill-opacity=".14"/><path d="m16.5 24 5.5 5.5L32 18"/>'),sun:Wt('<circle cx="24" cy="24" r="8" fill="currentColor" fill-opacity=".25"/><path d="M24 6v5M24 37v5M6 24h5M37 24h5M11.3 11.3l3.5 3.5M33.2 33.2l3.5 3.5M36.7 11.3l-3.5 3.5M14.8 33.2l-3.5 3.5"/>'),moon:Wt('<path d="M36 29.5A15.5 15.5 0 0 1 18.5 12 15.5 15.5 0 1 0 36 29.5Z" fill="currentColor" fill-opacity=".2"/>'),fire:Wt('<path d="M24 6c-2 8-11.5 12-10 22 1 6 5.5 10 10 10s9-4 10-10c1.2-7-3.5-11.5-6-15.5-.8 3.5-2.6 5-4.5 6.5 1-4.5 1-9 .5-13Z" fill="currentColor" fill-opacity=".2"/>'),drop:Wt('<path d="M24 6C17 16 11 22.5 11 30a13 13 0 0 0 26 0c0-7.5-6-14-13-24Z" fill="currentColor" fill-opacity=".2"/>'),run:Wt('<circle cx="30" cy="10" r="4" fill="currentColor"/><path d="m21 17 8 4-1 9 8 10M28 21l-9 3-5 8M23 39l-2 4M35 40l-3-4" stroke-width="3"/>'),flag:Wt('<path d="M11 42V7M11 9c8-4 13 4 24 0v18c-11 4-16-4-24 0" fill="currentColor" fill-opacity=".14"/>'),skullSmall:Wt('<path d="M24 8c-8.5 0-14 5.6-14 13 0 4.6 2.4 7.6 5.6 9.4V36h16.8v-5.6c3.2-1.8 5.6-4.8 5.6-9.4 0-7.4-5.5-13-14-13Z" fill="currentColor" fill-opacity=".14"/><circle cx="18" cy="23" r="3" fill="currentColor"/><circle cx="30" cy="23" r="3" fill="currentColor"/>')};function ne(i,t=""){return`<span class="ico ${t}">${pc[i]||pc.scrap}</span>`}const hi=["hatchet","spear","rifle","torch"],_s=["Hold SHIFT to sprint — it burns stamina fast.","Open supply crates for scrap, ammo and tinned food.","Raw meat and dirty water can be purified at any lit fire.","Zombies see your torch from further away. Choose when to light it.","A campfire warms you, cooks food and boils water. Keep it fed with wood.","Barricades buy you time. Zombies have to smash through them first."];class Hg{constructor(t){this.game=t,this.hud=document.getElementById("hud-layer"),this.menuLayer=document.getElementById("menu-layer"),this.cache={},this.bannerTimer=0,this.tipIndex=0,this.isTouchLayout=!1,this._buildHud(),this._buildScreens(),this._bind(),this._buildInventoryLists()}$(t){return document.querySelector(t)}_buildHud(){const t=(n,s,r)=>`
      <div class="vital vital-${n}" data-vital="${n}">
        <span class="v-ico">${ne(r)}</span>
        <div class="v-main">
          <div class="v-top"><span class="v-label">${s}</span><span class="v-val" data-val="${n}">100</span></div>
          <div class="v-bar"><i data-bar="${n}"></i></div>
        </div>
      </div>`;this.hud.innerHTML=`
      <div class="hud" id="hud">
        <div class="hud-top-left">
          <section class="objective-card clip-corner">
            <div class="obj-head"><span class="obj-tag">OBJECTIVE</span><span class="obj-day" id="hud-day">DAY 1</span></div>
            <div class="obj-title"><span class="ico">${Gg("flag")}</span><span>Survive until rescue</span></div>
            <div class="obj-row"><span id="hud-period">AFTERNOON</span><span class="obj-clock" id="hud-clock">14:30</span></div>
            <div class="day-track" id="hud-daytrack">
              <span class="day-track-fill" id="hud-dayfill"></span>
              <span class="day-track-node" id="hud-daynode"></span>
              <span class="day-track-ticks"></span>
            </div>
            <div class="rescue-row"><span class="rescue-label">Rescue in</span><span class="rescue-time" id="hud-rescue">04:36</span></div>
          </section>
          <div class="vitals" id="hud-vitals">
            ${t("health","HEALTH","heart")}
            ${t("hunger","HUNGER","food")}
            ${t("thirst","THIRST","drop")}
            ${t("warmth","WARMTH","fire")}
          </div>
          <div class="status-tags" id="hud-status"></div>
        </div>

        <div class="hud-top-right">
          <div class="stat-chips">
            <div class="chip"><span class="chip-label">SLAIN</span><span class="chip-val" id="hud-kills">0</span></div>
            <div class="chip"><span class="chip-label">SCORE</span><span class="chip-val" id="hud-score">0</span></div>
          </div>
          <div class="sys-btns">
            <button class="icon-btn" id="btn-sound" aria-label="Toggle sound" title="Toggle sound">${ne("sound")}</button>
            <button class="icon-btn" id="btn-pause" aria-label="Pause game" title="Pause (Esc)">${ne("pause")}</button>
          </div>
        </div>

        <div class="banner" id="hud-banner">
          <div class="banner-line"></div>
          <div class="banner-title" id="banner-title"></div>
          <div class="banner-sub" id="banner-sub"></div>
          <div class="banner-line"></div>
        </div>

        <div class="toasts" id="hud-toasts"></div>
        <div class="feeds" id="hud-feeds"></div>

        <div class="crosshair" id="hud-crosshair">
          <span class="ch ch-t"></span><span class="ch ch-r"></span><span class="ch ch-b"></span><span class="ch ch-l"></span>
          <span class="ch-dot"></span>
          <span class="hitmark" id="hitmark"><i></i><i></i><i></i><i></i></span>
        </div>

        <div class="target-card" id="hud-target">
          <div class="target-top"><span class="target-tag" id="target-tag">INFECTED</span><span class="target-name" id="target-name">Walker</span></div>
          <div class="target-bar"><i id="target-fill"></i></div>
        </div>

        <button class="prompt" id="hud-prompt" type="button">
          <span class="key" id="prompt-key">E</span><span class="prompt-text" id="prompt-text">Open Supply Crate</span>
        </button>

        <div class="hud-bottom">
          <div class="weapon-card" id="hud-weapon">
            <div class="weapon-ico" id="weapon-ico"></div>
            <div class="weapon-main">
              <div class="weapon-name" id="weapon-name">BARE HANDS</div>
              <div class="weapon-sub" id="weapon-sub">Damage 12 · Reach 2.2m</div>
            </div>
            <div class="weapon-keys">
              <span><b>TAB</b> Craft</span><span><b>E</b> Use</span><span><b>ESC</b> Pause</span>
            </div>
          </div>
          <div class="tool-readout" id="hud-tool-readout">BARE HANDS</div>
          <div class="hotbar" id="hud-hotbar"></div>
        </div>

        <div class="hint-tip" id="hud-tip">${_s[0]}</div>

        <div class="touch-controls" id="touch-controls">
          <div class="look-zone" id="look-zone"></div>
          <div class="joy" id="joy"><span class="joy-ring"></span><span class="joy-knob" id="joy-knob"></span></div>
          <div class="tbtn tbtn-atk" id="tbtn-atk" role="button" aria-label="Attack">${ne("hatchet")}<span>ATTACK</span></div>
          <div class="tbtn tbtn-use" id="tbtn-use" role="button" aria-label="Interact">${ne("bag")}<span>USE</span></div>
          <div class="tbtn tbtn-jump" id="tbtn-jump" role="button" aria-label="Jump">${ne("run")}<span>JUMP</span></div>
          <div class="tbtn tbtn-sprint" id="tbtn-sprint" role="button" aria-label="Sprint">${ne("run")}<span>SPRINT</span></div>
          <div class="tbtn tbtn-crouch" id="tbtn-crouch" role="button" aria-label="Crouch">${ne("shield")}<span>CROUCH</span></div>
          <div class="tbtn tbtn-craft" id="tbtn-craft" role="button" aria-label="Craft">${ne("hammer")}<span>CRAFT</span></div>
        </div>
      </div>`;const e=this.$("#hud-hotbar");e.innerHTML=an.map((n,s)=>`
      <button class="slot" data-slot="${s}" type="button" aria-label="${n.label}">
        <span class="slot-key">${n.slot}</span>
        <span class="slot-ico">${ne(n.icon)}</span>
        <span class="slot-count" data-count="${s}"></span>
        <span class="slot-lock">${ne("lock")}</span>
      </button>`).join(""),this.el={hud:this.$("#hud"),day:this.$("#hud-day"),period:this.$("#hud-period"),clock:this.$("#hud-clock"),rescue:this.$("#hud-rescue"),dayFill:this.$("#hud-dayfill"),dayNode:this.$("#hud-daynode"),kills:this.$("#hud-kills"),score:this.$("#hud-score"),banner:this.$("#hud-banner"),bannerTitle:this.$("#banner-title"),bannerSub:this.$("#banner-sub"),toasts:this.$("#hud-toasts"),feeds:this.$("#hud-feeds"),crosshair:this.$("#hud-crosshair"),hitmark:this.$("#hitmark"),target:this.$("#hud-target"),targetTag:this.$("#target-tag"),targetName:this.$("#target-name"),targetFill:this.$("#target-fill"),prompt:this.$("#hud-prompt"),promptKey:this.$("#prompt-key"),promptText:this.$("#prompt-text"),weaponIco:this.$("#weapon-ico"),weaponName:this.$("#weapon-name"),weaponSub:this.$("#weapon-sub"),toolReadout:this.$("#hud-tool-readout"),tip:this.$("#hud-tip"),coldVignette:this.$("#cold-vignette"),damageFlash:this.$("#damage-flash"),healFlash:this.$("#heal-flash"),slots:[...e.querySelectorAll(".slot")],bars:{},vals:{},slotCounts:[...e.querySelectorAll("[data-count]")],btnSound:this.$("#btn-sound"),btnPause:this.$("#btn-pause"),joy:this.$("#joy"),joyKnob:this.$("#joy-knob"),lookZone:this.$("#look-zone"),tAtk:this.$("#tbtn-atk"),tUse:this.$("#tbtn-use"),tJump:this.$("#tbtn-jump"),tSprint:this.$("#tbtn-sprint"),tCrouch:this.$("#tbtn-crouch"),tCraft:this.$("#tbtn-craft"),tc:this.$("#touch-controls")};for(const n of["health","hunger","thirst","warmth"])this.el.bars[n]=this.hud.querySelector(`[data-bar="${n}"]`),this.el.vals[n]=this.hud.querySelector(`[data-val="${n}"]`)}_buildScreens(){const t=`
      <div class="ctrl"><kbd>W A S D</kbd><span>Move</span></div>
      <div class="ctrl"><kbd>Mouse</kbd><span>Look around</span></div>
      <div class="ctrl"><kbd>LMB</kbd><span>Attack / harvest</span></div>
      <div class="ctrl"><kbd>RMB</kbd><span>Cancel build</span></div>
      <div class="ctrl"><kbd>E</kbd><span>Interact / loot</span></div>
      <div class="ctrl"><kbd>SHIFT</kbd><span>Sprint</span></div>
      <div class="ctrl"><kbd>SPACE</kbd><span>Jump</span></div>
      <div class="ctrl"><kbd>C / CTRL</kbd><span>Crouch</span></div>
      <div class="ctrl"><kbd>1 – 9</kbd><span>Tools / quick use</span></div>
      <div class="ctrl"><kbd>TAB</kbd><span>Crafting &amp; bag</span></div>
      <div class="ctrl"><kbd>M</kbd><span>Mute audio</span></div>
      <div class="ctrl"><kbd>ESC</kbd><span>Pause / cancel</span></div>`;this.menuLayer.innerHTML=`
      <div class="screen menu active" id="screen-menu">
        <div class="menu-shade"></div>
        <div class="menu-content">
          <div class="menu-kicker"><span class="k-line"></span>SECTOR 07 · QUARANTINE VALLEY</div>
          <h1 class="menu-logo"><span class="logo-rot">ROT</span><span class="logo-wood">WOOD</span></h1>
          <div class="menu-tagline">THE VALLEY DOESN'T LET YOU LEAVE</div>
          <p class="menu-blurb">Scavenge the wreckage. Craft what you need. Keep a fire alive, keep your blood warm, and hold the camp for <b>three days</b> until the rescue beacon brings the chopper in.</p>
          <div class="menu-actions">
            <button id="btn-start" class="btn btn-primary" type="button"><span class="btn-ico">${ne("play")}</span><span class="btn-label">START</span></button>
            <button id="btn-howto" class="btn btn-ghost" type="button">HOW TO PLAY</button>
          </div>
          <div class="menu-howto" id="menu-howto">
            <div class="menu-controls">${t}</div>
          </div>
          <div class="menu-footer">
            <span class="mf-badge">${ne("sun")} DAY 1 · 14:30</span>
            <span class="mf-item">${ne("flag")} Rescue at Day 3 · 06:00</span>
            <span class="mf-item">${ne("skull")} Hold out two nights</span>
          </div>
        </div>
        <div class="menu-side">
          <div class="menu-side-card">
            <span class="msc-tag">FIELD NOTES</span>
            <p id="menu-tip">${_s[0]}</p>
          </div>
        </div>
      </div>

      <div class="screen overlay" id="screen-inventory">
        <div class="inv-panel clip-corner">
          <header class="panel-head">
            <div><span class="kicker">FIELD KIT</span><h2>Inventory <em>&amp;</em> Crafting</h2></div>
            <button class="icon-btn" id="inv-close" type="button" aria-label="Close crafting">${ne("close")}</button>
          </header>
          <div class="inv-cols">
            <section class="inv-col">
              <h3 class="col-title">SUPPLIES</h3>
              <div class="inv-grid" id="inv-grid"></div>
              <div class="inv-status" id="inv-status"></div>
            </section>
            <section class="inv-col">
              <h3 class="col-title">CRAFTING <span class="col-note" id="craft-fire-note"></span></h3>
              <div class="craft-list" id="craft-list"></div>
            </section>
          </div>
          <footer class="panel-foot"><kbd>TAB</kbd> or <kbd>ESC</kbd> to return to the valley</footer>
        </div>
      </div>

      <div class="screen overlay" id="screen-pause">
        <div class="pause-panel clip-corner">
          <span class="kicker">CATCHING YOUR BREATH</span>
          <h2>Paused</h2>
          <div class="pause-stats" id="pause-stats"></div>
          <div class="pause-actions">
            <button id="btn-resume" class="btn btn-primary" type="button"><span class="btn-label">RESUME</span></button>
            <button id="btn-restart-pause" class="btn btn-ghost" type="button">RESTART RUN</button>
          </div>
          <div class="pause-controls">${t}</div>
        </div>
      </div>

      <div class="screen overlay end-screen death" id="screen-dead">
        <div class="end-panel">
          <span class="kicker">RUN OVER</span>
          <h2 class="end-title">YOU DIED</h2>
          <p class="end-cause" id="dead-cause">The valley claimed you.</p>
          <div class="end-stats" id="dead-stats"></div>
          <button id="btn-retry" class="btn btn-primary" type="button"><span class="btn-label">TRY AGAIN</span></button>
        </div>
      </div>

      <div class="screen overlay end-screen victory" id="screen-victory">
        <div class="end-panel">
          <span class="kicker">BEACON LOCKED · EXTRACTION COMPLETE</span>
          <h2 class="end-title">RESCUED</h2>
          <p class="end-cause" id="victory-cause">The chopper breaks the treeline at dawn. You made it out.</p>
          <div class="end-stats" id="victory-stats"></div>
          <button id="btn-play-again" class="btn btn-primary" type="button"><span class="btn-label">PLAY AGAIN</span></button>
        </div>
      </div>`,this.screens={menu:this.$("#screen-menu"),inventory:this.$("#screen-inventory"),pause:this.$("#screen-pause"),dead:this.$("#screen-dead"),victory:this.$("#screen-victory")}}_bind(){const t=this.game;this.$("#btn-start").addEventListener("click",()=>t.startRun()),this.$("#btn-howto").addEventListener("click",()=>{this.$("#menu-howto").classList.toggle("open"),this.$("#btn-howto").classList.toggle("active")}),this.$("#inv-close").addEventListener("click",()=>t.closeInventory()),this.$("#btn-resume").addEventListener("click",()=>t.resume()),this.$("#btn-restart-pause").addEventListener("click",()=>t.startRun()),this.$("#btn-retry").addEventListener("click",()=>t.startRun()),this.$("#btn-play-again").addEventListener("click",()=>t.startRun()),this.el.btnPause.addEventListener("click",()=>t.pause()),this.el.btnSound.addEventListener("click",()=>t.toggleMute()),this.el.prompt.addEventListener("click",e=>{e.preventDefault(),t.usePrompt()}),this.el.slots.forEach(e=>{e.addEventListener("click",n=>{n.preventDefault(),t.hotbarAction(Number(e.dataset.slot))})}),this.$("#craft-list").addEventListener("click",e=>{const n=e.target.closest("[data-craft]");n&&t.craft(n.dataset.craft)}),this.$("#inv-grid").addEventListener("click",e=>{const n=e.target.closest("[data-item]");if(!n)return;const s=n.dataset.item;hi.includes(s)?t.equipFromInventory(s):t.useItem(s)})}bindTouchControls(){const t=this.game;this.el.lookZone.addEventListener("pointerdown",n=>t.touchLookStart(n)),this.el.lookZone.addEventListener("pointermove",n=>t.touchLookMove(n)),this.el.lookZone.addEventListener("pointerup",n=>t.touchLookEnd(n)),this.el.lookZone.addEventListener("pointercancel",n=>t.touchLookEnd(n)),this.el.joy.addEventListener("pointerdown",n=>t.touchJoyStart(n)),this.el.joy.addEventListener("pointermove",n=>t.touchJoyMove(n)),this.el.joy.addEventListener("pointerup",n=>t.touchJoyEnd(n)),this.el.joy.addEventListener("pointercancel",n=>t.touchJoyEnd(n));const e=(n,s,r)=>{n.addEventListener("pointerdown",a=>{a.preventDefault(),a.stopPropagation(),s(a)}),r&&(n.addEventListener("pointerup",a=>{a.preventDefault(),r(a)}),n.addEventListener("pointercancel",a=>{a.preventDefault(),r(a)}),n.addEventListener("pointerleave",a=>{r(a)}))};e(this.el.tAtk,()=>t.touchAttackDown(),()=>t.touchAttackUp()),e(this.el.tJump,()=>t.touchJump()),e(this.el.tSprint,()=>t.touchToggle("sprint")),e(this.el.tCrouch,()=>t.touchToggle("crouch")),e(this.el.tUse,()=>t.usePrompt()),e(this.el.tCraft,()=>{t.state==="playing"&&t.openInventory()})}_buildInventoryLists(){const t=this.$("#inv-grid"),e=[...Um,...hi];t.innerHTML=e.map(r=>{const a=we[r];return`<button class="inv-item" data-item="${r}" type="button" title="${a.desc}">
        <span class="ii-ico">${ne(a.icon)}</span>
        <span class="ii-body"><span class="ii-name">${a.name}</span><span class="ii-desc">${a.desc}</span></span>
        <span class="ii-count" data-icount="${r}">0</span>
        <span class="ii-use" data-iuse="${r}">USE</span>
      </button>`}).join("");const n=["GEAR","SUPPLIES","COOKING"],s=this.$("#craft-list");s.innerHTML=n.map(r=>{const a=br.filter(o=>o.group===r).map(o=>{const l=Kc[o.id],c=hi.includes(o.out)&&!o.kit,h=Object.entries(o.cost).map(([u,d])=>{const f=we[u];return`<span class="cost-chip" data-cost="${o.id}:${u}" data-need="${d}">
            <span class="cc-ico">${ne(f.icon)}</span><span class="cc-txt"><b data-have>0</b>/${d}</span>
          </span>`}).join("");return`<div class="recipe" data-recipe="${o.id}">
          <span class="r-ico">${ne(l.icon)}</span>
          <div class="r-main">
            <div class="r-top"><span class="r-name">${l.name}</span>${o.needFire?'<span class="r-flag fire">NEEDS FIRE</span>':""}${c?'<span class="r-flag">GEAR</span>':""}</div>
            <div class="r-blurb">${l.blurb}</div>
            <div class="r-cost">${h}</div>
          </div>
          <button class="btn btn-craft" type="button" data-craft="${o.id}">CRAFT</button>
        </div>`}).join("");return`<div class="craft-group"><div class="craft-group-title">${r}</div>${a}</div>`}).join(""),this.invCountEls={};for(const r of e)this.invCountEls[r]=t.querySelector(`[data-icount="${r}"]`);this.invItemEls={};for(const r of e)this.invItemEls[r]=t.querySelector(`.inv-item[data-item="${r}"]`);this.recipeEls={};for(const r of br){const a=s.querySelector(`.recipe[data-recipe="${r.id}"]`),o={};for(const l of Object.keys(r.cost)){const c=a.querySelector(`[data-cost="${r.id}:${l}"]`);o[l]={chip:c,have:c.querySelector("[data-have]")}}this.recipeEls[r.id]={root:a,chips:o,btn:a.querySelector("[data-craft]")}}}refreshInventory(t){const e=t.inventory;for(const s of Object.keys(this.invCountEls)){const r=e[s]||0;this.invCountEls[s].textContent=r;const a=this.invItemEls[s];a.classList.toggle("empty",r<=0&&!hi.includes(s)),a.classList.toggle("owned",hi.includes(s)&&r>0);const o=a.querySelector(".ii-use");hi.includes(s)?o.textContent=r>0?"EQUIP":"LOCKED":we[s].cat==="food"||we[s].cat==="drink"||we[s].cat==="medical"?o.textContent="USE":o.textContent=""}const n=t.nearFire();this.$("#craft-fire-note").innerHTML=n?`<span class="fire-ok">${ne("fire")} Fire nearby — cooking &amp; boiling ready</span>`:`<span class="fire-no">${ne("fire")} No lit fire nearby for cooking</span>`;for(const s of br){const r=this.recipeEls[s.id];let a=!0;for(const[h,u]of Object.entries(s.cost)){const d=e[h]||0;r.chips[h].have.textContent=d;const f=d>=u;r.chips[h].chip.classList.toggle("lack",!f),f||(a=!1)}const l=hi.includes(s.out)&&!s.kit&&(e[s.out]||0)>0,c=s.needFire&&!n;r.root.classList.toggle("locked",!a||l||c),l?(r.btn.textContent="OWNED",r.btn.disabled=!0):c?(r.btn.textContent="NEED FIRE",r.btn.disabled=!0):a?(r.btn.textContent="CRAFT",r.btn.disabled=!1):(r.btn.textContent="CRAFT",r.btn.disabled=!0)}this.$("#inv-status").innerHTML=`
      <div class="ist"><span>${ne("heart")} Health</span><b>${Math.round(t.player.health)}</b></div>
      <div class="ist"><span>${ne("food")} Hunger</span><b>${Math.round(t.player.hunger)}</b></div>
      <div class="ist"><span>${ne("drop")} Thirst</span><b>${Math.round(t.player.thirst)}</b></div>
      <div class="ist"><span>${ne("fire")} Warmth</span><b>${Math.round(t.player.warmth)}</b></div>`}showScreen(t){for(const[n,s]of Object.entries(this.screens))s.classList.toggle("active",n===t);const e=t===null;this.hud.classList.toggle("visible",e),this.el.hud.classList.toggle("playing",e),this.menuLayer.classList.toggle("active",!e)}hideBoot(){const t=document.getElementById("boot-screen");t&&(t.classList.add("done"),setTimeout(()=>t.remove(),900))}setMuted(t){this.el.btnSound.innerHTML=ne(t?"mute":"sound"),this.el.btnSound.classList.toggle("off",t)}toast(t,e="info",n=null){const s=document.createElement("div");for(s.className=`toast toast-${e}`,s.innerHTML=`${n?`<span class="toast-ico">${ne(n)}</span>`:""}<span class="toast-text">${t}</span>`,this.el.toasts.appendChild(s);this.el.toasts.children.length>4;)this.el.toasts.firstChild.remove();setTimeout(()=>{s.classList.add("out"),setTimeout(()=>s.remove(),350)},2700)}feed(t,e=null,n=""){const s=document.createElement("div");for(s.className=`feed ${n}`,s.innerHTML=`${e?`<span class="feed-ico">${ne(e)}</span>`:""}<span>${t}</span>`,this.el.feeds.appendChild(s);this.el.feeds.children.length>6;)this.el.feeds.firstChild.remove();setTimeout(()=>{s.classList.add("out"),setTimeout(()=>s.remove(),320)},2300)}banner(t,e="",n="info",s=3600){this.el.banner.className=`banner show banner-${n}`,this.el.bannerTitle.textContent=t,this.el.bannerSub.textContent=e,clearTimeout(this.bannerTimer),this.bannerTimer=setTimeout(()=>{this.el.banner.classList.remove("show")},s)}hitMarker(t=!1){const e=this.el.hitmark;e.classList.remove("show","kill"),e.offsetWidth,e.classList.add("show"),t&&e.classList.add("kill")}flashDamage(){this._flash(this.el.damageFlash,"on")}flashHeal(){this._flash(this.el.healFlash,"on")}_flash(t,e){t.classList.remove(e),t.offsetWidth,t.classList.add(e)}_set(t,e,n){return this.cache[t]===e?!1:(this.cache[t]=e,n(e),!0)}updateHud(t,e){const n=t.player,s=t.env,r=(p,M)=>{const y=Math.round(Ft(M,0,100));this._set(`bar-${p}`,y,()=>{this.el.bars[p].style.transform=`scaleX(${y/100})`,this.el.vals[p].textContent=y})};r("health",n.health),r("hunger",n.hunger),r("thirst",n.thirst),r("warmth",n.warmth);const a=Ft((55-n.warmth)/55,0,1);this._set("cold",Math.round(a*20),()=>{this.el.coldVignette.style.opacity=(a*.95).toFixed(2)});const o=n.warmth<30?"freezing":n.warmth<55?"cold":n.warmth>80?"warm":"ok";this._set("warm-class",o,()=>{this.hud.querySelector(".vital-warmth").dataset.state=o});const l=n.health<30?"low":"ok";this._set("hp-class",l,()=>{this.hud.querySelector(".vital-health").dataset.state=l}),this._set("day",s.day,p=>{this.el.day.textContent=`DAY ${p}`}),this._set("clock",Hm(s.hour),p=>{this.el.clock.textContent=p}),this._set("period",periodLabel(s),p=>{this.el.period.textContent=p});const c=Math.max(0,Math.ceil(t.rescueSeconds()));this._set("rescue",Mo(c),p=>{this.el.rescue.textContent=p});const h=(s.hour/24*100).toFixed(1);this._set("dayfill",h,p=>{this.el.dayFill.style.width=`${p}%`,this.el.dayNode.style.left=`${p}%`}),this._set("nightmode",s.night?1:0,p=>{this.$("#hud-daytrack").classList.toggle("night",!!p),this.el.period.classList.toggle("night",!!p)}),this._set("kills",t.kills,p=>{this.el.kills.textContent=p}),this._set("score",t.score,p=>{this.el.score.textContent=p});const u=[];n.nearFire&&u.push(["WARMING","warm"]),n.torchLit&&u.push(["TORCH LIT","warm"]),n.wading&&u.push(["WADING","cold"]),n.crouching&&u.push(["CROUCHED","plain"]),n.sprinting&&u.push(["SPRINTING","plain"]),n.health<32&&u.push(["CRITICAL","danger"]),n.warmth<25&&u.push(["FREEZING","cold"]),n.hunger<22&&u.push(["STARVING","danger"]),n.thirst<22&&u.push(["DEHYDRATED","danger"]),t.placementMode&&u.push(["PLACING — LMB CONFIRM · RMB CANCEL","build"]);const d=u.map(p=>p[0]).join("|");this._set("tags",d,()=>{this.$("#hud-status").innerHTML=u.map(([p,M])=>`<span class="tag tag-${M}">${p}</span>`).join("")});const f=t.activeTool,g=t.selectedSlot;this._set("tool",f.id+":"+g+":"+t.placementMode,()=>{this.el.weaponIco.innerHTML=ne(f.id==="fists"?"heart":yo[f.id]?.id?f.id:"hatchet"),this.el.weaponName.textContent=f.name.toUpperCase();const p=f.ranged?`${Math.round(f.range)}m`:`${f.range.toFixed(1)}m`,M=f.ranged?` · Ammo ${t.count("ammo")}`:"";this.el.weaponSub.textContent=`Damage ${f.damage} · Reach ${p}${M}`;let y=f.name.toUpperCase();t.placementMode&&(y=t.placementMode==="campfire"?"PLACE CAMPFIRE — LMB":"PLACE BARRICADE — LMB"),this.el.toolReadout.textContent=y}),f.ranged&&this._set("ammo",t.count("ammo"),()=>{const p=`${Math.round(f.range)}m`;this.el.weaponSub.textContent=`Damage ${f.damage} · Reach ${p} · Ammo ${t.count("ammo")}`});for(let p=0;p<an.length;p++){const M=an[p],y=t.hotbarCount(p),x=M.type==="tool"&&y<=0,A=M.type==="tool"?t.selectedSlot===p:M.type==="build"?t.placementMode===(M.item==="campfire_kit"?"campfire":"barricade"):!1,E=`${y}|${x?1:0}|${A?1:0}`;if(this.cache[`slot-${p}`]!==E){this.cache[`slot-${p}`]=E;const T=this.el.slots[p];T.classList.toggle("locked",x),T.classList.toggle("active",A),T.classList.toggle("empty",y<=0&&M.type!=="tool");const C=this.el.slotCounts[p];M.type==="tool"?C.textContent="":C.textContent=y>0?y:""}}this._set("xh",`${f.ranged?"ranged":""}${t.attackCooldown>.02||t.swingAnim>0?" busy":""}${e&&e.target&&e.target.tone==="enemy"?" enemy":""}`,p=>{this.el.crosshair.className=`crosshair ${p}`});const _=e&&e.target;_?this._set("tgt-key",`${_.label}|${_.tag}|${_.tone}|${Math.round((_.frac??0)*40)}`,()=>{this.el.target.classList.add("show"),this.el.target.dataset.tone=_.tone||"plain",this.el.targetName.textContent=_.label,this.el.targetTag.textContent=_.tag||"",this.el.targetFill.style.transform=`scaleX(${Ft(_.frac??1,0,1)})`}):this._set("tgt-key","",()=>{this.el.target.classList.remove("show")});const m=e&&e.prompt;if(m){const p=t.isTouchLayout&&m.mode!=="attack"?"TAP":t.isTouchLayout?"ATK":m.key;this._set("prompt",`${m.text}|${p}|${m.mode}`,()=>{this.el.prompt.classList.add("show"),this.el.promptKey.textContent=p,this.el.promptText.textContent=m.text})}else this._set("prompt","",()=>{this.el.prompt.classList.remove("show")})}_statsHtml(t){return`
      <div class="stat"><span class="stat-label">DAY REACHED</span><span class="stat-val">${t.day}</span></div>
      <div class="stat"><span class="stat-label">TIME SURVIVED</span><span class="stat-val">${Mo(t.time)}</span></div>
      <div class="stat"><span class="stat-label">ZOMBIES SLAIN</span><span class="stat-val">${t.kills}</span></div>
      <div class="stat"><span class="stat-label">SCORE</span><span class="stat-val">${t.score}</span></div>`}showPause(t){this.$("#pause-stats").innerHTML=this._statsHtml(t),this.showScreen("pause")}showDeath(t){this.$("#dead-cause").textContent=t.cause||"The valley claimed you.",this.$("#dead-stats").innerHTML=this._statsHtml(t),this.showScreen("dead")}showVictory(t){this.$("#victory-stats").innerHTML=this._statsHtml(t),this.showScreen("victory")}cycleTip(){this.tipIndex=(this.tipIndex+1)%_s.length;const t=this.$("#hud-tip"),e=this.$("#menu-tip");t&&(t.textContent=_s[this.tipIndex]),e&&(e.textContent=_s[this.tipIndex])}}function Gg(i){return ne(i)}class Vg{constructor(t,e){this.world=e,this.root=new Bt,this.root.name="viewmodel",t.add(this.root),this.models={},this.bases={},this.current="fists",this.swingT=-1,this.swingDur=.38,this.recoil=0,this.flashT=0,this.equipT=0,this.flameT=0,this.swayX=0,this.swayY=0,this._build()}_mk(t,e,n,s=0,r=0,a=0,o=0,l=0,c=0){const h=new fe(t,e);return h.position.set(s,r,a),h.rotation.set(o,l,c),h.castShadow=!1,h.receiveShadow=!1,h.frustumCulled=!1,n.add(h),h}_build(){const t=this.world,e=t.M,n=new $e({map:t.tex.skin,color:14074020,roughness:.88}),s=new $e({map:t.tex.clothTarp,color:9077352,roughness:.96}),r=new $e({map:t.tex.clothRed,color:10849654,roughness:.95});{const a=new Bt,o=l=>{const c=new Bt;return c.position.set(l*.27,-.37,-.34),c.rotation.set(-1.12,0,l*.24),this._mk(new Dr(.056,.3,4,10),n,c,0,.06,0),this._mk(new ie(.067,.072,.16,10),s,c,0,-.13,0),this._mk(new ie(.063,.065,.08,10),r,c,0,.01,0),this._mk(new hn(.078,10,8),n,c,0,.265,.01).scale.set(.92,1.04,1.14),a.add(c),c};o(1),o(-1),this.models.fists=a,this.bases.fists={pos:[0,0,0],rot:[0,0,0]},this.root.add(a)}{const a=new Bt;this._mk(new ie(.026,.032,.76,8),e.woodDark,a,0,.06,0),this._mk(new ie(.034,.034,.2,8),r,a,0,-.17,0),this._mk(new ge(.13,.14,.052),e.metalGrey,a,-.035,.38,0),this._mk(new ge(.1,.2,.026),e.metalRust,a,-.13,.385,0),this._mk(new ge(.065,.07,.062),e.metalDark,a,.03,.33,0),this._mk(new ge(.12,.035,.036),e.metalRust,a,-.03,.26,0),this.models.hatchet=a,this.bases.hatchet={pos:[.32,-.46,-.5],rot:[.2,-.38,.34]},this.root.add(a)}{const a=new Bt;this._mk(new ie(.024,.027,1.78,8),e.woodDark,a,0,.05,-.2,Math.PI/2,0,0),this._mk(new ie(.03,.032,.17,8),r,a,0,.05,-.99,Math.PI/2,0,0),this._mk(new Qn(.056,.24,8),e.metalGrey,a,0,.05,-1.25,-Math.PI/2,0,0),this._mk(new hn(.036,8,6),e.metalDark,a,0,.05,-1.12),this.models.spear=a,this.bases.spear={pos:[.3,-.37,-.55],rot:[.08,-.08,.12]},this.root.add(a)}{const a=new Bt;this._mk(new ge(.07,.095,.52),e.metalDark,a,0,0,-.3),this._mk(new ge(.062,.125,.36),e.woodDark,a,0,-.02,.11),this._mk(new ge(.06,.15,.09),e.wood,a,0,-.085,-.02,.35,0,0),this._mk(new ie(.022,.022,.7,10),e.metalGrey,a,0,.022,-.86,Math.PI/2,0,0),this._mk(new ie(.037,.037,.22,10),r,a,0,.022,-.56,Math.PI/2,0,0),this._mk(new mn(.031,.012,6,14),e.metalRust,a,0,.022,-1.19),this._mk(new ge(.02,.045,.03),e.metalDark,a,0,.062,-1.08),this._mk(new ge(.04,.035,.26),e.metalRust,a,0,.058,-.45),this._mk(new hn(.035,8,6),e.metalDark,a,0,.022,-.03);const o=new Ee;o.position.set(0,.022,-1.25),a.add(o);const l=new Jn({map:t.tex.flame,color:16765578,transparent:!0,opacity:.95,depthWrite:!1,blending:tn,fog:!1,rotation:Math.random()*6.28}),c=new vi(l);c.position.copy(o.position),c.scale.set(.36,.36,1),c.visible=!1,c.renderOrder=12,a.add(c);const h=new Rr(16758370,0,12,2);h.position.copy(o.position),a.add(h),a.userData={muzzle:o,flash:c,light:h},this.models.rifle=a,this.bases.rifle={pos:[.25,-.3,-.42],rot:[.03,-.05,.05]},this.root.add(a)}{const a=new Bt;this._mk(new ie(.024,.031,.58,8),e.barkDark,a,0,.05,0),this._mk(new ie(.05,.04,.18,10),r,a,0,.36,0),this._mk(new ie(.064,.052,.05,10),e.coalBed,a,0,.45,0);const o=[],l=[[0,.64,0,.26,.46,1],[-.035,.59,.02,.18,.32,.9],[.035,.6,-.02,.17,.3,.85]];for(const[u,d,f,g,_,m]of l){const p=new vi(new Jn({map:t.tex.flame,color:16777215,transparent:!0,opacity:m,depthWrite:!1,blending:tn,fog:!1}));p.position.set(u,d,f),p.scale.set(g,_,1),p.renderOrder=11,a.add(p),o.push({s:p,x:u,y:d,sx:g,sy:_,op:m,ph:Math.random()*6.28})}const c=new vi(new Jn({map:t.tex.glow,color:16751178,transparent:!0,opacity:.34,depthWrite:!1,blending:tn,fog:!1}));c.position.set(0,.62,0),c.scale.set(1.35,1.25,1),c.renderOrder=10,a.add(c);const h=new Rr(16751178,12,10,2);h.position.set(0,.64,-.05),a.add(h),a.userData={flames:o,glow:c,light:h},this.models.torch=a,this.bases.torch={pos:[.3,-.39,-.52],rot:[.2,-.12,.22]},this.root.add(a)}this.root.traverse(a=>{a.isSprite&&(a.frustumCulled=!1)}),this.setTool("fists",!0)}setTool(t,e=!1){if(this.models[t]||(t="fists"),!(t===this.current&&!e)){this.current=t;for(const n of Object.keys(this.models))this.models[n].visible=n===t;this.swingT=-1,this.recoil=0,this.flashT=0,this.equipT=e?0:1,this.models.rifle&&(this.models.rifle.userData.flash.visible=!1,this.models.rifle.userData.light.intensity=0)}}swing(t=.38){this.swingDur=Math.max(.15,t),this.swingT=0}fireRifle(){this.recoil=1,this.flashT=.06;const t=this.models.rifle.userData;t.flash.material.rotation=Math.random()*6.28;const e=.3+Math.random()*.2;t.flash.scale.set(e,e*.86,1),t.flash.visible=!0,t.light.intensity=24}getMuzzleWorld(t){return this.root.updateMatrixWorld(!0),this.models.rifle.userData.muzzle.getWorldPosition(t)}update(t,e){const n=!!e.hide;if(this.root.visible=!n,n)return;const s=this.current,r=this.models[s],a=this.bases[s],o=e.time||0,l=Ft(e.moveAmt||0,0,1.4),c=e.bobPhase||0,h=(e.sprinting?1.5:1)*l,u=Ft(-(e.lookDX||0)*6e-4,-.028,.028),d=Ft(-(e.lookDY||0)*6e-4,-.028,.028);this.swayX=jt(this.swayX,u,9,t),this.swayY=jt(this.swayY,d,9,t),this.equipT=Math.max(0,this.equipT-t*5.2);const f=this.equipT*this.equipT;this.recoil=Math.max(0,this.recoil-t*6.5),this.flashT-=t;const g=Math.sin(c)*.011*h,_=Math.abs(Math.cos(c))*.013*h+Math.sin(o*1.6)*.0022;let m=this.swayX+g,p=-f*.3+_-Math.abs(this.swayX)*.25+(e.crouching?.012:0),M=0,y=this.swayY*.85+Math.sin(o*1.3)*.004,x=this.swayX*1.3,A=this.swayX*.7;if(this.swingT>=0){this.swingT+=t;const E=Ft(this.swingT/this.swingDur,0,1),T=Math.sin(Math.pow(E,.72)*Math.PI);s==="fists"?(m-=T*.17,p+=T*.1,M-=T*.36,y-=T*.5,x+=T*.22):s==="hatchet"?(m-=T*.24,p+=T*.06,M-=T*.2,y-=T*.95,x+=T*.35,A+=T*.6):s==="spear"?(m-=T*.09,p+=T*.05,M-=T*.64,y-=T*.12,x+=T*.05):s==="torch"&&(m-=T*.09,M-=T*.13,y-=T*.8,A+=T*.35),E>=1&&(this.swingT=-1)}if(s==="rifle"){const E=this.recoil;M+=E*.1,p+=E*.022,y+=E*.16,A-=E*.045;const T=r.userData;T.flash.visible=this.flashT>0,T.light.intensity=this.flashT>0?24*Ft(this.flashT/.06,0,1):0}if(s==="torch"){this.flameT+=t;const E=r.userData;for(let T=0;T<E.flames.length;T++){const C=E.flames[T],S=.92+.14*Math.sin(this.flameT*(9+T*1.9)+C.ph),v=.88+.24*Math.max(0,Math.sin(this.flameT*(11+T*1.4)+C.ph*2.1));C.s.scale.set(C.sx*S,C.sy*v,1),C.s.material.opacity=C.op*(.82+.18*Math.sin(this.flameT*17+C.ph)),C.s.position.x=C.x+Math.sin(this.flameT*6.5+C.ph)*.01}E.glow.material.opacity=.3+.08*Math.sin(this.flameT*13.7),E.light.intensity=11+Math.sin(this.flameT*15.3)*1.8+Math.sin(this.flameT*31.7)*.9}r.position.set(a.pos[0]+m,a.pos[1]+p,a.pos[2]+M),r.rotation.set(a.rot[0]+y,a.rot[1]+x,a.rot[2]+A)}}const wa=["cooked_meat","canned_food","berries","raw_meat"],Ea=["clean_water","dirty_water"],Wg=["hatchet","spear","rifle","torch"],mc=(cn.rescueDay-1)*24+cn.rescueHour,mr=new D,gr=new D,$n=new D,Ta=new D,Aa=new mt(0,0);class Xg{constructor(){this.viewport=document.getElementById("viewport"),this.isTouchLayout=window.matchMedia("(pointer: coarse)").matches||"ontouchstart"in window||window.innerWidth<=820,this.state="menu",this.frame=0,this.runTime=0,this.menuTime=0,this.deadT=0,this.kills=0,this.score=0,this.selectedSlot=0,this.activeToolId="fists",this.activeTool=yo.fists,this.attackCooldown=0,this.swingAnim=0,this.pendingHit=null,this.placementMode=null,this.placementValid=!0,this.trauma=0,this.aim={target:null,prompt:null},this.locked=!1,this.waveTimer=42,this.audioEnvTimer=0,this.tipTimer=0,this.keys=new Set,this.jumpQueued=!1,this.lookDX=0,this.lookDY=0,this.touch={x:0,y:0,sprint:!1,crouch:!1,attackHeld:!1,joyId:null,joyCx:0,joyCy:0,joyR:46,lookId:null,lookX:0,lookY:0},this.mouse={down:!1},this._setupRenderer(),this.scene=new yu,this.camera=new Qe(72,window.innerWidth/window.innerHeight,.07,340),this.camera.rotation.order="YXZ",this.scene.add(this.camera),this.world=new eh(this.scene),this.world.onFireOut=t=>{t&&t.kind==="campfire"&&(this.audio.fireOut(),this.ui?.toast("A campfire burned out","warn","fire"))},this.zombies=new zg(this.scene,this.world,this),this.audio=new Bg,this.ui=new Hg(this),this.viewModel=new Vg(this.camera,this.world),this.raycaster=new Zu,this.raycaster.far=80,this.env=ba(),this.menuEnv=ba(),this.menuFocus=new D(2,1.5,4),this.player=this._newPlayer(),this._setupPlacementGhosts(),this._bindEvents(),this.ui.bindTouchControls(),this._applyTouchLayout(),window.addEventListener("resize",()=>this._onResize()),this._resetRunState(),this.state="menu",this.ui.showScreen("menu"),this.ui.hideBoot(),this.clock=new Yu,this._loop=this._loop.bind(this),requestAnimationFrame(this._loop)}_setupRenderer(){const t=new Im({antialias:!0,powerPreference:"high-performance",stencil:!1});t.setPixelRatio(Math.min(window.devicePixelRatio||1,1.75)),t.setSize(window.innerWidth,window.innerHeight),t.shadowMap.enabled=!0,t.shadowMap.type=_c,t.toneMapping=xc,t.toneMappingExposure=1.05,t.outputColorSpace=Re,t.domElement.id="game-canvas",this.viewport.appendChild(t.domElement),this.renderer=t}_newPlayer(){return{pos:new D(at.spawn.x,kt(at.spawn.x,at.spawn.z),at.spawn.z),vx:0,vz:0,velY:0,yaw:at.spawn.yaw,pitch:at.spawn.pitch,onGround:!0,crouching:!1,sprinting:!1,eyeH:me.eyeHeight,health:me.maxHealth,hunger:82,thirst:76,warmth:88,stamina:me.maxStamina,staminaDelay:0,bobPhase:0,moveAmt:0,stepTimer:0,landDip:0,wading:!1,wadingDepth:0,nearFire:!1,torchLit:!1,healLeft:0,lastHurt:-99,recoilPitch:0,shiver:0,alive:!0,warm:0}}_setupPlacementGhosts(){const t=a=>new $e({color:a,transparent:!0,opacity:.55,roughness:.8,depthWrite:!1,emissive:a,emissiveIntensity:.35}),e=new Bt,n=new fe(new ie(.66,.72,.16,16),t(10474346));n.position.y=.08;const s=new fe(new ie(.3,.4,.5,10),t(10474346));s.position.y=.26,e.add(n,s),e.visible=!1,this.scene.add(e),this.ghostCampfire=e;const r=new fe(new ge(3.1,1.75,.24),t(10474346));r.visible=!1,this.scene.add(r),this.ghostBarricade=r,this.ghostMats=[n.material,s.material,r.material]}_applyTouchLayout(){document.body.classList.toggle("touch-layout",this.isTouchLayout)}_onResize(){const t=window.innerWidth,e=window.innerHeight;this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.renderer.setSize(t,e);const n=window.matchMedia("(pointer: coarse)").matches||"ontouchstart"in window||t<=820;n!==this.isTouchLayout&&(this.isTouchLayout=n,this._applyTouchLayout())}_requestLock(){if(this.isTouchLayout)return;const t=this.renderer.domElement;try{const e=t.requestPointerLock?.();e&&e.catch&&e.catch(()=>{})}catch{}}_exitLock(){if(document.pointerLockElement)try{document.exitPointerLock()}catch{}}_bindEvents(){const t=this.renderer.domElement;document.addEventListener("pointerlockchange",()=>{const e=document.pointerLockElement===t;this.locked&&!e&&this.state==="playing"&&this.pause(),this.locked=e}),t.addEventListener("contextmenu",e=>e.preventDefault()),t.addEventListener("mousedown",e=>{if(!(this.state!=="playing"||this.isTouchLayout)){if(document.pointerLockElement!==t){this._requestLock();return}e.button===0?this.tryAttack():e.button===2&&this.placementMode&&this.cancelPlacement()}}),document.addEventListener("mousemove",e=>{if(this.state!=="playing"||document.pointerLockElement!==t)return;const n=this.player,s=Ft(e.movementX||0,-90,90),r=Ft(e.movementY||0,-90,90);n.yaw-=s*.0021,n.pitch=Ft(n.pitch-r*.0019,-1.42,1.42),this.lookDX+=s,this.lookDY+=r}),window.addEventListener("keydown",e=>{if((e.code==="Tab"||e.code==="Space"||e.code.startsWith("Arrow"))&&(this.state==="playing"||this.state==="inventory")&&e.preventDefault(),e.code==="KeyM"&&!e.repeat){this.toggleMute();return}if(e.code==="Tab"||e.code==="KeyI"){if(e.repeat)return;this.state==="playing"?(e.preventDefault(),this.openInventory()):this.state==="inventory"&&(e.preventDefault(),this.closeInventory());return}if(e.code==="Escape"){if(e.repeat)return;this.state==="playing"?this.placementMode?this.cancelPlacement():this.pause():this.state==="inventory"?this.closeInventory():this.state==="paused"&&this.resume();return}if(this.state==="playing"){if(e.code==="KeyE"&&!e.repeat){this.interact();return}if(e.code==="Space"&&!e.repeat&&(this.jumpQueued=!0),e.code==="KeyP"&&!e.repeat){this.pause();return}if(e.code.startsWith("Digit")&&!e.repeat){const n=Number(e.code.slice(5));n>=1&&n<=an.length&&this.hotbarAction(n-1)}this.keys.add(e.code)}}),window.addEventListener("keyup",e=>{this.keys.delete(e.code)}),window.addEventListener("blur",()=>{this.keys.clear(),this.touch.sprint=!1,this.touch.crouch=!1,this.touch.attackHeld=!1,this.touch.x=0,this.touch.y=0,this.state==="playing"&&this.runTime>.5&&this.pause()}),document.addEventListener("visibilitychange",()=>{document.hidden&&this.state==="playing"&&this.pause()}),t.addEventListener("wheel",e=>{this.state==="playing"&&(e.preventDefault(),this.cycleTool(e.deltaY>0?1:-1))},{passive:!1})}touchLookStart(t){if(!(this.state!=="playing"||this.touch.lookId!==null)){this.touch.lookId=t.pointerId,this.touch.lookX=t.clientX,this.touch.lookY=t.clientY;try{t.currentTarget.setPointerCapture(t.pointerId)}catch{}}}touchLookMove(t){if(this.touch.lookId!==t.pointerId||this.state!=="playing")return;const e=t.clientX-this.touch.lookX,n=t.clientY-this.touch.lookY;this.touch.lookX=t.clientX,this.touch.lookY=t.clientY;const s=this.player;s.yaw-=e*.0044,s.pitch=Ft(s.pitch-n*.0038,-1.42,1.42),this.lookDX+=e*1.5,this.lookDY+=n*1.5}touchLookEnd(t){this.touch.lookId===t.pointerId&&(this.touch.lookId=null)}touchJoyStart(t){if(this.state!=="playing")return;t.preventDefault();const e=this.ui.el.joy,n=e.getBoundingClientRect();this.touch.joyId=t.pointerId,this.touch.joyCx=n.left+n.width/2,this.touch.joyCy=n.top+n.height/2,this.touch.joyR=n.width*.36;try{e.setPointerCapture(t.pointerId)}catch{}this._joyUpdate(t.clientX,t.clientY)}touchJoyMove(t){this.touch.joyId===t.pointerId&&(t.preventDefault(),this._joyUpdate(t.clientX,t.clientY))}touchJoyEnd(t){this.touch.joyId===t.pointerId&&(this.touch.joyId=null,this.touch.x=0,this.touch.y=0,this.ui.el.joyKnob.style.transform="translate(-50%, -50%)")}_joyUpdate(t,e){const n=t-this.touch.joyCx,s=e-this.touch.joyCy,r=this.touch.joyR||46,a=Math.hypot(n,s),o=a>r?r/a:1,l=n*o/r,c=s*o/r,h=.16;this.touch.x=Math.abs(l)<h?0:l,this.touch.y=Math.abs(c)<h?0:-c,this.ui.el.joyKnob.style.transform=`translate(calc(-50% + ${(n*o).toFixed(1)}px), calc(-50% + ${(s*o).toFixed(1)}px))`}touchAttackDown(){this.touch.attackHeld=!0,this.tryAttack()}touchAttackUp(){this.touch.attackHeld=!1}touchJump(){this.jumpQueued=!0}touchToggle(t){if(this.state!=="playing")return;this.touch[t]=!this.touch[t],(t==="sprint"?this.ui.el.tSprint:this.ui.el.tCrouch).classList.toggle("on",this.touch[t]),this.audio.ui()}_resetRunState(){this.runTime=0,this.deadT=0,this.kills=0,this.score=0,this.selectedSlot=0,this.attackCooldown=0,this.swingAnim=0,this.pendingHit=null,this.trauma=0,this.placementMode=null,this.ghostCampfire.visible=!1,this.ghostBarricade.visible=!1,this.waveTimer=42,this.lookDX=0,this.lookDY=0,this.keys.clear(),this.jumpQueued=!1,this.touch.x=0,this.touch.y=0,this.touch.sprint=!1,this.touch.crouch=!1,this.touch.attackHeld=!1,this.ui?.el&&(this.ui.el.tSprint.classList.remove("on"),this.ui.el.tCrouch.classList.remove("on"));const t=this.player=this._newPlayer();t.health=me.maxHealth,t.hunger=82,t.thirst=76,t.warmth=88,t.stamina=me.maxStamina,this.inventory={...Nm},this.env=ba(),Sa(this.env,0),this.audio.setNight(0),this.world.reset(),this.zombies.reset(),this._updateActiveTool(),this.camera.position.set(t.pos.x,t.pos.y+t.eyeH,t.pos.z),this.camera.rotation.set(t.pitch,t.yaw,0),this.camera.fov=72,this.camera.updateProjectionMatrix(),this.ui.cache={},this.aim={target:null,prompt:null}}startRun(){this.audio.init(),this.audio.ui(),this._resetRunState(),this.state="playing",this.ui.cache={},this.ui.showScreen(null),this.ui.refreshInventory(this),this.ui.banner("DAY 1 — HOLD OUT UNTIL RESCUE","Gather supplies, craft tools and keep a fire alive. Rescue arrives Day 3 at 06:00.","info",4200),setTimeout(()=>{this.state==="playing"&&this.runTime<8&&this.ui.toast("Press TAB to craft · E to interact · LMB to strike","info","hammer")},1400),this._requestLock()}pause(){this.state==="playing"&&(this.state="paused",this.keys.clear(),this.touch.attackHeld=!1,this._exitLock(),this.audio.ui(),this.ui.showPause(this._stats()))}resume(){this.state==="paused"&&(this.state="playing",this.ui.showScreen(null),this.audio.ui(),this._requestLock())}openInventory(){this.state==="playing"&&(this.state="inventory",this.keys.clear(),this.touch.attackHeld=!1,this.placementMode&&this.cancelPlacement(),this._exitLock(),this.audio.ui(),this.ui.refreshInventory(this),this.ui.showScreen("inventory"))}closeInventory(){this.state==="inventory"&&(this.state="playing",this.ui.showScreen(null),this.audio.ui(),this._requestLock())}toggleMute(){this.audio.init(),this.audio.setMuted(!this.audio.muted),this.ui.setMuted(this.audio.muted),this.audio.muted||this.audio.ui()}_stats(){return{day:this.env.day,time:this.runTime,kills:this.kills,score:this.score,cause:this._cause||"The valley claimed you."}}_loop(){requestAnimationFrame(this._loop);const t=Math.min(this.clock.getDelta(),.05);if(this.frame+=t,this.state==="playing")this.runTime+=t,this._updateEnvAndClock(t),this._updatePlayer(t),this._updateSurvival(t),this._updateTimers(t),this._updatePlacement(),this.world.playerPos=this.player.pos,this.zombies.update(t,this.runTime,this.env,this),this._computeAim(),this.world.update(t,this.runTime,this.env,this.camera,Ta.set(this.player.pos.x,this.player.pos.y+1,this.player.pos.z),this.renderer),this._updateAudioEnv(t),this.ui.updateHud(this,this.aim),this.viewModel.update(t,{hide:!!this.placementMode||this.camera.fov<0,time:this.runTime,moveAmt:this.player.moveAmt,sprinting:this.player.sprinting,bobPhase:this.player.bobPhase,crouching:this.player.crouching,lookDX:this.lookDX,lookDY:this.lookDY}),this.lookDX=0,this.lookDY=0,this.touch.attackHeld&&this.tryAttack(),this._checkVictory(),this._updateTip(t);else if(this.state==="menu")this.menuTime+=t,Sa(this.menuEnv,25+this.menuTime*.5),this._updateMenuCamera(t),this.world.playerPos={x:999,z:999},this.world.update(t,this.menuEnv.elapsed+12,this.menuEnv,this.camera,Ta.set(0,1.2,-6),this.renderer),this.renderer.toneMappingExposure=this.menuEnv.exposure;else if(this.state==="dead"||this.state==="victory"){this.deadT+=t,this.world.playerPos=this.player.pos,this.world.update(t*.4,this.runTime,this.env,this.camera,Ta.set(this.player.pos.x,this.player.pos.y+1,this.player.pos.z),this.renderer);const e=this.player;if(e.alive){const n=De(0,1.1,this.deadT),s=kt(e.pos.x,e.pos.z);this.camera.position.y=jt(this.camera.position.y,s+.38,4.5,t),this.camera.rotation.z=jt(this.camera.rotation.z,.62*n*(this._deathRoll||1),3.2,t),this.camera.position.x=e.pos.x,this.camera.position.z=e.pos.z,this.camera.rotation.y=jt(this.camera.rotation.y,e.yaw+.25*n,2,t),this.camera.rotation.x=jt(this.camera.rotation.x,Ft(e.pitch-.22,-1.4,1.4),2.5,t)}else{const n=De(0,2.2,this.deadT);this.camera.position.x=jt(this.camera.position.x,e.pos.x,1.5,t),this.camera.position.z=jt(this.camera.position.z,e.pos.z,1.5,t),this.camera.position.y=jt(this.camera.position.y,e.pos.y+e.eyeH+1.4*n,1.6,t),mr.set(at.radioTower.x,kt(at.radioTower.x,at.radioTower.z)+10.5,at.radioTower.z),gr.copy(mr).sub(this.camera.position).normalize(),e.yaw=jt(e.yaw,Math.atan2(-gr.x,-gr.z),1.6,t),e.pitch=jt(e.pitch,Math.asin(Ft(gr.y,-1,1)),1.6,t),this.camera.rotation.set(e.pitch,e.yaw,0)}this.camera.updateMatrixWorld(!0)}else this.world.playerPos=this.player.pos;this.renderer.render(this.scene,this.camera)}_updateMenuCamera(t){const e=this.menuTime,n=kt(4.4,13.6);this.camera.position.set(4.2+Math.sin(e*.11)*.9,n+2.55+Math.sin(e*.17)*.12,13.4+Math.cos(e*.09)*.5),this.camera.lookAt(-.8+Math.sin(e*.07)*.5,n+1.5,-8.5),this.camera.fov=58,this.camera.updateProjectionMatrix(),this.camera.updateMatrixWorld(!0),this.renderer.toneMappingExposure=this.menuEnv.exposure}_updateTip(t){this.tipTimer+=t,this.tipTimer>14&&(this.tipTimer=0,this.ui.cycleTip())}_updateEnvAndClock(t){const e=this.env,n=e.night,s=e.day;if(Sa(e,this.runTime),this.renderer.toneMappingExposure=e.exposure,!n&&e.night?this._onNightfall():n&&!e.night&&this._onDawn(s,e.day),e.night&&(this.waveTimer-=t,this.waveTimer<=0&&e.nightAmt>.55&&(this.waveTimer=40+Math.random()*12,this.zombies.aliveCount<18))){const r=this.zombies.spawnWave(2+e.day,this.player.pos,e,17,28);r>0&&(this.ui.toast(`A horde approaches — ${r} infected`,"danger","skull"),this.audio.nightfall())}}_onNightfall(){const t=this.env;this.ui.banner(`NIGHTFALL — DAY ${t.day}`,"The horde stirs. Keep a fire between you and the dark.","danger",4200),this.audio.nightfall(),this.audio.setNight(1);const e=this.zombies.spawnWave(3+t.day,this.player.pos,t,16,26);e>0&&this.ui.toast(`${e} infected caught your scent`,"danger","skull"),this.waveTimer=38}_onDawn(t,e){if(this.audio.setNight(0),e>t){const n=Math.max(0,this.rescueSeconds());this.ui.banner(`DAWN — DAY ${e}`,`You survived the night. Rescue in ${Mo(n)}.`,"good",4200),this.audio.fireLight(),this.ui.toast(`Day ${e} — keep going`,"good","sun")}}_updateAudioEnv(t){this.audioEnvTimer-=t,this.audioEnvTimer<=0&&(this.audioEnvTimer=.5,this.audio.setNight(this.env.nightAmt))}rescueSeconds(){const t=cn.startHour+this.runTime/cn.dayLength*24;return Math.max(0,(mc-t)*(cn.dayLength/24))}_checkVictory(){cn.startHour+this.runTime/cn.dayLength*24>=mc&&this._win()}_win(){if(this.state!=="playing")return;this.state="victory",this.player.alive=!1,this._deathRoll=1,this.deadT=0,this._exitLock(),this.keys.clear(),this.touch.attackHeld=!1,this.audio.rescue();const t=at.radioTower.x,e=at.radioTower.z,n=kt(t,e)+3.2;this.world.glow.emit(t,n,e,{count:46,color:16734778,speed:2.4,up:9,spread:.8,size:.32,sizeEnd:.04,life:2.6,lifeJitter:.35,gravity:-1.2,drag:.5,alpha:1,alphaEnd:0,radius:.5}),this.world.smoke.emit(t,n,e,{count:26,color:12081732,speed:.8,up:4,spread:.6,size:.6,sizeEnd:3.2,life:3.4,gravity:-.5,drag:.4,alpha:.5,alphaEnd:0,radius:.5}),this.ui.showVictory(this._stats())}die(t){this.state==="playing"&&(this._cause=t,this.state="dead",this.player.alive=!1,this.player.health=0,this._deathRoll=Math.random()<.5?1:-1,this.deadT=0,this._exitLock(),this.keys.clear(),this.touch.attackHeld=!1,this.audio.death(),this.viewModel.root.visible=!1,this.ui.showDeath(this._stats()))}_updatePlayer(t){const e=this.player,n=this.keys;let s=0,r=0;(n.has("KeyW")||n.has("ArrowUp"))&&(r+=1),(n.has("KeyS")||n.has("ArrowDown"))&&(r-=1),(n.has("KeyD")||n.has("ArrowRight"))&&(s+=1),(n.has("KeyA")||n.has("ArrowLeft"))&&(s-=1),s+=this.touch.x,r+=this.touch.y;const a=Math.hypot(s,r);a>1&&(s/=a,r/=a);const o=a>.08;e.crouching=n.has("KeyC")||n.has("ControlLeft")||this.touch.crouch;const l=n.has("ShiftLeft")||n.has("ShiftRight")||this.touch.sprint;e.sprinting=l&&!e.crouching&&o&&e.stamina>.5&&e.wadingDepth<.6,e.sprinting?(e.stamina=Math.max(0,e.stamina-me.staminaSprint*t),e.staminaDelay=.75,e.stamina<=0&&(e.sprinting=!1)):(e.staminaDelay=Math.max(0,e.staminaDelay-t),e.staminaDelay<=0&&(e.stamina=Math.min(me.maxStamina,e.stamina+(e.crouching?22:14)*t)));const c=Math.sin(e.yaw),h=Math.cos(e.yaw),u=-c,d=-h,f=h,g=-c;let _=f*s+u*r,m=g*s+d*r;const p=Math.hypot(_,m);p>1&&(_/=p,m/=p);let M=e.crouching?me.crouchSpeed:e.sprinting?me.sprintSpeed:me.walkSpeed;e.wadingDepth>.05&&(M*=gn(1,.56,Ft(e.wadingDepth/.85,0,1))),(e.hunger<=0||e.thirst<=0)&&(M*=.88),e.vx=jt(e.vx,_*M,e.onGround?12:3.5,t),e.vz=jt(e.vz,m*M,e.onGround?12:3.5,t),e.pos.x+=e.vx*t,e.pos.z+=e.vz*t,this._resolvePlayerCollisions();const y=Math.hypot(e.pos.x,e.pos.z);y>at.playRadius&&(e.pos.x=e.pos.x/y*at.playRadius,e.pos.z=e.pos.z/y*at.playRadius),this.jumpQueued&&(this.jumpQueued=!1,e.onGround&&e.stamina>=6&&e.wadingDepth<.45&&(e.velY=me.jumpSpeed,e.stamina-=6,e.staminaDelay=.6,e.onGround=!1,this.audio.step("dirt",!1))),e.velY-=me.gravity*t,e.pos.y+=e.velY*t;const x=kt(e.pos.x,e.pos.z);e.pos.y<=x?(!e.onGround&&e.velY<-5&&(e.landDip=Math.min(.24,-e.velY*.024),this.audio.step(e.wading?"water":"dirt",!1)),e.pos.y=x,e.velY=0,e.onGround=!0):e.pos.y>x+.06&&(e.onGround=!1),e.wadingDepth=this.world.isWaterAt(e.pos.x,e.pos.z)?Math.max(0,this.world.waterLevel-kt(e.pos.x,e.pos.z)):0,e.wading=e.wadingDepth>.08;const A=Math.hypot(e.vx,e.vz);if(e.moveAmt=jt(e.moveAmt,Ft(A/me.walkSpeed,0,1.4),10,t),e.onGround&&A>.45){const E=e.sprinting?11.5:e.crouching?6.2:8.4;e.bobPhase+=t*E*Ft(A/(e.sprinting?me.sprintSpeed:me.walkSpeed),.55,1.3),e.stepTimer-=t,e.stepTimer<=0&&(e.stepTimer=e.sprinting?.31:e.crouching?.62:.45,this.audio.step(e.wading?"water":"dirt",e.sprinting),e.wading&&this.world.debris.emit(e.pos.x,this.world.waterLevel+.05,e.pos.z,{count:7,color:12572376,speed:2,up:1.6,spread:.8,size:.06,life:.5,gravity:9,radius:.2}))}else e.stepTimer=Math.min(e.stepTimer,.1);e.eyeH=jt(e.eyeH,e.crouching?me.crouchHeight:me.eyeHeight,10,t),e.landDip=jt(e.landDip,0,9,t),e.torchLit=this.activeToolId==="torch"&&this.count("torch")>0,this._applyCamera(t)}_resolvePlayerCollisions(){const t=this.player,e=this.world.colliders;for(let n=0;n<2;n++)for(let s=0;s<e.length;s++){const r=e[s];if(!r.active)continue;const a=t.pos.x-r.x,o=t.pos.z-r.z,l=r.r+me.radius,c=a*a+o*o;if(c<l*l){const h=Math.sqrt(c)||1e-4;t.pos.x=r.x+a/h*l,t.pos.z=r.z+o/h*l}}}_applyCamera(t){const e=this.player;this.trauma=Math.max(0,this.trauma-t*1.5);const n=this.trauma*this.trauma,s=this.frame,r=Math.sin(s*71)*.024*n,a=Math.sin(s*57+1.3)*.022*n,o=Math.sin(s*43+.7)*.03*n,l=e.warmth<28?(1-e.warmth/28)*.006*Math.sin(s*37):0,c=Math.sin(e.yaw),h=Math.cos(e.yaw),u=e.sprinting?1.45:e.crouching?.7:1,d=Math.sin(e.bobPhase*2)*.032*e.moveAmt*u,f=Math.cos(e.bobPhase)*.026*e.moveAmt*u;this.camera.position.set(e.pos.x+h*f,e.pos.y+e.eyeH+d-e.landDip,e.pos.z-c*f),e.recoilPitch=jt(e.recoilPitch,0,11,t),this.camera.rotation.set(e.pitch+r+e.recoilPitch,e.yaw+a,o+l);const g=72+(e.sprinting?4.2:0)-(e.crouching?1.5:0);Math.abs(this.camera.fov-g)>.02&&(this.camera.fov=jt(this.camera.fov,g,6,t),this.camera.updateProjectionMatrix()),this.camera.updateMatrixWorld(!0)}_updateSurvival(t){const e=this.player,n=this.env;e.hunger=Math.max(0,e.hunger-me.hungerDrain*(1+(e.sprinting?.4:0))*t),e.thirst=Math.max(0,e.thirst-me.thirstDrain*(1+(e.sprinting?.5:0))*t);let s=0,r=!1;for(const c of this.world.fires){if(!c.active)continue;const h=Math.hypot(c.x-e.pos.x,c.z-e.pos.z),u=c.radius+1.2;h<u&&(r=!0,s=Math.max(s,1-Ft(h/u,0,1)))}e.nearFire=r;let o=-1.65*(.13+n.nightAmt*1.05)*(e.wading?2.2:1);e.torchLit&&(o+=5.5),r&&(o+=9+s*19),e.warmth=Ft(e.warmth+o*t,0,100),e.warm=o>.5?1:0;let l=0;if(e.hunger<=0&&(l+=.85),e.thirst<=0&&(l+=1.15),e.warmth<=0&&(l+=.7),l>0&&(e.health=Math.max(0,e.health-l*t),e.health<=0)){const c=e.warmth<=0&&n.nightAmt>.4?"You froze to death in the dark.":e.thirst<=0?"You died of thirst.":e.hunger<=0?"You starved in the valley.":"The valley claimed you.";this.die(c);return}if(e.healLeft>0){const c=Math.min(e.healLeft,8.5*t);e.health=Math.min(me.maxHealth,e.health+c),e.healLeft-=c}else e.hunger>40&&e.thirst>40&&e.warmth>25&&e.health<me.maxHealth&&this.runTime-e.lastHurt>5&&(e.health=Math.min(me.maxHealth,e.health+.55*t));this._warn("hunger",e.hunger<22,"You're starving — eat something",26),this._warn("thirst",e.thirst<22,"You're dehydrated — drink something",26),this._warn("warmth",e.warmth<24,"You're freezing — get to a fire or light a torch",26),this._warn("health",e.health<30,"You are badly hurt — use a bandage",24)}_warn(t,e,n,s){const r=this._warnings||(this._warnings={});if(!e){r[t]=0;return}r[t]=(r[t]||0)-1/60,r[t]<=0&&(r[t]=s,this.audio.deny(),this.ui.toast(n,"warn",t==="warmth"?"fire":t==="health"?"heart":t==="thirst"?"drop":"food"))}_updateTimers(t){if(this.attackCooldown>0&&(this.attackCooldown=Math.max(0,this.attackCooldown-t)),this.swingAnim>0&&(this.swingAnim=Math.max(0,this.swingAnim-t)),this.pendingHit&&(this.pendingHit.t-=t,this.pendingHit.t<=0)){const e=this.pendingHit.tool;this.pendingHit=null,this._resolveMeleeHit(e)}this.player.healLeft>0}_nearPond(){return Math.hypot(this.player.pos.x-at.pond.x,this.player.pos.z-at.pond.z)<10.8}_computeAim(){this.raycaster.setFromCamera(Aa,this.camera),this.raycaster.far=64;const t=this.raycaster.intersectObjects(this.world.aimMeshes,!1);let e=null;for(const l of t){if(l.distance>3.35)break;const c=l.object.userData.aim;if(!c)continue;const h=c.data;let u=!1;if(c.type==="node"?u=h.active&&h.state==="alive":c.type==="crate"?u=h.aimActive&&!h.opened:c.type==="water"?u=h.aimActive&&h.charges>0:c.type==="barricade"&&(u=h.aimActive&&!h.dead),!!u){e={type:c.type,data:h,dist:l.distance,point:l.point};break}}const n=this.zombies.getHitMeshes();let s=null;if(n.length){const l=this.raycaster.intersectObjects(n,!1),c=this.activeTool.ranged?62:26;for(const h of l){if(h.distance>c)break;const u=h.object.userData.zombie;if(!(!u||!u.alive)){s={type:"zombie",data:u,dist:h.distance,point:h.point,part:h.object.userData.part};break}}}let r=null,a=null;if(s&&(!e||s.dist<e.dist)){const l=s.data,c=l.type==="brute"?"BRUTE · INFECTED":l.type==="runner"?"RUNNER · INFECTED":"INFECTED";r={label:l.cfg.name,tag:c,frac:Ft(l.hp/l.maxHp,0,1),tone:"enemy"}}else if(e){const l=e.data;e.type==="node"?(r={label:l.cfg.name,tag:"RESOURCE",frac:Ft(l.hp/l.maxHp,0,1),tone:"resource"},a={key:"LMB",text:`${l.cfg.action} ${l.cfg.name}`,mode:"attack",action:"attack"}):e.type==="crate"?(r={label:l.label,tag:"SUPPLY CACHE",frac:1,tone:"loot"},a={key:"E",text:`Open ${l.label}`,mode:"interact",action:"crate",data:l}):e.type==="water"?(r={label:"Water Barrel",tag:"WATER",frac:l.charges/l.maxCharges,tone:"loot"},a={key:"E",text:"Collect Dirty Water",mode:"interact",action:"water",data:l}):e.type==="barricade"&&(r={label:"Barricade",tag:"DEFENSE",frac:l.hp/l.maxHp,tone:"ally"})}if(!r&&!a){let l=null,c=3.1;for(const h of this.world.fires){if(h.permanent)continue;const u=Math.hypot(h.x-this.player.pos.x,h.z-this.player.pos.z);u<c&&(c=u,l=h)}l&&this.count("wood")>0?(r={label:"Campfire",tag:l.active?"FIRE":"EMBERS",frac:Ft(l.fuel/l.maxFuel,0,1),tone:"fire"},a={key:"E",text:`Add Wood (${this.count("wood")})`,mode:"interact",action:"fuel",data:l}):this._nearPond()&&(a={key:"E",text:"Collect Dirty Water",mode:"interact",action:"pond"})}this.aim={target:r,prompt:a}}usePrompt(){if(this.state!=="playing")return;const t=this.aim&&this.aim.prompt;t&&(t.mode==="attack"?this.tryAttack():this.interact())}interact(){if(this.state!=="playing")return;const t=this.aim&&this.aim.prompt;if(t){if(t.mode==="attack"){this.tryAttack();return}switch(t.action){case"crate":{const e=this.world.openCrate(t.data);if(!e)return;this.audio.craft();const n=[];for(const[s,r]of Object.entries(e))this.addItem(s,r),n.push(`${we[s].name} ×${r}`),this.ui.feed(`+${r} ${we[s].name}`,we[s].icon,"loot");this.ui.toast(`${t.data.label}: ${n.join(", ")}`,"loot","bag"),this.zombies.alertNoise(t.data.x,t.data.z,5);break}case"water":{if(!this.world.useWaterBarrel(t.data))return;this.addItem("dirty_water",1),this.audio.collect(),this.ui.feed("+1 Dirty Water","dirtyWater","loot"),this.ui.toast("Filled a bottle — boil it on a fire before drinking","info","water");break}case"pond":{this.addItem("dirty_water",1),this.audio.collect(),this.ui.feed("+1 Dirty Water","dirtyWater","loot"),this.ui.toast("Bottled pond water — boil it on a fire before drinking","info","water");break}case"fuel":{const e=t.data;if(this.count("wood")<=0){this.audio.deny();return}this.addItem("wood",-1),e.fuel=Math.min(e.maxFuel,e.fuel+75),e.active=!0,e.smokeTimer=0,this.audio.place(),this.world.debris.emit(e.x,e.y+.4,e.z,{count:10,color:14267005,speed:2.6,up:1.8,spread:.8,size:.075,life:.7,gravity:8.5,radius:.3}),this.ui.feed("-1 Wood","wood"),this.ui.toast("Campfire stoked","good","fire");break}}}}onBarricadeDestroyed(){this.ui.toast("A barricade was smashed to splinters!","danger","barricade"),this.audio.harvest("scrap",!0)}count(t){return this.inventory[t]||0}addItem(t,e){e&&(this.inventory[t]=Math.max(0,this.count(t)+e))}nearFire(){const t=this.player;for(const e of this.world.fires)if(e.active&&Math.hypot(e.x-t.pos.x,e.z-t.pos.z)<e.radius*.95+1)return!0;return!1}hotbarCount(t){const e=an[t];if(!e)return 0;if(e.type==="tool")return this.count(e.item);if(e.type==="consume"){if(e.id==="bandage")return this.count("bandage");if(e.id==="food")return wa.reduce((n,s)=>n+this.count(s),0);if(e.id==="water")return Ea.reduce((n,s)=>n+this.count(s),0)}return this.count(e.item)}_updateActiveTool(){const t=an[this.selectedSlot];let e="fists";t&&t.type==="tool"&&this.count(t.item)>0&&(e=t.item),this.activeToolId=e,this.activeTool=yo[e],this.player.torchLit=e==="torch",this.viewModel.setTool(e)}selectTool(t){const e=an[t];if(!(!e||e.type!=="tool")){if(this.count(e.item)<=0){this.audio.deny(),this.ui.toast(`${we[e.item].name} locked — craft it in the bag (TAB)`,"warn","lock");return}this.cancelPlacement(!0),this.selectedSlot=t,this._updateActiveTool(),this.audio.ui()}}cycleTool(t){const e=[];for(let r=0;r<an.length;r++)an[r].type==="tool"&&this.count(an[r].item)>0&&e.push(r);if(!e.length){this.audio.deny(),this.ui.toast("Bare hands only — craft a tool in the bag (TAB)","warn","lock");return}const n=e.indexOf(this.selectedSlot),s=e[(n+t+e.length)%e.length];this.cancelPlacement(!0),this.selectedSlot=s,this._updateActiveTool(),this.audio.ui()}equipFromInventory(t){if(this.count(t)<=0)return;const e=an.findIndex(n=>n.type==="tool"&&n.item===t);e>=0&&(this.cancelPlacement(!0),this.selectedSlot=e,this._updateActiveTool(),this.ui.toast(`${we[t].name} equipped`,"info",we[t].icon)),this.closeInventory()}hotbarAction(t){if(this.state!=="playing")return;const e=an[t];if(e){if(e.type==="tool"){this.selectTool(t);return}if(e.type==="consume"){e.id==="bandage"?this.useItem("bandage"):e.id==="food"?this.useBestFood():e.id==="water"&&this.useBestWater();return}if(e.type==="build"){const n=e.item==="campfire_kit"?"campfire":"barricade";this.placementMode===n?this.cancelPlacement():this.enterPlacement(n)}}}useBestFood(){const t=wa.find(e=>this.count(e)>0);if(!t){this.audio.deny(),this.ui.toast("No food — loot crates or pick berries from bushes","warn","food");return}this.useItem(t)}useBestWater(){const t=Ea.find(e=>this.count(e)>0);if(!t){this.audio.deny(),this.ui.toast("No water — fill up at the pond or a water barrel","warn","drop");return}this.useItem(t)}useItem(t){const e=this.player,n=we[t];if(!n)return!1;if(this.count(t)<=0)return this.state==="inventory"&&(this.audio.deny(),this.ui.toast(`No ${n.name} in your bag`,"warn")),!1;if(t==="bandage"){if(e.health>=me.maxHealth-.5)return this.audio.deny(),this.ui.toast("Health is already full","info","heart"),!1;this.addItem(t,-1),e.healLeft=Math.min(45,e.healLeft+34),this.audio.bandage(),this.ui.flashHeal(),this.ui.feed("Bandage applied","bandage","heal")}else if(wa.includes(t)){if(e.hunger>=99)return this.audio.deny(),this.ui.toast("You're full","info","food"),!1;this.addItem(t,-1),this.audio.eat(),this.ui.feed(`-1 ${n.name}`,n.icon),t==="berries"?e.hunger=Math.min(100,e.hunger+9):t==="canned_food"?e.hunger=Math.min(100,e.hunger+38):t==="cooked_meat"?(e.hunger=Math.min(100,e.hunger+46),e.health=Math.min(me.maxHealth,e.health+8),this.ui.flashHeal()):t==="raw_meat"&&(e.hunger=Math.min(100,e.hunger+15),e.health=Math.max(0,e.health-6),this.ui.toast("Raw meat turns your stomach — cook it next time","warn","food"))}else if(Ea.includes(t)){if(e.thirst>=99)return this.audio.deny(),this.ui.toast("You're not thirsty","info","drop"),!1;this.addItem(t,-1),this.audio.drink(),this.ui.feed(`-1 ${n.name}`,n.icon),t==="clean_water"?e.thirst=Math.min(100,e.thirst+46):(e.thirst=Math.min(100,e.thirst+22),e.health=Math.max(0,e.health-6),this.ui.toast("Dirty water made you sick — boil it next time","warn","drop"))}else return!1;return e.health<=0&&this.die(t==="raw_meat"?"You ate something you shouldn't have.":"You drank from the wrong puddle."),this.state==="inventory"&&this.ui.refreshInventory(this),!0}craft(t){if(this.state!=="inventory")return!1;const e=br.find(a=>a.id===t);if(!e)return!1;const n=Kc[t];if(Wg.includes(e.out)&&!e.kit&&this.count(e.out)>0)return this.audio.deny(),!1;if(e.needFire&&!this.nearFire())return this.audio.deny(),this.ui.toast("You need a lit fire nearby to cook","warn","fire"),!1;for(const[a,o]of Object.entries(e.cost))if(this.count(a)<o)return this.audio.deny(),!1;for(const[a,o]of Object.entries(e.cost))this.addItem(a,-o);const r=e.yield||1;return this.addItem(e.out,r),this.audio.craft(),this.ui.feed(`+${r} ${we[e.out].name}`,we[e.out].icon,"craft"),this.ui.toast(`${n.name} crafted`,"good",n.icon),this.ui.refreshInventory(this),!0}enterPlacement(t){const e=t==="campfire"?"campfire_kit":"barricade_kit";if(this.count(e)<=0){this.audio.deny(),this.ui.toast(`No ${we[e].name} — craft one in the bag (TAB)`,"warn","hammer");return}this.placementMode=t,this.audio.ui()}cancelPlacement(t=!1){this.placementMode&&(this.placementMode=null,this.ghostCampfire.visible=!1,this.ghostBarricade.visible=!1,t||this.audio.ui())}_updatePlacement(){if(!this.placementMode)return;const t=this.player,e=-Math.sin(t.yaw),n=-Math.cos(t.yaw),s=t.pos.x+e*2.7,r=t.pos.z+n*2.7,a=kt(s,r),o=this.placementMode==="campfire",l=this.ghostCampfire,c=this.ghostBarricade;l.visible=o,c.visible=!o;const h=o?l:c;h.position.set(s,a,r),h.rotation.y=t.yaw;let u=!0;Math.hypot(s,r)>at.playRadius-2.5&&(u=!1),(a<this.world.waterLevel+.15||this.world.isWaterAt(s,r))&&(u=!1);const d=o?.72:1.45;for(const g of this.world.colliders)if(g.active&&Math.hypot(s-g.x,r-g.z)<g.r+d+.2){u=!1;break}this.placementValid=u,this.placementPos={x:s,y:a,z:r};const f=u?10474346:16734789;for(const g of this.ghostMats)g.color.setHex(f),g.emissive.setHex(f)}tryPlace(){if(!this.placementMode)return;if(!this.placementValid||!this.placementPos){this.audio.deny(),this.ui.toast("Can't place that here","warn");return}const t=this.placementMode,e=t==="campfire"?"campfire_kit":"barricade_kit";if(this.count(e)<=0){this.cancelPlacement();return}const{x:n,z:s}=this.placementPos;if(this.addItem(e,-1),t==="campfire"){const r=this.world.placeCampfire(n,s);r.phase=Math.random()*$t,this.audio.fireLight(),this.ui.toast("Campfire lit — burns for 3 minutes. Press E near it to add wood.","good","campfire")}else this.world.placeBarricade(n,s,this.player.yaw),this.audio.place(),this.ui.toast("Barricade deployed","good","barricade");this.ui.feed(`-1 ${we[e].name}`,we[e].icon),this.placementMode=null,this.ghostCampfire.visible=!1,this.ghostBarricade.visible=!1}tryAttack(){if(this.state!=="playing")return;if(this.placementMode){this.tryPlace();return}if(this.attackCooldown>0)return;const t=this.player,e=this.activeTool;if(e.ranged){if(this.count("ammo")<=0){this.audio.dryFire(),this.attackCooldown=.35,this.ui.toast("Out of ammo — craft Scrap Ammo in the bag (TAB)","warn","ammo");return}this.addItem("ammo",-1),this.attackCooldown=e.cooldown,this.swingAnim=.22,this.viewModel.fireRifle(),this.audio.shoot(),t.pitch=Ft(t.pitch+.028,-1.42,1.42),t.recoilPitch+=.055,this.trauma=Math.min(1,this.trauma+.38),this._resolveGunShot(e),this.zombies.alertNoise(t.pos.x,t.pos.z,e.alertRadius||38);return}if(t.stamina<e.stamina*.4){this.audio.deny(),this.ui.toast("Too exhausted to swing — catch your breath","warn"),this.attackCooldown=.3;return}this.attackCooldown=e.cooldown,this.swingAnim=e.swing,t.stamina=Math.max(0,t.stamina-e.stamina),t.staminaDelay=.85,this.audio.swing(),this.viewModel.swing(e.swing),this.pendingHit={t:e.swing*.42,tool:e},this.zombies.alertNoise(t.pos.x,t.pos.z,5.5)}_resolveMeleeHit(t){const e=this.player;this.raycaster.setFromCamera(Aa,this.camera);const n=this.zombies.getHitMeshes();let s=null;if(n.length){const a=this.raycaster.intersectObjects(n,!1);for(const o of a){if(o.distance>t.range+.55)break;const l=o.object.userData.zombie;if(l&&l.alive){s=o;break}}}if(!s){this.camera.getWorldDirection($n);let a=t.range+.35;for(const o of this.zombies.zombies){if(!o.alive)continue;const l=o.x-e.pos.x,c=o.z-e.pos.z,h=Math.hypot(l,c)||.001;if(h>a)continue;const u=l/h*$n.x+c/h*$n.z,d=Math.hypot($n.x,$n.z)||.001;u/d>.7&&Math.abs($n.y)<.75&&(a=h,s={object:o.torso,point:mr.set(o.x,o.y+1.25,o.z).clone()})}}if(s){const a=s.object.userData.zombie;if(a&&a.alive){const o=s.object.userData.part==="head",l=t.damage*(o?1.45:1);this.hitZombie(a,l,{head:o,knock:t.knock,point:s.point,stagger:t.id==="spear"?.42:.26}),t.fire&&this.world.glow.emit(s.point.x,s.point.y,s.point.z,{count:12,color:16747066,speed:2.6,up:2,spread:.8,size:.08,sizeEnd:.01,life:.45,gravity:-1.5,drag:.7,radius:.15});return}}const r=this.raycaster.intersectObjects(this.world.aimMeshes,!1);for(const a of r){if(a.distance>t.range+.65)break;const o=a.object.userData.aim;if(!o||o.type!=="node")continue;const l=o.data;if(l.active&&l.state==="alive"){this._harvestNode(l,t,a.point);return}}}_harvestNode(t,e,n){const s=this.world.hitNode(t,e,this,n);s&&(this.addItem(s.item,s.count),this.ui.feed(`+${s.count} ${we[s.item].name}`,we[s.item].icon,"loot"),s.bonus>0&&s.bonusItem&&(this.addItem(s.bonusItem,s.bonus),this.ui.feed(`+${s.bonus} ${we[s.bonusItem].name}`,we[s.bonusItem].icon,"loot")),s.depleted&&this.ui.toast(`${s.name} depleted`,"info",we[s.item].icon),this.zombies.alertNoise(t.x,t.z,7))}_resolveGunShot(t){this.raycaster.setFromCamera(Aa,this.camera),this.raycaster.far=t.range;const e=this.zombies.getHitMeshes(),n=this.raycaster.intersectObjects([...e,...this.world.aimMeshes],!1);let s=null;for(const l of n){if(l.distance>t.range)break;const c=l.object.userData;if(c.zombie){if(!c.zombie.alive)continue;s={kind:"zombie",h:l};break}if(c.aim){const h=c.aim,u=h.data;let d=!1;if(h.type==="node"?d=u.active&&u.state==="alive":h.type==="crate"?d=u.aimActive&&!u.opened:h.type==="water"?d=u.aimActive&&u.charges>0:h.type==="barricade"&&(d=u.aimActive&&!u.dead),!d)continue;s={kind:"aim",h:l,a:h};break}}this.camera.getWorldDirection($n);const r=this.viewModel.getMuzzleWorld(mr.set(0,0,0)).clone(),a=s?s.h.point.clone():this.camera.position.clone().addScaledVector($n,t.range),o=a.clone().sub(r).normalize();if(this.world.glow.emit(r.x,r.y,r.z,{count:4,color:16765578,speed:34,up:0,spread:.015,size:.06,sizeEnd:.008,life:.16,lifeJitter:.1,gravity:0,drag:0,alpha:1,alphaEnd:0,dir:o,radius:.02}),s&&s.kind==="zombie"){const l=s.h.object.userData.zombie,c=s.h.object.userData.part==="head",h=t.damage*(c?t.headMult||2:1);this.world.glow.emit(a.x,a.y,a.z,{count:c?16:10,color:16742970,speed:3.4,up:1.2,spread:.7,size:.07,sizeEnd:.01,life:.4,gravity:7,radius:.12}),this.hitZombie(l,h,{head:c,knock:t.knock,point:s.h.point,stagger:.55})}else s&&s.kind==="aim"?(s.a.type==="node"&&this._harvestNode(s.a.data,t,s.h.point),this.world.debris.emit(a.x,a.y,a.z,{count:6,color:13616816,speed:2.4,up:1.4,spread:.7,size:.06,life:.5,gravity:8,radius:.1})):this.world.debris.emit(a.x,a.y,a.z,{count:5,color:10259052,speed:2.2,up:1.4,spread:.7,size:.06,life:.5,gravity:8,radius:.1})}hitZombie(t,e,{head:n=!1,knock:s=0,point:r=null,stagger:a=.26}={}){if(!t||!t.alive)return!1;const o=this.player;t.hp-=e,t.hitFlash=1,t.staggerT=Math.max(t.staggerT,a),t.chaseTimer=9;const l=t.x-o.pos.x,c=t.z-o.pos.z,h=Math.hypot(l,c)||.001;t.knock.x+=l/h*s,t.knock.z+=c/h*s;const u=r?r.x:t.x,d=r?r.y:t.y+1.2,f=r?r.z:t.z;this.world.debris.emit(u,d,f,{count:n?15:9,color:8002066,speed:3.2,up:1.9,spread:.85,size:.075,life:.65,gravity:11,radius:.16}),this.world.glow.emit(u,d,f,{count:n?7:4,color:16742970,speed:2.4,up:1.2,spread:.6,size:.055,sizeEnd:.01,life:.3,gravity:6,radius:.12});const g=t.hp<=0;if(g){t.alive=!1,t.deadT=0,t.state="dead",t.knock.set(0,0,0),this.kills++;const _=t.cfg.score;this.score+=_,this.audio.hitZombie(n,!0),this.ui.toast(`${t.cfg.name} slain · +${_}`,"kill","skull"),this.count("ammo")<2&&Math.random()<.35&&(this.addItem("ammo",1),this.ui.feed("+1 Scrap Ammo","ammo","loot"))}else this.audio.hitZombie(n,!1);return this.ui.hitMarker(g),this.trauma=Math.min(1,this.trauma+(g?.16:.1)),g}hurtPlayer(t,e){if(this.state!=="playing"||!this.player.alive)return;const n=this.player,s=1+(this.env.day-1)*.12;if(n.health=Math.max(0,n.health-t*s),n.lastHurt=this.runTime,this.trauma=Math.min(1,this.trauma+.5),this.ui.flashDamage(),this.audio.hurt(),e){const r=n.pos.x-e.x,a=n.pos.z-e.z,o=Math.hypot(r,a)||.001;n.vx+=r/o*2.4,n.vz+=a/o*2.4}if(n.health<=0){const r=e&&e.cfg?e.cfg.name:"zombie";this.die(e&&e.type==="brute"?"Beaten down by a Brute.":`Torn apart by a ${r}.`)}}}new Xg;
