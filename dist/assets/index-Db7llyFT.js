(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Da="160",Zc=0,Ja=1,jc=2,Hl=1,$c=2,bn=3,Xn=0,Ht=1,We=2,kn=0,zi=1,Tt=2,Qa=3,eo=4,Jc=5,ii=100,Qc=101,eh=102,to=103,no=104,th=200,nh=201,ih=202,rh=203,ca=204,ha=205,sh=206,ah=207,oh=208,lh=209,ch=210,hh=211,dh=212,fh=213,uh=214,ph=0,mh=1,gh=2,as=3,_h=4,vh=5,xh=6,Mh=7,kl=0,Sh=1,yh=2,wn=0,Eh=1,Th=2,bh=3,Ah=4,wh=5,Rh=6,Vl=300,ki=301,Vi=302,da=303,fa=304,gs=306,hn=1e3,ln=1001,ua=1002,je=1003,io=1004,bs=1005,$e=1006,Ch=1007,fr=1008,Vn=1009,Ph=1010,Lh=1011,Ia=1012,Wl=1013,On=1014,Bn=1015,ur=1016,Xl=1017,Yl=1018,ai=1020,Dh=1021,cn=1023,Ih=1024,Uh=1025,oi=1026,Wi=1027,Nh=1028,ql=1029,Fh=1030,Kl=1031,Zl=1033,As=33776,ws=33777,Rs=33778,Cs=33779,ro=35840,so=35841,ao=35842,oo=35843,jl=36196,lo=37492,co=37496,ho=37808,fo=37809,uo=37810,po=37811,mo=37812,go=37813,_o=37814,vo=37815,xo=37816,Mo=37817,So=37818,yo=37819,Eo=37820,To=37821,Ps=36492,bo=36494,Ao=36495,Oh=36283,wo=36284,Ro=36285,Co=36286,$l=3e3,li=3001,Bh=3200,zh=3201,Gh=0,Hh=1,en="",Ze="srgb",Rn="srgb-linear",Ua="display-p3",_s="display-p3-linear",os="linear",ot="srgb",ls="rec709",cs="p3",gi=7680,Po=519,kh=512,Vh=513,Wh=514,Jl=515,Xh=516,Yh=517,qh=518,Kh=519,Lo=35044,Do="300 es",pa=1035,An=2e3,hs=2001;class Yi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const r=this._listeners[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const Rt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ls=Math.PI/180,ma=180/Math.PI;function vr(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Rt[n&255]+Rt[n>>8&255]+Rt[n>>16&255]+Rt[n>>24&255]+"-"+Rt[e&255]+Rt[e>>8&255]+"-"+Rt[e>>16&15|64]+Rt[e>>24&255]+"-"+Rt[t&63|128]+Rt[t>>8&255]+"-"+Rt[t>>16&255]+Rt[t>>24&255]+Rt[i&255]+Rt[i>>8&255]+Rt[i>>16&255]+Rt[i>>24&255]).toLowerCase()}function zt(n,e,t){return Math.max(e,Math.min(t,n))}function Zh(n,e){return(n%e+e)%e}function Ds(n,e,t){return(1-t)*n+t*e}function Io(n){return(n&n-1)===0&&n!==0}function ga(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function ji(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Ot(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}class it{constructor(e=0,t=0){it.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(zt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class qe{constructor(e,t,i,r,s,o,a,c,h){qe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,h)}set(e,t,i,r,s,o,a,c,h){const d=this.elements;return d[0]=e,d[1]=r,d[2]=a,d[3]=t,d[4]=s,d[5]=c,d[6]=i,d[7]=o,d[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],c=i[6],h=i[1],d=i[4],f=i[7],l=i[2],m=i[5],g=i[8],_=r[0],p=r[3],u=r[6],T=r[1],M=r[4],b=r[7],L=r[2],w=r[5],A=r[8];return s[0]=o*_+a*T+c*L,s[3]=o*p+a*M+c*w,s[6]=o*u+a*b+c*A,s[1]=h*_+d*T+f*L,s[4]=h*p+d*M+f*w,s[7]=h*u+d*b+f*A,s[2]=l*_+m*T+g*L,s[5]=l*p+m*M+g*w,s[8]=l*u+m*b+g*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],h=e[7],d=e[8];return t*o*d-t*a*h-i*s*d+i*a*c+r*s*h-r*o*c}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],h=e[7],d=e[8],f=d*o-a*h,l=a*c-d*s,m=h*s-o*c,g=t*f+i*l+r*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=f*_,e[1]=(r*h-d*i)*_,e[2]=(a*i-r*o)*_,e[3]=l*_,e[4]=(d*t-r*c)*_,e[5]=(r*s-a*t)*_,e[6]=m*_,e[7]=(i*c-h*t)*_,e[8]=(o*t-i*s)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){const c=Math.cos(s),h=Math.sin(s);return this.set(i*c,i*h,-i*(c*o+h*a)+o+e,-r*h,r*c,-r*(-h*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Is.makeScale(e,t)),this}rotate(e){return this.premultiply(Is.makeRotation(-e)),this}translate(e,t){return this.premultiply(Is.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Is=new qe;function Ql(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function pr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function jh(){const n=pr("canvas");return n.style.display="block",n}const Uo={};function sr(n){n in Uo||(Uo[n]=!0,console.warn(n))}const No=new qe().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Fo=new qe().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Er={[Rn]:{transfer:os,primaries:ls,toReference:n=>n,fromReference:n=>n},[Ze]:{transfer:ot,primaries:ls,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[_s]:{transfer:os,primaries:cs,toReference:n=>n.applyMatrix3(Fo),fromReference:n=>n.applyMatrix3(No)},[Ua]:{transfer:ot,primaries:cs,toReference:n=>n.convertSRGBToLinear().applyMatrix3(Fo),fromReference:n=>n.applyMatrix3(No).convertLinearToSRGB()}},$h=new Set([Rn,_s]),nt={enabled:!0,_workingColorSpace:Rn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!$h.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,e,t){if(this.enabled===!1||e===t||!e||!t)return n;const i=Er[e].toReference,r=Er[t].fromReference;return r(i(n))},fromWorkingColorSpace:function(n,e){return this.convert(n,this._workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this._workingColorSpace)},getPrimaries:function(n){return Er[n].primaries},getTransfer:function(n){return n===en?os:Er[n].transfer}};function Gi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Us(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let _i;class ec{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{_i===void 0&&(_i=pr("canvas")),_i.width=e.width,_i.height=e.height;const i=_i.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=_i}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=pr("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Gi(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Gi(t[i]/255)*255):t[i]=Gi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Jh=0;class tc{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Jh++}),this.uuid=vr(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Ns(r[o].image)):s.push(Ns(r[o]))}else s=Ns(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function Ns(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ec.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Qh=0;class Ft extends Yi{constructor(e=Ft.DEFAULT_IMAGE,t=Ft.DEFAULT_MAPPING,i=ln,r=ln,s=$e,o=fr,a=cn,c=Vn,h=Ft.DEFAULT_ANISOTROPY,d=en){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qh++}),this.uuid=vr(),this.name="",this.source=new tc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=c,this.offset=new it(0,0),this.repeat=new it(1,1),this.center=new it(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof d=="string"?this.colorSpace=d:(sr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=d===li?Ze:en),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Vl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case hn:e.x=e.x-Math.floor(e.x);break;case ln:e.x=e.x<0?0:1;break;case ua:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case hn:e.y=e.y-Math.floor(e.y);break;case ln:e.y=e.y<0?0:1;break;case ua:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return sr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Ze?li:$l}set encoding(e){sr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===li?Ze:en}}Ft.DEFAULT_IMAGE=null;Ft.DEFAULT_MAPPING=Vl;Ft.DEFAULT_ANISOTROPY=1;class bt{constructor(e=0,t=0,i=0,r=1){bt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const c=e.elements,h=c[0],d=c[4],f=c[8],l=c[1],m=c[5],g=c[9],_=c[2],p=c[6],u=c[10];if(Math.abs(d-l)<.01&&Math.abs(f-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(d+l)<.1&&Math.abs(f+_)<.1&&Math.abs(g+p)<.1&&Math.abs(h+m+u-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const M=(h+1)/2,b=(m+1)/2,L=(u+1)/2,w=(d+l)/4,A=(f+_)/4,Y=(g+p)/4;return M>b&&M>L?M<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(M),r=w/i,s=A/i):b>L?b<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(b),i=w/r,s=Y/r):L<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(L),i=A/s,r=Y/s),this.set(i,r,s,t),this}let T=Math.sqrt((p-g)*(p-g)+(f-_)*(f-_)+(l-d)*(l-d));return Math.abs(T)<.001&&(T=1),this.x=(p-g)/T,this.y=(f-_)/T,this.z=(l-d)/T,this.w=Math.acos((h+m+u-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class ed extends Yi{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new bt(0,0,e,t),this.scissorTest=!1,this.viewport=new bt(0,0,e,t);const r={width:e,height:t,depth:1};i.encoding!==void 0&&(sr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===li?Ze:en),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$e,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new Ft(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(e,t,i=1){(this.width!==e||this.height!==t||this.depth!==i)&&(this.width=e,this.height=t,this.depth=i,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new tc(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class di extends ed{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class nc extends Ft{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=je,this.minFilter=je,this.wrapR=ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class td extends Ft{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=je,this.minFilter=je,this.wrapR=ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class xr{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let c=i[r+0],h=i[r+1],d=i[r+2],f=i[r+3];const l=s[o+0],m=s[o+1],g=s[o+2],_=s[o+3];if(a===0){e[t+0]=c,e[t+1]=h,e[t+2]=d,e[t+3]=f;return}if(a===1){e[t+0]=l,e[t+1]=m,e[t+2]=g,e[t+3]=_;return}if(f!==_||c!==l||h!==m||d!==g){let p=1-a;const u=c*l+h*m+d*g+f*_,T=u>=0?1:-1,M=1-u*u;if(M>Number.EPSILON){const L=Math.sqrt(M),w=Math.atan2(L,u*T);p=Math.sin(p*w)/L,a=Math.sin(a*w)/L}const b=a*T;if(c=c*p+l*b,h=h*p+m*b,d=d*p+g*b,f=f*p+_*b,p===1-a){const L=1/Math.sqrt(c*c+h*h+d*d+f*f);c*=L,h*=L,d*=L,f*=L}}e[t]=c,e[t+1]=h,e[t+2]=d,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,r,s,o){const a=i[r],c=i[r+1],h=i[r+2],d=i[r+3],f=s[o],l=s[o+1],m=s[o+2],g=s[o+3];return e[t]=a*g+d*f+c*m-h*l,e[t+1]=c*g+d*l+h*f-a*m,e[t+2]=h*g+d*m+a*l-c*f,e[t+3]=d*g-a*f-c*l-h*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,h=a(i/2),d=a(r/2),f=a(s/2),l=c(i/2),m=c(r/2),g=c(s/2);switch(o){case"XYZ":this._x=l*d*f+h*m*g,this._y=h*m*f-l*d*g,this._z=h*d*g+l*m*f,this._w=h*d*f-l*m*g;break;case"YXZ":this._x=l*d*f+h*m*g,this._y=h*m*f-l*d*g,this._z=h*d*g-l*m*f,this._w=h*d*f+l*m*g;break;case"ZXY":this._x=l*d*f-h*m*g,this._y=h*m*f+l*d*g,this._z=h*d*g+l*m*f,this._w=h*d*f-l*m*g;break;case"ZYX":this._x=l*d*f-h*m*g,this._y=h*m*f+l*d*g,this._z=h*d*g-l*m*f,this._w=h*d*f+l*m*g;break;case"YZX":this._x=l*d*f+h*m*g,this._y=h*m*f+l*d*g,this._z=h*d*g-l*m*f,this._w=h*d*f-l*m*g;break;case"XZY":this._x=l*d*f-h*m*g,this._y=h*m*f-l*d*g,this._z=h*d*g+l*m*f,this._w=h*d*f+l*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],h=t[2],d=t[6],f=t[10],l=i+a+f;if(l>0){const m=.5/Math.sqrt(l+1);this._w=.25/m,this._x=(d-c)*m,this._y=(s-h)*m,this._z=(o-r)*m}else if(i>a&&i>f){const m=2*Math.sqrt(1+i-a-f);this._w=(d-c)/m,this._x=.25*m,this._y=(r+o)/m,this._z=(s+h)/m}else if(a>f){const m=2*Math.sqrt(1+a-i-f);this._w=(s-h)/m,this._x=(r+o)/m,this._y=.25*m,this._z=(c+d)/m}else{const m=2*Math.sqrt(1+f-i-a);this._w=(o-r)/m,this._x=(s+h)/m,this._y=(c+d)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(zt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,h=t._z,d=t._w;return this._x=i*d+o*a+r*h-s*c,this._y=r*d+o*c+s*a-i*h,this._z=s*d+o*h+i*c-r*a,this._w=o*d-i*a-r*c-s*h,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,r=this._y,s=this._z,o=this._w;let a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;const c=1-a*a;if(c<=Number.EPSILON){const m=1-t;return this._w=m*o+t*this._w,this._x=m*i+t*this._x,this._y=m*r+t*this._y,this._z=m*s+t*this._z,this.normalize(),this}const h=Math.sqrt(c),d=Math.atan2(h,a),f=Math.sin((1-t)*d)/h,l=Math.sin(t*d)/h;return this._w=o*f+this._w*l,this._x=i*f+this._x*l,this._y=r*f+this._y*l,this._z=s*f+this._z*l,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=Math.random(),t=Math.sqrt(1-e),i=Math.sqrt(e),r=2*Math.PI*Math.random(),s=2*Math.PI*Math.random();return this.set(t*Math.cos(r),i*Math.sin(s),i*Math.cos(s),t*Math.sin(r))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class F{constructor(e=0,t=0,i=0){F.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Oo.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Oo.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,h=2*(o*r-a*i),d=2*(a*t-s*r),f=2*(s*i-o*t);return this.x=t+c*h+o*f-a*d,this.y=i+c*d+a*h-s*f,this.z=r+c*f+s*d-o*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-i*c,this.z=i*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Fs.copy(this).projectOnVector(e),this.sub(Fs)}reflect(e){return this.sub(Fs.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(zt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,i=Math.sqrt(1-e**2);return this.x=i*Math.cos(t),this.y=i*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Fs=new F,Oo=new xr;class Mr{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(tn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(tn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=tn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,tn):tn.fromBufferAttribute(s,o),tn.applyMatrix4(e.matrixWorld),this.expandByPoint(tn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Tr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Tr.copy(i.boundingBox)),Tr.applyMatrix4(e.matrixWorld),this.union(Tr)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,tn),tn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter($i),br.subVectors(this.max,$i),vi.subVectors(e.a,$i),xi.subVectors(e.b,$i),Mi.subVectors(e.c,$i),Cn.subVectors(xi,vi),Pn.subVectors(Mi,xi),Zn.subVectors(vi,Mi);let t=[0,-Cn.z,Cn.y,0,-Pn.z,Pn.y,0,-Zn.z,Zn.y,Cn.z,0,-Cn.x,Pn.z,0,-Pn.x,Zn.z,0,-Zn.x,-Cn.y,Cn.x,0,-Pn.y,Pn.x,0,-Zn.y,Zn.x,0];return!Os(t,vi,xi,Mi,br)||(t=[1,0,0,0,1,0,0,0,1],!Os(t,vi,xi,Mi,br))?!1:(Ar.crossVectors(Cn,Pn),t=[Ar.x,Ar.y,Ar.z],Os(t,vi,xi,Mi,br))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,tn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(tn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(vn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),vn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),vn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),vn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),vn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),vn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),vn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),vn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(vn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const vn=[new F,new F,new F,new F,new F,new F,new F,new F],tn=new F,Tr=new Mr,vi=new F,xi=new F,Mi=new F,Cn=new F,Pn=new F,Zn=new F,$i=new F,br=new F,Ar=new F,jn=new F;function Os(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){jn.fromArray(n,s);const a=r.x*Math.abs(jn.x)+r.y*Math.abs(jn.y)+r.z*Math.abs(jn.z),c=e.dot(jn),h=t.dot(jn),d=i.dot(jn);if(Math.max(-Math.max(c,h,d),Math.min(c,h,d))>a)return!1}return!0}const nd=new Mr,Ji=new F,Bs=new F;class Na{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):nd.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ji.subVectors(e,this.center);const t=Ji.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Ji,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Bs.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ji.copy(e.center).add(Bs)),this.expandByPoint(Ji.copy(e.center).sub(Bs))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const xn=new F,zs=new F,wr=new F,Ln=new F,Gs=new F,Rr=new F,Hs=new F;class id{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,xn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=xn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(xn.copy(this.origin).addScaledVector(this.direction,t),xn.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){zs.copy(e).add(t).multiplyScalar(.5),wr.copy(t).sub(e).normalize(),Ln.copy(this.origin).sub(zs);const s=e.distanceTo(t)*.5,o=-this.direction.dot(wr),a=Ln.dot(this.direction),c=-Ln.dot(wr),h=Ln.lengthSq(),d=Math.abs(1-o*o);let f,l,m,g;if(d>0)if(f=o*c-a,l=o*a-c,g=s*d,f>=0)if(l>=-g)if(l<=g){const _=1/d;f*=_,l*=_,m=f*(f+o*l+2*a)+l*(o*f+l+2*c)+h}else l=s,f=Math.max(0,-(o*l+a)),m=-f*f+l*(l+2*c)+h;else l=-s,f=Math.max(0,-(o*l+a)),m=-f*f+l*(l+2*c)+h;else l<=-g?(f=Math.max(0,-(-o*s+a)),l=f>0?-s:Math.min(Math.max(-s,-c),s),m=-f*f+l*(l+2*c)+h):l<=g?(f=0,l=Math.min(Math.max(-s,-c),s),m=l*(l+2*c)+h):(f=Math.max(0,-(o*s+a)),l=f>0?s:Math.min(Math.max(-s,-c),s),m=-f*f+l*(l+2*c)+h);else l=o>0?-s:s,f=Math.max(0,-(o*l+a)),m=-f*f+l*(l+2*c)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(zs).addScaledVector(wr,l),m}intersectSphere(e,t){xn.subVectors(e.center,this.origin);const i=xn.dot(this.direction),r=xn.dot(xn)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,c;const h=1/this.direction.x,d=1/this.direction.y,f=1/this.direction.z,l=this.origin;return h>=0?(i=(e.min.x-l.x)*h,r=(e.max.x-l.x)*h):(i=(e.max.x-l.x)*h,r=(e.min.x-l.x)*h),d>=0?(s=(e.min.y-l.y)*d,o=(e.max.y-l.y)*d):(s=(e.max.y-l.y)*d,o=(e.min.y-l.y)*d),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(e.min.z-l.z)*f,c=(e.max.z-l.z)*f):(a=(e.max.z-l.z)*f,c=(e.min.z-l.z)*f),i>c||a>r)||((a>i||i!==i)&&(i=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,xn)!==null}intersectTriangle(e,t,i,r,s){Gs.subVectors(t,e),Rr.subVectors(i,e),Hs.crossVectors(Gs,Rr);let o=this.direction.dot(Hs),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ln.subVectors(this.origin,e);const c=a*this.direction.dot(Rr.crossVectors(Ln,Rr));if(c<0)return null;const h=a*this.direction.dot(Gs.cross(Ln));if(h<0||c+h>o)return null;const d=-a*Ln.dot(Hs);return d<0?null:this.at(d/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class At{constructor(e,t,i,r,s,o,a,c,h,d,f,l,m,g,_,p){At.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,h,d,f,l,m,g,_,p)}set(e,t,i,r,s,o,a,c,h,d,f,l,m,g,_,p){const u=this.elements;return u[0]=e,u[4]=t,u[8]=i,u[12]=r,u[1]=s,u[5]=o,u[9]=a,u[13]=c,u[2]=h,u[6]=d,u[10]=f,u[14]=l,u[3]=m,u[7]=g,u[11]=_,u[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new At().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,r=1/Si.setFromMatrixColumn(e,0).length(),s=1/Si.setFromMatrixColumn(e,1).length(),o=1/Si.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(r),h=Math.sin(r),d=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){const l=o*d,m=o*f,g=a*d,_=a*f;t[0]=c*d,t[4]=-c*f,t[8]=h,t[1]=m+g*h,t[5]=l-_*h,t[9]=-a*c,t[2]=_-l*h,t[6]=g+m*h,t[10]=o*c}else if(e.order==="YXZ"){const l=c*d,m=c*f,g=h*d,_=h*f;t[0]=l+_*a,t[4]=g*a-m,t[8]=o*h,t[1]=o*f,t[5]=o*d,t[9]=-a,t[2]=m*a-g,t[6]=_+l*a,t[10]=o*c}else if(e.order==="ZXY"){const l=c*d,m=c*f,g=h*d,_=h*f;t[0]=l-_*a,t[4]=-o*f,t[8]=g+m*a,t[1]=m+g*a,t[5]=o*d,t[9]=_-l*a,t[2]=-o*h,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const l=o*d,m=o*f,g=a*d,_=a*f;t[0]=c*d,t[4]=g*h-m,t[8]=l*h+_,t[1]=c*f,t[5]=_*h+l,t[9]=m*h-g,t[2]=-h,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const l=o*c,m=o*h,g=a*c,_=a*h;t[0]=c*d,t[4]=_-l*f,t[8]=g*f+m,t[1]=f,t[5]=o*d,t[9]=-a*d,t[2]=-h*d,t[6]=m*f+g,t[10]=l-_*f}else if(e.order==="XZY"){const l=o*c,m=o*h,g=a*c,_=a*h;t[0]=c*d,t[4]=-f,t[8]=h*d,t[1]=l*f+_,t[5]=o*d,t[9]=m*f-g,t[2]=g*f-m,t[6]=a*d,t[10]=_*f+l}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(rd,e,sd)}lookAt(e,t,i){const r=this.elements;return Wt.subVectors(e,t),Wt.lengthSq()===0&&(Wt.z=1),Wt.normalize(),Dn.crossVectors(i,Wt),Dn.lengthSq()===0&&(Math.abs(i.z)===1?Wt.x+=1e-4:Wt.z+=1e-4,Wt.normalize(),Dn.crossVectors(i,Wt)),Dn.normalize(),Cr.crossVectors(Wt,Dn),r[0]=Dn.x,r[4]=Cr.x,r[8]=Wt.x,r[1]=Dn.y,r[5]=Cr.y,r[9]=Wt.y,r[2]=Dn.z,r[6]=Cr.z,r[10]=Wt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],c=i[8],h=i[12],d=i[1],f=i[5],l=i[9],m=i[13],g=i[2],_=i[6],p=i[10],u=i[14],T=i[3],M=i[7],b=i[11],L=i[15],w=r[0],A=r[4],Y=r[8],S=r[12],E=r[1],G=r[5],k=r[9],ee=r[13],C=r[2],B=r[6],H=r[10],X=r[14],V=r[3],W=r[7],q=r[11],Q=r[15];return s[0]=o*w+a*E+c*C+h*V,s[4]=o*A+a*G+c*B+h*W,s[8]=o*Y+a*k+c*H+h*q,s[12]=o*S+a*ee+c*X+h*Q,s[1]=d*w+f*E+l*C+m*V,s[5]=d*A+f*G+l*B+m*W,s[9]=d*Y+f*k+l*H+m*q,s[13]=d*S+f*ee+l*X+m*Q,s[2]=g*w+_*E+p*C+u*V,s[6]=g*A+_*G+p*B+u*W,s[10]=g*Y+_*k+p*H+u*q,s[14]=g*S+_*ee+p*X+u*Q,s[3]=T*w+M*E+b*C+L*V,s[7]=T*A+M*G+b*B+L*W,s[11]=T*Y+M*k+b*H+L*q,s[15]=T*S+M*ee+b*X+L*Q,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],h=e[13],d=e[2],f=e[6],l=e[10],m=e[14],g=e[3],_=e[7],p=e[11],u=e[15];return g*(+s*c*f-r*h*f-s*a*l+i*h*l+r*a*m-i*c*m)+_*(+t*c*m-t*h*l+s*o*l-r*o*m+r*h*d-s*c*d)+p*(+t*h*f-t*a*m-s*o*f+i*o*m+s*a*d-i*h*d)+u*(-r*a*d-t*c*f+t*a*l+r*o*f-i*o*l+i*c*d)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],h=e[7],d=e[8],f=e[9],l=e[10],m=e[11],g=e[12],_=e[13],p=e[14],u=e[15],T=f*p*h-_*l*h+_*c*m-a*p*m-f*c*u+a*l*u,M=g*l*h-d*p*h-g*c*m+o*p*m+d*c*u-o*l*u,b=d*_*h-g*f*h+g*a*m-o*_*m-d*a*u+o*f*u,L=g*f*c-d*_*c-g*a*l+o*_*l+d*a*p-o*f*p,w=t*T+i*M+r*b+s*L;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/w;return e[0]=T*A,e[1]=(_*l*s-f*p*s-_*r*m+i*p*m+f*r*u-i*l*u)*A,e[2]=(a*p*s-_*c*s+_*r*h-i*p*h-a*r*u+i*c*u)*A,e[3]=(f*c*s-a*l*s-f*r*h+i*l*h+a*r*m-i*c*m)*A,e[4]=M*A,e[5]=(d*p*s-g*l*s+g*r*m-t*p*m-d*r*u+t*l*u)*A,e[6]=(g*c*s-o*p*s-g*r*h+t*p*h+o*r*u-t*c*u)*A,e[7]=(o*l*s-d*c*s+d*r*h-t*l*h-o*r*m+t*c*m)*A,e[8]=b*A,e[9]=(g*f*s-d*_*s-g*i*m+t*_*m+d*i*u-t*f*u)*A,e[10]=(o*_*s-g*a*s+g*i*h-t*_*h-o*i*u+t*a*u)*A,e[11]=(d*a*s-o*f*s-d*i*h+t*f*h+o*i*m-t*a*m)*A,e[12]=L*A,e[13]=(d*_*r-g*f*r+g*i*l-t*_*l-d*i*p+t*f*p)*A,e[14]=(g*a*r-o*_*r-g*i*c+t*_*c+o*i*p-t*a*p)*A,e[15]=(o*f*r-d*a*r+d*i*c-t*f*c-o*i*l+t*a*l)*A,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,c=e.z,h=s*o,d=s*a;return this.set(h*o+i,h*a-r*c,h*c+r*a,0,h*a+r*c,d*a+i,d*c-r*o,0,h*c-r*a,d*c+r*o,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,h=s+s,d=o+o,f=a+a,l=s*h,m=s*d,g=s*f,_=o*d,p=o*f,u=a*f,T=c*h,M=c*d,b=c*f,L=i.x,w=i.y,A=i.z;return r[0]=(1-(_+u))*L,r[1]=(m+b)*L,r[2]=(g-M)*L,r[3]=0,r[4]=(m-b)*w,r[5]=(1-(l+u))*w,r[6]=(p+T)*w,r[7]=0,r[8]=(g+M)*A,r[9]=(p-T)*A,r[10]=(1-(l+_))*A,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;let s=Si.set(r[0],r[1],r[2]).length();const o=Si.set(r[4],r[5],r[6]).length(),a=Si.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],nn.copy(this);const h=1/s,d=1/o,f=1/a;return nn.elements[0]*=h,nn.elements[1]*=h,nn.elements[2]*=h,nn.elements[4]*=d,nn.elements[5]*=d,nn.elements[6]*=d,nn.elements[8]*=f,nn.elements[9]*=f,nn.elements[10]*=f,t.setFromRotationMatrix(nn),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=An){const c=this.elements,h=2*s/(t-e),d=2*s/(i-r),f=(t+e)/(t-e),l=(i+r)/(i-r);let m,g;if(a===An)m=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===hs)m=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=l,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=An){const c=this.elements,h=1/(t-e),d=1/(i-r),f=1/(o-s),l=(t+e)*h,m=(i+r)*d;let g,_;if(a===An)g=(o+s)*f,_=-2*f;else if(a===hs)g=s*f,_=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*h,c[4]=0,c[8]=0,c[12]=-l,c[1]=0,c[5]=2*d,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=_,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Si=new F,nn=new At,rd=new F(0,0,0),sd=new F(1,1,1),Dn=new F,Cr=new F,Wt=new F,Bo=new At,zo=new xr;class vs{constructor(e=0,t=0,i=0,r=vs.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],h=r[5],d=r[9],f=r[2],l=r[6],m=r[10];switch(t){case"XYZ":this._y=Math.asin(zt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,m),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(l,h),this._z=0);break;case"YXZ":this._x=Math.asin(-zt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(zt(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-zt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(l,m),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(zt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,h),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(l,h),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-d,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Bo.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Bo,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return zo.setFromEuler(this),this.setFromQuaternion(zo,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}vs.DEFAULT_ORDER="XYZ";class ic{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let ad=0;const Go=new F,yi=new xr,Mn=new At,Pr=new F,Qi=new F,od=new F,ld=new xr,Ho=new F(1,0,0),ko=new F(0,1,0),Vo=new F(0,0,1),cd={type:"added"},hd={type:"removed"};class kt extends Yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ad++}),this.uuid=vr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=kt.DEFAULT_UP.clone();const e=new F,t=new vs,i=new xr,r=new F(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new At},normalMatrix:{value:new qe}}),this.matrix=new At,this.matrixWorld=new At,this.matrixAutoUpdate=kt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ic,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return yi.setFromAxisAngle(e,t),this.quaternion.multiply(yi),this}rotateOnWorldAxis(e,t){return yi.setFromAxisAngle(e,t),this.quaternion.premultiply(yi),this}rotateX(e){return this.rotateOnAxis(Ho,e)}rotateY(e){return this.rotateOnAxis(ko,e)}rotateZ(e){return this.rotateOnAxis(Vo,e)}translateOnAxis(e,t){return Go.copy(e).applyQuaternion(this.quaternion),this.position.add(Go.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ho,e)}translateY(e){return this.translateOnAxis(ko,e)}translateZ(e){return this.translateOnAxis(Vo,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Mn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Pr.copy(e):Pr.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Qi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mn.lookAt(Qi,Pr,this.up):Mn.lookAt(Pr,Qi,this.up),this.quaternion.setFromRotationMatrix(Mn),r&&(Mn.extractRotation(r.matrixWorld),yi.setFromRotationMatrix(Mn),this.quaternion.premultiply(yi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(cd)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(hd)),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Mn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Mn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Mn),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qi,e,od),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qi,ld,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++){const s=t[i];(s.matrixWorldAutoUpdate===!0||e===!0)&&s.updateMatrixWorld(e)}}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++){const a=r[s];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxGeometryCount=this._maxGeometryCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let h=0,d=c.length;h<d;h++){const f=c[h];s(e.shapes,f)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,h=this.material.length;c<h;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),h=o(e.textures),d=o(e.images),f=o(e.shapes),l=o(e.skeletons),m=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),h.length>0&&(i.textures=h),d.length>0&&(i.images=d),f.length>0&&(i.shapes=f),l.length>0&&(i.skeletons=l),m.length>0&&(i.animations=m),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){const c=[];for(const h in a){const d=a[h];delete d.metadata,c.push(d)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}kt.DEFAULT_UP=new F(0,1,0);kt.DEFAULT_MATRIX_AUTO_UPDATE=!0;kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const rn=new F,Sn=new F,ks=new F,yn=new F,Ei=new F,Ti=new F,Wo=new F,Vs=new F,Ws=new F,Xs=new F;let Lr=!1;class an{constructor(e=new F,t=new F,i=new F){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),rn.subVectors(e,t),r.cross(rn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){rn.subVectors(r,t),Sn.subVectors(i,t),ks.subVectors(e,t);const o=rn.dot(rn),a=rn.dot(Sn),c=rn.dot(ks),h=Sn.dot(Sn),d=Sn.dot(ks),f=o*h-a*a;if(f===0)return s.set(0,0,0),null;const l=1/f,m=(h*c-a*d)*l,g=(o*d-a*c)*l;return s.set(1-m-g,g,m)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,yn)===null?!1:yn.x>=0&&yn.y>=0&&yn.x+yn.y<=1}static getUV(e,t,i,r,s,o,a,c){return Lr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Lr=!0),this.getInterpolation(e,t,i,r,s,o,a,c)}static getInterpolation(e,t,i,r,s,o,a,c){return this.getBarycoord(e,t,i,r,yn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,yn.x),c.addScaledVector(o,yn.y),c.addScaledVector(a,yn.z),c)}static isFrontFacing(e,t,i,r){return rn.subVectors(i,t),Sn.subVectors(e,t),rn.cross(Sn).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return rn.subVectors(this.c,this.b),Sn.subVectors(this.a,this.b),rn.cross(Sn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return an.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return an.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,i,r,s){return Lr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Lr=!0),an.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}getInterpolation(e,t,i,r,s){return an.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return an.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return an.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let o,a;Ei.subVectors(r,i),Ti.subVectors(s,i),Vs.subVectors(e,i);const c=Ei.dot(Vs),h=Ti.dot(Vs);if(c<=0&&h<=0)return t.copy(i);Ws.subVectors(e,r);const d=Ei.dot(Ws),f=Ti.dot(Ws);if(d>=0&&f<=d)return t.copy(r);const l=c*f-d*h;if(l<=0&&c>=0&&d<=0)return o=c/(c-d),t.copy(i).addScaledVector(Ei,o);Xs.subVectors(e,s);const m=Ei.dot(Xs),g=Ti.dot(Xs);if(g>=0&&m<=g)return t.copy(s);const _=m*h-c*g;if(_<=0&&h>=0&&g<=0)return a=h/(h-g),t.copy(i).addScaledVector(Ti,a);const p=d*g-m*f;if(p<=0&&f-d>=0&&m-g>=0)return Wo.subVectors(s,r),a=(f-d)/(f-d+(m-g)),t.copy(r).addScaledVector(Wo,a);const u=1/(p+_+l);return o=_*u,a=l*u,t.copy(i).addScaledVector(Ei,o).addScaledVector(Ti,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const rc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},In={h:0,s:0,l:0},Dr={h:0,s:0,l:0};function Ys(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class we{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ze){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=nt.workingColorSpace){return this.r=e,this.g=t,this.b=i,nt.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=nt.workingColorSpace){if(e=Zh(e,1),t=zt(t,0,1),i=zt(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Ys(o,s,e+1/3),this.g=Ys(o,s,e),this.b=Ys(o,s,e-1/3)}return nt.toWorkingColorSpace(this,r),this}setStyle(e,t=Ze){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ze){const i=rc[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Gi(e.r),this.g=Gi(e.g),this.b=Gi(e.b),this}copyLinearToSRGB(e){return this.r=Us(e.r),this.g=Us(e.g),this.b=Us(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ze){return nt.fromWorkingColorSpace(Ct.copy(this),e),Math.round(zt(Ct.r*255,0,255))*65536+Math.round(zt(Ct.g*255,0,255))*256+Math.round(zt(Ct.b*255,0,255))}getHexString(e=Ze){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.fromWorkingColorSpace(Ct.copy(this),t);const i=Ct.r,r=Ct.g,s=Ct.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let c,h;const d=(a+o)/2;if(a===o)c=0,h=0;else{const f=o-a;switch(h=d<=.5?f/(o+a):f/(2-o-a),o){case i:c=(r-s)/f+(r<s?6:0);break;case r:c=(s-i)/f+2;break;case s:c=(i-r)/f+4;break}c/=6}return e.h=c,e.s=h,e.l=d,e}getRGB(e,t=nt.workingColorSpace){return nt.fromWorkingColorSpace(Ct.copy(this),t),e.r=Ct.r,e.g=Ct.g,e.b=Ct.b,e}getStyle(e=Ze){nt.fromWorkingColorSpace(Ct.copy(this),e);const t=Ct.r,i=Ct.g,r=Ct.b;return e!==Ze?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(In),this.setHSL(In.h+e,In.s+t,In.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(In),e.getHSL(Dr);const i=Ds(In.h,Dr.h,t),r=Ds(In.s,Dr.s,t),s=Ds(In.l,Dr.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ct=new we;we.NAMES=rc;let dd=0;class xs extends Yi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:dd++}),this.uuid=vr(),this.name="",this.type="Material",this.blending=zi,this.side=Xn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ca,this.blendDst=ha,this.blendEquation=ii,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new we(0,0,0),this.blendAlpha=0,this.depthFunc=as,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Po,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gi,this.stencilZFail=gi,this.stencilZPass=gi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==zi&&(i.blending=this.blending),this.side!==Xn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ca&&(i.blendSrc=this.blendSrc),this.blendDst!==ha&&(i.blendDst=this.blendDst),this.blendEquation!==ii&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==as&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Po&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==gi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==gi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==gi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const c=s[a];delete c.metadata,o.push(c)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Ie extends xs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new we(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=kl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const vt=new F,Ir=new it;class gn{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Lo,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Bn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ir.fromBufferAttribute(this,t),Ir.applyMatrix3(e),this.setXY(t,Ir.x,Ir.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)vt.fromBufferAttribute(this,t),vt.applyMatrix3(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)vt.fromBufferAttribute(this,t),vt.applyMatrix4(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)vt.fromBufferAttribute(this,t),vt.applyNormalMatrix(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)vt.fromBufferAttribute(this,t),vt.transformDirection(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=ji(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Ot(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ji(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ji(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ji(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ji(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Ot(t,this.array),i=Ot(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Ot(t,this.array),i=Ot(i,this.array),r=Ot(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=Ot(t,this.array),i=Ot(i,this.array),r=Ot(r,this.array),s=Ot(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Lo&&(e.usage=this.usage),e}}class sc extends gn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class ac extends gn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class ci extends gn{constructor(e,t,i){super(new Float32Array(e),t,i)}}let fd=0;const jt=new At,qs=new kt,bi=new F,Xt=new Mr,er=new Mr,Et=new F;class pi extends Yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fd++}),this.uuid=vr(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ql(e)?ac:sc)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new qe().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return jt.makeRotationFromQuaternion(e),this.applyMatrix4(jt),this}rotateX(e){return jt.makeRotationX(e),this.applyMatrix4(jt),this}rotateY(e){return jt.makeRotationY(e),this.applyMatrix4(jt),this}rotateZ(e){return jt.makeRotationZ(e),this.applyMatrix4(jt),this}translate(e,t,i){return jt.makeTranslation(e,t,i),this.applyMatrix4(jt),this}scale(e,t,i){return jt.makeScale(e,t,i),this.applyMatrix4(jt),this}lookAt(e){return qs.lookAt(e),qs.updateMatrix(),this.applyMatrix4(qs.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(bi).negate(),this.translate(bi.x,bi.y,bi.z),this}setFromPoints(e){const t=[];for(let i=0,r=e.length;i<r;i++){const s=e[i];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new ci(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Mr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];Xt.setFromBufferAttribute(s),this.morphTargetsRelative?(Et.addVectors(this.boundingBox.min,Xt.min),this.boundingBox.expandByPoint(Et),Et.addVectors(this.boundingBox.max,Xt.max),this.boundingBox.expandByPoint(Et)):(this.boundingBox.expandByPoint(Xt.min),this.boundingBox.expandByPoint(Xt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Na);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new F,1/0);return}if(e){const i=this.boundingSphere.center;if(Xt.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];er.setFromBufferAttribute(a),this.morphTargetsRelative?(Et.addVectors(Xt.min,er.min),Xt.expandByPoint(Et),Et.addVectors(Xt.max,er.max),Xt.expandByPoint(Et)):(Xt.expandByPoint(er.min),Xt.expandByPoint(er.max))}Xt.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Et.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Et));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],c=this.morphTargetsRelative;for(let h=0,d=a.count;h<d;h++)Et.fromBufferAttribute(a,h),c&&(bi.fromBufferAttribute(e,h),Et.add(bi)),r=Math.max(r,i.distanceToSquared(Et))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.array,r=t.position.array,s=t.normal.array,o=t.uv.array,a=r.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new gn(new Float32Array(4*a),4));const c=this.getAttribute("tangent").array,h=[],d=[];for(let E=0;E<a;E++)h[E]=new F,d[E]=new F;const f=new F,l=new F,m=new F,g=new it,_=new it,p=new it,u=new F,T=new F;function M(E,G,k){f.fromArray(r,E*3),l.fromArray(r,G*3),m.fromArray(r,k*3),g.fromArray(o,E*2),_.fromArray(o,G*2),p.fromArray(o,k*2),l.sub(f),m.sub(f),_.sub(g),p.sub(g);const ee=1/(_.x*p.y-p.x*_.y);isFinite(ee)&&(u.copy(l).multiplyScalar(p.y).addScaledVector(m,-_.y).multiplyScalar(ee),T.copy(m).multiplyScalar(_.x).addScaledVector(l,-p.x).multiplyScalar(ee),h[E].add(u),h[G].add(u),h[k].add(u),d[E].add(T),d[G].add(T),d[k].add(T))}let b=this.groups;b.length===0&&(b=[{start:0,count:i.length}]);for(let E=0,G=b.length;E<G;++E){const k=b[E],ee=k.start,C=k.count;for(let B=ee,H=ee+C;B<H;B+=3)M(i[B+0],i[B+1],i[B+2])}const L=new F,w=new F,A=new F,Y=new F;function S(E){A.fromArray(s,E*3),Y.copy(A);const G=h[E];L.copy(G),L.sub(A.multiplyScalar(A.dot(G))).normalize(),w.crossVectors(Y,G);const ee=w.dot(d[E])<0?-1:1;c[E*4]=L.x,c[E*4+1]=L.y,c[E*4+2]=L.z,c[E*4+3]=ee}for(let E=0,G=b.length;E<G;++E){const k=b[E],ee=k.start,C=k.count;for(let B=ee,H=ee+C;B<H;B+=3)S(i[B+0]),S(i[B+1]),S(i[B+2])}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new gn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let l=0,m=i.count;l<m;l++)i.setXYZ(l,0,0,0);const r=new F,s=new F,o=new F,a=new F,c=new F,h=new F,d=new F,f=new F;if(e)for(let l=0,m=e.count;l<m;l+=3){const g=e.getX(l+0),_=e.getX(l+1),p=e.getX(l+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,_),o.fromBufferAttribute(t,p),d.subVectors(o,s),f.subVectors(r,s),d.cross(f),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,_),h.fromBufferAttribute(i,p),a.add(d),c.add(d),h.add(d),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(p,h.x,h.y,h.z)}else for(let l=0,m=t.count;l<m;l+=3)r.fromBufferAttribute(t,l+0),s.fromBufferAttribute(t,l+1),o.fromBufferAttribute(t,l+2),d.subVectors(o,s),f.subVectors(r,s),d.cross(f),i.setXYZ(l+0,d.x,d.y,d.z),i.setXYZ(l+1,d.x,d.y,d.z),i.setXYZ(l+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Et.fromBufferAttribute(e,t),Et.normalize(),e.setXYZ(t,Et.x,Et.y,Et.z)}toNonIndexed(){function e(a,c){const h=a.array,d=a.itemSize,f=a.normalized,l=new h.constructor(c.length*d);let m=0,g=0;for(let _=0,p=c.length;_<p;_++){a.isInterleavedBufferAttribute?m=c[_]*a.data.stride+a.offset:m=c[_]*d;for(let u=0;u<d;u++)l[g++]=h[m++]}return new gn(l,d,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new pi,i=this.index.array,r=this.attributes;for(const a in r){const c=r[a],h=e(c,i);t.setAttribute(a,h)}const s=this.morphAttributes;for(const a in s){const c=[],h=s[a];for(let d=0,f=h.length;d<f;d++){const l=h[d],m=e(l,i);c.push(m)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const h=o[a];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const h in c)c[h]!==void 0&&(e[h]=c[h]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const c in i){const h=i[c];e.data.attributes[c]=h.toJSON(e.data)}const r={};let s=!1;for(const c in this.morphAttributes){const h=this.morphAttributes[c],d=[];for(let f=0,l=h.length;f<l;f++){const m=h[f];d.push(m.toJSON(e.data))}d.length>0&&(r[c]=d,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const r=e.attributes;for(const h in r){const d=r[h];this.setAttribute(h,d.clone(t))}const s=e.morphAttributes;for(const h in s){const d=[],f=s[h];for(let l=0,m=f.length;l<m;l++)d.push(f[l].clone(t));this.morphAttributes[h]=d}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let h=0,d=o.length;h<d;h++){const f=o[h];this.addGroup(f.start,f.count,f.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Xo=new At,$n=new id,Ur=new Na,Yo=new F,Ai=new F,wi=new F,Ri=new F,Ks=new F,Nr=new F,Fr=new it,Or=new it,Br=new it,qo=new F,Ko=new F,Zo=new F,zr=new F,Gr=new F;class Ue extends kt{constructor(e=new pi,t=new Ie){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){Nr.set(0,0,0);for(let c=0,h=s.length;c<h;c++){const d=a[c],f=s[c];d!==0&&(Ks.fromBufferAttribute(f,e),o?Nr.addScaledVector(Ks,d):Nr.addScaledVector(Ks.sub(t),d))}t.add(Nr)}return t}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ur.copy(i.boundingSphere),Ur.applyMatrix4(s),$n.copy(e.ray).recast(e.near),!(Ur.containsPoint($n.origin)===!1&&($n.intersectSphere(Ur,Yo)===null||$n.origin.distanceToSquared(Yo)>(e.far-e.near)**2))&&(Xo.copy(s).invert(),$n.copy(e.ray).applyMatrix4(Xo),!(i.boundingBox!==null&&$n.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,$n)))}_computeIntersections(e,t,i){let r;const s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,h=s.attributes.uv,d=s.attributes.uv1,f=s.attributes.normal,l=s.groups,m=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=l.length;g<_;g++){const p=l[g],u=o[p.materialIndex],T=Math.max(p.start,m.start),M=Math.min(a.count,Math.min(p.start+p.count,m.start+m.count));for(let b=T,L=M;b<L;b+=3){const w=a.getX(b),A=a.getX(b+1),Y=a.getX(b+2);r=Hr(this,u,e,i,h,d,f,w,A,Y),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{const g=Math.max(0,m.start),_=Math.min(a.count,m.start+m.count);for(let p=g,u=_;p<u;p+=3){const T=a.getX(p),M=a.getX(p+1),b=a.getX(p+2);r=Hr(this,o,e,i,h,d,f,T,M,b),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=l.length;g<_;g++){const p=l[g],u=o[p.materialIndex],T=Math.max(p.start,m.start),M=Math.min(c.count,Math.min(p.start+p.count,m.start+m.count));for(let b=T,L=M;b<L;b+=3){const w=b,A=b+1,Y=b+2;r=Hr(this,u,e,i,h,d,f,w,A,Y),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{const g=Math.max(0,m.start),_=Math.min(c.count,m.start+m.count);for(let p=g,u=_;p<u;p+=3){const T=p,M=p+1,b=p+2;r=Hr(this,o,e,i,h,d,f,T,M,b),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}}function ud(n,e,t,i,r,s,o,a){let c;if(e.side===Ht?c=i.intersectTriangle(o,s,r,!0,a):c=i.intersectTriangle(r,s,o,e.side===Xn,a),c===null)return null;Gr.copy(a),Gr.applyMatrix4(n.matrixWorld);const h=t.ray.origin.distanceTo(Gr);return h<t.near||h>t.far?null:{distance:h,point:Gr.clone(),object:n}}function Hr(n,e,t,i,r,s,o,a,c,h){n.getVertexPosition(a,Ai),n.getVertexPosition(c,wi),n.getVertexPosition(h,Ri);const d=ud(n,e,t,i,Ai,wi,Ri,zr);if(d){r&&(Fr.fromBufferAttribute(r,a),Or.fromBufferAttribute(r,c),Br.fromBufferAttribute(r,h),d.uv=an.getInterpolation(zr,Ai,wi,Ri,Fr,Or,Br,new it)),s&&(Fr.fromBufferAttribute(s,a),Or.fromBufferAttribute(s,c),Br.fromBufferAttribute(s,h),d.uv1=an.getInterpolation(zr,Ai,wi,Ri,Fr,Or,Br,new it),d.uv2=d.uv1),o&&(qo.fromBufferAttribute(o,a),Ko.fromBufferAttribute(o,c),Zo.fromBufferAttribute(o,h),d.normal=an.getInterpolation(zr,Ai,wi,Ri,qo,Ko,Zo,new F),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));const f={a,b:c,c:h,normal:new F,materialIndex:0};an.getNormal(Ai,wi,Ri,f.normal),d.face=f}return d}class qi extends pi{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const c=[],h=[],d=[],f=[];let l=0,m=0;g("z","y","x",-1,-1,i,t,e,o,s,0),g("z","y","x",1,-1,i,t,-e,o,s,1),g("x","z","y",1,1,e,i,t,r,o,2),g("x","z","y",1,-1,e,i,-t,r,o,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new ci(h,3)),this.setAttribute("normal",new ci(d,3)),this.setAttribute("uv",new ci(f,2));function g(_,p,u,T,M,b,L,w,A,Y,S){const E=b/A,G=L/Y,k=b/2,ee=L/2,C=w/2,B=A+1,H=Y+1;let X=0,V=0;const W=new F;for(let q=0;q<H;q++){const Q=q*G-ee;for(let te=0;te<B;te++){const z=te*E-k;W[_]=z*T,W[p]=Q*M,W[u]=C,h.push(W.x,W.y,W.z),W[_]=0,W[p]=0,W[u]=w>0?1:-1,d.push(W.x,W.y,W.z),f.push(te/A),f.push(1-q/Y),X+=1}}for(let q=0;q<Y;q++)for(let Q=0;Q<A;Q++){const te=l+Q+B*q,z=l+Q+B*(q+1),K=l+(Q+1)+B*(q+1),oe=l+(Q+1)+B*q;c.push(te,z,oe),c.push(z,K,oe),V+=6}a.addGroup(m,V,S),m+=V,l+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Xi(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Nt(n){const e={};for(let t=0;t<n.length;t++){const i=Xi(n[t]);for(const r in i)e[r]=i[r]}return e}function pd(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function oc(n){return n.getRenderTarget()===null?n.outputColorSpace:nt.workingColorSpace}const md={clone:Xi,merge:Nt};var gd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_d=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class fi extends xs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gd,this.fragmentShader=_d,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Xi(e.uniforms),this.uniformsGroups=pd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class lc extends kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new At,this.projectionMatrix=new At,this.projectionMatrixInverse=new At,this.coordinateSystem=An}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}class on extends lc{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ma*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ls*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ma*2*Math.atan(Math.tan(Ls*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ls*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,h=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*i/h,r*=o.width/c,i*=o.height/h}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Ci=-90,Pi=1;class vd extends kt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new on(Ci,Pi,e,t);r.layers=this.layers,this.add(r);const s=new on(Ci,Pi,e,t);s.layers=this.layers,this.add(s);const o=new on(Ci,Pi,e,t);o.layers=this.layers,this.add(o);const a=new on(Ci,Pi,e,t);a.layers=this.layers,this.add(a);const c=new on(Ci,Pi,e,t);c.layers=this.layers,this.add(c);const h=new on(Ci,Pi,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,c]=t;for(const h of t)this.remove(h);if(e===An)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===hs)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,c,h,d]=this.children,f=e.getRenderTarget(),l=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,c),e.setRenderTarget(i,4,r),e.render(t,h),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,r),e.render(t,d),e.setRenderTarget(f,l,m),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class cc extends Ft{constructor(e,t,i,r,s,o,a,c,h,d){e=e!==void 0?e:[],t=t!==void 0?t:ki,super(e,t,i,r,s,o,a,c,h,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class xd extends di{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];t.encoding!==void 0&&(sr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===li?Ze:en),this.texture=new cc(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:$e}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new qi(5,5,5),s=new fi({name:"CubemapFromEquirect",uniforms:Xi(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ht,blending:kn});s.uniforms.tEquirect.value=t;const o=new Ue(r,s),a=t.minFilter;return t.minFilter===fr&&(t.minFilter=$e),new vd(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,r){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}}const Zs=new F,Md=new F,Sd=new qe;class ei{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=Zs.subVectors(i,t).cross(Md.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(Zs),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Sd.getNormalMatrix(e),r=this.coplanarPoint(Zs).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Jn=new Na,kr=new F;class hc{constructor(e=new ei,t=new ei,i=new ei,r=new ei,s=new ei,o=new ei){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=An){const i=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],c=r[3],h=r[4],d=r[5],f=r[6],l=r[7],m=r[8],g=r[9],_=r[10],p=r[11],u=r[12],T=r[13],M=r[14],b=r[15];if(i[0].setComponents(c-s,l-h,p-m,b-u).normalize(),i[1].setComponents(c+s,l+h,p+m,b+u).normalize(),i[2].setComponents(c+o,l+d,p+g,b+T).normalize(),i[3].setComponents(c-o,l-d,p-g,b-T).normalize(),i[4].setComponents(c-a,l-f,p-_,b-M).normalize(),t===An)i[5].setComponents(c+a,l+f,p+_,b+M).normalize();else if(t===hs)i[5].setComponents(a,f,_,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Jn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Jn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Jn)}intersectsSprite(e){return Jn.center.set(0,0,0),Jn.radius=.7071067811865476,Jn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Jn)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(kr.x=r.normal.x>0?e.max.x:e.min.x,kr.y=r.normal.y>0?e.max.y:e.min.y,kr.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(kr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function dc(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function yd(n,e){const t=e.isWebGL2,i=new WeakMap;function r(h,d){const f=h.array,l=h.usage,m=f.byteLength,g=n.createBuffer();n.bindBuffer(d,g),n.bufferData(d,f,l),h.onUploadCallback();let _;if(f instanceof Float32Array)_=n.FLOAT;else if(f instanceof Uint16Array)if(h.isFloat16BufferAttribute)if(t)_=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else _=n.UNSIGNED_SHORT;else if(f instanceof Int16Array)_=n.SHORT;else if(f instanceof Uint32Array)_=n.UNSIGNED_INT;else if(f instanceof Int32Array)_=n.INT;else if(f instanceof Int8Array)_=n.BYTE;else if(f instanceof Uint8Array)_=n.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)_=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:g,type:_,bytesPerElement:f.BYTES_PER_ELEMENT,version:h.version,size:m}}function s(h,d,f){const l=d.array,m=d._updateRange,g=d.updateRanges;if(n.bindBuffer(f,h),m.count===-1&&g.length===0&&n.bufferSubData(f,0,l),g.length!==0){for(let _=0,p=g.length;_<p;_++){const u=g[_];t?n.bufferSubData(f,u.start*l.BYTES_PER_ELEMENT,l,u.start,u.count):n.bufferSubData(f,u.start*l.BYTES_PER_ELEMENT,l.subarray(u.start,u.start+u.count))}d.clearUpdateRanges()}m.count!==-1&&(t?n.bufferSubData(f,m.offset*l.BYTES_PER_ELEMENT,l,m.offset,m.count):n.bufferSubData(f,m.offset*l.BYTES_PER_ELEMENT,l.subarray(m.offset,m.offset+m.count)),m.count=-1),d.onUploadCallback()}function o(h){return h.isInterleavedBufferAttribute&&(h=h.data),i.get(h)}function a(h){h.isInterleavedBufferAttribute&&(h=h.data);const d=i.get(h);d&&(n.deleteBuffer(d.buffer),i.delete(h))}function c(h,d){if(h.isGLBufferAttribute){const l=i.get(h);(!l||l.version<h.version)&&i.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}h.isInterleavedBufferAttribute&&(h=h.data);const f=i.get(h);if(f===void 0)i.set(h,r(h,d));else if(f.version<h.version){if(f.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(f.buffer,h,d),f.version=h.version}}return{get:o,remove:a,update:c}}class Oe extends pi{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(i),c=Math.floor(r),h=a+1,d=c+1,f=e/a,l=t/c,m=[],g=[],_=[],p=[];for(let u=0;u<d;u++){const T=u*l-o;for(let M=0;M<h;M++){const b=M*f-s;g.push(b,-T,0),_.push(0,0,1),p.push(M/a),p.push(1-u/c)}}for(let u=0;u<c;u++)for(let T=0;T<a;T++){const M=T+h*u,b=T+h*(u+1),L=T+1+h*(u+1),w=T+1+h*u;m.push(M,b,w),m.push(b,L,w)}this.setIndex(m),this.setAttribute("position",new ci(g,3)),this.setAttribute("normal",new ci(_,3)),this.setAttribute("uv",new ci(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Oe(e.width,e.height,e.widthSegments,e.heightSegments)}}var Ed=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Td=`#ifdef USE_ALPHAHASH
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
#endif`,Ad=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wd=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Rd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Cd=`#ifdef USE_AOMAP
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
#endif`,Pd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ld=`#ifdef USE_BATCHING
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
#endif`,Dd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Id=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ud=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Nd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Fd=`#ifdef USE_IRIDESCENCE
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
#endif`,Od=`#ifdef USE_BUMPMAP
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
#endif`,Bd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,zd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Gd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Hd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,kd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Vd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Wd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Xd=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Yd=`#define PI 3.141592653589793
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
} // validated`,qd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Kd=`vec3 transformedNormal = objectNormal;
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
#endif`,Zd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$d=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Jd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Qd="gl_FragColor = linearToOutputTexel( gl_FragColor );",ef=`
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
}`,tf=`#ifdef USE_ENVMAP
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
#endif`,nf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,rf=`#ifdef USE_ENVMAP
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
#endif`,sf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,af=`#ifdef USE_ENVMAP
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
#endif`,of=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,lf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,cf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,df=`#ifdef USE_GRADIENTMAP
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
}`,ff=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,uf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,pf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,mf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gf=`uniform bool receiveShadow;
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
#endif`,_f=`#ifdef USE_ENVMAP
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
#endif`,vf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Mf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Sf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,yf=`PhysicalMaterial material;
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
#endif`,Ef=`struct PhysicalMaterial {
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
}`,Tf=`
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
#endif`,bf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Af=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,wf=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Rf=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cf=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Pf=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Lf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Df=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,If=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Uf=`#if defined( USE_POINTS_UV )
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
#endif`,Nf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ff=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Of=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Bf=`#ifdef USE_MORPHNORMALS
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
#endif`,zf=`#ifdef USE_MORPHTARGETS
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
#endif`,Gf=`#ifdef USE_MORPHTARGETS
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
#endif`,Hf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,kf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Vf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Yf=`#ifdef USE_NORMALMAP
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
#endif`,qf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Kf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Zf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,jf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$f=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Jf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Qf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,eu=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,tu=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,nu=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,iu=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ru=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,su=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,au=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ou=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,lu=`float getShadowMask() {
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
}`,cu=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hu=`#ifdef USE_SKINNING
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
#endif`,du=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,fu=`#ifdef USE_SKINNING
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
#endif`,uu=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,pu=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,mu=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,gu=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_u=`#ifdef USE_TRANSMISSION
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
#endif`,vu=`#ifdef USE_TRANSMISSION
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
#endif`,xu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Su=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yu=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Eu=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Tu=`uniform sampler2D t2D;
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
}`,bu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Au=`#ifdef ENVMAP_TYPE_CUBE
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
}`,wu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ru=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cu=`#include <common>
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
}`,Pu=`#if DEPTH_PACKING == 3200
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
}`,Lu=`#define DISTANCE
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
}`,Du=`#define DISTANCE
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
}`,Iu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Uu=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nu=`uniform float scale;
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
}`,Fu=`uniform vec3 diffuse;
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
}`,Ou=`#include <common>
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
}`,Bu=`uniform vec3 diffuse;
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
}`,zu=`#define LAMBERT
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
}`,Gu=`#define LAMBERT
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
}`,Hu=`#define MATCAP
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
}`,ku=`#define MATCAP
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
}`,Vu=`#define NORMAL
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
}`,Wu=`#define NORMAL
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
}`,Xu=`#define PHONG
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
}`,Yu=`#define PHONG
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
}`,qu=`#define STANDARD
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
}`,Ku=`#define STANDARD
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
}`,Zu=`#define TOON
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
}`,ju=`#define TOON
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
}`,$u=`uniform float size;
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
}`,Ju=`uniform vec3 diffuse;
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
}`,Qu=`#include <common>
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
}`,ep=`uniform vec3 color;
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
}`,tp=`uniform float rotation;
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
}`,np=`uniform vec3 diffuse;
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
}`,Ge={alphahash_fragment:Ed,alphahash_pars_fragment:Td,alphamap_fragment:bd,alphamap_pars_fragment:Ad,alphatest_fragment:wd,alphatest_pars_fragment:Rd,aomap_fragment:Cd,aomap_pars_fragment:Pd,batching_pars_vertex:Ld,batching_vertex:Dd,begin_vertex:Id,beginnormal_vertex:Ud,bsdfs:Nd,iridescence_fragment:Fd,bumpmap_pars_fragment:Od,clipping_planes_fragment:Bd,clipping_planes_pars_fragment:zd,clipping_planes_pars_vertex:Gd,clipping_planes_vertex:Hd,color_fragment:kd,color_pars_fragment:Vd,color_pars_vertex:Wd,color_vertex:Xd,common:Yd,cube_uv_reflection_fragment:qd,defaultnormal_vertex:Kd,displacementmap_pars_vertex:Zd,displacementmap_vertex:jd,emissivemap_fragment:$d,emissivemap_pars_fragment:Jd,colorspace_fragment:Qd,colorspace_pars_fragment:ef,envmap_fragment:tf,envmap_common_pars_fragment:nf,envmap_pars_fragment:rf,envmap_pars_vertex:sf,envmap_physical_pars_fragment:_f,envmap_vertex:af,fog_vertex:of,fog_pars_vertex:lf,fog_fragment:cf,fog_pars_fragment:hf,gradientmap_pars_fragment:df,lightmap_fragment:ff,lightmap_pars_fragment:uf,lights_lambert_fragment:pf,lights_lambert_pars_fragment:mf,lights_pars_begin:gf,lights_toon_fragment:vf,lights_toon_pars_fragment:xf,lights_phong_fragment:Mf,lights_phong_pars_fragment:Sf,lights_physical_fragment:yf,lights_physical_pars_fragment:Ef,lights_fragment_begin:Tf,lights_fragment_maps:bf,lights_fragment_end:Af,logdepthbuf_fragment:wf,logdepthbuf_pars_fragment:Rf,logdepthbuf_pars_vertex:Cf,logdepthbuf_vertex:Pf,map_fragment:Lf,map_pars_fragment:Df,map_particle_fragment:If,map_particle_pars_fragment:Uf,metalnessmap_fragment:Nf,metalnessmap_pars_fragment:Ff,morphcolor_vertex:Of,morphnormal_vertex:Bf,morphtarget_pars_vertex:zf,morphtarget_vertex:Gf,normal_fragment_begin:Hf,normal_fragment_maps:kf,normal_pars_fragment:Vf,normal_pars_vertex:Wf,normal_vertex:Xf,normalmap_pars_fragment:Yf,clearcoat_normal_fragment_begin:qf,clearcoat_normal_fragment_maps:Kf,clearcoat_pars_fragment:Zf,iridescence_pars_fragment:jf,opaque_fragment:$f,packing:Jf,premultiplied_alpha_fragment:Qf,project_vertex:eu,dithering_fragment:tu,dithering_pars_fragment:nu,roughnessmap_fragment:iu,roughnessmap_pars_fragment:ru,shadowmap_pars_fragment:su,shadowmap_pars_vertex:au,shadowmap_vertex:ou,shadowmask_pars_fragment:lu,skinbase_vertex:cu,skinning_pars_vertex:hu,skinning_vertex:du,skinnormal_vertex:fu,specularmap_fragment:uu,specularmap_pars_fragment:pu,tonemapping_fragment:mu,tonemapping_pars_fragment:gu,transmission_fragment:_u,transmission_pars_fragment:vu,uv_pars_fragment:xu,uv_pars_vertex:Mu,uv_vertex:Su,worldpos_vertex:yu,background_vert:Eu,background_frag:Tu,backgroundCube_vert:bu,backgroundCube_frag:Au,cube_vert:wu,cube_frag:Ru,depth_vert:Cu,depth_frag:Pu,distanceRGBA_vert:Lu,distanceRGBA_frag:Du,equirect_vert:Iu,equirect_frag:Uu,linedashed_vert:Nu,linedashed_frag:Fu,meshbasic_vert:Ou,meshbasic_frag:Bu,meshlambert_vert:zu,meshlambert_frag:Gu,meshmatcap_vert:Hu,meshmatcap_frag:ku,meshnormal_vert:Vu,meshnormal_frag:Wu,meshphong_vert:Xu,meshphong_frag:Yu,meshphysical_vert:qu,meshphysical_frag:Ku,meshtoon_vert:Zu,meshtoon_frag:ju,points_vert:$u,points_frag:Ju,shadow_vert:Qu,shadow_frag:ep,sprite_vert:tp,sprite_frag:np},ie={common:{diffuse:{value:new we(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new it(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new we(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new we(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new we(16777215)},opacity:{value:1},center:{value:new it(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},mn={basic:{uniforms:Nt([ie.common,ie.specularmap,ie.envmap,ie.aomap,ie.lightmap,ie.fog]),vertexShader:Ge.meshbasic_vert,fragmentShader:Ge.meshbasic_frag},lambert:{uniforms:Nt([ie.common,ie.specularmap,ie.envmap,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.fog,ie.lights,{emissive:{value:new we(0)}}]),vertexShader:Ge.meshlambert_vert,fragmentShader:Ge.meshlambert_frag},phong:{uniforms:Nt([ie.common,ie.specularmap,ie.envmap,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.fog,ie.lights,{emissive:{value:new we(0)},specular:{value:new we(1118481)},shininess:{value:30}}]),vertexShader:Ge.meshphong_vert,fragmentShader:Ge.meshphong_frag},standard:{uniforms:Nt([ie.common,ie.envmap,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.roughnessmap,ie.metalnessmap,ie.fog,ie.lights,{emissive:{value:new we(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag},toon:{uniforms:Nt([ie.common,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.gradientmap,ie.fog,ie.lights,{emissive:{value:new we(0)}}]),vertexShader:Ge.meshtoon_vert,fragmentShader:Ge.meshtoon_frag},matcap:{uniforms:Nt([ie.common,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.fog,{matcap:{value:null}}]),vertexShader:Ge.meshmatcap_vert,fragmentShader:Ge.meshmatcap_frag},points:{uniforms:Nt([ie.points,ie.fog]),vertexShader:Ge.points_vert,fragmentShader:Ge.points_frag},dashed:{uniforms:Nt([ie.common,ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ge.linedashed_vert,fragmentShader:Ge.linedashed_frag},depth:{uniforms:Nt([ie.common,ie.displacementmap]),vertexShader:Ge.depth_vert,fragmentShader:Ge.depth_frag},normal:{uniforms:Nt([ie.common,ie.bumpmap,ie.normalmap,ie.displacementmap,{opacity:{value:1}}]),vertexShader:Ge.meshnormal_vert,fragmentShader:Ge.meshnormal_frag},sprite:{uniforms:Nt([ie.sprite,ie.fog]),vertexShader:Ge.sprite_vert,fragmentShader:Ge.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ge.background_vert,fragmentShader:Ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Ge.backgroundCube_vert,fragmentShader:Ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ge.cube_vert,fragmentShader:Ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ge.equirect_vert,fragmentShader:Ge.equirect_frag},distanceRGBA:{uniforms:Nt([ie.common,ie.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ge.distanceRGBA_vert,fragmentShader:Ge.distanceRGBA_frag},shadow:{uniforms:Nt([ie.lights,ie.fog,{color:{value:new we(0)},opacity:{value:1}}]),vertexShader:Ge.shadow_vert,fragmentShader:Ge.shadow_frag}};mn.physical={uniforms:Nt([mn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new it(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new we(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new it},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new we(0)},specularColor:{value:new we(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new it},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag};const Vr={r:0,b:0,g:0};function ip(n,e,t,i,r,s,o){const a=new we(0);let c=s===!0?0:1,h,d,f=null,l=0,m=null;function g(p,u){let T=!1,M=u.isScene===!0?u.background:null;M&&M.isTexture&&(M=(u.backgroundBlurriness>0?t:e).get(M)),M===null?_(a,c):M&&M.isColor&&(_(M,1),T=!0);const b=n.xr.getEnvironmentBlendMode();b==="additive"?i.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||T)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),M&&(M.isCubeTexture||M.mapping===gs)?(d===void 0&&(d=new Ue(new qi(1,1,1),new fi({name:"BackgroundCubeMaterial",uniforms:Xi(mn.backgroundCube.uniforms),vertexShader:mn.backgroundCube.vertexShader,fragmentShader:mn.backgroundCube.fragmentShader,side:Ht,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(L,w,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(d)),d.material.uniforms.envMap.value=M,d.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=u.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=u.backgroundIntensity,d.material.toneMapped=nt.getTransfer(M.colorSpace)!==ot,(f!==M||l!==M.version||m!==n.toneMapping)&&(d.material.needsUpdate=!0,f=M,l=M.version,m=n.toneMapping),d.layers.enableAll(),p.unshift(d,d.geometry,d.material,0,0,null)):M&&M.isTexture&&(h===void 0&&(h=new Ue(new Oe(2,2),new fi({name:"BackgroundMaterial",uniforms:Xi(mn.background.uniforms),vertexShader:mn.background.vertexShader,fragmentShader:mn.background.fragmentShader,side:Xn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(h)),h.material.uniforms.t2D.value=M,h.material.uniforms.backgroundIntensity.value=u.backgroundIntensity,h.material.toneMapped=nt.getTransfer(M.colorSpace)!==ot,M.matrixAutoUpdate===!0&&M.updateMatrix(),h.material.uniforms.uvTransform.value.copy(M.matrix),(f!==M||l!==M.version||m!==n.toneMapping)&&(h.material.needsUpdate=!0,f=M,l=M.version,m=n.toneMapping),h.layers.enableAll(),p.unshift(h,h.geometry,h.material,0,0,null))}function _(p,u){p.getRGB(Vr,oc(n)),i.buffers.color.setClear(Vr.r,Vr.g,Vr.b,u,o)}return{getClearColor:function(){return a},setClearColor:function(p,u=1){a.set(p),c=u,_(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(p){c=p,_(a,c)},render:g}}function rp(n,e,t,i){const r=n.getParameter(n.MAX_VERTEX_ATTRIBS),s=i.isWebGL2?null:e.get("OES_vertex_array_object"),o=i.isWebGL2||s!==null,a={},c=p(null);let h=c,d=!1;function f(C,B,H,X,V){let W=!1;if(o){const q=_(X,H,B);h!==q&&(h=q,m(h.object)),W=u(C,X,H,V),W&&T(C,X,H,V)}else{const q=B.wireframe===!0;(h.geometry!==X.id||h.program!==H.id||h.wireframe!==q)&&(h.geometry=X.id,h.program=H.id,h.wireframe=q,W=!0)}V!==null&&t.update(V,n.ELEMENT_ARRAY_BUFFER),(W||d)&&(d=!1,Y(C,B,H,X),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return i.isWebGL2?n.createVertexArray():s.createVertexArrayOES()}function m(C){return i.isWebGL2?n.bindVertexArray(C):s.bindVertexArrayOES(C)}function g(C){return i.isWebGL2?n.deleteVertexArray(C):s.deleteVertexArrayOES(C)}function _(C,B,H){const X=H.wireframe===!0;let V=a[C.id];V===void 0&&(V={},a[C.id]=V);let W=V[B.id];W===void 0&&(W={},V[B.id]=W);let q=W[X];return q===void 0&&(q=p(l()),W[X]=q),q}function p(C){const B=[],H=[],X=[];for(let V=0;V<r;V++)B[V]=0,H[V]=0,X[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:H,attributeDivisors:X,object:C,attributes:{},index:null}}function u(C,B,H,X){const V=h.attributes,W=B.attributes;let q=0;const Q=H.getAttributes();for(const te in Q)if(Q[te].location>=0){const K=V[te];let oe=W[te];if(oe===void 0&&(te==="instanceMatrix"&&C.instanceMatrix&&(oe=C.instanceMatrix),te==="instanceColor"&&C.instanceColor&&(oe=C.instanceColor)),K===void 0||K.attribute!==oe||oe&&K.data!==oe.data)return!0;q++}return h.attributesNum!==q||h.index!==X}function T(C,B,H,X){const V={},W=B.attributes;let q=0;const Q=H.getAttributes();for(const te in Q)if(Q[te].location>=0){let K=W[te];K===void 0&&(te==="instanceMatrix"&&C.instanceMatrix&&(K=C.instanceMatrix),te==="instanceColor"&&C.instanceColor&&(K=C.instanceColor));const oe={};oe.attribute=K,K&&K.data&&(oe.data=K.data),V[te]=oe,q++}h.attributes=V,h.attributesNum=q,h.index=X}function M(){const C=h.newAttributes;for(let B=0,H=C.length;B<H;B++)C[B]=0}function b(C){L(C,0)}function L(C,B){const H=h.newAttributes,X=h.enabledAttributes,V=h.attributeDivisors;H[C]=1,X[C]===0&&(n.enableVertexAttribArray(C),X[C]=1),V[C]!==B&&((i.isWebGL2?n:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](C,B),V[C]=B)}function w(){const C=h.newAttributes,B=h.enabledAttributes;for(let H=0,X=B.length;H<X;H++)B[H]!==C[H]&&(n.disableVertexAttribArray(H),B[H]=0)}function A(C,B,H,X,V,W,q){q===!0?n.vertexAttribIPointer(C,B,H,V,W):n.vertexAttribPointer(C,B,H,X,V,W)}function Y(C,B,H,X){if(i.isWebGL2===!1&&(C.isInstancedMesh||X.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;M();const V=X.attributes,W=H.getAttributes(),q=B.defaultAttributeValues;for(const Q in W){const te=W[Q];if(te.location>=0){let z=V[Q];if(z===void 0&&(Q==="instanceMatrix"&&C.instanceMatrix&&(z=C.instanceMatrix),Q==="instanceColor"&&C.instanceColor&&(z=C.instanceColor)),z!==void 0){const K=z.normalized,oe=z.itemSize,ve=t.get(z);if(ve===void 0)continue;const _e=ve.buffer,Ne=ve.type,Be=ve.bytesPerElement,be=i.isWebGL2===!0&&(Ne===n.INT||Ne===n.UNSIGNED_INT||z.gpuType===Wl);if(z.isInterleavedBufferAttribute){const Je=z.data,D=Je.stride,Dt=z.offset;if(Je.isInstancedInterleavedBuffer){for(let Se=0;Se<te.locationSize;Se++)L(te.location+Se,Je.meshPerAttribute);C.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=Je.meshPerAttribute*Je.count)}else for(let Se=0;Se<te.locationSize;Se++)b(te.location+Se);n.bindBuffer(n.ARRAY_BUFFER,_e);for(let Se=0;Se<te.locationSize;Se++)A(te.location+Se,oe/te.locationSize,Ne,K,D*Be,(Dt+oe/te.locationSize*Se)*Be,be)}else{if(z.isInstancedBufferAttribute){for(let Je=0;Je<te.locationSize;Je++)L(te.location+Je,z.meshPerAttribute);C.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let Je=0;Je<te.locationSize;Je++)b(te.location+Je);n.bindBuffer(n.ARRAY_BUFFER,_e);for(let Je=0;Je<te.locationSize;Je++)A(te.location+Je,oe/te.locationSize,Ne,K,oe*Be,oe/te.locationSize*Je*Be,be)}}else if(q!==void 0){const K=q[Q];if(K!==void 0)switch(K.length){case 2:n.vertexAttrib2fv(te.location,K);break;case 3:n.vertexAttrib3fv(te.location,K);break;case 4:n.vertexAttrib4fv(te.location,K);break;default:n.vertexAttrib1fv(te.location,K)}}}}w()}function S(){k();for(const C in a){const B=a[C];for(const H in B){const X=B[H];for(const V in X)g(X[V].object),delete X[V];delete B[H]}delete a[C]}}function E(C){if(a[C.id]===void 0)return;const B=a[C.id];for(const H in B){const X=B[H];for(const V in X)g(X[V].object),delete X[V];delete B[H]}delete a[C.id]}function G(C){for(const B in a){const H=a[B];if(H[C.id]===void 0)continue;const X=H[C.id];for(const V in X)g(X[V].object),delete X[V];delete H[C.id]}}function k(){ee(),d=!0,h!==c&&(h=c,m(h.object))}function ee(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:f,reset:k,resetDefaultState:ee,dispose:S,releaseStatesOfGeometry:E,releaseStatesOfProgram:G,initAttributes:M,enableAttribute:b,disableUnusedAttributes:w}}function sp(n,e,t,i){const r=i.isWebGL2;let s;function o(d){s=d}function a(d,f){n.drawArrays(s,d,f),t.update(f,s,1)}function c(d,f,l){if(l===0)return;let m,g;if(r)m=n,g="drawArraysInstanced";else if(m=e.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",m===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[g](s,d,f,l),t.update(f,s,l)}function h(d,f,l){if(l===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<l;g++)this.render(d[g],f[g]);else{m.multiDrawArraysWEBGL(s,d,0,f,0,l);let g=0;for(let _=0;_<l;_++)g+=f[_];t.update(g,s,1)}}this.setMode=o,this.render=a,this.renderInstances=c,this.renderMultiDraw=h}function ap(n,e,t){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");i=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function s(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}const o=typeof WebGL2RenderingContext<"u"&&n.constructor.name==="WebGL2RenderingContext";let a=t.precision!==void 0?t.precision:"highp";const c=s(a);c!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",c,"instead."),a=c);const h=o||e.has("WEBGL_draw_buffers"),d=t.logarithmicDepthBuffer===!0,f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),l=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),_=n.getParameter(n.MAX_VERTEX_ATTRIBS),p=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),u=n.getParameter(n.MAX_VARYING_VECTORS),T=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),M=l>0,b=o||e.has("OES_texture_float"),L=M&&b,w=o?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:h,getMaxAnisotropy:r,getMaxPrecision:s,precision:a,logarithmicDepthBuffer:d,maxTextures:f,maxVertexTextures:l,maxTextureSize:m,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:p,maxVaryings:u,maxFragmentUniforms:T,vertexTextures:M,floatFragmentTextures:b,floatVertexTextures:L,maxSamples:w}}function op(n){const e=this;let t=null,i=0,r=!1,s=!1;const o=new ei,a=new qe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,l){const m=f.length!==0||l||i!==0||r;return r=l,i=f.length,m},this.beginShadows=function(){s=!0,d(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,l){t=d(f,l,0)},this.setState=function(f,l,m){const g=f.clippingPlanes,_=f.clipIntersection,p=f.clipShadows,u=n.get(f);if(!r||g===null||g.length===0||s&&!p)s?d(null):h();else{const T=s?0:i,M=T*4;let b=u.clippingState||null;c.value=b,b=d(g,l,M,m);for(let L=0;L!==M;++L)b[L]=t[L];u.clippingState=b,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=T}};function h(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(f,l,m,g){const _=f!==null?f.length:0;let p=null;if(_!==0){if(p=c.value,g!==!0||p===null){const u=m+_*4,T=l.matrixWorldInverse;a.getNormalMatrix(T),(p===null||p.length<u)&&(p=new Float32Array(u));for(let M=0,b=m;M!==_;++M,b+=4)o.copy(f[M]).applyMatrix4(T,a),o.normal.toArray(p,b),p[b+3]=o.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,p}}function lp(n){let e=new WeakMap;function t(o,a){return a===da?o.mapping=ki:a===fa&&(o.mapping=Vi),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===da||a===fa)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const h=new xd(c.height/2);return h.fromEquirectangularTexture(n,o),e.set(o,h),o.addEventListener("dispose",r),t(h.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}class fc extends lc{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=h*this.view.offsetX,o=s+h*this.view.width,a-=d*this.view.offsetY,c=a-d*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Ni=4,jo=[.125,.215,.35,.446,.526,.582],ri=20,js=new fc,$o=new we;let $s=null,Js=0,Qs=0;const ti=(1+Math.sqrt(5))/2,Li=1/ti,Jo=[new F(1,1,1),new F(-1,1,1),new F(1,1,-1),new F(-1,1,-1),new F(0,ti,Li),new F(0,ti,-Li),new F(Li,0,ti),new F(-Li,0,ti),new F(ti,Li,0),new F(-ti,Li,0)];class Qo{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){$s=this._renderer.getRenderTarget(),Js=this._renderer.getActiveCubeFace(),Qs=this._renderer.getActiveMipmapLevel(),this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=nl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=tl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget($s,Js,Qs),e.scissorTest=!1,Wr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ki||e.mapping===Vi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),$s=this._renderer.getRenderTarget(),Js=this._renderer.getActiveCubeFace(),Qs=this._renderer.getActiveMipmapLevel();const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:$e,minFilter:$e,generateMipmaps:!1,type:ur,format:cn,colorSpace:Rn,depthBuffer:!1},r=el(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=el(e,t,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=cp(s)),this._blurMaterial=hp(s,e,t)}return r}_compileMaterial(e){const t=new Ue(this._lodPlanes[0],e);this._renderer.compile(t,js)}_sceneToCubeUV(e,t,i,r){const a=new on(90,1,t,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,l=d.toneMapping;d.getClearColor($o),d.toneMapping=wn,d.autoClear=!1;const m=new Ie({name:"PMREM.Background",side:Ht,depthWrite:!1,depthTest:!1}),g=new Ue(new qi,m);let _=!1;const p=e.background;p?p.isColor&&(m.color.copy(p),e.background=null,_=!0):(m.color.copy($o),_=!0);for(let u=0;u<6;u++){const T=u%3;T===0?(a.up.set(0,c[u],0),a.lookAt(h[u],0,0)):T===1?(a.up.set(0,0,c[u]),a.lookAt(0,h[u],0)):(a.up.set(0,c[u],0),a.lookAt(0,0,h[u]));const M=this._cubeSize;Wr(r,T*M,u>2?M:0,M,M),d.setRenderTarget(r),_&&d.render(g,a),d.render(e,a)}g.geometry.dispose(),g.material.dispose(),d.toneMapping=l,d.autoClear=f,e.background=p}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===ki||e.mapping===Vi;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=nl()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=tl());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new Ue(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;const c=this._cubeSize;Wr(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,js)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;for(let r=1;r<this._lodPlanes.length;r++){const s=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Jo[(r-1)%Jo.length];this._blur(e,r-1,r,s,o)}t.autoClear=i}_blur(e,t,i,r,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){const c=this._renderer,h=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,f=new Ue(this._lodPlanes[r],h),l=h.uniforms,m=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*m):2*Math.PI/(2*ri-1),_=s/g,p=isFinite(s)?1+Math.floor(d*_):ri;p>ri&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${ri}`);const u=[];let T=0;for(let A=0;A<ri;++A){const Y=A/_,S=Math.exp(-Y*Y/2);u.push(S),A===0?T+=S:A<p&&(T+=2*S)}for(let A=0;A<u.length;A++)u[A]=u[A]/T;l.envMap.value=e.texture,l.samples.value=p,l.weights.value=u,l.latitudinal.value=o==="latitudinal",a&&(l.poleAxis.value=a);const{_lodMax:M}=this;l.dTheta.value=g,l.mipInt.value=M-i;const b=this._sizeLods[r],L=3*b*(r>M-Ni?r-M+Ni:0),w=4*(this._cubeSize-b);Wr(t,L,w,3*b,2*b),c.setRenderTarget(t),c.render(f,js)}}function cp(n){const e=[],t=[],i=[];let r=n;const s=n-Ni+1+jo.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);t.push(a);let c=1/a;o>n-Ni?c=jo[o-n+Ni-1]:o===0&&(c=0),i.push(c);const h=1/(a-2),d=-h,f=1+h,l=[d,d,f,d,f,f,d,d,f,f,d,f],m=6,g=6,_=3,p=2,u=1,T=new Float32Array(_*g*m),M=new Float32Array(p*g*m),b=new Float32Array(u*g*m);for(let w=0;w<m;w++){const A=w%3*2/3-1,Y=w>2?0:-1,S=[A,Y,0,A+2/3,Y,0,A+2/3,Y+1,0,A,Y,0,A+2/3,Y+1,0,A,Y+1,0];T.set(S,_*g*w),M.set(l,p*g*w);const E=[w,w,w,w,w,w];b.set(E,u*g*w)}const L=new pi;L.setAttribute("position",new gn(T,_)),L.setAttribute("uv",new gn(M,p)),L.setAttribute("faceIndex",new gn(b,u)),e.push(L),r>Ni&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function el(n,e,t){const i=new di(n,e,t);return i.texture.mapping=gs,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Wr(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function hp(n,e,t){const i=new Float32Array(ri),r=new F(0,1,0);return new fi({name:"SphericalGaussianBlur",defines:{n:ri,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Fa(),fragmentShader:`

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
		`,blending:kn,depthTest:!1,depthWrite:!1})}function tl(){return new fi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Fa(),fragmentShader:`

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
		`,blending:kn,depthTest:!1,depthWrite:!1})}function nl(){return new fi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Fa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:kn,depthTest:!1,depthWrite:!1})}function Fa(){return`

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
	`}function dp(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){const c=a.mapping,h=c===da||c===fa,d=c===ki||c===Vi;if(h||d)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let f=e.get(a);return t===null&&(t=new Qo(n)),f=h?t.fromEquirectangular(a,f):t.fromCubemap(a,f),e.set(a,f),f.texture}else{if(e.has(a))return e.get(a).texture;{const f=a.image;if(h&&f&&f.height>0||d&&f&&r(f)){t===null&&(t=new Qo(n));const l=h?t.fromEquirectangular(a):t.fromCubemap(a);return e.set(a,l),a.addEventListener("dispose",s),l.texture}else return null}}}return a}function r(a){let c=0;const h=6;for(let d=0;d<h;d++)a[d]!==void 0&&c++;return c===h}function s(a){const c=a.target;c.removeEventListener("dispose",s);const h=e.get(c);h!==void 0&&(e.delete(c),h.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function fp(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(i){i.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(i){const r=t(i);return r===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function up(n,e,t,i){const r={},s=new WeakMap;function o(f){const l=f.target;l.index!==null&&e.remove(l.index);for(const g in l.attributes)e.remove(l.attributes[g]);for(const g in l.morphAttributes){const _=l.morphAttributes[g];for(let p=0,u=_.length;p<u;p++)e.remove(_[p])}l.removeEventListener("dispose",o),delete r[l.id];const m=s.get(l);m&&(e.remove(m),s.delete(l)),i.releaseStatesOfGeometry(l),l.isInstancedBufferGeometry===!0&&delete l._maxInstanceCount,t.memory.geometries--}function a(f,l){return r[l.id]===!0||(l.addEventListener("dispose",o),r[l.id]=!0,t.memory.geometries++),l}function c(f){const l=f.attributes;for(const g in l)e.update(l[g],n.ARRAY_BUFFER);const m=f.morphAttributes;for(const g in m){const _=m[g];for(let p=0,u=_.length;p<u;p++)e.update(_[p],n.ARRAY_BUFFER)}}function h(f){const l=[],m=f.index,g=f.attributes.position;let _=0;if(m!==null){const T=m.array;_=m.version;for(let M=0,b=T.length;M<b;M+=3){const L=T[M+0],w=T[M+1],A=T[M+2];l.push(L,w,w,A,A,L)}}else if(g!==void 0){const T=g.array;_=g.version;for(let M=0,b=T.length/3-1;M<b;M+=3){const L=M+0,w=M+1,A=M+2;l.push(L,w,w,A,A,L)}}else return;const p=new(Ql(l)?ac:sc)(l,1);p.version=_;const u=s.get(f);u&&e.remove(u),s.set(f,p)}function d(f){const l=s.get(f);if(l){const m=f.index;m!==null&&l.version<m.version&&h(f)}else h(f);return s.get(f)}return{get:a,update:c,getWireframeAttribute:d}}function pp(n,e,t,i){const r=i.isWebGL2;let s;function o(m){s=m}let a,c;function h(m){a=m.type,c=m.bytesPerElement}function d(m,g){n.drawElements(s,g,a,m*c),t.update(g,s,1)}function f(m,g,_){if(_===0)return;let p,u;if(r)p=n,u="drawElementsInstanced";else if(p=e.get("ANGLE_instanced_arrays"),u="drawElementsInstancedANGLE",p===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[u](s,g,a,m*c,_),t.update(g,s,_)}function l(m,g,_){if(_===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let u=0;u<_;u++)this.render(m[u]/c,g[u]);else{p.multiDrawElementsWEBGL(s,g,0,a,m,0,_);let u=0;for(let T=0;T<_;T++)u+=g[T];t.update(u,s,1)}}this.setMode=o,this.setIndex=h,this.render=d,this.renderInstances=f,this.renderMultiDraw=l}function mp(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function gp(n,e){return n[0]-e[0]}function _p(n,e){return Math.abs(e[1])-Math.abs(n[1])}function vp(n,e,t){const i={},r=new Float32Array(8),s=new WeakMap,o=new bt,a=[];for(let h=0;h<8;h++)a[h]=[h,0];function c(h,d,f){const l=h.morphTargetInfluences;if(e.isWebGL2===!0){const g=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,_=g!==void 0?g.length:0;let p=s.get(d);if(p===void 0||p.count!==_){let B=function(){ee.dispose(),s.delete(d),d.removeEventListener("dispose",B)};var m=B;p!==void 0&&p.texture.dispose();const M=d.morphAttributes.position!==void 0,b=d.morphAttributes.normal!==void 0,L=d.morphAttributes.color!==void 0,w=d.morphAttributes.position||[],A=d.morphAttributes.normal||[],Y=d.morphAttributes.color||[];let S=0;M===!0&&(S=1),b===!0&&(S=2),L===!0&&(S=3);let E=d.attributes.position.count*S,G=1;E>e.maxTextureSize&&(G=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);const k=new Float32Array(E*G*4*_),ee=new nc(k,E,G,_);ee.type=Bn,ee.needsUpdate=!0;const C=S*4;for(let H=0;H<_;H++){const X=w[H],V=A[H],W=Y[H],q=E*G*4*H;for(let Q=0;Q<X.count;Q++){const te=Q*C;M===!0&&(o.fromBufferAttribute(X,Q),k[q+te+0]=o.x,k[q+te+1]=o.y,k[q+te+2]=o.z,k[q+te+3]=0),b===!0&&(o.fromBufferAttribute(V,Q),k[q+te+4]=o.x,k[q+te+5]=o.y,k[q+te+6]=o.z,k[q+te+7]=0),L===!0&&(o.fromBufferAttribute(W,Q),k[q+te+8]=o.x,k[q+te+9]=o.y,k[q+te+10]=o.z,k[q+te+11]=W.itemSize===4?o.w:1)}}p={count:_,texture:ee,size:new it(E,G)},s.set(d,p),d.addEventListener("dispose",B)}let u=0;for(let M=0;M<l.length;M++)u+=l[M];const T=d.morphTargetsRelative?1:1-u;f.getUniforms().setValue(n,"morphTargetBaseInfluence",T),f.getUniforms().setValue(n,"morphTargetInfluences",l),f.getUniforms().setValue(n,"morphTargetsTexture",p.texture,t),f.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}else{const g=l===void 0?0:l.length;let _=i[d.id];if(_===void 0||_.length!==g){_=[];for(let b=0;b<g;b++)_[b]=[b,0];i[d.id]=_}for(let b=0;b<g;b++){const L=_[b];L[0]=b,L[1]=l[b]}_.sort(_p);for(let b=0;b<8;b++)b<g&&_[b][1]?(a[b][0]=_[b][0],a[b][1]=_[b][1]):(a[b][0]=Number.MAX_SAFE_INTEGER,a[b][1]=0);a.sort(gp);const p=d.morphAttributes.position,u=d.morphAttributes.normal;let T=0;for(let b=0;b<8;b++){const L=a[b],w=L[0],A=L[1];w!==Number.MAX_SAFE_INTEGER&&A?(p&&d.getAttribute("morphTarget"+b)!==p[w]&&d.setAttribute("morphTarget"+b,p[w]),u&&d.getAttribute("morphNormal"+b)!==u[w]&&d.setAttribute("morphNormal"+b,u[w]),r[b]=A,T+=A):(p&&d.hasAttribute("morphTarget"+b)===!0&&d.deleteAttribute("morphTarget"+b),u&&d.hasAttribute("morphNormal"+b)===!0&&d.deleteAttribute("morphNormal"+b),r[b]=0)}const M=d.morphTargetsRelative?1:1-T;f.getUniforms().setValue(n,"morphTargetBaseInfluence",M),f.getUniforms().setValue(n,"morphTargetInfluences",r)}}return{update:c}}function xp(n,e,t,i){let r=new WeakMap;function s(c){const h=i.render.frame,d=c.geometry,f=e.get(c,d);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){const l=c.skeleton;r.get(l)!==h&&(l.update(),r.set(l,h))}return f}function o(){r=new WeakMap}function a(c){const h=c.target;h.removeEventListener("dispose",a),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:s,dispose:o}}class uc extends Ft{constructor(e,t,i,r,s,o,a,c,h,d){if(d=d!==void 0?d:oi,d!==oi&&d!==Wi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&d===oi&&(i=On),i===void 0&&d===Wi&&(i=ai),super(null,r,s,o,a,c,d,i,h),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:je,this.minFilter=c!==void 0?c:je,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const pc=new Ft,mc=new uc(1,1);mc.compareFunction=Jl;const gc=new nc,_c=new td,vc=new cc,il=[],rl=[],sl=new Float32Array(16),al=new Float32Array(9),ol=new Float32Array(4);function Ki(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=il[r];if(s===void 0&&(s=new Float32Array(r),il[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function xt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Mt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ms(n,e){let t=rl[e];t===void 0&&(t=new Int32Array(e),rl[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Mp(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Sp(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xt(t,e))return;n.uniform2fv(this.addr,e),Mt(t,e)}}function yp(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(xt(t,e))return;n.uniform3fv(this.addr,e),Mt(t,e)}}function Ep(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xt(t,e))return;n.uniform4fv(this.addr,e),Mt(t,e)}}function Tp(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(xt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Mt(t,e)}else{if(xt(t,i))return;ol.set(i),n.uniformMatrix2fv(this.addr,!1,ol),Mt(t,i)}}function bp(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(xt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Mt(t,e)}else{if(xt(t,i))return;al.set(i),n.uniformMatrix3fv(this.addr,!1,al),Mt(t,i)}}function Ap(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(xt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Mt(t,e)}else{if(xt(t,i))return;sl.set(i),n.uniformMatrix4fv(this.addr,!1,sl),Mt(t,i)}}function wp(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Rp(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xt(t,e))return;n.uniform2iv(this.addr,e),Mt(t,e)}}function Cp(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xt(t,e))return;n.uniform3iv(this.addr,e),Mt(t,e)}}function Pp(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xt(t,e))return;n.uniform4iv(this.addr,e),Mt(t,e)}}function Lp(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Dp(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xt(t,e))return;n.uniform2uiv(this.addr,e),Mt(t,e)}}function Ip(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xt(t,e))return;n.uniform3uiv(this.addr,e),Mt(t,e)}}function Up(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xt(t,e))return;n.uniform4uiv(this.addr,e),Mt(t,e)}}function Np(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);const s=this.type===n.SAMPLER_2D_SHADOW?mc:pc;t.setTexture2D(e||s,r)}function Fp(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||_c,r)}function Op(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||vc,r)}function Bp(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||gc,r)}function zp(n){switch(n){case 5126:return Mp;case 35664:return Sp;case 35665:return yp;case 35666:return Ep;case 35674:return Tp;case 35675:return bp;case 35676:return Ap;case 5124:case 35670:return wp;case 35667:case 35671:return Rp;case 35668:case 35672:return Cp;case 35669:case 35673:return Pp;case 5125:return Lp;case 36294:return Dp;case 36295:return Ip;case 36296:return Up;case 35678:case 36198:case 36298:case 36306:case 35682:return Np;case 35679:case 36299:case 36307:return Fp;case 35680:case 36300:case 36308:case 36293:return Op;case 36289:case 36303:case 36311:case 36292:return Bp}}function Gp(n,e){n.uniform1fv(this.addr,e)}function Hp(n,e){const t=Ki(e,this.size,2);n.uniform2fv(this.addr,t)}function kp(n,e){const t=Ki(e,this.size,3);n.uniform3fv(this.addr,t)}function Vp(n,e){const t=Ki(e,this.size,4);n.uniform4fv(this.addr,t)}function Wp(n,e){const t=Ki(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Xp(n,e){const t=Ki(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Yp(n,e){const t=Ki(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function qp(n,e){n.uniform1iv(this.addr,e)}function Kp(n,e){n.uniform2iv(this.addr,e)}function Zp(n,e){n.uniform3iv(this.addr,e)}function jp(n,e){n.uniform4iv(this.addr,e)}function $p(n,e){n.uniform1uiv(this.addr,e)}function Jp(n,e){n.uniform2uiv(this.addr,e)}function Qp(n,e){n.uniform3uiv(this.addr,e)}function em(n,e){n.uniform4uiv(this.addr,e)}function tm(n,e,t){const i=this.cache,r=e.length,s=Ms(t,r);xt(i,s)||(n.uniform1iv(this.addr,s),Mt(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||pc,s[o])}function nm(n,e,t){const i=this.cache,r=e.length,s=Ms(t,r);xt(i,s)||(n.uniform1iv(this.addr,s),Mt(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||_c,s[o])}function im(n,e,t){const i=this.cache,r=e.length,s=Ms(t,r);xt(i,s)||(n.uniform1iv(this.addr,s),Mt(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||vc,s[o])}function rm(n,e,t){const i=this.cache,r=e.length,s=Ms(t,r);xt(i,s)||(n.uniform1iv(this.addr,s),Mt(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||gc,s[o])}function sm(n){switch(n){case 5126:return Gp;case 35664:return Hp;case 35665:return kp;case 35666:return Vp;case 35674:return Wp;case 35675:return Xp;case 35676:return Yp;case 5124:case 35670:return qp;case 35667:case 35671:return Kp;case 35668:case 35672:return Zp;case 35669:case 35673:return jp;case 5125:return $p;case 36294:return Jp;case 36295:return Qp;case 36296:return em;case 35678:case 36198:case 36298:case 36306:case 35682:return tm;case 35679:case 36299:case 36307:return nm;case 35680:case 36300:case 36308:case 36293:return im;case 36289:case 36303:case 36311:case 36292:return rm}}class am{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=zp(t.type)}}class om{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=sm(t.type)}}class lm{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],i)}}}const ea=/(\w+)(\])?(\[|\.)?/g;function ll(n,e){n.seq.push(e),n.map[e.id]=e}function cm(n,e,t){const i=n.name,r=i.length;for(ea.lastIndex=0;;){const s=ea.exec(i),o=ea.lastIndex;let a=s[1];const c=s[2]==="]",h=s[3];if(c&&(a=a|0),h===void 0||h==="["&&o+2===r){ll(t,h===void 0?new am(a,n,e):new om(a,n,e));break}else{let f=t.map[a];f===void 0&&(f=new lm(a),ll(t,f)),t=f}}}class Zr{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);cm(s,o,this)}}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&i.push(o)}return i}}function cl(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const hm=37297;let dm=0;function fm(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}function um(n){const e=nt.getPrimaries(nt.workingColorSpace),t=nt.getPrimaries(n);let i;switch(e===t?i="":e===cs&&t===ls?i="LinearDisplayP3ToLinearSRGB":e===ls&&t===cs&&(i="LinearSRGBToLinearDisplayP3"),n){case Rn:case _s:return[i,"LinearTransferOETF"];case Ze:case Ua:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function hl(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+fm(n.getShaderSource(e),o)}else return r}function pm(n,e){const t=um(e);return`vec4 ${n}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function mm(n,e){let t;switch(e){case Eh:t="Linear";break;case Th:t="Reinhard";break;case bh:t="OptimizedCineon";break;case Ah:t="ACESFilmic";break;case Rh:t="AgX";break;case wh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function gm(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Fi).join(`
`)}function _m(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Fi).join(`
`)}function vm(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function xm(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Fi(n){return n!==""}function dl(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function fl(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Mm=/^[ \t]*#include +<([\w\d./]+)>/gm;function _a(n){return n.replace(Mm,ym)}const Sm=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function ym(n,e){let t=Ge[e];if(t===void 0){const i=Sm.get(e);if(i!==void 0)t=Ge[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return _a(t)}const Em=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ul(n){return n.replace(Em,Tm)}function Tm(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function pl(n){let e="precision "+n.precision+` float;
precision `+n.precision+" int;";return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function bm(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Hl?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===$c?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===bn&&(e="SHADOWMAP_TYPE_VSM"),e}function Am(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case ki:case Vi:e="ENVMAP_TYPE_CUBE";break;case gs:e="ENVMAP_TYPE_CUBE_UV";break}return e}function wm(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Vi:e="ENVMAP_MODE_REFRACTION";break}return e}function Rm(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case kl:e="ENVMAP_BLENDING_MULTIPLY";break;case Sh:e="ENVMAP_BLENDING_MIX";break;case yh:e="ENVMAP_BLENDING_ADD";break}return e}function Cm(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function Pm(n,e,t,i){const r=n.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=bm(t),h=Am(t),d=wm(t),f=Rm(t),l=Cm(t),m=t.isWebGL2?"":gm(t),g=_m(t),_=vm(s),p=r.createProgram();let u,T,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Fi).join(`
`),u.length>0&&(u+=`
`),T=[m,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Fi).join(`
`),T.length>0&&(T+=`
`)):(u=[pl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fi).join(`
`),T=[m,pl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMap?"#define "+f:"",l?"#define CUBEUV_TEXEL_WIDTH "+l.texelWidth:"",l?"#define CUBEUV_TEXEL_HEIGHT "+l.texelHeight:"",l?"#define CUBEUV_MAX_MIP "+l.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==wn?"#define TONE_MAPPING":"",t.toneMapping!==wn?Ge.tonemapping_pars_fragment:"",t.toneMapping!==wn?mm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ge.colorspace_pars_fragment,pm("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Fi).join(`
`)),o=_a(o),o=dl(o,t),o=fl(o,t),a=_a(a),a=dl(a,t),a=fl(a,t),o=ul(o),a=ul(a),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,u=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+u,T=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===Do?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Do?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+T);const b=M+u+o,L=M+T+a,w=cl(r,r.VERTEX_SHADER,b),A=cl(r,r.FRAGMENT_SHADER,L);r.attachShader(p,w),r.attachShader(p,A),t.index0AttributeName!==void 0?r.bindAttribLocation(p,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(p,0,"position"),r.linkProgram(p);function Y(k){if(n.debug.checkShaderErrors){const ee=r.getProgramInfoLog(p).trim(),C=r.getShaderInfoLog(w).trim(),B=r.getShaderInfoLog(A).trim();let H=!0,X=!0;if(r.getProgramParameter(p,r.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,p,w,A);else{const V=hl(r,w,"vertex"),W=hl(r,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(p,r.VALIDATE_STATUS)+`

Program Info Log: `+ee+`
`+V+`
`+W)}else ee!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ee):(C===""||B==="")&&(X=!1);X&&(k.diagnostics={runnable:H,programLog:ee,vertexShader:{log:C,prefix:u},fragmentShader:{log:B,prefix:T}})}r.deleteShader(w),r.deleteShader(A),S=new Zr(r,p),E=xm(r,p)}let S;this.getUniforms=function(){return S===void 0&&Y(this),S};let E;this.getAttributes=function(){return E===void 0&&Y(this),E};let G=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return G===!1&&(G=r.getProgramParameter(p,hm)),G},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=dm++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=w,this.fragmentShader=A,this}let Lm=0;class Dm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Im(e),t.set(e,i)),i}}class Im{constructor(e){this.id=Lm++,this.code=e,this.usedTimes=0}}function Um(n,e,t,i,r,s,o){const a=new ic,c=new Dm,h=[],d=r.isWebGL2,f=r.logarithmicDepthBuffer,l=r.vertexTextures;let m=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return S===0?"uv":`uv${S}`}function p(S,E,G,k,ee){const C=k.fog,B=ee.geometry,H=S.isMeshStandardMaterial?k.environment:null,X=(S.isMeshStandardMaterial?t:e).get(S.envMap||H),V=X&&X.mapping===gs?X.image.height:null,W=g[S.type];S.precision!==null&&(m=r.getMaxPrecision(S.precision),m!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",m,"instead."));const q=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,Q=q!==void 0?q.length:0;let te=0;B.morphAttributes.position!==void 0&&(te=1),B.morphAttributes.normal!==void 0&&(te=2),B.morphAttributes.color!==void 0&&(te=3);let z,K,oe,ve;if(W){const It=mn[W];z=It.vertexShader,K=It.fragmentShader}else z=S.vertexShader,K=S.fragmentShader,c.update(S),oe=c.getVertexShaderID(S),ve=c.getFragmentShaderID(S);const _e=n.getRenderTarget(),Ne=ee.isInstancedMesh===!0,Be=ee.isBatchedMesh===!0,be=!!S.map,Je=!!S.matcap,D=!!X,Dt=!!S.aoMap,Se=!!S.lightMap,Pe=!!S.bumpMap,ue=!!S.normalMap,ht=!!S.displacementMap,He=!!S.emissiveMap,y=!!S.metalnessMap,v=!!S.roughnessMap,U=S.anisotropy>0,$=S.clearcoat>0,j=S.iridescence>0,J=S.sheen>0,pe=S.transmission>0,ae=U&&!!S.anisotropyMap,he=$&&!!S.clearcoatMap,Te=$&&!!S.clearcoatNormalMap,ke=$&&!!S.clearcoatRoughnessMap,Z=j&&!!S.iridescenceMap,tt=j&&!!S.iridescenceThicknessMap,Ke=J&&!!S.sheenColorMap,Ce=J&&!!S.sheenRoughnessMap,xe=!!S.specularMap,de=!!S.specularColorMap,ze=!!S.specularIntensityMap,et=pe&&!!S.transmissionMap,ut=pe&&!!S.thicknessMap,Xe=!!S.gradientMap,ne=!!S.alphaMap,R=S.alphaTest>0,re=!!S.alphaHash,se=!!S.extensions,Ae=!!B.attributes.uv1,ye=!!B.attributes.uv2,rt=!!B.attributes.uv3;let st=wn;return S.toneMapped&&(_e===null||_e.isXRRenderTarget===!0)&&(st=n.toneMapping),{isWebGL2:d,shaderID:W,shaderType:S.type,shaderName:S.name,vertexShader:z,fragmentShader:K,defines:S.defines,customVertexShaderID:oe,customFragmentShaderID:ve,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:m,batching:Be,instancing:Ne,instancingColor:Ne&&ee.instanceColor!==null,supportsVertexTextures:l,outputColorSpace:_e===null?n.outputColorSpace:_e.isXRRenderTarget===!0?_e.texture.colorSpace:Rn,map:be,matcap:Je,envMap:D,envMapMode:D&&X.mapping,envMapCubeUVHeight:V,aoMap:Dt,lightMap:Se,bumpMap:Pe,normalMap:ue,displacementMap:l&&ht,emissiveMap:He,normalMapObjectSpace:ue&&S.normalMapType===Hh,normalMapTangentSpace:ue&&S.normalMapType===Gh,metalnessMap:y,roughnessMap:v,anisotropy:U,anisotropyMap:ae,clearcoat:$,clearcoatMap:he,clearcoatNormalMap:Te,clearcoatRoughnessMap:ke,iridescence:j,iridescenceMap:Z,iridescenceThicknessMap:tt,sheen:J,sheenColorMap:Ke,sheenRoughnessMap:Ce,specularMap:xe,specularColorMap:de,specularIntensityMap:ze,transmission:pe,transmissionMap:et,thicknessMap:ut,gradientMap:Xe,opaque:S.transparent===!1&&S.blending===zi,alphaMap:ne,alphaTest:R,alphaHash:re,combine:S.combine,mapUv:be&&_(S.map.channel),aoMapUv:Dt&&_(S.aoMap.channel),lightMapUv:Se&&_(S.lightMap.channel),bumpMapUv:Pe&&_(S.bumpMap.channel),normalMapUv:ue&&_(S.normalMap.channel),displacementMapUv:ht&&_(S.displacementMap.channel),emissiveMapUv:He&&_(S.emissiveMap.channel),metalnessMapUv:y&&_(S.metalnessMap.channel),roughnessMapUv:v&&_(S.roughnessMap.channel),anisotropyMapUv:ae&&_(S.anisotropyMap.channel),clearcoatMapUv:he&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:Te&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ke&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Z&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:tt&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:Ke&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:Ce&&_(S.sheenRoughnessMap.channel),specularMapUv:xe&&_(S.specularMap.channel),specularColorMapUv:de&&_(S.specularColorMap.channel),specularIntensityMapUv:ze&&_(S.specularIntensityMap.channel),transmissionMapUv:et&&_(S.transmissionMap.channel),thicknessMapUv:ut&&_(S.thicknessMap.channel),alphaMapUv:ne&&_(S.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(ue||U),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,vertexUv1s:Ae,vertexUv2s:ye,vertexUv3s:rt,pointsUvs:ee.isPoints===!0&&!!B.attributes.uv&&(be||ne),fog:!!C,useFog:S.fog===!0,fogExp2:C&&C.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,skinning:ee.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:te,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&G.length>0,shadowMapType:n.shadowMap.type,toneMapping:st,useLegacyLights:n._useLegacyLights,decodeVideoTexture:be&&S.map.isVideoTexture===!0&&nt.getTransfer(S.map.colorSpace)===ot,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===We,flipSided:S.side===Ht,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionDerivatives:se&&S.extensions.derivatives===!0,extensionFragDepth:se&&S.extensions.fragDepth===!0,extensionDrawBuffers:se&&S.extensions.drawBuffers===!0,extensionShaderTextureLOD:se&&S.extensions.shaderTextureLOD===!0,extensionClipCullDistance:se&&S.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:d||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:d||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:d||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()}}function u(S){const E=[];if(S.shaderID?E.push(S.shaderID):(E.push(S.customVertexShaderID),E.push(S.customFragmentShaderID)),S.defines!==void 0)for(const G in S.defines)E.push(G),E.push(S.defines[G]);return S.isRawShaderMaterial===!1&&(T(E,S),M(E,S),E.push(n.outputColorSpace)),E.push(S.customProgramCacheKey),E.join()}function T(S,E){S.push(E.precision),S.push(E.outputColorSpace),S.push(E.envMapMode),S.push(E.envMapCubeUVHeight),S.push(E.mapUv),S.push(E.alphaMapUv),S.push(E.lightMapUv),S.push(E.aoMapUv),S.push(E.bumpMapUv),S.push(E.normalMapUv),S.push(E.displacementMapUv),S.push(E.emissiveMapUv),S.push(E.metalnessMapUv),S.push(E.roughnessMapUv),S.push(E.anisotropyMapUv),S.push(E.clearcoatMapUv),S.push(E.clearcoatNormalMapUv),S.push(E.clearcoatRoughnessMapUv),S.push(E.iridescenceMapUv),S.push(E.iridescenceThicknessMapUv),S.push(E.sheenColorMapUv),S.push(E.sheenRoughnessMapUv),S.push(E.specularMapUv),S.push(E.specularColorMapUv),S.push(E.specularIntensityMapUv),S.push(E.transmissionMapUv),S.push(E.thicknessMapUv),S.push(E.combine),S.push(E.fogExp2),S.push(E.sizeAttenuation),S.push(E.morphTargetsCount),S.push(E.morphAttributeCount),S.push(E.numDirLights),S.push(E.numPointLights),S.push(E.numSpotLights),S.push(E.numSpotLightMaps),S.push(E.numHemiLights),S.push(E.numRectAreaLights),S.push(E.numDirLightShadows),S.push(E.numPointLightShadows),S.push(E.numSpotLightShadows),S.push(E.numSpotLightShadowsWithMaps),S.push(E.numLightProbes),S.push(E.shadowMapType),S.push(E.toneMapping),S.push(E.numClippingPlanes),S.push(E.numClipIntersection),S.push(E.depthPacking)}function M(S,E){a.disableAll(),E.isWebGL2&&a.enable(0),E.supportsVertexTextures&&a.enable(1),E.instancing&&a.enable(2),E.instancingColor&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),S.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.skinning&&a.enable(4),E.morphTargets&&a.enable(5),E.morphNormals&&a.enable(6),E.morphColors&&a.enable(7),E.premultipliedAlpha&&a.enable(8),E.shadowMapEnabled&&a.enable(9),E.useLegacyLights&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),S.push(a.mask)}function b(S){const E=g[S.type];let G;if(E){const k=mn[E];G=md.clone(k.uniforms)}else G=S.uniforms;return G}function L(S,E){let G;for(let k=0,ee=h.length;k<ee;k++){const C=h[k];if(C.cacheKey===E){G=C,++G.usedTimes;break}}return G===void 0&&(G=new Pm(n,E,S,s),h.push(G)),G}function w(S){if(--S.usedTimes===0){const E=h.indexOf(S);h[E]=h[h.length-1],h.pop(),S.destroy()}}function A(S){c.remove(S)}function Y(){c.dispose()}return{getParameters:p,getProgramCacheKey:u,getUniforms:b,acquireProgram:L,releaseProgram:w,releaseShaderCache:A,programs:h,dispose:Y}}function Nm(){let n=new WeakMap;function e(s){let o=n.get(s);return o===void 0&&(o={},n.set(s,o)),o}function t(s){n.delete(s)}function i(s,o,a){n.get(s)[o]=a}function r(){n=new WeakMap}return{get:e,remove:t,update:i,dispose:r}}function Fm(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function ml(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function gl(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(f,l,m,g,_,p){let u=n[e];return u===void 0?(u={id:f.id,object:f,geometry:l,material:m,groupOrder:g,renderOrder:f.renderOrder,z:_,group:p},n[e]=u):(u.id=f.id,u.object=f,u.geometry=l,u.material=m,u.groupOrder=g,u.renderOrder=f.renderOrder,u.z=_,u.group=p),e++,u}function a(f,l,m,g,_,p){const u=o(f,l,m,g,_,p);m.transmission>0?i.push(u):m.transparent===!0?r.push(u):t.push(u)}function c(f,l,m,g,_,p){const u=o(f,l,m,g,_,p);m.transmission>0?i.unshift(u):m.transparent===!0?r.unshift(u):t.unshift(u)}function h(f,l){t.length>1&&t.sort(f||Fm),i.length>1&&i.sort(l||ml),r.length>1&&r.sort(l||ml)}function d(){for(let f=e,l=n.length;f<l;f++){const m=n[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:c,finish:d,sort:h}}function Om(){let n=new WeakMap;function e(i,r){const s=n.get(i);let o;return s===void 0?(o=new gl,n.set(i,[o])):r>=s.length?(o=new gl,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function Bm(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new F,color:new we};break;case"SpotLight":t={position:new F,direction:new F,color:new we,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new we,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new we,groundColor:new we};break;case"RectAreaLight":t={color:new we,position:new F,halfWidth:new F,halfHeight:new F};break}return n[e.id]=t,t}}}function zm(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let Gm=0;function Hm(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function km(n,e){const t=new Bm,i=zm(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let d=0;d<9;d++)r.probe.push(new F);const s=new F,o=new At,a=new At;function c(d,f){let l=0,m=0,g=0;for(let k=0;k<9;k++)r.probe[k].set(0,0,0);let _=0,p=0,u=0,T=0,M=0,b=0,L=0,w=0,A=0,Y=0,S=0;d.sort(Hm);const E=f===!0?Math.PI:1;for(let k=0,ee=d.length;k<ee;k++){const C=d[k],B=C.color,H=C.intensity,X=C.distance,V=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)l+=B.r*H*E,m+=B.g*H*E,g+=B.b*H*E;else if(C.isLightProbe){for(let W=0;W<9;W++)r.probe[W].addScaledVector(C.sh.coefficients[W],H);S++}else if(C.isDirectionalLight){const W=t.get(C);if(W.color.copy(C.color).multiplyScalar(C.intensity*E),C.castShadow){const q=C.shadow,Q=i.get(C);Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize=q.mapSize,r.directionalShadow[_]=Q,r.directionalShadowMap[_]=V,r.directionalShadowMatrix[_]=C.shadow.matrix,b++}r.directional[_]=W,_++}else if(C.isSpotLight){const W=t.get(C);W.position.setFromMatrixPosition(C.matrixWorld),W.color.copy(B).multiplyScalar(H*E),W.distance=X,W.coneCos=Math.cos(C.angle),W.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),W.decay=C.decay,r.spot[u]=W;const q=C.shadow;if(C.map&&(r.spotLightMap[A]=C.map,A++,q.updateMatrices(C),C.castShadow&&Y++),r.spotLightMatrix[u]=q.matrix,C.castShadow){const Q=i.get(C);Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize=q.mapSize,r.spotShadow[u]=Q,r.spotShadowMap[u]=V,w++}u++}else if(C.isRectAreaLight){const W=t.get(C);W.color.copy(B).multiplyScalar(H),W.halfWidth.set(C.width*.5,0,0),W.halfHeight.set(0,C.height*.5,0),r.rectArea[T]=W,T++}else if(C.isPointLight){const W=t.get(C);if(W.color.copy(C.color).multiplyScalar(C.intensity*E),W.distance=C.distance,W.decay=C.decay,C.castShadow){const q=C.shadow,Q=i.get(C);Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize=q.mapSize,Q.shadowCameraNear=q.camera.near,Q.shadowCameraFar=q.camera.far,r.pointShadow[p]=Q,r.pointShadowMap[p]=V,r.pointShadowMatrix[p]=C.shadow.matrix,L++}r.point[p]=W,p++}else if(C.isHemisphereLight){const W=t.get(C);W.skyColor.copy(C.color).multiplyScalar(H*E),W.groundColor.copy(C.groundColor).multiplyScalar(H*E),r.hemi[M]=W,M++}}T>0&&(e.isWebGL2?n.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=ie.LTC_FLOAT_1,r.rectAreaLTC2=ie.LTC_FLOAT_2):(r.rectAreaLTC1=ie.LTC_HALF_1,r.rectAreaLTC2=ie.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=ie.LTC_FLOAT_1,r.rectAreaLTC2=ie.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(r.rectAreaLTC1=ie.LTC_HALF_1,r.rectAreaLTC2=ie.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),r.ambient[0]=l,r.ambient[1]=m,r.ambient[2]=g;const G=r.hash;(G.directionalLength!==_||G.pointLength!==p||G.spotLength!==u||G.rectAreaLength!==T||G.hemiLength!==M||G.numDirectionalShadows!==b||G.numPointShadows!==L||G.numSpotShadows!==w||G.numSpotMaps!==A||G.numLightProbes!==S)&&(r.directional.length=_,r.spot.length=u,r.rectArea.length=T,r.point.length=p,r.hemi.length=M,r.directionalShadow.length=b,r.directionalShadowMap.length=b,r.pointShadow.length=L,r.pointShadowMap.length=L,r.spotShadow.length=w,r.spotShadowMap.length=w,r.directionalShadowMatrix.length=b,r.pointShadowMatrix.length=L,r.spotLightMatrix.length=w+A-Y,r.spotLightMap.length=A,r.numSpotLightShadowsWithMaps=Y,r.numLightProbes=S,G.directionalLength=_,G.pointLength=p,G.spotLength=u,G.rectAreaLength=T,G.hemiLength=M,G.numDirectionalShadows=b,G.numPointShadows=L,G.numSpotShadows=w,G.numSpotMaps=A,G.numLightProbes=S,r.version=Gm++)}function h(d,f){let l=0,m=0,g=0,_=0,p=0;const u=f.matrixWorldInverse;for(let T=0,M=d.length;T<M;T++){const b=d[T];if(b.isDirectionalLight){const L=r.directional[l];L.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),L.direction.sub(s),L.direction.transformDirection(u),l++}else if(b.isSpotLight){const L=r.spot[g];L.position.setFromMatrixPosition(b.matrixWorld),L.position.applyMatrix4(u),L.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),L.direction.sub(s),L.direction.transformDirection(u),g++}else if(b.isRectAreaLight){const L=r.rectArea[_];L.position.setFromMatrixPosition(b.matrixWorld),L.position.applyMatrix4(u),a.identity(),o.copy(b.matrixWorld),o.premultiply(u),a.extractRotation(o),L.halfWidth.set(b.width*.5,0,0),L.halfHeight.set(0,b.height*.5,0),L.halfWidth.applyMatrix4(a),L.halfHeight.applyMatrix4(a),_++}else if(b.isPointLight){const L=r.point[m];L.position.setFromMatrixPosition(b.matrixWorld),L.position.applyMatrix4(u),m++}else if(b.isHemisphereLight){const L=r.hemi[p];L.direction.setFromMatrixPosition(b.matrixWorld),L.direction.transformDirection(u),p++}}}return{setup:c,setupView:h,state:r}}function _l(n,e){const t=new km(n,e),i=[],r=[];function s(){i.length=0,r.length=0}function o(f){i.push(f)}function a(f){r.push(f)}function c(f){t.setup(i,f)}function h(f){t.setupView(i,f)}return{init:s,state:{lightsArray:i,shadowsArray:r,lights:t},setupLights:c,setupLightsView:h,pushLight:o,pushShadow:a}}function Vm(n,e){let t=new WeakMap;function i(s,o=0){const a=t.get(s);let c;return a===void 0?(c=new _l(n,e),t.set(s,[c])):o>=a.length?(c=new _l(n,e),a.push(c)):c=a[o],c}function r(){t=new WeakMap}return{get:i,dispose:r}}class Wm extends xs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Bh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Xm extends xs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Ym=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,qm=`uniform sampler2D shadow_pass;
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
}`;function Km(n,e,t){let i=new hc;const r=new it,s=new it,o=new bt,a=new Wm({depthPacking:zh}),c=new Xm,h={},d=t.maxTextureSize,f={[Xn]:Ht,[Ht]:Xn,[We]:We},l=new fi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new it},radius:{value:4}},vertexShader:Ym,fragmentShader:qm}),m=l.clone();m.defines.HORIZONTAL_PASS=1;const g=new pi;g.setAttribute("position",new gn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Ue(g,l),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hl;let u=this.type;this.render=function(w,A,Y){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;const S=n.getRenderTarget(),E=n.getActiveCubeFace(),G=n.getActiveMipmapLevel(),k=n.state;k.setBlending(kn),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const ee=u!==bn&&this.type===bn,C=u===bn&&this.type!==bn;for(let B=0,H=w.length;B<H;B++){const X=w[B],V=X.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;r.copy(V.mapSize);const W=V.getFrameExtents();if(r.multiply(W),s.copy(V.mapSize),(r.x>d||r.y>d)&&(r.x>d&&(s.x=Math.floor(d/W.x),r.x=s.x*W.x,V.mapSize.x=s.x),r.y>d&&(s.y=Math.floor(d/W.y),r.y=s.y*W.y,V.mapSize.y=s.y)),V.map===null||ee===!0||C===!0){const Q=this.type!==bn?{minFilter:je,magFilter:je}:{};V.map!==null&&V.map.dispose(),V.map=new di(r.x,r.y,Q),V.map.texture.name=X.name+".shadowMap",V.camera.updateProjectionMatrix()}n.setRenderTarget(V.map),n.clear();const q=V.getViewportCount();for(let Q=0;Q<q;Q++){const te=V.getViewport(Q);o.set(s.x*te.x,s.y*te.y,s.x*te.z,s.y*te.w),k.viewport(o),V.updateMatrices(X,Q),i=V.getFrustum(),b(A,Y,V.camera,X,this.type)}V.isPointLightShadow!==!0&&this.type===bn&&T(V,Y),V.needsUpdate=!1}u=this.type,p.needsUpdate=!1,n.setRenderTarget(S,E,G)};function T(w,A){const Y=e.update(_);l.defines.VSM_SAMPLES!==w.blurSamples&&(l.defines.VSM_SAMPLES=w.blurSamples,m.defines.VSM_SAMPLES=w.blurSamples,l.needsUpdate=!0,m.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new di(r.x,r.y)),l.uniforms.shadow_pass.value=w.map.texture,l.uniforms.resolution.value=w.mapSize,l.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(A,null,Y,l,_,null),m.uniforms.shadow_pass.value=w.mapPass.texture,m.uniforms.resolution.value=w.mapSize,m.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(A,null,Y,m,_,null)}function M(w,A,Y,S){let E=null;const G=Y.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(G!==void 0)E=G;else if(E=Y.isPointLight===!0?c:a,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const k=E.uuid,ee=A.uuid;let C=h[k];C===void 0&&(C={},h[k]=C);let B=C[ee];B===void 0&&(B=E.clone(),C[ee]=B,A.addEventListener("dispose",L)),E=B}if(E.visible=A.visible,E.wireframe=A.wireframe,S===bn?E.side=A.shadowSide!==null?A.shadowSide:A.side:E.side=A.shadowSide!==null?A.shadowSide:f[A.side],E.alphaMap=A.alphaMap,E.alphaTest=A.alphaTest,E.map=A.map,E.clipShadows=A.clipShadows,E.clippingPlanes=A.clippingPlanes,E.clipIntersection=A.clipIntersection,E.displacementMap=A.displacementMap,E.displacementScale=A.displacementScale,E.displacementBias=A.displacementBias,E.wireframeLinewidth=A.wireframeLinewidth,E.linewidth=A.linewidth,Y.isPointLight===!0&&E.isMeshDistanceMaterial===!0){const k=n.properties.get(E);k.light=Y}return E}function b(w,A,Y,S,E){if(w.visible===!1)return;if(w.layers.test(A.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&E===bn)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,w.matrixWorld);const ee=e.update(w),C=w.material;if(Array.isArray(C)){const B=ee.groups;for(let H=0,X=B.length;H<X;H++){const V=B[H],W=C[V.materialIndex];if(W&&W.visible){const q=M(w,W,S,E);w.onBeforeShadow(n,w,A,Y,ee,q,V),n.renderBufferDirect(Y,null,ee,q,w,V),w.onAfterShadow(n,w,A,Y,ee,q,V)}}}else if(C.visible){const B=M(w,C,S,E);w.onBeforeShadow(n,w,A,Y,ee,B,null),n.renderBufferDirect(Y,null,ee,B,w,null),w.onAfterShadow(n,w,A,Y,ee,B,null)}}const k=w.children;for(let ee=0,C=k.length;ee<C;ee++)b(k[ee],A,Y,S,E)}function L(w){w.target.removeEventListener("dispose",L);for(const Y in h){const S=h[Y],E=w.target.uuid;E in S&&(S[E].dispose(),delete S[E])}}}function Zm(n,e,t){const i=t.isWebGL2;function r(){let R=!1;const re=new bt;let se=null;const Ae=new bt(0,0,0,0);return{setMask:function(ye){se!==ye&&!R&&(n.colorMask(ye,ye,ye,ye),se=ye)},setLocked:function(ye){R=ye},setClear:function(ye,rt,st,St,It){It===!0&&(ye*=St,rt*=St,st*=St),re.set(ye,rt,st,St),Ae.equals(re)===!1&&(n.clearColor(ye,rt,st,St),Ae.copy(re))},reset:function(){R=!1,se=null,Ae.set(-1,0,0,0)}}}function s(){let R=!1,re=null,se=null,Ae=null;return{setTest:function(ye){ye?Be(n.DEPTH_TEST):be(n.DEPTH_TEST)},setMask:function(ye){re!==ye&&!R&&(n.depthMask(ye),re=ye)},setFunc:function(ye){if(se!==ye){switch(ye){case ph:n.depthFunc(n.NEVER);break;case mh:n.depthFunc(n.ALWAYS);break;case gh:n.depthFunc(n.LESS);break;case as:n.depthFunc(n.LEQUAL);break;case _h:n.depthFunc(n.EQUAL);break;case vh:n.depthFunc(n.GEQUAL);break;case xh:n.depthFunc(n.GREATER);break;case Mh:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}se=ye}},setLocked:function(ye){R=ye},setClear:function(ye){Ae!==ye&&(n.clearDepth(ye),Ae=ye)},reset:function(){R=!1,re=null,se=null,Ae=null}}}function o(){let R=!1,re=null,se=null,Ae=null,ye=null,rt=null,st=null,St=null,It=null;return{setTest:function(at){R||(at?Be(n.STENCIL_TEST):be(n.STENCIL_TEST))},setMask:function(at){re!==at&&!R&&(n.stencilMask(at),re=at)},setFunc:function(at,Ut,dn){(se!==at||Ae!==Ut||ye!==dn)&&(n.stencilFunc(at,Ut,dn),se=at,Ae=Ut,ye=dn)},setOp:function(at,Ut,dn){(rt!==at||st!==Ut||St!==dn)&&(n.stencilOp(at,Ut,dn),rt=at,st=Ut,St=dn)},setLocked:function(at){R=at},setClear:function(at){It!==at&&(n.clearStencil(at),It=at)},reset:function(){R=!1,re=null,se=null,Ae=null,ye=null,rt=null,st=null,St=null,It=null}}}const a=new r,c=new s,h=new o,d=new WeakMap,f=new WeakMap;let l={},m={},g=new WeakMap,_=[],p=null,u=!1,T=null,M=null,b=null,L=null,w=null,A=null,Y=null,S=new we(0,0,0),E=0,G=!1,k=null,ee=null,C=null,B=null,H=null;const X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,W=0;const q=n.getParameter(n.VERSION);q.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(q)[1]),V=W>=1):q.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),V=W>=2);let Q=null,te={};const z=n.getParameter(n.SCISSOR_BOX),K=n.getParameter(n.VIEWPORT),oe=new bt().fromArray(z),ve=new bt().fromArray(K);function _e(R,re,se,Ae){const ye=new Uint8Array(4),rt=n.createTexture();n.bindTexture(R,rt),n.texParameteri(R,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(R,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let st=0;st<se;st++)i&&(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)?n.texImage3D(re,0,n.RGBA,1,1,Ae,0,n.RGBA,n.UNSIGNED_BYTE,ye):n.texImage2D(re+st,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ye);return rt}const Ne={};Ne[n.TEXTURE_2D]=_e(n.TEXTURE_2D,n.TEXTURE_2D,1),Ne[n.TEXTURE_CUBE_MAP]=_e(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(Ne[n.TEXTURE_2D_ARRAY]=_e(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ne[n.TEXTURE_3D]=_e(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),c.setClear(1),h.setClear(0),Be(n.DEPTH_TEST),c.setFunc(as),He(!1),y(Ja),Be(n.CULL_FACE),ue(kn);function Be(R){l[R]!==!0&&(n.enable(R),l[R]=!0)}function be(R){l[R]!==!1&&(n.disable(R),l[R]=!1)}function Je(R,re){return m[R]!==re?(n.bindFramebuffer(R,re),m[R]=re,i&&(R===n.DRAW_FRAMEBUFFER&&(m[n.FRAMEBUFFER]=re),R===n.FRAMEBUFFER&&(m[n.DRAW_FRAMEBUFFER]=re)),!0):!1}function D(R,re){let se=_,Ae=!1;if(R)if(se=g.get(re),se===void 0&&(se=[],g.set(re,se)),R.isWebGLMultipleRenderTargets){const ye=R.texture;if(se.length!==ye.length||se[0]!==n.COLOR_ATTACHMENT0){for(let rt=0,st=ye.length;rt<st;rt++)se[rt]=n.COLOR_ATTACHMENT0+rt;se.length=ye.length,Ae=!0}}else se[0]!==n.COLOR_ATTACHMENT0&&(se[0]=n.COLOR_ATTACHMENT0,Ae=!0);else se[0]!==n.BACK&&(se[0]=n.BACK,Ae=!0);Ae&&(t.isWebGL2?n.drawBuffers(se):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(se))}function Dt(R){return p!==R?(n.useProgram(R),p=R,!0):!1}const Se={[ii]:n.FUNC_ADD,[Qc]:n.FUNC_SUBTRACT,[eh]:n.FUNC_REVERSE_SUBTRACT};if(i)Se[to]=n.MIN,Se[no]=n.MAX;else{const R=e.get("EXT_blend_minmax");R!==null&&(Se[to]=R.MIN_EXT,Se[no]=R.MAX_EXT)}const Pe={[th]:n.ZERO,[nh]:n.ONE,[ih]:n.SRC_COLOR,[ca]:n.SRC_ALPHA,[ch]:n.SRC_ALPHA_SATURATE,[oh]:n.DST_COLOR,[sh]:n.DST_ALPHA,[rh]:n.ONE_MINUS_SRC_COLOR,[ha]:n.ONE_MINUS_SRC_ALPHA,[lh]:n.ONE_MINUS_DST_COLOR,[ah]:n.ONE_MINUS_DST_ALPHA,[hh]:n.CONSTANT_COLOR,[dh]:n.ONE_MINUS_CONSTANT_COLOR,[fh]:n.CONSTANT_ALPHA,[uh]:n.ONE_MINUS_CONSTANT_ALPHA};function ue(R,re,se,Ae,ye,rt,st,St,It,at){if(R===kn){u===!0&&(be(n.BLEND),u=!1);return}if(u===!1&&(Be(n.BLEND),u=!0),R!==Jc){if(R!==T||at!==G){if((M!==ii||w!==ii)&&(n.blendEquation(n.FUNC_ADD),M=ii,w=ii),at)switch(R){case zi:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Tt:n.blendFunc(n.ONE,n.ONE);break;case Qa:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case eo:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",R);break}else switch(R){case zi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Tt:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Qa:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case eo:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",R);break}b=null,L=null,A=null,Y=null,S.set(0,0,0),E=0,T=R,G=at}return}ye=ye||re,rt=rt||se,st=st||Ae,(re!==M||ye!==w)&&(n.blendEquationSeparate(Se[re],Se[ye]),M=re,w=ye),(se!==b||Ae!==L||rt!==A||st!==Y)&&(n.blendFuncSeparate(Pe[se],Pe[Ae],Pe[rt],Pe[st]),b=se,L=Ae,A=rt,Y=st),(St.equals(S)===!1||It!==E)&&(n.blendColor(St.r,St.g,St.b,It),S.copy(St),E=It),T=R,G=!1}function ht(R,re){R.side===We?be(n.CULL_FACE):Be(n.CULL_FACE);let se=R.side===Ht;re&&(se=!se),He(se),R.blending===zi&&R.transparent===!1?ue(kn):ue(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),c.setFunc(R.depthFunc),c.setTest(R.depthTest),c.setMask(R.depthWrite),a.setMask(R.colorWrite);const Ae=R.stencilWrite;h.setTest(Ae),Ae&&(h.setMask(R.stencilWriteMask),h.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),h.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),U(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?Be(n.SAMPLE_ALPHA_TO_COVERAGE):be(n.SAMPLE_ALPHA_TO_COVERAGE)}function He(R){k!==R&&(R?n.frontFace(n.CW):n.frontFace(n.CCW),k=R)}function y(R){R!==Zc?(Be(n.CULL_FACE),R!==ee&&(R===Ja?n.cullFace(n.BACK):R===jc?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):be(n.CULL_FACE),ee=R}function v(R){R!==C&&(V&&n.lineWidth(R),C=R)}function U(R,re,se){R?(Be(n.POLYGON_OFFSET_FILL),(B!==re||H!==se)&&(n.polygonOffset(re,se),B=re,H=se)):be(n.POLYGON_OFFSET_FILL)}function $(R){R?Be(n.SCISSOR_TEST):be(n.SCISSOR_TEST)}function j(R){R===void 0&&(R=n.TEXTURE0+X-1),Q!==R&&(n.activeTexture(R),Q=R)}function J(R,re,se){se===void 0&&(Q===null?se=n.TEXTURE0+X-1:se=Q);let Ae=te[se];Ae===void 0&&(Ae={type:void 0,texture:void 0},te[se]=Ae),(Ae.type!==R||Ae.texture!==re)&&(Q!==se&&(n.activeTexture(se),Q=se),n.bindTexture(R,re||Ne[R]),Ae.type=R,Ae.texture=re)}function pe(){const R=te[Q];R!==void 0&&R.type!==void 0&&(n.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function ae(){try{n.compressedTexImage2D.apply(n,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function he(){try{n.compressedTexImage3D.apply(n,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Te(){try{n.texSubImage2D.apply(n,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function ke(){try{n.texSubImage3D.apply(n,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Z(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function tt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Ke(){try{n.texStorage2D.apply(n,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Ce(){try{n.texStorage3D.apply(n,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function xe(){try{n.texImage2D.apply(n,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function de(){try{n.texImage3D.apply(n,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function ze(R){oe.equals(R)===!1&&(n.scissor(R.x,R.y,R.z,R.w),oe.copy(R))}function et(R){ve.equals(R)===!1&&(n.viewport(R.x,R.y,R.z,R.w),ve.copy(R))}function ut(R,re){let se=f.get(re);se===void 0&&(se=new WeakMap,f.set(re,se));let Ae=se.get(R);Ae===void 0&&(Ae=n.getUniformBlockIndex(re,R.name),se.set(R,Ae))}function Xe(R,re){const Ae=f.get(re).get(R);d.get(re)!==Ae&&(n.uniformBlockBinding(re,Ae,R.__bindingPointIndex),d.set(re,Ae))}function ne(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),l={},Q=null,te={},m={},g=new WeakMap,_=[],p=null,u=!1,T=null,M=null,b=null,L=null,w=null,A=null,Y=null,S=new we(0,0,0),E=0,G=!1,k=null,ee=null,C=null,B=null,H=null,oe.set(0,0,n.canvas.width,n.canvas.height),ve.set(0,0,n.canvas.width,n.canvas.height),a.reset(),c.reset(),h.reset()}return{buffers:{color:a,depth:c,stencil:h},enable:Be,disable:be,bindFramebuffer:Je,drawBuffers:D,useProgram:Dt,setBlending:ue,setMaterial:ht,setFlipSided:He,setCullFace:y,setLineWidth:v,setPolygonOffset:U,setScissorTest:$,activeTexture:j,bindTexture:J,unbindTexture:pe,compressedTexImage2D:ae,compressedTexImage3D:he,texImage2D:xe,texImage3D:de,updateUBOMapping:ut,uniformBlockBinding:Xe,texStorage2D:Ke,texStorage3D:Ce,texSubImage2D:Te,texSubImage3D:ke,compressedTexSubImage2D:Z,compressedTexSubImage3D:tt,scissor:ze,viewport:et,reset:ne}}function jm(n,e,t,i,r,s,o){const a=r.isWebGL2,c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new WeakMap;let f;const l=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(y,v){return m?new OffscreenCanvas(y,v):pr("canvas")}function _(y,v,U,$){let j=1;if((y.width>$||y.height>$)&&(j=$/Math.max(y.width,y.height)),j<1||v===!0)if(typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&y instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&y instanceof ImageBitmap){const J=v?ga:Math.floor,pe=J(j*y.width),ae=J(j*y.height);f===void 0&&(f=g(pe,ae));const he=U?g(pe,ae):f;return he.width=pe,he.height=ae,he.getContext("2d").drawImage(y,0,0,pe,ae),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+y.width+"x"+y.height+") to ("+pe+"x"+ae+")."),he}else return"data"in y&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+y.width+"x"+y.height+")."),y;return y}function p(y){return Io(y.width)&&Io(y.height)}function u(y){return a?!1:y.wrapS!==ln||y.wrapT!==ln||y.minFilter!==je&&y.minFilter!==$e}function T(y,v){return y.generateMipmaps&&v&&y.minFilter!==je&&y.minFilter!==$e}function M(y){n.generateMipmap(y)}function b(y,v,U,$,j=!1){if(a===!1)return v;if(y!==null){if(n[y]!==void 0)return n[y];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+y+"'")}let J=v;if(v===n.RED&&(U===n.FLOAT&&(J=n.R32F),U===n.HALF_FLOAT&&(J=n.R16F),U===n.UNSIGNED_BYTE&&(J=n.R8)),v===n.RED_INTEGER&&(U===n.UNSIGNED_BYTE&&(J=n.R8UI),U===n.UNSIGNED_SHORT&&(J=n.R16UI),U===n.UNSIGNED_INT&&(J=n.R32UI),U===n.BYTE&&(J=n.R8I),U===n.SHORT&&(J=n.R16I),U===n.INT&&(J=n.R32I)),v===n.RG&&(U===n.FLOAT&&(J=n.RG32F),U===n.HALF_FLOAT&&(J=n.RG16F),U===n.UNSIGNED_BYTE&&(J=n.RG8)),v===n.RGBA){const pe=j?os:nt.getTransfer($);U===n.FLOAT&&(J=n.RGBA32F),U===n.HALF_FLOAT&&(J=n.RGBA16F),U===n.UNSIGNED_BYTE&&(J=pe===ot?n.SRGB8_ALPHA8:n.RGBA8),U===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),U===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function L(y,v,U){return T(y,U)===!0||y.isFramebufferTexture&&y.minFilter!==je&&y.minFilter!==$e?Math.log2(Math.max(v.width,v.height))+1:y.mipmaps!==void 0&&y.mipmaps.length>0?y.mipmaps.length:y.isCompressedTexture&&Array.isArray(y.image)?v.mipmaps.length:1}function w(y){return y===je||y===io||y===bs?n.NEAREST:n.LINEAR}function A(y){const v=y.target;v.removeEventListener("dispose",A),S(v),v.isVideoTexture&&d.delete(v)}function Y(y){const v=y.target;v.removeEventListener("dispose",Y),G(v)}function S(y){const v=i.get(y);if(v.__webglInit===void 0)return;const U=y.source,$=l.get(U);if($){const j=$[v.__cacheKey];j.usedTimes--,j.usedTimes===0&&E(y),Object.keys($).length===0&&l.delete(U)}i.remove(y)}function E(y){const v=i.get(y);n.deleteTexture(v.__webglTexture);const U=y.source,$=l.get(U);delete $[v.__cacheKey],o.memory.textures--}function G(y){const v=y.texture,U=i.get(y),$=i.get(v);if($.__webglTexture!==void 0&&(n.deleteTexture($.__webglTexture),o.memory.textures--),y.depthTexture&&y.depthTexture.dispose(),y.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(U.__webglFramebuffer[j]))for(let J=0;J<U.__webglFramebuffer[j].length;J++)n.deleteFramebuffer(U.__webglFramebuffer[j][J]);else n.deleteFramebuffer(U.__webglFramebuffer[j]);U.__webglDepthbuffer&&n.deleteRenderbuffer(U.__webglDepthbuffer[j])}else{if(Array.isArray(U.__webglFramebuffer))for(let j=0;j<U.__webglFramebuffer.length;j++)n.deleteFramebuffer(U.__webglFramebuffer[j]);else n.deleteFramebuffer(U.__webglFramebuffer);if(U.__webglDepthbuffer&&n.deleteRenderbuffer(U.__webglDepthbuffer),U.__webglMultisampledFramebuffer&&n.deleteFramebuffer(U.__webglMultisampledFramebuffer),U.__webglColorRenderbuffer)for(let j=0;j<U.__webglColorRenderbuffer.length;j++)U.__webglColorRenderbuffer[j]&&n.deleteRenderbuffer(U.__webglColorRenderbuffer[j]);U.__webglDepthRenderbuffer&&n.deleteRenderbuffer(U.__webglDepthRenderbuffer)}if(y.isWebGLMultipleRenderTargets)for(let j=0,J=v.length;j<J;j++){const pe=i.get(v[j]);pe.__webglTexture&&(n.deleteTexture(pe.__webglTexture),o.memory.textures--),i.remove(v[j])}i.remove(v),i.remove(y)}let k=0;function ee(){k=0}function C(){const y=k;return y>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+y+" texture units while this GPU supports only "+r.maxTextures),k+=1,y}function B(y){const v=[];return v.push(y.wrapS),v.push(y.wrapT),v.push(y.wrapR||0),v.push(y.magFilter),v.push(y.minFilter),v.push(y.anisotropy),v.push(y.internalFormat),v.push(y.format),v.push(y.type),v.push(y.generateMipmaps),v.push(y.premultiplyAlpha),v.push(y.flipY),v.push(y.unpackAlignment),v.push(y.colorSpace),v.join()}function H(y,v){const U=i.get(y);if(y.isVideoTexture&&ht(y),y.isRenderTargetTexture===!1&&y.version>0&&U.__version!==y.version){const $=y.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{oe(U,y,v);return}}t.bindTexture(n.TEXTURE_2D,U.__webglTexture,n.TEXTURE0+v)}function X(y,v){const U=i.get(y);if(y.version>0&&U.__version!==y.version){oe(U,y,v);return}t.bindTexture(n.TEXTURE_2D_ARRAY,U.__webglTexture,n.TEXTURE0+v)}function V(y,v){const U=i.get(y);if(y.version>0&&U.__version!==y.version){oe(U,y,v);return}t.bindTexture(n.TEXTURE_3D,U.__webglTexture,n.TEXTURE0+v)}function W(y,v){const U=i.get(y);if(y.version>0&&U.__version!==y.version){ve(U,y,v);return}t.bindTexture(n.TEXTURE_CUBE_MAP,U.__webglTexture,n.TEXTURE0+v)}const q={[hn]:n.REPEAT,[ln]:n.CLAMP_TO_EDGE,[ua]:n.MIRRORED_REPEAT},Q={[je]:n.NEAREST,[io]:n.NEAREST_MIPMAP_NEAREST,[bs]:n.NEAREST_MIPMAP_LINEAR,[$e]:n.LINEAR,[Ch]:n.LINEAR_MIPMAP_NEAREST,[fr]:n.LINEAR_MIPMAP_LINEAR},te={[kh]:n.NEVER,[Kh]:n.ALWAYS,[Vh]:n.LESS,[Jl]:n.LEQUAL,[Wh]:n.EQUAL,[qh]:n.GEQUAL,[Xh]:n.GREATER,[Yh]:n.NOTEQUAL};function z(y,v,U){if(U?(n.texParameteri(y,n.TEXTURE_WRAP_S,q[v.wrapS]),n.texParameteri(y,n.TEXTURE_WRAP_T,q[v.wrapT]),(y===n.TEXTURE_3D||y===n.TEXTURE_2D_ARRAY)&&n.texParameteri(y,n.TEXTURE_WRAP_R,q[v.wrapR]),n.texParameteri(y,n.TEXTURE_MAG_FILTER,Q[v.magFilter]),n.texParameteri(y,n.TEXTURE_MIN_FILTER,Q[v.minFilter])):(n.texParameteri(y,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(y,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(y===n.TEXTURE_3D||y===n.TEXTURE_2D_ARRAY)&&n.texParameteri(y,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(v.wrapS!==ln||v.wrapT!==ln)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(y,n.TEXTURE_MAG_FILTER,w(v.magFilter)),n.texParameteri(y,n.TEXTURE_MIN_FILTER,w(v.minFilter)),v.minFilter!==je&&v.minFilter!==$e&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),v.compareFunction&&(n.texParameteri(y,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(y,n.TEXTURE_COMPARE_FUNC,te[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){const $=e.get("EXT_texture_filter_anisotropic");if(v.magFilter===je||v.minFilter!==bs&&v.minFilter!==fr||v.type===Bn&&e.has("OES_texture_float_linear")===!1||a===!1&&v.type===ur&&e.has("OES_texture_half_float_linear")===!1)return;(v.anisotropy>1||i.get(v).__currentAnisotropy)&&(n.texParameterf(y,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,r.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy)}}function K(y,v){let U=!1;y.__webglInit===void 0&&(y.__webglInit=!0,v.addEventListener("dispose",A));const $=v.source;let j=l.get($);j===void 0&&(j={},l.set($,j));const J=B(v);if(J!==y.__cacheKey){j[J]===void 0&&(j[J]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,U=!0),j[J].usedTimes++;const pe=j[y.__cacheKey];pe!==void 0&&(j[y.__cacheKey].usedTimes--,pe.usedTimes===0&&E(v)),y.__cacheKey=J,y.__webglTexture=j[J].texture}return U}function oe(y,v,U){let $=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&($=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&($=n.TEXTURE_3D);const j=K(y,v),J=v.source;t.bindTexture($,y.__webglTexture,n.TEXTURE0+U);const pe=i.get(J);if(J.version!==pe.__version||j===!0){t.activeTexture(n.TEXTURE0+U);const ae=nt.getPrimaries(nt.workingColorSpace),he=v.colorSpace===en?null:nt.getPrimaries(v.colorSpace),Te=v.colorSpace===en||ae===he?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te);const ke=u(v)&&p(v.image)===!1;let Z=_(v.image,ke,!1,r.maxTextureSize);Z=He(v,Z);const tt=p(Z)||a,Ke=s.convert(v.format,v.colorSpace);let Ce=s.convert(v.type),xe=b(v.internalFormat,Ke,Ce,v.colorSpace,v.isVideoTexture);z($,v,tt);let de;const ze=v.mipmaps,et=a&&v.isVideoTexture!==!0&&xe!==jl,ut=pe.__version===void 0||j===!0,Xe=L(v,Z,tt);if(v.isDepthTexture)xe=n.DEPTH_COMPONENT,a?v.type===Bn?xe=n.DEPTH_COMPONENT32F:v.type===On?xe=n.DEPTH_COMPONENT24:v.type===ai?xe=n.DEPTH24_STENCIL8:xe=n.DEPTH_COMPONENT16:v.type===Bn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),v.format===oi&&xe===n.DEPTH_COMPONENT&&v.type!==Ia&&v.type!==On&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),v.type=On,Ce=s.convert(v.type)),v.format===Wi&&xe===n.DEPTH_COMPONENT&&(xe=n.DEPTH_STENCIL,v.type!==ai&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),v.type=ai,Ce=s.convert(v.type))),ut&&(et?t.texStorage2D(n.TEXTURE_2D,1,xe,Z.width,Z.height):t.texImage2D(n.TEXTURE_2D,0,xe,Z.width,Z.height,0,Ke,Ce,null));else if(v.isDataTexture)if(ze.length>0&&tt){et&&ut&&t.texStorage2D(n.TEXTURE_2D,Xe,xe,ze[0].width,ze[0].height);for(let ne=0,R=ze.length;ne<R;ne++)de=ze[ne],et?t.texSubImage2D(n.TEXTURE_2D,ne,0,0,de.width,de.height,Ke,Ce,de.data):t.texImage2D(n.TEXTURE_2D,ne,xe,de.width,de.height,0,Ke,Ce,de.data);v.generateMipmaps=!1}else et?(ut&&t.texStorage2D(n.TEXTURE_2D,Xe,xe,Z.width,Z.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,Z.width,Z.height,Ke,Ce,Z.data)):t.texImage2D(n.TEXTURE_2D,0,xe,Z.width,Z.height,0,Ke,Ce,Z.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){et&&ut&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Xe,xe,ze[0].width,ze[0].height,Z.depth);for(let ne=0,R=ze.length;ne<R;ne++)de=ze[ne],v.format!==cn?Ke!==null?et?t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,0,de.width,de.height,Z.depth,Ke,de.data,0,0):t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ne,xe,de.width,de.height,Z.depth,0,de.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):et?t.texSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,0,de.width,de.height,Z.depth,Ke,Ce,de.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ne,xe,de.width,de.height,Z.depth,0,Ke,Ce,de.data)}else{et&&ut&&t.texStorage2D(n.TEXTURE_2D,Xe,xe,ze[0].width,ze[0].height);for(let ne=0,R=ze.length;ne<R;ne++)de=ze[ne],v.format!==cn?Ke!==null?et?t.compressedTexSubImage2D(n.TEXTURE_2D,ne,0,0,de.width,de.height,Ke,de.data):t.compressedTexImage2D(n.TEXTURE_2D,ne,xe,de.width,de.height,0,de.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):et?t.texSubImage2D(n.TEXTURE_2D,ne,0,0,de.width,de.height,Ke,Ce,de.data):t.texImage2D(n.TEXTURE_2D,ne,xe,de.width,de.height,0,Ke,Ce,de.data)}else if(v.isDataArrayTexture)et?(ut&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Xe,xe,Z.width,Z.height,Z.depth),t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,Ke,Ce,Z.data)):t.texImage3D(n.TEXTURE_2D_ARRAY,0,xe,Z.width,Z.height,Z.depth,0,Ke,Ce,Z.data);else if(v.isData3DTexture)et?(ut&&t.texStorage3D(n.TEXTURE_3D,Xe,xe,Z.width,Z.height,Z.depth),t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,Ke,Ce,Z.data)):t.texImage3D(n.TEXTURE_3D,0,xe,Z.width,Z.height,Z.depth,0,Ke,Ce,Z.data);else if(v.isFramebufferTexture){if(ut)if(et)t.texStorage2D(n.TEXTURE_2D,Xe,xe,Z.width,Z.height);else{let ne=Z.width,R=Z.height;for(let re=0;re<Xe;re++)t.texImage2D(n.TEXTURE_2D,re,xe,ne,R,0,Ke,Ce,null),ne>>=1,R>>=1}}else if(ze.length>0&&tt){et&&ut&&t.texStorage2D(n.TEXTURE_2D,Xe,xe,ze[0].width,ze[0].height);for(let ne=0,R=ze.length;ne<R;ne++)de=ze[ne],et?t.texSubImage2D(n.TEXTURE_2D,ne,0,0,Ke,Ce,de):t.texImage2D(n.TEXTURE_2D,ne,xe,Ke,Ce,de);v.generateMipmaps=!1}else et?(ut&&t.texStorage2D(n.TEXTURE_2D,Xe,xe,Z.width,Z.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ke,Ce,Z)):t.texImage2D(n.TEXTURE_2D,0,xe,Ke,Ce,Z);T(v,tt)&&M($),pe.__version=J.version,v.onUpdate&&v.onUpdate(v)}y.__version=v.version}function ve(y,v,U){if(v.image.length!==6)return;const $=K(y,v),j=v.source;t.bindTexture(n.TEXTURE_CUBE_MAP,y.__webglTexture,n.TEXTURE0+U);const J=i.get(j);if(j.version!==J.__version||$===!0){t.activeTexture(n.TEXTURE0+U);const pe=nt.getPrimaries(nt.workingColorSpace),ae=v.colorSpace===en?null:nt.getPrimaries(v.colorSpace),he=v.colorSpace===en||pe===ae?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,he);const Te=v.isCompressedTexture||v.image[0].isCompressedTexture,ke=v.image[0]&&v.image[0].isDataTexture,Z=[];for(let ne=0;ne<6;ne++)!Te&&!ke?Z[ne]=_(v.image[ne],!1,!0,r.maxCubemapSize):Z[ne]=ke?v.image[ne].image:v.image[ne],Z[ne]=He(v,Z[ne]);const tt=Z[0],Ke=p(tt)||a,Ce=s.convert(v.format,v.colorSpace),xe=s.convert(v.type),de=b(v.internalFormat,Ce,xe,v.colorSpace),ze=a&&v.isVideoTexture!==!0,et=J.__version===void 0||$===!0;let ut=L(v,tt,Ke);z(n.TEXTURE_CUBE_MAP,v,Ke);let Xe;if(Te){ze&&et&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ut,de,tt.width,tt.height);for(let ne=0;ne<6;ne++){Xe=Z[ne].mipmaps;for(let R=0;R<Xe.length;R++){const re=Xe[R];v.format!==cn?Ce!==null?ze?t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,R,0,0,re.width,re.height,Ce,re.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,R,de,re.width,re.height,0,re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ze?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,R,0,0,re.width,re.height,Ce,xe,re.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,R,de,re.width,re.height,0,Ce,xe,re.data)}}}else{Xe=v.mipmaps,ze&&et&&(Xe.length>0&&ut++,t.texStorage2D(n.TEXTURE_CUBE_MAP,ut,de,Z[0].width,Z[0].height));for(let ne=0;ne<6;ne++)if(ke){ze?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,Z[ne].width,Z[ne].height,Ce,xe,Z[ne].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,de,Z[ne].width,Z[ne].height,0,Ce,xe,Z[ne].data);for(let R=0;R<Xe.length;R++){const se=Xe[R].image[ne].image;ze?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,R+1,0,0,se.width,se.height,Ce,xe,se.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,R+1,de,se.width,se.height,0,Ce,xe,se.data)}}else{ze?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,Ce,xe,Z[ne]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,de,Ce,xe,Z[ne]);for(let R=0;R<Xe.length;R++){const re=Xe[R];ze?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,R+1,0,0,Ce,xe,re.image[ne]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,R+1,de,Ce,xe,re.image[ne])}}}T(v,Ke)&&M(n.TEXTURE_CUBE_MAP),J.__version=j.version,v.onUpdate&&v.onUpdate(v)}y.__version=v.version}function _e(y,v,U,$,j,J){const pe=s.convert(U.format,U.colorSpace),ae=s.convert(U.type),he=b(U.internalFormat,pe,ae,U.colorSpace);if(!i.get(v).__hasExternalTextures){const ke=Math.max(1,v.width>>J),Z=Math.max(1,v.height>>J);j===n.TEXTURE_3D||j===n.TEXTURE_2D_ARRAY?t.texImage3D(j,J,he,ke,Z,v.depth,0,pe,ae,null):t.texImage2D(j,J,he,ke,Z,0,pe,ae,null)}t.bindFramebuffer(n.FRAMEBUFFER,y),ue(v)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,$,j,i.get(U).__webglTexture,0,Pe(v)):(j===n.TEXTURE_2D||j>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,$,j,i.get(U).__webglTexture,J),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ne(y,v,U){if(n.bindRenderbuffer(n.RENDERBUFFER,y),v.depthBuffer&&!v.stencilBuffer){let $=a===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(U||ue(v)){const j=v.depthTexture;j&&j.isDepthTexture&&(j.type===Bn?$=n.DEPTH_COMPONENT32F:j.type===On&&($=n.DEPTH_COMPONENT24));const J=Pe(v);ue(v)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,J,$,v.width,v.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,J,$,v.width,v.height)}else n.renderbufferStorage(n.RENDERBUFFER,$,v.width,v.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,y)}else if(v.depthBuffer&&v.stencilBuffer){const $=Pe(v);U&&ue(v)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,$,n.DEPTH24_STENCIL8,v.width,v.height):ue(v)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,$,n.DEPTH24_STENCIL8,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,y)}else{const $=v.isWebGLMultipleRenderTargets===!0?v.texture:[v.texture];for(let j=0;j<$.length;j++){const J=$[j],pe=s.convert(J.format,J.colorSpace),ae=s.convert(J.type),he=b(J.internalFormat,pe,ae,J.colorSpace),Te=Pe(v);U&&ue(v)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Te,he,v.width,v.height):ue(v)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Te,he,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,he,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Be(y,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,y),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(v.depthTexture).__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),H(v.depthTexture,0);const $=i.get(v.depthTexture).__webglTexture,j=Pe(v);if(v.depthTexture.format===oi)ue(v)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,$,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,$,0);else if(v.depthTexture.format===Wi)ue(v)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,$,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,$,0);else throw new Error("Unknown depthTexture format")}function be(y){const v=i.get(y),U=y.isWebGLCubeRenderTarget===!0;if(y.depthTexture&&!v.__autoAllocateDepthBuffer){if(U)throw new Error("target.depthTexture not supported in Cube render targets");Be(v.__webglFramebuffer,y)}else if(U){v.__webglDepthbuffer=[];for(let $=0;$<6;$++)t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[$]),v.__webglDepthbuffer[$]=n.createRenderbuffer(),Ne(v.__webglDepthbuffer[$],y,!1)}else t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer=n.createRenderbuffer(),Ne(v.__webglDepthbuffer,y,!1);t.bindFramebuffer(n.FRAMEBUFFER,null)}function Je(y,v,U){const $=i.get(y);v!==void 0&&_e($.__webglFramebuffer,y,y.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),U!==void 0&&be(y)}function D(y){const v=y.texture,U=i.get(y),$=i.get(v);y.addEventListener("dispose",Y),y.isWebGLMultipleRenderTargets!==!0&&($.__webglTexture===void 0&&($.__webglTexture=n.createTexture()),$.__version=v.version,o.memory.textures++);const j=y.isWebGLCubeRenderTarget===!0,J=y.isWebGLMultipleRenderTargets===!0,pe=p(y)||a;if(j){U.__webglFramebuffer=[];for(let ae=0;ae<6;ae++)if(a&&v.mipmaps&&v.mipmaps.length>0){U.__webglFramebuffer[ae]=[];for(let he=0;he<v.mipmaps.length;he++)U.__webglFramebuffer[ae][he]=n.createFramebuffer()}else U.__webglFramebuffer[ae]=n.createFramebuffer()}else{if(a&&v.mipmaps&&v.mipmaps.length>0){U.__webglFramebuffer=[];for(let ae=0;ae<v.mipmaps.length;ae++)U.__webglFramebuffer[ae]=n.createFramebuffer()}else U.__webglFramebuffer=n.createFramebuffer();if(J)if(r.drawBuffers){const ae=y.texture;for(let he=0,Te=ae.length;he<Te;he++){const ke=i.get(ae[he]);ke.__webglTexture===void 0&&(ke.__webglTexture=n.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&y.samples>0&&ue(y)===!1){const ae=J?v:[v];U.__webglMultisampledFramebuffer=n.createFramebuffer(),U.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let he=0;he<ae.length;he++){const Te=ae[he];U.__webglColorRenderbuffer[he]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,U.__webglColorRenderbuffer[he]);const ke=s.convert(Te.format,Te.colorSpace),Z=s.convert(Te.type),tt=b(Te.internalFormat,ke,Z,Te.colorSpace,y.isXRRenderTarget===!0),Ke=Pe(y);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ke,tt,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+he,n.RENDERBUFFER,U.__webglColorRenderbuffer[he])}n.bindRenderbuffer(n.RENDERBUFFER,null),y.depthBuffer&&(U.__webglDepthRenderbuffer=n.createRenderbuffer(),Ne(U.__webglDepthRenderbuffer,y,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(j){t.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture),z(n.TEXTURE_CUBE_MAP,v,pe);for(let ae=0;ae<6;ae++)if(a&&v.mipmaps&&v.mipmaps.length>0)for(let he=0;he<v.mipmaps.length;he++)_e(U.__webglFramebuffer[ae][he],y,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,he);else _e(U.__webglFramebuffer[ae],y,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0);T(v,pe)&&M(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(J){const ae=y.texture;for(let he=0,Te=ae.length;he<Te;he++){const ke=ae[he],Z=i.get(ke);t.bindTexture(n.TEXTURE_2D,Z.__webglTexture),z(n.TEXTURE_2D,ke,pe),_e(U.__webglFramebuffer,y,ke,n.COLOR_ATTACHMENT0+he,n.TEXTURE_2D,0),T(ke,pe)&&M(n.TEXTURE_2D)}t.unbindTexture()}else{let ae=n.TEXTURE_2D;if((y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(a?ae=y.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(ae,$.__webglTexture),z(ae,v,pe),a&&v.mipmaps&&v.mipmaps.length>0)for(let he=0;he<v.mipmaps.length;he++)_e(U.__webglFramebuffer[he],y,v,n.COLOR_ATTACHMENT0,ae,he);else _e(U.__webglFramebuffer,y,v,n.COLOR_ATTACHMENT0,ae,0);T(v,pe)&&M(ae),t.unbindTexture()}y.depthBuffer&&be(y)}function Dt(y){const v=p(y)||a,U=y.isWebGLMultipleRenderTargets===!0?y.texture:[y.texture];for(let $=0,j=U.length;$<j;$++){const J=U[$];if(T(J,v)){const pe=y.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,ae=i.get(J).__webglTexture;t.bindTexture(pe,ae),M(pe),t.unbindTexture()}}}function Se(y){if(a&&y.samples>0&&ue(y)===!1){const v=y.isWebGLMultipleRenderTargets?y.texture:[y.texture],U=y.width,$=y.height;let j=n.COLOR_BUFFER_BIT;const J=[],pe=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ae=i.get(y),he=y.isWebGLMultipleRenderTargets===!0;if(he)for(let Te=0;Te<v.length;Te++)t.bindFramebuffer(n.FRAMEBUFFER,ae.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Te,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ae.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Te,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ae.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ae.__webglFramebuffer);for(let Te=0;Te<v.length;Te++){J.push(n.COLOR_ATTACHMENT0+Te),y.depthBuffer&&J.push(pe);const ke=ae.__ignoreDepthValues!==void 0?ae.__ignoreDepthValues:!1;if(ke===!1&&(y.depthBuffer&&(j|=n.DEPTH_BUFFER_BIT),y.stencilBuffer&&(j|=n.STENCIL_BUFFER_BIT)),he&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ae.__webglColorRenderbuffer[Te]),ke===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[pe]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[pe])),he){const Z=i.get(v[Te]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Z,0)}n.blitFramebuffer(0,0,U,$,0,0,U,$,j,n.NEAREST),h&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,J)}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),he)for(let Te=0;Te<v.length;Te++){t.bindFramebuffer(n.FRAMEBUFFER,ae.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Te,n.RENDERBUFFER,ae.__webglColorRenderbuffer[Te]);const ke=i.get(v[Te]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ae.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Te,n.TEXTURE_2D,ke,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ae.__webglMultisampledFramebuffer)}}function Pe(y){return Math.min(r.maxSamples,y.samples)}function ue(y){const v=i.get(y);return a&&y.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function ht(y){const v=o.render.frame;d.get(y)!==v&&(d.set(y,v),y.update())}function He(y,v){const U=y.colorSpace,$=y.format,j=y.type;return y.isCompressedTexture===!0||y.isVideoTexture===!0||y.format===pa||U!==Rn&&U!==en&&(nt.getTransfer(U)===ot?a===!1?e.has("EXT_sRGB")===!0&&$===cn?(y.format=pa,y.minFilter=$e,y.generateMipmaps=!1):v=ec.sRGBToLinear(v):($!==cn||j!==Vn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",U)),v}this.allocateTextureUnit=C,this.resetTextureUnits=ee,this.setTexture2D=H,this.setTexture2DArray=X,this.setTexture3D=V,this.setTextureCube=W,this.rebindTextures=Je,this.setupRenderTarget=D,this.updateRenderTargetMipmap=Dt,this.updateMultisampleRenderTarget=Se,this.setupDepthRenderbuffer=be,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=ue}function $m(n,e,t){const i=t.isWebGL2;function r(s,o=en){let a;const c=nt.getTransfer(o);if(s===Vn)return n.UNSIGNED_BYTE;if(s===Xl)return n.UNSIGNED_SHORT_4_4_4_4;if(s===Yl)return n.UNSIGNED_SHORT_5_5_5_1;if(s===Ph)return n.BYTE;if(s===Lh)return n.SHORT;if(s===Ia)return n.UNSIGNED_SHORT;if(s===Wl)return n.INT;if(s===On)return n.UNSIGNED_INT;if(s===Bn)return n.FLOAT;if(s===ur)return i?n.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(s===Dh)return n.ALPHA;if(s===cn)return n.RGBA;if(s===Ih)return n.LUMINANCE;if(s===Uh)return n.LUMINANCE_ALPHA;if(s===oi)return n.DEPTH_COMPONENT;if(s===Wi)return n.DEPTH_STENCIL;if(s===pa)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(s===Nh)return n.RED;if(s===ql)return n.RED_INTEGER;if(s===Fh)return n.RG;if(s===Kl)return n.RG_INTEGER;if(s===Zl)return n.RGBA_INTEGER;if(s===As||s===ws||s===Rs||s===Cs)if(c===ot)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(s===As)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===ws)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Rs)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Cs)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(s===As)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===ws)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Rs)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Cs)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===ro||s===so||s===ao||s===oo)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(s===ro)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===so)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===ao)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===oo)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===jl)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(s===lo||s===co)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(s===lo)return c===ot?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(s===co)return c===ot?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===ho||s===fo||s===uo||s===po||s===mo||s===go||s===_o||s===vo||s===xo||s===Mo||s===So||s===yo||s===Eo||s===To)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(s===ho)return c===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===fo)return c===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===uo)return c===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===po)return c===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===mo)return c===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===go)return c===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===_o)return c===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===vo)return c===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===xo)return c===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===Mo)return c===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===So)return c===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===yo)return c===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Eo)return c===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===To)return c===ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Ps||s===bo||s===Ao)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(s===Ps)return c===ot?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===bo)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===Ao)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===Oh||s===wo||s===Ro||s===Co)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(s===Ps)return a.COMPRESSED_RED_RGTC1_EXT;if(s===wo)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Ro)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Co)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===ai?i?n.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):n[s]!==void 0?n[s]:null}return{convert:r}}class Jm extends on{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Xr extends kt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Qm={type:"move"};class ta{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null;const a=this._targetRay,c=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){o=!0;for(const _ of e.hand.values()){const p=t.getJointPose(_,i),u=this._getHandJoint(h,_);p!==null&&(u.matrix.fromArray(p.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=p.radius),u.visible=p!==null}const d=h.joints["index-finger-tip"],f=h.joints["thumb-tip"],l=d.position.distanceTo(f.position),m=.02,g=.005;h.inputState.pinching&&l>m+g?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&l<=m-g&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Qm)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Xr;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class e0 extends Yi{constructor(e,t){super();const i=this;let r=null,s=1,o=null,a="local-floor",c=1,h=null,d=null,f=null,l=null,m=null,g=null;const _=t.getContextAttributes();let p=null,u=null;const T=[],M=[],b=new it;let L=null;const w=new on;w.layers.enable(1),w.viewport=new bt;const A=new on;A.layers.enable(2),A.viewport=new bt;const Y=[w,A],S=new Jm;S.layers.enable(1),S.layers.enable(2);let E=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let K=T[z];return K===void 0&&(K=new ta,T[z]=K),K.getTargetRaySpace()},this.getControllerGrip=function(z){let K=T[z];return K===void 0&&(K=new ta,T[z]=K),K.getGripSpace()},this.getHand=function(z){let K=T[z];return K===void 0&&(K=new ta,T[z]=K),K.getHandSpace()};function k(z){const K=M.indexOf(z.inputSource);if(K===-1)return;const oe=T[K];oe!==void 0&&(oe.update(z.inputSource,z.frame,h||o),oe.dispatchEvent({type:z.type,data:z.inputSource}))}function ee(){r.removeEventListener("select",k),r.removeEventListener("selectstart",k),r.removeEventListener("selectend",k),r.removeEventListener("squeeze",k),r.removeEventListener("squeezestart",k),r.removeEventListener("squeezeend",k),r.removeEventListener("end",ee),r.removeEventListener("inputsourceschange",C);for(let z=0;z<T.length;z++){const K=M[z];K!==null&&(M[z]=null,T[z].disconnect(K))}E=null,G=null,e.setRenderTarget(p),m=null,l=null,f=null,r=null,u=null,te.stop(),i.isPresenting=!1,e.setPixelRatio(L),e.setSize(b.width,b.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){s=z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){a=z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(z){h=z},this.getBaseLayer=function(){return l!==null?l:m},this.getBinding=function(){return f},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(z){if(r=z,r!==null){if(p=e.getRenderTarget(),r.addEventListener("select",k),r.addEventListener("selectstart",k),r.addEventListener("selectend",k),r.addEventListener("squeeze",k),r.addEventListener("squeezestart",k),r.addEventListener("squeezeend",k),r.addEventListener("end",ee),r.addEventListener("inputsourceschange",C),_.xrCompatible!==!0&&await t.makeXRCompatible(),L=e.getPixelRatio(),e.getSize(b),r.renderState.layers===void 0||e.capabilities.isWebGL2===!1){const K={antialias:r.renderState.layers===void 0?_.antialias:!0,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,t,K),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),u=new di(m.framebufferWidth,m.framebufferHeight,{format:cn,type:Vn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil})}else{let K=null,oe=null,ve=null;_.depth&&(ve=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,K=_.stencil?Wi:oi,oe=_.stencil?ai:On);const _e={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:s};f=new XRWebGLBinding(r,t),l=f.createProjectionLayer(_e),r.updateRenderState({layers:[l]}),e.setPixelRatio(1),e.setSize(l.textureWidth,l.textureHeight,!1),u=new di(l.textureWidth,l.textureHeight,{format:cn,type:Vn,depthTexture:new uc(l.textureWidth,l.textureHeight,oe,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0});const Ne=e.properties.get(u);Ne.__ignoreDepthValues=l.ignoreDepthValues}u.isXRRenderTarget=!0,this.setFoveation(c),h=null,o=await r.requestReferenceSpace(a),te.setContext(r),te.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode};function C(z){for(let K=0;K<z.removed.length;K++){const oe=z.removed[K],ve=M.indexOf(oe);ve>=0&&(M[ve]=null,T[ve].disconnect(oe))}for(let K=0;K<z.added.length;K++){const oe=z.added[K];let ve=M.indexOf(oe);if(ve===-1){for(let Ne=0;Ne<T.length;Ne++)if(Ne>=M.length){M.push(oe),ve=Ne;break}else if(M[Ne]===null){M[Ne]=oe,ve=Ne;break}if(ve===-1)break}const _e=T[ve];_e&&_e.connect(oe)}}const B=new F,H=new F;function X(z,K,oe){B.setFromMatrixPosition(K.matrixWorld),H.setFromMatrixPosition(oe.matrixWorld);const ve=B.distanceTo(H),_e=K.projectionMatrix.elements,Ne=oe.projectionMatrix.elements,Be=_e[14]/(_e[10]-1),be=_e[14]/(_e[10]+1),Je=(_e[9]+1)/_e[5],D=(_e[9]-1)/_e[5],Dt=(_e[8]-1)/_e[0],Se=(Ne[8]+1)/Ne[0],Pe=Be*Dt,ue=Be*Se,ht=ve/(-Dt+Se),He=ht*-Dt;K.matrixWorld.decompose(z.position,z.quaternion,z.scale),z.translateX(He),z.translateZ(ht),z.matrixWorld.compose(z.position,z.quaternion,z.scale),z.matrixWorldInverse.copy(z.matrixWorld).invert();const y=Be+ht,v=be+ht,U=Pe-He,$=ue+(ve-He),j=Je*be/v*y,J=D*be/v*y;z.projectionMatrix.makePerspective(U,$,j,J,y,v),z.projectionMatrixInverse.copy(z.projectionMatrix).invert()}function V(z,K){K===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(K.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(r===null)return;S.near=A.near=w.near=z.near,S.far=A.far=w.far=z.far,(E!==S.near||G!==S.far)&&(r.updateRenderState({depthNear:S.near,depthFar:S.far}),E=S.near,G=S.far);const K=z.parent,oe=S.cameras;V(S,K);for(let ve=0;ve<oe.length;ve++)V(oe[ve],K);oe.length===2?X(S,w,A):S.projectionMatrix.copy(w.projectionMatrix),W(z,S,K)};function W(z,K,oe){oe===null?z.matrix.copy(K.matrixWorld):(z.matrix.copy(oe.matrixWorld),z.matrix.invert(),z.matrix.multiply(K.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(K.projectionMatrix),z.projectionMatrixInverse.copy(K.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=ma*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(l===null&&m===null))return c},this.setFoveation=function(z){c=z,l!==null&&(l.fixedFoveation=z),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=z)};let q=null;function Q(z,K){if(d=K.getViewerPose(h||o),g=K,d!==null){const oe=d.views;m!==null&&(e.setRenderTargetFramebuffer(u,m.framebuffer),e.setRenderTarget(u));let ve=!1;oe.length!==S.cameras.length&&(S.cameras.length=0,ve=!0);for(let _e=0;_e<oe.length;_e++){const Ne=oe[_e];let Be=null;if(m!==null)Be=m.getViewport(Ne);else{const Je=f.getViewSubImage(l,Ne);Be=Je.viewport,_e===0&&(e.setRenderTargetTextures(u,Je.colorTexture,l.ignoreDepthValues?void 0:Je.depthStencilTexture),e.setRenderTarget(u))}let be=Y[_e];be===void 0&&(be=new on,be.layers.enable(_e),be.viewport=new bt,Y[_e]=be),be.matrix.fromArray(Ne.transform.matrix),be.matrix.decompose(be.position,be.quaternion,be.scale),be.projectionMatrix.fromArray(Ne.projectionMatrix),be.projectionMatrixInverse.copy(be.projectionMatrix).invert(),be.viewport.set(Be.x,Be.y,Be.width,Be.height),_e===0&&(S.matrix.copy(be.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),ve===!0&&S.cameras.push(be)}}for(let oe=0;oe<T.length;oe++){const ve=M[oe],_e=T[oe];ve!==null&&_e!==void 0&&_e.update(ve,K,h||o)}q&&q(z,K),K.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:K}),g=null}const te=new dc;te.setAnimationLoop(Q),this.setAnimationLoop=function(z){q=z},this.dispose=function(){}}}function t0(n,e){function t(p,u){p.matrixAutoUpdate===!0&&p.updateMatrix(),u.value.copy(p.matrix)}function i(p,u){u.color.getRGB(p.fogColor.value,oc(n)),u.isFog?(p.fogNear.value=u.near,p.fogFar.value=u.far):u.isFogExp2&&(p.fogDensity.value=u.density)}function r(p,u,T,M,b){u.isMeshBasicMaterial||u.isMeshLambertMaterial?s(p,u):u.isMeshToonMaterial?(s(p,u),f(p,u)):u.isMeshPhongMaterial?(s(p,u),d(p,u)):u.isMeshStandardMaterial?(s(p,u),l(p,u),u.isMeshPhysicalMaterial&&m(p,u,b)):u.isMeshMatcapMaterial?(s(p,u),g(p,u)):u.isMeshDepthMaterial?s(p,u):u.isMeshDistanceMaterial?(s(p,u),_(p,u)):u.isMeshNormalMaterial?s(p,u):u.isLineBasicMaterial?(o(p,u),u.isLineDashedMaterial&&a(p,u)):u.isPointsMaterial?c(p,u,T,M):u.isSpriteMaterial?h(p,u):u.isShadowMaterial?(p.color.value.copy(u.color),p.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function s(p,u){p.opacity.value=u.opacity,u.color&&p.diffuse.value.copy(u.color),u.emissive&&p.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(p.map.value=u.map,t(u.map,p.mapTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,t(u.alphaMap,p.alphaMapTransform)),u.bumpMap&&(p.bumpMap.value=u.bumpMap,t(u.bumpMap,p.bumpMapTransform),p.bumpScale.value=u.bumpScale,u.side===Ht&&(p.bumpScale.value*=-1)),u.normalMap&&(p.normalMap.value=u.normalMap,t(u.normalMap,p.normalMapTransform),p.normalScale.value.copy(u.normalScale),u.side===Ht&&p.normalScale.value.negate()),u.displacementMap&&(p.displacementMap.value=u.displacementMap,t(u.displacementMap,p.displacementMapTransform),p.displacementScale.value=u.displacementScale,p.displacementBias.value=u.displacementBias),u.emissiveMap&&(p.emissiveMap.value=u.emissiveMap,t(u.emissiveMap,p.emissiveMapTransform)),u.specularMap&&(p.specularMap.value=u.specularMap,t(u.specularMap,p.specularMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest);const T=e.get(u).envMap;if(T&&(p.envMap.value=T,p.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=u.reflectivity,p.ior.value=u.ior,p.refractionRatio.value=u.refractionRatio),u.lightMap){p.lightMap.value=u.lightMap;const M=n._useLegacyLights===!0?Math.PI:1;p.lightMapIntensity.value=u.lightMapIntensity*M,t(u.lightMap,p.lightMapTransform)}u.aoMap&&(p.aoMap.value=u.aoMap,p.aoMapIntensity.value=u.aoMapIntensity,t(u.aoMap,p.aoMapTransform))}function o(p,u){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,u.map&&(p.map.value=u.map,t(u.map,p.mapTransform))}function a(p,u){p.dashSize.value=u.dashSize,p.totalSize.value=u.dashSize+u.gapSize,p.scale.value=u.scale}function c(p,u,T,M){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,p.size.value=u.size*T,p.scale.value=M*.5,u.map&&(p.map.value=u.map,t(u.map,p.uvTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,t(u.alphaMap,p.alphaMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest)}function h(p,u){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,p.rotation.value=u.rotation,u.map&&(p.map.value=u.map,t(u.map,p.mapTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,t(u.alphaMap,p.alphaMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest)}function d(p,u){p.specular.value.copy(u.specular),p.shininess.value=Math.max(u.shininess,1e-4)}function f(p,u){u.gradientMap&&(p.gradientMap.value=u.gradientMap)}function l(p,u){p.metalness.value=u.metalness,u.metalnessMap&&(p.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,p.metalnessMapTransform)),p.roughness.value=u.roughness,u.roughnessMap&&(p.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,p.roughnessMapTransform)),e.get(u).envMap&&(p.envMapIntensity.value=u.envMapIntensity)}function m(p,u,T){p.ior.value=u.ior,u.sheen>0&&(p.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),p.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(p.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,p.sheenColorMapTransform)),u.sheenRoughnessMap&&(p.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,p.sheenRoughnessMapTransform))),u.clearcoat>0&&(p.clearcoat.value=u.clearcoat,p.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(p.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,p.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(p.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Ht&&p.clearcoatNormalScale.value.negate())),u.iridescence>0&&(p.iridescence.value=u.iridescence,p.iridescenceIOR.value=u.iridescenceIOR,p.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(p.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,p.iridescenceMapTransform)),u.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),u.transmission>0&&(p.transmission.value=u.transmission,p.transmissionSamplerMap.value=T.texture,p.transmissionSamplerSize.value.set(T.width,T.height),u.transmissionMap&&(p.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,p.transmissionMapTransform)),p.thickness.value=u.thickness,u.thicknessMap&&(p.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=u.attenuationDistance,p.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(p.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(p.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=u.specularIntensity,p.specularColor.value.copy(u.specularColor),u.specularColorMap&&(p.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,p.specularColorMapTransform)),u.specularIntensityMap&&(p.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,u){u.matcap&&(p.matcap.value=u.matcap)}function _(p,u){const T=e.get(u).light;p.referencePosition.value.setFromMatrixPosition(T.matrixWorld),p.nearDistance.value=T.shadow.camera.near,p.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function n0(n,e,t,i){let r={},s={},o=[];const a=t.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(T,M){const b=M.program;i.uniformBlockBinding(T,b)}function h(T,M){let b=r[T.id];b===void 0&&(g(T),b=d(T),r[T.id]=b,T.addEventListener("dispose",p));const L=M.program;i.updateUBOMapping(T,L);const w=e.render.frame;s[T.id]!==w&&(l(T),s[T.id]=w)}function d(T){const M=f();T.__bindingPointIndex=M;const b=n.createBuffer(),L=T.__size,w=T.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,L,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,b),b}function f(){for(let T=0;T<a;T++)if(o.indexOf(T)===-1)return o.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function l(T){const M=r[T.id],b=T.uniforms,L=T.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let w=0,A=b.length;w<A;w++){const Y=Array.isArray(b[w])?b[w]:[b[w]];for(let S=0,E=Y.length;S<E;S++){const G=Y[S];if(m(G,w,S,L)===!0){const k=G.__offset,ee=Array.isArray(G.value)?G.value:[G.value];let C=0;for(let B=0;B<ee.length;B++){const H=ee[B],X=_(H);typeof H=="number"||typeof H=="boolean"?(G.__data[0]=H,n.bufferSubData(n.UNIFORM_BUFFER,k+C,G.__data)):H.isMatrix3?(G.__data[0]=H.elements[0],G.__data[1]=H.elements[1],G.__data[2]=H.elements[2],G.__data[3]=0,G.__data[4]=H.elements[3],G.__data[5]=H.elements[4],G.__data[6]=H.elements[5],G.__data[7]=0,G.__data[8]=H.elements[6],G.__data[9]=H.elements[7],G.__data[10]=H.elements[8],G.__data[11]=0):(H.toArray(G.__data,C),C+=X.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,k,G.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(T,M,b,L){const w=T.value,A=M+"_"+b;if(L[A]===void 0)return typeof w=="number"||typeof w=="boolean"?L[A]=w:L[A]=w.clone(),!0;{const Y=L[A];if(typeof w=="number"||typeof w=="boolean"){if(Y!==w)return L[A]=w,!0}else if(Y.equals(w)===!1)return Y.copy(w),!0}return!1}function g(T){const M=T.uniforms;let b=0;const L=16;for(let A=0,Y=M.length;A<Y;A++){const S=Array.isArray(M[A])?M[A]:[M[A]];for(let E=0,G=S.length;E<G;E++){const k=S[E],ee=Array.isArray(k.value)?k.value:[k.value];for(let C=0,B=ee.length;C<B;C++){const H=ee[C],X=_(H),V=b%L;V!==0&&L-V<X.boundary&&(b+=L-V),k.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=b,b+=X.storage}}}const w=b%L;return w>0&&(b+=L-w),T.__size=b,T.__cache={},this}function _(T){const M={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(M.boundary=4,M.storage=4):T.isVector2?(M.boundary=8,M.storage=8):T.isVector3||T.isColor?(M.boundary=16,M.storage=12):T.isVector4?(M.boundary=16,M.storage=16):T.isMatrix3?(M.boundary=48,M.storage=48):T.isMatrix4?(M.boundary=64,M.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),M}function p(T){const M=T.target;M.removeEventListener("dispose",p);const b=o.indexOf(M.__bindingPointIndex);o.splice(b,1),n.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function u(){for(const T in r)n.deleteBuffer(r[T]);o=[],r={},s={}}return{bind:c,update:h,dispose:u}}class xc{constructor(e={}){const{canvas:t=jh(),context:i=null,depth:r=!0,stencil:s=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:f=!1}=e;this.isWebGLRenderer=!0;let l;i!==null?l=i.getContextAttributes().alpha:l=o;const m=new Uint32Array(4),g=new Int32Array(4);let _=null,p=null;const u=[],T=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ze,this._useLegacyLights=!1,this.toneMapping=wn,this.toneMappingExposure=1;const M=this;let b=!1,L=0,w=0,A=null,Y=-1,S=null;const E=new bt,G=new bt;let k=null;const ee=new we(0);let C=0,B=t.width,H=t.height,X=1,V=null,W=null;const q=new bt(0,0,B,H),Q=new bt(0,0,B,H);let te=!1;const z=new hc;let K=!1,oe=!1,ve=null;const _e=new At,Ne=new it,Be=new F,be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Je(){return A===null?X:1}let D=i;function Dt(x,P){for(let N=0;N<x.length;N++){const O=x[N],I=t.getContext(O,P);if(I!==null)return I}return null}try{const x={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:d,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Da}`),t.addEventListener("webglcontextlost",ne,!1),t.addEventListener("webglcontextrestored",R,!1),t.addEventListener("webglcontextcreationerror",re,!1),D===null){const P=["webgl2","webgl","experimental-webgl"];if(M.isWebGL1Renderer===!0&&P.shift(),D=Dt(P,x),D===null)throw Dt(P)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&D instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),D.getShaderPrecisionFormat===void 0&&(D.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(x){throw console.error("THREE.WebGLRenderer: "+x.message),x}let Se,Pe,ue,ht,He,y,v,U,$,j,J,pe,ae,he,Te,ke,Z,tt,Ke,Ce,xe,de,ze,et;function ut(){Se=new fp(D),Pe=new ap(D,Se,e),Se.init(Pe),de=new $m(D,Se,Pe),ue=new Zm(D,Se,Pe),ht=new mp(D),He=new Nm,y=new jm(D,Se,ue,He,Pe,de,ht),v=new lp(M),U=new dp(M),$=new yd(D,Pe),ze=new rp(D,Se,$,Pe),j=new up(D,$,ht,ze),J=new xp(D,j,$,ht),Ke=new vp(D,Pe,y),ke=new op(He),pe=new Um(M,v,U,Se,Pe,ze,ke),ae=new t0(M,He),he=new Om,Te=new Vm(Se,Pe),tt=new ip(M,v,U,ue,J,l,c),Z=new Km(M,J,Pe),et=new n0(D,ht,Pe,ue),Ce=new sp(D,Se,ht,Pe),xe=new pp(D,Se,ht,Pe),ht.programs=pe.programs,M.capabilities=Pe,M.extensions=Se,M.properties=He,M.renderLists=he,M.shadowMap=Z,M.state=ue,M.info=ht}ut();const Xe=new e0(M,D);this.xr=Xe,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const x=Se.get("WEBGL_lose_context");x&&x.loseContext()},this.forceContextRestore=function(){const x=Se.get("WEBGL_lose_context");x&&x.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(x){x!==void 0&&(X=x,this.setSize(B,H,!1))},this.getSize=function(x){return x.set(B,H)},this.setSize=function(x,P,N=!0){if(Xe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=x,H=P,t.width=Math.floor(x*X),t.height=Math.floor(P*X),N===!0&&(t.style.width=x+"px",t.style.height=P+"px"),this.setViewport(0,0,x,P)},this.getDrawingBufferSize=function(x){return x.set(B*X,H*X).floor()},this.setDrawingBufferSize=function(x,P,N){B=x,H=P,X=N,t.width=Math.floor(x*N),t.height=Math.floor(P*N),this.setViewport(0,0,x,P)},this.getCurrentViewport=function(x){return x.copy(E)},this.getViewport=function(x){return x.copy(q)},this.setViewport=function(x,P,N,O){x.isVector4?q.set(x.x,x.y,x.z,x.w):q.set(x,P,N,O),ue.viewport(E.copy(q).multiplyScalar(X).floor())},this.getScissor=function(x){return x.copy(Q)},this.setScissor=function(x,P,N,O){x.isVector4?Q.set(x.x,x.y,x.z,x.w):Q.set(x,P,N,O),ue.scissor(G.copy(Q).multiplyScalar(X).floor())},this.getScissorTest=function(){return te},this.setScissorTest=function(x){ue.setScissorTest(te=x)},this.setOpaqueSort=function(x){V=x},this.setTransparentSort=function(x){W=x},this.getClearColor=function(x){return x.copy(tt.getClearColor())},this.setClearColor=function(){tt.setClearColor.apply(tt,arguments)},this.getClearAlpha=function(){return tt.getClearAlpha()},this.setClearAlpha=function(){tt.setClearAlpha.apply(tt,arguments)},this.clear=function(x=!0,P=!0,N=!0){let O=0;if(x){let I=!1;if(A!==null){const le=A.texture.format;I=le===Zl||le===Kl||le===ql}if(I){const le=A.texture.type,me=le===Vn||le===On||le===Ia||le===ai||le===Xl||le===Yl,Ee=tt.getClearColor(),Re=tt.getClearAlpha(),Ve=Ee.r,Le=Ee.g,Fe=Ee.b;me?(m[0]=Ve,m[1]=Le,m[2]=Fe,m[3]=Re,D.clearBufferuiv(D.COLOR,0,m)):(g[0]=Ve,g[1]=Le,g[2]=Fe,g[3]=Re,D.clearBufferiv(D.COLOR,0,g))}else O|=D.COLOR_BUFFER_BIT}P&&(O|=D.DEPTH_BUFFER_BIT),N&&(O|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ne,!1),t.removeEventListener("webglcontextrestored",R,!1),t.removeEventListener("webglcontextcreationerror",re,!1),he.dispose(),Te.dispose(),He.dispose(),v.dispose(),U.dispose(),J.dispose(),ze.dispose(),et.dispose(),pe.dispose(),Xe.dispose(),Xe.removeEventListener("sessionstart",It),Xe.removeEventListener("sessionend",at),ve&&(ve.dispose(),ve=null),Ut.stop()};function ne(x){x.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function R(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;const x=ht.autoReset,P=Z.enabled,N=Z.autoUpdate,O=Z.needsUpdate,I=Z.type;ut(),ht.autoReset=x,Z.enabled=P,Z.autoUpdate=N,Z.needsUpdate=O,Z.type=I}function re(x){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function se(x){const P=x.target;P.removeEventListener("dispose",se),Ae(P)}function Ae(x){ye(x),He.remove(x)}function ye(x){const P=He.get(x).programs;P!==void 0&&(P.forEach(function(N){pe.releaseProgram(N)}),x.isShaderMaterial&&pe.releaseShaderCache(x))}this.renderBufferDirect=function(x,P,N,O,I,le){P===null&&(P=be);const me=I.isMesh&&I.matrixWorld.determinant()<0,Ee=Xc(x,P,N,O,I);ue.setMaterial(O,me);let Re=N.index,Ve=1;if(O.wireframe===!0){if(Re=j.getWireframeAttribute(N),Re===void 0)return;Ve=2}const Le=N.drawRange,Fe=N.attributes.position;let gt=Le.start*Ve,Vt=(Le.start+Le.count)*Ve;le!==null&&(gt=Math.max(gt,le.start*Ve),Vt=Math.min(Vt,(le.start+le.count)*Ve)),Re!==null?(gt=Math.max(gt,0),Vt=Math.min(Vt,Re.count)):Fe!=null&&(gt=Math.max(gt,0),Vt=Math.min(Vt,Fe.count));const yt=Vt-gt;if(yt<0||yt===1/0)return;ze.setup(I,O,Ee,N,Re);let _n,ft=Ce;if(Re!==null&&(_n=$.get(Re),ft=xe,ft.setIndex(_n)),I.isMesh)O.wireframe===!0?(ue.setLineWidth(O.wireframeLinewidth*Je()),ft.setMode(D.LINES)):ft.setMode(D.TRIANGLES);else if(I.isLine){let Ye=O.linewidth;Ye===void 0&&(Ye=1),ue.setLineWidth(Ye*Je()),I.isLineSegments?ft.setMode(D.LINES):I.isLineLoop?ft.setMode(D.LINE_LOOP):ft.setMode(D.LINE_STRIP)}else I.isPoints?ft.setMode(D.POINTS):I.isSprite&&ft.setMode(D.TRIANGLES);if(I.isBatchedMesh)ft.renderMultiDraw(I._multiDrawStarts,I._multiDrawCounts,I._multiDrawCount);else if(I.isInstancedMesh)ft.renderInstances(gt,yt,I.count);else if(N.isInstancedBufferGeometry){const Ye=N._maxInstanceCount!==void 0?N._maxInstanceCount:1/0,Ss=Math.min(N.instanceCount,Ye);ft.renderInstances(gt,yt,Ss)}else ft.render(gt,yt)};function rt(x,P,N){x.transparent===!0&&x.side===We&&x.forceSinglePass===!1?(x.side=Ht,x.needsUpdate=!0,yr(x,P,N),x.side=Xn,x.needsUpdate=!0,yr(x,P,N),x.side=We):yr(x,P,N)}this.compile=function(x,P,N=null){N===null&&(N=x),p=Te.get(N),p.init(),T.push(p),N.traverseVisible(function(I){I.isLight&&I.layers.test(P.layers)&&(p.pushLight(I),I.castShadow&&p.pushShadow(I))}),x!==N&&x.traverseVisible(function(I){I.isLight&&I.layers.test(P.layers)&&(p.pushLight(I),I.castShadow&&p.pushShadow(I))}),p.setupLights(M._useLegacyLights);const O=new Set;return x.traverse(function(I){const le=I.material;if(le)if(Array.isArray(le))for(let me=0;me<le.length;me++){const Ee=le[me];rt(Ee,N,I),O.add(Ee)}else rt(le,N,I),O.add(le)}),T.pop(),p=null,O},this.compileAsync=function(x,P,N=null){const O=this.compile(x,P,N);return new Promise(I=>{function le(){if(O.forEach(function(me){He.get(me).currentProgram.isReady()&&O.delete(me)}),O.size===0){I(x);return}setTimeout(le,10)}Se.get("KHR_parallel_shader_compile")!==null?le():setTimeout(le,10)})};let st=null;function St(x){st&&st(x)}function It(){Ut.stop()}function at(){Ut.start()}const Ut=new dc;Ut.setAnimationLoop(St),typeof self<"u"&&Ut.setContext(self),this.setAnimationLoop=function(x){st=x,Xe.setAnimationLoop(x),x===null?Ut.stop():Ut.start()},Xe.addEventListener("sessionstart",It),Xe.addEventListener("sessionend",at),this.render=function(x,P){if(P!==void 0&&P.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),Xe.enabled===!0&&Xe.isPresenting===!0&&(Xe.cameraAutoUpdate===!0&&Xe.updateCamera(P),P=Xe.getCamera()),x.isScene===!0&&x.onBeforeRender(M,x,P,A),p=Te.get(x,T.length),p.init(),T.push(p),_e.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),z.setFromProjectionMatrix(_e),oe=this.localClippingEnabled,K=ke.init(this.clippingPlanes,oe),_=he.get(x,u.length),_.init(),u.push(_),dn(x,P,0,M.sortObjects),_.finish(),M.sortObjects===!0&&_.sort(V,W),this.info.render.frame++,K===!0&&ke.beginShadows();const N=p.state.shadowsArray;if(Z.render(N,x,P),K===!0&&ke.endShadows(),this.info.autoReset===!0&&this.info.reset(),tt.render(_,x),p.setupLights(M._useLegacyLights),P.isArrayCamera){const O=P.cameras;for(let I=0,le=O.length;I<le;I++){const me=O[I];Ya(_,x,me,me.viewport)}}else Ya(_,x,P);A!==null&&(y.updateMultisampleRenderTarget(A),y.updateRenderTargetMipmap(A)),x.isScene===!0&&x.onAfterRender(M,x,P),ze.resetDefaultState(),Y=-1,S=null,T.pop(),T.length>0?p=T[T.length-1]:p=null,u.pop(),u.length>0?_=u[u.length-1]:_=null};function dn(x,P,N,O){if(x.visible===!1)return;if(x.layers.test(P.layers)){if(x.isGroup)N=x.renderOrder;else if(x.isLOD)x.autoUpdate===!0&&x.update(P);else if(x.isLight)p.pushLight(x),x.castShadow&&p.pushShadow(x);else if(x.isSprite){if(!x.frustumCulled||z.intersectsSprite(x)){O&&Be.setFromMatrixPosition(x.matrixWorld).applyMatrix4(_e);const me=J.update(x),Ee=x.material;Ee.visible&&_.push(x,me,Ee,N,Be.z,null)}}else if((x.isMesh||x.isLine||x.isPoints)&&(!x.frustumCulled||z.intersectsObject(x))){const me=J.update(x),Ee=x.material;if(O&&(x.boundingSphere!==void 0?(x.boundingSphere===null&&x.computeBoundingSphere(),Be.copy(x.boundingSphere.center)):(me.boundingSphere===null&&me.computeBoundingSphere(),Be.copy(me.boundingSphere.center)),Be.applyMatrix4(x.matrixWorld).applyMatrix4(_e)),Array.isArray(Ee)){const Re=me.groups;for(let Ve=0,Le=Re.length;Ve<Le;Ve++){const Fe=Re[Ve],gt=Ee[Fe.materialIndex];gt&&gt.visible&&_.push(x,me,gt,N,Be.z,Fe)}}else Ee.visible&&_.push(x,me,Ee,N,Be.z,null)}}const le=x.children;for(let me=0,Ee=le.length;me<Ee;me++)dn(le[me],P,N,O)}function Ya(x,P,N,O){const I=x.opaque,le=x.transmissive,me=x.transparent;p.setupLightsView(N),K===!0&&ke.setGlobalState(M.clippingPlanes,N),le.length>0&&Wc(I,le,P,N),O&&ue.viewport(E.copy(O)),I.length>0&&Sr(I,P,N),le.length>0&&Sr(le,P,N),me.length>0&&Sr(me,P,N),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function Wc(x,P,N,O){if((N.isScene===!0?N.overrideMaterial:null)!==null)return;const le=Pe.isWebGL2;ve===null&&(ve=new di(1,1,{generateMipmaps:!0,type:Se.has("EXT_color_buffer_half_float")?ur:Vn,minFilter:fr,samples:le?4:0})),M.getDrawingBufferSize(Ne),le?ve.setSize(Ne.x,Ne.y):ve.setSize(ga(Ne.x),ga(Ne.y));const me=M.getRenderTarget();M.setRenderTarget(ve),M.getClearColor(ee),C=M.getClearAlpha(),C<1&&M.setClearColor(16777215,.5),M.clear();const Ee=M.toneMapping;M.toneMapping=wn,Sr(x,N,O),y.updateMultisampleRenderTarget(ve),y.updateRenderTargetMipmap(ve);let Re=!1;for(let Ve=0,Le=P.length;Ve<Le;Ve++){const Fe=P[Ve],gt=Fe.object,Vt=Fe.geometry,yt=Fe.material,_n=Fe.group;if(yt.side===We&&gt.layers.test(O.layers)){const ft=yt.side;yt.side=Ht,yt.needsUpdate=!0,qa(gt,N,O,Vt,yt,_n),yt.side=ft,yt.needsUpdate=!0,Re=!0}}Re===!0&&(y.updateMultisampleRenderTarget(ve),y.updateRenderTargetMipmap(ve)),M.setRenderTarget(me),M.setClearColor(ee,C),M.toneMapping=Ee}function Sr(x,P,N){const O=P.isScene===!0?P.overrideMaterial:null;for(let I=0,le=x.length;I<le;I++){const me=x[I],Ee=me.object,Re=me.geometry,Ve=O===null?me.material:O,Le=me.group;Ee.layers.test(N.layers)&&qa(Ee,P,N,Re,Ve,Le)}}function qa(x,P,N,O,I,le){x.onBeforeRender(M,P,N,O,I,le),x.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),I.onBeforeRender(M,P,N,O,x,le),I.transparent===!0&&I.side===We&&I.forceSinglePass===!1?(I.side=Ht,I.needsUpdate=!0,M.renderBufferDirect(N,P,O,I,x,le),I.side=Xn,I.needsUpdate=!0,M.renderBufferDirect(N,P,O,I,x,le),I.side=We):M.renderBufferDirect(N,P,O,I,x,le),x.onAfterRender(M,P,N,O,I,le)}function yr(x,P,N){P.isScene!==!0&&(P=be);const O=He.get(x),I=p.state.lights,le=p.state.shadowsArray,me=I.state.version,Ee=pe.getParameters(x,I.state,le,P,N),Re=pe.getProgramCacheKey(Ee);let Ve=O.programs;O.environment=x.isMeshStandardMaterial?P.environment:null,O.fog=P.fog,O.envMap=(x.isMeshStandardMaterial?U:v).get(x.envMap||O.environment),Ve===void 0&&(x.addEventListener("dispose",se),Ve=new Map,O.programs=Ve);let Le=Ve.get(Re);if(Le!==void 0){if(O.currentProgram===Le&&O.lightsStateVersion===me)return Za(x,Ee),Le}else Ee.uniforms=pe.getUniforms(x),x.onBuild(N,Ee,M),x.onBeforeCompile(Ee,M),Le=pe.acquireProgram(Ee,Re),Ve.set(Re,Le),O.uniforms=Ee.uniforms;const Fe=O.uniforms;return(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)&&(Fe.clippingPlanes=ke.uniform),Za(x,Ee),O.needsLights=qc(x),O.lightsStateVersion=me,O.needsLights&&(Fe.ambientLightColor.value=I.state.ambient,Fe.lightProbe.value=I.state.probe,Fe.directionalLights.value=I.state.directional,Fe.directionalLightShadows.value=I.state.directionalShadow,Fe.spotLights.value=I.state.spot,Fe.spotLightShadows.value=I.state.spotShadow,Fe.rectAreaLights.value=I.state.rectArea,Fe.ltc_1.value=I.state.rectAreaLTC1,Fe.ltc_2.value=I.state.rectAreaLTC2,Fe.pointLights.value=I.state.point,Fe.pointLightShadows.value=I.state.pointShadow,Fe.hemisphereLights.value=I.state.hemi,Fe.directionalShadowMap.value=I.state.directionalShadowMap,Fe.directionalShadowMatrix.value=I.state.directionalShadowMatrix,Fe.spotShadowMap.value=I.state.spotShadowMap,Fe.spotLightMatrix.value=I.state.spotLightMatrix,Fe.spotLightMap.value=I.state.spotLightMap,Fe.pointShadowMap.value=I.state.pointShadowMap,Fe.pointShadowMatrix.value=I.state.pointShadowMatrix),O.currentProgram=Le,O.uniformsList=null,Le}function Ka(x){if(x.uniformsList===null){const P=x.currentProgram.getUniforms();x.uniformsList=Zr.seqWithValue(P.seq,x.uniforms)}return x.uniformsList}function Za(x,P){const N=He.get(x);N.outputColorSpace=P.outputColorSpace,N.batching=P.batching,N.instancing=P.instancing,N.instancingColor=P.instancingColor,N.skinning=P.skinning,N.morphTargets=P.morphTargets,N.morphNormals=P.morphNormals,N.morphColors=P.morphColors,N.morphTargetsCount=P.morphTargetsCount,N.numClippingPlanes=P.numClippingPlanes,N.numIntersection=P.numClipIntersection,N.vertexAlphas=P.vertexAlphas,N.vertexTangents=P.vertexTangents,N.toneMapping=P.toneMapping}function Xc(x,P,N,O,I){P.isScene!==!0&&(P=be),y.resetTextureUnits();const le=P.fog,me=O.isMeshStandardMaterial?P.environment:null,Ee=A===null?M.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Rn,Re=(O.isMeshStandardMaterial?U:v).get(O.envMap||me),Ve=O.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,Le=!!N.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),Fe=!!N.morphAttributes.position,gt=!!N.morphAttributes.normal,Vt=!!N.morphAttributes.color;let yt=wn;O.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(yt=M.toneMapping);const _n=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,ft=_n!==void 0?_n.length:0,Ye=He.get(O),Ss=p.state.lights;if(K===!0&&(oe===!0||x!==S)){const Zt=x===S&&O.id===Y;ke.setState(O,x,Zt)}let pt=!1;O.version===Ye.__version?(Ye.needsLights&&Ye.lightsStateVersion!==Ss.state.version||Ye.outputColorSpace!==Ee||I.isBatchedMesh&&Ye.batching===!1||!I.isBatchedMesh&&Ye.batching===!0||I.isInstancedMesh&&Ye.instancing===!1||!I.isInstancedMesh&&Ye.instancing===!0||I.isSkinnedMesh&&Ye.skinning===!1||!I.isSkinnedMesh&&Ye.skinning===!0||I.isInstancedMesh&&Ye.instancingColor===!0&&I.instanceColor===null||I.isInstancedMesh&&Ye.instancingColor===!1&&I.instanceColor!==null||Ye.envMap!==Re||O.fog===!0&&Ye.fog!==le||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==ke.numPlanes||Ye.numIntersection!==ke.numIntersection)||Ye.vertexAlphas!==Ve||Ye.vertexTangents!==Le||Ye.morphTargets!==Fe||Ye.morphNormals!==gt||Ye.morphColors!==Vt||Ye.toneMapping!==yt||Pe.isWebGL2===!0&&Ye.morphTargetsCount!==ft)&&(pt=!0):(pt=!0,Ye.__version=O.version);let qn=Ye.currentProgram;pt===!0&&(qn=yr(O,P,I));let ja=!1,Zi=!1,ys=!1;const wt=qn.getUniforms(),Kn=Ye.uniforms;if(ue.useProgram(qn.program)&&(ja=!0,Zi=!0,ys=!0),O.id!==Y&&(Y=O.id,Zi=!0),ja||S!==x){wt.setValue(D,"projectionMatrix",x.projectionMatrix),wt.setValue(D,"viewMatrix",x.matrixWorldInverse);const Zt=wt.map.cameraPosition;Zt!==void 0&&Zt.setValue(D,Be.setFromMatrixPosition(x.matrixWorld)),Pe.logarithmicDepthBuffer&&wt.setValue(D,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&wt.setValue(D,"isOrthographic",x.isOrthographicCamera===!0),S!==x&&(S=x,Zi=!0,ys=!0)}if(I.isSkinnedMesh){wt.setOptional(D,I,"bindMatrix"),wt.setOptional(D,I,"bindMatrixInverse");const Zt=I.skeleton;Zt&&(Pe.floatVertexTextures?(Zt.boneTexture===null&&Zt.computeBoneTexture(),wt.setValue(D,"boneTexture",Zt.boneTexture,y)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}I.isBatchedMesh&&(wt.setOptional(D,I,"batchingTexture"),wt.setValue(D,"batchingTexture",I._matricesTexture,y));const Es=N.morphAttributes;if((Es.position!==void 0||Es.normal!==void 0||Es.color!==void 0&&Pe.isWebGL2===!0)&&Ke.update(I,N,qn),(Zi||Ye.receiveShadow!==I.receiveShadow)&&(Ye.receiveShadow=I.receiveShadow,wt.setValue(D,"receiveShadow",I.receiveShadow)),O.isMeshGouraudMaterial&&O.envMap!==null&&(Kn.envMap.value=Re,Kn.flipEnvMap.value=Re.isCubeTexture&&Re.isRenderTargetTexture===!1?-1:1),Zi&&(wt.setValue(D,"toneMappingExposure",M.toneMappingExposure),Ye.needsLights&&Yc(Kn,ys),le&&O.fog===!0&&ae.refreshFogUniforms(Kn,le),ae.refreshMaterialUniforms(Kn,O,X,H,ve),Zr.upload(D,Ka(Ye),Kn,y)),O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(Zr.upload(D,Ka(Ye),Kn,y),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&wt.setValue(D,"center",I.center),wt.setValue(D,"modelViewMatrix",I.modelViewMatrix),wt.setValue(D,"normalMatrix",I.normalMatrix),wt.setValue(D,"modelMatrix",I.matrixWorld),O.isShaderMaterial||O.isRawShaderMaterial){const Zt=O.uniformsGroups;for(let Ts=0,Kc=Zt.length;Ts<Kc;Ts++)if(Pe.isWebGL2){const $a=Zt[Ts];et.update($a,qn),et.bind($a,qn)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return qn}function Yc(x,P){x.ambientLightColor.needsUpdate=P,x.lightProbe.needsUpdate=P,x.directionalLights.needsUpdate=P,x.directionalLightShadows.needsUpdate=P,x.pointLights.needsUpdate=P,x.pointLightShadows.needsUpdate=P,x.spotLights.needsUpdate=P,x.spotLightShadows.needsUpdate=P,x.rectAreaLights.needsUpdate=P,x.hemisphereLights.needsUpdate=P}function qc(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(x,P,N){He.get(x.texture).__webglTexture=P,He.get(x.depthTexture).__webglTexture=N;const O=He.get(x);O.__hasExternalTextures=!0,O.__hasExternalTextures&&(O.__autoAllocateDepthBuffer=N===void 0,O.__autoAllocateDepthBuffer||Se.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),O.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(x,P){const N=He.get(x);N.__webglFramebuffer=P,N.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(x,P=0,N=0){A=x,L=P,w=N;let O=!0,I=null,le=!1,me=!1;if(x){const Re=He.get(x);Re.__useDefaultFramebuffer!==void 0?(ue.bindFramebuffer(D.FRAMEBUFFER,null),O=!1):Re.__webglFramebuffer===void 0?y.setupRenderTarget(x):Re.__hasExternalTextures&&y.rebindTextures(x,He.get(x.texture).__webglTexture,He.get(x.depthTexture).__webglTexture);const Ve=x.texture;(Ve.isData3DTexture||Ve.isDataArrayTexture||Ve.isCompressedArrayTexture)&&(me=!0);const Le=He.get(x).__webglFramebuffer;x.isWebGLCubeRenderTarget?(Array.isArray(Le[P])?I=Le[P][N]:I=Le[P],le=!0):Pe.isWebGL2&&x.samples>0&&y.useMultisampledRTT(x)===!1?I=He.get(x).__webglMultisampledFramebuffer:Array.isArray(Le)?I=Le[N]:I=Le,E.copy(x.viewport),G.copy(x.scissor),k=x.scissorTest}else E.copy(q).multiplyScalar(X).floor(),G.copy(Q).multiplyScalar(X).floor(),k=te;if(ue.bindFramebuffer(D.FRAMEBUFFER,I)&&Pe.drawBuffers&&O&&ue.drawBuffers(x,I),ue.viewport(E),ue.scissor(G),ue.setScissorTest(k),le){const Re=He.get(x.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+P,Re.__webglTexture,N)}else if(me){const Re=He.get(x.texture),Ve=P||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,Re.__webglTexture,N||0,Ve)}Y=-1},this.readRenderTargetPixels=function(x,P,N,O,I,le,me){if(!(x&&x.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=He.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&me!==void 0&&(Ee=Ee[me]),Ee){ue.bindFramebuffer(D.FRAMEBUFFER,Ee);try{const Re=x.texture,Ve=Re.format,Le=Re.type;if(Ve!==cn&&de.convert(Ve)!==D.getParameter(D.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}const Fe=Le===ur&&(Se.has("EXT_color_buffer_half_float")||Pe.isWebGL2&&Se.has("EXT_color_buffer_float"));if(Le!==Vn&&de.convert(Le)!==D.getParameter(D.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Le===Bn&&(Pe.isWebGL2||Se.has("OES_texture_float")||Se.has("WEBGL_color_buffer_float")))&&!Fe){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=x.width-O&&N>=0&&N<=x.height-I&&D.readPixels(P,N,O,I,de.convert(Ve),de.convert(Le),le)}finally{const Re=A!==null?He.get(A).__webglFramebuffer:null;ue.bindFramebuffer(D.FRAMEBUFFER,Re)}}},this.copyFramebufferToTexture=function(x,P,N=0){const O=Math.pow(2,-N),I=Math.floor(P.image.width*O),le=Math.floor(P.image.height*O);y.setTexture2D(P,0),D.copyTexSubImage2D(D.TEXTURE_2D,N,0,0,x.x,x.y,I,le),ue.unbindTexture()},this.copyTextureToTexture=function(x,P,N,O=0){const I=P.image.width,le=P.image.height,me=de.convert(N.format),Ee=de.convert(N.type);y.setTexture2D(N,0),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,N.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,N.unpackAlignment),P.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,O,x.x,x.y,I,le,me,Ee,P.image.data):P.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,O,x.x,x.y,P.mipmaps[0].width,P.mipmaps[0].height,me,P.mipmaps[0].data):D.texSubImage2D(D.TEXTURE_2D,O,x.x,x.y,me,Ee,P.image),O===0&&N.generateMipmaps&&D.generateMipmap(D.TEXTURE_2D),ue.unbindTexture()},this.copyTextureToTexture3D=function(x,P,N,O,I=0){if(M.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}const le=x.max.x-x.min.x+1,me=x.max.y-x.min.y+1,Ee=x.max.z-x.min.z+1,Re=de.convert(O.format),Ve=de.convert(O.type);let Le;if(O.isData3DTexture)y.setTexture3D(O,0),Le=D.TEXTURE_3D;else if(O.isDataArrayTexture||O.isCompressedArrayTexture)y.setTexture2DArray(O,0),Le=D.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,O.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,O.unpackAlignment);const Fe=D.getParameter(D.UNPACK_ROW_LENGTH),gt=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Vt=D.getParameter(D.UNPACK_SKIP_PIXELS),yt=D.getParameter(D.UNPACK_SKIP_ROWS),_n=D.getParameter(D.UNPACK_SKIP_IMAGES),ft=N.isCompressedTexture?N.mipmaps[I]:N.image;D.pixelStorei(D.UNPACK_ROW_LENGTH,ft.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ft.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,x.min.x),D.pixelStorei(D.UNPACK_SKIP_ROWS,x.min.y),D.pixelStorei(D.UNPACK_SKIP_IMAGES,x.min.z),N.isDataTexture||N.isData3DTexture?D.texSubImage3D(Le,I,P.x,P.y,P.z,le,me,Ee,Re,Ve,ft.data):N.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),D.compressedTexSubImage3D(Le,I,P.x,P.y,P.z,le,me,Ee,Re,ft.data)):D.texSubImage3D(Le,I,P.x,P.y,P.z,le,me,Ee,Re,Ve,ft),D.pixelStorei(D.UNPACK_ROW_LENGTH,Fe),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,gt),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Vt),D.pixelStorei(D.UNPACK_SKIP_ROWS,yt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,_n),I===0&&O.generateMipmaps&&D.generateMipmap(Le),ue.unbindTexture()},this.initTexture=function(x){x.isCubeTexture?y.setTextureCube(x,0):x.isData3DTexture?y.setTexture3D(x,0):x.isDataArrayTexture||x.isCompressedArrayTexture?y.setTexture2DArray(x,0):y.setTexture2D(x,0),ue.unbindTexture()},this.resetState=function(){L=0,w=0,A=null,ue.reset(),ze.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return An}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=e===Ua?"display-p3":"srgb",t.unpackColorSpace=nt.workingColorSpace===_s?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Ze?li:$l}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===li?Ze:Rn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}}class i0 extends xc{}i0.prototype.isWebGL1Renderer=!0;class Oa{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new we(e),this.density=t}clone(){return new Oa(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class r0 extends kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}}class Qe extends Ft{constructor(e,t,i,r,s,o,a,c,h){super(e,t,i,r,s,o,a,c,h),this.isCanvasTexture=!0,this.needsUpdate=!0}}const vl={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class s0{constructor(e,t,i){const r=this;let s=!1,o=0,a=0,c;const h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(d){a++,s===!1&&r.onStart!==void 0&&r.onStart(d,o,a),s=!0},this.itemEnd=function(d){o++,r.onProgress!==void 0&&r.onProgress(d,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(d){r.onError!==void 0&&r.onError(d)},this.resolveURL=function(d){return c?c(d):d},this.setURLModifier=function(d){return c=d,this},this.addHandler=function(d,f){return h.push(d,f),this},this.removeHandler=function(d){const f=h.indexOf(d);return f!==-1&&h.splice(f,2),this},this.getHandler=function(d){for(let f=0,l=h.length;f<l;f+=2){const m=h[f],g=h[f+1];if(m.global&&(m.lastIndex=0),m.test(d))return g}return null}}}const a0=new s0;class Ba{constructor(e){this.manager=e!==void 0?e:a0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}Ba.DEFAULT_MATERIAL_NAME="__DEFAULT";class o0 extends Ba{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,o=vl.get(e);if(o!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o;const a=pr("img");function c(){d(),vl.add(e,this),t&&t(this),s.manager.itemEnd(e)}function h(f){d(),r&&r(f),s.manager.itemError(e),s.manager.itemEnd(e)}function d(){a.removeEventListener("load",c,!1),a.removeEventListener("error",h,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",h,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(e),a.src=e,a}}class Mc extends Ba{constructor(e){super(e)}load(e,t,i,r){const s=new Ft,o=new o0(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},i,r),s}}class l0 extends kt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new we(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}}class c0 extends l0{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}class h0{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=xl(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=xl();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function xl(){return(typeof performance>"u"?Date:performance).now()}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Da}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Da);const ge={gravity:-.015,jumpForce:.6,playerSpeed:.18,maxFallSpeed:-.5,blockSize:2,playerSize:1.2,jumpCutMultiplier:.4},d0=new Mc;function mi(n){const e=d0.load(n);return e.generateMipmaps=!1,e.minFilter=$e,e}const za=mi("./assets/images/grass.png");za.wrapS=hn;za.wrapT=hn;const Ga=mi("./assets/images/wood1.png");Ga.wrapS=hn;Ga.wrapT=hn;const Ha=mi("./assets/images/wood2.png");Ha.wrapS=hn;Ha.wrapT=hn;const ka=mi("./assets/images/wood3.png");ka.wrapS=hn;ka.wrapT=hn;const Sc=mi("./assets/images/mysteryGold.png"),yc=mi("./assets/images/mysteryNeon.png"),Ec=mi("./assets/images/mysteryRune.png");Sc.magFilter=je;yc.magFilter=je;Ec.magFilter=je;function f0(){const e=document.createElement("canvas");e.width=128,e.height=128;const t=e.getContext("2d");t.clearRect(0,0,128,128);const i=128/2,r=128/2,s=128*.42,o=t.createRadialGradient(i-s*.25,r-s*.25,s*.1,i,r,s);o.addColorStop(0,"#ffe566"),o.addColorStop(.45,"#ffcc00"),o.addColorStop(.75,"#cc9900"),o.addColorStop(1,"#996600"),t.beginPath(),t.arc(i,r,s,0,Math.PI*2),t.fillStyle=o,t.fill();const a=s*.78,c=t.createRadialGradient(i-a*.2,r-a*.2,a*.05,i,r,a);c.addColorStop(0,"#fff7cc"),c.addColorStop(.3,"#ffe066"),c.addColorStop(.7,"#ffcc00"),c.addColorStop(1,"#e6a800"),t.beginPath(),t.arc(i,r,a,0,Math.PI*2),t.fillStyle=c,t.fill(),t.save(),t.translate(i,r),t.beginPath();const h=5,d=a*.5,f=a*.22;for(let g=0;g<h*2;g++){const _=g*Math.PI/h-Math.PI/2,p=g%2===0?d:f;g===0?t.moveTo(Math.cos(_)*p,Math.sin(_)*p):t.lineTo(Math.cos(_)*p,Math.sin(_)*p)}t.closePath(),t.fillStyle="rgba(255,255,200,0.55)",t.fill(),t.strokeStyle="rgba(204,153,0,0.5)",t.lineWidth=2,t.stroke(),t.restore();const l=t.createRadialGradient(i-s*.3,r-s*.3,0,i-s*.3,r-s*.3,s*.6);l.addColorStop(0,"rgba(255,255,255,0.6)"),l.addColorStop(.5,"rgba(255,255,255,0.15)"),l.addColorStop(1,"rgba(255,255,255,0)"),t.beginPath(),t.arc(i,r,s,0,Math.PI*2),t.fillStyle=l,t.fill(),t.beginPath(),t.arc(i,r,s,0,Math.PI*2),t.strokeStyle="rgba(153,102,0,0.7)",t.lineWidth=3,t.stroke();const m=new Qe(e);return m.magFilter=je,m.colorSpace=Ze,m.generateMipmaps=!1,m.minFilter=$e,m}function u0(){const e=document.createElement("canvas");e.width=32,e.height=32;const t=e.getContext("2d");t.clearRect(0,0,32,32);const i=32/2,r=t.createRadialGradient(i,i,0,i,i,i);r.addColorStop(0,"rgba(255,255,200,1)"),r.addColorStop(.3,"rgba(255,215,0,0.8)"),r.addColorStop(1,"rgba(255,215,0,0)"),t.fillStyle=r,t.fillRect(0,0,32,32);const s=new Qe(e);return s.generateMipmaps=!1,s.minFilter=$e,s}const mr=[],p0=f0(),m0=u0(),va=.45,g0=new Oe(va*2,va*2),_0=new Ie({map:p0,transparent:!0,alphaTest:.3,side:We});let Tc=0,bc=0;function Ac(){return Tc}function v0(){return bc}function wc(n,e,t){const i=new Ue(g0,_0);i.position.set(e,t,.15),i.castShadow=!1,n.add(i),mr.push({mesh:i,baseY:t,collected:!1,sparkles:null,sparkleTime:0})}function x0(n,e){const t=e*60;for(let i=0;i<mr.length;i++){const r=mr[i];if(r.collected){if(r.sparkles)if(r.sparkleTime+=.05*t,r.sparkleTime>1){for(let s=0;s<r.sparkles.length;s++){const o=r.sparkles[s];o.parent.remove(o),o.geometry.dispose(),o.material.dispose()}r.sparkles=null}else for(let s=0;s<r.sparkles.length;s++){const o=r.sparkles[s],a=s/r.sparkles.length*Math.PI*2;o.position.x+=Math.cos(a)*.06*t,o.position.y+=Math.sin(a)*.06*t+.02*t,o.material.opacity=1-r.sparkleTime;const c=(1-r.sparkleTime)*.5;o.scale.set(c,c,1)}continue}r.mesh.position.y=r.baseY+Math.sin(n*3+r.mesh.position.x*1.5)*.12,r.mesh.scale.x=.7+.3*Math.abs(Math.sin(n*2.5+r.mesh.position.x))}}function M0(n,e,t){const i=ge.playerSize*.55+va,r=i*i;for(let s=0;s<mr.length;s++){const o=mr[s];if(o.collected)continue;const a=n-o.mesh.position.x,c=e-o.mesh.position.y;if(a*a+c*c<r){o.collected=!0,Tc+=50,bc++;const d=[],f=4;for(let l=0;l<f;l++){const m=new Oe(.3,.3),g=new Ie({map:m0,transparent:!0,opacity:1,depthWrite:!1,blending:Tt}),_=new Ue(m,g);_.position.copy(o.mesh.position),_.position.z=.2,t.add(_),d.push(_)}o.sparkles=d,o.sparkleTime=0,t.remove(o.mesh)}}}let ds=1/60;const Gt=[];let gr=6,hi=0,jr=[];new we(16737792);new we(0);const Ml=35;function Rc(){return gr}function S0(){gr=Math.min(gr+1,8)}function y0(n){hi=Math.max(hi,n)}function E0(){const e=document.createElement("canvas");e.width=128,e.height=128;const t=e.getContext("2d");t.clearRect(0,0,128,128);const i=t.createRadialGradient(64,78,8,64,78,42);i.addColorStop(0,"#c8844a"),i.addColorStop(.6,"#8b5e3c"),i.addColorStop(1,"#5a3420"),t.beginPath(),t.ellipse(64,78,42,38,0,0,Math.PI*2),t.fillStyle=i,t.fill();const r=t.createRadialGradient(64,42,5,64,50,50);r.addColorStop(0,"#a0522d"),r.addColorStop(.5,"#6b3a1f"),r.addColorStop(1,"#3e1f0e"),t.beginPath(),t.ellipse(64,45,48,35,0,Math.PI,Math.PI*2),t.fillStyle=r,t.fill(),t.beginPath(),t.ellipse(64,45,48,8,0,0,Math.PI),t.fillStyle="#3e1f0e",t.fill(),t.fillStyle="#fff",t.beginPath(),t.ellipse(50,62,10,12,-.15,0,Math.PI*2),t.fill(),t.beginPath(),t.ellipse(78,62,10,12,.15,0,Math.PI*2),t.fill(),t.fillStyle="#111",t.beginPath(),t.arc(53,64,5,0,Math.PI*2),t.fill(),t.beginPath(),t.arc(75,64,5,0,Math.PI*2),t.fill(),t.strokeStyle="#3e1f0e",t.lineWidth=3,t.beginPath(),t.moveTo(40,52),t.lineTo(55,50),t.stroke(),t.beginPath(),t.moveTo(88,52),t.lineTo(73,50),t.stroke(),t.strokeStyle="#2a1008",t.lineWidth=2.5,t.beginPath(),t.arc(64,82,10,.2,Math.PI-.2),t.stroke(),t.fillStyle="#fff",t.fillRect(58,80,5,5),t.fillRect(66,80,5,5),t.fillStyle="#222",t.beginPath(),t.ellipse(46,112,14,8,0,0,Math.PI*2),t.fill(),t.beginPath(),t.ellipse(82,112,14,8,0,0,Math.PI*2),t.fill();const s=new Qe(e);return s.magFilter=je,s.colorSpace=Ze,s}function T0(){const e=document.createElement("canvas");e.width=128,e.height=128;const t=e.getContext("2d");t.clearRect(0,0,128,128);const i=t.createLinearGradient(0,90,0,128);i.addColorStop(0,"#555"),i.addColorStop(1,"#222"),t.fillStyle=i,t.fillRect(24,90,80,38),t.fillStyle="rgba(255,255,255,0.12)",t.fillRect(24,90,80,6);const r=[28,46,64,82,100];r.forEach((o,a)=>{const c=t.createLinearGradient(o,90,o,10);c.addColorStop(0,"#cc2222"),c.addColorStop(.5,"#ff4444"),c.addColorStop(.85,"#ff6666"),c.addColorStop(1,"#ffcccc"),t.beginPath(),t.moveTo(o-9,90),t.lineTo(o,14+a%2*12),t.lineTo(o+9,90),t.closePath(),t.fillStyle=c,t.fill(),t.strokeStyle="rgba(255,200,200,0.4)",t.lineWidth=1,t.beginPath(),t.moveTo(o-9,90),t.lineTo(o,14+a%2*12),t.stroke()}),t.fillStyle="#dd3333";for(let o=0;o<4;o++)t.fillRect(28+o*20,100,8,4);r.forEach((o,a)=>{const c=t.createRadialGradient(o,16+a%2*12,0,o,16+a%2*12,10);c.addColorStop(0,"rgba(255,100,100,0.5)"),c.addColorStop(1,"rgba(255,100,100,0)"),t.fillStyle=c,t.fillRect(o-10,6+a%2*12,20,20)});const s=new Qe(e);return s.magFilter=je,s.colorSpace=Ze,s}function b0(){const e=document.createElement("canvas");e.width=128,e.height=128;const t=e.getContext("2d");t.clearRect(0,0,128,128);const i=t.createRadialGradient(64,55,5,64,60,42);i.addColorStop(0,"#4caf50"),i.addColorStop(.5,"#2e7d32"),i.addColorStop(1,"#1b5e20"),t.beginPath(),t.ellipse(64,58,38,34,0,0,Math.PI*2),t.fillStyle=i,t.fill(),t.fillStyle="rgba(255,255,255,0.15)",t.beginPath(),t.ellipse(54,46,18,12,-.3,0,Math.PI*2),t.fill(),t.strokeStyle="#1a4f1a",t.lineWidth=1.5,t.beginPath(),t.moveTo(64,30),t.lineTo(64,85),t.stroke(),t.beginPath(),t.moveTo(32,50),t.lineTo(96,50),t.stroke(),t.beginPath(),t.moveTo(36,68),t.lineTo(92,68),t.stroke(),t.beginPath(),t.moveTo(42,35),t.lineTo(64,50),t.lineTo(86,35),t.stroke(),t.beginPath(),t.moveTo(38,75),t.lineTo(64,68),t.lineTo(90,75),t.stroke(),t.strokeStyle="#0d3311",t.lineWidth=2.5,t.beginPath(),t.ellipse(64,58,38,34,0,0,Math.PI*2),t.stroke();const r=t.createLinearGradient(0,80,0,100);r.addColorStop(0,"#ffe0a0"),r.addColorStop(1,"#e8c870"),t.fillStyle=r,t.beginPath(),t.ellipse(64,88,28,14,0,0,Math.PI),t.fill();const s=t.createRadialGradient(100,52,2,98,54,16);s.addColorStop(0,"#66bb6a"),s.addColorStop(1,"#388e3c"),t.fillStyle=s,t.beginPath(),t.ellipse(98,52,16,14,.2,0,Math.PI*2),t.fill(),t.fillStyle="#fff9c4",t.beginPath(),t.ellipse(112,56,8,5,.1,0,Math.PI*2),t.fill(),t.fillStyle="#fff",t.beginPath(),t.ellipse(102,48,7,9,0,0,Math.PI*2),t.fill(),t.fillStyle="#111",t.beginPath(),t.arc(104,49,4,0,Math.PI*2),t.fill(),t.fillStyle="#fff",t.beginPath(),t.arc(106,46,2,0,Math.PI*2),t.fill(),t.strokeStyle="#1b5e20",t.lineWidth=2.5,t.beginPath(),t.moveTo(94,42),t.lineTo(108,40),t.stroke(),t.fillStyle="#fdd835",t.beginPath(),t.ellipse(46,104,12,7,-.1,0,Math.PI*2),t.fill(),t.beginPath(),t.ellipse(82,104,12,7,.1,0,Math.PI*2),t.fill(),t.strokeStyle="#f57f17",t.lineWidth=1.5,t.beginPath(),t.ellipse(46,104,12,7,-.1,0,Math.PI*2),t.stroke(),t.beginPath(),t.ellipse(82,104,12,7,.1,0,Math.PI*2),t.stroke();const o=new Qe(e);return o.magFilter=je,o.colorSpace=Ze,o}function A0(){const e=document.createElement("canvas");e.width=128,e.height=128;const t=e.getContext("2d");t.clearRect(0,0,128,128);const i=t.createRadialGradient(64,64,5,64,64,48);i.addColorStop(0,"#4caf50"),i.addColorStop(.6,"#2e7d32"),i.addColorStop(1,"#1b5e20"),t.beginPath(),t.ellipse(64,64,44,36,0,0,Math.PI*2),t.fillStyle=i,t.fill(),t.strokeStyle="#1a4f1a",t.lineWidth=2,t.beginPath(),t.moveTo(64,30),t.lineTo(64,98),t.stroke(),t.beginPath(),t.moveTo(24,58),t.lineTo(104,58),t.stroke(),t.beginPath(),t.moveTo(28,74),t.lineTo(100,74),t.stroke(),t.beginPath(),t.moveTo(34,38),t.lineTo(64,58),t.lineTo(94,38),t.stroke(),t.beginPath(),t.moveTo(32,82),t.lineTo(64,74),t.lineTo(96,82),t.stroke(),t.strokeStyle="#0d3311",t.lineWidth=3,t.beginPath(),t.ellipse(64,64,44,36,0,0,Math.PI*2),t.stroke(),t.fillStyle="rgba(255,255,255,0.2)",t.beginPath(),t.ellipse(50,50,20,14,-.3,0,Math.PI*2),t.fill();const r=new Qe(e);return r.magFilter=je,r.colorSpace=Ze,r}function w0(){const e=document.createElement("canvas");e.width=160,e.height=160;const t=e.getContext("2d");t.clearRect(0,0,160,160);const i=t.createLinearGradient(5,30,35,70);i.addColorStop(0,"#e3f2fd"),i.addColorStop(1,"#90caf9"),t.fillStyle=i,t.beginPath(),t.moveTo(35,55),t.quadraticCurveTo(10,20,5,28),t.quadraticCurveTo(-2,40,15,55),t.quadraticCurveTo(5,50,8,42),t.quadraticCurveTo(2,55,20,62),t.closePath(),t.fill(),t.strokeStyle="#64b5f6",t.lineWidth=1.5,t.stroke();const r=t.createLinearGradient(125,30,155,70);r.addColorStop(0,"#e3f2fd"),r.addColorStop(1,"#90caf9"),t.fillStyle=r,t.beginPath(),t.moveTo(125,55),t.quadraticCurveTo(150,20,155,28),t.quadraticCurveTo(162,40,145,55),t.quadraticCurveTo(155,50,152,42),t.quadraticCurveTo(158,55,140,62),t.closePath(),t.fill(),t.strokeStyle="#64b5f6",t.lineWidth=1.5,t.stroke(),t.strokeStyle="rgba(100,181,246,0.5)",t.lineWidth=1,t.beginPath(),t.moveTo(18,38),t.quadraticCurveTo(25,48,32,52),t.stroke(),t.beginPath(),t.moveTo(12,45),t.quadraticCurveTo(22,52,28,58),t.stroke(),t.beginPath(),t.moveTo(142,38),t.quadraticCurveTo(135,48,128,52),t.stroke(),t.beginPath(),t.moveTo(148,45),t.quadraticCurveTo(138,52,132,58),t.stroke();const s=t.createRadialGradient(80,90,8,80,90,38);s.addColorStop(0,"#d4845a"),s.addColorStop(.6,"#9b6040"),s.addColorStop(1,"#6a3828"),t.beginPath(),t.ellipse(80,90,38,34,0,0,Math.PI*2),t.fillStyle=s,t.fill();const o=t.createRadialGradient(80,55,5,80,62,45);o.addColorStop(0,"#c0392b"),o.addColorStop(.5,"#8b2018"),o.addColorStop(1,"#5c1510"),t.beginPath(),t.ellipse(80,58,42,32,0,Math.PI,Math.PI*2),t.fillStyle=o,t.fill(),t.beginPath(),t.ellipse(80,58,42,7,0,0,Math.PI),t.fillStyle="#5c1510",t.fill(),t.fillStyle="#fff",t.beginPath(),t.ellipse(68,74,9,11,-.15,0,Math.PI*2),t.fill(),t.beginPath(),t.ellipse(92,74,9,11,.15,0,Math.PI*2),t.fill(),t.fillStyle="#d32f2f",t.beginPath(),t.arc(71,76,4.5,0,Math.PI*2),t.fill(),t.beginPath(),t.arc(89,76,4.5,0,Math.PI*2),t.fill(),t.fillStyle="#111",t.beginPath(),t.arc(72,76,2.5,0,Math.PI*2),t.fill(),t.beginPath(),t.arc(88,76,2.5,0,Math.PI*2),t.fill(),t.strokeStyle="#5c1510",t.lineWidth=3,t.beginPath(),t.moveTo(56,66),t.lineTo(72,62),t.stroke(),t.beginPath(),t.moveTo(104,66),t.lineTo(88,62),t.stroke(),t.strokeStyle="#3e1f0e",t.lineWidth=2,t.beginPath(),t.arc(80,94,8,.3,Math.PI-.3),t.stroke(),t.fillStyle="#fff",t.fillRect(75,92,4,4),t.fillRect(82,92,4,4),t.fillStyle="#333",t.beginPath(),t.ellipse(64,122,12,7,0,0,Math.PI*2),t.fill(),t.beginPath(),t.ellipse(96,122,12,7,0,0,Math.PI*2),t.fill();const a=new Qe(e);return a.magFilter=je,a.colorSpace=Ze,a}function R0(){const e=document.createElement("canvas");e.width=128,e.height=128;const t=e.getContext("2d");t.clearRect(0,0,128,128);const i=t.createLinearGradient(10,30,10,100);i.addColorStop(0,"#444"),i.addColorStop(.3,"#222"),i.addColorStop(.7,"#111"),i.addColorStop(1,"#333"),t.fillStyle=i,t.beginPath(),t.moveTo(20,34),t.lineTo(100,34),t.quadraticCurveTo(128,64,100,94),t.lineTo(20,94),t.lineTo(20,34),t.closePath(),t.fill();const r=t.createRadialGradient(108,64,5,108,64,30);r.addColorStop(0,"#555"),r.addColorStop(1,"#111"),t.fillStyle=r,t.beginPath(),t.moveTo(100,34),t.quadraticCurveTo(135,44,127,64),t.quadraticCurveTo(135,84,100,94),t.closePath(),t.fill();const s=t.createLinearGradient(12,30,12,100);s.addColorStop(0,"#ffd54f"),s.addColorStop(.5,"#ff8f00"),s.addColorStop(1,"#e65100"),t.fillStyle=s,t.fillRect(12,34,14,60),t.fillStyle="rgba(255,255,255,0.2)",t.fillRect(12,34,14,10),t.fillStyle="#fff",t.beginPath(),t.ellipse(50,34,14,5,0,0,Math.PI*2),t.fill(),t.beginPath(),t.ellipse(50,94,14,5,0,0,Math.PI*2),t.fill(),t.fillStyle="#fff",t.beginPath(),t.ellipse(82,58,13,15,.1,0,Math.PI*2),t.fill(),t.fillStyle="#111",t.beginPath(),t.arc(86,58,7,0,Math.PI*2),t.fill(),t.fillStyle="#fff",t.beginPath(),t.arc(89,54,3,0,Math.PI*2),t.fill(),t.fillStyle="#222",t.beginPath(),t.moveTo(68,44),t.lineTo(96,40),t.lineTo(96,46),t.lineTo(68,50),t.closePath(),t.fill(),t.fillStyle="#333",t.beginPath(),t.moveTo(74,72),t.quadraticCurveTo(85,82,96,72),t.quadraticCurveTo(85,78,74,72),t.closePath(),t.fill();const o=t.createRadialGradient(5,64,2,5,64,18);o.addColorStop(0,"#fff9c4"),o.addColorStop(.3,"#ff9800"),o.addColorStop(.7,"#f44336"),o.addColorStop(1,"rgba(244,67,54,0)"),t.fillStyle=o,t.beginPath(),t.ellipse(5,64,12,22,0,0,Math.PI*2),t.fill(),t.fillStyle="rgba(255,255,255,0.08)",t.fillRect(30,34,60,15);const a=new Qe(e);return a.magFilter=je,a.colorSpace=Ze,a}function C0(){const e=document.createElement("canvas");e.width=128,e.height=128;const t=e.getContext("2d");t.clearRect(0,0,128,128);const i=t.createLinearGradient(20,0,108,0);i.addColorStop(0,"#2c2c2c"),i.addColorStop(.5,"#444"),i.addColorStop(1,"#2c2c2c"),t.fillStyle=i,t.fillRect(20,8,88,120);const r=t.createRadialGradient(64,20,5,64,20,30);r.addColorStop(0,"#111"),r.addColorStop(1,"#333"),t.fillStyle=r,t.beginPath(),t.ellipse(64,18,34,14,0,0,Math.PI*2),t.fill(),t.fillStyle="#ddd",t.beginPath(),t.ellipse(64,65,20,18,0,0,Math.PI*2),t.fill(),t.fillStyle="#2c2c2c",t.beginPath(),t.arc(56,62,5,0,Math.PI*2),t.fill(),t.beginPath(),t.arc(72,62,5,0,Math.PI*2),t.fill(),t.fillRect(58,74,4,6),t.fillRect(64,74,4,6),t.fillRect(70,74,4,6),t.fillStyle="#555",t.fillRect(20,40,88,6),t.fillRect(20,90,88,6),t.fillStyle="#666",[26,46,80,100].forEach(o=>{t.beginPath(),t.arc(o,43,3,0,Math.PI*2),t.fill(),t.beginPath(),t.arc(o,93,3,0,Math.PI*2),t.fill()}),t.strokeStyle="#555",t.lineWidth=2,t.strokeRect(20,8,88,120);const s=new Qe(e);return s.magFilter=je,s.colorSpace=Ze,s}function P0(){const e=document.createElement("canvas");e.width=128,e.height=128;const t=e.getContext("2d");t.clearRect(0,0,128,128);const i=t.createRadialGradient(64,100,5,64,100,55);i.addColorStop(0,"#6b3a1f"),i.addColorStop(.6,"#5a3420"),i.addColorStop(1,"rgba(62,31,14,0)"),t.fillStyle=i,t.beginPath(),t.ellipse(64,100,55,20,0,0,Math.PI*2),t.fill();const r=new Qe(t.canvas);return r.colorSpace=Ze,r}const L0=E0(),D0=T0(),Cc=b0(),Pc=A0(),I0=w0(),U0=R0(),N0=C0(),Va=P0(),F0=new Oe(ge.playerSize,ge.playerSize),O0=new Oe(ge.blockSize,ge.blockSize),B0=new Oe(ge.playerSize*1.15,ge.playerSize*1.15),z0=new Oe(ge.playerSize*1.2,ge.playerSize*1.2),ct=ge.blockSize;function $t(n,e,t,i){i=i||6;const r=ge.playerSize*1,s=new Ie({map:L0,transparent:!0,alphaTest:.3,side:We}),o=new Ue(F0,s),a=e*ct,c=t*ct;o.position.set(a,c,.12),o.castShadow=!1,n.add(o),Gt.push({type:"goomba",mesh:o,x:a,y:c,velX:-.06,velY:0,width:r*.8,height:r*.8,alive:!0,deathTimer:0,patrolLeft:a-i*ct,patrolRight:a+i*ct,groundY:c})}function Yt(n,e,t){const i=ct*1,r=ct*1,s=new Ie({map:D0,transparent:!0,alphaTest:.2,side:We}),o=new Ue(O0,s);o.position.set(e*ct,t*ct,.12),o.castShadow=!1,n.add(o),Gt.push({type:"spike",mesh:o,x:e*ct,y:t*ct,width:i*.7,height:r*.7,alive:!0})}function Jt(n,e,t,i){i=i||5;const r=ge.playerSize*1.15,s=new Ie({map:Cc,transparent:!0,alphaTest:.3,side:We}),o=new Ue(B0,s),a=e*ct,c=t*ct;o.position.set(a,c,.12),o.castShadow=!1,n.add(o),Gt.push({type:"koopa",mesh:o,x:a,y:c,velX:-.09,velY:0,width:r*.75,height:r*.85,alive:!0,deathTimer:0,patrolLeft:a-i*ct,patrolRight:a+i*ct,groundY:c,isShell:!1,shellTimer:0})}function En(n,e,t,i){i=i||6;const r=ge.playerSize*1.2,s=new Ie({map:I0,transparent:!0,alphaTest:.3,side:We}),o=new Ue(z0,s),a=e*ct,c=t*ct;o.position.set(a,c,.14),o.castShadow=!1,n.add(o),Gt.push({type:"paragoomba",mesh:o,x:a,y:c,baseY:c,velX:-.07,velY:0,width:r*.65,height:r*.65,alive:!0,deathTimer:0,patrolLeft:a-i*ct,patrolRight:a+i*ct,groundY:c,flyPhase:Math.random()*Math.PI*2,swoopAmplitude:2.5+Math.random()*1.5,swoopFreq:1.8+Math.random()*.8})}const xa=[];function Yr(n,e,t){const i=ct*1,r=ct*1.5,s=new Oe(i,r),o=new Ie({map:N0,transparent:!0,alphaTest:.2,side:We}),a=new Ue(s,o);a.position.set(e*ct,t*ct+r*.15,.1),a.castShadow=!1,n.add(a),xa.push({mesh:a,x:e*ct,y:t*ct+r*.5,fireTimer:2+Math.random()*2,flashTimer:0,fireInterval:3.5+Math.random()*1.5,lastPlayerX:0})}function G0(n,e,t,i){const r=ge.playerSize*1.1,s=new Oe(r*1.4,r),o=new Ie({map:U0,transparent:!0,alphaTest:.3,side:We}),a=new Ue(s,o);a.position.set(e,t,.13),a.castShadow=!1,i>0&&(a.scale.x=-1),n.add(a),Gt.push({type:"bulletbill",mesh:a,x:e,y:t,velX:i*.18,velY:0,width:r*1,height:r*.7,alive:!0,deathTimer:0,spawnX:e})}function H0(n,e,t,i){const r=n,s=i*60;ds=i;for(let o=0;o<xa.length;o++){const a=xa[o];if(!(t!==void 0&&Math.abs(a.x-t)>Ml)&&(a.flashTimer>0&&(a.flashTimer-=i,a.flashTimer<=0&&a.mesh.material.color.setHex(16777215)),a.fireTimer-=i,a.fireTimer<=0)){a.fireTimer=a.fireInterval;const c=t!==void 0&&t>a.x?1:-1;G0(e,a.x,a.y,c),a.mesh.material.color.setHex(16737792),a.flashTimer=.15}}for(let o=0;o<Gt.length;o++){const a=Gt[o];if(!a.alive){if((a.type==="goomba"||a.type==="paragoomba")&&a.deathTimer>0&&(a.deathTimer-=i,a.deathTimer<=0?(e.remove(a.mesh),a.mesh.geometry.dispose(),a.mesh.material.dispose(),a.removed=!0):(a.mesh.scale.y=Math.max(.05,a.deathTimer/.4),a.mesh.position.y=a.groundY-(1-a.deathTimer/.4)*a.height*.3)),a.type==="koopa"&&a.deathTimer>0&&(a.deathTimer-=i,a.deathTimer<=0?(e.remove(a.mesh),a.mesh.geometry.dispose(),a.mesh.material.dispose(),a.removed=!0):a.isShell||(a.mesh.scale.y=Math.max(.05,a.deathTimer/.4),a.mesh.position.y=a.groundY-(1-a.deathTimer/.4)*a.height*.3)),a.type==="bulletbill"&&a.deathTimer>0){a.deathTimer-=i;const h=a.deathTimer/.3;a.mesh.scale.set(1+(1-h)*2,1+(1-h)*2,1),a.mesh.material.opacity=h,a.deathTimer<=0&&(e.remove(a.mesh),a.mesh.geometry.dispose(),a.mesh.material.dispose(),a.removed=!0)}continue}const c=a.type==="spike"?a.mesh.position.x:a.x;if(t!==void 0&&Math.abs(c-t)>Ml){a.mesh.visible=!1;continue}if(a.mesh.visible=!0,a.type==="goomba"){a.velY+=ge.gravity*s,a.velY<ge.maxFallSpeed&&(a.velY=ge.maxFallSpeed),a.x+=a.velX*s,a.y+=a.velY*s;const h=a.width/2,d=a.y-a.height/2,f=a.y+a.height/2,l=a.x-h,m=a.x+h,g=lr(a.x,a.y,h+1,a.height/2+1);for(let _=0;_<g.length;_++){const p=g[_],u=p.x-p.width/2,T=p.x+p.width/2,M=p.y-p.height/2,b=p.y+p.height/2;m>u&&l<T&&f>M&&d<b&&a.velY<=0&&(a.y=b+a.height/2,a.velY=0,a.groundY=a.y)}(a.x<=a.patrolLeft||a.x>=a.patrolRight)&&(a.velX*=-1),a.mesh.scale.x=a.velX>0?-1:1,a.mesh.position.set(a.x,a.y+Math.abs(Math.sin(r*8+a.x))*.06,.12),a.y<-10&&(a.alive=!1,a.removed=!0,e.remove(a.mesh))}else if(a.type==="spike")a.mesh.material.opacity=.85+.15*Math.abs(Math.sin(r*3+a.x)),a.mesh.position.y=a.y+Math.sin(r*2)*.04;else if(a.type==="koopa")if(a.isShell){a.x+=a.velX*s,a.velY+=ge.gravity*s,a.velY<ge.maxFallSpeed&&(a.velY=ge.maxFallSpeed),a.y+=a.velY*s;const h=lr(a.x,a.y,a.width/2+1,a.height/2+1);for(let d=0;d<h.length;d++){const f=h[d],l=f.x-f.width/2,m=f.x+f.width/2,g=f.y-f.height/2,_=f.y+f.height/2,p=a.x-a.width/2,u=a.x+a.width/2,T=a.y-a.height/2,M=a.y+a.height/2;if(u>l&&p<m&&M>g&&T<_){a.velY<=0&&(a.y=_+a.height/2,a.velY=0);const b=u-l,L=m-p;Math.min(b,L)<a.height*.5&&(a.velX*=-1)}}if(a.shellTimer-=i,a.shellTimer<=0){a.isShell=!1,a.velX=a.velX>0?-.09:.09,a.mesh.material.map=Cc,a.mesh.material.needsUpdate=!0;const d=ge.playerSize*1.15;a.mesh.geometry.dispose(),a.mesh.geometry=new Oe(d,d)}a.mesh.rotation.z+=a.velX*5*s,a.mesh.position.set(a.x,a.y,.12),a.y<-10&&(a.alive=!1,a.removed=!0,e.remove(a.mesh))}else{a.velY+=ge.gravity*s,a.velY<ge.maxFallSpeed&&(a.velY=ge.maxFallSpeed),a.x+=a.velX*s,a.y+=a.velY*s;const h=lr(a.x,a.y,a.width/2+1,a.height/2+1);for(let d=0;d<h.length;d++){const f=h[d],l=f.x-f.width/2,m=f.x+f.width/2,g=f.y-f.height/2,_=f.y+f.height/2,p=a.x-a.width/2,u=a.x+a.width/2,T=a.y-a.height/2,M=a.y+a.height/2;u>l&&p<m&&M>g&&T<_&&a.velY<=0&&(a.y=_+a.height/2,a.velY=0,a.groundY=a.y)}(a.x<=a.patrolLeft||a.x>=a.patrolRight)&&(a.velX*=-1),a.mesh.scale.x=a.velX>0?-1:1,a.mesh.position.set(a.x,a.y+Math.abs(Math.sin(r*10+a.x*2))*.08,.12),a.y<-10&&(a.alive=!1,a.removed=!0,e.remove(a.mesh))}else if(a.type==="paragoomba"){a.flyPhase+=i*a.swoopFreq,a.x+=a.velX*s,a.y=a.baseY+Math.sin(a.flyPhase)*a.swoopAmplitude,(a.x<=a.patrolLeft||a.x>=a.patrolRight)&&(a.velX*=-1),a.mesh.scale.x=a.velX>0?-1:1;const h=1+Math.sin(r*14+a.x)*.06;a.mesh.scale.y=h,a.mesh.position.set(a.x,a.y,.14),a.y<-10&&(a.alive=!1,a.removed=!0,e.remove(a.mesh))}else a.type==="bulletbill"&&(a.x+=a.velX*s,a.mesh.position.set(a.x,a.y,.13),a.mesh.material.opacity=.85+.15*Math.abs(Math.sin(r*12+a.x)),Math.abs(a.x-a.spawnX)>60&&(a.alive=!1,a.removed=!0,e.remove(a.mesh),a.mesh.geometry.dispose(),a.mesh.material.dispose()))}for(let o=Gt.length-1;o>=0;o--)Gt[o].removed&&Gt.splice(o,1);Y0(e)}function Sl(n,e,t,i){if(hi>0)return hi-=ds,{hit:!1,stomped:!1,bounce:!1};const r=ge.playerSize/2,s=n-r,o=n+r,a=e-r,c=e+r;for(const h of Gt){if(!h.alive)continue;const d=h.type==="spike"?h.mesh.position.x:h.x,f=h.type==="spike"?h.mesh.position.y:h.y,l=d-h.width/2,m=d+h.width/2,g=f-h.height/2,_=f+h.height/2;if(o>l&&s<m&&c>g&&a<_){if(h.type==="goomba")return t<0&&a>g+h.height*.2?(k0(h,i),{hit:!1,stomped:!0,bounce:!0}):tr();if(h.type==="spike")return tr();if(h.type==="koopa")return t<0&&a>g+h.height*.2?h.isShell?Math.abs(h.velX)>.1?(h.velX=0,{hit:!1,stomped:!0,bounce:!0}):(h.velX=n<h.x?.25:-.25,{hit:!1,stomped:!0,bounce:!0}):(V0(h),{hit:!1,stomped:!0,bounce:!0}):h.isShell&&Math.abs(h.velX)<.01?(h.velX=n<h.x?.25:-.25,hi=.3,{hit:!1,stomped:!1,bounce:!1}):tr();if(h.type==="paragoomba")return t<0&&a>g+h.height*.15?(W0(h,i),{hit:!1,stomped:!0,bounce:!0}):tr();if(h.type==="bulletbill")return t<0&&a>g+h.height*.25?(X0(h,i),{hit:!1,stomped:!0,bounce:!0}):tr()}}return{hit:!1,stomped:!1,bounce:!1}}function k0(n,e){n.alive=!1,n.deathTimer=.4,n.mesh.material.map=Va,n.mesh.material.needsUpdate=!0,zn(e,n.x,n.y)}function V0(n){n.isShell=!0,n.shellTimer=8,n.velX=0,n.mesh.material.map=Pc,n.mesh.material.needsUpdate=!0;const e=ge.playerSize*.8;n.mesh.geometry.dispose(),n.mesh.geometry=new Oe(e,e*.7),n.width=e*.7,n.height=e*.6}function W0(n,e){n.alive=!1,n.deathTimer=.4,n.mesh.material.map=Va,n.mesh.material.needsUpdate=!0,zn(e,n.x,n.y)}function X0(n,e){n.alive=!1,n.deathTimer=.3,n.mesh.material.transparent=!0,zn(e,n.x,n.y,"#ff6600"),zn(e,n.x,n.y,"#ffcc00")}function tr(){return gr--,hi=1.5,{hit:!0,stomped:!1,bounce:!1,lives:gr}}function zn(n,e,t,i){for(let r=0;r<6;r++){const s=.15+Math.random()*.2,o=new Oe(s,s);let a;i?a=new we(i):a=new we().setHSL(.07,.6,.3+Math.random()*.3);const c=new Ie({color:a,transparent:!0,opacity:1,depthWrite:!1,side:We}),h=new Ue(o,c);h.position.set(e,t,.2),n.add(h);const d=r/6*Math.PI*2+Math.random()*.5;jr.push({mesh:h,life:.6,vx:Math.cos(d)*(.05+Math.random()*.08),vy:Math.sin(d)*.06+.08})}}function Y0(n){const e=ds*60;for(let t=jr.length-1;t>=0;t--){const i=jr[t];i.life-=ds,i.mesh.position.x+=i.vx*e,i.mesh.position.y+=i.vy*e,i.vy-=.004*e,i.mesh.material.opacity=Math.max(0,i.life/.6);const r=i.life/.6;i.mesh.scale.set(r,r,1),i.life<=0&&(n.remove(i.mesh),i.mesh.geometry.dispose(),i.mesh.material.dispose(),jr.splice(t,1))}}function q0(){return hi}function na(n,e){if(n.alive)if(n.type==="goomba"||n.type==="paragoomba")n.alive=!1,n.deathTimer=.4,n.mesh.material.map=Va,n.mesh.material.needsUpdate=!0,zn(e,n.x,n.y,"#ff6600");else if(n.type==="koopa")if(n.isShell)n.alive=!1,n.deathTimer=.3,zn(e,n.x,n.y,"#4caf50");else{n.isShell=!0,n.shellTimer=8,n.velX=0,n.mesh.material.map=Pc,n.mesh.material.needsUpdate=!0;const t=ge.playerSize*.8;n.mesh.geometry.dispose(),n.mesh.geometry=new Oe(t,t*.7),n.width=t*.7,n.height=t*.6}else n.type==="bulletbill"&&(n.alive=!1,n.deathTimer=.3,n.mesh.material.transparent=!0,zn(e,n.x,n.y,"#ff6600"),zn(e,n.x,n.y,"#ffcc00"))}const si=[],Wn=[];let Wa=!1,ar=0,fs=0,us=0;const K0=30,Z0=10,j0=12;let Lc=1/60,Dc=1;function Xa(){return Wa&&ar>0}function $r(){return fs}function Ma(){return us}function $0(){const e=document.createElement("canvas");e.width=128,e.height=128;const t=e.getContext("2d");t.clearRect(0,0,128,128);const i=t.createLinearGradient(60,72,68,120);i.addColorStop(0,"#4caf50"),i.addColorStop(1,"#2e7d32"),t.fillStyle=i,t.fillRect(58,72,12,48),t.fillStyle="#43a047",t.beginPath(),t.ellipse(50,90,14,6,-.4,0,Math.PI*2),t.fill(),t.fillStyle="#388e3c",t.beginPath(),t.ellipse(78,96,14,6,.4,0,Math.PI*2),t.fill(),t.fillStyle="#fff",t.beginPath(),t.arc(64,44,16,0,Math.PI*2),t.fill(),t.fillStyle="#111",t.beginPath(),t.arc(58,42,3.5,0,Math.PI*2),t.fill(),t.beginPath(),t.arc(70,42,3.5,0,Math.PI*2),t.fill(),t.fillStyle="#fff",t.beginPath(),t.arc(59,40,1.5,0,Math.PI*2),t.fill(),t.beginPath(),t.arc(71,40,1.5,0,Math.PI*2),t.fill();const r=["#ff5722","#ff9800","#ff5722","#ff9800","#ff5722"];[0,1.256,2.513,3.769,5.026].forEach((h,d)=>{const f=64+Math.cos(h)*24,l=44+Math.sin(h)*24,m=t.createRadialGradient(f,l,2,f,l,14);m.addColorStop(0,"#ffeb3b"),m.addColorStop(.5,r[d]),m.addColorStop(1,"#d32f2f"),t.fillStyle=m,t.beginPath(),t.ellipse(f,l,14,11,h,0,Math.PI*2),t.fill()});const o=t.createRadialGradient(64,44,2,64,44,16);o.addColorStop(0,"#fff9c4"),o.addColorStop(1,"#fff"),t.fillStyle=o,t.beginPath(),t.arc(64,44,14,0,Math.PI*2),t.fill(),t.fillStyle="#111",t.beginPath(),t.arc(58,42,3,0,Math.PI*2),t.fill(),t.beginPath(),t.arc(70,42,3,0,Math.PI*2),t.fill(),t.fillStyle="#fff",t.beginPath(),t.arc(59,40,1.2,0,Math.PI*2),t.fill(),t.beginPath(),t.arc(71,40,1.2,0,Math.PI*2),t.fill();const a=t.createRadialGradient(64,44,10,64,44,50);a.addColorStop(0,"rgba(255,152,0,0.15)"),a.addColorStop(1,"rgba(255,87,34,0)"),t.fillStyle=a,t.fillRect(0,0,128,128);const c=new Qe(e);return c.magFilter=je,c.colorSpace=Ze,c.generateMipmaps=!1,c.minFilter=$e,c}function J0(){const e=document.createElement("canvas");e.width=128,e.height=128;const t=e.getContext("2d");t.clearRect(0,0,128,128);const i=t.createRadialGradient(64,64,5,64,64,60);i.addColorStop(0,"rgba(255,235,59,0.5)"),i.addColorStop(.5,"rgba(255,193,7,0.2)"),i.addColorStop(1,"rgba(255,152,0,0)"),t.fillStyle=i,t.fillRect(0,0,128,128),t.save(),t.translate(64,64),t.beginPath();const r=5,s=42,o=18;for(let h=0;h<r*2;h++){const d=h*Math.PI/r-Math.PI/2,f=h%2===0?s:o;h===0?t.moveTo(Math.cos(d)*f,Math.sin(d)*f):t.lineTo(Math.cos(d)*f,Math.sin(d)*f)}t.closePath();const a=t.createRadialGradient(0,-10,5,0,0,42);a.addColorStop(0,"#fff9c4"),a.addColorStop(.3,"#ffeb3b"),a.addColorStop(.6,"#ffc107"),a.addColorStop(1,"#ff8f00"),t.fillStyle=a,t.fill(),t.strokeStyle="#e65100",t.lineWidth=2.5,t.stroke(),t.restore(),t.fillStyle="#111",t.beginPath(),t.arc(56,58,4,0,Math.PI*2),t.fill(),t.beginPath(),t.arc(72,58,4,0,Math.PI*2),t.fill(),t.fillStyle="#fff",t.beginPath(),t.arc(57,56,1.5,0,Math.PI*2),t.fill(),t.beginPath(),t.arc(73,56,1.5,0,Math.PI*2),t.fill(),t.strokeStyle="#111",t.lineWidth=2,t.beginPath(),t.arc(64,64,8,.2,Math.PI-.2),t.stroke();const c=new Qe(e);return c.magFilter=je,c.colorSpace=Ze,c.generateMipmaps=!1,c.minFilter=$e,c}function Q0(){const e=document.createElement("canvas");e.width=128,e.height=128;const t=e.getContext("2d");t.clearRect(0,0,128,128);const i=t.createRadialGradient(64,64,5,64,64,55);i.addColorStop(0,"rgba(244,67,54,0.3)"),i.addColorStop(1,"rgba(244,67,54,0)"),t.fillStyle=i,t.fillRect(0,0,128,128),t.save(),t.translate(64,68),t.beginPath(),t.moveTo(0,25),t.bezierCurveTo(-5,15,-40,0,-40,-20),t.bezierCurveTo(-40,-38,-20,-44,0,-28),t.bezierCurveTo(20,-44,40,-38,40,-20),t.bezierCurveTo(40,0,5,15,0,25),t.closePath();const r=t.createRadialGradient(-10,-20,5,0,-10,45);r.addColorStop(0,"#ff8a80"),r.addColorStop(.3,"#f44336"),r.addColorStop(.7,"#d32f2f"),r.addColorStop(1,"#b71c1c"),t.fillStyle=r,t.fill(),t.strokeStyle="#b71c1c",t.lineWidth=2,t.stroke(),t.restore(),t.fillStyle="rgba(255,255,255,0.4)",t.beginPath(),t.ellipse(48,46,10,8,-.5,0,Math.PI*2),t.fill();const s=new Qe(e);return s.magFilter=je,s.colorSpace=Ze,s.generateMipmaps=!1,s.minFilter=$e,s}function eg(){const e=document.createElement("canvas");e.width=128,e.height=128;const t=e.getContext("2d");t.clearRect(0,0,128,128);const i=t.createLinearGradient(44,70,84,115);i.addColorStop(0,"#fff9c4"),i.addColorStop(1,"#ffe082"),t.fillStyle=i,t.beginPath(),t.moveTo(44,70),t.lineTo(40,115),t.lineTo(88,115),t.lineTo(84,70),t.closePath(),t.fill();const r=t.createRadialGradient(64,35,5,64,45,50);r.addColorStop(0,"#7b1fa2"),r.addColorStop(.5,"#6a1b9a"),r.addColorStop(1,"#4a148c"),t.fillStyle=r,t.beginPath(),t.ellipse(64,45,52,38,0,Math.PI,Math.PI*2),t.fill(),t.beginPath(),t.ellipse(64,45,52,10,0,0,Math.PI),t.fillStyle="#4a148c",t.fill(),t.fillStyle="#e1bee7",t.beginPath(),t.ellipse(40,30,14,12,-.2,0,Math.PI*2),t.fill(),t.beginPath(),t.ellipse(80,28,12,10,.2,0,Math.PI*2),t.fill(),t.beginPath(),t.ellipse(64,18,10,9,0,0,Math.PI*2),t.fill(),t.fillStyle="#fff",t.beginPath(),t.ellipse(52,62,10,12,0,0,Math.PI*2),t.fill(),t.beginPath(),t.ellipse(76,62,10,12,0,0,Math.PI*2),t.fill(),t.fillStyle="#111",t.beginPath(),t.arc(55,64,5,0,Math.PI*2),t.fill(),t.beginPath(),t.arc(73,64,5,0,Math.PI*2),t.fill();const s=t.createRadialGradient(64,50,10,64,50,55);s.addColorStop(0,"rgba(156,39,176,0.15)"),s.addColorStop(1,"rgba(156,39,176,0)"),t.fillStyle=s,t.fillRect(0,0,128,128);const o=new Qe(e);return o.magFilter=je,o.colorSpace=Ze,o.generateMipmaps=!1,o.minFilter=$e,o}const tg=$0(),ng=J0(),ig=Q0(),rg=eg();function sg(n){const e=Math.random();return n==="M"?e<.45?"heart":e<.75?"coin_burst":"fire_flower":n==="N"?e<.45?"fire_flower":e<.8?"star":"heart":e<.35?"mega_mushroom":e<.65?"star":e<.85?"fire_flower":"coin_burst"}function ag(n,e,t,i){const r=sg(i||"M");if(r==="coin_burst"){for(let d=0;d<5;d++){const f=e+(Math.random()-.5)*4,l=t+1.5+Math.random()*2;wc(n,f,l)}nr(n,e,t+1,"💰 COINS!","#ffd700");return}let s,o;r==="fire_flower"?(s=tg,o=1):r==="star"?(s=ng,o=1):r==="heart"?(s=ig,o=.9):r==="mega_mushroom"&&(s=rg,o=1.1);const a=new Oe(o,o),c=new Ie({map:s,transparent:!0,alphaTest:.2,side:We}),h=new Ue(a,c);h.position.set(e,t+.5,.18),n.add(h),si.push({type:r,mesh:h,x:e,y:t+.5,velY:.15,velX:0,baseY:t,alive:!0,popPhase:0,collected:!1,bobPhase:Math.random()*Math.PI*2})}function og(n,e,t){const i=n,r=t*60;Lc=t,Dc=r;for(let s=0;s<si.length;s++){const o=si[s];if(!o.alive)continue;if(o.popPhase<1){o.popPhase+=.03*r,o.y=o.baseY+o.popPhase*2.5,o.mesh.position.y=o.y,o.mesh.material.opacity=Math.min(1,o.popPhase*2);const c=Math.min(1,o.popPhase*1.5);o.mesh.scale.set(c,c,1);continue}o.bobPhase+=.04*r,o.mesh.position.y=o.y+Math.sin(o.bobPhase)*.15;const a=1+Math.sin(i*3+o.x)*.05;o.mesh.scale.set(a,a,1),o.type==="star"&&(o.mesh.rotation.z=Math.sin(i*2)*.15)}ar>0&&(ar-=t),ar<=0&&(Wa=!1),fs>0&&(fs-=t),us>0&&(us-=t),cg(e)}function lg(n,e,t){const i=ge.playerSize*.7;let r={collected:null,addLife:!1,starPower:!1,megaPower:!1};for(const s of si){if(!s.alive||s.popPhase<1)continue;const o=n-s.mesh.position.x,a=e-s.mesh.position.y;if(Math.sqrt(o*o+a*a)<i){s.alive=!1,t.remove(s.mesh),s.mesh.geometry.dispose(),s.mesh.material.dispose(),s.type==="fire_flower"?(Wa=!0,ar=K0,nr(t,s.x,s.y+.5,"🔥 FIRE POWER!","#ff5722"),qr(t,s.x,s.y,"#ff5722"),r.collected="fire_flower"):s.type==="star"?(fs=Z0,nr(t,s.x,s.y+.5,"⭐ STAR POWER!","#ffc107"),qr(t,s.x,s.y,"#ffd700"),r.collected="star",r.starPower=!0):s.type==="heart"?(nr(t,s.x,s.y+.5,"❤️ +1 LIFE!","#f44336"),qr(t,s.x,s.y,"#f44336"),r.collected="heart",r.addLife=!0):s.type==="mega_mushroom"&&(us=j0,nr(t,s.x,s.y+.5,"🍄 MEGA POWER!","#9c27b0"),qr(t,s.x,s.y,"#9c27b0"),r.collected="mega_mushroom",r.megaPower=!0);break}}for(let s=si.length-1;s>=0;s--)si[s].alive||si.splice(s,1);return r}function nr(n,e,t,i,r){const s=document.createElement("canvas");s.width=512,s.height=64;const o=s.getContext("2d");o.clearRect(0,0,512,64),o.font='bold 36px "Press Start 2P", monospace',o.textAlign="center",o.strokeStyle="#000",o.lineWidth=4,o.strokeText(i,256,44),o.fillStyle=r,o.fillText(i,256,44);const a=new Qe(s);a.colorSpace=Ze;const c=new Oe(4,.5),h=new Ie({map:a,transparent:!0,opacity:1,depthWrite:!1,side:We}),d=new Ue(c,h);d.position.set(e,t+1,.3),n.add(d),Wn.push({mesh:d,life:2,vy:.03})}function cg(n){for(let e=Wn.length-1;e>=0;e--){const t=Wn[e];t.life-=Lc,t.mesh.position.y+=t.vy*Dc,t.mesh.material.opacity=Math.max(0,t.life/2),t.life<=0&&(n.remove(t.mesh),t.mesh.geometry.dispose(),t.mesh.material.dispose(),Wn.splice(e,1))}}function qr(n,e,t,i){for(let r=0;r<6;r++){const s=.1+Math.random()*.15,o=new Oe(s,s),a=new Ie({color:new we(i),transparent:!0,opacity:1,depthWrite:!1,side:We,blending:Tt}),c=new Ue(o,a);c.position.set(e,t,.25),n.add(c);const h=r/6*Math.PI*2;Wn.push({mesh:c,life:.5,vy:Math.sin(h)*.08+.04,vx:Math.cos(h)*.06})}}function hg(n,e){const t=e*60;for(let i=Wn.length-1;i>=0;i--){const r=Wn[i];if(r.life-=e,r.mesh.position.y+=(r.vy||0)*t,r.mesh.position.x+=(r.vx||0)*t,r.vy&&r.vx&&(r.vy-=.002*t),r.mesh.material.opacity=Math.max(0,Math.min(1,r.life/.5)),r.vx){const s=Math.max(0,r.life/.5);r.mesh.scale.set(s,s,1)}r.life<=0&&(n.remove(r.mesh),r.mesh.geometry.dispose(),r.mesh.material.dispose(),Wn.splice(i,1))}}const Ic=[],or=[];let Uc=0;const Gn=4,Jr=new Map;function Nc(n,e){return n+","+e}function dg(n){const e=n.width/2,t=n.height/2,i=Math.floor((n.x-e)/Gn),r=Math.floor((n.x+e)/Gn),s=Math.floor((n.y-t)/Gn),o=Math.floor((n.y+t)/Gn);for(let a=i;a<=r;a++)for(let c=s;c<=o;c++){const h=Nc(a,c);Jr.has(h)||Jr.set(h,[]),Jr.get(h).push(n)}}function lr(n,e,t,i){t=t||2,i=i||2;const r=Math.floor((n-t)/Gn),s=Math.floor((n+t)/Gn),o=Math.floor((e-i)/Gn),a=Math.floor((e+i)/Gn),c=[],h=new Set;for(let d=r;d<=s;d++)for(let f=o;f<=a;f++){const l=Jr.get(Nc(d,f));if(l)for(let m=0;m<l.length;m++){const g=l[m];h.has(g)||(h.add(g),c.push(g))}}return c}let Sa={};function fg(){Sa={G:new Ie({map:za}),B:new Ie({map:Ga}),C:new Ie({map:Ha}),P:new Ie({map:ka}),M:new Ie({map:Sc}),N:new Ie({map:yc}),O:new Ie({map:Ec})}}const fn=ge.blockSize;function De(n,e,t,i,r){const s=Sa[r]||Sa.G,o=i*fn,a=new qi(o,fn,fn);if("GBCP".includes(r)){const d=a.attributes.uv;for(let f=0;f<d.count;f++)d.setX(f,d.getX(f)*i)}const c=new Ue(a,s);c.position.set(e*fn+o/2-fn/2,t*fn,0),c.castShadow=!1,c.receiveShadow=!1,n.add(c),"MNO".includes(r)&&or.push({mesh:c,baseY:t*fn,hit:!1,bounceTime:0});const h={x:c.position.x,y:c.position.y,width:o,height:fn,type:r,ref:"MNO".includes(r)?or[or.length-1]:null};Ic.push(h),dg(h)}function Me(n,e,t,i){De(n,e,t,1,i)}function Qt(n,e,t){De(n,e,0,t,"G")}function Un(n,e,t){for(let i=1;i<=t;i++)Me(n,e,i,"C"),Me(n,e+1,i,"C")}function ug(n,e,t,i){i=i||"B";for(let r=0;r<t;r++)for(let s=1;s<=r+1;s++)Me(n,e+r,s,i)}function un(n,e,t){wc(n,e*fn,t*fn)}function Bt(n,e,t,i){for(let r=0;r<i;r++)un(n,e+r,t)}function qt(n,e,t,i,r){const s=i/2;for(let o=0;o<=i;o++){const a=(o-s)/s;un(n,e+o,t+r*(1-a*a))}}function Di(n,e,t,i){for(let r=0;r<i;r++)un(n,e,t+r)}function pg(n){fg(),Qt(n,0,30),Bt(n,3,1.5,5),De(n,10,4,1,"B"),Me(n,11,4,"M"),De(n,12,4,2,"B"),Me(n,14,4,"M"),Me(n,15,4,"B"),un(n,11,5.5),un(n,14,5.5),qt(n,18,1.5,4,2),Me(n,25,1,"B"),Me(n,26,1,"B"),Me(n,26,2,"B"),un(n,25,2.5),un(n,26,3.5),Qt(n,30,3),Qt(n,36,24),qt(n,31,1.5,4,2.5),De(n,38,4,2,"B"),Me(n,40,4,"N"),De(n,41,4,3,"B"),Me(n,44,4,"M"),De(n,45,4,2,"B"),Bt(n,39,5.5,4),Un(n,50,2),Di(n,50,3.5,2),Di(n,51,3.5,2),De(n,55,3,4,"P"),Bt(n,55,4.5,4),Qt(n,60,6),Qt(n,69,8),Qt(n,80,15),qt(n,64,1.5,4,2.5),De(n,67,3,3,"P"),Bt(n,67,4.5,3),qt(n,76,1.5,4,2.5),De(n,70,4,2,"B"),Me(n,72,4,"O"),De(n,73,4,2,"B"),Me(n,75,4,"M"),Un(n,83,3),De(n,87,2,3,"B"),De(n,87,5,5,"C"),Bt(n,87,6.5,5),Me(n,89,8,"N"),un(n,89,9.5),Qt(n,95,35),Un(n,98,2),Un(n,104,3),Un(n,110,4),Un(n,116,3),Un(n,122,2),qt(n,100,1.5,3,2.5),qt(n,106,1.5,3,3.5),qt(n,112,1.5,3,3.5),qt(n,118,1.5,3,2.5),De(n,101,6,2,"B"),Me(n,103,6,"M"),De(n,107,6,2,"B"),Me(n,109,6,"M"),De(n,113,6,2,"B"),Qt(n,130,8),Qt(n,142,8),Qt(n,154,14),De(n,138,3,3,"P"),De(n,150,3,3,"C"),qt(n,136,1.5,6,3),qt(n,148,1.5,6,3),De(n,133,4,2,"B"),Me(n,135,4,"M"),Me(n,136,4,"N"),De(n,137,4,2,"B"),De(n,144,4,2,"B"),Me(n,146,4,"O"),De(n,147,4,3,"B"),Bt(n,156,1.5,8),Bt(n,157,2.5,6),Bt(n,158,3.5,4),De(n,160,1,4,"B"),De(n,160,2,4,"B"),De(n,161,3,2,"B"),Me(n,161,4,"M"),un(n,161,5.5),Qt(n,168,27),Un(n,171,2),qt(n,173,1.5,4,2.5),De(n,178,4,3,"B"),Me(n,181,4,"M"),De(n,182,4,2,"B"),Bt(n,176,1.5,3),De(n,186,4,2,"B"),Me(n,188,4,"N"),De(n,189,4,2,"B"),Bt(n,186,5.5,5),Qt(n,195,50),ug(n,196,6,"P");for(let e=0;e<6;e++)un(n,196+e,e+2.5);for(let e=1;e<=8;e++)Me(n,206,e,"P");for(let e=1;e<=8;e++)Me(n,207,e,"P");for(let e=1;e<=8;e++)Me(n,214,e,"P");for(let e=1;e<=8;e++)Me(n,215,e,"P");Me(n,206,9,"B"),Me(n,207,9,"B"),Me(n,214,9,"B"),Me(n,215,9,"B"),Me(n,206,10,"B"),Me(n,215,10,"B"),De(n,208,7,6,"P"),De(n,209,8,4,"B"),Me(n,210,9,"M"),Me(n,211,9,"M"),De(n,208,1,6,"P"),De(n,208,2,6,"P"),De(n,208,3,2,"P"),De(n,212,3,2,"P"),Di(n,210,2,4),Di(n,211,2,4),De(n,218,1,8,"P"),De(n,218,2,8,"P"),De(n,218,3,8,"P"),De(n,218,4,8,"P"),De(n,218,5,8,"P");for(let e=0;e<8;e+=2)Me(n,218+e,6,"B"),Me(n,218+e,7,"B");for(let e=6;e<=12;e++)Me(n,221,e,"P"),Me(n,222,e,"P"),Me(n,223,e,"P");Me(n,221,13,"B"),Me(n,223,13,"B");for(let e=13;e<=16;e++)Me(n,222,e,"P");Me(n,219,6,"M"),Me(n,225,6,"N"),Me(n,222,7,"O"),Bt(n,219,3.5,6),Bt(n,220,4.5,4),qt(n,219,1.5,5,2),qt(n,228,1.5,5,2.5),Bt(n,229,1.5,6),De(n,228,1,3,"P"),De(n,228,2,3,"P"),Me(n,228,3,"B"),Me(n,230,3,"B");for(let e=1;e<=5;e++)Me(n,233,e,"P");Me(n,233,6,"B");for(let e=1;e<=5;e++)Me(n,237,e,"P");Me(n,237,6,"B"),Di(n,235,1.5,4),Di(n,236,1.5,4),Bt(n,239,1.5,5),mg(n),$t(n,8,1.05,3),$t(n,16,1.05,4),Yt(n,22,1.05),Jt(n,24,1.05,3),$t(n,38,1.05,3),Jt(n,42,1.05,3),Yt(n,48,1.05),En(n,44,4.5,5),Yt(n,53,1.05),$t(n,63,1.05,2),Yt(n,70,1.05),Jt(n,74,1.05,3),En(n,68,5,6),$t(n,82,1.05,3),Yt(n,86,1.05),Yr(n,92,1.05),Jt(n,100,1.05,2),Yt(n,103,1.05),$t(n,108,1.05,2),En(n,106,6,5),Yt(n,114,1.05),Jt(n,120,1.05,3),Yt(n,126,1.05),En(n,118,5.5,6),$t(n,134,1.05,3),Jt(n,137,1.05,2),En(n,140,5,8),$t(n,145,1.05,3),Yt(n,148,1.05),Yr(n,152,1.05),Jt(n,156,1.05,3),$t(n,164,1.05,3),Jt(n,173,1.05,2),Yt(n,177,1.05),En(n,175,4.5,5),$t(n,180,1.05,2),Yr(n,183,1.05),Yt(n,184,1.05),Jt(n,188,1.05,2),En(n,190,5,4),Jt(n,198,1.05,3),Yt(n,204,1.05),$t(n,209,1.05,2),En(n,212,6,4),Yr(n,216,1.05),Jt(n,230,1.05,4),$t(n,233,1.05,2),Yt(n,234,1.05),En(n,236,5,5),Jt(n,238,1.05,3)}function mg(n){const e=document.createElement("canvas");e.width=256,e.height=128;const t=e.getContext("2d"),i=t.createLinearGradient(0,0,0,128);i.addColorStop(0,"#4a9e4a"),i.addColorStop(1,"#2d6e2d"),t.fillStyle=i,t.beginPath(),t.moveTo(0,128),t.quadraticCurveTo(128,-30,256,128),t.fill();const r=new Qe(e);[15,55,100,150,200,260,330,380].forEach((c,h)=>{const d=3+Math.sin(h*1.7)*1.5,f=new Oe(d*6,d*3),l=new Ie({map:r,transparent:!0,opacity:.3,depthWrite:!1}),m=new Ue(f,l);m.position.set(c,d*.6,-5),n.add(m)});const s=document.createElement("canvas");s.width=128,s.height=64;const o=s.getContext("2d");o.clearRect(0,0,128,64),[{x:35,y:30,r:22},{x:64,y:25,r:28},{x:90,y:30,r:20}].forEach(c=>{const h=o.createRadialGradient(c.x,c.y,2,c.x,c.y,c.r);h.addColorStop(0,"rgba(255,255,255,0.95)"),h.addColorStop(1,"rgba(255,255,255,0)"),o.fillStyle=h,o.beginPath(),o.arc(c.x,c.y,c.r,0,Math.PI*2),o.fill()});const a=new Qe(s);[20,70,130,190,250,320,390].forEach((c,h)=>{const d=8+Math.sin(h*2.3)*3,f=new Oe(d,d*.4),l=new Ie({map:a,transparent:!0,opacity:.7,depthWrite:!1}),m=new Ue(f,l);m.position.set(c,22+Math.sin(h*1.1)*4,-8),n.add(m)})}function yl(n,e,t){const i=ge.playerSize/2,r=n-i,s=n+i,o=e-i,a=e+i;let c={hitX:!1,hitY:!1,groundY:null,ceilY:null,wallX:null};const h=lr(n,e,i+1,i+1);for(let d=0;d<h.length;d++){const f=h[d],l=f.x-f.width/2,m=f.x+f.width/2,g=f.y-f.height/2,_=f.y+f.height/2;if(s>l&&r<m&&a>g&&o<_){const p=s-l,u=m-r,T=o-_,M=g-a,b=Math.min(p,u);Math.min(Math.abs(T),Math.abs(M))<b?(c.hitY=!0,t.velY<0?c.groundY=_:t.velY>0&&(c.ceilY=g)):(c.hitX=!0,c.wallX=t.velX>0?l:m)}}return c}function gg(){const n=Date.now()*.005;for(let e=0;e<or.length;e++){const t=or[e];if(t.hit)t.bounceTime<Math.PI?(t.bounceTime+=.2,t.mesh.position.y=t.baseY+Math.sin(t.bounceTime)*.5):t.mesh.position.y=t.baseY;else{const i=1+Math.abs(Math.sin(n+t.mesh.position.x))*.06;t.mesh.scale.set(i,i,1)}}}function _g(n,e,t){const i=Ic.find(r=>Math.abs(r.y-r.height/2-n)<.01&&Math.abs(r.x-e)<ge.playerSize/2+r.width/2);i&&"MNO".includes(i.type)&&i.ref&&!i.ref.hit&&(i.ref.hit=!0,Uc+=100,t&&ag(t,i.x,i.y+ge.blockSize/2,i.type))}function Fc(){return Uc}const Nn=[],Qr=[];let ps=0,Oc=!0;const vg=3,xg=.3,Mg=.22,Sg=.25;function El(n){Oc=n}function yg(){const e=document.createElement("canvas");e.width=64,e.height=64;const t=e.getContext("2d");t.clearRect(0,0,64,64);const i=t.createRadialGradient(32,32,2,32,32,30);i.addColorStop(0,"rgba(255,255,200,0.9)"),i.addColorStop(.3,"rgba(255,165,0,0.7)"),i.addColorStop(.6,"rgba(255,69,0,0.5)"),i.addColorStop(1,"rgba(255,0,0,0)"),t.fillStyle=i,t.fillRect(0,0,64,64);const r=t.createRadialGradient(30,28,2,32,32,18);r.addColorStop(0,"#fffde7"),r.addColorStop(.3,"#ffeb3b"),r.addColorStop(.6,"#ff9800"),r.addColorStop(.85,"#ff5722"),r.addColorStop(1,"#d32f2f"),t.fillStyle=r,t.beginPath(),t.arc(32,32,16,0,Math.PI*2),t.fill();const s=t.createRadialGradient(28,28,1,30,30,8);s.addColorStop(0,"rgba(255,255,255,0.9)"),s.addColorStop(1,"rgba(255,255,200,0)"),t.fillStyle=s,t.beginPath(),t.arc(28,28,8,0,Math.PI*2),t.fill();const o=new Qe(e);return o.magFilter=$e,o.colorSpace=Ze,o.generateMipmaps=!1,o.minFilter=$e,o}function Eg(){const e=document.createElement("canvas");e.width=32,e.height=32;const t=e.getContext("2d");t.clearRect(0,0,32,32);const i=t.createRadialGradient(16,16,0,16,16,16);i.addColorStop(0,"rgba(255,200,50,1)"),i.addColorStop(.4,"rgba(255,120,0,0.6)"),i.addColorStop(1,"rgba(255,50,0,0)"),t.fillStyle=i,t.fillRect(0,0,32,32);const r=new Qe(e);return r.generateMipmaps=!1,r.minFilter=$e,r}const Tg=yg();Eg();const bg=new Oe(.12,.12),Ag=new Oe(.22,.22),Tl=[new we("#fff9c4"),new we("#ffeb3b"),new we("#ff9800"),new we("#ff5722"),new we("#f44336")];function wg(n,e,t){if(ps>0||Nn.length>=vg)return!1;ps=Sg;const i=Oc?1:-1,r=.6,s=new Oe(r,r),o=new Ie({map:Tg,transparent:!0,alphaTest:.05,side:We,depthWrite:!1,blending:Tt}),a=new Ue(s,o);a.position.set(e+i*.5,t,.2),n.add(a),Nn.push({mesh:a,x:e+i*.5,y:t,velX:i*xg,velY:0,alive:!0,life:3,bounceCount:0,spawnX:e,trailTimer:0});for(let c=0;c<3;c++)ms(n,e+i*.6,t,i*(.03+Math.random()*.05),(Math.random()-.5)*.06,.2+Math.random()*.15);return!0}function Rg(n,e,t){const i=t*60;ps>0&&(ps-=t);for(let r=0;r<Nn.length;r++){const s=Nn[r];if(!s.alive)continue;if(s.life-=t,s.life<=0||Math.abs(s.x-s.spawnX)>30||s.bounceCount>6){s.alive=!1,Bc(s,e);continue}s.velY+=ge.gravity*.8*i,s.velY<-.3&&(s.velY=-.3),s.x+=s.velX*i,s.y+=s.velY*i;const o=.2,a=s.y-o,c=s.y+o,h=s.x-o,d=s.x+o,f=lr(s.x,s.y,o+1,o+1);for(let m=0;m<f.length;m++){const g=f[m],_=g.x-g.width/2,p=g.x+g.width/2,u=g.y-g.height/2,T=g.y+g.height/2;if(d>_&&h<p&&c>u&&a<T){s.velY<=0?(s.y=T+o,s.velY=Mg,s.bounceCount++,ms(e,s.x,s.y-.2,(Math.random()-.5)*.04,.04+Math.random()*.03,.15)):s.velY=-.05;break}}s.mesh.position.set(s.x,s.y,.2),s.mesh.rotation.z+=s.velX*8*i;const l=.9+Math.sin(n*15+s.x*5)*.15;s.mesh.scale.set(l,l,1),s.trailTimer+=t,s.trailTimer>.08&&(s.trailTimer=0,ms(e,s.x,s.y,-s.velX*.2+(Math.random()-.5)*.02,(Math.random()-.5)*.03+.02,.2+Math.random()*.1))}for(let r=Nn.length-1;r>=0;r--)Nn[r].alive||Nn.splice(r,1);Pg(e)}function Cg(n,e){const t=[];for(const i of Nn){if(!i.alive)continue;const r=.25,s=i.x-r,o=i.x+r,a=i.y-r,c=i.y+r;for(const h of n){if(!h.alive||h.type==="spike")continue;const d=h.x||h.mesh.position.x,f=h.y||h.mesh.position.y,l=d-h.width/2,m=d+h.width/2,g=f-h.height/2,_=f+h.height/2;if(o>l&&s<m&&c>g&&a<_){i.alive=!1,Bc(i,e,!0),t.push(h);break}}}return t}function Bc(n,e,t){if(e.remove(n.mesh),n.mesh.geometry.dispose(),n.mesh.material.dispose(),t)for(let i=0;i<8;i++){const r=i/8*Math.PI*2;ms(e,n.x,n.y,Math.cos(r)*(.06+Math.random()*.08),Math.sin(r)*(.06+Math.random()*.08),.3+Math.random()*.2,!0)}}function ms(n,e,t,i,r,s,o){const a=o?Ag:bg,c=Tl[Math.floor(Math.random()*Tl.length)],h=new Ie({color:c,transparent:!0,opacity:1,depthWrite:!1,side:We,blending:Tt}),d=new Ue(a,h);d.position.set(e,t,.22),n.add(d),Qr.push({mesh:d,life:s,maxLife:s,vx:i,vy:r})}function Pg(n){for(let e=Qr.length-1;e>=0;e--){const t=Qr[e];t.life-=dt,t.mesh.position.x+=t.vx*timeScale,t.mesh.position.y+=t.vy*timeScale,t.vy-=.001*timeScale;const i=Math.max(0,t.life/t.maxLife);t.mesh.material.opacity=i,t.mesh.scale.set(i,i,1),t.life<=0&&(n.remove(t.mesh),t.mesh.geometry.dispose(),t.mesh.material.dispose(),Qr.splice(e,1))}}const _r=[],ya=[],Ea=[],es=[],ts=[],Ta=[],ba=[],Aa=[],ns=[],cr=[],is=[],wa=[],ir=[],Lg=11,Dg=9,Ig=4,Ug=6,Ng=5,Fg=12,Og=3;function Bg(){const e=document.createElement("canvas");e.width=32,e.height=32;const t=e.getContext("2d");t.clearRect(0,0,32,32);const i=["#4caf50","#66bb6a","#81c784","#a5d6a7","#388e3c","#c0ca33","#8bc34a","#689f38"],r=i[Math.floor(Math.random()*i.length)],s=t.createRadialGradient(16,14,2,16,16,14);s.addColorStop(0,r),s.addColorStop(1,"#2e7d32"),t.fillStyle=s,t.beginPath(),t.moveTo(16,2),t.quadraticCurveTo(30,10,16,30),t.quadraticCurveTo(2,10,16,2),t.fill(),t.strokeStyle="rgba(0,0,0,0.12)",t.lineWidth=.7,t.beginPath(),t.moveTo(16,4),t.lineTo(16,28),t.stroke(),t.beginPath(),t.moveTo(16,10),t.lineTo(24,7),t.stroke(),t.beginPath(),t.moveTo(16,14),t.lineTo(8,10),t.stroke(),t.beginPath(),t.moveTo(16,18),t.lineTo(22,15),t.stroke(),t.beginPath(),t.moveTo(16,22),t.lineTo(10,19),t.stroke(),t.fillStyle="rgba(255,255,255,0.08)",t.beginPath(),t.moveTo(16,4),t.quadraticCurveTo(26,10,16,20),t.quadraticCurveTo(12,10,16,4),t.fill();const o=new Qe(e);return o.colorSpace=Ze,o.generateMipmaps=!1,o.minFilter=$e,o}function zg(){const e=document.createElement("canvas");e.width=24,e.height=24;const t=e.getContext("2d");t.clearRect(0,0,24,24);const i=24/2,r=24/2,s=t.createRadialGradient(i,r,0,i,r,24/2);s.addColorStop(0,"rgba(255,255,220,1)"),s.addColorStop(.2,"rgba(255,240,150,0.8)"),s.addColorStop(.5,"rgba(255,220,80,0.3)"),s.addColorStop(1,"rgba(255,200,50,0)"),t.fillStyle=s,t.fillRect(0,0,24,24),t.strokeStyle="rgba(255,255,200,0.6)",t.lineWidth=1,t.beginPath(),t.moveTo(i,2),t.lineTo(i,22),t.stroke(),t.beginPath(),t.moveTo(2,r),t.lineTo(22,r),t.stroke();const o=new Qe(e);return o.generateMipmaps=!1,o.minFilter=$e,o}function Gg(){const e=document.createElement("canvas");e.width=48,e.height=48;const t=e.getContext("2d");t.clearRect(0,0,48,48);const i=[["#e91e63","#f48fb1","#fce4ec"],["#2196f3","#90caf9","#e3f2fd"],["#ff9800","#ffcc80","#fff3e0"],["#9c27b0","#ce93d8","#f3e5f5"],["#ffeb3b","#fff9c4","#fffde7"],["#00bcd4","#80deea","#e0f7fa"]],r=i[Math.floor(Math.random()*i.length)];t.fillStyle="#333",t.beginPath(),t.ellipse(24,24,2,8,0,0,Math.PI*2),t.fill();const s=t.createRadialGradient(14,18,2,14,20,12);s.addColorStop(0,r[2]),s.addColorStop(.5,r[0]),s.addColorStop(1,r[1]),t.fillStyle=s,t.beginPath(),t.ellipse(14,18,10,8,-.3,0,Math.PI*2),t.fill(),t.beginPath(),t.ellipse(16,30,7,6,.3,0,Math.PI*2),t.fill();const o=t.createRadialGradient(34,18,2,34,20,12);o.addColorStop(0,r[2]),o.addColorStop(.5,r[0]),o.addColorStop(1,r[1]),t.fillStyle=o,t.beginPath(),t.ellipse(34,18,10,8,.3,0,Math.PI*2),t.fill(),t.beginPath(),t.ellipse(32,30,7,6,-.3,0,Math.PI*2),t.fill(),t.fillStyle=r[2],t.beginPath(),t.arc(14,18,3,0,Math.PI*2),t.fill(),t.beginPath(),t.arc(34,18,3,0,Math.PI*2),t.fill(),t.strokeStyle="#333",t.lineWidth=.8,t.beginPath(),t.moveTo(23,16),t.quadraticCurveTo(18,8,14,6),t.stroke(),t.beginPath(),t.moveTo(25,16),t.quadraticCurveTo(30,8,34,6),t.stroke(),t.fillStyle="#555",t.beginPath(),t.arc(14,6,1.5,0,Math.PI*2),t.fill(),t.beginPath(),t.arc(34,6,1.5,0,Math.PI*2),t.fill();const a=new Qe(e);return a.colorSpace=Ze,a.generateMipmaps=!1,a.minFilter=$e,a}function Hg(){const e=document.createElement("canvas");e.width=16,e.height=16;const t=e.getContext("2d");t.clearRect(0,0,16,16);const i=t.createRadialGradient(8,8,0,8,8,8);i.addColorStop(0,"rgba(200,180,140,0.7)"),i.addColorStop(.5,"rgba(180,160,120,0.3)"),i.addColorStop(1,"rgba(160,140,100,0)"),t.fillStyle=i,t.fillRect(0,0,16,16);const r=new Qe(e);return r.generateMipmaps=!1,r.minFilter=$e,r}function kg(){const e=document.createElement("canvas");e.width=24,e.height=24;const t=e.getContext("2d");t.clearRect(0,0,24,24),t.fillStyle="rgba(180,150,100,0.9)",t.beginPath(),t.arc(12,14,2,0,Math.PI*2),t.fill(),t.strokeStyle="rgba(255,255,255,0.7)",t.lineWidth=.5;const i=8;for(let s=0;s<i;s++){const o=s/i*Math.PI*2-Math.PI/2,a=7+Math.random()*3,c=12+Math.cos(o)*a,h=14+Math.sin(o)*a;t.beginPath(),t.moveTo(12,14),t.lineTo(c,h),t.stroke(),t.fillStyle="rgba(255,255,255,0.5)",t.beginPath(),t.arc(c,h,1.5,0,Math.PI*2),t.fill()}t.strokeStyle="rgba(120,100,60,0.4)",t.lineWidth=.6,t.beginPath(),t.moveTo(12,16),t.lineTo(12,24),t.stroke();const r=new Qe(e);return r.generateMipmaps=!1,r.minFilter=$e,r}function Vg(){const e=document.createElement("canvas");e.width=24,e.height=24;const t=e.getContext("2d");t.clearRect(0,0,24,24);const i=t.createRadialGradient(12,12,0,12,12,12);i.addColorStop(0,"rgba(200,255,100,1)"),i.addColorStop(.15,"rgba(180,255,80,0.9)"),i.addColorStop(.35,"rgba(120,220,60,0.5)"),i.addColorStop(.6,"rgba(80,180,40,0.15)"),i.addColorStop(1,"rgba(60,150,30,0)"),t.fillStyle=i,t.fillRect(0,0,24,24);const r=new Qe(e);return r.generateMipmaps=!1,r.minFilter=$e,r}function Wg(){const e=document.createElement("canvas");e.width=8,e.height=8;const t=e.getContext("2d");t.clearRect(0,0,8,8);const i=t.createRadialGradient(4,4,0,4,4,4);i.addColorStop(0,"rgba(255,230,120,0.9)"),i.addColorStop(.5,"rgba(255,210,80,0.4)"),i.addColorStop(1,"rgba(255,190,50,0)"),t.fillStyle=i,t.fillRect(0,0,8,8);const r=new Qe(e);return r.generateMipmaps=!1,r.minFilter=$e,r}function Xg(){const t=document.createElement("canvas");t.width=64,t.height=4;const i=t.getContext("2d"),r=i.createLinearGradient(0,0,64,0);r.addColorStop(0,"rgba(255,255,255,0)"),r.addColorStop(.3,"rgba(255,240,200,0.7)"),r.addColorStop(.7,"rgba(255,220,150,0.9)"),r.addColorStop(1,"rgba(255,200,100,0)"),i.fillStyle=r,i.fillRect(0,0,64,4);const s=new Qe(t);return s.generateMipmaps=!1,s.minFilter=$e,s}function Yg(){const e=document.createElement("canvas");e.width=12,e.height=12;const t=e.getContext("2d");t.clearRect(0,0,12,12);const i=t.createRadialGradient(6,6,0,6,6,6);i.addColorStop(0,"rgba(255,255,200,1)"),i.addColorStop(.3,"rgba(255,200,50,0.8)"),i.addColorStop(.6,"rgba(255,150,0,0.3)"),i.addColorStop(1,"rgba(255,100,0,0)"),t.fillStyle=i,t.fillRect(0,0,12,12);const r=new Qe(e);return r.generateMipmaps=!1,r.minFilter=$e,r}function qg(){const e=document.createElement("canvas");e.width=64,e.height=64;const t=e.getContext("2d");t.clearRect(0,0,64,64),t.strokeStyle="rgba(255,220,100,0.8)",t.lineWidth=3,t.beginPath(),t.arc(32,32,24,0,Math.PI*2),t.stroke(),t.strokeStyle="rgba(255,255,200,0.4)",t.lineWidth=6,t.beginPath(),t.arc(32,32,20,0,Math.PI*2),t.stroke();const i=new Qe(e);return i.generateMipmaps=!1,i.minFilter=$e,i}function Kg(){const t=document.createElement("canvas");t.width=16,t.height=256;const i=t.getContext("2d"),r=i.createLinearGradient(0,0,0,256);r.addColorStop(0,"rgba(255,245,200,0.12)"),r.addColorStop(.3,"rgba(255,240,180,0.06)"),r.addColorStop(.7,"rgba(255,235,160,0.02)"),r.addColorStop(1,"rgba(255,230,140,0)"),i.fillStyle=r,i.fillRect(0,0,16,256);const s=new Qe(t);return s.generateMipmaps=!1,s.minFilter=$e,s}function Zg(){const t=document.createElement("canvas");t.width=80,t.height=6;const i=t.getContext("2d"),r=i.createLinearGradient(0,0,80,0);r.addColorStop(0,"rgba(255,255,255,0)"),r.addColorStop(.2,"rgba(255,255,255,0.15)"),r.addColorStop(.5,"rgba(255,255,255,0.25)"),r.addColorStop(.8,"rgba(255,255,255,0.1)"),r.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=r,i.beginPath(),i.moveTo(0,3);for(let o=0;o<80;o++)i.lineTo(o,3+Math.sin(o*.15)*2);i.lineTo(80,6),i.lineTo(0,6),i.closePath(),i.fill();const s=new Qe(t);return s.generateMipmaps=!1,s.minFilter=$e,s}const bl=Array.from({length:4},()=>Bg()),jg=zg(),Al=Array.from({length:3},()=>Gg()),$g=Hg(),Jg=kg(),Qg=Vg(),e_=Wg(),t_=Xg(),zc=Yg(),n_=qg(),i_=Kg(),r_=Zg(),ui={dustSmall:new Oe(.3,.3),dustMed:new Oe(.4,.4),sparkSmall:new Oe(.1,.1),sparkMed:new Oe(.15,.15),slideTrail:new Oe(1.2,.5),shockwave:new Oe(1,1),speedLine:new Oe(1.5,.06),windGust:new Oe(8,.3)};let Tn=0,wl=0,ia=0;function s_(n){for(let e=0;e<Lg;e++){const t=.3+Math.random()*.4,i=new Oe(t,t*1.2),r=bl[Math.floor(Math.random()*bl.length)],s=new Ie({map:r,transparent:!0,opacity:.55+Math.random()*.35,side:We,depthWrite:!1}),o=new Ue(i,s);o.position.set(Math.random()*40-20,8+Math.random()*18,-1-Math.random()*3),n.add(o),_r.push({mesh:o,baseX:o.position.x,phase:Math.random()*Math.PI*2,fallSpeed:.006+Math.random()*.014,swaySpeed:.4+Math.random()*1.2,swayAmount:1.5+Math.random()*3,rotSpeed:(Math.random()-.5)*.04,windDrift:.002+Math.random()*.006,tumblePhase:Math.random()*Math.PI*2,size:t})}for(let e=0;e<Dg;e++){const t=.12+Math.random()*.2,i=new Oe(t,t),r=new Ie({map:jg,transparent:!0,opacity:0,side:We,depthWrite:!1,blending:Tt}),s=new Ue(i,r);s.position.set(Math.random()*30-15,1+Math.random()*10,-.5-Math.random()*2),n.add(s),ya.push({mesh:s,phase:Math.random()*Math.PI*2,riseSpeed:.004+Math.random()*.009,fadePhase:Math.random()*Math.PI*2,driftX:(Math.random()-.5)*.012,lifePhase:Math.random()*Math.PI*2,rotSpeed:(Math.random()-.5)*.02})}for(let e=0;e<Ig;e++){const t=.5+Math.random()*.3,i=new Oe(t,t*.8),r=Al[Math.floor(Math.random()*Al.length)],s=new Ie({map:r,transparent:!0,opacity:.7+Math.random()*.25,side:We,depthWrite:!1}),o=new Ue(i,s);o.position.set(Math.random()*50-25,4+Math.random()*12,-.8-Math.random()*2),n.add(o),Ea.push({mesh:o,baseX:o.position.x,baseY:o.position.y,phase:Math.random()*Math.PI*2,flutterSpeed:3+Math.random()*4,pathRadius:2+Math.random()*4,pathSpeed:.2+Math.random()*.4,wingPhase:Math.random()*Math.PI*2})}for(let e=0;e<Ug;e++){const t=.35+Math.random()*.25,i=new Oe(t,t),r=new Ie({map:Jg,transparent:!0,opacity:.5+Math.random()*.3,side:We,depthWrite:!1}),s=new Ue(i,r);s.position.set(Math.random()*40-20,3+Math.random()*15,-.6-Math.random()*2),n.add(s),Ta.push({mesh:s,baseX:s.position.x,phase:Math.random()*Math.PI*2,riseSpeed:.003+Math.random()*.007,swaySpeed:.3+Math.random()*.6,swayAmount:1+Math.random()*2,spinSpeed:(Math.random()-.5)*.015})}for(let e=0;e<Ng;e++){const t=.25+Math.random()*.2,i=new Oe(t,t),r=new Ie({map:Qg,transparent:!0,opacity:0,side:We,depthWrite:!1,blending:Tt}),s=new Ue(i,r);s.position.set(Math.random()*40-20,2+Math.random()*8,-.3-Math.random()*1.5),n.add(s),ba.push({mesh:s,baseX:s.position.x,baseY:s.position.y,phase:Math.random()*Math.PI*2,glowPhase:Math.random()*Math.PI*2,glowSpeed:1.5+Math.random()*2,pathPhase:Math.random()*Math.PI*2,pathSpeedX:.15+Math.random()*.25,pathSpeedY:.2+Math.random()*.3,pathRadiusX:1.5+Math.random()*3,pathRadiusY:.8+Math.random()*1.5})}for(let e=0;e<Fg;e++){const t=.06+Math.random()*.08,i=new Oe(t,t),r=new Ie({map:e_,transparent:!0,opacity:.3+Math.random()*.3,side:We,depthWrite:!1,blending:Tt}),s=new Ue(i,r);s.position.set(Math.random()*30-15,1+Math.random()*12,-.2-Math.random()*1),n.add(s),Aa.push({mesh:s,phase:Math.random()*Math.PI*2,driftSpeedX:(Math.random()-.5)*.008,driftSpeedY:.002+Math.random()*.005,wobbleSpeed:1+Math.random()*2,wobbleAmt:.003+Math.random()*.006})}for(let e=0;e<Og;e++){const t=1.5+Math.random()*2.5,i=18+Math.random()*12,r=new Oe(t,i),s=new Ie({map:i_,transparent:!0,opacity:0,side:We,depthWrite:!1,blending:Tt}),o=new Ue(r,s);o.position.set(Math.random()*30-15,12+Math.random()*6,-3-Math.random()*2),o.rotation.z=-.15+Math.random()*.3,n.add(o),wa.push({mesh:o,baseX:o.position.x,phase:Math.random()*Math.PI*2,fadeSpeed:.3+Math.random()*.5,maxOpacity:.04+Math.random()*.06,sway:.1+Math.random()*.2})}}function a_(n,e,t){var s,o,a,c,h,d;const i=n,r=t*60;ia-=t,ia<=0&&(wl=(Math.random()-.3)*.02,ia=2+Math.random()*5,Math.random()<.3&&ir.length<3&&o_(e)),Tn+=(wl-Tn)*.02*r;for(let f=0;f<_r.length;f++){const l=_r[f];l.phase+=t*l.swaySpeed,l.tumblePhase+=t*1.8,l.mesh.position.x=l.baseX+e+Math.sin(l.phase)*l.swayAmount,l.mesh.position.y-=l.fallSpeed*r,l.mesh.position.x+=(l.windDrift+Tn*3)*r,l.mesh.rotation.z+=l.rotSpeed*r,l.mesh.rotation.x=Math.sin(l.tumblePhase*.7)*.5,l.mesh.rotation.y=Math.cos(l.tumblePhase*.5)*.3;const m=1+Math.abs(Tn)*5;l.mesh.scale.setScalar(m),l.mesh.position.y<-3&&(l.mesh.position.y=20+Math.random()*8,l.baseX=(Math.random()-.5)*40,l.phase=Math.random()*Math.PI*2)}for(let f=0;f<ya.length;f++){const l=ya[f];l.phase+=t,l.fadePhase+=.035*r,l.mesh.position.y+=l.riseSpeed*r,l.mesh.position.x+=(l.driftX+Math.sin(l.phase*2)*.003+Tn)*r,l.mesh.rotation.z+=l.rotSpeed*r;const m=Math.sin(l.fadePhase)*.5+.5,g=Math.sin(l.fadePhase*2.7+1.3)*.3+.7;l.mesh.material.opacity=m*g*.65;const _=.6+m*.6;l.mesh.scale.set(_,_,1),l.mesh.position.y>18&&(l.mesh.position.y=.5+Math.random()*2,l.mesh.position.x=e+(Math.random()-.5)*28,l.fadePhase=Math.random()*Math.PI*2),Math.abs(l.mesh.position.x-e)>18&&(l.mesh.position.x=e+(Math.random()-.5)*28)}for(let f=0;f<Ea.length;f++){const l=Ea[f];l.phase+=t*l.pathSpeed,l.wingPhase+=t*l.flutterSpeed;const m=Math.sin(l.phase)*l.pathRadius,g=Math.sin(l.phase*2)*l.pathRadius*.4;l.mesh.position.x=l.baseX+e*.3+m+Tn*5,l.mesh.position.y=l.baseY+g;const _=Math.abs(Math.sin(l.wingPhase));l.mesh.scale.x=.4+_*.8,Math.cos(l.phase)*l.pathSpeed<0&&(l.mesh.scale.x*=-1),l.mesh.position.y+=Math.sin(i*1.5+l.phase)*.02,Math.abs(l.baseX+e*.3-e)>25&&(l.baseX=(Math.random()-.5)*20)}for(let f=0;f<Ta.length;f++){const l=Ta[f];l.phase+=t*l.swaySpeed,l.mesh.position.y+=l.riseSpeed*r,l.mesh.position.x=l.baseX+e+Math.sin(l.phase)*l.swayAmount+Tn*8,l.mesh.rotation.z+=l.spinSpeed*r,l.mesh.position.y+=Math.sin(l.phase*.7)*.003,l.mesh.position.y>22&&(l.mesh.position.y=2+Math.random()*3,l.baseX=(Math.random()-.5)*40,l.phase=Math.random()*Math.PI*2)}for(let f=0;f<ba.length;f++){const l=ba[f];l.glowPhase+=t*l.glowSpeed,l.pathPhase+=t;const m=Math.sin(l.pathPhase*l.pathSpeedX)*l.pathRadiusX,g=Math.cos(l.pathPhase*l.pathSpeedY)*l.pathRadiusY+Math.sin(l.pathPhase*l.pathSpeedY*.7)*l.pathRadiusY*.3;l.mesh.position.x=l.baseX+e*.5+m+Tn*2,l.mesh.position.y=l.baseY+g;const _=Math.sin(l.glowPhase),p=_>.3?Math.pow((_-.3)/.7,.5):0;l.mesh.material.opacity=p*.8;const u=.8+p*.6;l.mesh.scale.set(u,u,1),Math.abs(l.baseX+e*.5-e)>20&&(l.baseX=(Math.random()-.5)*25)}for(let f=0;f<Aa.length;f++){const l=Aa[f];l.phase+=t*l.wobbleSpeed,l.mesh.position.x+=l.driftSpeedX+Math.sin(l.phase)*l.wobbleAmt+Tn*1.5,l.mesh.position.y+=l.driftSpeedY+Math.cos(l.phase*.8)*l.wobbleAmt*.5;const m=Math.min(1,(l.mesh.position.y-1)/8);l.mesh.material.opacity=.2+m*.3,(l.mesh.position.y>16||Math.abs(l.mesh.position.x-e)>20)&&(l.mesh.position.y=1+Math.random()*3,l.mesh.position.x=e+(Math.random()-.5)*28)}for(let f=0;f<wa.length;f++){const l=wa[f];l.phase+=t*l.fadeSpeed;const m=Math.sin(l.phase)*.5+.5;l.mesh.material.opacity=m*l.maxOpacity,l.mesh.position.x=l.baseX+e+Math.sin(l.phase*.3)*l.sway,l.mesh.rotation.z+=3e-4*r,Math.abs(l.baseX+e-l.mesh.position.x)>25&&(l.baseX=(Math.random()-.5)*30)}for(let f=ir.length-1;f>=0;f--){const l=ir[f];l.life-=t,l.mesh.position.x+=l.speed*r,l.mesh.position.y+=l.vy*r;const m=l.life/l.maxLife;l.mesh.material.opacity=m*.2,l.mesh.scale.x=1+(1-m)*2,l.life<=0&&((s=l.mesh.parent)==null||s.remove(l.mesh),l.mesh.geometry.dispose(),l.mesh.material.dispose(),ir.splice(f,1))}for(let f=es.length-1;f>=0;f--){const l=es[f];l.life-=t,l.mesh.position.x+=l.vx*r,l.mesh.position.y+=l.vy*r,l.vy+=.001*r,l.vx*=Math.pow(.98,r);const m=Math.max(0,l.life/l.maxLife);l.mesh.material.opacity=m*.5;const g=.5+(1-m)*1.5;l.mesh.scale.set(g,g,1),l.mesh.rotation.z+=.02*r,l.life<=0&&((o=l.mesh.parent)==null||o.remove(l.mesh),l.mesh.geometry.dispose(),l.mesh.material.dispose(),es.splice(f,1))}for(let f=ts.length-1;f>=0;f--){const l=ts[f];l.life-=t;const m=Math.max(0,l.life/l.maxLife);l.mesh.material.opacity=m*.35,l.mesh.position.y+=.003*r;const g=1+(1-m)*.6;l.mesh.scale.set(g,g*.4,1),l.life<=0&&((a=l.mesh.parent)==null||a.remove(l.mesh),l.mesh.geometry.dispose(),l.mesh.material.dispose(),ts.splice(f,1))}for(let f=ns.length-1;f>=0;f--){const l=ns[f];l.life-=t,l.mesh.position.x+=l.vx*r;const m=Math.max(0,l.life/l.maxLife);l.mesh.material.opacity=m*.6,l.mesh.scale.x=1+(1-m)*1.5,l.life<=0&&((c=l.mesh.parent)==null||c.remove(l.mesh),l.mesh.geometry.dispose(),l.mesh.material.dispose(),ns.splice(f,1))}for(let f=cr.length-1;f>=0;f--){const l=cr[f];l.life-=t,l.mesh.position.x+=l.vx*r,l.mesh.position.y+=l.vy*r,l.vy-=.003*r,l.vx*=Math.pow(.97,r);const m=Math.max(0,l.life/l.maxLife);l.mesh.material.opacity=m*.9;const g=m*.8;l.mesh.scale.set(g,g,1),l.life<=0&&((h=l.mesh.parent)==null||h.remove(l.mesh),l.mesh.geometry.dispose(),l.mesh.material.dispose(),cr.splice(f,1))}for(let f=is.length-1;f>=0;f--){const l=is[f];l.life-=t;const m=Math.max(0,l.life/l.maxLife),g=1+(1-m)*3;l.mesh.scale.set(g,g,1),l.mesh.material.opacity=m*.7,l.life<=0&&((d=l.mesh.parent)==null||d.remove(l.mesh),l.mesh.geometry.dispose(),l.mesh.material.dispose(),is.splice(f,1))}}function o_(n){const e=new Ie({map:r_,transparent:!0,opacity:.15,side:We,depthWrite:!1}),t=new Ue(ui.windGust,e);t.position.set(n-12,3+Math.random()*10,-.5),t.rotation.z=(Math.random()-.5)*.1;const i=_r.length>0?_r[0].mesh.parent:null;i&&i.add(t),ir.push({mesh:t,life:1.5+Math.random()*1,maxLife:2,speed:.15+Math.random()*.1,vy:(Math.random()-.5)*.01})}function Fn(n,e,t,i,r){i=Math.min(i,4);for(let s=0;s<i;s++){const o=new Ie({map:$g,transparent:!0,opacity:.4,side:We,depthWrite:!1}),a=new Ue(ui.dustSmall,o);a.position.set(e+(Math.random()-.5)*.3,t-.3,.05),n.add(a),es.push({mesh:a,vx:-r*(.02+Math.random()*.04)+(Math.random()-.5)*.02,vy:.01+Math.random()*.02,life:.3+Math.random()*.3,maxLife:.5})}}function l_(n,e,t,i){const r=new Ie({color:16766287,transparent:!0,opacity:.3,side:We,depthWrite:!1,blending:Tt}),s=new Ue(ui.slideTrail,r);s.position.set(e,t-.15,.08),s.scale.x=i>0?1:-1,n.add(s),ts.push({mesh:s,life:.25,maxLife:.25})}function Gc(n,e,t,i,r){r=Math.min(r||2,2);for(let s=0;s<r;s++){const o=new Ie({map:t_,transparent:!0,opacity:.5,side:We,depthWrite:!1,blending:Tt}),a=new Ue(ui.speedLine,o);a.position.set(e-i*(.5+Math.random()*.8),t+(Math.random()-.5)*.8,.06),i<0&&(a.scale.x=-1),n.add(a),ns.push({mesh:a,vx:-i*(.08+Math.random()*.06),life:.15+Math.random()*.1,maxLife:.25})}}function Ra(n,e,t,i,r){r=Math.min(r||2,3);for(let s=0;s<r;s++){const o=new Ie({map:zc,transparent:!0,opacity:.9,side:We,depthWrite:!1,blending:Tt}),a=new Ue(ui.sparkSmall,o);a.position.set(e+(Math.random()-.5)*.4,t-.45,.1),n.add(a),cr.push({mesh:a,vx:-i*(.03+Math.random()*.05)+(Math.random()-.5)*.03,vy:.03+Math.random()*.06,life:.15+Math.random()*.15,maxLife:.3})}}function c_(n,e,t){const i=new Ie({map:n_,transparent:!0,opacity:.7,side:We,depthWrite:!1,blending:Tt}),r=new Ue(ui.shockwave,i);r.position.set(e,t,.15),n.add(r),is.push({mesh:r,life:.3,maxLife:.3});for(let s=0;s<4;s++){const o=new Ie({map:zc,transparent:!0,opacity:1,side:We,depthWrite:!1,blending:Tt}),a=new Ue(ui.sparkMed,o);a.position.set(e,t,.12),n.add(a);const c=s/4*Math.PI*2+Math.random()*.4;cr.push({mesh:a,vx:Math.cos(c)*(.06+Math.random()*.08),vy:Math.sin(c)*(.04+Math.random()*.06)+.02,life:.3+Math.random()*.2,maxLife:.5})}}const fe={velY:0,velX:0,isGrounded:!1,isSliding:!1},Pt={left:!1,right:!1,up:!1,fire:!1,down:!1};let ce,rr,Ui,Lt,pn=!0,ni=0,Oi=0,ra=0,sa=0,rs=0,ss=0,Hi=0,hr=0;const Hc=.5,h_=.3,kc=.45,Rl=.45,Cl=1.45;let sn=null,Kr=0;new we(0);const d_=new we(16733440),f_=new we(8069026),u_=new we(16752640),p_=new we(16729088),Pl=new we;let Ll=!1,Kt=null,Bi=0;function m_(){return fe.isSliding}function g_(){return pn}function __(){return Hi}function v_(n){Lt=n;const e=new Mc;rr=e.load("assets/images/characters/mario_left.png"),Ui=e.load("assets/images/characters/mario_right.png"),rr.magFilter=je,rr.minFilter=je,rr.colorSpace=Ze,Ui.magFilter=je,Ui.minFilter=je,Ui.colorSpace=Ze;const t=new Oe(ge.playerSize*1.2,ge.playerSize*1.2),i=new Ie({map:Ui,transparent:!0,alphaTest:.5,side:We});ce=new Ue(t,i),ce.position.set(4,4,.1),ce.castShadow=!1,n.add(ce);const r=new Oe(ge.playerSize*2,ge.playerSize*2),s=document.createElement("canvas");s.width=64,s.height=64;const o=s.getContext("2d"),a=o.createRadialGradient(32,32,5,32,32,32);a.addColorStop(0,"rgba(255,255,100,0.5)"),a.addColorStop(.5,"rgba(255,200,0,0.2)"),a.addColorStop(1,"rgba(255,150,0,0)"),o.fillStyle=a,o.fillRect(0,0,64,64);const c=new Qe(s),h=new Ie({map:c,transparent:!0,opacity:0,depthWrite:!1,side:We,blending:Tt});sn=new Ue(r,h),sn.position.set(4,4,.05),n.add(sn);const d=document.createElement("canvas");d.width=32,d.height=16;const f=d.getContext("2d"),l=f.createLinearGradient(0,0,32,0);l.addColorStop(0,"rgba(255,200,50,0)"),l.addColorStop(.5,"rgba(255,200,50,0.6)"),l.addColorStop(1,"rgba(255,200,50,0)"),f.fillStyle=l,f.beginPath(),f.moveTo(6,0),f.lineTo(26,0),f.lineTo(16,14),f.closePath(),f.fill();const m=new Qe(d),g=new Ie({map:m,transparent:!0,opacity:0,side:We,depthWrite:!1,blending:Tt});return Kt=new Ue(new Oe(.4,.2),g),Kt.position.set(4,3,.12),n.add(Kt),window.addEventListener("keydown",_=>{(_.code==="ArrowLeft"||_.code==="KeyA")&&(Pt.left=!0),(_.code==="ArrowRight"||_.code==="KeyD")&&(Pt.right=!0),(_.code==="ArrowUp"||_.code==="KeyW"||_.code==="Space")&&fe.isGrounded&&!fe.isSliding&&(Pt.up=!0,fe.velY=ge.jumpForce,fe.isGrounded=!1,Fn(Lt,ce.position.x,ce.position.y,3,pn?1:-1)),(_.code==="KeyX"||_.code==="KeyF"||_.code==="ShiftRight"||_.code==="ShiftLeft")&&!Pt.fire&&(Pt.fire=!0,Xa()&&wg(Lt,ce.position.x,ce.position.y)),(_.code==="ArrowDown"||_.code==="KeyS")&&!Pt.down&&(Pt.down=!0,fe.isGrounded&&Oi<=0&&!fe.isSliding&&x_())}),window.addEventListener("keyup",_=>{(_.code==="ArrowLeft"||_.code==="KeyA")&&(Pt.left=!1),(_.code==="ArrowRight"||_.code==="KeyD")&&(Pt.right=!1),(_.code==="ArrowUp"||_.code==="KeyW"||_.code==="Space")&&(Pt.up=!1,fe.velY>0&&(fe.velY*=ge.jumpCutMultiplier)),(_.code==="KeyX"||_.code==="KeyF"||_.code==="ShiftRight"||_.code==="ShiftLeft")&&(Pt.fire=!1),(_.code==="ArrowDown"||_.code==="KeyS")&&(Pt.down=!1)}),ce}function x_(){fe.isSliding=!0,ni=Hc,Oi=h_,rs=0,ss=0;const n=pn?1:-1;fe.velX=n*kc,Fn(Lt,ce.position.x,ce.position.y,8,n),Gc(Lt,ce.position.x,ce.position.y,n,4),Ra(Lt,ce.position.x,ce.position.y,n,5),hr>0?Hi++:Hi=1,hr=1.5,Bi=.06}function M_(n){if(!ce)return;const e=n*60,t=Date.now(),i=!fe.isGrounded;if(Oi>0&&(Oi-=n),hr>0&&(hr-=n,hr<=0&&(Hi=0)),Bi>.001?Bi*=Math.pow(.88,e):Bi=0,fe.isSliding)if(ni-=n,ni<=0||!fe.isGrounded){fe.isSliding=!1,ni=0;const d=pn?1:-1;Fn(Lt,ce.position.x,ce.position.y,4,-d)}else{const d=pn?1:-1,f=ni/Hc,l=.4+f*.6;fe.velX=d*kc*l;const m=1-Math.pow(1-f,2),g=Rl+(1-Rl)*(1-m)*.3,_=Cl-(Cl-1)*(1-m)*.5;ce.scale.set((pn?1:-1)*_,g,1);const p=.2*f;ce.rotation.z=d*-p,ra+=n,ra>.05&&(ra=0,l_(Lt,ce.position.x,ce.position.y,d)),sa+=n,sa>.07&&(sa=0,Fn(Lt,ce.position.x-d*.4,ce.position.y,2,d)),ss+=n,ss>.08&&(ss=0,Gc(Lt,ce.position.x,ce.position.y,d,2)),rs+=n,rs>.06&&(rs=0,Ra(Lt,ce.position.x,ce.position.y,d,2))}if(!fe.isSliding){const d=fe.isGrounded?ge.playerSpeed:ge.playerSpeed*.92,f=fe.isGrounded?Math.pow(.72,e):Math.pow(.88,e);Pt.left?(fe.velX=-d,ce.material.map=rr,pn=!1,El(!1)):Pt.right?(fe.velX=d,ce.material.map=Ui,pn=!0,El(!0)):fe.velX*=f,ce.rotation.z*=Math.pow(.85,e)}let r=ce.position.x+fe.velX*e,s=ce.position.y,o=yl(r,ce.position.y,fe,ce.position);if(o.hitX){if(fe.velX=0,fe.isSliding){fe.isSliding=!1,ni=0;const d=pn?1:-1;Fn(Lt,ce.position.x,ce.position.y,6,-d),Ra(Lt,ce.position.x,ce.position.y,d,6),Bi=.1}r>ce.position.x?r=o.wallX-ge.playerSize/2-.01:r=o.wallX+ge.playerSize/2+.01}ce.position.x=r,fe.velY+=ge.gravity*e,fe.velY<ge.maxFallSpeed&&(fe.velY=ge.maxFallSpeed),s=ce.position.y+fe.velY*e;let a=yl(ce.position.x,s,fe,ce.position);fe.isGrounded=!1,a.hitY&&(fe.velY=0,a.groundY!==null?(s=a.groundY+ge.playerSize/2,fe.isGrounded=!0):a.ceilY!==null&&(s=a.ceilY-ge.playerSize/2,_g(a.ceilY,ce.position.x,Lt))),ce.position.y=s,Ll&&fe.isGrounded&&Fn(Lt,ce.position.x,ce.position.y,4,0),Ll=i,ce.position.y<-5&&(ce.position.set(4,4,.1),fe.velY=0,fe.isSliding=!1,ni=0,Hi=0),fe.isGrounded&&!fe.isSliding&&Math.abs(fe.velX)>ge.playerSpeed*.7?(Kr+=n,Kr>.25&&(Kr=0,Fn(Lt,ce.position.x,ce.position.y,1,pn?1:-1))):Kr=0,Kt&&Kt.material.opacity>0&&!(fe.isGrounded&&Oi<=0&&!fe.isSliding&&Pt.down)&&(Kt.material.opacity*=Math.pow(.9,e)),Kt&&(Kt.position.x=ce.position.x,Kt.position.y=ce.position.y-ge.playerSize*.75,Kt.position.z=.12,fe.isGrounded&&Oi<=0&&!fe.isSliding&&Pt.down?(Kt.material.opacity=.5+Math.sin(t*.01)*.3,Kt.scale.y=.8+Math.sin(t*.012)*.2):Kt.material.opacity*=Math.pow(.9,e));const c=$r();if(c>0&&sn){sn.visible=!0,sn.position.copy(ce.position),sn.position.z=.05,sn.material.opacity=.4+Math.sin(t*.01)*.2;const d=t*.003%1;Pl.setHSL(d,.8,.7),ce.material.color.copy(Pl);const f=1+Math.sin(t*.008)*.05;sn.scale.set(f*1.2,f*1.2,1)}else sn&&(sn.visible=!1),ce.material.color.setHex(16777215);const h=Ma();if(h>0&&!fe.isSliding?(ce.scale.set(1.5,1.5,1),c<=0&&ce.material.color.copy(f_)):fe.isSliding||c<=0&&(ce.scale.set(1,1,1),ce.material.color.setHex(16777215)),Xa()&&c<=0&&h<=0&&ce.material.color.copy(d_),fe.isSliding&&c<=0){const d=Hi>2?p_:u_;ce.material.color.copy(d)}}const _t=new r0;_t.fog=new Oa(8900331,.003);const Dl=window.innerWidth/window.innerHeight,Hn=17,mt=new fc(Hn*Dl/-2,Hn*Dl/2,Hn/2,Hn/-2,.1,100);mt.position.set(0,5,20);const Yn=new xc({antialias:!1,alpha:!0,powerPreference:"high-performance"});Yn.setSize(window.innerWidth,window.innerHeight);Yn.setPixelRatio(1);Yn.shadowMap.enabled=!1;Yn.toneMapping=wn;document.body.appendChild(Yn.domElement);_t.add(new c0(16777215,1));pg(_t);const lt=v_(_t);s_(_t);const Il=document.getElementById("score"),Ul=document.getElementById("coin-count"),Nl=document.getElementById("lives"),aa=document.getElementById("power-status"),Qn=document.getElementById("slide-status");document.getElementById("combo-display");const S_=220*ge.blockSize;let dr=0,y_=.9;function Ii(n){dr=Math.max(dr,n)}function E_(n,e,t){const i=document.querySelector(".combo-popup-active");i&&i.remove();const r=document.createElement("div");r.className="combo-popup-active",r.textContent=t>=3?`⚡ ${t}X SLIDE COMBO! ⚡`:`💨 SLIDE KILL x${t}!`,r.style.cssText=`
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
  `,document.body.appendChild(r),setTimeout(()=>r.remove(),1200)}const Fl=new h0;let oa=!1,Ol=!1,Ca=0,la=0,Bl=0,Pa=1;function Vc(){if(requestAnimationFrame(Vc),oa||Ol){Yn.render(_t,mt);return}la++;const n=Fl.getDelta(),e=Math.min(n,.05),t=Fl.getElapsedTime();M_(e),gg(),x0(t,e),H0(t,_t,lt.position.x,e),og(t,_t,e),Rg(t,_t,e),hg(_t,e),a_(t,mt.position.x,e),M0(lt.position.x,lt.position.y,_t);const i=lg(lt.position.x,lt.position.y,_t);i.addLife&&S0(),i.starPower&&y0(10),Cg(Gt,_t).forEach(g=>{na(g,_t),Ii(.08)});const s=$r()>0,o=m_();if(s){const g=ge.playerSize/2,_=lt.position.x-g,p=lt.position.x+g,u=lt.position.y-g,T=lt.position.y+g;for(const M of Gt){if(!M.alive)continue;const b=M.type==="spike"?M.mesh.position.x:M.x,L=M.type==="spike"?M.mesh.position.y:M.y,w=b-M.width/2,A=b+M.width/2,Y=L-M.height/2,S=L+M.height/2;p>w&&_<A&&T>Y&&u<S&&M.type!=="spike"&&(na(M,_t),Ii(.1))}}else if(o){const g=ge.playerSize/2,_=ge.playerSize*.75,p=ge.playerSize*.35,u=lt.position.x-_,T=lt.position.x+_,M=lt.position.y-g,b=lt.position.y-g+p;let L=!1;for(const w of Gt){if(!w.alive||w.type==="spike"||w.type==="bulletbill")continue;const A=w.x,Y=w.y,S=A-w.width/2,E=A+w.width/2,G=Y-w.height/2,k=Y+w.height/2;if(T>S&&u<E&&b>G&&M<k){na(w,_t);const ee=__(),C=50*ee;Ca+=C,Ii(.15),c_(_t,A,Y),Fn(_t,A,Y,6,g_()?1:-1),L=!0,E_(A,Y,ee)}}if(!L){const w=Sl(lt.position.x,lt.position.y,fe.velY,_t);w.bounce&&(fe.velY=.35),w.hit&&(fe.velY=.3,fe.velX=fe.velX>0?-.15:.15,Ii(.15),w.lives<=0&&(oa=!0,La("game-over")))}}else{const g=Sl(lt.position.x,lt.position.y,fe.velY,_t);g.bounce&&(fe.velY=.35,Ii(.06)),g.hit&&(fe.velY=.3,fe.velX=fe.velX>0?-.15:.15,Ii(.18),g.lives<=0&&(oa=!0,La("game-over")))}const a=q0();s?lt.visible=!0:lt.visible=a>0?Math.floor(a*12)%2===0:!0,lt.position.x>=S_&&(Ol=!0,T_());const c=e*60,h=Math.max(dr,Bi),d=lt.position.x,f=lt.position.y+2;mt.position.x+=(d-mt.position.x)*.08*c,mt.position.y+=(f-mt.position.y)*.04*c,h>.001?(mt.position.x+=(Math.random()-.5)*h*2,mt.position.y+=(Math.random()-.5)*h*2,dr*=Math.pow(y_,c)):dr=0;let l;o?l=1-.015:l=1,mt.zoom+=(l-mt.zoom)*(o?.1:.05)*c,Math.abs(mt.zoom-Pa)>1e-4&&(mt.updateProjectionMatrix(),Pa=mt.zoom);const m=Math.round(-mt.position.x*20);if(m!==Bl&&(document.body.style.backgroundPosition=`${m}px center`,Bl=m),la%4===0){if(Il){let g=Fc()+Ac()+Math.floor(lt.position.x)+Ca;Il.innerText=`Score: ${Math.max(0,g)}`}if(Ul&&(Ul.innerText=`🪙 × ${v0()}`),Nl&&(Nl.innerText="❤️".repeat(Math.max(0,Rc()))),aa){let g="";$r()>0?g=`⭐ ${Math.ceil($r())}s`:Xa()&&(g="🔥 FIRE"),Ma()>0&&(g+=(g?" | ":"")+`🍄 ${Math.ceil(Ma())}s`),aa.innerText=g,aa.style.display=g?"block":"none"}}if(la%4===0&&Qn)if(o)Qn.innerText="⚡ SLIDING",Qn.style.display="block",Qn.style.opacity="1";else{const g=parseFloat(Qn.style.opacity||"0");g>0?Qn.style.opacity=String(Math.max(0,g-.15)):Qn.style.display="none"}Yn.render(_t,mt)}function La(n){const e=document.getElementById(n);e&&(e.style.display="flex")}function T_(){let n=Fc()+Ac()+Math.floor(lt.position.x)+Ca;n+=Rc()*200,n<0&&(n=0);const e=document.getElementById("final-score-display");e&&(e.innerText=`Final Score: ${n}`),La("victory")}var zl;(zl=document.getElementById("restart-btn"))==null||zl.addEventListener("click",()=>location.reload());var Gl;(Gl=document.getElementById("replay-btn"))==null||Gl.addEventListener("click",()=>location.reload());window.addEventListener("resize",()=>{const n=window.innerWidth/window.innerHeight;mt.left=Hn*n/-2,mt.right=Hn*n/2,mt.top=Hn/2,mt.bottom=Hn/-2,mt.updateProjectionMatrix(),Pa=mt.zoom,Yn.setSize(window.innerWidth,window.innerHeight)});Vc();
