var Da="175",Dn={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ln={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Ih=0,yc=1,Ph=2;var Mc=1,Lh=2,jn=3,cn=0,Yt=1,Bt=2,di=0,Fi=1,Sc=2,wc=3,Ec=4,Dh=5,Ei=100,Uh=101,Fh=102,Nh=103,Oh=104,kh=200,Bh=201,zh=202,Hh=203,pa=204,ma=205,Gh=206,Vh=207,Wh=208,qh=209,Xh=210,jh=211,Kh=212,Yh=213,Zh=214,Ua=0,Fa=1,Na=2,Ni=3,Oa=4,ka=5,Ba=6,za=7,Ac=0,Jh=1,$h=2,pi=0,Qh=1,eu=2,tu=3,Ha=4,nu=5,iu=6,su=7,lc="attached",ru="detached",Tc=300,Wi=301,qi=302,Ga=303,Va=304,Er=306,gn=1e3,On=1001,gs=1002,Nt=1003,Wa=1004;var Xi=1005;var Ot=1006,Ps=1007;var Un=1008;var Kn=1009,Rc=1010,Cc=1011,Ls=1012,qa=1013,Ti=1014,bn=1015,Ds=1016,Xa=1017,ja=1018,Us=1020,Ic=35902,Pc=1021,Lc=1022,hn=1023,Dc=1024,Uc=1025,bs=1026,Fs=1027,Ka=1028,Ya=1029,Fc=1030,Za=1031;var Ja=1033,Ar=33776,Tr=33777,Rr=33778,Cr=33779,$a=35840,Qa=35841,eo=35842,to=35843,no=36196,io=37492,so=37496,ro=37808,ao=37809,oo=37810,co=37811,lo=37812,ho=37813,uo=37814,fo=37815,po=37816,mo=37817,go=37818,bo=37819,_o=37820,xo=37821,Ir=36492,vo=36494,yo=36495,Nc=36283,Mo=36284,So=36285,wo=36286;var Oi=2300,ki=2301,da=2302,hc=2400,uc=2401,fc=2402,au=2500;var Oc=0,Pr=1,Ns=2,ou=3200,cu=3201;var kc=0,lu=1,mi="",St="srgb",kt="srgb-linear",tr="linear",pt="srgb";var Ui=7680;var dc=519,hu=512,uu=513,fu=514,Bc=515,du=516,pu=517,mu=518,gu=519,ga=35044;var zc="300 es",kn=2e3,nr=2001;var Bn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},zt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Xl=1234567,Qs=Math.PI/180,Bi=180/Math.PI;function In(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(zt[i&255]+zt[i>>8&255]+zt[i>>16&255]+zt[i>>24&255]+"-"+zt[e&255]+zt[e>>8&255]+"-"+zt[e>>16&15|64]+zt[e>>24&255]+"-"+zt[t&63|128]+zt[t>>8&255]+"-"+zt[t>>16&255]+zt[t>>24&255]+zt[n&255]+zt[n>>8&255]+zt[n>>16&255]+zt[n>>24&255]).toLowerCase()}function je(i,e,t){return Math.max(e,Math.min(t,i))}function Hc(i,e){return(i%e+e)%e}function Sf(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function wf(i,e,t){return i!==e?(t-i)/(e-i):0}function er(i,e,t){return(1-t)*i+t*e}function Ef(i,e,t,n){return er(i,e,1-Math.exp(-t*n))}function Af(i,e=1){return e-Math.abs(Hc(i,e*2)-e)}function Tf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Rf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Cf(i,e){return i+Math.floor(Math.random()*(e-i+1))}function If(i,e){return i+Math.random()*(e-i)}function Pf(i){return i*(.5-Math.random())}function Lf(i){i!==void 0&&(Xl=i);let e=Xl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Df(i){return i*Qs}function Uf(i){return i*Bi}function Ff(i){return(i&i-1)===0&&i!==0}function Nf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Of(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function kf(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),f=a((e-n)/2),p=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*h,c*u,c*f,o*l);break;case"YZY":i.set(c*f,o*h,c*u,o*l);break;case"ZXZ":i.set(c*u,c*f,o*h,o*l);break;case"XZX":i.set(o*h,c*g,c*p,o*l);break;case"YXY":i.set(c*p,o*h,c*g,o*l);break;case"ZYZ":i.set(c*g,c*p,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Rn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function dt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var un={DEG2RAD:Qs,RAD2DEG:Bi,generateUUID:In,clamp:je,euclideanModulo:Hc,mapLinear:Sf,inverseLerp:wf,lerp:er,damp:Ef,pingpong:Af,smoothstep:Tf,smootherstep:Rf,randInt:Cf,randFloat:If,randFloatSpread:Pf,seededRandom:Lf,degToRad:Df,radToDeg:Uf,isPowerOfTwo:Ff,ceilPowerOfTwo:Nf,floorPowerOfTwo:Of,setQuaternionFromProperEuler:kf,normalize:dt,denormalize:Rn},De=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},We=class i{constructor(e,t,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],p=n[5],g=n[8],b=s[0],m=s[3],d=s[6],S=s[1],M=s[4],x=s[7],T=s[2],A=s[5],C=s[8];return r[0]=a*b+o*S+c*T,r[3]=a*m+o*M+c*A,r[6]=a*d+o*x+c*C,r[1]=l*b+h*S+u*T,r[4]=l*m+h*M+u*A,r[7]=l*d+h*x+u*C,r[2]=f*b+p*S+g*T,r[5]=f*m+p*M+g*A,r[8]=f*d+p*x+g*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,f=o*c-h*r,p=l*r-a*c,g=t*u+n*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/g;return e[0]=u*b,e[1]=(s*l-h*n)*b,e[2]=(o*n-s*a)*b,e[3]=f*b,e[4]=(h*t-s*c)*b,e[5]=(s*r-o*t)*b,e[6]=p*b,e[7]=(n*c-l*t)*b,e[8]=(a*t-n*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(ko.makeScale(e,t)),this}rotate(e){return this.premultiply(ko.makeRotation(-e)),this}translate(e,t){return this.premultiply(ko.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ko=new We;function Gc(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function _s(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function bu(){let i=_s("canvas");return i.style.display="block",i}var jl={};function Lr(i){i in jl||(jl[i]=!0,console.warn(i))}function _u(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function xu(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function vu(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Kl=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Yl=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Bf(){let i={enabled:!0,workingColorSpace:kt,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===pt&&(s.r=ri(s.r),s.g=ri(s.g),s.b=ri(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===pt&&(s.r=ms(s.r),s.g=ms(s.g),s.b=ms(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===mi?tr:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[kt]:{primaries:e,whitePoint:n,transfer:tr,toXYZ:Kl,fromXYZ:Yl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:St},outputColorSpaceConfig:{drawingBufferColorSpace:St}},[St]:{primaries:e,whitePoint:n,transfer:pt,toXYZ:Kl,fromXYZ:Yl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:St}}}),i}var Qe=Bf();function ri(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ms(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ns,ba=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ns===void 0&&(ns=_s("canvas")),ns.width=e.width,ns.height=e.height;let s=ns.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ns}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=_s("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ri(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ri(t[n]/255)*255):t[n]=ri(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},zf=0,xs=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:zf++}),this.uuid=In(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Bo(s[a].image)):r.push(Bo(s[a]))}else r=Bo(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Bo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ba.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Hf=0,Ut=class i extends Bn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=On,s=On,r=Ot,a=Un,o=hn,c=Kn,l=i.DEFAULT_ANISOTROPY,h=mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hf++}),this.uuid=In(),this.name="",this.source=new xs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new De(0,0),this.repeat=new De(1,1),this.center=new De(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Tc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case gn:e.x=e.x-Math.floor(e.x);break;case On:e.x=e.x<0?0:1;break;case gs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case gn:e.y=e.y-Math.floor(e.y);break;case On:e.y=e.y<0?0:1;break;case gs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ut.DEFAULT_IMAGE=null;Ut.DEFAULT_MAPPING=Tc;Ut.DEFAULT_ANISOTROPY=1;var rt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],p=c[5],g=c[9],b=c[2],m=c[6],d=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-b)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+b)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(l+1)/2,x=(p+1)/2,T=(d+1)/2,A=(h+f)/4,C=(u+b)/4,F=(g+m)/4;return M>x&&M>T?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=A/n,r=C/n):x>T?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=A/s,r=F/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=C/r,s=F/r),this.set(n,s,r,t),this}let S=Math.sqrt((m-g)*(m-g)+(u-b)*(u-b)+(f-h)*(f-h));return Math.abs(S)<.001&&(S=1),this.x=(m-g)/S,this.y=(u-b)/S,this.z=(f-h)/S,this.w=Math.acos((l+p+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this.w=je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this.w=je(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},_a=class extends Bn{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new rt(0,0,e,t),this.scissorTest=!1,this.viewport=new rt(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ot,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Ut(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new xs(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},zn=class extends _a{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ir=class extends Ut{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=On,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var xa=class extends Ut{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=On,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Xt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],p=r[a+1],g=r[a+2],b=r[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=f,e[t+1]=p,e[t+2]=g,e[t+3]=b;return}if(u!==b||c!==f||l!==p||h!==g){let m=1-o,d=c*f+l*p+h*g+u*b,S=d>=0?1:-1,M=1-d*d;if(M>Number.EPSILON){let T=Math.sqrt(M),A=Math.atan2(T,d*S);m=Math.sin(m*A)/T,o=Math.sin(o*A)/T}let x=o*S;if(c=c*m+f*x,l=l*m+p*x,h=h*m+g*x,u=u*m+b*x,m===1-o){let T=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=T,l*=T,h*=T,u*=T}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],f=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+h*u+c*p-l*f,e[t+1]=c*g+h*f+l*u-o*p,e[t+2]=l*g+h*p+o*f-c*u,e[t+3]=h*g-o*u-c*f-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),f=c(n/2),p=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=f*h*u+l*p*g,this._y=l*p*u-f*h*g,this._z=l*h*g+f*p*u,this._w=l*h*u-f*p*g;break;case"YXZ":this._x=f*h*u+l*p*g,this._y=l*p*u-f*h*g,this._z=l*h*g-f*p*u,this._w=l*h*u+f*p*g;break;case"ZXY":this._x=f*h*u-l*p*g,this._y=l*p*u+f*h*g,this._z=l*h*g+f*p*u,this._w=l*h*u-f*p*g;break;case"ZYX":this._x=f*h*u-l*p*g,this._y=l*p*u+f*h*g,this._z=l*h*g-f*p*u,this._w=l*h*u+f*p*g;break;case"YZX":this._x=f*h*u+l*p*g,this._y=l*p*u+f*h*g,this._z=l*h*g-f*p*u,this._w=l*h*u-f*p*g;break;case"XZY":this._x=f*h*u-l*p*g,this._y=l*p*u-f*h*g,this._z=l*h*g+f*p*u,this._w=l*h*u+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+o+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(a-s)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+l)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(r-l)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(je(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Zl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Zl.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return zo.copy(this).projectOnVector(e),this.sub(zo)}reflect(e){return this.sub(zo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},zo=new U,Zl=new Xt,jt=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(En.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(En.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=En.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,En):En.fromBufferAttribute(r,a),En.applyMatrix4(e.matrixWorld),this.expandByPoint(En);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Vr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Vr.copy(n.boundingBox)),Vr.applyMatrix4(e.matrixWorld),this.union(Vr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,En),En.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(qs),Wr.subVectors(this.max,qs),is.subVectors(e.a,qs),ss.subVectors(e.b,qs),rs.subVectors(e.c,qs),_i.subVectors(ss,is),xi.subVectors(rs,ss),Ii.subVectors(is,rs);let t=[0,-_i.z,_i.y,0,-xi.z,xi.y,0,-Ii.z,Ii.y,_i.z,0,-_i.x,xi.z,0,-xi.x,Ii.z,0,-Ii.x,-_i.y,_i.x,0,-xi.y,xi.x,0,-Ii.y,Ii.x,0];return!Ho(t,is,ss,rs,Wr)||(t=[1,0,0,0,1,0,0,0,1],!Ho(t,is,ss,rs,Wr))?!1:(qr.crossVectors(_i,xi),t=[qr.x,qr.y,qr.z],Ho(t,is,ss,rs,Wr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,En).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(En).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:($n[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),$n[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),$n[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),$n[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),$n[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),$n[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),$n[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),$n[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints($n),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},$n=[new U,new U,new U,new U,new U,new U,new U,new U],En=new U,Vr=new jt,is=new U,ss=new U,rs=new U,_i=new U,xi=new U,Ii=new U,qs=new U,Wr=new U,qr=new U,Pi=new U;function Ho(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Pi.fromArray(i,r);let o=s.x*Math.abs(Pi.x)+s.y*Math.abs(Pi.y)+s.z*Math.abs(Pi.z),c=e.dot(Pi),l=t.dot(Pi),h=n.dot(Pi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Gf=new jt,Xs=new U,Go=new U,Jt=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Gf.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Xs.subVectors(e,this.center);let t=Xs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Xs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Go.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Xs.copy(e.center).add(Go)),this.expandByPoint(Xs.copy(e.center).sub(Go))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Qn=new U,Vo=new U,Xr=new U,vi=new U,Wo=new U,jr=new U,qo=new U,Hn=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Qn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Qn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Qn.copy(this.origin).addScaledVector(this.direction,t),Qn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Vo.copy(e).add(t).multiplyScalar(.5),Xr.copy(t).sub(e).normalize(),vi.copy(this.origin).sub(Vo);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Xr),o=vi.dot(this.direction),c=-vi.dot(Xr),l=vi.lengthSq(),h=Math.abs(1-a*a),u,f,p,g;if(h>0)if(u=a*c-o,f=a*o-c,g=r*h,u>=0)if(f>=-g)if(f<=g){let b=1/h;u*=b,f*=b,p=u*(u+a*f+2*o)+f*(a*u+f+2*c)+l}else f=r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-c),r),p=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),p=f*(f+2*c)+l):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-c),r),p=-u*u+f*(f+2*c)+l);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Vo).addScaledVector(Xr,f),p}intersectSphere(e,t){Qn.subVectors(e.center,this.origin);let n=Qn.dot(this.direction),s=Qn.dot(Qn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Qn)!==null}intersectTriangle(e,t,n,s,r){Wo.subVectors(t,e),jr.subVectors(n,e),qo.crossVectors(Wo,jr);let a=this.direction.dot(qo),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;vi.subVectors(this.origin,e);let c=o*this.direction.dot(jr.crossVectors(vi,jr));if(c<0)return null;let l=o*this.direction.dot(Wo.cross(vi));if(l<0||c+l>a)return null;let h=-o*vi.dot(qo);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ge=class i{constructor(e,t,n,s,r,a,o,c,l,h,u,f,p,g,b,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,h,u,f,p,g,b,m)}set(e,t,n,s,r,a,o,c,l,h,u,f,p,g,b,m){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=c,d[2]=l,d[6]=h,d[10]=u,d[14]=f,d[3]=p,d[7]=g,d[11]=b,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/as.setFromMatrixColumn(e,0).length(),r=1/as.setFromMatrixColumn(e,1).length(),a=1/as.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=a*h,p=a*u,g=o*h,b=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=p+g*l,t[5]=f-b*l,t[9]=-o*c,t[2]=b-f*l,t[6]=g+p*l,t[10]=a*c}else if(e.order==="YXZ"){let f=c*h,p=c*u,g=l*h,b=l*u;t[0]=f+b*o,t[4]=g*o-p,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=p*o-g,t[6]=b+f*o,t[10]=a*c}else if(e.order==="ZXY"){let f=c*h,p=c*u,g=l*h,b=l*u;t[0]=f-b*o,t[4]=-a*u,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*h,t[9]=b-f*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let f=a*h,p=a*u,g=o*h,b=o*u;t[0]=c*h,t[4]=g*l-p,t[8]=f*l+b,t[1]=c*u,t[5]=b*l+f,t[9]=p*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let f=a*c,p=a*l,g=o*c,b=o*l;t[0]=c*h,t[4]=b-f*u,t[8]=g*u+p,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=p*u+g,t[10]=f-b*u}else if(e.order==="XZY"){let f=a*c,p=a*l,g=o*c,b=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+b,t[5]=a*h,t[9]=p*u-g,t[2]=g*u-p,t[6]=o*h,t[10]=b*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Vf,e,Wf)}lookAt(e,t,n){let s=this.elements;return rn.subVectors(e,t),rn.lengthSq()===0&&(rn.z=1),rn.normalize(),yi.crossVectors(n,rn),yi.lengthSq()===0&&(Math.abs(n.z)===1?rn.x+=1e-4:rn.z+=1e-4,rn.normalize(),yi.crossVectors(n,rn)),yi.normalize(),Kr.crossVectors(rn,yi),s[0]=yi.x,s[4]=Kr.x,s[8]=rn.x,s[1]=yi.y,s[5]=Kr.y,s[9]=rn.y,s[2]=yi.z,s[6]=Kr.z,s[10]=rn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],p=n[13],g=n[2],b=n[6],m=n[10],d=n[14],S=n[3],M=n[7],x=n[11],T=n[15],A=s[0],C=s[4],F=s[8],w=s[12],y=s[1],L=s[5],K=s[9],H=s[13],W=s[2],te=s[6],G=s[10],re=s[14],q=s[3],le=s[7],_e=s[11],Re=s[15];return r[0]=a*A+o*y+c*W+l*q,r[4]=a*C+o*L+c*te+l*le,r[8]=a*F+o*K+c*G+l*_e,r[12]=a*w+o*H+c*re+l*Re,r[1]=h*A+u*y+f*W+p*q,r[5]=h*C+u*L+f*te+p*le,r[9]=h*F+u*K+f*G+p*_e,r[13]=h*w+u*H+f*re+p*Re,r[2]=g*A+b*y+m*W+d*q,r[6]=g*C+b*L+m*te+d*le,r[10]=g*F+b*K+m*G+d*_e,r[14]=g*w+b*H+m*re+d*Re,r[3]=S*A+M*y+x*W+T*q,r[7]=S*C+M*L+x*te+T*le,r[11]=S*F+M*K+x*G+T*_e,r[15]=S*w+M*H+x*re+T*Re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],p=e[14],g=e[3],b=e[7],m=e[11],d=e[15];return g*(+r*c*u-s*l*u-r*o*f+n*l*f+s*o*p-n*c*p)+b*(+t*c*p-t*l*f+r*a*f-s*a*p+s*l*h-r*c*h)+m*(+t*l*u-t*o*p-r*a*u+n*a*p+r*o*h-n*l*h)+d*(-s*o*h-t*c*u+t*o*f+s*a*u-n*a*f+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],p=e[11],g=e[12],b=e[13],m=e[14],d=e[15],S=u*m*l-b*f*l+b*c*p-o*m*p-u*c*d+o*f*d,M=g*f*l-h*m*l-g*c*p+a*m*p+h*c*d-a*f*d,x=h*b*l-g*u*l+g*o*p-a*b*p-h*o*d+a*u*d,T=g*u*c-h*b*c-g*o*f+a*b*f+h*o*m-a*u*m,A=t*S+n*M+s*x+r*T;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/A;return e[0]=S*C,e[1]=(b*f*r-u*m*r-b*s*p+n*m*p+u*s*d-n*f*d)*C,e[2]=(o*m*r-b*c*r+b*s*l-n*m*l-o*s*d+n*c*d)*C,e[3]=(u*c*r-o*f*r-u*s*l+n*f*l+o*s*p-n*c*p)*C,e[4]=M*C,e[5]=(h*m*r-g*f*r+g*s*p-t*m*p-h*s*d+t*f*d)*C,e[6]=(g*c*r-a*m*r-g*s*l+t*m*l+a*s*d-t*c*d)*C,e[7]=(a*f*r-h*c*r+h*s*l-t*f*l-a*s*p+t*c*p)*C,e[8]=x*C,e[9]=(g*u*r-h*b*r-g*n*p+t*b*p+h*n*d-t*u*d)*C,e[10]=(a*b*r-g*o*r+g*n*l-t*b*l-a*n*d+t*o*d)*C,e[11]=(h*o*r-a*u*r-h*n*l+t*u*l+a*n*p-t*o*p)*C,e[12]=T*C,e[13]=(h*b*s-g*u*s+g*n*f-t*b*f-h*n*m+t*u*m)*C,e[14]=(g*o*s-a*b*s-g*n*c+t*b*c+a*n*m-t*o*m)*C,e[15]=(a*u*s-h*o*s+h*n*c-t*u*c-a*n*f+t*o*f)*C,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,u=o+o,f=r*l,p=r*h,g=r*u,b=a*h,m=a*u,d=o*u,S=c*l,M=c*h,x=c*u,T=n.x,A=n.y,C=n.z;return s[0]=(1-(b+d))*T,s[1]=(p+x)*T,s[2]=(g-M)*T,s[3]=0,s[4]=(p-x)*A,s[5]=(1-(f+d))*A,s[6]=(m+S)*A,s[7]=0,s[8]=(g+M)*C,s[9]=(m-S)*C,s[10]=(1-(f+b))*C,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=as.set(s[0],s[1],s[2]).length(),a=as.set(s[4],s[5],s[6]).length(),o=as.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],An.copy(this);let l=1/r,h=1/a,u=1/o;return An.elements[0]*=l,An.elements[1]*=l,An.elements[2]*=l,An.elements[4]*=h,An.elements[5]*=h,An.elements[6]*=h,An.elements[8]*=u,An.elements[9]*=u,An.elements[10]*=u,t.setFromRotationMatrix(An),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=kn){let c=this.elements,l=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s),p,g;if(o===kn)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===nr)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=kn){let c=this.elements,l=1/(t-e),h=1/(n-s),u=1/(a-r),f=(t+e)*l,p=(n+s)*h,g,b;if(o===kn)g=(a+r)*u,b=-2*u;else if(o===nr)g=r*u,b=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=b,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},as=new U,An=new Ge,Vf=new U(0,0,0),Wf=new U(1,1,1),yi=new U,Kr=new U,rn=new U,Jl=new Ge,$l=new Xt,Pn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(je(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-je(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(je(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Jl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Jl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return $l.setFromEuler(this),this.setFromQuaternion($l,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Pn.DEFAULT_ORDER="XYZ";var vs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},qf=0,Ql=new U,os=new Xt,ei=new Ge,Yr=new U,js=new U,Xf=new U,jf=new Xt,eh=new U(1,0,0),th=new U(0,1,0),nh=new U(0,0,1),ih={type:"added"},Kf={type:"removed"},cs={type:"childadded",child:null},Xo={type:"childremoved",child:null},vt=class i extends Bn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qf++}),this.uuid=In(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new U,t=new Pn,n=new Xt,s=new U(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ge},normalMatrix:{value:new We}}),this.matrix=new Ge,this.matrixWorld=new Ge,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new vs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return os.setFromAxisAngle(e,t),this.quaternion.multiply(os),this}rotateOnWorldAxis(e,t){return os.setFromAxisAngle(e,t),this.quaternion.premultiply(os),this}rotateX(e){return this.rotateOnAxis(eh,e)}rotateY(e){return this.rotateOnAxis(th,e)}rotateZ(e){return this.rotateOnAxis(nh,e)}translateOnAxis(e,t){return Ql.copy(e).applyQuaternion(this.quaternion),this.position.add(Ql.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(eh,e)}translateY(e){return this.translateOnAxis(th,e)}translateZ(e){return this.translateOnAxis(nh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ei.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Yr.copy(e):Yr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),js.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ei.lookAt(js,Yr,this.up):ei.lookAt(Yr,js,this.up),this.quaternion.setFromRotationMatrix(ei),s&&(ei.extractRotation(s.matrixWorld),os.setFromRotationMatrix(ei),this.quaternion.premultiply(os.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ih),cs.child=e,this.dispatchEvent(cs),cs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Kf),Xo.child=e,this.dispatchEvent(Xo),Xo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ei.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ei.multiply(e.parent.matrixWorld)),e.applyMatrix4(ei),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ih),cs.child=e,this.dispatchEvent(cs),cs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,e,Xf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,jf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};vt.DEFAULT_UP=new U(0,1,0);vt.DEFAULT_MATRIX_AUTO_UPDATE=!0;vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Tn=new U,ti=new U,jo=new U,ni=new U,ls=new U,hs=new U,sh=new U,Ko=new U,Yo=new U,Zo=new U,Jo=new rt,$o=new rt,Qo=new rt,wi=class i{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Tn.subVectors(e,t),s.cross(Tn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Tn.subVectors(s,t),ti.subVectors(n,t),jo.subVectors(e,t);let a=Tn.dot(Tn),o=Tn.dot(ti),c=Tn.dot(jo),l=ti.dot(ti),h=ti.dot(jo),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(l*c-o*h)*f,g=(a*h-o*c)*f;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ni)===null?!1:ni.x>=0&&ni.y>=0&&ni.x+ni.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,ni)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ni.x),c.addScaledVector(a,ni.y),c.addScaledVector(o,ni.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return Jo.setScalar(0),$o.setScalar(0),Qo.setScalar(0),Jo.fromBufferAttribute(e,t),$o.fromBufferAttribute(e,n),Qo.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Jo,r.x),a.addScaledVector($o,r.y),a.addScaledVector(Qo,r.z),a}static isFrontFacing(e,t,n,s){return Tn.subVectors(n,t),ti.subVectors(e,t),Tn.cross(ti).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Tn.subVectors(this.c,this.b),ti.subVectors(this.a,this.b),Tn.cross(ti).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;ls.subVectors(s,n),hs.subVectors(r,n),Ko.subVectors(e,n);let c=ls.dot(Ko),l=hs.dot(Ko);if(c<=0&&l<=0)return t.copy(n);Yo.subVectors(e,s);let h=ls.dot(Yo),u=hs.dot(Yo);if(h>=0&&u<=h)return t.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(n).addScaledVector(ls,a);Zo.subVectors(e,r);let p=ls.dot(Zo),g=hs.dot(Zo);if(g>=0&&p<=g)return t.copy(r);let b=p*l-c*g;if(b<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(hs,o);let m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return sh.subVectors(r,s),o=(u-h)/(u-h+(p-g)),t.copy(s).addScaledVector(sh,o);let d=1/(m+b+f);return a=b*d,o=f*d,t.copy(n).addScaledVector(ls,a).addScaledVector(hs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},yu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mi={h:0,s:0,l:0},Zr={h:0,s:0,l:0};function ec(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ne=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=St){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Qe.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=Qe.workingColorSpace){return this.r=e,this.g=t,this.b=n,Qe.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=Qe.workingColorSpace){if(e=Hc(e,1),t=je(t,0,1),n=je(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=ec(a,r,e+1/3),this.g=ec(a,r,e),this.b=ec(a,r,e-1/3)}return Qe.toWorkingColorSpace(this,s),this}setStyle(e,t=St){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=St){let n=yu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ri(e.r),this.g=ri(e.g),this.b=ri(e.b),this}copyLinearToSRGB(e){return this.r=ms(e.r),this.g=ms(e.g),this.b=ms(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=St){return Qe.fromWorkingColorSpace(Ht.copy(this),e),Math.round(je(Ht.r*255,0,255))*65536+Math.round(je(Ht.g*255,0,255))*256+Math.round(je(Ht.b*255,0,255))}getHexString(e=St){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Qe.workingColorSpace){Qe.fromWorkingColorSpace(Ht.copy(this),t);let n=Ht.r,s=Ht.g,r=Ht.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Qe.workingColorSpace){return Qe.fromWorkingColorSpace(Ht.copy(this),t),e.r=Ht.r,e.g=Ht.g,e.b=Ht.b,e}getStyle(e=St){Qe.fromWorkingColorSpace(Ht.copy(this),e);let t=Ht.r,n=Ht.g,s=Ht.b;return e!==St?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Mi),this.setHSL(Mi.h+e,Mi.s+t,Mi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Mi),e.getHSL(Zr);let n=er(Mi.h,Zr.h,t),s=er(Mi.s,Zr.s,t),r=er(Mi.l,Zr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ht=new Ne;Ne.NAMES=yu;var Yf=0,$t=class extends Bn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Yf++}),this.uuid=In(),this.name="",this.type="Material",this.blending=Fi,this.side=cn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=pa,this.blendDst=ma,this.blendEquation=Ei,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ne(0,0,0),this.blendAlpha=0,this.depthFunc=Ni,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=dc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ui,this.stencilZFail=Ui,this.stencilZPass=Ui,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Fi&&(n.blending=this.blending),this.side!==cn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==pa&&(n.blendSrc=this.blendSrc),this.blendDst!==ma&&(n.blendDst=this.blendDst),this.blendEquation!==Ei&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ni&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==dc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ui&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ui&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ui&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ln=class extends $t{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.combine=Ac,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Et=new U,Jr=new De,Zf=0,wt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Zf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ga,this.updateRanges=[],this.gpuType=bn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Jr.fromBufferAttribute(this,t),Jr.applyMatrix3(e),this.setXY(t,Jr.x,Jr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix3(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix4(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyNormalMatrix(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.transformDirection(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Rn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=dt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Rn(t,this.array)),t}setX(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Rn(t,this.array)),t}setY(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Rn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Rn(t,this.array)),t}setW(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),s=dt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),s=dt(s,this.array),r=dt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ga&&(e.usage=this.usage),e}};var sr=class extends wt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var rr=class extends wt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var on=class extends wt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Jf=0,mn=new Ge,tc=new vt,us=new U,an=new jt,Ks=new jt,Lt=new U,Gt=class i extends Bn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Jf++}),this.uuid=In(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Gc(e)?rr:sr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new We().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return mn.makeRotationFromQuaternion(e),this.applyMatrix4(mn),this}rotateX(e){return mn.makeRotationX(e),this.applyMatrix4(mn),this}rotateY(e){return mn.makeRotationY(e),this.applyMatrix4(mn),this}rotateZ(e){return mn.makeRotationZ(e),this.applyMatrix4(mn),this}translate(e,t,n){return mn.makeTranslation(e,t,n),this.applyMatrix4(mn),this}scale(e,t,n){return mn.makeScale(e,t,n),this.applyMatrix4(mn),this}lookAt(e){return tc.lookAt(e),tc.updateMatrix(),this.applyMatrix4(tc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(us).negate(),this.translate(us.x,us.y,us.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new on(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new jt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];an.setFromBufferAttribute(r),this.morphTargetsRelative?(Lt.addVectors(this.boundingBox.min,an.min),this.boundingBox.expandByPoint(Lt),Lt.addVectors(this.boundingBox.max,an.max),this.boundingBox.expandByPoint(Lt)):(this.boundingBox.expandByPoint(an.min),this.boundingBox.expandByPoint(an.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Jt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(an.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ks.setFromBufferAttribute(o),this.morphTargetsRelative?(Lt.addVectors(an.min,Ks.min),an.expandByPoint(Lt),Lt.addVectors(an.max,Ks.max),an.expandByPoint(Lt)):(an.expandByPoint(Ks.min),an.expandByPoint(Ks.max))}an.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Lt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Lt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Lt.fromBufferAttribute(o,l),c&&(us.fromBufferAttribute(e,l),Lt.add(us)),s=Math.max(s,n.distanceToSquared(Lt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new wt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let F=0;F<n.count;F++)o[F]=new U,c[F]=new U;let l=new U,h=new U,u=new U,f=new De,p=new De,g=new De,b=new U,m=new U;function d(F,w,y){l.fromBufferAttribute(n,F),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,y),f.fromBufferAttribute(r,F),p.fromBufferAttribute(r,w),g.fromBufferAttribute(r,y),h.sub(l),u.sub(l),p.sub(f),g.sub(f);let L=1/(p.x*g.y-g.x*p.y);isFinite(L)&&(b.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(L),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(L),o[F].add(b),o[w].add(b),o[y].add(b),c[F].add(m),c[w].add(m),c[y].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let F=0,w=S.length;F<w;++F){let y=S[F],L=y.start,K=y.count;for(let H=L,W=L+K;H<W;H+=3)d(e.getX(H+0),e.getX(H+1),e.getX(H+2))}let M=new U,x=new U,T=new U,A=new U;function C(F){T.fromBufferAttribute(s,F),A.copy(T);let w=o[F];M.copy(w),M.sub(T.multiplyScalar(T.dot(w))).normalize(),x.crossVectors(A,w);let L=x.dot(c[F])<0?-1:1;a.setXYZW(F,M.x,M.y,M.z,L)}for(let F=0,w=S.length;F<w;++F){let y=S[F],L=y.start,K=y.count;for(let H=L,W=L+K;H<W;H+=3)C(e.getX(H+0)),C(e.getX(H+1)),C(e.getX(H+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new wt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new U,r=new U,a=new U,o=new U,c=new U,l=new U,h=new U,u=new U;if(e)for(let f=0,p=e.count;f<p;f+=3){let g=e.getX(f+0),b=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,b),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,b),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(b,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,p=t.count;f<p;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Lt.fromBufferAttribute(e,t),Lt.normalize(),e.setXYZ(t,Lt.x,Lt.y,Lt.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,f=new l.constructor(c.length*h),p=0,g=0;for(let b=0,m=c.length;b<m;b++){o.isInterleavedBufferAttribute?p=c[b]*o.data.stride+o.offset:p=c[b]*h;for(let d=0;d<h;d++)f[g++]=l[p++]}return new wt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let f=l[h],p=e(f,n);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let p=l[u];h.push(p.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},rh=new Ge,Li=new Hn,$r=new Jt,ah=new U,Qr=new U,ea=new U,ta=new U,nc=new U,na=new U,oh=new U,ia=new U,yt=class extends vt{constructor(e=new Gt,t=new Ln){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){na.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(nc.fromBufferAttribute(u,e),a?na.addScaledVector(nc,h):na.addScaledVector(nc.sub(t),h))}t.add(na)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),$r.copy(n.boundingSphere),$r.applyMatrix4(r),Li.copy(e.ray).recast(e.near),!($r.containsPoint(Li.origin)===!1&&(Li.intersectSphere($r,ah)===null||Li.origin.distanceToSquared(ah)>(e.far-e.near)**2))&&(rh.copy(r).invert(),Li.copy(e.ray).applyMatrix4(rh),!(n.boundingBox!==null&&Li.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Li)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,b=f.length;g<b;g++){let m=f[g],d=a[m.materialIndex],S=Math.max(m.start,p.start),M=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let x=S,T=M;x<T;x+=3){let A=o.getX(x),C=o.getX(x+1),F=o.getX(x+2);s=sa(this,d,e,n,l,h,u,A,C,F),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),b=Math.min(o.count,p.start+p.count);for(let m=g,d=b;m<d;m+=3){let S=o.getX(m),M=o.getX(m+1),x=o.getX(m+2);s=sa(this,a,e,n,l,h,u,S,M,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,b=f.length;g<b;g++){let m=f[g],d=a[m.materialIndex],S=Math.max(m.start,p.start),M=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let x=S,T=M;x<T;x+=3){let A=x,C=x+1,F=x+2;s=sa(this,d,e,n,l,h,u,A,C,F),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),b=Math.min(c.count,p.start+p.count);for(let m=g,d=b;m<d;m+=3){let S=m,M=m+1,x=m+2;s=sa(this,a,e,n,l,h,u,S,M,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function $f(i,e,t,n,s,r,a,o){let c;if(e.side===Yt?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===cn,o),c===null)return null;ia.copy(o),ia.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(ia);return l<t.near||l>t.far?null:{distance:l,point:ia.clone(),object:i}}function sa(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,Qr),i.getVertexPosition(c,ea),i.getVertexPosition(l,ta);let h=$f(i,e,t,n,Qr,ea,ta,oh);if(h){let u=new U;wi.getBarycoord(oh,Qr,ea,ta,u),s&&(h.uv=wi.getInterpolatedAttribute(s,o,c,l,u,new De)),r&&(h.uv1=wi.getInterpolatedAttribute(r,o,c,l,u,new De)),a&&(h.normal=wi.getInterpolatedAttribute(a,o,c,l,u,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new U,materialIndex:0};wi.getNormal(Qr,ea,ta,f.normal),h.face=f,h.barycoord=u}return h}var ai=class i extends Gt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],f=0,p=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new on(l,3)),this.setAttribute("normal",new on(h,3)),this.setAttribute("uv",new on(u,2));function g(b,m,d,S,M,x,T,A,C,F,w){let y=x/C,L=T/F,K=x/2,H=T/2,W=A/2,te=C+1,G=F+1,re=0,q=0,le=new U;for(let _e=0;_e<G;_e++){let Re=_e*L-H;for(let Oe=0;Oe<te;Oe++){let Ve=Oe*y-K;le[b]=Ve*S,le[m]=Re*M,le[d]=W,l.push(le.x,le.y,le.z),le[b]=0,le[m]=0,le[d]=A>0?1:-1,h.push(le.x,le.y,le.z),u.push(Oe/C),u.push(1-_e/F),re+=1}}for(let _e=0;_e<F;_e++)for(let Re=0;Re<C;Re++){let Oe=f+Re+te*_e,Ve=f+Re+te*(_e+1),Z=f+(Re+1)+te*(_e+1),oe=f+(Re+1)+te*_e;c.push(Oe,Ve,oe),c.push(Ve,Z,oe),q+=6}o.addGroup(p,q,w),p+=q,f+=re}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ji(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Vt(i){let e={};for(let t=0;t<i.length;t++){let n=ji(i[t]);for(let s in n)e[s]=n[s]}return e}function Qf(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Vc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Qe.workingColorSpace}var Mu={clone:ji,merge:Vt},ed=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,td=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Kt=class extends $t{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ed,this.fragmentShader=td,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ji(e.uniforms),this.uniformsGroups=Qf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},ar=class extends vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ge,this.projectionMatrix=new Ge,this.projectionMatrixInverse=new Ge,this.coordinateSystem=kn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Si=new U,ch=new De,lh=new De,Dt=class extends ar{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Bi*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Qs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Bi*2*Math.atan(Math.tan(Qs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Si.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Si.x,Si.y).multiplyScalar(-e/Si.z),Si.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Si.x,Si.y).multiplyScalar(-e/Si.z)}getViewSize(e,t){return this.getViewBounds(e,ch,lh),t.subVectors(lh,ch)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Qs*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},fs=-90,ds=1,va=class extends vt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Dt(fs,ds,e,t);s.layers=this.layers,this.add(s);let r=new Dt(fs,ds,e,t);r.layers=this.layers,this.add(r);let a=new Dt(fs,ds,e,t);a.layers=this.layers,this.add(a);let o=new Dt(fs,ds,e,t);o.layers=this.layers,this.add(o);let c=new Dt(fs,ds,e,t);c.layers=this.layers,this.add(c);let l=new Dt(fs,ds,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===kn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===nr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=b,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},or=class extends Ut{constructor(e=[],t=Wi,n,s,r,a,o,c,l,h){super(e,t,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ya=class extends zn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new or(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Ot}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ai(5,5,5),r=new Kt({name:"CubemapFromEquirect",uniforms:ji(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Yt,blending:di});r.uniforms.tEquirect.value=t;let a=new yt(s,r),o=t.minFilter;return t.minFilter===Un&&(t.minFilter=Ot),new va(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Cn=class extends vt{constructor(){super(),this.isGroup=!0,this.type="Group"}},nd={type:"move"},ys=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Cn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Cn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Cn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let b of e.hand.values()){let m=t.getJointPose(b,n),d=this._getHandJoint(l,b);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,g=.005;l.inputState.pinching&&f>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(nd)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Cn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var cr=class extends vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pn,this.environmentIntensity=1,this.environmentRotation=new Pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ms=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ga,this.updateRanges=[],this.version=0,this.uuid=In()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=In()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=In()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},qt=new U,Ss=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix4(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyNormalMatrix(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.transformDirection(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Rn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=dt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Rn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Rn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Rn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Rn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),s=dt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),s=dt(s,this.array),r=dt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new wt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var hh=new U,uh=new rt,fh=new rt,id=new U,dh=new Ge,ra=new U,ic=new Jt,ph=new Ge,sc=new Hn,lr=class extends yt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=lc,this.bindMatrix=new Ge,this.bindMatrixInverse=new Ge,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new jt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ra),this.boundingBox.expandByPoint(ra)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Jt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ra),this.boundingSphere.expandByPoint(ra)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ic.copy(this.boundingSphere),ic.applyMatrix4(s),e.ray.intersectsSphere(ic)!==!1&&(ph.copy(s).invert(),sc.copy(e.ray).applyMatrix4(ph),!(this.boundingBox!==null&&sc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,sc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new rt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===lc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===ru?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;uh.fromBufferAttribute(s.attributes.skinIndex,e),fh.fromBufferAttribute(s.attributes.skinWeight,e),hh.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let a=fh.getComponent(r);if(a!==0){let o=uh.getComponent(r);dh.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(id.copy(hh).applyMatrix4(dh),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},ws=class extends vt{constructor(){super(),this.isBone=!0,this.type="Bone"}},hr=class extends Ut{constructor(e=null,t=1,n=1,s,r,a,o,c,l=Nt,h=Nt,u,f){super(null,a,o,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},mh=new Ge,sd=new Ge,ur=class i{constructor(e=[],t=[]){this.uuid=In(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ge)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ge;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:sd;mh.multiplyMatrices(o,t[r]),mh.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new hr(t,e,e,hn,bn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new ws),this.bones.push(a),this.boneInverses.push(new Ge().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},Ai=class extends wt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ps=new Ge,gh=new Ge,aa=[],bh=new jt,rd=new Ge,Ys=new yt,Zs=new Jt,fr=class extends yt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ai(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,rd)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new jt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ps),bh.copy(e.boundingBox).applyMatrix4(ps),this.boundingBox.union(bh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Jt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ps),Zs.copy(e.boundingSphere).applyMatrix4(ps),this.boundingSphere.union(Zs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Ys.geometry=this.geometry,Ys.material=this.material,Ys.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Zs.copy(this.boundingSphere),Zs.applyMatrix4(n),e.ray.intersectsSphere(Zs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ps),gh.multiplyMatrices(n,ps),Ys.matrixWorld=gh,Ys.raycast(e,aa);for(let a=0,o=aa.length;a<o;a++){let c=aa[a];c.instanceId=r,c.object=this,t.push(c)}aa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ai(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new hr(new Float32Array(s*this.count),s,this.count,Ka,bn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},rc=new U,ad=new U,od=new We,Ft=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=rc.subVectors(n,t).cross(ad.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(rc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||od.getNormalMatrix(e),s=this.coplanarPoint(rc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Di=new Jt,oa=new U,Es=class{constructor(e=new Ft,t=new Ft,n=new Ft,s=new Ft,r=new Ft,a=new Ft){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=kn){let n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],h=s[5],u=s[6],f=s[7],p=s[8],g=s[9],b=s[10],m=s[11],d=s[12],S=s[13],M=s[14],x=s[15];if(n[0].setComponents(c-r,f-l,m-p,x-d).normalize(),n[1].setComponents(c+r,f+l,m+p,x+d).normalize(),n[2].setComponents(c+a,f+h,m+g,x+S).normalize(),n[3].setComponents(c-a,f-h,m-g,x-S).normalize(),n[4].setComponents(c-o,f-u,m-b,x-M).normalize(),t===kn)n[5].setComponents(c+o,f+u,m+b,x+M).normalize();else if(t===nr)n[5].setComponents(o,u,b,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Di.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Di.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Di)}intersectsSprite(e){return Di.center.set(0,0,0),Di.radius=.7071067811865476,Di.applyMatrix4(e.matrixWorld),this.intersectsSphere(Di)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(oa.x=s.normal.x>0?e.max.x:e.min.x,oa.y=s.normal.y>0?e.max.y:e.min.y,oa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(oa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var As=class extends $t{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ne(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ma=new U,Sa=new U,_h=new Ge,Js=new Hn,ca=new Jt,ac=new U,xh=new U,zi=class extends vt{constructor(e=new Gt,t=new As){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Ma.fromBufferAttribute(t,s-1),Sa.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Ma.distanceTo(Sa);e.setAttribute("lineDistance",new on(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ca.copy(n.boundingSphere),ca.applyMatrix4(s),ca.radius+=r,e.ray.intersectsSphere(ca)===!1)return;_h.copy(s).invert(),Js.copy(e.ray).applyMatrix4(_h);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let p=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let b=p,m=g-1;b<m;b+=l){let d=h.getX(b),S=h.getX(b+1),M=la(this,e,Js,c,d,S,b);M&&t.push(M)}if(this.isLineLoop){let b=h.getX(g-1),m=h.getX(p),d=la(this,e,Js,c,b,m,g-1);d&&t.push(d)}}else{let p=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let b=p,m=g-1;b<m;b+=l){let d=la(this,e,Js,c,b,b+1,b);d&&t.push(d)}if(this.isLineLoop){let b=la(this,e,Js,c,g-1,p,g-1);b&&t.push(b)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function la(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(Ma.fromBufferAttribute(o,s),Sa.fromBufferAttribute(o,r),t.distanceSqToSegment(Ma,Sa,ac,xh)>n)return;ac.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(ac);if(!(l<e.near||l>e.far))return{distance:l,point:xh.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var vh=new U,yh=new U,dr=class extends zi{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)vh.fromBufferAttribute(t,s),yh.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+vh.distanceTo(yh);e.setAttribute("lineDistance",new on(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},pr=class extends zi{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ts=class extends $t{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ne(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Mh=new Ge,pc=new Hn,ha=new Jt,ua=new U,mr=class extends vt{constructor(e=new Gt,t=new Ts){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ha.copy(n.boundingSphere),ha.applyMatrix4(s),ha.radius+=r,e.ray.intersectsSphere(ha)===!1)return;Mh.copy(s).invert(),pc.copy(e.ray).applyMatrix4(Mh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,a.start),p=Math.min(l.count,a.start+a.count);for(let g=f,b=p;g<b;g++){let m=l.getX(g);ua.fromBufferAttribute(u,m),Sh(ua,m,c,s,e,t,this)}}else{let f=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let g=f,b=p;g<b;g++)ua.fromBufferAttribute(u,g),Sh(ua,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Sh(i,e,t,n,s,r,a){let o=pc.distanceSqToPoint(i);if(o<t){let c=new U;pc.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var gr=class extends Ut{constructor(e,t,n=Ti,s,r,a,o=Nt,c=Nt,l,h=bs){if(h!==bs&&h!==Fs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super(null,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new xs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}};var oi=class i extends Gt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=e/o,f=t/c,p=[],g=[],b=[],m=[];for(let d=0;d<h;d++){let S=d*f-a;for(let M=0;M<l;M++){let x=M*u-r;g.push(x,-S,0),b.push(0,0,1),m.push(M/o),m.push(1-d/c)}}for(let d=0;d<c;d++)for(let S=0;S<o;S++){let M=S+l*d,x=S+l*(d+1),T=S+1+l*(d+1),A=S+1+l*d;p.push(M,x,A),p.push(x,T,A)}this.setIndex(p),this.setAttribute("position",new on(g,3)),this.setAttribute("normal",new on(b,3)),this.setAttribute("uv",new on(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Gn=class extends $t{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ne(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=kc,this.normalScale=new De(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Qt=class extends Gn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new De(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return je(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ne(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ne(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ne(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var wa=class extends $t{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ou,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ea=class extends $t{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function fa(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function cd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ld(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function wh(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let c=0;c!==e;++c)s[a++]=i[o+c]}return s}function Su(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var ci=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Aa=class extends ci{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:hc,endingEnd:hc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case uc:r=e,o=2*t-n;break;case fc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case uc:a=e,c=2*n-t;break;case fc:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(n-t)/(s-t),b=g*g,m=b*g,d=-f*m+2*f*b-f*g,S=(1+f)*m+(-1.5-2*f)*b+(-.5+f)*g+1,M=(-1-p)*m+(1.5+p)*b+.5*g,x=p*m-p*b;for(let T=0;T!==o;++T)r[T]=d*a[h+T]+S*a[l+T]+M*a[c+T]+x*a[u+T];return r}},Ta=class extends ci{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==o;++f)r[f]=a[l+f]*u+a[c+f]*h;return r}},Ra=class extends ci{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},en=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=fa(t,this.TimeBufferType),this.values=fa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:fa(e.times,Array),values:fa(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ra(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ta(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Aa(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Oi:t=this.InterpolantFactoryMethodDiscrete;break;case ki:t=this.InterpolantFactoryMethodLinear;break;case da:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Oi;case this.InterpolantFactoryMethodLinear:return ki;case this.InterpolantFactoryMethodSmooth:return da}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&cd(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===da,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let u=o*n,f=u-n,p=u+n;for(let g=0;g!==n;++g){let b=t[u+g];if(b!==t[f+g]||b!==t[p+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*n,f=a*n;for(let p=0;p!==n;++p)t[f+p]=t[u+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};en.prototype.ValueTypeName="";en.prototype.TimeBufferType=Float32Array;en.prototype.ValueBufferType=Float32Array;en.prototype.DefaultInterpolation=ki;var li=class extends en{constructor(e,t,n){super(e,t,n)}};li.prototype.ValueTypeName="bool";li.prototype.ValueBufferType=Array;li.prototype.DefaultInterpolation=Oi;li.prototype.InterpolantFactoryMethodLinear=void 0;li.prototype.InterpolantFactoryMethodSmooth=void 0;var br=class extends en{constructor(e,t,n,s){super(e,t,n,s)}};br.prototype.ValueTypeName="color";var Vn=class extends en{constructor(e,t,n,s){super(e,t,n,s)}};Vn.prototype.ValueTypeName="number";var Ca=class extends ci{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)Xt.slerpFlat(r,0,a,l-o,a,l,c);return r}},Wn=class extends en{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Ca(this.times,this.values,this.getValueSize(),e)}};Wn.prototype.ValueTypeName="quaternion";Wn.prototype.InterpolantFactoryMethodSmooth=void 0;var hi=class extends en{constructor(e,t,n){super(e,t,n)}};hi.prototype.ValueTypeName="string";hi.prototype.ValueBufferType=Array;hi.prototype.DefaultInterpolation=Oi;hi.prototype.InterpolantFactoryMethodLinear=void 0;hi.prototype.InterpolantFactoryMethodSmooth=void 0;var qn=class extends en{constructor(e,t,n,s){super(e,t,n,s)}};qn.prototype.ValueTypeName="vector";var _r=class{constructor(e="",t=-1,n=[],s=au){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=In(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(ud(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,a=n.length;r!==a;++r)t.push(en.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let h=ld(c);c=wh(c,1,h),l=wh(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new Vn(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],h=l.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(l)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,p,g,b){if(p.length!==0){let m=[],d=[];Su(p,m,d,g),m.length!==0&&b.push(new u(f,m,d))}},s=[],r=e.name||"default",a=e.fps||30,o=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let f=l[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let p={},g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let b=0;b<f[g].morphTargets.length;b++)p[f[g].morphTargets[b]]=-1;for(let b in p){let m=[],d=[];for(let S=0;S!==f[g].morphTargets.length;++S){let M=f[g];m.push(M.time),d.push(M.morphTarget===b?1:0)}s.push(new Vn(".morphTargetInfluence["+b+"]",m,d))}c=p.length*a}else{let p=".bones["+t[u].name+"]";n(qn,p+".position",f,"pos",s),n(Wn,p+".quaternion",f,"rot",s),n(qn,p+".scale",f,"scl",s)}}return s.length===0?null:new this(r,c,s,o)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function hd(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Vn;case"vector":case"vector2":case"vector3":case"vector4":return qn;case"color":return br;case"quaternion":return Wn;case"bool":case"boolean":return li;case"string":return hi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function ud(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=hd(i.type);if(i.times===void 0){let t=[],n=[];Su(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var si={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Ia=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let p=l[u],g=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},wu=new Ia,Xn=class{constructor(e){this.manager=e!==void 0?e:wu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Xn.DEFAULT_MATERIAL_NAME="__DEFAULT";var ii={},mc=class extends Error{constructor(e,t){super(e),this.response=t}},Rs=class extends Xn{constructor(e){super(e),this.mimeType="",this.responseType=""}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=si.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(ii[e]!==void 0){ii[e].push({onLoad:t,onProgress:n,onError:s});return}ii[e]=[],ii[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=ii[e],u=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),p=f?parseInt(f):0,g=p!==0,b=0,m=new ReadableStream({start(d){S();function S(){u.read().then(({done:M,value:x})=>{if(M)d.close();else{b+=x.byteLength;let T=new ProgressEvent("progress",{lengthComputable:g,loaded:b,total:p});for(let A=0,C=h.length;A<C;A++){let F=h[A];F.onProgress&&F.onProgress(T)}d.enqueue(x),S()}},M=>{d.error(M)})}}});return new Response(m)}else throw new mc(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o==="")return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),f=u&&u[1]?u[1].toLowerCase():void 0,p=new TextDecoder(f);return l.arrayBuffer().then(g=>p.decode(g))}}}).then(l=>{si.add(e,l);let h=ii[e];delete ii[e];for(let u=0,f=h.length;u<f;u++){let p=h[u];p.onLoad&&p.onLoad(l)}}).catch(l=>{let h=ii[e];if(h===void 0)throw this.manager.itemError(e),l;delete ii[e];for(let u=0,f=h.length;u<f;u++){let p=h[u];p.onError&&p.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var Pa=class extends Xn{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=si.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;let o=_s("img");function c(){h(),si.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(u){h(),s&&s(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}};var Hi=class extends Xn{constructor(e){super(e)}load(e,t,n,s){let r=new Ut,a=new Pa(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Gi=class extends vt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ne(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},xr=class extends Gi{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ne(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},oc=new Ge,Eh=new U,Ah=new U,vr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new De(512,512),this.map=null,this.mapPass=null,this.matrix=new Ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Es,this._frameExtents=new De(1,1),this._viewportCount=1,this._viewports=[new rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Eh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Eh),Ah.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ah),t.updateMatrixWorld(),oc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(oc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(oc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},gc=class extends vr{constructor(){super(new Dt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=Bi*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},yr=class extends Gi{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.target=new vt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new gc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Th=new Ge,$s=new U,cc=new U,bc=class extends vr{constructor(){super(new Dt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new De(4,2),this._viewportCount=6,this._viewports=[new rt(2,1,1,1),new rt(0,1,1,1),new rt(3,1,1,1),new rt(1,1,1,1),new rt(3,0,1,1),new rt(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),$s.setFromMatrixPosition(e.matrixWorld),n.position.copy($s),cc.copy(n.position),cc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(cc),n.updateMatrixWorld(),s.makeTranslation(-$s.x,-$s.y,-$s.z),Th.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Th)}},Mr=class extends Gi{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new bc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},ui=class extends ar{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},_c=class extends vr{constructor(){super(new ui(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Vi=class extends Gi{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.target=new vt,this.shadow=new _c}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var fi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Sr=class extends Xn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=si.get(e);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{s&&s(l)});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return si.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),si.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});si.add(e,c),r.manager.itemStart(e)}};var La=class extends Dt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}};var Wc="\\[\\]\\.:\\/",fd=new RegExp("["+Wc+"]","g"),qc="[^"+Wc+"]",dd="[^"+Wc.replace("\\.","")+"]",pd=/((?:WC+[\/:])*)/.source.replace("WC",qc),md=/(WCOD+)?/.source.replace("WCOD",dd),gd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",qc),bd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",qc),_d=new RegExp("^"+pd+md+gd+bd+"$"),xd=["material","materials","bones","map"],xc=class{constructor(e,t,n){let s=n||gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},gt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(fd,"")}static parseTrackName(e){let t=_d.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);xd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};gt.Composite=xc;gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};gt.prototype.GetterByBindingType=[gt.prototype._getValue_direct,gt.prototype._getValue_array,gt.prototype._getValue_arrayElement,gt.prototype._getValue_toArray];gt.prototype.SetterByBindingTypeAndVersioning=[[gt.prototype._setValue_direct,gt.prototype._setValue_direct_setNeedsUpdate,gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_array,gt.prototype._setValue_array_setNeedsUpdate,gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_arrayElement,gt.prototype._setValue_arrayElement_setNeedsUpdate,gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_fromArray,gt.prototype._setValue_fromArray_setNeedsUpdate,gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Z0=new Float32Array(1);var Rh=new Ge,Cs=class{constructor(e,t,n=0,s=1/0){this.ray=new Hn(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new vs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Rh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Rh),this}intersectObject(e,t=!0,n=[]){return vc(e,this,n,t),n.sort(Ch),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)vc(e[s],this,n,t);return n.sort(Ch),n}};function Ch(i,e){return i.distance-e.distance}function vc(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)vc(r[a],e,t,!0)}}var Is=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=je(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(je(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var wr=class extends Bn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Xc(i,e,t,n){let s=vd(n);switch(t){case Pc:return i*e;case Dc:return i*e;case Uc:return i*e*2;case Ka:return i*e/s.components*s.byteLength;case Ya:return i*e/s.components*s.byteLength;case Fc:return i*e*2/s.components*s.byteLength;case Za:return i*e*2/s.components*s.byteLength;case Lc:return i*e*3/s.components*s.byteLength;case hn:return i*e*4/s.components*s.byteLength;case Ja:return i*e*4/s.components*s.byteLength;case Ar:case Tr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Rr:case Cr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Qa:case to:return Math.max(i,16)*Math.max(e,8)/4;case $a:case eo:return Math.max(i,8)*Math.max(e,8)/2;case no:case io:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case so:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ro:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ao:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case oo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case co:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case lo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ho:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case uo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case fo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case po:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case mo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case go:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case bo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case _o:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case xo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ir:case vo:case yo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Nc:case Mo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case So:case wo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function vd(i){switch(i){case Kn:case Rc:return{byteLength:1,components:1};case Ls:case Cc:case Ds:return{byteLength:2,components:1};case Xa:case ja:return{byteLength:2,components:4};case Ti:case qa:case bn:return{byteLength:4,components:1};case Ic:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Da}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Da);function Ku(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function yd(i){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),o.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,h);else{u.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<u.length;p++){let g=u[f],b=u[p];b.start<=g.start+g.count+1?g.count=Math.max(g.count,b.start+b.count-g.start):(++f,u[f]=b)}u.length=f+1;for(let p=0,g=u.length;p<g;p++){let b=u[p];i.bufferSubData(l,b.start*h.BYTES_PER_ELEMENT,h,b.start,b.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Md=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Sd=`#ifdef USE_ALPHAHASH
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
#endif`,wd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ed=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ad=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Td=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Rd=`#ifdef USE_AOMAP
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
#endif`,Cd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Id=`#ifdef USE_BATCHING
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
#endif`,Pd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ld=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Dd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ud=`float G_BlinnPhong_Implicit( ) {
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
#endif`,Nd=`#ifdef USE_BUMPMAP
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
#endif`,Od=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,kd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Bd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Hd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Gd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Vd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Wd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,qd=`#define PI 3.141592653589793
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
} // validated`,Xd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,jd=`vec3 transformedNormal = objectNormal;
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
#endif`,Kd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Yd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Zd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Jd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$d="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ep=`#ifdef USE_ENVMAP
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
#endif`,tp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,np=`#ifdef USE_ENVMAP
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
#endif`,ip=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,sp=`#ifdef USE_ENVMAP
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
#endif`,rp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ap=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,op=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,lp=`#ifdef USE_GRADIENTMAP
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
}`,hp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,up=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,fp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,dp=`uniform bool receiveShadow;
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
#endif`,pp=`#ifdef USE_ENVMAP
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
#endif`,mp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,gp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,bp=`BlinnPhongMaterial material;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,xp=`PhysicalMaterial material;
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
#endif`,vp=`struct PhysicalMaterial {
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
}`,yp=`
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
#endif`,Mp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Sp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,wp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ep=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ap=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Rp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Cp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ip=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Pp=`#if defined( USE_POINTS_UV )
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
#endif`,Dp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Up=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Fp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Np=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Op=`#ifdef USE_MORPHTARGETS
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
#endif`,kp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,zp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Hp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Wp=`#ifdef USE_NORMALMAP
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
#endif`,qp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Xp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,jp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Kp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Yp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Zp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Jp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$p=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Qp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,em=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,tm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,nm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,im=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,am=`float getShadowMask() {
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
}`,om=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cm=`#ifdef USE_SKINNING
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
#endif`,lm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,hm=`#ifdef USE_SKINNING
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
#endif`,um=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,fm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,dm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,pm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,mm=`#ifdef USE_TRANSMISSION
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
#endif`,gm=`#ifdef USE_TRANSMISSION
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
#endif`,bm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_m=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ym=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Mm=`uniform sampler2D t2D;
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
}`,Sm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Em=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Am=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tm=`#include <common>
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
}`,Cm=`#define DISTANCE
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
}`,Im=`#define DISTANCE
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
}`,Pm=`varying vec3 vWorldDirection;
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
}`,Dm=`uniform float scale;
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
}`,Um=`uniform vec3 diffuse;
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
}`,Fm=`#include <common>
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
}`,Nm=`uniform vec3 diffuse;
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
}`,Om=`#define LAMBERT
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
}`,km=`#define LAMBERT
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
}`,Bm=`#define MATCAP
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
}`,zm=`#define MATCAP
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
}`,Hm=`#define NORMAL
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
}`,Gm=`#define NORMAL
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
}`,Vm=`#define PHONG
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
}`,Wm=`#define PHONG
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
}`,qm=`#define STANDARD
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
}`,Xm=`#define STANDARD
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
}`,jm=`#define TOON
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
}`,Km=`#define TOON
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
}`,Ym=`uniform float size;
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
}`,Zm=`uniform vec3 diffuse;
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
}`,Jm=`#include <common>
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
}`,$m=`uniform vec3 color;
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
}`,Qm=`uniform float rotation;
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
}`,eg=`uniform vec3 diffuse;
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
}`,Xe={alphahash_fragment:Md,alphahash_pars_fragment:Sd,alphamap_fragment:wd,alphamap_pars_fragment:Ed,alphatest_fragment:Ad,alphatest_pars_fragment:Td,aomap_fragment:Rd,aomap_pars_fragment:Cd,batching_pars_vertex:Id,batching_vertex:Pd,begin_vertex:Ld,beginnormal_vertex:Dd,bsdfs:Ud,iridescence_fragment:Fd,bumpmap_pars_fragment:Nd,clipping_planes_fragment:Od,clipping_planes_pars_fragment:kd,clipping_planes_pars_vertex:Bd,clipping_planes_vertex:zd,color_fragment:Hd,color_pars_fragment:Gd,color_pars_vertex:Vd,color_vertex:Wd,common:qd,cube_uv_reflection_fragment:Xd,defaultnormal_vertex:jd,displacementmap_pars_vertex:Kd,displacementmap_vertex:Yd,emissivemap_fragment:Zd,emissivemap_pars_fragment:Jd,colorspace_fragment:$d,colorspace_pars_fragment:Qd,envmap_fragment:ep,envmap_common_pars_fragment:tp,envmap_pars_fragment:np,envmap_pars_vertex:ip,envmap_physical_pars_fragment:pp,envmap_vertex:sp,fog_vertex:rp,fog_pars_vertex:ap,fog_fragment:op,fog_pars_fragment:cp,gradientmap_pars_fragment:lp,lightmap_pars_fragment:hp,lights_lambert_fragment:up,lights_lambert_pars_fragment:fp,lights_pars_begin:dp,lights_toon_fragment:mp,lights_toon_pars_fragment:gp,lights_phong_fragment:bp,lights_phong_pars_fragment:_p,lights_physical_fragment:xp,lights_physical_pars_fragment:vp,lights_fragment_begin:yp,lights_fragment_maps:Mp,lights_fragment_end:Sp,logdepthbuf_fragment:wp,logdepthbuf_pars_fragment:Ep,logdepthbuf_pars_vertex:Ap,logdepthbuf_vertex:Tp,map_fragment:Rp,map_pars_fragment:Cp,map_particle_fragment:Ip,map_particle_pars_fragment:Pp,metalnessmap_fragment:Lp,metalnessmap_pars_fragment:Dp,morphinstance_vertex:Up,morphcolor_vertex:Fp,morphnormal_vertex:Np,morphtarget_pars_vertex:Op,morphtarget_vertex:kp,normal_fragment_begin:Bp,normal_fragment_maps:zp,normal_pars_fragment:Hp,normal_pars_vertex:Gp,normal_vertex:Vp,normalmap_pars_fragment:Wp,clearcoat_normal_fragment_begin:qp,clearcoat_normal_fragment_maps:Xp,clearcoat_pars_fragment:jp,iridescence_pars_fragment:Kp,opaque_fragment:Yp,packing:Zp,premultiplied_alpha_fragment:Jp,project_vertex:$p,dithering_fragment:Qp,dithering_pars_fragment:em,roughnessmap_fragment:tm,roughnessmap_pars_fragment:nm,shadowmap_pars_fragment:im,shadowmap_pars_vertex:sm,shadowmap_vertex:rm,shadowmask_pars_fragment:am,skinbase_vertex:om,skinning_pars_vertex:cm,skinning_vertex:lm,skinnormal_vertex:hm,specularmap_fragment:um,specularmap_pars_fragment:fm,tonemapping_fragment:dm,tonemapping_pars_fragment:pm,transmission_fragment:mm,transmission_pars_fragment:gm,uv_pars_fragment:bm,uv_pars_vertex:_m,uv_vertex:xm,worldpos_vertex:vm,background_vert:ym,background_frag:Mm,backgroundCube_vert:Sm,backgroundCube_frag:wm,cube_vert:Em,cube_frag:Am,depth_vert:Tm,depth_frag:Rm,distanceRGBA_vert:Cm,distanceRGBA_frag:Im,equirect_vert:Pm,equirect_frag:Lm,linedashed_vert:Dm,linedashed_frag:Um,meshbasic_vert:Fm,meshbasic_frag:Nm,meshlambert_vert:Om,meshlambert_frag:km,meshmatcap_vert:Bm,meshmatcap_frag:zm,meshnormal_vert:Hm,meshnormal_frag:Gm,meshphong_vert:Vm,meshphong_frag:Wm,meshphysical_vert:qm,meshphysical_frag:Xm,meshtoon_vert:jm,meshtoon_frag:Km,points_vert:Ym,points_frag:Zm,shadow_vert:Jm,shadow_frag:$m,sprite_vert:Qm,sprite_frag:eg},de={common:{diffuse:{value:new Ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new De(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new Ne(16777215)},opacity:{value:1},center:{value:new De(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},Yn={basic:{uniforms:Vt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.fog]),vertexShader:Xe.meshbasic_vert,fragmentShader:Xe.meshbasic_frag},lambert:{uniforms:Vt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new Ne(0)}}]),vertexShader:Xe.meshlambert_vert,fragmentShader:Xe.meshlambert_frag},phong:{uniforms:Vt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new Ne(0)},specular:{value:new Ne(1118481)},shininess:{value:30}}]),vertexShader:Xe.meshphong_vert,fragmentShader:Xe.meshphong_frag},standard:{uniforms:Vt([de.common,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.roughnessmap,de.metalnessmap,de.fog,de.lights,{emissive:{value:new Ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag},toon:{uniforms:Vt([de.common,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.gradientmap,de.fog,de.lights,{emissive:{value:new Ne(0)}}]),vertexShader:Xe.meshtoon_vert,fragmentShader:Xe.meshtoon_frag},matcap:{uniforms:Vt([de.common,de.bumpmap,de.normalmap,de.displacementmap,de.fog,{matcap:{value:null}}]),vertexShader:Xe.meshmatcap_vert,fragmentShader:Xe.meshmatcap_frag},points:{uniforms:Vt([de.points,de.fog]),vertexShader:Xe.points_vert,fragmentShader:Xe.points_frag},dashed:{uniforms:Vt([de.common,de.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xe.linedashed_vert,fragmentShader:Xe.linedashed_frag},depth:{uniforms:Vt([de.common,de.displacementmap]),vertexShader:Xe.depth_vert,fragmentShader:Xe.depth_frag},normal:{uniforms:Vt([de.common,de.bumpmap,de.normalmap,de.displacementmap,{opacity:{value:1}}]),vertexShader:Xe.meshnormal_vert,fragmentShader:Xe.meshnormal_frag},sprite:{uniforms:Vt([de.sprite,de.fog]),vertexShader:Xe.sprite_vert,fragmentShader:Xe.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xe.background_vert,fragmentShader:Xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:Xe.backgroundCube_vert,fragmentShader:Xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xe.cube_vert,fragmentShader:Xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xe.equirect_vert,fragmentShader:Xe.equirect_frag},distanceRGBA:{uniforms:Vt([de.common,de.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xe.distanceRGBA_vert,fragmentShader:Xe.distanceRGBA_frag},shadow:{uniforms:Vt([de.lights,de.fog,{color:{value:new Ne(0)},opacity:{value:1}}]),vertexShader:Xe.shadow_vert,fragmentShader:Xe.shadow_frag}};Yn.physical={uniforms:Vt([Yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new De(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new Ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new De},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new Ne(0)},specularColor:{value:new Ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new De},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag};var Eo={r:0,b:0,g:0},Ki=new Pn,tg=new Ge;function ng(i,e,t,n,s,r,a){let o=new Ne(0),c=r===!0?0:1,l,h,u=null,f=0,p=null;function g(M){let x=M.isScene===!0?M.background:null;return x&&x.isTexture&&(x=(M.backgroundBlurriness>0?t:e).get(x)),x}function b(M){let x=!1,T=g(M);T===null?d(o,c):T&&T.isColor&&(d(T,1),x=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(M,x){let T=g(x);T&&(T.isCubeTexture||T.mapping===Er)?(h===void 0&&(h=new yt(new ai(1,1,1),new Kt({name:"BackgroundCubeMaterial",uniforms:ji(Yn.backgroundCube.uniforms),vertexShader:Yn.backgroundCube.vertexShader,fragmentShader:Yn.backgroundCube.fragmentShader,side:Yt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,C,F){this.matrixWorld.copyPosition(F.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ki.copy(x.backgroundRotation),Ki.x*=-1,Ki.y*=-1,Ki.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Ki.y*=-1,Ki.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(tg.makeRotationFromEuler(Ki)),h.material.toneMapped=Qe.getTransfer(T.colorSpace)!==pt,(u!==T||f!==T.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=T,f=T.version,p=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new yt(new oi(2,2),new Kt({name:"BackgroundMaterial",uniforms:ji(Yn.background.uniforms),vertexShader:Yn.background.vertexShader,fragmentShader:Yn.background.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=Qe.getTransfer(T.colorSpace)!==pt,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||f!==T.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,u=T,f=T.version,p=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function d(M,x){M.getRGB(Eo,Vc(i)),n.buffers.color.setClear(Eo.r,Eo.g,Eo.b,x,a)}function S(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,x=1){o.set(M),c=x,d(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,d(o,c)},render:b,addToRenderList:m,dispose:S}}function ig(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(y,L,K,H,W){let te=!1,G=u(H,K,L);r!==G&&(r=G,l(r.object)),te=p(y,H,K,W),te&&g(y,H,K,W),W!==null&&e.update(W,i.ELEMENT_ARRAY_BUFFER),(te||a)&&(a=!1,x(y,L,K,H),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function c(){return i.createVertexArray()}function l(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function u(y,L,K){let H=K.wireframe===!0,W=n[y.id];W===void 0&&(W={},n[y.id]=W);let te=W[L.id];te===void 0&&(te={},W[L.id]=te);let G=te[H];return G===void 0&&(G=f(c()),te[H]=G),G}function f(y){let L=[],K=[],H=[];for(let W=0;W<t;W++)L[W]=0,K[W]=0,H[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:K,attributeDivisors:H,object:y,attributes:{},index:null}}function p(y,L,K,H){let W=r.attributes,te=L.attributes,G=0,re=K.getAttributes();for(let q in re)if(re[q].location>=0){let _e=W[q],Re=te[q];if(Re===void 0&&(q==="instanceMatrix"&&y.instanceMatrix&&(Re=y.instanceMatrix),q==="instanceColor"&&y.instanceColor&&(Re=y.instanceColor)),_e===void 0||_e.attribute!==Re||Re&&_e.data!==Re.data)return!0;G++}return r.attributesNum!==G||r.index!==H}function g(y,L,K,H){let W={},te=L.attributes,G=0,re=K.getAttributes();for(let q in re)if(re[q].location>=0){let _e=te[q];_e===void 0&&(q==="instanceMatrix"&&y.instanceMatrix&&(_e=y.instanceMatrix),q==="instanceColor"&&y.instanceColor&&(_e=y.instanceColor));let Re={};Re.attribute=_e,_e&&_e.data&&(Re.data=_e.data),W[q]=Re,G++}r.attributes=W,r.attributesNum=G,r.index=H}function b(){let y=r.newAttributes;for(let L=0,K=y.length;L<K;L++)y[L]=0}function m(y){d(y,0)}function d(y,L){let K=r.newAttributes,H=r.enabledAttributes,W=r.attributeDivisors;K[y]=1,H[y]===0&&(i.enableVertexAttribArray(y),H[y]=1),W[y]!==L&&(i.vertexAttribDivisor(y,L),W[y]=L)}function S(){let y=r.newAttributes,L=r.enabledAttributes;for(let K=0,H=L.length;K<H;K++)L[K]!==y[K]&&(i.disableVertexAttribArray(K),L[K]=0)}function M(y,L,K,H,W,te,G){G===!0?i.vertexAttribIPointer(y,L,K,W,te):i.vertexAttribPointer(y,L,K,H,W,te)}function x(y,L,K,H){b();let W=H.attributes,te=K.getAttributes(),G=L.defaultAttributeValues;for(let re in te){let q=te[re];if(q.location>=0){let le=W[re];if(le===void 0&&(re==="instanceMatrix"&&y.instanceMatrix&&(le=y.instanceMatrix),re==="instanceColor"&&y.instanceColor&&(le=y.instanceColor)),le!==void 0){let _e=le.normalized,Re=le.itemSize,Oe=e.get(le);if(Oe===void 0)continue;let Ve=Oe.buffer,Z=Oe.type,oe=Oe.bytesPerElement,xe=Z===i.INT||Z===i.UNSIGNED_INT||le.gpuType===qa;if(le.isInterleavedBufferAttribute){let he=le.data,Q=he.stride,Fe=le.offset;if(he.isInstancedInterleavedBuffer){for(let ye=0;ye<q.locationSize;ye++)d(q.location+ye,he.meshPerAttribute);y.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let ye=0;ye<q.locationSize;ye++)m(q.location+ye);i.bindBuffer(i.ARRAY_BUFFER,Ve);for(let ye=0;ye<q.locationSize;ye++)M(q.location+ye,Re/q.locationSize,Z,_e,Q*oe,(Fe+Re/q.locationSize*ye)*oe,xe)}else{if(le.isInstancedBufferAttribute){for(let he=0;he<q.locationSize;he++)d(q.location+he,le.meshPerAttribute);y.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let he=0;he<q.locationSize;he++)m(q.location+he);i.bindBuffer(i.ARRAY_BUFFER,Ve);for(let he=0;he<q.locationSize;he++)M(q.location+he,Re/q.locationSize,Z,_e,Re*oe,Re/q.locationSize*he*oe,xe)}}else if(G!==void 0){let _e=G[re];if(_e!==void 0)switch(_e.length){case 2:i.vertexAttrib2fv(q.location,_e);break;case 3:i.vertexAttrib3fv(q.location,_e);break;case 4:i.vertexAttrib4fv(q.location,_e);break;default:i.vertexAttrib1fv(q.location,_e)}}}}S()}function T(){F();for(let y in n){let L=n[y];for(let K in L){let H=L[K];for(let W in H)h(H[W].object),delete H[W];delete L[K]}delete n[y]}}function A(y){if(n[y.id]===void 0)return;let L=n[y.id];for(let K in L){let H=L[K];for(let W in H)h(H[W].object),delete H[W];delete L[K]}delete n[y.id]}function C(y){for(let L in n){let K=n[L];if(K[y.id]===void 0)continue;let H=K[y.id];for(let W in H)h(H[W].object),delete H[W];delete K[y.id]}}function F(){w(),a=!0,r!==s&&(r=s,l(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:F,resetDefaultState:w,dispose:T,releaseStatesOfGeometry:A,releaseStatesOfProgram:C,initAttributes:b,enableAttribute:m,disableUnusedAttributes:S}}function sg(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function a(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function o(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];t.update(p,n,1)}function c(l,h,u,f){if(u===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)a(l[g],h[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let g=0;for(let b=0;b<u;b++)g+=h[b]*f[b];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function rg(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(C){return!(C!==hn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){let F=C===Ds&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==Kn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==bn&&!F)}function c(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:b,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:S,maxVaryings:M,maxFragmentUniforms:x,vertexTextures:T,maxSamples:A}}function ag(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Ft,o=new We,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||n!==0||s;return s=f,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,p){let g=u.clippingPlanes,b=u.clipIntersection,m=u.clipShadows,d=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let S=r?0:n,M=S*4,x=d.clippingState||null;c.value=x,x=h(g,f,M,p);for(let T=0;T!==M;++T)x[T]=t[T];d.clippingState=x,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,p,g){let b=u!==null?u.length:0,m=null;if(b!==0){if(m=c.value,g!==!0||m===null){let d=p+b*4,S=f.matrixWorldInverse;o.getNormalMatrix(S),(m===null||m.length<d)&&(m=new Float32Array(d));for(let M=0,x=p;M!==b;++M,x+=4)a.copy(u[M]).applyMatrix4(S,o),a.normal.toArray(m,x),m[x+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,m}}function og(i){let e=new WeakMap;function t(a,o){return o===Ga?a.mapping=Wi:o===Va&&(a.mapping=qi),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Ga||o===Va)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new ya(c.height);return l.fromEquirectangularTexture(i,a),e.set(a,l),a.addEventListener("dispose",s),t(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var ks=4,Eu=[.125,.215,.35,.446,.526,.582],Ji=20,jc=new ui,Au=new Ne,Kc=null,Yc=0,Zc=0,Jc=!1,Zi=(1+Math.sqrt(5))/2,Os=1/Zi,Tu=[new U(-Zi,Os,0),new U(Zi,Os,0),new U(-Os,0,Zi),new U(Os,0,Zi),new U(0,Zi,-Os),new U(0,Zi,Os),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],cg=new U,Ro=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=cg}=r;Kc=this._renderer.getRenderTarget(),Yc=this._renderer.getActiveCubeFace(),Zc=this._renderer.getActiveMipmapLevel(),Jc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Iu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Kc,Yc,Zc),this._renderer.xr.enabled=Jc,e.scissorTest=!1,Ao(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Wi||e.mapping===qi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Kc=this._renderer.getRenderTarget(),Yc=this._renderer.getActiveCubeFace(),Zc=this._renderer.getActiveMipmapLevel(),Jc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Ot,minFilter:Ot,generateMipmaps:!1,type:Ds,format:hn,colorSpace:kt,depthBuffer:!1},s=Ru(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ru(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=lg(r)),this._blurMaterial=hg(r,e,t)}return s}_compileMaterial(e){let t=new yt(this._lodPlanes[0],e);this._renderer.compile(t,jc)}_sceneToCubeUV(e,t,n,s,r){let c=new Dt(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,p=u.toneMapping;u.getClearColor(Au),u.toneMapping=pi,u.autoClear=!1;let g=new Ln({name:"PMREM.Background",side:Yt,depthWrite:!1,depthTest:!1}),b=new yt(new ai,g),m=!1,d=e.background;d?d.isColor&&(g.color.copy(d),e.background=null,m=!0):(g.color.copy(Au),m=!0);for(let S=0;S<6;S++){let M=S%3;M===0?(c.up.set(0,l[S],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[S],r.y,r.z)):M===1?(c.up.set(0,0,l[S]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[S],r.z)):(c.up.set(0,l[S],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[S]));let x=this._cubeSize;Ao(s,M*x,S>2?x:0,x,x),u.setRenderTarget(s),m&&u.render(b,c),u.render(e,c)}b.geometry.dispose(),b.material.dispose(),u.toneMapping=p,u.autoClear=f,e.background=d}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Wi||e.mapping===qi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Iu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Cu());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new yt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;Ao(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,jc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Tu[(s-r-1)%Tu.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new yt(this._lodPlanes[s],l),f=l.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Ji-1),b=r/g,m=isFinite(r)?1+Math.floor(h*b):Ji;m>Ji&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ji}`);let d=[],S=0;for(let C=0;C<Ji;++C){let F=C/b,w=Math.exp(-F*F/2);d.push(w),C===0?S+=w:C<m&&(S+=2*w)}for(let C=0;C<d.length;C++)d[C]=d[C]/S;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:M}=this;f.dTheta.value=g,f.mipInt.value=M-n;let x=this._sizeLods[s],T=3*x*(s>M-ks?s-M+ks:0),A=4*(this._cubeSize-x);Ao(t,T,A,3*x,2*x),c.setRenderTarget(t),c.render(u,jc)}};function lg(i){let e=[],t=[],n=[],s=i,r=i-ks+1+Eu.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let c=1/o;a>i-ks?c=Eu[a-i+ks-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,b=3,m=2,d=1,S=new Float32Array(b*g*p),M=new Float32Array(m*g*p),x=new Float32Array(d*g*p);for(let A=0;A<p;A++){let C=A%3*2/3-1,F=A>2?0:-1,w=[C,F,0,C+2/3,F,0,C+2/3,F+1,0,C,F,0,C+2/3,F+1,0,C,F+1,0];S.set(w,b*g*A),M.set(f,m*g*A);let y=[A,A,A,A,A,A];x.set(y,d*g*A)}let T=new Gt;T.setAttribute("position",new wt(S,b)),T.setAttribute("uv",new wt(M,m)),T.setAttribute("faceIndex",new wt(x,d)),e.push(T),s>ks&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Ru(i,e,t){let n=new zn(i,e,t);return n.texture.mapping=Er,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ao(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function hg(i,e,t){let n=new Float32Array(Ji),s=new U(0,1,0);return new Kt({name:"SphericalGaussianBlur",defines:{n:Ji,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ol(),fragmentShader:`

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
		`,blending:di,depthTest:!1,depthWrite:!1})}function Cu(){return new Kt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ol(),fragmentShader:`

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
		`,blending:di,depthTest:!1,depthWrite:!1})}function Iu(){return new Kt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ol(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:di,depthTest:!1,depthWrite:!1})}function ol(){return`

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
	`}function ug(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===Ga||c===Va,h=c===Wi||c===qi;if(l||h){let u=e.get(o),f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new Ro(i)),u=l?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let p=o.image;return l&&p&&p.height>0||h&&p&&s(p)?(t===null&&(t=new Ro(i)),u=l?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function fg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Lr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function dg(i,e,t,n){let s={},r=new WeakMap;function a(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",a),delete s[f.id];let p=r.get(f);p&&(e.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function c(u){let f=u.attributes;for(let p in f)e.update(f[p],i.ARRAY_BUFFER)}function l(u){let f=[],p=u.index,g=u.attributes.position,b=0;if(p!==null){let S=p.array;b=p.version;for(let M=0,x=S.length;M<x;M+=3){let T=S[M+0],A=S[M+1],C=S[M+2];f.push(T,A,A,C,C,T)}}else if(g!==void 0){let S=g.array;b=g.version;for(let M=0,x=S.length/3-1;M<x;M+=3){let T=M+0,A=M+1,C=M+2;f.push(T,A,A,C,C,T)}}else return;let m=new(Gc(f)?rr:sr)(f,1);m.version=b;let d=r.get(u);d&&e.remove(d),r.set(u,m)}function h(u){let f=r.get(u);if(f){let p=u.index;p!==null&&f.version<p.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function pg(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,p){i.drawElements(n,p,r,f*a),t.update(p,n,1)}function l(f,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,f*a,g),t.update(p,n,g))}function h(f,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,g);let m=0;for(let d=0;d<g;d++)m+=p[d];t.update(m,n,1)}function u(f,p,g,b){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<f.length;d++)l(f[d]/a,p[d],b[d]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,f,0,b,0,g);let d=0;for(let S=0;S<g;S++)d+=p[S]*b[S];t.update(d,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function mg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function gg(i,e,t){let n=new WeakMap,s=new rt;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let w=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],M=0;p===!0&&(M=1),g===!0&&(M=2),b===!0&&(M=3);let x=o.attributes.position.count*M,T=1;x>e.maxTextureSize&&(T=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let A=new Float32Array(x*T*4*u),C=new ir(A,x,T,u);C.type=bn,C.needsUpdate=!0;let F=M*4;for(let y=0;y<u;y++){let L=m[y],K=d[y],H=S[y],W=x*T*4*y;for(let te=0;te<L.count;te++){let G=te*F;p===!0&&(s.fromBufferAttribute(L,te),A[W+G+0]=s.x,A[W+G+1]=s.y,A[W+G+2]=s.z,A[W+G+3]=0),g===!0&&(s.fromBufferAttribute(K,te),A[W+G+4]=s.x,A[W+G+5]=s.y,A[W+G+6]=s.z,A[W+G+7]=0),b===!0&&(s.fromBufferAttribute(H,te),A[W+G+8]=s.x,A[W+G+9]=s.y,A[W+G+10]=s.z,A[W+G+11]=H.itemSize===4?s.w:1)}}f={count:u,texture:C,size:new De(x,T)},n.set(o,f),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let b=0;b<l.length;b++)p+=l[b];let g=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function bg(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}var Yu=new Ut,Pu=new gr(1,1),Zu=new ir,Ju=new xa,$u=new or,Lu=[],Du=[],Uu=new Float32Array(16),Fu=new Float32Array(9),Nu=new Float32Array(4);function zs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Lu[s];if(r===void 0&&(r=new Float32Array(s),Lu[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Ct(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function It(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Io(i,e){let t=Du[e];t===void 0&&(t=new Int32Array(e),Du[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function _g(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function xg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;i.uniform2fv(this.addr,e),It(t,e)}}function vg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ct(t,e))return;i.uniform3fv(this.addr,e),It(t,e)}}function yg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;i.uniform4fv(this.addr,e),It(t,e)}}function Mg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ct(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),It(t,e)}else{if(Ct(t,n))return;Nu.set(n),i.uniformMatrix2fv(this.addr,!1,Nu),It(t,n)}}function Sg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ct(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),It(t,e)}else{if(Ct(t,n))return;Fu.set(n),i.uniformMatrix3fv(this.addr,!1,Fu),It(t,n)}}function wg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ct(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),It(t,e)}else{if(Ct(t,n))return;Uu.set(n),i.uniformMatrix4fv(this.addr,!1,Uu),It(t,n)}}function Eg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Ag(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;i.uniform2iv(this.addr,e),It(t,e)}}function Tg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ct(t,e))return;i.uniform3iv(this.addr,e),It(t,e)}}function Rg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;i.uniform4iv(this.addr,e),It(t,e)}}function Cg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Ig(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;i.uniform2uiv(this.addr,e),It(t,e)}}function Pg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ct(t,e))return;i.uniform3uiv(this.addr,e),It(t,e)}}function Lg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;i.uniform4uiv(this.addr,e),It(t,e)}}function Dg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Pu.compareFunction=Bc,r=Pu):r=Yu,t.setTexture2D(e||r,s)}function Ug(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Ju,s)}function Fg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||$u,s)}function Ng(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Zu,s)}function Og(i){switch(i){case 5126:return _g;case 35664:return xg;case 35665:return vg;case 35666:return yg;case 35674:return Mg;case 35675:return Sg;case 35676:return wg;case 5124:case 35670:return Eg;case 35667:case 35671:return Ag;case 35668:case 35672:return Tg;case 35669:case 35673:return Rg;case 5125:return Cg;case 36294:return Ig;case 36295:return Pg;case 36296:return Lg;case 35678:case 36198:case 36298:case 36306:case 35682:return Dg;case 35679:case 36299:case 36307:return Ug;case 35680:case 36300:case 36308:case 36293:return Fg;case 36289:case 36303:case 36311:case 36292:return Ng}}function kg(i,e){i.uniform1fv(this.addr,e)}function Bg(i,e){let t=zs(e,this.size,2);i.uniform2fv(this.addr,t)}function zg(i,e){let t=zs(e,this.size,3);i.uniform3fv(this.addr,t)}function Hg(i,e){let t=zs(e,this.size,4);i.uniform4fv(this.addr,t)}function Gg(i,e){let t=zs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Vg(i,e){let t=zs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Wg(i,e){let t=zs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function qg(i,e){i.uniform1iv(this.addr,e)}function Xg(i,e){i.uniform2iv(this.addr,e)}function jg(i,e){i.uniform3iv(this.addr,e)}function Kg(i,e){i.uniform4iv(this.addr,e)}function Yg(i,e){i.uniform1uiv(this.addr,e)}function Zg(i,e){i.uniform2uiv(this.addr,e)}function Jg(i,e){i.uniform3uiv(this.addr,e)}function $g(i,e){i.uniform4uiv(this.addr,e)}function Qg(i,e,t){let n=this.cache,s=e.length,r=Io(t,s);Ct(n,r)||(i.uniform1iv(this.addr,r),It(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Yu,r[a])}function eb(i,e,t){let n=this.cache,s=e.length,r=Io(t,s);Ct(n,r)||(i.uniform1iv(this.addr,r),It(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Ju,r[a])}function tb(i,e,t){let n=this.cache,s=e.length,r=Io(t,s);Ct(n,r)||(i.uniform1iv(this.addr,r),It(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||$u,r[a])}function nb(i,e,t){let n=this.cache,s=e.length,r=Io(t,s);Ct(n,r)||(i.uniform1iv(this.addr,r),It(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Zu,r[a])}function ib(i){switch(i){case 5126:return kg;case 35664:return Bg;case 35665:return zg;case 35666:return Hg;case 35674:return Gg;case 35675:return Vg;case 35676:return Wg;case 5124:case 35670:return qg;case 35667:case 35671:return Xg;case 35668:case 35672:return jg;case 35669:case 35673:return Kg;case 5125:return Yg;case 36294:return Zg;case 36295:return Jg;case 36296:return $g;case 35678:case 36198:case 36298:case 36306:case 35682:return Qg;case 35679:case 36299:case 36307:return eb;case 35680:case 36300:case 36308:case 36293:return tb;case 36289:case 36303:case 36311:case 36292:return nb}}var Qc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Og(t.type)}},el=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ib(t.type)}},tl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},$c=/(\w+)(\])?(\[|\.)?/g;function Ou(i,e){i.seq.push(e),i.map[e.id]=e}function sb(i,e,t){let n=i.name,s=n.length;for($c.lastIndex=0;;){let r=$c.exec(n),a=$c.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Ou(t,l===void 0?new Qc(o,i,e):new el(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new tl(o),Ou(t,u)),t=u}}}var Bs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);sb(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function ku(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var rb=37297,ab=0;function ob(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Bu=new We;function cb(i){Qe._getMatrix(Bu,Qe.workingColorSpace,i);let e=`mat3( ${Bu.elements.map(t=>t.toFixed(4))} )`;switch(Qe.getTransfer(i)){case tr:return[e,"LinearTransferOETF"];case pt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function zu(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+ob(i.getShaderSource(e),a)}else return s}function lb(i,e){let t=cb(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function hb(i,e){let t;switch(e){case Qh:t="Linear";break;case eu:t="Reinhard";break;case tu:t="Cineon";break;case Ha:t="ACESFilmic";break;case iu:t="AgX";break;case su:t="Neutral";break;case nu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var To=new U;function ub(){Qe.getLuminanceCoefficients(To);let i=To.x.toFixed(4),e=To.y.toFixed(4),t=To.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function fb(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Dr).join(`
`)}function db(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function pb(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Dr(i){return i!==""}function Hu(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Gu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var mb=/^[ \t]*#include +<([\w\d./]+)>/gm;function nl(i){return i.replace(mb,bb)}var gb=new Map;function bb(i,e){let t=Xe[e];if(t===void 0){let n=gb.get(e);if(n!==void 0)t=Xe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return nl(t)}var _b=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vu(i){return i.replace(_b,xb)}function xb(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Wu(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function vb(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Mc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Lh?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===jn&&(e="SHADOWMAP_TYPE_VSM"),e}function yb(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Wi:case qi:e="ENVMAP_TYPE_CUBE";break;case Er:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Mb(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case qi:e="ENVMAP_MODE_REFRACTION";break}return e}function Sb(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ac:e="ENVMAP_BLENDING_MULTIPLY";break;case Jh:e="ENVMAP_BLENDING_MIX";break;case $h:e="ENVMAP_BLENDING_ADD";break}return e}function wb(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function Eb(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=vb(t),l=yb(t),h=Mb(t),u=Sb(t),f=wb(t),p=fb(t),g=db(r),b=s.createProgram(),m,d,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Dr).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Dr).join(`
`),d.length>0&&(d+=`
`)):(m=[Wu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Dr).join(`
`),d=[Wu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==pi?"#define TONE_MAPPING":"",t.toneMapping!==pi?Xe.tonemapping_pars_fragment:"",t.toneMapping!==pi?hb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Xe.colorspace_pars_fragment,lb("linearToOutputTexel",t.outputColorSpace),ub(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Dr).join(`
`)),a=nl(a),a=Hu(a,t),a=Gu(a,t),o=nl(o),o=Hu(o,t),o=Gu(o,t),a=Vu(a),o=Vu(o),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",t.glslVersion===zc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===zc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let M=S+m+a,x=S+d+o,T=ku(s,s.VERTEX_SHADER,M),A=ku(s,s.FRAGMENT_SHADER,x);s.attachShader(b,T),s.attachShader(b,A),t.index0AttributeName!==void 0?s.bindAttribLocation(b,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(b,0,"position"),s.linkProgram(b);function C(L){if(i.debug.checkShaderErrors){let K=s.getProgramInfoLog(b).trim(),H=s.getShaderInfoLog(T).trim(),W=s.getShaderInfoLog(A).trim(),te=!0,G=!0;if(s.getProgramParameter(b,s.LINK_STATUS)===!1)if(te=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,b,T,A);else{let re=zu(s,T,"vertex"),q=zu(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(b,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+K+`
`+re+`
`+q)}else K!==""?console.warn("THREE.WebGLProgram: Program Info Log:",K):(H===""||W==="")&&(G=!1);G&&(L.diagnostics={runnable:te,programLog:K,vertexShader:{log:H,prefix:m},fragmentShader:{log:W,prefix:d}})}s.deleteShader(T),s.deleteShader(A),F=new Bs(s,b),w=pb(s,b)}let F;this.getUniforms=function(){return F===void 0&&C(this),F};let w;this.getAttributes=function(){return w===void 0&&C(this),w};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(b,rb)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ab++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=T,this.fragmentShader=A,this}var Ab=0,il=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new sl(e),t.set(e,n)),n}},sl=class{constructor(e){this.id=Ab++,this.code=e,this.usedTimes=0}};function Tb(i,e,t,n,s,r,a){let o=new vs,c=new il,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(w){return l.add(w),w===0?"uv":`uv${w}`}function m(w,y,L,K,H){let W=K.fog,te=H.geometry,G=w.isMeshStandardMaterial?K.environment:null,re=(w.isMeshStandardMaterial?t:e).get(w.envMap||G),q=re&&re.mapping===Er?re.image.height:null,le=g[w.type];w.precision!==null&&(p=s.getMaxPrecision(w.precision),p!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",p,"instead."));let _e=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,Re=_e!==void 0?_e.length:0,Oe=0;te.morphAttributes.position!==void 0&&(Oe=1),te.morphAttributes.normal!==void 0&&(Oe=2),te.morphAttributes.color!==void 0&&(Oe=3);let Ve,Z,oe,xe;if(le){let st=Yn[le];Ve=st.vertexShader,Z=st.fragmentShader}else Ve=w.vertexShader,Z=w.fragmentShader,c.update(w),oe=c.getVertexShaderID(w),xe=c.getFragmentShaderID(w);let he=i.getRenderTarget(),Q=i.state.buffers.depth.getReversed(),Fe=H.isInstancedMesh===!0,ye=H.isBatchedMesh===!0,et=!!w.map,tt=!!w.matcap,qe=!!re,P=!!w.aoMap,at=!!w.lightMap,Ke=!!w.bumpMap,Be=!!w.normalMap,Ce=!!w.displacementMap,ot=!!w.emissiveMap,Ee=!!w.metalnessMap,E=!!w.roughnessMap,v=w.anisotropy>0,B=w.clearcoat>0,$=w.dispersion>0,ee=w.iridescence>0,J=w.sheen>0,Se=w.transmission>0,pe=v&&!!w.anisotropyMap,ge=B&&!!w.clearcoatMap,$e=B&&!!w.clearcoatNormalMap,ae=B&&!!w.clearcoatRoughnessMap,me=ee&&!!w.iridescenceMap,Ue=ee&&!!w.iridescenceThicknessMap,Ie=J&&!!w.sheenColorMap,ve=J&&!!w.sheenRoughnessMap,ze=!!w.specularMap,ke=!!w.specularColorMap,ht=!!w.specularIntensityMap,D=Se&&!!w.transmissionMap,ue=Se&&!!w.thicknessMap,X=!!w.gradientMap,Y=!!w.alphaMap,be=w.alphaTest>0,fe=!!w.alphaHash,He=!!w.extensions,_t=pi;w.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(_t=i.toneMapping);let Tt={shaderID:le,shaderType:w.type,shaderName:w.name,vertexShader:Ve,fragmentShader:Z,defines:w.defines,customVertexShaderID:oe,customFragmentShaderID:xe,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:p,batching:ye,batchingColor:ye&&H._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&H.instanceColor!==null,instancingMorph:Fe&&H.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:he===null?i.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:kt,alphaToCoverage:!!w.alphaToCoverage,map:et,matcap:tt,envMap:qe,envMapMode:qe&&re.mapping,envMapCubeUVHeight:q,aoMap:P,lightMap:at,bumpMap:Ke,normalMap:Be,displacementMap:f&&Ce,emissiveMap:ot,normalMapObjectSpace:Be&&w.normalMapType===lu,normalMapTangentSpace:Be&&w.normalMapType===kc,metalnessMap:Ee,roughnessMap:E,anisotropy:v,anisotropyMap:pe,clearcoat:B,clearcoatMap:ge,clearcoatNormalMap:$e,clearcoatRoughnessMap:ae,dispersion:$,iridescence:ee,iridescenceMap:me,iridescenceThicknessMap:Ue,sheen:J,sheenColorMap:Ie,sheenRoughnessMap:ve,specularMap:ze,specularColorMap:ke,specularIntensityMap:ht,transmission:Se,transmissionMap:D,thicknessMap:ue,gradientMap:X,opaque:w.transparent===!1&&w.blending===Fi&&w.alphaToCoverage===!1,alphaMap:Y,alphaTest:be,alphaHash:fe,combine:w.combine,mapUv:et&&b(w.map.channel),aoMapUv:P&&b(w.aoMap.channel),lightMapUv:at&&b(w.lightMap.channel),bumpMapUv:Ke&&b(w.bumpMap.channel),normalMapUv:Be&&b(w.normalMap.channel),displacementMapUv:Ce&&b(w.displacementMap.channel),emissiveMapUv:ot&&b(w.emissiveMap.channel),metalnessMapUv:Ee&&b(w.metalnessMap.channel),roughnessMapUv:E&&b(w.roughnessMap.channel),anisotropyMapUv:pe&&b(w.anisotropyMap.channel),clearcoatMapUv:ge&&b(w.clearcoatMap.channel),clearcoatNormalMapUv:$e&&b(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ae&&b(w.clearcoatRoughnessMap.channel),iridescenceMapUv:me&&b(w.iridescenceMap.channel),iridescenceThicknessMapUv:Ue&&b(w.iridescenceThicknessMap.channel),sheenColorMapUv:Ie&&b(w.sheenColorMap.channel),sheenRoughnessMapUv:ve&&b(w.sheenRoughnessMap.channel),specularMapUv:ze&&b(w.specularMap.channel),specularColorMapUv:ke&&b(w.specularColorMap.channel),specularIntensityMapUv:ht&&b(w.specularIntensityMap.channel),transmissionMapUv:D&&b(w.transmissionMap.channel),thicknessMapUv:ue&&b(w.thicknessMap.channel),alphaMapUv:Y&&b(w.alphaMap.channel),vertexTangents:!!te.attributes.tangent&&(Be||v),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!te.attributes.uv&&(et||Y),fog:!!W,useFog:w.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Q,skinning:H.isSkinnedMesh===!0,morphTargets:te.morphAttributes.position!==void 0,morphNormals:te.morphAttributes.normal!==void 0,morphColors:te.morphAttributes.color!==void 0,morphTargetsCount:Re,morphTextureStride:Oe,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:_t,decodeVideoTexture:et&&w.map.isVideoTexture===!0&&Qe.getTransfer(w.map.colorSpace)===pt,decodeVideoTextureEmissive:ot&&w.emissiveMap.isVideoTexture===!0&&Qe.getTransfer(w.emissiveMap.colorSpace)===pt,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Bt,flipSided:w.side===Yt,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:He&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(He&&w.extensions.multiDraw===!0||ye)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Tt.vertexUv1s=l.has(1),Tt.vertexUv2s=l.has(2),Tt.vertexUv3s=l.has(3),l.clear(),Tt}function d(w){let y=[];if(w.shaderID?y.push(w.shaderID):(y.push(w.customVertexShaderID),y.push(w.customFragmentShaderID)),w.defines!==void 0)for(let L in w.defines)y.push(L),y.push(w.defines[L]);return w.isRawShaderMaterial===!1&&(S(y,w),M(y,w),y.push(i.outputColorSpace)),y.push(w.customProgramCacheKey),y.join()}function S(w,y){w.push(y.precision),w.push(y.outputColorSpace),w.push(y.envMapMode),w.push(y.envMapCubeUVHeight),w.push(y.mapUv),w.push(y.alphaMapUv),w.push(y.lightMapUv),w.push(y.aoMapUv),w.push(y.bumpMapUv),w.push(y.normalMapUv),w.push(y.displacementMapUv),w.push(y.emissiveMapUv),w.push(y.metalnessMapUv),w.push(y.roughnessMapUv),w.push(y.anisotropyMapUv),w.push(y.clearcoatMapUv),w.push(y.clearcoatNormalMapUv),w.push(y.clearcoatRoughnessMapUv),w.push(y.iridescenceMapUv),w.push(y.iridescenceThicknessMapUv),w.push(y.sheenColorMapUv),w.push(y.sheenRoughnessMapUv),w.push(y.specularMapUv),w.push(y.specularColorMapUv),w.push(y.specularIntensityMapUv),w.push(y.transmissionMapUv),w.push(y.thicknessMapUv),w.push(y.combine),w.push(y.fogExp2),w.push(y.sizeAttenuation),w.push(y.morphTargetsCount),w.push(y.morphAttributeCount),w.push(y.numDirLights),w.push(y.numPointLights),w.push(y.numSpotLights),w.push(y.numSpotLightMaps),w.push(y.numHemiLights),w.push(y.numRectAreaLights),w.push(y.numDirLightShadows),w.push(y.numPointLightShadows),w.push(y.numSpotLightShadows),w.push(y.numSpotLightShadowsWithMaps),w.push(y.numLightProbes),w.push(y.shadowMapType),w.push(y.toneMapping),w.push(y.numClippingPlanes),w.push(y.numClipIntersection),w.push(y.depthPacking)}function M(w,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),w.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),w.push(o.mask)}function x(w){let y=g[w.type],L;if(y){let K=Yn[y];L=Mu.clone(K.uniforms)}else L=w.uniforms;return L}function T(w,y){let L;for(let K=0,H=h.length;K<H;K++){let W=h[K];if(W.cacheKey===y){L=W,++L.usedTimes;break}}return L===void 0&&(L=new Eb(i,y,w,r),h.push(L)),L}function A(w){if(--w.usedTimes===0){let y=h.indexOf(w);h[y]=h[h.length-1],h.pop(),w.destroy()}}function C(w){c.remove(w)}function F(){c.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:x,acquireProgram:T,releaseProgram:A,releaseShaderCache:C,programs:h,dispose:F}}function Rb(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Cb(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function qu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Xu(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u,f,p,g,b,m){let d=i[e];return d===void 0?(d={id:u.id,object:u,geometry:f,material:p,groupOrder:g,renderOrder:u.renderOrder,z:b,group:m},i[e]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=p,d.groupOrder=g,d.renderOrder=u.renderOrder,d.z=b,d.group=m),e++,d}function o(u,f,p,g,b,m){let d=a(u,f,p,g,b,m);p.transmission>0?n.push(d):p.transparent===!0?s.push(d):t.push(d)}function c(u,f,p,g,b,m){let d=a(u,f,p,g,b,m);p.transmission>0?n.unshift(d):p.transparent===!0?s.unshift(d):t.unshift(d)}function l(u,f){t.length>1&&t.sort(u||Cb),n.length>1&&n.sort(f||qu),s.length>1&&s.sort(f||qu)}function h(){for(let u=e,f=i.length;u<f;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function Ib(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Xu,i.set(n,[a])):s>=r.length?(a=new Xu,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Pb(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new Ne};break;case"SpotLight":t={position:new U,direction:new U,color:new Ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Ne,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Ne,groundColor:new Ne};break;case"RectAreaLight":t={color:new Ne,position:new U,halfWidth:new U,halfHeight:new U};break}return i[e.id]=t,t}}}function Lb(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Db=0;function Ub(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Fb(i){let e=new Pb,t=Lb(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new U);let s=new U,r=new Ge,a=new Ge;function o(l){let h=0,u=0,f=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let p=0,g=0,b=0,m=0,d=0,S=0,M=0,x=0,T=0,A=0,C=0;l.sort(Ub);for(let w=0,y=l.length;w<y;w++){let L=l[w],K=L.color,H=L.intensity,W=L.distance,te=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=K.r*H,u+=K.g*H,f+=K.b*H;else if(L.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(L.sh.coefficients[G],H);C++}else if(L.isDirectionalLight){let G=e.get(L);if(G.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let re=L.shadow,q=t.get(L);q.shadowIntensity=re.intensity,q.shadowBias=re.bias,q.shadowNormalBias=re.normalBias,q.shadowRadius=re.radius,q.shadowMapSize=re.mapSize,n.directionalShadow[p]=q,n.directionalShadowMap[p]=te,n.directionalShadowMatrix[p]=L.shadow.matrix,S++}n.directional[p]=G,p++}else if(L.isSpotLight){let G=e.get(L);G.position.setFromMatrixPosition(L.matrixWorld),G.color.copy(K).multiplyScalar(H),G.distance=W,G.coneCos=Math.cos(L.angle),G.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),G.decay=L.decay,n.spot[b]=G;let re=L.shadow;if(L.map&&(n.spotLightMap[T]=L.map,T++,re.updateMatrices(L),L.castShadow&&A++),n.spotLightMatrix[b]=re.matrix,L.castShadow){let q=t.get(L);q.shadowIntensity=re.intensity,q.shadowBias=re.bias,q.shadowNormalBias=re.normalBias,q.shadowRadius=re.radius,q.shadowMapSize=re.mapSize,n.spotShadow[b]=q,n.spotShadowMap[b]=te,x++}b++}else if(L.isRectAreaLight){let G=e.get(L);G.color.copy(K).multiplyScalar(H),G.halfWidth.set(L.width*.5,0,0),G.halfHeight.set(0,L.height*.5,0),n.rectArea[m]=G,m++}else if(L.isPointLight){let G=e.get(L);if(G.color.copy(L.color).multiplyScalar(L.intensity),G.distance=L.distance,G.decay=L.decay,L.castShadow){let re=L.shadow,q=t.get(L);q.shadowIntensity=re.intensity,q.shadowBias=re.bias,q.shadowNormalBias=re.normalBias,q.shadowRadius=re.radius,q.shadowMapSize=re.mapSize,q.shadowCameraNear=re.camera.near,q.shadowCameraFar=re.camera.far,n.pointShadow[g]=q,n.pointShadowMap[g]=te,n.pointShadowMatrix[g]=L.shadow.matrix,M++}n.point[g]=G,g++}else if(L.isHemisphereLight){let G=e.get(L);G.skyColor.copy(L.color).multiplyScalar(H),G.groundColor.copy(L.groundColor).multiplyScalar(H),n.hemi[d]=G,d++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=de.LTC_FLOAT_1,n.rectAreaLTC2=de.LTC_FLOAT_2):(n.rectAreaLTC1=de.LTC_HALF_1,n.rectAreaLTC2=de.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let F=n.hash;(F.directionalLength!==p||F.pointLength!==g||F.spotLength!==b||F.rectAreaLength!==m||F.hemiLength!==d||F.numDirectionalShadows!==S||F.numPointShadows!==M||F.numSpotShadows!==x||F.numSpotMaps!==T||F.numLightProbes!==C)&&(n.directional.length=p,n.spot.length=b,n.rectArea.length=m,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=x+T-A,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=C,F.directionalLength=p,F.pointLength=g,F.spotLength=b,F.rectAreaLength=m,F.hemiLength=d,F.numDirectionalShadows=S,F.numPointShadows=M,F.numSpotShadows=x,F.numSpotMaps=T,F.numLightProbes=C,n.version=Db++)}function c(l,h){let u=0,f=0,p=0,g=0,b=0,m=h.matrixWorldInverse;for(let d=0,S=l.length;d<S;d++){let M=l[d];if(M.isDirectionalLight){let x=n.directional[u];x.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),u++}else if(M.isSpotLight){let x=n.spot[p];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),p++}else if(M.isRectAreaLight){let x=n.rectArea[g];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),x.halfWidth.set(M.width*.5,0,0),x.halfHeight.set(0,M.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),g++}else if(M.isPointLight){let x=n.point[f];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){let x=n.hemi[b];x.direction.setFromMatrixPosition(M.matrixWorld),x.direction.transformDirection(m),b++}}}return{setup:o,setupView:c,state:n}}function ju(i){let e=new Fb(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function Nb(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new ju(i),e.set(s,[o])):r>=a.length?(o=new ju(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Ob=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,kb=`uniform sampler2D shadow_pass;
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
}`;function Bb(i,e,t){let n=new Es,s=new De,r=new De,a=new rt,o=new wa({depthPacking:cu}),c=new Ea,l={},h=t.maxTextureSize,u={[cn]:Yt,[Yt]:cn,[Bt]:Bt},f=new Kt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new De},radius:{value:4}},vertexShader:Ob,fragmentShader:kb}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new Gt;g.setAttribute("position",new wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new yt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Mc;let d=this.type;this.render=function(A,C,F){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let w=i.getRenderTarget(),y=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),K=i.state;K.setBlending(di),K.buffers.color.setClear(1,1,1,1),K.buffers.depth.setTest(!0),K.setScissorTest(!1);let H=d!==jn&&this.type===jn,W=d===jn&&this.type!==jn;for(let te=0,G=A.length;te<G;te++){let re=A[te],q=re.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",re,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let le=q.getFrameExtents();if(s.multiply(le),r.copy(q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/le.x),s.x=r.x*le.x,q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/le.y),s.y=r.y*le.y,q.mapSize.y=r.y)),q.map===null||H===!0||W===!0){let Re=this.type!==jn?{minFilter:Nt,magFilter:Nt}:{};q.map!==null&&q.map.dispose(),q.map=new zn(s.x,s.y,Re),q.map.texture.name=re.name+".shadowMap",q.camera.updateProjectionMatrix()}i.setRenderTarget(q.map),i.clear();let _e=q.getViewportCount();for(let Re=0;Re<_e;Re++){let Oe=q.getViewport(Re);a.set(r.x*Oe.x,r.y*Oe.y,r.x*Oe.z,r.y*Oe.w),K.viewport(a),q.updateMatrices(re,Re),n=q.getFrustum(),x(C,F,q.camera,re,this.type)}q.isPointLightShadow!==!0&&this.type===jn&&S(q,F),q.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(w,y,L)};function S(A,C){let F=e.update(b);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new zn(s.x,s.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(C,null,F,f,b,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(C,null,F,p,b,null)}function M(A,C,F,w){let y=null,L=F.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(L!==void 0)y=L;else if(y=F.isPointLight===!0?c:o,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let K=y.uuid,H=C.uuid,W=l[K];W===void 0&&(W={},l[K]=W);let te=W[H];te===void 0&&(te=y.clone(),W[H]=te,C.addEventListener("dispose",T)),y=te}if(y.visible=C.visible,y.wireframe=C.wireframe,w===jn?y.side=C.shadowSide!==null?C.shadowSide:C.side:y.side=C.shadowSide!==null?C.shadowSide:u[C.side],y.alphaMap=C.alphaMap,y.alphaTest=C.alphaTest,y.map=C.map,y.clipShadows=C.clipShadows,y.clippingPlanes=C.clippingPlanes,y.clipIntersection=C.clipIntersection,y.displacementMap=C.displacementMap,y.displacementScale=C.displacementScale,y.displacementBias=C.displacementBias,y.wireframeLinewidth=C.wireframeLinewidth,y.linewidth=C.linewidth,F.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let K=i.properties.get(y);K.light=F}return y}function x(A,C,F,w,y){if(A.visible===!1)return;if(A.layers.test(C.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&y===jn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,A.matrixWorld);let H=e.update(A),W=A.material;if(Array.isArray(W)){let te=H.groups;for(let G=0,re=te.length;G<re;G++){let q=te[G],le=W[q.materialIndex];if(le&&le.visible){let _e=M(A,le,w,y);A.onBeforeShadow(i,A,C,F,H,_e,q),i.renderBufferDirect(F,null,H,_e,A,q),A.onAfterShadow(i,A,C,F,H,_e,q)}}}else if(W.visible){let te=M(A,W,w,y);A.onBeforeShadow(i,A,C,F,H,te,null),i.renderBufferDirect(F,null,H,te,A,null),A.onAfterShadow(i,A,C,F,H,te,null)}}let K=A.children;for(let H=0,W=K.length;H<W;H++)x(K[H],C,F,w,y)}function T(A){A.target.removeEventListener("dispose",T);for(let F in l){let w=l[F],y=A.target.uuid;y in w&&(w[y].dispose(),delete w[y])}}}var zb={[Ua]:Fa,[Na]:Ba,[Oa]:za,[Ni]:ka,[Fa]:Ua,[Ba]:Na,[za]:Oa,[ka]:Ni};function Hb(i,e){function t(){let D=!1,ue=new rt,X=null,Y=new rt(0,0,0,0);return{setMask:function(be){X!==be&&!D&&(i.colorMask(be,be,be,be),X=be)},setLocked:function(be){D=be},setClear:function(be,fe,He,_t,Tt){Tt===!0&&(be*=_t,fe*=_t,He*=_t),ue.set(be,fe,He,_t),Y.equals(ue)===!1&&(i.clearColor(be,fe,He,_t),Y.copy(ue))},reset:function(){D=!1,X=null,Y.set(-1,0,0,0)}}}function n(){let D=!1,ue=!1,X=null,Y=null,be=null;return{setReversed:function(fe){if(ue!==fe){let He=e.get("EXT_clip_control");fe?He.clipControlEXT(He.LOWER_LEFT_EXT,He.ZERO_TO_ONE_EXT):He.clipControlEXT(He.LOWER_LEFT_EXT,He.NEGATIVE_ONE_TO_ONE_EXT),ue=fe;let _t=be;be=null,this.setClear(_t)}},getReversed:function(){return ue},setTest:function(fe){fe?he(i.DEPTH_TEST):Q(i.DEPTH_TEST)},setMask:function(fe){X!==fe&&!D&&(i.depthMask(fe),X=fe)},setFunc:function(fe){if(ue&&(fe=zb[fe]),Y!==fe){switch(fe){case Ua:i.depthFunc(i.NEVER);break;case Fa:i.depthFunc(i.ALWAYS);break;case Na:i.depthFunc(i.LESS);break;case Ni:i.depthFunc(i.LEQUAL);break;case Oa:i.depthFunc(i.EQUAL);break;case ka:i.depthFunc(i.GEQUAL);break;case Ba:i.depthFunc(i.GREATER);break;case za:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Y=fe}},setLocked:function(fe){D=fe},setClear:function(fe){be!==fe&&(ue&&(fe=1-fe),i.clearDepth(fe),be=fe)},reset:function(){D=!1,X=null,Y=null,be=null,ue=!1}}}function s(){let D=!1,ue=null,X=null,Y=null,be=null,fe=null,He=null,_t=null,Tt=null;return{setTest:function(st){D||(st?he(i.STENCIL_TEST):Q(i.STENCIL_TEST))},setMask:function(st){ue!==st&&!D&&(i.stencilMask(st),ue=st)},setFunc:function(st,nn,Sn){(X!==st||Y!==nn||be!==Sn)&&(i.stencilFunc(st,nn,Sn),X=st,Y=nn,be=Sn)},setOp:function(st,nn,Sn){(fe!==st||He!==nn||_t!==Sn)&&(i.stencilOp(st,nn,Sn),fe=st,He=nn,_t=Sn)},setLocked:function(st){D=st},setClear:function(st){Tt!==st&&(i.clearStencil(st),Tt=st)},reset:function(){D=!1,ue=null,X=null,Y=null,be=null,fe=null,He=null,_t=null,Tt=null}}}let r=new t,a=new n,o=new s,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,p=[],g=null,b=!1,m=null,d=null,S=null,M=null,x=null,T=null,A=null,C=new Ne(0,0,0),F=0,w=!1,y=null,L=null,K=null,H=null,W=null,te=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,re=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(re=parseFloat(/^WebGL (\d)/.exec(q)[1]),G=re>=1):q.indexOf("OpenGL ES")!==-1&&(re=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),G=re>=2);let le=null,_e={},Re=i.getParameter(i.SCISSOR_BOX),Oe=i.getParameter(i.VIEWPORT),Ve=new rt().fromArray(Re),Z=new rt().fromArray(Oe);function oe(D,ue,X,Y){let be=new Uint8Array(4),fe=i.createTexture();i.bindTexture(D,fe),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let He=0;He<X;He++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(ue,0,i.RGBA,1,1,Y,0,i.RGBA,i.UNSIGNED_BYTE,be):i.texImage2D(ue+He,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,be);return fe}let xe={};xe[i.TEXTURE_2D]=oe(i.TEXTURE_2D,i.TEXTURE_2D,1),xe[i.TEXTURE_CUBE_MAP]=oe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),xe[i.TEXTURE_2D_ARRAY]=oe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),xe[i.TEXTURE_3D]=oe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),he(i.DEPTH_TEST),a.setFunc(Ni),Ke(!1),Be(yc),he(i.CULL_FACE),P(di);function he(D){h[D]!==!0&&(i.enable(D),h[D]=!0)}function Q(D){h[D]!==!1&&(i.disable(D),h[D]=!1)}function Fe(D,ue){return u[D]!==ue?(i.bindFramebuffer(D,ue),u[D]=ue,D===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ue),D===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ue),!0):!1}function ye(D,ue){let X=p,Y=!1;if(D){X=f.get(ue),X===void 0&&(X=[],f.set(ue,X));let be=D.textures;if(X.length!==be.length||X[0]!==i.COLOR_ATTACHMENT0){for(let fe=0,He=be.length;fe<He;fe++)X[fe]=i.COLOR_ATTACHMENT0+fe;X.length=be.length,Y=!0}}else X[0]!==i.BACK&&(X[0]=i.BACK,Y=!0);Y&&i.drawBuffers(X)}function et(D){return g!==D?(i.useProgram(D),g=D,!0):!1}let tt={[Ei]:i.FUNC_ADD,[Uh]:i.FUNC_SUBTRACT,[Fh]:i.FUNC_REVERSE_SUBTRACT};tt[Nh]=i.MIN,tt[Oh]=i.MAX;let qe={[kh]:i.ZERO,[Bh]:i.ONE,[zh]:i.SRC_COLOR,[pa]:i.SRC_ALPHA,[Xh]:i.SRC_ALPHA_SATURATE,[Wh]:i.DST_COLOR,[Gh]:i.DST_ALPHA,[Hh]:i.ONE_MINUS_SRC_COLOR,[ma]:i.ONE_MINUS_SRC_ALPHA,[qh]:i.ONE_MINUS_DST_COLOR,[Vh]:i.ONE_MINUS_DST_ALPHA,[jh]:i.CONSTANT_COLOR,[Kh]:i.ONE_MINUS_CONSTANT_COLOR,[Yh]:i.CONSTANT_ALPHA,[Zh]:i.ONE_MINUS_CONSTANT_ALPHA};function P(D,ue,X,Y,be,fe,He,_t,Tt,st){if(D===di){b===!0&&(Q(i.BLEND),b=!1);return}if(b===!1&&(he(i.BLEND),b=!0),D!==Dh){if(D!==m||st!==w){if((d!==Ei||x!==Ei)&&(i.blendEquation(i.FUNC_ADD),d=Ei,x=Ei),st)switch(D){case Fi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Sc:i.blendFunc(i.ONE,i.ONE);break;case wc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ec:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Fi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Sc:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case wc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ec:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}S=null,M=null,T=null,A=null,C.set(0,0,0),F=0,m=D,w=st}return}be=be||ue,fe=fe||X,He=He||Y,(ue!==d||be!==x)&&(i.blendEquationSeparate(tt[ue],tt[be]),d=ue,x=be),(X!==S||Y!==M||fe!==T||He!==A)&&(i.blendFuncSeparate(qe[X],qe[Y],qe[fe],qe[He]),S=X,M=Y,T=fe,A=He),(_t.equals(C)===!1||Tt!==F)&&(i.blendColor(_t.r,_t.g,_t.b,Tt),C.copy(_t),F=Tt),m=D,w=!1}function at(D,ue){D.side===Bt?Q(i.CULL_FACE):he(i.CULL_FACE);let X=D.side===Yt;ue&&(X=!X),Ke(X),D.blending===Fi&&D.transparent===!1?P(di):P(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let Y=D.stencilWrite;o.setTest(Y),Y&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),ot(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?he(i.SAMPLE_ALPHA_TO_COVERAGE):Q(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ke(D){y!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),y=D)}function Be(D){D!==Ih?(he(i.CULL_FACE),D!==L&&(D===yc?i.cullFace(i.BACK):D===Ph?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Q(i.CULL_FACE),L=D}function Ce(D){D!==K&&(G&&i.lineWidth(D),K=D)}function ot(D,ue,X){D?(he(i.POLYGON_OFFSET_FILL),(H!==ue||W!==X)&&(i.polygonOffset(ue,X),H=ue,W=X)):Q(i.POLYGON_OFFSET_FILL)}function Ee(D){D?he(i.SCISSOR_TEST):Q(i.SCISSOR_TEST)}function E(D){D===void 0&&(D=i.TEXTURE0+te-1),le!==D&&(i.activeTexture(D),le=D)}function v(D,ue,X){X===void 0&&(le===null?X=i.TEXTURE0+te-1:X=le);let Y=_e[X];Y===void 0&&(Y={type:void 0,texture:void 0},_e[X]=Y),(Y.type!==D||Y.texture!==ue)&&(le!==X&&(i.activeTexture(X),le=X),i.bindTexture(D,ue||xe[D]),Y.type=D,Y.texture=ue)}function B(){let D=_e[le];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function $(){try{i.compressedTexImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ee(){try{i.compressedTexImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function J(){try{i.texSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Se(){try{i.texSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function pe(){try{i.compressedTexSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ge(){try{i.compressedTexSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function $e(){try{i.texStorage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ae(){try{i.texStorage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function me(){try{i.texImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ue(){try{i.texImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ie(D){Ve.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),Ve.copy(D))}function ve(D){Z.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),Z.copy(D))}function ze(D,ue){let X=l.get(ue);X===void 0&&(X=new WeakMap,l.set(ue,X));let Y=X.get(D);Y===void 0&&(Y=i.getUniformBlockIndex(ue,D.name),X.set(D,Y))}function ke(D,ue){let Y=l.get(ue).get(D);c.get(ue)!==Y&&(i.uniformBlockBinding(ue,Y,D.__bindingPointIndex),c.set(ue,Y))}function ht(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},le=null,_e={},u={},f=new WeakMap,p=[],g=null,b=!1,m=null,d=null,S=null,M=null,x=null,T=null,A=null,C=new Ne(0,0,0),F=0,w=!1,y=null,L=null,K=null,H=null,W=null,Ve.set(0,0,i.canvas.width,i.canvas.height),Z.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:he,disable:Q,bindFramebuffer:Fe,drawBuffers:ye,useProgram:et,setBlending:P,setMaterial:at,setFlipSided:Ke,setCullFace:Be,setLineWidth:Ce,setPolygonOffset:ot,setScissorTest:Ee,activeTexture:E,bindTexture:v,unbindTexture:B,compressedTexImage2D:$,compressedTexImage3D:ee,texImage2D:me,texImage3D:Ue,updateUBOMapping:ze,uniformBlockBinding:ke,texStorage2D:$e,texStorage3D:ae,texSubImage2D:J,texSubImage3D:Se,compressedTexSubImage2D:pe,compressedTexSubImage3D:ge,scissor:Ie,viewport:ve,reset:ht}}function Gb(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new De,h=new WeakMap,u,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,v){return p?new OffscreenCanvas(E,v):_s("canvas")}function b(E,v,B){let $=1,ee=Ee(E);if((ee.width>B||ee.height>B)&&($=B/Math.max(ee.width,ee.height)),$<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let J=Math.floor($*ee.width),Se=Math.floor($*ee.height);u===void 0&&(u=g(J,Se));let pe=v?g(J,Se):u;return pe.width=J,pe.height=Se,pe.getContext("2d").drawImage(E,0,0,J,Se),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+J+"x"+Se+")."),pe}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),E;return E}function m(E){return E.generateMipmaps}function d(E){i.generateMipmap(E)}function S(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(E,v,B,$,ee=!1){if(E!==null){if(i[E]!==void 0)return i[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let J=v;if(v===i.RED&&(B===i.FLOAT&&(J=i.R32F),B===i.HALF_FLOAT&&(J=i.R16F),B===i.UNSIGNED_BYTE&&(J=i.R8)),v===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(J=i.R8UI),B===i.UNSIGNED_SHORT&&(J=i.R16UI),B===i.UNSIGNED_INT&&(J=i.R32UI),B===i.BYTE&&(J=i.R8I),B===i.SHORT&&(J=i.R16I),B===i.INT&&(J=i.R32I)),v===i.RG&&(B===i.FLOAT&&(J=i.RG32F),B===i.HALF_FLOAT&&(J=i.RG16F),B===i.UNSIGNED_BYTE&&(J=i.RG8)),v===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(J=i.RG8UI),B===i.UNSIGNED_SHORT&&(J=i.RG16UI),B===i.UNSIGNED_INT&&(J=i.RG32UI),B===i.BYTE&&(J=i.RG8I),B===i.SHORT&&(J=i.RG16I),B===i.INT&&(J=i.RG32I)),v===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(J=i.RGB8UI),B===i.UNSIGNED_SHORT&&(J=i.RGB16UI),B===i.UNSIGNED_INT&&(J=i.RGB32UI),B===i.BYTE&&(J=i.RGB8I),B===i.SHORT&&(J=i.RGB16I),B===i.INT&&(J=i.RGB32I)),v===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),B===i.UNSIGNED_INT&&(J=i.RGBA32UI),B===i.BYTE&&(J=i.RGBA8I),B===i.SHORT&&(J=i.RGBA16I),B===i.INT&&(J=i.RGBA32I)),v===i.RGB&&B===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),v===i.RGBA){let Se=ee?tr:Qe.getTransfer($);B===i.FLOAT&&(J=i.RGBA32F),B===i.HALF_FLOAT&&(J=i.RGBA16F),B===i.UNSIGNED_BYTE&&(J=Se===pt?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function x(E,v){let B;return E?v===null||v===Ti||v===Us?B=i.DEPTH24_STENCIL8:v===bn?B=i.DEPTH32F_STENCIL8:v===Ls&&(B=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Ti||v===Us?B=i.DEPTH_COMPONENT24:v===bn?B=i.DEPTH_COMPONENT32F:v===Ls&&(B=i.DEPTH_COMPONENT16),B}function T(E,v){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==Nt&&E.minFilter!==Ot?Math.log2(Math.max(v.width,v.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?v.mipmaps.length:1}function A(E){let v=E.target;v.removeEventListener("dispose",A),F(v),v.isVideoTexture&&h.delete(v)}function C(E){let v=E.target;v.removeEventListener("dispose",C),y(v)}function F(E){let v=n.get(E);if(v.__webglInit===void 0)return;let B=E.source,$=f.get(B);if($){let ee=$[v.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&w(E),Object.keys($).length===0&&f.delete(B)}n.remove(E)}function w(E){let v=n.get(E);i.deleteTexture(v.__webglTexture);let B=E.source,$=f.get(B);delete $[v.__cacheKey],a.memory.textures--}function y(E){let v=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(v.__webglFramebuffer[$]))for(let ee=0;ee<v.__webglFramebuffer[$].length;ee++)i.deleteFramebuffer(v.__webglFramebuffer[$][ee]);else i.deleteFramebuffer(v.__webglFramebuffer[$]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[$])}else{if(Array.isArray(v.__webglFramebuffer))for(let $=0;$<v.__webglFramebuffer.length;$++)i.deleteFramebuffer(v.__webglFramebuffer[$]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let $=0;$<v.__webglColorRenderbuffer.length;$++)v.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[$]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let B=E.textures;for(let $=0,ee=B.length;$<ee;$++){let J=n.get(B[$]);J.__webglTexture&&(i.deleteTexture(J.__webglTexture),a.memory.textures--),n.remove(B[$])}n.remove(E)}let L=0;function K(){L=0}function H(){let E=L;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),L+=1,E}function W(E){let v=[];return v.push(E.wrapS),v.push(E.wrapT),v.push(E.wrapR||0),v.push(E.magFilter),v.push(E.minFilter),v.push(E.anisotropy),v.push(E.internalFormat),v.push(E.format),v.push(E.type),v.push(E.generateMipmaps),v.push(E.premultiplyAlpha),v.push(E.flipY),v.push(E.unpackAlignment),v.push(E.colorSpace),v.join()}function te(E,v){let B=n.get(E);if(E.isVideoTexture&&Ce(E),E.isRenderTargetTexture===!1&&E.version>0&&B.__version!==E.version){let $=E.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(B,E,v);return}}t.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+v)}function G(E,v){let B=n.get(E);if(E.version>0&&B.__version!==E.version){Z(B,E,v);return}t.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+v)}function re(E,v){let B=n.get(E);if(E.version>0&&B.__version!==E.version){Z(B,E,v);return}t.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+v)}function q(E,v){let B=n.get(E);if(E.version>0&&B.__version!==E.version){oe(B,E,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+v)}let le={[gn]:i.REPEAT,[On]:i.CLAMP_TO_EDGE,[gs]:i.MIRRORED_REPEAT},_e={[Nt]:i.NEAREST,[Wa]:i.NEAREST_MIPMAP_NEAREST,[Xi]:i.NEAREST_MIPMAP_LINEAR,[Ot]:i.LINEAR,[Ps]:i.LINEAR_MIPMAP_NEAREST,[Un]:i.LINEAR_MIPMAP_LINEAR},Re={[hu]:i.NEVER,[gu]:i.ALWAYS,[uu]:i.LESS,[Bc]:i.LEQUAL,[fu]:i.EQUAL,[mu]:i.GEQUAL,[du]:i.GREATER,[pu]:i.NOTEQUAL};function Oe(E,v){if(v.type===bn&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===Ot||v.magFilter===Ps||v.magFilter===Xi||v.magFilter===Un||v.minFilter===Ot||v.minFilter===Ps||v.minFilter===Xi||v.minFilter===Un)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,le[v.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,le[v.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,le[v.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,_e[v.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,_e[v.minFilter]),v.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,Re[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Nt||v.minFilter!==Xi&&v.minFilter!==Un||v.type===bn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let B=e.get("EXT_texture_filter_anisotropic");i.texParameterf(E,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function Ve(E,v){let B=!1;E.__webglInit===void 0&&(E.__webglInit=!0,v.addEventListener("dispose",A));let $=v.source,ee=f.get($);ee===void 0&&(ee={},f.set($,ee));let J=W(v);if(J!==E.__cacheKey){ee[J]===void 0&&(ee[J]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,B=!0),ee[J].usedTimes++;let Se=ee[E.__cacheKey];Se!==void 0&&(ee[E.__cacheKey].usedTimes--,Se.usedTimes===0&&w(v)),E.__cacheKey=J,E.__webglTexture=ee[J].texture}return B}function Z(E,v,B){let $=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&($=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&($=i.TEXTURE_3D);let ee=Ve(E,v),J=v.source;t.bindTexture($,E.__webglTexture,i.TEXTURE0+B);let Se=n.get(J);if(J.version!==Se.__version||ee===!0){t.activeTexture(i.TEXTURE0+B);let pe=Qe.getPrimaries(Qe.workingColorSpace),ge=v.colorSpace===mi?null:Qe.getPrimaries(v.colorSpace),$e=v.colorSpace===mi||pe===ge?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$e);let ae=b(v.image,!1,s.maxTextureSize);ae=ot(v,ae);let me=r.convert(v.format,v.colorSpace),Ue=r.convert(v.type),Ie=M(v.internalFormat,me,Ue,v.colorSpace,v.isVideoTexture);Oe($,v);let ve,ze=v.mipmaps,ke=v.isVideoTexture!==!0,ht=Se.__version===void 0||ee===!0,D=J.dataReady,ue=T(v,ae);if(v.isDepthTexture)Ie=x(v.format===Fs,v.type),ht&&(ke?t.texStorage2D(i.TEXTURE_2D,1,Ie,ae.width,ae.height):t.texImage2D(i.TEXTURE_2D,0,Ie,ae.width,ae.height,0,me,Ue,null));else if(v.isDataTexture)if(ze.length>0){ke&&ht&&t.texStorage2D(i.TEXTURE_2D,ue,Ie,ze[0].width,ze[0].height);for(let X=0,Y=ze.length;X<Y;X++)ve=ze[X],ke?D&&t.texSubImage2D(i.TEXTURE_2D,X,0,0,ve.width,ve.height,me,Ue,ve.data):t.texImage2D(i.TEXTURE_2D,X,Ie,ve.width,ve.height,0,me,Ue,ve.data);v.generateMipmaps=!1}else ke?(ht&&t.texStorage2D(i.TEXTURE_2D,ue,Ie,ae.width,ae.height),D&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ae.width,ae.height,me,Ue,ae.data)):t.texImage2D(i.TEXTURE_2D,0,Ie,ae.width,ae.height,0,me,Ue,ae.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){ke&&ht&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ue,Ie,ze[0].width,ze[0].height,ae.depth);for(let X=0,Y=ze.length;X<Y;X++)if(ve=ze[X],v.format!==hn)if(me!==null)if(ke){if(D)if(v.layerUpdates.size>0){let be=Xc(ve.width,ve.height,v.format,v.type);for(let fe of v.layerUpdates){let He=ve.data.subarray(fe*be/ve.data.BYTES_PER_ELEMENT,(fe+1)*be/ve.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,fe,ve.width,ve.height,1,me,He)}v.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,ve.width,ve.height,ae.depth,me,ve.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,X,Ie,ve.width,ve.height,ae.depth,0,ve.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ke?D&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,ve.width,ve.height,ae.depth,me,Ue,ve.data):t.texImage3D(i.TEXTURE_2D_ARRAY,X,Ie,ve.width,ve.height,ae.depth,0,me,Ue,ve.data)}else{ke&&ht&&t.texStorage2D(i.TEXTURE_2D,ue,Ie,ze[0].width,ze[0].height);for(let X=0,Y=ze.length;X<Y;X++)ve=ze[X],v.format!==hn?me!==null?ke?D&&t.compressedTexSubImage2D(i.TEXTURE_2D,X,0,0,ve.width,ve.height,me,ve.data):t.compressedTexImage2D(i.TEXTURE_2D,X,Ie,ve.width,ve.height,0,ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ke?D&&t.texSubImage2D(i.TEXTURE_2D,X,0,0,ve.width,ve.height,me,Ue,ve.data):t.texImage2D(i.TEXTURE_2D,X,Ie,ve.width,ve.height,0,me,Ue,ve.data)}else if(v.isDataArrayTexture)if(ke){if(ht&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ue,Ie,ae.width,ae.height,ae.depth),D)if(v.layerUpdates.size>0){let X=Xc(ae.width,ae.height,v.format,v.type);for(let Y of v.layerUpdates){let be=ae.data.subarray(Y*X/ae.data.BYTES_PER_ELEMENT,(Y+1)*X/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Y,ae.width,ae.height,1,me,Ue,be)}v.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,me,Ue,ae.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ie,ae.width,ae.height,ae.depth,0,me,Ue,ae.data);else if(v.isData3DTexture)ke?(ht&&t.texStorage3D(i.TEXTURE_3D,ue,Ie,ae.width,ae.height,ae.depth),D&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,me,Ue,ae.data)):t.texImage3D(i.TEXTURE_3D,0,Ie,ae.width,ae.height,ae.depth,0,me,Ue,ae.data);else if(v.isFramebufferTexture){if(ht)if(ke)t.texStorage2D(i.TEXTURE_2D,ue,Ie,ae.width,ae.height);else{let X=ae.width,Y=ae.height;for(let be=0;be<ue;be++)t.texImage2D(i.TEXTURE_2D,be,Ie,X,Y,0,me,Ue,null),X>>=1,Y>>=1}}else if(ze.length>0){if(ke&&ht){let X=Ee(ze[0]);t.texStorage2D(i.TEXTURE_2D,ue,Ie,X.width,X.height)}for(let X=0,Y=ze.length;X<Y;X++)ve=ze[X],ke?D&&t.texSubImage2D(i.TEXTURE_2D,X,0,0,me,Ue,ve):t.texImage2D(i.TEXTURE_2D,X,Ie,me,Ue,ve);v.generateMipmaps=!1}else if(ke){if(ht){let X=Ee(ae);t.texStorage2D(i.TEXTURE_2D,ue,Ie,X.width,X.height)}D&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,me,Ue,ae)}else t.texImage2D(i.TEXTURE_2D,0,Ie,me,Ue,ae);m(v)&&d($),Se.__version=J.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function oe(E,v,B){if(v.image.length!==6)return;let $=Ve(E,v),ee=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+B);let J=n.get(ee);if(ee.version!==J.__version||$===!0){t.activeTexture(i.TEXTURE0+B);let Se=Qe.getPrimaries(Qe.workingColorSpace),pe=v.colorSpace===mi?null:Qe.getPrimaries(v.colorSpace),ge=v.colorSpace===mi||Se===pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge);let $e=v.isCompressedTexture||v.image[0].isCompressedTexture,ae=v.image[0]&&v.image[0].isDataTexture,me=[];for(let Y=0;Y<6;Y++)!$e&&!ae?me[Y]=b(v.image[Y],!0,s.maxCubemapSize):me[Y]=ae?v.image[Y].image:v.image[Y],me[Y]=ot(v,me[Y]);let Ue=me[0],Ie=r.convert(v.format,v.colorSpace),ve=r.convert(v.type),ze=M(v.internalFormat,Ie,ve,v.colorSpace),ke=v.isVideoTexture!==!0,ht=J.__version===void 0||$===!0,D=ee.dataReady,ue=T(v,Ue);Oe(i.TEXTURE_CUBE_MAP,v);let X;if($e){ke&&ht&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ue,ze,Ue.width,Ue.height);for(let Y=0;Y<6;Y++){X=me[Y].mipmaps;for(let be=0;be<X.length;be++){let fe=X[be];v.format!==hn?Ie!==null?ke?D&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,be,0,0,fe.width,fe.height,Ie,fe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,be,ze,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ke?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,be,0,0,fe.width,fe.height,Ie,ve,fe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,be,ze,fe.width,fe.height,0,Ie,ve,fe.data)}}}else{if(X=v.mipmaps,ke&&ht){X.length>0&&ue++;let Y=Ee(me[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ue,ze,Y.width,Y.height)}for(let Y=0;Y<6;Y++)if(ae){ke?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,me[Y].width,me[Y].height,Ie,ve,me[Y].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,ze,me[Y].width,me[Y].height,0,Ie,ve,me[Y].data);for(let be=0;be<X.length;be++){let He=X[be].image[Y].image;ke?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,be+1,0,0,He.width,He.height,Ie,ve,He.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,be+1,ze,He.width,He.height,0,Ie,ve,He.data)}}else{ke?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,Ie,ve,me[Y]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,ze,Ie,ve,me[Y]);for(let be=0;be<X.length;be++){let fe=X[be];ke?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,be+1,0,0,Ie,ve,fe.image[Y]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,be+1,ze,Ie,ve,fe.image[Y])}}}m(v)&&d(i.TEXTURE_CUBE_MAP),J.__version=ee.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function xe(E,v,B,$,ee,J){let Se=r.convert(B.format,B.colorSpace),pe=r.convert(B.type),ge=M(B.internalFormat,Se,pe,B.colorSpace),$e=n.get(v),ae=n.get(B);if(ae.__renderTarget=v,!$e.__hasExternalTextures){let me=Math.max(1,v.width>>J),Ue=Math.max(1,v.height>>J);ee===i.TEXTURE_3D||ee===i.TEXTURE_2D_ARRAY?t.texImage3D(ee,J,ge,me,Ue,v.depth,0,Se,pe,null):t.texImage2D(ee,J,ge,me,Ue,0,Se,pe,null)}t.bindFramebuffer(i.FRAMEBUFFER,E),Be(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,ee,ae.__webglTexture,0,Ke(v)):(ee===i.TEXTURE_2D||ee>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,$,ee,ae.__webglTexture,J),t.bindFramebuffer(i.FRAMEBUFFER,null)}function he(E,v,B){if(i.bindRenderbuffer(i.RENDERBUFFER,E),v.depthBuffer){let $=v.depthTexture,ee=$&&$.isDepthTexture?$.type:null,J=x(v.stencilBuffer,ee),Se=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=Ke(v);Be(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pe,J,v.width,v.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,pe,J,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,J,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Se,i.RENDERBUFFER,E)}else{let $=v.textures;for(let ee=0;ee<$.length;ee++){let J=$[ee],Se=r.convert(J.format,J.colorSpace),pe=r.convert(J.type),ge=M(J.internalFormat,Se,pe,J.colorSpace),$e=Ke(v);B&&Be(v)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,$e,ge,v.width,v.height):Be(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,$e,ge,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,ge,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Q(E,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,E),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let $=n.get(v.depthTexture);$.__renderTarget=v,(!$.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),te(v.depthTexture,0);let ee=$.__webglTexture,J=Ke(v);if(v.depthTexture.format===bs)Be(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ee,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ee,0);else if(v.depthTexture.format===Fs)Be(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ee,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ee,0);else throw new Error("Unknown depthTexture format")}function Fe(E){let v=n.get(E),B=E.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==E.depthTexture){let $=E.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),$){let ee=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,$.removeEventListener("dispose",ee)};$.addEventListener("dispose",ee),v.__depthDisposeCallback=ee}v.__boundDepthTexture=$}if(E.depthTexture&&!v.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");Q(v.__webglFramebuffer,E)}else if(B){v.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[$]),v.__webglDepthbuffer[$]===void 0)v.__webglDepthbuffer[$]=i.createRenderbuffer(),he(v.__webglDepthbuffer[$],E,!1);else{let ee=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=v.__webglDepthbuffer[$];i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,J)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),he(v.__webglDepthbuffer,E,!1);else{let $=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,ee)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ye(E,v,B){let $=n.get(E);v!==void 0&&xe($.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&Fe(E)}function et(E){let v=E.texture,B=n.get(E),$=n.get(v);E.addEventListener("dispose",C);let ee=E.textures,J=E.isWebGLCubeRenderTarget===!0,Se=ee.length>1;if(Se||($.__webglTexture===void 0&&($.__webglTexture=i.createTexture()),$.__version=v.version,a.memory.textures++),J){B.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(v.mipmaps&&v.mipmaps.length>0){B.__webglFramebuffer[pe]=[];for(let ge=0;ge<v.mipmaps.length;ge++)B.__webglFramebuffer[pe][ge]=i.createFramebuffer()}else B.__webglFramebuffer[pe]=i.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){B.__webglFramebuffer=[];for(let pe=0;pe<v.mipmaps.length;pe++)B.__webglFramebuffer[pe]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(Se)for(let pe=0,ge=ee.length;pe<ge;pe++){let $e=n.get(ee[pe]);$e.__webglTexture===void 0&&($e.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&Be(E)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let pe=0;pe<ee.length;pe++){let ge=ee[pe];B.__webglColorRenderbuffer[pe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[pe]);let $e=r.convert(ge.format,ge.colorSpace),ae=r.convert(ge.type),me=M(ge.internalFormat,$e,ae,ge.colorSpace,E.isXRRenderTarget===!0),Ue=Ke(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ue,me,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,B.__webglColorRenderbuffer[pe])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),he(B.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(J){t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture),Oe(i.TEXTURE_CUBE_MAP,v);for(let pe=0;pe<6;pe++)if(v.mipmaps&&v.mipmaps.length>0)for(let ge=0;ge<v.mipmaps.length;ge++)xe(B.__webglFramebuffer[pe][ge],E,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,ge);else xe(B.__webglFramebuffer[pe],E,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);m(v)&&d(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Se){for(let pe=0,ge=ee.length;pe<ge;pe++){let $e=ee[pe],ae=n.get($e);t.bindTexture(i.TEXTURE_2D,ae.__webglTexture),Oe(i.TEXTURE_2D,$e),xe(B.__webglFramebuffer,E,$e,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,0),m($e)&&d(i.TEXTURE_2D)}t.unbindTexture()}else{let pe=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(pe=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(pe,$.__webglTexture),Oe(pe,v),v.mipmaps&&v.mipmaps.length>0)for(let ge=0;ge<v.mipmaps.length;ge++)xe(B.__webglFramebuffer[ge],E,v,i.COLOR_ATTACHMENT0,pe,ge);else xe(B.__webglFramebuffer,E,v,i.COLOR_ATTACHMENT0,pe,0);m(v)&&d(pe),t.unbindTexture()}E.depthBuffer&&Fe(E)}function tt(E){let v=E.textures;for(let B=0,$=v.length;B<$;B++){let ee=v[B];if(m(ee)){let J=S(E),Se=n.get(ee).__webglTexture;t.bindTexture(J,Se),d(J),t.unbindTexture()}}}let qe=[],P=[];function at(E){if(E.samples>0){if(Be(E)===!1){let v=E.textures,B=E.width,$=E.height,ee=i.COLOR_BUFFER_BIT,J=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=n.get(E),pe=v.length>1;if(pe)for(let ge=0;ge<v.length;ge++)t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let ge=0;ge<v.length;ge++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(ee|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(ee|=i.STENCIL_BUFFER_BIT)),pe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Se.__webglColorRenderbuffer[ge]);let $e=n.get(v[ge]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,$e,0)}i.blitFramebuffer(0,0,B,$,0,0,B,$,ee,i.NEAREST),c===!0&&(qe.length=0,P.length=0,qe.push(i.COLOR_ATTACHMENT0+ge),E.depthBuffer&&E.resolveDepthBuffer===!1&&(qe.push(J),P.push(J),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,P)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,qe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),pe)for(let ge=0;ge<v.length;ge++){t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,Se.__webglColorRenderbuffer[ge]);let $e=n.get(v[ge]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,$e,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&c){let v=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function Ke(E){return Math.min(s.maxSamples,E.samples)}function Be(E){let v=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Ce(E){let v=a.render.frame;h.get(E)!==v&&(h.set(E,v),E.update())}function ot(E,v){let B=E.colorSpace,$=E.format,ee=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||B!==kt&&B!==mi&&(Qe.getTransfer(B)===pt?($!==hn||ee!==Kn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),v}function Ee(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(l.width=E.naturalWidth||E.width,l.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(l.width=E.displayWidth,l.height=E.displayHeight):(l.width=E.width,l.height=E.height),l}this.allocateTextureUnit=H,this.resetTextureUnits=K,this.setTexture2D=te,this.setTexture2DArray=G,this.setTexture3D=re,this.setTextureCube=q,this.rebindTextures=ye,this.setupRenderTarget=et,this.updateRenderTargetMipmap=tt,this.updateMultisampleRenderTarget=at,this.setupDepthRenderbuffer=Fe,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=Be}function Vb(i,e){function t(n,s=mi){let r,a=Qe.getTransfer(s);if(n===Kn)return i.UNSIGNED_BYTE;if(n===Xa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ja)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ic)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Rc)return i.BYTE;if(n===Cc)return i.SHORT;if(n===Ls)return i.UNSIGNED_SHORT;if(n===qa)return i.INT;if(n===Ti)return i.UNSIGNED_INT;if(n===bn)return i.FLOAT;if(n===Ds)return i.HALF_FLOAT;if(n===Pc)return i.ALPHA;if(n===Lc)return i.RGB;if(n===hn)return i.RGBA;if(n===Dc)return i.LUMINANCE;if(n===Uc)return i.LUMINANCE_ALPHA;if(n===bs)return i.DEPTH_COMPONENT;if(n===Fs)return i.DEPTH_STENCIL;if(n===Ka)return i.RED;if(n===Ya)return i.RED_INTEGER;if(n===Fc)return i.RG;if(n===Za)return i.RG_INTEGER;if(n===Ja)return i.RGBA_INTEGER;if(n===Ar||n===Tr||n===Rr||n===Cr)if(a===pt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ar)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ar)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Tr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Rr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Cr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===$a||n===Qa||n===eo||n===to)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===$a)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Qa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===eo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===to)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===no||n===io||n===so)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===no||n===io)return a===pt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===so)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ro||n===ao||n===oo||n===co||n===lo||n===ho||n===uo||n===fo||n===po||n===mo||n===go||n===bo||n===_o||n===xo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ro)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ao)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===oo)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===co)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===lo)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ho)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===uo)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===fo)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===po)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===mo)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===go)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===bo)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===_o)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===xo)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ir||n===vo||n===yo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ir)return a===pt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===vo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===yo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Nc||n===Mo||n===So||n===wo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ir)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Mo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===So)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===wo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Us?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Wb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,qb=`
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

}`,rl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new Ut,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Kt({vertexShader:Wb,fragmentShader:qb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new yt(new oi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},al=class extends Bn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,f=null,p=null,g=null,b=new rl,m=t.getContextAttributes(),d=null,S=null,M=[],x=[],T=new De,A=null,C=new Dt;C.viewport=new rt;let F=new Dt;F.viewport=new rt;let w=[C,F],y=new La,L=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let oe=M[Z];return oe===void 0&&(oe=new ys,M[Z]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(Z){let oe=M[Z];return oe===void 0&&(oe=new ys,M[Z]=oe),oe.getGripSpace()},this.getHand=function(Z){let oe=M[Z];return oe===void 0&&(oe=new ys,M[Z]=oe),oe.getHandSpace()};function H(Z){let oe=x.indexOf(Z.inputSource);if(oe===-1)return;let xe=M[oe];xe!==void 0&&(xe.update(Z.inputSource,Z.frame,l||a),xe.dispatchEvent({type:Z.type,data:Z.inputSource}))}function W(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",te);for(let Z=0;Z<M.length;Z++){let oe=x[Z];oe!==null&&(x[Z]=null,M[Z].disconnect(oe))}L=null,K=null,b.reset(),e.setRenderTarget(d),p=null,f=null,u=null,s=null,S=null,Ve.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(d=e.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",W),s.addEventListener("inputsourceschange",te),m.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(T),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let xe=null,he=null,Q=null;m.depth&&(Q=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,xe=m.stencil?Fs:bs,he=m.stencil?Us:Ti);let Fe={colorFormat:t.RGBA8,depthFormat:Q,scaleFactor:r};u=new XRWebGLBinding(s,t),f=u.createProjectionLayer(Fe),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new zn(f.textureWidth,f.textureHeight,{format:hn,type:Kn,depthTexture:new gr(f.textureWidth,f.textureHeight,he,void 0,void 0,void 0,void 0,void 0,void 0,xe),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let xe={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,xe),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new zn(p.framebufferWidth,p.framebufferHeight,{format:hn,type:Kn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Ve.setContext(s),Ve.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function te(Z){for(let oe=0;oe<Z.removed.length;oe++){let xe=Z.removed[oe],he=x.indexOf(xe);he>=0&&(x[he]=null,M[he].disconnect(xe))}for(let oe=0;oe<Z.added.length;oe++){let xe=Z.added[oe],he=x.indexOf(xe);if(he===-1){for(let Fe=0;Fe<M.length;Fe++)if(Fe>=x.length){x.push(xe),he=Fe;break}else if(x[Fe]===null){x[Fe]=xe,he=Fe;break}if(he===-1)break}let Q=M[he];Q&&Q.connect(xe)}}let G=new U,re=new U;function q(Z,oe,xe){G.setFromMatrixPosition(oe.matrixWorld),re.setFromMatrixPosition(xe.matrixWorld);let he=G.distanceTo(re),Q=oe.projectionMatrix.elements,Fe=xe.projectionMatrix.elements,ye=Q[14]/(Q[10]-1),et=Q[14]/(Q[10]+1),tt=(Q[9]+1)/Q[5],qe=(Q[9]-1)/Q[5],P=(Q[8]-1)/Q[0],at=(Fe[8]+1)/Fe[0],Ke=ye*P,Be=ye*at,Ce=he/(-P+at),ot=Ce*-P;if(oe.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(ot),Z.translateZ(Ce),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Q[10]===-1)Z.projectionMatrix.copy(oe.projectionMatrix),Z.projectionMatrixInverse.copy(oe.projectionMatrixInverse);else{let Ee=ye+Ce,E=et+Ce,v=Ke-ot,B=Be+(he-ot),$=tt*et/E*Ee,ee=qe*et/E*Ee;Z.projectionMatrix.makePerspective(v,B,$,ee,Ee,E),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function le(Z,oe){oe===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(oe.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let oe=Z.near,xe=Z.far;b.texture!==null&&(b.depthNear>0&&(oe=b.depthNear),b.depthFar>0&&(xe=b.depthFar)),y.near=F.near=C.near=oe,y.far=F.far=C.far=xe,(L!==y.near||K!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),L=y.near,K=y.far),C.layers.mask=Z.layers.mask|2,F.layers.mask=Z.layers.mask|4,y.layers.mask=C.layers.mask|F.layers.mask;let he=Z.parent,Q=y.cameras;le(y,he);for(let Fe=0;Fe<Q.length;Fe++)le(Q[Fe],he);Q.length===2?q(y,C,F):y.projectionMatrix.copy(C.projectionMatrix),_e(Z,y,he)};function _e(Z,oe,xe){xe===null?Z.matrix.copy(oe.matrixWorld):(Z.matrix.copy(xe.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(oe.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(oe.projectionMatrix),Z.projectionMatrixInverse.copy(oe.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Bi*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(Z){c=Z,f!==null&&(f.fixedFoveation=Z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Z)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(y)};let Re=null;function Oe(Z,oe){if(h=oe.getViewerPose(l||a),g=oe,h!==null){let xe=h.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let he=!1;xe.length!==y.cameras.length&&(y.cameras.length=0,he=!0);for(let ye=0;ye<xe.length;ye++){let et=xe[ye],tt=null;if(p!==null)tt=p.getViewport(et);else{let P=u.getViewSubImage(f,et);tt=P.viewport,ye===0&&(e.setRenderTargetTextures(S,P.colorTexture,P.depthStencilTexture),e.setRenderTarget(S))}let qe=w[ye];qe===void 0&&(qe=new Dt,qe.layers.enable(ye),qe.viewport=new rt,w[ye]=qe),qe.matrix.fromArray(et.transform.matrix),qe.matrix.decompose(qe.position,qe.quaternion,qe.scale),qe.projectionMatrix.fromArray(et.projectionMatrix),qe.projectionMatrixInverse.copy(qe.projectionMatrix).invert(),qe.viewport.set(tt.x,tt.y,tt.width,tt.height),ye===0&&(y.matrix.copy(qe.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),he===!0&&y.cameras.push(qe)}let Q=s.enabledFeatures;if(Q&&Q.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&u){let ye=u.getDepthInformation(xe[0]);ye&&ye.isValid&&ye.texture&&b.init(e,ye,s.renderState)}}for(let xe=0;xe<M.length;xe++){let he=x[xe],Q=M[xe];he!==null&&Q!==void 0&&Q.update(he,oe,l||a)}Re&&Re(Z,oe),oe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:oe}),g=null}let Ve=new Ku;Ve.setAnimationLoop(Oe),this.setAnimationLoop=function(Z){Re=Z},this.dispose=function(){}}},Yi=new Pn,Xb=new Ge;function jb(i,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,Vc(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,S,M,x){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),u(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d)):d.isMeshStandardMaterial?(r(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,x)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),b(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?c(m,d,S,M):d.isSpriteMaterial?l(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Yt&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Yt&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let S=e.get(d),M=S.envMap,x=S.envMapRotation;M&&(m.envMap.value=M,Yi.copy(x),Yi.x*=-1,Yi.y*=-1,Yi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Yi.y*=-1,Yi.z*=-1),m.envMapRotation.value.setFromMatrix4(Xb.makeRotationFromEuler(Yi)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function c(m,d,S,M){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*S,m.scale.value=M*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,S){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Yt&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function b(m,d){let S=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Kb(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,M){let x=M.program;n.uniformBlockBinding(S,x)}function l(S,M){let x=s[S.id];x===void 0&&(g(S),x=h(S),s[S.id]=x,S.addEventListener("dispose",m));let T=M.program;n.updateUBOMapping(S,T);let A=e.render.frame;r[S.id]!==A&&(f(S),r[S.id]=A)}function h(S){let M=u();S.__bindingPointIndex=M;let x=i.createBuffer(),T=S.__size,A=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,T,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,x),x}function u(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(S){let M=s[S.id],x=S.uniforms,T=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let A=0,C=x.length;A<C;A++){let F=Array.isArray(x[A])?x[A]:[x[A]];for(let w=0,y=F.length;w<y;w++){let L=F[w];if(p(L,A,w,T)===!0){let K=L.__offset,H=Array.isArray(L.value)?L.value:[L.value],W=0;for(let te=0;te<H.length;te++){let G=H[te],re=b(G);typeof G=="number"||typeof G=="boolean"?(L.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,K+W,L.__data)):G.isMatrix3?(L.__data[0]=G.elements[0],L.__data[1]=G.elements[1],L.__data[2]=G.elements[2],L.__data[3]=0,L.__data[4]=G.elements[3],L.__data[5]=G.elements[4],L.__data[6]=G.elements[5],L.__data[7]=0,L.__data[8]=G.elements[6],L.__data[9]=G.elements[7],L.__data[10]=G.elements[8],L.__data[11]=0):(G.toArray(L.__data,W),W+=re.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,K,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(S,M,x,T){let A=S.value,C=M+"_"+x;if(T[C]===void 0)return typeof A=="number"||typeof A=="boolean"?T[C]=A:T[C]=A.clone(),!0;{let F=T[C];if(typeof A=="number"||typeof A=="boolean"){if(F!==A)return T[C]=A,!0}else if(F.equals(A)===!1)return F.copy(A),!0}return!1}function g(S){let M=S.uniforms,x=0,T=16;for(let C=0,F=M.length;C<F;C++){let w=Array.isArray(M[C])?M[C]:[M[C]];for(let y=0,L=w.length;y<L;y++){let K=w[y],H=Array.isArray(K.value)?K.value:[K.value];for(let W=0,te=H.length;W<te;W++){let G=H[W],re=b(G),q=x%T,le=q%re.boundary,_e=q+le;x+=le,_e!==0&&T-_e<re.storage&&(x+=T-_e),K.__data=new Float32Array(re.storage/Float32Array.BYTES_PER_ELEMENT),K.__offset=x,x+=re.storage}}}let A=x%T;return A>0&&(x+=T-A),S.__size=x,S.__cache={},this}function b(S){let M={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(M.boundary=4,M.storage=4):S.isVector2?(M.boundary=8,M.storage=8):S.isVector3||S.isColor?(M.boundary=16,M.storage=12):S.isVector4?(M.boundary=16,M.storage=16):S.isMatrix3?(M.boundary=48,M.storage=48):S.isMatrix4?(M.boundary=64,M.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),M}function m(S){let M=S.target;M.removeEventListener("dispose",m);let x=a.indexOf(M.__bindingPointIndex);a.splice(x,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function d(){for(let S in s)i.deleteBuffer(s[S]);a=[],s={},r={}}return{bind:c,update:l,dispose:d}}var Co=class{constructor(e={}){let{canvas:t=bu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let g=new Uint32Array(4),b=new Int32Array(4),m=null,d=null,S=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=pi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,T=!1;this._outputColorSpace=St;let A=0,C=0,F=null,w=-1,y=null,L=new rt,K=new rt,H=null,W=new Ne(0),te=0,G=t.width,re=t.height,q=1,le=null,_e=null,Re=new rt(0,0,G,re),Oe=new rt(0,0,G,re),Ve=!1,Z=new Es,oe=!1,xe=!1,he=new Ge,Q=new Ge,Fe=new U,ye=new rt,et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},tt=!1;function qe(){return F===null?q:1}let P=n;function at(_,I){return t.getContext(_,I)}try{let _={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Da}`),t.addEventListener("webglcontextlost",Y,!1),t.addEventListener("webglcontextrestored",be,!1),t.addEventListener("webglcontextcreationerror",fe,!1),P===null){let I="webgl2";if(P=at(I,_),P===null)throw at(I)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(_){throw console.error("THREE.WebGLRenderer: "+_.message),_}let Ke,Be,Ce,ot,Ee,E,v,B,$,ee,J,Se,pe,ge,$e,ae,me,Ue,Ie,ve,ze,ke,ht,D;function ue(){Ke=new fg(P),Ke.init(),ke=new Vb(P,Ke),Be=new rg(P,Ke,e,ke),Ce=new Hb(P,Ke),Be.reverseDepthBuffer&&f&&Ce.buffers.depth.setReversed(!0),ot=new mg(P),Ee=new Rb,E=new Gb(P,Ke,Ce,Ee,Be,ke,ot),v=new og(x),B=new ug(x),$=new yd(P),ht=new ig(P,$),ee=new dg(P,$,ot,ht),J=new bg(P,ee,$,ot),Ie=new gg(P,Be,E),ae=new ag(Ee),Se=new Tb(x,v,B,Ke,Be,ht,ae),pe=new jb(x,Ee),ge=new Ib,$e=new Nb(Ke),Ue=new ng(x,v,B,Ce,J,p,c),me=new Bb(x,J,Be),D=new Kb(P,ot,Be,Ce),ve=new sg(P,Ke,ot),ze=new pg(P,Ke,ot),ot.programs=Se.programs,x.capabilities=Be,x.extensions=Ke,x.properties=Ee,x.renderLists=ge,x.shadowMap=me,x.state=Ce,x.info=ot}ue();let X=new al(x,P);this.xr=X,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let _=Ke.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){let _=Ke.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(_){_!==void 0&&(q=_,this.setSize(G,re,!1))},this.getSize=function(_){return _.set(G,re)},this.setSize=function(_,I,N=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=_,re=I,t.width=Math.floor(_*q),t.height=Math.floor(I*q),N===!0&&(t.style.width=_+"px",t.style.height=I+"px"),this.setViewport(0,0,_,I)},this.getDrawingBufferSize=function(_){return _.set(G*q,re*q).floor()},this.setDrawingBufferSize=function(_,I,N){G=_,re=I,q=N,t.width=Math.floor(_*N),t.height=Math.floor(I*N),this.setViewport(0,0,_,I)},this.getCurrentViewport=function(_){return _.copy(L)},this.getViewport=function(_){return _.copy(Re)},this.setViewport=function(_,I,N,O){_.isVector4?Re.set(_.x,_.y,_.z,_.w):Re.set(_,I,N,O),Ce.viewport(L.copy(Re).multiplyScalar(q).round())},this.getScissor=function(_){return _.copy(Oe)},this.setScissor=function(_,I,N,O){_.isVector4?Oe.set(_.x,_.y,_.z,_.w):Oe.set(_,I,N,O),Ce.scissor(K.copy(Oe).multiplyScalar(q).round())},this.getScissorTest=function(){return Ve},this.setScissorTest=function(_){Ce.setScissorTest(Ve=_)},this.setOpaqueSort=function(_){le=_},this.setTransparentSort=function(_){_e=_},this.getClearColor=function(_){return _.copy(Ue.getClearColor())},this.setClearColor=function(){Ue.setClearColor(...arguments)},this.getClearAlpha=function(){return Ue.getClearAlpha()},this.setClearAlpha=function(){Ue.setClearAlpha(...arguments)},this.clear=function(_=!0,I=!0,N=!0){let O=0;if(_){let R=!1;if(F!==null){let k=F.texture.format;R=k===Ja||k===Za||k===Ya}if(R){let k=F.texture.type,ie=k===Kn||k===Ti||k===Ls||k===Us||k===Xa||k===ja,se=Ue.getClearColor(),ce=Ue.getClearAlpha(),Me=se.r,we=se.g,Te=se.b;ie?(g[0]=Me,g[1]=we,g[2]=Te,g[3]=ce,P.clearBufferuiv(P.COLOR,0,g)):(b[0]=Me,b[1]=we,b[2]=Te,b[3]=ce,P.clearBufferiv(P.COLOR,0,b))}else O|=P.COLOR_BUFFER_BIT}I&&(O|=P.DEPTH_BUFFER_BIT),N&&(O|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Y,!1),t.removeEventListener("webglcontextrestored",be,!1),t.removeEventListener("webglcontextcreationerror",fe,!1),Ue.dispose(),ge.dispose(),$e.dispose(),Ee.dispose(),v.dispose(),B.dispose(),J.dispose(),ht.dispose(),D.dispose(),Se.dispose(),X.dispose(),X.removeEventListener("sessionstart",kr),X.removeEventListener("sessionend",Br),Jn.stop()};function Y(_){_.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function be(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let _=ot.autoReset,I=me.enabled,N=me.autoUpdate,O=me.needsUpdate,R=me.type;ue(),ot.autoReset=_,me.enabled=I,me.autoUpdate=N,me.needsUpdate=O,me.type=R}function fe(_){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function He(_){let I=_.target;I.removeEventListener("dispose",He),_t(I)}function _t(_){Tt(_),Ee.remove(_)}function Tt(_){let I=Ee.get(_).programs;I!==void 0&&(I.forEach(function(N){Se.releaseProgram(N)}),_.isShaderMaterial&&Se.releaseShaderCache(_))}this.renderBufferDirect=function(_,I,N,O,R,k){I===null&&(I=et);let ie=R.isMesh&&R.matrixWorld.determinant()<0,se=ne(_,I,N,O,R);Ce.setMaterial(O,ie);let ce=N.index,Me=1;if(O.wireframe===!0){if(ce=ee.getWireframeAttribute(N),ce===void 0)return;Me=2}let we=N.drawRange,Te=N.attributes.position,Ye=we.start*Me,ct=(we.start+we.count)*Me;k!==null&&(Ye=Math.max(Ye,k.start*Me),ct=Math.min(ct,(k.start+k.count)*Me)),ce!==null?(Ye=Math.max(Ye,0),ct=Math.min(ct,ce.count)):Te!=null&&(Ye=Math.max(Ye,0),ct=Math.min(ct,Te.count));let Mt=ct-Ye;if(Mt<0||Mt===1/0)return;ht.setup(R,O,se,N,ce);let bt,it=ve;if(ce!==null&&(bt=$.get(ce),it=ze,it.setIndex(bt)),R.isMesh)O.wireframe===!0?(Ce.setLineWidth(O.wireframeLinewidth*qe()),it.setMode(P.LINES)):it.setMode(P.TRIANGLES);else if(R.isLine){let Le=O.linewidth;Le===void 0&&(Le=1),Ce.setLineWidth(Le*qe()),R.isLineSegments?it.setMode(P.LINES):R.isLineLoop?it.setMode(P.LINE_LOOP):it.setMode(P.LINE_STRIP)}else R.isPoints?it.setMode(P.POINTS):R.isSprite&&it.setMode(P.TRIANGLES);if(R.isBatchedMesh)if(R._multiDrawInstances!==null)Lr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),it.renderMultiDrawInstances(R._multiDrawStarts,R._multiDrawCounts,R._multiDrawCount,R._multiDrawInstances);else if(Ke.get("WEBGL_multi_draw"))it.renderMultiDraw(R._multiDrawStarts,R._multiDrawCounts,R._multiDrawCount);else{let Le=R._multiDrawStarts,Rt=R._multiDrawCounts,ft=R._multiDrawCount,wn=ce?$.get(ce).bytesPerElement:1,ts=Ee.get(O).currentProgram.getUniforms();for(let sn=0;sn<ft;sn++)ts.setValue(P,"_gl_DrawID",sn),it.render(Le[sn]/wn,Rt[sn])}else if(R.isInstancedMesh)it.renderInstances(Ye,Mt,R.count);else if(N.isInstancedBufferGeometry){let Le=N._maxInstanceCount!==void 0?N._maxInstanceCount:1/0,Rt=Math.min(N.instanceCount,Le);it.renderInstances(Ye,Mt,Rt)}else it.render(Ye,Mt)};function st(_,I,N){_.transparent===!0&&_.side===Bt&&_.forceSinglePass===!1?(_.side=Yt,_.needsUpdate=!0,V(_,I,N),_.side=cn,_.needsUpdate=!0,V(_,I,N),_.side=Bt):V(_,I,N)}this.compile=function(_,I,N=null){N===null&&(N=_),d=$e.get(N),d.init(I),M.push(d),N.traverseVisible(function(R){R.isLight&&R.layers.test(I.layers)&&(d.pushLight(R),R.castShadow&&d.pushShadow(R))}),_!==N&&_.traverseVisible(function(R){R.isLight&&R.layers.test(I.layers)&&(d.pushLight(R),R.castShadow&&d.pushShadow(R))}),d.setupLights();let O=new Set;return _.traverse(function(R){if(!(R.isMesh||R.isPoints||R.isLine||R.isSprite))return;let k=R.material;if(k)if(Array.isArray(k))for(let ie=0;ie<k.length;ie++){let se=k[ie];st(se,N,R),O.add(se)}else st(k,N,R),O.add(k)}),d=M.pop(),O},this.compileAsync=function(_,I,N=null){let O=this.compile(_,I,N);return new Promise(R=>{function k(){if(O.forEach(function(ie){Ee.get(ie).currentProgram.isReady()&&O.delete(ie)}),O.size===0){R(_);return}setTimeout(k,10)}Ke.get("KHR_parallel_shader_compile")!==null?k():setTimeout(k,10)})};let nn=null;function Sn(_){nn&&nn(_)}function kr(){Jn.stop()}function Br(){Jn.start()}let Jn=new Ku;Jn.setAnimationLoop(Sn),typeof self<"u"&&Jn.setContext(self),this.setAnimationLoop=function(_){nn=_,X.setAnimationLoop(_),_===null?Jn.stop():Jn.start()},X.addEventListener("sessionstart",kr),X.addEventListener("sessionend",Br),this.render=function(_,I){if(I!==void 0&&I.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(I),I=X.getCamera()),_.isScene===!0&&_.onBeforeRender(x,_,I,F),d=$e.get(_,M.length),d.init(I),M.push(d),Q.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),Z.setFromProjectionMatrix(Q),xe=this.localClippingEnabled,oe=ae.init(this.clippingPlanes,xe),m=ge.get(_,S.length),m.init(),S.push(m),X.enabled===!0&&X.isPresenting===!0){let k=x.xr.getDepthSensingMesh();k!==null&&Vs(k,I,-1/0,x.sortObjects)}Vs(_,I,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(le,_e),tt=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,tt&&Ue.addToRenderList(m,_),this.info.render.frame++,oe===!0&&ae.beginShadows();let N=d.state.shadowsArray;me.render(N,_,I),oe===!0&&ae.endShadows(),this.info.autoReset===!0&&this.info.reset();let O=m.opaque,R=m.transmissive;if(d.setupLights(),I.isArrayCamera){let k=I.cameras;if(R.length>0)for(let ie=0,se=k.length;ie<se;ie++){let ce=k[ie];Hr(O,R,_,ce)}tt&&Ue.render(_);for(let ie=0,se=k.length;ie<se;ie++){let ce=k[ie];zr(m,_,ce,ce.viewport)}}else R.length>0&&Hr(O,R,_,I),tt&&Ue.render(_),zr(m,_,I);F!==null&&C===0&&(E.updateMultisampleRenderTarget(F),E.updateRenderTargetMipmap(F)),_.isScene===!0&&_.onAfterRender(x,_,I),ht.resetDefaultState(),w=-1,y=null,M.pop(),M.length>0?(d=M[M.length-1],oe===!0&&ae.setGlobalState(x.clippingPlanes,d.state.camera)):d=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function Vs(_,I,N,O){if(_.visible===!1)return;if(_.layers.test(I.layers)){if(_.isGroup)N=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(I);else if(_.isLight)d.pushLight(_),_.castShadow&&d.pushShadow(_);else if(_.isSprite){if(!_.frustumCulled||Z.intersectsSprite(_)){O&&ye.setFromMatrixPosition(_.matrixWorld).applyMatrix4(Q);let ie=J.update(_),se=_.material;se.visible&&m.push(_,ie,se,N,ye.z,null)}}else if((_.isMesh||_.isLine||_.isPoints)&&(!_.frustumCulled||Z.intersectsObject(_))){let ie=J.update(_),se=_.material;if(O&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),ye.copy(_.boundingSphere.center)):(ie.boundingSphere===null&&ie.computeBoundingSphere(),ye.copy(ie.boundingSphere.center)),ye.applyMatrix4(_.matrixWorld).applyMatrix4(Q)),Array.isArray(se)){let ce=ie.groups;for(let Me=0,we=ce.length;Me<we;Me++){let Te=ce[Me],Ye=se[Te.materialIndex];Ye&&Ye.visible&&m.push(_,ie,Ye,N,ye.z,Te)}}else se.visible&&m.push(_,ie,se,N,ye.z,null)}}let k=_.children;for(let ie=0,se=k.length;ie<se;ie++)Vs(k[ie],I,N,O)}function zr(_,I,N,O){let R=_.opaque,k=_.transmissive,ie=_.transparent;d.setupLightsView(N),oe===!0&&ae.setGlobalState(x.clippingPlanes,N),O&&Ce.viewport(L.copy(O)),R.length>0&&es(R,I,N),k.length>0&&es(k,I,N),ie.length>0&&es(ie,I,N),Ce.buffers.depth.setTest(!0),Ce.buffers.depth.setMask(!0),Ce.buffers.color.setMask(!0),Ce.setPolygonOffset(!1)}function Hr(_,I,N,O){if((N.isScene===!0?N.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[O.id]===void 0&&(d.state.transmissionRenderTarget[O.id]=new zn(1,1,{generateMipmaps:!0,type:Ke.has("EXT_color_buffer_half_float")||Ke.has("EXT_color_buffer_float")?Ds:Kn,minFilter:Un,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Qe.workingColorSpace}));let k=d.state.transmissionRenderTarget[O.id],ie=O.viewport||L;k.setSize(ie.z*x.transmissionResolutionScale,ie.w*x.transmissionResolutionScale);let se=x.getRenderTarget();x.setRenderTarget(k),x.getClearColor(W),te=x.getClearAlpha(),te<1&&x.setClearColor(16777215,.5),x.clear(),tt&&Ue.render(N);let ce=x.toneMapping;x.toneMapping=pi;let Me=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),d.setupLightsView(O),oe===!0&&ae.setGlobalState(x.clippingPlanes,O),es(_,N,O),E.updateMultisampleRenderTarget(k),E.updateRenderTargetMipmap(k),Ke.has("WEBGL_multisampled_render_to_texture")===!1){let we=!1;for(let Te=0,Ye=I.length;Te<Ye;Te++){let ct=I[Te],Mt=ct.object,bt=ct.geometry,it=ct.material,Le=ct.group;if(it.side===Bt&&Mt.layers.test(O.layers)){let Rt=it.side;it.side=Yt,it.needsUpdate=!0,Gr(Mt,N,O,bt,it,Le),it.side=Rt,it.needsUpdate=!0,we=!0}}we===!0&&(E.updateMultisampleRenderTarget(k),E.updateRenderTargetMipmap(k))}x.setRenderTarget(se),x.setClearColor(W,te),Me!==void 0&&(O.viewport=Me),x.toneMapping=ce}function es(_,I,N){let O=I.isScene===!0?I.overrideMaterial:null;for(let R=0,k=_.length;R<k;R++){let ie=_[R],se=ie.object,ce=ie.geometry,Me=ie.group,we=ie.material;we.allowOverride===!0&&O!==null&&(we=O),se.layers.test(N.layers)&&Gr(se,I,N,ce,we,Me)}}function Gr(_,I,N,O,R,k){_.onBeforeRender(x,I,N,O,R,k),_.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),R.onBeforeRender(x,I,N,O,_,k),R.transparent===!0&&R.side===Bt&&R.forceSinglePass===!1?(R.side=Yt,R.needsUpdate=!0,x.renderBufferDirect(N,I,O,R,_,k),R.side=cn,R.needsUpdate=!0,x.renderBufferDirect(N,I,O,R,_,k),R.side=Bt):x.renderBufferDirect(N,I,O,R,_,k),_.onAfterRender(x,I,N,O,R,k)}function V(_,I,N){I.isScene!==!0&&(I=et);let O=Ee.get(_),R=d.state.lights,k=d.state.shadowsArray,ie=R.state.version,se=Se.getParameters(_,R.state,k,I,N),ce=Se.getProgramCacheKey(se),Me=O.programs;O.environment=_.isMeshStandardMaterial?I.environment:null,O.fog=I.fog,O.envMap=(_.isMeshStandardMaterial?B:v).get(_.envMap||O.environment),O.envMapRotation=O.environment!==null&&_.envMap===null?I.environmentRotation:_.envMapRotation,Me===void 0&&(_.addEventListener("dispose",He),Me=new Map,O.programs=Me);let we=Me.get(ce);if(we!==void 0){if(O.currentProgram===we&&O.lightsStateVersion===ie)return j(_,se),we}else se.uniforms=Se.getUniforms(_),_.onBeforeCompile(se,x),we=Se.acquireProgram(se,ce),Me.set(ce,we),O.uniforms=se.uniforms;let Te=O.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(Te.clippingPlanes=ae.uniform),j(_,se),O.needsLights=Pe(_),O.lightsStateVersion=ie,O.needsLights&&(Te.ambientLightColor.value=R.state.ambient,Te.lightProbe.value=R.state.probe,Te.directionalLights.value=R.state.directional,Te.directionalLightShadows.value=R.state.directionalShadow,Te.spotLights.value=R.state.spot,Te.spotLightShadows.value=R.state.spotShadow,Te.rectAreaLights.value=R.state.rectArea,Te.ltc_1.value=R.state.rectAreaLTC1,Te.ltc_2.value=R.state.rectAreaLTC2,Te.pointLights.value=R.state.point,Te.pointLightShadows.value=R.state.pointShadow,Te.hemisphereLights.value=R.state.hemi,Te.directionalShadowMap.value=R.state.directionalShadowMap,Te.directionalShadowMatrix.value=R.state.directionalShadowMatrix,Te.spotShadowMap.value=R.state.spotShadowMap,Te.spotLightMatrix.value=R.state.spotLightMatrix,Te.spotLightMap.value=R.state.spotLightMap,Te.pointShadowMap.value=R.state.pointShadowMap,Te.pointShadowMatrix.value=R.state.pointShadowMatrix),O.currentProgram=we,O.uniformsList=null,we}function z(_){if(_.uniformsList===null){let I=_.currentProgram.getUniforms();_.uniformsList=Bs.seqWithValue(I.seq,_.uniforms)}return _.uniformsList}function j(_,I){let N=Ee.get(_);N.outputColorSpace=I.outputColorSpace,N.batching=I.batching,N.batchingColor=I.batchingColor,N.instancing=I.instancing,N.instancingColor=I.instancingColor,N.instancingMorph=I.instancingMorph,N.skinning=I.skinning,N.morphTargets=I.morphTargets,N.morphNormals=I.morphNormals,N.morphColors=I.morphColors,N.morphTargetsCount=I.morphTargetsCount,N.numClippingPlanes=I.numClippingPlanes,N.numIntersection=I.numClipIntersection,N.vertexAlphas=I.vertexAlphas,N.vertexTangents=I.vertexTangents,N.toneMapping=I.toneMapping}function ne(_,I,N,O,R){I.isScene!==!0&&(I=et),E.resetTextureUnits();let k=I.fog,ie=O.isMeshStandardMaterial?I.environment:null,se=F===null?x.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:kt,ce=(O.isMeshStandardMaterial?B:v).get(O.envMap||ie),Me=O.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,we=!!N.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),Te=!!N.morphAttributes.position,Ye=!!N.morphAttributes.normal,ct=!!N.morphAttributes.color,Mt=pi;O.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(Mt=x.toneMapping);let bt=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,it=bt!==void 0?bt.length:0,Le=Ee.get(O),Rt=d.state.lights;if(oe===!0&&(xe===!0||_!==y)){let Wt=_===y&&O.id===w;ae.setState(O,_,Wt)}let ft=!1;O.version===Le.__version?(Le.needsLights&&Le.lightsStateVersion!==Rt.state.version||Le.outputColorSpace!==se||R.isBatchedMesh&&Le.batching===!1||!R.isBatchedMesh&&Le.batching===!0||R.isBatchedMesh&&Le.batchingColor===!0&&R.colorTexture===null||R.isBatchedMesh&&Le.batchingColor===!1&&R.colorTexture!==null||R.isInstancedMesh&&Le.instancing===!1||!R.isInstancedMesh&&Le.instancing===!0||R.isSkinnedMesh&&Le.skinning===!1||!R.isSkinnedMesh&&Le.skinning===!0||R.isInstancedMesh&&Le.instancingColor===!0&&R.instanceColor===null||R.isInstancedMesh&&Le.instancingColor===!1&&R.instanceColor!==null||R.isInstancedMesh&&Le.instancingMorph===!0&&R.morphTexture===null||R.isInstancedMesh&&Le.instancingMorph===!1&&R.morphTexture!==null||Le.envMap!==ce||O.fog===!0&&Le.fog!==k||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==ae.numPlanes||Le.numIntersection!==ae.numIntersection)||Le.vertexAlphas!==Me||Le.vertexTangents!==we||Le.morphTargets!==Te||Le.morphNormals!==Ye||Le.morphColors!==ct||Le.toneMapping!==Mt||Le.morphTargetsCount!==it)&&(ft=!0):(ft=!0,Le.__version=O.version);let wn=Le.currentProgram;ft===!0&&(wn=V(O,I,R));let ts=!1,sn=!1,Ws=!1,xt=wn.getUniforms(),dn=Le.uniforms;if(Ce.useProgram(wn.program)&&(ts=!0,sn=!0,Ws=!0),O.id!==w&&(w=O.id,sn=!0),ts||y!==_){Ce.buffers.depth.getReversed()?(he.copy(_.projectionMatrix),xu(he),vu(he),xt.setValue(P,"projectionMatrix",he)):xt.setValue(P,"projectionMatrix",_.projectionMatrix),xt.setValue(P,"viewMatrix",_.matrixWorldInverse);let Zt=xt.map.cameraPosition;Zt!==void 0&&Zt.setValue(P,Fe.setFromMatrixPosition(_.matrixWorld)),Be.logarithmicDepthBuffer&&xt.setValue(P,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&xt.setValue(P,"isOrthographic",_.isOrthographicCamera===!0),y!==_&&(y=_,sn=!0,Ws=!0)}if(R.isSkinnedMesh){xt.setOptional(P,R,"bindMatrix"),xt.setOptional(P,R,"bindMatrixInverse");let Wt=R.skeleton;Wt&&(Wt.boneTexture===null&&Wt.computeBoneTexture(),xt.setValue(P,"boneTexture",Wt.boneTexture,E))}R.isBatchedMesh&&(xt.setOptional(P,R,"batchingTexture"),xt.setValue(P,"batchingTexture",R._matricesTexture,E),xt.setOptional(P,R,"batchingIdTexture"),xt.setValue(P,"batchingIdTexture",R._indirectTexture,E),xt.setOptional(P,R,"batchingColorTexture"),R._colorsTexture!==null&&xt.setValue(P,"batchingColorTexture",R._colorsTexture,E));let pn=N.morphAttributes;if((pn.position!==void 0||pn.normal!==void 0||pn.color!==void 0)&&Ie.update(R,N,wn),(sn||Le.receiveShadow!==R.receiveShadow)&&(Le.receiveShadow=R.receiveShadow,xt.setValue(P,"receiveShadow",R.receiveShadow)),O.isMeshGouraudMaterial&&O.envMap!==null&&(dn.envMap.value=ce,dn.flipEnvMap.value=ce.isCubeTexture&&ce.isRenderTargetTexture===!1?-1:1),O.isMeshStandardMaterial&&O.envMap===null&&I.environment!==null&&(dn.envMapIntensity.value=I.environmentIntensity),sn&&(xt.setValue(P,"toneMappingExposure",x.toneMappingExposure),Le.needsLights&&Ae(dn,Ws),k&&O.fog===!0&&pe.refreshFogUniforms(dn,k),pe.refreshMaterialUniforms(dn,O,q,re,d.state.transmissionRenderTarget[_.id]),Bs.upload(P,z(Le),dn,E)),O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(Bs.upload(P,z(Le),dn,E),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&xt.setValue(P,"center",R.center),xt.setValue(P,"modelViewMatrix",R.modelViewMatrix),xt.setValue(P,"normalMatrix",R.normalMatrix),xt.setValue(P,"modelMatrix",R.matrixWorld),O.isShaderMaterial||O.isRawShaderMaterial){let Wt=O.uniformsGroups;for(let Zt=0,Oo=Wt.length;Zt<Oo;Zt++){let Ci=Wt[Zt];D.update(Ci,wn),D.bind(Ci,wn)}}return wn}function Ae(_,I){_.ambientLightColor.needsUpdate=I,_.lightProbe.needsUpdate=I,_.directionalLights.needsUpdate=I,_.directionalLightShadows.needsUpdate=I,_.pointLights.needsUpdate=I,_.pointLightShadows.needsUpdate=I,_.spotLights.needsUpdate=I,_.spotLightShadows.needsUpdate=I,_.rectAreaLights.needsUpdate=I,_.hemisphereLights.needsUpdate=I}function Pe(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(_,I,N){let O=Ee.get(_);O.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,O.__autoAllocateDepthBuffer===!1&&(O.__useRenderToTexture=!1),Ee.get(_.texture).__webglTexture=I,Ee.get(_.depthTexture).__webglTexture=O.__autoAllocateDepthBuffer?void 0:N,O.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,I){let N=Ee.get(_);N.__webglFramebuffer=I,N.__useDefaultFramebuffer=I===void 0};let Ze=P.createFramebuffer();this.setRenderTarget=function(_,I=0,N=0){F=_,A=I,C=N;let O=!0,R=null,k=!1,ie=!1;if(_){let ce=Ee.get(_);if(ce.__useDefaultFramebuffer!==void 0)Ce.bindFramebuffer(P.FRAMEBUFFER,null),O=!1;else if(ce.__webglFramebuffer===void 0)E.setupRenderTarget(_);else if(ce.__hasExternalTextures)E.rebindTextures(_,Ee.get(_.texture).__webglTexture,Ee.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){let Te=_.depthTexture;if(ce.__boundDepthTexture!==Te){if(Te!==null&&Ee.has(Te)&&(_.width!==Te.image.width||_.height!==Te.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(_)}}let Me=_.texture;(Me.isData3DTexture||Me.isDataArrayTexture||Me.isCompressedArrayTexture)&&(ie=!0);let we=Ee.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(we[I])?R=we[I][N]:R=we[I],k=!0):_.samples>0&&E.useMultisampledRTT(_)===!1?R=Ee.get(_).__webglMultisampledFramebuffer:Array.isArray(we)?R=we[N]:R=we,L.copy(_.viewport),K.copy(_.scissor),H=_.scissorTest}else L.copy(Re).multiplyScalar(q).floor(),K.copy(Oe).multiplyScalar(q).floor(),H=Ve;if(N!==0&&(R=Ze),Ce.bindFramebuffer(P.FRAMEBUFFER,R)&&O&&Ce.drawBuffers(_,R),Ce.viewport(L),Ce.scissor(K),Ce.setScissorTest(H),k){let ce=Ee.get(_.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+I,ce.__webglTexture,N)}else if(ie){let ce=Ee.get(_.texture),Me=I;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,ce.__webglTexture,N,Me)}else if(_!==null&&N!==0){let ce=Ee.get(_.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,ce.__webglTexture,N)}w=-1},this.readRenderTargetPixels=function(_,I,N,O,R,k,ie){if(!(_&&_.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let se=Ee.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&ie!==void 0&&(se=se[ie]),se){Ce.bindFramebuffer(P.FRAMEBUFFER,se);try{let ce=_.texture,Me=ce.format,we=ce.type;if(!Be.textureFormatReadable(Me)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Be.textureTypeReadable(we)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=_.width-O&&N>=0&&N<=_.height-R&&P.readPixels(I,N,O,R,ke.convert(Me),ke.convert(we),k)}finally{let ce=F!==null?Ee.get(F).__webglFramebuffer:null;Ce.bindFramebuffer(P.FRAMEBUFFER,ce)}}},this.readRenderTargetPixelsAsync=async function(_,I,N,O,R,k,ie){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let se=Ee.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&ie!==void 0&&(se=se[ie]),se)if(I>=0&&I<=_.width-O&&N>=0&&N<=_.height-R){Ce.bindFramebuffer(P.FRAMEBUFFER,se);let ce=_.texture,Me=ce.format,we=ce.type;if(!Be.textureFormatReadable(Me))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Be.textureTypeReadable(we))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Te=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Te),P.bufferData(P.PIXEL_PACK_BUFFER,k.byteLength,P.STREAM_READ),P.readPixels(I,N,O,R,ke.convert(Me),ke.convert(we),0);let Ye=F!==null?Ee.get(F).__webglFramebuffer:null;Ce.bindFramebuffer(P.FRAMEBUFFER,Ye);let ct=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await _u(P,ct,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Te),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,k),P.deleteBuffer(Te),P.deleteSync(ct),k}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,I=null,N=0){let O=Math.pow(2,-N),R=Math.floor(_.image.width*O),k=Math.floor(_.image.height*O),ie=I!==null?I.x:0,se=I!==null?I.y:0;E.setTexture2D(_,0),P.copyTexSubImage2D(P.TEXTURE_2D,N,0,0,ie,se,R,k),Ce.unbindTexture()};let nt=P.createFramebuffer(),ut=P.createFramebuffer();this.copyTextureToTexture=function(_,I,N=null,O=null,R=0,k=null){k===null&&(R!==0?(Lr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),k=R,R=0):k=0);let ie,se,ce,Me,we,Te,Ye,ct,Mt,bt=_.isCompressedTexture?_.mipmaps[k]:_.image;if(N!==null)ie=N.max.x-N.min.x,se=N.max.y-N.min.y,ce=N.isBox3?N.max.z-N.min.z:1,Me=N.min.x,we=N.min.y,Te=N.isBox3?N.min.z:0;else{let pn=Math.pow(2,-R);ie=Math.floor(bt.width*pn),se=Math.floor(bt.height*pn),_.isDataArrayTexture?ce=bt.depth:_.isData3DTexture?ce=Math.floor(bt.depth*pn):ce=1,Me=0,we=0,Te=0}O!==null?(Ye=O.x,ct=O.y,Mt=O.z):(Ye=0,ct=0,Mt=0);let it=ke.convert(I.format),Le=ke.convert(I.type),Rt;I.isData3DTexture?(E.setTexture3D(I,0),Rt=P.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(E.setTexture2DArray(I,0),Rt=P.TEXTURE_2D_ARRAY):(E.setTexture2D(I,0),Rt=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,I.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,I.unpackAlignment);let ft=P.getParameter(P.UNPACK_ROW_LENGTH),wn=P.getParameter(P.UNPACK_IMAGE_HEIGHT),ts=P.getParameter(P.UNPACK_SKIP_PIXELS),sn=P.getParameter(P.UNPACK_SKIP_ROWS),Ws=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,bt.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,bt.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Me),P.pixelStorei(P.UNPACK_SKIP_ROWS,we),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Te);let xt=_.isDataArrayTexture||_.isData3DTexture,dn=I.isDataArrayTexture||I.isData3DTexture;if(_.isDepthTexture){let pn=Ee.get(_),Wt=Ee.get(I),Zt=Ee.get(pn.__renderTarget),Oo=Ee.get(Wt.__renderTarget);Ce.bindFramebuffer(P.READ_FRAMEBUFFER,Zt.__webglFramebuffer),Ce.bindFramebuffer(P.DRAW_FRAMEBUFFER,Oo.__webglFramebuffer);for(let Ci=0;Ci<ce;Ci++)xt&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ee.get(_).__webglTexture,R,Te+Ci),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ee.get(I).__webglTexture,k,Mt+Ci)),P.blitFramebuffer(Me,we,ie,se,Ye,ct,ie,se,P.DEPTH_BUFFER_BIT,P.NEAREST);Ce.bindFramebuffer(P.READ_FRAMEBUFFER,null),Ce.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(R!==0||_.isRenderTargetTexture||Ee.has(_)){let pn=Ee.get(_),Wt=Ee.get(I);Ce.bindFramebuffer(P.READ_FRAMEBUFFER,nt),Ce.bindFramebuffer(P.DRAW_FRAMEBUFFER,ut);for(let Zt=0;Zt<ce;Zt++)xt?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,pn.__webglTexture,R,Te+Zt):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,pn.__webglTexture,R),dn?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Wt.__webglTexture,k,Mt+Zt):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Wt.__webglTexture,k),R!==0?P.blitFramebuffer(Me,we,ie,se,Ye,ct,ie,se,P.COLOR_BUFFER_BIT,P.NEAREST):dn?P.copyTexSubImage3D(Rt,k,Ye,ct,Mt+Zt,Me,we,ie,se):P.copyTexSubImage2D(Rt,k,Ye,ct,Me,we,ie,se);Ce.bindFramebuffer(P.READ_FRAMEBUFFER,null),Ce.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else dn?_.isDataTexture||_.isData3DTexture?P.texSubImage3D(Rt,k,Ye,ct,Mt,ie,se,ce,it,Le,bt.data):I.isCompressedArrayTexture?P.compressedTexSubImage3D(Rt,k,Ye,ct,Mt,ie,se,ce,it,bt.data):P.texSubImage3D(Rt,k,Ye,ct,Mt,ie,se,ce,it,Le,bt):_.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,k,Ye,ct,ie,se,it,Le,bt.data):_.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,k,Ye,ct,bt.width,bt.height,it,bt.data):P.texSubImage2D(P.TEXTURE_2D,k,Ye,ct,ie,se,it,Le,bt);P.pixelStorei(P.UNPACK_ROW_LENGTH,ft),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,wn),P.pixelStorei(P.UNPACK_SKIP_PIXELS,ts),P.pixelStorei(P.UNPACK_SKIP_ROWS,sn),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Ws),k===0&&I.generateMipmaps&&P.generateMipmap(Rt),Ce.unbindTexture()},this.copyTextureToTexture3D=function(_,I,N=null,O=null,R=0){return Lr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(_,I,N,O,R)},this.initRenderTarget=function(_){Ee.get(_).__webglFramebuffer===void 0&&E.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?E.setTextureCube(_,0):_.isData3DTexture?E.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?E.setTexture2DArray(_,0):E.setTexture2D(_,0),Ce.unbindTexture()},this.resetState=function(){A=0,C=0,F=null,Ce.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Qe._getUnpackColorSpace()}};var ef={type:"change"},ll={type:"start"},nf={type:"end"},Po=new Hn,tf=new Ft,Yb=Math.cos(70*un.DEG2RAD),Pt=new U,tn=2*Math.PI,mt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},cl=1e-6,Lo=class extends wr{constructor(e,t=null){super(e,t),this.state=mt.NONE,this.target=new U,this.cursor=new U,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Dn.ROTATE,MIDDLE:Dn.DOLLY,RIGHT:Dn.PAN},this.touches={ONE:ln.ROTATE,TWO:ln.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new U,this._lastQuaternion=new Xt,this._lastTargetPosition=new U,this._quat=new Xt().setFromUnitVectors(e.up,new U(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Is,this._sphericalDelta=new Is,this._scale=1,this._panOffset=new U,this._rotateStart=new De,this._rotateEnd=new De,this._rotateDelta=new De,this._panStart=new De,this._panEnd=new De,this._panDelta=new De,this._dollyStart=new De,this._dollyEnd=new De,this._dollyDelta=new De,this._dollyDirection=new U,this._mouse=new De,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Jb.bind(this),this._onPointerDown=Zb.bind(this),this._onPointerUp=$b.bind(this),this._onContextMenu=r0.bind(this),this._onMouseWheel=t0.bind(this),this._onKeyDown=n0.bind(this),this._onTouchStart=i0.bind(this),this._onTouchMove=s0.bind(this),this._onMouseDown=Qb.bind(this),this._onMouseMove=e0.bind(this),this._interceptControlDown=a0.bind(this),this._interceptControlUp=o0.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(ef),this.update(),this.state=mt.NONE}update(e=null){let t=this.object.position;Pt.copy(t).sub(this.target),Pt.applyQuaternion(this._quat),this._spherical.setFromVector3(Pt),this.autoRotate&&this.state===mt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=tn:n>Math.PI&&(n-=tn),s<-Math.PI?s+=tn:s>Math.PI&&(s-=tn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Pt.setFromSpherical(this._spherical),Pt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Pt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=Pt.length();a=this._clampDistance(o*this._scale);let c=o-a;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let o=new U(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new U(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(o),this.object.updateMatrixWorld(),a=Pt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Po.origin.copy(this.object.position),Po.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Po.direction))<Yb?this.object.lookAt(this.target):(tf.setFromNormalAndCoplanarPoint(this.object.up,this.target),Po.intersectPlane(tf,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>cl||8*(1-this._lastQuaternion.dot(this.object.quaternion))>cl||this._lastTargetPosition.distanceToSquared(this.target)>cl?(this.dispatchEvent(ef),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?tn/60*this.autoRotateSpeed*e:tn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Pt.setFromMatrixColumn(t,0),Pt.multiplyScalar(-e),this._panOffset.add(Pt)}_panUp(e,t){this.screenSpacePanning===!0?Pt.setFromMatrixColumn(t,1):(Pt.setFromMatrixColumn(t,0),Pt.crossVectors(this.object.up,Pt)),Pt.multiplyScalar(e),this._panOffset.add(Pt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Pt.copy(s).sub(this.target);let r=Pt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(tn*this._rotateDelta.x/t.clientHeight),this._rotateUp(tn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(tn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-tn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(tn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-tn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(tn*this._rotateDelta.x/t.clientHeight),this._rotateUp(tn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new De,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Zb(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function Jb(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function $b(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(nf),this.state=mt.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Qb(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Dn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=mt.DOLLY;break;case Dn.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=mt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=mt.ROTATE}break;case Dn.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=mt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=mt.PAN}break;default:this.state=mt.NONE}this.state!==mt.NONE&&this.dispatchEvent(ll)}function e0(i){switch(this.state){case mt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case mt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case mt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function t0(i){this.enabled===!1||this.enableZoom===!1||this.state!==mt.NONE||(i.preventDefault(),this.dispatchEvent(ll),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(nf))}function n0(i){this.enabled!==!1&&this._handleKeyDown(i)}function i0(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case ln.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=mt.TOUCH_ROTATE;break;case ln.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=mt.TOUCH_PAN;break;default:this.state=mt.NONE}break;case 2:switch(this.touches.TWO){case ln.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=mt.TOUCH_DOLLY_PAN;break;case ln.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=mt.TOUCH_DOLLY_ROTATE;break;default:this.state=mt.NONE}break;default:this.state=mt.NONE}this.state!==mt.NONE&&this.dispatchEvent(ll)}function s0(i){switch(this._trackPointer(i),this.state){case mt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case mt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case mt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case mt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=mt.NONE}}function r0(i){this.enabled!==!1&&i.preventDefault()}function a0(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function o0(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function rf(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new Gt,l=0;for(let h=0;h<i.length;++h){let u=i[h],f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p])}if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,h),l+=p}}if(t){let h=0,u=[];for(let f=0;f<i.length;++f){let p=i[f].index;for(let g=0;g<p.count;++g)u.push(p.getX(g)+h);h+=i[f].attributes.position.count}c.setIndex(u)}for(let h in r){let u=sf(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){let p=[];for(let b=0;b<a[h].length;++b)p.push(a[h][b][f]);let g=sf(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function sf(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new wt(a,t,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let f=0,p=h.count;f<p;f++)for(let g=0;g<t;g++){let b=h.getComponent(f,g);o.setComponent(f+u,g,b)}}else a.set(h.array,c);c+=h.count*t}return s!==void 0&&(o.gpuType=s),o}function hl(i,e){if(e===Oc)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Ns||e===Pr){let t=i.getIndex();if(t===null){let a=[],o=i.getAttribute("position");if(o!==void 0){for(let c=0;c<o.count;c++)a.push(c);i.setIndex(a),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Ns)for(let a=1;a<=n;a++)s.push(t.getX(0)),s.push(t.getX(a)),s.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(s.push(t.getX(a)),s.push(t.getX(a+1)),s.push(t.getX(a+2))):(s.push(t.getX(a+2)),s.push(t.getX(a+1)),s.push(t.getX(a)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var Do=class extends Xn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new bl(t)}),this.register(function(t){return new _l(t)}),this.register(function(t){return new Tl(t)}),this.register(function(t){return new Rl(t)}),this.register(function(t){return new Cl(t)}),this.register(function(t){return new vl(t)}),this.register(function(t){return new yl(t)}),this.register(function(t){return new Ml(t)}),this.register(function(t){return new Sl(t)}),this.register(function(t){return new gl(t)}),this.register(function(t){return new wl(t)}),this.register(function(t){return new xl(t)}),this.register(function(t){return new Al(t)}),this.register(function(t){return new El(t)}),this.register(function(t){return new pl(t)}),this.register(function(t){return new Il(t)}),this.register(function(t){return new Pl(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=fi.extractUrlBase(e);a=fi.resolveURL(l,this.path)}else a=fi.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Rs(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===hf){try{a[Je.KHR_BINARY_GLTF]=new Ll(e)}catch(u){s&&s(u);return}r=JSON.parse(a[Je.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Bl(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case Je.KHR_MATERIALS_UNLIT:a[u]=new ml;break;case Je.KHR_DRACO_MESH_COMPRESSION:a[u]=new Dl(r,this.dracoLoader);break;case Je.KHR_TEXTURE_TRANSFORM:a[u]=new Ul;break;case Je.KHR_MESH_QUANTIZATION:a[u]=new Fl;break;default:f.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function c0(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var Je={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},pl=class{constructor(e){this.parser=e,this.name=Je.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new Ne(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],kt);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Vi(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Mr(h),l.distance=u;break;case"spot":l=new yr(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),gi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},ml=class{constructor(){this.name=Je.KHR_MATERIALS_UNLIT}getMaterialType(){return Ln}extendParams(e,t,n){let s=[];e.color=new Ne(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],kt),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,St))}return Promise.all(s)}},gl=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},bl=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Qt}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new De(o,o)}return Promise.all(r)}},_l=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Qt}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},xl=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Qt}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}},vl=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Qt}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Ne(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=s.extensions[this.name];if(a.sheenColorFactor!==void 0){let o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],kt)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,St)),a.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}},yl=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Qt}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}},Ml=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Qt}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new Ne().setRGB(o[0],o[1],o[2],kt),Promise.all(r)}},Sl=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Qt}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},wl=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Qt}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new Ne().setRGB(o[0],o[1],o[2],kt),a.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,St)),Promise.all(r)}},El=class{constructor(e){this.parser=e,this.name=Je.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Qt}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}},Al=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Qt}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}},Tl=class{constructor(e){this.parser=e,this.name=Je.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},Rl=class{constructor(e){this.parser=e,this.name=Je.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,a.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Cl=class{constructor(e){this.parser=e,this.name=Je.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,a.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Il=class{constructor(e){this.name=Je.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=s.byteOffset||0,l=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(p){return p.buffer}):a.ready.then(function(){let p=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(p),h,u,f,s.mode,s.filter),p})})}else return null}},Pl=class{constructor(e){this.name=Je.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==_n.TRIANGLES&&l.mode!==_n.TRIANGLE_STRIP&&l.mode!==_n.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(h=>(c[l]=h,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],f=l[0].count,p=[];for(let g of u){let b=new Ge,m=new U,d=new Xt,S=new U(1,1,1),M=new fr(g.geometry,g.material,f);for(let x=0;x<f;x++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,x),c.ROTATION&&d.fromBufferAttribute(c.ROTATION,x),c.SCALE&&S.fromBufferAttribute(c.SCALE,x),M.setMatrixAt(x,b.compose(m,d,S));for(let x in c)if(x==="_COLOR_0"){let T=c[x];M.instanceColor=new Ai(T.array,T.itemSize,T.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&g.geometry.setAttribute(x,c[x]);vt.prototype.copy.call(M,g),this.parser.assignFinalMaterial(M),p.push(M)}return h.isGroup?(h.clear(),h.add(...p),h):p[0]}))}},hf="glTF",Ur=12,af={JSON:1313821514,BIN:5130562},Ll=class{constructor(e){this.name=Je.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ur),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==hf)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Ur,r=new DataView(e,Ur),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let c=r.getUint32(a,!0);if(a+=4,c===af.JSON){let l=new Uint8Array(e,Ur+a,o);this.content=n.decode(l)}else if(c===af.BIN){let l=Ur+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Dl=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Je.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let h in a){let u=Ol[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=Ol[h]||h.toLowerCase();if(a[h]!==void 0){let f=n.accessors[e.attributes[h]],p=Hs[f.componentType];l[u]=p.name,c[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(p){for(let g in p.attributes){let b=p.attributes[g],m=c[g];m!==void 0&&(b.normalized=m)}u(p)},o,l,kt,f)})})}},Ul=class{constructor(){this.name=Je.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Fl=class{constructor(){this.name=Je.KHR_MESH_QUANTIZATION}},Uo=class extends ci{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,h=s-t,u=(n-t)/h,f=u*u,p=f*u,g=e*l,b=g-l,m=-2*p+3*f,d=p-f,S=1-m,M=d-f+u;for(let x=0;x!==o;x++){let T=a[b+x+o],A=a[b+x+c]*h,C=a[g+x+o],F=a[g+x]*h;r[x]=S*T+M*A+m*C+d*F}return r}},l0=new Xt,Nl=class extends Uo{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return l0.fromArray(r).normalize().toArray(r),r}},_n={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Hs={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},of={9728:Nt,9729:Ot,9984:Wa,9985:Ps,9986:Xi,9987:Un},cf={33071:On,33648:gs,10497:gn},ul={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Ol={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ri={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},h0={CUBICSPLINE:void 0,LINEAR:ki,STEP:Oi},fl={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function u0(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Gn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:cn})),i.DefaultMaterial}function $i(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function gi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function f0(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;a.push(f)}if(s){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;o.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;c.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],f=l[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function d0(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function p0(i){let e,t=i.extensions&&i.extensions[Je.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+dl(t.attributes):e=i.indices+":"+dl(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+dl(i.targets[n]);return e}function dl(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function kl(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function m0(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var g0=new Ge,Bl=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new c0,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?this.textureLoader=new Hi(this.options.manager):this.textureLoader=new Sr(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Rs(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return $i(r,o,s),gi(o,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,h]of a.children.entries())r(h,o.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Je.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(fi.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=ul[s.type],o=Hs[s.componentType],c=s.normalized===!0,l=new o(s.count*a);return Promise.resolve(new wt(l,a,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],c=ul[s.type],l=Hs[s.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,f=s.byteOffset||0,p=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,b,m;if(p&&p!==u){let d=Math.floor(f/p),S="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+d+":"+s.count,M=t.cache.get(S);M||(b=new l(o,d*p,s.count*p/h),M=new Ms(b,p/h),t.cache.add(S,M)),m=new Ss(M,c,f%p/h,g)}else o===null?b=new l(s.count*c):b=new l(o,f,s.count*c),m=new wt(b,c,g);if(s.sparse!==void 0){let d=ul.SCALAR,S=Hs[s.sparse.indices.componentType],M=s.sparse.indices.byteOffset||0,x=s.sparse.values.byteOffset||0,T=new S(a[1],M,s.sparse.count*d),A=new l(a[2],x,s.sparse.count*c);o!==null&&(m=new wt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let C=0,F=T.length;C<F;C++){let w=T[C];if(m.setX(w,A[C*c]),c>=2&&m.setY(w,A[C*c+1]),c>=3&&m.setZ(w,A[C*c+2]),c>=4&&m.setW(w,A[C*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let f=(r.samplers||{})[a.sampler]||{};return h.magFilter=of[f.magFilter]||Ot,h.minFilter=of[f.minFilter]||Un,h.wrapS=cf[f.wrapS]||gn,h.wrapT=cf[f.wrapT]||gn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Nt&&h.minFilter!==Ot,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let a=s.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1;if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(u){l=!0;let f=new Blob([u],{type:a.mimeType});return c=o.createObjectURL(f),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(f,p){let g=f;t.isImageBitmapLoader===!0&&(g=function(b){let m=new Ut(b);m.needsUpdate=!0,f(m)}),t.load(fi.resolveURL(u,r.path),g,void 0,p)})}).then(function(u){return l===!0&&o.revokeObjectURL(c),gi(u,a),u.userData.mimeType=a.mimeType||m0(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[Je.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[Je.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(a);a=r.extensions[Je.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Ts,$t.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new As,$t.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Gn}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},c=r.extensions||{},l=[];if(c[Je.KHR_MATERIALS_UNLIT]){let u=s[Je.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),l.push(u.extendParams(o,r,t))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new Ne(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],kt),o.opacity=f[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",u.baseColorTexture,St)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Bt);let h=r.alphaMode||fl.OPAQUE;if(h===fl.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===fl.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Ln&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new De(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==Ln&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Ln){let u=r.emissiveFactor;o.emissive=new Ne().setRGB(u[0],u[1],u[2],kt)}return r.emissiveTexture!==void 0&&a!==Ln&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,St)),Promise.all(l).then(function(){let u=new a(o);return r.name&&(u.name=r.name),gi(u,r),t.associations.set(u,{materials:e}),r.extensions&&$i(s,u,r),u})}createUniqueName(e){let t=gt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[Je.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return lf(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],h=p0(l),u=s[h];if(u)a.push(u.promise);else{let f;l.extensions&&l.extensions[Je.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=lf(new Gt,l,t),s[h]={primitive:l,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let h=a[c].material===void 0?u0(this.cache):this.getDependency("material",a[c].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let p=0,g=h.length;p<g;p++){let b=h[p],m=a[p],d,S=l[p];if(m.mode===_n.TRIANGLES||m.mode===_n.TRIANGLE_STRIP||m.mode===_n.TRIANGLE_FAN||m.mode===void 0)d=r.isSkinnedMesh===!0?new lr(b,S):new yt(b,S),d.isSkinnedMesh===!0&&d.normalizeSkinWeights(),m.mode===_n.TRIANGLE_STRIP?d.geometry=hl(d.geometry,Pr):m.mode===_n.TRIANGLE_FAN&&(d.geometry=hl(d.geometry,Ns));else if(m.mode===_n.LINES)d=new dr(b,S);else if(m.mode===_n.LINE_STRIP)d=new zi(b,S);else if(m.mode===_n.LINE_LOOP)d=new pr(b,S);else if(m.mode===_n.POINTS)d=new mr(b,S);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(d.geometry.morphAttributes).length>0&&d0(d,r),d.name=t.createUniqueName(r.name||"mesh_"+e),gi(d,r),m.extensions&&$i(s,d,m),t.assignFinalMaterial(d),u.push(d)}for(let p=0,g=u.length;p<g;p++)t.associations.set(u[p],{meshes:e,primitives:p});if(u.length===1)return r.extensions&&$i(s,u[0],r),u[0];let f=new Cn;r.extensions&&$i(s,f,r),t.associations.set(f,{meshes:e});for(let p=0,g=u.length;p<g;p++)f.add(u[p]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Dt(un.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new ui(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),gi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],c=[];for(let l=0,h=a.length;l<h;l++){let u=a[l];if(u){o.push(u);let f=new Ge;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new ur(o,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],c=[],l=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){let p=s.channels[u],g=s.samplers[p.sampler],b=p.target,m=b.node,d=s.parameters!==void 0?s.parameters[g.input]:g.input,S=s.parameters!==void 0?s.parameters[g.output]:g.output;b.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",d)),c.push(this.getDependency("accessor",S)),l.push(g),h.push(b))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let f=u[0],p=u[1],g=u[2],b=u[3],m=u[4],d=[];for(let S=0,M=f.length;S<M;S++){let x=f[S],T=p[S],A=g[S],C=b[S],F=m[S];if(x===void 0)continue;x.updateMatrix&&x.updateMatrix();let w=n._createAnimationTracks(x,T,A,C,F);if(w)for(let y=0;y<w.length;y++)d.push(w[y])}return new _r(r,void 0,d)})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=s.weights.length;c<l;c++)o.morphTargetInfluences[c]=s.weights[c]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let l=0,h=o.length;l<h;l++)a.push(n.getDependency("node",o[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){let h=l[0],u=l[1],f=l[2];f!==null&&h.traverse(function(p){p.isSkinnedMesh&&p.bind(f,g0)});for(let p=0,g=u.length;p<g;p++)h.add(u[p]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let h;if(r.isBone===!0?h=new ws:l.length>1?h=new Cn:l.length===1?h=l[0]:h=new vt,h!==l[0])for(let u=0,f=l.length;u<f;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=a),gi(h,r),r.extensions&&$i(n,h,r),r.matrix!==void 0){let u=new Ge;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return s.associations.has(h)||s.associations.set(h,{}),s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Cn;n.name&&(r.name=s.createUniqueName(n.name)),gi(r,n),n.extensions&&$i(t,r,n);let a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(s.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);let l=h=>{let u=new Map;for(let[f,p]of s.associations)(f instanceof $t||f instanceof Ut)&&u.set(f,p);return h.traverse(f=>{let p=s.associations.get(f);p!=null&&u.set(f,p)}),u};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,c=[];Ri[r.path]===Ri.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(o);let l;switch(Ri[r.path]){case Ri.weights:l=Vn;break;case Ri.rotation:l=Wn;break;case Ri.translation:case Ri.scale:l=qn;break;default:switch(n.itemSize){case 1:l=Vn;break;case 2:case 3:default:l=qn;break}break}let h=s.interpolation!==void 0?h0[s.interpolation]:ki,u=this._getArrayFromAccessor(n);for(let f=0,p=c.length;f<p;f++){let g=new l(c[f]+"."+Ri[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),a.push(g)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=kl(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Wn?Nl:Uo;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function b0(i,e,t){let n=e.attributes,s=new jt;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(s.set(new U(c[0],c[1],c[2]),new U(l[0],l[1],l[2])),o.normalized){let h=kl(Hs[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new U,c=new U;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],p=f.min,g=f.max;if(p!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(p[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(p[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(p[2]),Math.abs(g[2]))),f.normalized){let b=kl(Hs[f.componentType]);c.multiplyScalar(b)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new Jt;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function lf(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){i.setAttribute(o,c)})}for(let a in n){let o=Ol[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return Qe.workingColorSpace!==kt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Qe.workingColorSpace}" not supported.`),gi(i,e),b0(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?f0(i,e.targets,t):i})}var Fo=function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:W:Odkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq:986qdbk;jYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz1jjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbhodnawTmbaxa8Acd4fRbbhokaocFeGh5cbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz1jjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:jjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q1jjbfcj1jjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bbarcwf9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfag9c8F1:NghcKtc8F91aicdfa8J9c8N1:Nfg8KRbbG86bbarcVfcba8KahcjeGcr4fghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fag9c8F1:NgicKtc8F91aha8J9c8N1:NfghRbbG86bbarc96fcbahaicjeGcr4fgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbb83bbarcwfaicwf8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbcbaocl49Rh8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E93aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z1jjjb8AazazcjdfaAcufad2fadz1jjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok;cseHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnaecvfal9nmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;oiliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabaiavcefciGfcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavciGfgkcd7cetfaD87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavcufciGfcetfaD87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohvxekcjjjj94hvkabakcetfav87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk9teiucbcbyd:K1jjbgeabcifc98GfgbBd:K1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;teeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiaeydlBdlaiaeydwBdwaiaeydxBdxaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk:3eedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdxaialBdwaialBdlaialBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk81dbcjwk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:Kwkl8WNbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q:6dkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq;X9Mqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk:183lYud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxavaialfgmar9Rgoad;8qbbcj;abad9Uc;WFbGcjdadca0EhPdndndnadTmbaoadfhscbhzinaeaz9nmdamax9RaD6miabazad2fhHaxaDfhOaPaeaz9RazaPfae6EgAcsfgocl4cifcd4hCavcj;cbfaoc9WGgXcetfhQavcj;cbfaXci2fhLavcj;cbfaXfhKcbhYaoc;ab6h8AincbhodnawTmbaxaYcd4fRbbhokaocFeGhEcbh3avcj;cbfh5indndndndnaEa3cet4ciGgoc9:fPdebdkamaO9RaX6mwavcj;cbfa3aX2faOaX;8qbbaOaAfhOxdkavcj;cbfa3aX2fcbaX;8kbxekamaO9RaC6moaoclVcbawEhraOaCfhocbhidna8Ambamao9Rc;Gb6mbcbhlina5alfhidndndndndndnaOalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLg8Ecdp:mea8EpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9og8Fpxiiiiiiiiiiiiiiiip8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaaaoclffahc:q:yjjbfRbbfhoxikaiaopbbwaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9og8Fpxssssssssssssssssp8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaaaocwffahc:q:yjjbfRbbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbgacitc:q1jjbfpbibaac:q:yjjbfRbbgapsaoRbeghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPpklbaaaocdffahc:q:yjjbfRbbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLg8Ecdp:mea8EpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9og8Fpxiiiiiiiiiiiiiiiip8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaaaoclffahc:q:yjjbfRbbfhoxikaiczfaopbbwaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9og8Fpxssssssssssssssssp8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaaaocwffahc:q:yjjbfRbbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbgacitc:q1jjbfpbibaac:q:yjjbfRbbgapsaoRbeghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPpklbaaaocdffahc:q:yjjbfRbbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLg8Ecdp:mea8EpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9og8Fpxiiiiiiiiiiiiiiiip8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaaaoclffahc:q:yjjbfRbbfhoxikaicafaopbbwaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9og8Fpxssssssssssssssssp8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaaaocwffahc:q:yjjbfRbbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbgacitc:q1jjbfpbibaac:q:yjjbfRbbgapsaoRbeghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPpklbaaaocdffahc:q:yjjbfRbbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLg8Ecdp:mea8EpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9og8Fpxiiiiiiiiiiiiiiiip8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngicitc:q1jjbfpbibaic:q:yjjbfRbbgipsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaiaoclffaqc:q:yjjbfRbbfhoxikaic8Wfaopbbwaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9og8Fpxssssssssssssssssp8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngicitc:q1jjbfpbibaic:q:yjjbfRbbgipsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaiaocwffaqc:q:yjjbfRbbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitc:q1jjbfpbibaic:q:yjjbfRbbgipsaoRbegqcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqc:q:yjjbfRbbfhokalc;abfhialcjefaX0meaihlamao9Rc;Fb0mbkkdnaiaX9pmbaici4hlinamao9RcK6mwa5aifhqdndndndndndnaOaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLg8Ecdp:mea8EpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9og8Fpxiiiiiiiiiiiiiiiip8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spkbbaaaoclffahc:q:yjjbfRbbfhoxikaqaopbbwaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9og8Fpxssssssssssssssssp8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spkbbaaaocwffahc:q:yjjbfRbbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbgacitc:q1jjbfpbibaac:q:yjjbfRbbgapsaoRbeghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPpkbbaaaocdffahc:q:yjjbfRbbfhokalcdfhlaiczfgiaX6mbkkaohOaoTmoka5aXfh5a3cefg3cl9hmbkdndndndnawTmbasaYcd4fRbbglciGPlbedwbkaXTmdavcjdfaYfhlavaYfpbdbhgcbhoinalavcj;cbfaofpblbg8JaKaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaQaofpblbg8MaLaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Ecep9Ta8Epxeeeeeeeeeeeeeeeeg8Fp9op9Hp9rg8Eagp9Uggp9Abbbaladfglaga8Ea8Epmlvorlvorlvorlvorp9Uggp9Abbbaladfglaga8Ea8EpmwDqkwDqkwDqkwDqkp9Uggp9Abbbaladfglaga8Ea8EpmxmPsxmPsxmPsxmPsp9Uggp9Abbbaladfglaga8LaypmwDKYqk8AExm35Ps8E8Fg8Ecep9Ta8Ea8Fp9op9Hp9rg8Ep9Uggp9Abbbaladfglaga8Ea8Epmlvorlvorlvorlvorp9Uggp9Abbbaladfglaga8Ea8EpmwDqkwDqkwDqkwDqkp9Uggp9Abbbaladfglaga8Ea8EpmxmPsxmPsxmPsxmPsp9Uggp9Abbbaladfglaga8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Ecep9Ta8Ea8Fp9op9Hp9rg8Ep9Uggp9Abbbaladfglaga8Ea8Epmlvorlvorlvorlvorp9Uggp9Abbbaladfglaga8Ea8EpmwDqkwDqkwDqkwDqkp9Uggp9Abbbaladfglaga8Ea8EpmxmPsxmPsxmPsxmPsp9Uggp9Abbbaladfglaga8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Ecep9Ta8Ea8Fp9op9Hp9rg8Ep9Ug8Fp9Abbbaladfgla8Fa8Ea8Epmlvorlvorlvorlvorp9Ug8Fp9Abbbaladfgla8Fa8Ea8EpmwDqkwDqkwDqkwDqkp9Ug8Fp9Abbbaladfgla8Fa8Ea8EpmxmPsxmPsxmPsxmPsp9Uggp9AbbbaladfhlaoczfgoaX6mbxikkaXTmeavcjdfaYfhlavaYfpbdbhgcbhoinalavcj;cbfaofpblbg8JaKaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaQaofpblbg8MaLaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Ecep:nea8Epxebebebebebebebebg8Fp9op:bep9rg8Eagp:oeggp9Abbbaladfglaga8Ea8Epmlvorlvorlvorlvorp:oeggp9Abbbaladfglaga8Ea8EpmwDqkwDqkwDqkwDqkp:oeggp9Abbbaladfglaga8Ea8EpmxmPsxmPsxmPsxmPsp:oeggp9Abbbaladfglaga8LaypmwDKYqk8AExm35Ps8E8Fg8Ecep:nea8Ea8Fp9op:bep9rg8Ep:oeggp9Abbbaladfglaga8Ea8Epmlvorlvorlvorlvorp:oeggp9Abbbaladfglaga8Ea8EpmwDqkwDqkwDqkwDqkp:oeggp9Abbbaladfglaga8Ea8EpmxmPsxmPsxmPsxmPsp:oeggp9Abbbaladfglaga8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Ecep:nea8Ea8Fp9op:bep9rg8Ep:oeggp9Abbbaladfglaga8Ea8Epmlvorlvorlvorlvorp:oeggp9Abbbaladfglaga8Ea8EpmwDqkwDqkwDqkwDqkp:oeggp9Abbbaladfglaga8Ea8EpmxmPsxmPsxmPsxmPsp:oeggp9Abbbaladfglaga8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Ecep:nea8Ea8Fp9op:bep9rg8Ep:oeg8Fp9Abbbaladfgla8Fa8Ea8Epmlvorlvorlvorlvorp:oeg8Fp9Abbbaladfgla8Fa8Ea8EpmwDqkwDqkwDqkwDqkp:oeg8Fp9Abbbaladfgla8Fa8Ea8EpmxmPsxmPsxmPsxmPsp:oeggp9AbbbaladfhlaoczfgoaX6mbxdkkaXTmbcbhocbalcl4gl9Rc8FGhiavcjdfaYfhravaYfpbdbh8Finaravcj;cbfaofpblbggaKaofpblbg8JpmbzeHdOiAlCvXoQrLg8KaQaofpblbg8LaLaofpblbg8MpmbzeHdOiAlCvXoQrLg8NpmbezHdiOAlvCXorQLg8Eaip:Rea8Ealp:Sep9qg8Ea8Fp9rg8Fp9Abbbaradfgra8Fa8Ea8Epmlvorlvorlvorlvorp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmwDqkwDqkwDqkwDqkp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmxmPsxmPsxmPsxmPsp9rg8Fp9Abbbaradfgra8Fa8Ka8NpmwDKYqk8AExm35Ps8E8Fg8Eaip:Rea8Ealp:Sep9qg8Ep9rg8Fp9Abbbaradfgra8Fa8Ea8Epmlvorlvorlvorlvorp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmwDqkwDqkwDqkwDqkp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmxmPsxmPsxmPsxmPsp9rg8Fp9Abbbaradfgra8Faga8JpmwKDYq8AkEx3m5P8Es8Fgga8La8MpmwKDYq8AkEx3m5P8Es8Fg8JpmbezHdiOAlvCXorQLg8Eaip:Rea8Ealp:Sep9qg8Ep9rg8Fp9Abbbaradfgra8Fa8Ea8Epmlvorlvorlvorlvorp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmwDqkwDqkwDqkwDqkp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmxmPsxmPsxmPsxmPsp9rg8Fp9Abbbaradfgra8Faga8JpmwDKYqk8AExm35Ps8E8Fg8Eaip:Rea8Ealp:Sep9qg8Ep9rg8Fp9Abbbaradfgra8Fa8Ea8Epmlvorlvorlvorlvorp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmwDqkwDqkwDqkwDqkp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmxmPsxmPsxmPsxmPsp9rg8Fp9AbbbaradfhraoczfgoaX6mbkkaYclfgYad6mbkaHavcjdfaAad2;8qbbavavcjdfaAcufad2fad;8qbbaAazfhzc9:hoaOhxaOmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdaPaeao9RaoaPfae6Eaofgoae6mbkaial9Rhxkcbc99amax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbk::seHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnaecvfal9nmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:SPliuo97eue978Jjjjjbca9Rhiaec98Ghldndnadcl9hmbdnalTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalaeSmeaipxbbbbbbbbbbbbbbbbgqpklbaiabalcdtfgdaeciGglcdtgv;8qbbdnalTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDaqp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkadaiav;8qbbskdnalTmbcbhvabhdinadczfgxaxpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;7eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oaoarpmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgval6mbkkalaeSmbaiczfpxbbbbbbbbbbbbbbbbgopklbaiaopklbaiabalcitfgdaeciGglcitgv;8qbbdnalTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;7eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oaoarpmbezHdiOAlvCXorQLp9qpklbkadaiav;8qbbkk:oDllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalaeSmbaiczfpxbbbbbbbbbbbbbbbbgkpklbaiakpklbaiabalcitfgoaeciGgvcitgw;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkaoaiaw;8qbbkk;uddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbheabhdinadadpbbbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbadczfhdaeclfgeav6mbkkdnavalSmbaic8WfpxbbbbbbbbbbbbbbbbgopklbaicafaopklbaiczfaopklbaiaopklbaiabavcdtfgdalciGgecdtgv;8qbbdnaeTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepklbkadaiav;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz:Dbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(i),r,a=WebAssembly.instantiate(s,{}).then(function(d){r=d.instance,r.exports.__wasm_call_ctors()});function o(d){for(var S=new Uint8Array(d.length),M=0;M<d.length;++M){var x=d.charCodeAt(M);S[M]=x>96?x-97:x>64?x-39:x+4}for(var T=0,M=0;M<d.length;++M)S[T++]=S[M]<60?n[S[M]]:(S[M]-60)*64+S[++M];return S.buffer.slice(0,T)}function c(d,S,M,x,T,A,C){var F=d.exports.sbrk,w=x+3&-4,y=F(w*T),L=F(A.length),K=new Uint8Array(d.exports.memory.buffer);K.set(A,L);var H=S(y,x,T,L,A.length);if(H==0&&C&&C(y,w,T),M.set(K.subarray(y,y+x*T)),F(y-F(0)),H!=0)throw new Error("Malformed buffer data: "+H)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],f=0;function p(d){var S={object:new Worker(d),pending:0,requests:{}};return S.object.onmessage=function(M){var x=M.data;S.pending-=x.count,S.requests[x.id][x.action](x.value),delete S.requests[x.id]},S}function g(d){for(var S="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+c.toString()+m.toString(),M=new Blob([S],{type:"text/javascript"}),x=URL.createObjectURL(M),T=u.length;T<d;++T)u[T]=p(x);for(var T=d;T<u.length;++T)u[T].object.postMessage({});u.length=d,URL.revokeObjectURL(x)}function b(d,S,M,x,T){for(var A=u[0],C=1;C<u.length;++C)u[C].pending<A.pending&&(A=u[C]);return new Promise(function(F,w){var y=new Uint8Array(M),L=++f;A.pending+=d,A.requests[L]={resolve:F,reject:w},A.object.postMessage({id:L,count:d,size:S,source:y,mode:x,filter:T},[y.buffer])})}function m(d){var S=d.data;if(!S.id)return self.close();self.ready.then(function(M){try{var x=new Uint8Array(S.count*S.size);c(M,M.exports[S.mode],x,S.count,S.size,S.source,M.exports[S.filter]),self.postMessage({id:S.id,count:S.count,action:"resolve",value:x},[x.buffer])}catch(T){self.postMessage({id:S.id,count:S.count,action:"reject",value:T})}})}return{ready:a,supported:!0,useWorkers:function(d){g(d)},decodeVertexBuffer:function(d,S,M,x,T){c(r,r.exports.meshopt_decodeVertexBuffer,d,S,M,x,r.exports[l[T]])},decodeIndexBuffer:function(d,S,M,x){c(r,r.exports.meshopt_decodeIndexBuffer,d,S,M,x)},decodeIndexSequence:function(d,S,M,x){c(r,r.exports.meshopt_decodeIndexSequence,d,S,M,x)},decodeGltfBuffer:function(d,S,M,x,T,A){c(r,r.exports[h[T]],d,S,M,x,r.exports[l[A]])},decodeGltfBufferAsync:function(d,S,M,x,T){return u.length>0?b(d,S,M,h[x],l[T]):a.then(function(){var A=new Uint8Array(d*S);return c(r,r.exports[h[x]],A,d,S,M,r.exports[l[T]]),A})}}}();var fn=Uint8Array,Gs=Uint16Array,_0=Int32Array,uf=new fn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),ff=new fn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),x0=new fn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),df=function(i,e){for(var t=new Gs(31),n=0;n<31;++n)t[n]=e+=1<<i[n-1];for(var s=new _0(t[30]),n=1;n<30;++n)for(var r=t[n];r<t[n+1];++r)s[r]=r-t[n]<<5|n;return{b:t,r:s}},pf=df(uf,2),mf=pf.b,v0=pf.r;mf[28]=258,v0[258]=28;var gf=df(ff,0),y0=gf.b,Jv=gf.r,Gl=new Gs(32768);for(lt=0;lt<32768;++lt)bi=(lt&43690)>>1|(lt&21845)<<1,bi=(bi&52428)>>2|(bi&13107)<<2,bi=(bi&61680)>>4|(bi&3855)<<4,Gl[lt]=((bi&65280)>>8|(bi&255)<<8)>>1;var bi,lt,Fr=function(i,e,t){for(var n=i.length,s=0,r=new Gs(e);s<n;++s)i[s]&&++r[i[s]-1];var a=new Gs(e);for(s=1;s<e;++s)a[s]=a[s-1]+r[s-1]<<1;var o;if(t){o=new Gs(1<<e);var c=15-e;for(s=0;s<n;++s)if(i[s])for(var l=s<<4|i[s],h=e-i[s],u=a[i[s]-1]++<<h,f=u|(1<<h)-1;u<=f;++u)o[Gl[u]>>c]=l}else for(o=new Gs(n),s=0;s<n;++s)i[s]&&(o[s]=Gl[a[i[s]-1]++]>>15-i[s]);return o},Nr=new fn(288);for(lt=0;lt<144;++lt)Nr[lt]=8;var lt;for(lt=144;lt<256;++lt)Nr[lt]=9;var lt;for(lt=256;lt<280;++lt)Nr[lt]=7;var lt;for(lt=280;lt<288;++lt)Nr[lt]=8;var lt,bf=new fn(32);for(lt=0;lt<32;++lt)bf[lt]=5;var lt;var M0=Fr(Nr,9,1);var S0=Fr(bf,5,1),zl=function(i){for(var e=i[0],t=1;t<i.length;++t)i[t]>e&&(e=i[t]);return e},Fn=function(i,e,t){var n=e/8|0;return(i[n]|i[n+1]<<8)>>(e&7)&t},Hl=function(i,e){var t=e/8|0;return(i[t]|i[t+1]<<8|i[t+2]<<16)>>(e&7)},w0=function(i){return(i+7)/8|0},E0=function(i,e,t){return(e==null||e<0)&&(e=0),(t==null||t>i.length)&&(t=i.length),new fn(i.subarray(e,t))};var A0=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],Nn=function(i,e,t){var n=new Error(e||A0[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,Nn),!t)throw n;return n},T0=function(i,e,t,n){var s=i.length,r=n?n.length:0;if(!s||e.f&&!e.l)return t||new fn(0);var a=!t,o=a||e.i!=2,c=e.i;a&&(t=new fn(s*3));var l=function(et){var tt=t.length;if(et>tt){var qe=new fn(Math.max(tt*2,et));qe.set(t),t=qe}},h=e.f||0,u=e.p||0,f=e.b||0,p=e.l,g=e.d,b=e.m,m=e.n,d=s*8;do{if(!p){h=Fn(i,u,1);var S=Fn(i,u+1,3);if(u+=3,S)if(S==1)p=M0,g=S0,b=9,m=5;else if(S==2){var A=Fn(i,u,31)+257,C=Fn(i,u+10,15)+4,F=A+Fn(i,u+5,31)+1;u+=14;for(var w=new fn(F),y=new fn(19),L=0;L<C;++L)y[x0[L]]=Fn(i,u+L*3,7);u+=C*3;for(var K=zl(y),H=(1<<K)-1,W=Fr(y,K,1),L=0;L<F;){var te=W[Fn(i,u,H)];u+=te&15;var M=te>>4;if(M<16)w[L++]=M;else{var G=0,re=0;for(M==16?(re=3+Fn(i,u,3),u+=2,G=w[L-1]):M==17?(re=3+Fn(i,u,7),u+=3):M==18&&(re=11+Fn(i,u,127),u+=7);re--;)w[L++]=G}}var q=w.subarray(0,A),le=w.subarray(A);b=zl(q),m=zl(le),p=Fr(q,b,1),g=Fr(le,m,1)}else Nn(1);else{var M=w0(u)+4,x=i[M-4]|i[M-3]<<8,T=M+x;if(T>s){c&&Nn(0);break}o&&l(f+x),t.set(i.subarray(M,T),f),e.b=f+=x,e.p=u=T*8,e.f=h;continue}if(u>d){c&&Nn(0);break}}o&&l(f+131072);for(var _e=(1<<b)-1,Re=(1<<m)-1,Oe=u;;Oe=u){var G=p[Hl(i,u)&_e],Ve=G>>4;if(u+=G&15,u>d){c&&Nn(0);break}if(G||Nn(2),Ve<256)t[f++]=Ve;else if(Ve==256){Oe=u,p=null;break}else{var Z=Ve-254;if(Ve>264){var L=Ve-257,oe=uf[L];Z=Fn(i,u,(1<<oe)-1)+mf[L],u+=oe}var xe=g[Hl(i,u)&Re],he=xe>>4;xe||Nn(3),u+=xe&15;var le=y0[he];if(he>3){var oe=ff[he];le+=Hl(i,u)&(1<<oe)-1,u+=oe}if(u>d){c&&Nn(0);break}o&&l(f+131072);var Q=f+Z;if(f<le){var Fe=r-le,ye=Math.min(le,Q);for(Fe+f<0&&Nn(3);f<ye;++f)t[f]=n[Fe+f]}for(;f<Q;++f)t[f]=t[f-le]}}e.l=p,e.p=Oe,e.b=f,e.f=h,p&&(h=1,e.m=b,e.d=g,e.n=m)}while(!h);return f!=t.length&&a?E0(t,0,f):t.subarray(0,f)};var R0=new fn(0);var C0=function(i){(i[0]!=31||i[1]!=139||i[2]!=8)&&Nn(6,"invalid gzip data");var e=i[3],t=10;e&4&&(t+=(i[10]|i[11]<<8)+2);for(var n=(e>>3&1)+(e>>4&1);n>0;n-=!i[t++]);return t+(e&2)},I0=function(i){var e=i.length;return(i[e-4]|i[e-3]<<8|i[e-2]<<16|i[e-1]<<24)>>>0};function _f(i,e){var t=C0(i);return t+8>i.length&&Nn(6,"invalid gzip data"),T0(i.subarray(t,-8),{i:2},e&&e.out||new fn(I0(i)),e&&e.dictionary)}var P0=typeof TextDecoder<"u"&&new TextDecoder,L0=0;try{P0.decode(R0,{stream:!0}),L0=1}catch{}var xn={};xn.supported=!0;xn.ready=Promise.resolve();function Zn(i){if(!i)throw new Error("Assertion failed")}function Vl(i){return(i&1)!==0?~(i>>>1):i>>>1}xn.decodeVertexBuffer=(i,e,t,n,s)=>{Zn(n[0]===160);let r=Math.min(8192/t&-16,256),a=new Uint8Array(16),o=n.length-t,c=n.slice(o,o+t),l=1;for(let h=0;h<e;h+=r){let f=(Math.min(e-h,r)+15&-16)>>>4,p=(f+3&-4)>>>2;for(let g=0;g<t;g++){let b=l;l+=p;for(let m=0;m<f;m++){let d=n[b]>>>((m&3)<<1)&3;(m&3)===3&&b++;let S=h+(m<<4);if(d===0)a.fill(0);else if(d===1){let M=l;l+=4;for(let x=0;x<16;x++){let T=6-((x&3)<<1),A=n[M+(x>>>2)]>>>T&3;A===3&&(A=n[l++]),a[x]=A}}else if(d===2){let M=l;l+=8;for(let x=0;x<16;x++){let T=x&1?0:4,A=n[M+(x>>>1)]>>>T&15;A===15&&(A=n[l++]),a[x]=A}}else a.set(n.subarray(l,l+16)),l+=16;for(let M=0;M<16;M++){let x=S+M;if(x>=e)break;let T=Vl(a[M]),A=x*t+g;i[A]=c[g]+=T}}}}if(s==="OCTAHEDRAL"){Zn(t===4||t===8);let h,u;t===4?(h=new Int8Array(i.buffer),u=127):(h=new Int16Array(i.buffer),u=32767);for(let f=0;f<4*e;f+=4){let p=h[f+0],g=h[f+1],b=h[f+2];p/=b,g/=b;let m=1-Math.abs(p)-Math.abs(g),d=Math.max(-m,0);p-=p>=0?d:-d,g-=g>=0?d:-d;let S=u/Math.hypot(p,g,m);h[f+0]=Math.round(p*S),h[f+1]=Math.round(g*S),h[f+2]=Math.round(m*S)}}else if(s==="QUATERNION"){Zn(t===8);let h=new Int16Array(i.buffer);for(let u=0;u<4*e;u+=4){let f=h[u+3],p=f&3,g=Math.SQRT1_2/(f|3),b=h[u+0]*g,m=h[u+1]*g,d=h[u+2]*g,S=Math.sqrt(Math.max(0,1-b**2-m**2-d**2));h[u+(p+1)%4]=Math.round(b*32767),h[u+(p+2)%4]=Math.round(m*32767),h[u+(p+3)%4]=Math.round(d*32767),h[u+(p+0)%4]=Math.round(S*32767)}}else if(s==="EXPONENTIAL"){Zn((t&3)===0);let h=new Int32Array(i.buffer),u=new Float32Array(i.buffer);for(let f=0;f<t*e/4;f++){let p=h[f],g=p>>24,b=p<<8>>8;u[f]=2**g*b}}};function At(i,e){for(let t=i.length-1;t>0;t--)i[t]=i[t-1];i[0]=e}xn.decodeIndexBuffer=(i,e,t,n)=>{Zn(n[0]===225),Zn(e%3===0),Zn(t===2||t===4);let s;t===2?s=new Uint16Array(i.buffer):s=new Uint32Array(i.buffer);let r=e/3,a=1,o=a+r,c=n.length-16;function l(){let m=0;for(let d=0;;d+=7){let S=n[o++];if(m|=(S&127)<<d,S<128)return m}}let h=0,u=0,f=new Uint32Array(32),p=new Uint32Array(16);function g(m){return u+=Vl(m)}let b=0;for(let m=0;m<r;m++){let d=n[a++],S=d>>>4,M=d&15;if(S<15){let x=f[(S<<1)+0],T=f[(S<<1)+1],A=-1;if(M===0)A=h++,At(p,A);else if(M<13)A=p[M];else if(M===13)A=--u,At(p,A);else if(M===14)A=++u,At(p,A);else if(M===15){let C=l();A=g(C),At(p,A)}At(f,T),At(f,A),At(f,A),At(f,x),s[b++]=x,s[b++]=T,s[b++]=A}else{let x=-1,T=-1,A=-1;if(M<14){let C=n[c+M],F=C>>>4,w=C&15;x=h++,F===0?T=h++:T=p[F-1],w===0?A=h++:A=p[w-1],At(p,x),F===0&&At(p,T),w===0&&At(p,A)}else{let C=n[o++];C===0&&(h=0);let F=C>>>4,w=C&15;M===14?x=h++:x=g(l()),F===0?T=h++:F===15?T=g(l()):T=p[F-1],w===0?A=h++:w===15?A=g(l()):A=p[w-1],At(p,x),(F===0||F===15)&&At(p,T),(w===0||w===15)&&At(p,A)}At(f,x),At(f,T),At(f,T),At(f,A),At(f,A),At(f,x),s[b++]=x,s[b++]=T,s[b++]=A}}};xn.decodeIndexSequence=(i,e,t,n)=>{Zn(n[0]===209),Zn(t===2||t===4);let s;t===2?s=new Uint16Array(i.buffer):s=new Uint32Array(i.buffer);let r=1;function a(){let c=0;for(let l=0;;l+=7){let h=n[r++];if(c|=(h&127)<<l,h<128)return c}}let o=new Uint32Array(2);for(let c=0;c<e;c++){let l=a(),h=l&1,u=Vl(l>>>1);s[c]=o[h]+=u}};xn.decodeGltfBuffer=(i,e,t,n,s,r)=>{var a={ATTRIBUTES:xn.decodeVertexBuffer,TRIANGLES:xn.decodeIndexBuffer,INDICES:xn.decodeIndexSequence};Zn(a[s]!==void 0),a[s](i,e,t,n,r)};var Wl="data:image/jpeg;base64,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";function xf(i,e,t,n){t.colorSpace=St,t.wrapS=gn,t.flipY=!1;let s=new Kt({side:Bt,uniforms:{garden:{value:t},night:n},vertexShader:`
      varying vec3 pos;
      varying vec2 at;
      void main(){
        at=uv;
        vec4 p=modelMatrix*vec4(position,1.);
        pos=p.xyz;
        gl_Position=projectionMatrix*viewMatrix*p;
      }`,fragmentShader:`
      uniform sampler2D garden;
      uniform float night;
      varying vec3 pos;
      varying vec2 at;
      void main(){
        bool frost=pos.z< -4.9&&pos.x<3.4;
        vec3 look=normalize(vec3(viewMatrix[0][2],viewMatrix[1][2],viewMatrix[2][2]));
        vec2 d=pos.xz-look.xz*.82;
        if(pos.x>9.43||pos.x< -4.89)d.y=(d.y-(pos.x>0.?-3.46:pos.z<0.?-3.475:2.197))*2.23;
        else d.x=(d.x-(pos.z>0.?-3.21:3.6))*1.87;
        float s=.283333+atan(d.y,d.x)*.15915494;
        float t=clamp(.692-(pos.y-.5)*.256+look.y*.052,.028,.765);
        vec2 p=vec2(s,t);
        vec3 grove=texture2D(garden,p,frost?3.6:1.).rgb;
        float Y=dot(grove,vec3(.25,.64,.11));
        float u=pos.y-.5;
        float edge=at.x*(1.-at.x)*at.y*(1.-at.y);
        float endGlow=.82+smoothstep(.0,.019,edge)*.18;
        float w=smoothstep(-.2,2.28,u);
        float streak=.5+.5*cos(dot(pos,vec3(5.35,2.87,4.38)));
        vec3 tint=vec3(.748,.868,.79)*(.098+.177*w+.082*streak);
        vec3 day=tint+mix(grove,vec3(Y),.084)*(.768+w*.26);
        vec3 dusk=vec3(.035,.069,.14)*(.285+.524*w+.951*Y)+vec3(.033,.019,.009)*streak;
        bool sheer=((pos.x< -4.895&&pos.z>0.) || (pos.z>5.89&&pos.x>1.));
        if(sheer){
          float thread=sin((pos.x+pos.z+.014*sin(pos.y*2.15))*34.5);
          float voile=.36+.12*thread+.032*thread*thread;
          day=mix(day,vec3(1.062,1.048,1.),voile);
          dusk=mix(dusk,vec3(.149,.157,.186),voile*.55);
        }
        if(frost)day=mix(day,vec3(.84,.97,.923),.74);
        gl_FragColor=vec4(mix(day,dusk,night)*endGlow,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`});function r(a,o,c,l,h,u,f){let p=new oi(u,f);(a==="west"||a==="east")&&p.rotateY(Math.PI/2),p.translate(c,l,h),p.computeBoundingBox();let g=new yt(p,s);g.name=a+" glazing",e.push({obj:g,group:"outer",region:["all",o],role:a+"Art",box:p.boundingBox}),i.add(g)}r("west","kitchen",-4.995,1.789,-3.475,1.116,1.502),r("south","balcony",-1.725,1.58,6,4.763,2.098),r("south","guest",2.68,1.662,6,2.653,1.821),r("south","bed",5.677,1.753,6,1.126,1.54),r("south","bed",8.924,1.586,6,3.418,2.087),r("east","gaming",9.55,1.607,-3.464,2.17,1.84),r("north","bath",2.248,2.196,-4.996,1,.531)}var Qi=[-5.125,11.555,-5.125,6.125],vn=(i,e,t)=>({yaw:i,pitch:e,bounds:t,height:2.8}),Or={all:vn(22,42,Qi),top:vn(0,90,Qi),living:vn(150,35,[-5.125,1.065,-.082,4.35]),dining:vn(24,33,[-5.125,1.061,-2.79,.114]),kitchen:vn(-16,54,[-5.125,1.076,-5.125,-2.627]),bed:vn(26,40,[4.313,11.555,.679,6.125]),ensuite:vn(146,39,[4.315,6.344,.686,4.074]),guest:vn(44,38,[.92,4.46,.682,6.125]),gaming:vn(-12,32,[3.195,9.675,-5.125,-.916]),bath:vn(17,47,[.928,3.347,-5.125,-1.154]),balcony:vn(28,33,[-5.125,1.08,4.21,6.125]),hall:vn(-143,43,[4.39,9.675,-2.117,.748])};function ql(i,e){return i>9.675&&e<.635?null:i<1?e<-2.71?"kitchen":e<.016?"dining":e<4.28?"living":"balcony":e>=.76?i<4.39?"guest":i<6.27&&e<4?"ensuite":"bed":i<3.27&&e<-1.235?"bath":i>=3.27&&e<(i>=6.19?-2.04:-1)?"gaming":"hall"}var vf={warm:{blanket:"#a2a8b2",wall:"#ece6dd",base:"#dad3c6",part:"#ccbfa8",wood:"#af8057",dark:"#68452f",oak:"#ba8b60",soft:"#e3d3bc",floor:"#ebdfcf",white:"#fbf5ea",rug:"#c5b6a2",stone:"#d2c5ae",trim:"#76614b",accent:"#707a4c",terracotta:"#af5b3b",kitchen:"#b8875d",cabinet:"#eee7de",tile:"#d6cbb9",glaze:"#82967c",drape:"#d9c5aa"},jade:{blanket:"#476c5e",wall:"#e5dfce",base:"#96806a",part:"#bcab92",wood:"#74432a",dark:"#452b20",oak:"#855035",soft:"#aa693c",floor:"#ad907c",white:"#f2ece0",rug:"#c8ad83",stone:"#b5a489",trim:"#94774a",accent:"#285349",terracotta:"#a73e25",kitchen:"#305648",cabinet:"#4e6453",tile:"#cabfa9",glaze:"#32665b",drape:"#85725b"},blue:{blanket:"#426d9e",wall:"#f3f5f7",base:"#bfcbd3",part:"#d9e1e4",wood:"#c7ad89",dark:"#243652",oak:"#be9b73",soft:"#b5cde4",floor:"#e2edf0",white:"#fffef7",rug:"#c6cbd5",stone:"#e4eaed",trim:"#414d5a",accent:"#2551a1",terracotta:"#c44735",kitchen:"#2555ac",cabinet:"#fafbff",tile:"#d8dfe1",glaze:"#658ba9",drape:"#aaafbb"}};var F0=Fo.supported?Fo.ready.then(()=>Fo,()=>xn):Promise.resolve(xn),yn=(...i)=>new U(...i),Mn=Math.PI/180,No=un.clamp;function N0(i,e){return i.includes(" curtain")?"drape":/^divide /.test(i)?"part":/^(guest )?quilt moss/.test(i)?"blanket":/^(guest )?quilt|^(guest )?pillow/.test(i)?i.includes("flax")?"soft":"white":e==="Studio ivorypaint"?"cabinet":e==="Studio tile"?"tile":e==="Studio moss"?"accent":e==="Studio walnut"?"dark":/^(guest )?(headboard|bed upholstered)/.test(i)?"soft":/^bath (siding|emerald|fixtures ceramic return)/.test(i)?"glaze":/^bath square outlet cut porcelain/.test(i)?"tile":i==="backsplash"?"stone":/^wall cabinet (reveal|cornice)|dining oak|dining chair (rail|splats)|tv cabinet door|bed interior panel|wall walnut/.test(i)?"wood":/^dining tall wishbone|bed interior (flutes|frame)|coffee table/.test(i)?"dark":/^dining woven|pillow flax|dining linen|linen spill drape/.test(i)?"soft":/^bed interior print|^pendant shell|^pillow back|^quilt( fold)?$/.test(i)?"white":/^quilt moss|^living cushion moss/.test(i)?"accent":i.startsWith("bath accent clear")?null:e.startsWith("Trim ")?{"Trim wall":"wall","Trim dark":"dark","Trim olive":"accent","Trim veneer":"oak","Trim timber":"wood","Trim coffee":"dark","Trim Oxide":"trim","Trim Porcelain paper":"white","Trim white":"white","Trim c4ab86":"rug","Trim stone":"stone"}[e]||null:/^(partition|.* partition)/.test(i)?"part":/^(wall west|north wall|east cutaway|south cutaway|wall window|baseboard|tv panel)/.test(i)?"wall":i==="foundation"||i==="structure foundation east"?"base":/^(bed|studio) interior wall/.test(i)?"wall":i.startsWith("pbr oak floor")?"floor":i.startsWith("wall cabinet")?"cabinet":i.startsWith("base cabinet")?"kitchen":i==="bath stone floor"||i==="shower tray"?"tile":i.includes("rug")||i==="bathmat"?"rug":i.startsWith("curtain")?"drape":/wardrobe front|study oak|oak slat|wardrobe$|vanity walnut/.test(i)?"oak":/^(bed upholstered|headboard|sofa |modern arm chair)/.test(i)&&!/legs/.test(e)?"soft":i.startsWith("kitchen ceramic")?"white":{"Natural warm walnut":"wood","Dark warm walnut":"dark","Soft warm limestone":"stone","Warm plaster":"wall","Oatmeal woven cloth":"soft",Thyme:"accent","Moss linen":"accent","Bronze trim":"trim",Sienna:"terracotta","Ivory fabric":"white","Satin brass":null,"Limewash ivory":"wall","Smoked oak":"wood","Linen throws":"rug","Slate moss plaid":"accent","Hemp boucle":"rug","Clear ash":"oak","Rattan weave":"soft"}[e]||null}var O0=/^(outer |bath emerald|oak picture|picture mount|landscape |bed interior|curtain drape)/,k0=/^(divide |portal |slide |bath siding|bath cloth|living picture)/,yf=/shower divider|ensuite screen glass|bath accent clear|bath screen sliding pane|^slide .*glazing|balcony laundry glass|gaming rig pc window/,B0=/^(pendant |wall cabinet|cabinet bottom trim|kitchen undercabinet|pantry metal|study shelf|living hvac|dining hvac|.* split |guest wall (lintel|back panel|side|wall door|ledge|box|pull|stack|lighting)|guest library (side|books|shelf|box|index)|ensuite (vanity (light strip|halo|mirror|touch|dot|readout)|shower (pipe|nozzles|rain|riser|bounce|lighting|handheld|wand)|screen (rail|glass))|balcony drying|balcony lift|balcony hanging|balcony laundry (tower|top|cabinet|handle|rack|lighting)|guest writing (rail|task)|gaming rig (lighting|display led|top|cabinet|overhead|liner|rib|peg|neon|light bar|hook|ledge|head|ear|pad|brace|gamepad|controller|joystick|boxes)|gaming lounge (shelf|books|clock|leav|pot|leaf|stack|sprig|vines|page|foot|hands|dial|ticks)|gaming storage outline|gaming storage screen|rainfall |shower (riser|divider)|bath screen|bed interior (print|art|frame)|living picture|.* curtain|dining buffet (shelf|upper|ledge|wall)|bed split|guest writing (head|ear|peg|bracket|pad|rim)|hall entry (ledge|lighting)|hall landing upper)/;function z0(i,e,t){if(/^(foundation|pbr oak floor|structure (sole|foundation))/.test(i))return Object.keys(Or);let n=[];if(i.startsWith("outer "))n=[i.split(" ")[2]];else if(i.startsWith("divide "))n=i.split(" ").slice(1,-2);else if(i.startsWith("portal ")){let s=i.split(" ")[1];n=s==="ensuite"?["ensuite","bed"]:s==="bed"?["bed","hall"]:[s]}else i.startsWith("slide ")?n=i.includes("kitchen")?["kitchen","dining"]:["balcony","living"]:i.startsWith("gaming ")?n=["gaming"]:i.startsWith("ensuite ")?n=["ensuite"]:/^(guest |study |pc |keyboard|key tops|mouse|monitor |display |desk black|pencil)/.test(i)?n=["guest"]:/^(bed |bedroom |bedside |headboard|pillow |quilt|mattress)/.test(i)?n=["bed"]:/^(balcony |modern arm|potted plant 01)/.test(i)?n=["balcony"]:/^(living |tv |oled|fluted oak|wooden side|side |woven area|sofa |rug |reading |potted plant 04|tea |linen spill)/.test(i)?n=["living"]:/^(dining |table |pendant |place settings|ceramic vase|oak picture|picture mount|landscape |runner stitching|olive )/.test(i)?n=["dining"]:/^(bath |wc |shower |rainfall |handshower |soap |sink (tap|ferrule|brass)|vanity |porcelain |lavender |mirror )/.test(i)?n=["bath"]:/^(kitchen |wall cabinet|slim handle|base cabinet|pantry |fridge |induction|sink |kettle |hob |backsplash|counter )/.test(i)?n=["kitchen"]:/^(hall |entry |modern wooden)/.test(i)?n=["hall"]:n=[ql(e,t)];return n.push("all"),B0.test(i)||n.push("top"),n}function H0(i,e){let t=i.match(/^(bath|ensuite) mirror (north|south)/);return t?t[1]+t[2]:/^ensuite screen (glass moving|pull|fixture)/.test(i)?"suiteSlide":/^bath screen (sliding pane|edge|roller|stop|fix |pull)/.test(i)?"showerSliding":/^guest movie screen/.test(i)?"film":/^guest movie bottom/.test(i)?"filmBar":/^slide kitchen moving /.test(i)?"slide":/^guest trundle /.test(i)?"drawer":/^guest fold /.test(i)?"fold":/^guest prepared /.test(i)?"linen":/^guest wall (support|accent)/.test(i)?"cushion":/^balcony (drying|hanging)/.test(i)?"dry":/^balcony lift wire/.test(i)?"wire":/^ensuite wc smart lid/.test(i)?"lid":/^ensuite (wc (light|indicator)|vanity (light strip|halo|footlight|readout|dot|touch))/.test(i)?"nightlight":/^gaming rig /.test(i)&&/Studio (aqua|iris|frost|peony|apricot)/.test(e)?"rgb":""}function Mf(i){if(i.startsWith("outer ")){let[,e,,t]=i.split(" ");return e+(["pier","sill"].includes(t)?"Wall":"Art")}return i.startsWith("divide ")?i.replace(/\.\d+$/,""):i.startsWith("slide ")||i.startsWith("portal ")?i.replace(/\.\d+$/,""):i.startsWith("living relief ")?"westArt":/^bed split /.test(i)?"northArt":/^(guest|bed) pelmet /.test(i)?"pelmet":i.startsWith("bath fixtures ")?"wetWall":/^hall entry (smart lock|touch|reader)/.test(i)||/^portal hall lever/.test(i)?"eastArt":i.startsWith("kitchen south rail ")?"southArt":i.startsWith("bath square outlet cut porcelain")?"":i.startsWith("bath mirror ")||i.startsWith("ensuite mirror ")?"westArt":/^guest open shelves /.test(i)?"closetN":/^guest movie /.test(i)?"ceiling":i.startsWith("ensuite shower ")&&!/drain/.test(i)?"southArt":i.startsWith("ensuite vanity ")&&/mirror|light strip|halo|touch|dot|readout/.test(i)?"westArt":i.startsWith("ensuite remote ")?"northArt":i.startsWith("ensuite towel ")?"eastArt":i.startsWith("guest library ")&&/shelf|books|box|index|side|pin|pegs|note|print|handwriting/.test(i)?"deskWall":/^(bed interior |bed niche )/.test(i)?i.startsWith("bed niche")?"closetN":"eastArt":/^bed wardrobe west /.test(i)?"closetW":/^(bed|guest) wardrobe /.test(i)?"closetN":/^(guest wall (back|lighting|lintel|side|wall door|box|stack|pull|ledge|batten)|guest bookcase)/.test(i)?"guestShelves":/^(bath (emerald|shower label)|pantry metal|wall cabinet|cabinet bottom trim|kitchen undercabinet|backsplash|rainfall |handshower |shower (control|mount|hook|connection|soap|riser)|soap )/.test(i)?"northArt":/^(oak picture|picture mount|landscape )/.test(i)?"westArt":/^(guest writing (task|rail|head|ear|pad|key|bracket|peg|brace|rim|cup|pencil)|study shelf|guest split)/.test(i)?"deskWall":/^(gaming rig (liner|rib|peg|headband|headphone|brace|earcup|padding|lighti|gamepad|book|top shelf|cabinet|overhead|controller|pad handles|joystick|ledge|hook|boxes|light bar|neon)|gaming lounge (shelf|books|clock|leav|pot|leaf|stack|sprig|vines|page|foot|hands|dial|ticks)|gaming split)/.test(i)?i.startsWith("gaming rig")?"rigWall":"loungeWall":/^gaming storage/.test(i)?"gamingTV":/^hall landing (coat hook|cap|peg rail|umbrella|handle|band|socket|charging cord)/.test(i)?"northArt":/^hall entry (back|flutes|pegs|strap|cotton|top seam|stitched trim|tab|tape|ledge|lighting|mirror)/.test(i)?"southArt":/^hall landing /.test(i)?"landing":/^(hall shoes |hall entry (?!smart lock|guide|reader|control|touch))/.test(i)?"bench":/^living hvac|^dining hvac|^bed split/.test(i)?i.startsWith("living")?"eastArt":i.startsWith("dining")?"northArt":"westArt":/^balcony (lift|drying|hanging)/.test(i)?"ceiling":/^(tv |oled |fluted oak)/.test(i)?"tv":/^(balcony laundry|balcony nook|balcony table)/.test(i)?i.startsWith("balcony laundry")?"washer":"nook":/^living picture/.test(i)?"balconyArt":/^bath (cloth|siding)/.test(i)?"bathSide":/^kitchen extractor/.test(i)?"hood":/^dining buffet/.test(i)?"buffet":""}var G0=`
varying vec3 qiWorld;
varying vec3 qiAxis;
`,V0=`
varying vec3 qiWorld;
varying vec3 qiAxis;
uniform float qiNight;
uniform float qiFinish;
uniform float qiGrey;
uniform float qiSection;
uniform vec2 qiCircuit;
uniform sampler2D qiFiber;
vec3 sampleLight(){
  vec3 illum=vColor.rgb;
  #ifdef USE_AOMAP
    vec3 mapped=texture2D(aoMap,vAoMapUv).rgb;
    illum=mix(illum,mapped,step(.0002,vAoMapUv.x));
  #endif
  return illum;
}
`,W0=`
  #include <map_fragment>
  if(qiSection==5.&&qiWorld.x<6.199&&qiWorld.z<3.929)discard;
  if(qiSection==6.&&qiWorld.x<6.119&&qiWorld.z< -1.071)discard;
  if(qiSection==4.&&qiWorld.x>6.258&&qiWorld.z> -1.971)discard;
  vec3 axis = abs(qiAxis);
  vec2 panel = axis.y>max(axis.x,axis.z) ? qiWorld.xz : vec2((axis.z>axis.x?qiWorld.x:qiWorld.z),qiWorld.y);
  if(qiFinish==1.||qiFinish==3.){
    vec2 timberUV=panel*vec2(.79,.68);
    if(axis.y>.62)timberUV=timberUV.yx;
    float oak=texture2D(qiFiber,timberUV).r;
    float walnut=texture2D(qiFiber,timberUV.yx).g;
    float grain=(qiFinish==1.?oak:walnut)-.5;
    diffuseColor.rgb*=1.+grain*vec3(.66,.81,.93);
  }else if(qiFinish==2.){
    vec3 paper=diffuseColor.rgb;
    float grey=dot(paper,vec3(.24,.67,.09));
    diffuseColor.rgb=mix(paper,vec3(grey*1.08,grey,grey*.9),qiGrey);
    float fibers=texture2D(qiFiber,qiWorld.zx*.682).r-.5;
    diffuseColor.rgb*=vec3(1.17,1.168,1.047)*(1.+fibers*.532);
  }else if(qiFinish==4.||qiFinish==7.){
    float yarn=texture2D(qiFiber,panel*(qiFinish==4.?1.28:2.138)).b-.5;
    diffuseColor.rgb*=1.+(qiFinish==4.?.831:.377)*yarn;
  }else if(qiFinish==5.||qiFinish==6.){
    vec2 tile=panel*(qiFinish==5.?vec2(10.3,3.418):vec2(6.67));
    vec2 cell=floor(tile),edge=min(fract(tile),1.-fract(tile));
    vec2 line=1.-smoothstep(vec2(.0),max(vec2(.019),fwidth(tile)*.98),edge);
    float height=fract(52.982*fract(dot(cell,vec2(.06711,.005838))));
    float grout=max(line.x,line.y)*clamp(1.-max(fwidth(tile).x,fwidth(tile).y),.0,1.);
    diffuseColor.rgb*=(.855+.29*height)*(1.-grout*.39);
  }
`,q0=`
  vec3 channels=sampleLight();
  if(qiFinish==2.&&qiSection==1.){
    // At a room boundary the lamp and side table are in the adjoining section.
    float masked=smoothstep(-.191,.025,qiWorld.z)*(1.-smoothstep(-3.19,-3.05,qiWorld.x));
    channels=mix(channels,vec3(.984,.29,.077),masked);
  }
  if(qiSection==2.&&(qiWorld.x>3.336||qiWorld.x<.93))channels=vec3(.963,.262,.058);
  if(qiWorld.x< -4.905&&qiWorld.z< -4.38&&qiWorld.y>1.545)channels=max(channels,vec3(.93,.26,.055));
  if(qiSection==3.&&qiFinish==2.){
    float cut=(1.-smoothstep(.0,.263,qiWorld.z))*smoothstep(-3.201,-3.08,qiWorld.x);
    channels=mix(channels,vec3(.977,.29,.092),cut);
  }
  if(qiSection==7.&&abs(qiWorld.z+2.71)<.086&&qiWorld.x< -1.636)channels=mix(channels,vec3(.926,.356,.044),.942);
  float ao=clamp(.108+.905*pow(max(.0,channels.x),1.68),.105,1.);
  float shade=mix(.028,1.,channels.y);
  vec3 world=qiWorld;
  float wallEdge=min(min(world.x+5.,(world.z<.76?9.55:11.43)-world.x),min(world.z+5.,6.-world.z));
  float baseAO=1.-.19*clamp(1.-wallEdge/.57,0.,1.)*clamp(1.-world.y/.71,0.,1.);
  float falloff = smoothstep(.0,2.6,world.y);
  vec3 sky=mix(vec3(.884,.938,1.),vec3(1.),.43+falloff*.52);
  reflectedLight.indirectDiffuse*=ao*baseAO*mix(sky,vec3(1.),qiNight);
  reflectedLight.indirectSpecular*=ao;
  float sunshine = smoothstep(.413,.946,shade);
  float key=mix(shade*(.78+1.43*sunshine),.37*shade+.32,qiNight);
  reflectedLight.directDiffuse*=key*mix(.45,1.,ao);
  reflectedLight.directSpecular*=key;
  // Soft fill at the west, south, bedroom and north windows.
  float westLight=1.-smoothstep(.32,3.83,length((world.xz-vec2(-4.941,2.328))*vec2(1.,.615)));
  float northLight=1.-smoothstep(.16,3.81,length(world.xz-vec2(9.352,-3.52)));
  float bedLight=1.-smoothstep(.01,3.793,length(world.xz-vec2(8.931,5.931)));
  float library=1.-smoothstep(.01,3.42,length(world.xz-vec2(2.675,5.918)));
  float cookLight=1.-smoothstep(.01,3.611,length(world.xz-vec2(-4.961,-3.514)));
  float southLight=1.-smoothstep(.158,4.076,length(world.xz-vec2(-1.758,5.917)));
  float fill=(westLight*.68+southLight*.69+bedLight*.786+.39*(1.-smoothstep(.07,2.46,length(world.xz-vec2(5.683,5.984))))+northLight*.8+library*.72+cookLight*.58)*(1.-falloff*.14);
  reflectedLight.indirectDiffuse+=diffuseColor.rgb*vec3(.84,.94,1.)*fill*mix(.617,.082,qiNight)*ao*ao;
  reflectedLight.indirectDiffuse+=diffuseColor.rgb*vec3(1.,.69,.34)*sunshine*ao*(1.-qiNight)*.502;
  if(world.x>4.46 && world.x<6.2 && world.z>.83 && world.z<3.93){
    float lowGlow=length((world-vec3(4.862,.194,2.32))*vec3(1.04,1.73,.538));
    float mirror=length((world-vec3(4.59,1.748,2.32))*vec3(.834,.691,1.113));
    float flush=length((world-vec3(4.967,.171,1.319))*vec3(1.,1.051,1.09));
    float v=(1.-smoothstep(.036,.886,lowGlow))*1.658+(1.-smoothstep(.178,1.097,mirror))*.819;
    reflectedLight.indirectDiffuse+=diffuseColor.rgb*qiCircuit.x*(vec3(1.,.563,.166)*v+vec3(.299,.656,1.)*(1.-smoothstep(.118,.599,flush))*.914);
  }
  if(world.x>3.34&&world.x<9.46&&world.z< -2.17){
    vec3 bounce=mix(vec3(.216,.489,1.),vec3(1.,.259,.464),smoothstep(6.12,6.95,world.x));
    float across=abs(abs(world.x-6.52)-1.045);
    float behind=(1.-smoothstep(.0,.7,world.z+4.885))*(1.-smoothstep(.74,1.281,across));
    float halo=(1.-smoothstep(.138,.84,abs(world.y-1.388)))+.898*(1.-smoothstep(.06,.182,abs(world.y-2.317)));
    float under=(1.-smoothstep(.044,.781,abs(world.z+4.275)))*(1.-smoothstep(.003,.348,abs(world.y-.044)));
    float ray=behind*halo+.29*under;
    if(world.x<6.52&&world.x>4.19&&world.z< -2.79){
      float shadeLift=1.-smoothstep(.037,.358,dot(diffuseColor.rgb,vec3(.29,.54,.17)));
      reflectedLight.indirectDiffuse+=vec3(.018,.021,.025)*shadeLift*(.19+.81*ao)*mix(1.0,.421,qiNight);
    }
    reflectedLight.indirectDiffuse+=qiCircuit.y*bounce*ray*(diffuseColor.rgb*.542+.085)*mix(.355,1.267,qiNight);
  }
  vec3 tungsten=vec3(1.,.591,.295)*channels.z*channels.z;
  reflectedLight.indirectDiffuse+=tungsten*(.232+qiNight*2.139)*diffuseColor.rgb*mix(.54,1.,ao);
`;function X0(i,e,t,n,s,r,a,o,c){i.vertexColors=!0,i.aoMap=e||null;let l=t==="glaze"?5:a==="backsplash"?6:t==="floor"?2:t==="dark"?3:["wood","oak","kitchen"].includes(t)?1:/^(woven area rug|bed rug|linen spill drape|dining woven|study chair upholstered)/.test(a)?4:/^(quilt|pillow|balcony hanging |gaming rig (seat|lumbar|wing|headrest)|guest (quilt|pillow|wall (mattress|support|accent)|fold|prepared|bed )|sofa |living cushion|.* curtain|dining linen|bed upholstered|bath cloth)/.test(a)?7:0;i.onBeforeCompile=h=>{h.uniforms.qiNight=n,h.uniforms.qiGrey=s,h.uniforms.qiFinish={value:l},h.uniforms.qiFiber={value:r},h.uniforms.qiSection=o,h.uniforms.qiCircuit=c,h.vertexShader=G0+h.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
 qiWorld=(modelMatrix*vec4(transformed,1.)).xyz;qiAxis=inverseTransformDirection(transformedNormal,viewMatrix);`),h.fragmentShader=h.fragmentShader.replace("void main() {",V0+`
void main() {`).replace("#include <color_fragment>","").replace("#include <map_fragment>",W0).replace("#include <aomap_fragment>",q0)},i.customProgramCacheKey=()=>"residence-lit-8"}function j0(){let i={notch:{value:new De(9,9)},halfSize:{value:new De(5,5)},strength:{value:1}},e=new Kt({uniforms:i,transparent:!0,depthWrite:!1,toneMapped:!1,vertexShader:"varying vec2 uvScreen; varying vec2 pt; void main(){ pt=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);uvScreen=gl_Position.xy/gl_Position.w; }",fragmentShader:`
      varying vec2 uvScreen; varying vec2 pt;uniform vec2 halfSize;uniform float strength;uniform vec2 notch;
      float sd(vec2 p,vec2 h){ vec2 q=abs(p)-h; return length(max(q,0.))+min(max(q.x,q.y),0.); }
      void main(){
        float cut=min(pt.x-notch.x,pt.y-notch.y);
        float d=max(max(0.,cut),sd(pt+vec2(.01,-.025),halfSize));
        float d2=max(max(0.,cut),sd(pt+vec2(.24,-.23),halfSize));
        float contact=.27*exp(-d*10.)+.082*exp(-d*2.7)+.157*exp(-d2*d2*1.05);
        float fade=smoothstep(0.,.078,1.-abs(uvScreen.y))*smoothstep(0.,.04,1.-abs(uvScreen.x));
        gl_FragColor=vec4(.15,.123,.085,contact*strength*fade);
      }`}),t=new yt(new oi(26,26),e);return t.rotation.x=-Math.PI/2,t.renderOrder=-2,t.position.y=-.432,t}async function K0(i){if(i instanceof Uint8Array)return i;let e=await fetch(i);if(!e.ok)throw Error("模型读取失败 "+e.status);return new Uint8Array(await e.arrayBuffer())}async function Y0(i){if(i[0]!==31||i[1]!==139)return i;if(typeof DecompressionStream=="function"){let e=new Blob([i]).stream().pipeThrough(new DecompressionStream("gzip"));return new Uint8Array(await new Response(e).arrayBuffer())}return _f(i)}async function fy(i,e,t,n,s){let r=new cr,a=matchMedia("(pointer:coarse)").matches,o={alpha:!0,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!1},c=i.getContext("webgl2",o)||i.getContext("webgl2",{alpha:!0,antialias:!1,powerPreference:"default"});if(!c)throw Error("WebGL2 未启用");let l=new Co({canvas:i,context:c,...o});l.setClearColor(0,0),l.toneMapping=Ha,l.toneMappingExposure=1.08,l.outputColorSpace=St;let h=new ui(-8,8,8,-8,.1,72);h.position.set(15,17,20);let u=new Lo(h,i);u.touches.ONE=ln.ROTATE,u.touches.TWO=ln.DOLLY_PAN,u.enableDamping=!0,u.dampingFactor=.145,u.screenSpacePanning=!0,u.zoomSpeed=.98,u.rotateSpeed=.68,u.panSpeed=.96,u.minPolarAngle=.018,u.maxPolarAngle=1.35,u.autoRotateSpeed=.95,u.minZoom=.63,u.maxZoom=5.5;let f=new xr(15857407,14272689,1.33);r.add(f);let p=new Vi(16773851,2.48);p.position.set(-4.28,6.21,10),r.add(p);let g={value:0},b={value:.33},m={value:new De(0,1)},d={value:0},S=new Do().setMeshoptDecoder(await F0),M=new Hi,[x,T,A,C]=await Promise.all([K0(e).then(Y0).then(V=>S.parseAsync(V.buffer.slice(V.byteOffset,V.byteOffset+V.byteLength),"")).catch(()=>{throw Error("无法加载模型")}),M.loadAsync(t).catch(()=>{throw Error("无法加载光照图")}),M.loadAsync(s).catch(()=>{throw Error("无法加载光照图")}),M.loadAsync(Wl).catch(()=>null)]);A.wrapS=A.wrapT=gn,A.anisotropy=2,T.channel=1,T.flipY=!1,T.generateMipmaps=!1,T.minFilter=Ot;let F=x.scene;F.updateMatrixWorld(!0);let w=[],y=new Map,L=new Map;F.traverse(V=>{if(!V.isMesh)return;let z=(V.userData.name||V.name).toLowerCase().replaceAll("_"," "),j=V.material,ne=N0(z,j.name),Ae=!!V.geometry.attributes.uv1,Pe=O0.test(z)||/^portal hall/.test(z)?"outer":k0.test(z)?"inner":/^(foundation|structure (sole|foundation))/.test(z)?"slab":"home",Ze=new jt().setFromObject(V,!0),nt=Ze.getCenter(yn()),ut=z0(z,nt.x,nt.z),_=/plisse shade|lamp shade|lamp fabric shade|linen pendant/.test(z),I=H0(z,j.name),N=[I,j.uuid,ne,Ae,Pe,Mf(z),ut.join(","),_,yf.test(z),z==="mirror inset",z==="backsplash",/plisse glow/.test(z)].join(":"),O=L.get(N);if(!O){let k=j.clone();k.side=cn,/(ergo|plisse|picture ink|screen print|foliage|plant|drape|curtain|glazing|display|ensuite screen|sliding pane|linen|pbr oak floor|dining table|quilt|tap|shower|ceramic bowl|basin|mirror)/.test(z)&&(k.side=Bt);let ie=yf.test(z);(ie||z==="mirror inset"||z.includes("mirror face"))&&(k.transparent=!0,k.depthWrite=!1,k.opacity=ie?z.startsWith("slide kitchen")?.303:.196:.96,k.roughness=.29,k.metalness=.09,k.color.set(z==="mirror inset"?"#aec4c6":"#9abba9"));let se=!_&&(/LED|glow|concealed diffuser/i.test(j.name)||/glow|pendant light|vanity lighting/.test(z));ne==="glaze"&&(k.roughness=.265,k.metalness=.051),/study screen print|gaming rig display/.test(z)&&k.map&&(k.emissive.set("#fffdfa"),k.emissiveIntensity=.615,k.emissiveMap=k.map,k.side=Bt),/Studio (aqua|apricot|iris|peony|frost)/.test(j.name)&&(k.emissive.copy(k.color),k.emissiveIntensity=2.14),j.name==="Studio gun"&&(k.metalness=.397),(se||_)&&(k.emissive.set("#ffb362"),k.emissiveIntensity=.42),/brass/i.test(j.name)&&(k.metalness=.44,k.roughness=.35),k.normalScale&&k.normalScale.multiplyScalar(.72),k.map&&(k.map.anisotropy=2),X0(k,Ae?T:null,ne,g,b,A,z,d,m),y.set(k,{type:ne,lamp:se,shade:_,base:k.color.clone()}),O={group:Pe,name:z,region:ut,act:I,mat:k,geometries:[]},L.set(N,O)}let R=new Gt;for(let k of["position","normal","color","uv","uv1"]){let ie=V.geometry.getAttribute(k);if(!ie&&k!=="uv")continue;let se=ie?.itemSize||2,ce=new Float32Array(V.geometry.attributes.position.count*se);if(ie)for(let Me=0;Me<ie.count;Me++)for(let we=0;we<se;we++)ce[Me*se+we]=ie.getComponent(Me,we);R.setAttribute(k,new wt(ce,se))}R.setIndex(V.geometry.index),R.applyMatrix4(V.matrixWorld),O.geometries.push(R)});for(let{group:V,name:z,mat:j,act:ne,region:Ae,geometries:Pe}of L.values()){let Ze=Pe.length===1?Pe[0]:rf(Pe);Ze.computeBoundingBox(),Ze.computeBoundingSphere();let nt=new yt(Ze,j);nt.name=z,w.push({obj:nt,group:V,region:Ae,act:ne,box:Ze.boundingBox,role:Mf(z)}),r.add(nt)}L.clear();let K=j0();r.add(K),C&&xf(r,w,C,g);let H=w.filter(V=>V.role);for(let V of H)V.words=V.role.split(" "),V.anchor=V.box.getCenter(yn());let W=Array(12).fill(0),te=W.slice(),G=V=>un.smoothstep(V,0,1),re=(V,z,j,ne)=>{V.rotation.z=ne,V.position.set(z-z*Math.cos(ne)+j*Math.sin(ne),j-j*Math.cos(ne)-z*Math.sin(ne),0)};function q(V){let{obj:z,act:j}=V;if(!j||!V.enabled)return;let[ne,Ae,Pe,Ze,nt]=W,ut=G((Ae-.34)/.66),_=Ae>.85;switch(j){case"slide":z.position.x=1.006*G(ne);break;case"drawer":z.position.x=.788*G(Ae/.49);break;case"fold":re(z,1.984,.496,-Math.PI*ut);break;case"linen":z.visible=_&&Ae>.98;break;case"cushion":z.visible=Ae<.295;break;case"dry":z.position.y=-.568*G(Ze);break;case"wire":{let I=.568*G(Ze);z.scale.y=1+I/.349,z.position.y=2.685*(1-z.scale.y);break}case"bathnorth":case"bathsouth":case"ensuitenorth":case"ensuitesouth":{let I=j.startsWith("ensuite"),N=j.endsWith("north")?1:-1,O=I?4.641:1.269,R=(I?2.313:-2.15)-N*(I?.515:.653),k=N*G(W[I?N>0?7:9:N>0?5:8])*1.574,ie=Math.cos(k),se=Math.sin(k);z.rotation.y=k,z.position.x=O-O*ie-R*se,z.position.z=R-R*ie+O*se;break}case"suiteSlide":z.position.x=-.811*G(W[11]);break;case"showerSliding":z.position.x=.851*G(W[10]);break;case"film":{let I=.012+.988*G(W[6]);z.scale.y=I,z.position.y=2.487*(1-I);break}case"filmBar":z.position.y=1.171*(1-G(W[6]));break;case"lid":re(z,4.61,.483,1.652*G(Pe));break;case"nightlight":z.material.emissive.set("#ffd5a2"),z.material.emissiveIntensity=.052+G(Pe)*4.62;break;case"rgb":z.material.emissive.copy(z.material.color),z.material.emissiveIntensity=(Q.night?2.21:1.03)*(1-G(nt)*.988);break}}let le=w.filter(V=>V.act);function _e(V){let z=!1;for(let j=0;j<W.length;j++){let ne=te[j]-W[j];if(Math.abs(ne)<1e-4)continue;let Ae=No(V,.004,.085)/[.63,1.39,.89,1.03,.52,.73,1.26,.73,.73,.73,.777,.739][j];Math.abs(ne)<=Ae?W[j]=te[j]:(W[j]+=Math.sign(ne)*Ae,z=!0),ee=!0}return m.value.set(G(W[2]),1-G(W[4])),z}function Re(V){for(let z=0;z<W.length;z++)te[z]=+!!(Q.moves&1<<z),(V||he.matches)&&(W[z]=te[z]);m.value.set(G(W[2]),1-G(W[4]))}function Oe(){let V=h.position.clone().sub(u.target).normalize(),z=Q.mode,j=z==="top",ne=z==="all"||j,Ae=Q.adaptive||j,Pe=N=>j?1:Ae?un.smoothstep(N,.015,.352):0,Ze={north:Pe(-V.z),south:Pe(V.z),west:Pe(-V.x),east:Pe(V.x)},{north:nt,south:ut,west:_,east:I}=Ze;for(let N of H){let{role:O,obj:R,words:k,anchor:ie}=N;if(R.visible=!!N.enabled,!R.visible)continue;R.scale.y=1,R.position.y=0;let se=(ce,Me=.5,we=2.8)=>{R.scale.y=1-ce*(1-Me/we)};if(O.endsWith("Wall")&&Ze[O.slice(0,-4)]!==void 0){se(Ze[O.slice(0,-4)],.464,Math.max(.464,N.box.max.y));continue}if(O.endsWith("Art")&&Ze[O.slice(0,-3)]!==void 0){R.visible=Ze[O.slice(0,-3)]<.21;continue}if(k[0]==="divide"){if(!j&&O.startsWith("divide kitchen dining z")){z==="kitchen"&&ut>.12&&(k.at(-1)==="high"?R.visible=!1:se(ut,.749,1.33));continue}let ce=k.at(-2),Me=k.at(-1)==="high",we=Or[z].bounds,Te=ce==="x"?(ie.x-(we[0]+we[1])*.5)*V.x:(ie.z-(we[2]+we[3])*.5)*V.z,Ye=ne?Ae?1:0:Ae&&z==="gaming"&&ce==="x"&&ie.x>5?1:Pe(Te);Me?R.visible=Ye<.09:se(Ye,ne?j?1.33:1.028:.339,1.33);continue}if(k[0]==="portal"){let ce=k[1]==="hall",Me=ce?I:ne?Ae?1:0:k[1]==="ensuite"?z==="ensuite"?I:_:z==="hall"?ut:["bed","guest"].includes(k[1])?nt:ut;if(k[2]==="threshold")continue;if(Me>.12&&k[2]!=="leaf"&&k[2]!=="jamb"){R.visible=!1;continue}if(j&&!ce){R.visible=!1;continue}se(Me,ne&&!ce?.957:.29,ce?2.48:2.325);continue}if(k[0]==="slide"){if(!j&&k[1]==="kitchen")continue;let ce=k[1]==="kitchen",Me=k.at(-1),Te=ne?Ae?1:0:ce?z==="kitchen"?ut:nt:z==="balcony"?nt:ut;if(Me==="threshold")continue;if(Te>.12&&["top","curtain","casing"].includes(Me)){R.visible=!1;continue}if(j&&["pull","glazing"].includes(Me)){R.visible=!1;continue}se(Te,ne?ce?1.274:.873:.26,ce?2.415:2.615);continue}switch(O){case"ceiling":R.visible=!j;break;case"pelmet":R.visible=!j&&ut<.18;break;case"wetWall":R.visible=!j&&I<.954;break;case"tv":!j&&z==="living"&&I>.44&&N.box.max.y>.81&&(R.visible=!1);break;case"bathSide":R.visible=j||ne||I<.45;break;case"balconyArt":R.visible=!ne&&ut<.18;break;case"closetN":j||se(nt,ne?1.14:.81);break;case"closetW":j||se(_,ne?1.16:.81);break;case"guestShelves":j||se(_,1.076);break;case"landing":break;case"bench":break;case"deskWall":R.visible=!j&&I<.35;break;case"rigWall":R.visible=!j&&nt<.3;break;case"loungeWall":R.visible=!j&&_<.29;break;case"gamingTV":j||se(ut,.688,1.849);break;case"washer":j||se(_,ne?1.312:.984);break;case"nook":j||se(I,ne?1.098:.825);break;case"buffet":j||se(nt,1.374,2.15);break;case"hood":R.visible=!j&&nt<.25;break}}for(let N of le)q(N)}let Ve=new yt(new ai(1,.355,1),new Gn({color:13945787,roughness:.95})),Z=new yt(new ai(1,.074,1),new Gn({color:5985096,roughness:.8})),oe=[];for(let[V,z,j]of[[Ve,-1.971,6.258],[Z,-2.02,6.209]]){let ne=V.clone();r.add(ne),oe.push([ne,z,j])}r.add(Ve,Z);let xe=[new Ft(yn(1,0,0),6),new Ft(yn(-1,0,0),6),new Ft(yn(0,0,1),6),new Ft(yn(0,0,-1),6)];for(let V of y.keys())V.clippingPlanes=xe;l.localClippingEnabled=!0;let he=matchMedia("(prefers-reduced-motion: reduce)"),Q={mode:"all",style:"warm",night:!1,moves:0,ext:!0,part:!0,auto:!1,adaptive:!0},Fe=0,ye=0,et=1,tt=0,qe=0,P=0,at=null,Ke=!1,Be=!1,Ce=1,ot=1,Ee=1,E=yn(),v=1,B=1,$=!1,ee=!0,J=0,Se=0,pe=()=>Fe<=720&&innerHeight>innerWidth,ge=(V,z=!1,j,ne)=>{let Ae=Or[V],[Pe,Ze,nt,ut]=Ae.bounds,_=Ze-Pe,I=ut-nt,N=Ae.height,O=j??Ae.yaw*Mn,R=ye<=540&&innerHeight<=540&&Fe>ye,k=ne??(V==="top"?89.99999:R&&V==="all"?34:pe()?V==="all"?48:Ae.pitch+8:Ae.pitch)*Mn,ie=_*Math.abs(Math.cos(O))+I*Math.abs(Math.sin(O)),se=_*Math.abs(Math.sin(O))+I*Math.abs(Math.cos(O)),ce=(Pe+Ze)/2,Me=(nt+ut)/2,we=(N-.43)/2;V==="guest"&&(we=1.23);let Te=Math.sin(k),Ye=Math.cos(k),Mt=z?Math.hypot(_,I):ie,bt=(z?Math.hypot(_,I):se)*Te+(N+.43)*Ye;V==="guest"&&(bt+=.09);let it=V==="top"?.918:R?.966:pe()?.977:.967,Le=R?Math.min(52,Fe*.052):Math.min(48,Fe*.023),Rt=Math.max(bt/(ye*it),Mt/((Fe-Le)*it));return{yaw:O,pitch:k,cx:ce,cy:we,cz:Me,span:Rt,bw:Mt,bh:bt}};function $e(){let V=Q.mode,z=Or[V],[j,ne,Ae,Pe]=z.bounds,Ze=ne-j,nt=Pe-Ae,ut=V!=="all"&&V!=="top";d.value=V==="dining"?1:V==="bath"?2:V==="living"?3:V==="gaming"?4:V==="bed"?5:V==="hall"?6:V==="kitchen"?7:0;for(let[_,I]of xe.entries())I.constant=[-j,ne,-Ae,Pe][_]+.001;for(let _ of w){let{obj:I,group:N,region:O,box:R}=_,k=R.max.x<j||R.min.x>ne||R.min.z>Pe||R.max.z<Ae;_.enabled=I.visible=!k&&O.includes(V)&&(!["outer","backdrop"].includes(N)||Q.ext)&&(N!=="inner"||Q.part)&&(N!=="slab"||!ut)}for(let[_,I,N]of[[Ve,-.182,0],[Z,-.391,.098]])_.visible=ut,_.position.set((j+ne)/2,I,(Ae+Pe)/2),_.scale.set(Ze-N,1,nt-N);for(let[_,I,N]of oe)if(_.visible=["gaming","bed","hall"].includes(V),_.visible){let O=_.material===Ve.material?Ve:Z,R=O===Ve?0:.049;if(V==="bed"||V==="hall"){let k=(V==="bed"?6.199:6.119)+R,ie=(V==="bed"?3.929:-1.071)+R;O.position.z=(Pe-R+ie)/2,O.scale.z=Pe-R-ie,_.position.set((k+ne-R)/2,O.position.y,(Ae+R+ie)/2),_.scale.set(ne-R-k,1,ie-Ae-R);continue}O.position.z=(Ae+R+I)/2,O.scale.z=I-Ae-R,_.position.set((j+R+N)/2,O.position.y,(I+Pe-R)/2),_.scale.set(N-j-R,1,Pe-R-I)}K.position.set((j+ne)/2,-.433,(Ae+Pe)/2),K.material.uniforms.halfSize.value.set(Ze/2-.035,nt/2-.035),K.material.uniforms.notch.value.set(ut?13:6.46,ut?13:-.135),K.material.uniforms.strength.value=V==="top"?.36:["gaming","bed","hall"].includes(V)?.33:1}function ae(){let V=vf[Q.style],z=Q.night;for(let[j,{type:ne,lamp:Ae,shade:Pe,base:Ze}]of y.entries())ne?j.color.set(V[ne]):j.color.copy(Ze),Ae&&(j.emissiveIntensity=z?3.4:.38),Pe&&(j.emissiveIntensity=z?1.825:.015);g.value=+z,b.value={warm:.31,jade:.16,blue:.61}[Q.style],f.intensity=z?.405:1.61,f.color.set(z?"#b4d2ff":"#f3f7ff"),f.groundColor.set(z?"#92776b":"#dac7b2"),p.intensity=z?.621:3.932,p.color.set(z?"#b5cdff":"#ffe1b4"),l.toneMappingExposure=z?1.052:1.115,Ve.material.color.set(V.base)}let me=1;function Ue(){if(Q.mode==="top"||innerHeight>540||innerHeight>=innerWidth||!i.closest("#studio:not(.quiet):not(.focused)"))return 1;let V=getComputedStyle(document.documentElement),z=ne=>parseFloat(V.getPropertyValue(ne))||0,j=(ye<370?66:76)+z("--sy")+z("--ey");return Math.min(1.65,ye/Math.max(ye-j,1))}let Ie=1;function ve(V=!1){Ie=Ue(),(V||he.matches)&&(me=Ie,ze()),Y()}function ze(){h.left=-Fe*et*me/2,h.right=-h.left,h.top=ye*et*me/2,h.bottom=-h.top,h.updateProjectionMatrix()}function ke(V,z,j=u.target){let ne=yn().setFromSphericalCoords(28,Math.PI/2-z,V);u.target.copy(j),h.position.copy(j).add(ne),h.lookAt(j)}function ht(V){(V!==Ce||l.domElement.width!==Math.floor(Fe*V)||l.domElement.height!==Math.floor(ye*V))&&(l.setDrawingBufferSize(Fe,ye,V),l.setViewport(0,0,Math.floor(Fe*V)/V,Math.floor(ye*V)/V),Ce=V,ee=!0)}function D(V=!1){let z=ge(Q.mode,Q.auto);u.enableDamping=!1,u.update(0),u.enableDamping=!0,u.enableRotate=Q.mode!=="top",u.touches.ONE=Q.mode==="top"?ln.PAN:ln.ROTATE,u.mouseButtons.LEFT=Q.mode==="top"?Dn.PAN:Dn.ROTATE,u.minPolarAngle=Q.mode==="top"?0:.018;let j=u.getAzimuthalAngle(),ne=Math.PI/2-u.getPolarAngle();if(E.set(z.cx,z.cy,z.cz),v=z.bw,B=z.bh,at=null,Be=!1,V&&!he.matches&&!document.hidden){let Ae=z.yaw+Math.round((j-z.yaw)/(2*Math.PI))*Math.PI*2;at={t0:performance.now(),duration:460,from:u.target.clone(),zoom:h.zoom,span:et,oldYaw:j,oldPitch:ne,yaw:Ae,dest:z}}else et=z.span,h.zoom=1,ke(z.yaw,z.pitch,E),ze(),u.update(0);Y()}function ue(){let V=i.getBoundingClientRect(),z=Math.max(1,Math.round(V.width)),j=Math.max(1,Math.round(V.height));if(z===Fe&&j===ye)return;Fe=z,ye=j,me=Ie=Ue();let ne=a?24e5:405e4;ot=Math.min(Math.max(devicePixelRatio,1.32),a?2.25:1.84,Math.sqrt(ne/(z*j))),Se=0,Ee=Math.min(ot,a?1.25:1.18,Math.sqrt(155e4/(z*j))),ht(ot),Be&&!at?(et=ge(Q.mode,Q.auto).span,ze(),Y()):D()}function X(){let V=yn(v*.38,1.8,B*.44),z=u.target.clone().sub(E),j=z.clone().clamp(V.clone().negate(),V).sub(z);j.lengthSq()>1e-12&&(h.position.add(j),u.target.add(j))}function Y(){ee=!0,!$&&!tt&&!document.hidden&&(tt=requestAnimationFrame(be))}function be(V){if(tt=0,$||document.hidden)return;let z=V-qe,j=Math.min(.14,Math.max(0,z)/1e3);if(qe=V,(Q.auto||Ke)&&z>65&&z<450&&(Se=Math.min(8,Se+1),(Se===4||Se===7)&&(Ee=Math.max(.52,Ee*.802))),at){let{t0:nt,duration:ut,from:_,zoom:I,span:N,oldYaw:O,oldPitch:R,yaw:k,dest:ie}=at,se=No((V-nt)/ut,0,1),ce=se*se*(3-2*se);ke(un.lerp(O,k,ce),un.lerp(R,ie.pitch,ce),_.clone().lerp(E,ce)),et=un.lerp(N,ie.span,ce),h.zoom=un.lerp(I,1,ce),ze(),ee=!0,se>=1&&(at=null,u.update(0))}let ne=at?!0:u.update(j);if(ne&&(P=V),X(),Be&&!at&&!Q.auto&&Q.mode!=="top"){let nt=ge(Q.mode),ut=ge(Q.mode,!1,u.getAzimuthalAngle(),Math.PI/2-u.getPolarAngle()),_=Math.max(nt.span,ut.span);Math.abs(_-et)>1e-7&&(et=_,ze(),ee=!0)}let Ae=Math.abs(me-Ie)>8e-4;Ae&&(me+=(Ie-me)*(1-Math.exp(-Math.max(.009,j)*13)),Math.abs(me-Ie)<.0012&&(me=Ie),ze(),ee=!0);let Ze=_e(j)||Ae||Ke||!!at||Q.auto||V-P<128;ht(Ze?Ee:ot),(ee||ne||Q.auto)&&(Oe(),l.render(r,h),J++,ee=!1,n?.("frame")),(Ze||ne)&&!tt&&(tt=requestAnimationFrame(be))}function fe(){Q.auto&&(Q.auto=u.autoRotate=!1,n?.("manual"))}function He(){at&&Q.mode==="top"&&D(!1),Ke=!0,Be=!0,fe(),at=null,Y()}function _t(){Ke=!1,P=performance.now(),Y()}function Tt(){document.hidden?(cancelAnimationFrame(tt),tt=0):(qe=performance.now(),Y())}u.addEventListener("start",He),u.addEventListener("end",_t),u.addEventListener("change",Y);let st=new ResizeObserver(ue);st.observe(i),document.addEventListener("visibilitychange",Tt);let nn=(V,{snap:z=!1,reset:j=!1}={})=>{let ne=Q;Q={...Q,...V},Re(z||Q.mode!==ne.mode),(ne.mode!==Q.mode||z)&&ve(!0),ne.auto&&!Q.auto&&(Be=!0),u.autoRotate=Q.auto,(ne.mode!==Q.mode||ne.ext!==Q.ext||ne.part!==Q.part||ne.adaptive!==Q.adaptive)&&$e(),(ne.style!==Q.style||ne.night!==Q.night)&&ae();let Ae=["all","top"].includes(ne.mode)&&["all","top"].includes(Q.mode);if(j||ne.mode!==Q.mode||!ne.auto&&Q.auto){let Pe=!z&&(ne.mode===Q.mode||Ae);D(Pe),!z&&!Pe&&!he.matches&&i.animate([{opacity:.28},{opacity:1}],{duration:285,easing:"ease-out"})}Y()};function Sn(V){at&&D(),Be=!0,fe(),h.zoom=No(h.zoom*V,u.minZoom,u.maxZoom),ze(),u.update(),Y()}function kr(V,z){Q.mode!=="top"&&(fe(),at=null,Be=!0,ke(u.getAzimuthalAngle()+V,No(Math.PI/2-u.getPolarAngle()+z,.225,1.55)),u.update(),Y())}function Br(){if(at||!Be)return"";let V=u.getAzimuthalAngle()/Mn,z=90-u.getPolarAngle()/Mn,j=ge(Q.mode);return Math.abs(Math.sin((V*Mn-j.yaw)*.5))<8e-4&&Math.abs(z*Mn-j.pitch)<.001&&Math.abs(h.zoom-1)<.002&&u.target.distanceTo(E)<.001?"":[V,z,h.zoom,...u.target.toArray()].map((Ae,Pe)=>+Ae.toFixed(Pe<2?1:3)).join("_")}function Jn(V){if(typeof V!="string"||V.length>76)return!1;let z=V.split("_");if(z.length!==6||!z.every(N=>/^-?\d{1,3}(?:\.\d{1,4})?$/.test(N)))return!1;let[j,ne,Ae,Pe,Ze,nt]=z.map(Number);if(Math.abs(j)>181||ne<12||ne>90||Ae<u.minZoom||Ae>u.maxZoom||Math.max(Math.abs(Pe),Math.abs(nt))>12||Math.abs(Ze)>4)return!1;Q.mode==="top"&&(ne=89.99999,j=0);let ut=ge(Q.mode,!1,j*Mn,ne*Mn),_=yn(Pe,Ze,nt),I=_.clone().sub(E);return Math.abs(I.x)>v*.38+.005||Math.abs(I.y)>1.805||Math.abs(I.z)>B*.44+.005?!1:(et=Math.max(ge(Q.mode).span,ut.span),at=null,Be=!0,h.zoom=Ae,ke(j*Mn,ne*Mn,_),ze(),u.update(0),X(),Y(),!0)}function Vs(V,z,j){let ne=yn(V,z,j).project(h);return[(ne.x+1)*.5*Fe,(1-ne.y)*.5*ye]}function zr(V,z){if(Q.mode!=="top"||at)return null;let j=i.getBoundingClientRect(),ne=yn((V-j.left)/j.width*2-1,1-(z-j.top)/j.height*2,0).unproject(h);return ne.x>=Qi[0]&&ne.x<=Qi[1]&&ne.z>=Qi[2]&&ne.z<=Qi[3]&&!(ne.x>9.675&&ne.z<.635)?[ne.x,ne.z]:null}function Hr(V,z){let j=i.getBoundingClientRect(),ne=new Cs;ne.setFromCamera({x:(V-j.left)/j.width*2-1,y:1-(z-j.top)/j.height*2},h);let Ae=ne.intersectObjects(w.filter(Ze=>Ze.obj.visible).map(Ze=>Ze.obj),!1)[0];if(!Ae)return 0;let Pe=Ae.object.name;return/^bath mirror north/.test(Pe)?32:/^bath mirror south/.test(Pe)?256:/^ensuite mirror north/.test(Pe)?128:/^ensuite mirror south/.test(Pe)?512:/^bath screen (sliding pane|edge|roller|stop|fix |pull)|^shower divider/.test(Pe)?1024:/^ensuite screen /.test(Pe)?2048:/^guest movie /.test(Pe)?64:/^gaming rig (rgb|neon|light bar|display|peg|power)/.test(Pe)?16:/^bath mirror |^slide kitchen |^balcony (lift|drying|hanging)|^ensuite (wc|vanity|remote)|^guest (trundle|fold|prepared|wall (mattress|accent|support))|^gaming rig (rgb|neon|light bar|display)/.test(Pe)?-1:0}function es(V,z){let j=i.getBoundingClientRect(),ne=new Cs;ne.setFromCamera({x:(V-j.left)/j.width*2-1,y:1-(z-j.top)/j.height*2},h);let Ae=ne.intersectObjects(w.filter(nt=>nt.obj.visible).map(nt=>nt.obj),!1)[0];if(!Ae)return null;let{x:Pe,z:Ze}=Ae.point;return ql(Pe,Ze)}let Gr=(V=ot,z=null)=>{at&&D();let j=Q;try{return z&&(Q={...Q,...z},ae()),ht(V),Oe(),l.render(r,h),i}finally{z&&(Q=j,ae()),Y()}};return $e(),ae(),ue(),l.compileAsync&&l.extensions.has("KHR_parallel_shader_compile")&&await l.compileAsync(r,h),Oe(),l.render(r,h),J++,Y(),{apply:nn,focusInsets:ve,zoom:Sn,turn:kr,point:Vs,planPoint:zr,hitRoom:es,interactiveTarget:Hr,snapshot:Gr,resize:ue,request:Y,pose:Br,restorePose:Jn,inspect:()=>({...Q,motion:W.slice(),safeZoom:me,frames:J,zoom:h.zoom,span:et,pitch:Math.round((Math.PI/2-u.getPolarAngle())/Mn*100)/100,yaw:u.getAzimuthalAngle()/Mn,position:h.position.toArray(),target:u.target.toArray(),width:Fe,height:ye,ratio:Ce,transition:!!at,draws:l.info.render.calls,triangles:l.info.render.triangles}),dispose:()=>{$=!0,cancelAnimationFrame(tt),u.dispose(),st.disconnect(),document.removeEventListener("visibilitychange",Tt),l.dispose()}}}export{fy as createViewer};
