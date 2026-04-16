(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ga="160",oh=0,lo=1,lh=2,ec=1,ch=2,bn=3,Xn=0,kt=1,Ve=2,kn=0,Gi=1,wt=2,co=3,ho=4,hh=5,ri=100,dh=101,fh=102,fo=103,uo=104,uh=200,ph=201,mh=202,gh=203,ua=204,pa=205,_h=206,vh=207,xh=208,Mh=209,Sh=210,yh=211,Eh=212,Th=213,bh=214,wh=0,Ah=1,Rh=2,os=3,Ch=4,Ph=5,Lh=6,Ih=7,za=0,Dh=1,Uh=2,Rn=0,Nh=1,Fh=2,Oh=3,Bh=4,Gh=5,zh=6,tc=300,ki=301,Vi=302,ma=303,ga=304,_s=306,hn=1e3,ln=1001,_a=1002,it=1003,po=1004,ws=1005,Ke=1006,Hh=1007,Wi=1008,Vn=1009,kh=1010,Vh=1011,Ha=1012,nc=1013,On=1014,Bn=1015,fr=1016,ic=1017,rc=1018,li=1020,Wh=1021,cn=1023,Xh=1024,Yh=1025,ci=1026,Xi=1027,qh=1028,sc=1029,Kh=1030,ac=1031,oc=1033,As=33776,Rs=33777,Cs=33778,Ps=33779,mo=35840,go=35841,_o=35842,vo=35843,lc=36196,xo=37492,Mo=37496,So=37808,yo=37809,Eo=37810,To=37811,bo=37812,wo=37813,Ao=37814,Ro=37815,Co=37816,Po=37817,Lo=37818,Io=37819,Do=37820,Uo=37821,Ls=36492,No=36494,Fo=36495,jh=36283,Oo=36284,Bo=36285,Go=36286,cc=3e3,hi=3001,Zh=3200,$h=3201,hc=0,Jh=1,en="",je="srgb",Cn="srgb-linear",ka="display-p3",vs="display-p3-linear",ls="linear",ot="srgb",cs="rec709",hs="p3",vi=7680,zo=519,Qh=512,ed=513,td=514,dc=515,nd=516,id=517,rd=518,sd=519,Ho=35044,ko="300 es",va=1035,An=2e3,ds=2001;class qi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const r=this._listeners[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const Rt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Is=Math.PI/180,xa=180/Math.PI;function _r(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Rt[n&255]+Rt[n>>8&255]+Rt[n>>16&255]+Rt[n>>24&255]+"-"+Rt[e&255]+Rt[e>>8&255]+"-"+Rt[e>>16&15|64]+Rt[e>>24&255]+"-"+Rt[t&63|128]+Rt[t>>8&255]+"-"+Rt[t>>16&255]+Rt[t>>24&255]+Rt[i&255]+Rt[i>>8&255]+Rt[i>>16&255]+Rt[i>>24&255]).toLowerCase()}function zt(n,e,t){return Math.max(e,Math.min(t,n))}function ad(n,e){return(n%e+e)%e}function Ds(n,e,t){return(1-t)*n+t*e}function Vo(n){return(n&n-1)===0&&n!==0}function Ma(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function $i(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Ot(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}class Qe{constructor(e=0,t=0){Qe.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(zt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ye{constructor(e,t,i,r,s,o,a,l,h){Ye.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,h)}set(e,t,i,r,s,o,a,l,h){const d=this.elements;return d[0]=e,d[1]=r,d[2]=a,d[3]=t,d[4]=s,d[5]=l,d[6]=i,d[7]=o,d[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],h=i[1],d=i[4],f=i[7],c=i[2],m=i[5],g=i[8],_=r[0],p=r[3],u=r[6],T=r[1],y=r[4],w=r[7],P=r[2],R=r[5],b=r[8];return s[0]=o*_+a*T+l*P,s[3]=o*p+a*y+l*R,s[6]=o*u+a*w+l*b,s[1]=h*_+d*T+f*P,s[4]=h*p+d*y+f*R,s[7]=h*u+d*w+f*b,s[2]=c*_+m*T+g*P,s[5]=c*p+m*y+g*R,s[8]=c*u+m*w+g*b,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],h=e[7],d=e[8];return t*o*d-t*a*h-i*s*d+i*a*l+r*s*h-r*o*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],h=e[7],d=e[8],f=d*o-a*h,c=a*l-d*s,m=h*s-o*l,g=t*f+i*c+r*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=f*_,e[1]=(r*h-d*i)*_,e[2]=(a*i-r*o)*_,e[3]=c*_,e[4]=(d*t-r*l)*_,e[5]=(r*s-a*t)*_,e[6]=m*_,e[7]=(i*l-h*t)*_,e[8]=(o*t-i*s)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){const l=Math.cos(s),h=Math.sin(s);return this.set(i*l,i*h,-i*(l*o+h*a)+o+e,-r*h,r*l,-r*(-h*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Us.makeScale(e,t)),this}rotate(e){return this.premultiply(Us.makeRotation(-e)),this}translate(e,t){return this.premultiply(Us.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Us=new Ye;function fc(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ur(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function od(){const n=ur("canvas");return n.style.display="block",n}const Wo={};function sr(n){n in Wo||(Wo[n]=!0,console.warn(n))}const Xo=new Ye().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Yo=new Ye().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Er={[Cn]:{transfer:ls,primaries:cs,toReference:n=>n,fromReference:n=>n},[je]:{transfer:ot,primaries:cs,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[vs]:{transfer:ls,primaries:hs,toReference:n=>n.applyMatrix3(Yo),fromReference:n=>n.applyMatrix3(Xo)},[ka]:{transfer:ot,primaries:hs,toReference:n=>n.convertSRGBToLinear().applyMatrix3(Yo),fromReference:n=>n.applyMatrix3(Xo).convertLinearToSRGB()}},ld=new Set([Cn,vs]),nt={enabled:!0,_workingColorSpace:Cn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!ld.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,e,t){if(this.enabled===!1||e===t||!e||!t)return n;const i=Er[e].toReference,r=Er[t].fromReference;return r(i(n))},fromWorkingColorSpace:function(n,e){return this.convert(n,this._workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this._workingColorSpace)},getPrimaries:function(n){return Er[n].primaries},getTransfer:function(n){return n===en?ls:Er[n].transfer}};function zi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ns(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let xi;class uc{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{xi===void 0&&(xi=ur("canvas")),xi.width=e.width,xi.height=e.height;const i=xi.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=xi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ur("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=zi(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(zi(t[i]/255)*255):t[i]=zi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let cd=0;class pc{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:cd++}),this.uuid=_r(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Fs(r[o].image)):s.push(Fs(r[o]))}else s=Fs(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function Fs(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?uc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let hd=0;class Ft extends qi{constructor(e=Ft.DEFAULT_IMAGE,t=Ft.DEFAULT_MAPPING,i=ln,r=ln,s=Ke,o=Wi,a=cn,l=Vn,h=Ft.DEFAULT_ANISOTROPY,d=en){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hd++}),this.uuid=_r(),this.name="",this.source=new pc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Qe(0,0),this.repeat=new Qe(1,1),this.center=new Qe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof d=="string"?this.colorSpace=d:(sr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=d===hi?je:en),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==tc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case hn:e.x=e.x-Math.floor(e.x);break;case ln:e.x=e.x<0?0:1;break;case _a:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case hn:e.y=e.y-Math.floor(e.y);break;case ln:e.y=e.y<0?0:1;break;case _a:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return sr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===je?hi:cc}set encoding(e){sr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===hi?je:en}}Ft.DEFAULT_IMAGE=null;Ft.DEFAULT_MAPPING=tc;Ft.DEFAULT_ANISOTROPY=1;class bt{constructor(e=0,t=0,i=0,r=1){bt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,h=l[0],d=l[4],f=l[8],c=l[1],m=l[5],g=l[9],_=l[2],p=l[6],u=l[10];if(Math.abs(d-c)<.01&&Math.abs(f-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(d+c)<.1&&Math.abs(f+_)<.1&&Math.abs(g+p)<.1&&Math.abs(h+m+u-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(h+1)/2,w=(m+1)/2,P=(u+1)/2,R=(d+c)/4,b=(f+_)/4,G=(g+p)/4;return y>w&&y>P?y<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(y),r=R/i,s=b/i):w>P?w<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(w),i=R/r,s=G/r):P<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(P),i=b/s,r=G/s),this.set(i,r,s,t),this}let T=Math.sqrt((p-g)*(p-g)+(f-_)*(f-_)+(c-d)*(c-d));return Math.abs(T)<.001&&(T=1),this.x=(p-g)/T,this.y=(f-_)/T,this.z=(c-d)/T,this.w=Math.acos((h+m+u-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class dd extends qi{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new bt(0,0,e,t),this.scissorTest=!1,this.viewport=new bt(0,0,e,t);const r={width:e,height:t,depth:1};i.encoding!==void 0&&(sr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===hi?je:en),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ke,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new Ft(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(e,t,i=1){(this.width!==e||this.height!==t||this.depth!==i)&&(this.width=e,this.height=t,this.depth=i,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new pc(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ui extends dd{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class mc extends Ft{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=it,this.minFilter=it,this.wrapR=ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class fd extends Ft{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=it,this.minFilter=it,this.wrapR=ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class vr{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],h=i[r+1],d=i[r+2],f=i[r+3];const c=s[o+0],m=s[o+1],g=s[o+2],_=s[o+3];if(a===0){e[t+0]=l,e[t+1]=h,e[t+2]=d,e[t+3]=f;return}if(a===1){e[t+0]=c,e[t+1]=m,e[t+2]=g,e[t+3]=_;return}if(f!==_||l!==c||h!==m||d!==g){let p=1-a;const u=l*c+h*m+d*g+f*_,T=u>=0?1:-1,y=1-u*u;if(y>Number.EPSILON){const P=Math.sqrt(y),R=Math.atan2(P,u*T);p=Math.sin(p*R)/P,a=Math.sin(a*R)/P}const w=a*T;if(l=l*p+c*w,h=h*p+m*w,d=d*p+g*w,f=f*p+_*w,p===1-a){const P=1/Math.sqrt(l*l+h*h+d*d+f*f);l*=P,h*=P,d*=P,f*=P}}e[t]=l,e[t+1]=h,e[t+2]=d,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,r,s,o){const a=i[r],l=i[r+1],h=i[r+2],d=i[r+3],f=s[o],c=s[o+1],m=s[o+2],g=s[o+3];return e[t]=a*g+d*f+l*m-h*c,e[t+1]=l*g+d*c+h*f-a*m,e[t+2]=h*g+d*m+a*c-l*f,e[t+3]=d*g-a*f-l*c-h*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,h=a(i/2),d=a(r/2),f=a(s/2),c=l(i/2),m=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=c*d*f+h*m*g,this._y=h*m*f-c*d*g,this._z=h*d*g+c*m*f,this._w=h*d*f-c*m*g;break;case"YXZ":this._x=c*d*f+h*m*g,this._y=h*m*f-c*d*g,this._z=h*d*g-c*m*f,this._w=h*d*f+c*m*g;break;case"ZXY":this._x=c*d*f-h*m*g,this._y=h*m*f+c*d*g,this._z=h*d*g+c*m*f,this._w=h*d*f-c*m*g;break;case"ZYX":this._x=c*d*f-h*m*g,this._y=h*m*f+c*d*g,this._z=h*d*g-c*m*f,this._w=h*d*f+c*m*g;break;case"YZX":this._x=c*d*f+h*m*g,this._y=h*m*f+c*d*g,this._z=h*d*g-c*m*f,this._w=h*d*f-c*m*g;break;case"XZY":this._x=c*d*f-h*m*g,this._y=h*m*f-c*d*g,this._z=h*d*g+c*m*f,this._w=h*d*f+c*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],h=t[2],d=t[6],f=t[10],c=i+a+f;if(c>0){const m=.5/Math.sqrt(c+1);this._w=.25/m,this._x=(d-l)*m,this._y=(s-h)*m,this._z=(o-r)*m}else if(i>a&&i>f){const m=2*Math.sqrt(1+i-a-f);this._w=(d-l)/m,this._x=.25*m,this._y=(r+o)/m,this._z=(s+h)/m}else if(a>f){const m=2*Math.sqrt(1+a-i-f);this._w=(s-h)/m,this._x=(r+o)/m,this._y=.25*m,this._z=(l+d)/m}else{const m=2*Math.sqrt(1+f-i-a);this._w=(o-r)/m,this._x=(s+h)/m,this._y=(l+d)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(zt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,h=t._z,d=t._w;return this._x=i*d+o*a+r*h-s*l,this._y=r*d+o*l+s*a-i*h,this._z=s*d+o*h+i*l-r*a,this._w=o*d-i*a-r*l-s*h,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,r=this._y,s=this._z,o=this._w;let a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const m=1-t;return this._w=m*o+t*this._w,this._x=m*i+t*this._x,this._y=m*r+t*this._y,this._z=m*s+t*this._z,this.normalize(),this}const h=Math.sqrt(l),d=Math.atan2(h,a),f=Math.sin((1-t)*d)/h,c=Math.sin(t*d)/h;return this._w=o*f+this._w*c,this._x=i*f+this._x*c,this._y=r*f+this._y*c,this._z=s*f+this._z*c,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=Math.random(),t=Math.sqrt(1-e),i=Math.sqrt(e),r=2*Math.PI*Math.random(),s=2*Math.PI*Math.random();return this.set(t*Math.cos(r),i*Math.sin(s),i*Math.cos(s),t*Math.sin(r))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class O{constructor(e=0,t=0,i=0){O.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(qo.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(qo.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,h=2*(o*r-a*i),d=2*(a*t-s*r),f=2*(s*i-o*t);return this.x=t+l*h+o*f-a*d,this.y=i+l*d+a*h-s*f,this.z=r+l*f+s*d-o*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Os.copy(this).projectOnVector(e),this.sub(Os)}reflect(e){return this.sub(Os.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(zt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,i=Math.sqrt(1-e**2);return this.x=i*Math.cos(t),this.y=i*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Os=new O,qo=new vr;class xr{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(tn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(tn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=tn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,tn):tn.fromBufferAttribute(s,o),tn.applyMatrix4(e.matrixWorld),this.expandByPoint(tn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Tr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Tr.copy(i.boundingBox)),Tr.applyMatrix4(e.matrixWorld),this.union(Tr)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,tn),tn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ji),br.subVectors(this.max,Ji),Mi.subVectors(e.a,Ji),Si.subVectors(e.b,Ji),yi.subVectors(e.c,Ji),Pn.subVectors(Si,Mi),Ln.subVectors(yi,Si),jn.subVectors(Mi,yi);let t=[0,-Pn.z,Pn.y,0,-Ln.z,Ln.y,0,-jn.z,jn.y,Pn.z,0,-Pn.x,Ln.z,0,-Ln.x,jn.z,0,-jn.x,-Pn.y,Pn.x,0,-Ln.y,Ln.x,0,-jn.y,jn.x,0];return!Bs(t,Mi,Si,yi,br)||(t=[1,0,0,0,1,0,0,0,1],!Bs(t,Mi,Si,yi,br))?!1:(wr.crossVectors(Pn,Ln),t=[wr.x,wr.y,wr.z],Bs(t,Mi,Si,yi,br))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,tn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(tn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(vn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),vn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),vn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),vn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),vn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),vn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),vn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),vn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(vn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const vn=[new O,new O,new O,new O,new O,new O,new O,new O],tn=new O,Tr=new xr,Mi=new O,Si=new O,yi=new O,Pn=new O,Ln=new O,jn=new O,Ji=new O,br=new O,wr=new O,Zn=new O;function Bs(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Zn.fromArray(n,s);const a=r.x*Math.abs(Zn.x)+r.y*Math.abs(Zn.y)+r.z*Math.abs(Zn.z),l=e.dot(Zn),h=t.dot(Zn),d=i.dot(Zn);if(Math.max(-Math.max(l,h,d),Math.min(l,h,d))>a)return!1}return!0}const ud=new xr,Qi=new O,Gs=new O;class Va{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):ud.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Qi.subVectors(e,this.center);const t=Qi.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Qi,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Gs.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Qi.copy(e.center).add(Gs)),this.expandByPoint(Qi.copy(e.center).sub(Gs))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const xn=new O,zs=new O,Ar=new O,In=new O,Hs=new O,Rr=new O,ks=new O;class pd{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,xn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=xn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(xn.copy(this.origin).addScaledVector(this.direction,t),xn.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){zs.copy(e).add(t).multiplyScalar(.5),Ar.copy(t).sub(e).normalize(),In.copy(this.origin).sub(zs);const s=e.distanceTo(t)*.5,o=-this.direction.dot(Ar),a=In.dot(this.direction),l=-In.dot(Ar),h=In.lengthSq(),d=Math.abs(1-o*o);let f,c,m,g;if(d>0)if(f=o*l-a,c=o*a-l,g=s*d,f>=0)if(c>=-g)if(c<=g){const _=1/d;f*=_,c*=_,m=f*(f+o*c+2*a)+c*(o*f+c+2*l)+h}else c=s,f=Math.max(0,-(o*c+a)),m=-f*f+c*(c+2*l)+h;else c=-s,f=Math.max(0,-(o*c+a)),m=-f*f+c*(c+2*l)+h;else c<=-g?(f=Math.max(0,-(-o*s+a)),c=f>0?-s:Math.min(Math.max(-s,-l),s),m=-f*f+c*(c+2*l)+h):c<=g?(f=0,c=Math.min(Math.max(-s,-l),s),m=c*(c+2*l)+h):(f=Math.max(0,-(o*s+a)),c=f>0?s:Math.min(Math.max(-s,-l),s),m=-f*f+c*(c+2*l)+h);else c=o>0?-s:s,f=Math.max(0,-(o*c+a)),m=-f*f+c*(c+2*l)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(zs).addScaledVector(Ar,c),m}intersectSphere(e,t){xn.subVectors(e.center,this.origin);const i=xn.dot(this.direction),r=xn.dot(xn)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l;const h=1/this.direction.x,d=1/this.direction.y,f=1/this.direction.z,c=this.origin;return h>=0?(i=(e.min.x-c.x)*h,r=(e.max.x-c.x)*h):(i=(e.max.x-c.x)*h,r=(e.min.x-c.x)*h),d>=0?(s=(e.min.y-c.y)*d,o=(e.max.y-c.y)*d):(s=(e.max.y-c.y)*d,o=(e.min.y-c.y)*d),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(e.min.z-c.z)*f,l=(e.max.z-c.z)*f):(a=(e.max.z-c.z)*f,l=(e.min.z-c.z)*f),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,xn)!==null}intersectTriangle(e,t,i,r,s){Hs.subVectors(t,e),Rr.subVectors(i,e),ks.crossVectors(Hs,Rr);let o=this.direction.dot(ks),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;In.subVectors(this.origin,e);const l=a*this.direction.dot(Rr.crossVectors(In,Rr));if(l<0)return null;const h=a*this.direction.dot(Hs.cross(In));if(h<0||l+h>o)return null;const d=-a*In.dot(ks);return d<0?null:this.at(d/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class vt{constructor(e,t,i,r,s,o,a,l,h,d,f,c,m,g,_,p){vt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,h,d,f,c,m,g,_,p)}set(e,t,i,r,s,o,a,l,h,d,f,c,m,g,_,p){const u=this.elements;return u[0]=e,u[4]=t,u[8]=i,u[12]=r,u[1]=s,u[5]=o,u[9]=a,u[13]=l,u[2]=h,u[6]=d,u[10]=f,u[14]=c,u[3]=m,u[7]=g,u[11]=_,u[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new vt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,r=1/Ei.setFromMatrixColumn(e,0).length(),s=1/Ei.setFromMatrixColumn(e,1).length(),o=1/Ei.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),h=Math.sin(r),d=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){const c=o*d,m=o*f,g=a*d,_=a*f;t[0]=l*d,t[4]=-l*f,t[8]=h,t[1]=m+g*h,t[5]=c-_*h,t[9]=-a*l,t[2]=_-c*h,t[6]=g+m*h,t[10]=o*l}else if(e.order==="YXZ"){const c=l*d,m=l*f,g=h*d,_=h*f;t[0]=c+_*a,t[4]=g*a-m,t[8]=o*h,t[1]=o*f,t[5]=o*d,t[9]=-a,t[2]=m*a-g,t[6]=_+c*a,t[10]=o*l}else if(e.order==="ZXY"){const c=l*d,m=l*f,g=h*d,_=h*f;t[0]=c-_*a,t[4]=-o*f,t[8]=g+m*a,t[1]=m+g*a,t[5]=o*d,t[9]=_-c*a,t[2]=-o*h,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const c=o*d,m=o*f,g=a*d,_=a*f;t[0]=l*d,t[4]=g*h-m,t[8]=c*h+_,t[1]=l*f,t[5]=_*h+c,t[9]=m*h-g,t[2]=-h,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const c=o*l,m=o*h,g=a*l,_=a*h;t[0]=l*d,t[4]=_-c*f,t[8]=g*f+m,t[1]=f,t[5]=o*d,t[9]=-a*d,t[2]=-h*d,t[6]=m*f+g,t[10]=c-_*f}else if(e.order==="XZY"){const c=o*l,m=o*h,g=a*l,_=a*h;t[0]=l*d,t[4]=-f,t[8]=h*d,t[1]=c*f+_,t[5]=o*d,t[9]=m*f-g,t[2]=g*f-m,t[6]=a*d,t[10]=_*f+c}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(md,e,gd)}lookAt(e,t,i){const r=this.elements;return Wt.subVectors(e,t),Wt.lengthSq()===0&&(Wt.z=1),Wt.normalize(),Dn.crossVectors(i,Wt),Dn.lengthSq()===0&&(Math.abs(i.z)===1?Wt.x+=1e-4:Wt.z+=1e-4,Wt.normalize(),Dn.crossVectors(i,Wt)),Dn.normalize(),Cr.crossVectors(Wt,Dn),r[0]=Dn.x,r[4]=Cr.x,r[8]=Wt.x,r[1]=Dn.y,r[5]=Cr.y,r[9]=Wt.y,r[2]=Dn.z,r[6]=Cr.z,r[10]=Wt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],h=i[12],d=i[1],f=i[5],c=i[9],m=i[13],g=i[2],_=i[6],p=i[10],u=i[14],T=i[3],y=i[7],w=i[11],P=i[15],R=r[0],b=r[4],G=r[8],x=r[12],E=r[1],z=r[5],V=r[9],Q=r[13],C=r[2],N=r[6],k=r[10],W=r[14],X=r[3],Y=r[7],q=r[11],ee=r[15];return s[0]=o*R+a*E+l*C+h*X,s[4]=o*b+a*z+l*N+h*Y,s[8]=o*G+a*V+l*k+h*q,s[12]=o*x+a*Q+l*W+h*ee,s[1]=d*R+f*E+c*C+m*X,s[5]=d*b+f*z+c*N+m*Y,s[9]=d*G+f*V+c*k+m*q,s[13]=d*x+f*Q+c*W+m*ee,s[2]=g*R+_*E+p*C+u*X,s[6]=g*b+_*z+p*N+u*Y,s[10]=g*G+_*V+p*k+u*q,s[14]=g*x+_*Q+p*W+u*ee,s[3]=T*R+y*E+w*C+P*X,s[7]=T*b+y*z+w*N+P*Y,s[11]=T*G+y*V+w*k+P*q,s[15]=T*x+y*Q+w*W+P*ee,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],h=e[13],d=e[2],f=e[6],c=e[10],m=e[14],g=e[3],_=e[7],p=e[11],u=e[15];return g*(+s*l*f-r*h*f-s*a*c+i*h*c+r*a*m-i*l*m)+_*(+t*l*m-t*h*c+s*o*c-r*o*m+r*h*d-s*l*d)+p*(+t*h*f-t*a*m-s*o*f+i*o*m+s*a*d-i*h*d)+u*(-r*a*d-t*l*f+t*a*c+r*o*f-i*o*c+i*l*d)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],h=e[7],d=e[8],f=e[9],c=e[10],m=e[11],g=e[12],_=e[13],p=e[14],u=e[15],T=f*p*h-_*c*h+_*l*m-a*p*m-f*l*u+a*c*u,y=g*c*h-d*p*h-g*l*m+o*p*m+d*l*u-o*c*u,w=d*_*h-g*f*h+g*a*m-o*_*m-d*a*u+o*f*u,P=g*f*l-d*_*l-g*a*c+o*_*c+d*a*p-o*f*p,R=t*T+i*y+r*w+s*P;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const b=1/R;return e[0]=T*b,e[1]=(_*c*s-f*p*s-_*r*m+i*p*m+f*r*u-i*c*u)*b,e[2]=(a*p*s-_*l*s+_*r*h-i*p*h-a*r*u+i*l*u)*b,e[3]=(f*l*s-a*c*s-f*r*h+i*c*h+a*r*m-i*l*m)*b,e[4]=y*b,e[5]=(d*p*s-g*c*s+g*r*m-t*p*m-d*r*u+t*c*u)*b,e[6]=(g*l*s-o*p*s-g*r*h+t*p*h+o*r*u-t*l*u)*b,e[7]=(o*c*s-d*l*s+d*r*h-t*c*h-o*r*m+t*l*m)*b,e[8]=w*b,e[9]=(g*f*s-d*_*s-g*i*m+t*_*m+d*i*u-t*f*u)*b,e[10]=(o*_*s-g*a*s+g*i*h-t*_*h-o*i*u+t*a*u)*b,e[11]=(d*a*s-o*f*s-d*i*h+t*f*h+o*i*m-t*a*m)*b,e[12]=P*b,e[13]=(d*_*r-g*f*r+g*i*c-t*_*c-d*i*p+t*f*p)*b,e[14]=(g*a*r-o*_*r-g*i*l+t*_*l+o*i*p-t*a*p)*b,e[15]=(o*f*r-d*a*r+d*i*l-t*f*l-o*i*c+t*a*c)*b,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,h=s*o,d=s*a;return this.set(h*o+i,h*a-r*l,h*l+r*a,0,h*a+r*l,d*a+i,d*l-r*o,0,h*l-r*a,d*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,h=s+s,d=o+o,f=a+a,c=s*h,m=s*d,g=s*f,_=o*d,p=o*f,u=a*f,T=l*h,y=l*d,w=l*f,P=i.x,R=i.y,b=i.z;return r[0]=(1-(_+u))*P,r[1]=(m+w)*P,r[2]=(g-y)*P,r[3]=0,r[4]=(m-w)*R,r[5]=(1-(c+u))*R,r[6]=(p+T)*R,r[7]=0,r[8]=(g+y)*b,r[9]=(p-T)*b,r[10]=(1-(c+_))*b,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;let s=Ei.set(r[0],r[1],r[2]).length();const o=Ei.set(r[4],r[5],r[6]).length(),a=Ei.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],nn.copy(this);const h=1/s,d=1/o,f=1/a;return nn.elements[0]*=h,nn.elements[1]*=h,nn.elements[2]*=h,nn.elements[4]*=d,nn.elements[5]*=d,nn.elements[6]*=d,nn.elements[8]*=f,nn.elements[9]*=f,nn.elements[10]*=f,t.setFromRotationMatrix(nn),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=An){const l=this.elements,h=2*s/(t-e),d=2*s/(i-r),f=(t+e)/(t-e),c=(i+r)/(i-r);let m,g;if(a===An)m=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===ds)m=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=d,l[9]=c,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=An){const l=this.elements,h=1/(t-e),d=1/(i-r),f=1/(o-s),c=(t+e)*h,m=(i+r)*d;let g,_;if(a===An)g=(o+s)*f,_=-2*f;else if(a===ds)g=s*f,_=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-c,l[1]=0,l[5]=2*d,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Ei=new O,nn=new vt,md=new O(0,0,0),gd=new O(1,1,1),Dn=new O,Cr=new O,Wt=new O,Ko=new vt,jo=new vr;class xs{constructor(e=0,t=0,i=0,r=xs.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],h=r[5],d=r[9],f=r[2],c=r[6],m=r[10];switch(t){case"XYZ":this._y=Math.asin(zt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,m),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(c,h),this._z=0);break;case"YXZ":this._x=Math.asin(-zt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(zt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-zt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(c,m),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(zt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,h),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(c,h),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-d,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Ko.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ko,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return jo.setFromEuler(this),this.setFromQuaternion(jo,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}xs.DEFAULT_ORDER="XYZ";class gc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let _d=0;const Zo=new O,Ti=new vr,Mn=new vt,Pr=new O,er=new O,vd=new O,xd=new vr,$o=new O(1,0,0),Jo=new O(0,1,0),Qo=new O(0,0,1),Md={type:"added"},Sd={type:"removed"};class Lt extends qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_d++}),this.uuid=_r(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Lt.DEFAULT_UP.clone();const e=new O,t=new xs,i=new vr,r=new O(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new vt},normalMatrix:{value:new Ye}}),this.matrix=new vt,this.matrixWorld=new vt,this.matrixAutoUpdate=Lt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Lt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new gc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ti.setFromAxisAngle(e,t),this.quaternion.multiply(Ti),this}rotateOnWorldAxis(e,t){return Ti.setFromAxisAngle(e,t),this.quaternion.premultiply(Ti),this}rotateX(e){return this.rotateOnAxis($o,e)}rotateY(e){return this.rotateOnAxis(Jo,e)}rotateZ(e){return this.rotateOnAxis(Qo,e)}translateOnAxis(e,t){return Zo.copy(e).applyQuaternion(this.quaternion),this.position.add(Zo.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis($o,e)}translateY(e){return this.translateOnAxis(Jo,e)}translateZ(e){return this.translateOnAxis(Qo,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Mn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Pr.copy(e):Pr.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mn.lookAt(er,Pr,this.up):Mn.lookAt(Pr,er,this.up),this.quaternion.setFromRotationMatrix(Mn),r&&(Mn.extractRotation(r.matrixWorld),Ti.setFromRotationMatrix(Mn),this.quaternion.premultiply(Ti.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(Md)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Sd)),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Mn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Mn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Mn),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(er,e,vd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(er,xd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++){const s=t[i];(s.matrixWorldAutoUpdate===!0||e===!0)&&s.updateMatrixWorld(e)}}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++){const a=r[s];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxGeometryCount=this._maxGeometryCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let h=0,d=l.length;h<d;h++){const f=l[h];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,h=this.material.length;l<h;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),h=o(e.textures),d=o(e.images),f=o(e.shapes),c=o(e.skeletons),m=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),h.length>0&&(i.textures=h),d.length>0&&(i.images=d),f.length>0&&(i.shapes=f),c.length>0&&(i.skeletons=c),m.length>0&&(i.animations=m),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){const l=[];for(const h in a){const d=a[h];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}Lt.DEFAULT_UP=new O(0,1,0);Lt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Lt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const rn=new O,Sn=new O,Vs=new O,yn=new O,bi=new O,wi=new O,el=new O,Ws=new O,Xs=new O,Ys=new O;let Lr=!1;class an{constructor(e=new O,t=new O,i=new O){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),rn.subVectors(e,t),r.cross(rn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){rn.subVectors(r,t),Sn.subVectors(i,t),Vs.subVectors(e,t);const o=rn.dot(rn),a=rn.dot(Sn),l=rn.dot(Vs),h=Sn.dot(Sn),d=Sn.dot(Vs),f=o*h-a*a;if(f===0)return s.set(0,0,0),null;const c=1/f,m=(h*l-a*d)*c,g=(o*d-a*l)*c;return s.set(1-m-g,g,m)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,yn)===null?!1:yn.x>=0&&yn.y>=0&&yn.x+yn.y<=1}static getUV(e,t,i,r,s,o,a,l){return Lr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Lr=!0),this.getInterpolation(e,t,i,r,s,o,a,l)}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,yn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,yn.x),l.addScaledVector(o,yn.y),l.addScaledVector(a,yn.z),l)}static isFrontFacing(e,t,i,r){return rn.subVectors(i,t),Sn.subVectors(e,t),rn.cross(Sn).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return rn.subVectors(this.c,this.b),Sn.subVectors(this.a,this.b),rn.cross(Sn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return an.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return an.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,i,r,s){return Lr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Lr=!0),an.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}getInterpolation(e,t,i,r,s){return an.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return an.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return an.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let o,a;bi.subVectors(r,i),wi.subVectors(s,i),Ws.subVectors(e,i);const l=bi.dot(Ws),h=wi.dot(Ws);if(l<=0&&h<=0)return t.copy(i);Xs.subVectors(e,r);const d=bi.dot(Xs),f=wi.dot(Xs);if(d>=0&&f<=d)return t.copy(r);const c=l*f-d*h;if(c<=0&&l>=0&&d<=0)return o=l/(l-d),t.copy(i).addScaledVector(bi,o);Ys.subVectors(e,s);const m=bi.dot(Ys),g=wi.dot(Ys);if(g>=0&&m<=g)return t.copy(s);const _=m*h-l*g;if(_<=0&&h>=0&&g<=0)return a=h/(h-g),t.copy(i).addScaledVector(wi,a);const p=d*g-m*f;if(p<=0&&f-d>=0&&m-g>=0)return el.subVectors(s,r),a=(f-d)/(f-d+(m-g)),t.copy(r).addScaledVector(el,a);const u=1/(p+_+c);return o=_*u,a=c*u,t.copy(i).addScaledVector(bi,o).addScaledVector(wi,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const _c={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Un={h:0,s:0,l:0},Ir={h:0,s:0,l:0};function qs(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Te{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=je){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=nt.workingColorSpace){return this.r=e,this.g=t,this.b=i,nt.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=nt.workingColorSpace){if(e=ad(e,1),t=zt(t,0,1),i=zt(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=qs(o,s,e+1/3),this.g=qs(o,s,e),this.b=qs(o,s,e-1/3)}return nt.toWorkingColorSpace(this,r),this}setStyle(e,t=je){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=je){const i=_c[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=zi(e.r),this.g=zi(e.g),this.b=zi(e.b),this}copyLinearToSRGB(e){return this.r=Ns(e.r),this.g=Ns(e.g),this.b=Ns(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=je){return nt.fromWorkingColorSpace(Ct.copy(this),e),Math.round(zt(Ct.r*255,0,255))*65536+Math.round(zt(Ct.g*255,0,255))*256+Math.round(zt(Ct.b*255,0,255))}getHexString(e=je){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.fromWorkingColorSpace(Ct.copy(this),t);const i=Ct.r,r=Ct.g,s=Ct.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,h;const d=(a+o)/2;if(a===o)l=0,h=0;else{const f=o-a;switch(h=d<=.5?f/(o+a):f/(2-o-a),o){case i:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-i)/f+2;break;case s:l=(i-r)/f+4;break}l/=6}return e.h=l,e.s=h,e.l=d,e}getRGB(e,t=nt.workingColorSpace){return nt.fromWorkingColorSpace(Ct.copy(this),t),e.r=Ct.r,e.g=Ct.g,e.b=Ct.b,e}getStyle(e=je){nt.fromWorkingColorSpace(Ct.copy(this),e);const t=Ct.r,i=Ct.g,r=Ct.b;return e!==je?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Un),this.setHSL(Un.h+e,Un.s+t,Un.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Un),e.getHSL(Ir);const i=Ds(Un.h,Ir.h,t),r=Ds(Un.s,Ir.s,t),s=Ds(Un.l,Ir.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ct=new Te;Te.NAMES=_c;let yd=0;class Mr extends qi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yd++}),this.uuid=_r(),this.name="",this.type="Material",this.blending=Gi,this.side=Xn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ua,this.blendDst=pa,this.blendEquation=ri,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Te(0,0,0),this.blendAlpha=0,this.depthFunc=os,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vi,this.stencilZFail=vi,this.stencilZPass=vi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Gi&&(i.blending=this.blending),this.side!==Xn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ua&&(i.blendSrc=this.blendSrc),this.blendDst!==pa&&(i.blendDst=this.blendDst),this.blendEquation!==ri&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==os&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==zo&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==vi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==vi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==vi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Ze extends Mr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=za,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const _t=new O,Dr=new Qe;class gn{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Ho,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Bn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Dr.fromBufferAttribute(this,t),Dr.applyMatrix3(e),this.setXY(t,Dr.x,Dr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)_t.fromBufferAttribute(this,t),_t.applyMatrix3(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)_t.fromBufferAttribute(this,t),_t.applyMatrix4(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)_t.fromBufferAttribute(this,t),_t.applyNormalMatrix(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)_t.fromBufferAttribute(this,t),_t.transformDirection(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=$i(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Ot(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=$i(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=$i(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=$i(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=$i(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Ot(t,this.array),i=Ot(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Ot(t,this.array),i=Ot(i,this.array),r=Ot(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=Ot(t,this.array),i=Ot(i,this.array),r=Ot(r,this.array),s=Ot(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ho&&(e.usage=this.usage),e}}class vc extends gn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class xc extends gn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class di extends gn{constructor(e,t,i){super(new Float32Array(e),t,i)}}let Ed=0;const Zt=new vt,Ks=new Lt,Ai=new O,Xt=new xr,tr=new xr,Et=new O;class gi extends qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ed++}),this.uuid=_r(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(fc(e)?xc:vc)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Ye().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Zt.makeRotationFromQuaternion(e),this.applyMatrix4(Zt),this}rotateX(e){return Zt.makeRotationX(e),this.applyMatrix4(Zt),this}rotateY(e){return Zt.makeRotationY(e),this.applyMatrix4(Zt),this}rotateZ(e){return Zt.makeRotationZ(e),this.applyMatrix4(Zt),this}translate(e,t,i){return Zt.makeTranslation(e,t,i),this.applyMatrix4(Zt),this}scale(e,t,i){return Zt.makeScale(e,t,i),this.applyMatrix4(Zt),this}lookAt(e){return Ks.lookAt(e),Ks.updateMatrix(),this.applyMatrix4(Ks.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ai).negate(),this.translate(Ai.x,Ai.y,Ai.z),this}setFromPoints(e){const t=[];for(let i=0,r=e.length;i<r;i++){const s=e[i];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new di(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];Xt.setFromBufferAttribute(s),this.morphTargetsRelative?(Et.addVectors(this.boundingBox.min,Xt.min),this.boundingBox.expandByPoint(Et),Et.addVectors(this.boundingBox.max,Xt.max),this.boundingBox.expandByPoint(Et)):(this.boundingBox.expandByPoint(Xt.min),this.boundingBox.expandByPoint(Xt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Va);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new O,1/0);return}if(e){const i=this.boundingSphere.center;if(Xt.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];tr.setFromBufferAttribute(a),this.morphTargetsRelative?(Et.addVectors(Xt.min,tr.min),Xt.expandByPoint(Et),Et.addVectors(Xt.max,tr.max),Xt.expandByPoint(Et)):(Xt.expandByPoint(tr.min),Xt.expandByPoint(tr.max))}Xt.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Et.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Et));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let h=0,d=a.count;h<d;h++)Et.fromBufferAttribute(a,h),l&&(Ai.fromBufferAttribute(e,h),Et.add(Ai)),r=Math.max(r,i.distanceToSquared(Et))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.array,r=t.position.array,s=t.normal.array,o=t.uv.array,a=r.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new gn(new Float32Array(4*a),4));const l=this.getAttribute("tangent").array,h=[],d=[];for(let E=0;E<a;E++)h[E]=new O,d[E]=new O;const f=new O,c=new O,m=new O,g=new Qe,_=new Qe,p=new Qe,u=new O,T=new O;function y(E,z,V){f.fromArray(r,E*3),c.fromArray(r,z*3),m.fromArray(r,V*3),g.fromArray(o,E*2),_.fromArray(o,z*2),p.fromArray(o,V*2),c.sub(f),m.sub(f),_.sub(g),p.sub(g);const Q=1/(_.x*p.y-p.x*_.y);isFinite(Q)&&(u.copy(c).multiplyScalar(p.y).addScaledVector(m,-_.y).multiplyScalar(Q),T.copy(m).multiplyScalar(_.x).addScaledVector(c,-p.x).multiplyScalar(Q),h[E].add(u),h[z].add(u),h[V].add(u),d[E].add(T),d[z].add(T),d[V].add(T))}let w=this.groups;w.length===0&&(w=[{start:0,count:i.length}]);for(let E=0,z=w.length;E<z;++E){const V=w[E],Q=V.start,C=V.count;for(let N=Q,k=Q+C;N<k;N+=3)y(i[N+0],i[N+1],i[N+2])}const P=new O,R=new O,b=new O,G=new O;function x(E){b.fromArray(s,E*3),G.copy(b);const z=h[E];P.copy(z),P.sub(b.multiplyScalar(b.dot(z))).normalize(),R.crossVectors(G,z);const Q=R.dot(d[E])<0?-1:1;l[E*4]=P.x,l[E*4+1]=P.y,l[E*4+2]=P.z,l[E*4+3]=Q}for(let E=0,z=w.length;E<z;++E){const V=w[E],Q=V.start,C=V.count;for(let N=Q,k=Q+C;N<k;N+=3)x(i[N+0]),x(i[N+1]),x(i[N+2])}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new gn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let c=0,m=i.count;c<m;c++)i.setXYZ(c,0,0,0);const r=new O,s=new O,o=new O,a=new O,l=new O,h=new O,d=new O,f=new O;if(e)for(let c=0,m=e.count;c<m;c+=3){const g=e.getX(c+0),_=e.getX(c+1),p=e.getX(c+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,_),o.fromBufferAttribute(t,p),d.subVectors(o,s),f.subVectors(r,s),d.cross(f),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),h.fromBufferAttribute(i,p),a.add(d),l.add(d),h.add(d),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(p,h.x,h.y,h.z)}else for(let c=0,m=t.count;c<m;c+=3)r.fromBufferAttribute(t,c+0),s.fromBufferAttribute(t,c+1),o.fromBufferAttribute(t,c+2),d.subVectors(o,s),f.subVectors(r,s),d.cross(f),i.setXYZ(c+0,d.x,d.y,d.z),i.setXYZ(c+1,d.x,d.y,d.z),i.setXYZ(c+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Et.fromBufferAttribute(e,t),Et.normalize(),e.setXYZ(t,Et.x,Et.y,Et.z)}toNonIndexed(){function e(a,l){const h=a.array,d=a.itemSize,f=a.normalized,c=new h.constructor(l.length*d);let m=0,g=0;for(let _=0,p=l.length;_<p;_++){a.isInterleavedBufferAttribute?m=l[_]*a.data.stride+a.offset:m=l[_]*d;for(let u=0;u<d;u++)c[g++]=h[m++]}return new gn(c,d,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new gi,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],h=e(l,i);t.setAttribute(a,h)}const s=this.morphAttributes;for(const a in s){const l=[],h=s[a];for(let d=0,f=h.length;d<f;d++){const c=h[d],m=e(c,i);l.push(m)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const h=o[a];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const h in l)l[h]!==void 0&&(e[h]=l[h]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const h=i[l];e.data.attributes[l]=h.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const h=this.morphAttributes[l],d=[];for(let f=0,c=h.length;f<c;f++){const m=h[f];d.push(m.toJSON(e.data))}d.length>0&&(r[l]=d,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const r=e.attributes;for(const h in r){const d=r[h];this.setAttribute(h,d.clone(t))}const s=e.morphAttributes;for(const h in s){const d=[],f=s[h];for(let c=0,m=f.length;c<m;c++)d.push(f[c].clone(t));this.morphAttributes[h]=d}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let h=0,d=o.length;h<d;h++){const f=o[h];this.addGroup(f.start,f.count,f.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const tl=new vt,$n=new pd,Ur=new Va,nl=new O,Ri=new O,Ci=new O,Pi=new O,js=new O,Nr=new O,Fr=new Qe,Or=new Qe,Br=new Qe,il=new O,rl=new O,sl=new O,Gr=new O,zr=new O;class De extends Lt{constructor(e=new gi,t=new Ze){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){Nr.set(0,0,0);for(let l=0,h=s.length;l<h;l++){const d=a[l],f=s[l];d!==0&&(js.fromBufferAttribute(f,e),o?Nr.addScaledVector(js,d):Nr.addScaledVector(js.sub(t),d))}t.add(Nr)}return t}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ur.copy(i.boundingSphere),Ur.applyMatrix4(s),$n.copy(e.ray).recast(e.near),!(Ur.containsPoint($n.origin)===!1&&($n.intersectSphere(Ur,nl)===null||$n.origin.distanceToSquared(nl)>(e.far-e.near)**2))&&(tl.copy(s).invert(),$n.copy(e.ray).applyMatrix4(tl),!(i.boundingBox!==null&&$n.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,$n)))}_computeIntersections(e,t,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,h=s.attributes.uv,d=s.attributes.uv1,f=s.attributes.normal,c=s.groups,m=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=c.length;g<_;g++){const p=c[g],u=o[p.materialIndex],T=Math.max(p.start,m.start),y=Math.min(a.count,Math.min(p.start+p.count,m.start+m.count));for(let w=T,P=y;w<P;w+=3){const R=a.getX(w),b=a.getX(w+1),G=a.getX(w+2);r=Hr(this,u,e,i,h,d,f,R,b,G),r&&(r.faceIndex=Math.floor(w/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{const g=Math.max(0,m.start),_=Math.min(a.count,m.start+m.count);for(let p=g,u=_;p<u;p+=3){const T=a.getX(p),y=a.getX(p+1),w=a.getX(p+2);r=Hr(this,o,e,i,h,d,f,T,y,w),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=c.length;g<_;g++){const p=c[g],u=o[p.materialIndex],T=Math.max(p.start,m.start),y=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let w=T,P=y;w<P;w+=3){const R=w,b=w+1,G=w+2;r=Hr(this,u,e,i,h,d,f,R,b,G),r&&(r.faceIndex=Math.floor(w/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{const g=Math.max(0,m.start),_=Math.min(l.count,m.start+m.count);for(let p=g,u=_;p<u;p+=3){const T=p,y=p+1,w=p+2;r=Hr(this,o,e,i,h,d,f,T,y,w),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}}function Td(n,e,t,i,r,s,o,a){let l;if(e.side===kt?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===Xn,a),l===null)return null;zr.copy(a),zr.applyMatrix4(n.matrixWorld);const h=t.ray.origin.distanceTo(zr);return h<t.near||h>t.far?null:{distance:h,point:zr.clone(),object:n}}function Hr(n,e,t,i,r,s,o,a,l,h){n.getVertexPosition(a,Ri),n.getVertexPosition(l,Ci),n.getVertexPosition(h,Pi);const d=Td(n,e,t,i,Ri,Ci,Pi,Gr);if(d){r&&(Fr.fromBufferAttribute(r,a),Or.fromBufferAttribute(r,l),Br.fromBufferAttribute(r,h),d.uv=an.getInterpolation(Gr,Ri,Ci,Pi,Fr,Or,Br,new Qe)),s&&(Fr.fromBufferAttribute(s,a),Or.fromBufferAttribute(s,l),Br.fromBufferAttribute(s,h),d.uv1=an.getInterpolation(Gr,Ri,Ci,Pi,Fr,Or,Br,new Qe),d.uv2=d.uv1),o&&(il.fromBufferAttribute(o,a),rl.fromBufferAttribute(o,l),sl.fromBufferAttribute(o,h),d.normal=an.getInterpolation(Gr,Ri,Ci,Pi,il,rl,sl,new O),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));const f={a,b:l,c:h,normal:new O,materialIndex:0};an.getNormal(Ri,Ci,Pi,f.normal),d.face=f}return d}class Ki extends gi{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],h=[],d=[],f=[];let c=0,m=0;g("z","y","x",-1,-1,i,t,e,o,s,0),g("z","y","x",1,-1,i,t,-e,o,s,1),g("x","z","y",1,1,e,i,t,r,o,2),g("x","z","y",1,-1,e,i,-t,r,o,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new di(h,3)),this.setAttribute("normal",new di(d,3)),this.setAttribute("uv",new di(f,2));function g(_,p,u,T,y,w,P,R,b,G,x){const E=w/b,z=P/G,V=w/2,Q=P/2,C=R/2,N=b+1,k=G+1;let W=0,X=0;const Y=new O;for(let q=0;q<k;q++){const ee=q*z-Q;for(let te=0;te<N;te++){const H=te*E-V;Y[_]=H*T,Y[p]=ee*y,Y[u]=C,h.push(Y.x,Y.y,Y.z),Y[_]=0,Y[p]=0,Y[u]=R>0?1:-1,d.push(Y.x,Y.y,Y.z),f.push(te/b),f.push(1-q/G),W+=1}}for(let q=0;q<G;q++)for(let ee=0;ee<b;ee++){const te=c+ee+N*q,H=c+ee+N*(q+1),K=c+(ee+1)+N*(q+1),le=c+(ee+1)+N*q;l.push(te,H,le),l.push(H,K,le),X+=6}a.addGroup(m,X,x),m+=X,c+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ki(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Yi(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Nt(n){const e={};for(let t=0;t<n.length;t++){const i=Yi(n[t]);for(const r in i)e[r]=i[r]}return e}function bd(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Mc(n){return n.getRenderTarget()===null?n.outputColorSpace:nt.workingColorSpace}const wd={clone:Yi,merge:Nt};var Ad=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Rd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class pi extends Mr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ad,this.fragmentShader=Rd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Yi(e.uniforms),this.uniformsGroups=bd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class Sc extends Lt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new vt,this.projectionMatrix=new vt,this.projectionMatrixInverse=new vt,this.coordinateSystem=An}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}class on extends Sc{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=xa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Is*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return xa*2*Math.atan(Math.tan(Is*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Is*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,h=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/h,r*=o.width/l,i*=o.height/h}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Li=-90,Ii=1;class Cd extends Lt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new on(Li,Ii,e,t);r.layers=this.layers,this.add(r);const s=new on(Li,Ii,e,t);s.layers=this.layers,this.add(s);const o=new on(Li,Ii,e,t);o.layers=this.layers,this.add(o);const a=new on(Li,Ii,e,t);a.layers=this.layers,this.add(a);const l=new on(Li,Ii,e,t);l.layers=this.layers,this.add(l);const h=new on(Li,Ii,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(const h of t)this.remove(h);if(e===An)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ds)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,h,d]=this.children,f=e.getRenderTarget(),c=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,h),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,r),e.render(t,d),e.setRenderTarget(f,c,m),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class yc extends Ft{constructor(e,t,i,r,s,o,a,l,h,d){e=e!==void 0?e:[],t=t!==void 0?t:ki,super(e,t,i,r,s,o,a,l,h,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Pd extends ui{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];t.encoding!==void 0&&(sr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===hi?je:en),this.texture=new yc(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Ke}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ki(5,5,5),s=new pi({name:"CubemapFromEquirect",uniforms:Yi(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:kt,blending:kn});s.uniforms.tEquirect.value=t;const o=new De(r,s),a=t.minFilter;return t.minFilter===Wi&&(t.minFilter=Ke),new Cd(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,r){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}}const Zs=new O,Ld=new O,Id=new Ye;class ti{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=Zs.subVectors(i,t).cross(Ld.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(Zs),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Id.getNormalMatrix(e),r=this.coplanarPoint(Zs).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Jn=new Va,kr=new O;class Wa{constructor(e=new ti,t=new ti,i=new ti,r=new ti,s=new ti,o=new ti){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=An){const i=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],l=r[3],h=r[4],d=r[5],f=r[6],c=r[7],m=r[8],g=r[9],_=r[10],p=r[11],u=r[12],T=r[13],y=r[14],w=r[15];if(i[0].setComponents(l-s,c-h,p-m,w-u).normalize(),i[1].setComponents(l+s,c+h,p+m,w+u).normalize(),i[2].setComponents(l+o,c+d,p+g,w+T).normalize(),i[3].setComponents(l-o,c-d,p-g,w-T).normalize(),i[4].setComponents(l-a,c-f,p-_,w-y).normalize(),t===An)i[5].setComponents(l+a,c+f,p+_,w+y).normalize();else if(t===ds)i[5].setComponents(a,f,_,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Jn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Jn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Jn)}intersectsSprite(e){return Jn.center.set(0,0,0),Jn.radius=.7071067811865476,Jn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Jn)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(kr.x=r.normal.x>0?e.max.x:e.min.x,kr.y=r.normal.y>0?e.max.y:e.min.y,kr.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(kr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Ec(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Dd(n,e){const t=e.isWebGL2,i=new WeakMap;function r(h,d){const f=h.array,c=h.usage,m=f.byteLength,g=n.createBuffer();n.bindBuffer(d,g),n.bufferData(d,f,c),h.onUploadCallback();let _;if(f instanceof Float32Array)_=n.FLOAT;else if(f instanceof Uint16Array)if(h.isFloat16BufferAttribute)if(t)_=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else _=n.UNSIGNED_SHORT;else if(f instanceof Int16Array)_=n.SHORT;else if(f instanceof Uint32Array)_=n.UNSIGNED_INT;else if(f instanceof Int32Array)_=n.INT;else if(f instanceof Int8Array)_=n.BYTE;else if(f instanceof Uint8Array)_=n.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)_=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:g,type:_,bytesPerElement:f.BYTES_PER_ELEMENT,version:h.version,size:m}}function s(h,d,f){const c=d.array,m=d._updateRange,g=d.updateRanges;if(n.bindBuffer(f,h),m.count===-1&&g.length===0&&n.bufferSubData(f,0,c),g.length!==0){for(let _=0,p=g.length;_<p;_++){const u=g[_];t?n.bufferSubData(f,u.start*c.BYTES_PER_ELEMENT,c,u.start,u.count):n.bufferSubData(f,u.start*c.BYTES_PER_ELEMENT,c.subarray(u.start,u.start+u.count))}d.clearUpdateRanges()}m.count!==-1&&(t?n.bufferSubData(f,m.offset*c.BYTES_PER_ELEMENT,c,m.offset,m.count):n.bufferSubData(f,m.offset*c.BYTES_PER_ELEMENT,c.subarray(m.offset,m.offset+m.count)),m.count=-1),d.onUploadCallback()}function o(h){return h.isInterleavedBufferAttribute&&(h=h.data),i.get(h)}function a(h){h.isInterleavedBufferAttribute&&(h=h.data);const d=i.get(h);d&&(n.deleteBuffer(d.buffer),i.delete(h))}function l(h,d){if(h.isGLBufferAttribute){const c=i.get(h);(!c||c.version<h.version)&&i.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}h.isInterleavedBufferAttribute&&(h=h.data);const f=i.get(h);if(f===void 0)i.set(h,r(h,d));else if(f.version<h.version){if(f.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(f.buffer,h,d),f.version=h.version}}return{get:o,remove:a,update:l}}class Fe extends gi{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),h=a+1,d=l+1,f=e/a,c=t/l,m=[],g=[],_=[],p=[];for(let u=0;u<d;u++){const T=u*c-o;for(let y=0;y<h;y++){const w=y*f-s;g.push(w,-T,0),_.push(0,0,1),p.push(y/a),p.push(1-u/l)}}for(let u=0;u<l;u++)for(let T=0;T<a;T++){const y=T+h*u,w=T+h*(u+1),P=T+1+h*(u+1),R=T+1+h*u;m.push(y,w,R),m.push(w,P,R)}this.setIndex(m),this.setAttribute("position",new di(g,3)),this.setAttribute("normal",new di(_,3)),this.setAttribute("uv",new di(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fe(e.width,e.height,e.widthSegments,e.heightSegments)}}var Ud=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Nd=`#ifdef USE_ALPHAHASH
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
#endif`,Fd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Od=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bd=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Gd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zd=`#ifdef USE_AOMAP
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
#endif`,Hd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,kd=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,Vd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Wd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Xd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Yd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,qd=`#ifdef USE_IRIDESCENCE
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
#endif`,Kd=`#ifdef USE_BUMPMAP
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
#endif`,jd=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,Zd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$d=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Jd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ef=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,tf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,nf=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,rf=`#define PI 3.141592653589793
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,sf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,af=`vec3 transformedNormal = objectNormal;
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
#endif`,of=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,lf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,cf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,hf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,df="gl_FragColor = linearToOutputTexel( gl_FragColor );",ff=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,uf=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,pf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,mf=`#ifdef USE_ENVMAP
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
#endif`,gf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_f=`#ifdef USE_ENVMAP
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
#endif`,vf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Mf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Sf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,yf=`#ifdef USE_GRADIENTMAP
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
}`,Ef=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Tf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,bf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Af=`uniform bool receiveShadow;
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
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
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
#endif`,Rf=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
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
#endif`,Cf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Pf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Lf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,If=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Df=`PhysicalMaterial material;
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
#endif`,Uf=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
}`,Nf=`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,Ff=`#if defined( RE_IndirectDiffuse )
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
#endif`,Of=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bf=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Gf=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zf=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Hf=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,kf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Vf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Wf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Xf=`#if defined( USE_POINTS_UV )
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
#endif`,Yf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Kf=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,jf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,Zf=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,$f=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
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
vec3 nonPerturbedNormal = normal;`,Qf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,eu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nu=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,iu=`#ifdef USE_NORMALMAP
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
#endif`,ru=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,su=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,au=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ou=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,lu=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,cu=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
}`,hu=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,du=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,fu=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,uu=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,pu=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,mu=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,gu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,_u=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,vu=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,xu=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Mu=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Su=`#ifdef USE_SKINNING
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
#endif`,yu=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Eu=`#ifdef USE_SKINNING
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
#endif`,Tu=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,bu=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,wu=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Au=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ru=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Cu=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Pu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Iu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Du=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Uu=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Nu=`uniform sampler2D t2D;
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
}`,Fu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ou=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gu=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zu=`#include <common>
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
}`,Hu=`#if DEPTH_PACKING == 3200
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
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
	#endif
}`,ku=`#define DISTANCE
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
}`,Vu=`#define DISTANCE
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Wu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Xu=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yu=`uniform float scale;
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
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,qu=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ku=`#include <common>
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
}`,ju=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Zu=`#define LAMBERT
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
}`,$u=`#define LAMBERT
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Ju=`#define MATCAP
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
}`,Qu=`#define MATCAP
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,ep=`#define NORMAL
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
}`,tp=`#define NORMAL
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
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,np=`#define PHONG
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
}`,ip=`#define PHONG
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,rp=`#define STANDARD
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
}`,sp=`#define STANDARD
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,ap=`#define TOON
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
}`,op=`#define TOON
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,lp=`uniform float size;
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
}`,cp=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,hp=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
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
}`,dp=`uniform vec3 color;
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
}`,fp=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,up=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Ge={alphahash_fragment:Ud,alphahash_pars_fragment:Nd,alphamap_fragment:Fd,alphamap_pars_fragment:Od,alphatest_fragment:Bd,alphatest_pars_fragment:Gd,aomap_fragment:zd,aomap_pars_fragment:Hd,batching_pars_vertex:kd,batching_vertex:Vd,begin_vertex:Wd,beginnormal_vertex:Xd,bsdfs:Yd,iridescence_fragment:qd,bumpmap_pars_fragment:Kd,clipping_planes_fragment:jd,clipping_planes_pars_fragment:Zd,clipping_planes_pars_vertex:$d,clipping_planes_vertex:Jd,color_fragment:Qd,color_pars_fragment:ef,color_pars_vertex:tf,color_vertex:nf,common:rf,cube_uv_reflection_fragment:sf,defaultnormal_vertex:af,displacementmap_pars_vertex:of,displacementmap_vertex:lf,emissivemap_fragment:cf,emissivemap_pars_fragment:hf,colorspace_fragment:df,colorspace_pars_fragment:ff,envmap_fragment:uf,envmap_common_pars_fragment:pf,envmap_pars_fragment:mf,envmap_pars_vertex:gf,envmap_physical_pars_fragment:Rf,envmap_vertex:_f,fog_vertex:vf,fog_pars_vertex:xf,fog_fragment:Mf,fog_pars_fragment:Sf,gradientmap_pars_fragment:yf,lightmap_fragment:Ef,lightmap_pars_fragment:Tf,lights_lambert_fragment:bf,lights_lambert_pars_fragment:wf,lights_pars_begin:Af,lights_toon_fragment:Cf,lights_toon_pars_fragment:Pf,lights_phong_fragment:Lf,lights_phong_pars_fragment:If,lights_physical_fragment:Df,lights_physical_pars_fragment:Uf,lights_fragment_begin:Nf,lights_fragment_maps:Ff,lights_fragment_end:Of,logdepthbuf_fragment:Bf,logdepthbuf_pars_fragment:Gf,logdepthbuf_pars_vertex:zf,logdepthbuf_vertex:Hf,map_fragment:kf,map_pars_fragment:Vf,map_particle_fragment:Wf,map_particle_pars_fragment:Xf,metalnessmap_fragment:Yf,metalnessmap_pars_fragment:qf,morphcolor_vertex:Kf,morphnormal_vertex:jf,morphtarget_pars_vertex:Zf,morphtarget_vertex:$f,normal_fragment_begin:Jf,normal_fragment_maps:Qf,normal_pars_fragment:eu,normal_pars_vertex:tu,normal_vertex:nu,normalmap_pars_fragment:iu,clearcoat_normal_fragment_begin:ru,clearcoat_normal_fragment_maps:su,clearcoat_pars_fragment:au,iridescence_pars_fragment:ou,opaque_fragment:lu,packing:cu,premultiplied_alpha_fragment:hu,project_vertex:du,dithering_fragment:fu,dithering_pars_fragment:uu,roughnessmap_fragment:pu,roughnessmap_pars_fragment:mu,shadowmap_pars_fragment:gu,shadowmap_pars_vertex:_u,shadowmap_vertex:vu,shadowmask_pars_fragment:xu,skinbase_vertex:Mu,skinning_pars_vertex:Su,skinning_vertex:yu,skinnormal_vertex:Eu,specularmap_fragment:Tu,specularmap_pars_fragment:bu,tonemapping_fragment:wu,tonemapping_pars_fragment:Au,transmission_fragment:Ru,transmission_pars_fragment:Cu,uv_pars_fragment:Pu,uv_pars_vertex:Lu,uv_vertex:Iu,worldpos_vertex:Du,background_vert:Uu,background_frag:Nu,backgroundCube_vert:Fu,backgroundCube_frag:Ou,cube_vert:Bu,cube_frag:Gu,depth_vert:zu,depth_frag:Hu,distanceRGBA_vert:ku,distanceRGBA_frag:Vu,equirect_vert:Wu,equirect_frag:Xu,linedashed_vert:Yu,linedashed_frag:qu,meshbasic_vert:Ku,meshbasic_frag:ju,meshlambert_vert:Zu,meshlambert_frag:$u,meshmatcap_vert:Ju,meshmatcap_frag:Qu,meshnormal_vert:ep,meshnormal_frag:tp,meshphong_vert:np,meshphong_frag:ip,meshphysical_vert:rp,meshphysical_frag:sp,meshtoon_vert:ap,meshtoon_frag:op,points_vert:lp,points_frag:cp,shadow_vert:hp,shadow_frag:dp,sprite_vert:fp,sprite_frag:up},ie={common:{diffuse:{value:new Te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new Qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new Te(16777215)},opacity:{value:1},center:{value:new Qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},pn={basic:{uniforms:Nt([ie.common,ie.specularmap,ie.envmap,ie.aomap,ie.lightmap,ie.fog]),vertexShader:Ge.meshbasic_vert,fragmentShader:Ge.meshbasic_frag},lambert:{uniforms:Nt([ie.common,ie.specularmap,ie.envmap,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.fog,ie.lights,{emissive:{value:new Te(0)}}]),vertexShader:Ge.meshlambert_vert,fragmentShader:Ge.meshlambert_frag},phong:{uniforms:Nt([ie.common,ie.specularmap,ie.envmap,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.fog,ie.lights,{emissive:{value:new Te(0)},specular:{value:new Te(1118481)},shininess:{value:30}}]),vertexShader:Ge.meshphong_vert,fragmentShader:Ge.meshphong_frag},standard:{uniforms:Nt([ie.common,ie.envmap,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.roughnessmap,ie.metalnessmap,ie.fog,ie.lights,{emissive:{value:new Te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag},toon:{uniforms:Nt([ie.common,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.gradientmap,ie.fog,ie.lights,{emissive:{value:new Te(0)}}]),vertexShader:Ge.meshtoon_vert,fragmentShader:Ge.meshtoon_frag},matcap:{uniforms:Nt([ie.common,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.fog,{matcap:{value:null}}]),vertexShader:Ge.meshmatcap_vert,fragmentShader:Ge.meshmatcap_frag},points:{uniforms:Nt([ie.points,ie.fog]),vertexShader:Ge.points_vert,fragmentShader:Ge.points_frag},dashed:{uniforms:Nt([ie.common,ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ge.linedashed_vert,fragmentShader:Ge.linedashed_frag},depth:{uniforms:Nt([ie.common,ie.displacementmap]),vertexShader:Ge.depth_vert,fragmentShader:Ge.depth_frag},normal:{uniforms:Nt([ie.common,ie.bumpmap,ie.normalmap,ie.displacementmap,{opacity:{value:1}}]),vertexShader:Ge.meshnormal_vert,fragmentShader:Ge.meshnormal_frag},sprite:{uniforms:Nt([ie.sprite,ie.fog]),vertexShader:Ge.sprite_vert,fragmentShader:Ge.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ge.background_vert,fragmentShader:Ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Ge.backgroundCube_vert,fragmentShader:Ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ge.cube_vert,fragmentShader:Ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ge.equirect_vert,fragmentShader:Ge.equirect_frag},distanceRGBA:{uniforms:Nt([ie.common,ie.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ge.distanceRGBA_vert,fragmentShader:Ge.distanceRGBA_frag},shadow:{uniforms:Nt([ie.lights,ie.fog,{color:{value:new Te(0)},opacity:{value:1}}]),vertexShader:Ge.shadow_vert,fragmentShader:Ge.shadow_frag}};pn.physical={uniforms:Nt([pn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new Qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new Te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new Qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new Te(0)},specularColor:{value:new Te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new Qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag};const Vr={r:0,b:0,g:0};function pp(n,e,t,i,r,s,o){const a=new Te(0);let l=s===!0?0:1,h,d,f=null,c=0,m=null;function g(p,u){let T=!1,y=u.isScene===!0?u.background:null;y&&y.isTexture&&(y=(u.backgroundBlurriness>0?t:e).get(y)),y===null?_(a,l):y&&y.isColor&&(_(y,1),T=!0);const w=n.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||T)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),y&&(y.isCubeTexture||y.mapping===_s)?(d===void 0&&(d=new De(new Ki(1,1,1),new pi({name:"BackgroundCubeMaterial",uniforms:Yi(pn.backgroundCube.uniforms),vertexShader:pn.backgroundCube.vertexShader,fragmentShader:pn.backgroundCube.fragmentShader,side:kt,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(P,R,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(d)),d.material.uniforms.envMap.value=y,d.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=u.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=u.backgroundIntensity,d.material.toneMapped=nt.getTransfer(y.colorSpace)!==ot,(f!==y||c!==y.version||m!==n.toneMapping)&&(d.material.needsUpdate=!0,f=y,c=y.version,m=n.toneMapping),d.layers.enableAll(),p.unshift(d,d.geometry,d.material,0,0,null)):y&&y.isTexture&&(h===void 0&&(h=new De(new Fe(2,2),new pi({name:"BackgroundMaterial",uniforms:Yi(pn.background.uniforms),vertexShader:pn.background.vertexShader,fragmentShader:pn.background.fragmentShader,side:Xn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(h)),h.material.uniforms.t2D.value=y,h.material.uniforms.backgroundIntensity.value=u.backgroundIntensity,h.material.toneMapped=nt.getTransfer(y.colorSpace)!==ot,y.matrixAutoUpdate===!0&&y.updateMatrix(),h.material.uniforms.uvTransform.value.copy(y.matrix),(f!==y||c!==y.version||m!==n.toneMapping)&&(h.material.needsUpdate=!0,f=y,c=y.version,m=n.toneMapping),h.layers.enableAll(),p.unshift(h,h.geometry,h.material,0,0,null))}function _(p,u){p.getRGB(Vr,Mc(n)),i.buffers.color.setClear(Vr.r,Vr.g,Vr.b,u,o)}return{getClearColor:function(){return a},setClearColor:function(p,u=1){a.set(p),l=u,_(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(p){l=p,_(a,l)},render:g}}function mp(n,e,t,i){const r=n.getParameter(n.MAX_VERTEX_ATTRIBS),s=i.isWebGL2?null:e.get("OES_vertex_array_object"),o=i.isWebGL2||s!==null,a={},l=p(null);let h=l,d=!1;function f(C,N,k,W,X){let Y=!1;if(o){const q=_(W,k,N);h!==q&&(h=q,m(h.object)),Y=u(C,W,k,X),Y&&T(C,W,k,X)}else{const q=N.wireframe===!0;(h.geometry!==W.id||h.program!==k.id||h.wireframe!==q)&&(h.geometry=W.id,h.program=k.id,h.wireframe=q,Y=!0)}X!==null&&t.update(X,n.ELEMENT_ARRAY_BUFFER),(Y||d)&&(d=!1,G(C,N,k,W),X!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function c(){return i.isWebGL2?n.createVertexArray():s.createVertexArrayOES()}function m(C){return i.isWebGL2?n.bindVertexArray(C):s.bindVertexArrayOES(C)}function g(C){return i.isWebGL2?n.deleteVertexArray(C):s.deleteVertexArrayOES(C)}function _(C,N,k){const W=k.wireframe===!0;let X=a[C.id];X===void 0&&(X={},a[C.id]=X);let Y=X[N.id];Y===void 0&&(Y={},X[N.id]=Y);let q=Y[W];return q===void 0&&(q=p(c()),Y[W]=q),q}function p(C){const N=[],k=[],W=[];for(let X=0;X<r;X++)N[X]=0,k[X]=0,W[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:k,attributeDivisors:W,object:C,attributes:{},index:null}}function u(C,N,k,W){const X=h.attributes,Y=N.attributes;let q=0;const ee=k.getAttributes();for(const te in ee)if(ee[te].location>=0){const K=X[te];let le=Y[te];if(le===void 0&&(te==="instanceMatrix"&&C.instanceMatrix&&(le=C.instanceMatrix),te==="instanceColor"&&C.instanceColor&&(le=C.instanceColor)),K===void 0||K.attribute!==le||le&&K.data!==le.data)return!0;q++}return h.attributesNum!==q||h.index!==W}function T(C,N,k,W){const X={},Y=N.attributes;let q=0;const ee=k.getAttributes();for(const te in ee)if(ee[te].location>=0){let K=Y[te];K===void 0&&(te==="instanceMatrix"&&C.instanceMatrix&&(K=C.instanceMatrix),te==="instanceColor"&&C.instanceColor&&(K=C.instanceColor));const le={};le.attribute=K,K&&K.data&&(le.data=K.data),X[te]=le,q++}h.attributes=X,h.attributesNum=q,h.index=W}function y(){const C=h.newAttributes;for(let N=0,k=C.length;N<k;N++)C[N]=0}function w(C){P(C,0)}function P(C,N){const k=h.newAttributes,W=h.enabledAttributes,X=h.attributeDivisors;k[C]=1,W[C]===0&&(n.enableVertexAttribArray(C),W[C]=1),X[C]!==N&&((i.isWebGL2?n:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](C,N),X[C]=N)}function R(){const C=h.newAttributes,N=h.enabledAttributes;for(let k=0,W=N.length;k<W;k++)N[k]!==C[k]&&(n.disableVertexAttribArray(k),N[k]=0)}function b(C,N,k,W,X,Y,q){q===!0?n.vertexAttribIPointer(C,N,k,X,Y):n.vertexAttribPointer(C,N,k,W,X,Y)}function G(C,N,k,W){if(i.isWebGL2===!1&&(C.isInstancedMesh||W.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;y();const X=W.attributes,Y=k.getAttributes(),q=N.defaultAttributeValues;for(const ee in Y){const te=Y[ee];if(te.location>=0){let H=X[ee];if(H===void 0&&(ee==="instanceMatrix"&&C.instanceMatrix&&(H=C.instanceMatrix),ee==="instanceColor"&&C.instanceColor&&(H=C.instanceColor)),H!==void 0){const K=H.normalized,le=H.itemSize,ve=t.get(H);if(ve===void 0)continue;const _e=ve.buffer,Ue=ve.type,Oe=ve.bytesPerElement,we=i.isWebGL2===!0&&(Ue===n.INT||Ue===n.UNSIGNED_INT||H.gpuType===nc);if(H.isInterleavedBufferAttribute){const Je=H.data,I=Je.stride,It=H.offset;if(Je.isInstancedInterleavedBuffer){for(let Se=0;Se<te.locationSize;Se++)P(te.location+Se,Je.meshPerAttribute);C.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=Je.meshPerAttribute*Je.count)}else for(let Se=0;Se<te.locationSize;Se++)w(te.location+Se);n.bindBuffer(n.ARRAY_BUFFER,_e);for(let Se=0;Se<te.locationSize;Se++)b(te.location+Se,le/te.locationSize,Ue,K,I*Oe,(It+le/te.locationSize*Se)*Oe,we)}else{if(H.isInstancedBufferAttribute){for(let Je=0;Je<te.locationSize;Je++)P(te.location+Je,H.meshPerAttribute);C.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let Je=0;Je<te.locationSize;Je++)w(te.location+Je);n.bindBuffer(n.ARRAY_BUFFER,_e);for(let Je=0;Je<te.locationSize;Je++)b(te.location+Je,le/te.locationSize,Ue,K,le*Oe,le/te.locationSize*Je*Oe,we)}}else if(q!==void 0){const K=q[ee];if(K!==void 0)switch(K.length){case 2:n.vertexAttrib2fv(te.location,K);break;case 3:n.vertexAttrib3fv(te.location,K);break;case 4:n.vertexAttrib4fv(te.location,K);break;default:n.vertexAttrib1fv(te.location,K)}}}}R()}function x(){V();for(const C in a){const N=a[C];for(const k in N){const W=N[k];for(const X in W)g(W[X].object),delete W[X];delete N[k]}delete a[C]}}function E(C){if(a[C.id]===void 0)return;const N=a[C.id];for(const k in N){const W=N[k];for(const X in W)g(W[X].object),delete W[X];delete N[k]}delete a[C.id]}function z(C){for(const N in a){const k=a[N];if(k[C.id]===void 0)continue;const W=k[C.id];for(const X in W)g(W[X].object),delete W[X];delete k[C.id]}}function V(){Q(),d=!0,h!==l&&(h=l,m(h.object))}function Q(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:f,reset:V,resetDefaultState:Q,dispose:x,releaseStatesOfGeometry:E,releaseStatesOfProgram:z,initAttributes:y,enableAttribute:w,disableUnusedAttributes:R}}function gp(n,e,t,i){const r=i.isWebGL2;let s;function o(d){s=d}function a(d,f){n.drawArrays(s,d,f),t.update(f,s,1)}function l(d,f,c){if(c===0)return;let m,g;if(r)m=n,g="drawArraysInstanced";else if(m=e.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",m===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[g](s,d,f,c),t.update(f,s,c)}function h(d,f,c){if(c===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<c;g++)this.render(d[g],f[g]);else{m.multiDrawArraysWEBGL(s,d,0,f,0,c);let g=0;for(let _=0;_<c;_++)g+=f[_];t.update(g,s,1)}}this.setMode=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=h}function _p(n,e,t){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const b=e.get("EXT_texture_filter_anisotropic");i=n.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function s(b){if(b==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}const o=typeof WebGL2RenderingContext<"u"&&n.constructor.name==="WebGL2RenderingContext";let a=t.precision!==void 0?t.precision:"highp";const l=s(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);const h=o||e.has("WEBGL_draw_buffers"),d=t.logarithmicDepthBuffer===!0,f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),c=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),_=n.getParameter(n.MAX_VERTEX_ATTRIBS),p=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),u=n.getParameter(n.MAX_VARYING_VECTORS),T=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),y=c>0,w=o||e.has("OES_texture_float"),P=y&&w,R=o?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:h,getMaxAnisotropy:r,getMaxPrecision:s,precision:a,logarithmicDepthBuffer:d,maxTextures:f,maxVertexTextures:c,maxTextureSize:m,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:p,maxVaryings:u,maxFragmentUniforms:T,vertexTextures:y,floatFragmentTextures:w,floatVertexTextures:P,maxSamples:R}}function vp(n){const e=this;let t=null,i=0,r=!1,s=!1;const o=new ti,a=new Ye,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,c){const m=f.length!==0||c||i!==0||r;return r=c,i=f.length,m},this.beginShadows=function(){s=!0,d(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,c){t=d(f,c,0)},this.setState=function(f,c,m){const g=f.clippingPlanes,_=f.clipIntersection,p=f.clipShadows,u=n.get(f);if(!r||g===null||g.length===0||s&&!p)s?d(null):h();else{const T=s?0:i,y=T*4;let w=u.clippingState||null;l.value=w,w=d(g,c,y,m);for(let P=0;P!==y;++P)w[P]=t[P];u.clippingState=w,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=T}};function h(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(f,c,m,g){const _=f!==null?f.length:0;let p=null;if(_!==0){if(p=l.value,g!==!0||p===null){const u=m+_*4,T=c.matrixWorldInverse;a.getNormalMatrix(T),(p===null||p.length<u)&&(p=new Float32Array(u));for(let y=0,w=m;y!==_;++y,w+=4)o.copy(f[y]).applyMatrix4(T,a),o.normal.toArray(p,w),p[w+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,p}}function xp(n){let e=new WeakMap;function t(o,a){return a===ma?o.mapping=ki:a===ga&&(o.mapping=Vi),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===ma||a===ga)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const h=new Pd(l.height/2);return h.fromEquirectangularTexture(n,o),e.set(o,h),o.addEventListener("dispose",r),t(h.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}class Xa extends Sc{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=h*this.view.offsetX,o=s+h*this.view.width,a-=d*this.view.offsetY,l=a-d*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Fi=4,al=[.125,.215,.35,.446,.526,.582],si=20,$s=new Xa,ol=new Te;let Js=null,Qs=0,ea=0;const ni=(1+Math.sqrt(5))/2,Di=1/ni,ll=[new O(1,1,1),new O(-1,1,1),new O(1,1,-1),new O(-1,1,-1),new O(0,ni,Di),new O(0,ni,-Di),new O(Di,0,ni),new O(-Di,0,ni),new O(ni,Di,0),new O(-ni,Di,0)];class cl{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){Js=this._renderer.getRenderTarget(),Qs=this._renderer.getActiveCubeFace(),ea=this._renderer.getActiveMipmapLevel(),this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=fl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=dl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Js,Qs,ea),e.scissorTest=!1,Wr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ki||e.mapping===Vi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Js=this._renderer.getRenderTarget(),Qs=this._renderer.getActiveCubeFace(),ea=this._renderer.getActiveMipmapLevel();const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Ke,minFilter:Ke,generateMipmaps:!1,type:fr,format:cn,colorSpace:Cn,depthBuffer:!1},r=hl(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=hl(e,t,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Mp(s)),this._blurMaterial=Sp(s,e,t)}return r}_compileMaterial(e){const t=new De(this._lodPlanes[0],e);this._renderer.compile(t,$s)}_sceneToCubeUV(e,t,i,r){const a=new on(90,1,t,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,c=d.toneMapping;d.getClearColor(ol),d.toneMapping=Rn,d.autoClear=!1;const m=new Ze({name:"PMREM.Background",side:kt,depthWrite:!1,depthTest:!1}),g=new De(new Ki,m);let _=!1;const p=e.background;p?p.isColor&&(m.color.copy(p),e.background=null,_=!0):(m.color.copy(ol),_=!0);for(let u=0;u<6;u++){const T=u%3;T===0?(a.up.set(0,l[u],0),a.lookAt(h[u],0,0)):T===1?(a.up.set(0,0,l[u]),a.lookAt(0,h[u],0)):(a.up.set(0,l[u],0),a.lookAt(0,0,h[u]));const y=this._cubeSize;Wr(r,T*y,u>2?y:0,y,y),d.setRenderTarget(r),_&&d.render(g,a),d.render(e,a)}g.geometry.dispose(),g.material.dispose(),d.toneMapping=c,d.autoClear=f,e.background=p}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===ki||e.mapping===Vi;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=fl()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=dl());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new De(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;const l=this._cubeSize;Wr(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,$s)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;for(let r=1;r<this._lodPlanes.length;r++){const s=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=ll[(r-1)%ll.length];this._blur(e,r-1,r,s,o)}t.autoClear=i}_blur(e,t,i,r,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){const l=this._renderer,h=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,f=new De(this._lodPlanes[r],h),c=h.uniforms,m=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*m):2*Math.PI/(2*si-1),_=s/g,p=isFinite(s)?1+Math.floor(d*_):si;p>si&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${si}`);const u=[];let T=0;for(let b=0;b<si;++b){const G=b/_,x=Math.exp(-G*G/2);u.push(x),b===0?T+=x:b<p&&(T+=2*x)}for(let b=0;b<u.length;b++)u[b]=u[b]/T;c.envMap.value=e.texture,c.samples.value=p,c.weights.value=u,c.latitudinal.value=o==="latitudinal",a&&(c.poleAxis.value=a);const{_lodMax:y}=this;c.dTheta.value=g,c.mipInt.value=y-i;const w=this._sizeLods[r],P=3*w*(r>y-Fi?r-y+Fi:0),R=4*(this._cubeSize-w);Wr(t,P,R,3*w,2*w),l.setRenderTarget(t),l.render(f,$s)}}function Mp(n){const e=[],t=[],i=[];let r=n;const s=n-Fi+1+al.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);t.push(a);let l=1/a;o>n-Fi?l=al[o-n+Fi-1]:o===0&&(l=0),i.push(l);const h=1/(a-2),d=-h,f=1+h,c=[d,d,f,d,f,f,d,d,f,f,d,f],m=6,g=6,_=3,p=2,u=1,T=new Float32Array(_*g*m),y=new Float32Array(p*g*m),w=new Float32Array(u*g*m);for(let R=0;R<m;R++){const b=R%3*2/3-1,G=R>2?0:-1,x=[b,G,0,b+2/3,G,0,b+2/3,G+1,0,b,G,0,b+2/3,G+1,0,b,G+1,0];T.set(x,_*g*R),y.set(c,p*g*R);const E=[R,R,R,R,R,R];w.set(E,u*g*R)}const P=new gi;P.setAttribute("position",new gn(T,_)),P.setAttribute("uv",new gn(y,p)),P.setAttribute("faceIndex",new gn(w,u)),e.push(P),r>Fi&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function hl(n,e,t){const i=new ui(n,e,t);return i.texture.mapping=_s,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Wr(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function Sp(n,e,t){const i=new Float32Array(si),r=new O(0,1,0);return new pi({name:"SphericalGaussianBlur",defines:{n:si,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Ya(),fragmentShader:`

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
		`,blending:kn,depthTest:!1,depthWrite:!1})}function dl(){return new pi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ya(),fragmentShader:`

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
		`,blending:kn,depthTest:!1,depthWrite:!1})}function fl(){return new pi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ya(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:kn,depthTest:!1,depthWrite:!1})}function Ya(){return`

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
	`}function yp(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){const l=a.mapping,h=l===ma||l===ga,d=l===ki||l===Vi;if(h||d)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let f=e.get(a);return t===null&&(t=new cl(n)),f=h?t.fromEquirectangular(a,f):t.fromCubemap(a,f),e.set(a,f),f.texture}else{if(e.has(a))return e.get(a).texture;{const f=a.image;if(h&&f&&f.height>0||d&&f&&r(f)){t===null&&(t=new cl(n));const c=h?t.fromEquirectangular(a):t.fromCubemap(a);return e.set(a,c),a.addEventListener("dispose",s),c.texture}else return null}}}return a}function r(a){let l=0;const h=6;for(let d=0;d<h;d++)a[d]!==void 0&&l++;return l===h}function s(a){const l=a.target;l.removeEventListener("dispose",s);const h=e.get(l);h!==void 0&&(e.delete(l),h.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function Ep(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(i){i.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(i){const r=t(i);return r===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Tp(n,e,t,i){const r={},s=new WeakMap;function o(f){const c=f.target;c.index!==null&&e.remove(c.index);for(const g in c.attributes)e.remove(c.attributes[g]);for(const g in c.morphAttributes){const _=c.morphAttributes[g];for(let p=0,u=_.length;p<u;p++)e.remove(_[p])}c.removeEventListener("dispose",o),delete r[c.id];const m=s.get(c);m&&(e.remove(m),s.delete(c)),i.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function a(f,c){return r[c.id]===!0||(c.addEventListener("dispose",o),r[c.id]=!0,t.memory.geometries++),c}function l(f){const c=f.attributes;for(const g in c)e.update(c[g],n.ARRAY_BUFFER);const m=f.morphAttributes;for(const g in m){const _=m[g];for(let p=0,u=_.length;p<u;p++)e.update(_[p],n.ARRAY_BUFFER)}}function h(f){const c=[],m=f.index,g=f.attributes.position;let _=0;if(m!==null){const T=m.array;_=m.version;for(let y=0,w=T.length;y<w;y+=3){const P=T[y+0],R=T[y+1],b=T[y+2];c.push(P,R,R,b,b,P)}}else if(g!==void 0){const T=g.array;_=g.version;for(let y=0,w=T.length/3-1;y<w;y+=3){const P=y+0,R=y+1,b=y+2;c.push(P,R,R,b,b,P)}}else return;const p=new(fc(c)?xc:vc)(c,1);p.version=_;const u=s.get(f);u&&e.remove(u),s.set(f,p)}function d(f){const c=s.get(f);if(c){const m=f.index;m!==null&&c.version<m.version&&h(f)}else h(f);return s.get(f)}return{get:a,update:l,getWireframeAttribute:d}}function bp(n,e,t,i){const r=i.isWebGL2;let s;function o(m){s=m}let a,l;function h(m){a=m.type,l=m.bytesPerElement}function d(m,g){n.drawElements(s,g,a,m*l),t.update(g,s,1)}function f(m,g,_){if(_===0)return;let p,u;if(r)p=n,u="drawElementsInstanced";else if(p=e.get("ANGLE_instanced_arrays"),u="drawElementsInstancedANGLE",p===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[u](s,g,a,m*l,_),t.update(g,s,_)}function c(m,g,_){if(_===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let u=0;u<_;u++)this.render(m[u]/l,g[u]);else{p.multiDrawElementsWEBGL(s,g,0,a,m,0,_);let u=0;for(let T=0;T<_;T++)u+=g[T];t.update(u,s,1)}}this.setMode=o,this.setIndex=h,this.render=d,this.renderInstances=f,this.renderMultiDraw=c}function wp(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Ap(n,e){return n[0]-e[0]}function Rp(n,e){return Math.abs(e[1])-Math.abs(n[1])}function Cp(n,e,t){const i={},r=new Float32Array(8),s=new WeakMap,o=new bt,a=[];for(let h=0;h<8;h++)a[h]=[h,0];function l(h,d,f){const c=h.morphTargetInfluences;if(e.isWebGL2===!0){const g=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,_=g!==void 0?g.length:0;let p=s.get(d);if(p===void 0||p.count!==_){let N=function(){Q.dispose(),s.delete(d),d.removeEventListener("dispose",N)};var m=N;p!==void 0&&p.texture.dispose();const y=d.morphAttributes.position!==void 0,w=d.morphAttributes.normal!==void 0,P=d.morphAttributes.color!==void 0,R=d.morphAttributes.position||[],b=d.morphAttributes.normal||[],G=d.morphAttributes.color||[];let x=0;y===!0&&(x=1),w===!0&&(x=2),P===!0&&(x=3);let E=d.attributes.position.count*x,z=1;E>e.maxTextureSize&&(z=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);const V=new Float32Array(E*z*4*_),Q=new mc(V,E,z,_);Q.type=Bn,Q.needsUpdate=!0;const C=x*4;for(let k=0;k<_;k++){const W=R[k],X=b[k],Y=G[k],q=E*z*4*k;for(let ee=0;ee<W.count;ee++){const te=ee*C;y===!0&&(o.fromBufferAttribute(W,ee),V[q+te+0]=o.x,V[q+te+1]=o.y,V[q+te+2]=o.z,V[q+te+3]=0),w===!0&&(o.fromBufferAttribute(X,ee),V[q+te+4]=o.x,V[q+te+5]=o.y,V[q+te+6]=o.z,V[q+te+7]=0),P===!0&&(o.fromBufferAttribute(Y,ee),V[q+te+8]=o.x,V[q+te+9]=o.y,V[q+te+10]=o.z,V[q+te+11]=Y.itemSize===4?o.w:1)}}p={count:_,texture:Q,size:new Qe(E,z)},s.set(d,p),d.addEventListener("dispose",N)}let u=0;for(let y=0;y<c.length;y++)u+=c[y];const T=d.morphTargetsRelative?1:1-u;f.getUniforms().setValue(n,"morphTargetBaseInfluence",T),f.getUniforms().setValue(n,"morphTargetInfluences",c),f.getUniforms().setValue(n,"morphTargetsTexture",p.texture,t),f.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}else{const g=c===void 0?0:c.length;let _=i[d.id];if(_===void 0||_.length!==g){_=[];for(let w=0;w<g;w++)_[w]=[w,0];i[d.id]=_}for(let w=0;w<g;w++){const P=_[w];P[0]=w,P[1]=c[w]}_.sort(Rp);for(let w=0;w<8;w++)w<g&&_[w][1]?(a[w][0]=_[w][0],a[w][1]=_[w][1]):(a[w][0]=Number.MAX_SAFE_INTEGER,a[w][1]=0);a.sort(Ap);const p=d.morphAttributes.position,u=d.morphAttributes.normal;let T=0;for(let w=0;w<8;w++){const P=a[w],R=P[0],b=P[1];R!==Number.MAX_SAFE_INTEGER&&b?(p&&d.getAttribute("morphTarget"+w)!==p[R]&&d.setAttribute("morphTarget"+w,p[R]),u&&d.getAttribute("morphNormal"+w)!==u[R]&&d.setAttribute("morphNormal"+w,u[R]),r[w]=b,T+=b):(p&&d.hasAttribute("morphTarget"+w)===!0&&d.deleteAttribute("morphTarget"+w),u&&d.hasAttribute("morphNormal"+w)===!0&&d.deleteAttribute("morphNormal"+w),r[w]=0)}const y=d.morphTargetsRelative?1:1-T;f.getUniforms().setValue(n,"morphTargetBaseInfluence",y),f.getUniforms().setValue(n,"morphTargetInfluences",r)}}return{update:l}}function Pp(n,e,t,i){let r=new WeakMap;function s(l){const h=i.render.frame,d=l.geometry,f=e.get(l,d);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==h&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){const c=l.skeleton;r.get(c)!==h&&(c.update(),r.set(c,h))}return f}function o(){r=new WeakMap}function a(l){const h=l.target;h.removeEventListener("dispose",a),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:s,dispose:o}}class Tc extends Ft{constructor(e,t,i,r,s,o,a,l,h,d){if(d=d!==void 0?d:ci,d!==ci&&d!==Xi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&d===ci&&(i=On),i===void 0&&d===Xi&&(i=li),super(null,r,s,o,a,l,d,i,h),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:it,this.minFilter=l!==void 0?l:it,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const bc=new Ft,wc=new Tc(1,1);wc.compareFunction=dc;const Ac=new mc,Rc=new fd,Cc=new yc,ul=[],pl=[],ml=new Float32Array(16),gl=new Float32Array(9),_l=new Float32Array(4);function ji(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=ul[r];if(s===void 0&&(s=new Float32Array(r),ul[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function xt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Mt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ms(n,e){let t=pl[e];t===void 0&&(t=new Int32Array(e),pl[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Lp(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Ip(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xt(t,e))return;n.uniform2fv(this.addr,e),Mt(t,e)}}function Dp(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(xt(t,e))return;n.uniform3fv(this.addr,e),Mt(t,e)}}function Up(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xt(t,e))return;n.uniform4fv(this.addr,e),Mt(t,e)}}function Np(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(xt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Mt(t,e)}else{if(xt(t,i))return;_l.set(i),n.uniformMatrix2fv(this.addr,!1,_l),Mt(t,i)}}function Fp(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(xt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Mt(t,e)}else{if(xt(t,i))return;gl.set(i),n.uniformMatrix3fv(this.addr,!1,gl),Mt(t,i)}}function Op(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(xt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Mt(t,e)}else{if(xt(t,i))return;ml.set(i),n.uniformMatrix4fv(this.addr,!1,ml),Mt(t,i)}}function Bp(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Gp(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xt(t,e))return;n.uniform2iv(this.addr,e),Mt(t,e)}}function zp(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xt(t,e))return;n.uniform3iv(this.addr,e),Mt(t,e)}}function Hp(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xt(t,e))return;n.uniform4iv(this.addr,e),Mt(t,e)}}function kp(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Vp(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xt(t,e))return;n.uniform2uiv(this.addr,e),Mt(t,e)}}function Wp(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xt(t,e))return;n.uniform3uiv(this.addr,e),Mt(t,e)}}function Xp(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xt(t,e))return;n.uniform4uiv(this.addr,e),Mt(t,e)}}function Yp(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);const s=this.type===n.SAMPLER_2D_SHADOW?wc:bc;t.setTexture2D(e||s,r)}function qp(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Rc,r)}function Kp(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Cc,r)}function jp(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Ac,r)}function Zp(n){switch(n){case 5126:return Lp;case 35664:return Ip;case 35665:return Dp;case 35666:return Up;case 35674:return Np;case 35675:return Fp;case 35676:return Op;case 5124:case 35670:return Bp;case 35667:case 35671:return Gp;case 35668:case 35672:return zp;case 35669:case 35673:return Hp;case 5125:return kp;case 36294:return Vp;case 36295:return Wp;case 36296:return Xp;case 35678:case 36198:case 36298:case 36306:case 35682:return Yp;case 35679:case 36299:case 36307:return qp;case 35680:case 36300:case 36308:case 36293:return Kp;case 36289:case 36303:case 36311:case 36292:return jp}}function $p(n,e){n.uniform1fv(this.addr,e)}function Jp(n,e){const t=ji(e,this.size,2);n.uniform2fv(this.addr,t)}function Qp(n,e){const t=ji(e,this.size,3);n.uniform3fv(this.addr,t)}function em(n,e){const t=ji(e,this.size,4);n.uniform4fv(this.addr,t)}function tm(n,e){const t=ji(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function nm(n,e){const t=ji(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function im(n,e){const t=ji(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function rm(n,e){n.uniform1iv(this.addr,e)}function sm(n,e){n.uniform2iv(this.addr,e)}function am(n,e){n.uniform3iv(this.addr,e)}function om(n,e){n.uniform4iv(this.addr,e)}function lm(n,e){n.uniform1uiv(this.addr,e)}function cm(n,e){n.uniform2uiv(this.addr,e)}function hm(n,e){n.uniform3uiv(this.addr,e)}function dm(n,e){n.uniform4uiv(this.addr,e)}function fm(n,e,t){const i=this.cache,r=e.length,s=Ms(t,r);xt(i,s)||(n.uniform1iv(this.addr,s),Mt(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||bc,s[o])}function um(n,e,t){const i=this.cache,r=e.length,s=Ms(t,r);xt(i,s)||(n.uniform1iv(this.addr,s),Mt(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Rc,s[o])}function pm(n,e,t){const i=this.cache,r=e.length,s=Ms(t,r);xt(i,s)||(n.uniform1iv(this.addr,s),Mt(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||Cc,s[o])}function mm(n,e,t){const i=this.cache,r=e.length,s=Ms(t,r);xt(i,s)||(n.uniform1iv(this.addr,s),Mt(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Ac,s[o])}function gm(n){switch(n){case 5126:return $p;case 35664:return Jp;case 35665:return Qp;case 35666:return em;case 35674:return tm;case 35675:return nm;case 35676:return im;case 5124:case 35670:return rm;case 35667:case 35671:return sm;case 35668:case 35672:return am;case 35669:case 35673:return om;case 5125:return lm;case 36294:return cm;case 36295:return hm;case 36296:return dm;case 35678:case 36198:case 36298:case 36306:case 35682:return fm;case 35679:case 36299:case 36307:return um;case 35680:case 36300:case 36308:case 36293:return pm;case 36289:case 36303:case 36311:case 36292:return mm}}class _m{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Zp(t.type)}}class vm{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=gm(t.type)}}class xm{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],i)}}}const ta=/(\w+)(\])?(\[|\.)?/g;function vl(n,e){n.seq.push(e),n.map[e.id]=e}function Mm(n,e,t){const i=n.name,r=i.length;for(ta.lastIndex=0;;){const s=ta.exec(i),o=ta.lastIndex;let a=s[1];const l=s[2]==="]",h=s[3];if(l&&(a=a|0),h===void 0||h==="["&&o+2===r){vl(t,h===void 0?new _m(a,n,e):new vm(a,n,e));break}else{let f=t.map[a];f===void 0&&(f=new xm(a),vl(t,f)),t=f}}}class jr{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);Mm(s,o,this)}}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&i.push(o)}return i}}function xl(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const Sm=37297;let ym=0;function Em(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}function Tm(n){const e=nt.getPrimaries(nt.workingColorSpace),t=nt.getPrimaries(n);let i;switch(e===t?i="":e===hs&&t===cs?i="LinearDisplayP3ToLinearSRGB":e===cs&&t===hs&&(i="LinearSRGBToLinearDisplayP3"),n){case Cn:case vs:return[i,"LinearTransferOETF"];case je:case ka:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function Ml(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+Em(n.getShaderSource(e),o)}else return r}function bm(n,e){const t=Tm(e);return`vec4 ${n}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function wm(n,e){let t;switch(e){case Nh:t="Linear";break;case Fh:t="Reinhard";break;case Oh:t="OptimizedCineon";break;case Bh:t="ACESFilmic";break;case zh:t="AgX";break;case Gh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function Am(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Oi).join(`
`)}function Rm(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Oi).join(`
`)}function Cm(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Pm(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Oi(n){return n!==""}function Sl(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function yl(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Lm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sa(n){return n.replace(Lm,Dm)}const Im=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function Dm(n,e){let t=Ge[e];if(t===void 0){const i=Im.get(e);if(i!==void 0)t=Ge[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Sa(t)}const Um=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function El(n){return n.replace(Um,Nm)}function Nm(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Tl(n){let e="precision "+n.precision+` float;
precision `+n.precision+" int;";return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Fm(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===ec?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===ch?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===bn&&(e="SHADOWMAP_TYPE_VSM"),e}function Om(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case ki:case Vi:e="ENVMAP_TYPE_CUBE";break;case _s:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Bm(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Vi:e="ENVMAP_MODE_REFRACTION";break}return e}function Gm(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case za:e="ENVMAP_BLENDING_MULTIPLY";break;case Dh:e="ENVMAP_BLENDING_MIX";break;case Uh:e="ENVMAP_BLENDING_ADD";break}return e}function zm(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function Hm(n,e,t,i){const r=n.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=Fm(t),h=Om(t),d=Bm(t),f=Gm(t),c=zm(t),m=t.isWebGL2?"":Am(t),g=Rm(t),_=Cm(s),p=r.createProgram();let u,T,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Oi).join(`
`),u.length>0&&(u+=`
`),T=[m,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Oi).join(`
`),T.length>0&&(T+=`
`)):(u=[Tl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Oi).join(`
`),T=[m,Tl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMap?"#define "+f:"",c?"#define CUBEUV_TEXEL_WIDTH "+c.texelWidth:"",c?"#define CUBEUV_TEXEL_HEIGHT "+c.texelHeight:"",c?"#define CUBEUV_MAX_MIP "+c.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Rn?"#define TONE_MAPPING":"",t.toneMapping!==Rn?Ge.tonemapping_pars_fragment:"",t.toneMapping!==Rn?wm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ge.colorspace_pars_fragment,bm("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Oi).join(`
`)),o=Sa(o),o=Sl(o,t),o=yl(o,t),a=Sa(a),a=Sl(a,t),a=yl(a,t),o=El(o),a=El(a),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,u=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+u,T=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===ko?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ko?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+T);const w=y+u+o,P=y+T+a,R=xl(r,r.VERTEX_SHADER,w),b=xl(r,r.FRAGMENT_SHADER,P);r.attachShader(p,R),r.attachShader(p,b),t.index0AttributeName!==void 0?r.bindAttribLocation(p,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(p,0,"position"),r.linkProgram(p);function G(V){if(n.debug.checkShaderErrors){const Q=r.getProgramInfoLog(p).trim(),C=r.getShaderInfoLog(R).trim(),N=r.getShaderInfoLog(b).trim();let k=!0,W=!0;if(r.getProgramParameter(p,r.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,p,R,b);else{const X=Ml(r,R,"vertex"),Y=Ml(r,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(p,r.VALIDATE_STATUS)+`

Program Info Log: `+Q+`
`+X+`
`+Y)}else Q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Q):(C===""||N==="")&&(W=!1);W&&(V.diagnostics={runnable:k,programLog:Q,vertexShader:{log:C,prefix:u},fragmentShader:{log:N,prefix:T}})}r.deleteShader(R),r.deleteShader(b),x=new jr(r,p),E=Pm(r,p)}let x;this.getUniforms=function(){return x===void 0&&G(this),x};let E;this.getAttributes=function(){return E===void 0&&G(this),E};let z=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=r.getProgramParameter(p,Sm)),z},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ym++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=R,this.fragmentShader=b,this}let km=0;class Vm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Wm(e),t.set(e,i)),i}}class Wm{constructor(e){this.id=km++,this.code=e,this.usedTimes=0}}function Xm(n,e,t,i,r,s,o){const a=new gc,l=new Vm,h=[],d=r.isWebGL2,f=r.logarithmicDepthBuffer,c=r.vertexTextures;let m=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(x){return x===0?"uv":`uv${x}`}function p(x,E,z,V,Q){const C=V.fog,N=Q.geometry,k=x.isMeshStandardMaterial?V.environment:null,W=(x.isMeshStandardMaterial?t:e).get(x.envMap||k),X=W&&W.mapping===_s?W.image.height:null,Y=g[x.type];x.precision!==null&&(m=r.getMaxPrecision(x.precision),m!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",m,"instead."));const q=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,ee=q!==void 0?q.length:0;let te=0;N.morphAttributes.position!==void 0&&(te=1),N.morphAttributes.normal!==void 0&&(te=2),N.morphAttributes.color!==void 0&&(te=3);let H,K,le,ve;if(Y){const Dt=pn[Y];H=Dt.vertexShader,K=Dt.fragmentShader}else H=x.vertexShader,K=x.fragmentShader,l.update(x),le=l.getVertexShaderID(x),ve=l.getFragmentShaderID(x);const _e=n.getRenderTarget(),Ue=Q.isInstancedMesh===!0,Oe=Q.isBatchedMesh===!0,we=!!x.map,Je=!!x.matcap,I=!!W,It=!!x.aoMap,Se=!!x.lightMap,Pe=!!x.bumpMap,pe=!!x.normalMap,ht=!!x.displacementMap,ze=!!x.emissiveMap,S=!!x.metalnessMap,v=!!x.roughnessMap,U=x.anisotropy>0,$=x.clearcoat>0,Z=x.iridescence>0,J=x.sheen>0,me=x.transmission>0,oe=U&&!!x.anisotropyMap,de=$&&!!x.clearcoatMap,be=$&&!!x.clearcoatNormalMap,He=$&&!!x.clearcoatRoughnessMap,j=Z&&!!x.iridescenceMap,tt=Z&&!!x.iridescenceThicknessMap,qe=J&&!!x.sheenColorMap,Ce=J&&!!x.sheenRoughnessMap,xe=!!x.specularMap,fe=!!x.specularColorMap,Be=!!x.specularIntensityMap,et=me&&!!x.transmissionMap,ft=me&&!!x.thicknessMap,We=!!x.gradientMap,ne=!!x.alphaMap,A=x.alphaTest>0,se=!!x.alphaHash,ae=!!x.extensions,Ae=!!N.attributes.uv1,ye=!!N.attributes.uv2,rt=!!N.attributes.uv3;let st=Rn;return x.toneMapped&&(_e===null||_e.isXRRenderTarget===!0)&&(st=n.toneMapping),{isWebGL2:d,shaderID:Y,shaderType:x.type,shaderName:x.name,vertexShader:H,fragmentShader:K,defines:x.defines,customVertexShaderID:le,customFragmentShaderID:ve,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:m,batching:Oe,instancing:Ue,instancingColor:Ue&&Q.instanceColor!==null,supportsVertexTextures:c,outputColorSpace:_e===null?n.outputColorSpace:_e.isXRRenderTarget===!0?_e.texture.colorSpace:Cn,map:we,matcap:Je,envMap:I,envMapMode:I&&W.mapping,envMapCubeUVHeight:X,aoMap:It,lightMap:Se,bumpMap:Pe,normalMap:pe,displacementMap:c&&ht,emissiveMap:ze,normalMapObjectSpace:pe&&x.normalMapType===Jh,normalMapTangentSpace:pe&&x.normalMapType===hc,metalnessMap:S,roughnessMap:v,anisotropy:U,anisotropyMap:oe,clearcoat:$,clearcoatMap:de,clearcoatNormalMap:be,clearcoatRoughnessMap:He,iridescence:Z,iridescenceMap:j,iridescenceThicknessMap:tt,sheen:J,sheenColorMap:qe,sheenRoughnessMap:Ce,specularMap:xe,specularColorMap:fe,specularIntensityMap:Be,transmission:me,transmissionMap:et,thicknessMap:ft,gradientMap:We,opaque:x.transparent===!1&&x.blending===Gi,alphaMap:ne,alphaTest:A,alphaHash:se,combine:x.combine,mapUv:we&&_(x.map.channel),aoMapUv:It&&_(x.aoMap.channel),lightMapUv:Se&&_(x.lightMap.channel),bumpMapUv:Pe&&_(x.bumpMap.channel),normalMapUv:pe&&_(x.normalMap.channel),displacementMapUv:ht&&_(x.displacementMap.channel),emissiveMapUv:ze&&_(x.emissiveMap.channel),metalnessMapUv:S&&_(x.metalnessMap.channel),roughnessMapUv:v&&_(x.roughnessMap.channel),anisotropyMapUv:oe&&_(x.anisotropyMap.channel),clearcoatMapUv:de&&_(x.clearcoatMap.channel),clearcoatNormalMapUv:be&&_(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:He&&_(x.clearcoatRoughnessMap.channel),iridescenceMapUv:j&&_(x.iridescenceMap.channel),iridescenceThicknessMapUv:tt&&_(x.iridescenceThicknessMap.channel),sheenColorMapUv:qe&&_(x.sheenColorMap.channel),sheenRoughnessMapUv:Ce&&_(x.sheenRoughnessMap.channel),specularMapUv:xe&&_(x.specularMap.channel),specularColorMapUv:fe&&_(x.specularColorMap.channel),specularIntensityMapUv:Be&&_(x.specularIntensityMap.channel),transmissionMapUv:et&&_(x.transmissionMap.channel),thicknessMapUv:ft&&_(x.thicknessMap.channel),alphaMapUv:ne&&_(x.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(pe||U),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,vertexUv1s:Ae,vertexUv2s:ye,vertexUv3s:rt,pointsUvs:Q.isPoints===!0&&!!N.attributes.uv&&(we||ne),fog:!!C,useFog:x.fog===!0,fogExp2:C&&C.isFogExp2,flatShading:x.flatShading===!0,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,skinning:Q.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:te,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&z.length>0,shadowMapType:n.shadowMap.type,toneMapping:st,useLegacyLights:n._useLegacyLights,decodeVideoTexture:we&&x.map.isVideoTexture===!0&&nt.getTransfer(x.map.colorSpace)===ot,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Ve,flipSided:x.side===kt,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionDerivatives:ae&&x.extensions.derivatives===!0,extensionFragDepth:ae&&x.extensions.fragDepth===!0,extensionDrawBuffers:ae&&x.extensions.drawBuffers===!0,extensionShaderTextureLOD:ae&&x.extensions.shaderTextureLOD===!0,extensionClipCullDistance:ae&&x.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:d||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:d||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:d||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()}}function u(x){const E=[];if(x.shaderID?E.push(x.shaderID):(E.push(x.customVertexShaderID),E.push(x.customFragmentShaderID)),x.defines!==void 0)for(const z in x.defines)E.push(z),E.push(x.defines[z]);return x.isRawShaderMaterial===!1&&(T(E,x),y(E,x),E.push(n.outputColorSpace)),E.push(x.customProgramCacheKey),E.join()}function T(x,E){x.push(E.precision),x.push(E.outputColorSpace),x.push(E.envMapMode),x.push(E.envMapCubeUVHeight),x.push(E.mapUv),x.push(E.alphaMapUv),x.push(E.lightMapUv),x.push(E.aoMapUv),x.push(E.bumpMapUv),x.push(E.normalMapUv),x.push(E.displacementMapUv),x.push(E.emissiveMapUv),x.push(E.metalnessMapUv),x.push(E.roughnessMapUv),x.push(E.anisotropyMapUv),x.push(E.clearcoatMapUv),x.push(E.clearcoatNormalMapUv),x.push(E.clearcoatRoughnessMapUv),x.push(E.iridescenceMapUv),x.push(E.iridescenceThicknessMapUv),x.push(E.sheenColorMapUv),x.push(E.sheenRoughnessMapUv),x.push(E.specularMapUv),x.push(E.specularColorMapUv),x.push(E.specularIntensityMapUv),x.push(E.transmissionMapUv),x.push(E.thicknessMapUv),x.push(E.combine),x.push(E.fogExp2),x.push(E.sizeAttenuation),x.push(E.morphTargetsCount),x.push(E.morphAttributeCount),x.push(E.numDirLights),x.push(E.numPointLights),x.push(E.numSpotLights),x.push(E.numSpotLightMaps),x.push(E.numHemiLights),x.push(E.numRectAreaLights),x.push(E.numDirLightShadows),x.push(E.numPointLightShadows),x.push(E.numSpotLightShadows),x.push(E.numSpotLightShadowsWithMaps),x.push(E.numLightProbes),x.push(E.shadowMapType),x.push(E.toneMapping),x.push(E.numClippingPlanes),x.push(E.numClipIntersection),x.push(E.depthPacking)}function y(x,E){a.disableAll(),E.isWebGL2&&a.enable(0),E.supportsVertexTextures&&a.enable(1),E.instancing&&a.enable(2),E.instancingColor&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),x.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.skinning&&a.enable(4),E.morphTargets&&a.enable(5),E.morphNormals&&a.enable(6),E.morphColors&&a.enable(7),E.premultipliedAlpha&&a.enable(8),E.shadowMapEnabled&&a.enable(9),E.useLegacyLights&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),x.push(a.mask)}function w(x){const E=g[x.type];let z;if(E){const V=pn[E];z=wd.clone(V.uniforms)}else z=x.uniforms;return z}function P(x,E){let z;for(let V=0,Q=h.length;V<Q;V++){const C=h[V];if(C.cacheKey===E){z=C,++z.usedTimes;break}}return z===void 0&&(z=new Hm(n,E,x,s),h.push(z)),z}function R(x){if(--x.usedTimes===0){const E=h.indexOf(x);h[E]=h[h.length-1],h.pop(),x.destroy()}}function b(x){l.remove(x)}function G(){l.dispose()}return{getParameters:p,getProgramCacheKey:u,getUniforms:w,acquireProgram:P,releaseProgram:R,releaseShaderCache:b,programs:h,dispose:G}}function Ym(){let n=new WeakMap;function e(s){let o=n.get(s);return o===void 0&&(o={},n.set(s,o)),o}function t(s){n.delete(s)}function i(s,o,a){n.get(s)[o]=a}function r(){n=new WeakMap}return{get:e,remove:t,update:i,dispose:r}}function qm(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function bl(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function wl(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(f,c,m,g,_,p){let u=n[e];return u===void 0?(u={id:f.id,object:f,geometry:c,material:m,groupOrder:g,renderOrder:f.renderOrder,z:_,group:p},n[e]=u):(u.id=f.id,u.object=f,u.geometry=c,u.material=m,u.groupOrder=g,u.renderOrder=f.renderOrder,u.z=_,u.group=p),e++,u}function a(f,c,m,g,_,p){const u=o(f,c,m,g,_,p);m.transmission>0?i.push(u):m.transparent===!0?r.push(u):t.push(u)}function l(f,c,m,g,_,p){const u=o(f,c,m,g,_,p);m.transmission>0?i.unshift(u):m.transparent===!0?r.unshift(u):t.unshift(u)}function h(f,c){t.length>1&&t.sort(f||qm),i.length>1&&i.sort(c||bl),r.length>1&&r.sort(c||bl)}function d(){for(let f=e,c=n.length;f<c;f++){const m=n[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:l,finish:d,sort:h}}function Km(){let n=new WeakMap;function e(i,r){const s=n.get(i);let o;return s===void 0?(o=new wl,n.set(i,[o])):r>=s.length?(o=new wl,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function jm(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new O,color:new Te};break;case"SpotLight":t={position:new O,direction:new O,color:new Te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new Te,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new Te,groundColor:new Te};break;case"RectAreaLight":t={color:new Te,position:new O,halfWidth:new O,halfHeight:new O};break}return n[e.id]=t,t}}}function Zm(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let $m=0;function Jm(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Qm(n,e){const t=new jm,i=Zm(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let d=0;d<9;d++)r.probe.push(new O);const s=new O,o=new vt,a=new vt;function l(d,f){let c=0,m=0,g=0;for(let V=0;V<9;V++)r.probe[V].set(0,0,0);let _=0,p=0,u=0,T=0,y=0,w=0,P=0,R=0,b=0,G=0,x=0;d.sort(Jm);const E=f===!0?Math.PI:1;for(let V=0,Q=d.length;V<Q;V++){const C=d[V],N=C.color,k=C.intensity,W=C.distance,X=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)c+=N.r*k*E,m+=N.g*k*E,g+=N.b*k*E;else if(C.isLightProbe){for(let Y=0;Y<9;Y++)r.probe[Y].addScaledVector(C.sh.coefficients[Y],k);x++}else if(C.isDirectionalLight){const Y=t.get(C);if(Y.color.copy(C.color).multiplyScalar(C.intensity*E),C.castShadow){const q=C.shadow,ee=i.get(C);ee.shadowBias=q.bias,ee.shadowNormalBias=q.normalBias,ee.shadowRadius=q.radius,ee.shadowMapSize=q.mapSize,r.directionalShadow[_]=ee,r.directionalShadowMap[_]=X,r.directionalShadowMatrix[_]=C.shadow.matrix,w++}r.directional[_]=Y,_++}else if(C.isSpotLight){const Y=t.get(C);Y.position.setFromMatrixPosition(C.matrixWorld),Y.color.copy(N).multiplyScalar(k*E),Y.distance=W,Y.coneCos=Math.cos(C.angle),Y.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),Y.decay=C.decay,r.spot[u]=Y;const q=C.shadow;if(C.map&&(r.spotLightMap[b]=C.map,b++,q.updateMatrices(C),C.castShadow&&G++),r.spotLightMatrix[u]=q.matrix,C.castShadow){const ee=i.get(C);ee.shadowBias=q.bias,ee.shadowNormalBias=q.normalBias,ee.shadowRadius=q.radius,ee.shadowMapSize=q.mapSize,r.spotShadow[u]=ee,r.spotShadowMap[u]=X,R++}u++}else if(C.isRectAreaLight){const Y=t.get(C);Y.color.copy(N).multiplyScalar(k),Y.halfWidth.set(C.width*.5,0,0),Y.halfHeight.set(0,C.height*.5,0),r.rectArea[T]=Y,T++}else if(C.isPointLight){const Y=t.get(C);if(Y.color.copy(C.color).multiplyScalar(C.intensity*E),Y.distance=C.distance,Y.decay=C.decay,C.castShadow){const q=C.shadow,ee=i.get(C);ee.shadowBias=q.bias,ee.shadowNormalBias=q.normalBias,ee.shadowRadius=q.radius,ee.shadowMapSize=q.mapSize,ee.shadowCameraNear=q.camera.near,ee.shadowCameraFar=q.camera.far,r.pointShadow[p]=ee,r.pointShadowMap[p]=X,r.pointShadowMatrix[p]=C.shadow.matrix,P++}r.point[p]=Y,p++}else if(C.isHemisphereLight){const Y=t.get(C);Y.skyColor.copy(C.color).multiplyScalar(k*E),Y.groundColor.copy(C.groundColor).multiplyScalar(k*E),r.hemi[y]=Y,y++}}T>0&&(e.isWebGL2?n.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=ie.LTC_FLOAT_1,r.rectAreaLTC2=ie.LTC_FLOAT_2):(r.rectAreaLTC1=ie.LTC_HALF_1,r.rectAreaLTC2=ie.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=ie.LTC_FLOAT_1,r.rectAreaLTC2=ie.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(r.rectAreaLTC1=ie.LTC_HALF_1,r.rectAreaLTC2=ie.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),r.ambient[0]=c,r.ambient[1]=m,r.ambient[2]=g;const z=r.hash;(z.directionalLength!==_||z.pointLength!==p||z.spotLength!==u||z.rectAreaLength!==T||z.hemiLength!==y||z.numDirectionalShadows!==w||z.numPointShadows!==P||z.numSpotShadows!==R||z.numSpotMaps!==b||z.numLightProbes!==x)&&(r.directional.length=_,r.spot.length=u,r.rectArea.length=T,r.point.length=p,r.hemi.length=y,r.directionalShadow.length=w,r.directionalShadowMap.length=w,r.pointShadow.length=P,r.pointShadowMap.length=P,r.spotShadow.length=R,r.spotShadowMap.length=R,r.directionalShadowMatrix.length=w,r.pointShadowMatrix.length=P,r.spotLightMatrix.length=R+b-G,r.spotLightMap.length=b,r.numSpotLightShadowsWithMaps=G,r.numLightProbes=x,z.directionalLength=_,z.pointLength=p,z.spotLength=u,z.rectAreaLength=T,z.hemiLength=y,z.numDirectionalShadows=w,z.numPointShadows=P,z.numSpotShadows=R,z.numSpotMaps=b,z.numLightProbes=x,r.version=$m++)}function h(d,f){let c=0,m=0,g=0,_=0,p=0;const u=f.matrixWorldInverse;for(let T=0,y=d.length;T<y;T++){const w=d[T];if(w.isDirectionalLight){const P=r.directional[c];P.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(u),c++}else if(w.isSpotLight){const P=r.spot[g];P.position.setFromMatrixPosition(w.matrixWorld),P.position.applyMatrix4(u),P.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(u),g++}else if(w.isRectAreaLight){const P=r.rectArea[_];P.position.setFromMatrixPosition(w.matrixWorld),P.position.applyMatrix4(u),a.identity(),o.copy(w.matrixWorld),o.premultiply(u),a.extractRotation(o),P.halfWidth.set(w.width*.5,0,0),P.halfHeight.set(0,w.height*.5,0),P.halfWidth.applyMatrix4(a),P.halfHeight.applyMatrix4(a),_++}else if(w.isPointLight){const P=r.point[m];P.position.setFromMatrixPosition(w.matrixWorld),P.position.applyMatrix4(u),m++}else if(w.isHemisphereLight){const P=r.hemi[p];P.direction.setFromMatrixPosition(w.matrixWorld),P.direction.transformDirection(u),p++}}}return{setup:l,setupView:h,state:r}}function Al(n,e){const t=new Qm(n,e),i=[],r=[];function s(){i.length=0,r.length=0}function o(f){i.push(f)}function a(f){r.push(f)}function l(f){t.setup(i,f)}function h(f){t.setupView(i,f)}return{init:s,state:{lightsArray:i,shadowsArray:r,lights:t},setupLights:l,setupLightsView:h,pushLight:o,pushShadow:a}}function e0(n,e){let t=new WeakMap;function i(s,o=0){const a=t.get(s);let l;return a===void 0?(l=new Al(n,e),t.set(s,[l])):o>=a.length?(l=new Al(n,e),a.push(l)):l=a[o],l}function r(){t=new WeakMap}return{get:i,dispose:r}}class t0 extends Mr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class n0 extends Mr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const i0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,r0=`uniform sampler2D shadow_pass;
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
}`;function s0(n,e,t){let i=new Wa;const r=new Qe,s=new Qe,o=new bt,a=new t0({depthPacking:$h}),l=new n0,h={},d=t.maxTextureSize,f={[Xn]:kt,[kt]:Xn,[Ve]:Ve},c=new pi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Qe},radius:{value:4}},vertexShader:i0,fragmentShader:r0}),m=c.clone();m.defines.HORIZONTAL_PASS=1;const g=new gi;g.setAttribute("position",new gn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new De(g,c),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ec;let u=this.type;this.render=function(R,b,G){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||R.length===0)return;const x=n.getRenderTarget(),E=n.getActiveCubeFace(),z=n.getActiveMipmapLevel(),V=n.state;V.setBlending(kn),V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);const Q=u!==bn&&this.type===bn,C=u===bn&&this.type!==bn;for(let N=0,k=R.length;N<k;N++){const W=R[N],X=W.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;r.copy(X.mapSize);const Y=X.getFrameExtents();if(r.multiply(Y),s.copy(X.mapSize),(r.x>d||r.y>d)&&(r.x>d&&(s.x=Math.floor(d/Y.x),r.x=s.x*Y.x,X.mapSize.x=s.x),r.y>d&&(s.y=Math.floor(d/Y.y),r.y=s.y*Y.y,X.mapSize.y=s.y)),X.map===null||Q===!0||C===!0){const ee=this.type!==bn?{minFilter:it,magFilter:it}:{};X.map!==null&&X.map.dispose(),X.map=new ui(r.x,r.y,ee),X.map.texture.name=W.name+".shadowMap",X.camera.updateProjectionMatrix()}n.setRenderTarget(X.map),n.clear();const q=X.getViewportCount();for(let ee=0;ee<q;ee++){const te=X.getViewport(ee);o.set(s.x*te.x,s.y*te.y,s.x*te.z,s.y*te.w),V.viewport(o),X.updateMatrices(W,ee),i=X.getFrustum(),w(b,G,X.camera,W,this.type)}X.isPointLightShadow!==!0&&this.type===bn&&T(X,G),X.needsUpdate=!1}u=this.type,p.needsUpdate=!1,n.setRenderTarget(x,E,z)};function T(R,b){const G=e.update(_);c.defines.VSM_SAMPLES!==R.blurSamples&&(c.defines.VSM_SAMPLES=R.blurSamples,m.defines.VSM_SAMPLES=R.blurSamples,c.needsUpdate=!0,m.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new ui(r.x,r.y)),c.uniforms.shadow_pass.value=R.map.texture,c.uniforms.resolution.value=R.mapSize,c.uniforms.radius.value=R.radius,n.setRenderTarget(R.mapPass),n.clear(),n.renderBufferDirect(b,null,G,c,_,null),m.uniforms.shadow_pass.value=R.mapPass.texture,m.uniforms.resolution.value=R.mapSize,m.uniforms.radius.value=R.radius,n.setRenderTarget(R.map),n.clear(),n.renderBufferDirect(b,null,G,m,_,null)}function y(R,b,G,x){let E=null;const z=G.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(z!==void 0)E=z;else if(E=G.isPointLight===!0?l:a,n.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0){const V=E.uuid,Q=b.uuid;let C=h[V];C===void 0&&(C={},h[V]=C);let N=C[Q];N===void 0&&(N=E.clone(),C[Q]=N,b.addEventListener("dispose",P)),E=N}if(E.visible=b.visible,E.wireframe=b.wireframe,x===bn?E.side=b.shadowSide!==null?b.shadowSide:b.side:E.side=b.shadowSide!==null?b.shadowSide:f[b.side],E.alphaMap=b.alphaMap,E.alphaTest=b.alphaTest,E.map=b.map,E.clipShadows=b.clipShadows,E.clippingPlanes=b.clippingPlanes,E.clipIntersection=b.clipIntersection,E.displacementMap=b.displacementMap,E.displacementScale=b.displacementScale,E.displacementBias=b.displacementBias,E.wireframeLinewidth=b.wireframeLinewidth,E.linewidth=b.linewidth,G.isPointLight===!0&&E.isMeshDistanceMaterial===!0){const V=n.properties.get(E);V.light=G}return E}function w(R,b,G,x,E){if(R.visible===!1)return;if(R.layers.test(b.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&E===bn)&&(!R.frustumCulled||i.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,R.matrixWorld);const Q=e.update(R),C=R.material;if(Array.isArray(C)){const N=Q.groups;for(let k=0,W=N.length;k<W;k++){const X=N[k],Y=C[X.materialIndex];if(Y&&Y.visible){const q=y(R,Y,x,E);R.onBeforeShadow(n,R,b,G,Q,q,X),n.renderBufferDirect(G,null,Q,q,R,X),R.onAfterShadow(n,R,b,G,Q,q,X)}}}else if(C.visible){const N=y(R,C,x,E);R.onBeforeShadow(n,R,b,G,Q,N,null),n.renderBufferDirect(G,null,Q,N,R,null),R.onAfterShadow(n,R,b,G,Q,N,null)}}const V=R.children;for(let Q=0,C=V.length;Q<C;Q++)w(V[Q],b,G,x,E)}function P(R){R.target.removeEventListener("dispose",P);for(const G in h){const x=h[G],E=R.target.uuid;E in x&&(x[E].dispose(),delete x[E])}}}function a0(n,e,t){const i=t.isWebGL2;function r(){let A=!1;const se=new bt;let ae=null;const Ae=new bt(0,0,0,0);return{setMask:function(ye){ae!==ye&&!A&&(n.colorMask(ye,ye,ye,ye),ae=ye)},setLocked:function(ye){A=ye},setClear:function(ye,rt,st,St,Dt){Dt===!0&&(ye*=St,rt*=St,st*=St),se.set(ye,rt,st,St),Ae.equals(se)===!1&&(n.clearColor(ye,rt,st,St),Ae.copy(se))},reset:function(){A=!1,ae=null,Ae.set(-1,0,0,0)}}}function s(){let A=!1,se=null,ae=null,Ae=null;return{setTest:function(ye){ye?Oe(n.DEPTH_TEST):we(n.DEPTH_TEST)},setMask:function(ye){se!==ye&&!A&&(n.depthMask(ye),se=ye)},setFunc:function(ye){if(ae!==ye){switch(ye){case wh:n.depthFunc(n.NEVER);break;case Ah:n.depthFunc(n.ALWAYS);break;case Rh:n.depthFunc(n.LESS);break;case os:n.depthFunc(n.LEQUAL);break;case Ch:n.depthFunc(n.EQUAL);break;case Ph:n.depthFunc(n.GEQUAL);break;case Lh:n.depthFunc(n.GREATER);break;case Ih:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ae=ye}},setLocked:function(ye){A=ye},setClear:function(ye){Ae!==ye&&(n.clearDepth(ye),Ae=ye)},reset:function(){A=!1,se=null,ae=null,Ae=null}}}function o(){let A=!1,se=null,ae=null,Ae=null,ye=null,rt=null,st=null,St=null,Dt=null;return{setTest:function(at){A||(at?Oe(n.STENCIL_TEST):we(n.STENCIL_TEST))},setMask:function(at){se!==at&&!A&&(n.stencilMask(at),se=at)},setFunc:function(at,Ut,dn){(ae!==at||Ae!==Ut||ye!==dn)&&(n.stencilFunc(at,Ut,dn),ae=at,Ae=Ut,ye=dn)},setOp:function(at,Ut,dn){(rt!==at||st!==Ut||St!==dn)&&(n.stencilOp(at,Ut,dn),rt=at,st=Ut,St=dn)},setLocked:function(at){A=at},setClear:function(at){Dt!==at&&(n.clearStencil(at),Dt=at)},reset:function(){A=!1,se=null,ae=null,Ae=null,ye=null,rt=null,st=null,St=null,Dt=null}}}const a=new r,l=new s,h=new o,d=new WeakMap,f=new WeakMap;let c={},m={},g=new WeakMap,_=[],p=null,u=!1,T=null,y=null,w=null,P=null,R=null,b=null,G=null,x=new Te(0,0,0),E=0,z=!1,V=null,Q=null,C=null,N=null,k=null;const W=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,Y=0;const q=n.getParameter(n.VERSION);q.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(q)[1]),X=Y>=1):q.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),X=Y>=2);let ee=null,te={};const H=n.getParameter(n.SCISSOR_BOX),K=n.getParameter(n.VIEWPORT),le=new bt().fromArray(H),ve=new bt().fromArray(K);function _e(A,se,ae,Ae){const ye=new Uint8Array(4),rt=n.createTexture();n.bindTexture(A,rt),n.texParameteri(A,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(A,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let st=0;st<ae;st++)i&&(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)?n.texImage3D(se,0,n.RGBA,1,1,Ae,0,n.RGBA,n.UNSIGNED_BYTE,ye):n.texImage2D(se+st,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ye);return rt}const Ue={};Ue[n.TEXTURE_2D]=_e(n.TEXTURE_2D,n.TEXTURE_2D,1),Ue[n.TEXTURE_CUBE_MAP]=_e(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(Ue[n.TEXTURE_2D_ARRAY]=_e(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ue[n.TEXTURE_3D]=_e(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),l.setClear(1),h.setClear(0),Oe(n.DEPTH_TEST),l.setFunc(os),ze(!1),S(lo),Oe(n.CULL_FACE),pe(kn);function Oe(A){c[A]!==!0&&(n.enable(A),c[A]=!0)}function we(A){c[A]!==!1&&(n.disable(A),c[A]=!1)}function Je(A,se){return m[A]!==se?(n.bindFramebuffer(A,se),m[A]=se,i&&(A===n.DRAW_FRAMEBUFFER&&(m[n.FRAMEBUFFER]=se),A===n.FRAMEBUFFER&&(m[n.DRAW_FRAMEBUFFER]=se)),!0):!1}function I(A,se){let ae=_,Ae=!1;if(A)if(ae=g.get(se),ae===void 0&&(ae=[],g.set(se,ae)),A.isWebGLMultipleRenderTargets){const ye=A.texture;if(ae.length!==ye.length||ae[0]!==n.COLOR_ATTACHMENT0){for(let rt=0,st=ye.length;rt<st;rt++)ae[rt]=n.COLOR_ATTACHMENT0+rt;ae.length=ye.length,Ae=!0}}else ae[0]!==n.COLOR_ATTACHMENT0&&(ae[0]=n.COLOR_ATTACHMENT0,Ae=!0);else ae[0]!==n.BACK&&(ae[0]=n.BACK,Ae=!0);Ae&&(t.isWebGL2?n.drawBuffers(ae):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(ae))}function It(A){return p!==A?(n.useProgram(A),p=A,!0):!1}const Se={[ri]:n.FUNC_ADD,[dh]:n.FUNC_SUBTRACT,[fh]:n.FUNC_REVERSE_SUBTRACT};if(i)Se[fo]=n.MIN,Se[uo]=n.MAX;else{const A=e.get("EXT_blend_minmax");A!==null&&(Se[fo]=A.MIN_EXT,Se[uo]=A.MAX_EXT)}const Pe={[uh]:n.ZERO,[ph]:n.ONE,[mh]:n.SRC_COLOR,[ua]:n.SRC_ALPHA,[Sh]:n.SRC_ALPHA_SATURATE,[xh]:n.DST_COLOR,[_h]:n.DST_ALPHA,[gh]:n.ONE_MINUS_SRC_COLOR,[pa]:n.ONE_MINUS_SRC_ALPHA,[Mh]:n.ONE_MINUS_DST_COLOR,[vh]:n.ONE_MINUS_DST_ALPHA,[yh]:n.CONSTANT_COLOR,[Eh]:n.ONE_MINUS_CONSTANT_COLOR,[Th]:n.CONSTANT_ALPHA,[bh]:n.ONE_MINUS_CONSTANT_ALPHA};function pe(A,se,ae,Ae,ye,rt,st,St,Dt,at){if(A===kn){u===!0&&(we(n.BLEND),u=!1);return}if(u===!1&&(Oe(n.BLEND),u=!0),A!==hh){if(A!==T||at!==z){if((y!==ri||R!==ri)&&(n.blendEquation(n.FUNC_ADD),y=ri,R=ri),at)switch(A){case Gi:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case wt:n.blendFunc(n.ONE,n.ONE);break;case co:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ho:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",A);break}else switch(A){case Gi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case wt:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case co:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ho:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",A);break}w=null,P=null,b=null,G=null,x.set(0,0,0),E=0,T=A,z=at}return}ye=ye||se,rt=rt||ae,st=st||Ae,(se!==y||ye!==R)&&(n.blendEquationSeparate(Se[se],Se[ye]),y=se,R=ye),(ae!==w||Ae!==P||rt!==b||st!==G)&&(n.blendFuncSeparate(Pe[ae],Pe[Ae],Pe[rt],Pe[st]),w=ae,P=Ae,b=rt,G=st),(St.equals(x)===!1||Dt!==E)&&(n.blendColor(St.r,St.g,St.b,Dt),x.copy(St),E=Dt),T=A,z=!1}function ht(A,se){A.side===Ve?we(n.CULL_FACE):Oe(n.CULL_FACE);let ae=A.side===kt;se&&(ae=!ae),ze(ae),A.blending===Gi&&A.transparent===!1?pe(kn):pe(A.blending,A.blendEquation,A.blendSrc,A.blendDst,A.blendEquationAlpha,A.blendSrcAlpha,A.blendDstAlpha,A.blendColor,A.blendAlpha,A.premultipliedAlpha),l.setFunc(A.depthFunc),l.setTest(A.depthTest),l.setMask(A.depthWrite),a.setMask(A.colorWrite);const Ae=A.stencilWrite;h.setTest(Ae),Ae&&(h.setMask(A.stencilWriteMask),h.setFunc(A.stencilFunc,A.stencilRef,A.stencilFuncMask),h.setOp(A.stencilFail,A.stencilZFail,A.stencilZPass)),U(A.polygonOffset,A.polygonOffsetFactor,A.polygonOffsetUnits),A.alphaToCoverage===!0?Oe(n.SAMPLE_ALPHA_TO_COVERAGE):we(n.SAMPLE_ALPHA_TO_COVERAGE)}function ze(A){V!==A&&(A?n.frontFace(n.CW):n.frontFace(n.CCW),V=A)}function S(A){A!==oh?(Oe(n.CULL_FACE),A!==Q&&(A===lo?n.cullFace(n.BACK):A===lh?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):we(n.CULL_FACE),Q=A}function v(A){A!==C&&(X&&n.lineWidth(A),C=A)}function U(A,se,ae){A?(Oe(n.POLYGON_OFFSET_FILL),(N!==se||k!==ae)&&(n.polygonOffset(se,ae),N=se,k=ae)):we(n.POLYGON_OFFSET_FILL)}function $(A){A?Oe(n.SCISSOR_TEST):we(n.SCISSOR_TEST)}function Z(A){A===void 0&&(A=n.TEXTURE0+W-1),ee!==A&&(n.activeTexture(A),ee=A)}function J(A,se,ae){ae===void 0&&(ee===null?ae=n.TEXTURE0+W-1:ae=ee);let Ae=te[ae];Ae===void 0&&(Ae={type:void 0,texture:void 0},te[ae]=Ae),(Ae.type!==A||Ae.texture!==se)&&(ee!==ae&&(n.activeTexture(ae),ee=ae),n.bindTexture(A,se||Ue[A]),Ae.type=A,Ae.texture=se)}function me(){const A=te[ee];A!==void 0&&A.type!==void 0&&(n.bindTexture(A.type,null),A.type=void 0,A.texture=void 0)}function oe(){try{n.compressedTexImage2D.apply(n,arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function de(){try{n.compressedTexImage3D.apply(n,arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function be(){try{n.texSubImage2D.apply(n,arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function He(){try{n.texSubImage3D.apply(n,arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function j(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function tt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function qe(){try{n.texStorage2D.apply(n,arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function Ce(){try{n.texStorage3D.apply(n,arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function xe(){try{n.texImage2D.apply(n,arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function fe(){try{n.texImage3D.apply(n,arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function Be(A){le.equals(A)===!1&&(n.scissor(A.x,A.y,A.z,A.w),le.copy(A))}function et(A){ve.equals(A)===!1&&(n.viewport(A.x,A.y,A.z,A.w),ve.copy(A))}function ft(A,se){let ae=f.get(se);ae===void 0&&(ae=new WeakMap,f.set(se,ae));let Ae=ae.get(A);Ae===void 0&&(Ae=n.getUniformBlockIndex(se,A.name),ae.set(A,Ae))}function We(A,se){const Ae=f.get(se).get(A);d.get(se)!==Ae&&(n.uniformBlockBinding(se,Ae,A.__bindingPointIndex),d.set(se,Ae))}function ne(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),c={},ee=null,te={},m={},g=new WeakMap,_=[],p=null,u=!1,T=null,y=null,w=null,P=null,R=null,b=null,G=null,x=new Te(0,0,0),E=0,z=!1,V=null,Q=null,C=null,N=null,k=null,le.set(0,0,n.canvas.width,n.canvas.height),ve.set(0,0,n.canvas.width,n.canvas.height),a.reset(),l.reset(),h.reset()}return{buffers:{color:a,depth:l,stencil:h},enable:Oe,disable:we,bindFramebuffer:Je,drawBuffers:I,useProgram:It,setBlending:pe,setMaterial:ht,setFlipSided:ze,setCullFace:S,setLineWidth:v,setPolygonOffset:U,setScissorTest:$,activeTexture:Z,bindTexture:J,unbindTexture:me,compressedTexImage2D:oe,compressedTexImage3D:de,texImage2D:xe,texImage3D:fe,updateUBOMapping:ft,uniformBlockBinding:We,texStorage2D:qe,texStorage3D:Ce,texSubImage2D:be,texSubImage3D:He,compressedTexSubImage2D:j,compressedTexSubImage3D:tt,scissor:Be,viewport:et,reset:ne}}function o0(n,e,t,i,r,s,o){const a=r.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new WeakMap;let f;const c=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(S,v){return m?new OffscreenCanvas(S,v):ur("canvas")}function _(S,v,U,$){let Z=1;if((S.width>$||S.height>$)&&(Z=$/Math.max(S.width,S.height)),Z<1||v===!0)if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap){const J=v?Ma:Math.floor,me=J(Z*S.width),oe=J(Z*S.height);f===void 0&&(f=g(me,oe));const de=U?g(me,oe):f;return de.width=me,de.height=oe,de.getContext("2d").drawImage(S,0,0,me,oe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+S.width+"x"+S.height+") to ("+me+"x"+oe+")."),de}else return"data"in S&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+S.width+"x"+S.height+")."),S;return S}function p(S){return Vo(S.width)&&Vo(S.height)}function u(S){return a?!1:S.wrapS!==ln||S.wrapT!==ln||S.minFilter!==it&&S.minFilter!==Ke}function T(S,v){return S.generateMipmaps&&v&&S.minFilter!==it&&S.minFilter!==Ke}function y(S){n.generateMipmap(S)}function w(S,v,U,$,Z=!1){if(a===!1)return v;if(S!==null){if(n[S]!==void 0)return n[S];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let J=v;if(v===n.RED&&(U===n.FLOAT&&(J=n.R32F),U===n.HALF_FLOAT&&(J=n.R16F),U===n.UNSIGNED_BYTE&&(J=n.R8)),v===n.RED_INTEGER&&(U===n.UNSIGNED_BYTE&&(J=n.R8UI),U===n.UNSIGNED_SHORT&&(J=n.R16UI),U===n.UNSIGNED_INT&&(J=n.R32UI),U===n.BYTE&&(J=n.R8I),U===n.SHORT&&(J=n.R16I),U===n.INT&&(J=n.R32I)),v===n.RG&&(U===n.FLOAT&&(J=n.RG32F),U===n.HALF_FLOAT&&(J=n.RG16F),U===n.UNSIGNED_BYTE&&(J=n.RG8)),v===n.RGBA){const me=Z?ls:nt.getTransfer($);U===n.FLOAT&&(J=n.RGBA32F),U===n.HALF_FLOAT&&(J=n.RGBA16F),U===n.UNSIGNED_BYTE&&(J=me===ot?n.SRGB8_ALPHA8:n.RGBA8),U===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),U===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function P(S,v,U){return T(S,U)===!0||S.isFramebufferTexture&&S.minFilter!==it&&S.minFilter!==Ke?Math.log2(Math.max(v.width,v.height))+1:S.mipmaps!==void 0&&S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?v.mipmaps.length:1}function R(S){return S===it||S===po||S===ws?n.NEAREST:n.LINEAR}function b(S){const v=S.target;v.removeEventListener("dispose",b),x(v),v.isVideoTexture&&d.delete(v)}function G(S){const v=S.target;v.removeEventListener("dispose",G),z(v)}function x(S){const v=i.get(S);if(v.__webglInit===void 0)return;const U=S.source,$=c.get(U);if($){const Z=$[v.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&E(S),Object.keys($).length===0&&c.delete(U)}i.remove(S)}function E(S){const v=i.get(S);n.deleteTexture(v.__webglTexture);const U=S.source,$=c.get(U);delete $[v.__cacheKey],o.memory.textures--}function z(S){const v=S.texture,U=i.get(S),$=i.get(v);if($.__webglTexture!==void 0&&(n.deleteTexture($.__webglTexture),o.memory.textures--),S.depthTexture&&S.depthTexture.dispose(),S.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(U.__webglFramebuffer[Z]))for(let J=0;J<U.__webglFramebuffer[Z].length;J++)n.deleteFramebuffer(U.__webglFramebuffer[Z][J]);else n.deleteFramebuffer(U.__webglFramebuffer[Z]);U.__webglDepthbuffer&&n.deleteRenderbuffer(U.__webglDepthbuffer[Z])}else{if(Array.isArray(U.__webglFramebuffer))for(let Z=0;Z<U.__webglFramebuffer.length;Z++)n.deleteFramebuffer(U.__webglFramebuffer[Z]);else n.deleteFramebuffer(U.__webglFramebuffer);if(U.__webglDepthbuffer&&n.deleteRenderbuffer(U.__webglDepthbuffer),U.__webglMultisampledFramebuffer&&n.deleteFramebuffer(U.__webglMultisampledFramebuffer),U.__webglColorRenderbuffer)for(let Z=0;Z<U.__webglColorRenderbuffer.length;Z++)U.__webglColorRenderbuffer[Z]&&n.deleteRenderbuffer(U.__webglColorRenderbuffer[Z]);U.__webglDepthRenderbuffer&&n.deleteRenderbuffer(U.__webglDepthRenderbuffer)}if(S.isWebGLMultipleRenderTargets)for(let Z=0,J=v.length;Z<J;Z++){const me=i.get(v[Z]);me.__webglTexture&&(n.deleteTexture(me.__webglTexture),o.memory.textures--),i.remove(v[Z])}i.remove(v),i.remove(S)}let V=0;function Q(){V=0}function C(){const S=V;return S>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+S+" texture units while this GPU supports only "+r.maxTextures),V+=1,S}function N(S){const v=[];return v.push(S.wrapS),v.push(S.wrapT),v.push(S.wrapR||0),v.push(S.magFilter),v.push(S.minFilter),v.push(S.anisotropy),v.push(S.internalFormat),v.push(S.format),v.push(S.type),v.push(S.generateMipmaps),v.push(S.premultiplyAlpha),v.push(S.flipY),v.push(S.unpackAlignment),v.push(S.colorSpace),v.join()}function k(S,v){const U=i.get(S);if(S.isVideoTexture&&ht(S),S.isRenderTargetTexture===!1&&S.version>0&&U.__version!==S.version){const $=S.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{le(U,S,v);return}}t.bindTexture(n.TEXTURE_2D,U.__webglTexture,n.TEXTURE0+v)}function W(S,v){const U=i.get(S);if(S.version>0&&U.__version!==S.version){le(U,S,v);return}t.bindTexture(n.TEXTURE_2D_ARRAY,U.__webglTexture,n.TEXTURE0+v)}function X(S,v){const U=i.get(S);if(S.version>0&&U.__version!==S.version){le(U,S,v);return}t.bindTexture(n.TEXTURE_3D,U.__webglTexture,n.TEXTURE0+v)}function Y(S,v){const U=i.get(S);if(S.version>0&&U.__version!==S.version){ve(U,S,v);return}t.bindTexture(n.TEXTURE_CUBE_MAP,U.__webglTexture,n.TEXTURE0+v)}const q={[hn]:n.REPEAT,[ln]:n.CLAMP_TO_EDGE,[_a]:n.MIRRORED_REPEAT},ee={[it]:n.NEAREST,[po]:n.NEAREST_MIPMAP_NEAREST,[ws]:n.NEAREST_MIPMAP_LINEAR,[Ke]:n.LINEAR,[Hh]:n.LINEAR_MIPMAP_NEAREST,[Wi]:n.LINEAR_MIPMAP_LINEAR},te={[Qh]:n.NEVER,[sd]:n.ALWAYS,[ed]:n.LESS,[dc]:n.LEQUAL,[td]:n.EQUAL,[rd]:n.GEQUAL,[nd]:n.GREATER,[id]:n.NOTEQUAL};function H(S,v,U){if(U?(n.texParameteri(S,n.TEXTURE_WRAP_S,q[v.wrapS]),n.texParameteri(S,n.TEXTURE_WRAP_T,q[v.wrapT]),(S===n.TEXTURE_3D||S===n.TEXTURE_2D_ARRAY)&&n.texParameteri(S,n.TEXTURE_WRAP_R,q[v.wrapR]),n.texParameteri(S,n.TEXTURE_MAG_FILTER,ee[v.magFilter]),n.texParameteri(S,n.TEXTURE_MIN_FILTER,ee[v.minFilter])):(n.texParameteri(S,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(S,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(S===n.TEXTURE_3D||S===n.TEXTURE_2D_ARRAY)&&n.texParameteri(S,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(v.wrapS!==ln||v.wrapT!==ln)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(S,n.TEXTURE_MAG_FILTER,R(v.magFilter)),n.texParameteri(S,n.TEXTURE_MIN_FILTER,R(v.minFilter)),v.minFilter!==it&&v.minFilter!==Ke&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),v.compareFunction&&(n.texParameteri(S,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(S,n.TEXTURE_COMPARE_FUNC,te[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){const $=e.get("EXT_texture_filter_anisotropic");if(v.magFilter===it||v.minFilter!==ws&&v.minFilter!==Wi||v.type===Bn&&e.has("OES_texture_float_linear")===!1||a===!1&&v.type===fr&&e.has("OES_texture_half_float_linear")===!1)return;(v.anisotropy>1||i.get(v).__currentAnisotropy)&&(n.texParameterf(S,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,r.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy)}}function K(S,v){let U=!1;S.__webglInit===void 0&&(S.__webglInit=!0,v.addEventListener("dispose",b));const $=v.source;let Z=c.get($);Z===void 0&&(Z={},c.set($,Z));const J=N(v);if(J!==S.__cacheKey){Z[J]===void 0&&(Z[J]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,U=!0),Z[J].usedTimes++;const me=Z[S.__cacheKey];me!==void 0&&(Z[S.__cacheKey].usedTimes--,me.usedTimes===0&&E(v)),S.__cacheKey=J,S.__webglTexture=Z[J].texture}return U}function le(S,v,U){let $=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&($=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&($=n.TEXTURE_3D);const Z=K(S,v),J=v.source;t.bindTexture($,S.__webglTexture,n.TEXTURE0+U);const me=i.get(J);if(J.version!==me.__version||Z===!0){t.activeTexture(n.TEXTURE0+U);const oe=nt.getPrimaries(nt.workingColorSpace),de=v.colorSpace===en?null:nt.getPrimaries(v.colorSpace),be=v.colorSpace===en||oe===de?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);const He=u(v)&&p(v.image)===!1;let j=_(v.image,He,!1,r.maxTextureSize);j=ze(v,j);const tt=p(j)||a,qe=s.convert(v.format,v.colorSpace);let Ce=s.convert(v.type),xe=w(v.internalFormat,qe,Ce,v.colorSpace,v.isVideoTexture);H($,v,tt);let fe;const Be=v.mipmaps,et=a&&v.isVideoTexture!==!0&&xe!==lc,ft=me.__version===void 0||Z===!0,We=P(v,j,tt);if(v.isDepthTexture)xe=n.DEPTH_COMPONENT,a?v.type===Bn?xe=n.DEPTH_COMPONENT32F:v.type===On?xe=n.DEPTH_COMPONENT24:v.type===li?xe=n.DEPTH24_STENCIL8:xe=n.DEPTH_COMPONENT16:v.type===Bn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),v.format===ci&&xe===n.DEPTH_COMPONENT&&v.type!==Ha&&v.type!==On&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),v.type=On,Ce=s.convert(v.type)),v.format===Xi&&xe===n.DEPTH_COMPONENT&&(xe=n.DEPTH_STENCIL,v.type!==li&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),v.type=li,Ce=s.convert(v.type))),ft&&(et?t.texStorage2D(n.TEXTURE_2D,1,xe,j.width,j.height):t.texImage2D(n.TEXTURE_2D,0,xe,j.width,j.height,0,qe,Ce,null));else if(v.isDataTexture)if(Be.length>0&&tt){et&&ft&&t.texStorage2D(n.TEXTURE_2D,We,xe,Be[0].width,Be[0].height);for(let ne=0,A=Be.length;ne<A;ne++)fe=Be[ne],et?t.texSubImage2D(n.TEXTURE_2D,ne,0,0,fe.width,fe.height,qe,Ce,fe.data):t.texImage2D(n.TEXTURE_2D,ne,xe,fe.width,fe.height,0,qe,Ce,fe.data);v.generateMipmaps=!1}else et?(ft&&t.texStorage2D(n.TEXTURE_2D,We,xe,j.width,j.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,j.width,j.height,qe,Ce,j.data)):t.texImage2D(n.TEXTURE_2D,0,xe,j.width,j.height,0,qe,Ce,j.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){et&&ft&&t.texStorage3D(n.TEXTURE_2D_ARRAY,We,xe,Be[0].width,Be[0].height,j.depth);for(let ne=0,A=Be.length;ne<A;ne++)fe=Be[ne],v.format!==cn?qe!==null?et?t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,0,fe.width,fe.height,j.depth,qe,fe.data,0,0):t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ne,xe,fe.width,fe.height,j.depth,0,fe.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):et?t.texSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,0,fe.width,fe.height,j.depth,qe,Ce,fe.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ne,xe,fe.width,fe.height,j.depth,0,qe,Ce,fe.data)}else{et&&ft&&t.texStorage2D(n.TEXTURE_2D,We,xe,Be[0].width,Be[0].height);for(let ne=0,A=Be.length;ne<A;ne++)fe=Be[ne],v.format!==cn?qe!==null?et?t.compressedTexSubImage2D(n.TEXTURE_2D,ne,0,0,fe.width,fe.height,qe,fe.data):t.compressedTexImage2D(n.TEXTURE_2D,ne,xe,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):et?t.texSubImage2D(n.TEXTURE_2D,ne,0,0,fe.width,fe.height,qe,Ce,fe.data):t.texImage2D(n.TEXTURE_2D,ne,xe,fe.width,fe.height,0,qe,Ce,fe.data)}else if(v.isDataArrayTexture)et?(ft&&t.texStorage3D(n.TEXTURE_2D_ARRAY,We,xe,j.width,j.height,j.depth),t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,qe,Ce,j.data)):t.texImage3D(n.TEXTURE_2D_ARRAY,0,xe,j.width,j.height,j.depth,0,qe,Ce,j.data);else if(v.isData3DTexture)et?(ft&&t.texStorage3D(n.TEXTURE_3D,We,xe,j.width,j.height,j.depth),t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,qe,Ce,j.data)):t.texImage3D(n.TEXTURE_3D,0,xe,j.width,j.height,j.depth,0,qe,Ce,j.data);else if(v.isFramebufferTexture){if(ft)if(et)t.texStorage2D(n.TEXTURE_2D,We,xe,j.width,j.height);else{let ne=j.width,A=j.height;for(let se=0;se<We;se++)t.texImage2D(n.TEXTURE_2D,se,xe,ne,A,0,qe,Ce,null),ne>>=1,A>>=1}}else if(Be.length>0&&tt){et&&ft&&t.texStorage2D(n.TEXTURE_2D,We,xe,Be[0].width,Be[0].height);for(let ne=0,A=Be.length;ne<A;ne++)fe=Be[ne],et?t.texSubImage2D(n.TEXTURE_2D,ne,0,0,qe,Ce,fe):t.texImage2D(n.TEXTURE_2D,ne,xe,qe,Ce,fe);v.generateMipmaps=!1}else et?(ft&&t.texStorage2D(n.TEXTURE_2D,We,xe,j.width,j.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,qe,Ce,j)):t.texImage2D(n.TEXTURE_2D,0,xe,qe,Ce,j);T(v,tt)&&y($),me.__version=J.version,v.onUpdate&&v.onUpdate(v)}S.__version=v.version}function ve(S,v,U){if(v.image.length!==6)return;const $=K(S,v),Z=v.source;t.bindTexture(n.TEXTURE_CUBE_MAP,S.__webglTexture,n.TEXTURE0+U);const J=i.get(Z);if(Z.version!==J.__version||$===!0){t.activeTexture(n.TEXTURE0+U);const me=nt.getPrimaries(nt.workingColorSpace),oe=v.colorSpace===en?null:nt.getPrimaries(v.colorSpace),de=v.colorSpace===en||me===oe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,de);const be=v.isCompressedTexture||v.image[0].isCompressedTexture,He=v.image[0]&&v.image[0].isDataTexture,j=[];for(let ne=0;ne<6;ne++)!be&&!He?j[ne]=_(v.image[ne],!1,!0,r.maxCubemapSize):j[ne]=He?v.image[ne].image:v.image[ne],j[ne]=ze(v,j[ne]);const tt=j[0],qe=p(tt)||a,Ce=s.convert(v.format,v.colorSpace),xe=s.convert(v.type),fe=w(v.internalFormat,Ce,xe,v.colorSpace),Be=a&&v.isVideoTexture!==!0,et=J.__version===void 0||$===!0;let ft=P(v,tt,qe);H(n.TEXTURE_CUBE_MAP,v,qe);let We;if(be){Be&&et&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ft,fe,tt.width,tt.height);for(let ne=0;ne<6;ne++){We=j[ne].mipmaps;for(let A=0;A<We.length;A++){const se=We[A];v.format!==cn?Ce!==null?Be?t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,A,0,0,se.width,se.height,Ce,se.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,A,fe,se.width,se.height,0,se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Be?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,A,0,0,se.width,se.height,Ce,xe,se.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,A,fe,se.width,se.height,0,Ce,xe,se.data)}}}else{We=v.mipmaps,Be&&et&&(We.length>0&&ft++,t.texStorage2D(n.TEXTURE_CUBE_MAP,ft,fe,j[0].width,j[0].height));for(let ne=0;ne<6;ne++)if(He){Be?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,j[ne].width,j[ne].height,Ce,xe,j[ne].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,fe,j[ne].width,j[ne].height,0,Ce,xe,j[ne].data);for(let A=0;A<We.length;A++){const ae=We[A].image[ne].image;Be?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,A+1,0,0,ae.width,ae.height,Ce,xe,ae.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,A+1,fe,ae.width,ae.height,0,Ce,xe,ae.data)}}else{Be?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,Ce,xe,j[ne]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,fe,Ce,xe,j[ne]);for(let A=0;A<We.length;A++){const se=We[A];Be?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,A+1,0,0,Ce,xe,se.image[ne]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,A+1,fe,Ce,xe,se.image[ne])}}}T(v,qe)&&y(n.TEXTURE_CUBE_MAP),J.__version=Z.version,v.onUpdate&&v.onUpdate(v)}S.__version=v.version}function _e(S,v,U,$,Z,J){const me=s.convert(U.format,U.colorSpace),oe=s.convert(U.type),de=w(U.internalFormat,me,oe,U.colorSpace);if(!i.get(v).__hasExternalTextures){const He=Math.max(1,v.width>>J),j=Math.max(1,v.height>>J);Z===n.TEXTURE_3D||Z===n.TEXTURE_2D_ARRAY?t.texImage3D(Z,J,de,He,j,v.depth,0,me,oe,null):t.texImage2D(Z,J,de,He,j,0,me,oe,null)}t.bindFramebuffer(n.FRAMEBUFFER,S),pe(v)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,$,Z,i.get(U).__webglTexture,0,Pe(v)):(Z===n.TEXTURE_2D||Z>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,$,Z,i.get(U).__webglTexture,J),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ue(S,v,U){if(n.bindRenderbuffer(n.RENDERBUFFER,S),v.depthBuffer&&!v.stencilBuffer){let $=a===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(U||pe(v)){const Z=v.depthTexture;Z&&Z.isDepthTexture&&(Z.type===Bn?$=n.DEPTH_COMPONENT32F:Z.type===On&&($=n.DEPTH_COMPONENT24));const J=Pe(v);pe(v)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,J,$,v.width,v.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,J,$,v.width,v.height)}else n.renderbufferStorage(n.RENDERBUFFER,$,v.width,v.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,S)}else if(v.depthBuffer&&v.stencilBuffer){const $=Pe(v);U&&pe(v)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,$,n.DEPTH24_STENCIL8,v.width,v.height):pe(v)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,$,n.DEPTH24_STENCIL8,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,S)}else{const $=v.isWebGLMultipleRenderTargets===!0?v.texture:[v.texture];for(let Z=0;Z<$.length;Z++){const J=$[Z],me=s.convert(J.format,J.colorSpace),oe=s.convert(J.type),de=w(J.internalFormat,me,oe,J.colorSpace),be=Pe(v);U&&pe(v)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,be,de,v.width,v.height):pe(v)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,be,de,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,de,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Oe(S,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,S),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(v.depthTexture).__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),k(v.depthTexture,0);const $=i.get(v.depthTexture).__webglTexture,Z=Pe(v);if(v.depthTexture.format===ci)pe(v)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,$,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,$,0);else if(v.depthTexture.format===Xi)pe(v)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,$,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,$,0);else throw new Error("Unknown depthTexture format")}function we(S){const v=i.get(S),U=S.isWebGLCubeRenderTarget===!0;if(S.depthTexture&&!v.__autoAllocateDepthBuffer){if(U)throw new Error("target.depthTexture not supported in Cube render targets");Oe(v.__webglFramebuffer,S)}else if(U){v.__webglDepthbuffer=[];for(let $=0;$<6;$++)t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[$]),v.__webglDepthbuffer[$]=n.createRenderbuffer(),Ue(v.__webglDepthbuffer[$],S,!1)}else t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer=n.createRenderbuffer(),Ue(v.__webglDepthbuffer,S,!1);t.bindFramebuffer(n.FRAMEBUFFER,null)}function Je(S,v,U){const $=i.get(S);v!==void 0&&_e($.__webglFramebuffer,S,S.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),U!==void 0&&we(S)}function I(S){const v=S.texture,U=i.get(S),$=i.get(v);S.addEventListener("dispose",G),S.isWebGLMultipleRenderTargets!==!0&&($.__webglTexture===void 0&&($.__webglTexture=n.createTexture()),$.__version=v.version,o.memory.textures++);const Z=S.isWebGLCubeRenderTarget===!0,J=S.isWebGLMultipleRenderTargets===!0,me=p(S)||a;if(Z){U.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(a&&v.mipmaps&&v.mipmaps.length>0){U.__webglFramebuffer[oe]=[];for(let de=0;de<v.mipmaps.length;de++)U.__webglFramebuffer[oe][de]=n.createFramebuffer()}else U.__webglFramebuffer[oe]=n.createFramebuffer()}else{if(a&&v.mipmaps&&v.mipmaps.length>0){U.__webglFramebuffer=[];for(let oe=0;oe<v.mipmaps.length;oe++)U.__webglFramebuffer[oe]=n.createFramebuffer()}else U.__webglFramebuffer=n.createFramebuffer();if(J)if(r.drawBuffers){const oe=S.texture;for(let de=0,be=oe.length;de<be;de++){const He=i.get(oe[de]);He.__webglTexture===void 0&&(He.__webglTexture=n.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&S.samples>0&&pe(S)===!1){const oe=J?v:[v];U.__webglMultisampledFramebuffer=n.createFramebuffer(),U.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let de=0;de<oe.length;de++){const be=oe[de];U.__webglColorRenderbuffer[de]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,U.__webglColorRenderbuffer[de]);const He=s.convert(be.format,be.colorSpace),j=s.convert(be.type),tt=w(be.internalFormat,He,j,be.colorSpace,S.isXRRenderTarget===!0),qe=Pe(S);n.renderbufferStorageMultisample(n.RENDERBUFFER,qe,tt,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.RENDERBUFFER,U.__webglColorRenderbuffer[de])}n.bindRenderbuffer(n.RENDERBUFFER,null),S.depthBuffer&&(U.__webglDepthRenderbuffer=n.createRenderbuffer(),Ue(U.__webglDepthRenderbuffer,S,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Z){t.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture),H(n.TEXTURE_CUBE_MAP,v,me);for(let oe=0;oe<6;oe++)if(a&&v.mipmaps&&v.mipmaps.length>0)for(let de=0;de<v.mipmaps.length;de++)_e(U.__webglFramebuffer[oe][de],S,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,de);else _e(U.__webglFramebuffer[oe],S,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);T(v,me)&&y(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(J){const oe=S.texture;for(let de=0,be=oe.length;de<be;de++){const He=oe[de],j=i.get(He);t.bindTexture(n.TEXTURE_2D,j.__webglTexture),H(n.TEXTURE_2D,He,me),_e(U.__webglFramebuffer,S,He,n.COLOR_ATTACHMENT0+de,n.TEXTURE_2D,0),T(He,me)&&y(n.TEXTURE_2D)}t.unbindTexture()}else{let oe=n.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(a?oe=S.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(oe,$.__webglTexture),H(oe,v,me),a&&v.mipmaps&&v.mipmaps.length>0)for(let de=0;de<v.mipmaps.length;de++)_e(U.__webglFramebuffer[de],S,v,n.COLOR_ATTACHMENT0,oe,de);else _e(U.__webglFramebuffer,S,v,n.COLOR_ATTACHMENT0,oe,0);T(v,me)&&y(oe),t.unbindTexture()}S.depthBuffer&&we(S)}function It(S){const v=p(S)||a,U=S.isWebGLMultipleRenderTargets===!0?S.texture:[S.texture];for(let $=0,Z=U.length;$<Z;$++){const J=U[$];if(T(J,v)){const me=S.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,oe=i.get(J).__webglTexture;t.bindTexture(me,oe),y(me),t.unbindTexture()}}}function Se(S){if(a&&S.samples>0&&pe(S)===!1){const v=S.isWebGLMultipleRenderTargets?S.texture:[S.texture],U=S.width,$=S.height;let Z=n.COLOR_BUFFER_BIT;const J=[],me=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,oe=i.get(S),de=S.isWebGLMultipleRenderTargets===!0;if(de)for(let be=0;be<v.length;be++)t.bindFramebuffer(n.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,oe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,oe.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,oe.__webglFramebuffer);for(let be=0;be<v.length;be++){J.push(n.COLOR_ATTACHMENT0+be),S.depthBuffer&&J.push(me);const He=oe.__ignoreDepthValues!==void 0?oe.__ignoreDepthValues:!1;if(He===!1&&(S.depthBuffer&&(Z|=n.DEPTH_BUFFER_BIT),S.stencilBuffer&&(Z|=n.STENCIL_BUFFER_BIT)),de&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,oe.__webglColorRenderbuffer[be]),He===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[me]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[me])),de){const j=i.get(v[be]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,j,0)}n.blitFramebuffer(0,0,U,$,0,0,U,$,Z,n.NEAREST),h&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,J)}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),de)for(let be=0;be<v.length;be++){t.bindFramebuffer(n.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.RENDERBUFFER,oe.__webglColorRenderbuffer[be]);const He=i.get(v[be]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,oe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.TEXTURE_2D,He,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,oe.__webglMultisampledFramebuffer)}}function Pe(S){return Math.min(r.maxSamples,S.samples)}function pe(S){const v=i.get(S);return a&&S.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function ht(S){const v=o.render.frame;d.get(S)!==v&&(d.set(S,v),S.update())}function ze(S,v){const U=S.colorSpace,$=S.format,Z=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||S.format===va||U!==Cn&&U!==en&&(nt.getTransfer(U)===ot?a===!1?e.has("EXT_sRGB")===!0&&$===cn?(S.format=va,S.minFilter=Ke,S.generateMipmaps=!1):v=uc.sRGBToLinear(v):($!==cn||Z!==Vn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",U)),v}this.allocateTextureUnit=C,this.resetTextureUnits=Q,this.setTexture2D=k,this.setTexture2DArray=W,this.setTexture3D=X,this.setTextureCube=Y,this.rebindTextures=Je,this.setupRenderTarget=I,this.updateRenderTargetMipmap=It,this.updateMultisampleRenderTarget=Se,this.setupDepthRenderbuffer=we,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=pe}function l0(n,e,t){const i=t.isWebGL2;function r(s,o=en){let a;const l=nt.getTransfer(o);if(s===Vn)return n.UNSIGNED_BYTE;if(s===ic)return n.UNSIGNED_SHORT_4_4_4_4;if(s===rc)return n.UNSIGNED_SHORT_5_5_5_1;if(s===kh)return n.BYTE;if(s===Vh)return n.SHORT;if(s===Ha)return n.UNSIGNED_SHORT;if(s===nc)return n.INT;if(s===On)return n.UNSIGNED_INT;if(s===Bn)return n.FLOAT;if(s===fr)return i?n.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(s===Wh)return n.ALPHA;if(s===cn)return n.RGBA;if(s===Xh)return n.LUMINANCE;if(s===Yh)return n.LUMINANCE_ALPHA;if(s===ci)return n.DEPTH_COMPONENT;if(s===Xi)return n.DEPTH_STENCIL;if(s===va)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(s===qh)return n.RED;if(s===sc)return n.RED_INTEGER;if(s===Kh)return n.RG;if(s===ac)return n.RG_INTEGER;if(s===oc)return n.RGBA_INTEGER;if(s===As||s===Rs||s===Cs||s===Ps)if(l===ot)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(s===As)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Rs)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Cs)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Ps)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(s===As)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Rs)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Cs)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Ps)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===mo||s===go||s===_o||s===vo)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(s===mo)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===go)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===_o)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===vo)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===lc)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(s===xo||s===Mo)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(s===xo)return l===ot?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(s===Mo)return l===ot?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===So||s===yo||s===Eo||s===To||s===bo||s===wo||s===Ao||s===Ro||s===Co||s===Po||s===Lo||s===Io||s===Do||s===Uo)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(s===So)return l===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===yo)return l===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===Eo)return l===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===To)return l===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===bo)return l===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===wo)return l===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===Ao)return l===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===Ro)return l===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===Co)return l===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===Po)return l===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===Lo)return l===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Io)return l===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Do)return l===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Uo)return l===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Ls||s===No||s===Fo)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(s===Ls)return l===ot?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===No)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===Fo)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===jh||s===Oo||s===Bo||s===Go)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(s===Ls)return a.COMPRESSED_RED_RGTC1_EXT;if(s===Oo)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Bo)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Go)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===li?i?n.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):n[s]!==void 0?n[s]:null}return{convert:r}}class c0 extends on{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Xr extends Lt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const h0={type:"move"};class na{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){o=!0;for(const _ of e.hand.values()){const p=t.getJointPose(_,i),u=this._getHandJoint(h,_);p!==null&&(u.matrix.fromArray(p.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=p.radius),u.visible=p!==null}const d=h.joints["index-finger-tip"],f=h.joints["thumb-tip"],c=d.position.distanceTo(f.position),m=.02,g=.005;h.inputState.pinching&&c>m+g?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&c<=m-g&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(h0)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Xr;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class d0 extends qi{constructor(e,t){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,h=null,d=null,f=null,c=null,m=null,g=null;const _=t.getContextAttributes();let p=null,u=null;const T=[],y=[],w=new Qe;let P=null;const R=new on;R.layers.enable(1),R.viewport=new bt;const b=new on;b.layers.enable(2),b.viewport=new bt;const G=[R,b],x=new c0;x.layers.enable(1),x.layers.enable(2);let E=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let K=T[H];return K===void 0&&(K=new na,T[H]=K),K.getTargetRaySpace()},this.getControllerGrip=function(H){let K=T[H];return K===void 0&&(K=new na,T[H]=K),K.getGripSpace()},this.getHand=function(H){let K=T[H];return K===void 0&&(K=new na,T[H]=K),K.getHandSpace()};function V(H){const K=y.indexOf(H.inputSource);if(K===-1)return;const le=T[K];le!==void 0&&(le.update(H.inputSource,H.frame,h||o),le.dispatchEvent({type:H.type,data:H.inputSource}))}function Q(){r.removeEventListener("select",V),r.removeEventListener("selectstart",V),r.removeEventListener("selectend",V),r.removeEventListener("squeeze",V),r.removeEventListener("squeezestart",V),r.removeEventListener("squeezeend",V),r.removeEventListener("end",Q),r.removeEventListener("inputsourceschange",C);for(let H=0;H<T.length;H++){const K=y[H];K!==null&&(y[H]=null,T[H].disconnect(K))}E=null,z=null,e.setRenderTarget(p),m=null,c=null,f=null,r=null,u=null,te.stop(),i.isPresenting=!1,e.setPixelRatio(P),e.setSize(w.width,w.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){s=H,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){a=H,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(H){h=H},this.getBaseLayer=function(){return c!==null?c:m},this.getBinding=function(){return f},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(H){if(r=H,r!==null){if(p=e.getRenderTarget(),r.addEventListener("select",V),r.addEventListener("selectstart",V),r.addEventListener("selectend",V),r.addEventListener("squeeze",V),r.addEventListener("squeezestart",V),r.addEventListener("squeezeend",V),r.addEventListener("end",Q),r.addEventListener("inputsourceschange",C),_.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(w),r.renderState.layers===void 0||e.capabilities.isWebGL2===!1){const K={antialias:r.renderState.layers===void 0?_.antialias:!0,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,t,K),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),u=new ui(m.framebufferWidth,m.framebufferHeight,{format:cn,type:Vn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil})}else{let K=null,le=null,ve=null;_.depth&&(ve=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,K=_.stencil?Xi:ci,le=_.stencil?li:On);const _e={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:s};f=new XRWebGLBinding(r,t),c=f.createProjectionLayer(_e),r.updateRenderState({layers:[c]}),e.setPixelRatio(1),e.setSize(c.textureWidth,c.textureHeight,!1),u=new ui(c.textureWidth,c.textureHeight,{format:cn,type:Vn,depthTexture:new Tc(c.textureWidth,c.textureHeight,le,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0});const Ue=e.properties.get(u);Ue.__ignoreDepthValues=c.ignoreDepthValues}u.isXRRenderTarget=!0,this.setFoveation(l),h=null,o=await r.requestReferenceSpace(a),te.setContext(r),te.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode};function C(H){for(let K=0;K<H.removed.length;K++){const le=H.removed[K],ve=y.indexOf(le);ve>=0&&(y[ve]=null,T[ve].disconnect(le))}for(let K=0;K<H.added.length;K++){const le=H.added[K];let ve=y.indexOf(le);if(ve===-1){for(let Ue=0;Ue<T.length;Ue++)if(Ue>=y.length){y.push(le),ve=Ue;break}else if(y[Ue]===null){y[Ue]=le,ve=Ue;break}if(ve===-1)break}const _e=T[ve];_e&&_e.connect(le)}}const N=new O,k=new O;function W(H,K,le){N.setFromMatrixPosition(K.matrixWorld),k.setFromMatrixPosition(le.matrixWorld);const ve=N.distanceTo(k),_e=K.projectionMatrix.elements,Ue=le.projectionMatrix.elements,Oe=_e[14]/(_e[10]-1),we=_e[14]/(_e[10]+1),Je=(_e[9]+1)/_e[5],I=(_e[9]-1)/_e[5],It=(_e[8]-1)/_e[0],Se=(Ue[8]+1)/Ue[0],Pe=Oe*It,pe=Oe*Se,ht=ve/(-It+Se),ze=ht*-It;K.matrixWorld.decompose(H.position,H.quaternion,H.scale),H.translateX(ze),H.translateZ(ht),H.matrixWorld.compose(H.position,H.quaternion,H.scale),H.matrixWorldInverse.copy(H.matrixWorld).invert();const S=Oe+ht,v=we+ht,U=Pe-ze,$=pe+(ve-ze),Z=Je*we/v*S,J=I*we/v*S;H.projectionMatrix.makePerspective(U,$,Z,J,S,v),H.projectionMatrixInverse.copy(H.projectionMatrix).invert()}function X(H,K){K===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(K.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(r===null)return;x.near=b.near=R.near=H.near,x.far=b.far=R.far=H.far,(E!==x.near||z!==x.far)&&(r.updateRenderState({depthNear:x.near,depthFar:x.far}),E=x.near,z=x.far);const K=H.parent,le=x.cameras;X(x,K);for(let ve=0;ve<le.length;ve++)X(le[ve],K);le.length===2?W(x,R,b):x.projectionMatrix.copy(R.projectionMatrix),Y(H,x,K)};function Y(H,K,le){le===null?H.matrix.copy(K.matrixWorld):(H.matrix.copy(le.matrixWorld),H.matrix.invert(),H.matrix.multiply(K.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(K.projectionMatrix),H.projectionMatrixInverse.copy(K.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=xa*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(c===null&&m===null))return l},this.setFoveation=function(H){l=H,c!==null&&(c.fixedFoveation=H),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=H)};let q=null;function ee(H,K){if(d=K.getViewerPose(h||o),g=K,d!==null){const le=d.views;m!==null&&(e.setRenderTargetFramebuffer(u,m.framebuffer),e.setRenderTarget(u));let ve=!1;le.length!==x.cameras.length&&(x.cameras.length=0,ve=!0);for(let _e=0;_e<le.length;_e++){const Ue=le[_e];let Oe=null;if(m!==null)Oe=m.getViewport(Ue);else{const Je=f.getViewSubImage(c,Ue);Oe=Je.viewport,_e===0&&(e.setRenderTargetTextures(u,Je.colorTexture,c.ignoreDepthValues?void 0:Je.depthStencilTexture),e.setRenderTarget(u))}let we=G[_e];we===void 0&&(we=new on,we.layers.enable(_e),we.viewport=new bt,G[_e]=we),we.matrix.fromArray(Ue.transform.matrix),we.matrix.decompose(we.position,we.quaternion,we.scale),we.projectionMatrix.fromArray(Ue.projectionMatrix),we.projectionMatrixInverse.copy(we.projectionMatrix).invert(),we.viewport.set(Oe.x,Oe.y,Oe.width,Oe.height),_e===0&&(x.matrix.copy(we.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),ve===!0&&x.cameras.push(we)}}for(let le=0;le<T.length;le++){const ve=y[le],_e=T[le];ve!==null&&_e!==void 0&&_e.update(ve,K,h||o)}q&&q(H,K),K.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:K}),g=null}const te=new Ec;te.setAnimationLoop(ee),this.setAnimationLoop=function(H){q=H},this.dispose=function(){}}}function f0(n,e){function t(p,u){p.matrixAutoUpdate===!0&&p.updateMatrix(),u.value.copy(p.matrix)}function i(p,u){u.color.getRGB(p.fogColor.value,Mc(n)),u.isFog?(p.fogNear.value=u.near,p.fogFar.value=u.far):u.isFogExp2&&(p.fogDensity.value=u.density)}function r(p,u,T,y,w){u.isMeshBasicMaterial||u.isMeshLambertMaterial?s(p,u):u.isMeshToonMaterial?(s(p,u),f(p,u)):u.isMeshPhongMaterial?(s(p,u),d(p,u)):u.isMeshStandardMaterial?(s(p,u),c(p,u),u.isMeshPhysicalMaterial&&m(p,u,w)):u.isMeshMatcapMaterial?(s(p,u),g(p,u)):u.isMeshDepthMaterial?s(p,u):u.isMeshDistanceMaterial?(s(p,u),_(p,u)):u.isMeshNormalMaterial?s(p,u):u.isLineBasicMaterial?(o(p,u),u.isLineDashedMaterial&&a(p,u)):u.isPointsMaterial?l(p,u,T,y):u.isSpriteMaterial?h(p,u):u.isShadowMaterial?(p.color.value.copy(u.color),p.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function s(p,u){p.opacity.value=u.opacity,u.color&&p.diffuse.value.copy(u.color),u.emissive&&p.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(p.map.value=u.map,t(u.map,p.mapTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,t(u.alphaMap,p.alphaMapTransform)),u.bumpMap&&(p.bumpMap.value=u.bumpMap,t(u.bumpMap,p.bumpMapTransform),p.bumpScale.value=u.bumpScale,u.side===kt&&(p.bumpScale.value*=-1)),u.normalMap&&(p.normalMap.value=u.normalMap,t(u.normalMap,p.normalMapTransform),p.normalScale.value.copy(u.normalScale),u.side===kt&&p.normalScale.value.negate()),u.displacementMap&&(p.displacementMap.value=u.displacementMap,t(u.displacementMap,p.displacementMapTransform),p.displacementScale.value=u.displacementScale,p.displacementBias.value=u.displacementBias),u.emissiveMap&&(p.emissiveMap.value=u.emissiveMap,t(u.emissiveMap,p.emissiveMapTransform)),u.specularMap&&(p.specularMap.value=u.specularMap,t(u.specularMap,p.specularMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest);const T=e.get(u).envMap;if(T&&(p.envMap.value=T,p.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=u.reflectivity,p.ior.value=u.ior,p.refractionRatio.value=u.refractionRatio),u.lightMap){p.lightMap.value=u.lightMap;const y=n._useLegacyLights===!0?Math.PI:1;p.lightMapIntensity.value=u.lightMapIntensity*y,t(u.lightMap,p.lightMapTransform)}u.aoMap&&(p.aoMap.value=u.aoMap,p.aoMapIntensity.value=u.aoMapIntensity,t(u.aoMap,p.aoMapTransform))}function o(p,u){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,u.map&&(p.map.value=u.map,t(u.map,p.mapTransform))}function a(p,u){p.dashSize.value=u.dashSize,p.totalSize.value=u.dashSize+u.gapSize,p.scale.value=u.scale}function l(p,u,T,y){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,p.size.value=u.size*T,p.scale.value=y*.5,u.map&&(p.map.value=u.map,t(u.map,p.uvTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,t(u.alphaMap,p.alphaMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest)}function h(p,u){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,p.rotation.value=u.rotation,u.map&&(p.map.value=u.map,t(u.map,p.mapTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,t(u.alphaMap,p.alphaMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest)}function d(p,u){p.specular.value.copy(u.specular),p.shininess.value=Math.max(u.shininess,1e-4)}function f(p,u){u.gradientMap&&(p.gradientMap.value=u.gradientMap)}function c(p,u){p.metalness.value=u.metalness,u.metalnessMap&&(p.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,p.metalnessMapTransform)),p.roughness.value=u.roughness,u.roughnessMap&&(p.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,p.roughnessMapTransform)),e.get(u).envMap&&(p.envMapIntensity.value=u.envMapIntensity)}function m(p,u,T){p.ior.value=u.ior,u.sheen>0&&(p.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),p.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(p.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,p.sheenColorMapTransform)),u.sheenRoughnessMap&&(p.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,p.sheenRoughnessMapTransform))),u.clearcoat>0&&(p.clearcoat.value=u.clearcoat,p.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(p.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,p.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(p.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===kt&&p.clearcoatNormalScale.value.negate())),u.iridescence>0&&(p.iridescence.value=u.iridescence,p.iridescenceIOR.value=u.iridescenceIOR,p.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(p.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,p.iridescenceMapTransform)),u.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),u.transmission>0&&(p.transmission.value=u.transmission,p.transmissionSamplerMap.value=T.texture,p.transmissionSamplerSize.value.set(T.width,T.height),u.transmissionMap&&(p.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,p.transmissionMapTransform)),p.thickness.value=u.thickness,u.thicknessMap&&(p.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=u.attenuationDistance,p.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(p.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(p.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=u.specularIntensity,p.specularColor.value.copy(u.specularColor),u.specularColorMap&&(p.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,p.specularColorMapTransform)),u.specularIntensityMap&&(p.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,u){u.matcap&&(p.matcap.value=u.matcap)}function _(p,u){const T=e.get(u).light;p.referencePosition.value.setFromMatrixPosition(T.matrixWorld),p.nearDistance.value=T.shadow.camera.near,p.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function u0(n,e,t,i){let r={},s={},o=[];const a=t.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(T,y){const w=y.program;i.uniformBlockBinding(T,w)}function h(T,y){let w=r[T.id];w===void 0&&(g(T),w=d(T),r[T.id]=w,T.addEventListener("dispose",p));const P=y.program;i.updateUBOMapping(T,P);const R=e.render.frame;s[T.id]!==R&&(c(T),s[T.id]=R)}function d(T){const y=f();T.__bindingPointIndex=y;const w=n.createBuffer(),P=T.__size,R=T.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,P,R),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,w),w}function f(){for(let T=0;T<a;T++)if(o.indexOf(T)===-1)return o.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function c(T){const y=r[T.id],w=T.uniforms,P=T.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let R=0,b=w.length;R<b;R++){const G=Array.isArray(w[R])?w[R]:[w[R]];for(let x=0,E=G.length;x<E;x++){const z=G[x];if(m(z,R,x,P)===!0){const V=z.__offset,Q=Array.isArray(z.value)?z.value:[z.value];let C=0;for(let N=0;N<Q.length;N++){const k=Q[N],W=_(k);typeof k=="number"||typeof k=="boolean"?(z.__data[0]=k,n.bufferSubData(n.UNIFORM_BUFFER,V+C,z.__data)):k.isMatrix3?(z.__data[0]=k.elements[0],z.__data[1]=k.elements[1],z.__data[2]=k.elements[2],z.__data[3]=0,z.__data[4]=k.elements[3],z.__data[5]=k.elements[4],z.__data[6]=k.elements[5],z.__data[7]=0,z.__data[8]=k.elements[6],z.__data[9]=k.elements[7],z.__data[10]=k.elements[8],z.__data[11]=0):(k.toArray(z.__data,C),C+=W.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,V,z.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(T,y,w,P){const R=T.value,b=y+"_"+w;if(P[b]===void 0)return typeof R=="number"||typeof R=="boolean"?P[b]=R:P[b]=R.clone(),!0;{const G=P[b];if(typeof R=="number"||typeof R=="boolean"){if(G!==R)return P[b]=R,!0}else if(G.equals(R)===!1)return G.copy(R),!0}return!1}function g(T){const y=T.uniforms;let w=0;const P=16;for(let b=0,G=y.length;b<G;b++){const x=Array.isArray(y[b])?y[b]:[y[b]];for(let E=0,z=x.length;E<z;E++){const V=x[E],Q=Array.isArray(V.value)?V.value:[V.value];for(let C=0,N=Q.length;C<N;C++){const k=Q[C],W=_(k),X=w%P;X!==0&&P-X<W.boundary&&(w+=P-X),V.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=w,w+=W.storage}}}const R=w%P;return R>0&&(w+=P-R),T.__size=w,T.__cache={},this}function _(T){const y={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(y.boundary=4,y.storage=4):T.isVector2?(y.boundary=8,y.storage=8):T.isVector3||T.isColor?(y.boundary=16,y.storage=12):T.isVector4?(y.boundary=16,y.storage=16):T.isMatrix3?(y.boundary=48,y.storage=48):T.isMatrix4?(y.boundary=64,y.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),y}function p(T){const y=T.target;y.removeEventListener("dispose",p);const w=o.indexOf(y.__bindingPointIndex);o.splice(w,1),n.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function u(){for(const T in r)n.deleteBuffer(r[T]);o=[],r={},s={}}return{bind:l,update:h,dispose:u}}class Pc{constructor(e={}){const{canvas:t=od(),context:i=null,depth:r=!0,stencil:s=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:f=!1}=e;this.isWebGLRenderer=!0;let c;i!==null?c=i.getContextAttributes().alpha:c=o;const m=new Uint32Array(4),g=new Int32Array(4);let _=null,p=null;const u=[],T=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=je,this._useLegacyLights=!1,this.toneMapping=Rn,this.toneMappingExposure=1;const y=this;let w=!1,P=0,R=0,b=null,G=-1,x=null;const E=new bt,z=new bt;let V=null;const Q=new Te(0);let C=0,N=t.width,k=t.height,W=1,X=null,Y=null;const q=new bt(0,0,N,k),ee=new bt(0,0,N,k);let te=!1;const H=new Wa;let K=!1,le=!1,ve=null;const _e=new vt,Ue=new Qe,Oe=new O,we={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Je(){return b===null?W:1}let I=i;function It(M,L){for(let F=0;F<M.length;F++){const B=M[F],D=t.getContext(B,L);if(D!==null)return D}return null}try{const M={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:d,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ga}`),t.addEventListener("webglcontextlost",ne,!1),t.addEventListener("webglcontextrestored",A,!1),t.addEventListener("webglcontextcreationerror",se,!1),I===null){const L=["webgl2","webgl","experimental-webgl"];if(y.isWebGL1Renderer===!0&&L.shift(),I=It(L,M),I===null)throw It(L)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&I instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),I.getShaderPrecisionFormat===void 0&&(I.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let Se,Pe,pe,ht,ze,S,v,U,$,Z,J,me,oe,de,be,He,j,tt,qe,Ce,xe,fe,Be,et;function ft(){Se=new Ep(I),Pe=new _p(I,Se,e),Se.init(Pe),fe=new l0(I,Se,Pe),pe=new a0(I,Se,Pe),ht=new wp(I),ze=new Ym,S=new o0(I,Se,pe,ze,Pe,fe,ht),v=new xp(y),U=new yp(y),$=new Dd(I,Pe),Be=new mp(I,Se,$,Pe),Z=new Tp(I,$,ht,Be),J=new Pp(I,Z,$,ht),qe=new Cp(I,Pe,S),He=new vp(ze),me=new Xm(y,v,U,Se,Pe,Be,He),oe=new f0(y,ze),de=new Km,be=new e0(Se,Pe),tt=new pp(y,v,U,pe,J,c,l),j=new s0(y,J,Pe),et=new u0(I,ht,Pe,pe),Ce=new gp(I,Se,ht,Pe),xe=new bp(I,Se,ht,Pe),ht.programs=me.programs,y.capabilities=Pe,y.extensions=Se,y.properties=ze,y.renderLists=de,y.shadowMap=j,y.state=pe,y.info=ht}ft();const We=new d0(y,I);this.xr=We,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const M=Se.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){const M=Se.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(M){M!==void 0&&(W=M,this.setSize(N,k,!1))},this.getSize=function(M){return M.set(N,k)},this.setSize=function(M,L,F=!0){if(We.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=M,k=L,t.width=Math.floor(M*W),t.height=Math.floor(L*W),F===!0&&(t.style.width=M+"px",t.style.height=L+"px"),this.setViewport(0,0,M,L)},this.getDrawingBufferSize=function(M){return M.set(N*W,k*W).floor()},this.setDrawingBufferSize=function(M,L,F){N=M,k=L,W=F,t.width=Math.floor(M*F),t.height=Math.floor(L*F),this.setViewport(0,0,M,L)},this.getCurrentViewport=function(M){return M.copy(E)},this.getViewport=function(M){return M.copy(q)},this.setViewport=function(M,L,F,B){M.isVector4?q.set(M.x,M.y,M.z,M.w):q.set(M,L,F,B),pe.viewport(E.copy(q).multiplyScalar(W).floor())},this.getScissor=function(M){return M.copy(ee)},this.setScissor=function(M,L,F,B){M.isVector4?ee.set(M.x,M.y,M.z,M.w):ee.set(M,L,F,B),pe.scissor(z.copy(ee).multiplyScalar(W).floor())},this.getScissorTest=function(){return te},this.setScissorTest=function(M){pe.setScissorTest(te=M)},this.setOpaqueSort=function(M){X=M},this.setTransparentSort=function(M){Y=M},this.getClearColor=function(M){return M.copy(tt.getClearColor())},this.setClearColor=function(){tt.setClearColor.apply(tt,arguments)},this.getClearAlpha=function(){return tt.getClearAlpha()},this.setClearAlpha=function(){tt.setClearAlpha.apply(tt,arguments)},this.clear=function(M=!0,L=!0,F=!0){let B=0;if(M){let D=!1;if(b!==null){const ce=b.texture.format;D=ce===oc||ce===ac||ce===sc}if(D){const ce=b.texture.type,ge=ce===Vn||ce===On||ce===Ha||ce===li||ce===ic||ce===rc,Ee=tt.getClearColor(),Re=tt.getClearAlpha(),ke=Ee.r,Le=Ee.g,Ne=Ee.b;ge?(m[0]=ke,m[1]=Le,m[2]=Ne,m[3]=Re,I.clearBufferuiv(I.COLOR,0,m)):(g[0]=ke,g[1]=Le,g[2]=Ne,g[3]=Re,I.clearBufferiv(I.COLOR,0,g))}else B|=I.COLOR_BUFFER_BIT}L&&(B|=I.DEPTH_BUFFER_BIT),F&&(B|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ne,!1),t.removeEventListener("webglcontextrestored",A,!1),t.removeEventListener("webglcontextcreationerror",se,!1),de.dispose(),be.dispose(),ze.dispose(),v.dispose(),U.dispose(),J.dispose(),Be.dispose(),et.dispose(),me.dispose(),We.dispose(),We.removeEventListener("sessionstart",Dt),We.removeEventListener("sessionend",at),ve&&(ve.dispose(),ve=null),Ut.stop()};function ne(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function A(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;const M=ht.autoReset,L=j.enabled,F=j.autoUpdate,B=j.needsUpdate,D=j.type;ft(),ht.autoReset=M,j.enabled=L,j.autoUpdate=F,j.needsUpdate=B,j.type=D}function se(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function ae(M){const L=M.target;L.removeEventListener("dispose",ae),Ae(L)}function Ae(M){ye(M),ze.remove(M)}function ye(M){const L=ze.get(M).programs;L!==void 0&&(L.forEach(function(F){me.releaseProgram(F)}),M.isShaderMaterial&&me.releaseShaderCache(M))}this.renderBufferDirect=function(M,L,F,B,D,ce){L===null&&(L=we);const ge=D.isMesh&&D.matrixWorld.determinant()<0,Ee=ih(M,L,F,B,D);pe.setMaterial(B,ge);let Re=F.index,ke=1;if(B.wireframe===!0){if(Re=Z.getWireframeAttribute(F),Re===void 0)return;ke=2}const Le=F.drawRange,Ne=F.attributes.position;let gt=Le.start*ke,Vt=(Le.start+Le.count)*ke;ce!==null&&(gt=Math.max(gt,ce.start*ke),Vt=Math.min(Vt,(ce.start+ce.count)*ke)),Re!==null?(gt=Math.max(gt,0),Vt=Math.min(Vt,Re.count)):Ne!=null&&(gt=Math.max(gt,0),Vt=Math.min(Vt,Ne.count));const yt=Vt-gt;if(yt<0||yt===1/0)return;Be.setup(D,B,Ee,F,Re);let _n,dt=Ce;if(Re!==null&&(_n=$.get(Re),dt=xe,dt.setIndex(_n)),D.isMesh)B.wireframe===!0?(pe.setLineWidth(B.wireframeLinewidth*Je()),dt.setMode(I.LINES)):dt.setMode(I.TRIANGLES);else if(D.isLine){let Xe=B.linewidth;Xe===void 0&&(Xe=1),pe.setLineWidth(Xe*Je()),D.isLineSegments?dt.setMode(I.LINES):D.isLineLoop?dt.setMode(I.LINE_LOOP):dt.setMode(I.LINE_STRIP)}else D.isPoints?dt.setMode(I.POINTS):D.isSprite&&dt.setMode(I.TRIANGLES);if(D.isBatchedMesh)dt.renderMultiDraw(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount);else if(D.isInstancedMesh)dt.renderInstances(gt,yt,D.count);else if(F.isInstancedBufferGeometry){const Xe=F._maxInstanceCount!==void 0?F._maxInstanceCount:1/0,ys=Math.min(F.instanceCount,Xe);dt.renderInstances(gt,yt,ys)}else dt.render(gt,yt)};function rt(M,L,F){M.transparent===!0&&M.side===Ve&&M.forceSinglePass===!1?(M.side=kt,M.needsUpdate=!0,yr(M,L,F),M.side=Xn,M.needsUpdate=!0,yr(M,L,F),M.side=Ve):yr(M,L,F)}this.compile=function(M,L,F=null){F===null&&(F=M),p=be.get(F),p.init(),T.push(p),F.traverseVisible(function(D){D.isLight&&D.layers.test(L.layers)&&(p.pushLight(D),D.castShadow&&p.pushShadow(D))}),M!==F&&M.traverseVisible(function(D){D.isLight&&D.layers.test(L.layers)&&(p.pushLight(D),D.castShadow&&p.pushShadow(D))}),p.setupLights(y._useLegacyLights);const B=new Set;return M.traverse(function(D){const ce=D.material;if(ce)if(Array.isArray(ce))for(let ge=0;ge<ce.length;ge++){const Ee=ce[ge];rt(Ee,F,D),B.add(Ee)}else rt(ce,F,D),B.add(ce)}),T.pop(),p=null,B},this.compileAsync=function(M,L,F=null){const B=this.compile(M,L,F);return new Promise(D=>{function ce(){if(B.forEach(function(ge){ze.get(ge).currentProgram.isReady()&&B.delete(ge)}),B.size===0){D(M);return}setTimeout(ce,10)}Se.get("KHR_parallel_shader_compile")!==null?ce():setTimeout(ce,10)})};let st=null;function St(M){st&&st(M)}function Dt(){Ut.stop()}function at(){Ut.start()}const Ut=new Ec;Ut.setAnimationLoop(St),typeof self<"u"&&Ut.setContext(self),this.setAnimationLoop=function(M){st=M,We.setAnimationLoop(M),M===null?Ut.stop():Ut.start()},We.addEventListener("sessionstart",Dt),We.addEventListener("sessionend",at),this.render=function(M,L){if(L!==void 0&&L.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),We.enabled===!0&&We.isPresenting===!0&&(We.cameraAutoUpdate===!0&&We.updateCamera(L),L=We.getCamera()),M.isScene===!0&&M.onBeforeRender(y,M,L,b),p=be.get(M,T.length),p.init(),T.push(p),_e.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),H.setFromProjectionMatrix(_e),le=this.localClippingEnabled,K=He.init(this.clippingPlanes,le),_=de.get(M,u.length),_.init(),u.push(_),dn(M,L,0,y.sortObjects),_.finish(),y.sortObjects===!0&&_.sort(X,Y),this.info.render.frame++,K===!0&&He.beginShadows();const F=p.state.shadowsArray;if(j.render(F,M,L),K===!0&&He.endShadows(),this.info.autoReset===!0&&this.info.reset(),tt.render(_,M),p.setupLights(y._useLegacyLights),L.isArrayCamera){const B=L.cameras;for(let D=0,ce=B.length;D<ce;D++){const ge=B[D];no(_,M,ge,ge.viewport)}}else no(_,M,L);b!==null&&(S.updateMultisampleRenderTarget(b),S.updateRenderTargetMipmap(b)),M.isScene===!0&&M.onAfterRender(y,M,L),Be.resetDefaultState(),G=-1,x=null,T.pop(),T.length>0?p=T[T.length-1]:p=null,u.pop(),u.length>0?_=u[u.length-1]:_=null};function dn(M,L,F,B){if(M.visible===!1)return;if(M.layers.test(L.layers)){if(M.isGroup)F=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(L);else if(M.isLight)p.pushLight(M),M.castShadow&&p.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||H.intersectsSprite(M)){B&&Oe.setFromMatrixPosition(M.matrixWorld).applyMatrix4(_e);const ge=J.update(M),Ee=M.material;Ee.visible&&_.push(M,ge,Ee,F,Oe.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||H.intersectsObject(M))){const ge=J.update(M),Ee=M.material;if(B&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Oe.copy(M.boundingSphere.center)):(ge.boundingSphere===null&&ge.computeBoundingSphere(),Oe.copy(ge.boundingSphere.center)),Oe.applyMatrix4(M.matrixWorld).applyMatrix4(_e)),Array.isArray(Ee)){const Re=ge.groups;for(let ke=0,Le=Re.length;ke<Le;ke++){const Ne=Re[ke],gt=Ee[Ne.materialIndex];gt&&gt.visible&&_.push(M,ge,gt,F,Oe.z,Ne)}}else Ee.visible&&_.push(M,ge,Ee,F,Oe.z,null)}}const ce=M.children;for(let ge=0,Ee=ce.length;ge<Ee;ge++)dn(ce[ge],L,F,B)}function no(M,L,F,B){const D=M.opaque,ce=M.transmissive,ge=M.transparent;p.setupLightsView(F),K===!0&&He.setGlobalState(y.clippingPlanes,F),ce.length>0&&nh(D,ce,L,F),B&&pe.viewport(E.copy(B)),D.length>0&&Sr(D,L,F),ce.length>0&&Sr(ce,L,F),ge.length>0&&Sr(ge,L,F),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function nh(M,L,F,B){if((F.isScene===!0?F.overrideMaterial:null)!==null)return;const ce=Pe.isWebGL2;ve===null&&(ve=new ui(1,1,{generateMipmaps:!0,type:Se.has("EXT_color_buffer_half_float")?fr:Vn,minFilter:Wi,samples:ce?4:0})),y.getDrawingBufferSize(Ue),ce?ve.setSize(Ue.x,Ue.y):ve.setSize(Ma(Ue.x),Ma(Ue.y));const ge=y.getRenderTarget();y.setRenderTarget(ve),y.getClearColor(Q),C=y.getClearAlpha(),C<1&&y.setClearColor(16777215,.5),y.clear();const Ee=y.toneMapping;y.toneMapping=Rn,Sr(M,F,B),S.updateMultisampleRenderTarget(ve),S.updateRenderTargetMipmap(ve);let Re=!1;for(let ke=0,Le=L.length;ke<Le;ke++){const Ne=L[ke],gt=Ne.object,Vt=Ne.geometry,yt=Ne.material,_n=Ne.group;if(yt.side===Ve&&gt.layers.test(B.layers)){const dt=yt.side;yt.side=kt,yt.needsUpdate=!0,io(gt,F,B,Vt,yt,_n),yt.side=dt,yt.needsUpdate=!0,Re=!0}}Re===!0&&(S.updateMultisampleRenderTarget(ve),S.updateRenderTargetMipmap(ve)),y.setRenderTarget(ge),y.setClearColor(Q,C),y.toneMapping=Ee}function Sr(M,L,F){const B=L.isScene===!0?L.overrideMaterial:null;for(let D=0,ce=M.length;D<ce;D++){const ge=M[D],Ee=ge.object,Re=ge.geometry,ke=B===null?ge.material:B,Le=ge.group;Ee.layers.test(F.layers)&&io(Ee,L,F,Re,ke,Le)}}function io(M,L,F,B,D,ce){M.onBeforeRender(y,L,F,B,D,ce),M.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),D.onBeforeRender(y,L,F,B,M,ce),D.transparent===!0&&D.side===Ve&&D.forceSinglePass===!1?(D.side=kt,D.needsUpdate=!0,y.renderBufferDirect(F,L,B,D,M,ce),D.side=Xn,D.needsUpdate=!0,y.renderBufferDirect(F,L,B,D,M,ce),D.side=Ve):y.renderBufferDirect(F,L,B,D,M,ce),M.onAfterRender(y,L,F,B,D,ce)}function yr(M,L,F){L.isScene!==!0&&(L=we);const B=ze.get(M),D=p.state.lights,ce=p.state.shadowsArray,ge=D.state.version,Ee=me.getParameters(M,D.state,ce,L,F),Re=me.getProgramCacheKey(Ee);let ke=B.programs;B.environment=M.isMeshStandardMaterial?L.environment:null,B.fog=L.fog,B.envMap=(M.isMeshStandardMaterial?U:v).get(M.envMap||B.environment),ke===void 0&&(M.addEventListener("dispose",ae),ke=new Map,B.programs=ke);let Le=ke.get(Re);if(Le!==void 0){if(B.currentProgram===Le&&B.lightsStateVersion===ge)return so(M,Ee),Le}else Ee.uniforms=me.getUniforms(M),M.onBuild(F,Ee,y),M.onBeforeCompile(Ee,y),Le=me.acquireProgram(Ee,Re),ke.set(Re,Le),B.uniforms=Ee.uniforms;const Ne=B.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Ne.clippingPlanes=He.uniform),so(M,Ee),B.needsLights=sh(M),B.lightsStateVersion=ge,B.needsLights&&(Ne.ambientLightColor.value=D.state.ambient,Ne.lightProbe.value=D.state.probe,Ne.directionalLights.value=D.state.directional,Ne.directionalLightShadows.value=D.state.directionalShadow,Ne.spotLights.value=D.state.spot,Ne.spotLightShadows.value=D.state.spotShadow,Ne.rectAreaLights.value=D.state.rectArea,Ne.ltc_1.value=D.state.rectAreaLTC1,Ne.ltc_2.value=D.state.rectAreaLTC2,Ne.pointLights.value=D.state.point,Ne.pointLightShadows.value=D.state.pointShadow,Ne.hemisphereLights.value=D.state.hemi,Ne.directionalShadowMap.value=D.state.directionalShadowMap,Ne.directionalShadowMatrix.value=D.state.directionalShadowMatrix,Ne.spotShadowMap.value=D.state.spotShadowMap,Ne.spotLightMatrix.value=D.state.spotLightMatrix,Ne.spotLightMap.value=D.state.spotLightMap,Ne.pointShadowMap.value=D.state.pointShadowMap,Ne.pointShadowMatrix.value=D.state.pointShadowMatrix),B.currentProgram=Le,B.uniformsList=null,Le}function ro(M){if(M.uniformsList===null){const L=M.currentProgram.getUniforms();M.uniformsList=jr.seqWithValue(L.seq,M.uniforms)}return M.uniformsList}function so(M,L){const F=ze.get(M);F.outputColorSpace=L.outputColorSpace,F.batching=L.batching,F.instancing=L.instancing,F.instancingColor=L.instancingColor,F.skinning=L.skinning,F.morphTargets=L.morphTargets,F.morphNormals=L.morphNormals,F.morphColors=L.morphColors,F.morphTargetsCount=L.morphTargetsCount,F.numClippingPlanes=L.numClippingPlanes,F.numIntersection=L.numClipIntersection,F.vertexAlphas=L.vertexAlphas,F.vertexTangents=L.vertexTangents,F.toneMapping=L.toneMapping}function ih(M,L,F,B,D){L.isScene!==!0&&(L=we),S.resetTextureUnits();const ce=L.fog,ge=B.isMeshStandardMaterial?L.environment:null,Ee=b===null?y.outputColorSpace:b.isXRRenderTarget===!0?b.texture.colorSpace:Cn,Re=(B.isMeshStandardMaterial?U:v).get(B.envMap||ge),ke=B.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,Le=!!F.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),Ne=!!F.morphAttributes.position,gt=!!F.morphAttributes.normal,Vt=!!F.morphAttributes.color;let yt=Rn;B.toneMapped&&(b===null||b.isXRRenderTarget===!0)&&(yt=y.toneMapping);const _n=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,dt=_n!==void 0?_n.length:0,Xe=ze.get(B),ys=p.state.lights;if(K===!0&&(le===!0||M!==x)){const jt=M===x&&B.id===G;He.setState(B,M,jt)}let ut=!1;B.version===Xe.__version?(Xe.needsLights&&Xe.lightsStateVersion!==ys.state.version||Xe.outputColorSpace!==Ee||D.isBatchedMesh&&Xe.batching===!1||!D.isBatchedMesh&&Xe.batching===!0||D.isInstancedMesh&&Xe.instancing===!1||!D.isInstancedMesh&&Xe.instancing===!0||D.isSkinnedMesh&&Xe.skinning===!1||!D.isSkinnedMesh&&Xe.skinning===!0||D.isInstancedMesh&&Xe.instancingColor===!0&&D.instanceColor===null||D.isInstancedMesh&&Xe.instancingColor===!1&&D.instanceColor!==null||Xe.envMap!==Re||B.fog===!0&&Xe.fog!==ce||Xe.numClippingPlanes!==void 0&&(Xe.numClippingPlanes!==He.numPlanes||Xe.numIntersection!==He.numIntersection)||Xe.vertexAlphas!==ke||Xe.vertexTangents!==Le||Xe.morphTargets!==Ne||Xe.morphNormals!==gt||Xe.morphColors!==Vt||Xe.toneMapping!==yt||Pe.isWebGL2===!0&&Xe.morphTargetsCount!==dt)&&(ut=!0):(ut=!0,Xe.__version=B.version);let qn=Xe.currentProgram;ut===!0&&(qn=yr(B,L,D));let ao=!1,Zi=!1,Es=!1;const At=qn.getUniforms(),Kn=Xe.uniforms;if(pe.useProgram(qn.program)&&(ao=!0,Zi=!0,Es=!0),B.id!==G&&(G=B.id,Zi=!0),ao||x!==M){At.setValue(I,"projectionMatrix",M.projectionMatrix),At.setValue(I,"viewMatrix",M.matrixWorldInverse);const jt=At.map.cameraPosition;jt!==void 0&&jt.setValue(I,Oe.setFromMatrixPosition(M.matrixWorld)),Pe.logarithmicDepthBuffer&&At.setValue(I,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&At.setValue(I,"isOrthographic",M.isOrthographicCamera===!0),x!==M&&(x=M,Zi=!0,Es=!0)}if(D.isSkinnedMesh){At.setOptional(I,D,"bindMatrix"),At.setOptional(I,D,"bindMatrixInverse");const jt=D.skeleton;jt&&(Pe.floatVertexTextures?(jt.boneTexture===null&&jt.computeBoneTexture(),At.setValue(I,"boneTexture",jt.boneTexture,S)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}D.isBatchedMesh&&(At.setOptional(I,D,"batchingTexture"),At.setValue(I,"batchingTexture",D._matricesTexture,S));const Ts=F.morphAttributes;if((Ts.position!==void 0||Ts.normal!==void 0||Ts.color!==void 0&&Pe.isWebGL2===!0)&&qe.update(D,F,qn),(Zi||Xe.receiveShadow!==D.receiveShadow)&&(Xe.receiveShadow=D.receiveShadow,At.setValue(I,"receiveShadow",D.receiveShadow)),B.isMeshGouraudMaterial&&B.envMap!==null&&(Kn.envMap.value=Re,Kn.flipEnvMap.value=Re.isCubeTexture&&Re.isRenderTargetTexture===!1?-1:1),Zi&&(At.setValue(I,"toneMappingExposure",y.toneMappingExposure),Xe.needsLights&&rh(Kn,Es),ce&&B.fog===!0&&oe.refreshFogUniforms(Kn,ce),oe.refreshMaterialUniforms(Kn,B,W,k,ve),jr.upload(I,ro(Xe),Kn,S)),B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(jr.upload(I,ro(Xe),Kn,S),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&At.setValue(I,"center",D.center),At.setValue(I,"modelViewMatrix",D.modelViewMatrix),At.setValue(I,"normalMatrix",D.normalMatrix),At.setValue(I,"modelMatrix",D.matrixWorld),B.isShaderMaterial||B.isRawShaderMaterial){const jt=B.uniformsGroups;for(let bs=0,ah=jt.length;bs<ah;bs++)if(Pe.isWebGL2){const oo=jt[bs];et.update(oo,qn),et.bind(oo,qn)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return qn}function rh(M,L){M.ambientLightColor.needsUpdate=L,M.lightProbe.needsUpdate=L,M.directionalLights.needsUpdate=L,M.directionalLightShadows.needsUpdate=L,M.pointLights.needsUpdate=L,M.pointLightShadows.needsUpdate=L,M.spotLights.needsUpdate=L,M.spotLightShadows.needsUpdate=L,M.rectAreaLights.needsUpdate=L,M.hemisphereLights.needsUpdate=L}function sh(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return b},this.setRenderTargetTextures=function(M,L,F){ze.get(M.texture).__webglTexture=L,ze.get(M.depthTexture).__webglTexture=F;const B=ze.get(M);B.__hasExternalTextures=!0,B.__hasExternalTextures&&(B.__autoAllocateDepthBuffer=F===void 0,B.__autoAllocateDepthBuffer||Se.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),B.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(M,L){const F=ze.get(M);F.__webglFramebuffer=L,F.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(M,L=0,F=0){b=M,P=L,R=F;let B=!0,D=null,ce=!1,ge=!1;if(M){const Re=ze.get(M);Re.__useDefaultFramebuffer!==void 0?(pe.bindFramebuffer(I.FRAMEBUFFER,null),B=!1):Re.__webglFramebuffer===void 0?S.setupRenderTarget(M):Re.__hasExternalTextures&&S.rebindTextures(M,ze.get(M.texture).__webglTexture,ze.get(M.depthTexture).__webglTexture);const ke=M.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(ge=!0);const Le=ze.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Le[L])?D=Le[L][F]:D=Le[L],ce=!0):Pe.isWebGL2&&M.samples>0&&S.useMultisampledRTT(M)===!1?D=ze.get(M).__webglMultisampledFramebuffer:Array.isArray(Le)?D=Le[F]:D=Le,E.copy(M.viewport),z.copy(M.scissor),V=M.scissorTest}else E.copy(q).multiplyScalar(W).floor(),z.copy(ee).multiplyScalar(W).floor(),V=te;if(pe.bindFramebuffer(I.FRAMEBUFFER,D)&&Pe.drawBuffers&&B&&pe.drawBuffers(M,D),pe.viewport(E),pe.scissor(z),pe.setScissorTest(V),ce){const Re=ze.get(M.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+L,Re.__webglTexture,F)}else if(ge){const Re=ze.get(M.texture),ke=L||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,Re.__webglTexture,F||0,ke)}G=-1},this.readRenderTargetPixels=function(M,L,F,B,D,ce,ge){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=ze.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&ge!==void 0&&(Ee=Ee[ge]),Ee){pe.bindFramebuffer(I.FRAMEBUFFER,Ee);try{const Re=M.texture,ke=Re.format,Le=Re.type;if(ke!==cn&&fe.convert(ke)!==I.getParameter(I.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}const Ne=Le===fr&&(Se.has("EXT_color_buffer_half_float")||Pe.isWebGL2&&Se.has("EXT_color_buffer_float"));if(Le!==Vn&&fe.convert(Le)!==I.getParameter(I.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Le===Bn&&(Pe.isWebGL2||Se.has("OES_texture_float")||Se.has("WEBGL_color_buffer_float")))&&!Ne){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=M.width-B&&F>=0&&F<=M.height-D&&I.readPixels(L,F,B,D,fe.convert(ke),fe.convert(Le),ce)}finally{const Re=b!==null?ze.get(b).__webglFramebuffer:null;pe.bindFramebuffer(I.FRAMEBUFFER,Re)}}},this.copyFramebufferToTexture=function(M,L,F=0){const B=Math.pow(2,-F),D=Math.floor(L.image.width*B),ce=Math.floor(L.image.height*B);S.setTexture2D(L,0),I.copyTexSubImage2D(I.TEXTURE_2D,F,0,0,M.x,M.y,D,ce),pe.unbindTexture()},this.copyTextureToTexture=function(M,L,F,B=0){const D=L.image.width,ce=L.image.height,ge=fe.convert(F.format),Ee=fe.convert(F.type);S.setTexture2D(F,0),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,F.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,F.unpackAlignment),L.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,B,M.x,M.y,D,ce,ge,Ee,L.image.data):L.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,B,M.x,M.y,L.mipmaps[0].width,L.mipmaps[0].height,ge,L.mipmaps[0].data):I.texSubImage2D(I.TEXTURE_2D,B,M.x,M.y,ge,Ee,L.image),B===0&&F.generateMipmaps&&I.generateMipmap(I.TEXTURE_2D),pe.unbindTexture()},this.copyTextureToTexture3D=function(M,L,F,B,D=0){if(y.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}const ce=M.max.x-M.min.x+1,ge=M.max.y-M.min.y+1,Ee=M.max.z-M.min.z+1,Re=fe.convert(B.format),ke=fe.convert(B.type);let Le;if(B.isData3DTexture)S.setTexture3D(B,0),Le=I.TEXTURE_3D;else if(B.isDataArrayTexture||B.isCompressedArrayTexture)S.setTexture2DArray(B,0),Le=I.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,B.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,B.unpackAlignment);const Ne=I.getParameter(I.UNPACK_ROW_LENGTH),gt=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Vt=I.getParameter(I.UNPACK_SKIP_PIXELS),yt=I.getParameter(I.UNPACK_SKIP_ROWS),_n=I.getParameter(I.UNPACK_SKIP_IMAGES),dt=F.isCompressedTexture?F.mipmaps[D]:F.image;I.pixelStorei(I.UNPACK_ROW_LENGTH,dt.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,dt.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,M.min.x),I.pixelStorei(I.UNPACK_SKIP_ROWS,M.min.y),I.pixelStorei(I.UNPACK_SKIP_IMAGES,M.min.z),F.isDataTexture||F.isData3DTexture?I.texSubImage3D(Le,D,L.x,L.y,L.z,ce,ge,Ee,Re,ke,dt.data):F.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),I.compressedTexSubImage3D(Le,D,L.x,L.y,L.z,ce,ge,Ee,Re,dt.data)):I.texSubImage3D(Le,D,L.x,L.y,L.z,ce,ge,Ee,Re,ke,dt),I.pixelStorei(I.UNPACK_ROW_LENGTH,Ne),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,gt),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Vt),I.pixelStorei(I.UNPACK_SKIP_ROWS,yt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,_n),D===0&&B.generateMipmaps&&I.generateMipmap(Le),pe.unbindTexture()},this.initTexture=function(M){M.isCubeTexture?S.setTextureCube(M,0):M.isData3DTexture?S.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?S.setTexture2DArray(M,0):S.setTexture2D(M,0),pe.unbindTexture()},this.resetState=function(){P=0,R=0,b=null,pe.reset(),Be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return An}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=e===ka?"display-p3":"srgb",t.unpackColorSpace=nt.workingColorSpace===vs?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===je?hi:cc}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===hi?je:Cn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}}class p0 extends Pc{}p0.prototype.isWebGL1Renderer=!0;class qa{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Te(e),this.density=t}clone(){return new qa(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class m0 extends Lt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}}class $e extends Ft{constructor(e,t,i,r,s,o,a,l,h){super(e,t,i,r,s,o,a,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Qn extends Mr{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hc,this.normalScale=new Qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=za,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}const Rl={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class g0{constructor(e,t,i){const r=this;let s=!1,o=0,a=0,l;const h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(d){a++,s===!1&&r.onStart!==void 0&&r.onStart(d,o,a),s=!0},this.itemEnd=function(d){o++,r.onProgress!==void 0&&r.onProgress(d,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(d){r.onError!==void 0&&r.onError(d)},this.resolveURL=function(d){return l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,f){return h.push(d,f),this},this.removeHandler=function(d){const f=h.indexOf(d);return f!==-1&&h.splice(f,2),this},this.getHandler=function(d){for(let f=0,c=h.length;f<c;f+=2){const m=h[f],g=h[f+1];if(m.global&&(m.lastIndex=0),m.test(d))return g}return null}}}const _0=new g0;class Ka{constructor(e){this.manager=e!==void 0?e:_0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}Ka.DEFAULT_MATERIAL_NAME="__DEFAULT";class v0 extends Ka{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,o=Rl.get(e);if(o!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o;const a=ur("img");function l(){d(),Rl.add(e,this),t&&t(this),s.manager.itemEnd(e)}function h(f){d(),r&&r(f),s.manager.itemError(e),s.manager.itemEnd(e)}function d(){a.removeEventListener("load",l,!1),a.removeEventListener("error",h,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",h,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(e),a.src=e,a}}class x0 extends Ka{constructor(e){super(e)}load(e,t,i,r){const s=new Ft,o=new v0(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},i,r),s}}class Lc extends Lt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Te(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}}const ia=new vt,Cl=new O,Pl=new O;class M0{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Qe(512,512),this.map=null,this.mapPass=null,this.matrix=new vt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Wa,this._frameExtents=new Qe(1,1),this._viewportCount=1,this._viewports=[new bt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;Cl.setFromMatrixPosition(e.matrixWorld),t.position.copy(Cl),Pl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Pl),t.updateMatrixWorld(),ia.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ia),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ia)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class S0 extends M0{constructor(){super(new Xa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class y0 extends Lc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.target=new Lt,this.shadow=new S0}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class E0 extends Lc{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}class T0{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Ll(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=Ll();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function Ll(){return(typeof performance>"u"?Date:performance).now()}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ga}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ga);const ue={gravity:-.015,jumpForce:.6,playerSpeed:.18,maxFallSpeed:-.5,blockSize:2,playerSize:1.2,jumpCutMultiplier:.4},b0=new x0;function _i(n){const e=b0.load(n);return e.generateMipmaps=!0,e.minFilter=Wi,e.magFilter=Ke,e.anisotropy=4,e}const ja=_i("./assets/images/grass.png");ja.wrapS=hn;ja.wrapT=hn;const Za=_i("./assets/images/wood1.png");Za.wrapS=hn;Za.wrapT=hn;const $a=_i("./assets/images/wood2.png");$a.wrapS=hn;$a.wrapT=hn;const Ja=_i("./assets/images/wood3.png");Ja.wrapS=hn;Ja.wrapT=hn;const w0=_i("./assets/images/mysteryGold.png"),A0=_i("./assets/images/mysteryNeon.png"),R0=_i("./assets/images/mysteryRune.png");function C0(){const e=document.createElement("canvas");e.width=128,e.height=128;const t=e.getContext("2d");t.clearRect(0,0,128,128);const i=128/2,r=128/2,s=128*.42,o=t.createRadialGradient(i-s*.25,r-s*.25,s*.1,i,r,s);o.addColorStop(0,"#ffe566"),o.addColorStop(.45,"#ffcc00"),o.addColorStop(.75,"#cc9900"),o.addColorStop(1,"#996600"),t.beginPath(),t.arc(i,r,s,0,Math.PI*2),t.fillStyle=o,t.fill();const a=s*.78,l=t.createRadialGradient(i-a*.2,r-a*.2,a*.05,i,r,a);l.addColorStop(0,"#fff7cc"),l.addColorStop(.3,"#ffe066"),l.addColorStop(.7,"#ffcc00"),l.addColorStop(1,"#e6a800"),t.beginPath(),t.arc(i,r,a,0,Math.PI*2),t.fillStyle=l,t.fill(),t.save(),t.translate(i,r),t.beginPath();const h=5,d=a*.5,f=a*.22;for(let g=0;g<h*2;g++){const _=g*Math.PI/h-Math.PI/2,p=g%2===0?d:f;g===0?t.moveTo(Math.cos(_)*p,Math.sin(_)*p):t.lineTo(Math.cos(_)*p,Math.sin(_)*p)}t.closePath(),t.fillStyle="rgba(255,255,200,0.55)",t.fill(),t.strokeStyle="rgba(204,153,0,0.5)",t.lineWidth=2,t.stroke(),t.restore();const c=t.createRadialGradient(i-s*.3,r-s*.3,0,i-s*.3,r-s*.3,s*.6);c.addColorStop(0,"rgba(255,255,255,0.6)"),c.addColorStop(.5,"rgba(255,255,255,0.15)"),c.addColorStop(1,"rgba(255,255,255,0)"),t.beginPath(),t.arc(i,r,s,0,Math.PI*2),t.fillStyle=c,t.fill(),t.beginPath(),t.arc(i,r,s,0,Math.PI*2),t.strokeStyle="rgba(153,102,0,0.7)",t.lineWidth=3,t.stroke();const m=new $e(e);return m.magFilter=it,m.colorSpace=je,m.generateMipmaps=!1,m.minFilter=Ke,m}function P0(){const e=document.createElement("canvas");e.width=32,e.height=32;const t=e.getContext("2d");t.clearRect(0,0,32,32);const i=32/2,r=t.createRadialGradient(i,i,0,i,i,i);r.addColorStop(0,"rgba(255,255,200,1)"),r.addColorStop(.3,"rgba(255,215,0,0.8)"),r.addColorStop(1,"rgba(255,215,0,0)"),t.fillStyle=r,t.fillRect(0,0,32,32);const s=new $e(e);return s.generateMipmaps=!1,s.minFilter=Ke,s}const pr=[],L0=C0(),I0=P0(),ya=.45,D0=new Fe(ya*2,ya*2),U0=new Ze({map:L0,transparent:!0,alphaTest:.3,side:Ve});let Ic=0,Dc=0;function Uc(){return Ic}function N0(){return Dc}function Nc(n,e,t){const i=new De(D0,U0);i.position.set(e,t,.15),i.castShadow=!1,n.add(i),pr.push({mesh:i,baseY:t,collected:!1,sparkles:null,sparkleTime:0})}function F0(n,e){const t=e*60;for(let i=0;i<pr.length;i++){const r=pr[i];if(r.collected){if(r.sparkles)if(r.sparkleTime+=.05*t,r.sparkleTime>1){for(let s=0;s<r.sparkles.length;s++){const o=r.sparkles[s];o.parent.remove(o),o.geometry.dispose(),o.material.dispose()}r.sparkles=null}else for(let s=0;s<r.sparkles.length;s++){const o=r.sparkles[s],a=s/r.sparkles.length*Math.PI*2;o.position.x+=Math.cos(a)*.06*t,o.position.y+=Math.sin(a)*.06*t+.02*t,o.material.opacity=1-r.sparkleTime;const l=(1-r.sparkleTime)*.5;o.scale.set(l,l,1)}continue}r.mesh.position.y=r.baseY+Math.sin(n*3+r.mesh.position.x*1.5)*.12,r.mesh.scale.x=.7+.3*Math.abs(Math.sin(n*2.5+r.mesh.position.x))}}function O0(n,e,t){const i=ue.playerSize*.55+ya,r=i*i;for(let s=0;s<pr.length;s++){const o=pr[s];if(o.collected)continue;const a=n-o.mesh.position.x,l=e-o.mesh.position.y;if(a*a+l*l<r){o.collected=!0,Ic+=50,Dc++;const d=[],f=4;for(let c=0;c<f;c++){const m=new Fe(.3,.3),g=new Ze({map:I0,transparent:!0,opacity:1,depthWrite:!1,blending:wt}),_=new De(m,g);_.position.copy(o.mesh.position),_.position.z=.2,t.add(_),d.push(_)}o.sparkles=d,o.sparkleTime=0,t.remove(o.mesh)}}}let fs=1/60;const Ht=[];let mr=6,fi=0,Zr=[];new Te(16737792);new Te(0);const Il=35;function Fc(){return mr}function B0(){mr=Math.min(mr+1,8)}function G0(n){fi=Math.max(fi,n)}function z0(){const e=document.createElement("canvas");e.width=128,e.height=128;const t=e.getContext("2d");t.clearRect(0,0,128,128);const i=t.createRadialGradient(64,78,8,64,78,42);i.addColorStop(0,"#c8844a"),i.addColorStop(.6,"#8b5e3c"),i.addColorStop(1,"#5a3420"),t.beginPath(),t.ellipse(64,78,42,38,0,0,Math.PI*2),t.fillStyle=i,t.fill();const r=t.createRadialGradient(64,42,5,64,50,50);r.addColorStop(0,"#a0522d"),r.addColorStop(.5,"#6b3a1f"),r.addColorStop(1,"#3e1f0e"),t.beginPath(),t.ellipse(64,45,48,35,0,Math.PI,Math.PI*2),t.fillStyle=r,t.fill(),t.beginPath(),t.ellipse(64,45,48,8,0,0,Math.PI),t.fillStyle="#3e1f0e",t.fill(),t.fillStyle="#fff",t.beginPath(),t.ellipse(50,62,10,12,-.15,0,Math.PI*2),t.fill(),t.beginPath(),t.ellipse(78,62,10,12,.15,0,Math.PI*2),t.fill(),t.fillStyle="#111",t.beginPath(),t.arc(53,64,5,0,Math.PI*2),t.fill(),t.beginPath(),t.arc(75,64,5,0,Math.PI*2),t.fill(),t.strokeStyle="#3e1f0e",t.lineWidth=3,t.beginPath(),t.moveTo(40,52),t.lineTo(55,50),t.stroke(),t.beginPath(),t.moveTo(88,52),t.lineTo(73,50),t.stroke(),t.strokeStyle="#2a1008",t.lineWidth=2.5,t.beginPath(),t.arc(64,82,10,.2,Math.PI-.2),t.stroke(),t.fillStyle="#fff",t.fillRect(58,80,5,5),t.fillRect(66,80,5,5),t.fillStyle="#222",t.beginPath(),t.ellipse(46,112,14,8,0,0,Math.PI*2),t.fill(),t.beginPath(),t.ellipse(82,112,14,8,0,0,Math.PI*2),t.fill();const s=new $e(e);return s.magFilter=it,s.colorSpace=je,s}function H0(){const e=document.createElement("canvas");e.width=128,e.height=128;const t=e.getContext("2d");t.clearRect(0,0,128,128);const i=t.createLinearGradient(0,90,0,128);i.addColorStop(0,"#555"),i.addColorStop(1,"#222"),t.fillStyle=i,t.fillRect(24,90,80,38),t.fillStyle="rgba(255,255,255,0.12)",t.fillRect(24,90,80,6);const r=[28,46,64,82,100];r.forEach((o,a)=>{const l=t.createLinearGradient(o,90,o,10);l.addColorStop(0,"#cc2222"),l.addColorStop(.5,"#ff4444"),l.addColorStop(.85,"#ff6666"),l.addColorStop(1,"#ffcccc"),t.beginPath(),t.moveTo(o-9,90),t.lineTo(o,14+a%2*12),t.lineTo(o+9,90),t.closePath(),t.fillStyle=l,t.fill(),t.strokeStyle="rgba(255,200,200,0.4)",t.lineWidth=1,t.beginPath(),t.moveTo(o-9,90),t.lineTo(o,14+a%2*12),t.stroke()}),t.fillStyle="#dd3333";for(let o=0;o<4;o++)t.fillRect(28+o*20,100,8,4);r.forEach((o,a)=>{const l=t.createRadialGradient(o,16+a%2*12,0,o,16+a%2*12,10);l.addColorStop(0,"rgba(255,100,100,0.5)"),l.addColorStop(1,"rgba(255,100,100,0)"),t.fillStyle=l,t.fillRect(o-10,6+a%2*12,20,20)});const s=new $e(e);return s.magFilter=it,s.colorSpace=je,s}function k0(){const e=document.createElement("canvas");e.width=128,e.height=128;const t=e.getContext("2d");t.clearRect(0,0,128,128);const i=t.createRadialGradient(64,55,5,64,60,42);i.addColorStop(0,"#4caf50"),i.addColorStop(.5,"#2e7d32"),i.addColorStop(1,"#1b5e20"),t.beginPath(),t.ellipse(64,58,38,34,0,0,Math.PI*2),t.fillStyle=i,t.fill(),t.fillStyle="rgba(255,255,255,0.15)",t.beginPath(),t.ellipse(54,46,18,12,-.3,0,Math.PI*2),t.fill(),t.strokeStyle="#1a4f1a",t.lineWidth=1.5,t.beginPath(),t.moveTo(64,30),t.lineTo(64,85),t.stroke(),t.beginPath(),t.moveTo(32,50),t.lineTo(96,50),t.stroke(),t.beginPath(),t.moveTo(36,68),t.lineTo(92,68),t.stroke(),t.beginPath(),t.moveTo(42,35),t.lineTo(64,50),t.lineTo(86,35),t.stroke(),t.beginPath(),t.moveTo(38,75),t.lineTo(64,68),t.lineTo(90,75),t.stroke(),t.strokeStyle="#0d3311",t.lineWidth=2.5,t.beginPath(),t.ellipse(64,58,38,34,0,0,Math.PI*2),t.stroke();const r=t.createLinearGradient(0,80,0,100);r.addColorStop(0,"#ffe0a0"),r.addColorStop(1,"#e8c870"),t.fillStyle=r,t.beginPath(),t.ellipse(64,88,28,14,0,0,Math.PI),t.fill();const s=t.createRadialGradient(100,52,2,98,54,16);s.addColorStop(0,"#66bb6a"),s.addColorStop(1,"#388e3c"),t.fillStyle=s,t.beginPath(),t.ellipse(98,52,16,14,.2,0,Math.PI*2),t.fill(),t.fillStyle="#fff9c4",t.beginPath(),t.ellipse(112,56,8,5,.1,0,Math.PI*2),t.fill(),t.fillStyle="#fff",t.beginPath(),t.ellipse(102,48,7,9,0,0,Math.PI*2),t.fill(),t.fillStyle="#111",t.beginPath(),t.arc(104,49,4,0,Math.PI*2),t.fill(),t.fillStyle="#fff",t.beginPath(),t.arc(106,46,2,0,Math.PI*2),t.fill(),t.strokeStyle="#1b5e20",t.lineWidth=2.5,t.beginPath(),t.moveTo(94,42),t.lineTo(108,40),t.stroke(),t.fillStyle="#fdd835",t.beginPath(),t.ellipse(46,104,12,7,-.1,0,Math.PI*2),t.fill(),t.beginPath(),t.ellipse(82,104,12,7,.1,0,Math.PI*2),t.fill(),t.strokeStyle="#f57f17",t.lineWidth=1.5,t.beginPath(),t.ellipse(46,104,12,7,-.1,0,Math.PI*2),t.stroke(),t.beginPath(),t.ellipse(82,104,12,7,.1,0,Math.PI*2),t.stroke();const o=new $e(e);return o.magFilter=it,o.colorSpace=je,o}function V0(){const e=document.createElement("canvas");e.width=128,e.height=128;const t=e.getContext("2d");t.clearRect(0,0,128,128);const i=t.createRadialGradient(64,64,5,64,64,48);i.addColorStop(0,"#4caf50"),i.addColorStop(.6,"#2e7d32"),i.addColorStop(1,"#1b5e20"),t.beginPath(),t.ellipse(64,64,44,36,0,0,Math.PI*2),t.fillStyle=i,t.fill(),t.strokeStyle="#1a4f1a",t.lineWidth=2,t.beginPath(),t.moveTo(64,30),t.lineTo(64,98),t.stroke(),t.beginPath(),t.moveTo(24,58),t.lineTo(104,58),t.stroke(),t.beginPath(),t.moveTo(28,74),t.lineTo(100,74),t.stroke(),t.beginPath(),t.moveTo(34,38),t.lineTo(64,58),t.lineTo(94,38),t.stroke(),t.beginPath(),t.moveTo(32,82),t.lineTo(64,74),t.lineTo(96,82),t.stroke(),t.strokeStyle="#0d3311",t.lineWidth=3,t.beginPath(),t.ellipse(64,64,44,36,0,0,Math.PI*2),t.stroke(),t.fillStyle="rgba(255,255,255,0.2)",t.beginPath(),t.ellipse(50,50,20,14,-.3,0,Math.PI*2),t.fill();const r=new $e(e);return r.magFilter=it,r.colorSpace=je,r}function W0(){const e=document.createElement("canvas");e.width=160,e.height=160;const t=e.getContext("2d");t.clearRect(0,0,160,160);const i=t.createLinearGradient(5,30,35,70);i.addColorStop(0,"#e3f2fd"),i.addColorStop(1,"#90caf9"),t.fillStyle=i,t.beginPath(),t.moveTo(35,55),t.quadraticCurveTo(10,20,5,28),t.quadraticCurveTo(-2,40,15,55),t.quadraticCurveTo(5,50,8,42),t.quadraticCurveTo(2,55,20,62),t.closePath(),t.fill(),t.strokeStyle="#64b5f6",t.lineWidth=1.5,t.stroke();const r=t.createLinearGradient(125,30,155,70);r.addColorStop(0,"#e3f2fd"),r.addColorStop(1,"#90caf9"),t.fillStyle=r,t.beginPath(),t.moveTo(125,55),t.quadraticCurveTo(150,20,155,28),t.quadraticCurveTo(162,40,145,55),t.quadraticCurveTo(155,50,152,42),t.quadraticCurveTo(158,55,140,62),t.closePath(),t.fill(),t.strokeStyle="#64b5f6",t.lineWidth=1.5,t.stroke(),t.strokeStyle="rgba(100,181,246,0.5)",t.lineWidth=1,t.beginPath(),t.moveTo(18,38),t.quadraticCurveTo(25,48,32,52),t.stroke(),t.beginPath(),t.moveTo(12,45),t.quadraticCurveTo(22,52,28,58),t.stroke(),t.beginPath(),t.moveTo(142,38),t.quadraticCurveTo(135,48,128,52),t.stroke(),t.beginPath(),t.moveTo(148,45),t.quadraticCurveTo(138,52,132,58),t.stroke();const s=t.createRadialGradient(80,90,8,80,90,38);s.addColorStop(0,"#d4845a"),s.addColorStop(.6,"#9b6040"),s.addColorStop(1,"#6a3828"),t.beginPath(),t.ellipse(80,90,38,34,0,0,Math.PI*2),t.fillStyle=s,t.fill();const o=t.createRadialGradient(80,55,5,80,62,45);o.addColorStop(0,"#c0392b"),o.addColorStop(.5,"#8b2018"),o.addColorStop(1,"#5c1510"),t.beginPath(),t.ellipse(80,58,42,32,0,Math.PI,Math.PI*2),t.fillStyle=o,t.fill(),t.beginPath(),t.ellipse(80,58,42,7,0,0,Math.PI),t.fillStyle="#5c1510",t.fill(),t.fillStyle="#fff",t.beginPath(),t.ellipse(68,74,9,11,-.15,0,Math.PI*2),t.fill(),t.beginPath(),t.ellipse(92,74,9,11,.15,0,Math.PI*2),t.fill(),t.fillStyle="#d32f2f",t.beginPath(),t.arc(71,76,4.5,0,Math.PI*2),t.fill(),t.beginPath(),t.arc(89,76,4.5,0,Math.PI*2),t.fill(),t.fillStyle="#111",t.beginPath(),t.arc(72,76,2.5,0,Math.PI*2),t.fill(),t.beginPath(),t.arc(88,76,2.5,0,Math.PI*2),t.fill(),t.strokeStyle="#5c1510",t.lineWidth=3,t.beginPath(),t.moveTo(56,66),t.lineTo(72,62),t.stroke(),t.beginPath(),t.moveTo(104,66),t.lineTo(88,62),t.stroke(),t.strokeStyle="#3e1f0e",t.lineWidth=2,t.beginPath(),t.arc(80,94,8,.3,Math.PI-.3),t.stroke(),t.fillStyle="#fff",t.fillRect(75,92,4,4),t.fillRect(82,92,4,4),t.fillStyle="#333",t.beginPath(),t.ellipse(64,122,12,7,0,0,Math.PI*2),t.fill(),t.beginPath(),t.ellipse(96,122,12,7,0,0,Math.PI*2),t.fill();const a=new $e(e);return a.magFilter=it,a.colorSpace=je,a}function X0(){const e=document.createElement("canvas");e.width=128,e.height=128;const t=e.getContext("2d");t.clearRect(0,0,128,128);const i=t.createLinearGradient(10,30,10,100);i.addColorStop(0,"#444"),i.addColorStop(.3,"#222"),i.addColorStop(.7,"#111"),i.addColorStop(1,"#333"),t.fillStyle=i,t.beginPath(),t.moveTo(20,34),t.lineTo(100,34),t.quadraticCurveTo(128,64,100,94),t.lineTo(20,94),t.lineTo(20,34),t.closePath(),t.fill();const r=t.createRadialGradient(108,64,5,108,64,30);r.addColorStop(0,"#555"),r.addColorStop(1,"#111"),t.fillStyle=r,t.beginPath(),t.moveTo(100,34),t.quadraticCurveTo(135,44,127,64),t.quadraticCurveTo(135,84,100,94),t.closePath(),t.fill();const s=t.createLinearGradient(12,30,12,100);s.addColorStop(0,"#ffd54f"),s.addColorStop(.5,"#ff8f00"),s.addColorStop(1,"#e65100"),t.fillStyle=s,t.fillRect(12,34,14,60),t.fillStyle="rgba(255,255,255,0.2)",t.fillRect(12,34,14,10),t.fillStyle="#fff",t.beginPath(),t.ellipse(50,34,14,5,0,0,Math.PI*2),t.fill(),t.beginPath(),t.ellipse(50,94,14,5,0,0,Math.PI*2),t.fill(),t.fillStyle="#fff",t.beginPath(),t.ellipse(82,58,13,15,.1,0,Math.PI*2),t.fill(),t.fillStyle="#111",t.beginPath(),t.arc(86,58,7,0,Math.PI*2),t.fill(),t.fillStyle="#fff",t.beginPath(),t.arc(89,54,3,0,Math.PI*2),t.fill(),t.fillStyle="#222",t.beginPath(),t.moveTo(68,44),t.lineTo(96,40),t.lineTo(96,46),t.lineTo(68,50),t.closePath(),t.fill(),t.fillStyle="#333",t.beginPath(),t.moveTo(74,72),t.quadraticCurveTo(85,82,96,72),t.quadraticCurveTo(85,78,74,72),t.closePath(),t.fill();const o=t.createRadialGradient(5,64,2,5,64,18);o.addColorStop(0,"#fff9c4"),o.addColorStop(.3,"#ff9800"),o.addColorStop(.7,"#f44336"),o.addColorStop(1,"rgba(244,67,54,0)"),t.fillStyle=o,t.beginPath(),t.ellipse(5,64,12,22,0,0,Math.PI*2),t.fill(),t.fillStyle="rgba(255,255,255,0.08)",t.fillRect(30,34,60,15);const a=new $e(e);return a.magFilter=it,a.colorSpace=je,a}function Y0(){const e=document.createElement("canvas");e.width=128,e.height=128;const t=e.getContext("2d");t.clearRect(0,0,128,128);const i=t.createLinearGradient(20,0,108,0);i.addColorStop(0,"#2c2c2c"),i.addColorStop(.5,"#444"),i.addColorStop(1,"#2c2c2c"),t.fillStyle=i,t.fillRect(20,8,88,120);const r=t.createRadialGradient(64,20,5,64,20,30);r.addColorStop(0,"#111"),r.addColorStop(1,"#333"),t.fillStyle=r,t.beginPath(),t.ellipse(64,18,34,14,0,0,Math.PI*2),t.fill(),t.fillStyle="#ddd",t.beginPath(),t.ellipse(64,65,20,18,0,0,Math.PI*2),t.fill(),t.fillStyle="#2c2c2c",t.beginPath(),t.arc(56,62,5,0,Math.PI*2),t.fill(),t.beginPath(),t.arc(72,62,5,0,Math.PI*2),t.fill(),t.fillRect(58,74,4,6),t.fillRect(64,74,4,6),t.fillRect(70,74,4,6),t.fillStyle="#555",t.fillRect(20,40,88,6),t.fillRect(20,90,88,6),t.fillStyle="#666",[26,46,80,100].forEach(o=>{t.beginPath(),t.arc(o,43,3,0,Math.PI*2),t.fill(),t.beginPath(),t.arc(o,93,3,0,Math.PI*2),t.fill()}),t.strokeStyle="#555",t.lineWidth=2,t.strokeRect(20,8,88,120);const s=new $e(e);return s.magFilter=it,s.colorSpace=je,s}function q0(){const e=document.createElement("canvas");e.width=128,e.height=128;const t=e.getContext("2d");t.clearRect(0,0,128,128);const i=t.createRadialGradient(64,100,5,64,100,55);i.addColorStop(0,"#6b3a1f"),i.addColorStop(.6,"#5a3420"),i.addColorStop(1,"rgba(62,31,14,0)"),t.fillStyle=i,t.beginPath(),t.ellipse(64,100,55,20,0,0,Math.PI*2),t.fill();const r=new $e(t.canvas);return r.colorSpace=je,r}const K0=z0(),j0=H0(),Oc=k0(),Bc=V0(),Z0=W0(),$0=X0(),J0=Y0(),Qa=q0(),Q0=new Fe(ue.playerSize,ue.playerSize),eg=new Fe(ue.blockSize,ue.blockSize),tg=new Fe(ue.playerSize*1.15,ue.playerSize*1.15),ng=new Fe(ue.playerSize*1.2,ue.playerSize*1.2),ct=ue.blockSize;function $t(n,e,t,i){i=i||6;const r=ue.playerSize*1,s=new Ze({map:K0,transparent:!0,alphaTest:.3,side:Ve}),o=new De(Q0,s),a=e*ct,l=t*ct;o.position.set(a,l,.12),o.castShadow=!1,n.add(o),Ht.push({type:"goomba",mesh:o,x:a,y:l,velX:-.06,velY:0,width:r*.8,height:r*.8,alive:!0,deathTimer:0,patrolLeft:a-i*ct,patrolRight:a+i*ct,groundY:l})}function Yt(n,e,t){const i=ct*1,r=ct*1,s=new Ze({map:j0,transparent:!0,alphaTest:.2,side:Ve}),o=new De(eg,s);o.position.set(e*ct,t*ct,.12),o.castShadow=!1,n.add(o),Ht.push({type:"spike",mesh:o,x:e*ct,y:t*ct,width:i*.7,height:r*.7,alive:!0})}function Jt(n,e,t,i){i=i||5;const r=ue.playerSize*1.15,s=new Ze({map:Oc,transparent:!0,alphaTest:.3,side:Ve}),o=new De(tg,s),a=e*ct,l=t*ct;o.position.set(a,l,.12),o.castShadow=!1,n.add(o),Ht.push({type:"koopa",mesh:o,x:a,y:l,velX:-.09,velY:0,width:r*.75,height:r*.85,alive:!0,deathTimer:0,patrolLeft:a-i*ct,patrolRight:a+i*ct,groundY:l,isShell:!1,shellTimer:0})}function En(n,e,t,i){i=i||6;const r=ue.playerSize*1.2,s=new Ze({map:Z0,transparent:!0,alphaTest:.3,side:Ve}),o=new De(ng,s),a=e*ct,l=t*ct;o.position.set(a,l,.14),o.castShadow=!1,n.add(o),Ht.push({type:"paragoomba",mesh:o,x:a,y:l,baseY:l,velX:-.07,velY:0,width:r*.65,height:r*.65,alive:!0,deathTimer:0,patrolLeft:a-i*ct,patrolRight:a+i*ct,groundY:l,flyPhase:Math.random()*Math.PI*2,swoopAmplitude:2.5+Math.random()*1.5,swoopFreq:1.8+Math.random()*.8})}const Ea=[];function Yr(n,e,t){const i=ct*1,r=ct*1.5,s=new Fe(i,r),o=new Ze({map:J0,transparent:!0,alphaTest:.2,side:Ve}),a=new De(s,o);a.position.set(e*ct,t*ct+r*.15,.1),a.castShadow=!1,n.add(a),Ea.push({mesh:a,x:e*ct,y:t*ct+r*.5,fireTimer:2+Math.random()*2,flashTimer:0,fireInterval:3.5+Math.random()*1.5,lastPlayerX:0})}function ig(n,e,t,i){const r=ue.playerSize*1.1,s=new Fe(r*1.4,r),o=new Ze({map:$0,transparent:!0,alphaTest:.3,side:Ve}),a=new De(s,o);a.position.set(e,t,.13),a.castShadow=!1,i>0&&(a.scale.x=-1),n.add(a),Ht.push({type:"bulletbill",mesh:a,x:e,y:t,velX:i*.18,velY:0,width:r*1,height:r*.7,alive:!0,deathTimer:0,spawnX:e})}function rg(n,e,t,i){const r=n,s=i*60;fs=i;for(let o=0;o<Ea.length;o++){const a=Ea[o];if(!(t!==void 0&&Math.abs(a.x-t)>Il)&&(a.flashTimer>0&&(a.flashTimer-=i,a.flashTimer<=0&&a.mesh.material.color.setHex(16777215)),a.fireTimer-=i,a.fireTimer<=0)){a.fireTimer=a.fireInterval;const l=t!==void 0&&t>a.x?1:-1;ig(e,a.x,a.y,l),a.mesh.material.color.setHex(16737792),a.flashTimer=.15}}for(let o=0;o<Ht.length;o++){const a=Ht[o];if(!a.alive){if((a.type==="goomba"||a.type==="paragoomba")&&a.deathTimer>0&&(a.deathTimer-=i,a.deathTimer<=0?(e.remove(a.mesh),a.mesh.geometry.dispose(),a.mesh.material.dispose(),a.removed=!0):(a.mesh.scale.y=Math.max(.05,a.deathTimer/.4),a.mesh.position.y=a.groundY-(1-a.deathTimer/.4)*a.height*.3)),a.type==="koopa"&&a.deathTimer>0&&(a.deathTimer-=i,a.deathTimer<=0?(e.remove(a.mesh),a.mesh.geometry.dispose(),a.mesh.material.dispose(),a.removed=!0):a.isShell||(a.mesh.scale.y=Math.max(.05,a.deathTimer/.4),a.mesh.position.y=a.groundY-(1-a.deathTimer/.4)*a.height*.3)),a.type==="bulletbill"&&a.deathTimer>0){a.deathTimer-=i;const h=a.deathTimer/.3;a.mesh.scale.set(1+(1-h)*2,1+(1-h)*2,1),a.mesh.material.opacity=h,a.deathTimer<=0&&(e.remove(a.mesh),a.mesh.geometry.dispose(),a.mesh.material.dispose(),a.removed=!0)}continue}const l=a.type==="spike"?a.mesh.position.x:a.x;if(t!==void 0&&Math.abs(l-t)>Il){a.mesh.visible=!1;continue}if(a.mesh.visible=!0,a.type==="goomba"){a.velY+=ue.gravity*s,a.velY<ue.maxFallSpeed&&(a.velY=ue.maxFallSpeed),a.x+=a.velX*s,a.y+=a.velY*s;const h=a.width/2,d=a.y-a.height/2,f=a.y+a.height/2,c=a.x-h,m=a.x+h,g=lr(a.x,a.y,h+1,a.height/2+1);for(let _=0;_<g.length;_++){const p=g[_],u=p.x-p.width/2,T=p.x+p.width/2,y=p.y-p.height/2,w=p.y+p.height/2;m>u&&c<T&&f>y&&d<w&&a.velY<=0&&(a.y=w+a.height/2,a.velY=0,a.groundY=a.y)}(a.x<=a.patrolLeft||a.x>=a.patrolRight)&&(a.velX*=-1),a.mesh.scale.x=a.velX>0?-1:1,a.mesh.position.set(a.x,a.y+Math.abs(Math.sin(r*8+a.x))*.06,.12),a.y<-10&&(a.alive=!1,a.removed=!0,e.remove(a.mesh))}else if(a.type==="spike")a.mesh.material.opacity=.85+.15*Math.abs(Math.sin(r*3+a.x)),a.mesh.position.y=a.y+Math.sin(r*2)*.04;else if(a.type==="koopa")if(a.isShell){a.x+=a.velX*s,a.velY+=ue.gravity*s,a.velY<ue.maxFallSpeed&&(a.velY=ue.maxFallSpeed),a.y+=a.velY*s;const h=lr(a.x,a.y,a.width/2+1,a.height/2+1);for(let d=0;d<h.length;d++){const f=h[d],c=f.x-f.width/2,m=f.x+f.width/2,g=f.y-f.height/2,_=f.y+f.height/2,p=a.x-a.width/2,u=a.x+a.width/2,T=a.y-a.height/2,y=a.y+a.height/2;if(u>c&&p<m&&y>g&&T<_){a.velY<=0&&(a.y=_+a.height/2,a.velY=0);const w=u-c,P=m-p;Math.min(w,P)<a.height*.5&&(a.velX*=-1)}}if(a.shellTimer-=i,a.shellTimer<=0){a.isShell=!1,a.velX=a.velX>0?-.09:.09,a.mesh.material.map=Oc,a.mesh.material.needsUpdate=!0;const d=ue.playerSize*1.15;a.mesh.geometry.dispose(),a.mesh.geometry=new Fe(d,d)}a.mesh.rotation.z+=a.velX*5*s,a.mesh.position.set(a.x,a.y,.12),a.y<-10&&(a.alive=!1,a.removed=!0,e.remove(a.mesh))}else{a.velY+=ue.gravity*s,a.velY<ue.maxFallSpeed&&(a.velY=ue.maxFallSpeed),a.x+=a.velX*s,a.y+=a.velY*s;const h=lr(a.x,a.y,a.width/2+1,a.height/2+1);for(let d=0;d<h.length;d++){const f=h[d],c=f.x-f.width/2,m=f.x+f.width/2,g=f.y-f.height/2,_=f.y+f.height/2,p=a.x-a.width/2,u=a.x+a.width/2,T=a.y-a.height/2,y=a.y+a.height/2;u>c&&p<m&&y>g&&T<_&&a.velY<=0&&(a.y=_+a.height/2,a.velY=0,a.groundY=a.y)}(a.x<=a.patrolLeft||a.x>=a.patrolRight)&&(a.velX*=-1),a.mesh.scale.x=a.velX>0?-1:1,a.mesh.position.set(a.x,a.y+Math.abs(Math.sin(r*10+a.x*2))*.08,.12),a.y<-10&&(a.alive=!1,a.removed=!0,e.remove(a.mesh))}else if(a.type==="paragoomba"){a.flyPhase+=i*a.swoopFreq,a.x+=a.velX*s,a.y=a.baseY+Math.sin(a.flyPhase)*a.swoopAmplitude,(a.x<=a.patrolLeft||a.x>=a.patrolRight)&&(a.velX*=-1),a.mesh.scale.x=a.velX>0?-1:1;const h=1+Math.sin(r*14+a.x)*.06;a.mesh.scale.y=h,a.mesh.position.set(a.x,a.y,.14),a.y<-10&&(a.alive=!1,a.removed=!0,e.remove(a.mesh))}else a.type==="bulletbill"&&(a.x+=a.velX*s,a.mesh.position.set(a.x,a.y,.13),a.mesh.material.opacity=.85+.15*Math.abs(Math.sin(r*12+a.x)),Math.abs(a.x-a.spawnX)>60&&(a.alive=!1,a.removed=!0,e.remove(a.mesh),a.mesh.geometry.dispose(),a.mesh.material.dispose()))}for(let o=Ht.length-1;o>=0;o--)Ht[o].removed&&Ht.splice(o,1);cg(e)}function Dl(n,e,t,i){if(fi>0)return fi-=fs,{hit:!1,stomped:!1,bounce:!1};const r=ue.playerSize/2,s=n-r,o=n+r,a=e-r,l=e+r;for(const h of Ht){if(!h.alive)continue;const d=h.type==="spike"?h.mesh.position.x:h.x,f=h.type==="spike"?h.mesh.position.y:h.y,c=d-h.width/2,m=d+h.width/2,g=f-h.height/2,_=f+h.height/2;if(o>c&&s<m&&l>g&&a<_){if(h.type==="goomba")return t<0&&a>g+h.height*.2?(sg(h,i),{hit:!1,stomped:!0,bounce:!0}):nr();if(h.type==="spike")return nr();if(h.type==="koopa")return t<0&&a>g+h.height*.2?h.isShell?Math.abs(h.velX)>.1?(h.velX=0,{hit:!1,stomped:!0,bounce:!0}):(h.velX=n<h.x?.25:-.25,{hit:!1,stomped:!0,bounce:!0}):(ag(h),{hit:!1,stomped:!0,bounce:!0}):h.isShell&&Math.abs(h.velX)<.01?(h.velX=n<h.x?.25:-.25,fi=.3,{hit:!1,stomped:!1,bounce:!1}):nr();if(h.type==="paragoomba")return t<0&&a>g+h.height*.15?(og(h,i),{hit:!1,stomped:!0,bounce:!0}):nr();if(h.type==="bulletbill")return t<0&&a>g+h.height*.25?(lg(h,i),{hit:!1,stomped:!0,bounce:!0}):nr()}}return{hit:!1,stomped:!1,bounce:!1}}function sg(n,e){n.alive=!1,n.deathTimer=.4,n.mesh.material.map=Qa,n.mesh.material.needsUpdate=!0,Gn(e,n.x,n.y)}function ag(n){n.isShell=!0,n.shellTimer=8,n.velX=0,n.mesh.material.map=Bc,n.mesh.material.needsUpdate=!0;const e=ue.playerSize*.8;n.mesh.geometry.dispose(),n.mesh.geometry=new Fe(e,e*.7),n.width=e*.7,n.height=e*.6}function og(n,e){n.alive=!1,n.deathTimer=.4,n.mesh.material.map=Qa,n.mesh.material.needsUpdate=!0,Gn(e,n.x,n.y)}function lg(n,e){n.alive=!1,n.deathTimer=.3,n.mesh.material.transparent=!0,Gn(e,n.x,n.y,"#ff6600"),Gn(e,n.x,n.y,"#ffcc00")}function nr(){return mr--,fi=1.5,{hit:!0,stomped:!1,bounce:!1,lives:mr}}function Gn(n,e,t,i){for(let r=0;r<6;r++){const s=.15+Math.random()*.2,o=new Fe(s,s);let a;i?a=new Te(i):a=new Te().setHSL(.07,.6,.3+Math.random()*.3);const l=new Ze({color:a,transparent:!0,opacity:1,depthWrite:!1,side:Ve}),h=new De(o,l);h.position.set(e,t,.2),n.add(h);const d=r/6*Math.PI*2+Math.random()*.5;Zr.push({mesh:h,life:.6,vx:Math.cos(d)*(.05+Math.random()*.08),vy:Math.sin(d)*.06+.08})}}function cg(n){const e=fs*60;for(let t=Zr.length-1;t>=0;t--){const i=Zr[t];i.life-=fs,i.mesh.position.x+=i.vx*e,i.mesh.position.y+=i.vy*e,i.vy-=.004*e,i.mesh.material.opacity=Math.max(0,i.life/.6);const r=i.life/.6;i.mesh.scale.set(r,r,1),i.life<=0&&(n.remove(i.mesh),i.mesh.geometry.dispose(),i.mesh.material.dispose(),Zr.splice(t,1))}}function hg(){return fi}function ra(n,e){if(n.alive)if(n.type==="goomba"||n.type==="paragoomba")n.alive=!1,n.deathTimer=.4,n.mesh.material.map=Qa,n.mesh.material.needsUpdate=!0,Gn(e,n.x,n.y,"#ff6600");else if(n.type==="koopa")if(n.isShell)n.alive=!1,n.deathTimer=.3,Gn(e,n.x,n.y,"#4caf50");else{n.isShell=!0,n.shellTimer=8,n.velX=0,n.mesh.material.map=Bc,n.mesh.material.needsUpdate=!0;const t=ue.playerSize*.8;n.mesh.geometry.dispose(),n.mesh.geometry=new Fe(t,t*.7),n.width=t*.7,n.height=t*.6}else n.type==="bulletbill"&&(n.alive=!1,n.deathTimer=.3,n.mesh.material.transparent=!0,Gn(e,n.x,n.y,"#ff6600"),Gn(e,n.x,n.y,"#ffcc00"))}const ai=[],Wn=[];let eo=!1,ar=0,us=0,ps=0;const dg=30,fg=10,ug=12;let Gc=1/60,zc=1;function Ss(){return eo&&ar>0}function $r(){return us}function Ta(){return ps}function pg(){const e=document.createElement("canvas");e.width=128,e.height=128;const t=e.getContext("2d");t.clearRect(0,0,128,128);const i=t.createLinearGradient(60,72,68,120);i.addColorStop(0,"#4caf50"),i.addColorStop(1,"#2e7d32"),t.fillStyle=i,t.fillRect(58,72,12,48),t.fillStyle="#43a047",t.beginPath(),t.ellipse(50,90,14,6,-.4,0,Math.PI*2),t.fill(),t.fillStyle="#388e3c",t.beginPath(),t.ellipse(78,96,14,6,.4,0,Math.PI*2),t.fill(),t.fillStyle="#fff",t.beginPath(),t.arc(64,44,16,0,Math.PI*2),t.fill(),t.fillStyle="#111",t.beginPath(),t.arc(58,42,3.5,0,Math.PI*2),t.fill(),t.beginPath(),t.arc(70,42,3.5,0,Math.PI*2),t.fill(),t.fillStyle="#fff",t.beginPath(),t.arc(59,40,1.5,0,Math.PI*2),t.fill(),t.beginPath(),t.arc(71,40,1.5,0,Math.PI*2),t.fill();const r=["#ff5722","#ff9800","#ff5722","#ff9800","#ff5722"];[0,1.256,2.513,3.769,5.026].forEach((h,d)=>{const f=64+Math.cos(h)*24,c=44+Math.sin(h)*24,m=t.createRadialGradient(f,c,2,f,c,14);m.addColorStop(0,"#ffeb3b"),m.addColorStop(.5,r[d]),m.addColorStop(1,"#d32f2f"),t.fillStyle=m,t.beginPath(),t.ellipse(f,c,14,11,h,0,Math.PI*2),t.fill()});const o=t.createRadialGradient(64,44,2,64,44,16);o.addColorStop(0,"#fff9c4"),o.addColorStop(1,"#fff"),t.fillStyle=o,t.beginPath(),t.arc(64,44,14,0,Math.PI*2),t.fill(),t.fillStyle="#111",t.beginPath(),t.arc(58,42,3,0,Math.PI*2),t.fill(),t.beginPath(),t.arc(70,42,3,0,Math.PI*2),t.fill(),t.fillStyle="#fff",t.beginPath(),t.arc(59,40,1.2,0,Math.PI*2),t.fill(),t.beginPath(),t.arc(71,40,1.2,0,Math.PI*2),t.fill();const a=t.createRadialGradient(64,44,10,64,44,50);a.addColorStop(0,"rgba(255,152,0,0.15)"),a.addColorStop(1,"rgba(255,87,34,0)"),t.fillStyle=a,t.fillRect(0,0,128,128);const l=new $e(e);return l.magFilter=it,l.colorSpace=je,l.generateMipmaps=!1,l.minFilter=Ke,l}function mg(){const e=document.createElement("canvas");e.width=128,e.height=128;const t=e.getContext("2d");t.clearRect(0,0,128,128);const i=t.createRadialGradient(64,64,5,64,64,60);i.addColorStop(0,"rgba(255,235,59,0.5)"),i.addColorStop(.5,"rgba(255,193,7,0.2)"),i.addColorStop(1,"rgba(255,152,0,0)"),t.fillStyle=i,t.fillRect(0,0,128,128),t.save(),t.translate(64,64),t.beginPath();const r=5,s=42,o=18;for(let h=0;h<r*2;h++){const d=h*Math.PI/r-Math.PI/2,f=h%2===0?s:o;h===0?t.moveTo(Math.cos(d)*f,Math.sin(d)*f):t.lineTo(Math.cos(d)*f,Math.sin(d)*f)}t.closePath();const a=t.createRadialGradient(0,-10,5,0,0,42);a.addColorStop(0,"#fff9c4"),a.addColorStop(.3,"#ffeb3b"),a.addColorStop(.6,"#ffc107"),a.addColorStop(1,"#ff8f00"),t.fillStyle=a,t.fill(),t.strokeStyle="#e65100",t.lineWidth=2.5,t.stroke(),t.restore(),t.fillStyle="#111",t.beginPath(),t.arc(56,58,4,0,Math.PI*2),t.fill(),t.beginPath(),t.arc(72,58,4,0,Math.PI*2),t.fill(),t.fillStyle="#fff",t.beginPath(),t.arc(57,56,1.5,0,Math.PI*2),t.fill(),t.beginPath(),t.arc(73,56,1.5,0,Math.PI*2),t.fill(),t.strokeStyle="#111",t.lineWidth=2,t.beginPath(),t.arc(64,64,8,.2,Math.PI-.2),t.stroke();const l=new $e(e);return l.magFilter=it,l.colorSpace=je,l.generateMipmaps=!1,l.minFilter=Ke,l}function gg(){const e=document.createElement("canvas");e.width=128,e.height=128;const t=e.getContext("2d");t.clearRect(0,0,128,128);const i=t.createRadialGradient(64,64,5,64,64,55);i.addColorStop(0,"rgba(244,67,54,0.3)"),i.addColorStop(1,"rgba(244,67,54,0)"),t.fillStyle=i,t.fillRect(0,0,128,128),t.save(),t.translate(64,68),t.beginPath(),t.moveTo(0,25),t.bezierCurveTo(-5,15,-40,0,-40,-20),t.bezierCurveTo(-40,-38,-20,-44,0,-28),t.bezierCurveTo(20,-44,40,-38,40,-20),t.bezierCurveTo(40,0,5,15,0,25),t.closePath();const r=t.createRadialGradient(-10,-20,5,0,-10,45);r.addColorStop(0,"#ff8a80"),r.addColorStop(.3,"#f44336"),r.addColorStop(.7,"#d32f2f"),r.addColorStop(1,"#b71c1c"),t.fillStyle=r,t.fill(),t.strokeStyle="#b71c1c",t.lineWidth=2,t.stroke(),t.restore(),t.fillStyle="rgba(255,255,255,0.4)",t.beginPath(),t.ellipse(48,46,10,8,-.5,0,Math.PI*2),t.fill();const s=new $e(e);return s.magFilter=it,s.colorSpace=je,s.generateMipmaps=!1,s.minFilter=Ke,s}function _g(){const e=document.createElement("canvas");e.width=128,e.height=128;const t=e.getContext("2d");t.clearRect(0,0,128,128);const i=t.createLinearGradient(44,70,84,115);i.addColorStop(0,"#fff9c4"),i.addColorStop(1,"#ffe082"),t.fillStyle=i,t.beginPath(),t.moveTo(44,70),t.lineTo(40,115),t.lineTo(88,115),t.lineTo(84,70),t.closePath(),t.fill();const r=t.createRadialGradient(64,35,5,64,45,50);r.addColorStop(0,"#7b1fa2"),r.addColorStop(.5,"#6a1b9a"),r.addColorStop(1,"#4a148c"),t.fillStyle=r,t.beginPath(),t.ellipse(64,45,52,38,0,Math.PI,Math.PI*2),t.fill(),t.beginPath(),t.ellipse(64,45,52,10,0,0,Math.PI),t.fillStyle="#4a148c",t.fill(),t.fillStyle="#e1bee7",t.beginPath(),t.ellipse(40,30,14,12,-.2,0,Math.PI*2),t.fill(),t.beginPath(),t.ellipse(80,28,12,10,.2,0,Math.PI*2),t.fill(),t.beginPath(),t.ellipse(64,18,10,9,0,0,Math.PI*2),t.fill(),t.fillStyle="#fff",t.beginPath(),t.ellipse(52,62,10,12,0,0,Math.PI*2),t.fill(),t.beginPath(),t.ellipse(76,62,10,12,0,0,Math.PI*2),t.fill(),t.fillStyle="#111",t.beginPath(),t.arc(55,64,5,0,Math.PI*2),t.fill(),t.beginPath(),t.arc(73,64,5,0,Math.PI*2),t.fill();const s=t.createRadialGradient(64,50,10,64,50,55);s.addColorStop(0,"rgba(156,39,176,0.15)"),s.addColorStop(1,"rgba(156,39,176,0)"),t.fillStyle=s,t.fillRect(0,0,128,128);const o=new $e(e);return o.magFilter=it,o.colorSpace=je,o.generateMipmaps=!1,o.minFilter=Ke,o}const vg=pg(),xg=mg(),Mg=gg(),Sg=_g();function yg(n){const e=Math.random();return n==="M"?e<.45?"heart":e<.75?"coin_burst":"fire_flower":n==="N"?e<.45?"fire_flower":e<.8?"star":"heart":e<.35?"mega_mushroom":e<.65?"star":e<.85?"fire_flower":"coin_burst"}function Eg(n,e,t,i){const r=yg(i||"M");if(r==="coin_burst"){for(let d=0;d<5;d++){const f=e+(Math.random()-.5)*4,c=t+1.5+Math.random()*2;Nc(n,f,c)}ir(n,e,t+1,"💰 COINS!","#ffd700");return}let s,o;r==="fire_flower"?(s=vg,o=1):r==="star"?(s=xg,o=1):r==="heart"?(s=Mg,o=.9):r==="mega_mushroom"&&(s=Sg,o=1.1);const a=new Fe(o,o),l=new Ze({map:s,transparent:!0,alphaTest:.2,side:Ve}),h=new De(a,l);h.position.set(e,t+.5,.18),n.add(h),ai.push({type:r,mesh:h,x:e,y:t+.5,velY:.15,velX:0,baseY:t,alive:!0,popPhase:0,collected:!1,bobPhase:Math.random()*Math.PI*2})}function Tg(n,e,t){const i=n,r=t*60;Gc=t,zc=r;for(let s=0;s<ai.length;s++){const o=ai[s];if(!o.alive)continue;if(o.popPhase<1){o.popPhase+=.03*r,o.y=o.baseY+o.popPhase*2.5,o.mesh.position.y=o.y,o.mesh.material.opacity=Math.min(1,o.popPhase*2);const l=Math.min(1,o.popPhase*1.5);o.mesh.scale.set(l,l,1);continue}o.bobPhase+=.04*r,o.mesh.position.y=o.y+Math.sin(o.bobPhase)*.15;const a=1+Math.sin(i*3+o.x)*.05;o.mesh.scale.set(a,a,1),o.type==="star"&&(o.mesh.rotation.z=Math.sin(i*2)*.15)}ar>0&&(ar-=t),ar<=0&&(eo=!1),us>0&&(us-=t),ps>0&&(ps-=t),wg(e)}function bg(n,e,t){const i=ue.playerSize*.7;let r={collected:null,addLife:!1,starPower:!1,megaPower:!1};for(const s of ai){if(!s.alive||s.popPhase<1)continue;const o=n-s.mesh.position.x,a=e-s.mesh.position.y;if(Math.sqrt(o*o+a*a)<i){s.alive=!1,t.remove(s.mesh),s.mesh.geometry.dispose(),s.mesh.material.dispose(),s.type==="fire_flower"?(eo=!0,ar=dg,ir(t,s.x,s.y+.5,"🔥 FIRE POWER!","#ff5722"),qr(t,s.x,s.y,"#ff5722"),r.collected="fire_flower"):s.type==="star"?(us=fg,ir(t,s.x,s.y+.5,"⭐ STAR POWER!","#ffc107"),qr(t,s.x,s.y,"#ffd700"),r.collected="star",r.starPower=!0):s.type==="heart"?(ir(t,s.x,s.y+.5,"❤️ +1 LIFE!","#f44336"),qr(t,s.x,s.y,"#f44336"),r.collected="heart",r.addLife=!0):s.type==="mega_mushroom"&&(ps=ug,ir(t,s.x,s.y+.5,"🍄 MEGA POWER!","#9c27b0"),qr(t,s.x,s.y,"#9c27b0"),r.collected="mega_mushroom",r.megaPower=!0);break}}for(let s=ai.length-1;s>=0;s--)ai[s].alive||ai.splice(s,1);return r}function ir(n,e,t,i,r){const s=document.createElement("canvas");s.width=512,s.height=64;const o=s.getContext("2d");o.clearRect(0,0,512,64),o.font='bold 36px "Press Start 2P", monospace',o.textAlign="center",o.strokeStyle="#000",o.lineWidth=4,o.strokeText(i,256,44),o.fillStyle=r,o.fillText(i,256,44);const a=new $e(s);a.colorSpace=je;const l=new Fe(4,.5),h=new Ze({map:a,transparent:!0,opacity:1,depthWrite:!1,side:Ve}),d=new De(l,h);d.position.set(e,t+1,.3),n.add(d),Wn.push({mesh:d,life:2,vy:.03})}function wg(n){for(let e=Wn.length-1;e>=0;e--){const t=Wn[e];t.life-=Gc,t.mesh.position.y+=t.vy*zc,t.mesh.material.opacity=Math.max(0,t.life/2),t.life<=0&&(n.remove(t.mesh),t.mesh.geometry.dispose(),t.mesh.material.dispose(),Wn.splice(e,1))}}function qr(n,e,t,i){for(let r=0;r<6;r++){const s=.1+Math.random()*.15,o=new Fe(s,s),a=new Ze({color:new Te(i),transparent:!0,opacity:1,depthWrite:!1,side:Ve,blending:wt}),l=new De(o,a);l.position.set(e,t,.25),n.add(l);const h=r/6*Math.PI*2;Wn.push({mesh:l,life:.5,vy:Math.sin(h)*.08+.04,vx:Math.cos(h)*.06})}}function Ag(n,e){const t=e*60;for(let i=Wn.length-1;i>=0;i--){const r=Wn[i];if(r.life-=e,r.mesh.position.y+=(r.vy||0)*t,r.mesh.position.x+=(r.vx||0)*t,r.vy&&r.vx&&(r.vy-=.002*t),r.mesh.material.opacity=Math.max(0,Math.min(1,r.life/.5)),r.vx){const s=Math.max(0,r.life/.5);r.mesh.scale.set(s,s,1)}r.life<=0&&(n.remove(r.mesh),r.mesh.geometry.dispose(),r.mesh.material.dispose(),Wn.splice(i,1))}}const Hc=[],or=[];let kc=0;const zn=4,Jr=new Map;function Vc(n,e){return n+","+e}function Rg(n){const e=n.width/2,t=n.height/2,i=Math.floor((n.x-e)/zn),r=Math.floor((n.x+e)/zn),s=Math.floor((n.y-t)/zn),o=Math.floor((n.y+t)/zn);for(let a=i;a<=r;a++)for(let l=s;l<=o;l++){const h=Vc(a,l);Jr.has(h)||Jr.set(h,[]),Jr.get(h).push(n)}}function lr(n,e,t,i){t=t||2,i=i||2;const r=Math.floor((n-t)/zn),s=Math.floor((n+t)/zn),o=Math.floor((e-i)/zn),a=Math.floor((e+i)/zn),l=[],h=new Set;for(let d=r;d<=s;d++)for(let f=o;f<=a;f++){const c=Jr.get(Vc(d,f));if(c)for(let m=0;m<c.length;m++){const g=c[m];h.has(g)||(h.add(g),l.push(g))}}return l}let ba={};function Cg(){ba={G:new Qn({map:ja}),B:new Qn({map:Za}),C:new Qn({map:$a}),P:new Qn({map:Ja}),M:new Qn({map:w0}),N:new Qn({map:A0}),O:new Qn({map:R0})}}const fn=ue.blockSize;function Ie(n,e,t,i,r){const s=ba[r]||ba.G,o=i*fn,a=new Ki(o,fn,fn);if("GBCP".includes(r)){const d=a.attributes.uv;for(let f=0;f<d.count;f++)d.setX(f,d.getX(f)*i)}const l=new De(a,s);l.position.set(e*fn+o/2-fn/2,t*fn,0),l.castShadow=!1,l.receiveShadow=!1,n.add(l),"MNO".includes(r)&&or.push({mesh:l,baseY:t*fn,hit:!1,bounceTime:0});const h={x:l.position.x,y:l.position.y,width:o,height:fn,type:r,ref:"MNO".includes(r)?or[or.length-1]:null};Hc.push(h),Rg(h)}function Me(n,e,t,i){Ie(n,e,t,1,i)}function Qt(n,e,t){Ie(n,e,0,t,"G")}function Nn(n,e,t){for(let i=1;i<=t;i++)Me(n,e,i,"C"),Me(n,e+1,i,"C")}function Pg(n,e,t,i){i=i||"B";for(let r=0;r<t;r++)for(let s=1;s<=r+1;s++)Me(n,e+r,s,i)}function un(n,e,t){Nc(n,e*fn,t*fn)}function Bt(n,e,t,i){for(let r=0;r<i;r++)un(n,e+r,t)}function qt(n,e,t,i,r){const s=i/2;for(let o=0;o<=i;o++){const a=(o-s)/s;un(n,e+o,t+r*(1-a*a))}}function Ui(n,e,t,i){for(let r=0;r<i;r++)un(n,e,t+r)}function Lg(n){Cg(),Qt(n,0,30),Bt(n,3,1.5,5),Ie(n,10,4,1,"B"),Me(n,11,4,"M"),Ie(n,12,4,2,"B"),Me(n,14,4,"M"),Me(n,15,4,"B"),un(n,11,5.5),un(n,14,5.5),qt(n,18,1.5,4,2),Me(n,25,1,"B"),Me(n,26,1,"B"),Me(n,26,2,"B"),un(n,25,2.5),un(n,26,3.5),Qt(n,30,3),Qt(n,36,24),qt(n,31,1.5,4,2.5),Ie(n,38,4,2,"B"),Me(n,40,4,"N"),Ie(n,41,4,3,"B"),Me(n,44,4,"M"),Ie(n,45,4,2,"B"),Bt(n,39,5.5,4),Nn(n,50,2),Ui(n,50,3.5,2),Ui(n,51,3.5,2),Ie(n,55,3,4,"P"),Bt(n,55,4.5,4),Qt(n,60,6),Qt(n,69,8),Qt(n,80,15),qt(n,64,1.5,4,2.5),Ie(n,67,3,3,"P"),Bt(n,67,4.5,3),qt(n,76,1.5,4,2.5),Ie(n,70,4,2,"B"),Me(n,72,4,"O"),Ie(n,73,4,2,"B"),Me(n,75,4,"M"),Nn(n,83,3),Ie(n,87,2,3,"B"),Ie(n,87,5,5,"C"),Bt(n,87,6.5,5),Me(n,89,8,"N"),un(n,89,9.5),Qt(n,95,35),Nn(n,98,2),Nn(n,104,3),Nn(n,110,4),Nn(n,116,3),Nn(n,122,2),qt(n,100,1.5,3,2.5),qt(n,106,1.5,3,3.5),qt(n,112,1.5,3,3.5),qt(n,118,1.5,3,2.5),Ie(n,101,6,2,"B"),Me(n,103,6,"M"),Ie(n,107,6,2,"B"),Me(n,109,6,"M"),Ie(n,113,6,2,"B"),Qt(n,130,8),Qt(n,142,8),Qt(n,154,14),Ie(n,138,3,3,"P"),Ie(n,150,3,3,"C"),qt(n,136,1.5,6,3),qt(n,148,1.5,6,3),Ie(n,133,4,2,"B"),Me(n,135,4,"M"),Me(n,136,4,"N"),Ie(n,137,4,2,"B"),Ie(n,144,4,2,"B"),Me(n,146,4,"O"),Ie(n,147,4,3,"B"),Bt(n,156,1.5,8),Bt(n,157,2.5,6),Bt(n,158,3.5,4),Ie(n,160,1,4,"B"),Ie(n,160,2,4,"B"),Ie(n,161,3,2,"B"),Me(n,161,4,"M"),un(n,161,5.5),Qt(n,168,27),Nn(n,171,2),qt(n,173,1.5,4,2.5),Ie(n,178,4,3,"B"),Me(n,181,4,"M"),Ie(n,182,4,2,"B"),Bt(n,176,1.5,3),Ie(n,186,4,2,"B"),Me(n,188,4,"N"),Ie(n,189,4,2,"B"),Bt(n,186,5.5,5),Qt(n,195,50),Pg(n,196,6,"P");for(let e=0;e<6;e++)un(n,196+e,e+2.5);for(let e=1;e<=8;e++)Me(n,206,e,"P");for(let e=1;e<=8;e++)Me(n,207,e,"P");for(let e=1;e<=8;e++)Me(n,214,e,"P");for(let e=1;e<=8;e++)Me(n,215,e,"P");Me(n,206,9,"B"),Me(n,207,9,"B"),Me(n,214,9,"B"),Me(n,215,9,"B"),Me(n,206,10,"B"),Me(n,215,10,"B"),Ie(n,208,7,6,"P"),Ie(n,209,8,4,"B"),Me(n,210,9,"M"),Me(n,211,9,"M"),Ie(n,208,1,6,"P"),Ie(n,208,2,6,"P"),Ie(n,208,3,2,"P"),Ie(n,212,3,2,"P"),Ui(n,210,2,4),Ui(n,211,2,4),Ie(n,218,1,8,"P"),Ie(n,218,2,8,"P"),Ie(n,218,3,8,"P"),Ie(n,218,4,8,"P"),Ie(n,218,5,8,"P");for(let e=0;e<8;e+=2)Me(n,218+e,6,"B"),Me(n,218+e,7,"B");for(let e=6;e<=12;e++)Me(n,221,e,"P"),Me(n,222,e,"P"),Me(n,223,e,"P");Me(n,221,13,"B"),Me(n,223,13,"B");for(let e=13;e<=16;e++)Me(n,222,e,"P");Me(n,219,6,"M"),Me(n,225,6,"N"),Me(n,222,7,"O"),Bt(n,219,3.5,6),Bt(n,220,4.5,4),qt(n,219,1.5,5,2),qt(n,228,1.5,5,2.5),Bt(n,229,1.5,6),Ie(n,228,1,3,"P"),Ie(n,228,2,3,"P"),Me(n,228,3,"B"),Me(n,230,3,"B");for(let e=1;e<=5;e++)Me(n,233,e,"P");Me(n,233,6,"B");for(let e=1;e<=5;e++)Me(n,237,e,"P");Me(n,237,6,"B"),Ui(n,235,1.5,4),Ui(n,236,1.5,4),Bt(n,239,1.5,5),Ig(n),$t(n,8,1.05,3),$t(n,16,1.05,4),Yt(n,22,1.05),Jt(n,24,1.05,3),$t(n,38,1.05,3),Jt(n,42,1.05,3),Yt(n,48,1.05),En(n,44,4.5,5),Yt(n,53,1.05),$t(n,63,1.05,2),Yt(n,70,1.05),Jt(n,74,1.05,3),En(n,68,5,6),$t(n,82,1.05,3),Yt(n,86,1.05),Yr(n,92,1.05),Jt(n,100,1.05,2),Yt(n,103,1.05),$t(n,108,1.05,2),En(n,106,6,5),Yt(n,114,1.05),Jt(n,120,1.05,3),Yt(n,126,1.05),En(n,118,5.5,6),$t(n,134,1.05,3),Jt(n,137,1.05,2),En(n,140,5,8),$t(n,145,1.05,3),Yt(n,148,1.05),Yr(n,152,1.05),Jt(n,156,1.05,3),$t(n,164,1.05,3),Jt(n,173,1.05,2),Yt(n,177,1.05),En(n,175,4.5,5),$t(n,180,1.05,2),Yr(n,183,1.05),Yt(n,184,1.05),Jt(n,188,1.05,2),En(n,190,5,4),Jt(n,198,1.05,3),Yt(n,204,1.05),$t(n,209,1.05,2),En(n,212,6,4),Yr(n,216,1.05),Jt(n,230,1.05,4),$t(n,233,1.05,2),Yt(n,234,1.05),En(n,236,5,5),Jt(n,238,1.05,3)}function Ig(n){const e=document.createElement("canvas");e.width=256,e.height=128;const t=e.getContext("2d"),i=t.createLinearGradient(0,0,0,128);i.addColorStop(0,"#4a9e4a"),i.addColorStop(1,"#2d6e2d"),t.fillStyle=i,t.beginPath(),t.moveTo(0,128),t.quadraticCurveTo(128,-30,256,128),t.fill();const r=new $e(e);[15,55,100,150,200,260,330,380].forEach((l,h)=>{const d=3+Math.sin(h*1.7)*1.5,f=new Fe(d*6,d*3),c=new Ze({map:r,transparent:!0,opacity:.3,depthWrite:!1}),m=new De(f,c);m.position.set(l,d*.6,-5),n.add(m)});const s=document.createElement("canvas");s.width=128,s.height=64;const o=s.getContext("2d");o.clearRect(0,0,128,64),[{x:35,y:30,r:22},{x:64,y:25,r:28},{x:90,y:30,r:20}].forEach(l=>{const h=o.createRadialGradient(l.x,l.y,2,l.x,l.y,l.r);h.addColorStop(0,"rgba(255,255,255,0.95)"),h.addColorStop(1,"rgba(255,255,255,0)"),o.fillStyle=h,o.beginPath(),o.arc(l.x,l.y,l.r,0,Math.PI*2),o.fill()});const a=new $e(s);[20,70,130,190,250,320,390].forEach((l,h)=>{const d=8+Math.sin(h*2.3)*3,f=new Fe(d,d*.4),c=new Ze({map:a,transparent:!0,opacity:.7,depthWrite:!1}),m=new De(f,c);m.position.set(l,22+Math.sin(h*1.1)*4,-8),n.add(m)})}function Ul(n,e,t){const i=ue.playerSize/2,r=n-i,s=n+i,o=e-i,a=e+i;let l={hitX:!1,hitY:!1,groundY:null,ceilY:null,wallX:null};const h=lr(n,e,i+1,i+1);for(let d=0;d<h.length;d++){const f=h[d],c=f.x-f.width/2,m=f.x+f.width/2,g=f.y-f.height/2,_=f.y+f.height/2;if(s>c&&r<m&&a>g&&o<_){const p=s-c,u=m-r,T=o-_,y=g-a,w=Math.min(p,u);Math.min(Math.abs(T),Math.abs(y))<w?(l.hitY=!0,t.velY<0?l.groundY=_:t.velY>0&&(l.ceilY=g)):(l.hitX=!0,l.wallX=t.velX>0?c:m)}}return l}function Dg(n,e){const t=e*60,i=n*5;for(let r=0;r<or.length;r++){const s=or[r];if(s.hit)s.bounceTime<Math.PI?(s.bounceTime+=.2*t,s.mesh.position.y=s.baseY+Math.sin(s.bounceTime)*.5):s.mesh.position.y=s.baseY;else{const o=1+Math.abs(Math.sin(i+s.mesh.position.x))*.06;s.mesh.scale.set(o,o,1)}}}function Ug(n,e,t){const i=Hc.find(r=>Math.abs(r.y-r.height/2-n)<.01&&Math.abs(r.x-e)<ue.playerSize/2+r.width/2);i&&"MNO".includes(i.type)&&i.ref&&!i.ref.hit&&(i.ref.hit=!0,kc+=100,t&&Eg(t,i.x,i.y+ue.blockSize/2,i.type))}function Wc(){return kc}const Fn=[],Qr=[];let ms=0,Xc=!0,Yc=1/60,es=1;const Ng=3,Fg=.3,Og=.22,Bg=.25;function Nl(n){Xc=n}function Gg(){const e=document.createElement("canvas");e.width=64,e.height=64;const t=e.getContext("2d");t.clearRect(0,0,64,64);const i=t.createRadialGradient(32,32,2,32,32,30);i.addColorStop(0,"rgba(255,255,200,0.9)"),i.addColorStop(.3,"rgba(255,165,0,0.7)"),i.addColorStop(.6,"rgba(255,69,0,0.5)"),i.addColorStop(1,"rgba(255,0,0,0)"),t.fillStyle=i,t.fillRect(0,0,64,64);const r=t.createRadialGradient(30,28,2,32,32,18);r.addColorStop(0,"#fffde7"),r.addColorStop(.3,"#ffeb3b"),r.addColorStop(.6,"#ff9800"),r.addColorStop(.85,"#ff5722"),r.addColorStop(1,"#d32f2f"),t.fillStyle=r,t.beginPath(),t.arc(32,32,16,0,Math.PI*2),t.fill();const s=t.createRadialGradient(28,28,1,30,30,8);s.addColorStop(0,"rgba(255,255,255,0.9)"),s.addColorStop(1,"rgba(255,255,200,0)"),t.fillStyle=s,t.beginPath(),t.arc(28,28,8,0,Math.PI*2),t.fill();const o=new $e(e);return o.magFilter=Ke,o.colorSpace=je,o.generateMipmaps=!1,o.minFilter=Ke,o}function zg(){const e=document.createElement("canvas");e.width=32,e.height=32;const t=e.getContext("2d");t.clearRect(0,0,32,32);const i=t.createRadialGradient(16,16,0,16,16,16);i.addColorStop(0,"rgba(255,200,50,1)"),i.addColorStop(.4,"rgba(255,120,0,0.6)"),i.addColorStop(1,"rgba(255,50,0,0)"),t.fillStyle=i,t.fillRect(0,0,32,32);const r=new $e(e);return r.generateMipmaps=!1,r.minFilter=Ke,r}const Hg=Gg();zg();const kg=new Fe(.12,.12),Vg=new Fe(.22,.22),Fl=[new Te("#fff9c4"),new Te("#ffeb3b"),new Te("#ff9800"),new Te("#ff5722"),new Te("#f44336")];function qc(n,e,t){if(ms>0||Fn.length>=Ng)return!1;ms=Bg;const i=Xc?1:-1,r=.6,s=new Fe(r,r),o=new Ze({map:Hg,transparent:!0,alphaTest:.05,side:Ve,depthWrite:!1,blending:wt}),a=new De(s,o);a.position.set(e+i*.5,t,.2),n.add(a),Fn.push({mesh:a,x:e+i*.5,y:t,velX:i*Fg,velY:0,alive:!0,life:3,bounceCount:0,spawnX:e,trailTimer:0});for(let l=0;l<3;l++)gs(n,e+i*.6,t,i*(.03+Math.random()*.05),(Math.random()-.5)*.06,.2+Math.random()*.15);return!0}function Wg(n,e,t){const i=t*60;Yc=t,es=i,ms>0&&(ms-=t);for(let r=0;r<Fn.length;r++){const s=Fn[r];if(!s.alive)continue;if(s.life-=t,s.life<=0||Math.abs(s.x-s.spawnX)>30||s.bounceCount>6){s.alive=!1,Kc(s,e);continue}s.velY+=ue.gravity*.8*i,s.velY<-.3&&(s.velY=-.3),s.x+=s.velX*i,s.y+=s.velY*i;const o=.2,a=s.y-o,l=s.y+o,h=s.x-o,d=s.x+o,f=lr(s.x,s.y,o+1,o+1);for(let m=0;m<f.length;m++){const g=f[m],_=g.x-g.width/2,p=g.x+g.width/2,u=g.y-g.height/2,T=g.y+g.height/2;if(d>_&&h<p&&l>u&&a<T){s.velY<=0?(s.y=T+o,s.velY=Og,s.bounceCount++,gs(e,s.x,s.y-.2,(Math.random()-.5)*.04,.04+Math.random()*.03,.15)):s.velY=-.05;break}}s.mesh.position.set(s.x,s.y,.2),s.mesh.rotation.z+=s.velX*8*i;const c=.9+Math.sin(n*15+s.x*5)*.15;s.mesh.scale.set(c,c,1),s.trailTimer+=t,s.trailTimer>.08&&(s.trailTimer=0,gs(e,s.x,s.y,-s.velX*.2+(Math.random()-.5)*.02,(Math.random()-.5)*.03+.02,.2+Math.random()*.1))}for(let r=Fn.length-1;r>=0;r--)Fn[r].alive||Fn.splice(r,1);Yg(e)}function Xg(n,e){const t=[];for(const i of Fn){if(!i.alive)continue;const r=.25,s=i.x-r,o=i.x+r,a=i.y-r,l=i.y+r;for(const h of n){if(!h.alive||h.type==="spike")continue;const d=h.x||h.mesh.position.x,f=h.y||h.mesh.position.y,c=d-h.width/2,m=d+h.width/2,g=f-h.height/2,_=f+h.height/2;if(o>c&&s<m&&l>g&&a<_){i.alive=!1,Kc(i,e,!0),t.push(h);break}}}return t}function Kc(n,e,t){if(e.remove(n.mesh),n.mesh.geometry.dispose(),n.mesh.material.dispose(),t)for(let i=0;i<8;i++){const r=i/8*Math.PI*2;gs(e,n.x,n.y,Math.cos(r)*(.06+Math.random()*.08),Math.sin(r)*(.06+Math.random()*.08),.3+Math.random()*.2,!0)}}function gs(n,e,t,i,r,s,o){const a=o?Vg:kg,l=Fl[Math.floor(Math.random()*Fl.length)],h=new Ze({color:l,transparent:!0,opacity:1,depthWrite:!1,side:Ve,blending:wt}),d=new De(a,h);d.position.set(e,t,.22),n.add(d),Qr.push({mesh:d,life:s,maxLife:s,vx:i,vy:r})}function Yg(n){for(let e=Qr.length-1;e>=0;e--){const t=Qr[e];t.life-=Yc,t.mesh.position.x+=t.vx*es,t.mesh.position.y+=t.vy*es,t.vy-=.001*es;const i=Math.max(0,t.life/t.maxLife);t.mesh.material.opacity=i,t.mesh.scale.set(i,i,1),t.life<=0&&(n.remove(t.mesh),t.mesh.geometry.dispose(),t.mesh.material.dispose(),Qr.splice(e,1))}}const gr=[],wa=[],Aa=[],ts=[],ns=[],Ra=[],Ca=[],Pa=[],is=[],cr=[],rs=[],La=[],rr=[],qg=11,Kg=9,jg=4,Zg=6,$g=5,Jg=12,Qg=3;function e_(){const e=document.createElement("canvas");e.width=32,e.height=32;const t=e.getContext("2d");t.clearRect(0,0,32,32);const i=["#4caf50","#66bb6a","#81c784","#a5d6a7","#388e3c","#c0ca33","#8bc34a","#689f38"],r=i[Math.floor(Math.random()*i.length)],s=t.createRadialGradient(16,14,2,16,16,14);s.addColorStop(0,r),s.addColorStop(1,"#2e7d32"),t.fillStyle=s,t.beginPath(),t.moveTo(16,2),t.quadraticCurveTo(30,10,16,30),t.quadraticCurveTo(2,10,16,2),t.fill(),t.strokeStyle="rgba(0,0,0,0.12)",t.lineWidth=.7,t.beginPath(),t.moveTo(16,4),t.lineTo(16,28),t.stroke(),t.beginPath(),t.moveTo(16,10),t.lineTo(24,7),t.stroke(),t.beginPath(),t.moveTo(16,14),t.lineTo(8,10),t.stroke(),t.beginPath(),t.moveTo(16,18),t.lineTo(22,15),t.stroke(),t.beginPath(),t.moveTo(16,22),t.lineTo(10,19),t.stroke(),t.fillStyle="rgba(255,255,255,0.08)",t.beginPath(),t.moveTo(16,4),t.quadraticCurveTo(26,10,16,20),t.quadraticCurveTo(12,10,16,4),t.fill();const o=new $e(e);return o.colorSpace=je,o.generateMipmaps=!1,o.minFilter=Ke,o}function t_(){const e=document.createElement("canvas");e.width=24,e.height=24;const t=e.getContext("2d");t.clearRect(0,0,24,24);const i=24/2,r=24/2,s=t.createRadialGradient(i,r,0,i,r,24/2);s.addColorStop(0,"rgba(255,255,220,1)"),s.addColorStop(.2,"rgba(255,240,150,0.8)"),s.addColorStop(.5,"rgba(255,220,80,0.3)"),s.addColorStop(1,"rgba(255,200,50,0)"),t.fillStyle=s,t.fillRect(0,0,24,24),t.strokeStyle="rgba(255,255,200,0.6)",t.lineWidth=1,t.beginPath(),t.moveTo(i,2),t.lineTo(i,22),t.stroke(),t.beginPath(),t.moveTo(2,r),t.lineTo(22,r),t.stroke();const o=new $e(e);return o.generateMipmaps=!1,o.minFilter=Ke,o}function n_(){const e=document.createElement("canvas");e.width=48,e.height=48;const t=e.getContext("2d");t.clearRect(0,0,48,48);const i=[["#e91e63","#f48fb1","#fce4ec"],["#2196f3","#90caf9","#e3f2fd"],["#ff9800","#ffcc80","#fff3e0"],["#9c27b0","#ce93d8","#f3e5f5"],["#ffeb3b","#fff9c4","#fffde7"],["#00bcd4","#80deea","#e0f7fa"]],r=i[Math.floor(Math.random()*i.length)];t.fillStyle="#333",t.beginPath(),t.ellipse(24,24,2,8,0,0,Math.PI*2),t.fill();const s=t.createRadialGradient(14,18,2,14,20,12);s.addColorStop(0,r[2]),s.addColorStop(.5,r[0]),s.addColorStop(1,r[1]),t.fillStyle=s,t.beginPath(),t.ellipse(14,18,10,8,-.3,0,Math.PI*2),t.fill(),t.beginPath(),t.ellipse(16,30,7,6,.3,0,Math.PI*2),t.fill();const o=t.createRadialGradient(34,18,2,34,20,12);o.addColorStop(0,r[2]),o.addColorStop(.5,r[0]),o.addColorStop(1,r[1]),t.fillStyle=o,t.beginPath(),t.ellipse(34,18,10,8,.3,0,Math.PI*2),t.fill(),t.beginPath(),t.ellipse(32,30,7,6,-.3,0,Math.PI*2),t.fill(),t.fillStyle=r[2],t.beginPath(),t.arc(14,18,3,0,Math.PI*2),t.fill(),t.beginPath(),t.arc(34,18,3,0,Math.PI*2),t.fill(),t.strokeStyle="#333",t.lineWidth=.8,t.beginPath(),t.moveTo(23,16),t.quadraticCurveTo(18,8,14,6),t.stroke(),t.beginPath(),t.moveTo(25,16),t.quadraticCurveTo(30,8,34,6),t.stroke(),t.fillStyle="#555",t.beginPath(),t.arc(14,6,1.5,0,Math.PI*2),t.fill(),t.beginPath(),t.arc(34,6,1.5,0,Math.PI*2),t.fill();const a=new $e(e);return a.colorSpace=je,a.generateMipmaps=!1,a.minFilter=Ke,a}function i_(){const e=document.createElement("canvas");e.width=16,e.height=16;const t=e.getContext("2d");t.clearRect(0,0,16,16);const i=t.createRadialGradient(8,8,0,8,8,8);i.addColorStop(0,"rgba(200,180,140,0.7)"),i.addColorStop(.5,"rgba(180,160,120,0.3)"),i.addColorStop(1,"rgba(160,140,100,0)"),t.fillStyle=i,t.fillRect(0,0,16,16);const r=new $e(e);return r.generateMipmaps=!1,r.minFilter=Ke,r}function r_(){const e=document.createElement("canvas");e.width=24,e.height=24;const t=e.getContext("2d");t.clearRect(0,0,24,24),t.fillStyle="rgba(180,150,100,0.9)",t.beginPath(),t.arc(12,14,2,0,Math.PI*2),t.fill(),t.strokeStyle="rgba(255,255,255,0.7)",t.lineWidth=.5;const i=8;for(let s=0;s<i;s++){const o=s/i*Math.PI*2-Math.PI/2,a=7+Math.random()*3,l=12+Math.cos(o)*a,h=14+Math.sin(o)*a;t.beginPath(),t.moveTo(12,14),t.lineTo(l,h),t.stroke(),t.fillStyle="rgba(255,255,255,0.5)",t.beginPath(),t.arc(l,h,1.5,0,Math.PI*2),t.fill()}t.strokeStyle="rgba(120,100,60,0.4)",t.lineWidth=.6,t.beginPath(),t.moveTo(12,16),t.lineTo(12,24),t.stroke();const r=new $e(e);return r.generateMipmaps=!1,r.minFilter=Ke,r}function s_(){const e=document.createElement("canvas");e.width=24,e.height=24;const t=e.getContext("2d");t.clearRect(0,0,24,24);const i=t.createRadialGradient(12,12,0,12,12,12);i.addColorStop(0,"rgba(200,255,100,1)"),i.addColorStop(.15,"rgba(180,255,80,0.9)"),i.addColorStop(.35,"rgba(120,220,60,0.5)"),i.addColorStop(.6,"rgba(80,180,40,0.15)"),i.addColorStop(1,"rgba(60,150,30,0)"),t.fillStyle=i,t.fillRect(0,0,24,24);const r=new $e(e);return r.generateMipmaps=!1,r.minFilter=Ke,r}function a_(){const e=document.createElement("canvas");e.width=8,e.height=8;const t=e.getContext("2d");t.clearRect(0,0,8,8);const i=t.createRadialGradient(4,4,0,4,4,4);i.addColorStop(0,"rgba(255,230,120,0.9)"),i.addColorStop(.5,"rgba(255,210,80,0.4)"),i.addColorStop(1,"rgba(255,190,50,0)"),t.fillStyle=i,t.fillRect(0,0,8,8);const r=new $e(e);return r.generateMipmaps=!1,r.minFilter=Ke,r}function o_(){const t=document.createElement("canvas");t.width=64,t.height=4;const i=t.getContext("2d"),r=i.createLinearGradient(0,0,64,0);r.addColorStop(0,"rgba(255,255,255,0)"),r.addColorStop(.3,"rgba(255,240,200,0.7)"),r.addColorStop(.7,"rgba(255,220,150,0.9)"),r.addColorStop(1,"rgba(255,200,100,0)"),i.fillStyle=r,i.fillRect(0,0,64,4);const s=new $e(t);return s.generateMipmaps=!1,s.minFilter=Ke,s}function l_(){const e=document.createElement("canvas");e.width=12,e.height=12;const t=e.getContext("2d");t.clearRect(0,0,12,12);const i=t.createRadialGradient(6,6,0,6,6,6);i.addColorStop(0,"rgba(255,255,200,1)"),i.addColorStop(.3,"rgba(255,200,50,0.8)"),i.addColorStop(.6,"rgba(255,150,0,0.3)"),i.addColorStop(1,"rgba(255,100,0,0)"),t.fillStyle=i,t.fillRect(0,0,12,12);const r=new $e(e);return r.generateMipmaps=!1,r.minFilter=Ke,r}function c_(){const e=document.createElement("canvas");e.width=64,e.height=64;const t=e.getContext("2d");t.clearRect(0,0,64,64),t.strokeStyle="rgba(255,220,100,0.8)",t.lineWidth=3,t.beginPath(),t.arc(32,32,24,0,Math.PI*2),t.stroke(),t.strokeStyle="rgba(255,255,200,0.4)",t.lineWidth=6,t.beginPath(),t.arc(32,32,20,0,Math.PI*2),t.stroke();const i=new $e(e);return i.generateMipmaps=!1,i.minFilter=Ke,i}function h_(){const t=document.createElement("canvas");t.width=16,t.height=256;const i=t.getContext("2d"),r=i.createLinearGradient(0,0,0,256);r.addColorStop(0,"rgba(255,245,200,0.12)"),r.addColorStop(.3,"rgba(255,240,180,0.06)"),r.addColorStop(.7,"rgba(255,235,160,0.02)"),r.addColorStop(1,"rgba(255,230,140,0)"),i.fillStyle=r,i.fillRect(0,0,16,256);const s=new $e(t);return s.generateMipmaps=!1,s.minFilter=Ke,s}function d_(){const t=document.createElement("canvas");t.width=80,t.height=6;const i=t.getContext("2d"),r=i.createLinearGradient(0,0,80,0);r.addColorStop(0,"rgba(255,255,255,0)"),r.addColorStop(.2,"rgba(255,255,255,0.15)"),r.addColorStop(.5,"rgba(255,255,255,0.25)"),r.addColorStop(.8,"rgba(255,255,255,0.1)"),r.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=r,i.beginPath(),i.moveTo(0,3);for(let o=0;o<80;o++)i.lineTo(o,3+Math.sin(o*.15)*2);i.lineTo(80,6),i.lineTo(0,6),i.closePath(),i.fill();const s=new $e(t);return s.generateMipmaps=!1,s.minFilter=Ke,s}const Ol=Array.from({length:4},()=>e_()),f_=t_(),Bl=Array.from({length:3},()=>n_()),u_=i_(),p_=r_(),m_=s_(),g_=a_(),__=o_(),jc=l_(),v_=c_(),x_=h_(),M_=d_(),mi={dustSmall:new Fe(.3,.3),dustMed:new Fe(.4,.4),sparkSmall:new Fe(.1,.1),sparkMed:new Fe(.15,.15),slideTrail:new Fe(1.2,.5),shockwave:new Fe(1,1),speedLine:new Fe(1.5,.06),windGust:new Fe(8,.3)};let Tn=0,Gl=0,sa=0;function S_(n){for(let e=0;e<qg;e++){const t=.3+Math.random()*.4,i=new Fe(t,t*1.2),r=Ol[Math.floor(Math.random()*Ol.length)],s=new Ze({map:r,transparent:!0,opacity:.55+Math.random()*.35,side:Ve,depthWrite:!1}),o=new De(i,s);o.position.set(Math.random()*40-20,8+Math.random()*18,-1-Math.random()*3),n.add(o),gr.push({mesh:o,baseX:o.position.x,phase:Math.random()*Math.PI*2,fallSpeed:.006+Math.random()*.014,swaySpeed:.4+Math.random()*1.2,swayAmount:1.5+Math.random()*3,rotSpeed:(Math.random()-.5)*.04,windDrift:.002+Math.random()*.006,tumblePhase:Math.random()*Math.PI*2,size:t})}for(let e=0;e<Kg;e++){const t=.12+Math.random()*.2,i=new Fe(t,t),r=new Ze({map:f_,transparent:!0,opacity:0,side:Ve,depthWrite:!1,blending:wt}),s=new De(i,r);s.position.set(Math.random()*30-15,1+Math.random()*10,-.5-Math.random()*2),n.add(s),wa.push({mesh:s,phase:Math.random()*Math.PI*2,riseSpeed:.004+Math.random()*.009,fadePhase:Math.random()*Math.PI*2,driftX:(Math.random()-.5)*.012,lifePhase:Math.random()*Math.PI*2,rotSpeed:(Math.random()-.5)*.02})}for(let e=0;e<jg;e++){const t=.5+Math.random()*.3,i=new Fe(t,t*.8),r=Bl[Math.floor(Math.random()*Bl.length)],s=new Ze({map:r,transparent:!0,opacity:.7+Math.random()*.25,side:Ve,depthWrite:!1}),o=new De(i,s);o.position.set(Math.random()*50-25,4+Math.random()*12,-.8-Math.random()*2),n.add(o),Aa.push({mesh:o,baseX:o.position.x,baseY:o.position.y,phase:Math.random()*Math.PI*2,flutterSpeed:3+Math.random()*4,pathRadius:2+Math.random()*4,pathSpeed:.2+Math.random()*.4,wingPhase:Math.random()*Math.PI*2})}for(let e=0;e<Zg;e++){const t=.35+Math.random()*.25,i=new Fe(t,t),r=new Ze({map:p_,transparent:!0,opacity:.5+Math.random()*.3,side:Ve,depthWrite:!1}),s=new De(i,r);s.position.set(Math.random()*40-20,3+Math.random()*15,-.6-Math.random()*2),n.add(s),Ra.push({mesh:s,baseX:s.position.x,phase:Math.random()*Math.PI*2,riseSpeed:.003+Math.random()*.007,swaySpeed:.3+Math.random()*.6,swayAmount:1+Math.random()*2,spinSpeed:(Math.random()-.5)*.015})}for(let e=0;e<$g;e++){const t=.25+Math.random()*.2,i=new Fe(t,t),r=new Ze({map:m_,transparent:!0,opacity:0,side:Ve,depthWrite:!1,blending:wt}),s=new De(i,r);s.position.set(Math.random()*40-20,2+Math.random()*8,-.3-Math.random()*1.5),n.add(s),Ca.push({mesh:s,baseX:s.position.x,baseY:s.position.y,phase:Math.random()*Math.PI*2,glowPhase:Math.random()*Math.PI*2,glowSpeed:1.5+Math.random()*2,pathPhase:Math.random()*Math.PI*2,pathSpeedX:.15+Math.random()*.25,pathSpeedY:.2+Math.random()*.3,pathRadiusX:1.5+Math.random()*3,pathRadiusY:.8+Math.random()*1.5})}for(let e=0;e<Jg;e++){const t=.06+Math.random()*.08,i=new Fe(t,t),r=new Ze({map:g_,transparent:!0,opacity:.3+Math.random()*.3,side:Ve,depthWrite:!1,blending:wt}),s=new De(i,r);s.position.set(Math.random()*30-15,1+Math.random()*12,-.2-Math.random()*1),n.add(s),Pa.push({mesh:s,phase:Math.random()*Math.PI*2,driftSpeedX:(Math.random()-.5)*.008,driftSpeedY:.002+Math.random()*.005,wobbleSpeed:1+Math.random()*2,wobbleAmt:.003+Math.random()*.006})}for(let e=0;e<Qg;e++){const t=1.5+Math.random()*2.5,i=18+Math.random()*12,r=new Fe(t,i),s=new Ze({map:x_,transparent:!0,opacity:0,side:Ve,depthWrite:!1,blending:wt}),o=new De(r,s);o.position.set(Math.random()*30-15,12+Math.random()*6,-3-Math.random()*2),o.rotation.z=-.15+Math.random()*.3,n.add(o),La.push({mesh:o,baseX:o.position.x,phase:Math.random()*Math.PI*2,fadeSpeed:.3+Math.random()*.5,maxOpacity:.04+Math.random()*.06,sway:.1+Math.random()*.2})}}function y_(n,e,t){var s,o,a,l,h,d;const i=n,r=t*60;sa-=t,sa<=0&&(Gl=(Math.random()-.3)*.02,sa=2+Math.random()*5,Math.random()<.3&&rr.length<3&&E_(e)),Tn+=(Gl-Tn)*.02*r;for(let f=0;f<gr.length;f++){const c=gr[f];c.phase+=t*c.swaySpeed,c.tumblePhase+=t*1.8,c.mesh.position.x=c.baseX+e+Math.sin(c.phase)*c.swayAmount,c.mesh.position.y-=c.fallSpeed*r,c.mesh.position.x+=(c.windDrift+Tn*3)*r,c.mesh.rotation.z+=c.rotSpeed*r,c.mesh.rotation.x=Math.sin(c.tumblePhase*.7)*.5,c.mesh.rotation.y=Math.cos(c.tumblePhase*.5)*.3;const m=1+Math.abs(Tn)*5;c.mesh.scale.setScalar(m),c.mesh.position.y<-3&&(c.mesh.position.y=20+Math.random()*8,c.baseX=(Math.random()-.5)*40,c.phase=Math.random()*Math.PI*2)}for(let f=0;f<wa.length;f++){const c=wa[f];c.phase+=t,c.fadePhase+=.035*r,c.mesh.position.y+=c.riseSpeed*r,c.mesh.position.x+=(c.driftX+Math.sin(c.phase*2)*.003+Tn)*r,c.mesh.rotation.z+=c.rotSpeed*r;const m=Math.sin(c.fadePhase)*.5+.5,g=Math.sin(c.fadePhase*2.7+1.3)*.3+.7;c.mesh.material.opacity=m*g*.65;const _=.6+m*.6;c.mesh.scale.set(_,_,1),c.mesh.position.y>18&&(c.mesh.position.y=.5+Math.random()*2,c.mesh.position.x=e+(Math.random()-.5)*28,c.fadePhase=Math.random()*Math.PI*2),Math.abs(c.mesh.position.x-e)>18&&(c.mesh.position.x=e+(Math.random()-.5)*28)}for(let f=0;f<Aa.length;f++){const c=Aa[f];c.phase+=t*c.pathSpeed,c.wingPhase+=t*c.flutterSpeed;const m=Math.sin(c.phase)*c.pathRadius,g=Math.sin(c.phase*2)*c.pathRadius*.4;c.mesh.position.x=c.baseX+e*.3+m+Tn*5,c.mesh.position.y=c.baseY+g;const _=Math.abs(Math.sin(c.wingPhase));c.mesh.scale.x=.4+_*.8,Math.cos(c.phase)*c.pathSpeed<0&&(c.mesh.scale.x*=-1),c.mesh.position.y+=Math.sin(i*1.5+c.phase)*.02,Math.abs(c.baseX+e*.3-e)>25&&(c.baseX=(Math.random()-.5)*20)}for(let f=0;f<Ra.length;f++){const c=Ra[f];c.phase+=t*c.swaySpeed,c.mesh.position.y+=c.riseSpeed*r,c.mesh.position.x=c.baseX+e+Math.sin(c.phase)*c.swayAmount+Tn*8,c.mesh.rotation.z+=c.spinSpeed*r,c.mesh.position.y+=Math.sin(c.phase*.7)*.003,c.mesh.position.y>22&&(c.mesh.position.y=2+Math.random()*3,c.baseX=(Math.random()-.5)*40,c.phase=Math.random()*Math.PI*2)}for(let f=0;f<Ca.length;f++){const c=Ca[f];c.glowPhase+=t*c.glowSpeed,c.pathPhase+=t;const m=Math.sin(c.pathPhase*c.pathSpeedX)*c.pathRadiusX,g=Math.cos(c.pathPhase*c.pathSpeedY)*c.pathRadiusY+Math.sin(c.pathPhase*c.pathSpeedY*.7)*c.pathRadiusY*.3;c.mesh.position.x=c.baseX+e*.5+m+Tn*2,c.mesh.position.y=c.baseY+g;const _=Math.sin(c.glowPhase),p=_>.3?Math.pow((_-.3)/.7,.5):0;c.mesh.material.opacity=p*.8;const u=.8+p*.6;c.mesh.scale.set(u,u,1),Math.abs(c.baseX+e*.5-e)>20&&(c.baseX=(Math.random()-.5)*25)}for(let f=0;f<Pa.length;f++){const c=Pa[f];c.phase+=t*c.wobbleSpeed,c.mesh.position.x+=c.driftSpeedX+Math.sin(c.phase)*c.wobbleAmt+Tn*1.5,c.mesh.position.y+=c.driftSpeedY+Math.cos(c.phase*.8)*c.wobbleAmt*.5;const m=Math.min(1,(c.mesh.position.y-1)/8);c.mesh.material.opacity=.2+m*.3,(c.mesh.position.y>16||Math.abs(c.mesh.position.x-e)>20)&&(c.mesh.position.y=1+Math.random()*3,c.mesh.position.x=e+(Math.random()-.5)*28)}for(let f=0;f<La.length;f++){const c=La[f];c.phase+=t*c.fadeSpeed;const m=Math.sin(c.phase)*.5+.5;c.mesh.material.opacity=m*c.maxOpacity,c.mesh.position.x=c.baseX+e+Math.sin(c.phase*.3)*c.sway,c.mesh.rotation.z+=3e-4*r,Math.abs(c.baseX+e-c.mesh.position.x)>25&&(c.baseX=(Math.random()-.5)*30)}for(let f=rr.length-1;f>=0;f--){const c=rr[f];c.life-=t,c.mesh.position.x+=c.speed*r,c.mesh.position.y+=c.vy*r;const m=c.life/c.maxLife;c.mesh.material.opacity=m*.2,c.mesh.scale.x=1+(1-m)*2,c.life<=0&&((s=c.mesh.parent)==null||s.remove(c.mesh),c.mesh.geometry.dispose(),c.mesh.material.dispose(),rr.splice(f,1))}for(let f=ts.length-1;f>=0;f--){const c=ts[f];c.life-=t,c.mesh.position.x+=c.vx*r,c.mesh.position.y+=c.vy*r,c.vy+=.001*r,c.vx*=Math.pow(.98,r);const m=Math.max(0,c.life/c.maxLife);c.mesh.material.opacity=m*.5;const g=.5+(1-m)*1.5;c.mesh.scale.set(g,g,1),c.mesh.rotation.z+=.02*r,c.life<=0&&((o=c.mesh.parent)==null||o.remove(c.mesh),c.mesh.geometry.dispose(),c.mesh.material.dispose(),ts.splice(f,1))}for(let f=ns.length-1;f>=0;f--){const c=ns[f];c.life-=t;const m=Math.max(0,c.life/c.maxLife);c.mesh.material.opacity=m*.35,c.mesh.position.y+=.003*r;const g=1+(1-m)*.6;c.mesh.scale.set(g,g*.4,1),c.life<=0&&((a=c.mesh.parent)==null||a.remove(c.mesh),c.mesh.geometry.dispose(),c.mesh.material.dispose(),ns.splice(f,1))}for(let f=is.length-1;f>=0;f--){const c=is[f];c.life-=t,c.mesh.position.x+=c.vx*r;const m=Math.max(0,c.life/c.maxLife);c.mesh.material.opacity=m*.6,c.mesh.scale.x=1+(1-m)*1.5,c.life<=0&&((l=c.mesh.parent)==null||l.remove(c.mesh),c.mesh.geometry.dispose(),c.mesh.material.dispose(),is.splice(f,1))}for(let f=cr.length-1;f>=0;f--){const c=cr[f];c.life-=t,c.mesh.position.x+=c.vx*r,c.mesh.position.y+=c.vy*r,c.vy-=.003*r,c.vx*=Math.pow(.97,r);const m=Math.max(0,c.life/c.maxLife);c.mesh.material.opacity=m*.9;const g=m*.8;c.mesh.scale.set(g,g,1),c.life<=0&&((h=c.mesh.parent)==null||h.remove(c.mesh),c.mesh.geometry.dispose(),c.mesh.material.dispose(),cr.splice(f,1))}for(let f=rs.length-1;f>=0;f--){const c=rs[f];c.life-=t;const m=Math.max(0,c.life/c.maxLife),g=1+(1-m)*3;c.mesh.scale.set(g,g,1),c.mesh.material.opacity=m*.7,c.life<=0&&((d=c.mesh.parent)==null||d.remove(c.mesh),c.mesh.geometry.dispose(),c.mesh.material.dispose(),rs.splice(f,1))}}function E_(n){const e=new Ze({map:M_,transparent:!0,opacity:.15,side:Ve,depthWrite:!1}),t=new De(mi.windGust,e);t.position.set(n-12,3+Math.random()*10,-.5),t.rotation.z=(Math.random()-.5)*.1;const i=gr.length>0?gr[0].mesh.parent:null;i&&i.add(t),rr.push({mesh:t,life:1.5+Math.random()*1,maxLife:2,speed:.15+Math.random()*.1,vy:(Math.random()-.5)*.01})}function wn(n,e,t,i,r){i=Math.min(i,4);for(let s=0;s<i;s++){const o=new Ze({map:u_,transparent:!0,opacity:.4,side:Ve,depthWrite:!1}),a=new De(mi.dustSmall,o);a.position.set(e+(Math.random()-.5)*.3,t-.3,.05),n.add(a),ts.push({mesh:a,vx:-r*(.02+Math.random()*.04)+(Math.random()-.5)*.02,vy:.01+Math.random()*.02,life:.3+Math.random()*.3,maxLife:.5})}}function T_(n,e,t,i){const r=new Ze({color:16766287,transparent:!0,opacity:.3,side:Ve,depthWrite:!1,blending:wt}),s=new De(mi.slideTrail,r);s.position.set(e,t-.15,.08),s.scale.x=i>0?1:-1,n.add(s),ns.push({mesh:s,life:.25,maxLife:.25})}function Zc(n,e,t,i,r){r=Math.min(r||2,2);for(let s=0;s<r;s++){const o=new Ze({map:__,transparent:!0,opacity:.5,side:Ve,depthWrite:!1,blending:wt}),a=new De(mi.speedLine,o);a.position.set(e-i*(.5+Math.random()*.8),t+(Math.random()-.5)*.8,.06),i<0&&(a.scale.x=-1),n.add(a),is.push({mesh:a,vx:-i*(.08+Math.random()*.06),life:.15+Math.random()*.1,maxLife:.25})}}function Ia(n,e,t,i,r){r=Math.min(r||2,3);for(let s=0;s<r;s++){const o=new Ze({map:jc,transparent:!0,opacity:.9,side:Ve,depthWrite:!1,blending:wt}),a=new De(mi.sparkSmall,o);a.position.set(e+(Math.random()-.5)*.4,t-.45,.1),n.add(a),cr.push({mesh:a,vx:-i*(.03+Math.random()*.05)+(Math.random()-.5)*.03,vy:.03+Math.random()*.06,life:.15+Math.random()*.15,maxLife:.3})}}function b_(n,e,t){const i=new Ze({map:v_,transparent:!0,opacity:.7,side:Ve,depthWrite:!1,blending:wt}),r=new De(mi.shockwave,i);r.position.set(e,t,.15),n.add(r),rs.push({mesh:r,life:.3,maxLife:.3});for(let s=0;s<4;s++){const o=new Ze({map:jc,transparent:!0,opacity:1,side:Ve,depthWrite:!1,blending:wt}),a=new De(mi.sparkMed,o);a.position.set(e,t,.12),n.add(a);const l=s/4*Math.PI*2+Math.random()*.4;cr.push({mesh:a,vx:Math.cos(l)*(.06+Math.random()*.08),vy:Math.sin(l)*(.04+Math.random()*.06)+.02,life:.3+Math.random()*.2,maxLife:.5})}}const he={velY:0,velX:0,isGrounded:!1,isSliding:!1},Pt={left:!1,right:!1,up:!1,fire:!1,down:!1};let re,Da,Ua,Tt,mn=!0,ii=0,oi=0,aa=0,oa=0,ss=0,as=0,Hi=0,hr=0;const $c=.5,w_=.3,Jc=.45,zl=.45,Hl=1.45;let sn=null,Kr=0;new Te(0);const A_=new Te(16733440),R_=new Te(8069026),C_=new Te(16752640),P_=new Te(16729088),kl=new Te;let Vl=!1,Kt=null,Bi=0;function L_(){return he.isSliding}function I_(){return mn}function D_(){return Hi}const Gt={left:!1,right:!1,up:!1,down:!1,fire:!1};let la=[];const ca=.3;let Na=!1;function U_(){const n=navigator.getGamepads?navigator.getGamepads():[];let e=null;for(let m=0;m<n.length;m++)if(n[m]&&n[m].connected){e=n[m];break}if(Gt.left=!1,Gt.right=!1,Gt.up=!1,Gt.down=!1,Gt.fire=!1,!e){Na=!1,la=[];return}Na=!0;const t=Array.from(e.buttons,m=>m.pressed),i=la,r=e.axes,s=r[0]||0,o=r[1]||0;Gt.left=s<-ca||t[14],Gt.right=s>ca||t[15],Gt.down=o>ca||t[13];const a=t[0]||t[12],l=i.length>0&&(i[0]||i[12]);Gt.up=a,a&&!l&&he.isGrounded&&!he.isSliding&&re&&(he.velY=ue.jumpForce,he.isGrounded=!1,wn(Tt,re.position.x,re.position.y,3,mn?1:-1)),!a&&l&&he.velY>0&&(he.velY*=ue.jumpCutMultiplier);const h=t[1]||t[3]||t[5],d=i.length>0&&(i[1]||i[3]||i[5]);Gt.fire=h,h&&!d&&Ss()&&re&&qc(Tt,re.position.x,re.position.y);const f=t[2]||t[4]||t[13],c=i.length>0&&(i[2]||i[4]||i[13]);f&&!c&&he.isGrounded&&oi<=0&&!he.isSliding&&eh(),la=t}const N_=ue.playerSize*1.15,Qc=ue.playerSize*1.5,F_=(Qc-ue.playerSize)/2;function Wl(n){return new Promise(e=>{const t=new Image;t.onload=()=>{const i=t.width,r=t.height,s=document.createElement("canvas");s.width=i,s.height=r;const o=s.getContext("2d");o.drawImage(t,0,0);const a=o.getImageData(0,0,i,r),l=a.data;for(let b=0;b<l.length;b+=4){const G=l[b],x=l[b+1],E=l[b+2];if(l[b+3]<10)continue;const V=Math.max(G,x,E)-Math.min(G,x,E),Q=(G+x+E)/3;V<35&&Q>70&&Q<230&&(l[b+3]=0)}const h=new Uint8Array(i*r);for(let b=0;b<h.length;b++)h[b]=l[b*4+3];for(let b=1;b<r-1;b++)for(let G=1;G<i-1;G++){const x=b*i+G;if(!h[x])continue;let E=0;for(let z=-1;z<=1;z++)for(let V=-1;V<=1;V++)(V||z)&&!h[(b+z)*i+(G+V)]&&E++;E>=6&&(l[x*4+3]=0)}const d=i>>1,f=r>>1;let c=-1;for(let b=0;b<Math.max(i,r)&&c<0;b++)for(let G=-b;G<=b&&c<0;G++)for(let x=-b;x<=b&&c<0;x++){if(Math.abs(x)!==b&&Math.abs(G)!==b)continue;const E=d+x,z=f+G;E>=0&&E<i&&z>=0&&z<r&&l[(z*i+E)*4+3]>10&&(c=z*i+E)}if(c>=0){const b=new Uint8Array(i*r),G=[c];b[c]=1;let x=0;for(;x<G.length;){const E=G[x++],z=E/i|0,V=E%i;for(let Q=-1;Q<=1;Q++)for(let C=-1;C<=1;C++){if(!C&&!Q)continue;const N=V+C,k=z+Q;if(N>=0&&N<i&&k>=0&&k<r){const W=k*i+N;!b[W]&&l[W*4+3]>10&&(b[W]=1,G.push(W))}}}for(let E=0;E<i*r;E++)l[E*4+3]>0&&!b[E]&&(l[E*4+3]=0)}o.putImageData(a,0,0);const m=o.getImageData(0,0,i,r).data;let g=i,_=0,p=r,u=0;for(let b=0;b<r;b++)for(let G=0;G<i;G++)m[(b*i+G)*4+3]>10&&(G<g&&(g=G),G>_&&(_=G),b<p&&(p=b),b>u&&(u=b));const T=2;g=Math.max(0,g-T),p=Math.max(0,p-T),_=Math.min(i-1,_+T),u=Math.min(r-1,u+T);const y=_-g+1,w=u-p+1,P=document.createElement("canvas");P.width=y,P.height=w,P.getContext("2d").drawImage(s,g,p,y,w,0,0,y,w);const R=new $e(P);R.magFilter=Ke,R.minFilter=Ke,R.colorSpace=je,e(R)},t.src=n})}function O_(n){Tt=n,Wl("assets/images/characters/mario_right.png").then(g=>{Ua=g,re&&(re.material.map=g,re.material.needsUpdate=!0,re.visible=!0)}),Wl("assets/images/characters/mario_left.png").then(g=>{Da=g});const e=new Fe(N_,Qc);e.translate(0,F_,0);const t=new Ze({transparent:!0,alphaTest:.5,side:Ve,depthWrite:!1});re=new De(e,t),re.position.set(4,4,.1),re.visible=!1,re.castShadow=!1,n.add(re);const i=new Fe(ue.playerSize*2,ue.playerSize*2),r=document.createElement("canvas");r.width=64,r.height=64;const s=r.getContext("2d"),o=s.createRadialGradient(32,32,5,32,32,32);o.addColorStop(0,"rgba(255,255,100,0.5)"),o.addColorStop(.5,"rgba(255,200,0,0.2)"),o.addColorStop(1,"rgba(255,150,0,0)"),s.fillStyle=o,s.fillRect(0,0,64,64);const a=new $e(r),l=new Ze({map:a,transparent:!0,opacity:0,depthWrite:!1,side:Ve,blending:wt});sn=new De(i,l),sn.position.set(4,4,.05),n.add(sn);const h=document.createElement("canvas");h.width=32,h.height=16;const d=h.getContext("2d"),f=d.createLinearGradient(0,0,32,0);f.addColorStop(0,"rgba(255,200,50,0)"),f.addColorStop(.5,"rgba(255,200,50,0.6)"),f.addColorStop(1,"rgba(255,200,50,0)"),d.fillStyle=f,d.beginPath(),d.moveTo(6,0),d.lineTo(26,0),d.lineTo(16,14),d.closePath(),d.fill();const c=new $e(h),m=new Ze({map:c,transparent:!0,opacity:0,side:Ve,depthWrite:!1,blending:wt});return Kt=new De(new Fe(.4,.2),m),Kt.position.set(4,3,.12),n.add(Kt),window.addEventListener("keydown",g=>{(g.code==="ArrowLeft"||g.code==="KeyA")&&(Pt.left=!0),(g.code==="ArrowRight"||g.code==="KeyD")&&(Pt.right=!0),(g.code==="ArrowUp"||g.code==="KeyW"||g.code==="Space")&&he.isGrounded&&!he.isSliding&&(Pt.up=!0,he.velY=ue.jumpForce,he.isGrounded=!1,wn(Tt,re.position.x,re.position.y,3,mn?1:-1)),(g.code==="KeyX"||g.code==="KeyF"||g.code==="ShiftRight"||g.code==="ShiftLeft")&&!Pt.fire&&(Pt.fire=!0,Ss()&&qc(Tt,re.position.x,re.position.y)),(g.code==="ArrowDown"||g.code==="KeyS")&&!Pt.down&&(Pt.down=!0,he.isGrounded&&oi<=0&&!he.isSliding&&eh())}),window.addEventListener("keyup",g=>{(g.code==="ArrowLeft"||g.code==="KeyA")&&(Pt.left=!1),(g.code==="ArrowRight"||g.code==="KeyD")&&(Pt.right=!1),(g.code==="ArrowUp"||g.code==="KeyW"||g.code==="Space")&&(Pt.up=!1,he.velY>0&&(he.velY*=ue.jumpCutMultiplier)),(g.code==="KeyX"||g.code==="KeyF"||g.code==="ShiftRight"||g.code==="ShiftLeft")&&(Pt.fire=!1),(g.code==="ArrowDown"||g.code==="KeyS")&&(Pt.down=!1)}),re}function eh(){he.isSliding=!0,ii=$c,oi=w_,ss=0,as=0;const n=mn?1:-1;he.velX=n*Jc,wn(Tt,re.position.x,re.position.y,8,n),Zc(Tt,re.position.x,re.position.y,n,4),Ia(Tt,re.position.x,re.position.y,n,5),hr>0?Hi++:Hi=1,hr=1.5,Bi=.06}function B_(n){if(!re)return;U_();const e=n*60,t=Date.now(),i=!he.isGrounded;if(oi>0&&(oi-=n),hr>0&&(hr-=n,hr<=0&&(Hi=0)),Bi>.001?Bi*=Math.pow(.88,e):Bi=0,he.isSliding)if(ii-=n,ii<=0||!he.isGrounded){he.isSliding=!1,ii=0;const d=mn?1:-1;wn(Tt,re.position.x,re.position.y,4,-d)}else{const d=mn?1:-1,f=ii/$c,c=.4+f*.6;he.velX=d*Jc*c;const m=1-Math.pow(1-f,2),g=zl+(1-zl)*(1-m)*.3,_=Hl-(Hl-1)*(1-m)*.5;re.scale.set(_,g,1);const p=.2*f;re.rotation.z=d*-p,aa+=n,aa>.05&&(aa=0,T_(Tt,re.position.x,re.position.y,d)),oa+=n,oa>.07&&(oa=0,wn(Tt,re.position.x-d*.4,re.position.y,2,d)),as+=n,as>.08&&(as=0,Zc(Tt,re.position.x,re.position.y,d,2)),ss+=n,ss>.06&&(ss=0,Ia(Tt,re.position.x,re.position.y,d,2))}if(!he.isSliding){const d=he.isGrounded?ue.playerSpeed:ue.playerSpeed*.92,f=he.isGrounded?Math.pow(.72,e):Math.pow(.88,e);Pt.left||Gt.left?(he.velX=-d,Da&&(re.material.map=Da),mn=!1,Nl(!1)):Pt.right||Gt.right?(he.velX=d,Ua&&(re.material.map=Ua),mn=!0,Nl(!0)):he.velX*=f,re.rotation.z*=Math.pow(.85,e)}let r=re.position.x+he.velX*e,s=re.position.y,o=Ul(r,re.position.y,he,re.position);if(o.hitX){if(he.velX=0,he.isSliding){he.isSliding=!1,ii=0;const d=mn?1:-1;wn(Tt,re.position.x,re.position.y,6,-d),Ia(Tt,re.position.x,re.position.y,d,6),Bi=.1}r>re.position.x?r=o.wallX-ue.playerSize/2-.01:r=o.wallX+ue.playerSize/2+.01}re.position.x=r,he.velY+=ue.gravity*e,he.velY<ue.maxFallSpeed&&(he.velY=ue.maxFallSpeed),s=re.position.y+he.velY*e;let a=Ul(re.position.x,s,he,re.position);he.isGrounded=!1,a.hitY&&(he.velY=0,a.groundY!==null?(s=a.groundY+ue.playerSize/2,he.isGrounded=!0):a.ceilY!==null&&(s=a.ceilY-ue.playerSize/2,Ug(a.ceilY,re.position.x,Tt))),re.position.y=s,Vl&&he.isGrounded&&wn(Tt,re.position.x,re.position.y,4,0),Vl=i,re.position.y<-5&&(re.position.set(4,4,.1),he.velY=0,he.isSliding=!1,ii=0,Hi=0),he.isGrounded&&!he.isSliding&&Math.abs(he.velX)>ue.playerSpeed*.7?(Kr+=n,Kr>.25&&(Kr=0,wn(Tt,re.position.x,re.position.y,1,mn?1:-1))):Kr=0,Kt&&Kt.material.opacity>0&&!(he.isGrounded&&oi<=0&&!he.isSliding&&(Pt.down||Gt.down))&&(Kt.material.opacity*=Math.pow(.9,e)),Kt&&(Kt.position.x=re.position.x,Kt.position.y=re.position.y-ue.playerSize*.75,Kt.position.z=.12,he.isGrounded&&oi<=0&&!he.isSliding&&(Pt.down||Gt.down)?(Kt.material.opacity=.5+Math.sin(t*.01)*.3,Kt.scale.y=.8+Math.sin(t*.012)*.2):Kt.material.opacity*=Math.pow(.9,e));const l=$r();if(l>0&&sn){sn.visible=!0,sn.position.copy(re.position),sn.position.z=.05,sn.material.opacity=.4+Math.sin(t*.01)*.2;const d=t*.003%1;kl.setHSL(d,.8,.7),re.material.color.copy(kl);const f=1+Math.sin(t*.008)*.05;sn.scale.set(f*1.2,f*1.2,1)}else sn&&(sn.visible=!1),re.material.color.setHex(16777215);const h=Ta();if(h>0&&!he.isSliding?(re.scale.set(1.5,1.5,1),l<=0&&re.material.color.copy(R_)):he.isSliding||l<=0&&(re.scale.set(1,1,1),re.material.color.setHex(16777215)),Ss()&&l<=0&&h<=0&&re.material.color.copy(A_),he.isSliding&&l<=0){const d=Hi>2?P_:C_;re.material.color.copy(d)}}const pt=new m0;pt.fog=new qa(8900331,.003);const Xl=window.innerWidth/window.innerHeight,Hn=17,mt=new Xa(Hn*Xl/-2,Hn*Xl/2,Hn/2,Hn/-2,.1,100);mt.position.set(0,5,20);const Yn=new Pc({antialias:!1,alpha:!0,powerPreference:"high-performance"});Yn.setSize(window.innerWidth,window.innerHeight);Yn.setPixelRatio(1);Yn.shadowMap.enabled=!1;Yn.toneMapping=Rn;document.body.appendChild(Yn.domElement);pt.add(new E0(16777215,.7));const to=new y0(16774368,.4);to.position.set(5,10,8);to.castShadow=!1;pt.add(to);Lg(pt);const lt=O_(pt);S_(pt);const Yl=document.getElementById("score"),ql=document.getElementById("coin-count"),Kl=document.getElementById("lives"),ha=document.getElementById("power-status"),ei=document.getElementById("slide-status");document.getElementById("combo-display");const G_=220*ue.blockSize;let dr=0,z_=.9;function Ni(n){dr=Math.max(dr,n)}function H_(n,e,t){const i=document.querySelector(".combo-popup-active");i&&i.remove();const r=document.createElement("div");r.className="combo-popup-active",r.textContent=t>=3?`⚡ ${t}X SLIDE COMBO! ⚡`:`💨 SLIDE KILL x${t}!`,r.style.cssText=`
    position: fixed;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%) scale(0.5);
    font-family: 'Press Start 2P', monospace;
    font-size: ${t>=3?"1.2rem":"0.9rem"};
    color: ${t>=3?"#ffcc00":"#ffa500"};
    text-shadow: 0 0 20px rgba(255,180,0,0.8), 2px 2px 0 #000;
    pointer-events: none;
    z-index: 50;
    animation: comboPopAnim 1.2s ease-out forwards;
    white-space: nowrap;
  `,document.body.appendChild(r),setTimeout(()=>r.remove(),1200)}const jl=new T0;let da=!1,Zl=!1,Fa=0,fa=0,$l=0,Oa=1;function th(){var g,_;if(requestAnimationFrame(th),da||Zl){if(Na){const p=navigator.getGamepads?navigator.getGamepads():[];for(let u=0;u<p.length;u++){const T=p[u];if(T&&T.connected&&((g=T.buttons[9])!=null&&g.pressed||(_=T.buttons[0])!=null&&_.pressed)){location.reload();return}}}Yn.render(pt,mt);return}fa++;const n=jl.getDelta(),e=Math.min(n,.05),t=jl.getElapsedTime();B_(e),Dg(t,e),F0(t,e),rg(t,pt,lt.position.x,e),Tg(t,pt,e),Wg(t,pt,e),Ag(pt,e),y_(t,mt.position.x,e),O0(lt.position.x,lt.position.y,pt);const i=bg(lt.position.x,lt.position.y,pt);i.addLife&&B0(),i.starPower&&G0(10),Xg(Ht,pt).forEach(p=>{ra(p,pt),Ni(.08)});const s=$r()>0,o=L_();if(s){const p=ue.playerSize/2,u=lt.position.x-p,T=lt.position.x+p,y=lt.position.y-p,w=lt.position.y+p;for(const P of Ht){if(!P.alive)continue;const R=P.type==="spike"?P.mesh.position.x:P.x,b=P.type==="spike"?P.mesh.position.y:P.y,G=R-P.width/2,x=R+P.width/2,E=b-P.height/2,z=b+P.height/2;T>G&&u<x&&w>E&&y<z&&P.type!=="spike"&&(ra(P,pt),Ni(.1))}}else if(o){const p=ue.playerSize/2,u=ue.playerSize*.75,T=ue.playerSize*.35,y=lt.position.x-u,w=lt.position.x+u,P=lt.position.y-p,R=lt.position.y-p+T;let b=!1;for(const G of Ht){if(!G.alive||G.type==="spike"||G.type==="bulletbill")continue;const x=G.x,E=G.y,z=x-G.width/2,V=x+G.width/2,Q=E-G.height/2,C=E+G.height/2;if(w>z&&y<V&&R>Q&&P<C){ra(G,pt);const N=D_(),k=50*N;Fa+=k,Ni(.15),b_(pt,x,E),wn(pt,x,E,6,I_()?1:-1),b=!0,H_(x,E,N)}}if(!b){const G=Dl(lt.position.x,lt.position.y,he.velY,pt);G.bounce&&(he.velY=.35),G.hit&&(he.velY=.3,he.velX=he.velX>0?-.15:.15,Ni(.15),G.lives<=0&&(da=!0,Ba("game-over")))}}else{const p=Dl(lt.position.x,lt.position.y,he.velY,pt);p.bounce&&(he.velY=.35,Ni(.06)),p.hit&&(he.velY=.3,he.velX=he.velX>0?-.15:.15,Ni(.18),p.lives<=0&&(da=!0,Ba("game-over")))}const a=hg();s?lt.visible=!0:lt.visible=a>0?Math.floor(a*12)%2===0:!0,lt.position.x>=G_&&(Zl=!0,k_());const l=e*60,h=Math.max(dr,Bi),d=lt.position.x,f=lt.position.y+2;mt.position.x+=(d-mt.position.x)*.08*l,mt.position.y+=(f-mt.position.y)*.04*l,h>.001?(mt.position.x+=(Math.random()-.5)*h*2,mt.position.y+=(Math.random()-.5)*h*2,dr*=Math.pow(z_,l)):dr=0;let c;o?c=1-.015:c=1,mt.zoom+=(c-mt.zoom)*(o?.1:.05)*l,Math.abs(mt.zoom-Oa)>1e-4&&(mt.updateProjectionMatrix(),Oa=mt.zoom);const m=Math.round(-mt.position.x*20);if(m!==$l&&(document.body.style.backgroundPosition=`${m}px center`,$l=m),fa%4===0){if(Yl){let p=Wc()+Uc()+Math.floor(lt.position.x)+Fa;Yl.innerText=`Score: ${Math.max(0,p)}`}if(ql&&(ql.innerText=`🪙 × ${N0()}`),Kl&&(Kl.innerText="❤️".repeat(Math.max(0,Fc()))),ha){let p="";$r()>0?p=`⭐ ${Math.ceil($r())}s`:Ss()&&(p="🔥 FIRE"),Ta()>0&&(p+=(p?" | ":"")+`🍄 ${Math.ceil(Ta())}s`),ha.innerText=p,ha.style.display=p?"block":"none"}}if(fa%4===0&&ei)if(o)ei.innerText="⚡ SLIDING",ei.style.display="block",ei.style.opacity="1";else{const p=parseFloat(ei.style.opacity||"0");p>0?ei.style.opacity=String(Math.max(0,p-.15)):ei.style.display="none"}Yn.render(pt,mt)}function Ba(n){const e=document.getElementById(n);e&&(e.style.display="flex")}function k_(){let n=Wc()+Uc()+Math.floor(lt.position.x)+Fa;n+=Fc()*200,n<0&&(n=0);const e=document.getElementById("final-score-display");e&&(e.innerText=`Final Score: ${n}`),Ba("victory")}var Jl;(Jl=document.getElementById("restart-btn"))==null||Jl.addEventListener("click",()=>location.reload());var Ql;(Ql=document.getElementById("replay-btn"))==null||Ql.addEventListener("click",()=>location.reload());window.addEventListener("resize",()=>{const n=window.innerWidth/window.innerHeight;mt.left=Hn*n/-2,mt.right=Hn*n/2,mt.top=Hn/2,mt.bottom=Hn/-2,mt.updateProjectionMatrix(),Oa=mt.zoom,Yn.setSize(window.innerWidth,window.innerHeight)});th();
