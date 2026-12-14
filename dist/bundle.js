(()=>{var zc="170",ns={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},is={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},mu=0,mh=1,xu=2;var Id=1,Lc=2,ai=3,Ci=0,ln=1,Vt=2,Ti=0,zs=1,pn=2,xh=3,gh=4,gu=5,qi=100,yu=101,_u=102,vu=103,Mu=104,bu=200,Su=201,Eu=202,wu=203,ll=204,cl=205,Tu=206,Au=207,Ru=208,Cu=209,Pu=210,Iu=211,zu=212,Lu=213,Du=214,hl=0,dl=1,fl=2,Os=3,ul=4,pl=5,ml=6,xl=7,zd=0,Uu=1,Nu=2,Ai=0,Ou=1,Fu=2,Bu=3,Dc=4,ku=5,Hu=6,Vu=7;var Ld=300,Fs=301,Bs=302,gl=303,yl=304,co=306,Cn=1e3,li=1001,_l=1002,un=1003,Gu=1004;var Vr=1005;var $n=1006,To=1007;var $i=1008;var di=1009,Dd=1010,Ud=1011,yr=1012,Uc=1013,Ji=1014,Jn=1015,ss=1016,Nc=1017,Oc=1018,ks=1020,Nd=35902,Od=1021,Fd=1022,Gn=1023,Bd=1024,kd=1025,Ls=1026,Hs=1027,zr=1028,Fc=1029,Hd=1030,Bc=1031;var kc=1033,Ea=33776,wa=33777,Ta=33778,Aa=33779,vl=35840,Ml=35841,bl=35842,Sl=35843,El=36196,wl=37492,Tl=37496,Al=37808,Rl=37809,Cl=37810,Pl=37811,Il=37812,zl=37813,Ll=37814,Dl=37815,Ul=37816,Nl=37817,Ol=37818,Fl=37819,Bl=37820,kl=37821,Ra=36492,Hl=36494,Vl=36495,Vd=36283,Gl=36284,Wl=36285,Xl=36286;var Ca=2300,Yl=2301,Ao=2302,yh=2400,_h=2401,vh=2402;var Wu=3200,Xu=3201;var Gd=0,Yu=1,Dn="",fn="srgb",Ks="srgb-linear",ho="linear",It="srgb";var ds=7680;var Mh=519,qu=512,Zu=513,$u=514,Wd=515,Ju=516,Ku=517,ju=518,Qu=519,ql=35044,fo=35048;var bh="300 es",ci=2e3,Pa=2001,fi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Sh=1234567,Ds=Math.PI/180,Vs=180/Math.PI;function Kn(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(hn[n&255]+hn[n>>8&255]+hn[n>>16&255]+hn[n>>24&255]+"-"+hn[e&255]+hn[e>>8&255]+"-"+hn[e>>16&15|64]+hn[e>>24&255]+"-"+hn[t&63|128]+hn[t>>8&255]+"-"+hn[t>>16&255]+hn[t>>24&255]+hn[i&255]+hn[i>>8&255]+hn[i>>16&255]+hn[i>>24&255]).toLowerCase()}function on(n,e,t){return Math.max(e,Math.min(t,n))}function Hc(n,e){return(n%e+e)%e}function e0(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function t0(n,e,t){return n!==e?(t-n)/(e-n):0}function pr(n,e,t){return(1-t)*n+t*e}function n0(n,e,t,i){return pr(n,e,1-Math.exp(-t*i))}function i0(n,e=1){return e-Math.abs(Hc(n,e*2)-e)}function s0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function r0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function a0(n,e){return n+Math.floor(Math.random()*(e-n+1))}function o0(n,e){return n+Math.random()*(e-n)}function l0(n){return n*(.5-Math.random())}function c0(n){n!==void 0&&(Sh=n);let e=Sh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function h0(n){return n*Ds}function d0(n){return n*Vs}function f0(n){return(n&n-1)===0&&n!==0}function u0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function p0(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function m0(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),h=a((e+i)/2),f=r((e-i)/2),d=a((e-i)/2),u=r((i-e)/2),x=a((i-e)/2);switch(s){case"XYX":n.set(o*h,l*f,l*d,o*c);break;case"YZY":n.set(l*d,o*h,l*f,o*c);break;case"ZXZ":n.set(l*f,l*d,o*h,o*c);break;case"XZX":n.set(o*h,l*x,l*u,o*c);break;case"YXY":n.set(l*u,o*h,l*x,o*c);break;case"ZYZ":n.set(l*x,l*u,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Vn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Rt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Xd={DEG2RAD:Ds,RAD2DEG:Vs,generateUUID:Kn,clamp:on,euclideanModulo:Hc,mapLinear:e0,inverseLerp:t0,lerp:pr,damp:n0,pingpong:i0,smoothstep:s0,smootherstep:r0,randInt:a0,randFloat:o0,randFloatSpread:l0,seededRandom:c0,degToRad:h0,radToDeg:d0,isPowerOfTwo:f0,ceilPowerOfTwo:u0,floorPowerOfTwo:p0,setQuaternionFromProperEuler:m0,normalize:Rt,denormalize:Vn},de=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(on(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},mt=class n{constructor(e,t,i,s,r,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],f=i[7],d=i[2],u=i[5],x=i[8],g=s[0],p=s[3],m=s[6],T=s[1],M=s[4],y=s[7],U=s[2],R=s[5],z=s[8];return r[0]=a*g+o*T+l*U,r[3]=a*p+o*M+l*R,r[6]=a*m+o*y+l*z,r[1]=c*g+h*T+f*U,r[4]=c*p+h*M+f*R,r[7]=c*m+h*y+f*z,r[2]=d*g+u*T+x*U,r[5]=d*p+u*M+x*R,r[8]=d*m+u*y+x*z,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=h*a-o*c,d=o*l-h*r,u=c*r-a*l,x=t*f+i*d+s*u;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/x;return e[0]=f*g,e[1]=(s*c-h*i)*g,e[2]=(o*i-s*a)*g,e[3]=d*g,e[4]=(h*t-s*l)*g,e[5]=(s*r-o*t)*g,e[6]=u*g,e[7]=(i*l-c*t)*g,e[8]=(a*t-i*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Ro.makeScale(e,t)),this}rotate(e){return this.premultiply(Ro.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ro.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ro=new mt;function Yd(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Ia(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function x0(){let n=Ia("canvas");return n.style.display="block",n}var Eh={};function fr(n){n in Eh||(Eh[n]=!0,console.warn(n))}function g0(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function y0(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function _0(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Mt={enabled:!0,workingColorSpace:Ks,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===It&&(n.r=hi(n.r),n.g=hi(n.g),n.b=hi(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===It&&(n.r=Us(n.r),n.g=Us(n.g),n.b=Us(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Dn?ho:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function hi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Us(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var wh=[.64,.33,.3,.6,.15,.06],Th=[.2126,.7152,.0722],Ah=[.3127,.329],Rh=new mt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ch=new mt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Mt.define({[Ks]:{primaries:wh,whitePoint:Ah,transfer:ho,toXYZ:Rh,fromXYZ:Ch,luminanceCoefficients:Th,workingColorSpaceConfig:{unpackColorSpace:fn},outputColorSpaceConfig:{drawingBufferColorSpace:fn}},[fn]:{primaries:wh,whitePoint:Ah,transfer:It,toXYZ:Rh,fromXYZ:Ch,luminanceCoefficients:Th,outputColorSpaceConfig:{drawingBufferColorSpace:fn}}});var fs,Zl=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{fs===void 0&&(fs=Ia("canvas")),fs.width=e.width,fs.height=e.height;let i=fs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=fs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ia("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=hi(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(hi(t[i]/255)*255):t[i]=hi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},v0=0,za=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:v0++}),this.uuid=Kn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Co(s[a].image)):r.push(Co(s[a]))}else r=Co(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Co(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Zl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var M0=0,bn=class n extends fi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=li,s=li,r=$n,a=$i,o=Gn,l=di,c=n.DEFAULT_ANISOTROPY,h=Dn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:M0++}),this.uuid=Kn(),this.name="",this.source=new za(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new de(0,0),this.repeat=new de(1,1),this.center=new de(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new mt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ld)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Cn:e.x=e.x-Math.floor(e.x);break;case li:e.x=e.x<0?0:1;break;case _l:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Cn:e.y=e.y-Math.floor(e.y);break;case li:e.y=e.y<0?0:1;break;case _l:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};bn.DEFAULT_IMAGE=null;bn.DEFAULT_MAPPING=Ld;bn.DEFAULT_ANISOTROPY=1;var Tt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],f=l[8],d=l[1],u=l[5],x=l[9],g=l[2],p=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-g)<.01&&Math.abs(x-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+g)<.1&&Math.abs(x+p)<.1&&Math.abs(c+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,y=(u+1)/2,U=(m+1)/2,R=(h+d)/4,z=(f+g)/4,L=(x+p)/4;return M>y&&M>U?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=R/i,r=z/i):y>U?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=R/s,r=L/s):U<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(U),i=z/r,s=L/r),this.set(i,s,r,t),this}let T=Math.sqrt((p-x)*(p-x)+(f-g)*(f-g)+(d-h)*(d-h));return Math.abs(T)<.001&&(T=1),this.x=(p-x)/T,this.y=(f-g)/T,this.z=(d-h)/T,this.w=Math.acos((c+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},$l=class extends fi{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Tt(0,0,e,t),this.scissorTest=!1,this.viewport=new Tt(0,0,e,t);let s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$n,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new bn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new za(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wn=class extends $l{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},La=class extends bn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Jl=class extends bn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Xn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],f=i[s+3],d=r[a+0],u=r[a+1],x=r[a+2],g=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f;return}if(o===1){e[t+0]=d,e[t+1]=u,e[t+2]=x,e[t+3]=g;return}if(f!==g||l!==d||c!==u||h!==x){let p=1-o,m=l*d+c*u+h*x+f*g,T=m>=0?1:-1,M=1-m*m;if(M>Number.EPSILON){let U=Math.sqrt(M),R=Math.atan2(U,m*T);p=Math.sin(p*R)/U,o=Math.sin(o*R)/U}let y=o*T;if(l=l*p+d*y,c=c*p+u*y,h=h*p+x*y,f=f*p+g*y,p===1-o){let U=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=U,c*=U,h*=U,f*=U}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],f=r[a],d=r[a+1],u=r[a+2],x=r[a+3];return e[t]=o*x+h*f+l*u-c*d,e[t+1]=l*x+h*d+c*f-o*u,e[t+2]=c*x+h*u+o*d-l*f,e[t+3]=h*x-o*f-l*d-c*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),f=o(r/2),d=l(i/2),u=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=d*h*f+c*u*x,this._y=c*u*f-d*h*x,this._z=c*h*x+d*u*f,this._w=c*h*f-d*u*x;break;case"YXZ":this._x=d*h*f+c*u*x,this._y=c*u*f-d*h*x,this._z=c*h*x-d*u*f,this._w=c*h*f+d*u*x;break;case"ZXY":this._x=d*h*f-c*u*x,this._y=c*u*f+d*h*x,this._z=c*h*x+d*u*f,this._w=c*h*f-d*u*x;break;case"ZYX":this._x=d*h*f-c*u*x,this._y=c*u*f+d*h*x,this._z=c*h*x-d*u*f,this._w=c*h*f+d*u*x;break;case"YZX":this._x=d*h*f+c*u*x,this._y=c*u*f+d*h*x,this._z=c*h*x-d*u*f,this._w=c*h*f-d*u*x;break;case"XZY":this._x=d*h*f-c*u*x,this._y=c*u*f-d*h*x,this._z=c*h*x+d*u*f,this._w=c*h*f+d*u*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],f=t[10],d=i+o+f;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(a-s)*u}else if(i>o&&i>f){let u=2*Math.sqrt(1+i-o-f);this._w=(h-l)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+c)/u}else if(o>f){let u=2*Math.sqrt(1+o-i-f);this._w=(r-c)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+f-i-o);this._w=(a-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(on(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let u=1-t;return this._w=u*a+t*this._w,this._x=u*i+t*this._x,this._y=u*s+t*this._y,this._z=u*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),f=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=a*f+this._w*d,this._x=i*f+this._x*d,this._y=s*f+this._y*d,this._z=r*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ph.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ph.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),h=2*(o*t-r*s),f=2*(r*i-a*t);return this.x=t+l*c+a*f-o*h,this.y=i+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Po.copy(this).projectOnVector(e),this.sub(Po)}reflect(e){return this.sub(Po.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(on(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Po=new P,Ph=new Xn,ui=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Bn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Bn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Bn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Bn):Bn.fromBufferAttribute(r,a),Bn.applyMatrix4(e.matrixWorld),this.expandByPoint(Bn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Gr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Gr.copy(i.boundingBox)),Gr.applyMatrix4(e.matrixWorld),this.union(Gr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Bn),Bn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(tr),Wr.subVectors(this.max,tr),us.subVectors(e.a,tr),ps.subVectors(e.b,tr),ms.subVectors(e.c,tr),vi.subVectors(ps,us),Mi.subVectors(ms,ps),ki.subVectors(us,ms);let t=[0,-vi.z,vi.y,0,-Mi.z,Mi.y,0,-ki.z,ki.y,vi.z,0,-vi.x,Mi.z,0,-Mi.x,ki.z,0,-ki.x,-vi.y,vi.x,0,-Mi.y,Mi.x,0,-ki.y,ki.x,0];return!Io(t,us,ps,ms,Wr)||(t=[1,0,0,0,1,0,0,0,1],!Io(t,us,ps,ms,Wr))?!1:(Xr.crossVectors(vi,Mi),t=[Xr.x,Xr.y,Xr.z],Io(t,us,ps,ms,Wr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Bn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Bn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ti),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},ti=[new P,new P,new P,new P,new P,new P,new P,new P],Bn=new P,Gr=new ui,us=new P,ps=new P,ms=new P,vi=new P,Mi=new P,ki=new P,tr=new P,Wr=new P,Xr=new P,Hi=new P;function Io(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Hi.fromArray(n,r);let o=s.x*Math.abs(Hi.x)+s.y*Math.abs(Hi.y)+s.z*Math.abs(Hi.z),l=e.dot(Hi),c=t.dot(Hi),h=i.dot(Hi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var b0=new ui,nr=new P,zo=new P,Pn=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):b0.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;nr.subVectors(e,this.center);let t=nr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(nr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(zo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(nr.copy(e.center).add(zo)),this.expandByPoint(nr.copy(e.center).sub(zo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},ni=new P,Lo=new P,Yr=new P,bi=new P,Do=new P,qr=new P,Uo=new P,Ki=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ni)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ni.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ni.copy(this.origin).addScaledVector(this.direction,t),ni.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Lo.copy(e).add(t).multiplyScalar(.5),Yr.copy(t).sub(e).normalize(),bi.copy(this.origin).sub(Lo);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Yr),o=bi.dot(this.direction),l=-bi.dot(Yr),c=bi.lengthSq(),h=Math.abs(1-a*a),f,d,u,x;if(h>0)if(f=a*l-o,d=a*o-l,x=r*h,f>=0)if(d>=-x)if(d<=x){let g=1/h;f*=g,d*=g,u=f*(f+a*d+2*o)+d*(a*f+d+2*l)+c}else d=r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*l)+c;else d<=-x?(f=Math.max(0,-(-a*r+o)),d=f>0?-r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c):d<=x?(f=0,d=Math.min(Math.max(-r,-l),r),u=d*(d+2*l)+c):(f=Math.max(0,-(a*r+o)),d=f>0?r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c);else d=a>0?-r:r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Lo).addScaledVector(Yr,d),u}intersectSphere(e,t){ni.subVectors(e.center,this.origin);let i=ni.dot(this.direction),s=ni.dot(ni)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-d.z)*f,l=(e.max.z-d.z)*f):(o=(e.max.z-d.z)*f,l=(e.min.z-d.z)*f),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,ni)!==null}intersectTriangle(e,t,i,s,r){Do.subVectors(t,e),qr.subVectors(i,e),Uo.crossVectors(Do,qr);let a=this.direction.dot(Uo),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;bi.subVectors(this.origin,e);let l=o*this.direction.dot(qr.crossVectors(bi,qr));if(l<0)return null;let c=o*this.direction.dot(Do.cross(bi));if(c<0||l+c>a)return null;let h=-o*bi.dot(Uo);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Et=class n{constructor(e,t,i,s,r,a,o,l,c,h,f,d,u,x,g,p){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,h,f,d,u,x,g,p)}set(e,t,i,s,r,a,o,l,c,h,f,d,u,x,g,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=f,m[14]=d,m[3]=u,m[7]=x,m[11]=g,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/xs.setFromMatrixColumn(e,0).length(),r=1/xs.setFromMatrixColumn(e,1).length(),a=1/xs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let d=a*h,u=a*f,x=o*h,g=o*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=u+x*c,t[5]=d-g*c,t[9]=-o*l,t[2]=g-d*c,t[6]=x+u*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,u=l*f,x=c*h,g=c*f;t[0]=d+g*o,t[4]=x*o-u,t[8]=a*c,t[1]=a*f,t[5]=a*h,t[9]=-o,t[2]=u*o-x,t[6]=g+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,u=l*f,x=c*h,g=c*f;t[0]=d-g*o,t[4]=-a*f,t[8]=x+u*o,t[1]=u+x*o,t[5]=a*h,t[9]=g-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,u=a*f,x=o*h,g=o*f;t[0]=l*h,t[4]=x*c-u,t[8]=d*c+g,t[1]=l*f,t[5]=g*c+d,t[9]=u*c-x,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,u=a*c,x=o*l,g=o*c;t[0]=l*h,t[4]=g-d*f,t[8]=x*f+u,t[1]=f,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=u*f+x,t[10]=d-g*f}else if(e.order==="XZY"){let d=a*l,u=a*c,x=o*l,g=o*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=d*f+g,t[5]=a*h,t[9]=u*f-x,t[2]=x*f-u,t[6]=o*h,t[10]=g*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(S0,e,E0)}lookAt(e,t,i){let s=this.elements;return Tn.subVectors(e,t),Tn.lengthSq()===0&&(Tn.z=1),Tn.normalize(),Si.crossVectors(i,Tn),Si.lengthSq()===0&&(Math.abs(i.z)===1?Tn.x+=1e-4:Tn.z+=1e-4,Tn.normalize(),Si.crossVectors(i,Tn)),Si.normalize(),Zr.crossVectors(Tn,Si),s[0]=Si.x,s[4]=Zr.x,s[8]=Tn.x,s[1]=Si.y,s[5]=Zr.y,s[9]=Tn.y,s[2]=Si.z,s[6]=Zr.z,s[10]=Tn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],f=i[5],d=i[9],u=i[13],x=i[2],g=i[6],p=i[10],m=i[14],T=i[3],M=i[7],y=i[11],U=i[15],R=s[0],z=s[4],L=s[8],S=s[12],b=s[1],C=s[5],Y=s[9],B=s[13],V=s[2],F=s[6],W=s[10],se=s[14],q=s[3],re=s[7],fe=s[11],ue=s[15];return r[0]=a*R+o*b+l*V+c*q,r[4]=a*z+o*C+l*F+c*re,r[8]=a*L+o*Y+l*W+c*fe,r[12]=a*S+o*B+l*se+c*ue,r[1]=h*R+f*b+d*V+u*q,r[5]=h*z+f*C+d*F+u*re,r[9]=h*L+f*Y+d*W+u*fe,r[13]=h*S+f*B+d*se+u*ue,r[2]=x*R+g*b+p*V+m*q,r[6]=x*z+g*C+p*F+m*re,r[10]=x*L+g*Y+p*W+m*fe,r[14]=x*S+g*B+p*se+m*ue,r[3]=T*R+M*b+y*V+U*q,r[7]=T*z+M*C+y*F+U*re,r[11]=T*L+M*Y+y*W+U*fe,r[15]=T*S+M*B+y*se+U*ue,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],f=e[6],d=e[10],u=e[14],x=e[3],g=e[7],p=e[11],m=e[15];return x*(+r*l*f-s*c*f-r*o*d+i*c*d+s*o*u-i*l*u)+g*(+t*l*u-t*c*d+r*a*d-s*a*u+s*c*h-r*l*h)+p*(+t*c*f-t*o*u-r*a*f+i*a*u+r*o*h-i*c*h)+m*(-s*o*h-t*l*f+t*o*d+s*a*f-i*a*d+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=e[9],d=e[10],u=e[11],x=e[12],g=e[13],p=e[14],m=e[15],T=f*p*c-g*d*c+g*l*u-o*p*u-f*l*m+o*d*m,M=x*d*c-h*p*c-x*l*u+a*p*u+h*l*m-a*d*m,y=h*g*c-x*f*c+x*o*u-a*g*u-h*o*m+a*f*m,U=x*f*l-h*g*l-x*o*d+a*g*d+h*o*p-a*f*p,R=t*T+i*M+s*y+r*U;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/R;return e[0]=T*z,e[1]=(g*d*r-f*p*r-g*s*u+i*p*u+f*s*m-i*d*m)*z,e[2]=(o*p*r-g*l*r+g*s*c-i*p*c-o*s*m+i*l*m)*z,e[3]=(f*l*r-o*d*r-f*s*c+i*d*c+o*s*u-i*l*u)*z,e[4]=M*z,e[5]=(h*p*r-x*d*r+x*s*u-t*p*u-h*s*m+t*d*m)*z,e[6]=(x*l*r-a*p*r-x*s*c+t*p*c+a*s*m-t*l*m)*z,e[7]=(a*d*r-h*l*r+h*s*c-t*d*c-a*s*u+t*l*u)*z,e[8]=y*z,e[9]=(x*f*r-h*g*r-x*i*u+t*g*u+h*i*m-t*f*m)*z,e[10]=(a*g*r-x*o*r+x*i*c-t*g*c-a*i*m+t*o*m)*z,e[11]=(h*o*r-a*f*r-h*i*c+t*f*c+a*i*u-t*o*u)*z,e[12]=U*z,e[13]=(h*g*s-x*f*s+x*i*d-t*g*d-h*i*p+t*f*p)*z,e[14]=(x*o*s-a*g*s-x*i*l+t*g*l+a*i*p-t*o*p)*z,e[15]=(a*f*s-h*o*s+h*i*l-t*f*l-a*i*d+t*o*d)*z,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,f=o+o,d=r*c,u=r*h,x=r*f,g=a*h,p=a*f,m=o*f,T=l*c,M=l*h,y=l*f,U=i.x,R=i.y,z=i.z;return s[0]=(1-(g+m))*U,s[1]=(u+y)*U,s[2]=(x-M)*U,s[3]=0,s[4]=(u-y)*R,s[5]=(1-(d+m))*R,s[6]=(p+T)*R,s[7]=0,s[8]=(x+M)*z,s[9]=(p-T)*z,s[10]=(1-(d+g))*z,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=xs.set(s[0],s[1],s[2]).length(),a=xs.set(s[4],s[5],s[6]).length(),o=xs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],kn.copy(this);let c=1/r,h=1/a,f=1/o;return kn.elements[0]*=c,kn.elements[1]*=c,kn.elements[2]*=c,kn.elements[4]*=h,kn.elements[5]*=h,kn.elements[6]*=h,kn.elements[8]*=f,kn.elements[9]*=f,kn.elements[10]*=f,t.setFromRotationMatrix(kn),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,s,r,a,o=ci){let l=this.elements,c=2*r/(t-e),h=2*r/(i-s),f=(t+e)/(t-e),d=(i+s)/(i-s),u,x;if(o===ci)u=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Pa)u=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=u,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=ci){let l=this.elements,c=1/(t-e),h=1/(i-s),f=1/(a-r),d=(t+e)*c,u=(i+s)*h,x,g;if(o===ci)x=(a+r)*f,g=-2*f;else if(o===Pa)x=r*f,g=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-u,l[2]=0,l[6]=0,l[10]=g,l[14]=-x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},xs=new P,kn=new Et,S0=new P(0,0,0),E0=new P(1,1,1),Si=new P,Zr=new P,Tn=new P,Ih=new Et,zh=new Xn,pi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],d=s[6],u=s[10];switch(t){case"XYZ":this._y=Math.asin(on(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-on(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(on(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-on(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(on(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-on(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Ih.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ih,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return zh.setFromEuler(this),this.setFromQuaternion(zh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};pi.DEFAULT_ORDER="XYZ";var Da=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},w0=0,Lh=new P,gs=new Xn,ii=new Et,$r=new P,ir=new P,T0=new P,A0=new Xn,Dh=new P(1,0,0),Uh=new P(0,1,0),Nh=new P(0,0,1),Oh={type:"added"},R0={type:"removed"},ys={type:"childadded",child:null},No={type:"childremoved",child:null},Xt=class n extends fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:w0++}),this.uuid=Kn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new P,t=new pi,i=new Xn,s=new P(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Et},normalMatrix:{value:new mt}}),this.matrix=new Et,this.matrixWorld=new Et,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Da,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return gs.setFromAxisAngle(e,t),this.quaternion.multiply(gs),this}rotateOnWorldAxis(e,t){return gs.setFromAxisAngle(e,t),this.quaternion.premultiply(gs),this}rotateX(e){return this.rotateOnAxis(Dh,e)}rotateY(e){return this.rotateOnAxis(Uh,e)}rotateZ(e){return this.rotateOnAxis(Nh,e)}translateOnAxis(e,t){return Lh.copy(e).applyQuaternion(this.quaternion),this.position.add(Lh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Dh,e)}translateY(e){return this.translateOnAxis(Uh,e)}translateZ(e){return this.translateOnAxis(Nh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ii.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?$r.copy(e):$r.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ir.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ii.lookAt(ir,$r,this.up):ii.lookAt($r,ir,this.up),this.quaternion.setFromRotationMatrix(ii),s&&(ii.extractRotation(s.matrixWorld),gs.setFromRotationMatrix(ii),this.quaternion.premultiply(gs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Oh),ys.child=e,this.dispatchEvent(ys),ys.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(R0),No.child=e,this.dispatchEvent(No),No.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ii.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ii.multiply(e.parent.matrixWorld)),e.applyMatrix4(ii),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Oh),ys.child=e,this.dispatchEvent(ys),ys.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ir,e,T0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ir,A0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),f=a(e.shapes),d=a(e.skeletons),u=a(e.animations),x=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),u.length>0&&(i.animations=u),x.length>0&&(i.nodes=x)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Xt.DEFAULT_UP=new P(0,1,0);Xt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Hn=new P,si=new P,Oo=new P,ri=new P,_s=new P,vs=new P,Fh=new P,Fo=new P,Bo=new P,ko=new P,Ho=new Tt,Vo=new Tt,Go=new Tt,oi=class n{constructor(e=new P,t=new P,i=new P){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Hn.subVectors(e,t),s.cross(Hn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Hn.subVectors(s,t),si.subVectors(i,t),Oo.subVectors(e,t);let a=Hn.dot(Hn),o=Hn.dot(si),l=Hn.dot(Oo),c=si.dot(si),h=si.dot(Oo),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let d=1/f,u=(c*l-o*h)*d,x=(a*h-o*l)*d;return r.set(1-u-x,x,u)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,ri)===null?!1:ri.x>=0&&ri.y>=0&&ri.x+ri.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,ri)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ri.x),l.addScaledVector(a,ri.y),l.addScaledVector(o,ri.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return Ho.setScalar(0),Vo.setScalar(0),Go.setScalar(0),Ho.fromBufferAttribute(e,t),Vo.fromBufferAttribute(e,i),Go.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Ho,r.x),a.addScaledVector(Vo,r.y),a.addScaledVector(Go,r.z),a}static isFrontFacing(e,t,i,s){return Hn.subVectors(i,t),si.subVectors(e,t),Hn.cross(si).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Hn.subVectors(this.c,this.b),si.subVectors(this.a,this.b),Hn.cross(si).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;_s.subVectors(s,i),vs.subVectors(r,i),Fo.subVectors(e,i);let l=_s.dot(Fo),c=vs.dot(Fo);if(l<=0&&c<=0)return t.copy(i);Bo.subVectors(e,s);let h=_s.dot(Bo),f=vs.dot(Bo);if(h>=0&&f<=h)return t.copy(s);let d=l*f-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(i).addScaledVector(_s,a);ko.subVectors(e,r);let u=_s.dot(ko),x=vs.dot(ko);if(x>=0&&u<=x)return t.copy(r);let g=u*c-l*x;if(g<=0&&c>=0&&x<=0)return o=c/(c-x),t.copy(i).addScaledVector(vs,o);let p=h*x-u*f;if(p<=0&&f-h>=0&&u-x>=0)return Fh.subVectors(r,s),o=(f-h)/(f-h+(u-x)),t.copy(s).addScaledVector(Fh,o);let m=1/(p+g+d);return a=g*m,o=d*m,t.copy(i).addScaledVector(_s,a).addScaledVector(vs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},qd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ei={h:0,s:0,l:0},Jr={h:0,s:0,l:0};function Wo(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var lt=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=fn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Mt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=Mt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Mt.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=Mt.workingColorSpace){if(e=Hc(e,1),t=on(t,0,1),i=on(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Wo(a,r,e+1/3),this.g=Wo(a,r,e),this.b=Wo(a,r,e-1/3)}return Mt.toWorkingColorSpace(this,s),this}setStyle(e,t=fn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=fn){let i=qd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=hi(e.r),this.g=hi(e.g),this.b=hi(e.b),this}copyLinearToSRGB(e){return this.r=Us(e.r),this.g=Us(e.g),this.b=Us(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=fn){return Mt.fromWorkingColorSpace(dn.copy(this),e),Math.round(on(dn.r*255,0,255))*65536+Math.round(on(dn.g*255,0,255))*256+Math.round(on(dn.b*255,0,255))}getHexString(e=fn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Mt.workingColorSpace){Mt.fromWorkingColorSpace(dn.copy(this),t);let i=dn.r,s=dn.g,r=dn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Mt.workingColorSpace){return Mt.fromWorkingColorSpace(dn.copy(this),t),e.r=dn.r,e.g=dn.g,e.b=dn.b,e}getStyle(e=fn){Mt.fromWorkingColorSpace(dn.copy(this),e);let t=dn.r,i=dn.g,s=dn.b;return e!==fn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Ei),this.setHSL(Ei.h+e,Ei.s+t,Ei.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ei),e.getHSL(Jr);let i=pr(Ei.h,Jr.h,t),s=pr(Ei.s,Jr.s,t),r=pr(Ei.l,Jr.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},dn=new lt;lt.NAMES=qd;var C0=0,jn=class extends fi{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:C0++}),this.uuid=Kn(),this.name="",this.blending=zs,this.side=Ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ll,this.blendDst=cl,this.blendEquation=qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new lt(0,0,0),this.blendAlpha=0,this.depthFunc=Os,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Mh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ds,this.stencilZFail=ds,this.stencilZPass=ds,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==zs&&(i.blending=this.blending),this.side!==Ci&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ll&&(i.blendSrc=this.blendSrc),this.blendDst!==cl&&(i.blendDst=this.blendDst),this.blendEquation!==qi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Os&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Mh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ds&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ds&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ds&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Fe=class extends jn{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.combine=zd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Zt=new P,Kr=new de,Ct=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=ql,this.updateRanges=[],this.gpuType=Jn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Kr.fromBufferAttribute(this,t),Kr.applyMatrix3(e),this.setXY(t,Kr.x,Kr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix3(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix4(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.applyNormalMatrix(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.transformDirection(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Vn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Rt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Vn(t,this.array)),t}setX(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Vn(t,this.array)),t}setY(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Vn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Vn(t,this.array)),t}setW(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Rt(t,this.array),i=Rt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Rt(t,this.array),i=Rt(i,this.array),s=Rt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Rt(t,this.array),i=Rt(i,this.array),s=Rt(s,this.array),r=Rt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ql&&(e.usage=this.usage),e}};var Ua=class extends Ct{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Na=class extends Ct{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var bt=class extends Ct{constructor(e,t,i){super(new Float32Array(e),t,i)}},P0=0,Ln=new Et,Xo=new Xt,Ms=new P,An=new ui,sr=new ui,an=new P,wt=class n extends fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:P0++}),this.uuid=Kn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Yd(e)?Na:Ua)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new mt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ln.makeRotationFromQuaternion(e),this.applyMatrix4(Ln),this}rotateX(e){return Ln.makeRotationX(e),this.applyMatrix4(Ln),this}rotateY(e){return Ln.makeRotationY(e),this.applyMatrix4(Ln),this}rotateZ(e){return Ln.makeRotationZ(e),this.applyMatrix4(Ln),this}translate(e,t,i){return Ln.makeTranslation(e,t,i),this.applyMatrix4(Ln),this}scale(e,t,i){return Ln.makeScale(e,t,i),this.applyMatrix4(Ln),this}lookAt(e){return Xo.lookAt(e),Xo.updateMatrix(),this.applyMatrix4(Xo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ms).negate(),this.translate(Ms.x,Ms.y,Ms.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new bt(i,3))}else{for(let i=0,s=t.count;i<s;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ui);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];An.setFromBufferAttribute(r),this.morphTargetsRelative?(an.addVectors(this.boundingBox.min,An.min),this.boundingBox.expandByPoint(an),an.addVectors(this.boundingBox.max,An.max),this.boundingBox.expandByPoint(an)):(this.boundingBox.expandByPoint(An.min),this.boundingBox.expandByPoint(An.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let i=this.boundingSphere.center;if(An.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];sr.setFromBufferAttribute(o),this.morphTargetsRelative?(an.addVectors(An.min,sr.min),An.expandByPoint(an),an.addVectors(An.max,sr.max),An.expandByPoint(an)):(An.expandByPoint(sr.min),An.expandByPoint(sr.max))}An.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)an.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(an));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)an.fromBufferAttribute(o,c),l&&(Ms.fromBufferAttribute(e,c),an.add(Ms)),s=Math.max(s,i.distanceToSquared(an))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ct(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let L=0;L<i.count;L++)o[L]=new P,l[L]=new P;let c=new P,h=new P,f=new P,d=new de,u=new de,x=new de,g=new P,p=new P;function m(L,S,b){c.fromBufferAttribute(i,L),h.fromBufferAttribute(i,S),f.fromBufferAttribute(i,b),d.fromBufferAttribute(r,L),u.fromBufferAttribute(r,S),x.fromBufferAttribute(r,b),h.sub(c),f.sub(c),u.sub(d),x.sub(d);let C=1/(u.x*x.y-x.x*u.y);isFinite(C)&&(g.copy(h).multiplyScalar(x.y).addScaledVector(f,-u.y).multiplyScalar(C),p.copy(f).multiplyScalar(u.x).addScaledVector(h,-x.x).multiplyScalar(C),o[L].add(g),o[S].add(g),o[b].add(g),l[L].add(p),l[S].add(p),l[b].add(p))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let L=0,S=T.length;L<S;++L){let b=T[L],C=b.start,Y=b.count;for(let B=C,V=C+Y;B<V;B+=3)m(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let M=new P,y=new P,U=new P,R=new P;function z(L){U.fromBufferAttribute(s,L),R.copy(U);let S=o[L];M.copy(S),M.sub(U.multiplyScalar(U.dot(S))).normalize(),y.crossVectors(R,S);let C=y.dot(l[L])<0?-1:1;a.setXYZW(L,M.x,M.y,M.z,C)}for(let L=0,S=T.length;L<S;++L){let b=T[L],C=b.start,Y=b.count;for(let B=C,V=C+Y;B<V;B+=3)z(e.getX(B+0)),z(e.getX(B+1)),z(e.getX(B+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ct(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,u=i.count;d<u;d++)i.setXYZ(d,0,0,0);let s=new P,r=new P,a=new P,o=new P,l=new P,c=new P,h=new P,f=new P;if(e)for(let d=0,u=e.count;d<u;d+=3){let x=e.getX(d+0),g=e.getX(d+1),p=e.getX(d+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,g),a.fromBufferAttribute(t,p),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(i,x),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,p),o.add(h),l.add(h),c.add(h),i.setXYZ(x,o.x,o.y,o.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,u=t.count;d<u;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)an.fromBufferAttribute(e,t),an.normalize(),e.setXYZ(t,an.x,an.y,an.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,f=o.normalized,d=new c.constructor(l.length*h),u=0,x=0;for(let g=0,p=l.length;g<p;g++){o.isInterleavedBufferAttribute?u=l[g]*o.data.stride+o.offset:u=l[g]*h;for(let m=0;m<h;m++)d[x++]=c[u++]}return new Ct(d,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let d=c[h],u=e(d,i);l.push(u)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){let u=c[f];h.push(u.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],f=r[c];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bh=new Et,Vi=new Ki,jr=new Pn,kh=new P,Qr=new P,ea=new P,ta=new P,Yo=new P,na=new P,Hh=new P,ia=new P,it=class extends Xt{constructor(e=new wt,t=new Fe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){na.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],f=r[l];h!==0&&(Yo.fromBufferAttribute(f,e),a?na.addScaledVector(Yo,h):na.addScaledVector(Yo.sub(t),h))}t.add(na)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),jr.copy(i.boundingSphere),jr.applyMatrix4(r),Vi.copy(e.ray).recast(e.near),!(jr.containsPoint(Vi.origin)===!1&&(Vi.intersectSphere(jr,kh)===null||Vi.origin.distanceToSquared(kh)>(e.far-e.near)**2))&&(Bh.copy(r).invert(),Vi.copy(e.ray).applyMatrix4(Bh),!(i.boundingBox!==null&&Vi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Vi)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,g=d.length;x<g;x++){let p=d[x],m=a[p.materialIndex],T=Math.max(p.start,u.start),M=Math.min(o.count,Math.min(p.start+p.count,u.start+u.count));for(let y=T,U=M;y<U;y+=3){let R=o.getX(y),z=o.getX(y+1),L=o.getX(y+2);s=sa(this,m,e,i,c,h,f,R,z,L),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let x=Math.max(0,u.start),g=Math.min(o.count,u.start+u.count);for(let p=x,m=g;p<m;p+=3){let T=o.getX(p),M=o.getX(p+1),y=o.getX(p+2);s=sa(this,a,e,i,c,h,f,T,M,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,g=d.length;x<g;x++){let p=d[x],m=a[p.materialIndex],T=Math.max(p.start,u.start),M=Math.min(l.count,Math.min(p.start+p.count,u.start+u.count));for(let y=T,U=M;y<U;y+=3){let R=y,z=y+1,L=y+2;s=sa(this,m,e,i,c,h,f,R,z,L),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let x=Math.max(0,u.start),g=Math.min(l.count,u.start+u.count);for(let p=x,m=g;p<m;p+=3){let T=p,M=p+1,y=p+2;s=sa(this,a,e,i,c,h,f,T,M,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function I0(n,e,t,i,s,r,a,o){let l;if(e.side===ln?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Ci,o),l===null)return null;ia.copy(o),ia.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(ia);return c<t.near||c>t.far?null:{distance:c,point:ia.clone(),object:n}}function sa(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,Qr),n.getVertexPosition(l,ea),n.getVertexPosition(c,ta);let h=I0(n,e,t,i,Qr,ea,ta,Hh);if(h){let f=new P;oi.getBarycoord(Hh,Qr,ea,ta,f),s&&(h.uv=oi.getInterpolatedAttribute(s,o,l,c,f,new de)),r&&(h.uv1=oi.getInterpolatedAttribute(r,o,l,c,f,new de)),a&&(h.normal=oi.getInterpolatedAttribute(a,o,l,c,f,new P),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new P,materialIndex:0};oi.getNormal(Qr,ea,ta,d.normal),h.face=d,h.barycoord=f}return h}var Pi=class n extends wt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],d=0,u=0;x("z","y","x",-1,-1,i,t,e,a,r,0),x("z","y","x",1,-1,i,t,-e,a,r,1),x("x","z","y",1,1,e,i,t,s,a,2),x("x","z","y",1,-1,e,i,-t,s,a,3),x("x","y","z",1,-1,e,t,i,s,r,4),x("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new bt(c,3)),this.setAttribute("normal",new bt(h,3)),this.setAttribute("uv",new bt(f,2));function x(g,p,m,T,M,y,U,R,z,L,S){let b=y/z,C=U/L,Y=y/2,B=U/2,V=R/2,F=z+1,W=L+1,se=0,q=0,re=new P;for(let fe=0;fe<W;fe++){let ue=fe*C-B;for(let be=0;be<F;be++){let Ye=be*b-Y;re[g]=Ye*T,re[p]=ue*M,re[m]=V,c.push(re.x,re.y,re.z),re[g]=0,re[p]=0,re[m]=R>0?1:-1,h.push(re.x,re.y,re.z),f.push(be/z),f.push(1-fe/L),se+=1}}for(let fe=0;fe<L;fe++)for(let ue=0;ue<z;ue++){let be=d+ue+F*fe,Ye=d+ue+F*(fe+1),$=d+(ue+1)+F*(fe+1),oe=d+(ue+1)+F*fe;l.push(be,Ye,oe),l.push(Ye,$,oe),q+=6}o.addGroup(u,q,S),u+=q,d+=se}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Gs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function vn(n){let e={};for(let t=0;t<n.length;t++){let i=Gs(n[t]);for(let s in i)e[s]=i[s]}return e}function z0(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Zd(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Mt.workingColorSpace}var Vc={clone:Gs,merge:vn},L0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,D0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,qt=class extends jn{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=L0,this.fragmentShader=D0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Gs(e.uniforms),this.uniformsGroups=z0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Oa=class extends Xt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Et,this.projectionMatrix=new Et,this.projectionMatrixInverse=new Et,this.coordinateSystem=ci}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},wi=new P,Vh=new de,Gh=new de,Jt=class extends Oa{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Vs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ds*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Vs*2*Math.atan(Math.tan(Ds*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(wi.x,wi.y).multiplyScalar(-e/wi.z),wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(wi.x,wi.y).multiplyScalar(-e/wi.z)}getViewSize(e,t){return this.getViewBounds(e,Vh,Gh),t.subVectors(Gh,Vh)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ds*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},bs=-90,Ss=1,Kl=class extends Xt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Jt(bs,Ss,e,t);s.layers=this.layers,this.add(s);let r=new Jt(bs,Ss,e,t);r.layers=this.layers,this.add(r);let a=new Jt(bs,Ss,e,t);a.layers=this.layers,this.add(a);let o=new Jt(bs,Ss,e,t);o.layers=this.layers,this.add(o);let l=new Jt(bs,Ss,e,t);l.layers=this.layers,this.add(l);let c=new Jt(bs,Ss,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===ci)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Pa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=g,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(f,d,u),e.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},Fa=class extends bn{constructor(e,t,i,s,r,a,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Fs,super(e,t,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},jl=class extends Wn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Fa(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:$n}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Pi(5,5,5),r=new qt({name:"CubemapFromEquirect",uniforms:Gs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ln,blending:Ti});r.uniforms.tEquirect.value=t;let a=new it(s,r),o=t.minFilter;return t.minFilter===$i&&(t.minFilter=$n),new Kl(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},qo=new P,U0=new P,N0=new mt,Rn=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=qo.subVectors(i,t).cross(U0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(qo),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||N0.getNormalMatrix(e),s=this.coplanarPoint(qo).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Gi=new Pn,ra=new P,_r=class{constructor(e=new Rn,t=new Rn,i=new Rn,s=new Rn,r=new Rn,a=new Rn){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ci){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],f=s[6],d=s[7],u=s[8],x=s[9],g=s[10],p=s[11],m=s[12],T=s[13],M=s[14],y=s[15];if(i[0].setComponents(l-r,d-c,p-u,y-m).normalize(),i[1].setComponents(l+r,d+c,p+u,y+m).normalize(),i[2].setComponents(l+a,d+h,p+x,y+T).normalize(),i[3].setComponents(l-a,d-h,p-x,y-T).normalize(),i[4].setComponents(l-o,d-f,p-g,y-M).normalize(),t===ci)i[5].setComponents(l+o,d+f,p+g,y+M).normalize();else if(t===Pa)i[5].setComponents(o,f,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Gi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Gi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Gi)}intersectsSprite(e){return Gi.center.set(0,0,0),Gi.radius=.7071067811865476,Gi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Gi)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(ra.x=s.normal.x>0?e.max.x:e.min.x,ra.y=s.normal.y>0?e.max.y:e.min.y,ra.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ra)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function $d(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function O0(n){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,f=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),o.onUploadCallback();let u;if(c instanceof Float32Array)u=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?u=n.HALF_FLOAT:u=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=n.SHORT;else if(c instanceof Uint32Array)u=n.UNSIGNED_INT;else if(c instanceof Int32Array)u=n.INT;else if(c instanceof Int8Array)u=n.BYTE;else if(c instanceof Uint8Array)u=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function i(o,l,c){let h=l.array,f=l.updateRanges;if(n.bindBuffer(c,o),f.length===0)n.bufferSubData(c,0,h);else{f.sort((u,x)=>u.start-x.start);let d=0;for(let u=1;u<f.length;u++){let x=f[d],g=f[u];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++d,f[d]=g)}f.length=d+1;for(let u=0,x=f.length;u<x;u++){let g=f[u];n.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var In=class n extends wt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,f=e/o,d=t/l,u=[],x=[],g=[],p=[];for(let m=0;m<h;m++){let T=m*d-a;for(let M=0;M<c;M++){let y=M*f-r;x.push(y,-T,0),g.push(0,0,1),p.push(M/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let T=0;T<o;T++){let M=T+c*m,y=T+c*(m+1),U=T+1+c*(m+1),R=T+1+c*m;u.push(M,y,R),u.push(y,U,R)}this.setIndex(u),this.setAttribute("position",new bt(x,3)),this.setAttribute("normal",new bt(g,3)),this.setAttribute("uv",new bt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},F0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,B0=`#ifdef USE_ALPHAHASH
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
#endif`,k0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,H0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,V0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,G0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,W0=`#ifdef USE_AOMAP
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
#endif`,X0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Y0=`#ifdef USE_BATCHING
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
#endif`,q0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Z0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,J0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,K0=`#ifdef USE_IRIDESCENCE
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
#endif`,j0=`#ifdef USE_BUMPMAP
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
#endif`,Q0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ep=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,tp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,np=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ip=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,sp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,rp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ap=`#if defined( USE_COLOR_ALPHA )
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
#endif`,op=`#define PI 3.141592653589793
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
} // validated`,lp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,cp=`vec3 transformedNormal = objectNormal;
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
#endif`,hp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,dp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,fp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,up=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,pp="gl_FragColor = linearToOutputTexel( gl_FragColor );",mp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,xp=`#ifdef USE_ENVMAP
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
#endif`,gp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,yp=`#ifdef USE_ENVMAP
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
#endif`,_p=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vp=`#ifdef USE_ENVMAP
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
#endif`,Mp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,bp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Sp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ep=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wp=`#ifdef USE_GRADIENTMAP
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
}`,Tp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ap=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Rp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Cp=`uniform bool receiveShadow;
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
#endif`,Pp=`#ifdef USE_ENVMAP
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
#endif`,Ip=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,zp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Lp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Dp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Up=`PhysicalMaterial material;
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
#endif`,Np=`struct PhysicalMaterial {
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
}`,Op=`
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
#endif`,Fp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Bp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,kp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Hp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Wp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Xp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Yp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,qp=`#if defined( USE_POINTS_UV )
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
#endif`,Zp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$p=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Jp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Kp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,jp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qp=`#ifdef USE_MORPHTARGETS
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
#endif`,em=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,nm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,im=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,am=`#ifdef USE_NORMALMAP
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
#endif`,om=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,lm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,um=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,pm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,mm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,xm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ym=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_m=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,vm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,bm=`float getShadowMask() {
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
}`,Sm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Em=`#ifdef USE_SKINNING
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
#endif`,wm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Tm=`#ifdef USE_SKINNING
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
#endif`,Am=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Rm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Cm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Pm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Im=`#ifdef USE_TRANSMISSION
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
#endif`,zm=`#ifdef USE_TRANSMISSION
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
#endif`,Lm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Um=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Om=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Fm=`uniform sampler2D t2D;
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
}`,km=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Hm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gm=`#include <common>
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
}`,Wm=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Xm=`#define DISTANCE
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
}`,Ym=`#define DISTANCE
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
}`,qm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Zm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$m=`uniform float scale;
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
}`,Jm=`uniform vec3 diffuse;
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
}`,Km=`#include <common>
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
}`,jm=`uniform vec3 diffuse;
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
}`,Qm=`#define LAMBERT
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
}`,ex=`#define LAMBERT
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
}`,tx=`#define MATCAP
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
}`,nx=`#define MATCAP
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
}`,ix=`#define NORMAL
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
}`,sx=`#define NORMAL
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
}`,rx=`#define PHONG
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
}`,ax=`#define PHONG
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
}`,ox=`#define STANDARD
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
}`,lx=`#define STANDARD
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
}`,cx=`#define TOON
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
}`,hx=`#define TOON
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
}`,dx=`uniform float size;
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
}`,fx=`uniform vec3 diffuse;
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
}`,ux=`#include <common>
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
}`,px=`uniform vec3 color;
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
}`,mx=`uniform float rotation;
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
}`,xx=`uniform vec3 diffuse;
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
}`,xt={alphahash_fragment:F0,alphahash_pars_fragment:B0,alphamap_fragment:k0,alphamap_pars_fragment:H0,alphatest_fragment:V0,alphatest_pars_fragment:G0,aomap_fragment:W0,aomap_pars_fragment:X0,batching_pars_vertex:Y0,batching_vertex:q0,begin_vertex:Z0,beginnormal_vertex:$0,bsdfs:J0,iridescence_fragment:K0,bumpmap_pars_fragment:j0,clipping_planes_fragment:Q0,clipping_planes_pars_fragment:ep,clipping_planes_pars_vertex:tp,clipping_planes_vertex:np,color_fragment:ip,color_pars_fragment:sp,color_pars_vertex:rp,color_vertex:ap,common:op,cube_uv_reflection_fragment:lp,defaultnormal_vertex:cp,displacementmap_pars_vertex:hp,displacementmap_vertex:dp,emissivemap_fragment:fp,emissivemap_pars_fragment:up,colorspace_fragment:pp,colorspace_pars_fragment:mp,envmap_fragment:xp,envmap_common_pars_fragment:gp,envmap_pars_fragment:yp,envmap_pars_vertex:_p,envmap_physical_pars_fragment:Pp,envmap_vertex:vp,fog_vertex:Mp,fog_pars_vertex:bp,fog_fragment:Sp,fog_pars_fragment:Ep,gradientmap_pars_fragment:wp,lightmap_pars_fragment:Tp,lights_lambert_fragment:Ap,lights_lambert_pars_fragment:Rp,lights_pars_begin:Cp,lights_toon_fragment:Ip,lights_toon_pars_fragment:zp,lights_phong_fragment:Lp,lights_phong_pars_fragment:Dp,lights_physical_fragment:Up,lights_physical_pars_fragment:Np,lights_fragment_begin:Op,lights_fragment_maps:Fp,lights_fragment_end:Bp,logdepthbuf_fragment:kp,logdepthbuf_pars_fragment:Hp,logdepthbuf_pars_vertex:Vp,logdepthbuf_vertex:Gp,map_fragment:Wp,map_pars_fragment:Xp,map_particle_fragment:Yp,map_particle_pars_fragment:qp,metalnessmap_fragment:Zp,metalnessmap_pars_fragment:$p,morphinstance_vertex:Jp,morphcolor_vertex:Kp,morphnormal_vertex:jp,morphtarget_pars_vertex:Qp,morphtarget_vertex:em,normal_fragment_begin:tm,normal_fragment_maps:nm,normal_pars_fragment:im,normal_pars_vertex:sm,normal_vertex:rm,normalmap_pars_fragment:am,clearcoat_normal_fragment_begin:om,clearcoat_normal_fragment_maps:lm,clearcoat_pars_fragment:cm,iridescence_pars_fragment:hm,opaque_fragment:dm,packing:fm,premultiplied_alpha_fragment:um,project_vertex:pm,dithering_fragment:mm,dithering_pars_fragment:xm,roughnessmap_fragment:gm,roughnessmap_pars_fragment:ym,shadowmap_pars_fragment:_m,shadowmap_pars_vertex:vm,shadowmap_vertex:Mm,shadowmask_pars_fragment:bm,skinbase_vertex:Sm,skinning_pars_vertex:Em,skinning_vertex:wm,skinnormal_vertex:Tm,specularmap_fragment:Am,specularmap_pars_fragment:Rm,tonemapping_fragment:Cm,tonemapping_pars_fragment:Pm,transmission_fragment:Im,transmission_pars_fragment:zm,uv_pars_fragment:Lm,uv_pars_vertex:Dm,uv_vertex:Um,worldpos_vertex:Nm,background_vert:Om,background_frag:Fm,backgroundCube_vert:Bm,backgroundCube_frag:km,cube_vert:Hm,cube_frag:Vm,depth_vert:Gm,depth_frag:Wm,distanceRGBA_vert:Xm,distanceRGBA_frag:Ym,equirect_vert:qm,equirect_frag:Zm,linedashed_vert:$m,linedashed_frag:Jm,meshbasic_vert:Km,meshbasic_frag:jm,meshlambert_vert:Qm,meshlambert_frag:ex,meshmatcap_vert:tx,meshmatcap_frag:nx,meshnormal_vert:ix,meshnormal_frag:sx,meshphong_vert:rx,meshphong_frag:ax,meshphysical_vert:ox,meshphysical_frag:lx,meshtoon_vert:cx,meshtoon_frag:hx,points_vert:dx,points_frag:fx,shadow_vert:ux,shadow_frag:px,sprite_vert:mx,sprite_frag:xx},ze={common:{diffuse:{value:new lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new mt}},envmap:{envMap:{value:null},envMapRotation:{value:new mt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new mt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new mt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new mt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new mt},normalScale:{value:new de(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new mt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new mt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new mt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new mt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new lt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0},uvTransform:{value:new mt}},sprite:{diffuse:{value:new lt(16777215)},opacity:{value:1},center:{value:new de(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}}},Zn={basic:{uniforms:vn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.fog]),vertexShader:xt.meshbasic_vert,fragmentShader:xt.meshbasic_frag},lambert:{uniforms:vn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new lt(0)}}]),vertexShader:xt.meshlambert_vert,fragmentShader:xt.meshlambert_frag},phong:{uniforms:vn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new lt(0)},specular:{value:new lt(1118481)},shininess:{value:30}}]),vertexShader:xt.meshphong_vert,fragmentShader:xt.meshphong_frag},standard:{uniforms:vn([ze.common,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.roughnessmap,ze.metalnessmap,ze.fog,ze.lights,{emissive:{value:new lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag},toon:{uniforms:vn([ze.common,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.gradientmap,ze.fog,ze.lights,{emissive:{value:new lt(0)}}]),vertexShader:xt.meshtoon_vert,fragmentShader:xt.meshtoon_frag},matcap:{uniforms:vn([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,{matcap:{value:null}}]),vertexShader:xt.meshmatcap_vert,fragmentShader:xt.meshmatcap_frag},points:{uniforms:vn([ze.points,ze.fog]),vertexShader:xt.points_vert,fragmentShader:xt.points_frag},dashed:{uniforms:vn([ze.common,ze.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xt.linedashed_vert,fragmentShader:xt.linedashed_frag},depth:{uniforms:vn([ze.common,ze.displacementmap]),vertexShader:xt.depth_vert,fragmentShader:xt.depth_frag},normal:{uniforms:vn([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,{opacity:{value:1}}]),vertexShader:xt.meshnormal_vert,fragmentShader:xt.meshnormal_frag},sprite:{uniforms:vn([ze.sprite,ze.fog]),vertexShader:xt.sprite_vert,fragmentShader:xt.sprite_frag},background:{uniforms:{uvTransform:{value:new mt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xt.background_vert,fragmentShader:xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new mt}},vertexShader:xt.backgroundCube_vert,fragmentShader:xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xt.cube_vert,fragmentShader:xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xt.equirect_vert,fragmentShader:xt.equirect_frag},distanceRGBA:{uniforms:vn([ze.common,ze.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xt.distanceRGBA_vert,fragmentShader:xt.distanceRGBA_frag},shadow:{uniforms:vn([ze.lights,ze.fog,{color:{value:new lt(0)},opacity:{value:1}}]),vertexShader:xt.shadow_vert,fragmentShader:xt.shadow_frag}};Zn.physical={uniforms:vn([Zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new mt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new mt},clearcoatNormalScale:{value:new de(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new mt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new mt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new mt},sheen:{value:0},sheenColor:{value:new lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new mt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new mt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new mt},transmissionSamplerSize:{value:new de},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new mt},attenuationDistance:{value:0},attenuationColor:{value:new lt(0)},specularColor:{value:new lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new mt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new mt},anisotropyVector:{value:new de},anisotropyMap:{value:null},anisotropyMapTransform:{value:new mt}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag};var aa={r:0,b:0,g:0},Wi=new pi,gx=new Et;function yx(n,e,t,i,s,r,a){let o=new lt(0),l=r===!0?0:1,c,h,f=null,d=0,u=null;function x(T){let M=T.isScene===!0?T.background:null;return M&&M.isTexture&&(M=(T.backgroundBlurriness>0?t:e).get(M)),M}function g(T){let M=!1,y=x(T);y===null?m(o,l):y&&y.isColor&&(m(y,1),M=!0);let U=n.xr.getEnvironmentBlendMode();U==="additive"?i.buffers.color.setClear(0,0,0,1,a):U==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(T,M){let y=x(M);y&&(y.isCubeTexture||y.mapping===co)?(h===void 0&&(h=new it(new Pi(1,1,1),new qt({name:"BackgroundCubeMaterial",uniforms:Gs(Zn.backgroundCube.uniforms),vertexShader:Zn.backgroundCube.vertexShader,fragmentShader:Zn.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(U,R,z){this.matrixWorld.copyPosition(z.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Wi.copy(M.backgroundRotation),Wi.x*=-1,Wi.y*=-1,Wi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Wi.y*=-1,Wi.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(gx.makeRotationFromEuler(Wi)),h.material.toneMapped=Mt.getTransfer(y.colorSpace)!==It,(f!==y||d!==y.version||u!==n.toneMapping)&&(h.material.needsUpdate=!0,f=y,d=y.version,u=n.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new it(new In(2,2),new qt({name:"BackgroundMaterial",uniforms:Gs(Zn.background.uniforms),vertexShader:Zn.background.vertexShader,fragmentShader:Zn.background.fragmentShader,side:Ci,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=Mt.getTransfer(y.colorSpace)!==It,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(f!==y||d!==y.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,f=y,d=y.version,u=n.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function m(T,M){T.getRGB(aa,Zd(n)),i.buffers.color.setClear(aa.r,aa.g,aa.b,M,a)}return{getClearColor:function(){return o},setClearColor:function(T,M=1){o.set(T),l=M,m(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,m(o,l)},render:g,addToRenderList:p}}function _x(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(b,C,Y,B,V){let F=!1,W=f(B,Y,C);r!==W&&(r=W,c(r.object)),F=u(b,B,Y,V),F&&x(b,B,Y,V),V!==null&&e.update(V,n.ELEMENT_ARRAY_BUFFER),(F||a)&&(a=!1,y(b,C,Y,B),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return n.createVertexArray()}function c(b){return n.bindVertexArray(b)}function h(b){return n.deleteVertexArray(b)}function f(b,C,Y){let B=Y.wireframe===!0,V=i[b.id];V===void 0&&(V={},i[b.id]=V);let F=V[C.id];F===void 0&&(F={},V[C.id]=F);let W=F[B];return W===void 0&&(W=d(l()),F[B]=W),W}function d(b){let C=[],Y=[],B=[];for(let V=0;V<t;V++)C[V]=0,Y[V]=0,B[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:Y,attributeDivisors:B,object:b,attributes:{},index:null}}function u(b,C,Y,B){let V=r.attributes,F=C.attributes,W=0,se=Y.getAttributes();for(let q in se)if(se[q].location>=0){let fe=V[q],ue=F[q];if(ue===void 0&&(q==="instanceMatrix"&&b.instanceMatrix&&(ue=b.instanceMatrix),q==="instanceColor"&&b.instanceColor&&(ue=b.instanceColor)),fe===void 0||fe.attribute!==ue||ue&&fe.data!==ue.data)return!0;W++}return r.attributesNum!==W||r.index!==B}function x(b,C,Y,B){let V={},F=C.attributes,W=0,se=Y.getAttributes();for(let q in se)if(se[q].location>=0){let fe=F[q];fe===void 0&&(q==="instanceMatrix"&&b.instanceMatrix&&(fe=b.instanceMatrix),q==="instanceColor"&&b.instanceColor&&(fe=b.instanceColor));let ue={};ue.attribute=fe,fe&&fe.data&&(ue.data=fe.data),V[q]=ue,W++}r.attributes=V,r.attributesNum=W,r.index=B}function g(){let b=r.newAttributes;for(let C=0,Y=b.length;C<Y;C++)b[C]=0}function p(b){m(b,0)}function m(b,C){let Y=r.newAttributes,B=r.enabledAttributes,V=r.attributeDivisors;Y[b]=1,B[b]===0&&(n.enableVertexAttribArray(b),B[b]=1),V[b]!==C&&(n.vertexAttribDivisor(b,C),V[b]=C)}function T(){let b=r.newAttributes,C=r.enabledAttributes;for(let Y=0,B=C.length;Y<B;Y++)C[Y]!==b[Y]&&(n.disableVertexAttribArray(Y),C[Y]=0)}function M(b,C,Y,B,V,F,W){W===!0?n.vertexAttribIPointer(b,C,Y,V,F):n.vertexAttribPointer(b,C,Y,B,V,F)}function y(b,C,Y,B){g();let V=B.attributes,F=Y.getAttributes(),W=C.defaultAttributeValues;for(let se in F){let q=F[se];if(q.location>=0){let re=V[se];if(re===void 0&&(se==="instanceMatrix"&&b.instanceMatrix&&(re=b.instanceMatrix),se==="instanceColor"&&b.instanceColor&&(re=b.instanceColor)),re!==void 0){let fe=re.normalized,ue=re.itemSize,be=e.get(re);if(be===void 0)continue;let Ye=be.buffer,$=be.type,oe=be.bytesPerElement,Ee=$===n.INT||$===n.UNSIGNED_INT||re.gpuType===Uc;if(re.isInterleavedBufferAttribute){let he=re.data,We=he.stride,Ke=re.offset;if(he.isInstancedInterleavedBuffer){for(let Ze=0;Ze<q.locationSize;Ze++)m(q.location+Ze,he.meshPerAttribute);b.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let Ze=0;Ze<q.locationSize;Ze++)p(q.location+Ze);n.bindBuffer(n.ARRAY_BUFFER,Ye);for(let Ze=0;Ze<q.locationSize;Ze++)M(q.location+Ze,ue/q.locationSize,$,fe,We*oe,(Ke+ue/q.locationSize*Ze)*oe,Ee)}else{if(re.isInstancedBufferAttribute){for(let he=0;he<q.locationSize;he++)m(q.location+he,re.meshPerAttribute);b.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let he=0;he<q.locationSize;he++)p(q.location+he);n.bindBuffer(n.ARRAY_BUFFER,Ye);for(let he=0;he<q.locationSize;he++)M(q.location+he,ue/q.locationSize,$,fe,ue*oe,ue/q.locationSize*he*oe,Ee)}}else if(W!==void 0){let fe=W[se];if(fe!==void 0)switch(fe.length){case 2:n.vertexAttrib2fv(q.location,fe);break;case 3:n.vertexAttrib3fv(q.location,fe);break;case 4:n.vertexAttrib4fv(q.location,fe);break;default:n.vertexAttrib1fv(q.location,fe)}}}}T()}function U(){L();for(let b in i){let C=i[b];for(let Y in C){let B=C[Y];for(let V in B)h(B[V].object),delete B[V];delete C[Y]}delete i[b]}}function R(b){if(i[b.id]===void 0)return;let C=i[b.id];for(let Y in C){let B=C[Y];for(let V in B)h(B[V].object),delete B[V];delete C[Y]}delete i[b.id]}function z(b){for(let C in i){let Y=i[C];if(Y[b.id]===void 0)continue;let B=Y[b.id];for(let V in B)h(B[V].object),delete B[V];delete Y[b.id]}}function L(){S(),a=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:S,dispose:U,releaseStatesOfGeometry:R,releaseStatesOfProgram:z,initAttributes:g,enableAttribute:p,disableUnusedAttributes:T}}function vx(n,e,t){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),t.update(h,i,1)}function a(c,h,f){f!==0&&(n.drawArraysInstanced(i,c,h,f),t.update(h,i,f))}function o(c,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,f);let u=0;for(let x=0;x<f;x++)u+=h[x];t.update(u,i,1)}function l(c,h,f,d){if(f===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let x=0;x<c.length;x++)a(c[x],h[x],d[x]);else{u.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,f);let x=0;for(let g=0;g<f;g++)x+=h[g]*d[g];t.update(x,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Mx(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let z=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(z.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(z){return!(z!==Gn&&i.convert(z)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(z){let L=z===ss&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(z!==di&&i.convert(z)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&z!==Jn&&!L)}function l(z){if(z==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";z="mediump"}return z==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),T=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),U=x>0,R=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:d,maxTextures:u,maxVertexTextures:x,maxTextureSize:g,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:T,maxVaryings:M,maxFragmentUniforms:y,vertexTextures:U,maxSamples:R}}function bx(n){let e=this,t=null,i=0,s=!1,r=!1,a=new Rn,o=new mt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let u=f.length!==0||d||i!==0||s;return s=d,i=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){t=h(f,d,0)},this.setState=function(f,d,u){let x=f.clippingPlanes,g=f.clipIntersection,p=f.clipShadows,m=n.get(f);if(!s||x===null||x.length===0||r&&!p)r?h(null):c();else{let T=r?0:i,M=T*4,y=m.clippingState||null;l.value=y,y=h(x,d,M,u);for(let U=0;U!==M;++U)y[U]=t[U];m.clippingState=y,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=T}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(f,d,u,x){let g=f!==null?f.length:0,p=null;if(g!==0){if(p=l.value,x!==!0||p===null){let m=u+g*4,T=d.matrixWorldInverse;o.getNormalMatrix(T),(p===null||p.length<m)&&(p=new Float32Array(m));for(let M=0,y=u;M!==g;++M,y+=4)a.copy(f[M]).applyMatrix4(T,o),a.normal.toArray(p,y),p[y+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,p}}function Sx(n){let e=new WeakMap;function t(a,o){return o===gl?a.mapping=Fs:o===yl&&(a.mapping=Bs),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===gl||o===yl)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new jl(l.height);return c.fromEquirectangularTexture(n,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Ba=class extends Oa{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ps=4,Wh=[.125,.215,.35,.446,.526,.582],Zi=20,Zo=new Ba,Xh=new lt,$o=null,Jo=0,Ko=0,jo=!1,Yi=(1+Math.sqrt(5))/2,Es=1/Yi,Yh=[new P(-Yi,Es,0),new P(Yi,Es,0),new P(-Es,0,Yi),new P(Es,0,Yi),new P(0,Yi,-Es),new P(0,Yi,Es),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],ka=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){$o=this._renderer.getRenderTarget(),Jo=this._renderer.getActiveCubeFace(),Ko=this._renderer.getActiveMipmapLevel(),jo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$h(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget($o,Jo,Ko),this._renderer.xr.enabled=jo,e.scissorTest=!1,oa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Fs||e.mapping===Bs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),$o=this._renderer.getRenderTarget(),Jo=this._renderer.getActiveCubeFace(),Ko=this._renderer.getActiveMipmapLevel(),jo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:$n,minFilter:$n,generateMipmaps:!1,type:ss,format:Gn,colorSpace:Ks,depthBuffer:!1},s=qh(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=qh(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ex(r)),this._blurMaterial=wx(r,e,t)}return s}_compileMaterial(e){let t=new it(this._lodPlanes[0],e);this._renderer.compile(t,Zo)}_sceneToCubeUV(e,t,i,s){let o=new Jt(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(Xh),h.toneMapping=Ai,h.autoClear=!1;let u=new Fe({name:"PMREM.Background",side:ln,depthWrite:!1,depthTest:!1}),x=new it(new Pi,u),g=!1,p=e.background;p?p.isColor&&(u.color.copy(p),e.background=null,g=!0):(u.color.copy(Xh),g=!0);for(let m=0;m<6;m++){let T=m%3;T===0?(o.up.set(0,l[m],0),o.lookAt(c[m],0,0)):T===1?(o.up.set(0,0,l[m]),o.lookAt(0,c[m],0)):(o.up.set(0,l[m],0),o.lookAt(0,0,c[m]));let M=this._cubeSize;oa(s,T*M,m>2?M:0,M,M),h.setRenderTarget(s),g&&h.render(x,o),h.render(e,o)}x.geometry.dispose(),x.material.dispose(),h.toneMapping=d,h.autoClear=f,e.background=p}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Fs||e.mapping===Bs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=$h()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Zh());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new it(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;oa(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,Zo)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Yh[(s-r-1)%Yh.length];this._blur(e,r-1,r,a,o)}t.autoClear=i}_blur(e,t,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new it(this._lodPlanes[s],c),d=c.uniforms,u=this._sizeLods[i]-1,x=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*Zi-1),g=r/x,p=isFinite(r)?1+Math.floor(h*g):Zi;p>Zi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Zi}`);let m=[],T=0;for(let z=0;z<Zi;++z){let L=z/g,S=Math.exp(-L*L/2);m.push(S),z===0?T+=S:z<p&&(T+=2*S)}for(let z=0;z<m.length;z++)m[z]=m[z]/T;d.envMap.value=e.texture,d.samples.value=p,d.weights.value=m,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:M}=this;d.dTheta.value=x,d.mipInt.value=M-i;let y=this._sizeLods[s],U=3*y*(s>M-Ps?s-M+Ps:0),R=4*(this._cubeSize-y);oa(t,U,R,3*y,2*y),l.setRenderTarget(t),l.render(f,Zo)}};function Ex(n){let e=[],t=[],i=[],s=n,r=n-Ps+1+Wh.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>n-Ps?l=Wh[a-n+Ps-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),h=-c,f=1+c,d=[h,h,f,h,f,f,h,h,f,f,h,f],u=6,x=6,g=3,p=2,m=1,T=new Float32Array(g*x*u),M=new Float32Array(p*x*u),y=new Float32Array(m*x*u);for(let R=0;R<u;R++){let z=R%3*2/3-1,L=R>2?0:-1,S=[z,L,0,z+2/3,L,0,z+2/3,L+1,0,z,L,0,z+2/3,L+1,0,z,L+1,0];T.set(S,g*x*R),M.set(d,p*x*R);let b=[R,R,R,R,R,R];y.set(b,m*x*R)}let U=new wt;U.setAttribute("position",new Ct(T,g)),U.setAttribute("uv",new Ct(M,p)),U.setAttribute("faceIndex",new Ct(y,m)),e.push(U),s>Ps&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function qh(n,e,t){let i=new Wn(n,e,t);return i.texture.mapping=co,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function oa(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function wx(n,e,t){let i=new Float32Array(Zi),s=new P(0,1,0);return new qt({name:"SphericalGaussianBlur",defines:{n:Zi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Gc(),fragmentShader:`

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
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function Zh(){return new qt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Gc(),fragmentShader:`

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
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function $h(){return new qt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Gc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function Gc(){return`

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
	`}function Tx(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===gl||l===yl,h=l===Fs||l===Bs;if(c||h){let f=e.get(o),d=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new ka(n)),f=c?t.fromEquirectangular(o,f):t.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),f.texture;if(f!==void 0)return f.texture;{let u=o.image;return c&&u&&u.height>0||h&&u&&s(u)?(t===null&&(t=new ka(n)),f=c?t.fromEquirectangular(o):t.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function Ax(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&fr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Rx(n,e,t,i){let s={},r=new WeakMap;function a(f){let d=f.target;d.index!==null&&e.remove(d.index);for(let x in d.attributes)e.remove(d.attributes[x]);for(let x in d.morphAttributes){let g=d.morphAttributes[x];for(let p=0,m=g.length;p<m;p++)e.remove(g[p])}d.removeEventListener("dispose",a),delete s[d.id];let u=r.get(d);u&&(e.remove(u),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(f,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function l(f){let d=f.attributes;for(let x in d)e.update(d[x],n.ARRAY_BUFFER);let u=f.morphAttributes;for(let x in u){let g=u[x];for(let p=0,m=g.length;p<m;p++)e.update(g[p],n.ARRAY_BUFFER)}}function c(f){let d=[],u=f.index,x=f.attributes.position,g=0;if(u!==null){let T=u.array;g=u.version;for(let M=0,y=T.length;M<y;M+=3){let U=T[M+0],R=T[M+1],z=T[M+2];d.push(U,R,R,z,z,U)}}else if(x!==void 0){let T=x.array;g=x.version;for(let M=0,y=T.length/3-1;M<y;M+=3){let U=M+0,R=M+1,z=M+2;d.push(U,R,R,z,z,U)}}else return;let p=new(Yd(d)?Na:Ua)(d,1);p.version=g;let m=r.get(f);m&&e.remove(m),r.set(f,p)}function h(f){let d=r.get(f);if(d){let u=f.index;u!==null&&d.version<u.version&&c(f)}else c(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:h}}function Cx(n,e,t){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){n.drawElements(i,u,r,d*a),t.update(u,i,1)}function c(d,u,x){x!==0&&(n.drawElementsInstanced(i,u,r,d*a,x),t.update(u,i,x))}function h(d,u,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,x);let p=0;for(let m=0;m<x;m++)p+=u[m];t.update(p,i,1)}function f(d,u,x,g){if(x===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<d.length;m++)c(d[m]/a,u[m],g[m]);else{p.multiDrawElementsInstancedWEBGL(i,u,0,r,d,0,g,0,x);let m=0;for(let T=0;T<x;T++)m+=u[T]*g[T];t.update(m,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function Px(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Ix(n,e,t){let i=new WeakMap,s=new Tt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==f){let S=function(){z.dispose(),i.delete(o),o.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let u=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],T=o.morphAttributes.color||[],M=0;u===!0&&(M=1),x===!0&&(M=2),g===!0&&(M=3);let y=o.attributes.position.count*M,U=1;y>e.maxTextureSize&&(U=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let R=new Float32Array(y*U*4*f),z=new La(R,y,U,f);z.type=Jn,z.needsUpdate=!0;let L=M*4;for(let b=0;b<f;b++){let C=p[b],Y=m[b],B=T[b],V=y*U*4*b;for(let F=0;F<C.count;F++){let W=F*L;u===!0&&(s.fromBufferAttribute(C,F),R[V+W+0]=s.x,R[V+W+1]=s.y,R[V+W+2]=s.z,R[V+W+3]=0),x===!0&&(s.fromBufferAttribute(Y,F),R[V+W+4]=s.x,R[V+W+5]=s.y,R[V+W+6]=s.z,R[V+W+7]=0),g===!0&&(s.fromBufferAttribute(B,F),R[V+W+8]=s.x,R[V+W+9]=s.y,R[V+W+10]=s.z,R[V+W+11]=B.itemSize===4?s.w:1)}}d={count:f,texture:z,size:new de(y,U)},i.set(o,d),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let u=0;for(let g=0;g<c.length;g++)u+=c[g];let x=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function zx(n,e,t,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,f=e.get(l,h);if(s.get(f)!==c&&(e.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return f}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var Ha=class extends bn{constructor(e,t,i,s,r,a,o,l,c,h=Ls){if(h!==Ls&&h!==Hs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Ls&&(i=Ji),i===void 0&&h===Hs&&(i=ks),super(null,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:un,this.minFilter=l!==void 0?l:un,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Jd=new bn,Jh=new Ha(1,1),Kd=new La,jd=new Jl,Qd=new Fa,Kh=[],jh=[],Qh=new Float32Array(16),ed=new Float32Array(9),td=new Float32Array(4);function js(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Kh[s];if(r===void 0&&(r=new Float32Array(s),Kh[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Kt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function jt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function uo(n,e){let t=jh[e];t===void 0&&(t=new Int32Array(e),jh[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Lx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Dx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;n.uniform2fv(this.addr,e),jt(t,e)}}function Ux(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Kt(t,e))return;n.uniform3fv(this.addr,e),jt(t,e)}}function Nx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;n.uniform4fv(this.addr,e),jt(t,e)}}function Ox(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Kt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),jt(t,e)}else{if(Kt(t,i))return;td.set(i),n.uniformMatrix2fv(this.addr,!1,td),jt(t,i)}}function Fx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Kt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),jt(t,e)}else{if(Kt(t,i))return;ed.set(i),n.uniformMatrix3fv(this.addr,!1,ed),jt(t,i)}}function Bx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Kt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),jt(t,e)}else{if(Kt(t,i))return;Qh.set(i),n.uniformMatrix4fv(this.addr,!1,Qh),jt(t,i)}}function kx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Hx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;n.uniform2iv(this.addr,e),jt(t,e)}}function Vx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;n.uniform3iv(this.addr,e),jt(t,e)}}function Gx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;n.uniform4iv(this.addr,e),jt(t,e)}}function Wx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Xx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;n.uniform2uiv(this.addr,e),jt(t,e)}}function Yx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;n.uniform3uiv(this.addr,e),jt(t,e)}}function qx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;n.uniform4uiv(this.addr,e),jt(t,e)}}function Zx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Jh.compareFunction=Wd,r=Jh):r=Jd,t.setTexture2D(e||r,s)}function $x(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||jd,s)}function Jx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Qd,s)}function Kx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Kd,s)}function jx(n){switch(n){case 5126:return Lx;case 35664:return Dx;case 35665:return Ux;case 35666:return Nx;case 35674:return Ox;case 35675:return Fx;case 35676:return Bx;case 5124:case 35670:return kx;case 35667:case 35671:return Hx;case 35668:case 35672:return Vx;case 35669:case 35673:return Gx;case 5125:return Wx;case 36294:return Xx;case 36295:return Yx;case 36296:return qx;case 35678:case 36198:case 36298:case 36306:case 35682:return Zx;case 35679:case 36299:case 36307:return $x;case 35680:case 36300:case 36308:case 36293:return Jx;case 36289:case 36303:case 36311:case 36292:return Kx}}function Qx(n,e){n.uniform1fv(this.addr,e)}function eg(n,e){let t=js(e,this.size,2);n.uniform2fv(this.addr,t)}function tg(n,e){let t=js(e,this.size,3);n.uniform3fv(this.addr,t)}function ng(n,e){let t=js(e,this.size,4);n.uniform4fv(this.addr,t)}function ig(n,e){let t=js(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function sg(n,e){let t=js(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function rg(n,e){let t=js(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function ag(n,e){n.uniform1iv(this.addr,e)}function og(n,e){n.uniform2iv(this.addr,e)}function lg(n,e){n.uniform3iv(this.addr,e)}function cg(n,e){n.uniform4iv(this.addr,e)}function hg(n,e){n.uniform1uiv(this.addr,e)}function dg(n,e){n.uniform2uiv(this.addr,e)}function fg(n,e){n.uniform3uiv(this.addr,e)}function ug(n,e){n.uniform4uiv(this.addr,e)}function pg(n,e,t){let i=this.cache,s=e.length,r=uo(t,s);Kt(i,r)||(n.uniform1iv(this.addr,r),jt(i,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Jd,r[a])}function mg(n,e,t){let i=this.cache,s=e.length,r=uo(t,s);Kt(i,r)||(n.uniform1iv(this.addr,r),jt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||jd,r[a])}function xg(n,e,t){let i=this.cache,s=e.length,r=uo(t,s);Kt(i,r)||(n.uniform1iv(this.addr,r),jt(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Qd,r[a])}function gg(n,e,t){let i=this.cache,s=e.length,r=uo(t,s);Kt(i,r)||(n.uniform1iv(this.addr,r),jt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Kd,r[a])}function yg(n){switch(n){case 5126:return Qx;case 35664:return eg;case 35665:return tg;case 35666:return ng;case 35674:return ig;case 35675:return sg;case 35676:return rg;case 5124:case 35670:return ag;case 35667:case 35671:return og;case 35668:case 35672:return lg;case 35669:case 35673:return cg;case 5125:return hg;case 36294:return dg;case 36295:return fg;case 36296:return ug;case 35678:case 36198:case 36298:case 36306:case 35682:return pg;case 35679:case 36299:case 36307:return mg;case 35680:case 36300:case 36308:case 36293:return xg;case 36289:case 36303:case 36311:case 36292:return gg}}var Ql=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=jx(t.type)}},ec=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=yg(t.type)}},tc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Qo=/(\w+)(\])?(\[|\.)?/g;function nd(n,e){n.seq.push(e),n.map[e.id]=e}function _g(n,e,t){let i=n.name,s=i.length;for(Qo.lastIndex=0;;){let r=Qo.exec(i),a=Qo.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){nd(t,c===void 0?new Ql(o,n,e):new ec(o,n,e));break}else{let f=t.map[o];f===void 0&&(f=new tc(o),nd(t,f)),t=f}}}var Ns=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);_g(r,a,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function id(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var vg=37297,Mg=0;function bg(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var sd=new mt;function Sg(n){Mt._getMatrix(sd,Mt.workingColorSpace,n);let e=`mat3( ${sd.elements.map(t=>t.toFixed(4))} )`;switch(Mt.getTransfer(n)){case ho:return[e,"LinearTransferOETF"];case It:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function rd(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+bg(n.getShaderSource(e),a)}else return s}function Eg(n,e){let t=Sg(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function wg(n,e){let t;switch(e){case Ou:t="Linear";break;case Fu:t="Reinhard";break;case Bu:t="Cineon";break;case Dc:t="ACESFilmic";break;case Hu:t="AgX";break;case Vu:t="Neutral";break;case ku:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var la=new P;function Tg(){Mt.getLuminanceCoefficients(la);let n=la.x.toFixed(4),e=la.y.toFixed(4),t=la.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ag(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ur).join(`
`)}function Rg(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Cg(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function ur(n){return n!==""}function ad(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function od(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Pg=/^[ \t]*#include +<([\w\d./]+)>/gm;function nc(n){return n.replace(Pg,zg)}var Ig=new Map;function zg(n,e){let t=xt[e];if(t===void 0){let i=Ig.get(e);if(i!==void 0)t=xt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return nc(t)}var Lg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ld(n){return n.replace(Lg,Dg)}function Dg(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function cd(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function Ug(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Id?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Lc?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ai&&(e="SHADOWMAP_TYPE_VSM"),e}function Ng(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Fs:case Bs:e="ENVMAP_TYPE_CUBE";break;case co:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Og(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Bs:e="ENVMAP_MODE_REFRACTION";break}return e}function Fg(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case zd:e="ENVMAP_BLENDING_MULTIPLY";break;case Uu:e="ENVMAP_BLENDING_MIX";break;case Nu:e="ENVMAP_BLENDING_ADD";break}return e}function Bg(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function kg(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Ug(t),c=Ng(t),h=Og(t),f=Fg(t),d=Bg(t),u=Ag(t),x=Rg(r),g=s.createProgram(),p,m,T=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(ur).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(ur).join(`
`),m.length>0&&(m+=`
`)):(p=[cd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ur).join(`
`),m=[cd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ai?"#define TONE_MAPPING":"",t.toneMapping!==Ai?xt.tonemapping_pars_fragment:"",t.toneMapping!==Ai?wg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",xt.colorspace_pars_fragment,Eg("linearToOutputTexel",t.outputColorSpace),Tg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ur).join(`
`)),a=nc(a),a=ad(a,t),a=od(a,t),o=nc(o),o=ad(o,t),o=od(o,t),a=ld(a),o=ld(o),t.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,p=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",t.glslVersion===bh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===bh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=T+p+a,y=T+m+o,U=id(s,s.VERTEX_SHADER,M),R=id(s,s.FRAGMENT_SHADER,y);s.attachShader(g,U),s.attachShader(g,R),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function z(C){if(n.debug.checkShaderErrors){let Y=s.getProgramInfoLog(g).trim(),B=s.getShaderInfoLog(U).trim(),V=s.getShaderInfoLog(R).trim(),F=!0,W=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(F=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,U,R);else{let se=rd(s,U,"vertex"),q=rd(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+Y+`
`+se+`
`+q)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(B===""||V==="")&&(W=!1);W&&(C.diagnostics={runnable:F,programLog:Y,vertexShader:{log:B,prefix:p},fragmentShader:{log:V,prefix:m}})}s.deleteShader(U),s.deleteShader(R),L=new Ns(s,g),S=Cg(s,g)}let L;this.getUniforms=function(){return L===void 0&&z(this),L};let S;this.getAttributes=function(){return S===void 0&&z(this),S};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(g,vg)),b},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Mg++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=U,this.fragmentShader=R,this}var Hg=0,ic=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new sc(e),t.set(e,i)),i}},sc=class{constructor(e){this.id=Hg++,this.code=e,this.usedTimes=0}};function Vg(n,e,t,i,s,r,a){let o=new Da,l=new ic,c=new Set,h=[],f=s.logarithmicDepthBuffer,d=s.vertexTextures,u=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(S){return c.add(S),S===0?"uv":`uv${S}`}function p(S,b,C,Y,B){let V=Y.fog,F=B.geometry,W=S.isMeshStandardMaterial?Y.environment:null,se=(S.isMeshStandardMaterial?t:e).get(S.envMap||W),q=se&&se.mapping===co?se.image.height:null,re=x[S.type];S.precision!==null&&(u=s.getMaxPrecision(S.precision),u!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",u,"instead."));let fe=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,ue=fe!==void 0?fe.length:0,be=0;F.morphAttributes.position!==void 0&&(be=1),F.morphAttributes.normal!==void 0&&(be=2),F.morphAttributes.color!==void 0&&(be=3);let Ye,$,oe,Ee;if(re){let St=Zn[re];Ye=St.vertexShader,$=St.fragmentShader}else Ye=S.vertexShader,$=S.fragmentShader,l.update(S),oe=l.getVertexShaderID(S),Ee=l.getFragmentShaderID(S);let he=n.getRenderTarget(),We=n.state.buffers.depth.getReversed(),Ke=B.isInstancedMesh===!0,Ze=B.isBatchedMesh===!0,nt=!!S.map,Z=!!S.matcap,ie=!!se,I=!!S.aoMap,Be=!!S.lightMap,le=!!S.bumpMap,Le=!!S.normalMap,_e=!!S.displacementMap,je=!!S.emissiveMap,Q=!!S.metalnessMap,w=!!S.roughnessMap,_=S.anisotropy>0,X=S.clearcoat>0,J=S.dispersion>0,ne=S.iridescence>0,ee=S.sheen>0,Xe=S.transmission>0,Ce=_&&!!S.anisotropyMap,ke=X&&!!S.clearcoatMap,yt=X&&!!S.clearcoatNormalMap,pe=X&&!!S.clearcoatRoughnessMap,Ge=ne&&!!S.iridescenceMap,tt=ne&&!!S.iridescenceThicknessMap,at=ee&&!!S.sheenColorMap,qe=ee&&!!S.sheenRoughnessMap,vt=!!S.specularMap,ft=!!S.specularColorMap,At=!!S.specularIntensityMap,k=Xe&&!!S.transmissionMap,Pe=Xe&&!!S.thicknessMap,K=!!S.gradientMap,ae=!!S.alphaMap,Ue=S.alphaTest>0,De=!!S.alphaHash,ht=!!S.extensions,Ft=Ai;S.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(Ft=n.toneMapping);let nn={shaderID:re,shaderType:S.type,shaderName:S.name,vertexShader:Ye,fragmentShader:$,defines:S.defines,customVertexShaderID:oe,customFragmentShaderID:Ee,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:u,batching:Ze,batchingColor:Ze&&B._colorsTexture!==null,instancing:Ke,instancingColor:Ke&&B.instanceColor!==null,instancingMorph:Ke&&B.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:he===null?n.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:Ks,alphaToCoverage:!!S.alphaToCoverage,map:nt,matcap:Z,envMap:ie,envMapMode:ie&&se.mapping,envMapCubeUVHeight:q,aoMap:I,lightMap:Be,bumpMap:le,normalMap:Le,displacementMap:d&&_e,emissiveMap:je,normalMapObjectSpace:Le&&S.normalMapType===Yu,normalMapTangentSpace:Le&&S.normalMapType===Gd,metalnessMap:Q,roughnessMap:w,anisotropy:_,anisotropyMap:Ce,clearcoat:X,clearcoatMap:ke,clearcoatNormalMap:yt,clearcoatRoughnessMap:pe,dispersion:J,iridescence:ne,iridescenceMap:Ge,iridescenceThicknessMap:tt,sheen:ee,sheenColorMap:at,sheenRoughnessMap:qe,specularMap:vt,specularColorMap:ft,specularIntensityMap:At,transmission:Xe,transmissionMap:k,thicknessMap:Pe,gradientMap:K,opaque:S.transparent===!1&&S.blending===zs&&S.alphaToCoverage===!1,alphaMap:ae,alphaTest:Ue,alphaHash:De,combine:S.combine,mapUv:nt&&g(S.map.channel),aoMapUv:I&&g(S.aoMap.channel),lightMapUv:Be&&g(S.lightMap.channel),bumpMapUv:le&&g(S.bumpMap.channel),normalMapUv:Le&&g(S.normalMap.channel),displacementMapUv:_e&&g(S.displacementMap.channel),emissiveMapUv:je&&g(S.emissiveMap.channel),metalnessMapUv:Q&&g(S.metalnessMap.channel),roughnessMapUv:w&&g(S.roughnessMap.channel),anisotropyMapUv:Ce&&g(S.anisotropyMap.channel),clearcoatMapUv:ke&&g(S.clearcoatMap.channel),clearcoatNormalMapUv:yt&&g(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:pe&&g(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Ge&&g(S.iridescenceMap.channel),iridescenceThicknessMapUv:tt&&g(S.iridescenceThicknessMap.channel),sheenColorMapUv:at&&g(S.sheenColorMap.channel),sheenRoughnessMapUv:qe&&g(S.sheenRoughnessMap.channel),specularMapUv:vt&&g(S.specularMap.channel),specularColorMapUv:ft&&g(S.specularColorMap.channel),specularIntensityMapUv:At&&g(S.specularIntensityMap.channel),transmissionMapUv:k&&g(S.transmissionMap.channel),thicknessMapUv:Pe&&g(S.thicknessMap.channel),alphaMapUv:ae&&g(S.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Le||_),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!F.attributes.uv&&(nt||ae),fog:!!V,useFog:S.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:We,skinning:B.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:ue,morphTextureStride:be,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ft,decodeVideoTexture:nt&&S.map.isVideoTexture===!0&&Mt.getTransfer(S.map.colorSpace)===It,decodeVideoTextureEmissive:je&&S.emissiveMap.isVideoTexture===!0&&Mt.getTransfer(S.emissiveMap.colorSpace)===It,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Vt,flipSided:S.side===ln,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:ht&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ht&&S.extensions.multiDraw===!0||Ze)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return nn.vertexUv1s=c.has(1),nn.vertexUv2s=c.has(2),nn.vertexUv3s=c.has(3),c.clear(),nn}function m(S){let b=[];if(S.shaderID?b.push(S.shaderID):(b.push(S.customVertexShaderID),b.push(S.customFragmentShaderID)),S.defines!==void 0)for(let C in S.defines)b.push(C),b.push(S.defines[C]);return S.isRawShaderMaterial===!1&&(T(b,S),M(b,S),b.push(n.outputColorSpace)),b.push(S.customProgramCacheKey),b.join()}function T(S,b){S.push(b.precision),S.push(b.outputColorSpace),S.push(b.envMapMode),S.push(b.envMapCubeUVHeight),S.push(b.mapUv),S.push(b.alphaMapUv),S.push(b.lightMapUv),S.push(b.aoMapUv),S.push(b.bumpMapUv),S.push(b.normalMapUv),S.push(b.displacementMapUv),S.push(b.emissiveMapUv),S.push(b.metalnessMapUv),S.push(b.roughnessMapUv),S.push(b.anisotropyMapUv),S.push(b.clearcoatMapUv),S.push(b.clearcoatNormalMapUv),S.push(b.clearcoatRoughnessMapUv),S.push(b.iridescenceMapUv),S.push(b.iridescenceThicknessMapUv),S.push(b.sheenColorMapUv),S.push(b.sheenRoughnessMapUv),S.push(b.specularMapUv),S.push(b.specularColorMapUv),S.push(b.specularIntensityMapUv),S.push(b.transmissionMapUv),S.push(b.thicknessMapUv),S.push(b.combine),S.push(b.fogExp2),S.push(b.sizeAttenuation),S.push(b.morphTargetsCount),S.push(b.morphAttributeCount),S.push(b.numDirLights),S.push(b.numPointLights),S.push(b.numSpotLights),S.push(b.numSpotLightMaps),S.push(b.numHemiLights),S.push(b.numRectAreaLights),S.push(b.numDirLightShadows),S.push(b.numPointLightShadows),S.push(b.numSpotLightShadows),S.push(b.numSpotLightShadowsWithMaps),S.push(b.numLightProbes),S.push(b.shadowMapType),S.push(b.toneMapping),S.push(b.numClippingPlanes),S.push(b.numClipIntersection),S.push(b.depthPacking)}function M(S,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reverseDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),S.push(o.mask)}function y(S){let b=x[S.type],C;if(b){let Y=Zn[b];C=Vc.clone(Y.uniforms)}else C=S.uniforms;return C}function U(S,b){let C;for(let Y=0,B=h.length;Y<B;Y++){let V=h[Y];if(V.cacheKey===b){C=V,++C.usedTimes;break}}return C===void 0&&(C=new kg(n,b,S,r),h.push(C)),C}function R(S){if(--S.usedTimes===0){let b=h.indexOf(S);h[b]=h[h.length-1],h.pop(),S.destroy()}}function z(S){l.remove(S)}function L(){l.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:y,acquireProgram:U,releaseProgram:R,releaseShaderCache:z,programs:h,dispose:L}}function Gg(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Wg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function hd(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function dd(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(f,d,u,x,g,p){let m=n[e];return m===void 0?(m={id:f.id,object:f,geometry:d,material:u,groupOrder:x,renderOrder:f.renderOrder,z:g,group:p},n[e]=m):(m.id=f.id,m.object=f,m.geometry=d,m.material=u,m.groupOrder=x,m.renderOrder=f.renderOrder,m.z=g,m.group=p),e++,m}function o(f,d,u,x,g,p){let m=a(f,d,u,x,g,p);u.transmission>0?i.push(m):u.transparent===!0?s.push(m):t.push(m)}function l(f,d,u,x,g,p){let m=a(f,d,u,x,g,p);u.transmission>0?i.unshift(m):u.transparent===!0?s.unshift(m):t.unshift(m)}function c(f,d){t.length>1&&t.sort(f||Wg),i.length>1&&i.sort(d||hd),s.length>1&&s.sort(d||hd)}function h(){for(let f=e,d=n.length;f<d;f++){let u=n[f];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function Xg(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new dd,n.set(i,[a])):s>=r.length?(a=new dd,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Yg(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new lt};break;case"SpotLight":t={position:new P,direction:new P,color:new lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new lt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new lt,groundColor:new lt};break;case"RectAreaLight":t={color:new lt,position:new P,halfWidth:new P,halfHeight:new P};break}return n[e.id]=t,t}}}function qg(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Zg=0;function $g(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Jg(n){let e=new Yg,t=qg(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new P);let s=new P,r=new Et,a=new Et;function o(c){let h=0,f=0,d=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let u=0,x=0,g=0,p=0,m=0,T=0,M=0,y=0,U=0,R=0,z=0;c.sort($g);for(let S=0,b=c.length;S<b;S++){let C=c[S],Y=C.color,B=C.intensity,V=C.distance,F=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=Y.r*B,f+=Y.g*B,d+=Y.b*B;else if(C.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(C.sh.coefficients[W],B);z++}else if(C.isDirectionalLight){let W=e.get(C);if(W.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let se=C.shadow,q=t.get(C);q.shadowIntensity=se.intensity,q.shadowBias=se.bias,q.shadowNormalBias=se.normalBias,q.shadowRadius=se.radius,q.shadowMapSize=se.mapSize,i.directionalShadow[u]=q,i.directionalShadowMap[u]=F,i.directionalShadowMatrix[u]=C.shadow.matrix,T++}i.directional[u]=W,u++}else if(C.isSpotLight){let W=e.get(C);W.position.setFromMatrixPosition(C.matrixWorld),W.color.copy(Y).multiplyScalar(B),W.distance=V,W.coneCos=Math.cos(C.angle),W.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),W.decay=C.decay,i.spot[g]=W;let se=C.shadow;if(C.map&&(i.spotLightMap[U]=C.map,U++,se.updateMatrices(C),C.castShadow&&R++),i.spotLightMatrix[g]=se.matrix,C.castShadow){let q=t.get(C);q.shadowIntensity=se.intensity,q.shadowBias=se.bias,q.shadowNormalBias=se.normalBias,q.shadowRadius=se.radius,q.shadowMapSize=se.mapSize,i.spotShadow[g]=q,i.spotShadowMap[g]=F,y++}g++}else if(C.isRectAreaLight){let W=e.get(C);W.color.copy(Y).multiplyScalar(B),W.halfWidth.set(C.width*.5,0,0),W.halfHeight.set(0,C.height*.5,0),i.rectArea[p]=W,p++}else if(C.isPointLight){let W=e.get(C);if(W.color.copy(C.color).multiplyScalar(C.intensity),W.distance=C.distance,W.decay=C.decay,C.castShadow){let se=C.shadow,q=t.get(C);q.shadowIntensity=se.intensity,q.shadowBias=se.bias,q.shadowNormalBias=se.normalBias,q.shadowRadius=se.radius,q.shadowMapSize=se.mapSize,q.shadowCameraNear=se.camera.near,q.shadowCameraFar=se.camera.far,i.pointShadow[x]=q,i.pointShadowMap[x]=F,i.pointShadowMatrix[x]=C.shadow.matrix,M++}i.point[x]=W,x++}else if(C.isHemisphereLight){let W=e.get(C);W.skyColor.copy(C.color).multiplyScalar(B),W.groundColor.copy(C.groundColor).multiplyScalar(B),i.hemi[m]=W,m++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ze.LTC_FLOAT_1,i.rectAreaLTC2=ze.LTC_FLOAT_2):(i.rectAreaLTC1=ze.LTC_HALF_1,i.rectAreaLTC2=ze.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=d;let L=i.hash;(L.directionalLength!==u||L.pointLength!==x||L.spotLength!==g||L.rectAreaLength!==p||L.hemiLength!==m||L.numDirectionalShadows!==T||L.numPointShadows!==M||L.numSpotShadows!==y||L.numSpotMaps!==U||L.numLightProbes!==z)&&(i.directional.length=u,i.spot.length=g,i.rectArea.length=p,i.point.length=x,i.hemi.length=m,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=T,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=y+U-R,i.spotLightMap.length=U,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=z,L.directionalLength=u,L.pointLength=x,L.spotLength=g,L.rectAreaLength=p,L.hemiLength=m,L.numDirectionalShadows=T,L.numPointShadows=M,L.numSpotShadows=y,L.numSpotMaps=U,L.numLightProbes=z,i.version=Zg++)}function l(c,h){let f=0,d=0,u=0,x=0,g=0,p=h.matrixWorldInverse;for(let m=0,T=c.length;m<T;m++){let M=c[m];if(M.isDirectionalLight){let y=i.directional[f];y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(p),f++}else if(M.isSpotLight){let y=i.spot[u];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(p),y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(p),u++}else if(M.isRectAreaLight){let y=i.rectArea[x];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(p),a.identity(),r.copy(M.matrixWorld),r.premultiply(p),a.extractRotation(r),y.halfWidth.set(M.width*.5,0,0),y.halfHeight.set(0,M.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){let y=i.point[d];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(p),d++}else if(M.isHemisphereLight){let y=i.hemi[g];y.direction.setFromMatrixPosition(M.matrixWorld),y.direction.transformDirection(p),g++}}}return{setup:o,setupView:l,state:i}}function fd(n){let e=new Jg(n),t=[],i=[];function s(h){c.camera=h,t.length=0,i.length=0}function r(h){t.push(h)}function a(h){i.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Kg(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new fd(n),e.set(s,[o])):r>=a.length?(o=new fd(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var rc=class extends jn{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Wu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ac=class extends jn{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},jg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Qg=`uniform sampler2D shadow_pass;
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
}`;function ey(n,e,t){let i=new _r,s=new de,r=new de,a=new Tt,o=new rc({depthPacking:Xu}),l=new ac,c={},h=t.maxTextureSize,f={[Ci]:ln,[ln]:Ci,[Vt]:Vt},d=new qt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new de},radius:{value:4}},vertexShader:jg,fragmentShader:Qg}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let x=new wt;x.setAttribute("position",new Ct(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new it(x,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Id;let m=this.type;this.render=function(R,z,L){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||R.length===0)return;let S=n.getRenderTarget(),b=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),Y=n.state;Y.setBlending(Ti),Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);let B=m!==ai&&this.type===ai,V=m===ai&&this.type!==ai;for(let F=0,W=R.length;F<W;F++){let se=R[F],q=se.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",se,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let re=q.getFrameExtents();if(s.multiply(re),r.copy(q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/re.x),s.x=r.x*re.x,q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/re.y),s.y=r.y*re.y,q.mapSize.y=r.y)),q.map===null||B===!0||V===!0){let ue=this.type!==ai?{minFilter:un,magFilter:un}:{};q.map!==null&&q.map.dispose(),q.map=new Wn(s.x,s.y,ue),q.map.texture.name=se.name+".shadowMap",q.camera.updateProjectionMatrix()}n.setRenderTarget(q.map),n.clear();let fe=q.getViewportCount();for(let ue=0;ue<fe;ue++){let be=q.getViewport(ue);a.set(r.x*be.x,r.y*be.y,r.x*be.z,r.y*be.w),Y.viewport(a),q.updateMatrices(se,ue),i=q.getFrustum(),y(z,L,q.camera,se,this.type)}q.isPointLightShadow!==!0&&this.type===ai&&T(q,L),q.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(S,b,C)};function T(R,z){let L=e.update(g);d.defines.VSM_SAMPLES!==R.blurSamples&&(d.defines.VSM_SAMPLES=R.blurSamples,u.defines.VSM_SAMPLES=R.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new Wn(s.x,s.y)),d.uniforms.shadow_pass.value=R.map.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,n.setRenderTarget(R.mapPass),n.clear(),n.renderBufferDirect(z,null,L,d,g,null),u.uniforms.shadow_pass.value=R.mapPass.texture,u.uniforms.resolution.value=R.mapSize,u.uniforms.radius.value=R.radius,n.setRenderTarget(R.map),n.clear(),n.renderBufferDirect(z,null,L,u,g,null)}function M(R,z,L,S){let b=null,C=L.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(C!==void 0)b=C;else if(b=L.isPointLight===!0?l:o,n.localClippingEnabled&&z.clipShadows===!0&&Array.isArray(z.clippingPlanes)&&z.clippingPlanes.length!==0||z.displacementMap&&z.displacementScale!==0||z.alphaMap&&z.alphaTest>0||z.map&&z.alphaTest>0){let Y=b.uuid,B=z.uuid,V=c[Y];V===void 0&&(V={},c[Y]=V);let F=V[B];F===void 0&&(F=b.clone(),V[B]=F,z.addEventListener("dispose",U)),b=F}if(b.visible=z.visible,b.wireframe=z.wireframe,S===ai?b.side=z.shadowSide!==null?z.shadowSide:z.side:b.side=z.shadowSide!==null?z.shadowSide:f[z.side],b.alphaMap=z.alphaMap,b.alphaTest=z.alphaTest,b.map=z.map,b.clipShadows=z.clipShadows,b.clippingPlanes=z.clippingPlanes,b.clipIntersection=z.clipIntersection,b.displacementMap=z.displacementMap,b.displacementScale=z.displacementScale,b.displacementBias=z.displacementBias,b.wireframeLinewidth=z.wireframeLinewidth,b.linewidth=z.linewidth,L.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let Y=n.properties.get(b);Y.light=L}return b}function y(R,z,L,S,b){if(R.visible===!1)return;if(R.layers.test(z.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&b===ai)&&(!R.frustumCulled||i.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,R.matrixWorld);let B=e.update(R),V=R.material;if(Array.isArray(V)){let F=B.groups;for(let W=0,se=F.length;W<se;W++){let q=F[W],re=V[q.materialIndex];if(re&&re.visible){let fe=M(R,re,S,b);R.onBeforeShadow(n,R,z,L,B,fe,q),n.renderBufferDirect(L,null,B,fe,R,q),R.onAfterShadow(n,R,z,L,B,fe,q)}}}else if(V.visible){let F=M(R,V,S,b);R.onBeforeShadow(n,R,z,L,B,F,null),n.renderBufferDirect(L,null,B,F,R,null),R.onAfterShadow(n,R,z,L,B,F,null)}}let Y=R.children;for(let B=0,V=Y.length;B<V;B++)y(Y[B],z,L,S,b)}function U(R){R.target.removeEventListener("dispose",U);for(let L in c){let S=c[L],b=R.target.uuid;b in S&&(S[b].dispose(),delete S[b])}}}var ty={[hl]:dl,[fl]:ml,[ul]:xl,[Os]:pl,[dl]:hl,[ml]:fl,[xl]:ul,[pl]:Os};function ny(n,e){function t(){let k=!1,Pe=new Tt,K=null,ae=new Tt(0,0,0,0);return{setMask:function(Ue){K!==Ue&&!k&&(n.colorMask(Ue,Ue,Ue,Ue),K=Ue)},setLocked:function(Ue){k=Ue},setClear:function(Ue,De,ht,Ft,nn){nn===!0&&(Ue*=Ft,De*=Ft,ht*=Ft),Pe.set(Ue,De,ht,Ft),ae.equals(Pe)===!1&&(n.clearColor(Ue,De,ht,Ft),ae.copy(Pe))},reset:function(){k=!1,K=null,ae.set(-1,0,0,0)}}}function i(){let k=!1,Pe=!1,K=null,ae=null,Ue=null;return{setReversed:function(De){if(Pe!==De){let ht=e.get("EXT_clip_control");Pe?ht.clipControlEXT(ht.LOWER_LEFT_EXT,ht.ZERO_TO_ONE_EXT):ht.clipControlEXT(ht.LOWER_LEFT_EXT,ht.NEGATIVE_ONE_TO_ONE_EXT);let Ft=Ue;Ue=null,this.setClear(Ft)}Pe=De},getReversed:function(){return Pe},setTest:function(De){De?he(n.DEPTH_TEST):We(n.DEPTH_TEST)},setMask:function(De){K!==De&&!k&&(n.depthMask(De),K=De)},setFunc:function(De){if(Pe&&(De=ty[De]),ae!==De){switch(De){case hl:n.depthFunc(n.NEVER);break;case dl:n.depthFunc(n.ALWAYS);break;case fl:n.depthFunc(n.LESS);break;case Os:n.depthFunc(n.LEQUAL);break;case ul:n.depthFunc(n.EQUAL);break;case pl:n.depthFunc(n.GEQUAL);break;case ml:n.depthFunc(n.GREATER);break;case xl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ae=De}},setLocked:function(De){k=De},setClear:function(De){Ue!==De&&(Pe&&(De=1-De),n.clearDepth(De),Ue=De)},reset:function(){k=!1,K=null,ae=null,Ue=null,Pe=!1}}}function s(){let k=!1,Pe=null,K=null,ae=null,Ue=null,De=null,ht=null,Ft=null,nn=null;return{setTest:function(St){k||(St?he(n.STENCIL_TEST):We(n.STENCIL_TEST))},setMask:function(St){Pe!==St&&!k&&(n.stencilMask(St),Pe=St)},setFunc:function(St,ot,On){(K!==St||ae!==ot||Ue!==On)&&(n.stencilFunc(St,ot,On),K=St,ae=ot,Ue=On)},setOp:function(St,ot,On){(De!==St||ht!==ot||Ft!==On)&&(n.stencilOp(St,ot,On),De=St,ht=ot,Ft=On)},setLocked:function(St){k=St},setClear:function(St){nn!==St&&(n.clearStencil(St),nn=St)},reset:function(){k=!1,Pe=null,K=null,ae=null,Ue=null,De=null,ht=null,Ft=null,nn=null}}}let r=new t,a=new i,o=new s,l=new WeakMap,c=new WeakMap,h={},f={},d=new WeakMap,u=[],x=null,g=!1,p=null,m=null,T=null,M=null,y=null,U=null,R=null,z=new lt(0,0,0),L=0,S=!1,b=null,C=null,Y=null,B=null,V=null,F=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,se=0,q=n.getParameter(n.VERSION);q.indexOf("WebGL")!==-1?(se=parseFloat(/^WebGL (\d)/.exec(q)[1]),W=se>=1):q.indexOf("OpenGL ES")!==-1&&(se=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),W=se>=2);let re=null,fe={},ue=n.getParameter(n.SCISSOR_BOX),be=n.getParameter(n.VIEWPORT),Ye=new Tt().fromArray(ue),$=new Tt().fromArray(be);function oe(k,Pe,K,ae){let Ue=new Uint8Array(4),De=n.createTexture();n.bindTexture(k,De),n.texParameteri(k,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(k,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ht=0;ht<K;ht++)k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY?n.texImage3D(Pe,0,n.RGBA,1,1,ae,0,n.RGBA,n.UNSIGNED_BYTE,Ue):n.texImage2D(Pe+ht,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ue);return De}let Ee={};Ee[n.TEXTURE_2D]=oe(n.TEXTURE_2D,n.TEXTURE_2D,1),Ee[n.TEXTURE_CUBE_MAP]=oe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ee[n.TEXTURE_2D_ARRAY]=oe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ee[n.TEXTURE_3D]=oe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),he(n.DEPTH_TEST),a.setFunc(Os),le(!1),Le(mh),he(n.CULL_FACE),I(Ti);function he(k){h[k]!==!0&&(n.enable(k),h[k]=!0)}function We(k){h[k]!==!1&&(n.disable(k),h[k]=!1)}function Ke(k,Pe){return f[k]!==Pe?(n.bindFramebuffer(k,Pe),f[k]=Pe,k===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=Pe),k===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=Pe),!0):!1}function Ze(k,Pe){let K=u,ae=!1;if(k){K=d.get(Pe),K===void 0&&(K=[],d.set(Pe,K));let Ue=k.textures;if(K.length!==Ue.length||K[0]!==n.COLOR_ATTACHMENT0){for(let De=0,ht=Ue.length;De<ht;De++)K[De]=n.COLOR_ATTACHMENT0+De;K.length=Ue.length,ae=!0}}else K[0]!==n.BACK&&(K[0]=n.BACK,ae=!0);ae&&n.drawBuffers(K)}function nt(k){return x!==k?(n.useProgram(k),x=k,!0):!1}let Z={[qi]:n.FUNC_ADD,[yu]:n.FUNC_SUBTRACT,[_u]:n.FUNC_REVERSE_SUBTRACT};Z[vu]=n.MIN,Z[Mu]=n.MAX;let ie={[bu]:n.ZERO,[Su]:n.ONE,[Eu]:n.SRC_COLOR,[ll]:n.SRC_ALPHA,[Pu]:n.SRC_ALPHA_SATURATE,[Ru]:n.DST_COLOR,[Tu]:n.DST_ALPHA,[wu]:n.ONE_MINUS_SRC_COLOR,[cl]:n.ONE_MINUS_SRC_ALPHA,[Cu]:n.ONE_MINUS_DST_COLOR,[Au]:n.ONE_MINUS_DST_ALPHA,[Iu]:n.CONSTANT_COLOR,[zu]:n.ONE_MINUS_CONSTANT_COLOR,[Lu]:n.CONSTANT_ALPHA,[Du]:n.ONE_MINUS_CONSTANT_ALPHA};function I(k,Pe,K,ae,Ue,De,ht,Ft,nn,St){if(k===Ti){g===!0&&(We(n.BLEND),g=!1);return}if(g===!1&&(he(n.BLEND),g=!0),k!==gu){if(k!==p||St!==S){if((m!==qi||y!==qi)&&(n.blendEquation(n.FUNC_ADD),m=qi,y=qi),St)switch(k){case zs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case pn:n.blendFunc(n.ONE,n.ONE);break;case xh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case gh:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case zs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case pn:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case xh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case gh:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}T=null,M=null,U=null,R=null,z.set(0,0,0),L=0,p=k,S=St}return}Ue=Ue||Pe,De=De||K,ht=ht||ae,(Pe!==m||Ue!==y)&&(n.blendEquationSeparate(Z[Pe],Z[Ue]),m=Pe,y=Ue),(K!==T||ae!==M||De!==U||ht!==R)&&(n.blendFuncSeparate(ie[K],ie[ae],ie[De],ie[ht]),T=K,M=ae,U=De,R=ht),(Ft.equals(z)===!1||nn!==L)&&(n.blendColor(Ft.r,Ft.g,Ft.b,nn),z.copy(Ft),L=nn),p=k,S=!1}function Be(k,Pe){k.side===Vt?We(n.CULL_FACE):he(n.CULL_FACE);let K=k.side===ln;Pe&&(K=!K),le(K),k.blending===zs&&k.transparent===!1?I(Ti):I(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),r.setMask(k.colorWrite);let ae=k.stencilWrite;o.setTest(ae),ae&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),je(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?he(n.SAMPLE_ALPHA_TO_COVERAGE):We(n.SAMPLE_ALPHA_TO_COVERAGE)}function le(k){b!==k&&(k?n.frontFace(n.CW):n.frontFace(n.CCW),b=k)}function Le(k){k!==mu?(he(n.CULL_FACE),k!==C&&(k===mh?n.cullFace(n.BACK):k===xu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):We(n.CULL_FACE),C=k}function _e(k){k!==Y&&(W&&n.lineWidth(k),Y=k)}function je(k,Pe,K){k?(he(n.POLYGON_OFFSET_FILL),(B!==Pe||V!==K)&&(n.polygonOffset(Pe,K),B=Pe,V=K)):We(n.POLYGON_OFFSET_FILL)}function Q(k){k?he(n.SCISSOR_TEST):We(n.SCISSOR_TEST)}function w(k){k===void 0&&(k=n.TEXTURE0+F-1),re!==k&&(n.activeTexture(k),re=k)}function _(k,Pe,K){K===void 0&&(re===null?K=n.TEXTURE0+F-1:K=re);let ae=fe[K];ae===void 0&&(ae={type:void 0,texture:void 0},fe[K]=ae),(ae.type!==k||ae.texture!==Pe)&&(re!==K&&(n.activeTexture(K),re=K),n.bindTexture(k,Pe||Ee[k]),ae.type=k,ae.texture=Pe)}function X(){let k=fe[re];k!==void 0&&k.type!==void 0&&(n.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function J(){try{n.compressedTexImage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ne(){try{n.compressedTexImage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ee(){try{n.texSubImage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Xe(){try{n.texSubImage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ce(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ke(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function yt(){try{n.texStorage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function pe(){try{n.texStorage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ge(){try{n.texImage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function tt(){try{n.texImage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function at(k){Ye.equals(k)===!1&&(n.scissor(k.x,k.y,k.z,k.w),Ye.copy(k))}function qe(k){$.equals(k)===!1&&(n.viewport(k.x,k.y,k.z,k.w),$.copy(k))}function vt(k,Pe){let K=c.get(Pe);K===void 0&&(K=new WeakMap,c.set(Pe,K));let ae=K.get(k);ae===void 0&&(ae=n.getUniformBlockIndex(Pe,k.name),K.set(k,ae))}function ft(k,Pe){let ae=c.get(Pe).get(k);l.get(Pe)!==ae&&(n.uniformBlockBinding(Pe,ae,k.__bindingPointIndex),l.set(Pe,ae))}function At(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},re=null,fe={},f={},d=new WeakMap,u=[],x=null,g=!1,p=null,m=null,T=null,M=null,y=null,U=null,R=null,z=new lt(0,0,0),L=0,S=!1,b=null,C=null,Y=null,B=null,V=null,Ye.set(0,0,n.canvas.width,n.canvas.height),$.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:he,disable:We,bindFramebuffer:Ke,drawBuffers:Ze,useProgram:nt,setBlending:I,setMaterial:Be,setFlipSided:le,setCullFace:Le,setLineWidth:_e,setPolygonOffset:je,setScissorTest:Q,activeTexture:w,bindTexture:_,unbindTexture:X,compressedTexImage2D:J,compressedTexImage3D:ne,texImage2D:Ge,texImage3D:tt,updateUBOMapping:vt,uniformBlockBinding:ft,texStorage2D:yt,texStorage3D:pe,texSubImage2D:ee,texSubImage3D:Xe,compressedTexSubImage2D:Ce,compressedTexSubImage3D:ke,scissor:at,viewport:qe,reset:At}}function ud(n,e,t,i){let s=iy(i);switch(t){case Od:return n*e;case Bd:return n*e;case kd:return n*e*2;case zr:return n*e/s.components*s.byteLength;case Fc:return n*e/s.components*s.byteLength;case Hd:return n*e*2/s.components*s.byteLength;case Bc:return n*e*2/s.components*s.byteLength;case Fd:return n*e*3/s.components*s.byteLength;case Gn:return n*e*4/s.components*s.byteLength;case kc:return n*e*4/s.components*s.byteLength;case Ea:case wa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ta:case Aa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ml:case Sl:return Math.max(n,16)*Math.max(e,8)/4;case vl:case bl:return Math.max(n,8)*Math.max(e,8)/2;case El:case wl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Tl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Al:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Rl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Cl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Pl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Il:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case zl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Ll:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Dl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Ul:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Nl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Ol:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Fl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Bl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case kl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Ra:case Hl:case Vl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Vd:case Gl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Wl:case Xl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function iy(n){switch(n){case di:case Dd:return{byteLength:1,components:1};case yr:case Ud:case ss:return{byteLength:2,components:1};case Nc:case Oc:return{byteLength:2,components:4};case Ji:case Uc:case Jn:return{byteLength:4,components:1};case Nd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function sy(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new de,h=new WeakMap,f,d=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(w,_){return u?new OffscreenCanvas(w,_):Ia("canvas")}function g(w,_,X){let J=1,ne=Q(w);if((ne.width>X||ne.height>X)&&(J=X/Math.max(ne.width,ne.height)),J<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let ee=Math.floor(J*ne.width),Xe=Math.floor(J*ne.height);f===void 0&&(f=x(ee,Xe));let Ce=_?x(ee,Xe):f;return Ce.width=ee,Ce.height=Xe,Ce.getContext("2d").drawImage(w,0,0,ee,Xe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+ee+"x"+Xe+")."),Ce}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),w;return w}function p(w){return w.generateMipmaps}function m(w){n.generateMipmap(w)}function T(w){return w.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?n.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(w,_,X,J,ne=!1){if(w!==null){if(n[w]!==void 0)return n[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let ee=_;if(_===n.RED&&(X===n.FLOAT&&(ee=n.R32F),X===n.HALF_FLOAT&&(ee=n.R16F),X===n.UNSIGNED_BYTE&&(ee=n.R8)),_===n.RED_INTEGER&&(X===n.UNSIGNED_BYTE&&(ee=n.R8UI),X===n.UNSIGNED_SHORT&&(ee=n.R16UI),X===n.UNSIGNED_INT&&(ee=n.R32UI),X===n.BYTE&&(ee=n.R8I),X===n.SHORT&&(ee=n.R16I),X===n.INT&&(ee=n.R32I)),_===n.RG&&(X===n.FLOAT&&(ee=n.RG32F),X===n.HALF_FLOAT&&(ee=n.RG16F),X===n.UNSIGNED_BYTE&&(ee=n.RG8)),_===n.RG_INTEGER&&(X===n.UNSIGNED_BYTE&&(ee=n.RG8UI),X===n.UNSIGNED_SHORT&&(ee=n.RG16UI),X===n.UNSIGNED_INT&&(ee=n.RG32UI),X===n.BYTE&&(ee=n.RG8I),X===n.SHORT&&(ee=n.RG16I),X===n.INT&&(ee=n.RG32I)),_===n.RGB_INTEGER&&(X===n.UNSIGNED_BYTE&&(ee=n.RGB8UI),X===n.UNSIGNED_SHORT&&(ee=n.RGB16UI),X===n.UNSIGNED_INT&&(ee=n.RGB32UI),X===n.BYTE&&(ee=n.RGB8I),X===n.SHORT&&(ee=n.RGB16I),X===n.INT&&(ee=n.RGB32I)),_===n.RGBA_INTEGER&&(X===n.UNSIGNED_BYTE&&(ee=n.RGBA8UI),X===n.UNSIGNED_SHORT&&(ee=n.RGBA16UI),X===n.UNSIGNED_INT&&(ee=n.RGBA32UI),X===n.BYTE&&(ee=n.RGBA8I),X===n.SHORT&&(ee=n.RGBA16I),X===n.INT&&(ee=n.RGBA32I)),_===n.RGB&&X===n.UNSIGNED_INT_5_9_9_9_REV&&(ee=n.RGB9_E5),_===n.RGBA){let Xe=ne?ho:Mt.getTransfer(J);X===n.FLOAT&&(ee=n.RGBA32F),X===n.HALF_FLOAT&&(ee=n.RGBA16F),X===n.UNSIGNED_BYTE&&(ee=Xe===It?n.SRGB8_ALPHA8:n.RGBA8),X===n.UNSIGNED_SHORT_4_4_4_4&&(ee=n.RGBA4),X===n.UNSIGNED_SHORT_5_5_5_1&&(ee=n.RGB5_A1)}return(ee===n.R16F||ee===n.R32F||ee===n.RG16F||ee===n.RG32F||ee===n.RGBA16F||ee===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function y(w,_){let X;return w?_===null||_===Ji||_===ks?X=n.DEPTH24_STENCIL8:_===Jn?X=n.DEPTH32F_STENCIL8:_===yr&&(X=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Ji||_===ks?X=n.DEPTH_COMPONENT24:_===Jn?X=n.DEPTH_COMPONENT32F:_===yr&&(X=n.DEPTH_COMPONENT16),X}function U(w,_){return p(w)===!0||w.isFramebufferTexture&&w.minFilter!==un&&w.minFilter!==$n?Math.log2(Math.max(_.width,_.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?_.mipmaps.length:1}function R(w){let _=w.target;_.removeEventListener("dispose",R),L(_),_.isVideoTexture&&h.delete(_)}function z(w){let _=w.target;_.removeEventListener("dispose",z),b(_)}function L(w){let _=i.get(w);if(_.__webglInit===void 0)return;let X=w.source,J=d.get(X);if(J){let ne=J[_.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&S(w),Object.keys(J).length===0&&d.delete(X)}i.remove(w)}function S(w){let _=i.get(w);n.deleteTexture(_.__webglTexture);let X=w.source,J=d.get(X);delete J[_.__cacheKey],a.memory.textures--}function b(w){let _=i.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),i.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(_.__webglFramebuffer[J]))for(let ne=0;ne<_.__webglFramebuffer[J].length;ne++)n.deleteFramebuffer(_.__webglFramebuffer[J][ne]);else n.deleteFramebuffer(_.__webglFramebuffer[J]);_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer[J])}else{if(Array.isArray(_.__webglFramebuffer))for(let J=0;J<_.__webglFramebuffer.length;J++)n.deleteFramebuffer(_.__webglFramebuffer[J]);else n.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&n.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let J=0;J<_.__webglColorRenderbuffer.length;J++)_.__webglColorRenderbuffer[J]&&n.deleteRenderbuffer(_.__webglColorRenderbuffer[J]);_.__webglDepthRenderbuffer&&n.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let X=w.textures;for(let J=0,ne=X.length;J<ne;J++){let ee=i.get(X[J]);ee.__webglTexture&&(n.deleteTexture(ee.__webglTexture),a.memory.textures--),i.remove(X[J])}i.remove(w)}let C=0;function Y(){C=0}function B(){let w=C;return w>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),C+=1,w}function V(w){let _=[];return _.push(w.wrapS),_.push(w.wrapT),_.push(w.wrapR||0),_.push(w.magFilter),_.push(w.minFilter),_.push(w.anisotropy),_.push(w.internalFormat),_.push(w.format),_.push(w.type),_.push(w.generateMipmaps),_.push(w.premultiplyAlpha),_.push(w.flipY),_.push(w.unpackAlignment),_.push(w.colorSpace),_.join()}function F(w,_){let X=i.get(w);if(w.isVideoTexture&&_e(w),w.isRenderTargetTexture===!1&&w.version>0&&X.__version!==w.version){let J=w.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(X,w,_);return}}t.bindTexture(n.TEXTURE_2D,X.__webglTexture,n.TEXTURE0+_)}function W(w,_){let X=i.get(w);if(w.version>0&&X.__version!==w.version){$(X,w,_);return}t.bindTexture(n.TEXTURE_2D_ARRAY,X.__webglTexture,n.TEXTURE0+_)}function se(w,_){let X=i.get(w);if(w.version>0&&X.__version!==w.version){$(X,w,_);return}t.bindTexture(n.TEXTURE_3D,X.__webglTexture,n.TEXTURE0+_)}function q(w,_){let X=i.get(w);if(w.version>0&&X.__version!==w.version){oe(X,w,_);return}t.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+_)}let re={[Cn]:n.REPEAT,[li]:n.CLAMP_TO_EDGE,[_l]:n.MIRRORED_REPEAT},fe={[un]:n.NEAREST,[Gu]:n.NEAREST_MIPMAP_NEAREST,[Vr]:n.NEAREST_MIPMAP_LINEAR,[$n]:n.LINEAR,[To]:n.LINEAR_MIPMAP_NEAREST,[$i]:n.LINEAR_MIPMAP_LINEAR},ue={[qu]:n.NEVER,[Qu]:n.ALWAYS,[Zu]:n.LESS,[Wd]:n.LEQUAL,[$u]:n.EQUAL,[ju]:n.GEQUAL,[Ju]:n.GREATER,[Ku]:n.NOTEQUAL};function be(w,_){if(_.type===Jn&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===$n||_.magFilter===To||_.magFilter===Vr||_.magFilter===$i||_.minFilter===$n||_.minFilter===To||_.minFilter===Vr||_.minFilter===$i)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(w,n.TEXTURE_WRAP_S,re[_.wrapS]),n.texParameteri(w,n.TEXTURE_WRAP_T,re[_.wrapT]),(w===n.TEXTURE_3D||w===n.TEXTURE_2D_ARRAY)&&n.texParameteri(w,n.TEXTURE_WRAP_R,re[_.wrapR]),n.texParameteri(w,n.TEXTURE_MAG_FILTER,fe[_.magFilter]),n.texParameteri(w,n.TEXTURE_MIN_FILTER,fe[_.minFilter]),_.compareFunction&&(n.texParameteri(w,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(w,n.TEXTURE_COMPARE_FUNC,ue[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===un||_.minFilter!==Vr&&_.minFilter!==$i||_.type===Jn&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||i.get(_).__currentAnisotropy){let X=e.get("EXT_texture_filter_anisotropic");n.texParameterf(w,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy}}}function Ye(w,_){let X=!1;w.__webglInit===void 0&&(w.__webglInit=!0,_.addEventListener("dispose",R));let J=_.source,ne=d.get(J);ne===void 0&&(ne={},d.set(J,ne));let ee=V(_);if(ee!==w.__cacheKey){ne[ee]===void 0&&(ne[ee]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,X=!0),ne[ee].usedTimes++;let Xe=ne[w.__cacheKey];Xe!==void 0&&(ne[w.__cacheKey].usedTimes--,Xe.usedTimes===0&&S(_)),w.__cacheKey=ee,w.__webglTexture=ne[ee].texture}return X}function $(w,_,X){let J=n.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(J=n.TEXTURE_2D_ARRAY),_.isData3DTexture&&(J=n.TEXTURE_3D);let ne=Ye(w,_),ee=_.source;t.bindTexture(J,w.__webglTexture,n.TEXTURE0+X);let Xe=i.get(ee);if(ee.version!==Xe.__version||ne===!0){t.activeTexture(n.TEXTURE0+X);let Ce=Mt.getPrimaries(Mt.workingColorSpace),ke=_.colorSpace===Dn?null:Mt.getPrimaries(_.colorSpace),yt=_.colorSpace===Dn||Ce===ke?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);let pe=g(_.image,!1,s.maxTextureSize);pe=je(_,pe);let Ge=r.convert(_.format,_.colorSpace),tt=r.convert(_.type),at=M(_.internalFormat,Ge,tt,_.colorSpace,_.isVideoTexture);be(J,_);let qe,vt=_.mipmaps,ft=_.isVideoTexture!==!0,At=Xe.__version===void 0||ne===!0,k=ee.dataReady,Pe=U(_,pe);if(_.isDepthTexture)at=y(_.format===Hs,_.type),At&&(ft?t.texStorage2D(n.TEXTURE_2D,1,at,pe.width,pe.height):t.texImage2D(n.TEXTURE_2D,0,at,pe.width,pe.height,0,Ge,tt,null));else if(_.isDataTexture)if(vt.length>0){ft&&At&&t.texStorage2D(n.TEXTURE_2D,Pe,at,vt[0].width,vt[0].height);for(let K=0,ae=vt.length;K<ae;K++)qe=vt[K],ft?k&&t.texSubImage2D(n.TEXTURE_2D,K,0,0,qe.width,qe.height,Ge,tt,qe.data):t.texImage2D(n.TEXTURE_2D,K,at,qe.width,qe.height,0,Ge,tt,qe.data);_.generateMipmaps=!1}else ft?(At&&t.texStorage2D(n.TEXTURE_2D,Pe,at,pe.width,pe.height),k&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,pe.width,pe.height,Ge,tt,pe.data)):t.texImage2D(n.TEXTURE_2D,0,at,pe.width,pe.height,0,Ge,tt,pe.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){ft&&At&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Pe,at,vt[0].width,vt[0].height,pe.depth);for(let K=0,ae=vt.length;K<ae;K++)if(qe=vt[K],_.format!==Gn)if(Ge!==null)if(ft){if(k)if(_.layerUpdates.size>0){let Ue=ud(qe.width,qe.height,_.format,_.type);for(let De of _.layerUpdates){let ht=qe.data.subarray(De*Ue/qe.data.BYTES_PER_ELEMENT,(De+1)*Ue/qe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,De,qe.width,qe.height,1,Ge,ht)}_.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,0,qe.width,qe.height,pe.depth,Ge,qe.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,K,at,qe.width,qe.height,pe.depth,0,qe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ft?k&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,0,qe.width,qe.height,pe.depth,Ge,tt,qe.data):t.texImage3D(n.TEXTURE_2D_ARRAY,K,at,qe.width,qe.height,pe.depth,0,Ge,tt,qe.data)}else{ft&&At&&t.texStorage2D(n.TEXTURE_2D,Pe,at,vt[0].width,vt[0].height);for(let K=0,ae=vt.length;K<ae;K++)qe=vt[K],_.format!==Gn?Ge!==null?ft?k&&t.compressedTexSubImage2D(n.TEXTURE_2D,K,0,0,qe.width,qe.height,Ge,qe.data):t.compressedTexImage2D(n.TEXTURE_2D,K,at,qe.width,qe.height,0,qe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ft?k&&t.texSubImage2D(n.TEXTURE_2D,K,0,0,qe.width,qe.height,Ge,tt,qe.data):t.texImage2D(n.TEXTURE_2D,K,at,qe.width,qe.height,0,Ge,tt,qe.data)}else if(_.isDataArrayTexture)if(ft){if(At&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Pe,at,pe.width,pe.height,pe.depth),k)if(_.layerUpdates.size>0){let K=ud(pe.width,pe.height,_.format,_.type);for(let ae of _.layerUpdates){let Ue=pe.data.subarray(ae*K/pe.data.BYTES_PER_ELEMENT,(ae+1)*K/pe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ae,pe.width,pe.height,1,Ge,tt,Ue)}_.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,pe.width,pe.height,pe.depth,Ge,tt,pe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,at,pe.width,pe.height,pe.depth,0,Ge,tt,pe.data);else if(_.isData3DTexture)ft?(At&&t.texStorage3D(n.TEXTURE_3D,Pe,at,pe.width,pe.height,pe.depth),k&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,pe.width,pe.height,pe.depth,Ge,tt,pe.data)):t.texImage3D(n.TEXTURE_3D,0,at,pe.width,pe.height,pe.depth,0,Ge,tt,pe.data);else if(_.isFramebufferTexture){if(At)if(ft)t.texStorage2D(n.TEXTURE_2D,Pe,at,pe.width,pe.height);else{let K=pe.width,ae=pe.height;for(let Ue=0;Ue<Pe;Ue++)t.texImage2D(n.TEXTURE_2D,Ue,at,K,ae,0,Ge,tt,null),K>>=1,ae>>=1}}else if(vt.length>0){if(ft&&At){let K=Q(vt[0]);t.texStorage2D(n.TEXTURE_2D,Pe,at,K.width,K.height)}for(let K=0,ae=vt.length;K<ae;K++)qe=vt[K],ft?k&&t.texSubImage2D(n.TEXTURE_2D,K,0,0,Ge,tt,qe):t.texImage2D(n.TEXTURE_2D,K,at,Ge,tt,qe);_.generateMipmaps=!1}else if(ft){if(At){let K=Q(pe);t.texStorage2D(n.TEXTURE_2D,Pe,at,K.width,K.height)}k&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ge,tt,pe)}else t.texImage2D(n.TEXTURE_2D,0,at,Ge,tt,pe);p(_)&&m(J),Xe.__version=ee.version,_.onUpdate&&_.onUpdate(_)}w.__version=_.version}function oe(w,_,X){if(_.image.length!==6)return;let J=Ye(w,_),ne=_.source;t.bindTexture(n.TEXTURE_CUBE_MAP,w.__webglTexture,n.TEXTURE0+X);let ee=i.get(ne);if(ne.version!==ee.__version||J===!0){t.activeTexture(n.TEXTURE0+X);let Xe=Mt.getPrimaries(Mt.workingColorSpace),Ce=_.colorSpace===Dn?null:Mt.getPrimaries(_.colorSpace),ke=_.colorSpace===Dn||Xe===Ce?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke);let yt=_.isCompressedTexture||_.image[0].isCompressedTexture,pe=_.image[0]&&_.image[0].isDataTexture,Ge=[];for(let ae=0;ae<6;ae++)!yt&&!pe?Ge[ae]=g(_.image[ae],!0,s.maxCubemapSize):Ge[ae]=pe?_.image[ae].image:_.image[ae],Ge[ae]=je(_,Ge[ae]);let tt=Ge[0],at=r.convert(_.format,_.colorSpace),qe=r.convert(_.type),vt=M(_.internalFormat,at,qe,_.colorSpace),ft=_.isVideoTexture!==!0,At=ee.__version===void 0||J===!0,k=ne.dataReady,Pe=U(_,tt);be(n.TEXTURE_CUBE_MAP,_);let K;if(yt){ft&&At&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Pe,vt,tt.width,tt.height);for(let ae=0;ae<6;ae++){K=Ge[ae].mipmaps;for(let Ue=0;Ue<K.length;Ue++){let De=K[Ue];_.format!==Gn?at!==null?ft?k&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ue,0,0,De.width,De.height,at,De.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ue,vt,De.width,De.height,0,De.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ft?k&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ue,0,0,De.width,De.height,at,qe,De.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ue,vt,De.width,De.height,0,at,qe,De.data)}}}else{if(K=_.mipmaps,ft&&At){K.length>0&&Pe++;let ae=Q(Ge[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Pe,vt,ae.width,ae.height)}for(let ae=0;ae<6;ae++)if(pe){ft?k&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,Ge[ae].width,Ge[ae].height,at,qe,Ge[ae].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,vt,Ge[ae].width,Ge[ae].height,0,at,qe,Ge[ae].data);for(let Ue=0;Ue<K.length;Ue++){let ht=K[Ue].image[ae].image;ft?k&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ue+1,0,0,ht.width,ht.height,at,qe,ht.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ue+1,vt,ht.width,ht.height,0,at,qe,ht.data)}}else{ft?k&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,at,qe,Ge[ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,vt,at,qe,Ge[ae]);for(let Ue=0;Ue<K.length;Ue++){let De=K[Ue];ft?k&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ue+1,0,0,at,qe,De.image[ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ue+1,vt,at,qe,De.image[ae])}}}p(_)&&m(n.TEXTURE_CUBE_MAP),ee.__version=ne.version,_.onUpdate&&_.onUpdate(_)}w.__version=_.version}function Ee(w,_,X,J,ne,ee){let Xe=r.convert(X.format,X.colorSpace),Ce=r.convert(X.type),ke=M(X.internalFormat,Xe,Ce,X.colorSpace),yt=i.get(_),pe=i.get(X);if(pe.__renderTarget=_,!yt.__hasExternalTextures){let Ge=Math.max(1,_.width>>ee),tt=Math.max(1,_.height>>ee);ne===n.TEXTURE_3D||ne===n.TEXTURE_2D_ARRAY?t.texImage3D(ne,ee,ke,Ge,tt,_.depth,0,Xe,Ce,null):t.texImage2D(ne,ee,ke,Ge,tt,0,Xe,Ce,null)}t.bindFramebuffer(n.FRAMEBUFFER,w),Le(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,J,ne,pe.__webglTexture,0,le(_)):(ne===n.TEXTURE_2D||ne>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,J,ne,pe.__webglTexture,ee),t.bindFramebuffer(n.FRAMEBUFFER,null)}function he(w,_,X){if(n.bindRenderbuffer(n.RENDERBUFFER,w),_.depthBuffer){let J=_.depthTexture,ne=J&&J.isDepthTexture?J.type:null,ee=y(_.stencilBuffer,ne),Xe=_.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ce=le(_);Le(_)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ce,ee,_.width,_.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ce,ee,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,ee,_.width,_.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Xe,n.RENDERBUFFER,w)}else{let J=_.textures;for(let ne=0;ne<J.length;ne++){let ee=J[ne],Xe=r.convert(ee.format,ee.colorSpace),Ce=r.convert(ee.type),ke=M(ee.internalFormat,Xe,Ce,ee.colorSpace),yt=le(_);X&&Le(_)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,yt,ke,_.width,_.height):Le(_)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,yt,ke,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,ke,_.width,_.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function We(w,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,w),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=i.get(_.depthTexture);J.__renderTarget=_,(!J.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),F(_.depthTexture,0);let ne=J.__webglTexture,ee=le(_);if(_.depthTexture.format===Ls)Le(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ne,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ne,0);else if(_.depthTexture.format===Hs)Le(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ne,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ne,0);else throw new Error("Unknown depthTexture format")}function Ke(w){let _=i.get(w),X=w.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==w.depthTexture){let J=w.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),J){let ne=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,J.removeEventListener("dispose",ne)};J.addEventListener("dispose",ne),_.__depthDisposeCallback=ne}_.__boundDepthTexture=J}if(w.depthTexture&&!_.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");We(_.__webglFramebuffer,w)}else if(X){_.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[J]),_.__webglDepthbuffer[J]===void 0)_.__webglDepthbuffer[J]=n.createRenderbuffer(),he(_.__webglDepthbuffer[J],w,!1);else{let ne=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ee=_.__webglDepthbuffer[J];n.bindRenderbuffer(n.RENDERBUFFER,ee),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,ee)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=n.createRenderbuffer(),he(_.__webglDepthbuffer,w,!1);else{let J=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ne=_.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ne),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,ne)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ze(w,_,X){let J=i.get(w);_!==void 0&&Ee(J.__webglFramebuffer,w,w.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),X!==void 0&&Ke(w)}function nt(w){let _=w.texture,X=i.get(w),J=i.get(_);w.addEventListener("dispose",z);let ne=w.textures,ee=w.isWebGLCubeRenderTarget===!0,Xe=ne.length>1;if(Xe||(J.__webglTexture===void 0&&(J.__webglTexture=n.createTexture()),J.__version=_.version,a.memory.textures++),ee){X.__webglFramebuffer=[];for(let Ce=0;Ce<6;Ce++)if(_.mipmaps&&_.mipmaps.length>0){X.__webglFramebuffer[Ce]=[];for(let ke=0;ke<_.mipmaps.length;ke++)X.__webglFramebuffer[Ce][ke]=n.createFramebuffer()}else X.__webglFramebuffer[Ce]=n.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){X.__webglFramebuffer=[];for(let Ce=0;Ce<_.mipmaps.length;Ce++)X.__webglFramebuffer[Ce]=n.createFramebuffer()}else X.__webglFramebuffer=n.createFramebuffer();if(Xe)for(let Ce=0,ke=ne.length;Ce<ke;Ce++){let yt=i.get(ne[Ce]);yt.__webglTexture===void 0&&(yt.__webglTexture=n.createTexture(),a.memory.textures++)}if(w.samples>0&&Le(w)===!1){X.__webglMultisampledFramebuffer=n.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let Ce=0;Ce<ne.length;Ce++){let ke=ne[Ce];X.__webglColorRenderbuffer[Ce]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,X.__webglColorRenderbuffer[Ce]);let yt=r.convert(ke.format,ke.colorSpace),pe=r.convert(ke.type),Ge=M(ke.internalFormat,yt,pe,ke.colorSpace,w.isXRRenderTarget===!0),tt=le(w);n.renderbufferStorageMultisample(n.RENDERBUFFER,tt,Ge,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.RENDERBUFFER,X.__webglColorRenderbuffer[Ce])}n.bindRenderbuffer(n.RENDERBUFFER,null),w.depthBuffer&&(X.__webglDepthRenderbuffer=n.createRenderbuffer(),he(X.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ee){t.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture),be(n.TEXTURE_CUBE_MAP,_);for(let Ce=0;Ce<6;Ce++)if(_.mipmaps&&_.mipmaps.length>0)for(let ke=0;ke<_.mipmaps.length;ke++)Ee(X.__webglFramebuffer[Ce][ke],w,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,ke);else Ee(X.__webglFramebuffer[Ce],w,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0);p(_)&&m(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Xe){for(let Ce=0,ke=ne.length;Ce<ke;Ce++){let yt=ne[Ce],pe=i.get(yt);t.bindTexture(n.TEXTURE_2D,pe.__webglTexture),be(n.TEXTURE_2D,yt),Ee(X.__webglFramebuffer,w,yt,n.COLOR_ATTACHMENT0+Ce,n.TEXTURE_2D,0),p(yt)&&m(n.TEXTURE_2D)}t.unbindTexture()}else{let Ce=n.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(Ce=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Ce,J.__webglTexture),be(Ce,_),_.mipmaps&&_.mipmaps.length>0)for(let ke=0;ke<_.mipmaps.length;ke++)Ee(X.__webglFramebuffer[ke],w,_,n.COLOR_ATTACHMENT0,Ce,ke);else Ee(X.__webglFramebuffer,w,_,n.COLOR_ATTACHMENT0,Ce,0);p(_)&&m(Ce),t.unbindTexture()}w.depthBuffer&&Ke(w)}function Z(w){let _=w.textures;for(let X=0,J=_.length;X<J;X++){let ne=_[X];if(p(ne)){let ee=T(w),Xe=i.get(ne).__webglTexture;t.bindTexture(ee,Xe),m(ee),t.unbindTexture()}}}let ie=[],I=[];function Be(w){if(w.samples>0){if(Le(w)===!1){let _=w.textures,X=w.width,J=w.height,ne=n.COLOR_BUFFER_BIT,ee=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Xe=i.get(w),Ce=_.length>1;if(Ce)for(let ke=0;ke<_.length;ke++)t.bindFramebuffer(n.FRAMEBUFFER,Xe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ke,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Xe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ke,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Xe.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Xe.__webglFramebuffer);for(let ke=0;ke<_.length;ke++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(ne|=n.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(ne|=n.STENCIL_BUFFER_BIT)),Ce){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Xe.__webglColorRenderbuffer[ke]);let yt=i.get(_[ke]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,yt,0)}n.blitFramebuffer(0,0,X,J,0,0,X,J,ne,n.NEAREST),l===!0&&(ie.length=0,I.length=0,ie.push(n.COLOR_ATTACHMENT0+ke),w.depthBuffer&&w.resolveDepthBuffer===!1&&(ie.push(ee),I.push(ee),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,I)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ie))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Ce)for(let ke=0;ke<_.length;ke++){t.bindFramebuffer(n.FRAMEBUFFER,Xe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ke,n.RENDERBUFFER,Xe.__webglColorRenderbuffer[ke]);let yt=i.get(_[ke]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Xe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ke,n.TEXTURE_2D,yt,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Xe.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){let _=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[_])}}}function le(w){return Math.min(s.maxSamples,w.samples)}function Le(w){let _=i.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function _e(w){let _=a.render.frame;h.get(w)!==_&&(h.set(w,_),w.update())}function je(w,_){let X=w.colorSpace,J=w.format,ne=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||X!==Ks&&X!==Dn&&(Mt.getTransfer(X)===It?(J!==Gn||ne!==di)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),_}function Q(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=Y,this.setTexture2D=F,this.setTexture2DArray=W,this.setTexture3D=se,this.setTextureCube=q,this.rebindTextures=Ze,this.setupRenderTarget=nt,this.updateRenderTargetMipmap=Z,this.updateMultisampleRenderTarget=Be,this.setupDepthRenderbuffer=Ke,this.setupFrameBufferTexture=Ee,this.useMultisampledRTT=Le}function ry(n,e){function t(i,s=Dn){let r,a=Mt.getTransfer(s);if(i===di)return n.UNSIGNED_BYTE;if(i===Nc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Oc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Nd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Dd)return n.BYTE;if(i===Ud)return n.SHORT;if(i===yr)return n.UNSIGNED_SHORT;if(i===Uc)return n.INT;if(i===Ji)return n.UNSIGNED_INT;if(i===Jn)return n.FLOAT;if(i===ss)return n.HALF_FLOAT;if(i===Od)return n.ALPHA;if(i===Fd)return n.RGB;if(i===Gn)return n.RGBA;if(i===Bd)return n.LUMINANCE;if(i===kd)return n.LUMINANCE_ALPHA;if(i===Ls)return n.DEPTH_COMPONENT;if(i===Hs)return n.DEPTH_STENCIL;if(i===zr)return n.RED;if(i===Fc)return n.RED_INTEGER;if(i===Hd)return n.RG;if(i===Bc)return n.RG_INTEGER;if(i===kc)return n.RGBA_INTEGER;if(i===Ea||i===wa||i===Ta||i===Aa)if(a===It)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ea)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ea)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===wa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ta)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Aa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===vl||i===Ml||i===bl||i===Sl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===vl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ml)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===bl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Sl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===El||i===wl||i===Tl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===El||i===wl)return a===It?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Tl)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Al||i===Rl||i===Cl||i===Pl||i===Il||i===zl||i===Ll||i===Dl||i===Ul||i===Nl||i===Ol||i===Fl||i===Bl||i===kl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Al)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Rl)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Cl)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Pl)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Il)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===zl)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ll)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Dl)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ul)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Nl)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ol)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Fl)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Bl)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===kl)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ra||i===Hl||i===Vl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Ra)return a===It?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Hl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Vl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Vd||i===Gl||i===Wl||i===Xl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ra)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Gl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Wl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Xl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ks?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var oc=class extends Jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},gt=class extends Xt{constructor(){super(),this.isGroup=!0,this.type="Group"}},ay={type:"move"},mr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let g of e.hand.values()){let p=t.getJointPose(g,i),m=this._getHandJoint(c,g);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,x=.005;c.inputState.pinching&&d>u+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=u-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ay)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new gt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},oy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ly=`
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

}`,lc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let s=new bn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new qt({vertexShader:oy,fragmentShader:ly,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new it(new In(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},cc=class extends fi{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,d=null,u=null,x=null,g=new lc,p=t.getContextAttributes(),m=null,T=null,M=[],y=[],U=new de,R=null,z=new Jt;z.viewport=new Tt;let L=new Jt;L.viewport=new Tt;let S=[z,L],b=new oc,C=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let oe=M[$];return oe===void 0&&(oe=new mr,M[$]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function($){let oe=M[$];return oe===void 0&&(oe=new mr,M[$]=oe),oe.getGripSpace()},this.getHand=function($){let oe=M[$];return oe===void 0&&(oe=new mr,M[$]=oe),oe.getHandSpace()};function B($){let oe=y.indexOf($.inputSource);if(oe===-1)return;let Ee=M[oe];Ee!==void 0&&(Ee.update($.inputSource,$.frame,c||a),Ee.dispatchEvent({type:$.type,data:$.inputSource}))}function V(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",F);for(let $=0;$<M.length;$++){let oe=y[$];oe!==null&&(y[$]=null,M[$].disconnect(oe))}C=null,Y=null,g.reset(),e.setRenderTarget(m),u=null,d=null,f=null,s=null,T=null,Ye.stop(),i.isPresenting=!1,e.setPixelRatio(R),e.setSize(U.width,U.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(m=e.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",V),s.addEventListener("inputsourceschange",F),p.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(U),s.renderState.layers===void 0){let oe={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,t,oe),s.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),T=new Wn(u.framebufferWidth,u.framebufferHeight,{format:Gn,type:di,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}else{let oe=null,Ee=null,he=null;p.depth&&(he=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=p.stencil?Hs:Ls,Ee=p.stencil?ks:Ji);let We={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:r};f=new XRWebGLBinding(s,t),d=f.createProjectionLayer(We),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),T=new Wn(d.textureWidth,d.textureHeight,{format:Gn,type:di,depthTexture:new Ha(d.textureWidth,d.textureHeight,Ee,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ye.setContext(s),Ye.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function F($){for(let oe=0;oe<$.removed.length;oe++){let Ee=$.removed[oe],he=y.indexOf(Ee);he>=0&&(y[he]=null,M[he].disconnect(Ee))}for(let oe=0;oe<$.added.length;oe++){let Ee=$.added[oe],he=y.indexOf(Ee);if(he===-1){for(let Ke=0;Ke<M.length;Ke++)if(Ke>=y.length){y.push(Ee),he=Ke;break}else if(y[Ke]===null){y[Ke]=Ee,he=Ke;break}if(he===-1)break}let We=M[he];We&&We.connect(Ee)}}let W=new P,se=new P;function q($,oe,Ee){W.setFromMatrixPosition(oe.matrixWorld),se.setFromMatrixPosition(Ee.matrixWorld);let he=W.distanceTo(se),We=oe.projectionMatrix.elements,Ke=Ee.projectionMatrix.elements,Ze=We[14]/(We[10]-1),nt=We[14]/(We[10]+1),Z=(We[9]+1)/We[5],ie=(We[9]-1)/We[5],I=(We[8]-1)/We[0],Be=(Ke[8]+1)/Ke[0],le=Ze*I,Le=Ze*Be,_e=he/(-I+Be),je=_e*-I;if(oe.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(je),$.translateZ(_e),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),We[10]===-1)$.projectionMatrix.copy(oe.projectionMatrix),$.projectionMatrixInverse.copy(oe.projectionMatrixInverse);else{let Q=Ze+_e,w=nt+_e,_=le-je,X=Le+(he-je),J=Z*nt/w*Q,ne=ie*nt/w*Q;$.projectionMatrix.makePerspective(_,X,J,ne,Q,w),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function re($,oe){oe===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(oe.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let oe=$.near,Ee=$.far;g.texture!==null&&(g.depthNear>0&&(oe=g.depthNear),g.depthFar>0&&(Ee=g.depthFar)),b.near=L.near=z.near=oe,b.far=L.far=z.far=Ee,(C!==b.near||Y!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),C=b.near,Y=b.far),z.layers.mask=$.layers.mask|2,L.layers.mask=$.layers.mask|4,b.layers.mask=z.layers.mask|L.layers.mask;let he=$.parent,We=b.cameras;re(b,he);for(let Ke=0;Ke<We.length;Ke++)re(We[Ke],he);We.length===2?q(b,z,L):b.projectionMatrix.copy(z.projectionMatrix),fe($,b,he)};function fe($,oe,Ee){Ee===null?$.matrix.copy(oe.matrixWorld):($.matrix.copy(Ee.matrixWorld),$.matrix.invert(),$.matrix.multiply(oe.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(oe.projectionMatrix),$.projectionMatrixInverse.copy(oe.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Vs*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(d===null&&u===null))return l},this.setFoveation=function($){l=$,d!==null&&(d.fixedFoveation=$),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=$)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(b)};let ue=null;function be($,oe){if(h=oe.getViewerPose(c||a),x=oe,h!==null){let Ee=h.views;u!==null&&(e.setRenderTargetFramebuffer(T,u.framebuffer),e.setRenderTarget(T));let he=!1;Ee.length!==b.cameras.length&&(b.cameras.length=0,he=!0);for(let Ke=0;Ke<Ee.length;Ke++){let Ze=Ee[Ke],nt=null;if(u!==null)nt=u.getViewport(Ze);else{let ie=f.getViewSubImage(d,Ze);nt=ie.viewport,Ke===0&&(e.setRenderTargetTextures(T,ie.colorTexture,d.ignoreDepthValues?void 0:ie.depthStencilTexture),e.setRenderTarget(T))}let Z=S[Ke];Z===void 0&&(Z=new Jt,Z.layers.enable(Ke),Z.viewport=new Tt,S[Ke]=Z),Z.matrix.fromArray(Ze.transform.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.projectionMatrix.fromArray(Ze.projectionMatrix),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert(),Z.viewport.set(nt.x,nt.y,nt.width,nt.height),Ke===0&&(b.matrix.copy(Z.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),he===!0&&b.cameras.push(Z)}let We=s.enabledFeatures;if(We&&We.includes("depth-sensing")){let Ke=f.getDepthInformation(Ee[0]);Ke&&Ke.isValid&&Ke.texture&&g.init(e,Ke,s.renderState)}}for(let Ee=0;Ee<M.length;Ee++){let he=y[Ee],We=M[Ee];he!==null&&We!==void 0&&We.update(he,oe,c||a)}ue&&ue($,oe),oe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:oe}),x=null}let Ye=new $d;Ye.setAnimationLoop(be),this.setAnimationLoop=function($){ue=$},this.dispose=function(){}}},Xi=new pi,cy=new Et;function hy(n,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,Zd(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,T,M,y){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),f(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&u(p,m,y)):m.isMeshMatcapMaterial?(r(p,m),x(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),g(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,T,M):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===ln&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===ln&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let T=e.get(m),M=T.envMap,y=T.envMapRotation;M&&(p.envMap.value=M,Xi.copy(y),Xi.x*=-1,Xi.y*=-1,Xi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Xi.y*=-1,Xi.z*=-1),p.envMapRotation.value.setFromMatrix4(cy.makeRotationFromEuler(Xi)),p.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,T,M){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*T,p.scale.value=M*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function f(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function u(p,m,T){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===ln&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=T.texture,p.transmissionSamplerSize.value.set(T.width,T.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function x(p,m){m.matcap&&(p.matcap.value=m.matcap)}function g(p,m){let T=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(T.matrixWorld),p.nearDistance.value=T.shadow.camera.near,p.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function dy(n,e,t,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(T,M){let y=M.program;i.uniformBlockBinding(T,y)}function c(T,M){let y=s[T.id];y===void 0&&(x(T),y=h(T),s[T.id]=y,T.addEventListener("dispose",p));let U=M.program;i.updateUBOMapping(T,U);let R=e.render.frame;r[T.id]!==R&&(d(T),r[T.id]=R)}function h(T){let M=f();T.__bindingPointIndex=M;let y=n.createBuffer(),U=T.__size,R=T.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,U,R),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,y),y}function f(){for(let T=0;T<o;T++)if(a.indexOf(T)===-1)return a.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(T){let M=s[T.id],y=T.uniforms,U=T.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let R=0,z=y.length;R<z;R++){let L=Array.isArray(y[R])?y[R]:[y[R]];for(let S=0,b=L.length;S<b;S++){let C=L[S];if(u(C,R,S,U)===!0){let Y=C.__offset,B=Array.isArray(C.value)?C.value:[C.value],V=0;for(let F=0;F<B.length;F++){let W=B[F],se=g(W);typeof W=="number"||typeof W=="boolean"?(C.__data[0]=W,n.bufferSubData(n.UNIFORM_BUFFER,Y+V,C.__data)):W.isMatrix3?(C.__data[0]=W.elements[0],C.__data[1]=W.elements[1],C.__data[2]=W.elements[2],C.__data[3]=0,C.__data[4]=W.elements[3],C.__data[5]=W.elements[4],C.__data[6]=W.elements[5],C.__data[7]=0,C.__data[8]=W.elements[6],C.__data[9]=W.elements[7],C.__data[10]=W.elements[8],C.__data[11]=0):(W.toArray(C.__data,V),V+=se.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,Y,C.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(T,M,y,U){let R=T.value,z=M+"_"+y;if(U[z]===void 0)return typeof R=="number"||typeof R=="boolean"?U[z]=R:U[z]=R.clone(),!0;{let L=U[z];if(typeof R=="number"||typeof R=="boolean"){if(L!==R)return U[z]=R,!0}else if(L.equals(R)===!1)return L.copy(R),!0}return!1}function x(T){let M=T.uniforms,y=0,U=16;for(let z=0,L=M.length;z<L;z++){let S=Array.isArray(M[z])?M[z]:[M[z]];for(let b=0,C=S.length;b<C;b++){let Y=S[b],B=Array.isArray(Y.value)?Y.value:[Y.value];for(let V=0,F=B.length;V<F;V++){let W=B[V],se=g(W),q=y%U,re=q%se.boundary,fe=q+re;y+=re,fe!==0&&U-fe<se.storage&&(y+=U-fe),Y.__data=new Float32Array(se.storage/Float32Array.BYTES_PER_ELEMENT),Y.__offset=y,y+=se.storage}}}let R=y%U;return R>0&&(y+=U-R),T.__size=y,T.__cache={},this}function g(T){let M={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(M.boundary=4,M.storage=4):T.isVector2?(M.boundary=8,M.storage=8):T.isVector3||T.isColor?(M.boundary=16,M.storage=12):T.isVector4?(M.boundary=16,M.storage=16):T.isMatrix3?(M.boundary=48,M.storage=48):T.isMatrix4?(M.boundary=64,M.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),M}function p(T){let M=T.target;M.removeEventListener("dispose",p);let y=a.indexOf(M.__bindingPointIndex);a.splice(y,1),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function m(){for(let T in s)n.deleteBuffer(s[T]);a=[],s={},r={}}return{bind:l,update:c,dispose:m}}var Va=class{constructor(e={}){let{canvas:t=x0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let u;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=i.getContextAttributes().alpha}else u=a;let x=new Uint32Array(4),g=new Int32Array(4),p=null,m=null,T=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=fn,this.toneMapping=Ai,this.toneMappingExposure=1;let y=this,U=!1,R=0,z=0,L=null,S=-1,b=null,C=new Tt,Y=new Tt,B=null,V=new lt(0),F=0,W=t.width,se=t.height,q=1,re=null,fe=null,ue=new Tt(0,0,W,se),be=new Tt(0,0,W,se),Ye=!1,$=new _r,oe=!1,Ee=!1,he=new Et,We=new Et,Ke=new P,Ze=new Tt,nt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Z=!1;function ie(){return L===null?q:1}let I=i;function Be(v,D){return t.getContext(v,D)}try{let v={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${zc}`),t.addEventListener("webglcontextlost",ae,!1),t.addEventListener("webglcontextrestored",Ue,!1),t.addEventListener("webglcontextcreationerror",De,!1),I===null){let D="webgl2";if(I=Be(D,v),I===null)throw Be(D)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(v){throw console.error("THREE.WebGLRenderer: "+v.message),v}let le,Le,_e,je,Q,w,_,X,J,ne,ee,Xe,Ce,ke,yt,pe,Ge,tt,at,qe,vt,ft,At,k;function Pe(){le=new Ax(I),le.init(),ft=new ry(I,le),Le=new Mx(I,le,e,ft),_e=new ny(I,le),Le.reverseDepthBuffer&&d&&_e.buffers.depth.setReversed(!0),je=new Px(I),Q=new Gg,w=new sy(I,le,_e,Q,Le,ft,je),_=new Sx(y),X=new Tx(y),J=new O0(I),At=new _x(I,J),ne=new Rx(I,J,je,At),ee=new zx(I,ne,J,je),at=new Ix(I,Le,w),pe=new bx(Q),Xe=new Vg(y,_,X,le,Le,At,pe),Ce=new hy(y,Q),ke=new Xg,yt=new Kg(le),tt=new yx(y,_,X,_e,ee,u,l),Ge=new ey(y,ee,Le),k=new dy(I,je,Le,_e),qe=new vx(I,le,je),vt=new Cx(I,le,je),je.programs=Xe.programs,y.capabilities=Le,y.extensions=le,y.properties=Q,y.renderLists=ke,y.shadowMap=Ge,y.state=_e,y.info=je}Pe();let K=new cc(y,I);this.xr=K,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let v=le.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=le.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(v){v!==void 0&&(q=v,this.setSize(W,se,!1))},this.getSize=function(v){return v.set(W,se)},this.setSize=function(v,D,H=!0){if(K.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=v,se=D,t.width=Math.floor(v*q),t.height=Math.floor(D*q),H===!0&&(t.style.width=v+"px",t.style.height=D+"px"),this.setViewport(0,0,v,D)},this.getDrawingBufferSize=function(v){return v.set(W*q,se*q).floor()},this.setDrawingBufferSize=function(v,D,H){W=v,se=D,q=H,t.width=Math.floor(v*H),t.height=Math.floor(D*H),this.setViewport(0,0,v,D)},this.getCurrentViewport=function(v){return v.copy(C)},this.getViewport=function(v){return v.copy(ue)},this.setViewport=function(v,D,H,G){v.isVector4?ue.set(v.x,v.y,v.z,v.w):ue.set(v,D,H,G),_e.viewport(C.copy(ue).multiplyScalar(q).round())},this.getScissor=function(v){return v.copy(be)},this.setScissor=function(v,D,H,G){v.isVector4?be.set(v.x,v.y,v.z,v.w):be.set(v,D,H,G),_e.scissor(Y.copy(be).multiplyScalar(q).round())},this.getScissorTest=function(){return Ye},this.setScissorTest=function(v){_e.setScissorTest(Ye=v)},this.setOpaqueSort=function(v){re=v},this.setTransparentSort=function(v){fe=v},this.getClearColor=function(v){return v.copy(tt.getClearColor())},this.setClearColor=function(){tt.setClearColor.apply(tt,arguments)},this.getClearAlpha=function(){return tt.getClearAlpha()},this.setClearAlpha=function(){tt.setClearAlpha.apply(tt,arguments)},this.clear=function(v=!0,D=!0,H=!0){let G=0;if(v){let O=!1;if(L!==null){let te=L.texture.format;O=te===kc||te===Bc||te===Fc}if(O){let te=L.texture.type,me=te===di||te===Ji||te===yr||te===ks||te===Nc||te===Oc,Se=tt.getClearColor(),ve=tt.getClearAlpha(),Ie=Se.r,He=Se.g,j=Se.b;me?(x[0]=Ie,x[1]=He,x[2]=j,x[3]=ve,I.clearBufferuiv(I.COLOR,0,x)):(g[0]=Ie,g[1]=He,g[2]=j,g[3]=ve,I.clearBufferiv(I.COLOR,0,g))}else G|=I.COLOR_BUFFER_BIT}D&&(G|=I.DEPTH_BUFFER_BIT),H&&(G|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ae,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",De,!1),ke.dispose(),yt.dispose(),Q.dispose(),_.dispose(),X.dispose(),ee.dispose(),At.dispose(),k.dispose(),Xe.dispose(),K.dispose(),K.removeEventListener("sessionstart",Fi),K.removeEventListener("sessionend",cs),ei.stop()};function ae(v){v.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),U=!0}function Ue(){console.log("THREE.WebGLRenderer: Context Restored."),U=!1;let v=je.autoReset,D=Ge.enabled,H=Ge.autoUpdate,G=Ge.needsUpdate,O=Ge.type;Pe(),je.autoReset=v,Ge.enabled=D,Ge.autoUpdate=H,Ge.needsUpdate=G,Ge.type=O}function De(v){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function ht(v){let D=v.target;D.removeEventListener("dispose",ht),Ft(D)}function Ft(v){nn(v),Q.remove(v)}function nn(v){let D=Q.get(v).programs;D!==void 0&&(D.forEach(function(H){Xe.releaseProgram(H)}),v.isShaderMaterial&&Xe.releaseShaderCache(v))}this.renderBufferDirect=function(v,D,H,G,O,te){D===null&&(D=nt);let me=O.isMesh&&O.matrixWorld.determinant()<0,Se=_t(v,D,H,G,O);_e.setMaterial(G,me);let ve=H.index,Ie=1;if(G.wireframe===!0){if(ve=ne.getWireframeAttribute(H),ve===void 0)return;Ie=2}let He=H.drawRange,j=H.attributes.position,xe=He.start*Ie,Ve=(He.start+He.count)*Ie;te!==null&&(xe=Math.max(xe,te.start*Ie),Ve=Math.min(Ve,(te.start+te.count)*Ie)),ve!==null?(xe=Math.max(xe,0),Ve=Math.min(Ve,ve.count)):j!=null&&(xe=Math.max(xe,0),Ve=Math.min(Ve,j.count));let $e=Ve-xe;if($e<0||$e===1/0)return;At.setup(O,G,Se,H,ve);let Dt,et=qe;if(ve!==null&&(Dt=J.get(ve),et=vt,et.setIndex(Dt)),O.isMesh)G.wireframe===!0?(_e.setLineWidth(G.wireframeLinewidth*ie()),et.setMode(I.LINES)):et.setMode(I.TRIANGLES);else if(O.isLine){let Ae=G.linewidth;Ae===void 0&&(Ae=1),_e.setLineWidth(Ae*ie()),O.isLineSegments?et.setMode(I.LINES):O.isLineLoop?et.setMode(I.LINE_LOOP):et.setMode(I.LINE_STRIP)}else O.isPoints?et.setMode(I.POINTS):O.isSprite&&et.setMode(I.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)et.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(le.get("WEBGL_multi_draw"))et.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let Ae=O._multiDrawStarts,Wt=O._multiDrawCounts,ct=O._multiDrawCount,Ht=ve?J.get(ve).bytesPerElement:1,$t=Q.get(G).currentProgram.getUniforms();for(let sn=0;sn<ct;sn++)$t.setValue(I,"_gl_DrawID",sn),et.render(Ae[sn]/Ht,Wt[sn])}else if(O.isInstancedMesh)et.renderInstances(xe,$e,O.count);else if(H.isInstancedBufferGeometry){let Ae=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Wt=Math.min(H.instanceCount,Ae);et.renderInstances(xe,$e,Wt)}else et.render(xe,$e)};function St(v,D,H){v.transparent===!0&&v.side===Vt&&v.forceSinglePass===!1?(v.side=ln,v.needsUpdate=!0,we(v,D,H),v.side=Ci,v.needsUpdate=!0,we(v,D,H),v.side=Vt):we(v,D,H)}this.compile=function(v,D,H=null){H===null&&(H=v),m=yt.get(H),m.init(D),M.push(m),H.traverseVisible(function(O){O.isLight&&O.layers.test(D.layers)&&(m.pushLight(O),O.castShadow&&m.pushShadow(O))}),v!==H&&v.traverseVisible(function(O){O.isLight&&O.layers.test(D.layers)&&(m.pushLight(O),O.castShadow&&m.pushShadow(O))}),m.setupLights();let G=new Set;return v.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let te=O.material;if(te)if(Array.isArray(te))for(let me=0;me<te.length;me++){let Se=te[me];St(Se,H,O),G.add(Se)}else St(te,H,O),G.add(te)}),M.pop(),m=null,G},this.compileAsync=function(v,D,H=null){let G=this.compile(v,D,H);return new Promise(O=>{function te(){if(G.forEach(function(me){Q.get(me).currentProgram.isReady()&&G.delete(me)}),G.size===0){O(v);return}setTimeout(te,10)}le.get("KHR_parallel_shader_compile")!==null?te():setTimeout(te,10)})};let ot=null;function On(v){ot&&ot(v)}function Fi(){ei.stop()}function cs(){ei.start()}let ei=new $d;ei.setAnimationLoop(On),typeof self<"u"&&ei.setContext(self),this.setAnimationLoop=function(v){ot=v,K.setAnimationLoop(v),v===null?ei.stop():ei.start()},K.addEventListener("sessionstart",Fi),K.addEventListener("sessionend",cs),this.render=function(v,D){if(D!==void 0&&D.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(K.cameraAutoUpdate===!0&&K.updateCamera(D),D=K.getCamera()),v.isScene===!0&&v.onBeforeRender(y,v,D,L),m=yt.get(v,M.length),m.init(D),M.push(m),We.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),$.setFromProjectionMatrix(We),Ee=this.localClippingEnabled,oe=pe.init(this.clippingPlanes,Ee),p=ke.get(v,T.length),p.init(),T.push(p),K.enabled===!0&&K.isPresenting===!0){let te=y.xr.getDepthSensingMesh();te!==null&&hs(te,D,-1/0,y.sortObjects)}hs(v,D,0,y.sortObjects),p.finish(),y.sortObjects===!0&&p.sort(re,fe),Z=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,Z&&tt.addToRenderList(p,v),this.info.render.frame++,oe===!0&&pe.beginShadows();let H=m.state.shadowsArray;Ge.render(H,v,D),oe===!0&&pe.endShadows(),this.info.autoReset===!0&&this.info.reset();let G=p.opaque,O=p.transmissive;if(m.setupLights(),D.isArrayCamera){let te=D.cameras;if(O.length>0)for(let me=0,Se=te.length;me<Se;me++){let ve=te[me];er(G,O,v,ve)}Z&&tt.render(v);for(let me=0,Se=te.length;me<Se;me++){let ve=te[me];Hr(p,v,ve,ve.viewport)}}else O.length>0&&er(G,O,v,D),Z&&tt.render(v),Hr(p,v,D);L!==null&&(w.updateMultisampleRenderTarget(L),w.updateRenderTargetMipmap(L)),v.isScene===!0&&v.onAfterRender(y,v,D),At.resetDefaultState(),S=-1,b=null,M.pop(),M.length>0?(m=M[M.length-1],oe===!0&&pe.setGlobalState(y.clippingPlanes,m.state.camera)):m=null,T.pop(),T.length>0?p=T[T.length-1]:p=null};function hs(v,D,H,G){if(v.visible===!1)return;if(v.layers.test(D.layers)){if(v.isGroup)H=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(D);else if(v.isLight)m.pushLight(v),v.castShadow&&m.pushShadow(v);else if(v.isSprite){if(!v.frustumCulled||$.intersectsSprite(v)){G&&Ze.setFromMatrixPosition(v.matrixWorld).applyMatrix4(We);let me=ee.update(v),Se=v.material;Se.visible&&p.push(v,me,Se,H,Ze.z,null)}}else if((v.isMesh||v.isLine||v.isPoints)&&(!v.frustumCulled||$.intersectsObject(v))){let me=ee.update(v),Se=v.material;if(G&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),Ze.copy(v.boundingSphere.center)):(me.boundingSphere===null&&me.computeBoundingSphere(),Ze.copy(me.boundingSphere.center)),Ze.applyMatrix4(v.matrixWorld).applyMatrix4(We)),Array.isArray(Se)){let ve=me.groups;for(let Ie=0,He=ve.length;Ie<He;Ie++){let j=ve[Ie],xe=Se[j.materialIndex];xe&&xe.visible&&p.push(v,me,xe,H,Ze.z,j)}}else Se.visible&&p.push(v,me,Se,H,Ze.z,null)}}let te=v.children;for(let me=0,Se=te.length;me<Se;me++)hs(te[me],D,H,G)}function Hr(v,D,H,G){let O=v.opaque,te=v.transmissive,me=v.transparent;m.setupLightsView(H),oe===!0&&pe.setGlobalState(y.clippingPlanes,H),G&&_e.viewport(C.copy(G)),O.length>0&&ce(O,D,H),te.length>0&&ce(te,D,H),me.length>0&&ce(me,D,H),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function er(v,D,H,G){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[G.id]===void 0&&(m.state.transmissionRenderTarget[G.id]=new Wn(1,1,{generateMipmaps:!0,type:le.has("EXT_color_buffer_half_float")||le.has("EXT_color_buffer_float")?ss:di,minFilter:$i,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Mt.workingColorSpace}));let te=m.state.transmissionRenderTarget[G.id],me=G.viewport||C;te.setSize(me.z,me.w);let Se=y.getRenderTarget();y.setRenderTarget(te),y.getClearColor(V),F=y.getClearAlpha(),F<1&&y.setClearColor(16777215,.5),y.clear(),Z&&tt.render(H);let ve=y.toneMapping;y.toneMapping=Ai;let Ie=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),m.setupLightsView(G),oe===!0&&pe.setGlobalState(y.clippingPlanes,G),ce(v,H,G),w.updateMultisampleRenderTarget(te),w.updateRenderTargetMipmap(te),le.has("WEBGL_multisampled_render_to_texture")===!1){let He=!1;for(let j=0,xe=D.length;j<xe;j++){let Ve=D[j],$e=Ve.object,Dt=Ve.geometry,et=Ve.material,Ae=Ve.group;if(et.side===Vt&&$e.layers.test(G.layers)){let Wt=et.side;et.side=ln,et.needsUpdate=!0,Me($e,H,G,Dt,et,Ae),et.side=Wt,et.needsUpdate=!0,He=!0}}He===!0&&(w.updateMultisampleRenderTarget(te),w.updateRenderTargetMipmap(te))}y.setRenderTarget(Se),y.setClearColor(V,F),Ie!==void 0&&(G.viewport=Ie),y.toneMapping=ve}function ce(v,D,H){let G=D.isScene===!0?D.overrideMaterial:null;for(let O=0,te=v.length;O<te;O++){let me=v[O],Se=me.object,ve=me.geometry,Ie=G===null?me.material:G,He=me.group;Se.layers.test(H.layers)&&Me(Se,D,H,ve,Ie,He)}}function Me(v,D,H,G,O,te){v.onBeforeRender(y,D,H,G,O,te),v.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),O.onBeforeRender(y,D,H,G,v,te),O.transparent===!0&&O.side===Vt&&O.forceSinglePass===!1?(O.side=ln,O.needsUpdate=!0,y.renderBufferDirect(H,D,G,O,v,te),O.side=Ci,O.needsUpdate=!0,y.renderBufferDirect(H,D,G,O,v,te),O.side=Vt):y.renderBufferDirect(H,D,G,O,v,te),v.onAfterRender(y,D,H,G,O,te)}function we(v,D,H){D.isScene!==!0&&(D=nt);let G=Q.get(v),O=m.state.lights,te=m.state.shadowsArray,me=O.state.version,Se=Xe.getParameters(v,O.state,te,D,H),ve=Xe.getProgramCacheKey(Se),Ie=G.programs;G.environment=v.isMeshStandardMaterial?D.environment:null,G.fog=D.fog,G.envMap=(v.isMeshStandardMaterial?X:_).get(v.envMap||G.environment),G.envMapRotation=G.environment!==null&&v.envMap===null?D.environmentRotation:v.envMapRotation,Ie===void 0&&(v.addEventListener("dispose",ht),Ie=new Map,G.programs=Ie);let He=Ie.get(ve);if(He!==void 0){if(G.currentProgram===He&&G.lightsStateVersion===me)return dt(v,Se),He}else Se.uniforms=Xe.getUniforms(v),v.onBeforeCompile(Se,y),He=Xe.acquireProgram(Se,ve),Ie.set(ve,He),G.uniforms=Se.uniforms;let j=G.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(j.clippingPlanes=pe.uniform),dt(v,Se),G.needsLights=Qe(v),G.lightsStateVersion=me,G.needsLights&&(j.ambientLightColor.value=O.state.ambient,j.lightProbe.value=O.state.probe,j.directionalLights.value=O.state.directional,j.directionalLightShadows.value=O.state.directionalShadow,j.spotLights.value=O.state.spot,j.spotLightShadows.value=O.state.spotShadow,j.rectAreaLights.value=O.state.rectArea,j.ltc_1.value=O.state.rectAreaLTC1,j.ltc_2.value=O.state.rectAreaLTC2,j.pointLights.value=O.state.point,j.pointLightShadows.value=O.state.pointShadow,j.hemisphereLights.value=O.state.hemi,j.directionalShadowMap.value=O.state.directionalShadowMap,j.directionalShadowMatrix.value=O.state.directionalShadowMatrix,j.spotShadowMap.value=O.state.spotShadowMap,j.spotLightMatrix.value=O.state.spotLightMatrix,j.spotLightMap.value=O.state.spotLightMap,j.pointShadowMap.value=O.state.pointShadowMap,j.pointShadowMatrix.value=O.state.pointShadowMatrix),G.currentProgram=He,G.uniformsList=null,He}function Te(v){if(v.uniformsList===null){let D=v.currentProgram.getUniforms();v.uniformsList=Ns.seqWithValue(D.seq,v.uniforms)}return v.uniformsList}function dt(v,D){let H=Q.get(v);H.outputColorSpace=D.outputColorSpace,H.batching=D.batching,H.batchingColor=D.batchingColor,H.instancing=D.instancing,H.instancingColor=D.instancingColor,H.instancingMorph=D.instancingMorph,H.skinning=D.skinning,H.morphTargets=D.morphTargets,H.morphNormals=D.morphNormals,H.morphColors=D.morphColors,H.morphTargetsCount=D.morphTargetsCount,H.numClippingPlanes=D.numClippingPlanes,H.numIntersection=D.numClipIntersection,H.vertexAlphas=D.vertexAlphas,H.vertexTangents=D.vertexTangents,H.toneMapping=D.toneMapping}function _t(v,D,H,G,O){D.isScene!==!0&&(D=nt),w.resetTextureUnits();let te=D.fog,me=G.isMeshStandardMaterial?D.environment:null,Se=L===null?y.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Ks,ve=(G.isMeshStandardMaterial?X:_).get(G.envMap||me),Ie=G.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,He=!!H.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),j=!!H.morphAttributes.position,xe=!!H.morphAttributes.normal,Ve=!!H.morphAttributes.color,$e=Ai;G.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&($e=y.toneMapping);let Dt=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,et=Dt!==void 0?Dt.length:0,Ae=Q.get(G),Wt=m.state.lights;if(oe===!0&&(Ee===!0||v!==b)){let Nt=v===b&&G.id===S;pe.setState(G,v,Nt)}let ct=!1;G.version===Ae.__version?(Ae.needsLights&&Ae.lightsStateVersion!==Wt.state.version||Ae.outputColorSpace!==Se||O.isBatchedMesh&&Ae.batching===!1||!O.isBatchedMesh&&Ae.batching===!0||O.isBatchedMesh&&Ae.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Ae.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Ae.instancing===!1||!O.isInstancedMesh&&Ae.instancing===!0||O.isSkinnedMesh&&Ae.skinning===!1||!O.isSkinnedMesh&&Ae.skinning===!0||O.isInstancedMesh&&Ae.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Ae.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Ae.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Ae.instancingMorph===!1&&O.morphTexture!==null||Ae.envMap!==ve||G.fog===!0&&Ae.fog!==te||Ae.numClippingPlanes!==void 0&&(Ae.numClippingPlanes!==pe.numPlanes||Ae.numIntersection!==pe.numIntersection)||Ae.vertexAlphas!==Ie||Ae.vertexTangents!==He||Ae.morphTargets!==j||Ae.morphNormals!==xe||Ae.morphColors!==Ve||Ae.toneMapping!==$e||Ae.morphTargetsCount!==et)&&(ct=!0):(ct=!0,Ae.__version=G.version);let Ht=Ae.currentProgram;ct===!0&&(Ht=we(G,D,O));let $t=!1,sn=!1,Bi=!1,Lt=Ht.getUniforms(),zn=Ae.uniforms;if(_e.useProgram(Ht.program)&&($t=!0,sn=!0,Bi=!0),G.id!==S&&(S=G.id,sn=!0),$t||b!==v){_e.buffers.depth.getReversed()?(he.copy(v.projectionMatrix),y0(he),_0(he),Lt.setValue(I,"projectionMatrix",he)):Lt.setValue(I,"projectionMatrix",v.projectionMatrix),Lt.setValue(I,"viewMatrix",v.matrixWorldInverse);let rn=Lt.map.cameraPosition;rn!==void 0&&rn.setValue(I,Ke.setFromMatrixPosition(v.matrixWorld)),Le.logarithmicDepthBuffer&&Lt.setValue(I,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&Lt.setValue(I,"isOrthographic",v.isOrthographicCamera===!0),b!==v&&(b=v,sn=!0,Bi=!0)}if(O.isSkinnedMesh){Lt.setOptional(I,O,"bindMatrix"),Lt.setOptional(I,O,"bindMatrixInverse");let Nt=O.skeleton;Nt&&(Nt.boneTexture===null&&Nt.computeBoneTexture(),Lt.setValue(I,"boneTexture",Nt.boneTexture,w))}O.isBatchedMesh&&(Lt.setOptional(I,O,"batchingTexture"),Lt.setValue(I,"batchingTexture",O._matricesTexture,w),Lt.setOptional(I,O,"batchingIdTexture"),Lt.setValue(I,"batchingIdTexture",O._indirectTexture,w),Lt.setOptional(I,O,"batchingColorTexture"),O._colorsTexture!==null&&Lt.setValue(I,"batchingColorTexture",O._colorsTexture,w));let Ut=H.morphAttributes;if((Ut.position!==void 0||Ut.normal!==void 0||Ut.color!==void 0)&&at.update(O,H,Ht),(sn||Ae.receiveShadow!==O.receiveShadow)&&(Ae.receiveShadow=O.receiveShadow,Lt.setValue(I,"receiveShadow",O.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(zn.envMap.value=ve,zn.flipEnvMap.value=ve.isCubeTexture&&ve.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&D.environment!==null&&(zn.envMapIntensity.value=D.environmentIntensity),sn&&(Lt.setValue(I,"toneMappingExposure",y.toneMappingExposure),Ae.needsLights&&Oe(zn,Bi),te&&G.fog===!0&&Ce.refreshFogUniforms(zn,te),Ce.refreshMaterialUniforms(zn,G,q,se,m.state.transmissionRenderTarget[v.id]),Ns.upload(I,Te(Ae),zn,w)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Ns.upload(I,Te(Ae),zn,w),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&Lt.setValue(I,"center",O.center),Lt.setValue(I,"modelViewMatrix",O.modelViewMatrix),Lt.setValue(I,"normalMatrix",O.normalMatrix),Lt.setValue(I,"modelMatrix",O.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){let Nt=G.uniformsGroups;for(let rn=0,wn=Nt.length;rn<wn;rn++){let Fn=Nt[rn];k.update(Fn,Ht),k.bind(Fn,Ht)}}return Ht}function Oe(v,D){v.ambientLightColor.needsUpdate=D,v.lightProbe.needsUpdate=D,v.directionalLights.needsUpdate=D,v.directionalLightShadows.needsUpdate=D,v.pointLights.needsUpdate=D,v.pointLightShadows.needsUpdate=D,v.spotLights.needsUpdate=D,v.spotLightShadows.needsUpdate=D,v.rectAreaLights.needsUpdate=D,v.hemisphereLights.needsUpdate=D}function Qe(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(v,D,H){Q.get(v.texture).__webglTexture=D,Q.get(v.depthTexture).__webglTexture=H;let G=Q.get(v);G.__hasExternalTextures=!0,G.__autoAllocateDepthBuffer=H===void 0,G.__autoAllocateDepthBuffer||le.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),G.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(v,D){let H=Q.get(v);H.__webglFramebuffer=D,H.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(v,D=0,H=0){L=v,R=D,z=H;let G=!0,O=null,te=!1,me=!1;if(v){let ve=Q.get(v);if(ve.__useDefaultFramebuffer!==void 0)_e.bindFramebuffer(I.FRAMEBUFFER,null),G=!1;else if(ve.__webglFramebuffer===void 0)w.setupRenderTarget(v);else if(ve.__hasExternalTextures)w.rebindTextures(v,Q.get(v.texture).__webglTexture,Q.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let j=v.depthTexture;if(ve.__boundDepthTexture!==j){if(j!==null&&Q.has(j)&&(v.width!==j.image.width||v.height!==j.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(v)}}let Ie=v.texture;(Ie.isData3DTexture||Ie.isDataArrayTexture||Ie.isCompressedArrayTexture)&&(me=!0);let He=Q.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(He[D])?O=He[D][H]:O=He[D],te=!0):v.samples>0&&w.useMultisampledRTT(v)===!1?O=Q.get(v).__webglMultisampledFramebuffer:Array.isArray(He)?O=He[H]:O=He,C.copy(v.viewport),Y.copy(v.scissor),B=v.scissorTest}else C.copy(ue).multiplyScalar(q).floor(),Y.copy(be).multiplyScalar(q).floor(),B=Ye;if(_e.bindFramebuffer(I.FRAMEBUFFER,O)&&G&&_e.drawBuffers(v,O),_e.viewport(C),_e.scissor(Y),_e.setScissorTest(B),te){let ve=Q.get(v.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+D,ve.__webglTexture,H)}else if(me){let ve=Q.get(v.texture),Ie=D||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,ve.__webglTexture,H||0,Ie)}S=-1},this.readRenderTargetPixels=function(v,D,H,G,O,te,me){if(!(v&&v.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=Q.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&me!==void 0&&(Se=Se[me]),Se){_e.bindFramebuffer(I.FRAMEBUFFER,Se);try{let ve=v.texture,Ie=ve.format,He=ve.type;if(!Le.textureFormatReadable(Ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Le.textureTypeReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=v.width-G&&H>=0&&H<=v.height-O&&I.readPixels(D,H,G,O,ft.convert(Ie),ft.convert(He),te)}finally{let ve=L!==null?Q.get(L).__webglFramebuffer:null;_e.bindFramebuffer(I.FRAMEBUFFER,ve)}}},this.readRenderTargetPixelsAsync=async function(v,D,H,G,O,te,me){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=Q.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&me!==void 0&&(Se=Se[me]),Se){let ve=v.texture,Ie=ve.format,He=ve.type;if(!Le.textureFormatReadable(Ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Le.textureTypeReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(D>=0&&D<=v.width-G&&H>=0&&H<=v.height-O){_e.bindFramebuffer(I.FRAMEBUFFER,Se);let j=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,j),I.bufferData(I.PIXEL_PACK_BUFFER,te.byteLength,I.STREAM_READ),I.readPixels(D,H,G,O,ft.convert(Ie),ft.convert(He),0);let xe=L!==null?Q.get(L).__webglFramebuffer:null;_e.bindFramebuffer(I.FRAMEBUFFER,xe);let Ve=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await g0(I,Ve,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,j),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,te),I.deleteBuffer(j),I.deleteSync(Ve),te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(v,D=null,H=0){v.isTexture!==!0&&(fr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),D=arguments[0]||null,v=arguments[1]);let G=Math.pow(2,-H),O=Math.floor(v.image.width*G),te=Math.floor(v.image.height*G),me=D!==null?D.x:0,Se=D!==null?D.y:0;w.setTexture2D(v,0),I.copyTexSubImage2D(I.TEXTURE_2D,H,0,0,me,Se,O,te),_e.unbindTexture()},this.copyTextureToTexture=function(v,D,H=null,G=null,O=0){v.isTexture!==!0&&(fr("WebGLRenderer: copyTextureToTexture function signature has changed."),G=arguments[0]||null,v=arguments[1],D=arguments[2],O=arguments[3]||0,H=null);let te,me,Se,ve,Ie,He,j,xe,Ve,$e=v.isCompressedTexture?v.mipmaps[O]:v.image;H!==null?(te=H.max.x-H.min.x,me=H.max.y-H.min.y,Se=H.isBox3?H.max.z-H.min.z:1,ve=H.min.x,Ie=H.min.y,He=H.isBox3?H.min.z:0):(te=$e.width,me=$e.height,Se=$e.depth||1,ve=0,Ie=0,He=0),G!==null?(j=G.x,xe=G.y,Ve=G.z):(j=0,xe=0,Ve=0);let Dt=ft.convert(D.format),et=ft.convert(D.type),Ae;D.isData3DTexture?(w.setTexture3D(D,0),Ae=I.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(w.setTexture2DArray(D,0),Ae=I.TEXTURE_2D_ARRAY):(w.setTexture2D(D,0),Ae=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,D.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,D.unpackAlignment);let Wt=I.getParameter(I.UNPACK_ROW_LENGTH),ct=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Ht=I.getParameter(I.UNPACK_SKIP_PIXELS),$t=I.getParameter(I.UNPACK_SKIP_ROWS),sn=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,$e.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,$e.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,ve),I.pixelStorei(I.UNPACK_SKIP_ROWS,Ie),I.pixelStorei(I.UNPACK_SKIP_IMAGES,He);let Bi=v.isDataArrayTexture||v.isData3DTexture,Lt=D.isDataArrayTexture||D.isData3DTexture;if(v.isRenderTargetTexture||v.isDepthTexture){let zn=Q.get(v),Ut=Q.get(D),Nt=Q.get(zn.__renderTarget),rn=Q.get(Ut.__renderTarget);_e.bindFramebuffer(I.READ_FRAMEBUFFER,Nt.__webglFramebuffer),_e.bindFramebuffer(I.DRAW_FRAMEBUFFER,rn.__webglFramebuffer);for(let wn=0;wn<Se;wn++)Bi&&I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Q.get(v).__webglTexture,O,He+wn),v.isDepthTexture?(Lt&&I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Q.get(D).__webglTexture,O,Ve+wn),I.blitFramebuffer(ve,Ie,te,me,j,xe,te,me,I.DEPTH_BUFFER_BIT,I.NEAREST)):Lt?I.copyTexSubImage3D(Ae,O,j,xe,Ve+wn,ve,Ie,te,me):I.copyTexSubImage2D(Ae,O,j,xe,Ve+wn,ve,Ie,te,me);_e.bindFramebuffer(I.READ_FRAMEBUFFER,null),_e.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Lt?v.isDataTexture||v.isData3DTexture?I.texSubImage3D(Ae,O,j,xe,Ve,te,me,Se,Dt,et,$e.data):D.isCompressedArrayTexture?I.compressedTexSubImage3D(Ae,O,j,xe,Ve,te,me,Se,Dt,$e.data):I.texSubImage3D(Ae,O,j,xe,Ve,te,me,Se,Dt,et,$e):v.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,O,j,xe,te,me,Dt,et,$e.data):v.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,O,j,xe,$e.width,$e.height,Dt,$e.data):I.texSubImage2D(I.TEXTURE_2D,O,j,xe,te,me,Dt,et,$e);I.pixelStorei(I.UNPACK_ROW_LENGTH,Wt),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ct),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ht),I.pixelStorei(I.UNPACK_SKIP_ROWS,$t),I.pixelStorei(I.UNPACK_SKIP_IMAGES,sn),O===0&&D.generateMipmaps&&I.generateMipmap(Ae),_e.unbindTexture()},this.copyTextureToTexture3D=function(v,D,H=null,G=null,O=0){return v.isTexture!==!0&&(fr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),H=arguments[0]||null,G=arguments[1]||null,v=arguments[2],D=arguments[3],O=arguments[4]||0),fr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(v,D,H,G,O)},this.initRenderTarget=function(v){Q.get(v).__webglFramebuffer===void 0&&w.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?w.setTextureCube(v,0):v.isData3DTexture?w.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?w.setTexture2DArray(v,0):w.setTexture2D(v,0),_e.unbindTexture()},this.resetState=function(){R=0,z=0,L=null,_e.reset(),At.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Mt._getUnpackColorSpace()}};var Ga=class extends Xt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pi,this.environmentIntensity=1,this.environmentRotation=new pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Wa=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ql,this.updateRanges=[],this.version=0,this.uuid=Kn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Kn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Kn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},_n=new P,vr=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)_n.fromBufferAttribute(this,t),_n.applyMatrix4(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)_n.fromBufferAttribute(this,t),_n.applyNormalMatrix(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)_n.fromBufferAttribute(this,t),_n.transformDirection(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Vn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Rt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=Rt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Vn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Vn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Vn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Vn(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Rt(t,this.array),i=Rt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Rt(t,this.array),i=Rt(i,this.array),s=Rt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Rt(t,this.array),i=Rt(i,this.array),s=Rt(s,this.array),r=Rt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Ct(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},mi=class extends jn{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new lt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ws,rr=new P,Ts=new P,As=new P,Rs=new de,ar=new de,ef=new Et,ca=new P,or=new P,ha=new P,pd=new de,el=new de,md=new de,xi=class extends Xt{constructor(e=new mi){if(super(),this.isSprite=!0,this.type="Sprite",ws===void 0){ws=new wt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Wa(t,5);ws.setIndex([0,1,2,0,2,3]),ws.setAttribute("position",new vr(i,3,0,!1)),ws.setAttribute("uv",new vr(i,2,3,!1))}this.geometry=ws,this.material=e,this.center=new de(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ts.setFromMatrixScale(this.matrixWorld),ef.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),As.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ts.multiplyScalar(-As.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;da(ca.set(-.5,-.5,0),As,a,Ts,s,r),da(or.set(.5,-.5,0),As,a,Ts,s,r),da(ha.set(.5,.5,0),As,a,Ts,s,r),pd.set(0,0),el.set(1,0),md.set(1,1);let o=e.ray.intersectTriangle(ca,or,ha,!1,rr);if(o===null&&(da(or.set(-.5,.5,0),As,a,Ts,s,r),el.set(0,1),o=e.ray.intersectTriangle(ca,ha,or,!1,rr),o===null))return;let l=e.ray.origin.distanceTo(rr);l<e.near||l>e.far||t.push({distance:l,point:rr.clone(),uv:oi.getInterpolation(rr,ca,or,ha,pd,el,md,new de),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function da(n,e,t,i,s,r){Rs.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(ar.x=r*Rs.x-s*Rs.y,ar.y=s*Rs.x+r*Rs.y):ar.copy(Rs),n.copy(e),n.x+=ar.x,n.y+=ar.y,n.applyMatrix4(ef)}var Mr=class extends bn{constructor(e=null,t=1,i=1,s,r,a,o,l,c=un,h=un,f,d){super(null,a,o,l,c,h,s,r,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var br=class extends Ct{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Cs=new Et,xd=new Et,fa=[],gd=new ui,fy=new Et,lr=new it,cr=new Pn,Sr=class extends it{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new br(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,fy)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ui),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Cs),gd.copy(e.boundingBox).applyMatrix4(Cs),this.boundingBox.union(gd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Pn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Cs),cr.copy(e.boundingSphere).applyMatrix4(Cs),this.boundingSphere.union(cr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(lr.geometry=this.geometry,lr.material=this.material,lr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),cr.copy(this.boundingSphere),cr.applyMatrix4(i),e.ray.intersectsSphere(cr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Cs),xd.multiplyMatrices(i,Cs),lr.matrixWorld=xd,lr.raycast(e,fa);for(let a=0,o=fa.length;a<o;a++){let l=fa[a];l.instanceId=r,l.object=this,t.push(l)}fa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new br(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Mr(new Float32Array(s*this.count),s,this.count,zr,Jn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;r[l]=o,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var gi=class extends jn{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new lt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Xa=new P,Ya=new P,yd=new Et,hr=new Ki,ua=new Pn,tl=new P,_d=new P,ji=class extends Xt{constructor(e=new wt,t=new gi){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Xa.fromBufferAttribute(t,s-1),Ya.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Xa.distanceTo(Ya);e.setAttribute("lineDistance",new bt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ua.copy(i.boundingSphere),ua.applyMatrix4(s),ua.radius+=r,e.ray.intersectsSphere(ua)===!1)return;yd.copy(s).invert(),hr.copy(e.ray).applyMatrix4(yd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let u=Math.max(0,a.start),x=Math.min(h.count,a.start+a.count);for(let g=u,p=x-1;g<p;g+=c){let m=h.getX(g),T=h.getX(g+1),M=pa(this,e,hr,l,m,T);M&&t.push(M)}if(this.isLineLoop){let g=h.getX(x-1),p=h.getX(u),m=pa(this,e,hr,l,g,p);m&&t.push(m)}}else{let u=Math.max(0,a.start),x=Math.min(d.count,a.start+a.count);for(let g=u,p=x-1;g<p;g+=c){let m=pa(this,e,hr,l,g,g+1);m&&t.push(m)}if(this.isLineLoop){let g=pa(this,e,hr,l,x-1,u);g&&t.push(g)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function pa(n,e,t,i,s,r){let a=n.geometry.attributes.position;if(Xa.fromBufferAttribute(a,s),Ya.fromBufferAttribute(a,r),t.distanceSqToSegment(Xa,Ya,tl,_d)>i)return;tl.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(tl);if(!(l<e.near||l>e.far))return{distance:l,point:_d.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}var vd=new P,Md=new P,Ii=class extends ji{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)vd.fromBufferAttribute(t,s),Md.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+vd.distanceTo(Md);e.setAttribute("lineDistance",new bt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var hc=class extends jn{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new lt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},bd=new Et,dc=new Ki,ma=new Pn,xa=new P,Er=class extends Xt{constructor(e=new wt,t=new hc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ma.copy(i.boundingSphere),ma.applyMatrix4(s),ma.radius+=r,e.ray.intersectsSphere(ma)===!1)return;bd.copy(s).invert(),dc.copy(e.ray).applyMatrix4(bd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,f=i.attributes.position;if(c!==null){let d=Math.max(0,a.start),u=Math.min(c.count,a.start+a.count);for(let x=d,g=u;x<g;x++){let p=c.getX(x);xa.fromBufferAttribute(f,p),Sd(xa,p,l,s,e,t,this)}}else{let d=Math.max(0,a.start),u=Math.min(f.count,a.start+a.count);for(let x=d,g=u;x<g;x++)xa.fromBufferAttribute(f,x),Sd(xa,x,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Sd(n,e,t,i,s,r,a){let o=dc.distanceSqToPoint(n);if(o<t){let l=new P;dc.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Ws=class extends bn{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Un=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],d=i[s+1]-h,u=(a-h)/d;return(s+u)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new de:new P);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new P,s=[],r=[],a=[],o=new P,l=new Et;for(let u=0;u<=e;u++){let x=u/e;s[u]=this.getTangentAt(x,new P)}r[0]=new P,a[0]=new P;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let u=1;u<=e;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(s[u-1],s[u]),o.length()>Number.EPSILON){o.normalize();let x=Math.acos(on(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(o,x))}a[u].crossVectors(s[u],r[u])}if(t===!0){let u=Math.acos(on(r[0].dot(r[e]),-1,1));u/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(u=-u);for(let x=1;x<=e;x++)r[x].applyMatrix4(l.makeRotationAxis(s[x],u*x)),a[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},wr=class extends Un{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new de){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,u=c-this.aY;l=d*h-u*f+this.aX,c=d*f+u*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},fc=class extends wr{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Wc(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,u=(o-a)/h-(l-a)/(h+f)+(l-o)/f;d*=h,u*=h,s(a,o,d,u)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var ga=new P,nl=new Wc,il=new Wc,sl=new Wc,uc=class extends Un{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new P){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(ga.subVectors(s[0],s[1]).add(s[0]),c=ga);let f=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(ga.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ga),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(f),u),g=Math.pow(f.distanceToSquared(d),u),p=Math.pow(d.distanceToSquared(h),u);g<1e-4&&(g=1),x<1e-4&&(x=g),p<1e-4&&(p=g),nl.initNonuniformCatmullRom(c.x,f.x,d.x,h.x,x,g,p),il.initNonuniformCatmullRom(c.y,f.y,d.y,h.y,x,g,p),sl.initNonuniformCatmullRom(c.z,f.z,d.z,h.z,x,g,p)}else this.curveType==="catmullrom"&&(nl.initCatmullRom(c.x,f.x,d.x,h.x,this.tension),il.initCatmullRom(c.y,f.y,d.y,h.y,this.tension),sl.initCatmullRom(c.z,f.z,d.z,h.z,this.tension));return i.set(nl.calc(l),il.calc(l),sl.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new P().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Ed(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function uy(n,e){let t=1-n;return t*t*e}function py(n,e){return 2*(1-n)*n*e}function my(n,e){return n*n*e}function xr(n,e,t,i){return uy(n,e)+py(n,t)+my(n,i)}function xy(n,e){let t=1-n;return t*t*t*e}function gy(n,e){let t=1-n;return 3*t*t*n*e}function yy(n,e){return 3*(1-n)*n*n*e}function _y(n,e){return n*n*n*e}function gr(n,e,t,i,s){return xy(n,e)+gy(n,t)+yy(n,i)+_y(n,s)}var qa=class extends Un{constructor(e=new de,t=new de,i=new de,s=new de){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new de){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(gr(e,s.x,r.x,a.x,o.x),gr(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},pc=class extends Un{constructor(e=new P,t=new P,i=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new P){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(gr(e,s.x,r.x,a.x,o.x),gr(e,s.y,r.y,a.y,o.y),gr(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Za=class extends Un{constructor(e=new de,t=new de){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new de){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new de){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},mc=class extends Un{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$a=class extends Un{constructor(e=new de,t=new de,i=new de){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new de){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(xr(e,s.x,r.x,a.x),xr(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xs=class extends Un{constructor(e=new P,t=new P,i=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new P){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(xr(e,s.x,r.x,a.x),xr(e,s.y,r.y,a.y),xr(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ja=class extends Un{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new de){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return i.set(Ed(o,l.x,c.x,h.x,f.x),Ed(o,l.y,c.y,h.y,f.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new de().fromArray(s))}return this}},Ka=Object.freeze({__proto__:null,ArcCurve:fc,CatmullRomCurve3:uc,CubicBezierCurve:qa,CubicBezierCurve3:pc,EllipseCurve:wr,LineCurve:Za,LineCurve3:mc,QuadraticBezierCurve:$a,QuadraticBezierCurve3:Xs,SplineCurve:Ja}),xc=class extends Un{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ka[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Ka[s.type]().fromJSON(s))}return this}},ja=class extends xc{constructor(e){super(),this.type="Path",this.currentPoint=new de,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Za(this.currentPoint.clone(),new de(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new $a(this.currentPoint.clone(),new de(e,t),new de(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new qa(this.currentPoint.clone(),new de(e,t),new de(i,s),new de(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Ja(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){let c=new wr(e,t,i,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var Nn=class n extends wt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new P,h=new de;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,d=3;f<=t;f++,d+=3){let u=i+f/t*s;c.x=e*Math.cos(u),c.y=e*Math.sin(u),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new bt(a,3)),this.setAttribute("normal",new bt(o,3)),this.setAttribute("uv",new bt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},mn=class n extends wt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],d=[],u=[],x=0,g=[],p=i/2,m=0;T(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new bt(f,3)),this.setAttribute("normal",new bt(d,3)),this.setAttribute("uv",new bt(u,2));function T(){let y=new P,U=new P,R=0,z=(t-e)/i;for(let L=0;L<=r;L++){let S=[],b=L/r,C=b*(t-e)+e;for(let Y=0;Y<=s;Y++){let B=Y/s,V=B*l+o,F=Math.sin(V),W=Math.cos(V);U.x=C*F,U.y=-b*i+p,U.z=C*W,f.push(U.x,U.y,U.z),y.set(F,z,W).normalize(),d.push(y.x,y.y,y.z),u.push(B,1-b),S.push(x++)}g.push(S)}for(let L=0;L<s;L++)for(let S=0;S<r;S++){let b=g[S][L],C=g[S+1][L],Y=g[S+1][L+1],B=g[S][L+1];(e>0||S!==0)&&(h.push(b,C,B),R+=3),(t>0||S!==r-1)&&(h.push(C,Y,B),R+=3)}c.addGroup(m,R,0),m+=R}function M(y){let U=x,R=new de,z=new P,L=0,S=y===!0?e:t,b=y===!0?1:-1;for(let Y=1;Y<=s;Y++)f.push(0,p*b,0),d.push(0,b,0),u.push(.5,.5),x++;let C=x;for(let Y=0;Y<=s;Y++){let V=Y/s*l+o,F=Math.cos(V),W=Math.sin(V);z.x=S*W,z.y=p*b,z.z=S*F,f.push(z.x,z.y,z.z),d.push(0,b,0),R.x=F*.5+.5,R.y=W*.5*b+.5,u.push(R.x,R.y),x++}for(let Y=0;Y<s;Y++){let B=U+Y,V=C+Y;y===!0?h.push(V,V+1,B):h.push(V+1,V,B),L+=3}c.addGroup(m,L,y===!0?1:2),m+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Qa=class n extends mn{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ya=new P,_a=new P,rl=new P,va=new oi,eo=class extends wt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(Ds*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],f=new Array(3),d={},u=[];for(let x=0;x<l;x+=3){a?(c[0]=a.getX(x),c[1]=a.getX(x+1),c[2]=a.getX(x+2)):(c[0]=x,c[1]=x+1,c[2]=x+2);let{a:g,b:p,c:m}=va;if(g.fromBufferAttribute(o,c[0]),p.fromBufferAttribute(o,c[1]),m.fromBufferAttribute(o,c[2]),va.getNormal(rl),f[0]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,f[1]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,f[2]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,!(f[0]===f[1]||f[1]===f[2]||f[2]===f[0]))for(let T=0;T<3;T++){let M=(T+1)%3,y=f[T],U=f[M],R=va[h[T]],z=va[h[M]],L=`${y}_${U}`,S=`${U}_${y}`;S in d&&d[S]?(rl.dot(d[S].normal)<=r&&(u.push(R.x,R.y,R.z),u.push(z.x,z.y,z.z)),d[S]=null):L in d||(d[L]={index0:c[T],index1:c[M],normal:rl.clone()})}}for(let x in d)if(d[x]){let{index0:g,index1:p}=d[x];ya.fromBufferAttribute(o,g),_a.fromBufferAttribute(o,p),u.push(ya.x,ya.y,ya.z),u.push(_a.x,_a.y,_a.z)}this.setAttribute("position",new bt(u,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},zi=class extends ja{constructor(e){super(e),this.uuid=Kn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new ja().fromJSON(s))}return this}},vy={triangulate:function(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=tf(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c,h,f,d,u;if(i&&(r=wy(n,e,r,t)),n.length>80*t){o=c=n[0],l=h=n[1];for(let x=t;x<s;x+=t)f=n[x],d=n[x+1],f<o&&(o=f),d<l&&(l=d),f>c&&(c=f),d>h&&(h=d);u=Math.max(c-o,h-l),u=u!==0?32767/u:0}return Tr(r,a,t,o,l,u,0),a}};function tf(n,e,t,i,s){let r,a;if(s===Ny(n,e,t,i)>0)for(r=e;r<t;r+=i)a=wd(r,n[r],n[r+1],a);else for(r=t-i;r>=e;r-=i)a=wd(r,n[r],n[r+1],a);return a&&po(a,a.next)&&(Rr(a),a=a.next),a}function Qi(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(po(t,t.next)||Gt(t.prev,t,t.next)===0)){if(Rr(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Tr(n,e,t,i,s,r,a){if(!n)return;!a&&r&&Py(n,i,s,r);let o=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,r?by(n,i,s,r):My(n)){e.push(l.i/t|0),e.push(n.i/t|0),e.push(c.i/t|0),Rr(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=Sy(Qi(n),e,t),Tr(n,e,t,i,s,r,2)):a===2&&Ey(n,e,t,i,s,r):Tr(Qi(n),e,t,i,s,r,1);break}}}function My(n){let e=n.prev,t=n,i=n.next;if(Gt(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,h=s<r?s<a?s:a:r<a?r:a,f=o<l?o<c?o:c:l<c?l:c,d=s>r?s>a?s:a:r>a?r:a,u=o>l?o>c?o:c:l>c?l:c,x=i.next;for(;x!==e;){if(x.x>=h&&x.x<=d&&x.y>=f&&x.y<=u&&Is(s,o,r,l,a,c,x.x,x.y)&&Gt(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function by(n,e,t,i){let s=n.prev,r=n,a=n.next;if(Gt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,f=r.y,d=a.y,u=o<l?o<c?o:c:l<c?l:c,x=h<f?h<d?h:d:f<d?f:d,g=o>l?o>c?o:c:l>c?l:c,p=h>f?h>d?h:d:f>d?f:d,m=gc(u,x,e,t,i),T=gc(g,p,e,t,i),M=n.prevZ,y=n.nextZ;for(;M&&M.z>=m&&y&&y.z<=T;){if(M.x>=u&&M.x<=g&&M.y>=x&&M.y<=p&&M!==s&&M!==a&&Is(o,h,l,f,c,d,M.x,M.y)&&Gt(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=u&&y.x<=g&&y.y>=x&&y.y<=p&&y!==s&&y!==a&&Is(o,h,l,f,c,d,y.x,y.y)&&Gt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=m;){if(M.x>=u&&M.x<=g&&M.y>=x&&M.y<=p&&M!==s&&M!==a&&Is(o,h,l,f,c,d,M.x,M.y)&&Gt(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=T;){if(y.x>=u&&y.x<=g&&y.y>=x&&y.y<=p&&y!==s&&y!==a&&Is(o,h,l,f,c,d,y.x,y.y)&&Gt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Sy(n,e,t){let i=n;do{let s=i.prev,r=i.next.next;!po(s,r)&&nf(s,i,i.next,r)&&Ar(s,r)&&Ar(r,s)&&(e.push(s.i/t|0),e.push(i.i/t|0),e.push(r.i/t|0),Rr(i),Rr(i.next),i=n=r),i=i.next}while(i!==n);return Qi(i)}function Ey(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Ly(a,o)){let l=sf(a,o);a=Qi(a,a.next),l=Qi(l,l.next),Tr(a,e,t,i,s,r,0),Tr(l,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function wy(n,e,t,i){let s=[],r,a,o,l,c;for(r=0,a=e.length;r<a;r++)o=e[r]*i,l=r<a-1?e[r+1]*i:n.length,c=tf(n,o,l,i,!1),c===c.next&&(c.steiner=!0),s.push(zy(c));for(s.sort(Ty),r=0;r<s.length;r++)t=Ay(s[r],t);return t}function Ty(n,e){return n.x-e.x}function Ay(n,e){let t=Ry(n,e);if(!t)return e;let i=sf(t,n);return Qi(i,i.next),Qi(t,t.next)}function Ry(n,e){let t=e,i=-1/0,s,r=n.x,a=n.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let d=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>i&&(i=d,s=t.x<t.next.x?t:t.next,d===r))return s}t=t.next}while(t!==e);if(!s)return null;let o=s,l=s.x,c=s.y,h=1/0,f;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&Is(a<c?r:i,a,l,c,a<c?i:r,a,t.x,t.y)&&(f=Math.abs(a-t.y)/(r-t.x),Ar(t,n)&&(f<h||f===h&&(t.x>s.x||t.x===s.x&&Cy(s,t)))&&(s=t,h=f)),t=t.next;while(t!==o);return s}function Cy(n,e){return Gt(n.prev,n,e.prev)<0&&Gt(e.next,n,n.next)<0}function Py(n,e,t,i){let s=n;do s.z===0&&(s.z=gc(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Iy(s)}function Iy(n){let e,t,i,s,r,a,o,l,c=1;do{for(t=n,n=null,r=null,a=0;t;){for(a++,i=t,o=0,e=0;e<c&&(o++,i=i.nextZ,!!i);e++);for(l=c;o>0||l>0&&i;)o!==0&&(l===0||!i||t.z<=i.z)?(s=t,t=t.nextZ,o--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;t=i}r.nextZ=null,c*=2}while(a>1);return n}function gc(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function zy(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Is(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function Ly(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Dy(n,e)&&(Ar(n,e)&&Ar(e,n)&&Uy(n,e)&&(Gt(n.prev,n,e.prev)||Gt(n,e.prev,e))||po(n,e)&&Gt(n.prev,n,n.next)>0&&Gt(e.prev,e,e.next)>0)}function Gt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function po(n,e){return n.x===e.x&&n.y===e.y}function nf(n,e,t,i){let s=ba(Gt(n,e,t)),r=ba(Gt(n,e,i)),a=ba(Gt(t,i,n)),o=ba(Gt(t,i,e));return!!(s!==r&&a!==o||s===0&&Ma(n,t,e)||r===0&&Ma(n,i,e)||a===0&&Ma(t,n,i)||o===0&&Ma(t,e,i))}function Ma(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function ba(n){return n>0?1:n<0?-1:0}function Dy(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&nf(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Ar(n,e){return Gt(n.prev,n,n.next)<0?Gt(n,e,n.next)>=0&&Gt(n,n.prev,e)>=0:Gt(n,e,n.prev)<0||Gt(n,n.next,e)<0}function Uy(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function sf(n,e){let t=new yc(n.i,n.x,n.y),i=new yc(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function wd(n,e,t,i){let s=new yc(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Rr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function yc(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Ny(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Ri=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];Td(e),Ad(i,e);let a=e.length;t.forEach(Td);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Ad(i,t[l]);let o=vy.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Td(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Ad(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var to=class n extends wt{constructor(e=new zi([new de(.5,.5),new de(-.5,.5),new de(-.5,-.5),new de(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new bt(s,3)),this.setAttribute("uv",new bt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,u=t.bevelThickness!==void 0?t.bevelThickness:.2,x=t.bevelSize!==void 0?t.bevelSize:u-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,T=t.UVGenerator!==void 0?t.UVGenerator:Oy,M,y=!1,U,R,z,L;m&&(M=m.getSpacedPoints(h),y=!0,d=!1,U=m.computeFrenetFrames(h,!1),R=new P,z=new P,L=new P),d||(p=0,u=0,x=0,g=0);let S=o.extractPoints(c),b=S.shape,C=S.holes;if(!Ri.isClockWise(b)){b=b.reverse();for(let Z=0,ie=C.length;Z<ie;Z++){let I=C[Z];Ri.isClockWise(I)&&(C[Z]=I.reverse())}}let B=Ri.triangulateShape(b,C),V=b;for(let Z=0,ie=C.length;Z<ie;Z++){let I=C[Z];b=b.concat(I)}function F(Z,ie,I){return ie||console.error("THREE.ExtrudeGeometry: vec does not exist"),Z.clone().addScaledVector(ie,I)}let W=b.length,se=B.length;function q(Z,ie,I){let Be,le,Le,_e=Z.x-ie.x,je=Z.y-ie.y,Q=I.x-Z.x,w=I.y-Z.y,_=_e*_e+je*je,X=_e*w-je*Q;if(Math.abs(X)>Number.EPSILON){let J=Math.sqrt(_),ne=Math.sqrt(Q*Q+w*w),ee=ie.x-je/J,Xe=ie.y+_e/J,Ce=I.x-w/ne,ke=I.y+Q/ne,yt=((Ce-ee)*w-(ke-Xe)*Q)/(_e*w-je*Q);Be=ee+_e*yt-Z.x,le=Xe+je*yt-Z.y;let pe=Be*Be+le*le;if(pe<=2)return new de(Be,le);Le=Math.sqrt(pe/2)}else{let J=!1;_e>Number.EPSILON?Q>Number.EPSILON&&(J=!0):_e<-Number.EPSILON?Q<-Number.EPSILON&&(J=!0):Math.sign(je)===Math.sign(w)&&(J=!0),J?(Be=-je,le=_e,Le=Math.sqrt(_)):(Be=_e,le=je,Le=Math.sqrt(_/2))}return new de(Be/Le,le/Le)}let re=[];for(let Z=0,ie=V.length,I=ie-1,Be=Z+1;Z<ie;Z++,I++,Be++)I===ie&&(I=0),Be===ie&&(Be=0),re[Z]=q(V[Z],V[I],V[Be]);let fe=[],ue,be=re.concat();for(let Z=0,ie=C.length;Z<ie;Z++){let I=C[Z];ue=[];for(let Be=0,le=I.length,Le=le-1,_e=Be+1;Be<le;Be++,Le++,_e++)Le===le&&(Le=0),_e===le&&(_e=0),ue[Be]=q(I[Be],I[Le],I[_e]);fe.push(ue),be=be.concat(ue)}for(let Z=0;Z<p;Z++){let ie=Z/p,I=u*Math.cos(ie*Math.PI/2),Be=x*Math.sin(ie*Math.PI/2)+g;for(let le=0,Le=V.length;le<Le;le++){let _e=F(V[le],re[le],Be);he(_e.x,_e.y,-I)}for(let le=0,Le=C.length;le<Le;le++){let _e=C[le];ue=fe[le];for(let je=0,Q=_e.length;je<Q;je++){let w=F(_e[je],ue[je],Be);he(w.x,w.y,-I)}}}let Ye=x+g;for(let Z=0;Z<W;Z++){let ie=d?F(b[Z],be[Z],Ye):b[Z];y?(z.copy(U.normals[0]).multiplyScalar(ie.x),R.copy(U.binormals[0]).multiplyScalar(ie.y),L.copy(M[0]).add(z).add(R),he(L.x,L.y,L.z)):he(ie.x,ie.y,0)}for(let Z=1;Z<=h;Z++)for(let ie=0;ie<W;ie++){let I=d?F(b[ie],be[ie],Ye):b[ie];y?(z.copy(U.normals[Z]).multiplyScalar(I.x),R.copy(U.binormals[Z]).multiplyScalar(I.y),L.copy(M[Z]).add(z).add(R),he(L.x,L.y,L.z)):he(I.x,I.y,f/h*Z)}for(let Z=p-1;Z>=0;Z--){let ie=Z/p,I=u*Math.cos(ie*Math.PI/2),Be=x*Math.sin(ie*Math.PI/2)+g;for(let le=0,Le=V.length;le<Le;le++){let _e=F(V[le],re[le],Be);he(_e.x,_e.y,f+I)}for(let le=0,Le=C.length;le<Le;le++){let _e=C[le];ue=fe[le];for(let je=0,Q=_e.length;je<Q;je++){let w=F(_e[je],ue[je],Be);y?he(w.x,w.y+M[h-1].y,M[h-1].x+I):he(w.x,w.y,f+I)}}}$(),oe();function $(){let Z=s.length/3;if(d){let ie=0,I=W*ie;for(let Be=0;Be<se;Be++){let le=B[Be];We(le[2]+I,le[1]+I,le[0]+I)}ie=h+p*2,I=W*ie;for(let Be=0;Be<se;Be++){let le=B[Be];We(le[0]+I,le[1]+I,le[2]+I)}}else{for(let ie=0;ie<se;ie++){let I=B[ie];We(I[2],I[1],I[0])}for(let ie=0;ie<se;ie++){let I=B[ie];We(I[0]+W*h,I[1]+W*h,I[2]+W*h)}}i.addGroup(Z,s.length/3-Z,0)}function oe(){let Z=s.length/3,ie=0;Ee(V,ie),ie+=V.length;for(let I=0,Be=C.length;I<Be;I++){let le=C[I];Ee(le,ie),ie+=le.length}i.addGroup(Z,s.length/3-Z,1)}function Ee(Z,ie){let I=Z.length;for(;--I>=0;){let Be=I,le=I-1;le<0&&(le=Z.length-1);for(let Le=0,_e=h+p*2;Le<_e;Le++){let je=W*Le,Q=W*(Le+1),w=ie+Be+je,_=ie+le+je,X=ie+le+Q,J=ie+Be+Q;Ke(w,_,X,J)}}}function he(Z,ie,I){l.push(Z),l.push(ie),l.push(I)}function We(Z,ie,I){Ze(Z),Ze(ie),Ze(I);let Be=s.length/3,le=T.generateTopUV(i,s,Be-3,Be-2,Be-1);nt(le[0]),nt(le[1]),nt(le[2])}function Ke(Z,ie,I,Be){Ze(Z),Ze(ie),Ze(Be),Ze(ie),Ze(I),Ze(Be);let le=s.length/3,Le=T.generateSideWallUV(i,s,le-6,le-3,le-2,le-1);nt(Le[0]),nt(Le[1]),nt(Le[3]),nt(Le[1]),nt(Le[2]),nt(Le[3])}function Ze(Z){s.push(l[Z*3+0]),s.push(l[Z*3+1]),s.push(l[Z*3+2])}function nt(Z){r.push(Z.x),r.push(Z.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Fy(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Ka[s.type]().fromJSON(s)),new n(i,e.options)}},Oy={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],h=e[s*3+1];return[new de(r,a),new de(o,l),new de(c,h)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],h=e[i*3+1],f=e[i*3+2],d=e[s*3],u=e[s*3+1],x=e[s*3+2],g=e[r*3],p=e[r*3+1],m=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new de(a,1-l),new de(c,1-f),new de(d,1-x),new de(g,1-m)]:[new de(o,1-l),new de(h,1-f),new de(u,1-x),new de(p,1-m)]}};function Fy(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var no=class n extends wt{constructor(e=new zi([new de(0,.5),new de(-.5,-.5),new de(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new bt(s,3)),this.setAttribute("normal",new bt(r,3)),this.setAttribute("uv",new bt(a,2));function c(h){let f=s.length/3,d=h.extractPoints(t),u=d.shape,x=d.holes;Ri.isClockWise(u)===!1&&(u=u.reverse());for(let p=0,m=x.length;p<m;p++){let T=x[p];Ri.isClockWise(T)===!0&&(x[p]=T.reverse())}let g=Ri.triangulateShape(u,x);for(let p=0,m=x.length;p<m;p++){let T=x[p];u=u.concat(T)}for(let p=0,m=u.length;p<m;p++){let T=u[p];s.push(T.x,T.y,0),r.push(0,0,1),a.push(T.x,T.y)}for(let p=0,m=g.length;p<m;p++){let T=g[p],M=T[0]+f,y=T[1]+f,U=T[2]+f;i.push(M,y,U),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return By(t,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];i.push(a)}return new n(i,e.curveSegments)}};function By(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}var Ys=class n extends wt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new P,d=new P,u=[],x=[],g=[],p=[];for(let m=0;m<=i;m++){let T=[],M=m/i,y=0;m===0&&a===0?y=.5/t:m===i&&l===Math.PI&&(y=-.5/t);for(let U=0;U<=t;U++){let R=U/t;f.x=-e*Math.cos(s+R*r)*Math.sin(a+M*o),f.y=e*Math.cos(a+M*o),f.z=e*Math.sin(s+R*r)*Math.sin(a+M*o),x.push(f.x,f.y,f.z),d.copy(f).normalize(),g.push(d.x,d.y,d.z),p.push(R+y,1-M),T.push(c++)}h.push(T)}for(let m=0;m<i;m++)for(let T=0;T<t;T++){let M=h[m][T+1],y=h[m][T],U=h[m+1][T],R=h[m+1][T+1];(m!==0||a>0)&&u.push(M,y,R),(m!==i-1||l<Math.PI)&&u.push(y,U,R)}this.setIndex(u),this.setAttribute("position",new bt(x,3)),this.setAttribute("normal",new bt(g,3)),this.setAttribute("uv",new bt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var qs=class n extends wt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let a=[],o=[],l=[],c=[],h=new P,f=new P,d=new P;for(let u=0;u<=i;u++)for(let x=0;x<=s;x++){let g=x/s*r,p=u/i*Math.PI*2;f.x=(e+t*Math.cos(p))*Math.cos(g),f.y=(e+t*Math.cos(p))*Math.sin(g),f.z=t*Math.sin(p),o.push(f.x,f.y,f.z),h.x=e*Math.cos(g),h.y=e*Math.sin(g),d.subVectors(f,h).normalize(),l.push(d.x,d.y,d.z),c.push(x/s),c.push(u/i)}for(let u=1;u<=i;u++)for(let x=1;x<=s;x++){let g=(s+1)*u+x-1,p=(s+1)*(u-1)+x-1,m=(s+1)*(u-1)+x,T=(s+1)*u+x;a.push(g,p,T),a.push(p,m,T)}this.setIndex(a),this.setAttribute("position",new bt(o,3)),this.setAttribute("normal",new bt(l,3)),this.setAttribute("uv",new bt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var io=class n extends wt{constructor(e=new Xs(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new P,l=new P,c=new de,h=new P,f=[],d=[],u=[],x=[];g(),this.setIndex(x),this.setAttribute("position",new bt(f,3)),this.setAttribute("normal",new bt(d,3)),this.setAttribute("uv",new bt(u,2));function g(){for(let M=0;M<t;M++)p(M);p(r===!1?t:0),T(),m()}function p(M){h=e.getPointAt(M/t,h);let y=a.normals[M],U=a.binormals[M];for(let R=0;R<=s;R++){let z=R/s*Math.PI*2,L=Math.sin(z),S=-Math.cos(z);l.x=S*y.x+L*U.x,l.y=S*y.y+L*U.y,l.z=S*y.z+L*U.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,f.push(o.x,o.y,o.z)}}function m(){for(let M=1;M<=t;M++)for(let y=1;y<=s;y++){let U=(s+1)*(M-1)+(y-1),R=(s+1)*M+(y-1),z=(s+1)*M+y,L=(s+1)*(M-1)+y;x.push(U,R,L),x.push(R,z,L)}}function T(){for(let M=0;M<=t;M++)for(let y=0;y<=s;y++)c.x=M/t,c.y=y/s,u.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Ka[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var so=class extends jn{static get type(){return"MeshToonMaterial"}constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.color=new lt(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gd,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};function Sa(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function ky(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Zs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},_c=class extends Zs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:yh,endingEnd:yh}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case _h:r=e,o=2*t-i;break;case vh:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case _h:a=e,l=2*i-t;break;case vh:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,u=this._weightNext,x=(i-t)/(s-t),g=x*x,p=g*x,m=-d*p+2*d*g-d*x,T=(1+d)*p+(-1.5-2*d)*g+(-.5+d)*x+1,M=(-1-u)*p+(1.5+u)*g+.5*x,y=u*p-u*g;for(let U=0;U!==o;++U)r[U]=m*a[h+U]+T*a[c+U]+M*a[l+U]+y*a[f+U];return r}},vc=class extends Zs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(s-t),f=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*f+a[l+d]*h;return r}},Mc=class extends Zs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Yn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Sa(t,this.TimeBufferType),this.values=Sa(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Sa(e.times,Array),values:Sa(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Mc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new vc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new _c(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ca:t=this.InterpolantFactoryMethodDiscrete;break;case Yl:t=this.InterpolantFactoryMethodLinear;break;case Ao:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ca;case this.InterpolantFactoryMethodLinear:return Yl;case this.InterpolantFactoryMethodSmooth:return Ao}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&ky(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ao,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let f=o*i,d=f-i,u=f+i;for(let x=0;x!==i;++x){let g=t[f+x];if(g!==t[d+x]||g!==t[u+x]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*i,d=a*i;for(let u=0;u!==i;++u)t[d+u]=t[f+u]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Yn.prototype.TimeBufferType=Float32Array;Yn.prototype.ValueBufferType=Float32Array;Yn.prototype.DefaultInterpolation=Yl;var es=class extends Yn{constructor(e,t,i){super(e,t,i)}};es.prototype.ValueTypeName="bool";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=Ca;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;var bc=class extends Yn{};bc.prototype.ValueTypeName="color";var Sc=class extends Yn{};Sc.prototype.ValueTypeName="number";var Ec=class extends Zs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Xn.slerpFlat(r,0,a,c-o,a,c,l);return r}},ro=class extends Yn{InterpolantFactoryMethodLinear(e){return new Ec(this.times,this.values,this.getValueSize(),e)}};ro.prototype.ValueTypeName="quaternion";ro.prototype.InterpolantFactoryMethodSmooth=void 0;var ts=class extends Yn{constructor(e,t,i){super(e,t,i)}};ts.prototype.ValueTypeName="string";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=Ca;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;var wc=class extends Yn{};wc.prototype.ValueTypeName="vector";var Tc=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=c.length;f<d;f+=2){let u=c[f],x=c[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return x}return null}}},Hy=new Tc,Ac=class{constructor(e){this.manager=e!==void 0?e:Hy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Ac.DEFAULT_MATERIAL_NAME="__DEFAULT";var $s=class extends Xt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new lt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ao=class extends $s{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new lt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},al=new Et,Rd=new P,Cd=new P,Cr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new de(512,512),this.map=null,this.mapPass=null,this.matrix=new Et,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _r,this._frameExtents=new de(1,1),this._viewportCount=1,this._viewports=[new Tt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Rd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Rd),Cd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Cd),t.updateMatrixWorld(),al.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(al),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(al)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Rc=class extends Cr{constructor(){super(new Jt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,i=Vs*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},oo=class extends $s{constructor(e,t,i=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.target=new Xt,this.distance=i,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Rc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Pd=new Et,dr=new P,ol=new P,Cc=class extends Cr{constructor(){super(new Jt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new de(4,2),this._viewportCount=6,this._viewports=[new Tt(2,1,1,1),new Tt(0,1,1,1),new Tt(3,1,1,1),new Tt(1,1,1,1),new Tt(3,0,1,1),new Tt(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),dr.setFromMatrixPosition(e.matrixWorld),i.position.copy(dr),ol.copy(i.position),ol.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(ol),i.updateMatrixWorld(),s.makeTranslation(-dr.x,-dr.y,-dr.z),Pd.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Pd)}},Js=class extends $s{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Cc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Pc=class extends Cr{constructor(){super(new Ba(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Pr=class extends $s{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.target=new Xt,this.shadow=new Pc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Xc="\\[\\]\\.:\\/",Vy=new RegExp("["+Xc+"]","g"),Yc="[^"+Xc+"]",Gy="[^"+Xc.replace("\\.","")+"]",Wy=/((?:WC+[\/:])*)/.source.replace("WC",Yc),Xy=/(WCOD+)?/.source.replace("WCOD",Gy),Yy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Yc),qy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Yc),Zy=new RegExp("^"+Wy+Xy+Yy+qy+"$"),$y=["material","materials","bones","map"],Ic=class{constructor(e,t,i){let s=i||kt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},kt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Vy,"")}static parseTrackName(e){let t=Zy.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);$y.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};kt.Composite=Ic;kt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};kt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};kt.prototype.GetterByBindingType=[kt.prototype._getValue_direct,kt.prototype._getValue_array,kt.prototype._getValue_arrayElement,kt.prototype._getValue_toArray];kt.prototype.SetterByBindingTypeAndVersioning=[[kt.prototype._setValue_direct,kt.prototype._setValue_direct_setNeedsUpdate,kt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_array,kt.prototype._setValue_array_setNeedsUpdate,kt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_arrayElement,kt.prototype._setValue_arrayElement_setNeedsUpdate,kt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_fromArray,kt.prototype._setValue_fromArray_setNeedsUpdate,kt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var A1=new Float32Array(1);var Ir=class{constructor(e=1,t=0,i=0){return this.radius=e,this.phi=t,this.theta=i,this}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(on(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var lo=class extends fi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:zc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=zc);var rf={type:"change"},Zc={type:"start"},of={type:"end"},mo=new Ki,af=new Rn,Jy=Math.cos(70*Xd.DEG2RAD),Qt=new P,Sn=2*Math.PI,zt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},qc=1e-6,xo=class extends lo{constructor(e,t=null){super(e,t),this.state=zt.NONE,this.enabled=!0,this.target=new P,this.cursor=new P,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ns.ROTATE,MIDDLE:ns.DOLLY,RIGHT:ns.PAN},this.touches={ONE:is.ROTATE,TWO:is.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new P,this._lastQuaternion=new Xn,this._lastTargetPosition=new P,this._quat=new Xn().setFromUnitVectors(e.up,new P(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ir,this._sphericalDelta=new Ir,this._scale=1,this._panOffset=new P,this._rotateStart=new de,this._rotateEnd=new de,this._rotateDelta=new de,this._panStart=new de,this._panEnd=new de,this._panDelta=new de,this._dollyStart=new de,this._dollyEnd=new de,this._dollyDelta=new de,this._dollyDirection=new P,this._mouse=new de,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=jy.bind(this),this._onPointerDown=Ky.bind(this),this._onPointerUp=Qy.bind(this),this._onContextMenu=a1.bind(this),this._onMouseWheel=n1.bind(this),this._onKeyDown=i1.bind(this),this._onTouchStart=s1.bind(this),this._onTouchMove=r1.bind(this),this._onMouseDown=e1.bind(this),this._onMouseMove=t1.bind(this),this._interceptControlDown=o1.bind(this),this._interceptControlUp=l1.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(rf),this.update(),this.state=zt.NONE}update(e=null){let t=this.object.position;Qt.copy(t).sub(this.target),Qt.applyQuaternion(this._quat),this._spherical.setFromVector3(Qt),this.autoRotate&&this.state===zt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=Sn:i>Math.PI&&(i-=Sn),s<-Math.PI?s+=Sn:s>Math.PI&&(s-=Sn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Qt.setFromSpherical(this._spherical),Qt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Qt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=Qt.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new P(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new P(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Qt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(mo.origin.copy(this.object.position),mo.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(mo.direction))<Jy?this.object.lookAt(this.target):(af.setFromNormalAndCoplanarPoint(this.object.up,this.target),mo.intersectPlane(af,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>qc||8*(1-this._lastQuaternion.dot(this.object.quaternion))>qc||this._lastTargetPosition.distanceToSquared(this.target)>qc?(this.dispatchEvent(rf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Sn/60*this.autoRotateSpeed*e:Sn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Qt.setFromMatrixColumn(t,0),Qt.multiplyScalar(-e),this._panOffset.add(Qt)}_panUp(e,t){this.screenSpacePanning===!0?Qt.setFromMatrixColumn(t,1):(Qt.setFromMatrixColumn(t,0),Qt.crossVectors(this.object.up,Qt)),Qt.multiplyScalar(e),this._panOffset.add(Qt)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Qt.copy(s).sub(this.target);let r=Qt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/i.clientHeight,this.object.matrix),this._panUp(2*t*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=e-i.left,r=t-i.top,a=i.width,o=i.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Sn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Sn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(Sn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-Sn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(Sn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-Sn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(i,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),r=.5*(e.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Sn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Sn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new de,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function Ky(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function jy(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function Qy(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(of),this.state=zt.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function e1(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case ns.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=zt.DOLLY;break;case ns.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=zt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=zt.ROTATE}break;case ns.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=zt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=zt.PAN}break;default:this.state=zt.NONE}this.state!==zt.NONE&&this.dispatchEvent(Zc)}function t1(n){switch(this.state){case zt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case zt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case zt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function n1(n){this.enabled===!1||this.enableZoom===!1||this.state!==zt.NONE||(n.preventDefault(),this.dispatchEvent(Zc),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(of))}function i1(n){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(n)}function s1(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case is.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=zt.TOUCH_ROTATE;break;case is.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=zt.TOUCH_PAN;break;default:this.state=zt.NONE}break;case 2:switch(this.touches.TWO){case is.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=zt.TOUCH_DOLLY_PAN;break;case is.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=zt.TOUCH_DOLLY_ROTATE;break;default:this.state=zt.NONE}break;default:this.state=zt.NONE}this.state!==zt.NONE&&this.dispatchEvent(Zc)}function r1(n){switch(this._trackPointer(n),this.state){case zt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case zt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case zt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case zt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=zt.NONE}}function a1(n){this.enabled!==!1&&n.preventDefault()}function o1(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function l1(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var jc={value:0},rs=1187121,as='"Yu Gothic", "Yu Gothic UI", "Meiryo", "Microsoft YaHei", "SimHei", sans-serif',lf=new Uint8Array([0,0,0,0,96,140,196,255]),Lr=new Mr(lf,lf.length,1,zr);Lr.minFilter=un;Lr.magFilter=un;Lr.generateMipmaps=!1;Lr.needsUpdate=!0;var $c=new Map;function A(n,e={}){if(n===void 0)throw new Error("toon(): color is undefined");let{cache:t,...i}=e,s=t===!1||i.map?null:`T:${n}:${i.emissive??0}:${i.emissiveIntensity??1}:${i.transparent?1:0}:${i.opacity??1}:${i.side??0}:${i.flatShading?1:0}`;if(s&&$c.has(s))return $c.get(s);let r=new so({color:n,gradientMap:Lr,...i});return s&&$c.set(s,r),r}function ut(n,e={}){return new Fe({color:n,...e})}var Jc=new Map;function _o(n=rs){return Jc.has(n)||Jc.set(n,new Fe({color:n,side:ln,toneMapped:!1})),Jc.get(n)}var Kc=new Map;function c1(n=rs,e=.7){let t=`${n}:${e}`;return Kc.has(t)||Kc.set(t,new gi({color:n,transparent:!0,opacity:e,depthWrite:!1,toneMapped:!1})),Kc.get(t)}function Qc(n,e={}){let t=e.threshold??30,i=new eo(n.geometry,t),s=new Ii(i,c1(e.edgeColor??rs,e.edgeOpacity??.68));return s.castShadow=!1,s.receiveShadow=!1,s.raycast=()=>{},s.renderOrder=2,n.add(s),s}function Dr(n,e){return n.position.set(e.x??0,e.y??0,e.z??0),e.rx&&(n.rotation.x=e.rx),e.ry&&(n.rotation.y=e.ry),e.rz&&(n.rotation.z=e.rz),e.scale!==void 0&&(Array.isArray(e.scale)?n.scale.set(...e.scale):n.scale.setScalar(e.scale)),n.castShadow=e.cast??!0,n.receiveShadow=e.receive??!0,e.parent&&e.parent.add(n),n}function qn(n,e,t={}){let i=new it(n,e);if(t.hull){let s=new it(n,_o(t.outlineColor??rs)),r=t.hull;Array.isArray(r)?s.scale.set(...r):s.scale.setScalar(r),s.castShadow=!1,s.receiveShadow=!1,s.raycast=()=>{},i.add(s)}return t.edge&&Qc(i,{threshold:t.edgeThreshold??30,edgeColor:t.edgeColor,edgeOpacity:t.edgeOpacity}),Dr(i,t)}function E(n,e,t,i,s={}){let r=new it(new Pi(n,e,t),i);return s.edge!==!1&&Qc(r,{threshold:s.edgeThreshold??28,edgeColor:s.edgeColor,edgeOpacity:s.edgeOpacity??.62}),Dr(r,s)}function Re(n,e,t,i={}){let s=new it(new In(n,e),t);return s.castShadow=!1,s.receiveShadow=i.receive??!1,Dr(s,{...i,cast:!1,edge:!1})}function Ne(n,e,t,i,s={}){let r=new mn(n,e,t,s.seg??14,1,s.open??!1),a=new it(r,i);if(s.hull){let o=s.hull,l=new it(r,_o(s.outlineColor??rs));Array.isArray(o)?l.scale.set(...o):l.scale.setScalar(o),l.castShadow=!1,l.raycast=()=>{},a.add(l)}return s.edge&&Qc(a,{threshold:s.edgeThreshold??40,edgeOpacity:s.edgeOpacity??.55}),Dr(a,s)}function Yt(n,e,t={}){let i=new Ys(n,t.seg??14,t.rings??10);return qn(i,e,t)}function en(n,e,t,i={}){let s=new qs(n,e,i.radialSeg??7,i.tubularSeg??22,i.arc??Math.PI*2),r=new it(s,t);if(i.hull){let a=i.hull,o=new it(s,_o(i.outlineColor??rs));Array.isArray(a)?o.scale.set(...a):o.scale.setScalar(a),o.castShadow=!1,o.raycast=()=>{},r.add(o)}return Dr(r,i)}function pt(n,e,t,i,s={}){let r=new P(...n),o=new P(...e).clone().sub(r),l=o.length(),c=new mn(s.rTop??t,s.rBottom??t,l,s.seg??8,1,!1),h=new it(c,i);if(h.position.copy(r).addScaledVector(o,.5),h.quaternion.setFromUnitVectors(new P(0,1,0),o.normalize()),s.hull){let f=typeof s.hull=="number"?[s.hull,1.006,s.hull]:s.hull,d=new it(c,_o(s.outlineColor??rs));d.scale.set(...f),d.castShadow=!1,d.raycast=()=>{},h.add(d)}return h.castShadow=s.cast??!0,h.receiveShadow=s.receive??!0,s.parent&&s.parent.add(h),h}function rt(n,e,t,i={}){let s=document.createElement("canvas");s.width=n,s.height=e;let r=s.getContext("2d");t(r,n,e);let a=new Ws(s);return a.colorSpace=fn,a.anisotropy=8,i.repeat&&(a.wrapS=a.wrapT=Cn,a.repeat.set(i.repeat[0],i.repeat[1])),i.clamp&&(a.wrapS=a.wrapT=li),a}function vo(n,e,t){let i=n.clone();return i.wrapS=i.wrapT=Cn,i.repeat.set(e,t),i.needsUpdate=!0,i}function st(n,e,t,i,s,r){let a=Math.min(r,i/2,s/2);n.beginPath(),n.moveTo(e+a,t),n.arcTo(e+i,t,e+i,t+s,a),n.arcTo(e+i,t+s,e,t+s,a),n.arcTo(e,t+s,e,t,a),n.arcTo(e,t,e+i,t,a),n.closePath()}function Di(n,e,t,i,s){n.save(),n.fillStyle=s,n.beginPath(),n.moveTo(e,t-i*1.55),n.bezierCurveTo(e+i*.35,t-i*.7,e+i,t-i*.15,e+i,t+i*.35),n.arc(e,t+i*.35,i,0,Math.PI),n.bezierCurveTo(e-i,t-i*.15,e-i*.35,t-i*.7,e,t-i*1.55),n.fill(),n.restore()}function h1(n,e,t,i,s,r="left"){let a=[...e],o=0;for(let h of a)o+=n.measureText(h).width+s;o-=s;let l=r==="center"?t-o/2:r==="right"?t-o:t,c=n.textAlign;n.textAlign="left";for(let h of a)n.fillText(h,l,i),l+=n.measureText(h).width+s;n.textAlign=c}function ge(n,e,t,i,s={}){n.save(),n.font=`${s.weight??700} ${s.size??40}px ${s.font??as}`,n.fillStyle=s.color??"#ffffff",n.textAlign=s.align??"left",n.textBaseline=s.baseline??"middle",s.stroke&&(n.lineWidth=s.strokeWidth??6,n.strokeStyle=s.stroke,n.lineJoin="round",n.strokeText(e,t,i)),s.spacing?h1(n,e,t,i,s.spacing,s.align??"left"):n.fillText(e,t,i),n.restore()}function En(n){let e=n>>>0;return()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var go=null;function eh(){return go||(go=rt(256,256,(n,e,t)=>{let i=n.createRadialGradient(e/2,t/2,0,e/2,t/2,e/2);i.addColorStop(0,"rgba(255,255,255,1)"),i.addColorStop(.18,"rgba(255,255,255,.72)"),i.addColorStop(.45,"rgba(255,255,255,.22)"),i.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=i,n.fillRect(0,0,e,t)}),go.colorSpace=Dn),go}function Bt(n,e,t,i,s,r=16767392,a=.5){let o=new mi({map:eh(),color:r,transparent:!0,opacity:a,blending:pn,depthWrite:!1,toneMapped:!1}),l=new xi(o);l.position.set(e,t,i);let c=Array.isArray(s)?s[0]:s,h=Array.isArray(s)?s[1]:s;return l.scale.set(c,h,1),l.renderOrder=18,n.add(l),l}function Mo(n={}){return new qt({transparent:!0,depthWrite:!1,side:Vt,uniforms:{uTime:jc,uOpacity:{value:n.opacity??1},uCols:{value:n.cols??5},uTint:{value:new lt(n.tint??12180735)},uFlip:{value:n.flip?-1:1}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      precision highp float;
      varying vec2 vUv;
      uniform float uTime, uOpacity, uCols, uFlip;
      uniform vec3 uTint;
      float hash(float n) { return fract(sin(n * 127.1 + 311.7) * 43758.5453123); }
      void main() {
        vec2 uv = vUv;
        float alpha = 0.035;
        // soft diagonal reflections of the night sky
        float band = abs(fract(uv.x * 0.82 + uv.y * 0.34 + 0.18) - 0.5);
        alpha += smoothstep(0.18, 0.0, band) * 0.055;
        float band2 = abs(fract(uv.x * 1.35 - uv.y * 0.25 + 0.62) - 0.5);
        alpha += smoothstep(0.09, 0.0, band2) * 0.035;

        // beaded droplets resting on the pane
        vec2 grid = vec2(uv.x * 14.0, uv.y * 10.0);
        vec2 id = floor(grid);
        vec2 f = fract(grid) - 0.5;
        float rnd = hash(id.x * 3.17 + id.y * 17.13);
        float rad = 0.08 + 0.14 * hash(id.x * 7.9 + id.y * 2.3);
        float bead = smoothstep(rad, rad * 0.45, length(f * vec2(1.0, 0.82))) * step(0.58, rnd);
        alpha += bead * 0.22;

        // columns of running droplets
        float colF = uv.x * uCols * uFlip;
        float ci = floor(colF);
        float cx = fract(colF) - 0.5;
        float h = hash(ci + 1.37);
        float h2 = hash(ci * 2.71 + 5.13);
        float speed = 0.036 + 0.095 * h2;
        float yy = uv.y * 1.45 + uTime * speed + h * 4.0;
        float cyc = fract(yy);
        float wob = sin(uv.y * 16.0 + h * 6.283) * 0.045 + sin(uv.y * 41.0 + ci) * 0.018;
        float sw = 0.032 + 0.04 * h2;
        float sx = smoothstep(sw, 0.0, abs(cx - wob));
        float along = smoothstep(0.0, 0.09, cyc) * smoothstep(0.72, 0.12, cyc);
        float gate = step(0.24, h);
        float streak = sx * along * gate;
        float head = smoothstep(0.055, 0.0, cyc) * smoothstep(sw * 1.7, 0.0, abs(cx - wob)) * gate;
        alpha += streak * 0.27 + head * 0.28;

        vec3 col = mix(uTint, vec3(1.0), clamp(head * 0.8 + bead * 0.6, 0.0, 1.0));
        gl_FragColor = vec4(col, clamp(alpha * uOpacity, 0.0, 0.85));
        #include <colorspace_fragment>
      }
    `})}var yo=class{constructor(){this.boxes=new Map,this.cyls=new Map}addBox(e,t,i,s,r,a,o,l=0,c=.16){let h=`${o}|${c}`;this.boxes.has(h)||this.boxes.set(h,{color:o,glow:c,items:[]}),this.boxes.get(h).items.push([e,t,i,s,r,a,l])}addCyl(e,t,i,s,r,a,o=.16){let l=`${a}|${o}`;this.cyls.has(l)||this.cyls.set(l,{color:a,glow:o,items:[]}),this.cyls.get(l).items.push([e,t,i,s,r])}build(e){let t=new Xt;for(let{color:i,glow:s,items:r}of this.boxes.values()){let a=A(i,{emissive:i,emissiveIntensity:s,cache:!1}),o=new Pi(1,1,1),l=new Sr(o,a,r.length);r.forEach((c,h)=>{t.position.set(c[0],c[1],c[2]),t.rotation.set(0,c[6]||0,0),t.scale.set(c[3],c[4],c[5]),t.updateMatrix(),l.setMatrixAt(h,t.matrix)}),l.instanceMatrix.needsUpdate=!0,l.castShadow=!1,l.receiveShadow=!0,l.frustumCulled=!1,e.add(l)}for(let{color:i,glow:s,items:r}of this.cyls.values()){let a=A(i,{emissive:i,emissiveIntensity:s,cache:!1}),o=new mn(.5,.5,1,10,1),l=new Sr(o,a,r.length);r.forEach((c,h)=>{t.position.set(c[0],c[1],c[2]),t.rotation.set(0,0,0),t.scale.set(c[3]*2,c[4],c[3]*2),t.updateMatrix(),l.setMatrixAt(h,t.matrix)}),l.instanceMatrix.needsUpdate=!0,l.castShadow=!1,l.receiveShadow=!0,l.frustumCulled=!1,e.add(l)}}};function cf(n,e,t,i,s,r){let a=new In(n,e),o=a.attributes.uv,l=s/t,c=(s+1)/t,h=1-r/i,f=1-(r+1)/i;for(let d=0;d<o.count;d++)o.setXY(d,l+o.getX(d)*(c-l),f+o.getY(d)*(h-f));return o.needsUpdate=!0,a}var Pt={x:2.9,z:2.9,r:1.38},N={x0:-4.6,x1:1.72,z0:-6.4,z1:.97,ix0:-4.46,ix1:1.58,iz0:-6.25,iz1:.85,floor:.3,ceil:2.88,roof:3.45,glassY0:.62,glassY1:2.5},os={x0:-9,x1:-5.8,z0:-6.6,z1:.97,top:2.9,ridge:3.72};var Ot={x0:-.36,x1:1.14,cx:.39,z:1.02,top:2.46},Ur=[[-2.55,4.25,1.45,.58,.1],[.55,6.1,.95,.42,-.16],[-6.6,7.45,1.5,.68,.1],[4.05,6.75,1.15,.5,.05],[-.5,7.62,.85,.34,-.1],[5.3,4.08,.88,.38,.22],[4.65,-.6,.7,1.1,.06],[6.95,-5.35,.76,1.35,.1],[4.95,-4,.62,.78,-.1],[7.15,.05,.68,.55,.2],[-.95,2.28,.55,.19,.05],[1.55,2.36,.36,.16,.35],[-3.25,2.28,.6,.2,-.06],[-5.2,1.95,.36,.2,0],[-1.15,1.93,.42,.16,.04]];var hf=()=>rt(512,512,(n,e,t)=>{let i=En(11),s=4,r=e/s;n.fillStyle="#52647e",n.fillRect(0,0,e,t);for(let a=0;a<s;a++)for(let o=0;o<s;o++){let l=126+Math.floor(i()*16);n.fillStyle=`rgb(${l-8},${l},${l+18})`,n.fillRect(o*r+3,a*r+3,r-6,r-6),n.fillStyle="rgba(255,255,255,.10)",n.fillRect(o*r+5,a*r+5,r-10,3);for(let c=0;c<10;c++){n.fillStyle=`rgba(40,60,90,${.02+i()*.035})`;let h=o*r+8+i()*(r-16),f=a*r+8+i()*(r-16);n.fillRect(h,f,2+i()*6,2)}}n.strokeStyle="rgba(40,62,92,.20)",n.lineWidth=4,n.strokeRect(2,2,e-4,t-4)}),df=()=>rt(512,512,(n,e,t)=>{let s=e/4,r=En(21);n.fillStyle="#b9966c",n.fillRect(0,0,e,t);for(let a=0;a<4;a++)for(let o=0;o<4;o++){let l=(o+a)%2===0;n.fillStyle=l?"#e8ca98":"#dfbd8a",n.fillRect(o*s+2,a*s+2,s-4,s-4),n.fillStyle="rgba(255,255,255,.16)",n.fillRect(o*s+5,a*s+5,s-10,2);for(let c=0;c<6;c++)n.fillStyle=`rgba(140,105,70,${.02+r()*.035})`,n.fillRect(o*s+10+r()*(s-20),a*s+10+r()*(s-20),6+r()*18,1.5)}}),ff=()=>rt(512,512,(n,e,t)=>{let i=En(31),s=n.createLinearGradient(0,0,e,t);s.addColorStop(0,"#1a283d"),s.addColorStop(.5,"#162235"),s.addColorStop(1,"#1d2c42"),n.fillStyle=s,n.fillRect(0,0,e,t);for(let r=0;r<9e3;r++){let a=i()*e,o=i()*t,l=.4+i()*1.4,c=i()>.5;n.fillStyle=c?`rgba(160,190,225,${.025+i()*.05})`:`rgba(5,10,20,${.05+i()*.08})`,n.fillRect(a,o,l,l)}n.strokeStyle="rgba(110,140,180,.10)",n.lineWidth=2,n.beginPath(),n.moveTo(40,110),n.lineTo(190,118),n.lineTo(250,180),n.lineTo(420,190),n.stroke(),n.beginPath(),n.moveTo(300,400),n.lineTo(340,512),n.stroke()}),uf=()=>rt(512,512,(n,e,t)=>{let i=En(41);n.fillStyle="#2f3c4f",n.fillRect(0,0,e,t);let s=8,r=t/s;for(let a=0;a<s;a++){let o=a%2*-40;for(;o<e;){let l=65+Math.floor(i()*55),c=62+Math.floor(i()*18);n.fillStyle=`rgb(${c-8},${c+2},${c+16})`,st(n,o+2,a*r+2,l-4,r-4,5),n.fill(),n.fillStyle="rgba(200,225,255,.07)",n.fillRect(o+6,a*r+4,l-12,3),o+=l}}for(let a=0;a<14;a++)n.fillStyle="rgba(70,120,95,.10)",n.beginPath(),n.ellipse(i()*e,i()*t,10+i()*30,4+i()*10,i()*3,0,7),n.fill()}),pf=()=>rt(256,256,(n,e,t)=>{n.fillStyle="#e2b243",n.fillRect(0,0,e,t),n.strokeStyle="rgba(120,84,20,.35)",n.lineWidth=3,n.strokeRect(1.5,1.5,e-3,t-3);for(let i=0;i<4;i++)for(let s=0;s<4;s++){let r=32+s*64,a=32+i*64;n.fillStyle="rgba(120,82,12,.35)",n.beginPath(),n.arc(r+2,a+3,15,0,7),n.fill(),n.fillStyle="#f4cc62",n.beginPath(),n.arc(r,a,14.5,0,7),n.fill(),n.fillStyle="rgba(255,246,200,.7)",n.beginPath(),n.arc(r-4,a-5,5,0,7),n.fill()}}),mf=()=>rt(256,512,(n,e,t)=>{n.fillStyle="#586a80",n.fillRect(0,0,e,t);let i=26,s=t/i;for(let a=0;a<i;a++){let o=n.createLinearGradient(0,a*s,0,(a+1)*s);o.addColorStop(0,"#33455c"),o.addColorStop(.25,"#7a8da3"),o.addColorStop(.55,"#61758d"),o.addColorStop(1,"#2d3c52"),n.fillStyle=o,n.fillRect(0,a*s,e,s-2)}let r=En(51);for(let a=0;a<30;a++)n.fillStyle=`rgba(210,225,245,${.03+r()*.05})`,n.fillRect(r()*e,r()*t,8+r()*30,2)}),xf=()=>rt(256,256,(n,e,t)=>{let i=["#e9e3cd","#559b91"],r=e/8;for(let o=0;o<8;o++)n.fillStyle=i[o%2],n.fillRect(o*r,0,r,t);let a=n.createLinearGradient(0,0,0,t);a.addColorStop(0,"rgba(255,255,255,.16)"),a.addColorStop(.6,"rgba(0,0,0,0)"),a.addColorStop(1,"rgba(10,20,35,.28)"),n.fillStyle=a,n.fillRect(0,0,e,t)});function nh(n,e,t,i,s,r,a){n.save(),n.fillStyle=s,n.beginPath(),n.arc(e,t,i,0,Math.PI*2),n.fill(),n.fillStyle=r,n.beginPath(),n.moveTo(e-i*.62,t+i*.08),n.quadraticCurveTo(e-i*.4,t-i*.62,e,t-i*.66),n.quadraticCurveTo(e+i*.4,t-i*.62,e+i*.62,t+i*.08),n.quadraticCurveTo(e+i*.32,t-i*.08,e,t+i*.08),n.quadraticCurveTo(e-i*.32,t-i*.08,e-i*.62,t+i*.08),n.closePath(),n.fill(),n.strokeStyle=r,n.lineWidth=i*.095,n.lineCap="round",n.beginPath(),n.moveTo(e,t+i*.05),n.lineTo(e,t+i*.38),n.arc(e-i*.14,t+i*.38,i*.14,0,Math.PI*.85),n.stroke(),Di(n,e+i*.68,t-i*.33,i*.13,a),Di(n,e-i*.6,t-i*.48,i*.105,a),n.restore()}var gf=()=>rt(2048,256,(n,e,t)=>{let i=n.createLinearGradient(0,0,0,t);i.addColorStop(0,"#fffaf0"),i.addColorStop(.55,"#fff4e0"),i.addColorStop(1,"#ffe8ca"),n.fillStyle=i,n.fillRect(0,0,e,t),n.fillStyle="#17656d",n.fillRect(0,0,e,9),n.fillStyle="#1d7d80",n.fillRect(0,t-27,e,15),n.fillStyle="#f48b4d",n.fillRect(0,t-12,e,8),n.fillStyle="#f3c56b",n.fillRect(0,t-4,e,4);for(let s=0;s<16;s++)Di(n,1460+s%8*58,34+Math.floor(s/8)*42,5,"rgba(32,124,131,.16)");nh(n,140,116,86,"#1b7078","#fff8ea","#f6a04f"),ge(n,"\u3042\u307E\u3084\u3069\u308A",296,102,{size:142,weight:800,color:"#124b52"}),ge(n,"AMAYADORI MART",305,202,{size:34,weight:700,color:"#2c7d83",spacing:7}),st(n,e-362,42,298,150,38),n.fillStyle="#f1884e",n.fill(),n.strokeStyle="rgba(255,255,255,.75)",n.lineWidth=4,st(n,e-350,54,274,126,28),n.stroke(),ge(n,"24H",e-213,114,{size:108,weight:800,color:"#fff9ef",align:"center"}),ge(n,"OPEN ALL NIGHT",e-213,226,{size:22,weight:700,color:"#1b7078",align:"center",spacing:5})}),yf=()=>rt(2048,256,(n,e,t)=>{let i=n.createLinearGradient(0,0,0,t);i.addColorStop(0,"#22737b"),i.addColorStop(1,"#155860"),n.fillStyle=i,n.fillRect(0,0,e,t),n.fillStyle="#f6a04f",n.fillRect(0,t-18,e,10),n.fillStyle="#fff4dc",n.fillRect(0,t-8,e,8),n.strokeStyle="rgba(255,244,220,.45)",n.lineWidth=4,n.strokeRect(14,14,e-28,t-48),nh(n,130,112,76,"#f5a052","#fff8ea","#1b7078"),ge(n,"AMAYADORI MART",270,104,{size:106,weight:800,color:"#fff8ea",spacing:6}),ge(n,"\u3042\u307E\u3084\u3069\u308A  \u30FB  \u96E8\u306E\u65E5\u3082\u3001\u3042\u304B\u308A\u3092\u3002",274,184,{size:36,weight:600,color:"#ffe6bd",spacing:3}),st(n,e-330,62,250,112,28),n.fillStyle="#fff3df",n.fill(),ge(n,"24H",e-205,120,{size:82,weight:800,color:"#1b6a72",align:"center"})}),Ni=(n,e,t="#fff3dc",i="#15525a",s="#f08b4b")=>rt(512,128,(r,a,o)=>{r.fillStyle=t,r.fillRect(0,0,a,o),r.fillStyle=s,r.fillRect(0,0,18,o),r.fillStyle="rgba(255,255,255,.45)",r.fillRect(18,0,a,6),r.strokeStyle="rgba(20,60,70,.25)",r.lineWidth=3,r.strokeRect(1.5,1.5,a-3,o-3);let l=!!e;ge(r,n,l?44:56,l?52:66,{size:l?54:64,weight:800,color:i}),l&&ge(r,e,46,100,{size:22,weight:600,color:i,spacing:2});for(let c=0;c<3;c++)r.fillStyle=s,r.globalAlpha=.9-c*.28,r.beginPath(),r.arc(a-36-c*24,o-26,8,0,7),r.fill();r.globalAlpha=1}),_f=()=>rt(512,256,(n,e,t)=>{n.fillStyle="#0d1b2a",n.fillRect(0,0,e,t),n.strokeStyle="#58e0e5",n.lineWidth=6,n.shadowColor="#58e0e5",n.shadowBlur=16,st(n,16,16,e-32,t-32,26),n.stroke(),n.shadowColor="#ff6aa8",n.shadowBlur=26,ge(n,"OPEN",e/2,108,{size:116,weight:800,color:"#ffd3e5",align:"center",spacing:4}),n.shadowBlur=12,n.shadowColor="#58e0e5",ge(n,"24 HOURS \u30FB \u5E74\u4E2D\u7121\u4F11",e/2,195,{size:27,weight:700,color:"#aef5f5",align:"center",spacing:3})});function Ui(n,e,t,i,s){let r=n.createLinearGradient(0,0,e,t);r.addColorStop(0,i),r.addColorStop(1,s),n.fillStyle=r,n.fillRect(0,0,e,t),n.strokeStyle="rgba(255,255,255,.65)",n.lineWidth=8,n.strokeRect(10,10,e-20,t-20)}function th(n,e,t,i,s="rgba(255,255,255,.75)"){n.save(),n.strokeStyle=s,n.lineWidth=9*i,n.lineCap="round";for(let r=0;r<3;r++)n.beginPath(),n.moveTo(e+(r-1)*46*i,t),n.bezierCurveTo(e+(r-1)*46*i-26*i,t-34*i,e+(r-1)*46*i+26*i,t-64*i,e+(r-1)*46*i,t-100*i),n.stroke();n.restore()}function Nr(n){return rt(512,720,(e,t,i)=>{switch(n){case"onigiri":{Ui(e,t,i,"#fff4d9","#ffe9c1"),e.fillStyle="#15555d",e.fillRect(16,16,t-32,92),ge(e,"\u304A\u306B\u304E\u308A",t/2,64,{size:66,weight:800,color:"#fff8ea",align:"center",spacing:4}),e.save(),e.fillStyle="#fffdf6",e.strokeStyle="#cdbb98",e.lineWidth=7,e.lineJoin="round",e.beginPath(),e.moveTo(256,165),e.quadraticCurveTo(304,152,338,222),e.lineTo(432,445),e.quadraticCurveTo(446,492,398,496),e.lineTo(114,496),e.quadraticCurveTo(66,492,82,445),e.lineTo(176,222),e.quadraticCurveTo(208,152,256,165),e.closePath(),e.fill(),e.stroke(),e.restore(),e.fillStyle="#1c383a",st(e,198,340,116,158,10),e.fill(),e.fillStyle="rgba(255,255,255,.12)",e.fillRect(212,352,14,130);let s=En(7);for(let r=0;r<20;r++){e.fillStyle="rgba(90,70,40,.4)";let a=150+s()*210,o=260+s()*80;e.beginPath(),e.ellipse(a,o,3.5,1.6,s()*3,0,7),e.fill()}e.fillStyle="#ef7c45",e.beginPath(),e.arc(400,592,78,0,7),e.fill(),e.strokeStyle="#fff3dc",e.lineWidth=6,e.beginPath(),e.arc(400,592,66,0,7),e.stroke(),ge(e,"100",400,580,{size:58,weight:800,color:"#fff9ee",align:"center"}),ge(e,"\u5186",400,626,{size:32,weight:800,color:"#fff9ee",align:"center"}),ge(e,"\u3044\u3064\u3067\u3082\u3001\u306B\u304E\u308A\u305F\u3066\u3002",t/2-30,610,{size:30,weight:700,color:"#15555d",align:"center"}),ge(e,"\u304A\u7C73\u306E\u7518\u307F\u3001\u6D77\u82D4\u306E\u9999\u308A\u3002",t/2-30,654,{size:22,weight:600,color:"#5d756f",align:"center"});break}case"coffee":{Ui(e,t,i,"#5b2d27","#9b4a32"),e.fillStyle="rgba(255,220,170,.13)";for(let s=0;s<6;s++)e.beginPath(),e.arc(90+s*72,90+s%2*36,44,0,7),e.fill();ge(e,"HOT COFFEE",t/2,78,{size:60,weight:800,color:"#ffe7be",align:"center",spacing:4}),ge(e,"\u633D\u304D\u305F\u3066\u306E\u9999\u308A\u3001\u3072\u3068\u4F11\u307F\u3002",t/2,132,{size:24,weight:600,color:"#ffd5a6",align:"center",spacing:2}),th(e,256,300,1.2,"rgba(255,236,206,.7)"),e.fillStyle="#fff7e9",e.beginPath(),e.moveTo(150,330),e.lineTo(362,330),e.lineTo(332,540),e.quadraticCurveTo(256,560,180,540),e.closePath(),e.fill(),e.fillStyle="#8a4a33",st(e,142,292,228,52,16),e.fill(),e.fillStyle="#6d3828",st(e,164,412,184,92,8),e.fill(),Di(e,256,460,20,"#ffe4c0"),e.strokeStyle="rgba(180,130,90,.55)",e.lineWidth=6,e.beginPath(),e.moveTo(152,330),e.lineTo(362,330),e.stroke(),e.fillStyle="#ffe4b5",st(e,52,590,408,92,22),e.fill(),ge(e,"HOT  \xA5120",t/2,636,{size:56,weight:800,color:"#64301f",align:"center",spacing:2});break}case"oden":{Ui(e,t,i,"#f7b855","#ec8339"),e.fillStyle="#5a2e1f",e.fillRect(16,16,t-32,98),ge(e,"\u304A\u3067\u3093",t/2,68,{size:72,weight:800,color:"#ffeac6",align:"center",spacing:10}),e.fillStyle="#fff0d1",e.beginPath(),e.ellipse(256,420,194,108,0,0,Math.PI*2),e.fill(),e.fillStyle="#d98a3c",e.beginPath(),e.ellipse(256,416,164,82,0,0,Math.PI*2),e.fill(),e.strokeStyle="#f4d9a6",e.lineWidth=9,e.lineCap="round",e.beginPath(),e.moveTo(104,340),e.lineTo(412,492),e.stroke(),e.fillStyle="#fff3c8",e.beginPath(),e.arc(176,386,50,0,7),e.fill(),e.fillStyle="rgba(210,160,80,.35)",e.beginPath(),e.arc(176,386,34,0,7),e.fill(),e.fillStyle="#fff9ee",e.beginPath(),e.ellipse(262,430,46,55,.15,0,7),e.fill(),e.fillStyle="#f4c95e",e.beginPath(),e.ellipse(262,430,23,30,.15,0,7),e.fill(),e.fillStyle="#6c5d5c",e.beginPath(),e.moveTo(322,408),e.lineTo(396,432),e.lineTo(338,484),e.closePath(),e.fill(),e.fillStyle="rgba(255,255,255,.18)",e.beginPath(),e.moveTo(322,408),e.lineTo(340,416),e.lineTo(338,484),e.closePath(),e.fill(),th(e,256,300,.9,"rgba(255,250,235,.75)"),e.fillStyle="#5a2e1f",st(e,44,566,424,112,28),e.fill(),ge(e,"\u306F\u3058\u3081\u307E\u3057\u305F",t/2,606,{size:48,weight:800,color:"#ffe8c2",align:"center",spacing:3}),ge(e,"\u5168\u54C1 90\u5186\u301C \u30FB \u3042\u3064\u3042\u3064",t/2,650,{size:28,weight:700,color:"#ffcf7c",align:"center",spacing:2});break}case"sweets":{Ui(e,t,i,"#ffdbe5","#c4eeec"),e.fillStyle="rgba(255,255,255,.45)";for(let s=0;s<7;s++)e.beginPath(),e.arc(60+s*72,600-s%3*44,30,0,7),e.fill();e.fillStyle="#ffffff",e.beginPath(),e.ellipse(256,510,200,56,0,0,7),e.fill(),e.fillStyle="#f8df8d",e.beginPath(),e.moveTo(146,490),e.lineTo(178,300),e.lineTo(334,300),e.lineTo(366,490),e.closePath(),e.fill(),e.fillStyle="#b96632",e.beginPath(),e.ellipse(256,300,78,30,0,0,7),e.fill(),e.fillStyle="#7f3d22",e.beginPath(),e.moveTo(178,300),e.lineTo(154,338),e.quadraticCurveTo(196,370,230,336),e.lineTo(256,320),e.lineTo(288,350),e.quadraticCurveTo(330,372,356,334),e.lineTo(334,300),e.closePath(),e.fill(),e.fillStyle="#f7e9d2",e.beginPath(),e.arc(256,278,30,0,7),e.fill(),e.fillStyle="#ef7c5a",e.beginPath(),e.arc(256,252,14,0,7),e.fill(),ge(e,"\u3068\u308D\u3051\u308B\u30D7\u30EA\u30F3",t/2,108,{size:66,weight:800,color:"#74435f",align:"center",spacing:1}),e.save(),e.translate(86,190),e.rotate(-.18),e.fillStyle="#e64c58",st(e,-66,-38,132,76,18),e.fill(),ge(e,"\u65B0\u767A\u58F2",0,0,{size:36,weight:800,color:"#fff7ec",align:"center"}),e.restore(),e.fillStyle="#74435f",st(e,106,606,300,70,28),e.fill(),ge(e,"\xA5298",t/2,642,{size:48,weight:800,color:"#fff2dc",align:"center",spacing:3});break}case"rainy":{Ui(e,t,i,"#294f8d","#4a8bd0");let s=En(19);for(let a=0;a<46;a++){let o=s()*t,l=s()*i;e.strokeStyle="rgba(190,225,255,.35)",e.lineWidth=3,e.beginPath(),e.moveTo(o,l),e.lineTo(o-14,l+34),e.stroke()}let r=[[116,360,70,"#ffd27c"],[256,280,96,"#ff8aab"],[392,394,78,"#7fe0c5"]];for(let[a,o,l,c]of r)e.fillStyle=c,e.beginPath(),e.arc(a,o,l,Math.PI,0),e.closePath(),e.fill(),e.fillStyle="rgba(255,255,255,.35)",e.beginPath(),e.moveTo(a-l*.5,o),e.quadraticCurveTo(a-l*.25,o-l*.72,a,o-l),e.quadraticCurveTo(a-l*.05,o-l*.55,a-l*.2,o),e.closePath(),e.fill(),e.strokeStyle="#f8f4ea",e.lineWidth=8,e.lineCap="round",e.beginPath(),e.moveTo(a,o),e.lineTo(a,o+l*.9),e.arc(a-l*.18,o+l*.9,l*.18,0,Math.PI*.85),e.stroke();ge(e,"\u96E8\u306E\u65E5",t/2,110,{size:104,weight:800,color:"#fff8ea",align:"center",spacing:4}),ge(e,"\u30DD\u30A4\u30F3\u30C82\u500D",t/2,558,{size:76,weight:800,color:"#ffe07a",align:"center",spacing:1,stroke:"#1b3a68",strokeWidth:8}),ge(e,"\u6BCE\u9031\u6C34\u66DC\u65E5 \u30FB 24\u6642\u9593\u55B6\u696D",t/2,636,{size:30,weight:700,color:"#eaf5ff",align:"center",spacing:2});break}case"ice":{Ui(e,t,i,"#8bd7ee","#d7f5ff"),e.fillStyle="rgba(255,255,255,.4)";for(let s=0;s<9;s++)e.beginPath(),e.arc(30+s*62,58+s%3*30,24,0,7),e.fill();e.fillStyle="#e6ae63",e.beginPath(),e.moveTo(196,380),e.lineTo(316,380),e.lineTo(256,640),e.closePath(),e.fill(),e.strokeStyle="rgba(140,86,36,.5)",e.lineWidth=5,e.beginPath(),e.moveTo(212,408),e.lineTo(296,470),e.moveTo(235,468),e.lineTo(286,520),e.moveTo(300,404),e.lineTo(226,462),e.stroke(),e.fillStyle="#f6a4bd",e.beginPath(),e.arc(256,366,96,0,7),e.fill(),e.fillStyle="#fff3d7",e.beginPath(),e.arc(230,322,74,0,7),e.fill(),e.fillStyle="#79c9a8",e.beginPath(),e.arc(292,328,56,0,7),e.fill(),e.fillStyle="#f6d167",e.beginPath(),e.arc(260,272,16,0,7),e.fill(),e.fillStyle="#fff9ea",e.beginPath(),e.arc(318,294,12,0,7),e.fill(),ge(e,"\u30A2\u30A4\u30B9",t/2,112,{size:100,weight:800,color:"#1d5270",align:"center",spacing:8}),e.fillStyle="#1d5270",st(e,48,600,416,84,26),e.fill(),ge(e,"\u3072\u3093\u3084\u308A\u65B0\u4F5C  \xA5180",t/2,642,{size:38,weight:800,color:"#d9f5ff",align:"center",spacing:1});break}case"karaage":{Ui(e,t,i,"#ffd95c","#f7b43d"),e.fillStyle="#c73c34",e.fillRect(16,16,t-32,100),ge(e,"\u304B\u3089\u3042\u3052",t/2,68,{size:74,weight:800,color:"#fff4d6",align:"center",spacing:6}),e.fillStyle="#fff1d0",e.beginPath(),e.ellipse(256,480,200,128,0,0,7),e.fill(),e.strokeStyle="#e5b36d",e.lineWidth=10,e.beginPath(),e.ellipse(256,480,180,108,0,0,7),e.stroke();let s=[[182,430,62],[270,410,70],[334,466,56],[232,496,58],[298,512,50]];for(let[r,a,o]of s){e.fillStyle="#b9682d",e.beginPath(),e.arc(r,a,o,0,7),e.fill(),e.fillStyle="#d88a41",e.beginPath(),e.arc(r-o*.18,a-o*.2,o*.7,0,7),e.fill(),e.fillStyle="rgba(255,220,150,.5)";for(let l=0;l<5;l++)e.beginPath(),e.arc(r-o*.4+l*o*.2,a-o*.35+l%2*o*.25,4,0,7),e.fill()}th(e,256,330,.8,"rgba(255,255,255,.7)"),ge(e,"\u63DA\u3052\u305F\u3066\u3001\u30B8\u30E5\u30FC\u30B7\u30FC\u3002",t/2,188,{size:36,weight:700,color:"#7a3a23",align:"center"}),e.fillStyle="#c73c34",st(e,66,624,380,66,24),e.fill(),ge(e,"5\u500B\u5165  \xA5238",t/2,658,{size:44,weight:800,color:"#fff2d5",align:"center",spacing:2});break}default:Ui(e,t,i,"#fff1dd","#ffd9c2"),ge(e,"AMAYADORI",t/2,i/2,{size:64,weight:800,color:"#1c6068",align:"center"})}})}var vf=()=>rt(1024,1020,(n,e,t)=>{let r=e/4,a=t/3,o=["\u9031\u520A \u96E8\u97F3","\u307E\u3061\u6B69\u304D","COMIC \u661F\u5C51","\u306D\u3053\u306E\u624B\u5E33","CAR & DRIVE","MUSIC BOX","GAME LINE","\u66AE\u3089\u3057\u306E\u624B\u5E16","TRIP NOTE","\u7518\u3044\u6642\u9593","STYLE","\u591C\u3075\u304B\u3057"],l=[["#f16f5e","#fff0d8","#203a5f"],["#e9d8bd","#2a756e","#4a3c35"],["#ffe270","#e4584f","#2e355c"],["#ffe6b8","#7c5b45","#d7634e"],["#243c60","#f4e7ce","#f2a35a"],["#6e57a8","#ffe9a8","#f47a8e"],["#151e36","#61e3d1","#f54f8d"],["#f4eee1","#8a5a44","#6f9d86"],["#4ea3c6","#fff4dc","#fe8d5c"],["#ffd4df","#9a4c6a","#ffe793"],["#e7e2d6","#262d3d","#ec6a4d"],["#2b3554","#ffd271","#8ce0d2"]],c=En(93);for(let h=0;h<4*3;h++){let f=h%4*r,d=Math.floor(h/4)*a,[u,x,g]=l[h%l.length];n.save(),n.beginPath(),n.rect(f,d,r,a),n.clip(),n.translate(f,d),n.fillStyle=u,n.fillRect(0,0,r,a),n.fillStyle="rgba(255,255,255,.10)";for(let M=0;M<3;M++)n.fillRect(0,70+M*88,r,2);n.fillStyle=x,n.font=`800 ${h===2||h===6?32:34}px ${as}`,n.textAlign="center",n.textBaseline="middle",n.fillText(o[h].slice(0,8),r/2,40),n.fillStyle=g,n.fillRect(18,66,r-36,5);let p=r/2,m=178;if(n.save(),n.beginPath(),n.rect(18,86,r-36,170),n.clip(),h%6===0){n.fillStyle=g,n.beginPath(),n.arc(182,126,26,0,7),n.fill();let M=[58,90,72,110,84,64,96];for(let y=0;y<M.length;y++){n.fillStyle=y%2?"#22375a":"#18304e",n.fillRect(22+y*31,250-M[y],26,M[y]),n.fillStyle="rgba(255,222,140,.8)";for(let U=0;U<4;U++)c()>.35&&n.fillRect(27+y*31+U%2*9,250-M[y]+10+U*16,5,7)}}else h%6===1?(n.fillStyle="#fff4df",n.beginPath(),n.ellipse(p,206,82,50,0,0,7),n.fill(),n.fillStyle=g,n.beginPath(),n.ellipse(p,200,64,36,0,0,7),n.fill(),n.fillStyle=x,n.beginPath(),n.arc(p-24,198,16,0,7),n.fill(),n.fillStyle="#f4c55d",n.beginPath(),n.arc(p+20,192,18,0,7),n.fill(),n.strokeStyle="rgba(255,255,255,.8)",n.lineWidth=6,n.lineCap="round",n.beginPath(),n.moveTo(p-44,162),n.quadraticCurveTo(p-66,134,p-42,110),n.moveTo(p,156),n.quadraticCurveTo(p-20,128,p+2,102),n.moveTo(p+44,162),n.quadraticCurveTo(p+24,134,p+46,110),n.stroke()):h%6===2?(n.fillStyle="#f7e7cf",n.beginPath(),n.ellipse(p,190,56,48,0,0,7),n.fill(),n.beginPath(),n.moveTo(p-54,168),n.lineTo(p-46,112),n.lineTo(p-16,144),n.closePath(),n.fill(),n.beginPath(),n.moveTo(p+54,168),n.lineTo(p+46,112),n.lineTo(p+16,144),n.closePath(),n.fill(),n.fillStyle=g,n.beginPath(),n.ellipse(p-22,184,7,11,0,0,7),n.fill(),n.beginPath(),n.ellipse(p+22,184,7,11,0,0,7),n.fill(),n.fillStyle="#e98a86",n.beginPath(),n.moveTo(p,200),n.lineTo(p-8,194),n.lineTo(p+8,194),n.closePath(),n.fill(),n.strokeStyle=x,n.lineWidth=3,n.beginPath(),n.moveTo(p-12,208),n.quadraticCurveTo(p-34,224,p-48,208),n.moveTo(p+12,208),n.quadraticCurveTo(p+34,224,p+48,208),n.stroke()):h%6===3?(n.fillStyle=g,n.beginPath(),n.arc(176,124,32,0,7),n.fill(),n.fillStyle="#254b66",n.beginPath(),n.moveTo(0,250),n.lineTo(82,132),n.lineTo(150,220),n.lineTo(196,156),n.lineTo(r,250),n.closePath(),n.fill(),n.fillStyle="#fff2dc",n.beginPath(),n.moveTo(82,132),n.lineTo(108,172),n.lineTo(94,162),n.lineTo(78,182),n.lineTo(62,160),n.closePath(),n.fill()):h%6===4?(n.fillStyle=g,st(n,34,184,188,42,18),n.fill(),n.fillStyle=x,st(n,62,150,118,46,18),n.fill(),n.fillStyle=u,n.fillRect(76,158,38,30),n.fillRect(122,158,42,30),n.fillStyle="#1b2335",n.beginPath(),n.arc(76,226,22,0,7),n.fill(),n.beginPath(),n.arc(178,226,22,0,7),n.fill(),n.fillStyle="#cfd8e2",n.beginPath(),n.arc(76,226,10,0,7),n.fill(),n.beginPath(),n.arc(178,226,10,0,7),n.fill()):(n.strokeStyle=x,n.lineWidth=14,n.beginPath(),n.arc(p,180,66,Math.PI,0),n.stroke(),n.fillStyle=g,st(n,p-86,168,34,62,14),n.fill(),st(n,p+52,168,34,62,14),n.fill(),n.fillStyle=x,n.beginPath(),n.arc(p,204,24,0,7),n.fill(),n.fillStyle=g,n.beginPath(),n.arc(p,204,10,0,7),n.fill());n.restore(),n.fillStyle=x;let T=["\u96E8\u306E\u65E5\u306E\u904E\u3054\u3057\u65B9","\u65B0\u4F5C\u30B9\u30A4\u30FC\u30C4\u7279\u96C6","\u4ECA\u6708\u306E\u7279\u96C6"];for(let M=0;M<3;M++)n.font=`700 ${M===0?22:18}px ${as}`,n.textAlign="left",n.fillStyle=M===0?g:x,n.fillText(T[M],20,276+M*22);n.fillStyle="rgba(255,255,255,.9)",n.fillRect(r-64,a-34,48,22),n.fillStyle="#141a26";for(let M=0;M<10;M++)n.fillRect(r-60+M*4.4,a-31,1.5+M%3*.5,16);n.restore()}}),Mf=()=>rt(512,1024,(n,e,t)=>{let i=n.createLinearGradient(0,0,0,t);i.addColorStop(0,"#e8fbff"),i.addColorStop(.5,"#b8e8fa"),i.addColorStop(1,"#e7f7ff"),n.fillStyle=i,n.fillRect(0,0,e,t);let s=n.createLinearGradient(0,0,e,0);s.addColorStop(0,"#f26b4f"),s.addColorStop(1,"#ef9e4e"),n.fillStyle=s,n.fillRect(0,0,e,142),n.fillStyle="#fff7e6",n.fillRect(0,136,e,8),ge(n,"DRINK",38,70,{size:86,weight:800,color:"#fff9ee",spacing:2}),ge(n,"\u3064\u3081\u305F\u301C\u3044",392,56,{size:30,weight:800,color:"#fff2d8",align:"center"}),ge(n,"\u3042\u3063\u305F\u304B\u301C\u3044",392,96,{size:26,weight:700,color:"#ffe2c2",align:"center"}),n.fillStyle="rgba(255,255,255,.75)";for(let c=0;c<16;c++)n.beginPath(),n.arc(310+c*53%160,22+c*37%100,3+c%3,0,7),n.fill();n.fillStyle="rgba(255,255,255,.75)",st(n,22,160,e-44,500,18),n.fill(),n.strokeStyle="#6aa8c0",n.lineWidth=5,st(n,22,160,e-44,500,18),n.stroke();let r=[["#ef5a4e","#fff4e0","#f8c84c"],["#3aa2dd","#e8f7ff","#ffe279"],["#3eae7b","#e9fcef","#ffd36b"],["#f29a45","#fff0d7","#ffffff"],["#9b6bd8","#f1e7ff","#ffd46a"],["#e56585","#ffeef2","#ffe07c"],["#3f75c7","#e5efff","#ffdd7c"]],a=["COLA","SODA","TEA","ORANGE","GRAPE","PEACH","MILK TEA"],o=0;for(let c=0;c<4;c++){let h=190+c*117;for(let f=0;f<5;f++){let d=46+f*88,[u,x,g]=r[o%r.length];st(n,d,h+12,64,86,12),n.fillStyle=u,n.fill(),n.save(),st(n,d,h+12,64,86,12),n.clip(),n.fillStyle=x,n.fillRect(d,h+38,64,34),n.fillStyle=g,n.fillRect(d,h+72,64,7),n.fillStyle="rgba(255,255,255,.28)",n.fillRect(d+8,h+12,9,86);let p=a[o%a.length];n.fillStyle=u,n.font=`800 15px ${as}`,n.textAlign="center",n.fillText(p,d+34,h+60),n.restore(),n.fillStyle="#e5edf3",n.beginPath(),n.ellipse(d+32,h+14,30,8,0,0,7),n.fill(),n.fillStyle="#8fa6b8",n.beginPath(),n.ellipse(d+32,h+14,20,4,0,0,7),n.fill(),n.fillStyle="rgba(255,255,255,.95)",st(n,d+6,h+102,52,16,6),n.fill(),n.fillStyle="#e86c46",n.font=`800 13px ${as}`,n.textAlign="center",n.fillText(["\xA5130","\xA5140","\xA5120","\xA5160"][c],d+32,h+107),o++}}n.fillStyle="#d7eef7",n.fillRect(22,676,e-44,330),n.strokeStyle="rgba(60,120,150,.35)",n.lineWidth=3,st(n,22,676,e-44,330,18),n.stroke(),st(n,46,700,254,130,14),n.fillStyle="#317c95",n.fill(),ge(n,"AMAYADORI",173,736,{size:28,weight:800,color:"#eafcff",align:"center",spacing:2}),ge(n,"DRINK STATION",173,774,{size:22,weight:700,color:"#b6e9f7",align:"center",spacing:2}),ge(n,"100\u5186 / 130\u5186",173,808,{size:22,weight:600,color:"#ffffff",align:"center"}),st(n,330,690,136,150,12),n.fillStyle="#2a4056",n.fill(),st(n,346,704,104,34,6),n.fillStyle="#7fe7f2",n.fill(),ge(n,"\xA5 0",398,722,{size:22,weight:800,color:"#124357",align:"center"}),n.fillStyle="#101b28",st(n,352,752,16,34,4),n.fill(),n.fillStyle="#e8b54e",st(n,388,758,52,20,5),n.fill(),n.fillStyle="#bacbd7",st(n,386,794,56,26,6),n.fill();for(let c=0;c<2;c++)n.fillStyle="#1a2a3a",st(n,60+c*118,862,82,56,12),n.fill(),n.fillStyle="rgba(150,210,240,.25)",n.beginPath(),n.arc(101+c*118,890,18,0,7),n.fill();n.fillStyle="#162435",st(n,270,852,196,92,14),n.fill();let l=n.createLinearGradient(0,852,0,944);l.addColorStop(0,"rgba(80,130,170,.55)"),l.addColorStop(1,"rgba(20,35,55,.2)"),n.fillStyle=l,st(n,280,862,176,72,10),n.fill(),n.strokeStyle="rgba(170,220,255,.4)",n.lineWidth=3;for(let c=0;c<4;c++)n.beginPath(),n.moveTo(292,876+c*14),n.lineTo(444,876+c*14),n.stroke();n.fillStyle="#f9f5e8",st(n,270,954,196,24,8),n.fill(),ge(n,"PUSH",368,966,{size:18,weight:800,color:"#38566a",align:"center",spacing:4}),n.fillStyle="#ef7a53",n.fillRect(22,1002,e-44,8)}),bf=(n="\u6B62\u307E\u308C")=>rt(768,256,(e,t,i)=>{e.clearRect(0,0,t,i),e.save(),e.font=`800 180px ${as}`,e.textAlign="center",e.textBaseline="middle",e.fillStyle="rgba(236,243,250,.92)",e.fillText(n,t/2,i/2+6),e.globalCompositeOperation="destination-out";let s=En(123);for(let r=0;r<170;r++)e.fillStyle=`rgba(0,0,0,${.25+s()*.4})`,e.fillRect(s()*t,s()*i,3+s()*17,1+s()*4);e.restore()}),Sf=()=>rt(256,256,(n,e,t)=>{n.clearRect(0,0,e,t),ge(n,"P",e/2,t/2+8,{size:190,weight:800,color:"rgba(226,238,250,.84)",align:"center"})}),Ef=n=>rt(128,128,(e,t,i)=>{e.clearRect(0,0,t,i),ge(e,String(n),t/2,i/2+4,{size:90,weight:800,color:"rgba(226,238,250,.8)",align:"center"})}),wf=()=>rt(128,256,(n,e,t)=>{n.clearRect(0,0,e,t),n.fillStyle="rgba(226,238,250,.82)",n.beginPath(),n.moveTo(64,14),n.lineTo(112,94),n.lineTo(80,94),n.lineTo(80,240),n.lineTo(48,240),n.lineTo(48,94),n.lineTo(16,94),n.closePath(),n.fill()}),Tf=()=>rt(512,320,(n,e,t)=>{n.fillStyle="#1e4a53",n.fillRect(0,0,e,t),n.strokeStyle="#d9c79d",n.lineWidth=8,n.strokeRect(16,16,e-32,t-32),n.strokeStyle="rgba(217,199,157,.5)",n.lineWidth=3,n.strokeRect(28,28,e-56,t-56),nh(n,74,86,38,"#e6a057","#1e4a53","#fff4dd"),ge(n,"WELCOME",e/2+18,86,{size:58,weight:800,color:"#f4ead0",align:"center",spacing:5}),ge(n,"\u3042\u307E\u3084\u3069\u308A\u30DE\u30FC\u30C8",e/2,188,{size:44,weight:700,color:"#e7d6ae",align:"center",spacing:4}),ge(n,"\u96E8\u306E\u65E5\u3082\u3001\u3042\u304B\u308A\u3092\u3002",e/2,250,{size:26,weight:600,color:"#9cc6c4",align:"center",spacing:3})}),ih=()=>rt(512,400,(n,e,t)=>{n.fillStyle="#a27e58",n.fillRect(0,0,e,t);let i=En(55);for(let r=0;r<50;r++)n.fillStyle=`rgba(${i()>.5?"255,230,190":"60,35,20"},${.03+i()*.05})`,n.fillRect(i()*e,i()*t,30+i()*90,2+i()*5);n.fillStyle="#243c3e",st(n,142,8,228,38,8),n.fill(),ge(n,"\u753A\u5185\u63B2\u793A\u677F",e/2,28,{size:27,weight:800,color:"#f2e4c4",align:"center",spacing:4}),n.save(),n.translate(104,196),n.rotate(-.035),n.fillStyle="#fff7e8",n.fillRect(-76,-114,152,230),n.fillStyle="#1f6f78",n.fillRect(-76,-114,152,44),ge(n,"\u9632\u707D\u8A13\u7DF4",0,-91,{size:30,weight:800,color:"#ffffff",align:"center"}),ge(n,"11\u670819\u65E5(\u65E5)",0,-48,{size:19,weight:700,color:"#2c4c54",align:"center"}),ge(n,"\u5348\u524D9\u6642\u304B\u3089",0,-22,{size:18,weight:600,color:"#40555a",align:"center"}),n.fillStyle="#efd28a",n.beginPath(),n.arc(0,38,38,0,7),n.fill(),n.fillStyle="#e8814a",n.beginPath(),n.moveTo(0,8),n.lineTo(22,46),n.lineTo(-22,46),n.closePath(),n.fill(),n.fillStyle="#9a5d3f",n.fillRect(-5,42,10,22),ge(n,"\u96C6\u5408\uFF1A\u96E8\u591C\u516C\u5712",0,102,{size:15,weight:600,color:"#40555a",align:"center"}),n.restore(),n.save(),n.translate(294,158),n.rotate(.045),n.fillStyle="#ffe9df",n.fillRect(-66,-84,132,168),n.fillStyle="#d65f57",n.fillRect(-66,-84,132,34),ge(n,"\u8FF7\u3044\u732B",0,-67,{size:24,weight:800,color:"#fff6e9",align:"center"}),n.fillStyle="#8c6544",n.beginPath(),n.ellipse(0,-8,34,29,0,0,7),n.fill(),n.beginPath(),n.moveTo(-32,-20),n.lineTo(-26,-50),n.lineTo(-8,-32),n.closePath(),n.fill(),n.beginPath(),n.moveTo(32,-20),n.lineTo(26,-50),n.lineTo(8,-32),n.closePath(),n.fill(),n.fillStyle="#fff2d8",n.beginPath(),n.arc(-12,-10,4,0,7),n.fill(),n.beginPath(),n.arc(12,-10,4,0,7),n.fill(),ge(n,"\u8336\u30C8\u30E9\u30FB\u30AA\u30B9",0,40,{size:15,weight:700,color:"#7a493d",align:"center"}),ge(n,"\u307F\u304B\u3093 3\u624D",0,61,{size:16,weight:700,color:"#7a493d",align:"center"}),n.restore(),n.save(),n.translate(430,196),n.rotate(-.02),n.fillStyle="#e7f5da",n.fillRect(-50,-108,100,216),n.fillStyle="#4c8b5d",n.fillRect(-50,-108,100,36),ge(n,"\u8CC7\u6E90\u3054\u307F",0,-90,{size:21,weight:800,color:"#f4ffe9",align:"center"}),[["\u6708","\u71C3\u3048\u308B"],["\u6C34","\u30D7\u30E9"],["\u91D1","\u7F36\u30FB\u74F6"]].forEach((r,a)=>{ge(n,r[0],-32,-44+a*42,{size:17,weight:800,color:"#3d7050",align:"center"}),ge(n,r[1],12,-44+a*42,{size:17,weight:700,color:"#37523d",align:"center"}),n.fillStyle="rgba(60,100,70,.2)",n.fillRect(-42,-22+a*42,84,2)}),ge(n,"\u671D8\u6642\u307E\u3067",0,92,{size:14,weight:600,color:"#37523d",align:"center"}),n.restore(),n.save(),n.translate(296,320),n.rotate(-.03),n.fillStyle="#fff0c7",n.fillRect(-70,-48,140,96),n.fillStyle="#e27a45",n.fillRect(-70,-48,140,28),ge(n,"\u79CB\u307E\u3064\u308A",-22,-34,{size:20,weight:800,color:"#fff6e6",align:"center"}),n.fillStyle="#f1b43f",n.beginPath(),n.ellipse(48,-32,10,14,0,0,7),n.fill(),ge(n,"\u96E8\u591C\u795E\u793E 11/3",0,4,{size:17,weight:700,color:"#84472a",align:"center"}),ge(n,"\u3084\u304D\u305D\u3070\u30FB\u91D1\u9B5A\u3059\u304F\u3044",0,30,{size:13,weight:600,color:"#84472a",align:"center"}),n.restore();for(let[r,a]of[[30,95],[30,292],[224,82],[358,82],[378,292],[222,278],[294,330]])n.fillStyle="rgba(30,20,15,.28)",n.beginPath(),n.arc(r+2,a+4,7,0,7),n.fill(),n.fillStyle=["#e85c45","#f0bf4c","#5b9f92"][r%3],n.beginPath(),n.arc(r,a,6,0,7),n.fill(),n.fillStyle="rgba(255,255,255,.55)",n.beginPath(),n.arc(r-2,a-2,2,0,7),n.fill()}),Af=()=>rt(640,256,(n,e,t)=>{n.fillStyle="#1d4a80",n.fillRect(0,0,e,t),n.strokeStyle="#e9f1f8",n.lineWidth=8,n.strokeRect(10,10,e-20,t-20),ge(n,"\u96E8\u591C\u753A\u5185\u4F1A",34,48,{size:28,weight:700,color:"#cfe3f6",spacing:4}),ge(n,"\u96E8\u591C\u753A \u4E8C\u4E01\u76EE",e/2,122,{size:86,weight:800,color:"#ffffff",align:"center",spacing:4}),ge(n,"AMAYADORI-CHO 2-CHOME",e/2,204,{size:30,weight:600,color:"#cfe3f6",align:"center",spacing:4})}),Rf=()=>rt(720,240,(n,e,t)=>{n.fillStyle="#3c2a25",n.fillRect(0,0,e,t),n.fillStyle="#f1e2c6",n.fillRect(16,16,e-32,t-32),n.strokeStyle="#5a3c2d",n.lineWidth=7,n.strokeRect(34,34,e-68,t-68),ge(n,"\u7530\u53E3\u5546\u5E97",e/2,106,{size:104,weight:800,color:"#4b2e21",align:"center",spacing:12}),ge(n,"\u9152 \u30FB \u305F\u3070\u3053 \u30FB \u65E5\u7528\u54C1",e/2,186,{size:30,weight:700,color:"#80563c",align:"center",spacing:5})}),Cf=()=>rt(160,640,(n,e,t)=>{n.fillStyle="#1e3d3a",n.fillRect(0,0,e,t),n.strokeStyle="#e9d391",n.lineWidth=8,n.strokeRect(10,10,e-20,t-20),["\u305F","\u3070","\u3053"].forEach((s,r)=>ge(n,s,e/2,118+r*170,{size:108,weight:800,color:"#f5e3b3",align:"center"})),n.fillStyle="#d95745",n.beginPath(),n.arc(e/2,568,36,0,7),n.fill(),ge(n,"\u9152",e/2,570,{size:42,weight:800,color:"#fff3da",align:"center"})}),Pf=()=>rt(1024,160,(n,e,t)=>{let i=n.createLinearGradient(0,0,0,t);i.addColorStop(0,"#2a3954"),i.addColorStop(.5,"#1b2940"),i.addColorStop(1,"#141f32"),n.fillStyle=i,n.fillRect(0,0,e,t),n.strokeStyle="#c7a566",n.lineWidth=5,n.strokeRect(12,12,e-24,t-24),n.strokeStyle="rgba(199,165,102,.45)",n.lineWidth=2,n.strokeRect(22,22,e-44,t-44),ge(n,"\u96E8\u591C\u306E\u30B3\u30F3\u30D3\u30CB",48,82,{size:54,weight:800,color:"#e6c584",spacing:5}),ge(n,"AMAYADORI MART  \xB7  CORNER DIORAMA",e/2+30,66,{size:28,weight:700,color:"#e7d9b8",align:"center",spacing:3}),ge(n,"scale 1:64  \u2014  a quiet, rainy night",e/2+30,112,{size:23,weight:500,color:"#a9bcd6",align:"center",spacing:2}),Di(n,e-78,82,15,"#e6c584"),Di(n,64,24,11,"#e6c584")}),If=()=>rt(256,96,(n,e,t)=>{n.fillStyle="#253b47",st(n,4,4,e-8,t-8,10),n.fill(),ge(n,"STAFF ONLY",e/2,40,{size:28,weight:800,color:"#f4ead2",align:"center",spacing:2}),ge(n,"\u95A2\u4FC2\u8005\u4EE5\u5916\u7ACB\u5165\u7981\u6B62",e/2,70,{size:17,weight:600,color:"#c5d6da",align:"center"})}),zf=()=>rt(360,96,(n,e,t)=>{n.clearRect(0,0,e,t),st(n,4,4,e-8,t-8,18),n.fillStyle="rgba(255,247,229,.94)",n.fill(),n.strokeStyle="#1e6b73",n.lineWidth=5,st(n,4,4,e-8,t-8,18),n.stroke(),ge(n,"\u81EA\u52D5\u30C9\u30A2",e/2,36,{size:28,weight:800,color:"#1e5e67",align:"center",spacing:3}),ge(n,"AUTOMATIC DOOR",e/2,68,{size:16,weight:700,color:"#3c7f86",align:"center",spacing:1})}),Lf=()=>rt(256,256,(n,e,t)=>{n.fillStyle="#1a4f5a",n.beginPath(),n.arc(128,128,124,0,7),n.fill(),n.fillStyle="#fff6e4",n.beginPath(),n.arc(128,128,104,0,7),n.fill(),n.strokeStyle="#375664",n.lineWidth=5;for(let i=0;i<12;i++){let s=i/12*Math.PI*2,r=i%3===0?82:90,a=98;n.beginPath(),n.moveTo(128+Math.cos(s)*r,128+Math.sin(s)*r),n.lineTo(128+Math.cos(s)*a,128+Math.sin(s)*a),n.stroke()}n.lineCap="round",n.strokeStyle="#1f3a48",n.lineWidth=9,n.beginPath(),n.moveTo(128,128),n.lineTo(128+Math.cos(-Math.PI*.62)*50,128+Math.sin(-Math.PI*.62)*50),n.stroke(),n.lineWidth=6,n.beginPath(),n.moveTo(128,128),n.lineTo(128+Math.cos(Math.PI*.05)*76,128+Math.sin(Math.PI*.05)*76),n.stroke(),n.fillStyle="#e67a52",n.beginPath(),n.arc(128,128,9,0,7),n.fill()}),Df=()=>rt(512,256,(n,e,t)=>{n.clearRect(0,0,e,t),n.fillStyle="rgba(57,139,132,.82)";for(let i=0;i<3;i++){let s=74+i*120;n.beginPath(),n.moveTo(s,30),n.lineTo(s+44,94),n.lineTo(s+16,94),n.lineTo(s+16,180),n.lineTo(s-16,180),n.lineTo(s-16,94),n.lineTo(s-44,94),n.closePath(),n.fill()}n.fillStyle="rgba(224,170,66,.88)",st(n,310,190,152,40,20),n.fill(),ge(n,"\u30EC\u30B8\u306F\u3053\u3061\u3089",386,211,{size:24,weight:800,color:"#fff8e8",align:"center"})});var Uf=()=>rt(1024,128,(n,e,t)=>{let i=n.createLinearGradient(0,0,0,t);i.addColorStop(0,"#fff3d2"),i.addColorStop(1,"#ffd692"),n.fillStyle=i,n.fillRect(0,0,e,t),n.fillStyle="#ef8c4a",n.fillRect(0,0,e,10),n.fillRect(0,t-10,e,10),ge(n,"\u304A\u306B\u304E\u308A \u30FB \u304A\u5F01\u5F53 \u30FB \u30B5\u30F3\u30C9\u30A4\u30C3\u30C1",e/2,50,{size:44,weight:800,color:"#7b4b28",align:"center",spacing:3}),ge(n,"\u3067\u304D\u305F\u3066\u3092\u3001\u3042\u307E\u3084\u3069\u308A\u3067\u3002",e/2,95,{size:24,weight:600,color:"#a36e43",align:"center",spacing:2})}),Nf=()=>rt(1024,128,(n,e,t)=>{let i=n.createLinearGradient(0,0,e,0);i.addColorStop(0,"#1d6e82"),i.addColorStop(1,"#2c9bb0"),n.fillStyle=i,n.fillRect(0,0,e,t),n.fillStyle="rgba(255,255,255,.16)",n.fillRect(0,0,e,8),ge(n,"DRINK",56,62,{size:64,weight:800,color:"#ffffff",spacing:4}),ge(n,"\u3064\u3081\u305F\u301C\u3044\u304A\u98F2\u307F\u7269",360,64,{size:38,weight:700,color:"#d5f7fb",spacing:2}),Di(n,952,62,24,"#ffe095")});function Of(n,e,t,i=0){let s=new gt;s.position.set(e,.14,t),s.rotation.y=i,n.add(s);let r=A(15003378,{emissive:5004130,emissiveIntensity:.26}),a=A(2786460,{emissive:1525588,emissiveIntensity:.3});s.add(E(.92,1.78,.68,r,{y:.93,z:0})),s.add(E(.95,.12,.7,A(13886441),{y:1.88,z:0})),s.add(E(.96,.045,.715,a,{y:1.815,z:0,edge:!1})),s.add(E(.96,.05,.715,A(2854307),{y:.055,z:0,edge:!1})),s.add(E(.025,1.2,.46,a,{x:-.466,y:1.02,z:0,edge:!1})),s.add(E(.025,1.2,.46,a,{x:.466,y:1.02,z:0,edge:!1}));for(let h of[-1,1])for(let f of[-1,1])s.add(E(.08,.05,.08,A(3425617),{x:h*.36,y:.025,z:f*.25,edge:!1}));let o=new Fe({map:Mf(),toneMapped:!1}),l=Re(.85,1.7,o,{x:0,y:.96,z:.3415});l.renderOrder=3,s.add(l),s.add(E(.42,.035,.075,A(3491156),{x:-.02,y:.355,z:.375})),s.add(E(.11,.2,.04,A(5137009),{x:.34,y:.88,z:.36})),s.add(E(.055,.016,.02,ut(16766830,{toneMapped:!1}),{x:.34,y:.93,z:.383,edge:!1,cast:!1})),s.add(E(.055,.016,.02,ut(10482431,{toneMapped:!1}),{x:.34,y:.88,z:.383,edge:!1,cast:!1})),s.add(E(.06,.05,.02,A(1911350),{x:.34,y:.82,z:.383,edge:!1,cast:!1})),s.add(Ne(.09,.09,.02,A(15835213,{emissive:8276510,emissiveIntensity:.35}),{x:-.32,y:1.88+.062,z:.16,seg:18,edge:!1})),Bt(s,0,1.1,.55,[2.1,2.5],10938367,.22),Bt(s,0,.25,.45,1.2,10938367,.14);let c=new Js(10476799,10,4.6,2);return c.position.set(0,1.1,.75),s.add(c),{group:s,frontMat:o,light:c}}function Ff(n,e,t,i=0){let s=new gt;s.position.set(e,.14,t),s.rotation.y=i,n.add(s);let r=A(14870758,{emissive:5002581,emissiveIntensity:.22}),a=A(3965068,{emissive:1851976,emissiveIntensity:.25});s.add(E(.64,.8,.4,r,{y:.42})),s.add(E(.68,.075,.44,a,{y:.85})),s.add(E(.66,.06,.42,A(2912122),{y:.065,edge:!1}));for(let o=0;o<2;o++){let l=o===0?-.155:.155,c=new it(new Nn(.075,18),ut(1319470));c.position.set(l,.66,.203),s.add(c);let h=en(.08,.012,A(10925497),{x:l,y:.66,z:.207,radialSeg:6,tubularSeg:18});s.add(h);let f=E(.25,.1,.015,A(o===0?5614025:7648890,{emissive:o===0?2248288:2969903,emissiveIntensity:.3}),{x:l,y:.44,z:.207,edge:!1});s.add(f);let d=E(.17,.03,.017,A(15985879),{x:l,y:.44,z:.212,edge:!1,cast:!1});s.add(d)}return s}function Bf(n,e,t,i=0){let s=new gt;s.position.set(e,.14,t),s.rotation.y=i,n.add(s);let r=A(1516082),a=A(12899037,{emissive:5201259,emissiveIntensity:.2}),o=A(4165525,{emissive:1523266,emissiveIntensity:.3}),l=A(15327176,{emissive:6247746,emissiveIntensity:.2}),c=A(2437695),h=A(12043987,{emissive:5201e3,emissiveIntensity:.25}),f=A(5979955),d=.37,u=[-.52,.56],x=new gi({color:12110298,transparent:!0,opacity:.7});function g(Ye){let $=en(.33,.038,r,{x:0,y:d,z:Ye,ry:Math.PI/2,hull:1.05,radialSeg:7,tubularSeg:26});s.add($);let oe=en(.288,.011,a,{x:0,y:d,z:Ye,ry:Math.PI/2,radialSeg:5,tubularSeg:26});s.add(oe);let Ee=[];for(let nt=0;nt<14;nt++){let Z=nt/14*Math.PI*2;Ee.push(new P(0,0,0),new P(Math.cos(Z)*.285,Math.sin(Z)*.285,0))}let he=new wt().setFromPoints(Ee),We=new Ii(he,x);We.rotation.y=Math.PI/2,We.position.set(0,d,Ye),We.raycast=()=>{},s.add(We),s.add(Ne(.033,.033,.11,h,{x:0,y:d,z:Ye,rz:Math.PI/2,seg:12,hull:1.08}));let Ke=new qs(.368,.022,6,20,Math.PI*.92);Ke.rotateZ(Math.PI*.04),Ke.rotateY(Math.PI/2);let Ze=qn(Ke,o,{x:0,y:d,z:Ye,hull:1.07});s.add(Ze)}g(u[0]),g(u[1]);let p=[0,.365,-.08],m=[0,d,u[0]],T=[0,d,u[1]],M=[0,.82,-.27],y=[0,.98,-.3],U=[0,.97,.35],R=[0,.74,.42],z=(Ye,$,oe,Ee=o,he=1.24)=>pt(Ye,$,oe,Ee,{parent:s,hull:he,seg:10});z(m,p,.018),z(p,R,.026),z(M,U,.022),z(p,y,.024),z(U,R,.03),z(m,M,.016,o,1.22),z(R,T,.02,h,1.24),z(y,[0,1.06,-.31],.016,h);let L=Yt(.11,f,{x:0,y:1.075,z:-.32,hull:1.08,seg:16,rings:10});L.scale.set(1.05,.36,1.65),s.add(L),z(U,[0,1.15,.35],.018,h);let S=[[.27,1.14,.28],[.1,1.17,.35],[-.1,1.17,.35],[-.27,1.14,.28]];z(S[0],S[1],.018,h),z(S[1],S[2],.018,h),z(S[2],S[3],.018,h),pt([.285,1.138,.27],[.2,1.155,.315],.028,c,{parent:s,seg:10,hull:1.06}),pt([-.285,1.138,.27],[-.2,1.155,.315],.028,c,{parent:s,seg:10,hull:1.06});let b=Yt(.035,A(15845721),{x:.1,y:1.21,z:.354,hull:1.07,seg:10,rings:8});b.scale.set(1,.7,1),s.add(b),s.add(en(.085,.012,h,{x:.052,y:p[1],z:p[2],ry:Math.PI/2,radialSeg:5,tubularSeg:22})),pt([.062,p[1],p[2]],[.075,p[1]-.14,p[2]+.11],.012,h,{parent:s,seg:8}),s.add(E(.09,.022,.07,c,{x:.075,y:p[1]-.145,z:p[2]+.12})),pt([-.06,p[1],p[2]],[-.072,p[1]+.13,p[2]-.11],.012,h,{parent:s,seg:8}),s.add(E(.09,.022,.07,c,{x:-.072,y:p[1]+.135,z:p[2]-.12})),s.add(E(.022,.085,.52,o,{x:.07,y:.43,z:-.3,edge:!1}));let C=[.11,.84,-.82];for(let Ye of[-1,1])pt([Ye*.1,.84,-.82],[Ye*.1,.86,-.3],.012,h,{parent:s,seg:8}),pt([Ye*.1,.84,-.6],[Ye*.045,d,u[0]],.01,h,{parent:s,seg:8});for(let Ye of[-.82,-.64,-.46,-.3])pt([-.1,.845,Ye],[.1,.845,Ye],.01,h,{parent:s,seg:8});let Y=0,B=.95,V=.68,F=.36,W=.23,se=.27,q=F/2,re=W/2,fe=se/2,ue=[[-q,-re,-fe],[q,-re,-fe],[q,-re,fe],[-q,-re,fe],[-q,re,-fe],[q,re,-fe],[q,re,fe],[-q,re,fe]],be=(Ye,$)=>pt([Y+Ye[0],B+Ye[1],V+Ye[2]],[Y+$[0],B+$[1],V+$[2]],.008,h,{parent:s,seg:6,cast:!1});for(let[Ye,$]of[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]])be(ue[Ye],ue[$]);for(let Ye=-1;Ye<=1;Ye++){let $=Ye*.1;be([$,-re,-fe],[$,re,-fe]),be([$,-re,fe],[$,re,fe]),be([-q,-re,$],[-q,re,$]),be([q,-re,$],[q,re,$])}return pt([-.11,.84,V+.06],[-.02,.72,.43],.011,h,{parent:s,seg:8}),pt([.11,.84,V+.06],[.02,.72,.43],.011,h,{parent:s,seg:8}),s.add(E(.17,.19,.11,A(15852744,{emissive:6708040,emissiveIntensity:.2}),{x:.03,y:B-.01,z:V,edge:!1})),s.add(E(.172,.045,.112,A(15764302),{x:.03,y:B+.03,z:V,edge:!1,cast:!1})),pt([-.08,B+.02,V+.02],[-.15,B+.26,V-.02],.014,A(7319923),{parent:s,seg:7}),pt([-.06,B+.02,V-.01],[-.09,B+.24,V-.07],.012,A(8833156),{parent:s,seg:7}),pt([-.04,.33,-.13],[-.2,.03,-.28],.012,h,{parent:s,seg:8}),s.add(E(.03,.06,.02,ut(16738892,{toneMapped:!1}),{x:0,y:.65,z:-.9,edge:!1,cast:!1})),s}function kf(n,e,t,i=0){let s=new gt;s.position.set(e,.14,t),s.rotation.y=i,n.add(s);let r=A(9413299,{emissive:3950934,emissiveIntensity:.22});s.add(Ne(.17,.15,.035,A(4347238),{y:.02,seg:20})),s.add(Ne(.13,.13,.015,A(2504775),{y:.04,seg:20})),s.add(en(.16,.017,r,{y:.42,rx:Math.PI/2,radialSeg:7,tubularSeg:24,hull:1.08})),s.add(en(.155,.015,r,{y:.24,rx:Math.PI/2,radialSeg:7,tubularSeg:24,hull:1.08}));for(let l=0;l<6;l++){let c=l/6*Math.PI*2,h=Math.sin(c)*.158,f=Math.cos(c)*.158;pt([h,.035,f],[h,.42,f],.011,r,{parent:s,seg:7,hull:1.2})}let a=rt(160,64,(l,c,h)=>{l.fillStyle="#f4ead2",st(l,3,3,c-6,h-6,12),l.fill(),ge(l,"\u304B\u3055",c/2,h/2+2,{size:34,weight:800,color:"#25545a",align:"center"})});s.add(Re(.18,.07,new Fe({map:a,toneMapped:!1}),{x:0,y:.35,z:.165}));let o=[{c:13624302,handle:15919832,clear:!0},{c:15976282,handle:3884629},{c:15765161,handle:16182489},{c:3232380,handle:13280886},{c:8309432,handle:3884629}];return o.forEach((l,c)=>{let h=c/o.length*Math.PI*2+.4,f=new gt,d=.075;f.position.set(Math.sin(h)*d,0,Math.cos(h)*d),f.rotation.z=Math.sin(h)*.14,f.rotation.x=-Math.cos(h)*.14,f.rotation.y=h;let u=A(l.c,{emissive:l.c,emissiveIntensity:.12}),x=new mn(.026,.074,.56,8,1),g=qn(x,u,{y:.52,hull:1.06,seg:8});f.add(g),f.add(en(.066,.007,A(16777215,{emissive:9077877,emissiveIntensity:.2}),{y:.27,rx:Math.PI/2,radialSeg:5,tubularSeg:12})),f.add(Ne(.01,.01,.16,r,{y:.86,seg:7})),f.add(Ne(.018,.012,.07,A(l.handle),{y:.95,seg:10})),f.add(en(.04,.013,A(l.handle),{x:.04,y:.97,radialSeg:6,tubularSeg:14,arc:Math.PI,rz:0,hull:1.05})),f.add(Ne(.014,.008,.1,r,{y:.17,seg:7})),s.add(f)}),s}function Oi(n,e,t,i,s=0,r={}){let a=r.w??.82,o=r.h??.62,l=r.d??.34,c=new gt;c.position.set(e,t,i),c.rotation.y=s,n.add(c);let h=A(r.color??14542308,{emissive:5661283,emissiveIntensity:.2});c.add(E(a,o,l,h,{y:0})),c.add(E(a+.02,.045,l+.02,A(12569552),{y:o/2-.015}));let f=-a*.15,d=new it(new Nn(o*.38,24),ut(2504520));d.position.set(f,0,l/2+.006),c.add(d),c.add(en(o*.4,.02,A(15199984),{x:f,y:0,z:l/2+.02,radialSeg:7,tubularSeg:24}));for(let u=0;u<4;u++){let x=E(o*.27,.055,.018,A(9413041),{x:f,y:0,z:l/2+.02,rz:u*Math.PI/2+.5,edge:!1,cast:!1});x.position.x=f+Math.cos(u*Math.PI/2+.5)*o*.12,x.position.y=Math.sin(u*Math.PI/2+.5)*o*.12,c.add(x)}c.add(Ne(o*.08,o*.08,.03,A(13358811),{x:f,y:0,z:l/2+.035,rx:Math.PI/2,seg:12,edge:!1}));for(let u=0;u<6;u++)c.add(E(a*.2,.012,.012,ut(5004653),{x:a*.29,y:o*.18-u*.05,z:l/2+.006,edge:!1,cast:!1}));if(c.add(E(a*.22,.055,.012,A(3112584),{x:a*.29,y:-o*.3,z:l/2+.008,edge:!1,cast:!1})),pt([a*.42,-o*.25,-l*.25],[a*.62,-o*.25,-l*.25],.028,A(14210245),{parent:c,seg:8}),r.mounted){c.add(E(a*.9,.035,l*.8,A(5991805),{y:-o/2-.025,z:-.02}));for(let u of[-1,1])c.add(E(.045,.045,l*.9,A(5202290),{x:u*a*.32,y:-o/2-.05,z:-.02}))}else c.add(E(a*.9,.06,l*.9,A(6912649),{y:-o/2-.03}));return c}function sh(n,e,t,i=1,s=0){let r=new gt;r.position.set(e,.14,t),r.scale.setScalar(i),n.add(r);let a=A(s===0?11693650:4156023,{emissive:4008481,emissiveIntensity:.2});r.add(Ne(.16,.115,.26,a,{y:.13,hull:1.07,seg:16})),r.add(Ne(.17,.17,.045,a,{y:.26,hull:1.05,seg:16})),r.add(Ne(.135,.135,.02,A(3352864),{y:.287,seg:16,edge:!1}));let o=[A(4164456,{emissive:1850928,emissiveIntensity:.25}),A(5809267,{emissive:2378293,emissiveIntensity:.25}),A(3110237,{emissive:1521709,emissiveIntensity:.25})];if((s===0?[[0,.55,0,.23],[.14,.48,.04,.17],[-.13,.5,-.03,.18],[.02,.74,-.02,.16],[-.05,.62,.13,.14]]:[[0,.42,0,.18],[.1,.62,.02,.14],[-.09,.6,.03,.13],[0,.84,0,.16],[-.02,.75,.05,.11]]).forEach((c,h)=>{let f=Yt(c[3],o[h%3],{x:c[0],y:c[1],z:c[2],hull:1.06,seg:10,rings:8});f.scale.set(1,s===0?.92:1.15,1),r.add(f)}),s===1)for(let[c,h]of[[-.08,.7],[.04,.9],[.09,.72]])pt([c*.4,.29,0],[c,h,.02],.012,A(4030041),{parent:r,seg:6});for(let[c,h,f,d]of s===0?[[.16,.65,.09,15900854],[-.15,.62,.07,15913082],[.05,.8,.1,16049872]]:[[.05,.73,.08,16099257],[-.08,.66,.08,16769678]])r.add(Yt(.032,A(d,{emissive:d,emissiveIntensity:.35}),{x:c,y:h,z:f,seg:8,rings:6,cast:!1}));return r}function bo(n,e,t,i={}){let s=new gt,r=i.groundY??.14;s.position.set(e,r,t),n.add(s);let a=i.height??5.6,o=A(i.color??8885670,{emissive:3424076,emissiveIntensity:.2}),l=A(4938604),c=A(14411240,{emissive:6318704,emissiveIntensity:.22}),h=A(2898764);s.add(Ne(.095,.145,a,o,{y:a/2,hull:[1.1,1.004,1.1],seg:14})),s.add(Ne(.08,.09,.1,o,{y:a+.04,seg:12,hull:1.08}));for(let x=0;x<3;x++)s.add(Ne(.15,.15,.16,A(x%2===0?14924623:2766404),{y:.95+x*.16,seg:16,edge:!1,cast:!1}));for(let x=0;x<9;x++){let g=x%2===0?1:-1;s.add(E(.18,.018,.018,l,{x:g*.12,y:1.8+x*.36,z:0,edge:!1,cast:!1}))}let f=[a-.34,a-.72],d=[1.72,1.34],u=[];if(f.forEach((x,g)=>{s.add(E(d[g],.085,.095,A(5070189),{y:x})),s.add(E(d[g]*.6,.05,.07,l,{y:x-.11}));for(let m of[-1,1])pt([m*d[g]*.3,x-.05,0],[m*.08,x-.4,0],.015,l,{parent:s,seg:6,cast:!1});[-.38,-.19,0,.19,.38].forEach(m=>{let T=m*d[g]/.86;s.add(Ne(.036,.05,.14,c,{x:T,y:x+.11,seg:10,hull:1.06,cast:!1})),s.add(Yt(.045,c,{x:T,y:x+.19,seg:10,rings:7,hull:1.06,cast:!1})),Math.abs(m)<.3&&u.push([e+T,r+x+.19,t])})}),i.transformer){let x=a-1.65;s.add(Ne(.21,.21,.62,A(7241359),{x:.3,y:x,seg:16,hull:1.07}));for(let g of[-.2,0,.2])s.add(en(.212,.018,l,{x:.3,y:x+g,rx:Math.PI/2,radialSeg:5,tubularSeg:18}));s.add(Ne(.21,.21,.05,A(8227995),{x:.3,y:x+.33,seg:16,edge:!1})),s.add(Ne(.07,.07,.18,c,{x:.3,y:x+.43,seg:10,hull:1.08})),s.add(E(.4,.07,.12,l,{x:.16,y:x-.12})),pt([.32,x-.32,.02],[.09,1.1,.04],.017,A(2240060),{parent:s,seg:7,cast:!1})}return i.box&&(s.add(E(.24,.32,.17,A(10267317),{x:-.04,y:2.35,z:.17})),s.add(E(.16,.02,.18,A(5530996),{x:-.04,y:2.44,z:.172,edge:!1}))),{group:s,anchors:u,height:a}}function Or(n,e,t,i=.5,s=.012,r=1055015){let a=new P(...e),o=new P(...t),l=a.clone().add(o).multiplyScalar(.5);l.y-=i*2;let c=new Xs(a,l,o),h=new io(c,28,s,5,!1),f=new it(h,new Fe({color:r,toneMapped:!1}));return f.castShadow=!1,f.receiveShadow=!1,f.raycast=()=>{},n.add(f),f}function d1(){return rt(256,256,(n,e,t)=>{let i=n.createLinearGradient(0,0,e,t);i.addColorStop(0,"#a8d8f3"),i.addColorStop(.45,"#4f7fa8"),i.addColorStop(1,"#22395f"),n.fillStyle=i,n.fillRect(0,0,e,t),n.fillStyle="rgba(255,225,160,.85)",st(n,150,98,72,58,10),n.fill(),n.fillStyle="rgba(255,170,90,.55)",n.fillRect(150,104,72,12),n.fillStyle="rgba(120,225,230,.55)",n.fillRect(150,130,72,10),n.fillStyle="rgba(24,42,72,.8)",n.beginPath(),n.moveTo(0,230),n.lineTo(70,165),n.lineTo(118,205),n.lineTo(168,178),n.lineTo(256,240),n.lineTo(256,256),n.lineTo(0,256),n.closePath(),n.fill(),n.strokeStyle="rgba(230,246,255,.5)",n.lineWidth=5,n.beginPath(),n.arc(80,60,100,.3,1.9),n.stroke(),n.fillStyle="rgba(240,250,255,.45)",n.beginPath(),n.ellipse(86,166,28,6,-.5,0,7),n.fill()})}function Hf(n,e,t,i,s=.35){let r=new gt;r.position.set(e,t,i),r.rotation.y=s,n.add(r);let a=A(15174988,{emissive:8275484,emissiveIntensity:.25});r.add(Ne(.33,.33,.07,A(13004599),{z:-.04,rx:Math.PI/2,seg:24}));let o=new it(new Nn(.3,28),new Fe({map:d1(),toneMapped:!1}));return o.position.z=.005,r.add(o),r.add(en(.31,.035,a,{z:.02,radialSeg:8,tubularSeg:28,hull:1.05})),r.add(E(.06,.34,.06,A(6122620),{y:-.44,z:-.08})),r}function rh(n="crossing"){return rt(256,256,(e,t,i)=>{e.clearRect(0,0,t,i),n==="crossing"?(e.fillStyle="#2c6db4",e.beginPath(),e.arc(128,128,118,0,7),e.fill(),e.strokeStyle="#f2f6fa",e.lineWidth=12,e.beginPath(),e.arc(128,128,110,0,7),e.stroke(),e.fillStyle="#f6f9fc",e.beginPath(),e.moveTo(128,62),e.lineTo(192,192),e.lineTo(64,192),e.closePath(),e.fill(),e.fillStyle="#2b4e81",e.beginPath(),e.arc(134,118,11,0,7),e.fill(),st(e,126,130,15,34,6),e.fill(),e.save(),e.translate(126,160),e.rotate(.35),st(e,-6,0,10,26,4),e.fill(),e.restore(),e.save(),e.translate(140,160),e.rotate(-.38),st(e,-4,0,10,26,4),e.fill(),e.restore()):n==="parking"?(e.fillStyle="#22599d",st(e,10,10,t-20,i-20,26),e.fill(),e.strokeStyle="#f3f7fb",e.lineWidth=9,st(e,22,22,t-44,i-44,20),e.stroke(),ge(e,"P",t/2,i/2+8,{size:170,weight:800,color:"#f6fafc",align:"center"})):(e.fillStyle="#d54a46",e.beginPath(),e.arc(128,128,118,0,7),e.fill(),e.strokeStyle="#f7f1e8",e.lineWidth=12,e.beginPath(),e.arc(128,128,110,0,7),e.stroke(),e.fillStyle="#f7f1e8",e.fillRect(50,112,156,32))})}function ah(n,e,t,i,s,r,a,o=0){let l=new gt;l.position.set(t,i,s),l.rotation.y=o,n.add(l),l.add(E(r+.04,a+.04,.035,A(8885668),{z:-.02}));let c=new Fe({map:e,transparent:!0,toneMapped:!1});return l.add(Re(r,a,c,{z:.002})),l}function Vf(n,e,t,i,s=0){let r=new gt;r.position.set(e,t,i),r.rotation.y=s,n.add(r),r.add(E(.76,.33,.035,A(1720171),{z:-.018}));let a=new Fe({map:Af(),toneMapped:!1});return r.add(Re(.72,.29,a,{z:.003})),r}var ye=N.floor,Qn=N.ceil,So=(n,e)=>(n%e+e)%e;function Fr(n,e,t,i=256,s=96,r=46){return rt(i,s,(a,o,l)=>{a.fillStyle=e,a.fillRect(0,0,o,l),a.strokeStyle=t,a.lineWidth=4,a.strokeRect(5,5,o-10,l-10),ge(a,n,o/2,l/2+2,{size:r,weight:800,color:t,align:"center",spacing:2})})}function f1(){return rt(1024,40,(n,e,t)=>{n.fillStyle="#fff5e0",n.fillRect(0,0,e,t);let i=["#ef8a4b","#4fa6b8","#efc34e","#e86b6d"];for(let s=0;s<16;s++){let r=s*64;n.fillStyle=i[s%4],st(n,r+6,7,52,26,6),n.fill(),n.fillStyle="rgba(255,255,255,.9)";for(let a=0;a<5;a++)n.fillRect(r+12+a*8,15,4,4)}})}function Gf(n,e,t,i,s,r,a=0){let o=new Fe({map:n,toneMapped:!1}),l=Re(e,t,o,{x:i,y:s,z:r,ry:a});return l.renderOrder=3,l}function Wf(n,e){let t=new gt;t.name="store",n.add(t);let i={door:{},flickerMats:{},steam:[],signPulse:[]},s=A(14933195),r=A(15720386,{emissive:4862748,emissiveIntensity:.12}),a=A(2057581),o=A(3114380),l=A(15698508),c=A(1852752),h=A(2242627),f=A(13687263),d=A(4544110),u=A(5926022),x=A(16777215,{map:df()});x.map.wrapS=x.map.wrapT=Cn,x.map.repeat.set(3.2,3.8);let g=A(15653042,{emissive:6966828,emissiveIntensity:.2}),p=A(13678991,{emissive:5915430,emissiveIntensity:.15}),m=A(2318184,{emissive:1191731,emissiveIntensity:.2}),T=A(11846349,{emissive:3950674,emissiveIntensity:.16}),M=ut(1780538,{transparent:!0,opacity:.86}),y=f1(),U=new Fe({map:y,toneMapped:!1}),R=N.roof-.14,z=(N.x0+N.x1)/2,L=(N.z0+N.z1)/2;t.add(E(N.x1-N.x0,R,.14,s,{x:z,y:.14+R/2,z:N.z0+.07})),t.add(E(.14,R,N.z1-N.z0,s,{x:N.x0+.07,y:.14+R/2,z:L})),t.add(E(.035,.95,N.z1-N.z0-.1,A(6847117),{x:N.x0-.012,y:.14+.475,z:L,edge:!1})),t.add(E(.14,R,1.85,s,{x:N.x1-.07,y:.14+R/2,z:-5.475}));let S=N.z1- -4.52,b=(N.z1-4.52)/2;t.add(E(.14,N.roof-N.glassY1,S,s,{x:N.x1-.07,y:(N.roof+N.glassY1)/2,z:b})),t.add(E(.14,N.glassY0-.14,S,f,{x:N.x1-.07,y:(N.glassY0+.14)/2,z:b})),t.add(E(.035,.09,S,a,{x:N.x1+.008,y:.19,z:b,edge:!1})),t.add(E(.04,.05,S,a,{x:N.x1+.012,y:N.glassY0-.02,z:b,edge:!1}));let C=Ot.x0-N.x0;t.add(E(C,N.glassY0-.14,.14,f,{x:(Ot.x0+N.x0)/2,y:(N.glassY0+.14)/2,z:N.z1-.07})),t.add(E(C,.09,.035,a,{x:(Ot.x0+N.x0)/2,y:.19,z:N.z1+.008,edge:!1})),t.add(E(C,.05,.04,a,{x:(Ot.x0+N.x0)/2,y:N.glassY0-.02,z:N.z1+.012,edge:!1})),t.add(E(N.x1-Ot.x1,N.glassY1-.14,.14,s,{x:(N.x1+Ot.x1)/2,y:(N.glassY1+.14)/2,z:N.z1-.07})),t.add(E(N.x1-N.x0,N.roof-N.glassY1,.14,s,{x:z,y:(N.roof+N.glassY1)/2,z:N.z1-.07})),t.add(E(.13,R,.16,s,{x:N.x0+.065,y:.14+R/2,z:N.z1-.06})),t.add(E(.12,N.glassY1-.14,.16,s,{x:N.x1-.06,y:(N.glassY1+.14)/2,z:N.z1-.06})),t.add(E(.16,.22,.17,a,{x:N.x0+.08,y:.25,z:N.z1-.055,edge:!1})),t.add(E(.14,.22,.17,a,{x:N.x1-.07,y:.25,z:N.z1-.055,edge:!1})),t.add(E(.82,1.95,.05,A(8362150),{x:-1.15,y:.14+.975,z:N.z0-.02})),t.add(E(.34,.35,.02,M,{x:-1.15,y:1.62,z:N.z0-.05,edge:!1})),t.add(E(.05,.2,.04,T,{x:-.84,y:1.08,z:N.z0-.055}));let Y=A(13288113);t.add(E(.016,R,N.z1-N.z0,Y,{x:N.x0-.008,y:.14+R/2,z:L})),t.add(E(.016,R,1.85,Y,{x:N.x1+.008,y:.14+R/2,z:-5.475})),t.add(E(N.x1-N.x0,R,.016,Y,{x:z,y:.14+R/2,z:N.z0-.008})),t.add(E(.022,.12,N.z1-N.z0-.04,a,{x:N.x0-.026,y:1.22,z:L,edge:!1})),t.add(E(.022,.12,1.85,a,{x:N.x1+.026,y:1.22,z:-5.475,edge:!1})),t.add(E(.024,.72,.52,c,{x:N.x0-.032,y:2,z:-1.7}));let B=Re(.44,.62,new Fe({map:Nr("rainy"),toneMapped:!1}),{x:N.x0-.046,y:2,z:-1.7,ry:-Math.PI/2});B.renderOrder=3,t.add(B);for(let ce=0;ce<5;ce++)t.add(E(.024,.02,.44,h,{x:N.x0-.032,y:2.74-ce*.06,z:-3.35,edge:!1,cast:!1}));t.add(E(.07,.5,.36,A(10661814),{x:N.x0-.06,y:1.62,z:-4.75})),t.add(E(.024,.72,.52,c,{x:N.x1+.032,y:1.98,z:-4.95}));let V=Re(.44,.62,new Fe({map:Nr("ice"),toneMapped:!1}),{x:N.x1+.046,y:1.98,z:-4.95,ry:Math.PI/2});V.renderOrder=3,t.add(V);for(let ce=0;ce<5;ce++)t.add(E(.024,.02,.4,h,{x:N.x1+.032,y:2.78-ce*.06,z:-4.95,edge:!1,cast:!1}));Ne(.038,.038,R-.2,A(3232351),{x:N.x1+.055,y:.14+(R-.2)/2,z:N.z0+.42,hull:1.12,seg:10}),Oi(t,N.x1+.23,.14+.33,-5.72,Math.PI/2,{w:.76,h:.6,d:.34}),t.add(E(.3,.06,.2,h,{x:-1.15,y:2.46,z:N.z0-.12})),t.add(Yt(.055,ut(16769702,{toneMapped:!1}),{x:-1.15,y:2.38,z:N.z0-.17,seg:10,rings:7})),Bt(t,-1.15,2.38,N.z0-.24,[1.3,1.3],16761208,.32);for(let ce=0;ce<6;ce++)t.add(E(.62,.022,.024,h,{x:.75,y:2.7-ce*.055,z:N.z0-.024,edge:!1,cast:!1}));Ne(.045,.045,3.28,A(3232351),{x:N.x0-.07,y:1.78,z:N.z0+.22,hull:1.12,seg:10}),Ne(.045,.045,3.28,A(3232351),{x:N.x1+.06,y:1.78,z:N.z0+.22,hull:1.12,seg:10}),Ne(.045,.045,3.28,A(3232351),{x:N.x0-.06,y:1.78,z:N.z1-.12,hull:1.12,seg:10}),t.add(E(N.x1-N.x0+.26,.17,N.z1-N.z0+.26,d,{x:z,y:N.roof+.085,z:L}));let F=.25,W=N.roof+.17+F/2,se=N.x1-N.x0+.26,q=N.z1-N.z0+.26;t.add(E(se,F,.1,u,{x:z,y:W,z:N.z1+.08})),t.add(E(se,F,.1,u,{x:z,y:W,z:N.z0-.08})),t.add(E(.1,F,q,u,{x:N.x1+.08,y:W,z:L})),t.add(E(.1,F,q,u,{x:N.x0-.08,y:W,z:L})),t.add(E(se-.22,.04,q-.22,A(5333368),{x:z,y:N.roof+.2,z:L,edge:!1}));let re=N.ix1-N.ix0,fe=N.iz1-N.iz0,ue=(N.ix0+N.ix1)/2,be=(N.iz0+N.iz1)/2;t.add(E(re,.1,fe,x,{x:ue,y:ye-.05,z:be,edge:!1,cast:!1})),t.add(E(re,.08,.07,a,{x:ue,y:ye-.05,z:N.iz1+.015,edge:!1}));let Ye=ut(16772556,{toneMapped:!0}),$=Re(re,fe,Ye,{x:ue,y:Qn,z:be,rx:Math.PI/2});t.add($),t.add(Re(re,Qn-ye,g,{x:ue,y:(Qn+ye)/2,z:N.iz0+.012}));let oe=Re(fe,Qn-ye,g,{x:N.ix0+.012,y:(Qn+ye)/2,z:be,ry:Math.PI/2});t.add(oe),t.add(Re(re,.42,g,{x:ue,y:2.68,z:N.z1-.15,ry:Math.PI})),t.add(Re(fe,.42,g,{x:N.ix1-.06,y:2.68,z:be,ry:-Math.PI/2}));for(let ce of[-5.2,-3.6,-2,-.4])t.add(E(re,.07,.09,A(15128249),{x:ue,y:Qn-.04,z:ce,edge:!1,cast:!1}));let Ee=new Fe({color:12903935,transparent:!0,opacity:.05,depthWrite:!1,side:Vt}),he=new Fe({color:14020351,transparent:!0,opacity:.045,depthWrite:!1,side:Vt}),We=N.ix0,Ke=Ot.x0-.12,Ze=Ke-We,nt=(We+Ke)/2,Z=N.glassY1-N.glassY0,ie=(N.glassY1+N.glassY0)/2,I=N.z1-.112,Be=N.z1-.08;for(let ce of[We+.035,-3.15,-1.82,Ke-.035])t.add(E(.065,Z+.04,.11,c,{x:ce,y:ie,z:Be}));t.add(E(Ze+.08,.07,.12,c,{x:nt,y:N.glassY0+.01,z:Be})),t.add(E(Ze+.08,.075,.12,c,{x:nt,y:N.glassY1-.01,z:Be})),t.add(E(Ze,.05,.16,a,{x:nt,y:N.glassY0+.045,z:N.z1-.17,edge:!1,cast:!1})),t.add(Re(Ze-.1,Z-.06,Ee,{x:nt,y:ie,z:I}));let le=Re(Ze-.1,Z-.06,Mo({cols:5.4,opacity:.95}),{x:nt,y:ie,z:I+.004});le.renderOrder=11,t.add(le),i.glassFront=le;let Le=-4.5,_e=.72,je=_e-Le,Q=(Le+_e)/2,w=N.x1-.078,_=N.x1-.05;for(let ce of[Le+.01,-2.76,-1.02,_e-.01])t.add(E(.11,Z+.04,.065,c,{x:_,y:ie,z:ce}));t.add(E(.12,.07,je+.02,c,{x:_,y:N.glassY0+.01,z:Q})),t.add(E(.12,.075,je+.02,c,{x:_,y:N.glassY1-.01,z:Q})),t.add(E(.16,.05,je,a,{x:N.x1-.17,y:N.glassY0+.045,z:Q,edge:!1,cast:!1})),t.add(Re(je-.08,Z-.06,he,{x:w,y:ie,z:Q,ry:Math.PI/2}));let X=Re(je-.08,Z-.06,Mo({cols:6.5,opacity:.9,flip:!0}),{x:w+.004,y:ie,z:Q,ry:Math.PI/2});X.renderOrder=11,t.add(X),i.glassRight=X;let J=new gt;J.userData.dynamic=!0,t.add(J),t.add(E(.07,Z+.04,.14,c,{x:Ot.x0-.015,y:ie,z:N.z1-.06})),t.add(E(.07,Z+.04,.14,c,{x:Ot.x1+.015,y:ie,z:N.z1-.06})),t.add(E(Ot.x1-Ot.x0+.14,.085,.15,c,{x:Ot.cx,y:N.glassY1-.005,z:N.z1-.065})),t.add(E(Ot.x1-Ot.x0+.1,.05,.18,A(3689048),{x:Ot.cx,y:.165,z:N.z1-.03})),t.add(E(Ot.x1-Ot.x0,.015,.14,T,{x:Ot.cx,y:.193,z:N.z1-.01,edge:!1}));let ne=.75,ee=2.08,Xe=Ot.z,Ce=new Fe({color:13627135,transparent:!0,opacity:.06,depthWrite:!1,side:Vt});function ke(ce){let Me=new gt,we=.05,Te=c;Me.add(E(.05,ee,we,Te,{x:-(ne/2-.025),y:0,z:0})),Me.add(E(.05,ee,we,Te,{x:ne/2-.025,y:0,z:0})),Me.add(E(ne-.1,.055,we,Te,{x:0,y:ee/2-.03,z:0})),Me.add(E(ne-.1,.06,we,Te,{x:0,y:-ee/2+.03,z:0})),Me.add(E(ne-.2,.035,.03,T,{x:0,y:.55,z:.045,edge:!1}));let dt=ne-.1,_t=ee-.12;Me.add(Re(dt,_t,Ce,{x:0,y:0,z:0}));let Oe=Re(dt,_t,Mo({cols:2,opacity:.9}),{x:0,y:0,z:.006});if(Oe.renderOrder=12,Me.add(Oe),ce){let Qe=new Fe({map:zf(),transparent:!0,toneMapped:!1});Me.add(Re(.3,.08,Qe,{x:0,y:.76,z:.032}))}return Me}let yt=Ot.x0+ne/2-.005,pe=Ot.x1-ne/2+.005,Ge=ke(!1),tt=ke(!0);Ge.position.set(yt,.34+ee/2,Xe),tt.position.set(pe,.34+ee/2,Xe),J.add(Ge,tt),i.door.left=Ge,i.door.right=tt,i.door.leftClosedX=yt,i.door.rightClosedX=pe,i.door.travel=.55,t.add(E(.3,.075,.11,A(2372672),{x:Ot.cx,y:N.glassY1-.02,z:N.z1+.06}));let at=ut(9174964,{toneMapped:!1});t.add(E(.028,.028,.015,at,{x:Ot.cx+.07,y:N.glassY1-.02,z:N.z1+.122,edge:!1,cast:!1})),i.door.ledMat=at;let qe=rt(256,256,(ce,Me,we)=>{let Te=ce.createRadialGradient(Me/2,we*.18,0,Me/2,we*.18,we*.86);Te.addColorStop(0,"rgba(255,206,140,.95)"),Te.addColorStop(.4,"rgba(255,186,110,.42)"),Te.addColorStop(1,"rgba(255,170,90,0)"),ce.fillStyle=Te,ce.fillRect(0,0,Me,we)}),vt=new Fe({map:qe,transparent:!0,opacity:.05,blending:pn,depthWrite:!1,toneMapped:!1}),ft=Re(3.4,2.5,vt,{x:Ot.cx,y:.152,z:2,rx:-Math.PI/2});ft.renderOrder=6,t.add(ft),i.door.spillMat=vt;let At=A(2319211);t.add(E(7.24,.085,.86,At,{x:-1.1,y:2.54,z:1.35})),t.add(E(.86,.085,8.28,At,{x:2.07,y:2.54,z:-2.35}));let k=A(15982525,{emissive:8215603,emissiveIntensity:.28});t.add(E(7.14,.022,.78,k,{x:-1.1,y:2.493,z:1.35,edge:!1,cast:!1})),t.add(E(.78,.022,8.2,k,{x:2.06,y:2.493,z:-2.35,edge:!1,cast:!1})),t.add(E(7.26,.075,.045,l,{x:-1.1,y:2.535,z:1.79})),t.add(E(.045,.075,8.3,l,{x:2.515,y:2.535,z:-2.35})),t.add(E(.045,.075,.86,l,{x:-4.72,y:2.535,z:1.35})),t.add(E(7.24,.02,.03,r,{x:-1.1,y:2.495,z:1.8,edge:!1})),t.add(E(.03,.02,8.28,r,{x:2.52,y:2.495,z:-2.35,edge:!1}));let Pe=ut(16773317,{toneMapped:!1}),K=new Nn(.085,18);for(let ce of[-3.7,-2.2,-.7,.8,2.05]){let Me=new it(K,Pe);Me.rotation.x=Math.PI/2,Me.position.set(ce,2.481,1.36),t.add(Me)}for(let ce of[-5.3,-3.8,-2.3,-.8,.7]){let Me=new it(K,Pe);Me.rotation.x=Math.PI/2,Me.position.set(2.06,2.481,ce),t.add(Me)}for(let ce of[-3.7,-2.2,-.7,.8,2.05])t.add(Ne(.1,.11,.025,A(2966863),{x:ce,y:2.477,z:1.36,seg:16,edge:!1,cast:!1}));for(let ce of[-5.3,-3.8,-2.3,-.8,.7])t.add(Ne(.1,.11,.025,A(2966863),{x:2.06,y:2.477,z:ce,seg:16,edge:!1,cast:!1}));t.add(E(5.95,.79,.12,c,{x:-1.44,y:3,z:1.045})),t.add(E(5.77,.62,.02,A(16773596,{emissive:16767392,emissiveIntensity:.35}),{x:-1.44,y:3,z:1.11,edge:!1}));let ae=new Fe({map:gf(),toneMapped:!1}),Ue=Re(5.8,.66,ae,{x:-1.44,y:3,z:1.122});Ue.renderOrder=3,t.add(Ue),i.flickerMats.signFront=ae,Bt(t,-1.44,3,1.18,[7.6,2.1],16766365,.11),t.add(E(.12,.79,6.08,c,{x:1.78,y:3,z:-2.72})),t.add(E(.02,.62,5.92,A(16773596,{emissive:16767392,emissiveIntensity:.35}),{x:1.846,y:3,z:-2.72,edge:!1}));let De=new Fe({map:yf(),toneMapped:!1}),ht=Re(5.95,.66,De,{x:1.86,y:3,z:-2.72,ry:Math.PI/2});ht.renderOrder=3,t.add(ht),i.flickerMats.signSide=De,Bt(t,1.95,3,-2.72,[2.1,7.7],10478304,.09);let Ft=ut(16775140,{toneMapped:!1}),nn=[-4,-2.4,-.8,.8];for(let ce of nn)for(let Me of[-5.15,-3.45,-1.75,-.15])t.add(E(.26,.03,1.12,Ft,{x:ce,y:Qn-.075,z:Me,edge:!1,cast:!1})),t.add(E(.32,.022,1.18,A(14798766),{x:ce,y:Qn-.055,z:Me,edge:!1,cast:!1})),t.add(E(.245,.032,1.1,Ft,{x:ce,y:Qn-.078,z:Me,edge:!1,cast:!1}));{let Te=-2.6999999999999997,dt=ye,_t=2.45,Oe=_t-dt,Qe=N.iz0,v=-5.56,D=v-Qe,H=(Qe+v)/2,G=A(1982544);t.add(E(.06,Oe,D,G,{x:-4.26+.03,y:dt+Oe/2,z:H})),t.add(E(.06,Oe,D,G,{x:-1.14-.03,y:dt+Oe/2,z:H})),t.add(E(3.12,.12,D,G,{x:Te,y:_t-.06,z:H})),t.add(E(3.12,.22,D,G,{x:Te,y:dt+.11,z:H}));let O=new Fe({color:16774361,toneMapped:!1});t.add(Re(3.12-.1,Oe-.38,O,{x:Te,y:dt+.22+(Oe-.34)/2,z:Qe+.06}));let te=[.7,1.1,1.5,1.9];for(let j of te)t.add(E(3.12-.12,.035,.42,A(15525593,{emissive:8022866,emissiveIntensity:.4}),{x:Te,y:j,z:Qe+.24,edge:!1,cast:!1})),t.add(E(3.12-.12,.018,.025,A(12309465),{x:Te,y:j+.024,z:Qe+.455,edge:!1,cast:!1}));let me=[15883341,4172262,5882235,16168266,15826854,9202656,15788760,5557189,16767066,16747084,6797567,15231570],Se=16;for(let j=0;j<Se;j++){let xe=-4.069999999999999+j*(2.74/(Se-1));for(let Ve=0;Ve<4;Ve++){let $e=te[Ve]+.02,Dt=me[(j*3+Ve*5+j%2)%me.length];if(Ve===0)e.addBox(xe,$e+.23/2,Qe+.27,.14,.23,.14,Dt,0,.32),e.addBox(xe,$e+.23+.012,Qe+.27,.14*.62,.03,.14*.62,16315108,0,.3),e.addBox(xe,$e+.23*.56,Qe+.345,.14*.72,.23*.28,.012,16644072,0,.3);else{let et=Ve===3?.25:.22;e.addCyl(xe,$e+et/2,Qe+.27,.047,et,Dt,.3),e.addCyl(xe,$e+et+.015,Qe+.27,.033,.035,16315622,.35),e.addCyl(xe,$e+et*.55,Qe+.27,.048,.085,16774884,.3)}}}let ve=3.12/5;for(let j=0;j<=5;j++)t.add(E(.045,Oe-.36,.06,G,{x:-4.26+j*ve,y:dt+.22+(Oe-.36)/2,z:v+.015}));t.add(E(3.12,.06,.06,G,{x:Te,y:_t-.19,z:v+.015})),t.add(E(3.12,.06,.06,G,{x:Te,y:dt+.27,z:v+.015}));let Ie=new Fe({color:13168127,transparent:!0,opacity:.09,depthWrite:!1,side:Vt});for(let j=0;j<5;j++){let xe=-4.26+(j+.5)*ve;t.add(Re(ve-.06,Oe-.48,Ie,{x:xe,y:dt+.22+(Oe-.34)/2,z:v+.03})),t.add(Ne(.013,.013,.42,T,{x:xe+ve*.34,y:dt+1.12,z:v+.07,seg:8,edge:!1,cast:!1})),t.add(E(.04,.025,.04,T,{x:xe+ve*.34,y:dt+1.33,z:v+.055,edge:!1,cast:!1}))}let He=new Fe({map:Nf(),toneMapped:!1});t.add(E(3.12+.06,.32,.09,G,{x:Te,y:2.64,z:v-.03})),t.add(Re(3.12-.02,.28,He,{x:Te,y:2.64,z:v+.022}))}{let ce=N.iz0+.035,Me=-.57,we=.82,Te=1.96;t.add(E(we,Te,.055,A(12044233,{emissive:5067088,emissiveIntensity:.2}),{x:Me,y:ye+Te/2,z:ce})),t.add(E(.07,Te+.1,.08,c,{x:Me-we/2-.035,y:ye+Te/2,z:ce+.01})),t.add(E(.07,Te+.1,.08,c,{x:Me+we/2+.035,y:ye+Te/2,z:ce+.01})),t.add(E(we+.16,.07,.08,c,{x:Me,y:ye+Te+.035,z:ce+.01})),t.add(E(.58,.55,.02,A(10334389),{x:Me,y:ye+.48,z:ce+.035})),t.add(E(.58,.55,.02,A(10334389),{x:Me,y:ye+1.12,z:ce+.035})),t.add(E(.25,.27,.02,M,{x:Me,y:ye+1.72,z:ce+.04})),t.add(E(.025,.15,.035,T,{x:Me+.3,y:ye+1.02,z:ce+.065}));let dt=new Fe({map:If(),toneMapped:!0});t.add(Re(.33,.125,dt,{x:Me,y:ye+1.38,z:ce+.07}));let _t=.42,Oe=.8,Qe=1.84,v=.34,D=ce+v/2;t.add(E(Oe,Qe,v,A(10139835,{emissive:4677989,emissiveIntensity:.25}),{x:_t,y:ye+Qe/2,z:D}));for(let Ie=0;Ie<2;Ie++)for(let He=0;He<2;He++){let j=_t-Oe/4+Ie*Oe/2,xe=ye+(He===0?Qe*.25:Qe*.75);t.add(E(Oe/2-.05,Qe/2-.05,.025,A(12046544),{x:j,y:xe,z:D+v/2+.012}));for(let Ve=0;Ve<4;Ve++)t.add(E(.2,.018,.012,h,{x:j,y:xe+.4-Ve*.055,z:D+v/2+.029,edge:!1,cast:!1}));t.add(E(.03,.1,.025,T,{x:j+(Ie===0?.13:-.13),y:xe-.02,z:D+v/2+.035,edge:!1}))}t.add(E(.6,.22,.26,A(13083251),{x:.38,y:ye+Qe+.11,z:D})),t.add(E(.42,.17,.22,A(13939587),{x:.48,y:ye+Qe+.31,z:D})),t.add(E(.62,.03,.27,A(9136708),{x:.38,y:ye+Qe+.12,z:D,edge:!1,cast:!1}));let H=1.18,G=N.iz0+.24;t.add(E(.62,1.58,.42,A(14147554,{emissive:5594463,emissiveIntensity:.22}),{x:H,y:ye+.79,z:G})),t.add(E(.52,.34,.03,A(2967640),{x:H,y:ye+1.24,z:G+.225})),t.add(E(.42,.24,.02,ut(8382703,{toneMapped:!1}),{x:H,y:ye+1.25,z:G+.245,edge:!1,cast:!1})),t.add(E(.46,.08,.06,A(1993072),{x:H,y:ye+1.48,z:G+.225})),t.add(E(.34,.09,.04,A(5926010),{x:H,y:ye+.94,z:G+.225}));for(let Ie=0;Ie<4;Ie++)for(let He=0;He<3;He++)t.add(E(.05,.035,.02,A(13096154),{x:H-.12+Ie*.08,y:ye+1+He*.055,z:G+.25,edge:!1,cast:!1}));let O=new Fe({map:Fr("ATM","#2a7a81","#f3fbf6",192,64,42),toneMapped:!1});t.add(Re(.36,.12,O,{x:H,y:ye+.55,z:G+.215}));let te=2.56,me=N.iz0+.07;t.add(Ne(.175,.175,.055,A(2054754),{x:-.55,y:te,z:me,rx:Math.PI/2,seg:24,edge:!1}));let Se=new Fe({map:Lf(),toneMapped:!1});t.add(Re(.33,.33,Se,{x:-.55,y:te,z:me+.036}));let ve=Gf(Nr("rainy"),.44,.62,.42,2.5,N.iz0+.03);t.add(ve)}{t.add(E(.62,.42,4.5,r,{x:-4.13,y:ye+.21,z:-3.25})),t.add(E(.03,.22,4.5-.06,m,{x:-3.81,y:ye+.14,z:-3.25,edge:!1})),t.add(E(.06,1.56,4.5,A(14864048,{emissive:8151103,emissiveIntensity:.32}),{x:-4.43,y:ye+.42+.78,z:-3.25}));for(let j of[-5.5+.03,-1-.03])t.add(E(.62,1.55,.06,r,{x:-4.13,y:ye+.42+.775,z:j})),t.add(E(.63,.08,.065,a,{x:-4.13,y:ye+.45,z:j,edge:!1}));t.add(Re(4.5-.08,1.2,ut(16773583,{toneMapped:!1}),{x:-4.39,y:ye+1.26,z:-3.25,ry:Math.PI/2})),t.add(E(.66,.16,4.5,a,{x:-4.11,y:ye+1.68,z:-3.25})),t.add(E(.07,.035,4.5-.15,ut(16775396,{toneMapped:!1}),{x:-3.9,y:ye+1.585,z:-3.25,edge:!1,cast:!1}));let _t=new Fe({map:Uf(),toneMapped:!1});t.add(Re(4.5-.12,.31,_t,{x:-3.772,y:ye+1.73,z:-3.25,ry:Math.PI/2}));let Oe=[{y:0,xFront:-3.81,top:ye+.42},{y:.46,depth:.48},{y:.73,depth:.4},{y:1,depth:.33}];for(let j=1;j<=3;j++){let xe=Oe[j].depth,Ve=ye+.42+Oe[j].y;t.add(E(xe,.035,4.5-.12,A(15919058,{emissive:9074519,emissiveIntensity:.32}),{x:-4.42+xe/2,y:Ve,z:-3.25,edge:!1,cast:!1})),t.add(E(.02,.045,4.5-.12,l,{x:-4.42+xe+.005,y:Ve+.012,z:-3.25,edge:!1,cast:!1}));let $e=Re(4.5-.14,.055,U,{x:-4.42+xe+.018,y:Ve-.005,z:-3.25,ry:Math.PI/2});$e.renderOrder=4,t.add($e)}{let j=Re(4.36,.055,U,{x:-3.79,y:ye+.375,z:-3.25,ry:Math.PI/2});j.renderOrder=4,t.add(j)}let Qe=[15895115,15886940,13995589,15910477,15039070,13076040],v=[6664302,15912802,15498089,10143324],D=ye+.42,H=0;for(let j=0;j<2;j++)for(let xe=-5.5+.26;xe<=-1-.2;xe+=.31){let Ve=-4.27+j*.28;e.addBox(Ve,D+.02,xe,.25,.04,.28,2042674,0,.22),e.addBox(Ve-.05,D+.048,xe-.03,.115,.022,.19,16578281,0,.35),e.addBox(Ve+.05,D+.05,xe-.04,.095,.026,.13,Qe[(H*3+j)%Qe.length],0,.35),e.addBox(Ve+.05,D+.05,xe+.075,.095,.026,.075,v[(H*2+j)%v.length],0,.35),e.addBox(Ve-.055,D+.058,xe+.085,.07,.016,.05,14048084,0,.36),H++}let G=new mn(.085,.085,.06,3,1,!1,Math.PI/2);G.rotateZ(Math.PI/2);let O=A(16644332,{emissive:11050630,emissiveIntensity:.35}),te=A(1849914),me=ye+.42+.46+.02;for(let j=-5.5+.28;j<=-1-.22;j+=.29)for(let xe=0;xe<2;xe++){let Ve=xe===0?-4.23:-4.03,$e=new gt,Dt=qn(G,O,{hull:1.07,cast:!1});Dt.position.y=.085,$e.add(Dt);let et=E(.064,.075,.055,te,{y:.033,edge:!1,cast:!1});$e.add(et);let Ae=E(.067,.02,.03,A([15895372,15290227,5418364,15976526][So(Math.round(j*10)+xe,4)],{emissive:7032368,emissiveIntensity:.3}),{y:.107,z:.004,edge:!1,cast:!1});$e.add(Ae),$e.position.set(Ve,me,j),t.add($e)}let Se=new mn(.095,.095,.07,3,1,!1,Math.PI/2);Se.rotateZ(Math.PI/2);let ve=A(16114616,{emissive:10257493,emissiveIntensity:.3}),Ie=ye+.42+.73+.02;for(let j=-5.5+.3;j<=-1-.25;j+=.36){let xe=new gt,Ve=qn(Se,ve,{hull:1.06,cast:!1});Ve.position.y=.095,xe.add(Ve);let $e=E(.076,.06,.07,A([6402415,15845453,15498087][So(Math.round(j*7),3)],{emissive:4934192,emissiveIntensity:.2}),{y:.06,edge:!1,cast:!1});xe.add($e),xe.position.set(-4.2,Ie,j),t.add(xe)}let He=ye+.42+1+.02;for(let j=-5.5+.26;j<=-1-.2;j+=.24){let xe=[15826332,6010848,15979871,7914630,16117728][So(Math.round(j*13),5)];e.addCyl(-4.25,He+.07,j,.045,.14,xe,.33),e.addCyl(-4.25,He+.15,j,.03,.025,16644332,.35),e.addBox(-4.04,He+.09,j,.11,.18,.1,[15985366,16040794,15895450][So(Math.round(j*9),3)],0,.3)}t.add(E(.22,.12,.3,m,{x:-3.68,y:ye+.42+.06,z:-1-.25,edge:!1})),t.add(E(.16,.08,.2,A(15918279),{x:-3.68,y:ye+.42+.145,z:-1-.25,edge:!1}))}function St({cx:ce,zStart:Me,zEnd:we,height:Te,headTex:dt,kind:_t}){let Oe=we-Me,Qe=(Me+we)/2,v=.35;t.add(E(v*2,.14,Oe,m,{x:ce,y:ye+.07,z:Qe})),t.add(E(v*2-.03,.035,Oe-.02,r,{x:ce,y:ye+.158,z:Qe,edge:!1,cast:!1})),t.add(E(.06,Te,Oe,p,{x:ce,y:ye+Te/2,z:Qe})),t.add(E(v*2+.03,.04,Oe+.03,r,{x:ce,y:ye+Te,z:Qe})),t.add(E(v*2,Te+.05,.055,p,{x:ce,y:ye+Te/2,z:Me})),t.add(E(v*2,Te+.05,.055,p,{x:ce,y:ye+Te/2,z:we}));for(let ve of[Me-.005,we+.005])t.add(E(v*2+.02,.07,.06,a,{x:ce,y:ye+.12,z:ve,edge:!1}));let D=[ye+.2,ye+.5,ye+.8,ye+1.1].filter(ve=>ve<ye+Te-.06);for(let ve of D){t.add(E(v-.05,.032,Oe-.1,A(15786696,{emissive:8546370,emissiveIntensity:.28}),{x:ce-.18,y:ve,z:Qe,edge:!1,cast:!1})),t.add(E(v-.05,.032,Oe-.1,A(15786696,{emissive:8546370,emissiveIntensity:.28}),{x:ce+.18,y:ve,z:Qe,edge:!1,cast:!1}));for(let Ie of[-1,1]){t.add(E(.022,.045,Oe-.1,l,{x:ce+Ie*(v-.039),y:ve+.012,z:Qe,edge:!1,cast:!1}));let He=Re(Oe-.14,.05,U,{x:ce+Ie*(v-.026),y:ve-.006,z:Qe,ry:Ie*Math.PI/2});He.renderOrder=4,t.add(He)}}let H=E(v*2-.02,.23,.045,c,{x:ce,y:ye+Te+.115,z:we+.04});t.add(H);let G=new Fe({map:dt,toneMapped:!1});t.add(Re(v*2-.07,.19,G,{x:ce,y:ye+Te+.115,z:we+.066}));let me=_t==="snacks"?[15751759,16758344,5026784,6667640,15761316,15782500,9399766,15764303,15289978,5753027,16748122,9096028]:[7321830,9688520,15984586,15836028,11116764,15702963,8309119,16241265,6271688,14147050,15043170],Se=_t==="snacks"?1:7;for(let ve=0;ve<D.length;ve++){let Ie=D[ve]+.02;for(let He of[-1,1]){let j=ce+He*.19,xe=Me+.19;for(;xe<we-.14;){Se=(Se*7+5)%97;let Ve=me[Se%me.length];if(ve===0&&(Se%3===0||_t==="daily"))if(_t==="snacks"||Se%2===0){e.addCyl(j,Ie+.145/2,xe,.06,.145,Ve,.26),e.addCyl(j,Ie+.145+.008,xe,.06*.96,.022,16577759,.34),e.addCyl(j,Ie+.145*.52,xe,.06*1.01,.07,16774104,.26),xe+=.17;continue}else{let Ae=.21+Se%4*.015;e.addCyl(j,Ie+Ae/2,xe,.047,Ae,Ve,.26),e.addCyl(j,Ie+Ae+.014,xe,.03,.035,11457757,.35),e.addCyl(j,Ie+Ae*.56,xe,.049,.08,16774623,.26),xe+=.15;continue}let $e=_t==="snacks"?.19+Se%4*.018:.16+Se%3*.03,Dt=.12,et=.13;e.addBox(j,Ie+$e/2,xe,Dt,$e,et,Ve,0,.28),e.addBox(j+He*(Dt/2+.002),Ie+$e*.6,xe,.006,$e*.32,et*.8,16643295,0,.3),e.addBox(j,Ie+$e+.004,xe,Dt*.82,.012,et*.82,me[(Se+3)%me.length],0,.28),xe+=_t==="snacks"?.175:.165}}}}St({cx:-2.3,zStart:-4.95,zEnd:-2.15,height:1.4,kind:"snacks",headTex:Ni("\u304A\u83D3\u5B50","SNACKS & SWEETS","#fff3dc","#6a3d2a","#f08b4b")}),St({cx:-.9,zStart:-4.85,zEnd:-2.45,height:1.36,kind:"daily",headTex:Ni("\u9EBA\u30FB\u65E5\u7528\u54C1","NOODLES & DAILY","#e9f7f5","#16535c","#3fa6b0")});{let we=1.8800000000000003,Te=(-4.4+-2.52)/2;t.add(E(we,.42,.44,r,{x:Te,y:ye+.21,z:.4})),t.add(E(we-.04,.12,.025,m,{x:Te,y:ye+.14,z:.628,edge:!1})),t.add(E(we+.02,.035,.5,p,{x:Te,y:ye+.435,z:.39}));let dt=vf(),_t=new Fe({map:dt,toneMapped:!1}),Oe=4,Qe=3,v=7,D=.238,H=(we-.22)/(v-1),G=[{y:ye+.52,z:.48,n:0,tilt:-.2},{y:ye+.72,z:.32,n:1,tilt:-.2}];for(let te of G){t.add(E(we-.06,.03,.14,p,{x:Te,y:te.y-.165,z:te.z,edge:!1,cast:!1}));for(let me=0;me<v;me++){let Se=(me+te.n*5)%(Oe*Qe),ve=Se%Oe,Ie=Math.floor(Se/Oe),He=new gt;He.add(E(D,.32,.018,A(15985369),{y:0,z:-.012,edge:!1,cast:!1}));let j=cf(D-.008,.312,Oe,Qe,ve,Ie),xe=new it(j,_t);xe.position.z=.001,He.add(xe),He.position.set(-4.4+.13+me*H,te.y+(me*7+te.n)%3*.006,te.z),He.rotation.x=te.tilt-.02*Math.sin(me*2.1),t.add(He)}}t.add(E(we-.16,.22,.05,c,{x:Te,y:ye+.97,z:.26}));let O=new Fe({map:Ni("\u96D1\u8A8C\u30FB\u30B3\u30DF\u30C3\u30AF","MAGAZINES & COMICS","#fff3de","#5a3a61","#a67cc0"),toneMapped:!1});t.add(Re(we-.22,.19,O,{x:Te,y:ye+.97,z:.288}));for(let te of[-4.4+.2,-2.52-.2])pt([te,ye+.45,.27],[te,ye+.86,.27],.02,c,{parent:t,cast:!1})}{t.add(E(.82,.8,.78,A(15331826,{emissive:7042164,emissiveIntensity:.25}),{x:1.03,y:ye+.8/2,z:-2.66})),t.add(E(.82+.01,.11,.78+.01,m,{x:1.03,y:ye+.09,z:-2.66,edge:!1})),t.add(E(.82+.02,.055,.78+.02,A(14016996),{x:1.03,y:ye+.8+.012,z:-2.66})),t.add(E(.82-.12,.015,.78-.12,ut(12907775,{toneMapped:!1}),{x:1.03,y:ye+.8+.045,z:-2.66,edge:!1,cast:!1}));let _t=[16164285,16770710,9427133,11061744,16102251,14529007],Oe=0;for(let D=0;D<5;D++)for(let H=0;H<3;H++){let G=.75+D*.14,O=-2.66-.22+H*.22;(D+H)%2===0?e.addCyl(G,ye+.8+.105,O,.052,.07,_t[Oe%_t.length],.4):e.addBox(G,ye+.8+.1,O,.12,.05,.085,_t[Oe%_t.length],.2*(Oe%3),.4),Oe++}let Qe=new Fe({color:13235455,transparent:!0,opacity:.22,depthWrite:!1,side:Vt});t.add(Re(.82-.04,.78/2-.03,Qe,{x:1.03,y:ye+.8+.06,z:-2.66-.78/4,rx:-Math.PI/2})),t.add(Re(.82-.04,.78/2-.03,Qe,{x:1.03,y:ye+.8+.06,z:-2.66+.78/4,rx:-Math.PI/2})),t.add(E(.82-.02,.035,.03,m,{x:1.03,y:ye+.8+.06,z:-2.66,edge:!1}));let v=new Fe({map:Fr("ICE  \u30A2\u30A4\u30B9","#bfeefa","#1d5570",512,128,58),toneMapped:!1});t.add(Re(.82-.14,.2,v,{x:1.03,y:ye+.56,z:-2.66+.78/2+.008})),Bt(t,1.03,ye+.8+.2,-2.66+.2,.9,10283007,.1)}let ot=1.22;{let _t=.8999999999999999,Oe=(.52+1.46)/2,Qe=(-2.02+-1.12)/2,v=.86;t.add(E(.94,v,_t,r,{x:Oe,y:ye+v/2,z:Qe})),t.add(E(.94+.07,.06,_t+.07,A(12556652,{emissive:5126180,emissiveIntensity:.15}),{x:Oe,y:ot-.03,z:Qe})),t.add(E(.94-.06,.68,.028,m,{x:Oe,y:ye+.47,z:-1.12+.014})),t.add(E(.94-.06,.055,.032,l,{x:Oe,y:ye+.22,z:-1.12+.016,edge:!1})),t.add(E(.94-.2,.4,.03,A(15851711,{emissive:8151613,emissiveIntensity:.25}),{x:Oe,y:ye+.54,z:-1.12+.033}));for(let Ut=0;Ut<5;Ut++)t.add(E(.1,.03,.03,u1(),{x:.52+.18+Ut*.14,y:ye+.76,z:-1.12+.036,edge:!1,cast:!1}));t.add(E(.94-.04,.1,.03,h,{x:Oe,y:ye+.06,z:-1.12+.012,edge:!1}));let D=.66,H=-1.52;t.add(E(.25,.09,.27,h,{x:D,y:ot+.045,z:H})),t.add(E(.07,.17,.07,h,{x:D,y:ot+.17,z:H-.05}));let G=new gt;G.add(E(.23,.17,.035,h,{x:0,y:0,z:0})),G.add(Re(.19,.12,ut(8382434,{toneMapped:!1}),{x:0,y:0,z:.019})),G.add(Re(.07,.025,ut(16381414,{toneMapped:!1}),{x:-.045,y:.03,z:.0205,cast:!1})),G.add(Re(.09,.018,ut(1397867,{toneMapped:!1}),{x:.02,y:-.025,z:.0205,cast:!1})),G.position.set(D,ot+.32,H-.06),G.rotation.x=-.22,t.add(G),t.add(E(.15,.085,.025,h,{x:D+.16,y:ot+.13,z:H+.13})),t.add(Re(.12,.05,ut(9236712,{toneMapped:!1}),{x:D+.16,y:ot+.135,z:H+.145})),t.add(Ne(.018,.018,.08,h,{x:D+.16,y:ot+.04,z:H+.13,seg:8,edge:!1})),t.add(E(.2,.025,.16,m,{x:D-.02,y:ot+.015,z:H+.2,edge:!1})),t.add(E(.12,.012,.09,A(16774366),{x:D-.02,y:ot+.033,z:H+.2,edge:!1,cast:!1})),t.add(E(.16,.2,.12,A(16051418,{emissive:6970696,emissiveIntensity:.2}),{x:D-.16,y:ot+.11,z:H+.22,edge:!1}));let O=.93,te=-1.45;t.add(E(.31,.085,.35,T,{x:O,y:ot+.045,z:te})),t.add(E(.27,.012,.31,A(13076028,{emissive:9197606,emissiveIntensity:.65}),{x:O,y:ot+.094,z:te,edge:!1,cast:!1}));for(let Ut of[-.06,.06])t.add(E(.28,.04,.012,A(14542313,{emissive:5593951,emissiveIntensity:.3}),{x:O,y:ot+.11,z:te+Ut,edge:!1}));t.add(E(.012,.04,.32,A(14542313,{emissive:5593951,emissiveIntensity:.3}),{x:O,y:ot+.11,z:te,edge:!1}));let me=A(16313282,{emissive:9206346,emissiveIntensity:.35}),Se=A(16775138,{emissive:10325355,emissiveIntensity:.3}),ve=A(7430237,{emissive:2760992,emissiveIntensity:.3}),Ie=A(15840139,{emissive:8737594,emissiveIntensity:.3}),He=A(15389859);for(let[Ut,Nt,rn,wn]of[[-.07,-.13,"daikon",0],[-.015,-.12,"daikon",.3],[.065,-.13,"egg",0],[.11,-.05,"egg",.2],[-.07,.06,"daikon",0],[-.07,.13,"daikon",.2],[.06,.08,"konjac",.4],[.11,.13,"fish",0],[-.015,-.04,"egg",.1],[.08,-.035,"daikon",0]])if(rn==="daikon")t.add(Ne(.045,.045,.038,me,{x:O+Ut,y:ot+.112,z:te+Nt,seg:14,hull:[1.08,1.03,1.08],cast:!1}));else if(rn==="egg"){let Fn=Yt(.045,Se,{x:O+Ut,y:ot+.11,z:te+Nt,hull:1.1,seg:12,rings:8,cast:!1});Fn.scale.set(1,.8,.8),t.add(Fn)}else if(rn==="konjac"){let Fn=new mn(.05,.05,.035,3,1,!1,Math.PI/2);Fn.rotateZ(Math.PI/2),t.add(qn(Fn,ve,{x:O+Ut,y:ot+.11,z:te+Nt,ry:wn,hull:1.05,cast:!1}))}else t.add(Ne(.042,.042,.06,Ie,{x:O+Ut,y:ot+.115,z:te+Nt,seg:12,hull:1.08,cast:!1}));for(let[Ut,Nt,rn]of[[-.06,-.1,.3],[.07,.07,-.3],[-.02,.04,.9]])pt([O+Ut,ot+.11,te+Nt],[O+Ut+Math.sin(rn)*.2,ot+.2,te+Nt+Math.cos(rn)*.2],.007,He,{parent:t,seg:6,cast:!1});let j=new Fe({color:13955327,transparent:!0,opacity:.2,depthWrite:!1,side:Vt});t.add(Re(.29,.16,j,{x:O,y:ot+.185,z:te-.09,rx:-1.15}));let xe=new Fe({map:Fr("\u304A\u3067\u3093","#8e3f2f","#ffeac6",256,88,48),toneMapped:!1});t.add(Re(.2,.07,xe,{x:O,y:ot+.062,z:te+.181}));let Ve=1.24,$e=-1.64;t.add(E(.26,.44,.32,A(2963010),{x:Ve,y:ot+.22,z:$e})),t.add(E(.2,.2,.02,A(15786955),{x:Ve,y:ot+.3,z:$e+.17,edge:!1})),t.add(E(.12,.08,.018,ut(8250610,{toneMapped:!1}),{x:Ve,y:ot+.34,z:$e+.184,edge:!1,cast:!1})),t.add(E(.05,.045,.02,ut(16757853,{toneMapped:!1}),{x:Ve+.07,y:ot+.27,z:$e+.184,edge:!1,cast:!1})),t.add(E(.035,.035,.02,ut(9306049,{toneMapped:!1}),{x:Ve-.07,y:ot+.25,z:$e+.184,edge:!1,cast:!1})),t.add(E(.2,.035,.14,A(5793138),{x:Ve,y:ot+.07,z:$e+.14})),t.add(Ne(.022,.022,.04,T,{x:Ve,y:ot+.22,z:$e+.13,seg:8,edge:!1})),t.add(Ne(.043,.034,.085,A(16775402,{emissive:7826522,emissiveIntensity:.3}),{x:Ve,y:ot+.135,z:$e+.13,seg:14,hull:1.08,cast:!1})),t.add(Ne(.044,.041,.018,A(7031354),{x:Ve,y:ot+.186,z:$e+.13,seg:14,edge:!1,cast:!1})),t.add(E(.19,.08,.22,A(4612202),{x:Ve,y:ot+.48,z:$e})),t.add(E(.17,.035,.2,A(9132857),{x:Ve,y:ot+.535,z:$e,edge:!1}));let Dt=new Fe({map:Fr("COFFEE","#5a3827","#ffe7bd",256,72,40),toneMapped:!1});t.add(Re(.172,.048,Dt,{x:Ve,y:ot+.155,z:$e+.17}));let et=1.02,Ae=-1.86,Wt=.42,ct=.36,Ht=.24,$t=ot+.02;t.add(E(Wt,.045,Ht,h,{x:et,y:$t,z:Ae})),t.add(E(Wt,.04,Ht,l,{x:et,y:$t+ct,z:Ae}));for(let Ut of[-1,1])for(let Nt of[-1,1])t.add(E(.022,ct,.022,h,{x:et+Ut*(Wt/2-.015),y:$t+ct/2,z:Ae+Nt*(Ht/2-.015),edge:!1}));let sn=new Fe({color:16771264,transparent:!0,opacity:.15,depthWrite:!1,side:Vt});t.add(Re(Wt-.04,ct-.06,sn,{x:et,y:$t+ct/2,z:Ae+Ht/2})),t.add(Re(Wt-.04,ct-.06,sn,{x:et,y:$t+ct/2,z:Ae-Ht/2})),t.add(Re(Ht-.03,ct-.06,sn,{x:et-Wt/2,y:$t+ct/2,z:Ae,ry:Math.PI/2})),t.add(Re(Ht-.03,ct-.06,sn,{x:et+Wt/2,y:$t+ct/2,z:Ae,ry:Math.PI/2})),t.add(E(Wt-.06,.02,Ht-.06,ut(16773580,{toneMapped:!1}),{x:et,y:$t+ct-.035,z:Ae,edge:!1,cast:!1})),t.add(E(Wt-.07,.02,Ht-.06,A(14075558),{x:et,y:$t+.12,z:Ae,edge:!1,cast:!1}));let Bi=A(13732421,{emissive:8145441,emissiveIntensity:.42}),Lt=A(15182691,{emissive:9067567,emissiveIntensity:.42});for(let Ut=0;Ut<2;Ut++)for(let Nt=0;Nt<3;Nt++){let rn=et-.12+Nt*.12,wn=$t+(Ut===0?.18:.066),Fn=Ae+(Ut===0?.02:.01),uh=Yt(.05,Bi,{x:rn,y:wn,z:Fn,hull:1.08,seg:10,rings:8,cast:!1});uh.scale.set(1.05,.68,.92),t.add(uh);let ph=Yt(.035,Lt,{x:rn,y:wn+.02,z:Fn,seg:8,rings:6,cast:!1});ph.scale.set(1.05,.45,.9),t.add(ph)}let zn=new Fe({map:Fr("HOT SNACK","#c65a37","#fff1d5",512,96,50),toneMapped:!1});t.add(Re(Wt-.06,.075,zn,{x:et,y:$t+ct+.04,z:Ae+Ht/2+.001})),t.add(Re(.07,.045,ut(16769155,{toneMapped:!1}),{x:et-.245,y:$t+ct-.055,z:Ae+Ht/2+.01})),t.add(E(.22,.15,.18,A(15853781),{x:.62,y:ye+.85,z:-.95,edge:!1}))}let On=A(2768972);function Fi(ce,Me,we,Te,dt){t.add(E(Me,.27,.055,c,{x:we,y:Te,z:dt}));let Oe=new Fe({map:ce,toneMapped:!1});t.add(Re(Me-.04,.27-.04,Oe,{x:we,y:Te,z:dt+.031})),t.add(Re(Me-.04,.27-.04,A(15326142),{x:we,y:Te,z:dt-.031,ry:Math.PI}));for(let Qe of[-1,1])pt([we+Qe*(Me/2-.1),Te+.27/2,dt],[we+Qe*(Me/2-.16),Qn-.02,dt],.012,On,{parent:t,seg:6,cast:!1})}Fi(Ni("\u304A\u306B\u304E\u308A\u30FB\u304A\u5F01\u5F53","RICE BALLS & BENTO","#fff2d8","#7a4527","#ef8d4a"),1.3,-3.43,2.31,-1.62),Fi(Ni("\u304A\u83D3\u5B50","SNACKS & SWEETS","#fff0df","#773a47","#ed7b8c"),1.12,-1.98,2.34,-2.2),Fi(Ni("\u30C9\u30EA\u30F3\u30AF","COLD DRINKS","#e7f7fb","#185b76","#4cb5cf"),1.35,-2.35,2.3,-4.75),Fi(Ni("\u30EC\u30B8","CHECKOUT / HOT SNACK","#fff3dd","#7b4426","#f08a4d"),1.22,.98,2.31,-1.02);{let ce=new Fe({map:Df(),transparent:!0,alphaTest:.05,depthWrite:!1,toneMapped:!1}),Me=Re(1.45,.72,ce,{x:.05,y:ye+.011,z:.08,rx:-Math.PI/2});Me.renderOrder=3,t.add(Me);let we=Re(.9,.075,ut(15186257,{toneMapped:!1}),{x:.95,y:ye+.012,z:-.92,rx:-Math.PI/2});we.renderOrder=3,t.add(we)}for(let we=0;we<5;we++){let Te=ye+.03+we*.072,dt=we%2===0?3113612:3840162;e.addBox(-2.12,Te,.56,.44,.03,.32,dt,0,.3),e.addBox(-2.12,Te+.09,.56+.15,.44,.16,.028,dt,0,.3),e.addBox(-2.12,Te+.09,.56-.15,.44,.16,.028,dt,0,.3),e.addBox(-2.12-.21,Te+.09,.56,.028,.16,.32,dt,0,.3),e.addBox(-2.12+.21,Te+.09,.56,.028,.16,.32,dt,0,.3),e.addBox(-2.12,Te+.18,.56+.165,.16,.035,.04,15764301,0,.34),e.addBox(-2.12,Te+.18,.56-.165,.16,.035,.04,15764301,0,.34)}let cs=new Fe({map:_f(),toneMapped:!1});t.add(Re(.66,.335,cs,{x:-3.8,y:2.15,z:N.z1-.14})),Bt(t,-3.8,2.15,N.z1-.11,[1.55,.95],16744373,.22),Bt(t,-3.8,2.15,N.z1-.11,[1.8,1.15],6874608,.12),i.flickerMats.open=cs;let ei=[["onigiri",.42,.59,-2.7,2.1,N.z1-.142,0],["rainy",.44,.61,-1.5,2.09,N.z1-.142,0],["coffee",.4,.57,-.98,2.12,N.z1-.142,0],["ice",.42,.58,N.x1-.145,2.1,-3.7,1],["sweets",.42,.59,N.x1-.145,2.09,-2.1,1],["karaage",.4,.57,N.x1-.145,2.11,-.3,1]];for(let[ce,Me,we,Te,dt,_t,Oe]of ei){let Qe=Gf(Nr(ce),Me,we,Te,dt,_t,Oe?Math.PI/2:0);t.add(Qe)}t.add(E(.36,.055,.02,ut(9168552,{toneMapped:!1}),{x:Ot.cx,y:2.53,z:N.z1+.012,edge:!1,cast:!1}));{let ce=()=>new mi({map:eh(),color:16774370,transparent:!0,opacity:0,blending:pn,depthWrite:!1,toneMapped:!1});for(let Me=0;Me<4;Me++){let we=new xi(ce());we.position.set(.93+(Me-1.5)*.035,1.36,-1.45+Me%2*.03),we.scale.set(.18,.18,1),we.renderOrder=14,t.add(we),i.steam.push({sprite:we,x:we.position.x,y:1.34,z:we.position.z,phase:Me*.23,speed:.22,rise:.48,amp:.07,size:.26})}for(let Me=0;Me<2;Me++){let we=new xi(ce());we.position.set(1.24,1.42,-1.5),we.scale.set(.12,.12,1),we.renderOrder=14,t.add(we),i.steam.push({sprite:we,x:1.24,y:1.4,z:-1.5,phase:.4+Me*.45,speed:.3,rise:.34,amp:.03,size:.16})}}let hs=ce=>ce*ce*(3-2*ce);function Hr(ce){let Me=(ce%12+12)%12,we=4.1;if(Me<we)return 0;let Te=Me-we;return Te<.7?hs(Te/.7):Te<2.7?1:Te<3.45?1-hs((Te-2.7)/.75):0}function er(ce,Me,we=7.6,Te=.55){let dt=.975+.012*Math.sin(ce*17+Me)+.008*Math.sin(ce*3.1+Me*2),_t=(ce+Me*1.7)%9.6;if(_t>we&&_t<we+Te){let Oe=Math.sin(ce*71+Me*3);dt*=Oe>-.1?1:.62}return dt}return i.anim=ce=>{let Me=Hr(ce),we=i.door.travel;Ge.position.x=i.door.leftClosedX-we*Me,tt.position.x=i.door.rightClosedX+we*Me,i.door.spillMat.opacity=.045+.42*Me;let Te=Me>.02?.7+.3*Math.sin(ce*12):.62+.18*Math.sin(ce*2);at.color.setRGB(.42*Te,1*Te,.58*Te);let dt=er(ce,.7,7.7,.55);cs.color.setScalar(Math.min(1,dt)*.98);let _t=er(ce*.73+3,2.4,8.2,.35);De.color.setScalar(.84+.15*_t),ae.color.setScalar(.975+.018*Math.sin(ce*1.7+.3));for(let Oe of i.steam){let Qe=((ce*Oe.speed+Oe.phase)%1+1)%1;Oe.sprite.position.set(Oe.x+Math.sin(ce*.8+Oe.phase*9)*Oe.amp*Qe,Oe.y+Qe*Oe.rise,Oe.z+Math.cos(ce*.6+Oe.phase*6)*Oe.amp*.5*Qe);let v=Oe.size*(.55+1.25*Qe);Oe.sprite.scale.set(v*.75,v,1),Oe.sprite.material.opacity=Math.sin(Math.min(1,Qe)*Math.PI)*.2*(1-Qe*.35)}},i}var oh=null;function u1(){return oh||(oh=A(9425885,{emissive:4161416,emissiveIntensity:.3})),oh}function p1(){return rt(128,160,(n,e,t)=>{let i=n.createLinearGradient(0,0,0,t);i.addColorStop(0,"#ffe4ad"),i.addColorStop(1,"#f4b77c"),n.fillStyle=i,n.fillRect(0,0,e,t),n.strokeStyle="rgba(72,42,27,.75)",n.lineWidth=7;for(let s=1;s<3;s++)n.beginPath(),n.moveTo(s*e/3,0),n.lineTo(s*e/3,t),n.stroke();for(let s=1;s<4;s++)n.beginPath(),n.moveTo(0,s*t/4),n.lineTo(e,s*t/4),n.stroke();n.strokeStyle="rgba(60,32,20,.9)",n.lineWidth=10,n.strokeRect(0,0,e,t)})}function Xf(){return rt(512,256,(n,e,t)=>{let i=n.createLinearGradient(0,0,0,t);i.addColorStop(0,"#c94f36"),i.addColorStop(.25,"#ff9c66"),i.addColorStop(.75,"#ff8b56"),i.addColorStop(1,"#c24932"),n.fillStyle=i,n.fillRect(0,0,e,t),n.strokeStyle="rgba(90,25,15,.25)",n.lineWidth=3;for(let s=1;s<9;s++)n.beginPath(),n.moveTo(0,s*t/9),n.lineTo(e,s*t/9),n.stroke();n.fillStyle="#3a1b12";for(let s=0;s<2;s++)ge(n,"\u9152",128+s*256,t/2+4,{size:148,weight:800,color:"#3b1a11",align:"center"})})}function Yf(n){let e=new gt;e.name="neighbor",n.add(e);let t=os,i=(t.x0+t.x1)/2,s=(t.z0+t.z1)/2,r=t.x1-t.x0,a=t.z1-t.z0,o=t.top-.14,l=A(10524040,{emissive:3814448,emissiveIntensity:.18}),c=A(12037020,{emissive:3814188,emissiveIntensity:.16}),h=A(6046262,{emissive:2759186,emissiveIntensity:.2}),f=A(8018244,{emissive:3350810,emissiveIntensity:.2}),d=A(3031644,{emissive:1121581,emissiveIntensity:.25}),u=A(4019827,{emissive:1583164,emissiveIntensity:.22}),x=A(3689310);e.add(E(r,o,a,l,{x:i,y:.14+o/2,z:s})),e.add(E(r+.02,.72,.035,h,{x:i,y:.14+.36,z:t.z1+.012})),e.add(E(.035,.72,a-.02,h,{x:t.x1+.012,y:.14+.36,z:s})),e.add(E(r+.025,.12,.04,f,{x:i,y:.9,z:t.z1+.015})),e.add(E(.04,.12,a,f,{x:t.x1+.015,y:.9,z:s}));for(let Z of[t.x0+.07,t.x1-.07])e.add(E(.13,t.top-.14,.08,h,{x:Z,y:.14+o/2,z:t.z1+.025}));e.add(E(r,.1,.09,h,{x:i,y:t.top-.06,z:t.z1+.025})),e.add(E(r,.085,.075,h,{x:i,y:2.14,z:t.z1+.02}));for(let Z of[t.z0+.08,-4.4,-2.95,-1.45,.6,t.z1-.06])e.add(E(.08,o,.12,h,{x:t.x1+.025,y:.14+o/2,z:Z}));let g=new zi;g.moveTo(-r/2,0),g.lineTo(r/2,0),g.lineTo(0,t.ridge-t.top),g.closePath();let p=new no(g),m=qn(p,c,{x:i,y:t.top,z:t.z1-.015,edge:!0,edgeOpacity:.5});m.material=c,e.add(m),e.add(qn(p,c,{x:i,y:t.top,z:t.z0+.015,ry:Math.PI,edge:!0,edgeOpacity:.5}));for(let Z=0;Z<4;Z++)e.add(E(.36,.028,.04,h,{x:i,y:t.top+.15+Z*.085,z:t.z1+.018,edge:!1,cast:!1}));e.add(E(.44,.4,.03,h,{x:i,y:t.top+.27,z:t.z1+.005}));let T=1.7,M=t.ridge-t.top,y=Math.sqrt(T*T+M*M),U=Math.atan2(M,T),R=a+.5;for(let Z of[-1,1]){let ie=new gt;ie.position.set(i+Z*(T/2),t.top+M/2,s),ie.rotation.z=-Z*U;let I=E(y+.16,.11,R,d,{z:0});ie.add(I);for(let Be=-R/2+.25;Be<=R/2-.2;Be+=.38)ie.add(E(y+.1,.035,.055,u,{y:.068,z:Be,edge:!1,cast:!1}));ie.add(E(y+.14,.06,.06,h,{y:.01,z:R/2-.01})),e.add(ie)}let z=Ne(.105,.105,R+.12,d,{x:i,y:t.ridge+.1,z:s,rx:Math.PI/2,seg:12,hull:1.05});e.add(z);for(let Z of[s-R/2-.07,s+R/2+.07])e.add(Ne(.14,.14,.09,A(5072516),{x:i,y:t.ridge+.1,z:Z,rx:Math.PI/2,seg:14}));e.add(Ne(.27,.27,.5,A(7241873),{x:-8.1,y:3.6,z:-4.4,seg:16,hull:1.05})),e.add(E(.65,.07,.65,x,{x:-8.1,y:3.3,z:-4.4})),e.add(Ne(.055,.055,R,A(4412780),{x:t.x1+.075,y:t.top-.02,z:s,rx:Math.PI/2,seg:10})),e.add(Ne(.05,.05,r+.42,A(4412780),{x:i,y:t.top-.045,z:t.z1+.2,rz:Math.PI/2,seg:10})),e.add(Ne(.045,.045,t.top-.14,A(3492705),{x:t.x0+.09,y:.14+(t.top-.14)/2,z:t.z1+.045,hull:1.1,seg:10})),e.add(E(1.64,.09,.34,A(7635860),{x:-7.95,y:.185,z:t.z1+.19}));let L=A(16777215,{map:mf(),emissive:3884628,emissiveIntensity:.28});e.add(Re(1.5,1.9,L,{x:-7.95,y:1.1,z:t.z1+.032})),e.add(E(.085,2.05,.11,h,{x:-8.73,y:1.17,z:t.z1+.04})),e.add(E(.085,2.05,.11,h,{x:-7.17,y:1.17,z:t.z1+.04})),e.add(E(1.66,.1,.12,h,{x:-7.95,y:2.16,z:t.z1+.045})),e.add(E(1.6,.05,.1,x,{x:-7.95,y:.17,z:t.z1+.04})),e.add(E(.13,.07,.05,A(9280424),{x:-7.95,y:.42,z:t.z1+.08}));let S=A(16777215,{map:xf(),emissive:2636596,emissiveIntensity:.28}),b=E(1.8,.045,.6,S,{x:-7.95,y:2.23,z:1.22,rx:.32});e.add(b);for(let Z of[-1,1])pt([-7.95+Z*.82,2.07,1.47],[-7.95+Z*.82,2.02,1.48],.018,x,{parent:e,seg:7});e.add(E(1.34,.44,.06,h,{x:-7.95,y:2.59,z:t.z1+.055}));let C=new Fe({map:Rf(),toneMapped:!1});e.add(Re(1.27,.38,C,{x:-7.95,y:2.59,z:t.z1+.088}));let Y=ih(),B=new gt;B.position.set(-6.5,1.52,t.z1+.075);let V=h;B.add(E(1,.8,.06,V,{z:0})),B.add(E(1.06,.055,.12,A(4796966),{y:.415,z:.035})),B.add(E(1.06,.055,.12,A(4796966),{y:-.415,z:.035})),B.add(E(.055,.86,.12,A(4796966),{x:-.5,z:.035})),B.add(E(.055,.86,.12,A(4796966),{x:.5,z:.035})),B.add(Re(.9,.7,new Fe({map:Y,toneMapped:!0}),{z:.038})),B.add(E(.64,.05,.18,A(2641243),{x:-.27,y:.485,z:.06,rz:.42})),B.add(E(.64,.05,.18,A(2641243),{x:.27,y:.485,z:.06,rz:-.42})),B.add(E(.06,.07,.11,h,{y:.45,z:.035})),e.add(B);let F=-6.5,W=1.2;pt([F,2.47,t.z1+.03],[F,2.52,W],.022,x,{parent:e,seg:8,hull:1.2}),pt([F,2.52,W],[F,2.46,W],.02,x,{parent:e,seg:8}),e.add(Ne(.045,.14,.13,A(3037537),{x:F,y:2.39,z:W,seg:16,open:!0,hull:1.07,edge:!0})),e.add(Yt(.06,ut(16769702,{toneMapped:!1}),{x:F,y:2.33,z:W,seg:12,rings:8})),Bt(e,F,2.34,W,[1.5,1.3],16760698,.55),Bt(e,F,2.34,W+.05,[2.4,2],16757608,.14),e.userData.wallLamp=new P(F,2.28,W+.25);{let Z=t.x1+.28,ie=2.32,I=t.z1+.16;pt([t.x1+.02,2.67,I],[Z,2.67,I],.02,A(3491414),{parent:e,seg:7}),pt([Z,2.67,I],[Z,2.5,I],.012,A(3491414),{parent:e,seg:6});let Be=new Fe({map:Xf(),toneMapped:!1}),le=new it(new mn(.105,.095,.3,16,1,!0),Be);le.position.set(Z,ie,I),e.add(le),e.add(Ne(.085,.105,.036,A(3809046),{x:Z,y:ie+.165,z:I,seg:16})),e.add(Ne(.1,.08,.036,A(3809046),{x:Z,y:ie-.165,z:I,seg:16}));for(let Le of[-.085,0,.085])e.add(en(.102,.007,ut(16769200,{toneMapped:!1}),{x:Z,y:ie+Le,z:I,rx:Math.PI/2,radialSeg:5,tubularSeg:18}));Bt(e,Z,ie,I,[1.1,1.25],16749669,.4),Bt(e,Z,ie,I,[2.1,2],16742991,.12)}let se=t.x1-.11,q=1.58,re=t.z1+.12;e.add(E(.26,1.06,.08,A(2574143),{x:se,y:q,z:re})),e.add(E(.08,.08,.16,x,{x:se,y:q+.36,z:re-.08}));let fe=new Fe({map:Cf(),toneMapped:!1});e.add(Re(.22,.9,fe,{x:se,y:q,z:re+.042})),Bt(e,se,q,re+.12,[.7,1.3],16767130,.16);let ue=t.x1+.008,be=-2.25;e.add(E(.06,1.92,.9,h,{x:ue+.02,y:.14+.96,z:be}));for(let Z of[-.48,.48])e.add(E(.09,2,.08,f,{x:ue+.035,y:1.15,z:be+Z}));e.add(E(.09,.09,1.08,f,{x:ue+.035,y:2.12,z:be}));let Ye=new Fe({map:p1(),toneMapped:!1});e.add(Re(.5,.62,Ye,{x:ue+.055,y:1.52,z:be,ry:Math.PI/2})),e.add(E(.03,.52,.6,f,{x:ue+.052,y:.72,z:be})),e.add(E(.03,.09,.58,f,{x:ue+.056,y:.39,z:be})),Bt(e,ue+.16,1.52,be,[1.35,1.3],16762497,.28),pt([ue+.13,2.26,be-.62],[ue+.13,2.26,be+.62],.018,f,{parent:e,seg:7});for(let Z=0;Z<3;Z++){let ie=be-.39+Z*.39,I=.45+(Z===1?.02:0);e.add(E(.022,I,.34,A(2965350,{emissive:1121074,emissiveIntensity:.28}),{x:ue+.12,y:2.26-I/2,z:ie,rz:.03*(Z-1)}))}let $=new it(new Nn(.07,18),ut(15722450,{toneMapped:!1}));$.position.set(ue+.135,2.02,be),$.rotation.y=Math.PI/2,e.add($);let oe=-1.55,Ee=ue+.3,he=2;pt([ue+.03,2.42,oe],[Ee,2.42,oe],.022,x,{parent:e,seg:7}),pt([Ee,2.42,oe],[Ee,2.22,oe],.012,x,{parent:e,seg:6});let We=new Fe({map:Xf(),toneMapped:!1}),Ke=new it(new mn(.12,.11,.34,16,1,!0),We);Ke.position.set(Ee,he,oe),e.add(Ke),e.add(Ne(.095,.12,.04,A(3809046),{x:Ee,y:he+.185,z:oe,seg:16})),e.add(Ne(.115,.09,.04,A(3809046),{x:Ee,y:he-.185,z:oe,seg:16}));for(let Z of[-.1,0,.1])e.add(en(.117,.008,ut(16769200,{toneMapped:!1}),{x:Ee,y:he+Z,z:oe,rx:Math.PI/2,radialSeg:5,tubularSeg:20}));Bt(e,Ee,he,oe,[1.5,1.6],16749408,.45),Bt(e,Ee,he,oe,[2.8,2.6],16742991,.13),e.userData.lantern=new P(Ee+.1,he,oe);let Ze=-4.55,nt=1.76;e.add(E(.06,.86,1,h,{x:ue+.015,y:nt,z:Ze})),e.add(Re(.82,.68,Ye,{x:ue+.05,y:nt,z:Ze,ry:Math.PI/2})),e.add(E(.06,.08,1.12,f,{x:ue+.04,y:nt+.45,z:Ze})),e.add(E(.08,.1,1.12,f,{x:ue+.045,y:nt-.4,z:Ze})),Bt(e,ue+.15,nt,Ze,[1.2,1.2],16762497,.14),Oi(e,ue+.2,2.36,-4.95,Math.PI/2,{mounted:!0,w:.7,h:.52,d:.3});for(let Z of[-.75,-3.35,-5.6])e.add(Ne(.04,.04,t.top-.3,A(5268086),{x:ue+.06,y:.14+(t.top-.3)/2,z:Z,hull:1.1,seg:8}));return e.add(E(.8,1.9,.06,h,{x:-7,y:1.09,z:t.z0-.015})),e.add(E(.3,.3,.02,ut(16105341,{toneMapped:!0}),{x:-7,y:1.55,z:t.z0-.052})),{group:e,wallLamp:e.userData.wallLamp,lantern:e.userData.lantern}}function qf(n){let e=new gt;e.name="alley-yard",n.add(e);let t=A(16777215,{map:uf()});t.map.wrapS=t.map.wrapT=Cn,t.map.repeat.set(1.2,4.2);let i=Re(1.22,7.4,t,{x:-5.2,y:.14+.005,z:-2.72,rx:-Math.PI/2});i.receiveShadow=!0,e.add(i),e.add(E(.15,.018,6.6,A(3030352),{x:-5.2,y:.14+.02,z:-2.9,edge:!1,cast:!1}));for(let d=0;d<14;d++)e.add(E(.17,.012,.045,A(9214892),{x:-5.2,y:.14+.031,z:-6+d*.45,edge:!1,cast:!1}));Oi(e,N.x0+.22,.14+.36,-2.25,Math.PI/2,{w:.86,h:.64,d:.36}),Oi(e,N.x0+.2,2.1,-4.4,Math.PI/2,{mounted:!0,w:.78,h:.58,d:.32});for(let d of[-.35,-5.55])e.add(Ne(.038,.038,3.18,A(3889508),{x:N.x0-.05,y:.14+1.59,z:d,hull:1.1,seg:8}));e.add(E(.09,.42,.3,A(10859192),{x:N.x0-.05,y:1.5,z:-.95})),e.add(E(.012,.11,.15,ut(12577251,{toneMapped:!1}),{x:N.x0-.1,y:1.56,z:-.95,edge:!1,cast:!1})),pt([N.x0-.02,2.42,-3.72],[N.x0-.22,2.42,-3.72],.02,A(3886430),{parent:e,seg:7}),e.add(Ne(.04,.13,.12,A(2972002),{x:N.x0-.22,y:2.35,z:-3.72,seg:14,open:!0,hull:1.06})),e.add(Yt(.055,ut(16769698,{toneMapped:!1}),{x:N.x0-.22,y:2.29,z:-3.72,seg:10,rings:7})),Bt(e,N.x0-.24,2.29,-3.72,[1.3,1.25],16762236,.38),e.userData.alleyServiceLamp=new P(N.x0-.4,2.15,-3.72);let s=[4095654,5151903,4095654,15043918];for(let d=0;d<3;d++)e.add(E(.48,.3,.36,A(s[d]),{x:-5.48,y:.14+.15+d*.3,z:-3.35+d%2*.02,ry:.06*d})),e.add(E(.3,.09,.37,A(2177611),{x:-5.48,y:.14+.2+d*.3,z:-3.35,edge:!1,cast:!1}));e.add(E(.42,.28,.32,A(12030050),{x:-5.45,y:.14+.15,z:-4.15,ry:.2})),e.add(E(.44,.03,.34,A(8874825),{x:-5.45,y:.14+.29,z:-4.15,ry:.2,edge:!1})),e.add(E(.5,.34,.42,A(12753773),{x:-5.4,y:.14+.17,z:-5.2,ry:-.12})),e.add(Ne(.17,.13,.3,A(5076368),{x:-5.52,y:.14+.15,z:-5.75,seg:16,hull:1.06})),e.add(en(.16,.018,A(9414327),{x:-5.52,y:.14+.29,z:-5.75,rx:Math.PI/2,radialSeg:5,tubularSeg:18})),pt([-5.62,.14+.03,-.25],[-5.66,.14+1.05,-.02],.015,A(10516301),{parent:e,seg:7}),e.add(E(.18,.22,.05,A(9399870),{x:-5.62,y:.14+.12,z:-.26,rz:.06}));let r=A(8359068,{emissive:3028803,emissiveIntensity:.18}),a=-8.86,o=1.48;e.add(E(3.6,o,.16,r,{x:-7.2,y:.14+o/2,z:a})),e.add(E(5.86,o,.16,r,{x:0,y:.14+o/2,z:a})),e.add(E(3.64,.06,.22,A(10135221),{x:-7.2,y:.14+o+.03,z:a})),e.add(E(5.9,.06,.22,A(10135221),{x:0,y:.14+o+.03,z:a}));for(let d of[.56,1.02])e.add(E(3.54,.02,.012,A(6056572),{x:-7.2,y:.14+d,z:a+.086,edge:!1,cast:!1})),e.add(E(5.8,.02,.012,A(6056572),{x:0,y:.14+d,z:a+.086,edge:!1,cast:!1}));e.add(E(1.05,1.35,.03,A(2767178),{x:.1,y:.14+.69,z:a+.1}));for(let d=0;d<8;d++)e.add(Ne(.016,.016,1.3,A(9610681),{x:-.36+d*.13,y:.14+.68,z:a+.125,seg:7}));let l=[A(3043165),A(3834732),A(2447950)];for(let d=0;d<14;d++){let u=-4.3+d*.5+Math.sin(d*2.1)*.08,x=-7.25-Math.cos(d*1.7)*.08,g=.34+Math.sin(d*1.3+.5)*.07,p=Yt(g,l[d%3],{x:u,y:.14+.24+d%2*.05,z:x,hull:1.05,seg:10,rings:8});p.scale.set(1.1,.8,.92),e.add(p)}for(let d of[.55,.9])e.add(Ne(.14,.14,.82,A(8294302),{x:N.x1-.2+d,y:.14+.41,z:N.z0-.25,seg:16,hull:1.05})),e.add(Yt(.14,A(8294302),{x:N.x1-.2+d,y:.14+.82,z:N.z0-.25,seg:12,rings:8})),e.add(Ne(.04,.04,.12,A(5136239),{x:N.x1-.2+d,y:.14+1,z:N.z0-.25,seg:10}));let c=new gt;c.position.set(-.5,.14,-7.05),c.rotation.y=.05,e.add(c),c.add(E(1.25,.86,.72,A(2907491,{emissive:1124135,emissiveIntensity:.25}),{y:.48})),c.add(E(1.3,.09,.78,A(2049358),{y:.95})),c.add(E(1.17,.24,.02,A(2445655),{y:.8,z:.37,edge:!1})),c.add(E(.98,.045,.025,A(1916228),{y:.8,z:.385,edge:!1}));for(let d of[-1,1])for(let u of[-1,1])c.add(Ne(.065,.065,.06,A(2041904),{x:d*.48,y:.065,z:u*.27,rz:Math.PI/2,seg:10,edge:!1}));Oi(e,-2.55,.14+.36,N.z0-.22,Math.PI,{w:.82,h:.6,d:.33});for(let d=0;d<2;d++)e.add(E(.48,.3,.36,A(4095654,{emissive:1520450,emissiveIntensity:.3}),{x:-3.85,y:.14+.15+d*.3,z:-6.95,ry:.12*d}));e.add(Ne(.04,.04,2.8,A(3889508),{x:2.7,y:.14+1.4,z:-8.7,seg:8}));for(let d=0;d<4;d++){let u=Yt(.42+d*.05,l[d%3],{x:-8.3+d*.6,y:.14+.35,z:-7.45-d%2*.22,hull:1.05,seg:10,rings:8});u.scale.set(1.1,.9+d*.08,.95),e.add(u)}e.add(Ne(.09,.12,2,A(5521974),{x:-6.9,y:.14+1,z:-7.6,seg:10,hull:1.07}));let h=Yt(.8,l[0],{x:-6.9,y:2.55,z:-7.6,hull:1.04,seg:12,rings:10});h.scale.set(1.05,.85,1),e.add(h);let f=Yt(.55,l[1],{x:-6.3,y:2.3,z:-7.5,hull:1.04,seg:12,rings:10});return e.add(f),{group:e,alleyServiceLamp:e.userData.alleyServiceLamp}}function Zf(n){let e=new gt;e.name="rooftop",n.add(e);let t=N.roof+.22,i=A(7768218),s=[{x:-2.8,z:-4.85,w:.86,h:.64,d:.42,ry:0},{x:-1.25,z:-5.15,w:.76,h:.56,d:.36,ry:0}];for(let o of s)e.add(E(o.w+.2,.06,o.d+.24,i,{x:o.x,y:t+.03,z:o.z})),Oi(e,o.x,t+.06+o.h/2,o.z,o.ry,{w:o.w,h:o.h,d:o.d});pt([-2.8,t+.5,-4.62],[-1.7,t+.45,-4.95],.075,A(9347248),{parent:e,seg:10,hull:[1.12,1.006,1.12]});for(let[o,l,c]of[[-4,-5.65,.5],[-3.55,-5.8,.38],[.9,-5.5,.56]])e.add(Ne(.085,.085,c,A(8163487),{x:o,y:t+c/2,z:l,seg:12,hull:1.07})),e.add(Ne(.15,.09,.1,A(5663612),{x:o,y:t+c+.04,z:l,seg:12,hull:1.05}));e.add(E(.9,.08,.9,A(5465979),{x:-3.85,y:t+.04,z:-2.8})),e.add(Ne(.38,.38,.72,A(8295848),{x:-3.85,y:t+.46,z:-2.8,seg:20,hull:1.04})),e.add(Ne(.42,.42,.07,A(7242903),{x:-3.85,y:t+.84,z:-2.8,seg:20})),e.add(Ne(.16,.16,.07,A(5532286),{x:-3.85,y:t+.9,z:-2.8,seg:14}));for(let o of[.25,.5,.72])e.add(en(.385,.018,A(6124423),{x:-3.85,y:t+o,z:-2.8,rx:Math.PI/2,radialSeg:5,tubularSeg:24}));pt([-3.5,t+.18,-2.8],[-2.8,t+.2,-4.78],.035,A(8295848),{parent:e,seg:8});let r=-4.05,a=-5.8;e.add(Ne(.028,.035,1.5,A(6254979),{x:r,y:t+.75,z:a,seg:8,hull:1.15}));for(let[o,l]of[[t+1.1,.7],[t+1.25,.55],[t+1.4,.4]])e.add(Ne(.012,.012,l,A(6254979),{x:r,y:o,z:a,rz:Math.PI/2,seg:6}));return e.add(Yt(.035,ut(16737886,{toneMapped:!1}),{x:r,y:t+1.52,z:a,seg:8,rings:6})),Bt(e,r,t+1.52,a,[.4,.4],16734804,.45),e.add(Ne(.05,.05,.06,A(3360342),{x:1.52,y:t+.04,z:-6,seg:10,edge:!1})),e}var Br=class n extends it{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.camera=new Jt;let i=this,s=t.color!==void 0?new lt(t.color):new lt(8355711),r=t.textureWidth||512,a=t.textureHeight||512,o=t.clipBias||0,l=t.shader||n.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,h=new Rn,f=new P,d=new P,u=new P,x=new Et,g=new P(0,0,-1),p=new Tt,m=new P,T=new P,M=new Tt,y=new Et,U=this.camera,R=new Wn(r,a,{samples:c,type:ss}),z=new qt({name:l.name!==void 0?l.name:"unspecified",uniforms:Vc.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});z.uniforms.tDiffuse.value=R.texture,z.uniforms.color.value=s,z.uniforms.textureMatrix.value=y,this.material=z,this.onBeforeRender=function(L,S,b){if(d.setFromMatrixPosition(i.matrixWorld),u.setFromMatrixPosition(b.matrixWorld),x.extractRotation(i.matrixWorld),f.set(0,0,1),f.applyMatrix4(x),m.subVectors(d,u),m.dot(f)>0)return;m.reflect(f).negate(),m.add(d),x.extractRotation(b.matrixWorld),g.set(0,0,-1),g.applyMatrix4(x),g.add(u),T.subVectors(d,g),T.reflect(f).negate(),T.add(d),U.position.copy(m),U.up.set(0,1,0),U.up.applyMatrix4(x),U.up.reflect(f),U.lookAt(T),U.far=b.far,U.updateMatrixWorld(),U.projectionMatrix.copy(b.projectionMatrix),y.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),y.multiply(U.projectionMatrix),y.multiply(U.matrixWorldInverse),y.multiply(i.matrixWorld),h.setFromNormalAndCoplanarPoint(f,d),h.applyMatrix4(U.matrixWorldInverse),p.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let C=U.projectionMatrix;M.x=(Math.sign(p.x)+C.elements[8])/C.elements[0],M.y=(Math.sign(p.y)+C.elements[9])/C.elements[5],M.z=-1,M.w=(1+C.elements[10])/C.elements[14],p.multiplyScalar(2/p.dot(M)),C.elements[2]=p.x,C.elements[6]=p.y,C.elements[10]=p.z+1-o,C.elements[14]=p.w,i.visible=!1;let Y=L.getRenderTarget(),B=L.xr.enabled,V=L.shadowMap.autoUpdate;L.xr.enabled=!1,L.shadowMap.autoUpdate=!1,L.setRenderTarget(R),L.state.buffers.depth.setMask(!0),L.autoClear===!1&&L.clear(),L.render(S,U),L.xr.enabled=B,L.shadowMap.autoUpdate=V,L.setRenderTarget(Y);let F=b.viewport;F!==void 0&&L.state.viewport(F),i.visible=!0},this.getRenderTarget=function(){return R},this.dispose=function(){R.dispose(),i.material.dispose()}}};Br.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};function $f(n){let e=new gt;e.name="ground",n.add(e);let t=new Br(new In(18,18),{clipBias:.003,textureWidth:1024,textureHeight:1024,color:8557484,multisample:2});t.rotation.x=-Math.PI/2,t.position.y=.002,t.castShadow=!1,t.receiveShadow=!1,e.add(t);let i=ff();i.wrapS=i.wrapT=Cn,i.repeat.set(5,5);let s=document.createElement("canvas");s.width=1024,s.height=1024;let r=s.getContext("2d");r.fillStyle="#ffffff",r.fillRect(0,0,1024,1024),r.filter="blur(8px)",r.fillStyle="#000000";let a=Q=>(Q+9)/(9*2)*1024;for(let[Q,w,_,X,J]of Ur)(Q>Pt.x||w>Pt.z)&&(r.save(),r.translate(a(Q),a(w)),r.rotate(J),r.beginPath(),r.ellipse(0,0,_/18*1024*1.05,X/18*1024*1.05,0,0,Math.PI*2),r.fill(),r.restore());r.filter="none";let o=new Ws(s);o.colorSpace=Dn,o.needsUpdate=!0;let l=new Fe({map:i,alphaMap:o,transparent:!0,opacity:.56,depthWrite:!1}),c=Re(18,18,l,{y:.006,rx:-Math.PI/2});c.renderOrder=1,c.receiveShadow=!1,e.add(c);let h=A(3951200),f=A(12755305,{emissive:4797724,emissiveIntensity:.35}),d=A(1581878,{emissive:461588,emissiveIntensity:.25});e.add(E(18.06,.22,18.06,h,{y:-.11,edgeOpacity:.55})),e.add(E(18.16,.055,18.16,f,{y:-.2525,edgeOpacity:.4})),e.add(E(18.6,.56,18.6,d,{y:-.56,edgeOpacity:.5})),e.add(E(18.42,.045,18.42,A(2504014),{y:-.845,edgeOpacity:.4})),e.add(E(17.8,.08,17.8,A(989224),{y:-.9,edgeOpacity:.4}));for(let Q of[-1,1])for(let w of[-1,1])e.add(Ne(.07,.07,.05,f,{x:Q*9.14,y:-.26,z:w*9.14,rx:Math.PI/2,seg:12,edge:!1,cast:!1}));let u=new Fe({map:Pf(),toneMapped:!0});e.add(Re(4.4,.688,u,{x:0,y:-.56,z:9.311})),e.add(Re(3.6,.563,u,{x:9.311,y:-.56,z:-2,ry:Math.PI/2})),e.add(E(4.65,.47,.022,A(989739),{x:0,y:-.56,z:9.296})),e.add(E(.022,.42,3.85,A(989739),{x:9.296,y:-.56,z:-2}));let x=Pt.r,g=new zi;g.moveTo(-9,9),g.lineTo(Pt.x,9),g.lineTo(Pt.x,-Pt.z+x),g.quadraticCurveTo(Pt.x,-Pt.z,Pt.x-x,-Pt.z),g.lineTo(-9,-Pt.z),g.closePath();let p=new to(g,{depth:.14,bevelEnabled:!1,curveSegments:20});p.rotateX(-Math.PI/2);let m=hf();m.wrapS=m.wrapT=Cn,m.repeat.set(.5,.5);let T=A(16777215,{map:m}),M=A(9741754),y=new it(p,[T,M]);y.receiveShadow=!0,y.castShadow=!1,e.add(y);let U=[[-9,-9],[Pt.x,-9],[Pt.x,1.5]],R=[];for(let Q=0;Q<=10;Q++){let w=Q/10*Math.PI*.5;R.push(new P(Pt.x-x+Math.cos(w)*x,.14+.004,Pt.z-x+Math.sin(w)*x))}let z=new gi({color:14937591,transparent:!0,opacity:.35}),L=new wt().setFromPoints([new P(-9,.14+.004,Pt.z),R[0]]);e.add(new ji(L,z));let S=new wt().setFromPoints([R[10],new P(Pt.x,.14+.004,-9)]);e.add(new ji(S,z));let b=new wt().setFromPoints(R);e.add(new ji(b,z));let C=pf(),Y=vo(C,5,1),B=vo(C,1,5),V=Re(1.6,.32,A(16777215,{map:Y}),{x:1.93,y:.14+.007,z:2.68,rx:-Math.PI/2});V.receiveShadow=!0,e.add(V);let F=Re(.32,1.6,A(16777215,{map:B}),{x:2.68,y:.14+.007,z:1.93,rx:-Math.PI/2});F.receiveShadow=!0,e.add(F);let W=A(8294053);e.add(E(.62,.12,11.8,W,{x:8.69,y:.06,z:-3.1}));let se=vo(m,.336,6),q=Re(.62,11.8,A(16777215,{map:se}),{x:8.69,y:.123,z:-3.1,rx:-Math.PI/2});q.receiveShadow=!0,e.add(q),e.add(E(.045,.13,11.8,A(10399684),{x:8.38,y:.065,z:-3.1,edge:!1}));let re=new Fe({color:14411507,transparent:!0,opacity:.82,depthWrite:!1,toneMapped:!1}),fe=new Fe({color:14411507,transparent:!0,opacity:.68,depthWrite:!1,toneMapped:!1}),ue=new Fe({color:15186771,transparent:!0,opacity:.78,depthWrite:!1,toneMapped:!1});function be(Q,w,_,X,J=re,ne=0,ee=.014){let Xe=Re(Q,w,J,{x:_,y:ee,z:X,rx:-Math.PI/2,rz:ne});return Xe.renderOrder=3,e.add(Xe),Xe}for(let Q=0;Q<6;Q++)be(1.48,.44,1.95,3.42+Q*.85);for(let Q=0;Q<6;Q++)be(.44,1.48,3.42+Q*.85,1.98);for(let Q=-8.5;Q<-.7;Q+=1.8)be(1,.11,Q,6.35,fe);for(let Q=-8.5;Q<-.5;Q+=1.8)be(.11,1,6.25,Q,fe);be(.17,2.9,.62,4.75,re),be(1.92,.16,7.28,.58,re);let Ye=new Fe({map:bf("\u6B62\u307E\u308C"),transparent:!0,depthWrite:!1,toneMapped:!1});be(2.3,.76,-.45,4.78,Ye,-Math.PI/2,.016),be(2.05,.68,7.28,-.22,Ye,Math.PI,.016);let $=new Fe({map:wf(),transparent:!0,depthWrite:!1,opacity:.8,toneMapped:!1});be(.55,1.1,-2.1,4.76,$,-Math.PI/2,.016),be(.55,1.05,7.28,-2.65,$,Math.PI,.016);let oe=4.95;for(let Q of[-8.7,-6.25,-3.8])be(.075,1.85,Q,4.03,fe);be(4.98,.075,-6.25,oe,fe);let Ee=new Fe({map:Sf(),transparent:!0,depthWrite:!1,toneMapped:!1});be(.95,.95,-7.5,4.25,Ee,0,.016);let he=new Fe({map:Ef(2),transparent:!0,depthWrite:!1,toneMapped:!1});be(.62,.62,-5.03,4.25,he,0,.016);for(let Q of[-7.5,-5.03])e.add(E(.9,.09,.17,A(11187909),{x:Q,y:.045,z:4.76})),e.add(E(.3,.02,.175,ut(15909198,{toneMapped:!1}),{x:Q,y:.095,z:4.76,edge:!1}));let We=A(9082792);e.add(E(10.25,.05,.27,We,{x:-3.875,y:.025,z:3.06,edge:!1})),e.add(E(.27,.05,10.25,We,{x:3.06,y:.025,z:-3.875,edge:!1}));let Ke=rt(256,128,(Q,w,_)=>{Q.fillStyle="#4e5c6d",Q.fillRect(0,0,w,_),Q.strokeStyle="#9aabbb",Q.lineWidth=8,Q.strokeRect(5,5,w-10,_-10),Q.fillStyle="#1a2431";for(let X=0;X<11;X++)st(Q,20+X*20.5,22,10,_-44,4),Q.fill()}),Ze=new Fe({map:Ke,transparent:!0,toneMapped:!0}),nt=new In(.48,.23);for(let Q of[-7.6,-5.3,-3,-.75]){let w=new it(nt,Ze);w.rotation.x=-Math.PI/2,w.position.set(Q,.053,3.06),w.renderOrder=2,e.add(w)}for(let Q of[-7.6,-5.3,-3,-.75]){let w=new it(nt,Ze);w.rotation.x=-Math.PI/2,w.rotation.z=Math.PI/2,w.position.set(3.06,.053,Q),w.renderOrder=2,e.add(w)}let Z=A(14936810,{emissive:6186598,emissiveIntensity:.22}),ie=ut(16758336,{toneMapped:!1});function I(Q,w,_){let X=(J,ne)=>w==="x"?{x:J,y:ne,z:_}:{x:_,y:ne,z:J};for(let J of Q)e.add(Ne(.036,.04,.86,Z,{...X(J,.14+.43),hull:1.14,seg:10})),e.add(Ne(.041,.041,.075,ie,{...X(J,.14+.62),seg:10,edge:!1,cast:!1})),e.add(Yt(.045,Z,{...X(J,.14+.88),seg:10,rings:7,hull:1.08}));for(let J of[.52,.82]){let ne=w==="x"?[Q[0],.14+J,_]:[_,.14+J,Q[0]],ee=w==="x"?[Q[Q.length-1],.14+J,_]:[_,.14+J,Q[Q.length-1]];pt(ne,ee,.029,Z,{parent:e,hull:1.24,seg:10})}}I([-3.55,-2.18,-.82,.55],"x",2.585),I([-4.65,-3.23,-1.81,-.42],"z",2.565),e.add(E(1.32,.014,.71,A(3490879),{x:.39,y:.14+.007,z:1.38,edge:!1,cast:!1}));let Be=Tf(),le=Re(1.26,.66,A(16777215,{map:Be,emissive:2962221,emissiveIntensity:.15}),{x:.39,y:.14+.017,z:1.38,rx:-Math.PI/2});le.receiveShadow=!0,e.add(le);let Le=new Fe({color:659742,transparent:!0,opacity:.28,depthWrite:!1}),_e=Re(N.x1-N.x0+.4,.34,Le,{x:(N.x1+N.x0)/2,y:.14+.008,z:N.z1+.14,rx:-Math.PI/2});_e.renderOrder=2,e.add(_e);let je=Re(.34,N.z1-N.z0+.4,Le,{x:N.x1+.14,y:.14+.008,z:(N.z1+N.z0)/2,rx:-Math.PI/2});return je.renderOrder=2,e.add(je),{group:e,mirror:t,washMat:l}}function Jf(n){let e=new gt;e.name="street-furniture",n.add(e);let t={};t.vending=Of(e,-8.16,1.4,0),Ff(e,-7.43,1.4,0),sh(e,-6.92,1.3,.95,0),sh(e,-6.12,1.32,.82,1),t.bike=Bf(e,2.12,.95,.16),kf(e,1.39,1.33,.08);let i=bo(e,2.35,2.22,{height:5.8,transformer:!0,box:!0});t.poleMain=i;let s=A(3820896),r=[[2.35,4.52,2.22],[2.42,4.93,2.27],[2.63,5.22,2.47],[2.95,5.33,2.76],[3.33,5.28,3.02],[3.64,5.11,3.2]];for(let F=0;F<r.length-1;F++)pt(r[F],r[F+1],.042,s,{parent:e,hull:1.16,seg:10});let a=new P(3.66,5.02,3.23),o=new gt;o.position.set(3.68,5.1,3.25),o.rotation.y=.84,o.rotation.x=-.14,e.add(o),o.add(E(.23,.095,.54,A(3492188),{z:0})),o.add(E(.2,.055,.42,A(5203064),{y:.07,z:-.02})),o.add(E(.14,.022,.36,ut(15792383,{toneMapped:!1}),{y:-.058,z:.02,edge:!1,cast:!1})),Bt(e,a.x,a.y,a.z,[3.3,3.3],13625087,.45),Bt(e,a.x,a.y,a.z,[7,7],10471679,.12),t.lampPos=a;let l=4.72,c=new Qa(1.55,l,36,1,!0),h=new qt({transparent:!0,depthWrite:!1,side:Vt,blending:pn,uniforms:{uColor:{value:new lt(12573695)},uOpacity:{value:.05}},vertexShader:`
      varying vec3 vPos; varying vec2 vUv;
      void main(){ vPos = position; vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
    `,fragmentShader:`
      precision highp float;
      varying vec3 vPos; varying vec2 vUv;
      uniform vec3 uColor; uniform float uOpacity;
      void main(){
        float h = clamp((vPos.y + ${l.toFixed(2)} * 0.5) / ${l.toFixed(2)}, 0.0, 1.0);
        float a = pow(h, 1.7) * uOpacity;
        // faint rain-streaked striations
        a *= 0.82 + 0.18 * sin(vUv.x * 90.0 + vPos.y * 3.0);
        gl_FragColor = vec4(uColor, a);
      }
    `}),f=new it(c,h);f.position.set(a.x,a.y-l/2+.02,a.z),f.renderOrder=9,f.castShadow=!1,f.receiveShadow=!1,e.add(f),t.shaft=f,Hf(e,2.32,2.37,2.42,.34),Vf(e,2.35,2.98,2.385,0);let d=new Fe({map:rt(256,96,(F,W,se)=>{F.fillStyle="#f2c24d",F.fillRect(0,0,W,se),F.strokeStyle="#272a2f",F.lineWidth=6,F.strokeRect(4,4,W-8,se-8),ge(F,"24H  \u99D0\u8ECA\u5834",W/2,se/2+2,{size:34,weight:800,color:"#24272c",align:"center",spacing:1})}),toneMapped:!1});e.add(Re(.58,.22,d,{x:2.35,y:1.92,z:2.39}));let u=bo(e,-7.85,2.45,{height:5.5,box:!0});ah(e,rh("crossing"),-7.85,3,2.625,.46,.46,0),ah(e,rh("parking"),-7.85,2.34,2.625,.38,.38,0);let x=bo(e,8.69,-3.5,{height:5.4,groundY:.12}),g=i.anchors,p=u.anchors,m=x.anchors,T=[.55,.64,.55,.7,.82,.7];for(let F=0;F<6;F++)Or(e,g[F],p[F],T[F],.0125);let M=[.82,.95,.82,.98,1.1,.98];for(let F=0;F<6;F++)Or(e,g[F],m[F],M[F],.0125);Or(e,g[4],[1.62,N.roof+.42,.55],.3,.013),Or(e,g[5],[1.5,N.roof+.36,.1],.36,.011);let y=new gt;e.add(y);let U=-7.15,R=new P(8.64,.122,U);y.add(Ne(.07,.095,4.2,A(8293791),{x:R.x,y:R.y+2.1,z:R.z,hull:1.1,seg:12})),y.add(Ne(.11,.11,.4,A(3029833),{x:R.x,y:R.y+.2,z:R.z,seg:12}));for(let F=0;F<3;F++)y.add(Ne(.105,.105,.12,A(14674150),{x:R.x-.02,y:R.y+.45+F*.16,z:R.z,seg:12,edge:!1}));pt([R.x,4.34,R.z],[7.25,4.5,R.z],.05,A(5135984),{parent:y,hull:1.15,seg:10}),pt([7.25,4.5,R.z],[6.12,4.55,R.z],.045,A(5135984),{parent:y,hull:1.15,seg:10});let z=4.2,L=U;y.add(E(1.25,.41,.25,A(2372159),{x:6.86,y:z,z:L})),y.add(E(1.33,.05,.31,A(3228755),{x:6.86,y:z+.23,z:L+.01}));for(let F of[6.4,7.32])y.add(E(.045,.26,.06,A(4478569),{x:F,y:z+.22,z:L}));let S=[3207336,16761674,16734818],b=S.map(F=>new Fe({color:F,toneMapped:!1})),C=[6.43,6.86,7.29],Y=new Nn(.132,24);for(let F=0;F<3;F++){let W=new it(Y,b[F]);W.position.set(C[F],z,L+.132),y.add(W),y.add(en(.137,.018,A(1450284),{x:C[F],y:z,z:L+.14,radialSeg:6,tubularSeg:20})),y.add(E(.3,.035,.24,A(1714229),{x:C[F],y:z+.155,z:L+.16}))}let B=rt(128,128,(F,W,se)=>{let q=F.createRadialGradient(W/2,se/2,0,W/2,se/2,W/2);q.addColorStop(0,"rgba(255,255,255,.95)"),q.addColorStop(.25,"rgba(255,255,255,.5)"),q.addColorStop(1,"rgba(255,255,255,0)"),F.fillStyle=q,F.fillRect(0,0,W,se)}),V=new xi(new mi({map:B,color:3207336,transparent:!0,opacity:.5,blending:pn,depthWrite:!1,toneMapped:!1}));return V.position.set(C[0],z,L+.24),V.scale.set(1.35,1.35,1),V.renderOrder=16,y.add(V),t.signal={group:y,lensMats:b,lensColors:S,lensXs:C,glow:V,headY:z,headZ:L},y.add(E(.24,.38,.17,A(9675699),{x:R.x,y:1.2,z:R.z+.2})),t.yard=qf(e),t}function Kf(n,e){if(!n.signal)return;let t=n.signal,i=(e%16+16)%16,s=0;i<6.8?s=0:i<9?s=1:s=2;let r=[3207336,16761674,16734818];for(let a=0;a<3;a++){t.lensMats[a].color.setHex(r[a]);let o=a===s;t.lensMats[a].color.multiplyScalar(o?1:.24)}return t.glow.position.x=t.lensXs[s],t.glow.material.color.setHex(r[s]),t.glow.material.opacity=.36+.12*Math.sin(e*2.2),{index:s,color:r[s]}}function Qf(n){let e=new Ys(140,32,20),t=new qt({side:ln,depthWrite:!1,fog:!1,toneMapped:!1,vertexShader:`
      varying vec3 vDir;
      void main() {
        vDir = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      precision highp float;
      varying vec3 vDir;
      void main() {
        vec3 d = normalize(vDir);
        float h = clamp(d.y * 0.5 + 0.5, 0.0, 1.0);
        vec3 low = vec3(0.020, 0.036, 0.070);
        vec3 horizon = vec3(0.047, 0.090, 0.145);
        vec3 top = vec3(0.010, 0.020, 0.048);
        vec3 col = mix(low, horizon, smoothstep(0.32, 0.52, h));
        col = mix(col, top, smoothstep(0.52, 0.94, h));
        // aurora-like soft colour pools on the horizon (kept dark so the night stays night)
        float teal = pow(max(dot(d, normalize(vec3(-0.55, 0.10, 0.82))), 0.0), 3.6);
        col += vec3(0.025, 0.10, 0.125) * teal * 0.55;
        float pink = pow(max(dot(d, normalize(vec3(0.65, 0.06, 0.72))), 0.0), 3.8);
        col += vec3(0.11, 0.038, 0.085) * pink * 0.45;
        float violet = pow(max(dot(d, normalize(vec3(0.15, 0.22, -0.95))), 0.0), 4.4);
        col += vec3(0.055, 0.04, 0.12) * violet * 0.5;
        float horizonGlow = exp(-pow((d.y - 0.01) * 6.0, 2.0));
        col += vec3(0.032, 0.058, 0.095) * horizonGlow * 0.6;
        gl_FragColor = vec4(col, 1.0);
      }
    `}),i=new it(e,t);return i.frustumCulled=!1,i.renderOrder=-100,i.name="sky",n.add(i),i}function jf(n,e){return n>-4.74&&n<2.54&&e>-6.55&&e<1.86||n>-9.2&&n<-5.6&&e>-6.86&&e<1.68}function m1(n,e){return n<-9||n>9||e<-9||e>9?null:n>=8.36&&e<=2.8?.122:n<=Pt.x&&e<=Pt.z?n>N.x0&&n<N.x1&&e>N.z0&&e<N.z1||n>os.x0&&n<os.x1&&e>os.z0&&e<os.z1?null:.14+.004:.012}function x1(n){let e=n.replace("#","");return[parseInt(e.slice(0,2),16),parseInt(e.slice(2,4),16),parseInt(e.slice(4,6),16)]}var lh=class{constructor(e,t=128){this.count=t,this.states=Array.from({length:t},()=>({active:!1,start:0,life:1,x:0,y:0,z:0,r1:.2,strength:.4,variant:0})),this.cursor=0,this.centers=new Float32Array(t*4*3),this.params=new Float32Array(t*4*3);let i=new Float32Array(t*4*2),s=[[-1,-1],[1,-1],[1,1],[-1,1]],r=new Uint16Array(t*6);for(let l=0;l<t;l++){for(let c=0;c<4;c++)i[(l*4+c)*2]=s[c][0],i[(l*4+c)*2+1]=s[c][1],this.centers[(l*4+c)*3+1]=-100;r.set([l*4,l*4+1,l*4+2,l*4,l*4+2,l*4+3],l*6)}let a=new wt;a.setAttribute("aCorner",new Ct(i,2)),a.setAttribute("aCenter",new Ct(this.centers,3).setUsage(fo)),a.setAttribute("aParams",new Ct(this.params,3).setUsage(fo)),a.setIndex(new Ct(r,1)),a.boundingSphere=new Pn(new P(0,0,0),40);let o=new qt({transparent:!0,depthWrite:!1,blending:pn,side:Vt,vertexShader:`
        attribute vec2 aCorner;
        attribute vec3 aCenter;
        attribute vec3 aParams;
        varying vec2 vUv;
        varying float vOpacity;
        varying float vVariant;
        void main() {
          vUv = aCorner;
          vOpacity = aParams.y;
          vVariant = aParams.z;
          vec3 p = aCenter + vec3(aCorner.x * aParams.x, 0.0, aCorner.y * aParams.x);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
        }
      `,fragmentShader:`
        precision highp float;
        varying vec2 vUv;
        varying float vOpacity;
        varying float vVariant;
        void main() {
          float r = length(vUv);
          float ring = smoothstep(0.80, 0.93, r) * smoothstep(1.025, 0.94, r);
          float ring2 = 0.0;
          if (vVariant > 0.5) {
            ring2 = smoothstep(0.44, 0.52, r) * smoothstep(0.61, 0.54, r) * 0.5;
          } else {
            ring2 = smoothstep(0.30, 0.38, r) * smoothstep(0.46, 0.39, r) * 0.28;
          }
          float a = (ring + ring2) * vOpacity;
          if (a < 0.004) discard;
          vec3 col = mix(vec3(0.34, 0.60, 0.95), vec3(0.82, 0.94, 1.0), smoothstep(0.84, 0.99, r));
          gl_FragColor = vec4(col, a);
        }
      `});this.mesh=new it(a,o),this.mesh.frustumCulled=!1,this.mesh.renderOrder=8,this.mesh.raycast=()=>{},e.add(this.mesh),this.geo=a}spawn(e,t,i,s,r,a,o,l){let c=this.states[this.cursor];c.active=!0,c.start=l,c.life=r,c.x=e,c.y=t,c.z=i,c.r1=s,c.strength=a,c.variant=o,this.cursor=(this.cursor+1)%this.count}update(e){let t=this.centers,i=this.params;for(let s=0;s<this.count;s++){let r=this.states[s],a=0,o=0;if(r.active){let l=(e-r.start)/r.life;if(l>=1)r.active=!1;else if(l>=0){let c=1-Math.pow(1-l,2.3);a=r.r1*(.12+.88*c),o=r.strength*Math.pow(1-l,1.55)}}for(let l=0;l<4;l++){let c=s*4+l;t[c*3]=r.x,t[c*3+1]=r.active?r.y:-100,t[c*3+2]=r.z,i[c*3]=a,i[c*3+1]=o,i[c*3+2]=r.variant}}this.geo.attributes.aCenter.needsUpdate=!0,this.geo.attributes.aParams.needsUpdate=!0}};function eu(n){let e=En(20261214),t=new lh(n,136),i=2400,s=12.5,r=new Float32Array(i*3),a=new Float32Array(i),o=new Float32Array(i),l=new Float32Array(i),c=0,h=0;for(;c<i&&h<i*20;){h++;let C=(e()*2-1)*10.3,Y=(e()*2-1)*10.3;jf(C,Y)||(r[c*3]=C,r[c*3+1]=0,r[c*3+2]=Y,a[c]=e(),o[c]=9.2+e()*4.2,l[c]=.55+e()*.65,c++)}let f=new wt;f.setAttribute("position",new Ct(r,3)),f.setAttribute("aPhase",new Ct(a,1)),f.setAttribute("aSpeed",new Ct(o,1)),f.setAttribute("aSize",new Ct(l,1)),f.setDrawRange(0,c),f.boundingSphere=new Pn(new P(0,6,0),30);let d=new qt({transparent:!0,depthWrite:!1,depthTest:!0,blending:pn,toneMapped:!1,uniforms:{uTime:{value:0},uHeight:{value:s},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)},uWind:{value:.026}},vertexShader:`
      attribute float aPhase;
      attribute float aSpeed;
      attribute float aSize;
      uniform float uTime, uHeight, uPixelRatio, uWind;
      varying float vAlpha;
      varying float vTint;
      void main() {
        float tt = fract(aPhase + uTime * aSpeed / uHeight);
        float y = uHeight * (1.0 - tt);
        vec3 p = vec3(position.x + (uHeight - y) * uWind, y, position.z + (uHeight - y) * 0.012);
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        float dist = max(4.0, -mv.z);
        gl_PointSize = clamp(uPixelRatio * aSize * 320.0 / dist, 3.4, 22.0);
        vAlpha = clamp(1.14 - dist / 52.0, 0.15, 0.68);
        vTint = aPhase;
      }
    `,fragmentShader:`
      precision highp float;
      varying float vAlpha;
      varying float vTint;
      void main() {
        vec2 c = gl_PointCoord;
        float dx = abs(c.x - 0.5);
        float width = smoothstep(0.085, 0.012, dx);
        float along = smoothstep(0.0, 0.10, c.y) * smoothstep(1.0, 0.50, c.y);
        // bright leading end at the bottom of the streak
        float head = smoothstep(0.72, 1.0, c.y) * 0.25;
        float a = width * along * vAlpha * (0.42 + head);
        if (a < 0.004) discard;
        vec3 col = mix(vec3(0.52, 0.72, 1.0), vec3(0.84, 0.93, 1.0), c.y);
        gl_FragColor = vec4(col, a);
      }
    `}),u=new Er(f,d);u.frustumCulled=!1,u.renderOrder=14,u.name="rain",n.add(u);let x=[],g=(C,Y,B,V)=>{x.push({x:C,z:Y,y0:B,y1:V,wait:.2+e()*2.3,falling:e()<.32,u:e(),fall:.58+e()*.12})};for(let C=-4.48;C<=2.28;C+=.27)g(C,1.805,2.47,.14+.006);for(let C=-6.15;C<=1.56;C+=.29)g(2.52,C,2.47,.14+.006);for(let C=-8.75;C<=-7.2;C+=.36)g(C,1.52,2.13,.14+.006);let p=new Float32Array(x.length*3);for(let C=0;C<x.length;C++)p[C*3+1]=-100;let m=new wt;m.setAttribute("position",new Ct(p,3).setUsage(fo)),m.boundingSphere=new Pn(new P(0,1,0),30);let T=new qt({transparent:!0,depthWrite:!1,blending:pn,toneMapped:!1,uniforms:{uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)}},vertexShader:`
      uniform float uPixelRatio;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mv;
        float dist = max(3.0, -mv.z);
        gl_PointSize = clamp(uPixelRatio * 260.0 / dist, 3.0, 13.0);
      }
    `,fragmentShader:`
      precision highp float;
      void main() {
        vec2 c = gl_PointCoord;
        float dx = abs(c.x - 0.5);
        float width = smoothstep(0.18, 0.03, dx);
        float along = smoothstep(0.0, 0.15, c.y) * smoothstep(1.0, 0.35, c.y);
        float a = width * along * 0.9;
        if (a < 0.01) discard;
        gl_FragColor = vec4(0.78, 0.92, 1.0, a);
      }
    `}),M=new Er(m,T);M.frustumCulled=!1,M.renderOrder=15,n.add(M);let y=0,U=0,R=Ur.filter(([C,Y])=>C>Pt.x||Y>Pt.z);function z(){for(let C=0;C<8;C++){let Y=(e()*2-1)*8.75,B=(e()*2-1)*8.75;if(jf(Y,B))continue;let V=m1(Y,B);if(V===null)continue;let W=Y<=Pt.x&&B<=Pt.z?.14+.016:V+.009;t.spawn(Y,W,B,.11+e()*.12,.42+e()*.3,.34+e()*.22,e()>.72?1:0,S);return}}function L(){let C=R[Math.floor(e()*R.length)];if(!C)return;let[Y,B,V,F,W]=C,se=e()*Math.PI*2,q=Math.sqrt(e())*.62,re=Math.cos(se)*q*V,fe=Math.sin(se)*q*F,ue=Y+re*Math.cos(W)-fe*Math.sin(W),be=B+re*Math.sin(W)+fe*Math.cos(W),$=Y<=Pt.x&&B<=Pt.z?.14+.02:.027;t.spawn(ue,$,be,.17+e()*.18,.85+e()*.55,.38+e()*.2,1,S)}let S=0;function b(C,Y){S=C,jc.value=C,d.uniforms.uTime.value=C;for(let V=0;V<x.length;V++){let F=x[V];if(F.falling?(F.u+=Y/F.fall,F.u>=1&&(F.falling=!1,F.wait=.18+e()*2.4,t.spawn(F.x,F.y1+.013,F.z,.14+e()*.07,.55+e()*.22,.55+e()*.15,0,C))):(F.wait-=Y,F.wait<=0&&(F.falling=!0,F.u=0,F.fall=.56+e()*.14)),F.falling){let W=F.y0-F.y1;p[V*3]=F.x,p[V*3+1]=F.y0-W*F.u*F.u,p[V*3+2]=F.z}else p[V*3]=0,p[V*3+1]=-100,p[V*3+2]=0}m.attributes.position.needsUpdate=!0,y+=Y*11;let B=0;for(;y>=1&&B<8;)y-=1,z(),B++;for(B>=8&&(y=0),U+=Y*1.05*R.length,B=0;U>=1&&B<8;)U-=1,L(),B++;B>=8&&(U=0),t.update(C)}return{rain:u,rainMat:d,drips:x,dripPoints:M,ripples:t,update:b,updatePixelRatio(C){d.uniforms.uPixelRatio.value=C,T.uniforms.uPixelRatio.value=C}}}function g1(n,e){return rt(192,512,(t,i,s)=>{let r=En(e*131+7);t.clearRect(0,0,i,s);let a=n.length;n.forEach((o,l)=>{let[c,h,f]=x1(o),d=i*((l+.5)/a)+(r()-.5)*(i/a)*.35,u=i/a*(.3+.38*r()),x=t.createLinearGradient(d-u,0,d+u,0);x.addColorStop(0,`rgba(${c},${h},${f},0)`),x.addColorStop(.3,`rgba(${c},${h},${f},0.40)`),x.addColorStop(.5,`rgba(${c},${h},${f},1)`),x.addColorStop(.7,`rgba(${c},${h},${f},0.40)`),x.addColorStop(1,`rgba(${c},${h},${f},0)`),t.fillStyle=x;for(let g=0;g<s;g+=2.2){let p=g/s,m=Math.pow(1-p,1.25)*Math.min(1,p*16+.04),T=Math.sin(g*.04+l*2.1+e)*u*.24+Math.sin(g*.11+l)*u*.08,M=.55+.45*Math.sin(g*.105+l*1.9+e*2.7),y=Math.sin(g*.32+l*3.7+e*1.3)>-.75?1:.3;t.globalAlpha=m*M*y*(.78+.22*r()),t.fillRect(d-u+T,g,u*2*(.82+.18*Math.sin(g*.07+l*1.3)),2.6)}}),t.globalAlpha=1})}function tu(n){let e=new gt;e.name="wet-look",n.add(e);let t=[];function i(o){let{width:l,length:c,x:h,z:f,rot:d=0,opacity:u=.3,colors:x,seed:g=1,y:p=.02,tint:m=!1}=o,T=g1(x,g),M=new Fe({map:T,transparent:!0,opacity:u,blending:pn,depthWrite:!1,toneMapped:!1}),y=new it(new In(l,c),M);y.rotation.x=-Math.PI/2,y.rotation.z=d,y.position.set(h,p,f),y.renderOrder=5,y.raycast=()=>{},e.add(y);let U={mat:M,base:u,phase:g*1.37+h*.3+f*.2,mesh:y};return t.push(U),U}i({width:6.5,length:5.1,x:-1.2,z:5.74,colors:["#ffce8d","#ffdca8","#59c6c6","#ffe7bd","#79dce0"],seed:3,opacity:.4}),i({width:1.7,length:3.8,x:-7.55,z:5.08,colors:["#9fe9ff","#ffcf8b","#7ddfff","#ffb56d"],seed:8,opacity:.24}),i({width:1,length:4,x:3.56,z:5.32,colors:["#d5e8ff","#9ec7ff","#eef6ff"],seed:5,opacity:.3}),i({width:4.9,length:4.6,x:5.45,z:-1.85,rot:Math.PI/2,colors:["#ffcf8d","#5dc9c7","#ffe2b6","#57b9df"],seed:11,opacity:.34}),i({width:2.1,length:3.4,x:5.1,z:-4.8,rot:Math.PI/2,colors:["#ffdb9f","#8ae4e4"],seed:15,opacity:.2}),i({width:1.3,length:2.8,x:4.95,z:.2,rot:Math.PI/2,colors:["#ffd7a0","#ffb36a"],seed:18,opacity:.2}),i({width:.8,length:2,x:-6.6,z:5.6,rot:Math.PI/2,colors:["#ffbd76","#ffd596"],seed:17,opacity:.16}),i({width:.5,length:2.7,x:-3.8,z:4.4,colors:["#ff7fb5","#ff9ac7","#73e4ee"],seed:9,opacity:.28});let s=i({width:.55,length:1.9,x:6.86,z:-6.2,rot:0,colors:["#ffffff","#ffffff","#ffffff"],seed:21,opacity:.36,tint:!0}),r=rt(256,256,(o,l,c)=>{o.clearRect(0,0,l,c);let h=o.createRadialGradient(128,128,10,128,128,122);h.addColorStop(0,"rgba(46,104,170,0.10)"),h.addColorStop(.62,"rgba(50,112,180,0.07)"),h.addColorStop(.8,"rgba(130,192,244,0.09)"),h.addColorStop(.88,"rgba(186,228,255,0.20)"),h.addColorStop(.94,"rgba(150,205,250,0.06)"),h.addColorStop(1,"rgba(150,205,250,0)"),o.fillStyle=h,o.fillRect(0,0,l,c)});Ur.forEach(([o,l,c,h,f])=>{let d=o<=Pt.x&&l<=Pt.z,u=new Fe({map:r,transparent:!0,opacity:d?.62:.5,blending:pn,depthWrite:!1,toneMapped:!1}),x=new it(new In(c*2.12,h*2.12),u);x.rotation.x=-Math.PI/2,x.rotation.z=f,x.position.set(o,d?.14+.011:.013,l),x.renderOrder=2,x.raycast=()=>{},e.add(x)});function a(o){for(let l of t)l.mat.opacity=l.base*(.93+.075*Math.sin(o*1.25+l.phase)+.035*Math.sin(o*4.7+l.phase*2.1))}return{group:e,update:a,streakMats:t,signalStreak:s}}function iu(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new wt,c=0;for(let h=0;h<n.length;++h){let f=n[h],d=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let u in f.attributes){if(!i.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;r[u]===void 0&&(r[u]=[]),r[u].push(f.attributes[u]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let u in f.morphAttributes){if(!s.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[u]===void 0&&(a[u]=[]),a[u].push(f.morphAttributes[u])}if(e){let u;if(t)u=f.index.count;else if(f.attributes.position!==void 0)u=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,u,h),c+=u}}if(t){let h=0,f=[];for(let d=0;d<n.length;++d){let u=n[d].index;for(let x=0;x<u.count;++x)f.push(u.getX(x)+h);h+=n[d].attributes.position.count}l.setIndex(f)}for(let h in r){let f=nu(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in a){let f=a[h][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<f;++d){let u=[];for(let g=0;g<a[h].length;++g)u.push(a[h][g][d]);let x=nu(u);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(x)}}return l}function nu(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new Ct(a,t,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let f=l/t;for(let d=0,u=h.count;d<u;d++)for(let x=0;x<t;x++){let g=h.getComponent(d,x);o.setComponent(d+f,x,g)}}else a.set(h.array,l);l+=h.count*t}return s!==void 0&&(o.gpuType=s),o}function su(n,e){let t=n;for(;t&&t!==e;){if(t.userData&&t.userData.dynamic)return!0;t=t.parent}return!1}function ru(n){n.updateMatrixWorld(!0);let e=[];n.traverse(r=>{r.isLineSegments&&(r.userData&&r.userData.noMerge||su(r,n)||r.material&&(r.material.isLineBasicMaterial||r.material.type==="LineBasicMaterial")&&e.push(r))});let t=new Map,i=new P;for(let r of e){let a=r.material.uuid;t.has(a)||t.set(a,{material:r.material,arrays:[]});let o=r.geometry.attributes.position.array,l=new Float32Array(o.length);for(let c=0;c<o.length;c+=3)i.set(o[c],o[c+1],o[c+2]).applyMatrix4(r.matrixWorld),l[c]=i.x,l[c+1]=i.y,l[c+2]=i.z;t.get(a).arrays.push(l)}for(let r of e)r.parent.remove(r);let s=0;for(let{material:r,arrays:a}of t.values()){let o=0;for(let d of a)o+=d.length;let l=new Float32Array(o),c=0;for(let d of a)l.set(d,c),c+=d.length;let h=new wt;h.setAttribute("position",new Ct(l,3));let f=new Ii(h,r);f.frustumCulled=!1,f.renderOrder=2,f.castShadow=!1,f.receiveShadow=!1,f.raycast=()=>{},n.add(f),s++}return{lines:e.length,batches:s}}function au(n){n.updateMatrixWorld(!0);let e=new Set(["MeshBasicMaterial","MeshToonMaterial"]),t=[];n.traverse(a=>{if(!a.isMesh||a.isInstancedMesh||a.isSkinnedMesh||Array.isArray(a.material))return;let o=a.material;!o||!e.has(o.type)||o.transparent||o.depthWrite===!1||a.renderOrder===0&&(a.userData&&a.userData.noMerge||su(a,n)||a.geometry.isInstancedBufferGeometry||t.push(a))});let i=new Map;for(let a of t){let o=a.material.uuid;i.has(o)||i.set(o,{material:a.material,items:[]}),i.get(o).items.push(a)}let s=0,r=0;for(let{material:a,items:o}of i.values()){if(o.length<2){s+=o.length;continue}let l=[],c=!0;for(let d of o){let u;try{u=d.geometry.index?d.geometry.toNonIndexed():d.geometry.clone();for(let x of Object.keys(u.attributes))x!=="position"&&x!=="normal"&&x!=="uv"&&u.deleteAttribute(x);if(u.attributes.normal||u.computeVertexNormals(),!u.attributes.uv){let x=u.attributes.position.count;u.setAttribute("uv",new Ct(new Float32Array(x*2),2))}if(!u.attributes.position||u.attributes.position.count===0){u.dispose(),c=!1;break}u.morphAttributes={},u.applyMatrix4(d.matrixWorld),l.push(u)}catch(x){console.warn("[merge] skipped geometry",x),c=!1;break}}if(!c){for(let d of l)d.dispose();s+=o.length;continue}let h=null;try{h=iu(l,!1)}catch(d){console.warn("[merge] merge failed",d)}for(let d of l)d.dispose();if(!h){s+=o.length;continue}let f=new it(h,a);f.name=`merged:${a.name||a.type}`,f.castShadow=o.some(d=>d.castShadow),f.receiveShadow=o.some(d=>d.receiveShadow),f.frustumCulled=!1,f.matrixAutoUpdate=!1,f.raycast=()=>{},n.add(f);for(let d of o)d.parent.remove(d);r++}return{candidates:t.length,mergedGroups:[...i.values()].filter(a=>a.items.length>=2).length,kept:s}}var y1=document.getElementById("scene"),cn=new Va({canvas:y1,antialias:!0,powerPreference:"high-performance"});cn.setPixelRatio(Math.min(window.devicePixelRatio||1,2));cn.setSize(window.innerWidth,window.innerHeight,!1);cn.outputColorSpace=fn;cn.toneMapping=Dc;cn.toneMappingExposure=1.03;cn.shadowMap.enabled=!0;cn.shadowMap.type=Lc;cn.shadowMap.autoUpdate=!1;cn.shadowMap.needsUpdate=!0;var tn=new Ga;tn.background=new lt(396054);var gn=new Jt(32,window.innerWidth/window.innerHeight,.1,320),Eo=new P(-.25,.95,.05),_1=new P(16.2,12.7,18.4),yn=new xo(gn,cn.domElement);yn.target.copy(Eo);yn.enableDamping=!0;yn.dampingFactor=.075;yn.rotateSpeed=.68;yn.zoomSpeed=.85;yn.enablePan=!1;yn.minDistance=8.5;yn.maxDistance=96;yn.minPolarAngle=.22;yn.maxPolarAngle=Math.PI*.486;var lu=!1;yn.addEventListener("start",()=>{lu=!0});var v1=(()=>{let n=[];for(let t of[-1,1])for(let i of[-1,1])n.push(new P(t*9.33,.02,i*9.33)),n.push(new P(t*9.33,-.96,i*9.33));let e=[[2.35,5.98,2.22],[-7.85,5.7,2.45],[8.69,5.68,-3.5],[8.64,4.62,-7.15],[-4.05,5.3,-5.8],[-7.4,3.9,1.2],[-4.75,3.85,1.1],[2.55,3.85,1.85],[1.9,3.9,-6.55],[3.68,5.15,3.25],[-9.1,3.84,-2.8],[2.52,3.05,-7.15]];for(let t of e)n.push(new P(...t));return n})();function cu(){let n=window.innerWidth,e=window.innerHeight,t=n/e;gn.clearViewOffset(),gn.aspect=t;let i=t<.9,s=t<1.1?36+(1.1-Math.min(t,1.1))*10:32;gn.fov=s,gn.updateProjectionMatrix();let r=(i?new P(10.8,19,12.3):_1).clone().normalize(),a=.955,o=.935,l=27,c=new P,h=()=>{gn.position.copy(Eo).addScaledVector(r,l),gn.lookAt(Eo),gn.updateMatrixWorld(!0);let x=1/0,g=-1/0,p=1/0,m=-1/0;for(let T of v1)c.copy(T).project(gn),c.x<x&&(x=c.x),c.x>g&&(g=c.x),c.y<p&&(p=c.y),c.y>m&&(m=c.y);return{minX:x,maxX:g,minY:p,maxY:m}},f=h();for(let x=0;x<16;x++){let g=f.maxX-f.minX,p=f.maxY-f.minY,m=Math.max(g/(2*a),p/(2*o));if(Math.abs(m-1)<.002)break;l*=Math.max(.6,Math.min(1.6,Math.pow(m,.95))),f=h()}let d=(f.minX+f.maxX)*.5,u=(f.minY+f.maxY)*.5;gn.setViewOffset(n,e,d*n*.5,-u*e*.5,n,e),gn.updateProjectionMatrix(),yn.target.copy(Eo),yn.maxDistance=Math.max(46,l*1.4),yn.update()}cu();var M1=Qf(tn),hu=new yo,du=Wf(tn,hu);hu.build(tn);$f(tn);var ls=Yf(tn),yi=Jf(tn);Zf(tn);var ch=tu(tn),fh=eu(tn),b1=ru(tn),S1=au(tn),E1=new ao(10470399,1712694,.62);tn.add(E1);var Mn=new Pr(11981055,1.3);Mn.position.set(-10,18,13);Mn.target.position.set(-.5,0,0);Mn.castShadow=!0;Mn.shadow.mapSize.set(2048,2048);Mn.shadow.camera.left=-12.5;Mn.shadow.camera.right=12.5;Mn.shadow.camera.top=12.5;Mn.shadow.camera.bottom=-12.5;Mn.shadow.camera.near=1;Mn.shadow.camera.far=48;Mn.shadow.bias=-45e-5;Mn.shadow.normalBias=.035;tn.add(Mn,Mn.target);var wo=new Pr(8369919,.36);wo.position.set(12,7,-10);wo.target.position.set(0,1,0);tn.add(wo,wo.target);function _i(n,e,t,i,s,r,a=2){let o=new Js(n,e,t,a);return o.position.set(i,s,r),tn.add(o),o}_i(16764052,22,10.5,-1.1,2.48,-2.35);_i(16767144,10.5,7,-2.9,2.35,-1.2);_i(16759161,9.5,6,.55,2.28,-1.45);_i(16773330,9,6,-2.45,2.15,-5);_i(16761730,6.5,4.6,-1.25,2.18,1.45);_i(16761730,4.5,4.2,2.02,2.18,-3);_i(16757867,8.5,4.8,ls.wallLamp.x,ls.wallLamp.y,ls.wallLamp.z);_i(16745810,8.5,4.8,ls.lantern.x,ls.lantern.y+.1,ls.lantern.z);_i(16761467,7.5,4.2,yi.yard.alleyServiceLamp.x,yi.yard.alleyServiceLamp.y,yi.yard.alleyServiceLamp.z);var Qs=new oo(13624319,85,19,Math.PI*.27,.8,2);Qs.position.copy(yi.lampPos);Qs.target.position.set(3.15,.1,3.25);Qs.castShadow=!1;tn.add(Qs,Qs.target);var hh=new URLSearchParams(window.location.search),w1=Number.isFinite(parseFloat(hh.get("t")))?parseFloat(hh.get("t")):0,T1=hh.has("freeze"),kr=w1,dh=performance.now(),ou=0,fu=!1;window.__diorama={scene:tn,camera:gn,controls:yn,renderer:cn,storeRefs:du,streetRefs:yi,weather:fh,wet:ch,neighborRefs:ls,moon:Mn,lamp:Qs,sky:M1,setTime:n=>{kr=n},setPaused:n=>{fu=!!n,dh=performance.now()},stats:{edgeStats:b1,meshStats:S1}};function uu(n,e){du.anim(n);let t=Kf(yi,n);t&&ch.signalStreak.mat.color.setHex(t.color);let i=.985+.012*Math.sin(n*2.3)+.006*Math.sin(n*11.7);yi.vending.frontMat.color.setScalar(i),yi.vending.light&&(yi.vending.light.intensity=10*(.96+.04*i)),fh.update(n,e),ch.update(n),yn.update(),cn.render(tn,gn)}function pu(n){let e=(n-dh)/1e3;dh=n;let t=Math.min(.05,Math.max(1e-4,e)),i=!T1&&!fu?t:0;kr+=i,uu(kr,i),ou++,ou===2&&(window.__READY__=!0),requestAnimationFrame(pu)}window.__diorama.step=n=>{kr+=n,uu(kr,n)};window.addEventListener("resize",()=>{let n=window.innerWidth,e=window.innerHeight;cn.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),cn.setSize(n,e,!1),fh.updatePixelRatio(Math.min(window.devicePixelRatio||1,2)),lu?(gn.clearViewOffset(),gn.aspect=n/e,gn.updateProjectionMatrix()):cu()});cn.domElement.addEventListener("pointerdown",()=>{cn.domElement.classList.add("grabbing")});window.addEventListener("pointerup",()=>{cn.domElement.classList.remove("grabbing")});cn.domElement.addEventListener("contextmenu",n=>n.preventDefault());requestAnimationFrame(pu);})();
