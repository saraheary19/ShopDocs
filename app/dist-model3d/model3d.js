(function(){"use strict";var bc={exports:{}},ho={};var Gp;function XS(){if(Gp)return ho;Gp=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(r,u,f){var h=null;if(f!==void 0&&(h=""+f),u.key!==void 0&&(h=""+u.key),"key"in u){f={};for(var d in u)d!=="key"&&(f[d]=u[d])}else f=u;return u=f.ref,{$$typeof:o,type:r,key:h,ref:u!==void 0?u:null,props:f}}return ho.Fragment=e,ho.jsx=i,ho.jsxs=i,ho}var Vp;function kS(){return Vp||(Vp=1,bc.exports=XS()),bc.exports}var xt=kS(),Ac={exports:{}},oe={};var Xp;function YS(){if(Xp)return oe;Xp=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),u=Symbol.for("react.profiler"),f=Symbol.for("react.consumer"),h=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),g=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),p=Symbol.for("react.activity"),S=Symbol.for("react.view_transition"),M=Symbol.iterator;function b(I){return I===null||typeof I!="object"?null:(I=M&&I[M]||I["@@iterator"],typeof I=="function"?I:null)}var R={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},y=Object.assign,x={};function P(I,ft,tt){this.props=I,this.context=ft,this.refs=x,this.updater=tt||R}P.prototype.isReactComponent={},P.prototype.setState=function(I,ft){if(typeof I!="object"&&typeof I!="function"&&I!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,I,ft,"setState")},P.prototype.forceUpdate=function(I){this.updater.enqueueForceUpdate(this,I,"forceUpdate")};function L(){}L.prototype=P.prototype;function C(I,ft,tt){this.props=I,this.context=ft,this.refs=x,this.updater=tt||R}var G=C.prototype=new L;G.constructor=C,y(G,P.prototype),G.isPureReactComponent=!0;var B=Array.isArray;function z(){}var q={H:null,A:null,T:null,S:null},D=Object.prototype.hasOwnProperty;function w(I,ft,tt){var st=tt.ref;return{$$typeof:o,type:I,key:ft,ref:st!==void 0?st:null,props:tt}}function X(I,ft){return w(I.type,ft,I.props)}function rt(I){return typeof I=="object"&&I!==null&&I.$$typeof===o}function ct(I){var ft={"=":"=0",":":"=2"};return"$"+I.replace(/[=:]/g,function(tt){return ft[tt]})}var K=/\/+/g;function it(I,ft){return typeof I=="object"&&I!==null&&I.key!=null?ct(""+I.key):ft.toString(36)}function F(I){switch(I.status){case"fulfilled":return I.value;case"rejected":throw I.reason;default:switch(typeof I.status=="string"?I.then(z,z):(I.status="pending",I.then(function(ft){I.status==="pending"&&(I.status="fulfilled",I.value=ft)},function(ft){I.status==="pending"&&(I.status="rejected",I.reason=ft)})),I.status){case"fulfilled":return I.value;case"rejected":throw I.reason}}throw I}function ot(I,ft,tt,st,Mt){var Lt=typeof I;(Lt==="undefined"||Lt==="boolean")&&(I=null);var Rt=!1;if(I===null)Rt=!0;else switch(Lt){case"bigint":case"string":case"number":Rt=!0;break;case"object":switch(I.$$typeof){case o:case e:Rt=!0;break;case v:return Rt=I._init,ot(Rt(I._payload),ft,tt,st,Mt)}}if(Rt)return Mt=Mt(I),Rt=st===""?"."+it(I,0):st,B(Mt)?(tt="",Rt!=null&&(tt=Rt.replace(K,"$&/")+"/"),ot(Mt,ft,tt,"",function(O){return O})):Mt!=null&&(rt(Mt)&&(Mt=X(Mt,tt+(Mt.key==null||I&&I.key===Mt.key?"":(""+Mt.key).replace(K,"$&/")+"/")+Rt)),ft.push(Mt)),1;Rt=0;var Et=st===""?".":st+":";if(B(I))for(var qt=0;qt<I.length;qt++)st=I[qt],Lt=Et+it(st,qt),Rt+=ot(st,ft,tt,Lt,Mt);else if(qt=b(I),typeof qt=="function")for(I=qt.call(I),qt=0;!(st=I.next()).done;)st=st.value,Lt=Et+it(st,qt++),Rt+=ot(st,ft,tt,Lt,Mt);else if(Lt==="object"){if(typeof I.then=="function")return ot(F(I),ft,tt,st,Mt);throw ft=String(I),Error("Objects are not valid as a React child (found: "+(ft==="[object Object]"?"object with keys {"+Object.keys(I).join(", ")+"}":ft)+"). If you meant to render a collection of children, use an array instead.")}return Rt}function k(I,ft,tt){if(I==null)return I;var st=[],Mt=0;return ot(I,st,"","",function(Lt){return ft.call(tt,Lt,Mt++)}),st}function _t(I){if(I._status===-1){var ft=I._result,tt=ft();tt.then(function(st){(I._status===0||I._status===-1)&&(I._status=1,I._result=st,tt.status===void 0&&(tt.status="fulfilled",tt.value=st))},function(st){(I._status===0||I._status===-1)&&(I._status=2,I._result=st,tt.status===void 0&&(tt.status="rejected",tt.reason=st))}),I._status===-1&&(I._status=0,I._result=tt)}if(I._status===1)return I._result.default;throw I._result}var vt=typeof reportError=="function"?reportError:function(I){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var ft=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof I=="object"&&I!==null&&typeof I.message=="string"?String(I.message):String(I),error:I});if(!window.dispatchEvent(ft))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",I);return}console.error(I)};function wt(I){var ft=q.T,tt={};tt.types=ft!==null?ft.types:null,q.T=tt;try{var st=I(),Mt=q.S;Mt!==null&&Mt(tt,st),typeof st=="object"&&st!==null&&typeof st.then=="function"&&st.then(z,vt)}catch(Lt){vt(Lt)}finally{ft!==null&&tt.types!==null&&(ft.types=tt.types),q.T=ft}}function ee(I){var ft=q.T;if(ft!==null){var tt=ft.types;tt===null?ft.types=[I]:tt.indexOf(I)===-1&&tt.push(I)}else wt(ee.bind(null,I))}var _e={map:k,forEach:function(I,ft,tt){k(I,function(){ft.apply(this,arguments)},tt)},count:function(I){var ft=0;return k(I,function(){ft++}),ft},toArray:function(I){return k(I,function(ft){return ft})||[]},only:function(I){if(!rt(I))throw Error("React.Children.only expected to receive a single React element child.");return I}};return oe.Activity=p,oe.Children=_e,oe.Component=P,oe.Fragment=i,oe.Profiler=u,oe.PureComponent=C,oe.StrictMode=r,oe.Suspense=g,oe.ViewTransition=S,oe.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=q,oe.__COMPILER_RUNTIME={__proto__:null,c:function(I){return q.H.useMemoCache(I)}},oe.addTransitionType=ee,oe.cache=function(I){return function(){return I.apply(null,arguments)}},oe.cacheSignal=function(){return null},oe.cloneElement=function(I,ft,tt){if(I==null)throw Error("The argument must be a React element, but you passed "+I+".");var st=y({},I.props),Mt=I.key;if(ft!=null)for(Lt in ft.key!==void 0&&(Mt=""+ft.key),ft)!D.call(ft,Lt)||Lt==="key"||Lt==="__self"||Lt==="__source"||Lt==="ref"&&ft.ref===void 0||(st[Lt]=ft[Lt]);var Lt=arguments.length-2;if(Lt===1)st.children=tt;else if(1<Lt){for(var Rt=Array(Lt),Et=0;Et<Lt;Et++)Rt[Et]=arguments[Et+2];st.children=Rt}return w(I.type,Mt,st)},oe.createContext=function(I){return I={$$typeof:h,_currentValue:I,_currentValue2:I,_threadCount:0,Provider:null,Consumer:null},I.Provider=I,I.Consumer={$$typeof:f,_context:I},I},oe.createElement=function(I,ft,tt){var st,Mt={},Lt=null;if(ft!=null)for(st in ft.key!==void 0&&(Lt=""+ft.key),ft)D.call(ft,st)&&st!=="key"&&st!=="__self"&&st!=="__source"&&(Mt[st]=ft[st]);var Rt=arguments.length-2;if(Rt===1)Mt.children=tt;else if(1<Rt){for(var Et=Array(Rt),qt=0;qt<Rt;qt++)Et[qt]=arguments[qt+2];Mt.children=Et}if(I&&I.defaultProps)for(st in Rt=I.defaultProps,Rt)Mt[st]===void 0&&(Mt[st]=Rt[st]);return w(I,Lt,Mt)},oe.createRef=function(){return{current:null}},oe.forwardRef=function(I){return{$$typeof:d,render:I}},oe.isValidElement=rt,oe.lazy=function(I){return{$$typeof:v,_payload:{_status:-1,_result:I},_init:_t}},oe.memo=function(I,ft){return{$$typeof:m,type:I,compare:ft===void 0?null:ft}},oe.startTransition=wt,oe.unstable_useCacheRefresh=function(){return q.H.useCacheRefresh()},oe.use=function(I){return q.H.use(I)},oe.useActionState=function(I,ft,tt){return q.H.useActionState(I,ft,tt)},oe.useCallback=function(I,ft){return q.H.useCallback(I,ft)},oe.useContext=function(I){return q.H.useContext(I)},oe.useDebugValue=function(){},oe.useDeferredValue=function(I,ft){return q.H.useDeferredValue(I,ft)},oe.useEffect=function(I,ft){return q.H.useEffect(I,ft)},oe.useEffectEvent=function(I){return q.H.useEffectEvent(I)},oe.useId=function(){return q.H.useId()},oe.useImperativeHandle=function(I,ft,tt){return q.H.useImperativeHandle(I,ft,tt)},oe.useInsertionEffect=function(I,ft){return q.H.useInsertionEffect(I,ft)},oe.useLayoutEffect=function(I,ft){return q.H.useLayoutEffect(I,ft)},oe.useMemo=function(I,ft){return q.H.useMemo(I,ft)},oe.useOptimistic=function(I,ft){return q.H.useOptimistic(I,ft)},oe.useReducer=function(I,ft,tt){return q.H.useReducer(I,ft,tt)},oe.useRef=function(I){return q.H.useRef(I)},oe.useState=function(I){return q.H.useState(I)},oe.useSyncExternalStore=function(I,ft,tt){return q.H.useSyncExternalStore(I,ft,tt)},oe.useTransition=function(){return q.H.useTransition()},oe.version="19.3.1",oe}var kp;function Rc(){return kp||(kp=1,Ac.exports=YS()),Ac.exports}var He=Rc(),Cc={exports:{}},po={},wc={exports:{}},Dc={};var Yp;function qS(){return Yp||(Yp=1,(function(o){function e(F,ot){var k=F.length;F.push(ot);t:for(;0<k;){var _t=k-1>>>1,vt=F[_t];if(0<u(vt,ot))F[_t]=ot,F[k]=vt,k=_t;else break t}}function i(F){return F.length===0?null:F[0]}function r(F){if(F.length===0)return null;var ot=F[0],k=F.pop();if(k!==ot){F[0]=k;t:for(var _t=0,vt=F.length,wt=vt>>>1;_t<wt;){var ee=2*(_t+1)-1,_e=F[ee],I=ee+1,ft=F[I];if(0>u(_e,k))I<vt&&0>u(ft,_e)?(F[_t]=ft,F[I]=k,_t=I):(F[_t]=_e,F[ee]=k,_t=ee);else if(I<vt&&0>u(ft,k))F[_t]=ft,F[I]=k,_t=I;else break t}}return ot}function u(F,ot){var k=F.sortIndex-ot.sortIndex;return k!==0?k:F.id-ot.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var f=performance;o.unstable_now=function(){return f.now()}}else{var h=Date,d=h.now();o.unstable_now=function(){return h.now()-d}}var g=[],m=[],v=1,p=null,S=3,M=!1,b=!1,R=!1,y=!1,x=typeof setTimeout=="function"?setTimeout:null,P=typeof clearTimeout=="function"?clearTimeout:null,L=typeof setImmediate<"u"?setImmediate:null;function C(F){for(var ot=i(m);ot!==null;){if(ot.callback===null)r(m);else if(ot.startTime<=F)r(m),ot.sortIndex=ot.expirationTime,e(g,ot);else break;ot=i(m)}}function G(F){if(R=!1,C(F),!b)if(i(g)!==null)b=!0,B||(B=!0,rt());else{var ot=i(m);ot!==null&&it(G,ot.startTime-F)}}var B=!1,z=-1,q=5,D=-1;function w(){return y?!0:!(o.unstable_now()-D<q)}function X(){if(y=!1,B){var F=o.unstable_now();D=F;var ot=!0;try{t:{b=!1,R&&(R=!1,P(z),z=-1),M=!0;var k=S;try{e:{for(C(F),p=i(g);p!==null&&!(p.expirationTime>F&&w());){var _t=p.callback;if(typeof _t=="function"){p.callback=null,S=p.priorityLevel;var vt=_t(p.expirationTime<=F);if(F=o.unstable_now(),typeof vt=="function"){p.callback=vt,C(F),ot=!0;break e}p===i(g)&&r(g),C(F)}else r(g);p=i(g)}if(p!==null)ot=!0;else{var wt=i(m);wt!==null&&it(G,wt.startTime-F),ot=!1}}break t}finally{p=null,S=k,M=!1}ot=void 0}}finally{ot?rt():B=!1}}}var rt;if(typeof L=="function")rt=function(){L(X)};else if(typeof MessageChannel<"u"){var ct=new MessageChannel,K=ct.port2;ct.port1.onmessage=X,rt=function(){K.postMessage(null)}}else rt=function(){x(X,0)};function it(F,ot){z=x(function(){F(o.unstable_now())},ot)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(F){F.callback=null},o.unstable_forceFrameRate=function(F){0>F||125<F?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):q=0<F?Math.floor(1e3/F):5},o.unstable_getCurrentPriorityLevel=function(){return S},o.unstable_next=function(F){switch(S){case 1:case 2:case 3:var ot=3;break;default:ot=S}var k=S;S=ot;try{return F()}finally{S=k}},o.unstable_requestPaint=function(){y=!0},o.unstable_runWithPriority=function(F,ot){switch(F){case 1:case 2:case 3:case 4:case 5:break;default:F=3}var k=S;S=F;try{return ot()}finally{S=k}},o.unstable_scheduleCallback=function(F,ot,k){var _t=o.unstable_now();switch(typeof k=="object"&&k!==null?(k=k.delay,k=typeof k=="number"&&0<k?_t+k:_t):k=_t,F){case 1:var vt=-1;break;case 2:vt=250;break;case 5:vt=1073741823;break;case 4:vt=1e4;break;default:vt=5e3}return vt=k+vt,F={id:v++,callback:ot,priorityLevel:F,startTime:k,expirationTime:vt,sortIndex:-1},k>_t?(F.sortIndex=k,e(m,F),i(g)===null&&F===i(m)&&(R?(P(z),z=-1):R=!0,it(G,k-_t))):(F.sortIndex=vt,e(g,F),b||M||(b=!0,B||(B=!0,rt()))),F},o.unstable_shouldYield=w,o.unstable_wrapCallback=function(F){var ot=S;return function(){var k=S;S=ot;try{return F.apply(this,arguments)}finally{S=k}}}})(Dc)),Dc}var qp;function WS(){return qp||(qp=1,wc.exports=qS()),wc.exports}var Uc={exports:{}},bn={};var Wp;function jS(){if(Wp)return bn;Wp=1;var o=Rc();function e(v){var p="https://react.dev/errors/"+v;if(1<arguments.length){p+="?args[]="+encodeURIComponent(arguments[1]);for(var S=2;S<arguments.length;S++)p+="&args[]="+encodeURIComponent(arguments[S])}return"Minified React error #"+v+"; visit "+p+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var r={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},u=Symbol.for("react.portal"),f=Symbol.for("react.recoverable"),h=Symbol.for("react.optimistic_key");function d(v,p,S){var M=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:u,key:M==null?null:M===h?h:""+M,children:v,containerInfo:p,implementation:S}}var g=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function m(v,p){if(v==="font")return"";if(typeof p=="string")return p==="use-credentials"?p:""}return bn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=r,bn.browser=function(v){return{$$typeof:f,_reason:v}},bn.createPortal=function(v,p){var S=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!p||p.nodeType!==1&&p.nodeType!==9&&p.nodeType!==11)throw Error(e(299));return d(v,p,null,S)},bn.flushSync=function(v){var p=g.T,S=r.p;try{if(g.T=null,r.p=2,v)return v()}finally{g.T=p,r.p=S,r.d.f()}},bn.preconnect=function(v,p){typeof v=="string"&&(p?(p=p.crossOrigin,p=typeof p=="string"?p==="use-credentials"?p:"":void 0):p=null,r.d.C(v,p))},bn.prefetchDNS=function(v){typeof v=="string"&&r.d.D(v)},bn.preinit=function(v,p){if(typeof v=="string"&&p&&typeof p.as=="string"){var S=p.as,M=m(S,p.crossOrigin),b=typeof p.integrity=="string"?p.integrity:void 0,R=typeof p.fetchPriority=="string"?p.fetchPriority:void 0;S==="style"?r.d.S(v,typeof p.precedence=="string"?p.precedence:void 0,{crossOrigin:M,integrity:b,fetchPriority:R}):S==="script"&&r.d.X(v,{crossOrigin:M,integrity:b,fetchPriority:R,nonce:typeof p.nonce=="string"?p.nonce:void 0})}},bn.preinitModule=function(v,p){if(typeof v=="string")if(typeof p=="object"&&p!==null){if(p.as==null||p.as==="script"){var S=m(p.as,p.crossOrigin);r.d.M(v,{crossOrigin:S,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0})}}else p==null&&r.d.M(v)},bn.preload=function(v,p){if(typeof v=="string"&&typeof p=="object"&&p!==null&&typeof p.as=="string"){var S=p.as,M=m(S,p.crossOrigin);r.d.L(v,S,{crossOrigin:M,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,type:typeof p.type=="string"?p.type:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0,referrerPolicy:typeof p.referrerPolicy=="string"?p.referrerPolicy:void 0,imageSrcSet:typeof p.imageSrcSet=="string"?p.imageSrcSet:void 0,imageSizes:typeof p.imageSizes=="string"?p.imageSizes:void 0,media:typeof p.media=="string"?p.media:void 0})}},bn.preloadModule=function(v,p){if(typeof v=="string")if(p){var S=m(p.as,p.crossOrigin);r.d.m(v,{as:typeof p.as=="string"&&p.as!=="script"?p.as:void 0,crossOrigin:S,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0})}else r.d.m(v)},bn.requestFormReset=function(v){r.d.r(v)},bn.unstable_batchedUpdates=function(v,p){return v(p)},bn.useFormState=function(v,p,S){return g.H.useFormState(v,p,S)},bn.useFormStatus=function(){return g.H.useHostTransitionStatus()},bn.version="19.3.1",bn}var jp;function ZS(){if(jp)return Uc.exports;jp=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),Uc.exports=jS(),Uc.exports}var Zp;function KS(){if(Zp)return po;Zp=1;var o=WS(),e=Rc(),i=ZS();function r(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function u(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function f(t){for(var n=t,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(t=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function h(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function d(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function g(t){if(f(t)!==t)throw Error(r(188))}function m(t){var n=t.alternate;if(!n){if(n=f(t),n===null)throw Error(r(188));return n!==t?null:t}for(var a=t,s=n;;){var l=a.return;if(l===null)break;var c=l.alternate;if(c===null){if(s=l.return,s!==null){a=s;continue}break}if(l.child===c.child){for(c=l.child;c;){if(c===a)return g(l),t;if(c===s)return g(l),n;c=c.sibling}throw Error(r(188))}if(a.return!==s.return)a=l,s=c;else{for(var _=!1,E=l.child;E;){if(E===a){_=!0,a=l,s=c;break}if(E===s){_=!0,s=l,a=c;break}E=E.sibling}if(!_){for(E=c.child;E;){if(E===a){_=!0,a=c,s=l;break}if(E===s){_=!0,s=c,a=l;break}E=E.sibling}if(!_)throw Error(r(189))}}if(a.alternate!==s)throw Error(r(190))}if(a.tag!==3)throw Error(r(188));return a.stateNode.current===a?t:n}function v(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=v(t),n!==null)return n;t=t.sibling}return null}function p(t,n,a,s,l,c){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,s,l,c)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&p(t.child,n,a,s,l,c))return!0;t=t.sibling}return!1}function S(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function M(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function b(t){var n=[null,null],a=S(t);return a===null||R(n,t,a.child,{foundSelf:!1}),n}function R(t,n,a,s){for(;a!==null;){if(a===n)s.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(s.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&R(t,n,a.child,s))return!0;a=a.sibling}return!1}function y(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(r(559))}}var x=null,P=null;function L(t,n,a){return t===a?!0:t===n?(x=t,!0):!1}function C(t,n,a){return t===a?(P=t,!1):t===n?(P!==null&&(x=t),!0):!1}function G(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function B(t,n,a){for(var s=0,l=t;l;l=a(l))s++;l=0;for(var c=n;c;c=a(c))l++;for(;0<s-l;)t=a(t),s--;for(;0<l-s;)n=a(n),l--;for(;s--;){if(t===n||n!==null&&t===n.alternate)return t;t=a(t),n=a(n)}return null}var z=Object.assign,q=Symbol.for("react.element"),D=Symbol.for("react.transitional.element"),w=Symbol.for("react.portal"),X=Symbol.for("react.fragment"),rt=Symbol.for("react.strict_mode"),ct=Symbol.for("react.profiler"),K=Symbol.for("react.consumer"),it=Symbol.for("react.context"),F=Symbol.for("react.forward_ref"),ot=Symbol.for("react.suspense"),k=Symbol.for("react.suspense_list"),_t=Symbol.for("react.memo"),vt=Symbol.for("react.lazy"),wt=Symbol.for("react.activity"),ee=Symbol.for("react.legacy_hidden"),_e=Symbol.for("react.memo_cache_sentinel"),I=Symbol.for("react.view_transition"),ft=Symbol.for("react.recoverable"),tt=Symbol.iterator;function st(t){return t===null||typeof t!="object"?null:(t=tt&&t[tt]||t["@@iterator"],typeof t=="function"?t:null)}var Mt=Symbol.for("react.client.reference");function Lt(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===Mt?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case X:return"Fragment";case ct:return"Profiler";case rt:return"StrictMode";case ot:return"Suspense";case k:return"SuspenseList";case wt:return"Activity";case I:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case w:return"Portal";case it:return t.displayName||"Context";case K:return(t._context.displayName||"Context")+".Consumer";case F:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case _t:return n=t.displayName||null,n!==null?n:Lt(t.type)||"Memo";case vt:n=t._payload,t=t._init;try{return Lt(t(n))}catch{}}return null}var Rt=Array.isArray,Et=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,qt=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,O={pending:!1,data:null,method:null,action:null},Xe=[],re=-1;function Qt(t){return{current:t}}function Ot(t){0>re||(t.current=Xe[re],Xe[re]=null,re--)}function ae(t,n){re++,Xe[re]=t.current,t.current=n}var Ht=Qt(null),le=Qt(null),qe=Qt(null),je=Qt(null);function U(t,n){switch(ae(qe,n),ae(le,t),ae(Ht,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?J0(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=J0(n),t=$0(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Ot(Ht),ae(Ht,t)}function T(){Ot(Ht),Ot(le),Ot(qe)}function nt(t){var n=t.memoizedState;n!==null&&(uo._currentValue=n.memoizedState,ae(je,t)),n=Ht.current;var a=$0(n,t.type);n!==a&&(ae(le,t),ae(Ht,a))}function pt(t){le.current===t&&(Ot(Ht),Ot(le)),je.current===t&&(Ot(je),uo._currentValue=O)}var St,ht;function Xt(t){if(St===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);St=n&&n[1]||"",ht=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+St+t+ht}var Ct=!1;function jt(t,n){if(!t||Ct)return"";Ct=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var s={DetermineComponentFrameRoot:function(){try{if(n){var mt=function(){throw Error()};if(Object.defineProperty(mt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(mt,[])}catch(Nt){var Y=Nt}Reflect.construct(t,[],mt)}else{try{mt.call()}catch(Nt){Y=Nt}mt=!1;try{var et=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),mt=!0,new t}finally{mt&&(et!==void 0?Object.defineProperty(t.prototype,"props",et):delete t.prototype.props)}}}else{try{throw Error()}catch(Nt){Y=Nt}(mt=t())&&typeof mt.catch=="function"&&mt.catch(function(){})}}catch(Nt){if(Nt&&Y&&typeof Nt.stack=="string")return[Nt.stack,Y.stack]}return[null,null]}};s.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(s.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(s.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var c=s.DetermineComponentFrameRoot(),_=c[0],E=c[1];if(_&&E){var N=_.split(`
`),j=E.split(`
`);for(l=s=0;s<N.length&&!N[s].includes("DetermineComponentFrameRoot");)s++;for(;l<j.length&&!j[l].includes("DetermineComponentFrameRoot");)l++;if(s===N.length||l===j.length)for(s=N.length-1,l=j.length-1;1<=s&&0<=l&&N[s]!==j[l];)l--;for(;1<=s&&0<=l;s--,l--)if(N[s]!==j[l]){if(s!==1||l!==1)do if(s--,l--,0>l||N[s]!==j[l]){var at=`
`+N[s].replace(" at new "," at ");return t.displayName&&at.includes("<anonymous>")&&(at=at.replace("<anonymous>",t.displayName)),at}while(1<=s&&0<=l);break}}}finally{Ct=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?Xt(a):""}function Kt(t,n){switch(t.tag){case 26:case 27:case 5:return Xt(t.type);case 16:return Xt("Lazy");case 13:return t.child!==n&&n!==null?Xt("Suspense Fallback"):Xt("Suspense");case 19:return Xt("SuspenseList");case 0:case 15:return jt(t.type,!1);case 11:return jt(t.type.render,!1);case 1:return jt(t.type,!0);case 31:return Xt("Activity");case 30:return Xt("ViewTransition");default:return""}}function bt(t){try{var n="",a=null;do n+=Kt(t,a),a=t,t=t.return;while(t);return n}catch(s){return`
Error generating stack: `+s.message+`
`+s.stack}}var zt=Object.prototype.hasOwnProperty,ie=o.unstable_scheduleCallback,Zt=o.unstable_cancelCallback,It=o.unstable_shouldYield,fe=o.unstable_requestPaint,V=o.unstable_now,At=o.unstable_getCurrentPriorityLevel,Ut=o.unstable_ImmediatePriority,Vt=o.unstable_UserBlockingPriority,yt=o.unstable_NormalPriority,gt=o.unstable_LowPriority,Wt=o.unstable_IdlePriority,ue=o.log,ke=o.unstable_setDisableYieldValue,Ee=null,tn=null;function vn(t){if(typeof ue=="function"&&ke(t),tn&&typeof tn.setStrictMode=="function")try{tn.setStrictMode(Ee,t)}catch{}}var On=Math.clz32?Math.clz32:nu,la=Math.log,No=Math.LN2;function nu(t){return t>>>=0,t===0?32:31-(la(t)/No|0)|0}var Rs=256,ua=262144,Cs=4194304;function fi(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function ws(t,n,a){var s=t.pendingLanes;if(s===0)return 0;var l=0,c=t.suspendedLanes,_=t.pingedLanes;t=t.warmLanes;var E=s&134217727;return E!==0?(s=E&~c,s!==0?l=fi(s):(_&=E,_!==0?l=fi(_):a||(a=E&~t,a!==0&&(l=fi(a))))):(E=s&~c,E!==0?l=fi(E):_!==0?l=fi(_):a||(a=s&~t,a!==0&&(l=fi(a)))),l===0?0:n!==0&&n!==l&&(n&c)===0&&(c=l&-l,a=n&-n,c>=a||c===32&&(a&4194048)!==0)?n:l}function za(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function iu(t,n){(n&8)!==0&&(n|=n&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=n;0<a;){var s=31-On(a),l=1<<s;n|=t[s],a&=~l}return n}function mh(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function au(){var t=Cs;return Cs<<=1,(Cs&62914560)===0&&(Cs=4194304),t}function Lo(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function Ds(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function _h(t,n,a,s,l,c){var _=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var E=t.entanglements,N=t.expirationTimes,j=t.hiddenUpdates;for(a=_&~a;0<a;){var at=31-On(a),mt=1<<at;E[at]=0,N[at]=-1;var Y=j[at];if(Y!==null)for(j[at]=null,at=0;at<Y.length;at++){var et=Y[at];et!==null&&(et.lane&=-536870913)}a&=~mt}s!==0&&A(t,s,0),c!==0&&l===0&&t.tag!==0&&(t.suspendedLanes|=c&~(_&~n))}function A(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var s=31-On(n);t.entangledLanes|=n,t.entanglements[s]=t.entanglements[s]|1073741824|a&261930}function Z(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var s=31-On(a),l=1<<s;l&n|t[s]&n&&(t[s]|=n),a&=~l}}function lt(t,n){var a=n&-n;return a=(a&42)!==0?1:ut(a),(a&(t.suspendedLanes|n))!==0?0:a}function ut(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function J(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function Tt(){var t=qt.p;return t!==0?t:(t=window.event,t===void 0?32:zS(t.type))}function Bt(t,n){var a=qt.p;try{return qt.p=t,n()}finally{qt.p=a}}var Ft=Math.random().toString(36).slice(2),Dt="__reactFiber$"+Ft,kt="__reactProps$"+Ft,ne="__reactContainer$"+Ft,$t="__reactEvents$"+Ft,xe="__reactListeners$"+Ft,Pe="__reactHandles$"+Ft,Je="__reactResources$"+Ft,Ne="__reactMarker$"+Ft,we="__reactLoad$"+Ft;function te(t){delete t[Dt],delete t[kt],delete t[xe],delete t[Pe]}function Le(t){var n;if(n=t[Dt])return n;for(var a=t.parentNode;a;){if(n=a[ne]||a[Dt]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=_S(t);t!==null;){if(a=t[Dt])return a;t=_S(t)}return n}t=a,a=t.parentNode}return null}function ge(t){if(t=t[Dt]||t[ne]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function Sn(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(r(33))}function ei(t){var n=t[Je];return n||(n=t[Je]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function De(t){t[Ne]=!0}function Ia(t){t[we]=void 0}var Ze=new Set,Hn={};function cn(t,n){sn(t,n),sn(t+"Capture",n)}function sn(t,n){for(Hn[t]=n,t=0;t<n.length;t++)Ze.add(n[t])}var Pn=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Ar={},Gi={};function dA(t){return zt.call(Gi,t)?!0:zt.call(Ar,t)?!1:Pn.test(t)?Gi[t]=!0:(Ar[t]=!0,!1)}var Ue=!1;function B_(){var t=Ue;return Ue=!1,t}function su(t,n,a){if(dA(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var s=n.toLowerCase().slice(0,5);if(s!=="data-"&&s!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,a)}}function ru(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,a)}}function ca(t,n,a,s){if(s===null)t.removeAttribute(a);else{switch(typeof s){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,s)}}function ni(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function F_(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function pA(t,n,a){var s=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof s<"u"&&typeof s.get=="function"&&typeof s.set=="function"){var l=s.get,c=s.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return l.call(this)},set:function(_){a=""+_,c.call(this,_)}}),Object.defineProperty(t,n,{enumerable:s.enumerable}),{getValue:function(){return a},setValue:function(_){a=""+_},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function gh(t){if(!t._valueTracker){var n=F_(t)?"checked":"value";t._valueTracker=pA(t,n,""+t[n])}}function H_(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),s="";return t&&(s=F_(t)?t.checked?"true":"false":t.value),t=s,t!==a?(n.setValue(t),!0):!1}var mA=/[\n"\\]/g;function hi(t){return t.replace(mA,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function vh(t,n,a,s,l,c,_,E){t.name="",_!=null&&typeof _!="function"&&typeof _!="symbol"&&typeof _!="boolean"?t.type=_:t.removeAttribute("type"),n!=null?_==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+ni(n)):t.value!==""+ni(n)&&(t.value=""+ni(n)):_!=="submit"&&_!=="reset"||t.removeAttribute("value"),n!=null?_==="number"&&t.value==n?Sh(t,ni(t.value)):Sh(t,ni(n)):a!=null?Sh(t,ni(a)):s!=null&&t.removeAttribute("value"),l==null&&c!=null&&(t.defaultChecked=!!c),l!=null&&(t.checked=l&&typeof l!="function"&&typeof l!="symbol"),E!=null&&typeof E!="function"&&typeof E!="symbol"&&typeof E!="boolean"?t.name=""+ni(E):t.removeAttribute("name")}function G_(t,n,a,s,l,c,_,E){if(c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"&&(t.type=c),n!=null||a!=null){if(!(c!=="submit"&&c!=="reset"||n!=null)){gh(t);return}a=a!=null?""+ni(a):"",n=n!=null?""+ni(n):a,E||n===t.value||(t.value=n),t.defaultValue=n}s=s??l,s=typeof s!="function"&&typeof s!="symbol"&&!!s,t.checked=E?t.checked:!!s,t.defaultChecked=!!s,_!=null&&typeof _!="function"&&typeof _!="symbol"&&typeof _!="boolean"&&(t.name=_),gh(t)}function Sh(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function Rr(t,n,a,s){if(t=t.options,n){n={};for(var l=0;l<a.length;l++)n["$"+a[l]]=!0;for(a=0;a<t.length;a++)l=n.hasOwnProperty("$"+t[a].value),t[a].selected!==l&&(t[a].selected=l),l&&s&&(t[a].defaultSelected=!0)}else{for(a=""+ni(a),n=null,l=0;l<t.length;l++){if(t[l].value===a){t[l].selected=!0,s&&(t[l].defaultSelected=!0);return}n!==null||t[l].disabled||(n=t[l])}n!==null&&(n.selected=!0)}}function V_(t,n,a){if(n!=null&&(n=""+ni(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+ni(a):""}function X_(t,n,a,s){if(n==null){if(s!=null){if(a!=null)throw Error(r(92));if(Rt(s)){if(1<s.length)throw Error(r(93));s=s[0]}a=s}a==null&&(a=""),n=a}a=ni(n),t.defaultValue=a,s=t.textContent,s===a&&s!==""&&s!==null&&(t.value=s),gh(t)}function Cr(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var _A=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function k_(t,n,a){var s=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?s?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":s?t.setProperty(n,a):typeof a!="number"||a===0||_A.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function Y_(t,n,a){if(n!=null&&typeof n!="object")throw Error(r(62));if(t=t.style,a!=null){for(var s in a)!a.hasOwnProperty(s)||n!=null&&n.hasOwnProperty(s)||(s.indexOf("--")===0?t.setProperty(s,""):s==="float"?t.cssFloat="":t[s]="",Ue=!0);for(var l in n)s=n[l],n.hasOwnProperty(l)&&a[l]!==s&&(k_(t,l,s),Ue=!0)}else for(var c in n)n.hasOwnProperty(c)&&k_(t,c,n[c])}function xh(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var gA=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),vA=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function ou(t){return vA.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Vi(){}var yh=null;function Mh(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var wr=null,Dr=null;function q_(t){var n=ge(t);if(n&&(t=n.stateNode)){var a=t[kt]||null;t:switch(t=n.stateNode,n.type){case"input":if(vh(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+hi(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var s=a[n];if(s!==t&&s.form===t.form){var l=s[kt]||null;if(!l)throw Error(r(90));vh(s,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(n=0;n<a.length;n++)s=a[n],s.form===t.form&&H_(s)}break t;case"textarea":V_(t,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&Rr(t,!!a.multiple,n,!1)}}}var Eh=!1;function W_(t,n,a){if(Eh)return t(n,a);Eh=!0;try{var s=t(n);return s}finally{if(Eh=!1,(wr!==null||Dr!==null)&&(oc(),wr&&(n=wr,t=Dr,Dr=wr=null,q_(n),t)))for(n=0;n<t.length;n++)q_(t[n])}}function Oo(t,n){var a=t.stateNode;if(a===null)return null;var s=a[kt]||null;if(s===null)return null;a=s[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(s=!s.disabled)||(t=t.type,s=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!s;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(r(231,n,typeof a));return a}var fa=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Th=!1;if(fa)try{var Po={};Object.defineProperty(Po,"passive",{get:function(){Th=!0}}),window.addEventListener("test",Po,Po),window.removeEventListener("test",Po,Po)}catch{Th=!1}var Ba=null,bh=null,lu=null;function j_(){if(lu)return lu;var t,n=bh,a=n.length,s,l="value"in Ba?Ba.value:Ba.textContent,c=l.length;for(t=0;t<a&&n[t]===l[t];t++);var _=a-t;for(s=1;s<=_&&n[a-s]===l[c-s];s++);return lu=l.slice(t,1<s?1-s:void 0)}function uu(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function cu(){return!0}function Z_(){return!1}function Gn(t){function n(a,s,l,c,_){this._reactName=a,this._targetInst=l,this.type=s,this.nativeEvent=c,this.target=_,this.currentTarget=null;for(var E in t)t.hasOwnProperty(E)&&(a=t[E],this[E]=a?a(c):c[E]);return this.isDefaultPrevented=(c.defaultPrevented!=null?c.defaultPrevented:c.returnValue===!1)?cu:Z_,this.isPropagationStopped=Z_,this}return z(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=cu)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=cu)},persist:function(){},isPersistent:cu}),n}var Fa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},fu=Gn(Fa),zo=z({},Fa,{view:0,detail:0}),SA=Gn(zo),Ah,Rh,Io,hu=z({},zo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:wh,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Io&&(Io&&t.type==="mousemove"?(Ah=t.screenX-Io.screenX,Rh=t.screenY-Io.screenY):Rh=Ah=0,Io=t),Ah)},movementY:function(t){return"movementY"in t?t.movementY:Rh}}),K_=Gn(hu),xA=z({},hu,{dataTransfer:0}),yA=Gn(xA),MA=z({},zo,{relatedTarget:0}),Ch=Gn(MA),EA=z({},Fa,{animationName:0,elapsedTime:0,pseudoElement:0}),TA=Gn(EA),bA=z({},Fa,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),AA=Gn(bA),RA=z({},Fa,{data:0}),Q_=Gn(RA),CA={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},wA={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},DA={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function UA(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=DA[t])?!!n[t]:!1}function wh(){return UA}var NA=z({},zo,{key:function(t){if(t.key){var n=CA[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=uu(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?wA[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:wh,charCode:function(t){return t.type==="keypress"?uu(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?uu(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),LA=Gn(NA),OA=z({},hu,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),J_=Gn(OA),PA=z({},Fa,{submitter:0}),zA=Gn(PA),IA=z({},zo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:wh}),BA=Gn(IA),FA=z({},Fa,{propertyName:0,elapsedTime:0,pseudoElement:0}),HA=Gn(FA),GA=z({},hu,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),VA=Gn(GA),XA=z({},Fa,{newState:0,oldState:0,source:0}),kA=Gn(XA),YA=[9,13,27,32],Dh=fa&&"CompositionEvent"in window,Bo=null;fa&&"documentMode"in document&&(Bo=document.documentMode);var qA=fa&&"TextEvent"in window&&!Bo,$_=fa&&(!Dh||Bo&&8<Bo&&11>=Bo),tg=" ",eg=!1;function ng(t,n){switch(t){case"keyup":return YA.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function ig(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Ur=!1;function WA(t,n){switch(t){case"compositionend":return ig(n);case"keypress":return n.which!==32?null:(eg=!0,tg);case"textInput":return t=n.data,t===tg&&eg?null:t;default:return null}}function jA(t,n){if(Ur)return t==="compositionend"||!Dh&&ng(t,n)?(t=j_(),lu=bh=Ba=null,Ur=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return $_&&n.locale!=="ko"?null:n.data;default:return null}}var ZA={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function ag(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!ZA[t.type]:n==="textarea"}function sg(t,n,a,s){wr?Dr?Dr.push(s):Dr=[s]:wr=s,n=dc(n,"onChange"),0<n.length&&(a=new fu("onChange","change",null,a,s),t.push({event:a,listeners:n}))}var Fo=null,Ho=null;function KA(t){q0(t,0)}function du(t){var n=Sn(t);if(H_(n))return t}function rg(t,n){if(t==="change")return n}var og=!1;if(fa){var Uh;if(fa){var Nh="oninput"in document;if(!Nh){var lg=document.createElement("div");lg.setAttribute("oninput","return;"),Nh=typeof lg.oninput=="function"}Uh=Nh}else Uh=!1;og=Uh&&(!document.documentMode||9<document.documentMode)}function ug(){Fo&&(Fo.detachEvent("onpropertychange",cg),Ho=Fo=null)}function cg(t){if(t.propertyName==="value"&&du(Ho)){var n=[];sg(n,Ho,t,Mh(t)),W_(KA,n)}}function QA(t,n,a){t==="focusin"?(ug(),Fo=n,Ho=a,Fo.attachEvent("onpropertychange",cg)):t==="focusout"&&ug()}function JA(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return du(Ho)}function $A(t,n){if(t==="click")return du(n)}function t1(t,n){if(t==="input"||t==="change")return du(n)}function e1(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var ii=typeof Object.is=="function"?Object.is:e1;function Go(t,n){if(ii(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),s=Object.keys(n);if(a.length!==s.length)return!1;for(s=0;s<a.length;s++){var l=a[s];if(!zt.call(n,l)||!ii(t[l],n[l]))return!1}return!0}function Lh(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function fg(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function hg(t,n){var a=fg(t);t=0;for(var s;a;){if(a.nodeType===3){if(s=t+a.textContent.length,t<=n&&s>=n)return{node:a,offset:n-t};t=s}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=fg(a)}}function dg(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?dg(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function pg(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=Lh(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=Lh(t.document)}return n}function Oh(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var n1=fa&&"documentMode"in document&&11>=document.documentMode,Nr=null,Ph=null,Vo=null,zh=!1;function mg(t,n,a){var s=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;zh||Nr==null||Nr!==Lh(s)||(s=Nr,"selectionStart"in s&&Oh(s)?s={start:s.selectionStart,end:s.selectionEnd}:(s=(s.ownerDocument&&s.ownerDocument.defaultView||window).getSelection(),s={anchorNode:s.anchorNode,anchorOffset:s.anchorOffset,focusNode:s.focusNode,focusOffset:s.focusOffset}),Vo&&Go(Vo,s)||(Vo=s,s=dc(Ph,"onSelect"),0<s.length&&(n=new fu("onSelect","select",null,n,a),t.push({event:n,listeners:s}),n.target=Nr)))}function Us(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var Lr={animationend:Us("Animation","AnimationEnd"),animationiteration:Us("Animation","AnimationIteration"),animationstart:Us("Animation","AnimationStart"),transitionrun:Us("Transition","TransitionRun"),transitionstart:Us("Transition","TransitionStart"),transitioncancel:Us("Transition","TransitionCancel"),transitionend:Us("Transition","TransitionEnd")},Ih={},_g={};fa&&(_g=document.createElement("div").style,"AnimationEvent"in window||(delete Lr.animationend.animation,delete Lr.animationiteration.animation,delete Lr.animationstart.animation),"TransitionEvent"in window||delete Lr.transitionend.transition);function Ns(t){if(Ih[t])return Ih[t];if(!Lr[t])return t;var n=Lr[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in _g)return Ih[t]=n[a];return t}var gg=Ns("animationend"),vg=Ns("animationiteration"),Sg=Ns("animationstart"),i1=Ns("transitionrun"),a1=Ns("transitionstart"),s1=Ns("transitioncancel"),xg=Ns("transitionend"),yg=new Map,Bh="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Bh.push("scrollEnd");function Ci(t,n){yg.set(t,n),cn(n,[t])}var r1=0;function ha(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=Ni.identifierPrefix;var a=r1++;return t="_"+t+"t_"+a.toString(32)+"_",n.autoName=t}function Mg(t){if(t==null||typeof t=="string")return t;var n=null,a=$r;if(a!==null)for(var s=0;s<a.length;s++){var l=t[a[s]];if(l!=null){if(l==="none")return"none";n=n==null?l:n+(" "+l)}}return n??t.default}function da(t,n){return t=Mg(t),n=Mg(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var pu=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},di=[],Or=0,Fh=0;function mu(){for(var t=Or,n=Fh=Or=0;n<t;){var a=di[n];di[n++]=null;var s=di[n];di[n++]=null;var l=di[n];di[n++]=null;var c=di[n];if(di[n++]=null,s!==null&&l!==null){var _=s.pending;_===null?l.next=l:(l.next=_.next,_.next=l),s.pending=l}c!==0&&Eg(a,l,c)}}function _u(t,n,a,s){di[Or++]=t,di[Or++]=n,di[Or++]=a,di[Or++]=s,Fh|=s,t.lanes|=s,t=t.alternate,t!==null&&(t.lanes|=s)}function Hh(t,n,a,s){return _u(t,n,a,s),gu(t)}function Ls(t,n){return _u(t,null,null,n),gu(t)}function Eg(t,n,a){t.lanes|=a;var s=t.alternate;s!==null&&(s.lanes|=a);for(var l=!1,c=t.return;c!==null;)c.childLanes|=a,s=c.alternate,s!==null&&(s.childLanes|=a),c.tag===22&&(t=c.stateNode,t===null||t._visibility&1||(l=!0)),t=c,c=c.return;return t.tag===3?(c=t.stateNode,l&&n!==null&&(l=31-On(a),t=c.hiddenUpdates,s=t[l],s===null?t[l]=[n]:s.push(n),n.lane=a|536870912),c):null}function gu(t){if(50<cl)throw cl=0,rc=null,Error(r(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var Pr={};function o1(t,n,a,s){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=s,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function jn(t,n,a,s){return new o1(t,n,a,s)}function Gh(t){return t=t.prototype,!(!t||!t.isReactComponent)}function pa(t,n){var a=t.alternate;return a===null?(a=jn(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function Tg(t,n){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function vu(t,n,a,s,l,c){var _=0;if(s=t,typeof s=="function")Gh(s)&&(_=1);else if(typeof s=="string")_=PR(t,a,Ht.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(s){case wt:return t=jn(31,a,n,l),t.elementType=wt,t.lanes=c,t;case X:return Os(a.children,l,c,n);case rt:_=8,l|=24;break;case ct:return t=jn(12,a,n,l|2),t.elementType=ct,t.lanes=c,t;case ot:return t=jn(13,a,n,l),t.elementType=ot,t.lanes=c,t;case k:return t=jn(19,a,n,l),t.elementType=k,t.lanes=c,t;case ee:case I:return t=l|32,t=jn(30,a,n,t),t.elementType=I,t.lanes=c,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof s=="object"&&s!==null)switch(s.$$typeof){case it:_=10;break t;case K:_=9;break t;case F:_=11;break t;case _t:_=14;break t;case vt:_=16,s=null;break t}_=29,a=Error(r(130,t===null?"null":typeof t,"")),s=null}return n=jn(_,a,n,l),n.elementType=t,n.type=s,n.lanes=c,n}function Os(t,n,a,s){return t=jn(7,t,s,n),t.lanes=a,t}function Vh(t,n,a){return t=jn(6,t,null,n),t.lanes=a,t}function bg(t){var n=jn(18,null,null,0);return n.stateNode=t,n}function Xh(t,n,a){return n=jn(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var Ag=new WeakMap;function pi(t,n){if(typeof t=="object"&&t!==null){var a=Ag.get(t);return a!==void 0?a:(n={value:t,source:n,stack:bt(n)},Ag.set(t,n),n)}return{value:t,source:n,stack:bt(n)}}var zr=[],Ir=0,Su=null,Xo=0,mi=[],_i=0,Ha=null,Xi=1,ki="";function ma(t,n){zr[Ir++]=Xo,zr[Ir++]=Su,Su=t,Xo=n}function Rg(t,n,a){mi[_i++]=Xi,mi[_i++]=ki,mi[_i++]=Ha,Ha=t;var s=Xi;t=ki;var l=32-On(s)-1;s&=~(1<<l),a+=1;var c=32-On(n)+l;if(30<c){var _=l-l%5;c=(s&(1<<_)-1).toString(32),s>>=_,l-=_,Xi=1<<32-On(n)+l|a<<l|s,ki=c+t}else Xi=1<<c|a<<l|s,ki=t}function xu(t){t.return!==null&&(ma(t,1),Rg(t,1,0))}function kh(t){for(;t===Su;)Su=zr[--Ir],zr[Ir]=null,Xo=zr[--Ir],zr[Ir]=null;for(;t===Ha;)Ha=mi[--_i],mi[_i]=null,ki=mi[--_i],mi[_i]=null,Xi=mi[--_i],mi[_i]=null}function Cg(t,n){mi[_i++]=Xi,mi[_i++]=ki,mi[_i++]=Ha,Xi=n.id,ki=n.overflow,Ha=t}var Mn=null,Ke=null,ve=!1,Ga=null,gi=!1,Yh=Error(r(519));function Va(t){var n=Error(r(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw ko(pi(n,t)),Yh}function wg(t){var n=t.stateNode,a=t.type,s=t.memoizedProps;switch(n[Dt]=t,n[kt]=s,a){case"dialog":Me("cancel",n),Me("close",n);break;case"iframe":case"object":case"embed":Me("load",n);break;case"video":case"audio":for(a=0;a<hl.length;a++)Me(hl[a],n);break;case"source":Me("error",n);break;case"img":case"image":case"link":Me("error",n),Me("load",n);break;case"details":Me("toggle",n);break;case"input":Me("invalid",n),G_(n,s.value,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name,!0);break;case"select":Me("invalid",n);break;case"textarea":Me("invalid",n),X_(n,s.value,s.defaultValue,s.children)}a=s.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||s.suppressHydrationWarning===!0||K0(n.textContent,a)?(s.popover!=null&&(Me("beforetoggle",n),Me("toggle",n)),s.onScroll!=null&&Me("scroll",n),s.onScrollEnd!=null&&Me("scrollend",n),s.onClick!=null&&(n.onclick=Vi),n=!0):n=!1,n||Va(t,!0)}function yu(t){for(Mn=t.return;Mn;)switch(Mn.tag){case 5:case 31:case 13:gi=!1;return;case 27:case 3:gi=!0;return;default:Mn=Mn.return}}function Br(t){if(t!==Mn)return!1;if(!ve)return yu(t),ve=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||yp(t.type,t.memoizedProps)),a=!a),a&&Ke&&Va(t),yu(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));Ke=mS(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));Ke=mS(t)}else n===27?(n=Ke,as(t.type)?(t=Dp,Dp=null,Ke=t):Ke=n):Ke=Mn?Si(t.stateNode.nextSibling):null;return!0}function Ps(){Ke=Mn=null,ve=!1}function qh(){var t=Ga;return t!==null&&(Qn===null?Qn=t:Qn.push.apply(Qn,t),Ga=null),t}function ko(t){Ga===null?Ga=[t]:Ga.push(t)}var Wh=Qt(null),zs=null,_a=null;function Xa(t,n,a){ae(Wh,n._currentValue),n._currentValue=a}function ga(t){t._currentValue=Wh.current,Ot(Wh)}function Mu(t,n,a){for(;t!==null;){var s=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,s!==null&&(s.childLanes|=n)):s!==null&&(s.childLanes&n)!==n&&(s.childLanes|=n),t===a)break;t=t.return}}function jh(t,n,a,s){var l=t.child;for(l!==null&&(l.return=t);l!==null;){var c=l.dependencies;if(c!==null){var _=l.child;c=c.firstContext;t:for(;c!==null;){var E=c;c=l;for(var N=0;N<n.length;N++)if(E.context===n[N]){c.lanes|=a,E=c.alternate,E!==null&&(E.lanes|=a),Mu(c.return,a,t),s||(_=null);break t}c=E.next}}else if(l.tag===18){if(_=l.return,_===null)throw Error(r(341));_.lanes|=a,c=_.alternate,c!==null&&(c.lanes|=a),Mu(_,a,t),_=null}else l.tag===13&&l.memoizedState!==null&&l.memoizedState.dehydrated===null?(l.lanes|=a,_=l.alternate,_!==null&&(_.lanes|=a),Mu(l.return,a,t),_=l.child,_=_!==null?_.sibling:null):_=l.child;if(_!==null)_.return=l;else for(_=l;_!==null;){if(_===t){_=null;break}if(l=_.sibling,l!==null){l.return=_.return,_=l;break}_=_.return}l=_}}function Is(t,n,a,s){t=null;for(var l=n,c=!1;l!==null;){if(!c){if((l.flags&524288)!==0)c=!0;else if((l.flags&262144)!==0)break}if(l.tag===10){var _=l.alternate;if(_===null)throw Error(r(387));if(_=_.memoizedProps,_!==null){var E=l.type;ii(l.pendingProps.value,_.value)||(t!==null?t.push(E):t=[E])}}else if(l===je.current){if(_=l.alternate,_===null)throw Error(r(387));_.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(t!==null?t.push(uo):t=[uo])}l=l.return}return t!==null&&jh(n,t,a,s),n.flags|=262144,t!==null}function Eu(t){for(t=t.firstContext;t!==null;){if(!ii(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Bs(t){zs=t,_a=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Rn(t){return Dg(zs,t)}function Tu(t,n){return zs===null&&Bs(t),Dg(t,n)}function Dg(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},_a===null){if(t===null)throw Error(r(308));_a=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else _a=_a.next=n;return a}var l1=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,s){t.push(s)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},u1=o.unstable_scheduleCallback,c1=o.unstable_NormalPriority,fn={$$typeof:it,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Zh(){return{controller:new l1,data:new Map,refCount:0}}function Yo(t){t.refCount--,t.refCount===0&&u1(c1,function(){t.controller.abort()})}function Ug(t,n){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<n.length;t++){var s=n[t];a.indexOf(s)===-1&&a.push(s)}}}var qo=null;function f1(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var Wo=null,Kh=0,Fs=0,Fr=null;function h1(t,n){if(Wo===null){var a=Wo=[];Kh=0,Fs=hp(),Fr={status:"pending",value:void 0,then:function(s){a.push(s)}}}return Kh++,n.then(Ng,Ng),n}function Ng(){if(--Kh===0&&(qo=null,Wo!==null)){Fr!==null&&(Fr.status="fulfilled");var t=Wo;Wo=null,Fs=0,Fr=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function d1(t,n){var a=[],s={status:"pending",value:null,reason:null,then:function(l){a.push(l)}};return t.then(function(){s.status="fulfilled",s.value=n;for(var l=0;l<a.length;l++)(0,a[l])(n)},function(l){for(s.status="rejected",s.reason=l,l=0;l<a.length;l++)(0,a[l])(void 0)}),s}var Lg=Et.S;Et.S=function(t,n){if(b0=V(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&h1(t,n),qo!==null)for(var a=io;a!==null;)Ug(a,qo),a=a.next;if(a=t.types,a!==null){for(var s=io;s!==null;)Ug(s,a),s=s.next;if(Fs!==0){s=qo,s===null&&(s=qo=[]);for(var l=0;l<a.length;l++){var c=a[l];s.indexOf(c)===-1&&s.push(c)}}}Lg!==null&&Lg(t,n)};var Hs=Qt(null);function Qh(){var t=Hs.current;return t!==null?t:We.pooledCache}function bu(t,n){n===null?ae(Hs,Hs.current):ae(Hs,n.pool)}function Og(){var t=Qh();return t===null?null:{parent:fn._currentValue,pool:t}}var Hr=Error(r(460)),Jh=Error(r(474)),Au=Error(r(542)),Ru={then:function(){}};function Pg(t){return t=t.status,t==="fulfilled"||t==="rejected"}function zg(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(Vi,Vi),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,Bg(t),t===void 0&&!("reason"in n)?Error(r(600)):t;default:if(typeof n.status=="string")n.then(Vi,Vi);else{if(t=We,t!==null&&100<t.shellSuspendCounter)throw Error(r(482));t=n,t.status="pending",t.then(function(s){if(n.status==="pending"){var l=n;l.status="fulfilled",l.value=s}},function(s){if(n.status==="pending"){var l=n;l.status="rejected",l.reason=s}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,Bg(t),t}throw Vs=n,Hr}}function Gs(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Vs=a,Hr):a}}var Vs=null;function Ig(){if(Vs===null)throw Error(r(459));var t=Vs;return Vs=null,t}function Bg(t){if(t===Hr||t===Au)throw Error(r(483))}var Gr=null,jo=0;function Cu(t){var n=jo;return jo+=1,Gr===null&&(Gr=[]),zg(Gr,t,n)}function ka(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function wu(t,n){throw n.$$typeof===q?Error(r(525)):(t=Object.prototype.toString.call(n),Error(r(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function Fg(t){function n(W,H){if(t){var $=W.deletions;$===null?(W.deletions=[H],W.flags|=16):$.push(H)}}function a(W,H){if(!t)return null;for(;H!==null;)n(W,H),H=H.sibling;return null}function s(W){for(var H=new Map;W!==null;)W.key===null?H.set(W.index,W):H.set(W.key,W),W=W.sibling;return H}function l(W,H){return W=pa(W,H),W.index=0,W.sibling=null,W}function c(W,H,$){return W.index=$,t?($=W.alternate,$!==null?($=$.index,$<H?(W.flags|=2,H):$):(W.flags|=134217730,H)):(W.flags|=1048576,H)}function _(W){return t&&W.alternate===null&&(W.flags|=134217730),W}function E(W,H,$,dt){return H===null||H.tag!==6?(H=Vh($,W.mode,dt),H.return=W,H):(H=l(H,$),H.return=W,H)}function N(W,H,$,dt){var Gt=$.type;return Gt===X?(W=at(W,H,$.props.children,dt,$.key),ka(W,$),W):H!==null&&(H.elementType===Gt||typeof Gt=="object"&&Gt!==null&&Gt.$$typeof===vt&&Gs(Gt)===H.type)?(H=l(H,$.props),ka(H,$),H.return=W,H):(H=vu($.type,$.key,$.props,null,W.mode,dt),ka(H,$),H.return=W,H)}function j(W,H,$,dt){return H===null||H.tag!==4||H.stateNode.containerInfo!==$.containerInfo||H.stateNode.implementation!==$.implementation?(H=Xh($,W.mode,dt),H.return=W,H):(H=l(H,$.children||[]),H.return=W,H)}function at(W,H,$,dt,Gt){return H===null||H.tag!==7?(H=Os($,W.mode,dt,Gt),H.return=W,H):(H=l(H,$),H.return=W,H)}function mt(W,H,$){if(typeof H=="string"&&H!==""||typeof H=="number"||typeof H=="bigint")return H=Vh(""+H,W.mode,$),H.return=W,H;if(typeof H=="object"&&H!==null){switch(H.$$typeof){case D:return $=vu(H.type,H.key,H.props,null,W.mode,$),ka($,H),$.return=W,$;case w:return H=Xh(H,W.mode,$),H.return=W,H;case vt:return H=Gs(H),mt(W,H,$)}if(Rt(H)||st(H))return H=Os(H,W.mode,$,null),H.return=W,H;if(typeof H.then=="function")return mt(W,Cu(H),$);if(H.$$typeof===it)return mt(W,Tu(W,H),$);wu(W,H)}return null}function Y(W,H,$,dt){var Gt=H!==null?H.key:null;if(typeof $=="string"&&$!==""||typeof $=="number"||typeof $=="bigint")return Gt!==null?null:E(W,H,""+$,dt);if(typeof $=="object"&&$!==null){switch($.$$typeof){case D:return $.key===Gt?N(W,H,$,dt):null;case w:return $.key===Gt?j(W,H,$,dt):null;case vt:return $=Gs($),Y(W,H,$,dt)}if(Rt($)||st($))return Gt!==null?null:at(W,H,$,dt,null);if(typeof $.then=="function")return Y(W,H,Cu($),dt);if($.$$typeof===it)return Y(W,H,Tu(W,$),dt);wu(W,$)}return null}function et(W,H,$,dt,Gt){if(typeof dt=="string"&&dt!==""||typeof dt=="number"||typeof dt=="bigint")return W=W.get($)||null,E(H,W,""+dt,Gt);if(typeof dt=="object"&&dt!==null){switch(dt.$$typeof){case D:return W=W.get(dt.key===null?$:dt.key)||null,N(H,W,dt,Gt);case w:return W=W.get(dt.key===null?$:dt.key)||null,j(H,W,dt,Gt);case vt:return dt=Gs(dt),et(W,H,$,dt,Gt)}if(Rt(dt)||st(dt))return W=W.get($)||null,at(H,W,dt,Gt,null);if(typeof dt.then=="function")return et(W,H,$,Cu(dt),Gt);if(dt.$$typeof===it)return et(W,H,$,Tu(H,dt),Gt);wu(H,dt)}return null}function Nt(W,H,$,dt){for(var Gt=null,be=null,Jt=H,se=H=0,pn=null;Jt!==null&&se<$.length;se++){Jt.index>se?(pn=Jt,Jt=null):pn=Jt.sibling;var Ae=Y(W,Jt,$[se],dt);if(Ae===null){Jt===null&&(Jt=pn);break}t&&Jt&&Ae.alternate===null&&n(W,Jt),H=c(Ae,H,se),be===null?Gt=Ae:be.sibling=Ae,be=Ae,Jt=pn}if(se===$.length)return a(W,Jt),ve&&ma(W,se),Gt;if(Jt===null){for(;se<$.length;se++)Jt=mt(W,$[se],dt),Jt!==null&&(H=c(Jt,H,se),be===null?Gt=Jt:be.sibling=Jt,be=Jt);return ve&&ma(W,se),Gt}for(Jt=s(Jt);se<$.length;se++)pn=et(Jt,W,se,$[se],dt),pn!==null&&(t&&(Ae=pn.alternate,Ae!==null&&Jt.delete(Ae.key===null?se:Ae.key)),H=c(pn,H,se),be===null?Gt=pn:be.sibling=pn,be=pn);return t&&Jt.forEach(function(us){return n(W,us)}),ve&&ma(W,se),Gt}function Yt(W,H,$,dt){if($==null)throw Error(r(151));for(var Gt=null,be=null,Jt=H,se=H=0,pn=null,Ae=$.next();Jt!==null&&!Ae.done;se++,Ae=$.next()){Jt.index>se?(pn=Jt,Jt=null):pn=Jt.sibling;var us=Y(W,Jt,Ae.value,dt);if(us===null){Jt===null&&(Jt=pn);break}t&&Jt&&us.alternate===null&&n(W,Jt),H=c(us,H,se),be===null?Gt=us:be.sibling=us,be=us,Jt=pn}if(Ae.done)return a(W,Jt),ve&&ma(W,se),Gt;if(Jt===null){for(;!Ae.done;se++,Ae=$.next())Ae=mt(W,Ae.value,dt),Ae!==null&&(H=c(Ae,H,se),be===null?Gt=Ae:be.sibling=Ae,be=Ae);return ve&&ma(W,se),Gt}for(Jt=s(Jt);!Ae.done;se++,Ae=$.next())Ae=et(Jt,W,se,Ae.value,dt),Ae!==null&&(t&&(pn=Ae.alternate,pn!==null&&Jt.delete(pn.key===null?se:pn.key)),H=c(Ae,H,se),be===null?Gt=Ae:be.sibling=Ae,be=Ae);return t&&Jt.forEach(function(WR){return n(W,WR)}),ve&&ma(W,se),Gt}function de(W,H,$,dt){if(typeof $=="object"&&$!==null&&$.type===X&&$.key===null&&$.props.ref===void 0&&($=$.props.children),typeof $=="object"&&$!==null){switch($.$$typeof){case D:t:{for(var Gt=$.key;H!==null;){if(H.key===Gt){if(Gt=$.type,Gt===X){if(H.tag===7){a(W,H.sibling),dt=l(H,$.props.children),ka(dt,$),dt.return=W,W=dt;break t}}else if(H.elementType===Gt||typeof Gt=="object"&&Gt!==null&&Gt.$$typeof===vt&&Gs(Gt)===H.type){a(W,H.sibling),dt=l(H,$.props),ka(dt,$),dt.return=W,W=dt;break t}a(W,H);break}else n(W,H);H=H.sibling}$.type===X?(dt=Os($.props.children,W.mode,dt,$.key),ka(dt,$),dt.return=W,W=dt):(dt=vu($.type,$.key,$.props,null,W.mode,dt),ka(dt,$),dt.return=W,W=dt)}return _(W);case w:t:{for(Gt=$.key;H!==null;){if(H.key===Gt)if(H.tag===4&&H.stateNode.containerInfo===$.containerInfo&&H.stateNode.implementation===$.implementation){a(W,H.sibling),dt=l(H,$.children||[]),dt.return=W,W=dt;break t}else{a(W,H);break}else n(W,H);H=H.sibling}dt=Xh($,W.mode,dt),dt.return=W,W=dt}return _(W);case vt:return $=Gs($),de(W,H,$,dt)}if(Rt($))return Nt(W,H,$,dt);if(st($)){if(Gt=st($),typeof Gt!="function")throw Error(r(150));return $=Gt.call($),Yt(W,H,$,dt)}if(typeof $.then=="function")return de(W,H,Cu($),dt);if($.$$typeof===it)return de(W,H,Tu(W,$),dt);wu(W,$)}return typeof $=="string"&&$!==""||typeof $=="number"||typeof $=="bigint"?($=""+$,H!==null&&H.tag===6?(a(W,H.sibling),dt=l(H,$),dt.return=W,W=dt):(a(W,H),dt=Vh($,W.mode,dt),dt.return=W,W=dt),_(W)):a(W,H)}return function(W,H,$,dt){try{jo=0;var Gt=de(W,H,$,dt);return Gr=null,Gt}catch(Jt){if(Jt===Hr||Jt===Au)throw Jt;var be=jn(29,Jt,null,W.mode);return be.lanes=dt,be.return=W,be}}}var Xs=Fg(!0),Hg=Fg(!1),Ya=!1;function $h(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function td(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function qa(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Wa(t,n,a){var s=t.updateQueue;if(s===null)return null;if(s=s.shared,(Oe&2)!==0){var l=s.pending;return l===null?n.next=n:(n.next=l.next,l.next=n),s.pending=n,n=gu(t),Eg(t,null,a),n}return _u(t,s,n,a),gu(t)}function Zo(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var s=n.lanes;s&=t.pendingLanes,a|=s,n.lanes=a,Z(t,a)}}function ed(t,n){var a=t.updateQueue,s=t.alternate;if(s!==null&&(s=s.updateQueue,a===s)){var l=null,c=null;if(a=a.firstBaseUpdate,a!==null){do{var _={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};c===null?l=c=_:c=c.next=_,a=a.next}while(a!==null);c===null?l=c=n:c=c.next=n}else l=c=n;a={baseState:s.baseState,firstBaseUpdate:l,lastBaseUpdate:c,shared:s.shared,callbacks:s.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var nd=!1;function Ko(){if(nd){var t=Fr;if(t!==null)throw t}}function Qo(t,n,a,s){nd=!1;var l=t.updateQueue;Ya=!1;var c=l.firstBaseUpdate,_=l.lastBaseUpdate,E=l.shared.pending;if(E!==null){l.shared.pending=null;var N=E,j=N.next;N.next=null,_===null?c=j:_.next=j,_=N;var at=t.alternate;at!==null&&(at=at.updateQueue,E=at.lastBaseUpdate,E!==_&&(E===null?at.firstBaseUpdate=j:E.next=j,at.lastBaseUpdate=N))}if(c!==null){var mt=l.baseState;_=0,at=j=N=null,E=c;do{var Y=E.lane&-536870913,et=Y!==E.lane;if(et?(Te&Y)===Y:(s&Y)===Y){Y!==0&&Y===Fs&&(nd=!0),at!==null&&(at=at.next={lane:0,tag:E.tag,payload:E.payload,callback:null,next:null});t:{var Nt=t,Yt=E;Y=n;var de=a;switch(Yt.tag){case 1:if(Nt=Yt.payload,typeof Nt=="function"){mt=Nt.call(de,mt,Y);break t}mt=Nt;break t;case 3:Nt.flags=Nt.flags&-65537|128;case 0:if(Nt=Yt.payload,Y=typeof Nt=="function"?Nt.call(de,mt,Y):Nt,Y==null)break t;mt=z({},mt,Y);break t;case 2:Ya=!0}}Y=E.callback,Y!==null&&(t.flags|=64,et&&(t.flags|=8192),et=l.callbacks,et===null?l.callbacks=[Y]:et.push(Y))}else et={lane:Y,tag:E.tag,payload:E.payload,callback:E.callback,next:null},at===null?(j=at=et,N=mt):at=at.next=et,_|=Y;if(E=E.next,E===null){if(E=l.shared.pending,E===null)break;et=E,E=et.next,et.next=null,l.lastBaseUpdate=et,l.shared.pending=null}}while(!0);at===null&&(N=mt),l.baseState=N,l.firstBaseUpdate=j,l.lastBaseUpdate=at,c===null&&(l.shared.lanes=0),ts|=_,t.lanes=_,t.memoizedState=mt}}function Gg(t,n){if(typeof t!="function")throw Error(r(191,t));t.call(n)}function Vg(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)Gg(a[t],n)}var ja=Qt(null),Du=Qt(0);function Xg(t,n){t=Ma,ae(Du,t),ae(ja,n),Ma=t|n.baseLanes}function id(){ae(Du,Ma),ae(ja,ja.current)}function ad(){Ma=Du.current,Ot(ja),Ot(Du)}var Cn=Qt(null),zn=null;function Za(t){var n=t.alternate;ae(wn,wn.current&1),ae(Cn,t),zn===null&&(n===null||ja.current!==null||n.memoizedState!==null)&&(zn=t)}function sd(t){ae(wn,wn.current),ae(Cn,t),zn===null&&(zn=t)}function kg(t){t.tag===22?(ae(wn,wn.current),ae(Cn,t),zn===null&&(zn=t)):Ka()}function Ka(){ae(wn,wn.current),ae(Cn,Cn.current)}function ai(t){Ot(Cn),zn===t&&(zn=null),Ot(wn)}var wn=Qt(0);function Jo(t,n){ae(Cn,Cn.current),ae(wn,n)}function rd(t){Ot(wn),Ot(Cn),zn===t&&(zn=null)}function Uu(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||Cp(a)||wp(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var va=0,he=null,Ye=null,hn=null,Nu=!1,Vr=!1,ks=!1,Lu=0,$o=0,Xr=null,p1=0;function rn(){throw Error(r(321))}function od(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!ii(t[a],n[a]))return!1;return!0}function ld(t,n,a,s,l,c){return va=c,he=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,Et.H=t===null||t.memoizedState===null?Rv:Cv,ks=!1,c=a(s,l),ks=!1,Vr&&(c=qg(n,a,s,l)),Yg(t),c}function Yg(t){Et.H=Hu;var n=Ye!==null&&Ye.next!==null;if(va=0,hn=Ye=he=null,Nu=!1,$o=0,Xr=null,n)throw Error(r(300));t===null||dn||(t=t.dependencies,t!==null&&Eu(t)&&(dn=!0))}function qg(t,n,a,s){he=t;var l=0;do{if(Vr&&(Xr=null),$o=0,Vr=!1,25<=l)throw Error(r(301));if(l+=1,hn=Ye=null,t.updateQueue!=null){var c=t.updateQueue;c.lastEffect=null,c.events=null,c.stores=null,c.memoCache!=null&&(c.memoCache.index=0)}Et.H=M1,c=n(a,s)}while(Vr);return c}function m1(){var t=Et.H,n=t.useState()[0];return n=typeof n.then=="function"?tl(n):n,t=t.useState()[0],(Ye!==null?Ye.memoizedState:null)!==t&&(he.flags|=1024),n}function ud(){var t=Lu!==0;return Lu=0,t}function cd(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function fd(t){if(Nu){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}Nu=!1}va=0,hn=Ye=he=null,Vr=!1,$o=Lu=0,Xr=null}function Vn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return hn===null?he.memoizedState=hn=t:hn=hn.next=t,hn}function ln(){if(Ye===null){var t=he.alternate;t=t!==null?t.memoizedState:null}else t=Ye.next;var n=hn===null?he.memoizedState:hn.next;if(n!==null)hn=n,Ye=t;else{if(t===null)throw he.alternate===null?Error(r(467)):Error(r(310));Ye=t,t={memoizedState:Ye.memoizedState,baseState:Ye.baseState,baseQueue:Ye.baseQueue,queue:Ye.queue,next:null},hn===null?he.memoizedState=hn=t:hn=hn.next=t}return hn}function Ou(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function tl(t){var n=$o;return $o+=1,Xr===null&&(Xr=[]),t=zg(Xr,t,n),n=he,(hn===null?n.memoizedState:hn.next)===null&&(n=n.alternate,Et.H=n===null||n.memoizedState===null?Rv:Cv),t}function Pu(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return tl(t);if(t.$$typeof===ft)return;if(t.$$typeof===it)return Rn(t)}throw Error(r(438,String(t)))}function hd(t){var n=null,a=he.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var s=he.alternate;s!==null&&(s=s.updateQueue,s!==null&&(s=s.memoCache,s!=null&&(n={data:s.data.map(function(l){return l.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=Ou(),he.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),s=0;s<t;s++)a[s]=_e;return n.index++,a}function Sa(t,n){return typeof n=="function"?n(t):n}function zu(t){var n=ln();return dd(n,Ye,t)}function dd(t,n,a){var s=t.queue;if(s===null)throw Error(r(311));s.lastRenderedReducer=a;var l=t.baseQueue,c=s.pending;if(c!==null){if(l!==null){var _=l.next;l.next=c.next,c.next=_}n.baseQueue=l=c,s.pending=null}if(c=t.baseState,l===null)t.memoizedState=c;else{n=l.next;var E=_=null,N=null,j=n,at=!1;do{var mt=j.lane&-536870913;if(mt!==j.lane?(Te&mt)===mt:(va&mt)===mt){var Y=j.revertLane;if(Y===0)N!==null&&(N=N.next={lane:0,revertLane:0,gesture:null,action:j.action,hasEagerState:j.hasEagerState,eagerState:j.eagerState,next:null}),mt===Fs&&(at=!0);else if((va&Y)===Y){j=j.next,Y===Fs&&(at=!0);continue}else mt={lane:0,revertLane:j.revertLane,gesture:null,action:j.action,hasEagerState:j.hasEagerState,eagerState:j.eagerState,next:null},N===null?(E=N=mt,_=c):N=N.next=mt,he.lanes|=Y,ts|=Y;mt=j.action,ks&&a(c,mt),c=j.hasEagerState?j.eagerState:a(c,mt)}else Y={lane:mt,revertLane:j.revertLane,gesture:j.gesture,action:j.action,hasEagerState:j.hasEagerState,eagerState:j.eagerState,next:null},N===null?(E=N=Y,_=c):N=N.next=Y,he.lanes|=mt,ts|=mt;j=j.next}while(j!==null&&j!==n);if(N===null?_=c:N.next=E,!ii(c,t.memoizedState)&&(dn=!0,at&&(a=Fr,a!==null)))throw a;t.memoizedState=c,t.baseState=_,t.baseQueue=N,s.lastRenderedState=c}return l===null&&(s.lanes=0),[t.memoizedState,s.dispatch]}function pd(t){var n=ln(),a=n.queue;if(a===null)throw Error(r(311));a.lastRenderedReducer=t;var s=a.dispatch,l=a.pending,c=n.memoizedState;if(l!==null){a.pending=null;var _=l=l.next;do c=t(c,_.action),_=_.next;while(_!==l);ii(c,n.memoizedState)||(dn=!0),n.memoizedState=c,n.baseQueue===null&&(n.baseState=c),a.lastRenderedState=c}return[c,s]}function Wg(t,n,a){var s=he,l=ln(),c=ve;if(c){if(a===void 0)throw Error(r(407));a=a()}else a=n();var _=!ii((Ye||l).memoizedState,a);if(_&&(l.memoizedState=a,dn=!0),l=l.queue,gd(Kg.bind(null,s,l,t),[t]),t=l.getSnapshot!==n||_||hn!==null&&(hn.memoizedState.tag&1)!==0,kr(t?9:8,{destroy:void 0},Zg.bind(null,s,l,a,n),null),t){if(s.flags|=2048,We===null)throw Error(r(349));c||(va&127)!==0||jg(s,n,a)}return a}function jg(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=he.updateQueue,n===null?(n=Ou(),he.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function Zg(t,n,a,s){n.value=a,n.getSnapshot=s,Qg(n)&&Jg(t)}function Kg(t,n,a){return a(function(){Qg(n)&&Jg(t)})}function Qg(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!ii(t,a)}catch{return!0}}function Jg(t){var n=Ls(t,2);n!==null&&Jn(n,t,2)}function md(t){var n=Vn();if(typeof t=="function"){var a=t;if(t=a(),ks){vn(!0);try{a()}finally{vn(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Sa,lastRenderedState:t},n}function $g(t,n,a,s){return t.baseState=a,dd(t,Ye,typeof s=="function"?s:Sa)}function _1(t,n,a,s,l){if(Fu(t))throw Error(r(485));if(t=n.action,t!==null){var c={payload:l,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(_){c.listeners.push(_)}};Et.T!==null?a(!0):c.isTransition=!1,s(c),a=n.pending,a===null?(c.next=n.pending=c,tv(n,c)):(c.next=a.next,n.pending=a.next=c)}}function tv(t,n){var a=n.action,s=n.payload,l=t.state;if(n.isTransition){var c=Et.T,_={};_.types=c!==null?c.types:null,Et.T=_;try{var E=a(l,s),N=Et.S;N!==null&&N(_,E),ev(t,n,E)}catch(j){_d(t,n,j)}finally{c!==null&&_.types!==null&&(c.types=_.types),Et.T=c}}else try{c=a(l,s),ev(t,n,c)}catch(j){_d(t,n,j)}}function ev(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(s){nv(t,n,s)},function(s){return _d(t,n,s)}):nv(t,n,a)}function nv(t,n,a){n.status="fulfilled",n.value=a,iv(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,tv(t,a)))}function _d(t,n,a){var s=t.pending;if(t.pending=null,s!==null){s=s.next;do n.status="rejected",n.reason=a,iv(n),n=n.next;while(n!==s)}t.action=null}function iv(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function av(t,n){return n}function sv(t,n){if(ve){var a=We.formState;if(a!==null){t:{var s=he;if(ve){if(Ke){e:{for(var l=Ke,c=gi;l.nodeType!==8;){if(!c){l=null;break e}if(l=Si(l.nextSibling),l===null){l=null;break e}}c=l.data,l=c==="F!"||c==="F"?l:null}if(l){Ke=Si(l.nextSibling),s=l.data==="F!";break t}}Va(s)}s=!1}s&&(n=a[0])}}return a=Vn(),a.memoizedState=a.baseState=n,s={pending:null,lanes:0,dispatch:null,lastRenderedReducer:av,lastRenderedState:n},a.queue=s,a=Tv.bind(null,he,s),s.dispatch=a,s=md(!1),c=Md.bind(null,he,!1,s.queue),s=Vn(),l={state:n,dispatch:null,action:t,pending:null},s.queue=l,a=_1.bind(null,he,l,c,a),l.dispatch=a,s.memoizedState=t,[n,a,!1]}function rv(t){var n=ln();return ov(n,Ye,t)}function ov(t,n,a){if(n=dd(t,n,av)[0],t=zu(Sa)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var s=tl(n)}catch(_){throw _===Hr?Au:_}else s=n;n=ln();var l=n.queue,c=l.dispatch;return a!==n.memoizedState&&(he.flags|=2048,kr(9,{destroy:void 0},g1.bind(null,l,a),null)),[s,c,t]}function g1(t,n){t.action=n}function lv(t){var n=ln(),a=Ye;if(a!==null)return ov(n,a,t);ln(),n=n.memoizedState,a=ln();var s=a.queue.dispatch;return a.memoizedState=t,[n,s,!1]}function kr(t,n,a,s){return t={tag:t,create:a,deps:s,inst:n,next:null},n=he.updateQueue,n===null&&(n=Ou(),he.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(s=a.next,a.next=t,t.next=s,n.lastEffect=t),t}function uv(){return ln().memoizedState}function Iu(t,n,a,s){var l=Vn();he.flags|=t,l.memoizedState=kr(1|n,{destroy:void 0},a,s===void 0?null:s)}function Bu(t,n,a,s){var l=ln();s=s===void 0?null:s;var c=l.memoizedState.inst;Ye!==null&&s!==null&&od(s,Ye.memoizedState.deps)?l.memoizedState=kr(n,c,a,s):(he.flags|=t,l.memoizedState=kr(1|n,c,a,s))}function cv(t,n){Iu(8390656,8,t,n)}function gd(t,n){Bu(2048,8,t,n)}function v1(t){he.flags|=4;var n=he.updateQueue;if(n===null)n=Ou(),he.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function fv(t){var n=ln().memoizedState;return v1({ref:n,nextImpl:t}),function(){if((Oe&2)!==0)throw Error(r(440));return n.impl.apply(void 0,arguments)}}function hv(t,n){return Bu(4,2,t,n)}function dv(t,n){return Bu(4,4,t,n)}function pv(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function mv(t,n,a){a=a!=null?a.concat([t]):null,Bu(4,4,pv.bind(null,n,t),a)}function vd(){}function _v(t,n){var a=ln();n=n===void 0?null:n;var s=a.memoizedState;return n!==null&&od(n,s[1])?s[0]:(a.memoizedState=[t,n],t)}function gv(t,n){var a=ln();n=n===void 0?null:n;var s=a.memoizedState;if(n!==null&&od(n,s[1]))return s[0];if(s=t(),ks){vn(!0);try{t()}finally{vn(!1)}}return a.memoizedState=[s,n],s}function Sd(t,n,a){return a===void 0||(va&1073741824)!==0&&(Te&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=R0(),he.lanes|=t,ts|=t,a)}function vv(t,n,a,s){return ii(a,n)?a:ja.current!==null?(t=Sd(t,a,s),ii(t,n)||(dn=!0),t):(va&106)===0||(va&1073741824)!==0&&(Te&261930)===0?(dn=!0,t.memoizedState=a):(t=R0(),he.lanes|=t,ts|=t,n)}function Sv(t,n,a,s,l){var c=qt.p;qt.p=c!==0&&8>c?c:8;var _=Et.T,E={};E.types=_!==null?_.types:null,Et.T=E,Md(t,!1,n,a);try{var N=l(),j=Et.S;if(j!==null&&j(E,N),N!==null&&typeof N=="object"&&typeof N.then=="function"){var at=d1(N,s);el(t,n,at,li(t))}else el(t,n,s,li(t))}catch(mt){el(t,n,{then:function(){},status:"rejected",reason:mt},li())}finally{qt.p=c,_!==null&&E.types!==null&&(_.types=E.types),Et.T=_}}function S1(){}function xd(t,n,a,s){if(t.tag!==5)throw Error(r(476));var l=xv(t).queue;Sv(t,l,n,O,a===null?S1:function(){return yv(t),a(s)})}function xv(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:O,baseState:O,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Sa,lastRenderedState:O},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Sa,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function yv(t){var n=xv(t);n.next===null&&(n=t.alternate.memoizedState),el(t,n.next.queue,{},li())}function yd(){return Rn(uo)}function Mv(){return ln().memoizedState}function Ev(){return ln().memoizedState}function x1(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=li();t=qa(a);var s=Wa(n,t,a);s!==null&&(Jn(s,n,a),Zo(s,n,a)),n={cache:Zh()},t.payload=n;return}n=n.return}}function y1(t,n,a){var s=li();a={lane:s,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Fu(t)?bv(n,a):(a=Hh(t,n,a,s),a!==null&&(Jn(a,t,s),Av(a,n,s)))}function Tv(t,n,a){var s=li();el(t,n,a,s)}function el(t,n,a,s){var l={lane:s,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(Fu(t))bv(n,l);else{var c=t.alternate;if(t.lanes===0&&(c===null||c.lanes===0)&&(c=n.lastRenderedReducer,c!==null))try{var _=n.lastRenderedState,E=c(_,a);if(l.hasEagerState=!0,l.eagerState=E,ii(E,_))return _u(t,n,l,0),We===null&&mu(),!1}catch{}if(a=Hh(t,n,l,s),a!==null)return Jn(a,t,s),Av(a,n,s),!0}return!1}function Md(t,n,a,s){if(s={lane:2,revertLane:hp(),gesture:null,action:s,hasEagerState:!1,eagerState:null,next:null},Fu(t)){if(n)throw Error(r(479))}else n=Hh(t,a,s,2),n!==null&&Jn(n,t,2)}function Fu(t){var n=t.alternate;return t===he||n!==null&&n===he}function bv(t,n){Vr=Nu=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function Av(t,n,a){if((a&4194048)!==0){var s=n.lanes;s&=t.pendingLanes,a|=s,n.lanes=a,Z(t,a)}}var Hu={readContext:Rn,use:Pu,useCallback:rn,useContext:rn,useEffect:rn,useImperativeHandle:rn,useLayoutEffect:rn,useInsertionEffect:rn,useMemo:rn,useReducer:rn,useRef:rn,useState:rn,useDebugValue:rn,useDeferredValue:rn,useTransition:rn,useSyncExternalStore:rn,useId:rn,useHostTransitionStatus:rn,useFormState:rn,useActionState:rn,useOptimistic:rn,useMemoCache:rn,useCacheRefresh:rn,useEffectEvent:rn},Rv={readContext:Rn,use:Pu,useCallback:function(t,n){return Vn().memoizedState=[t,n===void 0?null:n],t},useContext:Rn,useEffect:cv,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,Iu(4194308,4,pv.bind(null,n,t),a)},useLayoutEffect:function(t,n){return Iu(4194308,4,t,n)},useInsertionEffect:function(t,n){Iu(4,2,t,n)},useMemo:function(t,n){var a=Vn();n=n===void 0?null:n;var s=t();if(ks){vn(!0);try{t()}finally{vn(!1)}}return a.memoizedState=[s,n],s},useReducer:function(t,n,a){var s=Vn();if(a!==void 0){var l=a(n);if(ks){vn(!0);try{a(n)}finally{vn(!1)}}}else l=n;return s.memoizedState=s.baseState=l,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:l},s.queue=t,t=t.dispatch=y1.bind(null,he,t),[s.memoizedState,t]},useRef:function(t){var n=Vn();return t={current:t},n.memoizedState=t},useState:function(t){t=md(t);var n=t.queue,a=Tv.bind(null,he,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:vd,useDeferredValue:function(t,n){var a=Vn();return Sd(a,t,n)},useTransition:function(){var t=md(!1);return t=Sv.bind(null,he,t.queue,!0,!1),Vn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var s=he,l=Vn();if(ve){if(a===void 0)throw Error(r(407));a=a()}else{if(a=n(),We===null)throw Error(r(349));(Te&127)!==0||jg(s,n,a)}l.memoizedState=a;var c={value:a,getSnapshot:n};return l.queue=c,cv(Kg.bind(null,s,c,t),[t]),s.flags|=2048,kr(9,{destroy:void 0},Zg.bind(null,s,c,a,n),null),a},useId:function(){var t=Vn(),n=We.identifierPrefix;if(ve){var a=ki,s=Xi;a=(s&~(1<<32-On(s)-1)).toString(32)+a,n="_"+n+"R_"+a,a=Lu++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=p1++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:yd,useFormState:sv,useActionState:sv,useOptimistic:function(t){var n=Vn();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=Md.bind(null,he,!0,a),a.dispatch=n,[t,n]},useMemoCache:hd,useCacheRefresh:function(){return Vn().memoizedState=x1.bind(null,he)},useEffectEvent:function(t){var n=Vn(),a={impl:t};return n.memoizedState=a,function(){if((Oe&2)!==0)throw Error(r(440));return a.impl.apply(void 0,arguments)}}},Cv={readContext:Rn,use:Pu,useCallback:_v,useContext:Rn,useEffect:gd,useImperativeHandle:mv,useInsertionEffect:hv,useLayoutEffect:dv,useMemo:gv,useReducer:zu,useRef:uv,useState:function(){return zu(Sa)},useDebugValue:vd,useDeferredValue:function(t,n){var a=ln();return vv(a,Ye.memoizedState,t,n)},useTransition:function(){var t=zu(Sa)[0],n=ln().memoizedState;return[typeof t=="boolean"?t:tl(t),n]},useSyncExternalStore:Wg,useId:Mv,useHostTransitionStatus:yd,useFormState:rv,useActionState:rv,useOptimistic:function(t,n){var a=ln();return $g(a,Ye,t,n)},useMemoCache:hd,useCacheRefresh:Ev,useEffectEvent:fv},M1={readContext:Rn,use:Pu,useCallback:_v,useContext:Rn,useEffect:gd,useImperativeHandle:mv,useInsertionEffect:hv,useLayoutEffect:dv,useMemo:gv,useReducer:pd,useRef:uv,useState:function(){return pd(Sa)},useDebugValue:vd,useDeferredValue:function(t,n){var a=ln();return Ye===null?Sd(a,t,n):vv(a,Ye.memoizedState,t,n)},useTransition:function(){var t=pd(Sa)[0],n=ln().memoizedState;return[typeof t=="boolean"?t:tl(t),n]},useSyncExternalStore:Wg,useId:Mv,useHostTransitionStatus:yd,useFormState:lv,useActionState:lv,useOptimistic:function(t,n){var a=ln();return Ye!==null?$g(a,Ye,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:hd,useCacheRefresh:Ev,useEffectEvent:fv};function Ed(t,n,a,s){n=t.memoizedState,a=a(s,n),a=a==null?n:z({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var Td={enqueueSetState:function(t,n,a){t=t._reactInternals;var s=li(),l=qa(s);l.payload=n,a!=null&&(l.callback=a),n=Wa(t,l,s),n!==null&&(Jn(n,t,s),Zo(n,t,s))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var s=li(),l=qa(s);l.tag=1,l.payload=n,a!=null&&(l.callback=a),n=Wa(t,l,s),n!==null&&(Jn(n,t,s),Zo(n,t,s))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=li(),s=qa(a);s.tag=2,n!=null&&(s.callback=n),n=Wa(t,s,a),n!==null&&(Jn(n,t,a),Zo(n,t,a))}};function wv(t,n,a,s,l,c,_){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(s,c,_):n.prototype&&n.prototype.isPureReactComponent?!Go(a,s)||!Go(l,c):!0}function Dv(t,n,a,s){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,s),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,s),n.state!==t&&Td.enqueueReplaceState(n,n.state,null)}function Ys(t,n){var a=n;if("ref"in n){a={};for(var s in n)s!=="ref"&&(a[s]=n[s])}if(t=t.defaultProps){a===n&&(a=z({},a));for(var l in t)a[l]===void 0&&(a[l]=t[l])}return a}function Uv(t){pu(t)}function Nv(t){console.error(t)}function Lv(t){pu(t)}function Gu(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(s){setTimeout(function(){throw s})}}function Ov(t,n,a){try{var s=t.onCaughtError;s(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function bd(t,n,a){return a=qa(a),a.tag=3,a.payload={element:null},a.callback=function(){Gu(t,n)},a}function Pv(t){return t=qa(t),t.tag=3,t}function zv(t,n,a,s){var l=a.type.getDerivedStateFromError;if(typeof l=="function"){var c=s.value;t.payload=function(){return l(c)},t.callback=function(){Ov(n,a,s)}}var _=a.stateNode;_!==null&&typeof _.componentDidCatch=="function"&&(t.callback=function(){Ov(n,a,s),typeof l!="function"&&(es===null?es=new Set([this]):es.add(this));var E=s.stack;this.componentDidCatch(s.value,{componentStack:E!==null?E:""})})}function E1(t,n,a,s,l){if(a.flags|=32768,s!==null&&typeof s=="object"&&typeof s.then=="function"){if(n=a.alternate,n!==null&&Is(n,a,l,!0),a=Cn.current,a!==null){switch(a.tag){case 31:case 13:case 19:return zn===null?lc():a.alternate===null&&on===0&&(on=3),a.flags&=-257,a.flags|=65536,a.lanes=l,s===Ru?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([s]):n.add(s),up(t,s,l)),!1;case 22:return a.flags|=65536,s===Ru?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([s])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([s]):a.add(s)),up(t,s,l)),!1}throw Error(r(435,a.tag))}return up(t,s,l),lc(),!1}if(ve)return n=Cn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=l,s!==Yh&&(t=Error(r(422),{cause:s}),ko(pi(t,a)))):(s!==Yh&&(n=Error(r(423),{cause:s}),ko(pi(n,a))),t=t.current.alternate,t.flags|=65536,l&=-l,t.lanes|=l,s=pi(s,a),l=bd(t.stateNode,s,l),ed(t,l),on!==4&&(on=2)),!1;var c=Error(r(520),{cause:s});if(c=pi(c,a),ul===null?ul=[c]:ul.push(c),on!==4&&(on=2),n===null)return!0;s=pi(s,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=l&-l,a.lanes|=t,t=bd(a.stateNode,s,t),ed(a,t),!1;case 1:if(n=a.type,c=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||c!==null&&typeof c.componentDidCatch=="function"&&(es===null||!es.has(c))))return a.flags|=65536,l&=-l,a.lanes|=l,l=Pv(l),zv(l,t,a,s),ed(a,l),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var Ad=Error(r(461)),dn=!1;function xn(t,n,a,s){n.child=t===null?Hg(n,null,a,s):Xs(n,t.child,a,s)}function Iv(t,n,a,s,l){a=a.render;var c=n.ref;if("ref"in s){var _={};for(var E in s)E!=="ref"&&(_[E]=s[E])}else _=s;return Bs(n),s=ld(t,n,a,_,c,l),E=ud(),t!==null&&!dn?(cd(t,n,l),xa(t,n,l)):(ve&&E&&xu(n),n.flags|=1,xn(t,n,s,l),n.child)}function Bv(t,n,a,s,l){if(t===null){var c=a.type;return typeof c=="function"&&!Gh(c)&&c.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=c,Fv(t,n,c,s,l)):(t=vu(a.type,null,s,n,n.mode,l),t.ref=n.ref,t.return=n,n.child=t)}if(c=t.child,!Od(t,l)){var _=c.memoizedProps;if(a=a.compare,a=a!==null?a:Go,a(_,s)&&t.ref===n.ref)return xa(t,n,l)}return n.flags|=1,t=pa(c,s),t.ref=n.ref,t.return=n,n.child=t}function Fv(t,n,a,s,l){if(t!==null){var c=t.memoizedProps;if(Go(c,s)&&t.ref===n.ref)if(dn=!1,n.pendingProps=s=c,Od(t,l))(t.flags&131072)!==0&&(dn=!0);else return n.lanes=t.lanes,xa(t,n,l)}return Rd(t,n,a,s,l)}function Hv(t,n,a,s){var l=s.children,c=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),s.mode==="hidden"){if((n.flags&128)!==0){if(c=c!==null?c.baseLanes|a:a,t!==null){for(s=n.child=t.child,l=0;s!==null;)l=l|s.lanes|s.childLanes,s=s.sibling;s=l&~c}else s=0,n.child=null;return Gv(t,n,c,a,s)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&bu(n,c!==null?c.cachePool:null),c!==null?Xg(n,c):id(),kg(n);else return s=n.lanes=536870912,Gv(t,n,c!==null?c.baseLanes|a:a,a,s)}else c!==null?(bu(n,c.cachePool),Xg(n,c),Ka(),n.memoizedState=null):(t!==null&&bu(n,null),id(),Ka());return xn(t,n,l,a),n.child}function nl(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function Gv(t,n,a,s,l){var c=Qh();return c=c===null?null:{parent:fn._currentValue,pool:c},n.memoizedState={baseLanes:a,cachePool:c},t!==null&&bu(n,null),id(),kg(n),t!==null&&Is(t,n,s,!0),n.childLanes=l,null}function Vu(t,n){return n=Xu({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function Vv(t,n,a){return Xs(n,t.child,null,a),t=Vu(n,n.pendingProps),t.flags|=2,ai(n),n.memoizedState=null,t}function T1(t,n,a){var s=n.pendingProps,l=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(ve){if(s.mode==="hidden")return t=Vu(n,s),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},nl(null,t);if(sd(n),(t=Ke)?(t=pS(t,gi),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Ha!==null?{id:Xi,overflow:ki}:null,retryLane:536870912,hydrationErrors:null},a=bg(t),a.return=n,n.child=a,Mn=n,Ke=null)):t=null,t===null)throw Va(n);return n.lanes=536870912,null}return Vu(n,s)}var c=t.memoizedState;if(c!==null){var _=c.dehydrated;if(sd(n),l)if(n.flags&256)n.flags&=-257,n=Vv(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(r(558));else if(dn||Is(t,n,a,!1),l=(a&t.childLanes)!==0,dn||l){if(ja.current===null){if(s=We,s!==null&&(_=lt(s,a),_!==0&&_!==c.retryLane))throw c.retryLane=_,Ls(t,_),Jn(s,t,_),Ad;lc()}n=Vv(t,n,a)}else t=c.treeContext,Ke=Si(_.nextSibling),Mn=n,ve=!0,Ga=null,gi=!1,t!==null&&Cg(n,t),n=Vu(n,s),n.flags|=134221824;return n}return t=pa(t.child,{mode:s.mode,children:s.children}),t.ref=n.ref,n.child=t,t.return=n,t}function Yr(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(r(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function Rd(t,n,a,s,l){return Bs(n),a=ld(t,n,a,s,void 0,l),s=ud(),t!==null&&!dn?(cd(t,n,l),xa(t,n,l)):(ve&&s&&xu(n),n.flags|=1,xn(t,n,a,l),n.child)}function Xv(t,n,a,s,l,c){return Bs(n),n.updateQueue=null,a=qg(n,s,a,l),Yg(t),s=ud(),t!==null&&!dn?(cd(t,n,c),xa(t,n,c)):(ve&&s&&xu(n),n.flags|=1,xn(t,n,a,c),n.child)}function kv(t,n,a,s,l){if(Bs(n),n.stateNode===null){var c=Pr,_=a.contextType;typeof _=="object"&&_!==null&&(c=Rn(_)),c=new a(s,c),n.memoizedState=c.state!==null&&c.state!==void 0?c.state:null,c.updater=Td,n.stateNode=c,c._reactInternals=n,c=n.stateNode,c.props=s,c.state=n.memoizedState,c.refs={},$h(n),_=a.contextType,c.context=typeof _=="object"&&_!==null?Rn(_):Pr,c.state=n.memoizedState,_=a.getDerivedStateFromProps,typeof _=="function"&&(Ed(n,a,_,s),c.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof c.getSnapshotBeforeUpdate=="function"||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(_=c.state,typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount(),_!==c.state&&Td.enqueueReplaceState(c,c.state,null),Qo(n,s,c,l),Ko(),c.state=n.memoizedState),typeof c.componentDidMount=="function"&&(n.flags|=4194308),s=!0}else if(t===null){c=n.stateNode;var E=n.memoizedProps,N=Ys(a,E);c.props=N;var j=c.context,at=a.contextType;_=Pr,typeof at=="object"&&at!==null&&(_=Rn(at));var mt=a.getDerivedStateFromProps;at=typeof mt=="function"||typeof c.getSnapshotBeforeUpdate=="function",E=n.pendingProps!==E,at||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(E||j!==_)&&Dv(n,c,s,_),Ya=!1;var Y=n.memoizedState;c.state=Y,Qo(n,s,c,l),Ko(),j=n.memoizedState,E||Y!==j||Ya?(typeof mt=="function"&&(Ed(n,a,mt,s),j=n.memoizedState),(N=Ya||wv(n,a,N,s,Y,j,_))?(at||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount()),typeof c.componentDidMount=="function"&&(n.flags|=4194308)):(typeof c.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=s,n.memoizedState=j),c.props=s,c.state=j,c.context=_,s=N):(typeof c.componentDidMount=="function"&&(n.flags|=4194308),s=!1)}else{c=n.stateNode,td(t,n),_=n.memoizedProps,at=Ys(a,_),c.props=at,mt=n.pendingProps,Y=c.context,j=a.contextType,N=Pr,typeof j=="object"&&j!==null&&(N=Rn(j)),E=a.getDerivedStateFromProps,(j=typeof E=="function"||typeof c.getSnapshotBeforeUpdate=="function")||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(_!==mt||Y!==N)&&Dv(n,c,s,N),Ya=!1,Y=n.memoizedState,c.state=Y,Qo(n,s,c,l),Ko();var et=n.memoizedState;_!==mt||Y!==et||Ya||t!==null&&t.dependencies!==null&&Eu(t.dependencies)?(typeof E=="function"&&(Ed(n,a,E,s),et=n.memoizedState),(at=Ya||wv(n,a,at,s,Y,et,N)||t!==null&&t.dependencies!==null&&Eu(t.dependencies))?(j||typeof c.UNSAFE_componentWillUpdate!="function"&&typeof c.componentWillUpdate!="function"||(typeof c.componentWillUpdate=="function"&&c.componentWillUpdate(s,et,N),typeof c.UNSAFE_componentWillUpdate=="function"&&c.UNSAFE_componentWillUpdate(s,et,N)),typeof c.componentDidUpdate=="function"&&(n.flags|=4),typeof c.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof c.componentDidUpdate!="function"||_===t.memoizedProps&&Y===t.memoizedState||(n.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||_===t.memoizedProps&&Y===t.memoizedState||(n.flags|=1024),n.memoizedProps=s,n.memoizedState=et),c.props=s,c.state=et,c.context=N,s=at):(typeof c.componentDidUpdate!="function"||_===t.memoizedProps&&Y===t.memoizedState||(n.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||_===t.memoizedProps&&Y===t.memoizedState||(n.flags|=1024),s=!1)}return c=s,Yr(t,n),s=(n.flags&128)!==0,c||s?(c=n.stateNode,a=s&&typeof a.getDerivedStateFromError!="function"?null:c.render(),n.flags|=1,t!==null&&s?(n.child=Xs(n,t.child,null,l),n.child=Xs(n,null,a,l)):xn(t,n,a,l),n.memoizedState=c.state,t=n.child):t=xa(t,n,l),t}function Yv(t,n,a,s){return Ps(),n.flags|=256,xn(t,n,a,s),n.child}var Cd={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function wd(t){return{baseLanes:t,cachePool:Og()}}function Dd(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=oi),t}function qv(t,n,a){var s=n.pendingProps,l=!1,c=(n.flags&128)!==0,_;if((_=c)||(_=t!==null&&t.memoizedState===null?!1:(wn.current&2)!==0),_&&(l=!0,n.flags&=-129),_=(n.flags&32)!==0,n.flags&=-33,t===null){if(ve){if(l?Za(n):Ka(),(t=Ke)?(t=pS(t,gi),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Ha!==null?{id:Xi,overflow:ki}:null,retryLane:536870912,hydrationErrors:null},a=bg(t),a.return=n,n.child=a,Mn=n,Ke=null)):t=null,t===null)throw Va(n);return wp(t)?n.lanes=32:n.lanes=536870912,null}return c=s.children,s=s.fallback,l?(Ka(),l=n.mode,c=Xu({mode:"hidden",children:c},l),s=Os(s,l,a,null),c.return=n,s.return=n,c.sibling=s,n.child=c,s=n.child,s.memoizedState=wd(a),s.childLanes=Dd(t,_,a),n.memoizedState=Cd,nl(null,s)):(Za(n),Ud(n,c))}var E=t.memoizedState;if(E!==null){var N=E.dehydrated;if(N!==null)return b1(t,n,c,_,s,N,E,a)}return l?(Ka(),l=s.fallback,c=n.mode,E=t.child,N=E.sibling,s=pa(E,{mode:"hidden",children:s.children}),s.subtreeFlags=E.subtreeFlags&1206910976,N!==null?l=pa(N,l):(l=Os(l,c,a,null),l.flags|=2),l.return=n,s.return=n,s.sibling=l,n.child=s,nl(null,s),s=n.child,l=t.child.memoizedState,l===null?l=wd(a):(c=l.cachePool,c!==null?(E=fn._currentValue,c=c.parent!==E?{parent:E,pool:E}:c):c=Og(),l={baseLanes:l.baseLanes|a,cachePool:c}),s.memoizedState=l,s.childLanes=Dd(t,_,a),n.memoizedState=Cd,nl(t.child,s)):(Za(n),a=t.child,t=a.sibling,a=pa(a,{mode:"visible",children:s.children}),a.return=n,a.sibling=null,t!==null&&(_=n.deletions,_===null?(n.deletions=[t],n.flags|=16):_.push(t)),n.child=a,n.memoizedState=null,a)}function Ud(t,n){return n=Xu({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function Xu(t,n){return t=jn(22,t,null,n),t.lanes=0,t}function ku(t,n,a){return Xs(n,t.child,null,a),t=Ud(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function b1(t,n,a,s,l,c,_,E){if(a)return n.flags&256?(Za(n),n.flags&=-257,ku(t,n,E)):n.memoizedState!==null?(Ka(),n.child=t.child,n.flags|=128,null):(Ka(),c=l.fallback,_=n.mode,l=Xu({mode:"visible",children:l.children},_),c=Os(c,_,E,null),c.flags|=2,l.return=n,c.return=n,l.sibling=c,n.child=l,Xs(n,t.child,null,E),l=n.child,l.memoizedState=wd(E),l.childLanes=Dd(t,s,E),n.memoizedState=Cd,nl(null,l));if(Za(n),wp(c)){if(s=c.nextSibling&&c.nextSibling.dataset,s)var N=s.dgst;return s=N,s!==""&&(l=Error(r(419)),l.stack="",l.digest=s,ko({value:l,source:null,stack:null})),ku(t,n,E)}if(dn||Is(t,n,E,!1),s=(E&t.childLanes)!==0,dn||s){if(ja.current!==null)return ku(t,n,E);if(s=We,s!==null&&(l=lt(s,E),l!==0&&l!==_.retryLane))throw _.retryLane=l,Ls(t,l),Jn(s,t,l),Ad;return Cp(c)||lc(),ku(t,n,E)}return Cp(c)?(n.flags|=192,n.child=t.child,null):(t=_.treeContext,Ke=Si(c.nextSibling),Mn=n,ve=!0,Ga=null,gi=!1,t!==null&&Cg(n,t),n=Ud(n,l.children),n.flags|=134221824,n)}function Wv(t,n,a){t.lanes|=n;var s=t.alternate;s!==null&&(s.lanes|=n),Mu(t.return,n,a)}function jv(t){for(var n=null;t!==null;){var a=t.alternate;a!==null&&Uu(a)===null&&(n=t),t=t.sibling}return n}function Yu(t,n,a,s,l,c){var _=t.memoizedState;_===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:s,tail:a,tailMode:l,treeForkCount:c}:(_.isBackwards=n,_.rendering=null,_.renderingStartTime=0,_.last=s,_.tail=a,_.tailMode=l,_.treeForkCount=c)}function Nd(t){var n=t.child;for(t.child=null;n!==null;){var a=n.sibling;n.sibling=t.child,t.child=n,n=a}}function Ld(t,n,a){var s=n.pendingProps,l=s.revealOrder,c=s.tail;s=s.children;var _=wn.current;if(n.flags&128)return Jo(n,_),null;var E=(_&2)!==0;if(E?(_=_&1|2,n.flags|=128):_&=1,Jo(n,_),l==="backwards"&&t!==null?(Nd(t),xn(t,n,s,a),Nd(t)):xn(t,n,s,a),s=ve?Xo:0,!E&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Wv(t,a,n);else if(t.tag===19)Wv(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(l){case"backwards":a=jv(n.child),a===null?(l=n.child,n.child=null):(l=a.sibling,a.sibling=null,Nd(n)),Yu(n,!0,l,null,c,s);break;case"unstable_legacy-backwards":for(a=null,l=n.child,n.child=null;l!==null;){if(t=l.alternate,t!==null&&Uu(t)===null){n.child=l;break}t=l.sibling,l.sibling=a,a=l,l=t}Yu(n,!0,a,null,c,s);break;case"together":Yu(n,!1,null,null,void 0,s);break;case"independent":n.memoizedState=null;break;default:a=jv(n.child),a===null?(l=n.child,n.child=null):(l=a.sibling,a.sibling=null),Yu(n,!1,l,a,c,s)}return n.child}function Zv(t,n,a){var s=n.pendingProps;return Xa(n,n.type,s.value),xn(t,n,s.children,a),n.child}function xa(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),ts|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(Is(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(r(153));if(n.child!==null){for(t=n.child,a=pa(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=pa(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function Od(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&Eu(t)))}function A1(t,n,a){switch(n.tag){case 3:U(n,n.stateNode.containerInfo),Xa(n,fn,t.memoizedState.cache),Ps();break;case 27:case 5:nt(n);break;case 4:U(n,n.stateNode.containerInfo);break;case 10:Xa(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,sd(n),null;break;case 13:var s=n.memoizedState;if(s!==null){if(s.dehydrated!==null)return Za(n),n.flags|=128,null;s=Is(t,n,a,!1);var l=n.child.childLanes;return s||(a&l)!==0?qv(t,n,a):(Za(n),t=xa(t,n,a),t!==null?t.sibling:null)}Za(n);break;case 19:if(n.flags&128)return Ld(t,n,a);if(l=(t.flags&128)!==0,s=(a&n.childLanes)!==0,s||(Is(t,n,a,!1),s=(a&n.childLanes)!==0),l){if(s)return Ld(t,n,a);n.flags|=128}if(l=n.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),Jo(n,wn.current),s)break;return null;case 22:return n.lanes=0,Hv(t,n,a,n.pendingProps);case 24:Xa(n,fn,t.memoizedState.cache)}return xa(t,n,a)}function Kv(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)dn=!0;else{if(!Od(t,a)&&(n.flags&128)===0)return dn=!1,A1(t,n,a);dn=(t.flags&131072)!==0}else dn=!1,ve&&(n.flags&1048576)!==0&&Rg(n,Xo,n.index);switch(n.lanes=0,n.tag){case 16:t:{var s=n.pendingProps;if(t=Gs(n.elementType),n.type=t,typeof t=="function")Gh(t)?(s=Ys(t,s),n.tag=1,n=kv(null,n,t,s,a)):(n.tag=0,n=Rd(null,n,t,s,a));else{if(t!=null){var l=t.$$typeof;if(l===F){n.tag=11,n=Iv(null,n,t,s,a);break t}else if(l===_t){n.tag=14,n=Bv(null,n,t,s,a);break t}else if(l===it){n.tag=10,n.type=t,n=Zv(null,n,a);break t}}throw n=Lt(t)||t,Error(r(306,n,""))}}return n;case 0:return Rd(t,n,n.type,n.pendingProps,a);case 1:return s=n.type,l=Ys(s,n.pendingProps),kv(t,n,s,l,a);case 3:t:{if(U(n,n.stateNode.containerInfo),t===null)throw Error(r(387));s=n.pendingProps;var c=n.memoizedState;l=c.element,td(t,n),Qo(n,s,null,a);var _=n.memoizedState;if(s=_.cache,Xa(n,fn,s),s!==c.cache&&jh(n,[fn],a,!0),Ko(),s=_.element,c.isDehydrated)if(c={element:s,isDehydrated:!1,cache:_.cache},n.updateQueue.baseState=c,n.memoizedState=c,n.flags&256){n=Yv(t,n,s,a);break t}else if(s!==l){l=pi(Error(r(424)),n),ko(l),n=Yv(t,n,s,a);break t}else for(t=n.stateNode.containerInfo,t.nodeType===9?t=t.body:t=t.nodeName==="HTML"?t.ownerDocument.body:t,Ke=Si(t.firstChild),Mn=n,ve=!0,Ga=null,gi=!0,a=Hg(n,null,s,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling;else{if(Ps(),s===l){n=xa(t,n,a);break t}xn(t,n,s,a)}n=n.child}return n;case 26:return Yr(t,n),t===null?(a=yS(n.type,null,n.pendingProps,null))?n.memoizedState=a:ve||(n.stateNode=tS(n.type,n.pendingProps,qe.current,n)):n.memoizedState=yS(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return nt(n),t===null&&ve&&(s=n.stateNode=gS(n.type,n.pendingProps,qe.current),Mn=n,gi=!0,l=Ke,as(n.type)?(Dp=l,Ke=Si(s.firstChild)):Ke=l),xn(t,n,n.pendingProps.children,a),Yr(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&ve&&((l=s=Ke)&&(s=xR(s,n.type,n.pendingProps,gi),s!==null?(n.stateNode=s,Mn=n,Ke=Si(s.firstChild),gi=!1,l=!0):l=!1),l||Va(n)),nt(n),l=n.type,c=n.pendingProps,_=t!==null?t.memoizedProps:null,s=c.children,yp(l,c)?s=null:_!==null&&yp(l,_)&&(n.flags|=32),n.memoizedState!==null&&(l=ld(t,n,m1,null,null,a),uo._currentValue=l),Yr(t,n),xn(t,n,s,a),n.child;case 6:return t===null&&ve&&((t=a=Ke)&&(a=yR(a,n.pendingProps,gi),a!==null?(n.stateNode=a,Mn=n,Ke=null,t=!0):t=!1),t||Va(n)),null;case 13:return qv(t,n,a);case 4:return U(n,n.stateNode.containerInfo),s=n.pendingProps,t===null?n.child=Xs(n,null,s,a):xn(t,n,s,a),n.child;case 11:return Iv(t,n,n.type,n.pendingProps,a);case 7:return s=n.pendingProps,Yr(t,n),xn(t,n,s,a),n.child;case 8:return xn(t,n,n.pendingProps.children,a),n.child;case 12:return xn(t,n,n.pendingProps.children,a),n.child;case 10:return Zv(t,n,a);case 9:return l=n.type._context,s=n.pendingProps.children,Bs(n),l=Rn(l),s=s(l),n.flags|=1,xn(t,n,s,a),n.child;case 14:return Bv(t,n,n.type,n.pendingProps,a);case 15:return Fv(t,n,n.type,n.pendingProps,a);case 19:return Ld(t,n,a);case 31:return T1(t,n,a);case 22:return Hv(t,n,a,n.pendingProps);case 24:return Bs(n),s=Rn(fn),t===null?(l=Qh(),l===null&&(l=We,c=Zh(),l.pooledCache=c,c.refCount++,c!==null&&(l.pooledCacheLanes|=a),l=c),n.memoizedState={parent:s,cache:l},$h(n),Xa(n,fn,l)):((t.lanes&a)!==0&&(td(t,n),Qo(n,null,null,a),Ko()),l=t.memoizedState,c=n.memoizedState,l.parent!==s?(l={parent:s,cache:s},n.memoizedState=l,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=l),Xa(n,fn,s)):(s=c.cache,Xa(n,fn,s),s!==l.cache&&jh(n,[fn],a,!0))),xn(t,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),s=n.pendingProps,s.name!=null&&s.name!=="auto"?n.flags|=t===null?18882560:18874368:ve&&xu(n),t!==null&&t.memoizedProps.name!==s.name?n.flags|=4194816:Yr(t,n),xn(t,n,s.children,a),n.child;case 29:throw n.pendingProps}throw Error(r(156,n.tag))}function ya(t){t.flags|=4}function Pd(t,n,a,s,l){var c;if((c=(t.mode&32)!==0)&&(c=a===null?bS(n,s):bS(n,s)&&(s.src!==a.src||s.srcSet!==a.srcSet)),c){if(t.flags|=16777216,(l&335544128)===l)if(t.stateNode.complete)t.flags|=8192;else if(U0())t.flags|=8192;else throw Vs=Ru,Jh}else t.flags&=-16777217}function Qv(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!AS(n))if(U0())t.flags|=8192;else throw Vs=Ru,Jh}function qu(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?au():536870912,t.lanes|=n,Kr|=n)}function il(t,n){if(!ve)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,s=null;a!==null;)a.alternate!==null&&(s=a),a=a.sibling;s===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:s.sibling=null;break;default:for(n=t.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null}}function Qe(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,s=0;if(n)for(var l=t.child;l!==null;)a|=l.lanes|l.childLanes,s|=l.subtreeFlags&1206910976,s|=l.flags&1206910976,l.return=t,l=l.sibling;else for(l=t.child;l!==null;)a|=l.lanes|l.childLanes,s|=l.subtreeFlags,s|=l.flags,l.return=t,l=l.sibling;return t.subtreeFlags|=s,t.childLanes=a,n}function R1(t,n,a){var s=n.pendingProps;switch(kh(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Qe(n),null;case 1:return Qe(n),null;case 3:return a=n.stateNode,s=null,t!==null&&(s=t.memoizedState.cache),n.memoizedState.cache!==s&&(n.flags|=2048),ga(fn),T(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(Br(n)?ya(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,qh())),Qe(n),null;case 26:var l=n.type,c=n.memoizedState;return t===null?(ya(n),c!==null?(Qe(n),Qv(n,c)):(Qe(n),Pd(n,l,null,s,a))):c?c!==t.memoizedState?(ya(n),Qe(n),Qv(n,c)):(Qe(n),n.flags&=-16777217):(t=t.memoizedProps,t!==s&&ya(n),Qe(n),Pd(n,l,t,s,a)),null;case 27:if(pt(n),a=qe.current,l=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==s&&ya(n);else{if(!s){if(n.stateNode===null)throw Error(r(166));return Qe(n),n.subtreeFlags&=-33554433,null}t=Ht.current,Br(n)?wg(n):(t=gS(l,s,a),n.stateNode=t,ya(n))}return Qe(n),n.subtreeFlags&=-33554433,null;case 5:if(pt(n),l=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==s&&ya(n);else{if(!s){if(n.stateNode===null)throw Error(r(166));return Qe(n),n.subtreeFlags&=-33554433,null}if(c=Ht.current,Br(n))wg(n);else{var _=pl(qe.current);switch(c){case 1:c=_.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:c=_.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":c=_.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":c=_.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":c=_.createElement("div"),c.innerHTML="<script><\/script>",c=c.removeChild(c.firstChild);break;case"select":c=typeof s.is=="string"?_.createElement("select",{is:s.is}):_.createElement("select"),s.multiple?c.multiple=!0:s.size&&(c.size=s.size);break;default:c=typeof s.is=="string"?_.createElement(l,{is:s.is}):_.createElement(l)}}c[Dt]=n,c[kt]=s;t:for(_=n.child;_!==null;){if(_.tag===5||_.tag===6)c.appendChild(_.stateNode);else if(_.tag!==4&&_.tag!==27&&_.child!==null){_.child.return=_,_=_.child;continue}if(_===n)break t;for(;_.sibling===null;){if(_.return===null||_.return===n)break t;_=_.return}_.sibling.return=_.return,_=_.sibling}n.stateNode=c;t:switch(Un(c,l,s),l){case"button":case"input":case"select":case"textarea":s=!!s.autoFocus;break t;case"img":s=!0;break t;default:s=!1}s&&ya(n)}}return Qe(n),n.subtreeFlags&=-33554433,Pd(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==s&&ya(n);else{if(typeof s!="string"&&n.stateNode===null)throw Error(r(166));if(t=qe.current,Br(n)){if(t=n.stateNode,a=n.memoizedProps,s=null,l=Mn,l!==null)switch(l.tag){case 27:case 5:s=l.memoizedProps}t[Dt]=n,t=!!(t.nodeValue===a||s!==null&&s.suppressHydrationWarning===!0||K0(t.nodeValue,a)),t||Va(n,!0)}else t=pl(t).createTextNode(s),t[Dt]=n,n.stateNode=t}return Qe(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(s=Br(n),a!==null){if(t===null){if(!s)throw Error(r(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(557));t[Dt]=n}else Ps(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Qe(n),t=!1}else a=qh(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(ai(n),n):(ai(n),null);if((n.flags&128)!==0)throw Error(r(558))}return Qe(n),null;case 13:if(s=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(l=Br(n),s!==null&&s.dehydrated!==null){if(t===null){if(!l)throw Error(r(318));if(l=n.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(r(317));l[Dt]=n}else Ps(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Qe(n),l=!1}else l=qh(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=l),l=!0;if(!l)return n.flags&256?(ai(n),n):(ai(n),null)}return ai(n),(n.flags&128)!==0?(n.lanes=a,n):(a=s!==null,t=t!==null&&t.memoizedState!==null,a&&(s=n.child,l=null,s.alternate!==null&&s.alternate.memoizedState!==null&&s.alternate.memoizedState.cachePool!==null&&(l=s.alternate.memoizedState.cachePool.pool),c=null,s.memoizedState!==null&&s.memoizedState.cachePool!==null&&(c=s.memoizedState.cachePool.pool),c!==l&&(s.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),qu(n,n.updateQueue),Qe(n),null);case 4:return T(),t===null&&_p(n.stateNode.containerInfo),n.flags|=67108864,Qe(n),null;case 10:return ga(n.type),Qe(n),null;case 19:if(rd(n),s=n.memoizedState,s===null)return Qe(n),null;if(l=(n.flags&128)!==0,c=s.rendering,c===null)if(l)il(s,!1);else{if(on!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(c=Uu(t),c!==null){for(n.flags|=128,il(s,!1),t=c.updateQueue,n.updateQueue=t,qu(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)Tg(a,t),a=a.sibling;return Jo(n,wn.current&1|2),ve&&ma(n,s.treeForkCount),n.child}t=t.sibling}s.tail!==null&&V()>ac&&(n.flags|=128,l=!0,il(s,!1),n.lanes=4194304)}else{if(!l)if(t=Uu(c),t!==null){if(n.flags|=128,l=!0,t=t.updateQueue,n.updateQueue=t,qu(n,t),il(s,!0),s.tail===null&&s.tailMode!=="collapsed"&&s.tailMode!=="visible"&&!c.alternate&&!ve)return Qe(n),null}else 2*V()-s.renderingStartTime>ac&&a!==536870912&&(n.flags|=128,l=!0,il(s,!1),n.lanes=4194304);s.isBackwards?(c.sibling=n.child,n.child=c):(t=s.last,t!==null?t.sibling=c:n.child=c,s.last=c)}if(s.tail!==null){t=s.tail;t:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return s.rendering=t,s.tail=t.sibling,s.renderingStartTime=V(),t.sibling=null,c=wn.current,c=l?c&1|2:c&1,s.tailMode==="visible"||s.tailMode==="collapsed"||!a||ve?Jo(n,c):(a=c,ae(Cn,n),ae(wn,a),zn===null&&(zn=n)),ve&&ma(n,s.treeForkCount),t}return Qe(n),null;case 22:case 23:return ai(n),ad(),s=n.memoizedState!==null,t!==null?t.memoizedState!==null!==s&&(n.flags|=8192):s&&(n.flags|=8192),s?(a&536870912)!==0&&(n.flags&128)===0&&(Qe(n),n.subtreeFlags&6&&(n.flags|=8192)):Qe(n),a=n.updateQueue,a!==null&&qu(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),s=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(s=n.memoizedState.cachePool.pool),s!==a&&(n.flags|=2048),t!==null&&Ot(Hs),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),ga(fn),Qe(n),null;case 25:return null;case 30:return n.flags|=33554432,Qe(n),null}throw Error(r(156,n.tag))}function C1(t,n){switch(kh(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return ga(fn),T(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return pt(n),null;case 31:if(n.memoizedState!==null){if(ai(n),n.alternate===null)throw Error(r(340));Ps()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(ai(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(r(340));Ps()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return rd(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return T(),null;case 10:return ga(n.type),null;case 22:case 23:return ai(n),ad(),t!==null&&Ot(Hs),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return ga(fn),null;case 25:return null;default:return null}}function Jv(t,n){switch(kh(n),n.tag){case 3:ga(fn),T();break;case 26:case 27:case 5:pt(n);break;case 4:T();break;case 31:n.memoizedState!==null&&ai(n);break;case 13:ai(n);break;case 19:rd(n);break;case 10:ga(n.type);break;case 22:case 23:ai(n),ad(),t!==null&&Ot(Hs);break;case 24:ga(fn)}}function al(t,n){try{var a=n.updateQueue,s=a!==null?a.lastEffect:null;if(s!==null){var l=s.next;a=l;do{if((a.tag&t)===t){s=void 0;var c=a.create,_=a.inst;s=c(),_.destroy=s}a=a.next}while(a!==l)}}catch(E){Be(n,n.return,E)}}function Qa(t,n,a){try{var s=n.updateQueue,l=s!==null?s.lastEffect:null;if(l!==null){var c=l.next;s=c;do{if((s.tag&t)===t){var _=s.inst,E=_.destroy;if(E!==void 0){_.destroy=void 0,l=n;var N=a,j=E;try{j()}catch(at){Be(l,N,at)}}}s=s.next}while(s!==c)}}catch(at){Be(n,n.return,at)}}function $v(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{Vg(n,a)}catch(s){Be(t,t.return,s)}}}function t0(t,n,a){a.props=Ys(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(s){Be(t,n,s)}}function Yi(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var s=t.stateNode;break;case 30:var l=t.stateNode,c=ha(t.memoizedProps,l);(l.ref===null||l.ref.name!==c)&&(l.ref=oS(c)),s=l.ref;break;case 7:if(t.stateNode===null){var _=new ui(t);p(t.child,!1,vR,_,void 0,void 0),t.stateNode=_}s=t.stateNode;break;default:s=t.stateNode}typeof a=="function"?t.refCleanup=a(s):a.current=s}}catch(E){Be(t,n,E)}}function Dn(t,n){var a=t.ref,s=t.refCleanup;if(a!==null)if(typeof s=="function")try{s()}catch(l){Be(t,n,l)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(l){Be(t,n,l)}else a.current=null}function Wu(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var a=0;a<n.length;a++)dS(t.stateNode,n[a])}function e0(t){for(var n=t.return;n!==null&&(Id(n)&&dS(t.stateNode,n.stateNode),!zd(n));)n=n.return}function sl(t){for(var n=t.return;n!==null&&(Id(n)&&SR(t.stateNode,n.stateNode),!zd(n));)n=n.return}function zd(t){return t.tag===5||t.tag===3||t.tag===27}function Id(t){return t&&t.tag===7&&t.stateNode!==null}function Bd(t){var n=t.type,a=t.memoizedProps,s=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&s.focus();break t;case"img":a.src?s.src=a.src:a.srcSet&&(s.srcset=a.srcSet)}}catch(l){Be(t,t.return,l)}}function Fd(t,n,a){try{var s=t.stateNode;tR(s,t.type,a,n),s[kt]=n}catch(l){Be(t,t.return,l)}}function n0(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&as(t.type)||t.tag===4}function Hd(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||n0(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&as(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Gd(t,n,a,s){var l=t.tag;if(l===5||l===6)l=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(l,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(l),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Vi)),Wu(t,s),Ue=!0;else if(l!==4&&(l===27&&(Wu(t,s),s=null,as(t.type)&&(a=t.stateNode,n=null)),t=t.child,t!==null))for(Gd(t,n,a,s),t=t.sibling;t!==null;)Gd(t,n,a,s),t=t.sibling}function ju(t,n,a,s){var l=t.tag;if(l===5||l===6)l=t.stateNode,n?a.insertBefore(l,n):a.appendChild(l),Wu(t,s),Ue=!0;else if(l!==4&&(l===27&&(Wu(t,s),s=null,as(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(ju(t,n,a,s),t=t.sibling;t!==null;)ju(t,n,a,s),t=t.sibling}function i0(t){var n=t.stateNode,a=t.memoizedProps;try{for(var s=t.type,l=n.attributes;l.length;)n.removeAttributeNode(l[0]);Un(n,s,a),n[Dt]=t,n[kt]=a}catch(c){Be(t,t.return,c)}}var Zu=!1,si=null;function a0(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(Zu=!0)}var qi=null;function s0(){var t=qi;return qi=null,t}var Zn=0;function qr(t,n,a,s,l){return Zn=0,r0(t.child,n,a,s,l)}function r0(t,n,a,s,l){for(var c=!1;t!==null;){if(t.tag===5){var _=t.stateNode;if(s!==null){var E=Tp(_);s.push(E),E.view&&(c=!0)}else c||Tp(_).view&&(c=!0);Zu=!0,sS(_,Zn===0?n:n+"_"+Zn,a),Zn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&l||r0(t.child,n,a,s,l)&&(c=!0));t=t.sibling}return c}function Wi(t,n){for(;t!==null;)t.tag===5?rS(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||Wi(t.child,n)),t=t.sibling}function Ku(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(Ku(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(r(544));var a=n.name;n=da(n.default,n.share),n!=="none"&&(qr(t,a,n,null,!1)||Wi(t.child,!1))}t=t.sibling}}function Vd(t,n){if(t.tag===30){var a=t.stateNode,s=t.memoizedProps,l=ha(s,a),c=da(s.default,a.paired?s.share:s.enter);c!=="none"?qr(t,l,c,null,!1)?(Ku(t),a.paired||n||to(t,s.onEnter)):Wi(t.child,!1):Ku(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Vd(t,n),t=t.sibling;else Ku(t)}function Xd(t){if(si!==null&&si.size!==0){var n=si;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,s=a.name;if(s!=null&&s!=="auto"){var l=n.get(s);if(l!==void 0){var c=da(a.default,a.share);if(c!=="none"&&(qr(t,s,c,null,!1)?(c=t.stateNode,l.paired=c,c.paired=l,to(t,a.onShare)):Wi(t.child,!1)),n.delete(s),n.size===0)break}}}Xd(t)}t=t.sibling}}}function kd(t){if(t.tag===30){var n=t.memoizedProps,a=ha(n,t.stateNode),s=si!==null?si.get(a):void 0,l=da(n.default,s!==void 0?n.share:n.exit);l!=="none"&&(qr(t,a,l,null,!1)?s!==void 0?(l=t.stateNode,s.paired=l,l.paired=s,si.delete(a),to(t,n.onShare)):to(t,n.onExit):Wi(t.child,!1)),si!==null&&Xd(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)kd(t),t=t.sibling;else si!==null&&Xd(t)}function o0(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,a=ha(n,t.stateNode);n=da(n.default,n.update),t.flags&=-5,n!=="none"&&qr(t,a,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&o0(t);t=t.sibling}}function Yd(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,Wi(t.child,!1))}Yd(t)}t=t.sibling}}function Qu(t){if(t.tag===30)t.stateNode.paired=null,Wi(t.child,!1),Yd(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Qu(t),t=t.sibling;else Yd(t)}function l0(t){for(t=t.child;t!==null;)t.tag===30?Wi(t.child,!1):(t.subtreeFlags&33554432)!==0&&l0(t),t=t.sibling}function qd(t,n,a,s,l,c,_){for(var E=!1;n!==null;){if(n.tag===5){var N=n.stateNode;if(c!==null&&Zn<c.length){var j=c[Zn],at=Tp(N);(j.view||at.view)&&(E=!0);var mt;if(mt=(t.flags&4)===0)if(at.clip)mt=!0;else{mt=j.rect;var Y=at.rect;mt=mt.y!==Y.y||mt.x!==Y.x||mt.height!==Y.height||mt.width!==Y.width}mt&&(t.flags|=4),at.abs?at=!j.abs:(j=j.rect,at=at.rect,at=j.height!==at.height||j.width!==at.width),at&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&sS(N,Zn===0?a:a+"_"+Zn,l),E&&(t.flags&4)!==0||(qi===null&&(qi=[]),qi.push(N,Zn===0?s:s+"_"+Zn,n.memoizedProps)),Zn++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&_?t.flags|=n.flags&32:qd(t,n.child,a,s,l,c,_)&&(E=!0));n=n.sibling}return E}function u0(t,n){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,s=t.stateNode,l=ha(a,s),c=da(a.default,a.update),_;_=t.memoizedState,t.memoizedState=null,s=t;var E=t.child;Zn=0,l=qd(s,E,l,l,c,_,!1),(t.flags&4)!==0&&l&&to(t,a.onUpdate)}else(t.subtreeFlags&33554432)!==0&&u0(t);t=t.sibling}}var En=!1,ze=!1,ji=!1,Wd=!1,c0=typeof WeakSet=="function"?WeakSet:Set,Tn=null,Zi=!1,rl=!1,Ju=!1,jd=!1;function w1(t,n,a){if(t=t.containerInfo,Sp=co,t=pg(t),Oh(t)){if("selectionStart"in t)var s={start:t.selectionStart,end:t.selectionEnd};else t:{s=(s=t.ownerDocument)&&s.defaultView||window;var l=s.getSelection&&s.getSelection();if(l&&l.rangeCount!==0){s=l.anchorNode;var c=l.anchorOffset,_=l.focusNode;l=l.focusOffset;try{s.nodeType,_.nodeType}catch{s=null;break t}var E=0,N=-1,j=-1,at=0,mt=0,Y=t,et=null;e:for(;;){for(var Nt;Y!==s||c!==0&&Y.nodeType!==3||(N=E+c),Y!==_||l!==0&&Y.nodeType!==3||(j=E+l),Y.nodeType===3&&(E+=Y.nodeValue.length),(Nt=Y.firstChild)!==null;)et=Y,Y=Nt;for(;;){if(Y===t)break e;if(et===s&&++at===c&&(N=E),et===_&&++mt===l&&(j=E),(Nt=Y.nextSibling)!==null)break;Y=et,et=Y.parentNode}Y=Nt}s=N===-1||j===-1?null:{start:N,end:j}}else s=null}s=s||{start:0,end:0}}else s=null;for(xp={focusedElem:t,selectionRange:s},co=!1,a=(a&335544064)===a,Tn=n,n=a?9270:1024;Tn!==null;){if(t=Tn,a&&(s=t.deletions,s!==null))for(c=0;c<s.length;c++)a&&kd(s[c]);if(t.alternate===null&&(t.flags&2)!==0)a&&a0(t),$u(a);else{if(t.tag===22){if(s=t.alternate,t.memoizedState!==null){s!==null&&s.memoizedState===null&&a&&kd(s),$u(a);continue}else if(s!==null&&s.memoizedState!==null){a&&a0(t),$u(a);continue}}s=t.child,(t.subtreeFlags&n)!==0&&s!==null?(s.return=t,Tn=s):(a&&o0(t),$u(a))}}si=null}function $u(t){for(;Tn!==null;){var n=Tn,a=t,s=n.alternate,l=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((l&1024)!==0&&s!==null){a=void 0,l=s.memoizedProps,s=s.memoizedState;var c=n.stateNode;try{var _=Ys(n.type,l);a=c.getSnapshotBeforeUpdate(_,s),c.__reactInternalSnapshotBeforeUpdate=a}catch(E){Be(n,n.return,E)}}break;case 3:if((l&1024)!==0){if(s=n.stateNode.containerInfo,a=s.nodeType,a===9)Rp(s);else if(a===1)switch(s.nodeName){case"HEAD":case"HTML":case"BODY":Rp(s);break;default:s.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&s!==null&&(a=ha(s.memoizedProps,s.stateNode),l=n.memoizedProps,l=da(l.default,l.update),l!=="none"&&qr(s,a,l,s.memoizedState=[],!0));break;default:if((l&1024)!==0)throw Error(r(163))}if(s=n.sibling,s!==null){s.return=n.return,Tn=s;break}Tn=n.return}}function f0(t,n,a){var s=a.flags;switch(a.tag){case 0:case 11:case 15:Ki(t,a),s&4&&al(5,a);break;case 1:if(Ki(t,a),s&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(_){Be(a,a.return,_)}else{var l=Ys(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(l,n,t.__reactInternalSnapshotBeforeUpdate)}catch(_){Be(a,a.return,_)}}s&64&&$v(a),s&512&&Yi(a,a.return);break;case 3:if(Ki(t,a),s&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{Vg(t,n)}catch(_){Be(a,a.return,_)}}break;case 27:n===null&&s&4&&i0(a);case 26:case 5:Ki(t,a),n===null&&s&4&&Bd(a),s&512&&Yi(a,a.return);break;case 12:Ki(t,a);break;case 31:Ki(t,a),s&4&&m0(t,a);break;case 13:Ki(t,a),s&4&&_0(t,a),s&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=G1.bind(null,a),MR(t,a))));break;case 22:if(s=a.memoizedState!==null||En,!s){var c=n!==null&&n.memoizedState!==null||ze;n=En,l=ze,En=s,(ze=c)&&!l?(s=2,(a.subtreeFlags&8772)!==0&&(s|=1),Ui(t,a,s)):Ki(t,a),En=n,ze=l}break;case 30:Ki(t,a),s&512&&Yi(a,a.return);break;case 7:s&512&&Yi(a,a.return);default:Ki(t,a)}}function Zd(t,n){for(t=t.child;t!==null;)h0(t,n),t=t.sibling}function h0(t,n){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(n){var s=a.style;typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"}else{var l=t.stateNode,c=t.memoizedProps.style,_=c!=null&&c.hasOwnProperty("display")?c.display:null;l.style.display=_==null||typeof _=="boolean"?"":(""+_).trim()}}catch(N){Be(t,t.return,N)}Kd(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,Ue=!0}catch(N){Be(t,t.return,N)}break;case 18:try{var E=t.stateNode;n?aS(E,!0):aS(t.stateNode,!1)}catch(N){Be(t,t.return,N)}break;case 22:case 23:t.memoizedState===null&&Zd(t,n);break;default:Zd(t,n)}}function Kd(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var a=t,s=n;switch(a.tag){case 4:h0(a,s);break t;case 22:a.memoizedState===null&&Kd(a,s);break t;default:Kd(a,s)}}t=t.sibling}}function d0(t){var n=t.alternate;n!==null&&(t.alternate=null,d0(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&te(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var $e=null,Kn=!1;function wi(t,n,a){for(a=a.child;a!==null;)p0(t,n,a),a=a.sibling}function p0(t,n,a){if(tn&&typeof tn.onCommitFiberUnmount=="function")try{tn.onCommitFiberUnmount(Ee,a)}catch{}switch(a.tag){case 26:ze||Dn(a,n),wi(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!ze&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:ze||Dn(a,n),sl(a);var s=$e,l=Kn;as(a.type)&&($e=a.stateNode,Kn=!1),wi(t,n,a),vS(a.stateNode,a.type,a.memoizedProps),$e=s,Kn=l;break;case 5:ze||Dn(a,n),sl(a);case 6:if(a.tag===6&&sl(a),s=$e,l=Kn,$e=null,wi(t,n,a),$e=s,Kn=l,$e!==null)if(Kn)try{($e.nodeType===9?$e.body:$e.nodeName==="HTML"?$e.ownerDocument.body:$e).removeChild(a.stateNode),Ue=!0}catch(c){Be(a,n,c)}else try{$e.removeChild(a.stateNode),Ue=!0}catch(c){Be(a,n,c)}break;case 18:$e!==null&&(Kn?(t=$e,iS(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),fo(t)):iS($e,a.stateNode));break;case 4:s=$e,l=Kn,$e=a.stateNode.containerInfo,Kn=!0,wi(t,n,a),$e=s,Kn=l;break;case 0:case 11:case 14:case 15:Qa(2,a,n),ze||Qa(4,a,n),wi(t,n,a);break;case 1:ze||(Dn(a,n),s=a.stateNode,typeof s.componentWillUnmount=="function"&&t0(a,n,s)),wi(t,n,a);break;case 21:wi(t,n,a);break;case 22:ze=(s=ze)||a.memoizedState!==null,wi(t,n,a),ze=s;break;case 30:Dn(a,n),wi(t,n,a);break;case 7:ze||Dn(a,n),wi(t,n,a);break;default:wi(t,n,a)}}function m0(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{fo(t)}catch(a){Be(n,n.return,a)}}}function _0(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{fo(t)}catch(a){Be(n,n.return,a)}}function D1(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new c0),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new c0),n;default:throw Error(r(435,t.tag))}}function tc(t,n){var a=D1(t);n.forEach(function(s){if(!a.has(s)){a.add(s);var l=V1.bind(null,t,s);s.then(l,l)}})}function Xn(t,n,a){var s=n.deletions;if(s!==null)for(var l=0;l<s.length;l++){var c=s[l],_=t,E=n,N=E;t:for(;N!==null;){switch(N.tag){case 27:if(as(N.type)){$e=N.stateNode,Kn=!1;break t}break;case 5:$e=N.stateNode,Kn=!1;break t;case 3:case 4:$e=N.stateNode.containerInfo,Kn=!0;break t}N=N.return}if($e===null)throw Error(r(160));p0(_,E,c),$e=null,Kn=!1,_=c.alternate,_!==null&&(_.return=null),c.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)g0(n,t,a),n=n.sibling}var Di=null;function g0(t,n,a){var s=t.alternate,l=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(l&4&&(s=t.updateQueue,s=s!==null?s.events:null,s!==null))for(var c=0;c<s.length;c++){var _=s[c];_.ref.impl=_.nextImpl}Xn(n,t,a),kn(t),l&4&&(Qa(3,t,t.return),al(3,t),Qa(5,t,t.return));break;case 1:Xn(n,t,a),kn(t),l&512&&(ze||s===null||Dn(s,s.return)),l&64&&En&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(c=Di,Xn(n,t,a),kn(t),l&512&&(ze||s===null||Dn(s,s.return)),l&4)if(l=s!==null?s.memoizedState:null,a=t.memoizedState,s===null)if(a===null)if(t.stateNode===null)if(En)t.stateNode=tS(t.type,t.memoizedProps,n.containerInfo,t);else{t:{n=t.type,a=t.memoizedProps,l=c.ownerDocument||c;e:switch(n){case"title":s=l.getElementsByTagName("title")[0],(!s||s[Ne]||s[Dt]||s.namespaceURI==="http://www.w3.org/2000/svg"||s.hasAttribute("itemprop"))&&(s=l.createElement(n),l.head.insertBefore(s,l.querySelector("head > title"))),Un(s,n,a),s[Dt]=t,De(s),n=s;break t;case"link":if(c=TS("link","href",l).get(n+(a.href||""))){for(_=0;_<c.length;_++)if(s=c[_],s.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&s.getAttribute("rel")===(a.rel==null?null:a.rel)&&s.getAttribute("title")===(a.title==null?null:a.title)&&s.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){c.splice(_,1);break e}}s=l.createElement(n),Un(s,n,a),l.head.appendChild(s);break;case"meta":if(c=TS("meta","content",l).get(n+(a.content||""))){for(_=0;_<c.length;_++)if(s=c[_],s.getAttribute("content")===(a.content==null?null:""+a.content)&&s.getAttribute("name")===(a.name==null?null:a.name)&&s.getAttribute("property")===(a.property==null?null:a.property)&&s.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&s.getAttribute("charset")===(a.charSet==null?null:a.charSet)){c.splice(_,1);break e}}s=l.createElement(n),Un(s,n,a),l.head.appendChild(s);break;default:throw Error(r(468,n))}s[Dt]=t,De(s),n=s}t.stateNode=n}else En||Op(c,t.type,t.stateNode);else t.stateNode=ES(c,a,t.memoizedProps);else l!==a?(l===null?(n=s.stateNode,n===null||ze||n.parentNode.removeChild(n)):l.count--,a===null?En||Op(c,t.type,t.stateNode):ES(c,a,t.memoizedProps)):a===null&&t.stateNode!==null&&Fd(t,t.memoizedProps,s.memoizedProps);break;case 27:Xn(n,t,a),kn(t),l&512&&(ze||s===null||Dn(s,s.return)),s!==null&&l&4&&Fd(t,t.memoizedProps,s.memoizedProps);break;case 5:if(c=ji,ji=!1,Xn(n,t,a),ji=c,kn(t),l&512&&(ze||s===null||Dn(s,s.return)),t.flags&32){n=t.stateNode;try{Cr(n,""),Ue=!0}catch(at){Be(t,t.return,at)}}l&4&&t.stateNode!=null&&(n=t.memoizedProps,Fd(t,n,s!==null?s.memoizedProps:n)),l&1024&&(Wd=!0);break;case 6:if(Xn(n,t,a),kn(t),l&4){if(t.stateNode===null)throw Error(r(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n,Ue=!0}catch(at){Be(t,t.return,at)}}break;case 3:if(Ue=!1,mc=null,c=Di,Di=ml(n.containerInfo),Xn(n,t,a),Di=c,kn(t),l&4&&s!==null&&s.memoizedState.isDehydrated)try{fo(n.containerInfo)}catch(at){Be(t,t.return,at)}Wd&&(Wd=!1,v0(t)),Ue=!1;break;case 4:l=ji,ji=En,s=B_(),c=Di,Di=ml(t.stateNode.containerInfo),Xn(n,t,a),kn(t),Di=c,Ue&&rl&&(Ju=!0),Ue=s,ji=l;break;case 12:Xn(n,t,a),kn(t);break;case 31:Xn(n,t,a),kn(t),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,tc(t,n)));break;case 13:Xn(n,t,a),kn(t),t.child.flags&8192&&t.memoizedState!==null!=(s!==null&&s.memoizedState!==null)&&(ic=V()),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,tc(t,n)));break;case 22:c=t.memoizedState!==null,_=s!==null&&s.memoizedState!==null;var E=En,N=ze,j=ji;En=E||c,ji=j||c,ze=N||_,Xn(n,t,a),ze=N,ji=j,En=E,kn(t),l&8192&&(n=t.stateNode,n._visibility=c?n._visibility&-2:n._visibility|1,!c||s===null||_||En||ze||(n=_||ze,a=En,s=ze,En=c||En,ze=n,Ja(t,2),En=a,ze=s),!c&&ji||Zd(t,c)),l&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,tc(t,a))));break;case 19:Xn(n,t,a),kn(t),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,tc(t,n)));break;case 30:l&512&&(ze||s===null||Dn(s,s.return)),l=B_(),c=rl,_=(a&335544064)===a,E=t.memoizedProps,rl=_&&da(E.default,E.update)!=="none",Xn(n,t,a),kn(t),_&&s!==null&&Ue&&(t.flags|=4),rl=c,Ue=l;break;case 21:break;case 7:l&512&&(ze||s===null||Dn(s,s.return)),s&&s.stateNode!==null&&(s.stateNode._fragmentFiber=t);default:Xn(n,t,a),kn(t)}}function kn(t){var n=t.flags;if(n&2){try{for(var a,s=t.return;s!==null;){if(n0(s)){a=s;break}s=s.return}s=null;for(var l=t.return;l!==null;){if(Id(l)){var c=l.stateNode;s===null?s=[c]:s.push(c)}if(zd(l))break;l=l.return}var _=s;if(a==null)throw Error(r(160));switch(a.tag){case 27:var E=a.stateNode,N=Hd(t);ju(t,N,E,_);break;case 5:var j=a.stateNode;a.flags&32&&(Cr(j,""),a.flags&=-33);var at=Hd(t);ju(t,at,j,_);break;case 3:case 4:var mt=a.stateNode.containerInfo,Y=Hd(t);Gd(t,Y,mt,_);break;default:throw Error(r(161))}}catch(et){Be(t,t.return,et)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function v0(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;v0(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,co=!0,n.reset(),co=!1),t=t.sibling}}function Wr(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)S0(n,t),n=n.sibling;else u0(n)}function S0(t,n){var a=t.alternate;if(a===null)Vd(t,!1);else switch(t.tag){case 3:if(jd=Zi=!1,s0(),Wr(n,t),!Zi&&!Ju){if(t=qi,t!==null)for(var s=0;s<t.length;s+=3){a=t[s];var l=t[s+1];rS(a,t[s+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+l+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),jd=!0}qi=null;break;case 5:Wr(n,t);break;case 4:s=Zi,Zi=!1,Wr(n,t),Zi&&(Ju=!0),Zi=s;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?Vd(t,!1):Wr(n,t));break;case 30:s=Zi,l=s0(),Zi=!1,Wr(n,t),Zi&&(t.flags|=4);var c=t.memoizedProps,_=t.stateNode;n=ha(c,_),_=ha(a.memoizedProps,_);var E=da(c.default,c.update);E==="none"?n=!1:(c=a.memoizedState,a.memoizedState=null,a=t.child,Zn=0,n=qd(t,a,n,_,E,c,!0),Zn!==(c===null?0:c.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(to(t,t.memoizedProps.onUpdate),qi=l):l!==null&&(l.push.apply(l,qi),qi=l),Zi=(t.flags&32)!==0?!0:s;break;default:Wr(n,t)}}function Ki(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)f0(t,n.alternate,n),n=n.sibling}function Ja(t,n){for(t=t.child;t!==null;){var a=t,s=n;switch(a.tag){case 0:case 11:case 14:case 15:Qa(4,a,a.return),Ja(a,s);break;case 1:Dn(a,a.return);var l=a.stateNode;typeof l.componentWillUnmount=="function"&&t0(a,a.return,l),Ja(a,s);break;case 27:(s&2)!==0&&vS(a.stateNode,a.type,a.memoizedProps);case 5:Dn(a,a.return),a.tag!==5&&a.tag!==27||sl(a),Ja(a,s);break;case 6:sl(a);break;case 26:Dn(a,a.return),l=a.stateNode,a.memoizedState!==null||l===null||ze||l.parentNode.removeChild(l),Ja(a,s);break;case 22:a.memoizedState===null&&Ja(a,s);break;case 30:Dn(a,a.return),Ja(a,s);break;case 7:Dn(a,a.return);default:Ja(a,s)}t=t.sibling}}function Ui(t,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var s=n.alternate,l=t,c=n,_=c.flags,E=(a&1)!==0;switch(c.tag){case 0:case 11:case 15:Ui(l,c,a),al(4,c);break;case 1:if(Ui(l,c,a),s=c,l=s.stateNode,typeof l.componentDidMount=="function")try{l.componentDidMount()}catch(at){Be(s,s.return,at)}if(s=c,l=s.updateQueue,l!==null){var N=s.stateNode;try{var j=l.shared.hiddenCallbacks;if(j!==null)for(l.shared.hiddenCallbacks=null,l=0;l<j.length;l++)Gg(j[l],N)}catch(at){Be(s,s.return,at)}}E&&_&64&&$v(c),Yi(c,c.return);break;case 27:(a&2)!==0&&i0(c);case 5:c.tag!==5&&c.tag!==27||e0(c),Ui(l,c,a),E&&s===null&&_&4&&Bd(c),Yi(c,c.return);break;case 6:e0(c);break;case 26:N=c.stateNode,c.memoizedState!==null||N===null||En||Op(ml(N.ownerDocument),c.type,N),Ui(l,c,a),E&&s===null&&_&4&&Bd(c),Yi(c,c.return);break;case 12:Ui(l,c,a);break;case 31:Ui(l,c,a),E&&_&4&&m0(l,c);break;case 13:Ui(l,c,a),E&&_&4&&_0(l,c);break;case 22:c.memoizedState===null&&Ui(l,c,a),Yi(c,c.return);break;case 30:Ui(l,c,a),Yi(c,c.return);break;case 7:Yi(c,c.return);default:Ui(l,c,a)}n=n.sibling}}function Qd(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&Yo(a))}function Jd(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&Yo(t))}function vi(t,n,a,s){var l=(a&335544064)===a;if(n.subtreeFlags&(l?10262:10256))for(n=n.child;n!==null;)x0(t,n,a,s),n=n.sibling;else l&&l0(n)}function x0(t,n,a,s){var l=(a&335544064)===a;l&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&Qu(n);var c=n.flags;switch(n.tag){case 0:case 11:case 15:vi(t,n,a,s),c&2048&&al(9,n);break;case 1:vi(t,n,a,s);break;case 3:vi(t,n,a,s),l&&jd&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),c&2048&&(c=null,n.alternate!==null&&(c=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==c&&(n.refCount++,c!=null&&Yo(c)));break;case 12:if(c&2048){vi(t,n,a,s),c=n.stateNode;try{var _=n.memoizedProps,E=_.id,N=_.onPostCommit;typeof N=="function"&&N(E,n.alternate===null?"mount":"update",c.passiveEffectDuration,-0)}catch(j){Be(n,n.return,j)}}else vi(t,n,a,s);break;case 31:vi(t,n,a,s);break;case 13:vi(t,n,a,s);break;case 23:break;case 22:_=n.stateNode,E=n.alternate,n.memoizedState!==null?(l&&E!==null&&E.memoizedState===null&&Qu(E),_._visibility&2?vi(t,n,a,s):ol(t,n)):(l&&E!==null&&E.memoizedState!==null&&Qu(n),_._visibility&2?vi(t,n,a,s):(_._visibility|=2,jr(t,n,a,s,(n.subtreeFlags&10256)!==0||!1))),c&2048&&Qd(E,n);break;case 24:vi(t,n,a,s),c&2048&&Jd(n.alternate,n);break;case 30:l&&(c=n.alternate,c!==null&&(Wi(c.child,!0),Wi(n.child,!0))),vi(t,n,a,s);break;default:vi(t,n,a,s)}}function jr(t,n,a,s,l){for(l=l&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var c=t,_=n,E=a,N=s,j=_.flags;switch(_.tag){case 0:case 11:case 15:jr(c,_,E,N,l),al(8,_);break;case 23:break;case 22:var at=_.stateNode;_.memoizedState!==null?at._visibility&2?jr(c,_,E,N,l):ol(c,_):(at._visibility|=2,jr(c,_,E,N,l)),l&&j&2048&&Qd(_.alternate,_);break;case 24:jr(c,_,E,N,l),l&&j&2048&&Jd(_.alternate,_);break;default:jr(c,_,E,N,l)}n=n.sibling}}function ol(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,s=n,l=s.flags;switch(s.tag){case 22:ol(a,s),l&2048&&Qd(s.alternate,s);break;case 24:ol(a,s),l&2048&&Jd(s.alternate,s);break;default:ol(a,s)}n=n.sibling}}var qs=8192;function Ws(t,n,a){if(t.subtreeFlags&qs)for(t=t.child;t!==null;)y0(t,n,a),t=t.sibling}function y0(t,n,a){switch(t.tag){case 26:Ws(t,n,a),t.flags&qs&&(t.memoizedState!==null?zR(a,Di,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&CS(a,t)));break;case 5:Ws(t,n,a),t.flags&qs&&(t=t.stateNode,(n&335544128)===n&&CS(a,t));break;case 3:case 4:var s=Di;Di=ml(t.stateNode.containerInfo),Ws(t,n,a),Di=s;break;case 22:t.memoizedState===null&&(s=t.alternate,s!==null&&s.memoizedState!==null?(s=qs,qs=16777216,Ws(t,n,a),qs=s):Ws(t,n,a));break;case 30:if((t.flags&qs)!==0&&(s=t.memoizedProps.name,s!=null&&s!=="auto")){var l=t.stateNode;l.paired=null,si===null&&(si=new Map),si.set(s,l)}Ws(t,n,a);break;default:Ws(t,n,a)}}function M0(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function ll(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var s=n[a];Tn=s,T0(s,t)}M0(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)E0(t),t=t.sibling}function E0(t){switch(t.tag){case 0:case 11:case 15:ll(t),t.flags&2048&&Qa(9,t,t.return);break;case 3:ll(t);break;case 12:ll(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,ec(t)):ll(t);break;default:ll(t)}}function ec(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var s=n[a];Tn=s,T0(s,t)}M0(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:Qa(8,n,n.return),ec(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,ec(n));break;default:ec(n)}t=t.sibling}}function T0(t,n){for(;Tn!==null;){var a=Tn;switch(a.tag){case 0:case 11:case 15:Qa(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var s=a.memoizedState.cachePool.pool;s!=null&&s.refCount++}break;case 24:Yo(a.memoizedState.cache)}if(s=a.child,s!==null)s.return=a,Tn=s;else t:for(a=t;Tn!==null;){s=Tn;var l=s.sibling,c=s.return;if(d0(s),s===a){Tn=null;break t}if(l!==null){l.return=c,Tn=l;break t}Tn=c}}}var U1={getCacheForType:function(t){var n=Rn(fn),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return Rn(fn).controller.signal}},N1=typeof WeakMap=="function"?WeakMap:Map,Oe=0,We=null,ye=null,Te=0,Ie=0,ri=null,$a=!1,Zr=!1,$d=!1,Ma=0,on=0,ts=0,js=0,nc=0,oi=0,Kr=0,ul=null,Qn=null,tp=!1,ic=0,b0=0,ac=1/0,sc=null,es=null,en=0,Ni=null,Zs=null,Qi=0,ep=0,np=null,A0=null,Qr=null,Jr=null,$r=null,cl=0,rc=null;function li(){return(Oe&2)!==0&&Te!==0?Te&-Te:Et.T!==null?hp():Tt()}function R0(){if(oi===0)if((Te&536870912)===0||ve){var t=ua;ua<<=1,(ua&3932160)===0&&(ua=262144),oi=t}else oi=536870912;return t=Cn.current,t!==null&&(t.flags|=32),oi}function to(t,n){if(n!=null){var a=t.stateNode,s=a.ref;s===null&&(s=a.ref=oS(ha(t.memoizedProps,a))),Jr===null&&(Jr=[]),Jr.push(n.bind(null,s))}}function Jn(t,n,a){(t===We&&(Ie===2||Ie===9)||t.cancelPendingCommit!==null)&&(eo(t,0),ns(t,Te,oi,!1)),Ds(t,a),((Oe&2)===0||t!==We)&&(t===We&&((Oe&2)===0&&(js|=a),on===4&&ns(t,Te,oi,!1)),Ji(t))}function C0(t,n,a){if((Oe&6)!==0)throw Error(r(327));var s=!a&&(n&127)===0&&(n&t.expiredLanes)===0||za(t,n),l=s?P1(t,n):ap(t,n,!0),c=s;do{if(l===0){Zr&&!s&&ns(t,n,0,!1);break}else{if(a=t.current.alternate,c&&!L1(a)){l=ap(t,n,!1),c=!1;continue}if(l===2){if(c=n,t.errorRecoveryDisabledLanes&c)var _=0;else _=t.pendingLanes&-536870913,_=_!==0?_:_&536870912?536870912:0;if(_!==0){n=_;t:{var E=t;l=ul;var N=E.current.memoizedState.isDehydrated;if(N&&(eo(E,_).flags|=256),_=ap(E,_,!1),_!==2&&_!==6){if($d&&!N){E.errorRecoveryDisabledLanes|=c,js|=c,l=4;break t}c=Qn,Qn=l,c!==null&&(Qn===null?Qn=c:Qn.push.apply(Qn,c))}l=_}if(c=!1,l!==2)continue}}if(l===1){eo(t,0),ns(t,n,0,!0);break}t:{switch(s=t,c=l,c){case 0:case 1:throw Error(r(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:ns(s,n,oi,!$a);break t;case 2:Qn=null;break;case 3:case 5:break;default:throw Error(r(329))}if((n&62914560)===n&&(l=ic+300-V(),10<l)){if(ns(s,n,oi,!$a),ws(s,0,!0)!==0)break t;Qi=n,s.timeoutHandle=Ep(w0.bind(null,s,a,Qn,sc,tp,n,oi,js,Kr,$a,c,"Throttled",-0,0),l);break t}w0(s,a,Qn,sc,tp,n,oi,js,Kr,$a,c,null,-0,0)}}break}while(!0);Ji(t)}function w0(t,n,a,s,l,c,_,E,N,j,at,mt,Y,et){t.timeoutHandle=-1;var Nt=n.subtreeFlags,Yt=(c&335544064)===c;if(mt=null,(Yt||Nt&8192||(Nt&16785408)===16785408)&&(mt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Vi},si=null,y0(n,c,mt),Yt&&(Nt=mt,Yt=t.containerInfo,Yt=(Yt.nodeType===9?Yt:Yt.ownerDocument).__reactViewTransition,Yt!=null&&(Nt.count++,Nt.waitingForViewTransition=!0,Nt=vl.bind(Nt),Yt.finished.then(Nt,Nt))),Nt=(c&62914560)===c?ic-V():(c&4194048)===c?b0-V():0,Nt=IR(mt,Nt),Nt!==null)){Qi=c,t.cancelPendingCommit=Nt(I0.bind(null,t,n,c,a,s,l,_,E,N,j,at,mt,null,Y,et)),ns(t,c,_,!j);return}I0(t,n,c,a,s,l,_,E,N,j,at,mt)}function L1(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var s=0;s<a.length;s++){var l=a[s],c=l.getSnapshot;l=l.value;try{if(!ii(c(),l))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function ns(t,n,a,s){n=iu(t,n),n&=~nc,n&=~js,t.suspendedLanes|=n,t.pingedLanes&=~n,s&&(t.warmLanes|=n),s=t.expirationTimes;for(var l=n;0<l;){var c=31-On(l),_=1<<c;s[c]=-1,l&=~_}a!==0&&A(t,a,n)}function oc(){return(Oe&6)===0?(fl(0),!1):!0}function ip(){if(ye!==null){if(Ie===0)var t=ye.return;else t=ye,_a=zs=null,fd(t),Gr=null,jo=0,t=ye;for(;t!==null;)Jv(t.alternate,t),t=t.return;ye=null}}function eo(t,n){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,iR(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),Qi=0,ip(),We=t,ye=a=pa(t.current,null),Te=n,Ie=0,ri=null,$a=!1,Zr=za(t,n),$d=!1,Kr=oi=nc=js=ts=on=0,Qn=ul=null,tp=!1,Ma=iu(t,n),mu(),a}function D0(t,n){he=null,Et.H=Hu,n===Hr||n===Au?(n=Ig(),Ie=3):n===Jh?(n=Ig(),Ie=4):Ie=n===Ad?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,ri=n,ye===null&&(on=1,Gu(t,pi(n,t.current)))}function U0(){var t=Cn.current;return t===null?!0:(Te&4194048)===Te?zn===null:(Te&62914560)===Te||(Te&536870912)!==0?t===zn:!1}function N0(){var t=Et.H;return Et.H=Hu,t===null?Hu:t}function L0(){var t=Et.A;return Et.A=U1,t}function lc(){on=4,$a||(Te&4194048)!==Te&&Cn.current!==null||(Zr=!0),(ts&134217727)===0&&(js&134217727)===0||We===null||ns(We,Te,oi,!1)}function ap(t,n,a){var s=Oe;Oe|=2;var l=N0(),c=L0();(We!==t||Te!==n)&&(sc=null,eo(t,n)),n=!1;var _=on;t:do try{if(Ie!==0&&ye!==null){var E=ye,N=ri;switch(Ie){case 8:ip(),_=6;break t;case 3:case 2:case 9:case 6:Cn.current===null&&(n=!0);var j=Ie;if(Ie=0,ri=null,no(t,E,N,j),a&&Zr){_=0;break t}break;default:j=Ie,Ie=0,ri=null,no(t,E,N,j)}}O1(),_=on;break}catch(at){D0(t,at)}while(!0);return n&&t.shellSuspendCounter++,_a=zs=null,Oe=s,Et.H=l,Et.A=c,ye===null&&(We=null,Te=0,mu()),_}function O1(){for(;ye!==null;)O0(ye)}function P1(t,n){var a=Oe;Oe|=2;var s=N0(),l=L0();We!==t||Te!==n?(sc=null,ac=V()+500,eo(t,n)):Zr=za(t,n);t:do try{if(Ie!==0&&ye!==null){n=ye;var c=ri;e:switch(Ie){case 1:Ie=0,ri=null,no(t,n,c,1);break;case 2:case 9:if(Pg(c)){Ie=0,ri=null,P0(n);break}n=function(){Ie!==2&&Ie!==9||We!==t||(Ie=7),Ji(t)},c.then(n,n);break t;case 3:Ie=7;break t;case 4:Ie=5;break t;case 7:Pg(c)?(Ie=0,ri=null,P0(n)):(Ie=0,ri=null,no(t,n,c,7));break;case 5:var _=null;switch(ye.tag){case 26:_=ye.memoizedState;case 5:case 27:var E=ye;if(_?AS(_):E.stateNode.complete){Ie=0,ri=null;var N=E.sibling;if(N!==null)ye=N;else{var j=E.return;j!==null?(ye=j,uc(j)):ye=null}break e}}Ie=0,ri=null,no(t,n,c,5);break;case 6:Ie=0,ri=null,no(t,n,c,6);break;case 8:ip(),on=6;break t;default:throw Error(r(462))}}z1();break}catch(at){D0(t,at)}while(!0);return _a=zs=null,Et.H=s,Et.A=l,Oe=a,ye!==null?0:(We=null,Te=0,mu(),on)}function z1(){for(;ye!==null&&!It();)O0(ye)}function O0(t){var n=Kv(t.alternate,t,Ma);t.memoizedProps=t.pendingProps,n===null?uc(t):ye=n}function P0(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=Xv(a,n,n.pendingProps,n.type,void 0,Te);break;case 11:n=Xv(a,n,n.pendingProps,n.type.render,n.ref,Te);break;case 5:fd(n);var s=n;s===Mn&&(ve?(yu(s),s.tag===5&&s.stateNode!=null&&(Ke=s.stateNode)):(yu(s),ve=!0));default:Jv(a,n),n=ye=Tg(n,Ma),n=Kv(a,n,Ma)}t.memoizedProps=t.pendingProps,n===null?uc(t):ye=n}function no(t,n,a,s){_a=zs=null,fd(n),Gr=null,jo=0;var l=n.return;try{if(E1(t,l,n,a,Te)){on=1,Gu(t,pi(a,t.current)),ye=null;return}}catch(c){if(l!==null)throw ye=l,c;on=1,Gu(t,pi(a,t.current)),ye=null;return}n.flags&32768?(ve||s===1?t=!0:Zr||(Te&536870912)!==0?t=!1:($a=t=!0,(s===2||s===9||s===3||s===6)&&(s=Cn.current,s!==null&&s.tag===13&&(s.flags|=16384))),z0(n,t)):uc(n)}function uc(t){var n=t;do{if((n.flags&32768)!==0){z0(n,$a);return}t=n.return;var a=R1(n.alternate,n,Ma);if(a!==null){ye=a;return}if(n=n.sibling,n!==null){ye=n;return}ye=n=t}while(n!==null);on===0&&(on=5)}function z0(t,n){do{var a=C1(t.alternate,t);if(a!==null){a.flags&=32767,ye=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){ye=t;return}ye=t=a}while(t!==null);on=6,ye=null}function I0(t,n,a,s,l,c,_,E,N,j,at,mt){t.cancelPendingCommit=null;do cc();while(en!==0);if((Oe&6)!==0)throw Error(r(327));if(n!==null){if(n===t.current)throw Error(r(177));t===We&&(ye=We=null,Te=0),Zs=n,Ni=t,Qi=a,np=l,A0=s,I1(t,n,a,_,E,N,mt)}}function I1(t,n,a,s,l,c,_){var E=n.lanes|n.childLanes;if(ep=E,E|=Fh,_h(t,a,E,s,l,c),Jr=null,(a&335544064)===a?($r=f1(t),s=10262):($r=null,s=10256),(n.subtreeFlags&s)!==0||(n.flags&s)!==0?(t.callbackNode=null,t.callbackPriority=0,X1(yt,function(){return lp(),null})):(t.callbackNode=null,t.callbackPriority=0),Zu=!1,s=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||s){s=Et.T,Et.T=null,l=qt.p,qt.p=2,c=Oe,Oe|=4;try{w1(t,n,a)}finally{Oe=c,qt.p=l,Et.T=s}}en=1,Zu?Qr=uR(_,t.containerInfo,$r,sp,rp,F1,op,lp,B1):(sp(),rp(),op())}function B1(t){if(en!==0){var n=Ni.onRecoverableError;n(t,{componentStack:null})}}function F1(){en===3&&(en=0,S0(Zs,Ni),en=4)}function sp(){if(en===1){en=0;var t=Ni,n=Zs,a=Qi,s=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||s){s=Et.T,Et.T=null;var l=qt.p;qt.p=2;var c=Oe;Oe|=4;try{rl=Ju=!1,g0(n,t,a),a=xp;var _=pg(t.containerInfo),E=a.focusedElem,N=a.selectionRange;if(_!==E&&E&&E.ownerDocument&&dg(E.ownerDocument.documentElement,E)){if(N!==null&&Oh(E)){var j=N.start,at=N.end;if(at===void 0&&(at=j),"selectionStart"in E)E.selectionStart=j,E.selectionEnd=Math.min(at,E.value.length);else{var mt=E.ownerDocument||document,Y=mt&&mt.defaultView||window;if(Y.getSelection){var et=Y.getSelection(),Nt=E.textContent.length,Yt=Math.min(N.start,Nt),de=N.end===void 0?Yt:Math.min(N.end,Nt);!et.extend&&Yt>de&&(_=de,de=Yt,Yt=_);var W=hg(E,Yt),H=hg(E,de);if(W&&H&&(et.rangeCount!==1||et.anchorNode!==W.node||et.anchorOffset!==W.offset||et.focusNode!==H.node||et.focusOffset!==H.offset)){var $=mt.createRange();$.setStart(W.node,W.offset),et.removeAllRanges(),Yt>de?(et.addRange($),et.extend(H.node,H.offset)):($.setEnd(H.node,H.offset),et.addRange($))}}}}for(mt=[],et=E;et=et.parentNode;)et.nodeType===1&&mt.push({element:et,left:et.scrollLeft,top:et.scrollTop});for(typeof E.focus=="function"&&E.focus(),E=0;E<mt.length;E++){var dt=mt[E];dt.element.scrollLeft=dt.left,dt.element.scrollTop=dt.top}}co=!!Sp,xp=Sp=null}finally{Oe=c,qt.p=l,Et.T=s}}t.current=n,en=2}}function rp(){if(en===2){en=0;var t=Ni,n=Zs,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=Et.T,Et.T=null;var s=qt.p;qt.p=2;var l=Oe;Oe|=4;try{f0(t,n.alternate,n)}finally{Oe=l,qt.p=s,Et.T=a}}en=3}}function op(){if(en===4||en===3){en=0;var t=Qr;Qr=null,fe();var n=Ni,a=Zs,s=Qi,l=A0,c=(s&335544064)===s?10262:10256;if((a.subtreeFlags&c)!==0||(a.flags&c)!==0?en=5:(en=0,Zs=Ni=null,B0(n,n.pendingLanes)),c=n.pendingLanes,c===0&&(es=null),J(s),a=a.stateNode,tn&&typeof tn.onCommitFiberRoot=="function")try{tn.onCommitFiberRoot(Ee,a,void 0,(a.current.flags&128)===128)}catch{}if(l!==null){a=Et.T,c=qt.p,qt.p=2,Et.T=null;try{for(var _=n.onRecoverableError,E=0;E<l.length;E++){var N=l[E];_(N.value,{componentStack:N.stack})}}finally{Et.T=a,qt.p=c}}if(l=Jr,_=$r,$r=null,l!==null&&(Jr=null,_===null&&(_=[]),t!==null))for(N=0;N<l.length;N++)a=(0,l[N])(_),a!==void 0&&t.finished.finally(a);(Qi&3)!==0&&cc(),Ji(n),c=n.pendingLanes,(s&261930)!==0&&(c&42)!==0?n===rc?cl++:(cl=0,rc=n):(cl=0,rc=null),fl(0)}}function B0(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,Yo(n)))}function cc(){return Qr!==null&&(Qr.skipTransition(),Qr=null),sp(),rp(),op(),lp()}function lp(){if(en!==5)return!1;var t=Ni,n=ep;ep=0;var a=J(Qi),s=Et.T,l=qt.p;try{qt.p=32>a?32:a,Et.T=null,a=np,np=null;var c=Ni,_=Qi;if(en=0,Zs=Ni=null,Qi=0,(Oe&6)!==0)throw Error(r(331));var E=Oe;if(Oe|=4,E0(c.current),x0(c,c.current,_,a),Oe=E,fl(0,!1),tn&&typeof tn.onPostCommitFiberRoot=="function")try{tn.onPostCommitFiberRoot(Ee,c)}catch{}return!0}finally{qt.p=l,Et.T=s,B0(t,n)}}function F0(t,n,a){n=pi(a,n),n=bd(t.stateNode,n,2),t=Wa(t,n,2),t!==null&&(Ds(t,2),Ji(t))}function Be(t,n,a){if(t.tag===3)F0(t,t,a);else for(;n!==null;){if(n.tag===3){F0(n,t,a);break}else if(n.tag===1){var s=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof s.componentDidCatch=="function"&&(es===null||!es.has(s))){t=pi(a,t),a=Pv(2),s=Wa(n,a,2),s!==null&&(zv(a,s,n,t),Ds(s,2),Ji(s));break}}n=n.return}}function up(t,n,a){var s=t.pingCache;if(s===null){s=t.pingCache=new N1;var l=new Set;s.set(n,l)}else l=s.get(n),l===void 0&&(l=new Set,s.set(n,l));l.has(a)||($d=!0,l.add(a),t=H1.bind(null,t,n,a),n.then(t,t))}function H1(t,n,a){var s=t.pingCache;s!==null&&s.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,We===t&&(Te&a)===a&&((on===4||on===3&&(Te&62914560)===Te&&300>V()-ic)&&(Oe&2)===0?eo(t,0):nc|=a,Kr===Te&&(Kr=0)),Ji(t)}function H0(t,n){n===0&&(n=au()),t=Ls(t,n),t!==null&&(Ds(t,n),Ji(t))}function G1(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),H0(t,a)}function V1(t,n){var a=0;switch(t.tag){case 31:case 13:var s=t.stateNode,l=t.memoizedState;l!==null&&(a=l.retryLane);break;case 19:s=t.stateNode;break;case 22:s=t.stateNode._retryCache;break;default:throw Error(r(314))}s!==null&&s.delete(n),H0(t,a)}function X1(t,n){return ie(t,n)}var io=null,ao=null,cp=!1,fc=!1,fp=!1,is=0;function Ji(t){t!==ao&&t.next===null&&(ao===null?io=ao=t:ao=ao.next=t),fc=!0,cp||(cp=!0,Y1())}function fl(t,n){if(!fp&&fc){fp=!0;do for(var a=!1,s=io;s!==null;){if(t!==0){var l=s.pendingLanes;if(l===0)var c=0;else{var _=s.suspendedLanes,E=s.pingedLanes;c=(1<<31-On(42|t)+1)-1,c&=l&~(_&~E),c=c&201326741?c&201326741|1:c?c|2:0}c!==0&&(a=!0,k0(s,c))}else c=Te,c=ws(s,s===We?c:0,s.cancelPendingCommit!==null||s.timeoutHandle!==-1),(c&3)===0||za(s,c)||(a=!0,k0(s,c));s=s.next}while(a);fp=!1}}function k1(){G0()}function G0(){fc=cp=!1;var t=0;is!==0&&nR()&&(t=is);for(var n=V(),a=null,s=io;s!==null;){var l=s.next,c=V0(s,n);c===0?(s.next=null,a===null?io=l:a.next=l,l===null&&(ao=a)):(a=s,(t!==0||(c&3)!==0)&&(fc=!0)),s=l}en!==0&&en!==5||fl(t),is!==0&&(is=0)}function V0(t,n){for(var a=t.suspendedLanes,s=t.pingedLanes,l=t.expirationTimes,c=t.pendingLanes&-62914561;0<c;){var _=31-On(c),E=1<<_,N=l[_];N===-1?((E&a)===0||(E&s)!==0)&&(l[_]=mh(E,n)):N<=n&&(t.expiredLanes|=E),c&=~E}if(n=We,a=Te,a=ws(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),s=t.callbackNode,a===0||t===n&&(Ie===2||Ie===9)||t.cancelPendingCommit!==null)return s!==null&&s!==null&&Zt(s),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||za(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(s!==null&&Zt(s),J(a)){case 2:case 8:a=Vt;break;case 32:a=yt;break;case 268435456:a=Wt;break;default:a=yt}return s=X0.bind(null,t),a=ie(a,s),t.callbackPriority=n,t.callbackNode=a,n}return s!==null&&s!==null&&Zt(s),t.callbackPriority=2,t.callbackNode=null,2}function X0(t,n){if(en!==0&&en!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(cc()&&t.callbackNode!==a)return null;var s=Te;return s=ws(t,t===We?s:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),s===0?null:(C0(t,s,n),V0(t,V()),t.callbackNode!=null&&t.callbackNode===a?X0.bind(null,t):null)}function k0(t,n){if(cc())return null;C0(t,n,!0)}function Y1(){aR(function(){(Oe&6)!==0?ie(Ut,k1):G0()})}function hp(){if(is===0){var t=Fs;t===0&&(t=Rs,Rs<<=1,(Rs&261888)===0&&(Rs=256)),is=t}return is}function Y0(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:ou(t)}function q1(t,n,a,s,l){if(n==="submit"&&a&&a.stateNode===l){var c=Y0((l[kt]||null).action),_=s.submitter;_&&(n=(n=_[kt]||null)?Y0(n.formAction):_.getAttribute("formAction"),n!==null&&(c=n,_=null));var E=new fu("action","action",null,s,l);t.push({event:E,listeners:[{instance:null,listener:function(){if(s.defaultPrevented){if(is!==0){var N=new FormData(l,_);xd(a,{pending:!0,data:N,method:l.method,action:c},null,N)}}else typeof c=="function"&&(E.preventDefault(),N=new FormData(l,_),xd(a,{pending:!0,data:N,method:l.method,action:c},c,N))},currentTarget:l}]})}}for(var dp=0;dp<Bh.length;dp++){var pp=Bh[dp],W1=pp.toLowerCase(),j1=pp[0].toUpperCase()+pp.slice(1);Ci(W1,"on"+j1)}Ci(gg,"onAnimationEnd"),Ci(vg,"onAnimationIteration"),Ci(Sg,"onAnimationStart"),Ci("dblclick","onDoubleClick"),Ci("focusin","onFocus"),Ci("focusout","onBlur"),Ci(i1,"onTransitionRun"),Ci(a1,"onTransitionStart"),Ci(s1,"onTransitionCancel"),Ci(xg,"onTransitionEnd"),sn("onMouseEnter",["mouseout","mouseover"]),sn("onMouseLeave",["mouseout","mouseover"]),sn("onPointerEnter",["pointerout","pointerover"]),sn("onPointerLeave",["pointerout","pointerover"]),cn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),cn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),cn("onBeforeInput",["compositionend","keypress","textInput","paste"]),cn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),cn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),cn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var hl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Z1=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(hl));function q0(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var s=t[a],l=s.event;s=s.listeners;t:{var c=void 0;if(n)for(var _=s.length-1;0<=_;_--){var E=s[_],N=E.instance,j=E.currentTarget;if(E=E.listener,N!==c&&l.isPropagationStopped())break t;c=E,l.currentTarget=j;try{c(l)}catch(at){pu(at)}l.currentTarget=null,c=N}else for(_=0;_<s.length;_++){if(E=s[_],N=E.instance,j=E.currentTarget,E=E.listener,N!==c&&l.isPropagationStopped())break t;c=E,l.currentTarget=j;try{c(l)}catch(at){pu(at)}l.currentTarget=null,c=N}}}}function Me(t,n){var a=n[$t];a===void 0&&(a=n[$t]=new Set);var s=t+"__bubble";a.has(s)||(W0(n,t,2,!1),a.add(s))}function mp(t,n,a){var s=0;n&&(s|=4),W0(a,t,s,n)}var hc="_reactListening"+Math.random().toString(36).slice(2);function _p(t){if(!t[hc]){t[hc]=!0,Ze.forEach(function(a){a!=="selectionchange"&&(Z1.has(a)||mp(a,!1,t),mp(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[hc]||(n[hc]=!0,mp("selectionchange",!1,n))}}function W0(t,n,a,s){switch(zS(n)){case 2:var l=GR;break;case 8:l=VR;break;default:l=zp}a=l.bind(null,n,a,t),l=void 0,!Th||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(l=!0),s?l!==void 0?t.addEventListener(n,a,{capture:!0,passive:l}):t.addEventListener(n,a,!0):l!==void 0?t.addEventListener(n,a,{passive:l}):t.addEventListener(n,a,!1)}function gp(t,n,a,s,l){var c=s;if((n&1)===0&&(n&2)===0&&s!==null)t:for(;;){if(s===null)return;var _=s.tag;if(_===3||_===4){var E=s.stateNode.containerInfo;if(E===l)break;if(_===4)for(_=s.return;_!==null;){var N=_.tag;if((N===3||N===4)&&_.stateNode.containerInfo===l)return;_=_.return}for(;E!==null;){if(_=Le(E),_===null)return;if(N=_.tag,N===5||N===6||N===26||N===27){s=c=_;continue t}E=E.parentNode}}s=s.return}W_(function(){var j=c,at=Mh(a),mt=[];t:{var Y=yg.get(t);if(Y!==void 0){var et=fu,Nt=t;switch(t){case"keypress":if(uu(a)===0)break t;case"keydown":case"keyup":et=LA;break;case"focusin":Nt="focus",et=Ch;break;case"focusout":Nt="blur",et=Ch;break;case"beforeblur":case"afterblur":et=Ch;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":et=K_;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":et=yA;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":et=BA;break;case gg:case vg:case Sg:et=TA;break;case xg:et=HA;break;case"scroll":case"scrollend":et=SA;break;case"wheel":et=VA;break;case"copy":case"cut":case"paste":et=AA;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":et=J_;break;case"submit":et=zA;break;case"toggle":case"beforetoggle":et=kA}var Yt=(n&4)!==0,de=!Yt&&(t==="scroll"||t==="scrollend"),W=Yt?Y!==null?Y+"Capture":null:Y;Yt=[];for(var H=j,$;H!==null;){var dt=H;if($=dt.stateNode,dt=dt.tag,dt!==5&&dt!==26&&dt!==27||$===null||W===null||(dt=Oo(H,W),dt!=null&&Yt.push(dl(H,dt,$))),de)break;H=H.return}0<Yt.length&&(Y=new et(Y,Nt,null,a,at),mt.push({event:Y,listeners:Yt}))}}if((n&7)===0){t:{if(et=t==="mouseover"||t==="pointerover",Y=t==="mouseout"||t==="pointerout",et&&a!==yh&&(Nt=a.relatedTarget||a.fromElement)&&(Le(Nt)||Nt[ne]))break t;(Y||et)&&(Nt=at.window===at?at:(et=at.ownerDocument)?et.defaultView||et.parentWindow:window,Y?(et=a.relatedTarget||a.toElement,Y=j,et=et?Le(et):null,et!==null&&(de=f(et),Yt=et.tag,et!==de||Yt!==5&&Yt!==27&&Yt!==6)&&(et=null)):(Y=null,et=j),Y!==et&&(Yt=K_,dt="onMouseLeave",W="onMouseEnter",H="mouse",(t==="pointerout"||t==="pointerover")&&(Yt=J_,dt="onPointerLeave",W="onPointerEnter",H="pointer"),de=Y==null?Nt:Sn(Y),$=et==null?Nt:Sn(et),Nt=new Yt(dt,H+"leave",Y,a,at),Nt.target=de,Nt.relatedTarget=$,dt=null,Le(at)===j&&(Yt=new Yt(W,H+"enter",et,a,at),Yt.target=$,Yt.relatedTarget=de,dt=Yt),de=dt,Yt=Y&&et?B(Y,et,K1):null,Y!==null&&j0(mt,Nt,Y,Yt,!1),et!==null&&de!==null&&j0(mt,de,et,Yt,!0)))}t:{if(Y=j?Sn(j):window,et=Y.nodeName&&Y.nodeName.toLowerCase(),et==="select"||et==="input"&&Y.type==="file")var Gt=rg;else if(ag(Y))if(og)Gt=t1;else{Gt=JA;var be=QA}else et=Y.nodeName,!et||et.toLowerCase()!=="input"||Y.type!=="checkbox"&&Y.type!=="radio"?j&&xh(j.elementType)&&(Gt=rg):Gt=$A;if(Gt&&(Gt=Gt(t,j))){sg(mt,Gt,a,at);break t}be&&be(t,Y,j)}switch(be=j?Sn(j):window,t){case"focusin":(ag(be)||be.contentEditable==="true")&&(Nr=be,Ph=j,Vo=null);break;case"focusout":Vo=Ph=Nr=null;break;case"mousedown":zh=!0;break;case"contextmenu":case"mouseup":case"dragend":zh=!1,mg(mt,a,at);break;case"selectionchange":if(n1)break;case"keydown":case"keyup":mg(mt,a,at)}var Jt;if(Dh)t:{switch(t){case"compositionstart":var se="onCompositionStart";break t;case"compositionend":se="onCompositionEnd";break t;case"compositionupdate":se="onCompositionUpdate";break t}se=void 0}else Ur?ng(t,a)&&(se="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(se="onCompositionStart");se&&($_&&a.locale!=="ko"&&(Ur||se!=="onCompositionStart"?se==="onCompositionEnd"&&Ur&&(Jt=j_()):(Ba=at,bh="value"in Ba?Ba.value:Ba.textContent,Ur=!0)),be=dc(j,se),0<be.length&&(se=new Q_(se,t,null,a,at),mt.push({event:se,listeners:be}),Jt?se.data=Jt:(Jt=ig(a),Jt!==null&&(se.data=Jt)))),(Jt=qA?WA(t,a):jA(t,a))&&(se=dc(j,"onBeforeInput"),0<se.length&&(be=new Q_("onBeforeInput","beforeinput",null,a,at),mt.push({event:be,listeners:se}),be.data=Jt)),q1(mt,t,j,a,at)}q0(mt,n)})}function dl(t,n,a){return{instance:t,listener:n,currentTarget:a}}function dc(t,n){for(var a=n+"Capture",s=[];t!==null;){var l=t,c=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||c===null||(l=Oo(t,a),l!=null&&s.unshift(dl(t,l,c)),l=Oo(t,n),l!=null&&s.push(dl(t,l,c))),t.tag===3)return s;t=t.return}return[]}function K1(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function j0(t,n,a,s,l){for(var c=n._reactName,_=[];a!==null&&a!==s;){var E=a,N=E.alternate,j=E.stateNode;if(E=E.tag,N!==null&&N===s)break;E!==5&&E!==26&&E!==27||j===null||(N=j,l?(j=Oo(a,c),j!=null&&_.unshift(dl(a,j,N))):l||(j=Oo(a,c),j!=null&&_.push(dl(a,j,N)))),a=a.return}_.length!==0&&t.push({event:n,listeners:_})}var Q1=/\r\n?/g,J1=/\u0000|\uFFFD/g;function Z0(t){return(typeof t=="string"?t:""+t).replace(Q1,`
`).replace(J1,"")}function K0(t,n){return n=Z0(n),Z0(t)===n}function Fe(t,n,a,s,l,c){switch(a){case"children":if(typeof s=="string")n==="body"||n==="textarea"&&s===""||Cr(t,s);else if(typeof s=="number"||typeof s=="bigint")n!=="body"&&Cr(t,""+s);else return;break;case"className":ru(t,"class",s);break;case"tabIndex":ru(t,"tabindex",s);break;case"dir":case"role":case"viewBox":case"width":case"height":ru(t,a,s);break;case"style":Y_(t,s,c);return;case"data":if(n!=="object"){ru(t,"data",s);break}case"src":case"href":if(s===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(s==null||typeof s=="function"||typeof s=="symbol"||typeof s=="boolean"){t.removeAttribute(a);break}s=ou(s),t.setAttribute(a,s);break;case"action":case"formAction":if(typeof s=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof c=="function"&&(a==="formAction"?(n!=="input"&&Fe(t,n,"name",l.name,l,null),Fe(t,n,"formEncType",l.formEncType,l,null),Fe(t,n,"formMethod",l.formMethod,l,null),Fe(t,n,"formTarget",l.formTarget,l,null)):(Fe(t,n,"encType",l.encType,l,null),Fe(t,n,"method",l.method,l,null),Fe(t,n,"target",l.target,l,null)));if(s==null||typeof s=="symbol"||typeof s=="boolean"){t.removeAttribute(a);break}s=ou(s),t.setAttribute(a,s);break;case"onClick":s!=null&&(t.onclick=Vi);return;case"onScroll":s!=null&&Me("scroll",t);return;case"onScrollEnd":s!=null&&Me("scrollend",t);return;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(r(61));if(a=s.__html,a!=null){if(l.children!=null)throw Error(r(60));c?.__html!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=s&&typeof s!="function"&&typeof s!="symbol";break;case"muted":t.muted=s&&typeof s!="function"&&typeof s!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(s==null||typeof s=="function"||typeof s=="boolean"||typeof s=="symbol"){t.removeAttribute("xlink:href");break}a=ou(s),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":s!=null&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,s):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":s&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":s===!0?t.setAttribute(a,""):s!==!1&&s!=null&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,s):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":s!=null&&typeof s!="function"&&typeof s!="symbol"&&!isNaN(s)&&1<=s?t.setAttribute(a,s):t.removeAttribute(a);break;case"rowSpan":case"start":s==null||typeof s=="function"||typeof s=="symbol"||isNaN(s)?t.removeAttribute(a):t.setAttribute(a,s);break;case"popover":Me("beforetoggle",t),Me("toggle",t),su(t,"popover",s);break;case"xlinkActuate":ca(t,"http://www.w3.org/1999/xlink","xlink:actuate",s);break;case"xlinkArcrole":ca(t,"http://www.w3.org/1999/xlink","xlink:arcrole",s);break;case"xlinkRole":ca(t,"http://www.w3.org/1999/xlink","xlink:role",s);break;case"xlinkShow":ca(t,"http://www.w3.org/1999/xlink","xlink:show",s);break;case"xlinkTitle":ca(t,"http://www.w3.org/1999/xlink","xlink:title",s);break;case"xlinkType":ca(t,"http://www.w3.org/1999/xlink","xlink:type",s);break;case"xmlBase":ca(t,"http://www.w3.org/XML/1998/namespace","xml:base",s);break;case"xmlLang":ca(t,"http://www.w3.org/XML/1998/namespace","xml:lang",s);break;case"xmlSpace":ca(t,"http://www.w3.org/XML/1998/namespace","xml:space",s);break;case"is":su(t,"is",s);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=gA.get(a)||a,su(t,a,s);else return}Ue=!0}function vp(t,n,a,s,l,c){switch(a){case"style":Y_(t,s,c);return;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(r(61));if(a=s.__html,a!=null){if(l.children!=null)throw Error(r(60));c?.__html!==a&&(t.innerHTML=a)}}break;case"children":if(typeof s=="string")Cr(t,s);else if(typeof s=="number"||typeof s=="bigint")Cr(t,""+s);else return;break;case"onScroll":s!=null&&Me("scroll",t);return;case"onScrollEnd":s!=null&&Me("scrollend",t);return;case"onClick":s!=null&&(t.onclick=Vi);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Hn.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(l=a.endsWith("Capture"),c=a.slice(2,l?a.length-7:void 0),n=t[kt]||null,n=n!=null?n[a]:null,typeof n=="function"&&t.removeEventListener(c,n,l),typeof s=="function")){typeof n!="function"&&n!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(c,s,l);break t}Ue=!0,a in t?t[a]=s:s===!0?t.setAttribute(a,""):su(t,a,s)}return}Ue=!0}function Un(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Me("error",t),Me("load",t);var s=!1,l=!1,c;for(c in a)if(a.hasOwnProperty(c)){var _=a[c];if(_!=null)switch(c){case"src":s=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:Fe(t,n,c,_,a,null)}}l&&Fe(t,n,"srcSet",a.srcSet,a,null),s&&Fe(t,n,"src",a.src,a,null);return;case"input":Me("invalid",t);var E=c=_=l=null,N=null,j=null;for(s in a)if(a.hasOwnProperty(s)){var at=a[s];if(at!=null)switch(s){case"name":l=at;break;case"type":_=at;break;case"checked":N=at;break;case"defaultChecked":j=at;break;case"value":c=at;break;case"defaultValue":E=at;break;case"children":case"dangerouslySetInnerHTML":if(at!=null)throw Error(r(137,n));break;default:Fe(t,n,s,at,a,null)}}G_(t,c,E,N,j,_,l,!1);return;case"select":Me("invalid",t),s=_=c=null;for(l in a)if(a.hasOwnProperty(l)&&(E=a[l],E!=null))switch(l){case"value":c=E;break;case"defaultValue":_=E;break;case"multiple":s=E;default:Fe(t,n,l,E,a,null)}n=c,a=_,t.multiple=!!s,n!=null?Rr(t,!!s,n,!1):a!=null&&Rr(t,!!s,a,!0);return;case"textarea":Me("invalid",t),c=l=s=null;for(_ in a)if(a.hasOwnProperty(_)&&(E=a[_],E!=null))switch(_){case"value":s=E;break;case"defaultValue":l=E;break;case"children":c=E;break;case"dangerouslySetInnerHTML":if(E!=null)throw Error(r(91));break;default:Fe(t,n,_,E,a,null)}X_(t,s,l,c);return;case"option":for(N in a)a.hasOwnProperty(N)&&(s=a[N],s!=null)&&(N==="selected"?t.selected=s&&typeof s!="function"&&typeof s!="symbol":Fe(t,n,N,s,a,null));return;case"dialog":Me("beforetoggle",t),Me("toggle",t),Me("cancel",t),Me("close",t);break;case"iframe":case"object":Me("load",t);break;case"video":case"audio":for(s=0;s<hl.length;s++)Me(hl[s],t);break;case"image":Me("error",t),Me("load",t);break;case"details":Me("toggle",t);break;case"embed":case"source":case"link":Me("error",t),Me("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(j in a)if(a.hasOwnProperty(j)&&(s=a[j],s!=null))switch(j){case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:Fe(t,n,j,s,a,null)}return;default:if(xh(n)){for(at in a)a.hasOwnProperty(at)&&(s=a[at],s!==void 0&&vp(t,n,at,s,a,void 0));return}}for(E in a)a.hasOwnProperty(E)&&(s=a[E],s!=null&&Fe(t,n,E,s,a,null))}var $1={};function tR(t,n,a,s){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,c=null,_=null,E=null,N=null,j=null,at=null;for(et in a){var mt=a[et];if(a.hasOwnProperty(et)&&mt!=null)switch(et){case"checked":break;case"value":break;case"defaultValue":N=mt;default:s.hasOwnProperty(et)||Fe(t,n,et,null,s,mt)}}for(var Y in s){var et=s[Y];if(mt=a[Y],s.hasOwnProperty(Y)&&(et!=null||mt!=null))switch(Y){case"type":et!==mt&&(Ue=!0),c=et;break;case"name":et!==mt&&(Ue=!0),l=et;break;case"checked":et!==mt&&(Ue=!0),j=et;break;case"defaultChecked":et!==mt&&(Ue=!0),at=et;break;case"value":et!==mt&&(Ue=!0),_=et;break;case"defaultValue":et!==mt&&(Ue=!0),E=et;break;case"children":case"dangerouslySetInnerHTML":if(et!=null)throw Error(r(137,n));break;default:et!==mt&&Fe(t,n,Y,et,s,mt)}}vh(t,_,E,N,j,at,c,l);return;case"select":et=_=E=Y=null;for(c in a)if(N=a[c],a.hasOwnProperty(c)&&N!=null)switch(c){case"value":break;case"multiple":et=N;default:s.hasOwnProperty(c)||Fe(t,n,c,null,s,N)}for(l in s)if(c=s[l],N=a[l],s.hasOwnProperty(l)&&(c!=null||N!=null))switch(l){case"value":c!==N&&(Ue=!0),Y=c;break;case"defaultValue":c!==N&&(Ue=!0),E=c;break;case"multiple":c!==N&&(Ue=!0),_=c;default:c!==N&&Fe(t,n,l,c,s,N)}n=E,a=_,s=et,Y!=null?Rr(t,!!a,Y,!1):!!s!=!!a&&(n!=null?Rr(t,!!a,n,!0):Rr(t,!!a,a?[]:"",!1));return;case"textarea":et=Y=null;for(E in a)if(l=a[E],a.hasOwnProperty(E)&&l!=null&&!s.hasOwnProperty(E))switch(E){case"value":break;case"children":break;default:Fe(t,n,E,null,s,l)}for(_ in s)if(l=s[_],c=a[_],s.hasOwnProperty(_)&&(l!=null||c!=null))switch(_){case"value":l!==c&&(Ue=!0),Y=l;break;case"defaultValue":l!==c&&(Ue=!0),et=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(r(91));break;default:l!==c&&Fe(t,n,_,l,s,c)}V_(t,Y,et);return;case"option":for(var Nt in a)Y=a[Nt],a.hasOwnProperty(Nt)&&Y!=null&&!s.hasOwnProperty(Nt)&&(Nt==="selected"?t.selected=!1:Fe(t,n,Nt,null,s,Y));for(N in s)Y=s[N],et=a[N],s.hasOwnProperty(N)&&Y!==et&&(Y!=null||et!=null)&&(N==="selected"?(Y!==et&&(Ue=!0),t.selected=Y&&typeof Y!="function"&&typeof Y!="symbol"):Fe(t,n,N,Y,s,et));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Yt in a)Y=a[Yt],a.hasOwnProperty(Yt)&&Y!=null&&!s.hasOwnProperty(Yt)&&Fe(t,n,Yt,null,s,Y);for(j in s)if(Y=s[j],et=a[j],s.hasOwnProperty(j)&&Y!==et&&(Y!=null||et!=null))switch(j){case"children":case"dangerouslySetInnerHTML":if(Y!=null)throw Error(r(137,n));break;default:Fe(t,n,j,Y,s,et)}return;default:if(xh(n)){for(var de in a)Y=a[de],a.hasOwnProperty(de)&&Y!==void 0&&!s.hasOwnProperty(de)&&vp(t,n,de,void 0,s,Y);for(at in s)Y=s[at],et=a[at],!s.hasOwnProperty(at)||Y===et||Y===void 0&&et===void 0||vp(t,n,at,Y,s,et);return}}for(var W in a)Y=a[W],a.hasOwnProperty(W)&&Y!=null&&!s.hasOwnProperty(W)&&Fe(t,n,W,null,s,Y);for(mt in s)Y=s[mt],et=a[mt],!s.hasOwnProperty(mt)||Y===et||Y==null&&et==null||Fe(t,n,mt,Y,s,et)}function Q0(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function eR(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),s=0;s<a.length;s++){var l=a[s],c=l.transferSize,_=l.initiatorType,E=l.duration;if(c&&E&&Q0(_)){for(_=0,E=l.responseEnd,s+=1;s<a.length;s++){var N=a[s],j=N.startTime;if(j>E)break;var at=N.transferSize,mt=N.initiatorType;at&&Q0(mt)&&(N=N.responseEnd,_+=at*(N<E?1:(E-j)/(N-j)))}if(--s,n+=8*(c+_)/(l.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Sp=null,xp=null;function pl(t){return t.nodeType===9?t:t.ownerDocument}function J0(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function $0(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function tS(t,n,a,s){return a=pl(a).createElement(t),a[Dt]=s,a[kt]=n,Un(a,t,n),De(a),a}function yp(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Mp=null;function nR(){var t=window.event;return t&&t.type==="popstate"?t===Mp?!1:(Mp=t,!0):(Mp=null,!1)}var Ep=typeof setTimeout=="function"?setTimeout:void 0,iR=typeof clearTimeout=="function"?clearTimeout:void 0,eS=typeof Promise=="function"?Promise:void 0,nS=typeof requestAnimationFrame=="function"?requestAnimationFrame:Ep,aR=typeof queueMicrotask=="function"?queueMicrotask:typeof eS<"u"?function(t){return eS.resolve(null).then(t).catch(sR)}:Ep;function sR(t){setTimeout(function(){throw t})}function as(t){return t==="head"}function iS(t,n){var a=n,s=0;do{var l=a.nextSibling;if(t.removeChild(a),l&&l.nodeType===8)if(a=l.data,a==="/$"||a==="/&"){if(s===0){t.removeChild(l),fo(n);return}s--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")s++;else if(a==="html")Up(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,Up(a);for(var c=a.firstChild;c;){var _=c.nextSibling,E=c.nodeName;c[Ne]||E==="SCRIPT"||E==="STYLE"||E==="LINK"&&c.rel.toLowerCase()==="stylesheet"||a.removeChild(c),c=_}}else a==="body"&&Up(t.ownerDocument.body);a=l}while(a);fo(n)}function aS(t,n){var a=t;t=0;do{var s=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),s&&s.nodeType===8)if(a=s.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=s}while(a)}function sS(t,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(n=t.getClientRects(),n.length===1)var s=1;else for(var l=s=0;l<n.length;l++){var c=n[l];0<c.width&&0<c.height&&s++}s===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function rS(t,n){t=t.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(a=n.display,t.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?t.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function rR(t,n,a){return a=a.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function Tp(t){var n=t.getBoundingClientRect(),a=getComputedStyle(t);return rR(n,a,t)}function oR(t){return t.documentElement.clientHeight}function lR(t){this.addEventListener("load",t),this.addEventListener("error",t)}function uR(t,n,a,s,l,c,_,E,N){var j=n.nodeType===9?n:n.ownerDocument;try{var at=j.startViewTransition({update:function(){var Y=j.defaultView,et=Y.navigation&&Y.navigation.transition,Nt=j.fonts.status;s();var Yt=[];if(Nt==="loaded"&&(oR(j),j.fonts.status==="loading"&&Yt.push(j.fonts.ready)),Nt=Yt.length,t!==null)for(var de=t.suspenseyImages,W=0,H=0;H<de.length;H++){var $=de[H];if(!$.complete){var dt=$.getBoundingClientRect();if(0<dt.bottom&&0<dt.right&&dt.top<Y.innerHeight&&dt.left<Y.innerWidth){if(W+=RS($),W>_c){Yt.length=Nt;break}$=new Promise(lR.bind($)),Yt.push($)}}}if(0<Yt.length)return Y=Promise.race([Promise.all(Yt),new Promise(function(Gt){return setTimeout(Gt,500)})]).then(l,l),(et?Promise.allSettled([et.finished,Y]):Y).then(c,c);if(l(),et)return et.finished.then(c,c);c()},types:a});j.__reactViewTransition=at;var mt=[];return at.ready.then(function(){for(var Y=j.documentElement.getAnimations({subtree:!0}),et=0;et<Y.length;et++){var Nt=Y[et],Yt=Nt.effect,de=Yt.pseudoElement;if(de!=null&&de.startsWith("::view-transition")){mt.push(Nt),Nt=Yt.getKeyframes();for(var W=de=void 0,H=!0,$=0;$<Nt.length;$++){var dt=Nt[$],Gt=dt.width;if(de===void 0)de=Gt;else if(de!==Gt){H=!1;break}if(Gt=dt.height,W===void 0)W=Gt;else if(W!==Gt){H=!1;break}delete dt.width,delete dt.height,dt.transform==="none"&&delete dt.transform}H&&de!==void 0&&W!==void 0&&(Yt.setKeyframes(Nt),H=getComputedStyle(Yt.target,Yt.pseudoElement),H.width!==de||H.height!==W)&&(H=Nt[0],H.width=de,H.height=W,H=Nt[Nt.length-1],H.width=de,H.height=W,Yt.setKeyframes(Nt))}}_()},function(Y){j.__reactViewTransition===at&&(j.__reactViewTransition=null);try{typeof Y=="object"&&Y!==null&&Y.name==="InvalidStateError"&&(Y.message==="View transition was skipped because document visibility state is hidden."||Y.message==="Skipping view transition because document visibility state has become hidden."||Y.message==="Skipping view transition because viewport size changed."||Y.message==="Transition was aborted because of invalid state")&&(Y=null),Y!==null&&N(Y)}finally{s(),l(),_()}}),at.finished.finally(function(){for(var Y=0;Y<mt.length;Y++)mt[Y].cancel();j.__reactViewTransition===at&&(j.__reactViewTransition=null),E()}),at}catch{return s(),l(),_(),null}}function Ks(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}Ks.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:z({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},Ks.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,a=t.getAnimations({subtree:!0}),s=[],l=0;l<a.length;l++){var c=a[l].effect;c!==null&&c.target===t&&c.pseudoElement===n&&s.push(a[l])}return s},Ks.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function oS(t){return{name:t,group:new Ks("group",t),imagePair:new Ks("image-pair",t),old:new Ks("old",t),new:new Ks("new",t)}}function ui(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}ui.prototype.addEventListener=function(t,n,a){var s=null,l=null;if(!(a!=null&&typeof a!="boolean"&&(s=a.signal||null,s!==null&&s.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var c=this._eventListeners;if(uS(c,t,n,a)===-1){var _=this,E=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(E=function(N){_.removeEventListener(t,n,a),typeof n=="function"?n.call(this,N):n.handleEvent(N)}),s!==null&&(l=_.removeEventListener.bind(_,t,n,a),s.addEventListener("abort",l,{once:!0}),l=s.removeEventListener.bind(s,"abort",l)),s=so(a),c.push({type:t,listener:n,optionsOrUseCapture:a,attachedListener:E,cleanup:l}),p(this._fragmentFiber.child,!1,cR,t,E,s)}this._eventListeners=c}};function cR(t,n,a,s){return y(t).addEventListener(n,a,s),!1}ui.prototype.removeEventListener=function(t,n,a){var s=this._eventListeners;if(s!==null&&(n=uS(s,t,n,a),n!==-1)){var l=s[n];a=l.attachedListener;var c=l.cleanup;l=so(l.optionsOrUseCapture),p(this._fragmentFiber.child,!1,fR,t,a,l),s.splice(n,1),c!==null&&c()}};function fR(t,n,a,s){return y(t).removeEventListener(n,a,s),!1}function so(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function lS(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function uS(t,n,a,s){if(t.length===0)return-1;s=lS(s);for(var l=0;l<t.length;l++){var c=t[l];if(c.type===n&&c.listener===a&&lS(c.optionsOrUseCapture)===s)return l}return-1}ui.prototype.dispatchEvent=function(t){var n=S(this._fragmentFiber);if(n===null)return!0;n=y(n);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var s=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var l=0;l<a.length;l++){var c=a[l];s.addEventListener(c.type,c.attachedListener,so(c.optionsOrUseCapture))}if(n.appendChild(s),t=s.dispatchEvent(t),a)for(l=0;l<a.length;l++)c=a[l],s.removeEventListener(c.type,c.attachedListener,so(c.optionsOrUseCapture));return n.removeChild(s),t}return n.dispatchEvent(t)},ui.prototype.focus=function(t){p(this._fragmentFiber.child,!0,cS,t,void 0,void 0)};function cS(t,n){return t.tag===6?!1:(t=y(t),ER(t,n))}ui.prototype.focusLast=function(t){var n=[];p(this._fragmentFiber.child,!0,bp,n,void 0,void 0);for(var a=n.length-1;0<=a&&!cS(n[a],t);a--);};function bp(t,n){return n.push(t),!1}ui.prototype.blur=function(){var t=S(this._fragmentFiber);t!==null&&(t=y(t),t=pl(t).activeElement,t!==null&&p(this._fragmentFiber.child,!1,hR,t,void 0,void 0))};function hR(t,n){return t.tag===6?!1:(t=y(t),t===n||t.contains(n)?(n.blur(),!0):!1)}ui.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),p(this._fragmentFiber.child,!1,dR,t,void 0,void 0)};function dR(t,n){return t.tag===6||(t=y(t),n.observe(t)),!1}ui.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),p(this._fragmentFiber.child,!1,pR,t,void 0,void 0);for(var a=n=0;a<Li.length;a++){var s=Li[a];s.fragmentInstance===this&&s.observer===t?t.unobserve(s.instance):Li[n++]=s}Li.length=n}};function pR(t,n){return t.tag===6||(t=y(t),n.unobserve(t)),!1}var Li=[],Ap=!1;function mR(t,n,a){Li.push({fragmentInstance:t,observer:n,instance:a}),Ap||(Ap=!0,TR(function(){Ap=!1;var s=Li;Li=[];for(var l=0;l<s.length;l++){var c=s[l];c.observer.unobserve(c.instance)}}))}ui.prototype.getClientRects=function(){var t=[];return p(this._fragmentFiber.child,!1,_R,t,void 0,void 0),t};function _R(t,n){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),n.push.apply(n,a.getClientRects())}else t=y(t),n.push.apply(n,t.getClientRects());return!1}ui.prototype.getRootNode=function(t){var n=S(this._fragmentFiber);return n===null?this:y(n).getRootNode(t)},ui.prototype.compareDocumentPosition=function(t){var n=S(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];p(this._fragmentFiber.child,!1,bp,a,void 0,void 0);var s=y(n);if(a.length===0){if(a=s,M(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var l=s=a.compareDocumentPosition(t);return a===t?l=Node.DOCUMENT_POSITION_CONTAINS:s&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=b(n)[1],a===null?l=Node.DOCUMENT_POSITION_PRECEDING:(t=y(a).compareDocumentPosition(t),l=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),l|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=y(a[0]),l=y(a[a.length-1]);var c=M(this._fragmentFiber)?n.parentElement:s;if(c==null)return Node.DOCUMENT_POSITION_DISCONNECTED;s=c.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,c=c.compareDocumentPosition(l)&Node.DOCUMENT_POSITION_CONTAINED_BY;var _=n.compareDocumentPosition(t),E=l.compareDocumentPosition(t),N=_&Node.DOCUMENT_POSITION_CONTAINED_BY||E&Node.DOCUMENT_POSITION_CONTAINED_BY;return E=s&&c&&_&Node.DOCUMENT_POSITION_FOLLOWING&&E&Node.DOCUMENT_POSITION_PRECEDING,n=s&&n===t||c&&l===t||N||E?Node.DOCUMENT_POSITION_CONTAINED_BY:!s&&n===t||!c&&l===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:_,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||gR(n,this._fragmentFiber,a[0],a[a.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function gR(t,n,a,s,l){var c=Le(l);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!c)t:{for(;c!==null;){if(c.tag===7&&(c===n||c.alternate===n)){a=!0;break t}c=c.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(c===null)return c=l.ownerDocument,l===c||l===c.documentElement||l===c.body;t:{for(c=n,n=S(n);c!==null;){if(!(c.tag!==5&&c.tag!==3&&c.tag!==27||c!==n&&c.alternate!==n)){c=!0;break t}c=c.return}c=!1}return c}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!c)&&!(n=c===a)&&(n=B(a,c,G),n===null?n=!1:(p(n,!0,L,c,a),c=x,x=null,n=c!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!c)&&!(n=c===s)&&(n=B(s,c,G),n===null?n=!1:(p(n,!0,C,c,s),c=x,P=x=null,n=c!==null)),n):!1}function fS(t,n){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}ui.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(r(566));var n=[];p(this._fragmentFiber.child,!1,bp,n,void 0,void 0);var a=t!==!1;if(n.length===0){var s=b(this._fragmentFiber);if(s=a?s[1]||s[0]||S(this._fragmentFiber):s[0]||s[1],s===null)return;if(s.tag===6){t=y(s),fS(t,a);return}if(s=y(s),s.nodeType!==9){if(s.nodeType===11){a="host"in s?s.host:null,a!==null&&a.scrollIntoView(t);return}s.scrollIntoView(t)}}for(s=a?n.length-1:0;s!==(a?-1:n.length);){var l=n[s];l.tag===6?(l=y(l),fS(l,a)):y(l).scrollIntoView(t),s+=a?-1:1}};function vR(t,n){return t=y(t),hS(t,n),!1}function hS(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function dS(t,n){var a=n._eventListeners;if(a!==null)for(var s=0;s<a.length;s++){var l=a[s];t.addEventListener(l.type,l.attachedListener,so(l.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(c){for(var _=0,E=0;E<Li.length;E++){var N=Li[E];(N.fragmentInstance!==n||N.observer!==c||N.instance!==t)&&(Li[_++]=N)}Li.length=_,c.observe(t)}),hS(t,n))}function SR(t,n){var a=n._eventListeners;if(a!==null)for(var s=0;s<a.length;s++){var l=a[s];t.removeEventListener(l.type,l.attachedListener,so(l.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(c){typeof c.rootMargin=="string"?mR(n,c,t):c.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function Rp(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":Rp(a),te(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function xR(t,n,a,s){for(;t.nodeType===1;){var l=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!s&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(s){if(!t[Ne])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(c=t.getAttribute("rel"),c==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(c!==l.rel||t.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||t.getAttribute("title")!==(l.title==null?null:l.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(c=t.getAttribute("src"),(c!==(l.src==null?null:l.src)||t.getAttribute("type")!==(l.type==null?null:l.type)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&c&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var c=l.name==null?null:""+l.name;if(l.type==="hidden"&&t.getAttribute("name")===c)return t}else return t;if(t=Si(t.nextSibling),t===null)break}return null}function yR(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=Si(t.nextSibling),t===null))return null;return t}function pS(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=Si(t.nextSibling),t===null))return null;return t}function Cp(t){return t.data==="$?"||t.data==="$~"}function wp(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function MR(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var s=function(){n(),a.removeEventListener("DOMContentLoaded",s)};a.addEventListener("DOMContentLoaded",s),t._reactRetry=s}}function Si(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var Dp=null;function mS(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return Si(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function _S(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function ER(t,n){function a(){s=!0}if(t.ownerDocument.activeElement===t)return!0;var s=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return s}function TR(t){nS(function(){nS(function(n){return t(n)})})}function gS(t,n,a){switch(n=pl(a),t){case"html":if(t=n.documentElement,!t)throw Error(r(452));return t;case"head":if(t=n.head,!t)throw Error(r(453));return t;case"body":if(t=n.body,!t)throw Error(r(454));return t;default:throw Error(r(451))}}function vS(t,n,a){for(var s in a){var l=a[s];a.hasOwnProperty(s)&&l!=null&&Fe(t,n,s,null,$1,l)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Vi&&(t.onclick=null),te(t)}function Up(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);te(t)}var xi=new Map,SS=new Set;function ml(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var Ea=qt.d;qt.d={f:bR,r:AR,D:RR,C:CR,L:wR,m:DR,X:NR,S:UR,M:LR};function bR(){var t=Ea.f(),n=oc();return t||n}function AR(t){var n=ge(t);n!==null&&n.tag===5&&n.type==="form"?yv(n):Ea.r(t)}var ro=typeof document>"u"?null:document;function xS(t,n,a){var s=ro;if(s&&typeof n=="string"&&n){var l=hi(n);l='link[rel="'+t+'"][href="'+l+'"]',typeof a=="string"&&(l+='[crossorigin="'+a+'"]'),SS.has(l)||(SS.add(l),t={rel:t,crossOrigin:a,href:n},s.querySelector(l)===null&&(n=s.createElement("link"),Un(n,"link",t),De(n),s.head.appendChild(n)))}}function RR(t){Ea.D(t),xS("dns-prefetch",t,null)}function CR(t,n){Ea.C(t,n),xS("preconnect",t,n)}function wR(t,n,a){Ea.L(t,n,a);var s=ro;if(s&&t&&n){var l='link[rel="preload"][as="'+hi(n)+'"]';n==="image"&&a&&a.imageSrcSet?(l+='[imagesrcset="'+hi(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(l+='[imagesizes="'+hi(a.imageSizes)+'"]')):l+='[href="'+hi(t)+'"]';var c=l;switch(n){case"style":c=oo(t);break;case"script":c=lo(t)}if(!(xi.has(c)||(t=z({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),xi.set(c,t),s.querySelector(l)!==null||n==="style"&&s.querySelector(_l(c))||n==="script"&&s.querySelector(gl(c))))){var _=s.createElement("link");Un(_,"link",t),n==="style"&&(_[we]=!0,_.onload=_.onerror=function(){Ia(_)}),De(_),s.head.appendChild(_)}}}function DR(t,n){Ea.m(t,n);var a=ro;if(a&&t){var s=n&&typeof n.as=="string"?n.as:"script",l='link[rel="modulepreload"][as="'+hi(s)+'"][href="'+hi(t)+'"]',c=l;switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":c=lo(t)}if(!xi.has(c)&&(t=z({rel:"modulepreload",href:t},n),xi.set(c,t),a.querySelector(l)===null)){switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(gl(c)))return}s=a.createElement("link"),Un(s,"link",t),De(s),a.head.appendChild(s)}}}function UR(t,n,a){Ea.S(t,n,a);var s=ro;if(s&&t){var l=ei(s).hoistableStyles,c=oo(t);n=n||"default";var _=l.get(c);if(!_){var E={loading:0,preload:null};if(_=s.querySelector(_l(c)))E.loading=5;else{t=z({rel:"stylesheet",href:t,"data-precedence":n},a),(a=xi.get(c))&&Np(t,a);var N=_=s.createElement("link");De(N),Un(N,"link",t),N._p=new Promise(function(j,at){N.onload=j,N.onerror=at}),N.addEventListener("load",function(){E.loading|=1}),N.addEventListener("error",function(){E.loading|=2}),E.loading|=4,pc(_,n,s)}_={type:"stylesheet",instance:_,count:1,state:E},l.set(c,_)}}}function NR(t,n){Ea.X(t,n);var a=ro;if(a&&t){var s=ei(a).hoistableScripts,l=lo(t),c=s.get(l);c||(c=a.querySelector(gl(l)),c||(t=z({src:t,async:!0},n),(n=xi.get(l))&&Lp(t,n),c=a.createElement("script"),De(c),Un(c,"link",t),a.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},s.set(l,c))}}function LR(t,n){Ea.M(t,n);var a=ro;if(a&&t){var s=ei(a).hoistableScripts,l=lo(t),c=s.get(l);c||(c=a.querySelector(gl(l)),c||(t=z({src:t,async:!0,type:"module"},n),(n=xi.get(l))&&Lp(t,n),c=a.createElement("script"),De(c),Un(c,"link",t),a.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},s.set(l,c))}}function yS(t,n,a,s){var l=(l=qe.current)?ml(l):null;if(!l)throw Error(r(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=oo(a.href),n=ei(l).hoistableStyles,s=n.get(a),s||(s={type:"style",instance:null,count:0,state:null},n.set(a,s)),s):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=oo(a.href);var c=ei(l).hoistableStyles,_=c.get(t);if(_||(l=l.ownerDocument||l,_={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},c.set(t,_),(c=l.querySelector(_l(t)))?c._p||(_.instance=c,_.state.loading=5):(c=xi.get(t),c||(c={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},xi.set(t,c)),OR(l,t,c,_.state))),n&&s===null)throw Error(r(528,""));return _}if(n&&s!==null)throw Error(r(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=lo(a),n=ei(l).hoistableScripts,s=n.get(a),s||(s={type:"script",instance:null,count:0,state:null},n.set(a,s)),s):{type:"void",instance:null,count:0,state:null};default:throw Error(r(444,t))}}function oo(t){return'href="'+hi(t)+'"'}function _l(t){return'link[rel="stylesheet"]['+t+"]"}function MS(t){return z({},t,{"data-precedence":t.precedence,precedence:null})}function OR(t,n,a,s){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[we]!==!0){s.loading=1;return}}else n=t.createElement("link"),n[we]=!0,n.onload=n.onerror=Ia.bind(null,n),Un(n,"link",a),De(n),t.head.appendChild(n);s.preload=n,n.addEventListener("load",function(){return s.loading|=1}),n.addEventListener("error",function(){return s.loading|=2})}function lo(t){return'[src="'+hi(t)+'"]'}function gl(t){return"script[async]"+t}function ES(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var s=t.querySelector('style[data-href~="'+hi(a.href)+'"]');if(s)return n.instance=s,De(s),s;var l=z({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return s=(t.ownerDocument||t).createElement("style"),De(s),Un(s,"style",l),pc(s,a.precedence,t),n.instance=s;case"stylesheet":l=oo(a.href);var c=t.querySelector(_l(l));if(c)return n.state.loading|=4,n.instance=c,De(c),c;s=MS(a),(l=xi.get(l))&&Np(s,l),c=(t.ownerDocument||t).createElement("link"),De(c);var _=c;return _._p=new Promise(function(E,N){_.onload=E,_.onerror=N}),Un(c,"link",s),n.state.loading|=4,pc(c,a.precedence,t),n.instance=c;case"script":return c=lo(a.src),(l=t.querySelector(gl(c)))?(n.instance=l,De(l),l):(s=a,(l=xi.get(c))&&(s=z({},a),Lp(s,l)),t=t.ownerDocument||t,l=t.createElement("script"),De(l),Un(l,"link",s),t.head.appendChild(l),n.instance=l);case"void":return null;default:throw Error(r(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(s=n.instance,n.state.loading|=4,pc(s,a.precedence,t));return n.instance}function pc(t,n,a){for(var s=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=s.length?s[s.length-1]:null,c=l,_=0;_<s.length;_++){var E=s[_];if(E.dataset.precedence===n)c=E;else if(c!==l)break}c?c.parentNode.insertBefore(t,c.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function Np(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function Lp(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var mc=null;function TS(t,n,a){if(mc===null){var s=new Map,l=mc=new Map;l.set(a,s)}else l=mc,s=l.get(a),s||(s=new Map,l.set(a,s));if(s.has(t))return s;for(s.set(t,null),a=a.getElementsByTagName(t),l=0;l<a.length;l++){var c=a[l];if(!(c[Ne]||c[Dt]||t==="link"&&c.getAttribute("rel")==="stylesheet")&&c.namespaceURI!=="http://www.w3.org/2000/svg"){var _=c.getAttribute(n)||"";_=t+_;var E=s.get(_);E?E.push(c):s.set(_,[c])}}return s}function Op(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function PR(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;return n.rel==="stylesheet"?(t=n.disabled,typeof n.precedence=="string"&&t==null):!0;case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function bS(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function AS(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function RS(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function CS(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=RS(n),t.suspenseyImages.push(n)),t=BR.bind(t),n.decode().then(t,t))}function zR(t,n,a,s){if(a.type==="stylesheet"&&(typeof s.media!="string"||matchMedia(s.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var l=oo(s.href),c=n.querySelector(_l(l));if(c){n=c._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=vl.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=c,De(c);return}c=n.ownerDocument||n,s=MS(s),(l=xi.get(l))&&Np(s,l),c=c.createElement("link"),De(c);var _=c;_._p=new Promise(function(E,N){_.onload=E,_.onerror=N}),Un(c,"link",s),a.instance=c}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=vl.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var _c=0;function IR(t,n){return t.stylesheets&&t.count===0&&vc(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var s=setTimeout(function(){if(t.stylesheets&&vc(t,t.stylesheets),t.unsuspend){var c=t.unsuspend;t.unsuspend=null,c()}},6e4+n);0<t.imgBytes&&_c===0&&(_c=62500*eR());var l=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&vc(t,t.stylesheets),t.unsuspend)){var c=t.unsuspend;t.unsuspend=null,c()}},(t.imgBytes>_c?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(s),clearTimeout(l)}}:null}function wS(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)vc(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function vl(){this.count--,wS(this)}function BR(){this.imgCount--,wS(this)}var gc=null;function vc(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,gc=new Map,n.forEach(FR,t),gc=null,vl.call(t))}function FR(t,n){if(!(n.state.loading&4)){var a=gc.get(t);if(a)var s=a.get(null);else{a=new Map,gc.set(t,a);for(var l=t.querySelectorAll("link[data-precedence],style[data-precedence]"),c=0;c<l.length;c++){var _=l[c];(_.nodeName==="LINK"||_.getAttribute("media")!=="not all")&&(a.set(_.dataset.precedence,_),s=_)}s&&a.set(null,s)}l=n.instance,_=l.getAttribute("data-precedence"),c=a.get(_)||s,c===s&&a.set(null,l),a.set(_,l),this.count++,s=vl.bind(this),l.addEventListener("load",s),l.addEventListener("error",s),c?c.parentNode.insertBefore(l,c.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(l,t.firstChild)),n.state.loading|=4}}var uo={$$typeof:it,Provider:null,Consumer:null,_currentValue:O,_currentValue2:O,_threadCount:0};function HR(t,n,a,s,l,c,_,E,N){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Lo(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Lo(0),this.hiddenUpdates=Lo(null),this.identifierPrefix=s,this.onUncaughtError=l,this.onCaughtError=c,this.onRecoverableError=_,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=N,this.transitionTypes=null,this.incompleteTransitions=new Map}function DS(t,n,a,s,l,c,_,E,N,j,at,mt){return t=new HR(t,n,a,_,N,j,at,mt,E),n=1,c===!0&&(n|=24),c=jn(3,null,null,n),t.current=c,c.stateNode=t,n=Zh(),n.refCount++,t.pooledCache=n,n.refCount++,c.memoizedState={element:s,isDehydrated:a,cache:n},$h(c),t}function US(t){return t?(t=Pr,t):Pr}function NS(t,n,a,s,l,c){l=US(l),s.context===null?s.context=l:s.pendingContext=l,s=qa(n),s.payload={element:a},c=c===void 0?null:c,c!==null&&(s.callback=c),a=Wa(t,s,n),a!==null&&(Jn(a,t,n),Zo(a,t,n))}function LS(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function Pp(t,n){LS(t,n),(t=t.alternate)&&LS(t,n)}function OS(t){if(t.tag===13||t.tag===31){var n=Ls(t,67108864);n!==null&&Jn(n,t,67108864),Pp(t,67108864)}}function PS(t){if(t.tag===13||t.tag===31){var n=li();n=ut(n);var a=Ls(t,n);a!==null&&Jn(a,t,n),Pp(t,n)}}var co=!0;function GR(t,n,a,s){var l=Et.T;Et.T=null;var c=qt.p;try{qt.p=2,zp(t,n,a,s)}finally{qt.p=c,Et.T=l}}function VR(t,n,a,s){var l=Et.T;Et.T=null;var c=qt.p;try{qt.p=8,zp(t,n,a,s)}finally{qt.p=c,Et.T=l}}function zp(t,n,a,s){if(co){var l=Ip(s);if(l===null)gp(t,n,s,Sc,a),IS(t,s);else if(kR(l,t,n,a,s))s.stopPropagation();else if(IS(t,s),n&4&&-1<XR.indexOf(t)){for(;l!==null;){var c=ge(l);if(c!==null)switch(c.tag){case 3:if(c=c.stateNode,c.current.memoizedState.isDehydrated){var _=fi(c.pendingLanes);if(_!==0){var E=c;for(E.pendingLanes|=2,E.entangledLanes|=2;_;){var N=1<<31-On(_);E.entanglements[1]|=N,_&=~N}Ji(c),(Oe&6)===0&&(ac=V()+500,fl(0))}}break;case 31:case 13:E=Ls(c,2),E!==null&&Jn(E,c,2),oc(),Pp(c,2)}if(c=Ip(s),c===null&&gp(t,n,s,Sc,a),c===l)break;l=c}l!==null&&s.stopPropagation()}else gp(t,n,s,null,a)}}function Ip(t){return t=Mh(t),Bp(t)}var Sc=null;function Bp(t){if(Sc=null,t=Le(t),t!==null){var n=f(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=h(n),t!==null)return t;t=null}else if(a===31){if(t=d(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return Sc=t,null}function zS(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(At()){case Ut:return 2;case Vt:return 8;case yt:case gt:return 32;case Wt:return 268435456;default:return 32}default:return 32}}var Fp=!1,ss=null,rs=null,os=null,Sl=new Map,xl=new Map,ls=[],XR="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function IS(t,n){switch(t){case"focusin":case"focusout":ss=null;break;case"dragenter":case"dragleave":rs=null;break;case"mouseover":case"mouseout":os=null;break;case"pointerover":case"pointerout":Sl.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":xl.delete(n.pointerId)}}function yl(t,n,a,s,l,c){return t===null||t.nativeEvent!==c?(t={blockedOn:n,domEventName:a,eventSystemFlags:s,nativeEvent:c,targetContainers:[l]},n!==null&&(n=ge(n),n!==null&&OS(n)),t):(t.eventSystemFlags|=s,n=t.targetContainers,l!==null&&n.indexOf(l)===-1&&n.push(l),t)}function kR(t,n,a,s,l){switch(n){case"focusin":return ss=yl(ss,t,n,a,s,l),!0;case"dragenter":return rs=yl(rs,t,n,a,s,l),!0;case"mouseover":return os=yl(os,t,n,a,s,l),!0;case"pointerover":var c=l.pointerId;return Sl.set(c,yl(Sl.get(c)||null,t,n,a,s,l)),!0;case"gotpointercapture":return c=l.pointerId,xl.set(c,yl(xl.get(c)||null,t,n,a,s,l)),!0}return!1}function BS(t){var n=Le(t.target);if(n!==null){var a=f(n);if(a!==null){if(n=a.tag,n===13){if(n=h(a),n!==null){t.blockedOn=n,Bt(t.priority,function(){PS(a)});return}}else if(n===31){if(n=d(a),n!==null){t.blockedOn=n,Bt(t.priority,function(){PS(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function xc(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=Ip(t.nativeEvent);if(a===null){a=t.nativeEvent;var s=new a.constructor(a.type,a);yh=s,a.target.dispatchEvent(s),yh=null}else return n=ge(a),n!==null&&OS(n),t.blockedOn=a,!1;n.shift()}return!0}function FS(t,n,a){xc(t)&&a.delete(n)}function YR(){Fp=!1,ss!==null&&xc(ss)&&(ss=null),rs!==null&&xc(rs)&&(rs=null),os!==null&&xc(os)&&(os=null),Sl.forEach(FS),xl.forEach(FS)}function yc(t,n){t.blockedOn===n&&(t.blockedOn=null,Fp||(Fp=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,YR)))}var Mc=null;function HS(t){Mc!==t&&(Mc=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){Mc===t&&(Mc=null);for(var n=0;n<t.length;n+=3){var a=t[n],s=t[n+1],l=t[n+2];if(typeof s!="function"){if(Bp(s||a)===null)continue;break}var c=ge(a);c!==null&&(t.splice(n,3),n-=3,xd(c,{pending:!0,data:l,method:a.method,action:s},s,l))}}))}function fo(t){function n(N){return yc(N,t)}ss!==null&&yc(ss,t),rs!==null&&yc(rs,t),os!==null&&yc(os,t),Sl.forEach(n),xl.forEach(n);for(var a=0;a<ls.length;a++){var s=ls[a];s.blockedOn===t&&(s.blockedOn=null)}for(;0<ls.length&&(a=ls[0],a.blockedOn===null);)BS(a),a.blockedOn===null&&ls.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(s=0;s<a.length;s+=3){var l=a[s],c=a[s+1],_=l[kt]||null;if(typeof c=="function")_||HS(a);else if(_){var E=null;if(c&&c.hasAttribute("formAction")){if(l=c,_=c[kt]||null)E=_.formAction;else if(Bp(l)!==null)continue}else E=_.action;typeof E=="function"?a[s+1]=E:(a.splice(s,3),s-=3),HS(a)}}}function GS(){function t(c){c.canIntercept&&c.info==="react-transition"&&c.intercept({handler:function(){return new Promise(function(_){return l=_})},focusReset:"manual",scroll:"manual"})}function n(){l!==null&&(l(),l=null),s||setTimeout(a,20)}function a(){if(!s&&!navigation.transition){var c=navigation.currentEntry;c&&c.url!=null&&navigation.navigate(c.url,{state:c.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var s=!1,l=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){s=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),l!==null&&(l(),l=null)}}}function Hp(t){this._internalRoot=t}Ec.prototype.render=Hp.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(r(409));var a=n.current,s=li();NS(a,s,t,n,null,null)},Ec.prototype.unmount=Hp.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;NS(t.current,2,null,t,null,null),oc(),n[ne]=null}};function Ec(t){this._internalRoot=t}Ec.prototype.unstable_scheduleHydration=function(t){if(t){var n=Tt();t={blockedOn:null,target:t,priority:n};for(var a=0;a<ls.length&&n!==0&&n<ls[a].priority;a++);ls.splice(a,0,t),a===0&&BS(t)}};var VS=e.version;if(VS!=="19.3.1")throw Error(r(527,VS,"19.3.1"));qt.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(r(188)):(t=Object.keys(t).join(","),Error(r(268,t)));return t=m(n),t=t!==null?v(t):null,t=t===null?null:t.stateNode,t};var qR={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Et,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Tc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Tc.isDisabled&&Tc.supportsFiber)try{Ee=Tc.inject(qR),tn=Tc}catch{}}return po.createRoot=function(t,n){if(!u(t))throw Error(r(299));var a=!1,s="",l=Uv,c=Nv,_=Lv;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onUncaughtError!==void 0&&(l=n.onUncaughtError),n.onCaughtError!==void 0&&(c=n.onCaughtError),n.onRecoverableError!==void 0&&(_=n.onRecoverableError)),n=DS(t,1,!1,null,null,a,s,null,l,c,_,GS),t[ne]=n.current,_p(t),new Hp(n)},po.hydrateRoot=function(t,n,a){if(!u(t))throw Error(r(299));var s=!1,l="",c=Uv,_=Nv,E=Lv,N=null;return a!=null&&(a.unstable_strictMode===!0&&(s=!0),a.identifierPrefix!==void 0&&(l=a.identifierPrefix),a.onUncaughtError!==void 0&&(c=a.onUncaughtError),a.onCaughtError!==void 0&&(_=a.onCaughtError),a.onRecoverableError!==void 0&&(E=a.onRecoverableError),a.formState!==void 0&&(N=a.formState)),n=DS(t,1,!0,n,a??null,s,l,N,c,_,E,GS),n.context=US(null),a=n.current,s=li(),s=ut(s),l=qa(s),l.callback=null,Wa(a,l,s),a=s,n.current.lanes=a,Ds(n,a),Ji(n),t[ne]=n.current,_p(t),new Ec(n)},po.version="19.3.1",po}var Kp;function QS(){if(Kp)return Cc.exports;Kp=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),Cc.exports=KS(),Cc.exports}var JS=QS();const Nc="180",Qs={ROTATE:0,DOLLY:1,PAN:2},Js={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},$S=0,Qp=1,tx=2,Jp=1,ex=2,$i=3,Ta=0,Yn=1,ta=2,ba=0,$s=1,$p=2,tm=3,em=4,nx=5,cs=100,ix=101,ax=102,sx=103,rx=104,ox=200,lx=201,ux=202,cx=203,Lc=204,Oc=205,fx=206,hx=207,dx=208,px=209,mx=210,_x=211,gx=212,vx=213,Sx=214,Pc=0,zc=1,Ic=2,tr=3,Bc=4,Fc=5,Hc=6,Gc=7,nm=0,xx=1,yx=2,Aa=0,Mx=1,Ex=2,Tx=3,bx=4,Ax=5,Rx=6,Cx=7,im=300,er=301,nr=302,Vc=303,Xc=304,Ml=306,mo=1e3,fs=1001,kc=1002,yi=1003,wx=1004,El=1005,Oi=1006,Yc=1007,hs=1008,Pi=1009,am=1010,sm=1011,_o=1012,qc=1013,ds=1014,ea=1015,go=1016,Wc=1017,jc=1018,vo=1020,rm=35902,om=35899,lm=1021,um=1022,Mi=1023,So=1026,xo=1027,cm=1028,Zc=1029,fm=1030,Kc=1031,Qc=1033,Tl=33776,bl=33777,Al=33778,Rl=33779,Jc=35840,$c=35841,tf=35842,ef=35843,nf=36196,af=37492,sf=37496,rf=37808,of=37809,lf=37810,uf=37811,cf=37812,ff=37813,hf=37814,df=37815,pf=37816,mf=37817,_f=37818,gf=37819,vf=37820,Sf=37821,xf=36492,yf=36494,Mf=36495,Ef=36283,Tf=36284,bf=36285,Af=36286,Dx=3200,Ux=3201,hm=0,Nx=1,Ra="",qn="srgb",ir="srgb-linear",Cl="linear",Ge="srgb",ar=7680,dm=519,Lx=512,Ox=513,Px=514,pm=515,zx=516,Ix=517,Bx=518,Fx=519,mm=35044,_m="300 es",zi=2e3,wl=2001;class ps{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(i)===-1&&r[e].push(i)}hasEventListener(e,i){const r=this._listeners;return r===void 0?!1:r[e]!==void 0&&r[e].indexOf(i)!==-1}removeEventListener(e,i){const r=this._listeners;if(r===void 0)return;const u=r[e];if(u!==void 0){const f=u.indexOf(i);f!==-1&&u.splice(f,1)}}dispatchEvent(e){const i=this._listeners;if(i===void 0)return;const r=i[e.type];if(r!==void 0){e.target=this;const u=r.slice(0);for(let f=0,h=u.length;f<h;f++)u[f].call(this,e);e.target=null}}}const Nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let gm=1234567;const yo=Math.PI/180,Mo=180/Math.PI;function sr(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Nn[o&255]+Nn[o>>8&255]+Nn[o>>16&255]+Nn[o>>24&255]+"-"+Nn[e&255]+Nn[e>>8&255]+"-"+Nn[e>>16&15|64]+Nn[e>>24&255]+"-"+Nn[i&63|128]+Nn[i>>8&255]+"-"+Nn[i>>16&255]+Nn[i>>24&255]+Nn[r&255]+Nn[r>>8&255]+Nn[r>>16&255]+Nn[r>>24&255]).toLowerCase()}function Se(o,e,i){return Math.max(e,Math.min(i,o))}function Rf(o,e){return(o%e+e)%e}function Hx(o,e,i,r,u){return r+(o-e)*(u-r)/(i-e)}function Gx(o,e,i){return o!==e?(i-o)/(e-o):0}function Eo(o,e,i){return(1-i)*o+i*e}function Vx(o,e,i,r){return Eo(o,e,1-Math.exp(-i*r))}function Xx(o,e=1){return e-Math.abs(Rf(o,e*2)-e)}function kx(o,e,i){return o<=e?0:o>=i?1:(o=(o-e)/(i-e),o*o*(3-2*o))}function Yx(o,e,i){return o<=e?0:o>=i?1:(o=(o-e)/(i-e),o*o*o*(o*(o*6-15)+10))}function qx(o,e){return o+Math.floor(Math.random()*(e-o+1))}function Wx(o,e){return o+Math.random()*(e-o)}function jx(o){return o*(.5-Math.random())}function Zx(o){o!==void 0&&(gm=o);let e=gm+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Kx(o){return o*yo}function Qx(o){return o*Mo}function Jx(o){return(o&o-1)===0&&o!==0}function $x(o){return Math.pow(2,Math.ceil(Math.log(o)/Math.LN2))}function ty(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function ey(o,e,i,r,u){const f=Math.cos,h=Math.sin,d=f(i/2),g=h(i/2),m=f((e+r)/2),v=h((e+r)/2),p=f((e-r)/2),S=h((e-r)/2),M=f((r-e)/2),b=h((r-e)/2);switch(u){case"XYX":o.set(d*v,g*p,g*S,d*m);break;case"YZY":o.set(g*S,d*v,g*p,d*m);break;case"ZXZ":o.set(g*p,g*S,d*v,d*m);break;case"XZX":o.set(d*v,g*b,g*M,d*m);break;case"YXY":o.set(g*M,d*v,g*b,d*m);break;case"ZYZ":o.set(g*b,g*M,d*v,d*m);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+u)}}function rr(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function In(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}const vm={DEG2RAD:yo,RAD2DEG:Mo,generateUUID:sr,clamp:Se,euclideanModulo:Rf,mapLinear:Hx,inverseLerp:Gx,lerp:Eo,damp:Vx,pingpong:Xx,smoothstep:kx,smootherstep:Yx,randInt:qx,randFloat:Wx,randFloatSpread:jx,seededRandom:Zx,degToRad:Kx,radToDeg:Qx,isPowerOfTwo:Jx,ceilPowerOfTwo:$x,floorPowerOfTwo:ty,setQuaternionFromProperEuler:ey,normalize:In,denormalize:rr};class ce{constructor(e=0,i=0){ce.prototype.isVector2=!0,this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,r=this.y,u=e.elements;return this.x=u[0]*i+u[3]*r+u[6],this.y=u[1]*i+u[4]*r+u[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=Se(this.x,e.x,i.x),this.y=Se(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=Se(this.x,e,i),this.y=Se(this.y,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Se(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(e)/i;return Math.acos(Se(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,r=this.y-e.y;return i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const r=Math.cos(i),u=Math.sin(i),f=this.x-e.x,h=this.y-e.y;return this.x=f*r-h*u+e.x,this.y=f*u+h*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ms{constructor(e=0,i=0,r=0,u=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=r,this._w=u}static slerpFlat(e,i,r,u,f,h,d){let g=r[u+0],m=r[u+1],v=r[u+2],p=r[u+3];const S=f[h+0],M=f[h+1],b=f[h+2],R=f[h+3];if(d===0){e[i+0]=g,e[i+1]=m,e[i+2]=v,e[i+3]=p;return}if(d===1){e[i+0]=S,e[i+1]=M,e[i+2]=b,e[i+3]=R;return}if(p!==R||g!==S||m!==M||v!==b){let y=1-d;const x=g*S+m*M+v*b+p*R,P=x>=0?1:-1,L=1-x*x;if(L>Number.EPSILON){const G=Math.sqrt(L),B=Math.atan2(G,x*P);y=Math.sin(y*B)/G,d=Math.sin(d*B)/G}const C=d*P;if(g=g*y+S*C,m=m*y+M*C,v=v*y+b*C,p=p*y+R*C,y===1-d){const G=1/Math.sqrt(g*g+m*m+v*v+p*p);g*=G,m*=G,v*=G,p*=G}}e[i]=g,e[i+1]=m,e[i+2]=v,e[i+3]=p}static multiplyQuaternionsFlat(e,i,r,u,f,h){const d=r[u],g=r[u+1],m=r[u+2],v=r[u+3],p=f[h],S=f[h+1],M=f[h+2],b=f[h+3];return e[i]=d*b+v*p+g*M-m*S,e[i+1]=g*b+v*S+m*p-d*M,e[i+2]=m*b+v*M+d*S-g*p,e[i+3]=v*b-d*p-g*S-m*M,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,r,u){return this._x=e,this._y=i,this._z=r,this._w=u,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const r=e._x,u=e._y,f=e._z,h=e._order,d=Math.cos,g=Math.sin,m=d(r/2),v=d(u/2),p=d(f/2),S=g(r/2),M=g(u/2),b=g(f/2);switch(h){case"XYZ":this._x=S*v*p+m*M*b,this._y=m*M*p-S*v*b,this._z=m*v*b+S*M*p,this._w=m*v*p-S*M*b;break;case"YXZ":this._x=S*v*p+m*M*b,this._y=m*M*p-S*v*b,this._z=m*v*b-S*M*p,this._w=m*v*p+S*M*b;break;case"ZXY":this._x=S*v*p-m*M*b,this._y=m*M*p+S*v*b,this._z=m*v*b+S*M*p,this._w=m*v*p-S*M*b;break;case"ZYX":this._x=S*v*p-m*M*b,this._y=m*M*p+S*v*b,this._z=m*v*b-S*M*p,this._w=m*v*p+S*M*b;break;case"YZX":this._x=S*v*p+m*M*b,this._y=m*M*p+S*v*b,this._z=m*v*b-S*M*p,this._w=m*v*p-S*M*b;break;case"XZY":this._x=S*v*p-m*M*b,this._y=m*M*p-S*v*b,this._z=m*v*b+S*M*p,this._w=m*v*p+S*M*b;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+h)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const r=i/2,u=Math.sin(r);return this._x=e.x*u,this._y=e.y*u,this._z=e.z*u,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,r=i[0],u=i[4],f=i[8],h=i[1],d=i[5],g=i[9],m=i[2],v=i[6],p=i[10],S=r+d+p;if(S>0){const M=.5/Math.sqrt(S+1);this._w=.25/M,this._x=(v-g)*M,this._y=(f-m)*M,this._z=(h-u)*M}else if(r>d&&r>p){const M=2*Math.sqrt(1+r-d-p);this._w=(v-g)/M,this._x=.25*M,this._y=(u+h)/M,this._z=(f+m)/M}else if(d>p){const M=2*Math.sqrt(1+d-r-p);this._w=(f-m)/M,this._x=(u+h)/M,this._y=.25*M,this._z=(g+v)/M}else{const M=2*Math.sqrt(1+p-r-d);this._w=(h-u)/M,this._x=(f+m)/M,this._y=(g+v)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let r=e.dot(i)+1;return r<1e-8?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Se(this.dot(e),-1,1)))}rotateTowards(e,i){const r=this.angleTo(e);if(r===0)return this;const u=Math.min(1,i/r);return this.slerp(e,u),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const r=e._x,u=e._y,f=e._z,h=e._w,d=i._x,g=i._y,m=i._z,v=i._w;return this._x=r*v+h*d+u*m-f*g,this._y=u*v+h*g+f*d-r*m,this._z=f*v+h*m+r*g-u*d,this._w=h*v-r*d-u*g-f*m,this._onChangeCallback(),this}slerp(e,i){if(i===0)return this;if(i===1)return this.copy(e);const r=this._x,u=this._y,f=this._z,h=this._w;let d=h*e._w+r*e._x+u*e._y+f*e._z;if(d<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,d=-d):this.copy(e),d>=1)return this._w=h,this._x=r,this._y=u,this._z=f,this;const g=1-d*d;if(g<=Number.EPSILON){const M=1-i;return this._w=M*h+i*this._w,this._x=M*r+i*this._x,this._y=M*u+i*this._y,this._z=M*f+i*this._z,this.normalize(),this}const m=Math.sqrt(g),v=Math.atan2(m,d),p=Math.sin((1-i)*v)/m,S=Math.sin(i*v)/m;return this._w=h*p+this._w*S,this._x=r*p+this._x*S,this._y=u*p+this._y*S,this._z=f*p+this._z*S,this._onChangeCallback(),this}slerpQuaternions(e,i,r){return this.copy(e).slerp(i,r)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),r=Math.random(),u=Math.sqrt(1-r),f=Math.sqrt(r);return this.set(u*Math.sin(e),u*Math.cos(e),f*Math.sin(i),f*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class Q{constructor(e=0,i=0,r=0){Q.prototype.isVector3=!0,this.x=e,this.y=i,this.z=r}set(e,i,r){return r===void 0&&(r=this.z),this.x=e,this.y=i,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(Sm.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(Sm.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,r=this.y,u=this.z,f=e.elements;return this.x=f[0]*i+f[3]*r+f[6]*u,this.y=f[1]*i+f[4]*r+f[7]*u,this.z=f[2]*i+f[5]*r+f[8]*u,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,r=this.y,u=this.z,f=e.elements,h=1/(f[3]*i+f[7]*r+f[11]*u+f[15]);return this.x=(f[0]*i+f[4]*r+f[8]*u+f[12])*h,this.y=(f[1]*i+f[5]*r+f[9]*u+f[13])*h,this.z=(f[2]*i+f[6]*r+f[10]*u+f[14])*h,this}applyQuaternion(e){const i=this.x,r=this.y,u=this.z,f=e.x,h=e.y,d=e.z,g=e.w,m=2*(h*u-d*r),v=2*(d*i-f*u),p=2*(f*r-h*i);return this.x=i+g*m+h*p-d*v,this.y=r+g*v+d*m-f*p,this.z=u+g*p+f*v-h*m,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,r=this.y,u=this.z,f=e.elements;return this.x=f[0]*i+f[4]*r+f[8]*u,this.y=f[1]*i+f[5]*r+f[9]*u,this.z=f[2]*i+f[6]*r+f[10]*u,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=Se(this.x,e.x,i.x),this.y=Se(this.y,e.y,i.y),this.z=Se(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=Se(this.x,e,i),this.y=Se(this.y,e,i),this.z=Se(this.z,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Se(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const r=e.x,u=e.y,f=e.z,h=i.x,d=i.y,g=i.z;return this.x=u*g-f*d,this.y=f*h-r*g,this.z=r*d-u*h,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const r=e.dot(this)/i;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return Cf.copy(this).projectOnVector(e),this.sub(Cf)}reflect(e){return this.sub(Cf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(e)/i;return Math.acos(Se(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,r=this.y-e.y,u=this.z-e.z;return i*i+r*r+u*u}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,r){const u=Math.sin(i)*e;return this.x=u*Math.sin(r),this.y=Math.cos(i)*e,this.z=u*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,r){return this.x=e*Math.sin(i),this.y=r,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),u=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=r,this.z=u,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,r=Math.sqrt(1-i*i);return this.x=r*Math.cos(e),this.y=i,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Cf=new Q,Sm=new ms;class pe{constructor(e,i,r,u,f,h,d,g,m){pe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,r,u,f,h,d,g,m)}set(e,i,r,u,f,h,d,g,m){const v=this.elements;return v[0]=e,v[1]=u,v[2]=d,v[3]=i,v[4]=f,v[5]=g,v[6]=r,v[7]=h,v[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(e,i,r){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const r=e.elements,u=i.elements,f=this.elements,h=r[0],d=r[3],g=r[6],m=r[1],v=r[4],p=r[7],S=r[2],M=r[5],b=r[8],R=u[0],y=u[3],x=u[6],P=u[1],L=u[4],C=u[7],G=u[2],B=u[5],z=u[8];return f[0]=h*R+d*P+g*G,f[3]=h*y+d*L+g*B,f[6]=h*x+d*C+g*z,f[1]=m*R+v*P+p*G,f[4]=m*y+v*L+p*B,f[7]=m*x+v*C+p*z,f[2]=S*R+M*P+b*G,f[5]=S*y+M*L+b*B,f[8]=S*x+M*C+b*z,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],r=e[1],u=e[2],f=e[3],h=e[4],d=e[5],g=e[6],m=e[7],v=e[8];return i*h*v-i*d*m-r*f*v+r*d*g+u*f*m-u*h*g}invert(){const e=this.elements,i=e[0],r=e[1],u=e[2],f=e[3],h=e[4],d=e[5],g=e[6],m=e[7],v=e[8],p=v*h-d*m,S=d*g-v*f,M=m*f-h*g,b=i*p+r*S+u*M;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);const R=1/b;return e[0]=p*R,e[1]=(u*m-v*r)*R,e[2]=(d*r-u*h)*R,e[3]=S*R,e[4]=(v*i-u*g)*R,e[5]=(u*f-d*i)*R,e[6]=M*R,e[7]=(r*g-m*i)*R,e[8]=(h*i-r*f)*R,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,r,u,f,h,d){const g=Math.cos(f),m=Math.sin(f);return this.set(r*g,r*m,-r*(g*h+m*d)+h+e,-u*m,u*g,-u*(-m*h+g*d)+d+i,0,0,1),this}scale(e,i){return this.premultiply(wf.makeScale(e,i)),this}rotate(e){return this.premultiply(wf.makeRotation(-e)),this}translate(e,i){return this.premultiply(wf.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,r=e.elements;for(let u=0;u<9;u++)if(i[u]!==r[u])return!1;return!0}fromArray(e,i=0){for(let r=0;r<9;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){const r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const wf=new pe;function xm(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function Dl(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function ny(){const o=Dl("canvas");return o.style.display="block",o}const ym={};function To(o){o in ym||(ym[o]=!0,console.warn(o))}function iy(o,e,i){return new Promise(function(r,u){function f(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:u();break;case o.TIMEOUT_EXPIRED:setTimeout(f,i);break;default:r()}}setTimeout(f,i)})}const Mm=new pe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Em=new pe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ay(){const o={enabled:!0,workingColorSpace:ir,spaces:{},convert:function(u,f,h){return this.enabled===!1||f===h||!f||!h||(this.spaces[f].transfer===Ge&&(u.r=na(u.r),u.g=na(u.g),u.b=na(u.b)),this.spaces[f].primaries!==this.spaces[h].primaries&&(u.applyMatrix3(this.spaces[f].toXYZ),u.applyMatrix3(this.spaces[h].fromXYZ)),this.spaces[h].transfer===Ge&&(u.r=or(u.r),u.g=or(u.g),u.b=or(u.b))),u},workingToColorSpace:function(u,f){return this.convert(u,this.workingColorSpace,f)},colorSpaceToWorking:function(u,f){return this.convert(u,f,this.workingColorSpace)},getPrimaries:function(u){return this.spaces[u].primaries},getTransfer:function(u){return u===Ra?Cl:this.spaces[u].transfer},getToneMappingMode:function(u){return this.spaces[u].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(u,f=this.workingColorSpace){return u.fromArray(this.spaces[f].luminanceCoefficients)},define:function(u){Object.assign(this.spaces,u)},_getMatrix:function(u,f,h){return u.copy(this.spaces[f].toXYZ).multiply(this.spaces[h].fromXYZ)},_getDrawingBufferColorSpace:function(u){return this.spaces[u].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(u=this.workingColorSpace){return this.spaces[u].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(u,f){return To("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),o.workingToColorSpace(u,f)},toWorkingColorSpace:function(u,f){return To("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),o.colorSpaceToWorking(u,f)}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],r=[.3127,.329];return o.define({[ir]:{primaries:e,whitePoint:r,transfer:Cl,toXYZ:Mm,fromXYZ:Em,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:qn},outputColorSpaceConfig:{drawingBufferColorSpace:qn}},[qn]:{primaries:e,whitePoint:r,transfer:Ge,toXYZ:Mm,fromXYZ:Em,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:qn}}}),o}const Ce=ay();function na(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function or(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let lr;class sy{static getDataURL(e,i="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let r;if(e instanceof HTMLCanvasElement)r=e;else{lr===void 0&&(lr=Dl("canvas")),lr.width=e.width,lr.height=e.height;const u=lr.getContext("2d");e instanceof ImageData?u.putImageData(e,0,0):u.drawImage(e,0,0,e.width,e.height),r=lr}return r.toDataURL(i)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=Dl("canvas");i.width=e.width,i.height=e.height;const r=i.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const u=r.getImageData(0,0,e.width,e.height),f=u.data;for(let h=0;h<f.length;h++)f[h]=na(f[h]/255)*255;return r.putImageData(u,0,0),i}else if(e.data){const i=e.data.slice(0);for(let r=0;r<i.length;r++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[r]=Math.floor(na(i[r]/255)*255):i[r]=na(i[r]);return{data:i,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let ry=0;class Df{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ry++}),this.uuid=sr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const i=this.data;return typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement?e.set(i.videoWidth,i.videoHeight,0):i instanceof VideoFrame?e.set(i.displayHeight,i.displayWidth,0):i!==null?e.set(i.width,i.height,i.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},u=this.data;if(u!==null){let f;if(Array.isArray(u)){f=[];for(let h=0,d=u.length;h<d;h++)u[h].isDataTexture?f.push(Uf(u[h].image)):f.push(Uf(u[h]))}else f=Uf(u);r.url=f}return i||(e.images[this.uuid]=r),r}}function Uf(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?sy.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let oy=0;const Nf=new Q;class Bn extends ps{constructor(e=Bn.DEFAULT_IMAGE,i=Bn.DEFAULT_MAPPING,r=fs,u=fs,f=Oi,h=hs,d=Mi,g=Pi,m=Bn.DEFAULT_ANISOTROPY,v=Ra){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:oy++}),this.uuid=sr(),this.name="",this.source=new Df(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=u,this.magFilter=f,this.minFilter=h,this.anisotropy=m,this.format=d,this.internalFormat=null,this.type=g,this.offset=new ce(0,0),this.repeat=new ce(1,1),this.center=new ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Nf).x}get height(){return this.source.getSize(Nf).y}get depth(){return this.source.getSize(Nf).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const i in e){const r=e[i];if(r===void 0){console.warn(`THREE.Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const u=this[i];if(u===void 0){console.warn(`THREE.Texture.setValues(): property '${i}' does not exist.`);continue}u&&r&&u.isVector2&&r.isVector2||u&&r&&u.isVector3&&r.isVector3||u&&r&&u.isMatrix3&&r.isMatrix3?u.copy(r):this[i]=r}}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==im)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case mo:e.x=e.x-Math.floor(e.x);break;case fs:e.x=e.x<0?0:1;break;case kc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case mo:e.y=e.y-Math.floor(e.y);break;case fs:e.y=e.y<0?0:1;break;case kc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Bn.DEFAULT_IMAGE=null,Bn.DEFAULT_MAPPING=im,Bn.DEFAULT_ANISOTROPY=1;class nn{constructor(e=0,i=0,r=0,u=1){nn.prototype.isVector4=!0,this.x=e,this.y=i,this.z=r,this.w=u}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,r,u){return this.x=e,this.y=i,this.z=r,this.w=u,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,r=this.y,u=this.z,f=this.w,h=e.elements;return this.x=h[0]*i+h[4]*r+h[8]*u+h[12]*f,this.y=h[1]*i+h[5]*r+h[9]*u+h[13]*f,this.z=h[2]*i+h[6]*r+h[10]*u+h[14]*f,this.w=h[3]*i+h[7]*r+h[11]*u+h[15]*f,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,r,u,f;const g=e.elements,m=g[0],v=g[4],p=g[8],S=g[1],M=g[5],b=g[9],R=g[2],y=g[6],x=g[10];if(Math.abs(v-S)<.01&&Math.abs(p-R)<.01&&Math.abs(b-y)<.01){if(Math.abs(v+S)<.1&&Math.abs(p+R)<.1&&Math.abs(b+y)<.1&&Math.abs(m+M+x-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const L=(m+1)/2,C=(M+1)/2,G=(x+1)/2,B=(v+S)/4,z=(p+R)/4,q=(b+y)/4;return L>C&&L>G?L<.01?(r=0,u=.707106781,f=.707106781):(r=Math.sqrt(L),u=B/r,f=z/r):C>G?C<.01?(r=.707106781,u=0,f=.707106781):(u=Math.sqrt(C),r=B/u,f=q/u):G<.01?(r=.707106781,u=.707106781,f=0):(f=Math.sqrt(G),r=z/f,u=q/f),this.set(r,u,f,i),this}let P=Math.sqrt((y-b)*(y-b)+(p-R)*(p-R)+(S-v)*(S-v));return Math.abs(P)<.001&&(P=1),this.x=(y-b)/P,this.y=(p-R)/P,this.z=(S-v)/P,this.w=Math.acos((m+M+x-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=Se(this.x,e.x,i.x),this.y=Se(this.y,e.y,i.y),this.z=Se(this.z,e.z,i.z),this.w=Se(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=Se(this.x,e,i),this.y=Se(this.y,e,i),this.z=Se(this.z,e,i),this.w=Se(this.w,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Se(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this.w=e.w+(i.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class ly extends ps{constructor(e=1,i=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Oi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},r),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=r.depth,this.scissor=new nn(0,0,e,i),this.scissorTest=!1,this.viewport=new nn(0,0,e,i);const u={width:e,height:i,depth:r.depth},f=new Bn(u);this.textures=[];const h=r.count;for(let d=0;d<h;d++)this.textures[d]=f.clone(),this.textures[d].isRenderTargetTexture=!0,this.textures[d].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview}_setTextureOptions(e={}){const i={minFilter:Oi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(i.mapping=e.mapping),e.wrapS!==void 0&&(i.wrapS=e.wrapS),e.wrapT!==void 0&&(i.wrapT=e.wrapT),e.wrapR!==void 0&&(i.wrapR=e.wrapR),e.magFilter!==void 0&&(i.magFilter=e.magFilter),e.minFilter!==void 0&&(i.minFilter=e.minFilter),e.format!==void 0&&(i.format=e.format),e.type!==void 0&&(i.type=e.type),e.anisotropy!==void 0&&(i.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(i.colorSpace=e.colorSpace),e.flipY!==void 0&&(i.flipY=e.flipY),e.generateMipmaps!==void 0&&(i.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(i.internalFormat=e.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(i)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,r=1){if(this.width!==e||this.height!==i||this.depth!==r){this.width=e,this.height=i,this.depth=r;for(let u=0,f=this.textures.length;u<f;u++)this.textures[u].image.width=e,this.textures[u].image.height=i,this.textures[u].image.depth=r,this.textures[u].isArrayTexture=this.textures[u].image.depth>1;this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++){this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const u=Object.assign({},e.textures[i].image);this.textures[i].source=new Df(u)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class _s extends ly{constructor(e=1,i=1,r={}){super(e,i,r),this.isWebGLRenderTarget=!0}}class Tm extends Bn{constructor(e=null,i=1,r=1,u=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:r,depth:u},this.magFilter=yi,this.minFilter=yi,this.wrapR=fs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class uy extends Bn{constructor(e=null,i=1,r=1,u=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:r,depth:u},this.magFilter=yi,this.minFilter=yi,this.wrapR=fs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ur{constructor(e=new Q(1/0,1/0,1/0),i=new Q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,r=e.length;i<r;i+=3)this.expandByPoint(Ei.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,r=e.count;i<r;i++)this.expandByPoint(Ei.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,r=e.length;i<r;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const r=Ei.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const f=r.getAttribute("position");if(i===!0&&f!==void 0&&e.isInstancedMesh!==!0)for(let h=0,d=f.count;h<d;h++)e.isMesh===!0?e.getVertexPosition(h,Ei):Ei.fromBufferAttribute(f,h),Ei.applyMatrix4(e.matrixWorld),this.expandByPoint(Ei);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ul.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),Ul.copy(r.boundingBox)),Ul.applyMatrix4(e.matrixWorld),this.union(Ul)}const u=e.children;for(let f=0,h=u.length;f<h;f++)this.expandByObject(u[f],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ei),Ei.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,r;return e.normal.x>0?(i=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),i<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(bo),Nl.subVectors(this.max,bo),cr.subVectors(e.a,bo),fr.subVectors(e.b,bo),hr.subVectors(e.c,bo),Ca.subVectors(fr,cr),wa.subVectors(hr,fr),gs.subVectors(cr,hr);let i=[0,-Ca.z,Ca.y,0,-wa.z,wa.y,0,-gs.z,gs.y,Ca.z,0,-Ca.x,wa.z,0,-wa.x,gs.z,0,-gs.x,-Ca.y,Ca.x,0,-wa.y,wa.x,0,-gs.y,gs.x,0];return!Lf(i,cr,fr,hr,Nl)||(i=[1,0,0,0,1,0,0,0,1],!Lf(i,cr,fr,hr,Nl))?!1:(Ll.crossVectors(Ca,wa),i=[Ll.x,Ll.y,Ll.z],Lf(i,cr,fr,hr,Nl))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ei).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ei).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ia[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ia[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ia[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ia[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ia[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ia[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ia[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ia[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ia),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ia=[new Q,new Q,new Q,new Q,new Q,new Q,new Q,new Q],Ei=new Q,Ul=new ur,cr=new Q,fr=new Q,hr=new Q,Ca=new Q,wa=new Q,gs=new Q,bo=new Q,Nl=new Q,Ll=new Q,vs=new Q;function Lf(o,e,i,r,u){for(let f=0,h=o.length-3;f<=h;f+=3){vs.fromArray(o,f);const d=u.x*Math.abs(vs.x)+u.y*Math.abs(vs.y)+u.z*Math.abs(vs.z),g=e.dot(vs),m=i.dot(vs),v=r.dot(vs);if(Math.max(-Math.max(g,m,v),Math.min(g,m,v))>d)return!1}return!0}const cy=new ur,Ao=new Q,Of=new Q;class Pf{constructor(e=new Q,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const r=this.center;i!==void 0?r.copy(i):cy.setFromPoints(e).getCenter(r);let u=0;for(let f=0,h=e.length;f<h;f++)u=Math.max(u,r.distanceToSquared(e[f]));return this.radius=Math.sqrt(u),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const r=this.center.distanceToSquared(e);return i.copy(e),r>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ao.subVectors(e,this.center);const i=Ao.lengthSq();if(i>this.radius*this.radius){const r=Math.sqrt(i),u=(r-this.radius)*.5;this.center.addScaledVector(Ao,u/r),this.radius+=u}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Of.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ao.copy(e.center).add(Of)),this.expandByPoint(Ao.copy(e.center).sub(Of))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const aa=new Q,zf=new Q,Ol=new Q,Da=new Q,If=new Q,Pl=new Q,Bf=new Q;class Ff{constructor(e=new Q,i=new Q(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,aa)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const r=i.dot(this.direction);return r<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=aa.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(aa.copy(this.origin).addScaledVector(this.direction,i),aa.distanceToSquared(e))}distanceSqToSegment(e,i,r,u){zf.copy(e).add(i).multiplyScalar(.5),Ol.copy(i).sub(e).normalize(),Da.copy(this.origin).sub(zf);const f=e.distanceTo(i)*.5,h=-this.direction.dot(Ol),d=Da.dot(this.direction),g=-Da.dot(Ol),m=Da.lengthSq(),v=Math.abs(1-h*h);let p,S,M,b;if(v>0)if(p=h*g-d,S=h*d-g,b=f*v,p>=0)if(S>=-b)if(S<=b){const R=1/v;p*=R,S*=R,M=p*(p+h*S+2*d)+S*(h*p+S+2*g)+m}else S=f,p=Math.max(0,-(h*S+d)),M=-p*p+S*(S+2*g)+m;else S=-f,p=Math.max(0,-(h*S+d)),M=-p*p+S*(S+2*g)+m;else S<=-b?(p=Math.max(0,-(-h*f+d)),S=p>0?-f:Math.min(Math.max(-f,-g),f),M=-p*p+S*(S+2*g)+m):S<=b?(p=0,S=Math.min(Math.max(-f,-g),f),M=S*(S+2*g)+m):(p=Math.max(0,-(h*f+d)),S=p>0?f:Math.min(Math.max(-f,-g),f),M=-p*p+S*(S+2*g)+m);else S=h>0?-f:f,p=Math.max(0,-(h*S+d)),M=-p*p+S*(S+2*g)+m;return r&&r.copy(this.origin).addScaledVector(this.direction,p),u&&u.copy(zf).addScaledVector(Ol,S),M}intersectSphere(e,i){aa.subVectors(e.center,this.origin);const r=aa.dot(this.direction),u=aa.dot(aa)-r*r,f=e.radius*e.radius;if(u>f)return null;const h=Math.sqrt(f-u),d=r-h,g=r+h;return g<0?null:d<0?this.at(g,i):this.at(d,i)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/i;return r>=0?r:null}intersectPlane(e,i){const r=this.distanceToPlane(e);return r===null?null:this.at(r,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let r,u,f,h,d,g;const m=1/this.direction.x,v=1/this.direction.y,p=1/this.direction.z,S=this.origin;return m>=0?(r=(e.min.x-S.x)*m,u=(e.max.x-S.x)*m):(r=(e.max.x-S.x)*m,u=(e.min.x-S.x)*m),v>=0?(f=(e.min.y-S.y)*v,h=(e.max.y-S.y)*v):(f=(e.max.y-S.y)*v,h=(e.min.y-S.y)*v),r>h||f>u||((f>r||isNaN(r))&&(r=f),(h<u||isNaN(u))&&(u=h),p>=0?(d=(e.min.z-S.z)*p,g=(e.max.z-S.z)*p):(d=(e.max.z-S.z)*p,g=(e.min.z-S.z)*p),r>g||d>u)||((d>r||r!==r)&&(r=d),(g<u||u!==u)&&(u=g),u<0)?null:this.at(r>=0?r:u,i)}intersectsBox(e){return this.intersectBox(e,aa)!==null}intersectTriangle(e,i,r,u,f){If.subVectors(i,e),Pl.subVectors(r,e),Bf.crossVectors(If,Pl);let h=this.direction.dot(Bf),d;if(h>0){if(u)return null;d=1}else if(h<0)d=-1,h=-h;else return null;Da.subVectors(this.origin,e);const g=d*this.direction.dot(Pl.crossVectors(Da,Pl));if(g<0)return null;const m=d*this.direction.dot(If.cross(Da));if(m<0||g+m>h)return null;const v=-d*Da.dot(Bf);return v<0?null:this.at(v/h,f)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class an{constructor(e,i,r,u,f,h,d,g,m,v,p,S,M,b,R,y){an.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,r,u,f,h,d,g,m,v,p,S,M,b,R,y)}set(e,i,r,u,f,h,d,g,m,v,p,S,M,b,R,y){const x=this.elements;return x[0]=e,x[4]=i,x[8]=r,x[12]=u,x[1]=f,x[5]=h,x[9]=d,x[13]=g,x[2]=m,x[6]=v,x[10]=p,x[14]=S,x[3]=M,x[7]=b,x[11]=R,x[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new an().fromArray(this.elements)}copy(e){const i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(e){const i=this.elements,r=e.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,r){return e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(e,i,r){return this.set(e.x,i.x,r.x,0,e.y,i.y,r.y,0,e.z,i.z,r.z,0,0,0,0,1),this}extractRotation(e){const i=this.elements,r=e.elements,u=1/dr.setFromMatrixColumn(e,0).length(),f=1/dr.setFromMatrixColumn(e,1).length(),h=1/dr.setFromMatrixColumn(e,2).length();return i[0]=r[0]*u,i[1]=r[1]*u,i[2]=r[2]*u,i[3]=0,i[4]=r[4]*f,i[5]=r[5]*f,i[6]=r[6]*f,i[7]=0,i[8]=r[8]*h,i[9]=r[9]*h,i[10]=r[10]*h,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,r=e.x,u=e.y,f=e.z,h=Math.cos(r),d=Math.sin(r),g=Math.cos(u),m=Math.sin(u),v=Math.cos(f),p=Math.sin(f);if(e.order==="XYZ"){const S=h*v,M=h*p,b=d*v,R=d*p;i[0]=g*v,i[4]=-g*p,i[8]=m,i[1]=M+b*m,i[5]=S-R*m,i[9]=-d*g,i[2]=R-S*m,i[6]=b+M*m,i[10]=h*g}else if(e.order==="YXZ"){const S=g*v,M=g*p,b=m*v,R=m*p;i[0]=S+R*d,i[4]=b*d-M,i[8]=h*m,i[1]=h*p,i[5]=h*v,i[9]=-d,i[2]=M*d-b,i[6]=R+S*d,i[10]=h*g}else if(e.order==="ZXY"){const S=g*v,M=g*p,b=m*v,R=m*p;i[0]=S-R*d,i[4]=-h*p,i[8]=b+M*d,i[1]=M+b*d,i[5]=h*v,i[9]=R-S*d,i[2]=-h*m,i[6]=d,i[10]=h*g}else if(e.order==="ZYX"){const S=h*v,M=h*p,b=d*v,R=d*p;i[0]=g*v,i[4]=b*m-M,i[8]=S*m+R,i[1]=g*p,i[5]=R*m+S,i[9]=M*m-b,i[2]=-m,i[6]=d*g,i[10]=h*g}else if(e.order==="YZX"){const S=h*g,M=h*m,b=d*g,R=d*m;i[0]=g*v,i[4]=R-S*p,i[8]=b*p+M,i[1]=p,i[5]=h*v,i[9]=-d*v,i[2]=-m*v,i[6]=M*p+b,i[10]=S-R*p}else if(e.order==="XZY"){const S=h*g,M=h*m,b=d*g,R=d*m;i[0]=g*v,i[4]=-p,i[8]=m*v,i[1]=S*p+R,i[5]=h*v,i[9]=M*p-b,i[2]=b*p-M,i[6]=d*v,i[10]=R*p+S}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(fy,e,hy)}lookAt(e,i,r){const u=this.elements;return $n.subVectors(e,i),$n.lengthSq()===0&&($n.z=1),$n.normalize(),Ua.crossVectors(r,$n),Ua.lengthSq()===0&&(Math.abs(r.z)===1?$n.x+=1e-4:$n.z+=1e-4,$n.normalize(),Ua.crossVectors(r,$n)),Ua.normalize(),zl.crossVectors($n,Ua),u[0]=Ua.x,u[4]=zl.x,u[8]=$n.x,u[1]=Ua.y,u[5]=zl.y,u[9]=$n.y,u[2]=Ua.z,u[6]=zl.z,u[10]=$n.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const r=e.elements,u=i.elements,f=this.elements,h=r[0],d=r[4],g=r[8],m=r[12],v=r[1],p=r[5],S=r[9],M=r[13],b=r[2],R=r[6],y=r[10],x=r[14],P=r[3],L=r[7],C=r[11],G=r[15],B=u[0],z=u[4],q=u[8],D=u[12],w=u[1],X=u[5],rt=u[9],ct=u[13],K=u[2],it=u[6],F=u[10],ot=u[14],k=u[3],_t=u[7],vt=u[11],wt=u[15];return f[0]=h*B+d*w+g*K+m*k,f[4]=h*z+d*X+g*it+m*_t,f[8]=h*q+d*rt+g*F+m*vt,f[12]=h*D+d*ct+g*ot+m*wt,f[1]=v*B+p*w+S*K+M*k,f[5]=v*z+p*X+S*it+M*_t,f[9]=v*q+p*rt+S*F+M*vt,f[13]=v*D+p*ct+S*ot+M*wt,f[2]=b*B+R*w+y*K+x*k,f[6]=b*z+R*X+y*it+x*_t,f[10]=b*q+R*rt+y*F+x*vt,f[14]=b*D+R*ct+y*ot+x*wt,f[3]=P*B+L*w+C*K+G*k,f[7]=P*z+L*X+C*it+G*_t,f[11]=P*q+L*rt+C*F+G*vt,f[15]=P*D+L*ct+C*ot+G*wt,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],r=e[4],u=e[8],f=e[12],h=e[1],d=e[5],g=e[9],m=e[13],v=e[2],p=e[6],S=e[10],M=e[14],b=e[3],R=e[7],y=e[11],x=e[15];return b*(+f*g*p-u*m*p-f*d*S+r*m*S+u*d*M-r*g*M)+R*(+i*g*M-i*m*S+f*h*S-u*h*M+u*m*v-f*g*v)+y*(+i*m*p-i*d*M-f*h*p+r*h*M+f*d*v-r*m*v)+x*(-u*d*v-i*g*p+i*d*S+u*h*p-r*h*S+r*g*v)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,r){const u=this.elements;return e.isVector3?(u[12]=e.x,u[13]=e.y,u[14]=e.z):(u[12]=e,u[13]=i,u[14]=r),this}invert(){const e=this.elements,i=e[0],r=e[1],u=e[2],f=e[3],h=e[4],d=e[5],g=e[6],m=e[7],v=e[8],p=e[9],S=e[10],M=e[11],b=e[12],R=e[13],y=e[14],x=e[15],P=p*y*m-R*S*m+R*g*M-d*y*M-p*g*x+d*S*x,L=b*S*m-v*y*m-b*g*M+h*y*M+v*g*x-h*S*x,C=v*R*m-b*p*m+b*d*M-h*R*M-v*d*x+h*p*x,G=b*p*g-v*R*g-b*d*S+h*R*S+v*d*y-h*p*y,B=i*P+r*L+u*C+f*G;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const z=1/B;return e[0]=P*z,e[1]=(R*S*f-p*y*f-R*u*M+r*y*M+p*u*x-r*S*x)*z,e[2]=(d*y*f-R*g*f+R*u*m-r*y*m-d*u*x+r*g*x)*z,e[3]=(p*g*f-d*S*f-p*u*m+r*S*m+d*u*M-r*g*M)*z,e[4]=L*z,e[5]=(v*y*f-b*S*f+b*u*M-i*y*M-v*u*x+i*S*x)*z,e[6]=(b*g*f-h*y*f-b*u*m+i*y*m+h*u*x-i*g*x)*z,e[7]=(h*S*f-v*g*f+v*u*m-i*S*m-h*u*M+i*g*M)*z,e[8]=C*z,e[9]=(b*p*f-v*R*f-b*r*M+i*R*M+v*r*x-i*p*x)*z,e[10]=(h*R*f-b*d*f+b*r*m-i*R*m-h*r*x+i*d*x)*z,e[11]=(v*d*f-h*p*f-v*r*m+i*p*m+h*r*M-i*d*M)*z,e[12]=G*z,e[13]=(v*R*u-b*p*u+b*r*S-i*R*S-v*r*y+i*p*y)*z,e[14]=(b*d*u-h*R*u-b*r*g+i*R*g+h*r*y-i*d*y)*z,e[15]=(h*p*u-v*d*u+v*r*g-i*p*g-h*r*S+i*d*S)*z,this}scale(e){const i=this.elements,r=e.x,u=e.y,f=e.z;return i[0]*=r,i[4]*=u,i[8]*=f,i[1]*=r,i[5]*=u,i[9]*=f,i[2]*=r,i[6]*=u,i[10]*=f,i[3]*=r,i[7]*=u,i[11]*=f,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],u=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,r,u))}makeTranslation(e,i,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const r=Math.cos(i),u=Math.sin(i),f=1-r,h=e.x,d=e.y,g=e.z,m=f*h,v=f*d;return this.set(m*h+r,m*d-u*g,m*g+u*d,0,m*d+u*g,v*d+r,v*g-u*h,0,m*g-u*d,v*g+u*h,f*g*g+r,0,0,0,0,1),this}makeScale(e,i,r){return this.set(e,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,i,r,u,f,h){return this.set(1,r,f,0,e,1,h,0,i,u,1,0,0,0,0,1),this}compose(e,i,r){const u=this.elements,f=i._x,h=i._y,d=i._z,g=i._w,m=f+f,v=h+h,p=d+d,S=f*m,M=f*v,b=f*p,R=h*v,y=h*p,x=d*p,P=g*m,L=g*v,C=g*p,G=r.x,B=r.y,z=r.z;return u[0]=(1-(R+x))*G,u[1]=(M+C)*G,u[2]=(b-L)*G,u[3]=0,u[4]=(M-C)*B,u[5]=(1-(S+x))*B,u[6]=(y+P)*B,u[7]=0,u[8]=(b+L)*z,u[9]=(y-P)*z,u[10]=(1-(S+R))*z,u[11]=0,u[12]=e.x,u[13]=e.y,u[14]=e.z,u[15]=1,this}decompose(e,i,r){const u=this.elements;let f=dr.set(u[0],u[1],u[2]).length();const h=dr.set(u[4],u[5],u[6]).length(),d=dr.set(u[8],u[9],u[10]).length();this.determinant()<0&&(f=-f),e.x=u[12],e.y=u[13],e.z=u[14],Ti.copy(this);const m=1/f,v=1/h,p=1/d;return Ti.elements[0]*=m,Ti.elements[1]*=m,Ti.elements[2]*=m,Ti.elements[4]*=v,Ti.elements[5]*=v,Ti.elements[6]*=v,Ti.elements[8]*=p,Ti.elements[9]*=p,Ti.elements[10]*=p,i.setFromRotationMatrix(Ti),r.x=f,r.y=h,r.z=d,this}makePerspective(e,i,r,u,f,h,d=zi,g=!1){const m=this.elements,v=2*f/(i-e),p=2*f/(r-u),S=(i+e)/(i-e),M=(r+u)/(r-u);let b,R;if(g)b=f/(h-f),R=h*f/(h-f);else if(d===zi)b=-(h+f)/(h-f),R=-2*h*f/(h-f);else if(d===wl)b=-h/(h-f),R=-h*f/(h-f);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return m[0]=v,m[4]=0,m[8]=S,m[12]=0,m[1]=0,m[5]=p,m[9]=M,m[13]=0,m[2]=0,m[6]=0,m[10]=b,m[14]=R,m[3]=0,m[7]=0,m[11]=-1,m[15]=0,this}makeOrthographic(e,i,r,u,f,h,d=zi,g=!1){const m=this.elements,v=2/(i-e),p=2/(r-u),S=-(i+e)/(i-e),M=-(r+u)/(r-u);let b,R;if(g)b=1/(h-f),R=h/(h-f);else if(d===zi)b=-2/(h-f),R=-(h+f)/(h-f);else if(d===wl)b=-1/(h-f),R=-f/(h-f);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return m[0]=v,m[4]=0,m[8]=0,m[12]=S,m[1]=0,m[5]=p,m[9]=0,m[13]=M,m[2]=0,m[6]=0,m[10]=b,m[14]=R,m[3]=0,m[7]=0,m[11]=0,m[15]=1,this}equals(e){const i=this.elements,r=e.elements;for(let u=0;u<16;u++)if(i[u]!==r[u])return!1;return!0}fromArray(e,i=0){for(let r=0;r<16;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){const r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e[i+9]=r[9],e[i+10]=r[10],e[i+11]=r[11],e[i+12]=r[12],e[i+13]=r[13],e[i+14]=r[14],e[i+15]=r[15],e}}const dr=new Q,Ti=new an,fy=new Q(0,0,0),hy=new Q(1,1,1),Ua=new Q,zl=new Q,$n=new Q,bm=new an,Am=new ms;class Ii{constructor(e=0,i=0,r=0,u=Ii.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=r,this._order=u}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,r,u=this._order){return this._x=e,this._y=i,this._z=r,this._order=u,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,r=!0){const u=e.elements,f=u[0],h=u[4],d=u[8],g=u[1],m=u[5],v=u[9],p=u[2],S=u[6],M=u[10];switch(i){case"XYZ":this._y=Math.asin(Se(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-v,M),this._z=Math.atan2(-h,f)):(this._x=Math.atan2(S,m),this._z=0);break;case"YXZ":this._x=Math.asin(-Se(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(d,M),this._z=Math.atan2(g,m)):(this._y=Math.atan2(-p,f),this._z=0);break;case"ZXY":this._x=Math.asin(Se(S,-1,1)),Math.abs(S)<.9999999?(this._y=Math.atan2(-p,M),this._z=Math.atan2(-h,m)):(this._y=0,this._z=Math.atan2(g,f));break;case"ZYX":this._y=Math.asin(-Se(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(S,M),this._z=Math.atan2(g,f)):(this._x=0,this._z=Math.atan2(-h,m));break;case"YZX":this._z=Math.asin(Se(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(-v,m),this._y=Math.atan2(-p,f)):(this._x=0,this._y=Math.atan2(d,M));break;case"XZY":this._z=Math.asin(-Se(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(S,m),this._y=Math.atan2(d,f)):(this._x=Math.atan2(-v,M),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,r){return bm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(bm,i,r)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return Am.setFromEuler(this),this.setFromQuaternion(Am,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ii.DEFAULT_ORDER="XYZ";class Hf{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let dy=0;const Rm=new Q,pr=new ms,sa=new an,Il=new Q,Ro=new Q,py=new Q,my=new ms,Cm=new Q(1,0,0),wm=new Q(0,1,0),Dm=new Q(0,0,1),Um={type:"added"},_y={type:"removed"},mr={type:"childadded",child:null},Gf={type:"childremoved",child:null};class An extends ps{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dy++}),this.uuid=sr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=An.DEFAULT_UP.clone();const e=new Q,i=new Ii,r=new ms,u=new Q(1,1,1);function f(){r.setFromEuler(i,!1)}function h(){i.setFromQuaternion(r,void 0,!1)}i._onChange(f),r._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:u},modelViewMatrix:{value:new an},normalMatrix:{value:new pe}}),this.matrix=new an,this.matrixWorld=new an,this.matrixAutoUpdate=An.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=An.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Hf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return pr.setFromAxisAngle(e,i),this.quaternion.multiply(pr),this}rotateOnWorldAxis(e,i){return pr.setFromAxisAngle(e,i),this.quaternion.premultiply(pr),this}rotateX(e){return this.rotateOnAxis(Cm,e)}rotateY(e){return this.rotateOnAxis(wm,e)}rotateZ(e){return this.rotateOnAxis(Dm,e)}translateOnAxis(e,i){return Rm.copy(e).applyQuaternion(this.quaternion),this.position.add(Rm.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(Cm,e)}translateY(e){return this.translateOnAxis(wm,e)}translateZ(e){return this.translateOnAxis(Dm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(sa.copy(this.matrixWorld).invert())}lookAt(e,i,r){e.isVector3?Il.copy(e):Il.set(e,i,r);const u=this.parent;this.updateWorldMatrix(!0,!1),Ro.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?sa.lookAt(Ro,Il,this.up):sa.lookAt(Il,Ro,this.up),this.quaternion.setFromRotationMatrix(sa),u&&(sa.extractRotation(u.matrixWorld),pr.setFromRotationMatrix(sa),this.quaternion.premultiply(pr.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Um),mr.child=e,this.dispatchEvent(mr),mr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(_y),Gf.child=e,this.dispatchEvent(Gf),Gf.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),sa.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),sa.multiply(e.parent.matrixWorld)),e.applyMatrix4(sa),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Um),mr.child=e,this.dispatchEvent(mr),mr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let r=0,u=this.children.length;r<u;r++){const h=this.children[r].getObjectByProperty(e,i);if(h!==void 0)return h}}getObjectsByProperty(e,i,r=[]){this[e]===i&&r.push(this);const u=this.children;for(let f=0,h=u.length;f<h;f++)u[f].getObjectsByProperty(e,i,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ro,e,py),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ro,my,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(e){e(this);const i=this.children;for(let r=0,u=i.length;r<u;r++)i[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let r=0,u=i.length;r<u;r++)i[r].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let r=0,u=i.length;r<u;r++)i[r].updateMatrixWorld(e)}updateWorldMatrix(e,i){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const u=this.children;for(let f=0,h=u.length;f<h;f++)u[f].updateWorldMatrix(!1,!0)}}toJSON(e){const i=e===void 0||typeof e=="string",r={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const u={};u.uuid=this.uuid,u.type=this.type,this.name!==""&&(u.name=this.name),this.castShadow===!0&&(u.castShadow=!0),this.receiveShadow===!0&&(u.receiveShadow=!0),this.visible===!1&&(u.visible=!1),this.frustumCulled===!1&&(u.frustumCulled=!1),this.renderOrder!==0&&(u.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(u.userData=this.userData),u.layers=this.layers.mask,u.matrix=this.matrix.toArray(),u.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(u.matrixAutoUpdate=!1),this.isInstancedMesh&&(u.type="InstancedMesh",u.count=this.count,u.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(u.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(u.type="BatchedMesh",u.perObjectFrustumCulled=this.perObjectFrustumCulled,u.sortObjects=this.sortObjects,u.drawRanges=this._drawRanges,u.reservedRanges=this._reservedRanges,u.geometryInfo=this._geometryInfo.map(d=>({...d,boundingBox:d.boundingBox?d.boundingBox.toJSON():void 0,boundingSphere:d.boundingSphere?d.boundingSphere.toJSON():void 0})),u.instanceInfo=this._instanceInfo.map(d=>({...d})),u.availableInstanceIds=this._availableInstanceIds.slice(),u.availableGeometryIds=this._availableGeometryIds.slice(),u.nextIndexStart=this._nextIndexStart,u.nextVertexStart=this._nextVertexStart,u.geometryCount=this._geometryCount,u.maxInstanceCount=this._maxInstanceCount,u.maxVertexCount=this._maxVertexCount,u.maxIndexCount=this._maxIndexCount,u.geometryInitialized=this._geometryInitialized,u.matricesTexture=this._matricesTexture.toJSON(e),u.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(u.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(u.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(u.boundingBox=this.boundingBox.toJSON()));function f(d,g){return d[g.uuid]===void 0&&(d[g.uuid]=g.toJSON(e)),g.uuid}if(this.isScene)this.background&&(this.background.isColor?u.background=this.background.toJSON():this.background.isTexture&&(u.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(u.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){u.geometry=f(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const g=d.shapes;if(Array.isArray(g))for(let m=0,v=g.length;m<v;m++){const p=g[m];f(e.shapes,p)}else f(e.shapes,g)}}if(this.isSkinnedMesh&&(u.bindMode=this.bindMode,u.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(f(e.skeletons,this.skeleton),u.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let g=0,m=this.material.length;g<m;g++)d.push(f(e.materials,this.material[g]));u.material=d}else u.material=f(e.materials,this.material);if(this.children.length>0){u.children=[];for(let d=0;d<this.children.length;d++)u.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){u.animations=[];for(let d=0;d<this.animations.length;d++){const g=this.animations[d];u.animations.push(f(e.animations,g))}}if(i){const d=h(e.geometries),g=h(e.materials),m=h(e.textures),v=h(e.images),p=h(e.shapes),S=h(e.skeletons),M=h(e.animations),b=h(e.nodes);d.length>0&&(r.geometries=d),g.length>0&&(r.materials=g),m.length>0&&(r.textures=m),v.length>0&&(r.images=v),p.length>0&&(r.shapes=p),S.length>0&&(r.skeletons=S),M.length>0&&(r.animations=M),b.length>0&&(r.nodes=b)}return r.object=u,r;function h(d){const g=[];for(const m in d){const v=d[m];delete v.metadata,g.push(v)}return g}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let r=0;r<e.children.length;r++){const u=e.children[r];this.add(u.clone())}return this}}An.DEFAULT_UP=new Q(0,1,0),An.DEFAULT_MATRIX_AUTO_UPDATE=!0,An.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const bi=new Q,ra=new Q,Vf=new Q,oa=new Q,_r=new Q,gr=new Q,Nm=new Q,Xf=new Q,kf=new Q,Yf=new Q,qf=new nn,Wf=new nn,jf=new nn;class Ai{constructor(e=new Q,i=new Q,r=new Q){this.a=e,this.b=i,this.c=r}static getNormal(e,i,r,u){u.subVectors(r,i),bi.subVectors(e,i),u.cross(bi);const f=u.lengthSq();return f>0?u.multiplyScalar(1/Math.sqrt(f)):u.set(0,0,0)}static getBarycoord(e,i,r,u,f){bi.subVectors(u,i),ra.subVectors(r,i),Vf.subVectors(e,i);const h=bi.dot(bi),d=bi.dot(ra),g=bi.dot(Vf),m=ra.dot(ra),v=ra.dot(Vf),p=h*m-d*d;if(p===0)return f.set(0,0,0),null;const S=1/p,M=(m*g-d*v)*S,b=(h*v-d*g)*S;return f.set(1-M-b,b,M)}static containsPoint(e,i,r,u){return this.getBarycoord(e,i,r,u,oa)===null?!1:oa.x>=0&&oa.y>=0&&oa.x+oa.y<=1}static getInterpolation(e,i,r,u,f,h,d,g){return this.getBarycoord(e,i,r,u,oa)===null?(g.x=0,g.y=0,"z"in g&&(g.z=0),"w"in g&&(g.w=0),null):(g.setScalar(0),g.addScaledVector(f,oa.x),g.addScaledVector(h,oa.y),g.addScaledVector(d,oa.z),g)}static getInterpolatedAttribute(e,i,r,u,f,h){return qf.setScalar(0),Wf.setScalar(0),jf.setScalar(0),qf.fromBufferAttribute(e,i),Wf.fromBufferAttribute(e,r),jf.fromBufferAttribute(e,u),h.setScalar(0),h.addScaledVector(qf,f.x),h.addScaledVector(Wf,f.y),h.addScaledVector(jf,f.z),h}static isFrontFacing(e,i,r,u){return bi.subVectors(r,i),ra.subVectors(e,i),bi.cross(ra).dot(u)<0}set(e,i,r){return this.a.copy(e),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(e,i,r,u){return this.a.copy(e[i]),this.b.copy(e[r]),this.c.copy(e[u]),this}setFromAttributeAndIndices(e,i,r,u){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,u),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return bi.subVectors(this.c,this.b),ra.subVectors(this.a,this.b),bi.cross(ra).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ai.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return Ai.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,r,u,f){return Ai.getInterpolation(e,this.a,this.b,this.c,i,r,u,f)}containsPoint(e){return Ai.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ai.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const r=this.a,u=this.b,f=this.c;let h,d;_r.subVectors(u,r),gr.subVectors(f,r),Xf.subVectors(e,r);const g=_r.dot(Xf),m=gr.dot(Xf);if(g<=0&&m<=0)return i.copy(r);kf.subVectors(e,u);const v=_r.dot(kf),p=gr.dot(kf);if(v>=0&&p<=v)return i.copy(u);const S=g*p-v*m;if(S<=0&&g>=0&&v<=0)return h=g/(g-v),i.copy(r).addScaledVector(_r,h);Yf.subVectors(e,f);const M=_r.dot(Yf),b=gr.dot(Yf);if(b>=0&&M<=b)return i.copy(f);const R=M*m-g*b;if(R<=0&&m>=0&&b<=0)return d=m/(m-b),i.copy(r).addScaledVector(gr,d);const y=v*b-M*p;if(y<=0&&p-v>=0&&M-b>=0)return Nm.subVectors(f,u),d=(p-v)/(p-v+(M-b)),i.copy(u).addScaledVector(Nm,d);const x=1/(y+R+S);return h=R*x,d=S*x,i.copy(r).addScaledVector(_r,h).addScaledVector(gr,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Lm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Na={h:0,s:0,l:0},Bl={h:0,s:0,l:0};function Zf(o,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(e-o)*6*i:i<1/2?e:i<2/3?o+(e-o)*6*(2/3-i):o}class Re{constructor(e,i,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,r)}set(e,i,r){if(i===void 0&&r===void 0){const u=e;u&&u.isColor?this.copy(u):typeof u=="number"?this.setHex(u):typeof u=="string"&&this.setStyle(u)}else this.setRGB(e,i,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=qn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ce.colorSpaceToWorking(this,i),this}setRGB(e,i,r,u=Ce.workingColorSpace){return this.r=e,this.g=i,this.b=r,Ce.colorSpaceToWorking(this,u),this}setHSL(e,i,r,u=Ce.workingColorSpace){if(e=Rf(e,1),i=Se(i,0,1),r=Se(r,0,1),i===0)this.r=this.g=this.b=r;else{const f=r<=.5?r*(1+i):r+i-r*i,h=2*r-f;this.r=Zf(h,f,e+1/3),this.g=Zf(h,f,e),this.b=Zf(h,f,e-1/3)}return Ce.colorSpaceToWorking(this,u),this}setStyle(e,i=qn){function r(f){f!==void 0&&parseFloat(f)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let u;if(u=/^(\w+)\(([^\)]*)\)/.exec(e)){let f;const h=u[1],d=u[2];switch(h){case"rgb":case"rgba":if(f=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(f[4]),this.setRGB(Math.min(255,parseInt(f[1],10))/255,Math.min(255,parseInt(f[2],10))/255,Math.min(255,parseInt(f[3],10))/255,i);if(f=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(f[4]),this.setRGB(Math.min(100,parseInt(f[1],10))/100,Math.min(100,parseInt(f[2],10))/100,Math.min(100,parseInt(f[3],10))/100,i);break;case"hsl":case"hsla":if(f=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(f[4]),this.setHSL(parseFloat(f[1])/360,parseFloat(f[2])/100,parseFloat(f[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(u=/^\#([A-Fa-f\d]+)$/.exec(e)){const f=u[1],h=f.length;if(h===3)return this.setRGB(parseInt(f.charAt(0),16)/15,parseInt(f.charAt(1),16)/15,parseInt(f.charAt(2),16)/15,i);if(h===6)return this.setHex(parseInt(f,16),i);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=qn){const r=Lm[e.toLowerCase()];return r!==void 0?this.setHex(r,i):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=na(e.r),this.g=na(e.g),this.b=na(e.b),this}copyLinearToSRGB(e){return this.r=or(e.r),this.g=or(e.g),this.b=or(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=qn){return Ce.workingToColorSpace(Ln.copy(this),e),Math.round(Se(Ln.r*255,0,255))*65536+Math.round(Se(Ln.g*255,0,255))*256+Math.round(Se(Ln.b*255,0,255))}getHexString(e=qn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=Ce.workingColorSpace){Ce.workingToColorSpace(Ln.copy(this),i);const r=Ln.r,u=Ln.g,f=Ln.b,h=Math.max(r,u,f),d=Math.min(r,u,f);let g,m;const v=(d+h)/2;if(d===h)g=0,m=0;else{const p=h-d;switch(m=v<=.5?p/(h+d):p/(2-h-d),h){case r:g=(u-f)/p+(u<f?6:0);break;case u:g=(f-r)/p+2;break;case f:g=(r-u)/p+4;break}g/=6}return e.h=g,e.s=m,e.l=v,e}getRGB(e,i=Ce.workingColorSpace){return Ce.workingToColorSpace(Ln.copy(this),i),e.r=Ln.r,e.g=Ln.g,e.b=Ln.b,e}getStyle(e=qn){Ce.workingToColorSpace(Ln.copy(this),e);const i=Ln.r,r=Ln.g,u=Ln.b;return e!==qn?`color(${e} ${i.toFixed(3)} ${r.toFixed(3)} ${u.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(r*255)},${Math.round(u*255)})`}offsetHSL(e,i,r){return this.getHSL(Na),this.setHSL(Na.h+e,Na.s+i,Na.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,r){return this.r=e.r+(i.r-e.r)*r,this.g=e.g+(i.g-e.g)*r,this.b=e.b+(i.b-e.b)*r,this}lerpHSL(e,i){this.getHSL(Na),e.getHSL(Bl);const r=Eo(Na.h,Bl.h,i),u=Eo(Na.s,Bl.s,i),f=Eo(Na.l,Bl.l,i);return this.setHSL(r,u,f),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,r=this.g,u=this.b,f=e.elements;return this.r=f[0]*i+f[3]*r+f[6]*u,this.g=f[1]*i+f[4]*r+f[7]*u,this.b=f[2]*i+f[5]*r+f[8]*u,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ln=new Re;Re.NAMES=Lm;let gy=0;class Co extends ps{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gy++}),this.uuid=sr(),this.name="",this.type="Material",this.blending=$s,this.side=Ta,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Lc,this.blendDst=Oc,this.blendEquation=cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Re(0,0,0),this.blendAlpha=0,this.depthFunc=tr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=dm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ar,this.stencilZFail=ar,this.stencilZPass=ar,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const r=e[i];if(r===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}const u=this[i];if(u===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}u&&u.isColor?u.set(r):u&&u.isVector3&&r&&r.isVector3?u.copy(r):this[i]=r}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(r.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(r.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==$s&&(r.blending=this.blending),this.side!==Ta&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==Lc&&(r.blendSrc=this.blendSrc),this.blendDst!==Oc&&(r.blendDst=this.blendDst),this.blendEquation!==cs&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==tr&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==dm&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ar&&(r.stencilFail=this.stencilFail),this.stencilZFail!==ar&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==ar&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function u(f){const h=[];for(const d in f){const g=f[d];delete g.metadata,h.push(g)}return h}if(i){const f=u(e.textures),h=u(e.images);f.length>0&&(r.textures=f),h.length>0&&(r.images=h)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let r=null;if(i!==null){const u=i.length;r=new Array(u);for(let f=0;f!==u;++f)r[f]=i[f].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Om extends Co{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.combine=nm,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const un=new Q,Fl=new ce;let vy=0;class Bi{constructor(e,i,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:vy++}),this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=r,this.usage=mm,this.updateRanges=[],this.gpuType=ea,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,i,r){e*=this.itemSize,r*=i.itemSize;for(let u=0,f=this.itemSize;u<f;u++)this.array[e+u]=i.array[r+u];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,r=this.count;i<r;i++)Fl.fromBufferAttribute(this,i),Fl.applyMatrix3(e),this.setXY(i,Fl.x,Fl.y);else if(this.itemSize===3)for(let i=0,r=this.count;i<r;i++)un.fromBufferAttribute(this,i),un.applyMatrix3(e),this.setXYZ(i,un.x,un.y,un.z);return this}applyMatrix4(e){for(let i=0,r=this.count;i<r;i++)un.fromBufferAttribute(this,i),un.applyMatrix4(e),this.setXYZ(i,un.x,un.y,un.z);return this}applyNormalMatrix(e){for(let i=0,r=this.count;i<r;i++)un.fromBufferAttribute(this,i),un.applyNormalMatrix(e),this.setXYZ(i,un.x,un.y,un.z);return this}transformDirection(e){for(let i=0,r=this.count;i<r;i++)un.fromBufferAttribute(this,i),un.transformDirection(e),this.setXYZ(i,un.x,un.y,un.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let r=this.array[e*this.itemSize+i];return this.normalized&&(r=rr(r,this.array)),r}setComponent(e,i,r){return this.normalized&&(r=In(r,this.array)),this.array[e*this.itemSize+i]=r,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=rr(i,this.array)),i}setX(e,i){return this.normalized&&(i=In(i,this.array)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=rr(i,this.array)),i}setY(e,i){return this.normalized&&(i=In(i,this.array)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=rr(i,this.array)),i}setZ(e,i){return this.normalized&&(i=In(i,this.array)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=rr(i,this.array)),i}setW(e,i){return this.normalized&&(i=In(i,this.array)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,r){return e*=this.itemSize,this.normalized&&(i=In(i,this.array),r=In(r,this.array)),this.array[e+0]=i,this.array[e+1]=r,this}setXYZ(e,i,r,u){return e*=this.itemSize,this.normalized&&(i=In(i,this.array),r=In(r,this.array),u=In(u,this.array)),this.array[e+0]=i,this.array[e+1]=r,this.array[e+2]=u,this}setXYZW(e,i,r,u,f){return e*=this.itemSize,this.normalized&&(i=In(i,this.array),r=In(r,this.array),u=In(u,this.array),f=In(f,this.array)),this.array[e+0]=i,this.array[e+1]=r,this.array[e+2]=u,this.array[e+3]=f,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==mm&&(e.usage=this.usage),e}}class Pm extends Bi{constructor(e,i,r){super(new Uint16Array(e),i,r)}}class zm extends Bi{constructor(e,i,r){super(new Uint32Array(e),i,r)}}class Ss extends Bi{constructor(e,i,r){super(new Float32Array(e),i,r)}}let Sy=0;const ci=new an,Kf=new An,vr=new Q,ti=new ur,wo=new ur,yn=new Q;class xs extends ps{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Sy++}),this.uuid=sr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(xm(e)?zm:Pm)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,r=0){this.groups.push({start:e,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const f=new pe().getNormalMatrix(e);r.applyNormalMatrix(f),r.needsUpdate=!0}const u=this.attributes.tangent;return u!==void 0&&(u.transformDirection(e),u.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ci.makeRotationFromQuaternion(e),this.applyMatrix4(ci),this}rotateX(e){return ci.makeRotationX(e),this.applyMatrix4(ci),this}rotateY(e){return ci.makeRotationY(e),this.applyMatrix4(ci),this}rotateZ(e){return ci.makeRotationZ(e),this.applyMatrix4(ci),this}translate(e,i,r){return ci.makeTranslation(e,i,r),this.applyMatrix4(ci),this}scale(e,i,r){return ci.makeScale(e,i,r),this.applyMatrix4(ci),this}lookAt(e){return Kf.lookAt(e),Kf.updateMatrix(),this.applyMatrix4(Kf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vr).negate(),this.translate(vr.x,vr.y,vr.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const r=[];for(let u=0,f=e.length;u<f;u++){const h=e[u];r.push(h.x,h.y,h.z||0)}this.setAttribute("position",new Ss(r,3))}else{const r=Math.min(e.length,i.count);for(let u=0;u<r;u++){const f=e[u];i.setXYZ(u,f.x,f.y,f.z||0)}e.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ur);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Q(-1/0,-1/0,-1/0),new Q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let r=0,u=i.length;r<u;r++){const f=i[r];ti.setFromBufferAttribute(f),this.morphTargetsRelative?(yn.addVectors(this.boundingBox.min,ti.min),this.boundingBox.expandByPoint(yn),yn.addVectors(this.boundingBox.max,ti.max),this.boundingBox.expandByPoint(yn)):(this.boundingBox.expandByPoint(ti.min),this.boundingBox.expandByPoint(ti.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pf);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Q,1/0);return}if(e){const r=this.boundingSphere.center;if(ti.setFromBufferAttribute(e),i)for(let f=0,h=i.length;f<h;f++){const d=i[f];wo.setFromBufferAttribute(d),this.morphTargetsRelative?(yn.addVectors(ti.min,wo.min),ti.expandByPoint(yn),yn.addVectors(ti.max,wo.max),ti.expandByPoint(yn)):(ti.expandByPoint(wo.min),ti.expandByPoint(wo.max))}ti.getCenter(r);let u=0;for(let f=0,h=e.count;f<h;f++)yn.fromBufferAttribute(e,f),u=Math.max(u,r.distanceToSquared(yn));if(i)for(let f=0,h=i.length;f<h;f++){const d=i[f],g=this.morphTargetsRelative;for(let m=0,v=d.count;m<v;m++)yn.fromBufferAttribute(d,m),g&&(vr.fromBufferAttribute(e,m),yn.add(vr)),u=Math.max(u,r.distanceToSquared(yn))}this.boundingSphere.radius=Math.sqrt(u),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=i.position,u=i.normal,f=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Bi(new Float32Array(4*r.count),4));const h=this.getAttribute("tangent"),d=[],g=[];for(let q=0;q<r.count;q++)d[q]=new Q,g[q]=new Q;const m=new Q,v=new Q,p=new Q,S=new ce,M=new ce,b=new ce,R=new Q,y=new Q;function x(q,D,w){m.fromBufferAttribute(r,q),v.fromBufferAttribute(r,D),p.fromBufferAttribute(r,w),S.fromBufferAttribute(f,q),M.fromBufferAttribute(f,D),b.fromBufferAttribute(f,w),v.sub(m),p.sub(m),M.sub(S),b.sub(S);const X=1/(M.x*b.y-b.x*M.y);isFinite(X)&&(R.copy(v).multiplyScalar(b.y).addScaledVector(p,-M.y).multiplyScalar(X),y.copy(p).multiplyScalar(M.x).addScaledVector(v,-b.x).multiplyScalar(X),d[q].add(R),d[D].add(R),d[w].add(R),g[q].add(y),g[D].add(y),g[w].add(y))}let P=this.groups;P.length===0&&(P=[{start:0,count:e.count}]);for(let q=0,D=P.length;q<D;++q){const w=P[q],X=w.start,rt=w.count;for(let ct=X,K=X+rt;ct<K;ct+=3)x(e.getX(ct+0),e.getX(ct+1),e.getX(ct+2))}const L=new Q,C=new Q,G=new Q,B=new Q;function z(q){G.fromBufferAttribute(u,q),B.copy(G);const D=d[q];L.copy(D),L.sub(G.multiplyScalar(G.dot(D))).normalize(),C.crossVectors(B,D);const X=C.dot(g[q])<0?-1:1;h.setXYZW(q,L.x,L.y,L.z,X)}for(let q=0,D=P.length;q<D;++q){const w=P[q],X=w.start,rt=w.count;for(let ct=X,K=X+rt;ct<K;ct+=3)z(e.getX(ct+0)),z(e.getX(ct+1)),z(e.getX(ct+2))}}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new Bi(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let S=0,M=r.count;S<M;S++)r.setXYZ(S,0,0,0);const u=new Q,f=new Q,h=new Q,d=new Q,g=new Q,m=new Q,v=new Q,p=new Q;if(e)for(let S=0,M=e.count;S<M;S+=3){const b=e.getX(S+0),R=e.getX(S+1),y=e.getX(S+2);u.fromBufferAttribute(i,b),f.fromBufferAttribute(i,R),h.fromBufferAttribute(i,y),v.subVectors(h,f),p.subVectors(u,f),v.cross(p),d.fromBufferAttribute(r,b),g.fromBufferAttribute(r,R),m.fromBufferAttribute(r,y),d.add(v),g.add(v),m.add(v),r.setXYZ(b,d.x,d.y,d.z),r.setXYZ(R,g.x,g.y,g.z),r.setXYZ(y,m.x,m.y,m.z)}else for(let S=0,M=i.count;S<M;S+=3)u.fromBufferAttribute(i,S+0),f.fromBufferAttribute(i,S+1),h.fromBufferAttribute(i,S+2),v.subVectors(h,f),p.subVectors(u,f),v.cross(p),r.setXYZ(S+0,v.x,v.y,v.z),r.setXYZ(S+1,v.x,v.y,v.z),r.setXYZ(S+2,v.x,v.y,v.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,r=e.count;i<r;i++)yn.fromBufferAttribute(e,i),yn.normalize(),e.setXYZ(i,yn.x,yn.y,yn.z)}toNonIndexed(){function e(d,g){const m=d.array,v=d.itemSize,p=d.normalized,S=new m.constructor(g.length*v);let M=0,b=0;for(let R=0,y=g.length;R<y;R++){d.isInterleavedBufferAttribute?M=g[R]*d.data.stride+d.offset:M=g[R]*v;for(let x=0;x<v;x++)S[b++]=m[M++]}return new Bi(S,v,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new xs,r=this.index.array,u=this.attributes;for(const d in u){const g=u[d],m=e(g,r);i.setAttribute(d,m)}const f=this.morphAttributes;for(const d in f){const g=[],m=f[d];for(let v=0,p=m.length;v<p;v++){const S=m[v],M=e(S,r);g.push(M)}i.morphAttributes[d]=g}i.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let d=0,g=h.length;d<g;d++){const m=h[d];i.addGroup(m.start,m.count,m.materialIndex)}return i}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const g=this.parameters;for(const m in g)g[m]!==void 0&&(e[m]=g[m]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const r=this.attributes;for(const g in r){const m=r[g];e.data.attributes[g]=m.toJSON(e.data)}const u={};let f=!1;for(const g in this.morphAttributes){const m=this.morphAttributes[g],v=[];for(let p=0,S=m.length;p<S;p++){const M=m[p];v.push(M.toJSON(e.data))}v.length>0&&(u[g]=v,f=!0)}f&&(e.data.morphAttributes=u,e.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(e.data.groups=JSON.parse(JSON.stringify(h)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere=d.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone());const u=e.attributes;for(const m in u){const v=u[m];this.setAttribute(m,v.clone(i))}const f=e.morphAttributes;for(const m in f){const v=[],p=f[m];for(let S=0,M=p.length;S<M;S++)v.push(p[S].clone(i));this.morphAttributes[m]=v}this.morphTargetsRelative=e.morphTargetsRelative;const h=e.groups;for(let m=0,v=h.length;m<v;m++){const p=h[m];this.addGroup(p.start,p.count,p.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const g=e.boundingSphere;return g!==null&&(this.boundingSphere=g.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Im=new an,ys=new Ff,Hl=new Pf,Bm=new Q,Gl=new Q,Vl=new Q,Xl=new Q,Qf=new Q,kl=new Q,Fm=new Q,Yl=new Q;class Fi extends An{constructor(e=new xs,i=new Om){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const u=i[r[0]];if(u!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,h=u.length;f<h;f++){const d=u[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=f}}}}getVertexPosition(e,i){const r=this.geometry,u=r.attributes.position,f=r.morphAttributes.position,h=r.morphTargetsRelative;i.fromBufferAttribute(u,e);const d=this.morphTargetInfluences;if(f&&d){kl.set(0,0,0);for(let g=0,m=f.length;g<m;g++){const v=d[g],p=f[g];v!==0&&(Qf.fromBufferAttribute(p,e),h?kl.addScaledVector(Qf,v):kl.addScaledVector(Qf.sub(i),v))}i.add(kl)}return i}raycast(e,i){const r=this.geometry,u=this.material,f=this.matrixWorld;u!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),Hl.copy(r.boundingSphere),Hl.applyMatrix4(f),ys.copy(e.ray).recast(e.near),!(Hl.containsPoint(ys.origin)===!1&&(ys.intersectSphere(Hl,Bm)===null||ys.origin.distanceToSquared(Bm)>(e.far-e.near)**2))&&(Im.copy(f).invert(),ys.copy(e.ray).applyMatrix4(Im),!(r.boundingBox!==null&&ys.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,i,ys)))}_computeIntersections(e,i,r){let u;const f=this.geometry,h=this.material,d=f.index,g=f.attributes.position,m=f.attributes.uv,v=f.attributes.uv1,p=f.attributes.normal,S=f.groups,M=f.drawRange;if(d!==null)if(Array.isArray(h))for(let b=0,R=S.length;b<R;b++){const y=S[b],x=h[y.materialIndex],P=Math.max(y.start,M.start),L=Math.min(d.count,Math.min(y.start+y.count,M.start+M.count));for(let C=P,G=L;C<G;C+=3){const B=d.getX(C),z=d.getX(C+1),q=d.getX(C+2);u=ql(this,x,e,r,m,v,p,B,z,q),u&&(u.faceIndex=Math.floor(C/3),u.face.materialIndex=y.materialIndex,i.push(u))}}else{const b=Math.max(0,M.start),R=Math.min(d.count,M.start+M.count);for(let y=b,x=R;y<x;y+=3){const P=d.getX(y),L=d.getX(y+1),C=d.getX(y+2);u=ql(this,h,e,r,m,v,p,P,L,C),u&&(u.faceIndex=Math.floor(y/3),i.push(u))}}else if(g!==void 0)if(Array.isArray(h))for(let b=0,R=S.length;b<R;b++){const y=S[b],x=h[y.materialIndex],P=Math.max(y.start,M.start),L=Math.min(g.count,Math.min(y.start+y.count,M.start+M.count));for(let C=P,G=L;C<G;C+=3){const B=C,z=C+1,q=C+2;u=ql(this,x,e,r,m,v,p,B,z,q),u&&(u.faceIndex=Math.floor(C/3),u.face.materialIndex=y.materialIndex,i.push(u))}}else{const b=Math.max(0,M.start),R=Math.min(g.count,M.start+M.count);for(let y=b,x=R;y<x;y+=3){const P=y,L=y+1,C=y+2;u=ql(this,h,e,r,m,v,p,P,L,C),u&&(u.faceIndex=Math.floor(y/3),i.push(u))}}}}function xy(o,e,i,r,u,f,h,d){let g;if(e.side===Yn?g=r.intersectTriangle(h,f,u,!0,d):g=r.intersectTriangle(u,f,h,e.side===Ta,d),g===null)return null;Yl.copy(d),Yl.applyMatrix4(o.matrixWorld);const m=i.ray.origin.distanceTo(Yl);return m<i.near||m>i.far?null:{distance:m,point:Yl.clone(),object:o}}function ql(o,e,i,r,u,f,h,d,g,m){o.getVertexPosition(d,Gl),o.getVertexPosition(g,Vl),o.getVertexPosition(m,Xl);const v=xy(o,e,i,r,Gl,Vl,Xl,Fm);if(v){const p=new Q;Ai.getBarycoord(Fm,Gl,Vl,Xl,p),u&&(v.uv=Ai.getInterpolatedAttribute(u,d,g,m,p,new ce)),f&&(v.uv1=Ai.getInterpolatedAttribute(f,d,g,m,p,new ce)),h&&(v.normal=Ai.getInterpolatedAttribute(h,d,g,m,p,new Q),v.normal.dot(r.direction)>0&&v.normal.multiplyScalar(-1));const S={a:d,b:g,c:m,normal:new Q,materialIndex:0};Ai.getNormal(Gl,Vl,Xl,S.normal),v.face=S,v.barycoord=p}return v}class Sr extends xs{constructor(e=1,i=1,r=1,u=1,f=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:r,widthSegments:u,heightSegments:f,depthSegments:h};const d=this;u=Math.floor(u),f=Math.floor(f),h=Math.floor(h);const g=[],m=[],v=[],p=[];let S=0,M=0;b("z","y","x",-1,-1,r,i,e,h,f,0),b("z","y","x",1,-1,r,i,-e,h,f,1),b("x","z","y",1,1,e,r,i,u,h,2),b("x","z","y",1,-1,e,r,-i,u,h,3),b("x","y","z",1,-1,e,i,r,u,f,4),b("x","y","z",-1,-1,e,i,-r,u,f,5),this.setIndex(g),this.setAttribute("position",new Ss(m,3)),this.setAttribute("normal",new Ss(v,3)),this.setAttribute("uv",new Ss(p,2));function b(R,y,x,P,L,C,G,B,z,q,D){const w=C/z,X=G/q,rt=C/2,ct=G/2,K=B/2,it=z+1,F=q+1;let ot=0,k=0;const _t=new Q;for(let vt=0;vt<F;vt++){const wt=vt*X-ct;for(let ee=0;ee<it;ee++){const _e=ee*w-rt;_t[R]=_e*P,_t[y]=wt*L,_t[x]=K,m.push(_t.x,_t.y,_t.z),_t[R]=0,_t[y]=0,_t[x]=B>0?1:-1,v.push(_t.x,_t.y,_t.z),p.push(ee/z),p.push(1-vt/q),ot+=1}}for(let vt=0;vt<q;vt++)for(let wt=0;wt<z;wt++){const ee=S+wt+it*vt,_e=S+wt+it*(vt+1),I=S+(wt+1)+it*(vt+1),ft=S+(wt+1)+it*vt;g.push(ee,_e,ft),g.push(_e,I,ft),k+=6}d.addGroup(M,k,D),M+=k,S+=ot}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Sr(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function xr(o){const e={};for(const i in o){e[i]={};for(const r in o[i]){const u=o[i][r];u&&(u.isColor||u.isMatrix3||u.isMatrix4||u.isVector2||u.isVector3||u.isVector4||u.isTexture||u.isQuaternion)?u.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][r]=null):e[i][r]=u.clone():Array.isArray(u)?e[i][r]=u.slice():e[i][r]=u}}return e}function Fn(o){const e={};for(let i=0;i<o.length;i++){const r=xr(o[i]);for(const u in r)e[u]=r[u]}return e}function yy(o){const e=[];for(let i=0;i<o.length;i++)e.push(o[i].clone());return e}function Hm(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ce.workingColorSpace}const My={clone:xr,merge:Fn};var Ey=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ty=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class La extends Co{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ey,this.fragmentShader=Ty,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=xr(e.uniforms),this.uniformsGroups=yy(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const u in this.uniforms){const h=this.uniforms[u].value;h&&h.isTexture?i.uniforms[u]={type:"t",value:h.toJSON(e).uuid}:h&&h.isColor?i.uniforms[u]={type:"c",value:h.getHex()}:h&&h.isVector2?i.uniforms[u]={type:"v2",value:h.toArray()}:h&&h.isVector3?i.uniforms[u]={type:"v3",value:h.toArray()}:h&&h.isVector4?i.uniforms[u]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?i.uniforms[u]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?i.uniforms[u]={type:"m4",value:h.toArray()}:i.uniforms[u]={value:h}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const r={};for(const u in this.extensions)this.extensions[u]===!0&&(r[u]=!0);return Object.keys(r).length>0&&(i.extensions=r),i}}class Gm extends An{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new an,this.projectionMatrix=new an,this.projectionMatrixInverse=new an,this.coordinateSystem=zi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,i){super.updateWorldMatrix(e,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Oa=new Q,Vm=new ce,Xm=new ce;class Ri extends Gm{constructor(e=50,i=1,r=.1,u=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=u,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=Mo*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(yo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Mo*2*Math.atan(Math.tan(yo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,r){Oa.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Oa.x,Oa.y).multiplyScalar(-e/Oa.z),Oa.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(Oa.x,Oa.y).multiplyScalar(-e/Oa.z)}getViewSize(e,i){return this.getViewBounds(e,Vm,Xm),i.subVectors(Xm,Vm)}setViewOffset(e,i,r,u,f,h){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=u,this.view.width=f,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(yo*.5*this.fov)/this.zoom,r=2*i,u=this.aspect*r,f=-.5*u;const h=this.view;if(this.view!==null&&this.view.enabled){const g=h.fullWidth,m=h.fullHeight;f+=h.offsetX*u/g,i-=h.offsetY*r/m,u*=h.width/g,r*=h.height/m}const d=this.filmOffset;d!==0&&(f+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(f,f+u,i,i-r,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const yr=-90,Mr=1;class by extends An{constructor(e,i,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const u=new Ri(yr,Mr,e,i);u.layers=this.layers,this.add(u);const f=new Ri(yr,Mr,e,i);f.layers=this.layers,this.add(f);const h=new Ri(yr,Mr,e,i);h.layers=this.layers,this.add(h);const d=new Ri(yr,Mr,e,i);d.layers=this.layers,this.add(d);const g=new Ri(yr,Mr,e,i);g.layers=this.layers,this.add(g);const m=new Ri(yr,Mr,e,i);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[r,u,f,h,d,g]=i;for(const m of i)this.remove(m);if(e===zi)r.up.set(0,1,0),r.lookAt(1,0,0),u.up.set(0,1,0),u.lookAt(-1,0,0),f.up.set(0,0,-1),f.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),g.up.set(0,1,0),g.lookAt(0,0,-1);else if(e===wl)r.up.set(0,-1,0),r.lookAt(-1,0,0),u.up.set(0,-1,0),u.lookAt(1,0,0),f.up.set(0,0,1),f.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),g.up.set(0,-1,0),g.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const m of i)this.add(m),m.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:u}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[f,h,d,g,m,v]=this.children,p=e.getRenderTarget(),S=e.getActiveCubeFace(),M=e.getActiveMipmapLevel(),b=e.xr.enabled;e.xr.enabled=!1;const R=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,u),e.render(i,f),e.setRenderTarget(r,1,u),e.render(i,h),e.setRenderTarget(r,2,u),e.render(i,d),e.setRenderTarget(r,3,u),e.render(i,g),e.setRenderTarget(r,4,u),e.render(i,m),r.texture.generateMipmaps=R,e.setRenderTarget(r,5,u),e.render(i,v),e.setRenderTarget(p,S,M),e.xr.enabled=b,r.texture.needsPMREMUpdate=!0}}class km extends Bn{constructor(e=[],i=er,r,u,f,h,d,g,m,v){super(e,i,r,u,f,h,d,g,m,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Ay extends _s{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},u=[r,r,r,r,r,r];this.texture=new km(u),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},u=new Sr(5,5,5),f=new La({name:"CubemapFromEquirect",uniforms:xr(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:Yn,blending:ba});f.uniforms.tEquirect.value=i;const h=new Fi(u,f),d=i.minFilter;return i.minFilter===hs&&(i.minFilter=Oi),new by(1,10,this).update(e,h),i.minFilter=d,h.geometry.dispose(),h.material.dispose(),this}clear(e,i=!0,r=!0,u=!0){const f=e.getRenderTarget();for(let h=0;h<6;h++)e.setRenderTarget(this,h),e.clear(i,r,u);e.setRenderTarget(f)}}class Wl extends An{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Ry={type:"move"};class Jf{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Wl,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Wl,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Wl,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Q),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const r of e.hand.values())this._getHandJoint(i,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,r){let u=null,f=null,h=null;const d=this._targetRay,g=this._grip,m=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(m&&e.hand){h=!0;for(const R of e.hand.values()){const y=i.getJointPose(R,r),x=this._getHandJoint(m,R);y!==null&&(x.matrix.fromArray(y.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=y.radius),x.visible=y!==null}const v=m.joints["index-finger-tip"],p=m.joints["thumb-tip"],S=v.position.distanceTo(p.position),M=.02,b=.005;m.inputState.pinching&&S>M+b?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!m.inputState.pinching&&S<=M-b&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else g!==null&&e.gripSpace&&(f=i.getPose(e.gripSpace,r),f!==null&&(g.matrix.fromArray(f.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,f.linearVelocity?(g.hasLinearVelocity=!0,g.linearVelocity.copy(f.linearVelocity)):g.hasLinearVelocity=!1,f.angularVelocity?(g.hasAngularVelocity=!0,g.angularVelocity.copy(f.angularVelocity)):g.hasAngularVelocity=!1));d!==null&&(u=i.getPose(e.targetRaySpace,r),u===null&&f!==null&&(u=f),u!==null&&(d.matrix.fromArray(u.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,u.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(u.linearVelocity)):d.hasLinearVelocity=!1,u.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(u.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(Ry)))}return d!==null&&(d.visible=u!==null),g!==null&&(g.visible=f!==null),m!==null&&(m.visible=h!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const r=new Wl;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[i.jointName]=r,e.add(r)}return e.joints[i.jointName]}}class Cy extends An{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ii,this.environmentIntensity=1,this.environmentRotation=new Ii,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}const $f=new Q,wy=new Q,Dy=new pe;class Pa{constructor(e=new Q(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,r,u){return this.normal.set(e,i,r),this.constant=u,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,r){const u=$f.subVectors(r,i).cross(wy.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(u,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i){const r=e.delta($f),u=this.normal.dot(r);if(u===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const f=-(e.start.dot(this.normal)+this.constant)/u;return f<0||f>1?null:i.copy(e.start).addScaledVector(r,f)}intersectsLine(e){const i=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return i<0&&r>0||r<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const r=i||Dy.getNormalMatrix(e),u=this.coplanarPoint($f).applyMatrix4(e),f=this.normal.applyMatrix3(r).normalize();return this.constant=-u.dot(f),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ms=new Pf,Uy=new ce(.5,.5),jl=new Q;class th{constructor(e=new Pa,i=new Pa,r=new Pa,u=new Pa,f=new Pa,h=new Pa){this.planes=[e,i,r,u,f,h]}set(e,i,r,u,f,h){const d=this.planes;return d[0].copy(e),d[1].copy(i),d[2].copy(r),d[3].copy(u),d[4].copy(f),d[5].copy(h),this}copy(e){const i=this.planes;for(let r=0;r<6;r++)i[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,i=zi,r=!1){const u=this.planes,f=e.elements,h=f[0],d=f[1],g=f[2],m=f[3],v=f[4],p=f[5],S=f[6],M=f[7],b=f[8],R=f[9],y=f[10],x=f[11],P=f[12],L=f[13],C=f[14],G=f[15];if(u[0].setComponents(m-h,M-v,x-b,G-P).normalize(),u[1].setComponents(m+h,M+v,x+b,G+P).normalize(),u[2].setComponents(m+d,M+p,x+R,G+L).normalize(),u[3].setComponents(m-d,M-p,x-R,G-L).normalize(),r)u[4].setComponents(g,S,y,C).normalize(),u[5].setComponents(m-g,M-S,x-y,G-C).normalize();else if(u[4].setComponents(m-g,M-S,x-y,G-C).normalize(),i===zi)u[5].setComponents(m+g,M+S,x+y,G+C).normalize();else if(i===wl)u[5].setComponents(g,S,y,C).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ms.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),Ms.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ms)}intersectsSprite(e){Ms.center.set(0,0,0);const i=Uy.distanceTo(e.center);return Ms.radius=.7071067811865476+i,Ms.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ms)}intersectsSphere(e){const i=this.planes,r=e.center,u=-e.radius;for(let f=0;f<6;f++)if(i[f].distanceToPoint(r)<u)return!1;return!0}intersectsBox(e){const i=this.planes;for(let r=0;r<6;r++){const u=i[r];if(jl.x=u.normal.x>0?e.max.x:e.min.x,jl.y=u.normal.y>0?e.max.y:e.min.y,jl.z=u.normal.z>0?e.max.z:e.min.z,u.distanceToPoint(jl)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let r=0;r<6;r++)if(i[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Ny extends Bn{constructor(e,i,r,u,f,h,d,g,m){super(e,i,r,u,f,h,d,g,m),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ym extends Bn{constructor(e,i,r=ds,u,f,h,d=yi,g=yi,m,v=So,p=1){if(v!==So&&v!==xo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const S={width:e,height:i,depth:p};super(S,u,f,h,d,g,v,r,m),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Df(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}class qm extends Bn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Zl extends xs{constructor(e=1,i=1,r=1,u=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:r,heightSegments:u};const f=e/2,h=i/2,d=Math.floor(r),g=Math.floor(u),m=d+1,v=g+1,p=e/d,S=i/g,M=[],b=[],R=[],y=[];for(let x=0;x<v;x++){const P=x*S-h;for(let L=0;L<m;L++){const C=L*p-f;b.push(C,-P,0),R.push(0,0,1),y.push(L/d),y.push(1-x/g)}}for(let x=0;x<g;x++)for(let P=0;P<d;P++){const L=P+m*x,C=P+m*(x+1),G=P+1+m*(x+1),B=P+1+m*x;M.push(L,C,B),M.push(C,G,B)}this.setIndex(M),this.setAttribute("position",new Ss(b,3)),this.setAttribute("normal",new Ss(R,3)),this.setAttribute("uv",new Ss(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zl(e.width,e.height,e.widthSegments,e.heightSegments)}}class Wm extends Co{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hm,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Ly extends Co{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Dx,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Oy extends Co{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class jm extends An{constructor(e,i=1){super(),this.isLight=!0,this.type="Light",this.color=new Re(e),this.intensity=i}dispose(){}copy(e,i){return super.copy(e,i),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const i=super.toJSON(e);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,this.groundColor!==void 0&&(i.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(i.object.distance=this.distance),this.angle!==void 0&&(i.object.angle=this.angle),this.decay!==void 0&&(i.object.decay=this.decay),this.penumbra!==void 0&&(i.object.penumbra=this.penumbra),this.shadow!==void 0&&(i.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(i.object.target=this.target.uuid),i}}class Py extends jm{constructor(e,i,r){super(e,r),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(An.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Re(i)}copy(e,i){return super.copy(e,i),this.groundColor.copy(e.groundColor),this}}const eh=new an,Zm=new Q,Km=new Q;class zy{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ce(512,512),this.mapType=Pi,this.map=null,this.mapPass=null,this.matrix=new an,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new th,this._frameExtents=new ce(1,1),this._viewportCount=1,this._viewports=[new nn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const i=this.camera,r=this.matrix;Zm.setFromMatrixPosition(e.matrixWorld),i.position.copy(Zm),Km.setFromMatrixPosition(e.target.matrixWorld),i.lookAt(Km),i.updateMatrixWorld(),eh.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(eh,i.coordinateSystem,i.reversedDepth),i.reversedDepth?r.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(eh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class nh extends Gm{constructor(e=-1,i=1,r=1,u=-1,f=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=r,this.bottom=u,this.near=f,this.far=h,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,r,u,f,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=u,this.view.width=f,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,u=(this.top+this.bottom)/2;let f=r-e,h=r+e,d=u+i,g=u-i;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;f+=m*this.view.offsetX,h=f+m*this.view.width,d-=v*this.view.offsetY,g=d-v*this.view.height}this.projectionMatrix.makeOrthographic(f,h,d,g,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class Iy extends zy{constructor(){super(new nh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class By extends jm{constructor(e,i){super(e,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(An.DEFAULT_UP),this.updateMatrix(),this.target=new An,this.shadow=new Iy}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Fy extends Ri{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const Qm=new an;class Hy{constructor(e,i,r=0,u=1/0){this.ray=new Ff(e,i),this.near=r,this.far=u,this.camera=null,this.layers=new Hf,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,i){this.ray.set(e,i)}setFromCamera(e,i){i.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(i.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(i).sub(this.ray.origin).normalize(),this.camera=i):i.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(i.near+i.far)/(i.near-i.far)).unproject(i),this.ray.direction.set(0,0,-1).transformDirection(i.matrixWorld),this.camera=i):console.error("THREE.Raycaster: Unsupported camera type: "+i.type)}setFromXRController(e){return Qm.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Qm),this}intersectObject(e,i=!0,r=[]){return ih(e,this,r,i),r.sort(Jm),r}intersectObjects(e,i=!0,r=[]){for(let u=0,f=e.length;u<f;u++)ih(e[u],this,r,i);return r.sort(Jm),r}}function Jm(o,e){return o.distance-e.distance}function ih(o,e,i,r){let u=!0;if(o.layers.test(e.layers)&&o.raycast(e,i)===!1&&(u=!1),u===!0&&r===!0){const f=o.children;for(let h=0,d=f.length;h<d;h++)ih(f[h],e,i,!0)}}class $m{constructor(e=1,i=0,r=0){this.radius=e,this.phi=i,this.theta=r}set(e,i,r){return this.radius=e,this.phi=i,this.theta=r,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Se(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,i,r){return this.radius=Math.sqrt(e*e+i*i+r*r),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,r),this.phi=Math.acos(Se(i/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Gy extends ps{constructor(e,i=null){super(),this.object=e,this.domElement=i,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function t_(o,e,i,r){const u=Vy(r);switch(i){case lm:return o*e;case cm:return o*e/u.components*u.byteLength;case Zc:return o*e/u.components*u.byteLength;case fm:return o*e*2/u.components*u.byteLength;case Kc:return o*e*2/u.components*u.byteLength;case um:return o*e*3/u.components*u.byteLength;case Mi:return o*e*4/u.components*u.byteLength;case Qc:return o*e*4/u.components*u.byteLength;case Tl:case bl:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Al:case Rl:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case $c:case ef:return Math.max(o,16)*Math.max(e,8)/4;case Jc:case tf:return Math.max(o,8)*Math.max(e,8)/2;case nf:case af:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case sf:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case rf:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case of:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case lf:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case uf:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case cf:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case ff:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case hf:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case df:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case pf:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case mf:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case _f:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case gf:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case vf:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case Sf:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case xf:case yf:case Mf:return Math.ceil(o/4)*Math.ceil(e/4)*16;case Ef:case Tf:return Math.ceil(o/4)*Math.ceil(e/4)*8;case bf:case Af:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function Vy(o){switch(o){case Pi:case am:return{byteLength:1,components:1};case _o:case sm:case go:return{byteLength:2,components:1};case Wc:case jc:return{byteLength:2,components:4};case ds:case qc:case ea:return{byteLength:4,components:1};case rm:case om:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Nc}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Nc);function e_(){let o=null,e=!1,i=null,r=null;function u(f,h){i(f,h),r=o.requestAnimationFrame(u)}return{start:function(){e!==!0&&i!==null&&(r=o.requestAnimationFrame(u),e=!0)},stop:function(){o.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(f){i=f},setContext:function(f){o=f}}}function Xy(o){const e=new WeakMap;function i(d,g){const m=d.array,v=d.usage,p=m.byteLength,S=o.createBuffer();o.bindBuffer(g,S),o.bufferData(g,m,v),d.onUploadCallback();let M;if(m instanceof Float32Array)M=o.FLOAT;else if(typeof Float16Array<"u"&&m instanceof Float16Array)M=o.HALF_FLOAT;else if(m instanceof Uint16Array)d.isFloat16BufferAttribute?M=o.HALF_FLOAT:M=o.UNSIGNED_SHORT;else if(m instanceof Int16Array)M=o.SHORT;else if(m instanceof Uint32Array)M=o.UNSIGNED_INT;else if(m instanceof Int32Array)M=o.INT;else if(m instanceof Int8Array)M=o.BYTE;else if(m instanceof Uint8Array)M=o.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)M=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:S,type:M,bytesPerElement:m.BYTES_PER_ELEMENT,version:d.version,size:p}}function r(d,g,m){const v=g.array,p=g.updateRanges;if(o.bindBuffer(m,d),p.length===0)o.bufferSubData(m,0,v);else{p.sort((M,b)=>M.start-b.start);let S=0;for(let M=1;M<p.length;M++){const b=p[S],R=p[M];R.start<=b.start+b.count+1?b.count=Math.max(b.count,R.start+R.count-b.start):(++S,p[S]=R)}p.length=S+1;for(let M=0,b=p.length;M<b;M++){const R=p[M];o.bufferSubData(m,R.start*v.BYTES_PER_ELEMENT,v,R.start,R.count)}g.clearUpdateRanges()}g.onUploadCallback()}function u(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function f(d){d.isInterleavedBufferAttribute&&(d=d.data);const g=e.get(d);g&&(o.deleteBuffer(g.buffer),e.delete(d))}function h(d,g){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const v=e.get(d);(!v||v.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const m=e.get(d);if(m===void 0)e.set(d,i(d,g));else if(m.version<d.version){if(m.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(m.buffer,d,g),m.version=d.version}}return{get:u,remove:f,update:h}}var ky=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Yy=`#ifdef USE_ALPHAHASH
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
#endif`,qy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Wy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Zy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ky=`#ifdef USE_AOMAP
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
#endif`,Qy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Jy=`#ifdef USE_BATCHING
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
#endif`,$y=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,tM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,eM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,nM=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iM=`#ifdef USE_IRIDESCENCE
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
#endif`,aM=`#ifdef USE_BUMPMAP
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
#endif`,sM=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,rM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,oM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,lM=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,uM=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,cM=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,fM=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,hM=`#if defined( USE_COLOR_ALPHA )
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
#endif`,dM=`#define PI 3.141592653589793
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
} // validated`,pM=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,mM=`vec3 transformedNormal = objectNormal;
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
#endif`,_M=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,gM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,SM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xM="gl_FragColor = linearToOutputTexel( gl_FragColor );",yM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,MM=`#ifdef USE_ENVMAP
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
#endif`,EM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,TM=`#ifdef USE_ENVMAP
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
#endif`,bM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,AM=`#ifdef USE_ENVMAP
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
#endif`,RM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,CM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,wM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,DM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,UM=`#ifdef USE_GRADIENTMAP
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
}`,NM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,LM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,OM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,PM=`uniform bool receiveShadow;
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
#endif`,zM=`#ifdef USE_ENVMAP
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
#endif`,IM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,BM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,FM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,HM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,GM=`PhysicalMaterial material;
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
#endif`,VM=`struct PhysicalMaterial {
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
}`,XM=`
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
#endif`,kM=`#if defined( RE_IndirectDiffuse )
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
#endif`,YM=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,qM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,WM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ZM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,KM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,QM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,JM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$M=`#if defined( USE_POINTS_UV )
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
#endif`,tE=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,eE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,nE=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,iE=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,aE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sE=`#ifdef USE_MORPHTARGETS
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
#endif`,rE=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,oE=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,lE=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,uE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fE=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,hE=`#ifdef USE_NORMALMAP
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
#endif`,dE=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,pE=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,mE=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_E=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,gE=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vE=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,SE=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,xE=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,yE=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ME=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,EE=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,TE=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,bE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,AE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,RE=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,CE=`float getShadowMask() {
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
}`,wE=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,DE=`#ifdef USE_SKINNING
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
#endif`,UE=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,NE=`#ifdef USE_SKINNING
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
#endif`,LE=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,OE=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,PE=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,zE=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,IE=`#ifdef USE_TRANSMISSION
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
#endif`,BE=`#ifdef USE_TRANSMISSION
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
#endif`,FE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,HE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,GE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,VE=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const me={alphahash_fragment:ky,alphahash_pars_fragment:Yy,alphamap_fragment:qy,alphamap_pars_fragment:Wy,alphatest_fragment:jy,alphatest_pars_fragment:Zy,aomap_fragment:Ky,aomap_pars_fragment:Qy,batching_pars_vertex:Jy,batching_vertex:$y,begin_vertex:tM,beginnormal_vertex:eM,bsdfs:nM,iridescence_fragment:iM,bumpmap_pars_fragment:aM,clipping_planes_fragment:sM,clipping_planes_pars_fragment:rM,clipping_planes_pars_vertex:oM,clipping_planes_vertex:lM,color_fragment:uM,color_pars_fragment:cM,color_pars_vertex:fM,color_vertex:hM,common:dM,cube_uv_reflection_fragment:pM,defaultnormal_vertex:mM,displacementmap_pars_vertex:_M,displacementmap_vertex:gM,emissivemap_fragment:vM,emissivemap_pars_fragment:SM,colorspace_fragment:xM,colorspace_pars_fragment:yM,envmap_fragment:MM,envmap_common_pars_fragment:EM,envmap_pars_fragment:TM,envmap_pars_vertex:bM,envmap_physical_pars_fragment:zM,envmap_vertex:AM,fog_vertex:RM,fog_pars_vertex:CM,fog_fragment:wM,fog_pars_fragment:DM,gradientmap_pars_fragment:UM,lightmap_pars_fragment:NM,lights_lambert_fragment:LM,lights_lambert_pars_fragment:OM,lights_pars_begin:PM,lights_toon_fragment:IM,lights_toon_pars_fragment:BM,lights_phong_fragment:FM,lights_phong_pars_fragment:HM,lights_physical_fragment:GM,lights_physical_pars_fragment:VM,lights_fragment_begin:XM,lights_fragment_maps:kM,lights_fragment_end:YM,logdepthbuf_fragment:qM,logdepthbuf_pars_fragment:WM,logdepthbuf_pars_vertex:jM,logdepthbuf_vertex:ZM,map_fragment:KM,map_pars_fragment:QM,map_particle_fragment:JM,map_particle_pars_fragment:$M,metalnessmap_fragment:tE,metalnessmap_pars_fragment:eE,morphinstance_vertex:nE,morphcolor_vertex:iE,morphnormal_vertex:aE,morphtarget_pars_vertex:sE,morphtarget_vertex:rE,normal_fragment_begin:oE,normal_fragment_maps:lE,normal_pars_fragment:uE,normal_pars_vertex:cE,normal_vertex:fE,normalmap_pars_fragment:hE,clearcoat_normal_fragment_begin:dE,clearcoat_normal_fragment_maps:pE,clearcoat_pars_fragment:mE,iridescence_pars_fragment:_E,opaque_fragment:gE,packing:vE,premultiplied_alpha_fragment:SE,project_vertex:xE,dithering_fragment:yE,dithering_pars_fragment:ME,roughnessmap_fragment:EE,roughnessmap_pars_fragment:TE,shadowmap_pars_fragment:bE,shadowmap_pars_vertex:AE,shadowmap_vertex:RE,shadowmask_pars_fragment:CE,skinbase_vertex:wE,skinning_pars_vertex:DE,skinning_vertex:UE,skinnormal_vertex:NE,specularmap_fragment:LE,specularmap_pars_fragment:OE,tonemapping_fragment:PE,tonemapping_pars_fragment:zE,transmission_fragment:IE,transmission_pars_fragment:BE,uv_pars_fragment:FE,uv_pars_vertex:HE,uv_vertex:GE,worldpos_vertex:VE,background_vert:`varying vec2 vUv;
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
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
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
}`,distanceRGBA_vert:`#define DISTANCE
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
}`,distanceRGBA_frag:`#define DISTANCE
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
}`},Pt={common:{diffuse:{value:new Re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pe}},envmap:{envMap:{value:null},envMapRotation:{value:new pe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pe},normalScale:{value:new ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Re(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0},uvTransform:{value:new pe}},sprite:{diffuse:{value:new Re(16777215)},opacity:{value:1},center:{value:new ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}}},Hi={basic:{uniforms:Fn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.fog]),vertexShader:me.meshbasic_vert,fragmentShader:me.meshbasic_frag},lambert:{uniforms:Fn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new Re(0)}}]),vertexShader:me.meshlambert_vert,fragmentShader:me.meshlambert_frag},phong:{uniforms:Fn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new Re(0)},specular:{value:new Re(1118481)},shininess:{value:30}}]),vertexShader:me.meshphong_vert,fragmentShader:me.meshphong_frag},standard:{uniforms:Fn([Pt.common,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.roughnessmap,Pt.metalnessmap,Pt.fog,Pt.lights,{emissive:{value:new Re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag},toon:{uniforms:Fn([Pt.common,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.gradientmap,Pt.fog,Pt.lights,{emissive:{value:new Re(0)}}]),vertexShader:me.meshtoon_vert,fragmentShader:me.meshtoon_frag},matcap:{uniforms:Fn([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,{matcap:{value:null}}]),vertexShader:me.meshmatcap_vert,fragmentShader:me.meshmatcap_frag},points:{uniforms:Fn([Pt.points,Pt.fog]),vertexShader:me.points_vert,fragmentShader:me.points_frag},dashed:{uniforms:Fn([Pt.common,Pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:me.linedashed_vert,fragmentShader:me.linedashed_frag},depth:{uniforms:Fn([Pt.common,Pt.displacementmap]),vertexShader:me.depth_vert,fragmentShader:me.depth_frag},normal:{uniforms:Fn([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,{opacity:{value:1}}]),vertexShader:me.meshnormal_vert,fragmentShader:me.meshnormal_frag},sprite:{uniforms:Fn([Pt.sprite,Pt.fog]),vertexShader:me.sprite_vert,fragmentShader:me.sprite_frag},background:{uniforms:{uvTransform:{value:new pe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:me.background_vert,fragmentShader:me.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new pe}},vertexShader:me.backgroundCube_vert,fragmentShader:me.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:me.cube_vert,fragmentShader:me.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:me.equirect_vert,fragmentShader:me.equirect_frag},distanceRGBA:{uniforms:Fn([Pt.common,Pt.displacementmap,{referencePosition:{value:new Q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:me.distanceRGBA_vert,fragmentShader:me.distanceRGBA_frag},shadow:{uniforms:Fn([Pt.lights,Pt.fog,{color:{value:new Re(0)},opacity:{value:1}}]),vertexShader:me.shadow_vert,fragmentShader:me.shadow_frag}};Hi.physical={uniforms:Fn([Hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pe},clearcoatNormalScale:{value:new ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pe},sheen:{value:0},sheenColor:{value:new Re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pe},transmissionSamplerSize:{value:new ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pe},attenuationDistance:{value:0},attenuationColor:{value:new Re(0)},specularColor:{value:new Re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pe},anisotropyVector:{value:new ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pe}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag};const Kl={r:0,b:0,g:0},Es=new Ii,XE=new an;function kE(o,e,i,r,u,f,h){const d=new Re(0);let g=f===!0?0:1,m,v,p=null,S=0,M=null;function b(L){let C=L.isScene===!0?L.background:null;return C&&C.isTexture&&(C=(L.backgroundBlurriness>0?i:e).get(C)),C}function R(L){let C=!1;const G=b(L);G===null?x(d,g):G&&G.isColor&&(x(G,1),C=!0);const B=o.xr.getEnvironmentBlendMode();B==="additive"?r.buffers.color.setClear(0,0,0,1,h):B==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,h),(o.autoClear||C)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function y(L,C){const G=b(C);G&&(G.isCubeTexture||G.mapping===Ml)?(v===void 0&&(v=new Fi(new Sr(1,1,1),new La({name:"BackgroundCubeMaterial",uniforms:xr(Hi.backgroundCube.uniforms),vertexShader:Hi.backgroundCube.vertexShader,fragmentShader:Hi.backgroundCube.fragmentShader,side:Yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),v.geometry.deleteAttribute("normal"),v.geometry.deleteAttribute("uv"),v.onBeforeRender=function(B,z,q){this.matrixWorld.copyPosition(q.matrixWorld)},Object.defineProperty(v.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),u.update(v)),Es.copy(C.backgroundRotation),Es.x*=-1,Es.y*=-1,Es.z*=-1,G.isCubeTexture&&G.isRenderTargetTexture===!1&&(Es.y*=-1,Es.z*=-1),v.material.uniforms.envMap.value=G,v.material.uniforms.flipEnvMap.value=G.isCubeTexture&&G.isRenderTargetTexture===!1?-1:1,v.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,v.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,v.material.uniforms.backgroundRotation.value.setFromMatrix4(XE.makeRotationFromEuler(Es)),v.material.toneMapped=Ce.getTransfer(G.colorSpace)!==Ge,(p!==G||S!==G.version||M!==o.toneMapping)&&(v.material.needsUpdate=!0,p=G,S=G.version,M=o.toneMapping),v.layers.enableAll(),L.unshift(v,v.geometry,v.material,0,0,null)):G&&G.isTexture&&(m===void 0&&(m=new Fi(new Zl(2,2),new La({name:"BackgroundMaterial",uniforms:xr(Hi.background.uniforms),vertexShader:Hi.background.vertexShader,fragmentShader:Hi.background.fragmentShader,side:Ta,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),u.update(m)),m.material.uniforms.t2D.value=G,m.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,m.material.toneMapped=Ce.getTransfer(G.colorSpace)!==Ge,G.matrixAutoUpdate===!0&&G.updateMatrix(),m.material.uniforms.uvTransform.value.copy(G.matrix),(p!==G||S!==G.version||M!==o.toneMapping)&&(m.material.needsUpdate=!0,p=G,S=G.version,M=o.toneMapping),m.layers.enableAll(),L.unshift(m,m.geometry,m.material,0,0,null))}function x(L,C){L.getRGB(Kl,Hm(o)),r.buffers.color.setClear(Kl.r,Kl.g,Kl.b,C,h)}function P(){v!==void 0&&(v.geometry.dispose(),v.material.dispose(),v=void 0),m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0)}return{getClearColor:function(){return d},setClearColor:function(L,C=1){d.set(L),g=C,x(d,g)},getClearAlpha:function(){return g},setClearAlpha:function(L){g=L,x(d,g)},render:R,addToRenderList:y,dispose:P}}function YE(o,e){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),r={},u=S(null);let f=u,h=!1;function d(w,X,rt,ct,K){let it=!1;const F=p(ct,rt,X);f!==F&&(f=F,m(f.object)),it=M(w,ct,rt,K),it&&b(w,ct,rt,K),K!==null&&e.update(K,o.ELEMENT_ARRAY_BUFFER),(it||h)&&(h=!1,C(w,X,rt,ct),K!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(K).buffer))}function g(){return o.createVertexArray()}function m(w){return o.bindVertexArray(w)}function v(w){return o.deleteVertexArray(w)}function p(w,X,rt){const ct=rt.wireframe===!0;let K=r[w.id];K===void 0&&(K={},r[w.id]=K);let it=K[X.id];it===void 0&&(it={},K[X.id]=it);let F=it[ct];return F===void 0&&(F=S(g()),it[ct]=F),F}function S(w){const X=[],rt=[],ct=[];for(let K=0;K<i;K++)X[K]=0,rt[K]=0,ct[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:X,enabledAttributes:rt,attributeDivisors:ct,object:w,attributes:{},index:null}}function M(w,X,rt,ct){const K=f.attributes,it=X.attributes;let F=0;const ot=rt.getAttributes();for(const k in ot)if(ot[k].location>=0){const vt=K[k];let wt=it[k];if(wt===void 0&&(k==="instanceMatrix"&&w.instanceMatrix&&(wt=w.instanceMatrix),k==="instanceColor"&&w.instanceColor&&(wt=w.instanceColor)),vt===void 0||vt.attribute!==wt||wt&&vt.data!==wt.data)return!0;F++}return f.attributesNum!==F||f.index!==ct}function b(w,X,rt,ct){const K={},it=X.attributes;let F=0;const ot=rt.getAttributes();for(const k in ot)if(ot[k].location>=0){let vt=it[k];vt===void 0&&(k==="instanceMatrix"&&w.instanceMatrix&&(vt=w.instanceMatrix),k==="instanceColor"&&w.instanceColor&&(vt=w.instanceColor));const wt={};wt.attribute=vt,vt&&vt.data&&(wt.data=vt.data),K[k]=wt,F++}f.attributes=K,f.attributesNum=F,f.index=ct}function R(){const w=f.newAttributes;for(let X=0,rt=w.length;X<rt;X++)w[X]=0}function y(w){x(w,0)}function x(w,X){const rt=f.newAttributes,ct=f.enabledAttributes,K=f.attributeDivisors;rt[w]=1,ct[w]===0&&(o.enableVertexAttribArray(w),ct[w]=1),K[w]!==X&&(o.vertexAttribDivisor(w,X),K[w]=X)}function P(){const w=f.newAttributes,X=f.enabledAttributes;for(let rt=0,ct=X.length;rt<ct;rt++)X[rt]!==w[rt]&&(o.disableVertexAttribArray(rt),X[rt]=0)}function L(w,X,rt,ct,K,it,F){F===!0?o.vertexAttribIPointer(w,X,rt,K,it):o.vertexAttribPointer(w,X,rt,ct,K,it)}function C(w,X,rt,ct){R();const K=ct.attributes,it=rt.getAttributes(),F=X.defaultAttributeValues;for(const ot in it){const k=it[ot];if(k.location>=0){let _t=K[ot];if(_t===void 0&&(ot==="instanceMatrix"&&w.instanceMatrix&&(_t=w.instanceMatrix),ot==="instanceColor"&&w.instanceColor&&(_t=w.instanceColor)),_t!==void 0){const vt=_t.normalized,wt=_t.itemSize,ee=e.get(_t);if(ee===void 0)continue;const _e=ee.buffer,I=ee.type,ft=ee.bytesPerElement,tt=I===o.INT||I===o.UNSIGNED_INT||_t.gpuType===qc;if(_t.isInterleavedBufferAttribute){const st=_t.data,Mt=st.stride,Lt=_t.offset;if(st.isInstancedInterleavedBuffer){for(let Rt=0;Rt<k.locationSize;Rt++)x(k.location+Rt,st.meshPerAttribute);w.isInstancedMesh!==!0&&ct._maxInstanceCount===void 0&&(ct._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let Rt=0;Rt<k.locationSize;Rt++)y(k.location+Rt);o.bindBuffer(o.ARRAY_BUFFER,_e);for(let Rt=0;Rt<k.locationSize;Rt++)L(k.location+Rt,wt/k.locationSize,I,vt,Mt*ft,(Lt+wt/k.locationSize*Rt)*ft,tt)}else{if(_t.isInstancedBufferAttribute){for(let st=0;st<k.locationSize;st++)x(k.location+st,_t.meshPerAttribute);w.isInstancedMesh!==!0&&ct._maxInstanceCount===void 0&&(ct._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let st=0;st<k.locationSize;st++)y(k.location+st);o.bindBuffer(o.ARRAY_BUFFER,_e);for(let st=0;st<k.locationSize;st++)L(k.location+st,wt/k.locationSize,I,vt,wt*ft,wt/k.locationSize*st*ft,tt)}}else if(F!==void 0){const vt=F[ot];if(vt!==void 0)switch(vt.length){case 2:o.vertexAttrib2fv(k.location,vt);break;case 3:o.vertexAttrib3fv(k.location,vt);break;case 4:o.vertexAttrib4fv(k.location,vt);break;default:o.vertexAttrib1fv(k.location,vt)}}}}P()}function G(){q();for(const w in r){const X=r[w];for(const rt in X){const ct=X[rt];for(const K in ct)v(ct[K].object),delete ct[K];delete X[rt]}delete r[w]}}function B(w){if(r[w.id]===void 0)return;const X=r[w.id];for(const rt in X){const ct=X[rt];for(const K in ct)v(ct[K].object),delete ct[K];delete X[rt]}delete r[w.id]}function z(w){for(const X in r){const rt=r[X];if(rt[w.id]===void 0)continue;const ct=rt[w.id];for(const K in ct)v(ct[K].object),delete ct[K];delete rt[w.id]}}function q(){D(),h=!0,f!==u&&(f=u,m(f.object))}function D(){u.geometry=null,u.program=null,u.wireframe=!1}return{setup:d,reset:q,resetDefaultState:D,dispose:G,releaseStatesOfGeometry:B,releaseStatesOfProgram:z,initAttributes:R,enableAttribute:y,disableUnusedAttributes:P}}function qE(o,e,i){let r;function u(m){r=m}function f(m,v){o.drawArrays(r,m,v),i.update(v,r,1)}function h(m,v,p){p!==0&&(o.drawArraysInstanced(r,m,v,p),i.update(v,r,p))}function d(m,v,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,m,0,v,0,p);let M=0;for(let b=0;b<p;b++)M+=v[b];i.update(M,r,1)}function g(m,v,p,S){if(p===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let b=0;b<m.length;b++)h(m[b],v[b],S[b]);else{M.multiDrawArraysInstancedWEBGL(r,m,0,v,0,S,0,p);let b=0;for(let R=0;R<p;R++)b+=v[R]*S[R];i.update(b,r,1)}}this.setMode=u,this.render=f,this.renderInstances=h,this.renderMultiDraw=d,this.renderMultiDrawInstances=g}function WE(o,e,i,r){let u;function f(){if(u!==void 0)return u;if(e.has("EXT_texture_filter_anisotropic")===!0){const z=e.get("EXT_texture_filter_anisotropic");u=o.getParameter(z.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else u=0;return u}function h(z){return!(z!==Mi&&r.convert(z)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(z){const q=z===go&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(z!==Pi&&r.convert(z)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&z!==ea&&!q)}function g(z){if(z==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";z="mediump"}return z==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=i.precision!==void 0?i.precision:"highp";const v=g(m);v!==m&&(console.warn("THREE.WebGLRenderer:",m,"not supported, using",v,"instead."),m=v);const p=i.logarithmicDepthBuffer===!0,S=i.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),M=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),b=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),R=o.getParameter(o.MAX_TEXTURE_SIZE),y=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),x=o.getParameter(o.MAX_VERTEX_ATTRIBS),P=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),L=o.getParameter(o.MAX_VARYING_VECTORS),C=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),G=b>0,B=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:f,getMaxPrecision:g,textureFormatReadable:h,textureTypeReadable:d,precision:m,logarithmicDepthBuffer:p,reversedDepthBuffer:S,maxTextures:M,maxVertexTextures:b,maxTextureSize:R,maxCubemapSize:y,maxAttributes:x,maxVertexUniforms:P,maxVaryings:L,maxFragmentUniforms:C,vertexTextures:G,maxSamples:B}}function jE(o){const e=this;let i=null,r=0,u=!1,f=!1;const h=new Pa,d=new pe,g={value:null,needsUpdate:!1};this.uniform=g,this.numPlanes=0,this.numIntersection=0,this.init=function(p,S){const M=p.length!==0||S||r!==0||u;return u=S,r=p.length,M},this.beginShadows=function(){f=!0,v(null)},this.endShadows=function(){f=!1},this.setGlobalState=function(p,S){i=v(p,S,0)},this.setState=function(p,S,M){const b=p.clippingPlanes,R=p.clipIntersection,y=p.clipShadows,x=o.get(p);if(!u||b===null||b.length===0||f&&!y)f?v(null):m();else{const P=f?0:r,L=P*4;let C=x.clippingState||null;g.value=C,C=v(b,S,L,M);for(let G=0;G!==L;++G)C[G]=i[G];x.clippingState=C,this.numIntersection=R?this.numPlanes:0,this.numPlanes+=P}};function m(){g.value!==i&&(g.value=i,g.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function v(p,S,M,b){const R=p!==null?p.length:0;let y=null;if(R!==0){if(y=g.value,b!==!0||y===null){const x=M+R*4,P=S.matrixWorldInverse;d.getNormalMatrix(P),(y===null||y.length<x)&&(y=new Float32Array(x));for(let L=0,C=M;L!==R;++L,C+=4)h.copy(p[L]).applyMatrix4(P,d),h.normal.toArray(y,C),y[C+3]=h.constant}g.value=y,g.needsUpdate=!0}return e.numPlanes=R,e.numIntersection=0,y}}function ZE(o){let e=new WeakMap;function i(h,d){return d===Vc?h.mapping=er:d===Xc&&(h.mapping=nr),h}function r(h){if(h&&h.isTexture){const d=h.mapping;if(d===Vc||d===Xc)if(e.has(h)){const g=e.get(h).texture;return i(g,h.mapping)}else{const g=h.image;if(g&&g.height>0){const m=new Ay(g.height);return m.fromEquirectangularTexture(o,h),e.set(h,m),h.addEventListener("dispose",u),i(m.texture,h.mapping)}else return null}}return h}function u(h){const d=h.target;d.removeEventListener("dispose",u);const g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function f(){e=new WeakMap}return{get:r,dispose:f}}const Er=4,n_=[.125,.215,.35,.446,.526,.582],Ts=20,ah=new nh,i_=new Re;let sh=null,rh=0,oh=0,lh=!1;const bs=(1+Math.sqrt(5))/2,Tr=1/bs,a_=[new Q(-bs,Tr,0),new Q(bs,Tr,0),new Q(-Tr,0,bs),new Q(Tr,0,bs),new Q(0,bs,-Tr),new Q(0,bs,Tr),new Q(-1,1,-1),new Q(1,1,-1),new Q(-1,1,1),new Q(1,1,1)],KE=new Q;class s_{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,i=0,r=.1,u=100,f={}){const{size:h=256,position:d=KE}=f;sh=this._renderer.getRenderTarget(),rh=this._renderer.getActiveCubeFace(),oh=this._renderer.getActiveMipmapLevel(),lh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(h);const g=this._allocateTargets();return g.depthBuffer=!0,this._sceneToCubeUV(e,r,u,g,d),i>0&&this._blur(g,0,0,i),this._applyPMREM(g),this._cleanup(g),g}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=l_(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=o_(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(sh,rh,oh),this._renderer.xr.enabled=lh,e.scissorTest=!1,Ql(e,0,0,e.width,e.height)}_fromTexture(e,i){e.mapping===er||e.mapping===nr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),sh=this._renderer.getRenderTarget(),rh=this._renderer.getActiveCubeFace(),oh=this._renderer.getActiveMipmapLevel(),lh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=i||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,r={magFilter:Oi,minFilter:Oi,generateMipmaps:!1,type:go,format:Mi,colorSpace:ir,depthBuffer:!1},u=r_(e,i,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=r_(e,i,r);const{_lodMax:f}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=QE(f)),this._blurMaterial=JE(f,e,i)}return u}_compileMaterial(e){const i=new Fi(this._lodPlanes[0],e);this._renderer.compile(i,ah)}_sceneToCubeUV(e,i,r,u,f){const g=new Ri(90,1,i,r),m=[1,-1,1,1,1,1],v=[1,1,1,-1,-1,-1],p=this._renderer,S=p.autoClear,M=p.toneMapping;p.getClearColor(i_),p.toneMapping=Aa,p.autoClear=!1,p.state.buffers.depth.getReversed()&&(p.setRenderTarget(u),p.clearDepth(),p.setRenderTarget(null));const R=new Om({name:"PMREM.Background",side:Yn,depthWrite:!1,depthTest:!1}),y=new Fi(new Sr,R);let x=!1;const P=e.background;P?P.isColor&&(R.color.copy(P),e.background=null,x=!0):(R.color.copy(i_),x=!0);for(let L=0;L<6;L++){const C=L%3;C===0?(g.up.set(0,m[L],0),g.position.set(f.x,f.y,f.z),g.lookAt(f.x+v[L],f.y,f.z)):C===1?(g.up.set(0,0,m[L]),g.position.set(f.x,f.y,f.z),g.lookAt(f.x,f.y+v[L],f.z)):(g.up.set(0,m[L],0),g.position.set(f.x,f.y,f.z),g.lookAt(f.x,f.y,f.z+v[L]));const G=this._cubeSize;Ql(u,C*G,L>2?G:0,G,G),p.setRenderTarget(u),x&&p.render(y,g),p.render(e,g)}y.geometry.dispose(),y.material.dispose(),p.toneMapping=M,p.autoClear=S,e.background=P}_textureToCubeUV(e,i){const r=this._renderer,u=e.mapping===er||e.mapping===nr;u?(this._cubemapMaterial===null&&(this._cubemapMaterial=l_()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=o_());const f=u?this._cubemapMaterial:this._equirectMaterial,h=new Fi(this._lodPlanes[0],f),d=f.uniforms;d.envMap.value=e;const g=this._cubeSize;Ql(i,0,0,3*g,2*g),r.setRenderTarget(i),r.render(h,ah)}_applyPMREM(e){const i=this._renderer,r=i.autoClear;i.autoClear=!1;const u=this._lodPlanes.length;for(let f=1;f<u;f++){const h=Math.sqrt(this._sigmas[f]*this._sigmas[f]-this._sigmas[f-1]*this._sigmas[f-1]),d=a_[(u-f-1)%a_.length];this._blur(e,f-1,f,h,d)}i.autoClear=r}_blur(e,i,r,u,f){const h=this._pingPongRenderTarget;this._halfBlur(e,h,i,r,u,"latitudinal",f),this._halfBlur(h,e,r,r,u,"longitudinal",f)}_halfBlur(e,i,r,u,f,h,d){const g=this._renderer,m=this._blurMaterial;h!=="latitudinal"&&h!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const v=3,p=new Fi(this._lodPlanes[u],m),S=m.uniforms,M=this._sizeLods[r]-1,b=isFinite(f)?Math.PI/(2*M):2*Math.PI/(2*Ts-1),R=f/b,y=isFinite(f)?1+Math.floor(v*R):Ts;y>Ts&&console.warn(`sigmaRadians, ${f}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${Ts}`);const x=[];let P=0;for(let z=0;z<Ts;++z){const q=z/R,D=Math.exp(-q*q/2);x.push(D),z===0?P+=D:z<y&&(P+=2*D)}for(let z=0;z<x.length;z++)x[z]=x[z]/P;S.envMap.value=e.texture,S.samples.value=y,S.weights.value=x,S.latitudinal.value=h==="latitudinal",d&&(S.poleAxis.value=d);const{_lodMax:L}=this;S.dTheta.value=b,S.mipInt.value=L-r;const C=this._sizeLods[u],G=3*C*(u>L-Er?u-L+Er:0),B=4*(this._cubeSize-C);Ql(i,G,B,3*C,2*C),g.setRenderTarget(i),g.render(p,ah)}}function QE(o){const e=[],i=[],r=[];let u=o;const f=o-Er+1+n_.length;for(let h=0;h<f;h++){const d=Math.pow(2,u);i.push(d);let g=1/d;h>o-Er?g=n_[h-o+Er-1]:h===0&&(g=0),r.push(g);const m=1/(d-2),v=-m,p=1+m,S=[v,v,p,v,p,p,v,v,p,p,v,p],M=6,b=6,R=3,y=2,x=1,P=new Float32Array(R*b*M),L=new Float32Array(y*b*M),C=new Float32Array(x*b*M);for(let B=0;B<M;B++){const z=B%3*2/3-1,q=B>2?0:-1,D=[z,q,0,z+2/3,q,0,z+2/3,q+1,0,z,q,0,z+2/3,q+1,0,z,q+1,0];P.set(D,R*b*B),L.set(S,y*b*B);const w=[B,B,B,B,B,B];C.set(w,x*b*B)}const G=new xs;G.setAttribute("position",new Bi(P,R)),G.setAttribute("uv",new Bi(L,y)),G.setAttribute("faceIndex",new Bi(C,x)),e.push(G),u>Er&&u--}return{lodPlanes:e,sizeLods:i,sigmas:r}}function r_(o,e,i){const r=new _s(o,e,i);return r.texture.mapping=Ml,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function Ql(o,e,i,r,u){o.viewport.set(e,i,r,u),o.scissor.set(e,i,r,u)}function JE(o,e,i){const r=new Float32Array(Ts),u=new Q(0,1,0);return new La({name:"SphericalGaussianBlur",defines:{n:Ts,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:u}},vertexShader:uh(),fragmentShader:`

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
		`,blending:ba,depthTest:!1,depthWrite:!1})}function o_(){return new La({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:uh(),fragmentShader:`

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
		`,blending:ba,depthTest:!1,depthWrite:!1})}function l_(){return new La({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:uh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ba,depthTest:!1,depthWrite:!1})}function uh(){return`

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
	`}function $E(o){let e=new WeakMap,i=null;function r(d){if(d&&d.isTexture){const g=d.mapping,m=g===Vc||g===Xc,v=g===er||g===nr;if(m||v){let p=e.get(d);const S=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==S)return i===null&&(i=new s_(o)),p=m?i.fromEquirectangular(d,p):i.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),p.texture;if(p!==void 0)return p.texture;{const M=d.image;return m&&M&&M.height>0||v&&M&&u(M)?(i===null&&(i=new s_(o)),p=m?i.fromEquirectangular(d):i.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),d.addEventListener("dispose",f),p.texture):null}}}return d}function u(d){let g=0;const m=6;for(let v=0;v<m;v++)d[v]!==void 0&&g++;return g===m}function f(d){const g=d.target;g.removeEventListener("dispose",f);const m=e.get(g);m!==void 0&&(e.delete(g),m.dispose())}function h(){e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:h}}function tT(o){const e={};function i(r){if(e[r]!==void 0)return e[r];let u;switch(r){case"WEBGL_depth_texture":u=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":u=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":u=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":u=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:u=o.getExtension(r)}return e[r]=u,u}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){const u=i(r);return u===null&&To("THREE.WebGLRenderer: "+r+" extension not supported."),u}}}function eT(o,e,i,r){const u={},f=new WeakMap;function h(p){const S=p.target;S.index!==null&&e.remove(S.index);for(const b in S.attributes)e.remove(S.attributes[b]);S.removeEventListener("dispose",h),delete u[S.id];const M=f.get(S);M&&(e.remove(M),f.delete(S)),r.releaseStatesOfGeometry(S),S.isInstancedBufferGeometry===!0&&delete S._maxInstanceCount,i.memory.geometries--}function d(p,S){return u[S.id]===!0||(S.addEventListener("dispose",h),u[S.id]=!0,i.memory.geometries++),S}function g(p){const S=p.attributes;for(const M in S)e.update(S[M],o.ARRAY_BUFFER)}function m(p){const S=[],M=p.index,b=p.attributes.position;let R=0;if(M!==null){const P=M.array;R=M.version;for(let L=0,C=P.length;L<C;L+=3){const G=P[L+0],B=P[L+1],z=P[L+2];S.push(G,B,B,z,z,G)}}else if(b!==void 0){const P=b.array;R=b.version;for(let L=0,C=P.length/3-1;L<C;L+=3){const G=L+0,B=L+1,z=L+2;S.push(G,B,B,z,z,G)}}else return;const y=new(xm(S)?zm:Pm)(S,1);y.version=R;const x=f.get(p);x&&e.remove(x),f.set(p,y)}function v(p){const S=f.get(p);if(S){const M=p.index;M!==null&&S.version<M.version&&m(p)}else m(p);return f.get(p)}return{get:d,update:g,getWireframeAttribute:v}}function nT(o,e,i){let r;function u(S){r=S}let f,h;function d(S){f=S.type,h=S.bytesPerElement}function g(S,M){o.drawElements(r,M,f,S*h),i.update(M,r,1)}function m(S,M,b){b!==0&&(o.drawElementsInstanced(r,M,f,S*h,b),i.update(M,r,b))}function v(S,M,b){if(b===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,M,0,f,S,0,b);let y=0;for(let x=0;x<b;x++)y+=M[x];i.update(y,r,1)}function p(S,M,b,R){if(b===0)return;const y=e.get("WEBGL_multi_draw");if(y===null)for(let x=0;x<S.length;x++)m(S[x]/h,M[x],R[x]);else{y.multiDrawElementsInstancedWEBGL(r,M,0,f,S,0,R,0,b);let x=0;for(let P=0;P<b;P++)x+=M[P]*R[P];i.update(x,r,1)}}this.setMode=u,this.setIndex=d,this.render=g,this.renderInstances=m,this.renderMultiDraw=v,this.renderMultiDrawInstances=p}function iT(o){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(f,h,d){switch(i.calls++,h){case o.TRIANGLES:i.triangles+=d*(f/3);break;case o.LINES:i.lines+=d*(f/2);break;case o.LINE_STRIP:i.lines+=d*(f-1);break;case o.LINE_LOOP:i.lines+=d*f;break;case o.POINTS:i.points+=d*f;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",h);break}}function u(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:u,update:r}}function aT(o,e,i){const r=new WeakMap,u=new nn;function f(h,d,g){const m=h.morphTargetInfluences,v=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,p=v!==void 0?v.length:0;let S=r.get(d);if(S===void 0||S.count!==p){let D=function(){z.dispose(),r.delete(d),d.removeEventListener("dispose",D)};S!==void 0&&S.texture.dispose();const M=d.morphAttributes.position!==void 0,b=d.morphAttributes.normal!==void 0,R=d.morphAttributes.color!==void 0,y=d.morphAttributes.position||[],x=d.morphAttributes.normal||[],P=d.morphAttributes.color||[];let L=0;M===!0&&(L=1),b===!0&&(L=2),R===!0&&(L=3);let C=d.attributes.position.count*L,G=1;C>e.maxTextureSize&&(G=Math.ceil(C/e.maxTextureSize),C=e.maxTextureSize);const B=new Float32Array(C*G*4*p),z=new Tm(B,C,G,p);z.type=ea,z.needsUpdate=!0;const q=L*4;for(let w=0;w<p;w++){const X=y[w],rt=x[w],ct=P[w],K=C*G*4*w;for(let it=0;it<X.count;it++){const F=it*q;M===!0&&(u.fromBufferAttribute(X,it),B[K+F+0]=u.x,B[K+F+1]=u.y,B[K+F+2]=u.z,B[K+F+3]=0),b===!0&&(u.fromBufferAttribute(rt,it),B[K+F+4]=u.x,B[K+F+5]=u.y,B[K+F+6]=u.z,B[K+F+7]=0),R===!0&&(u.fromBufferAttribute(ct,it),B[K+F+8]=u.x,B[K+F+9]=u.y,B[K+F+10]=u.z,B[K+F+11]=ct.itemSize===4?u.w:1)}}S={count:p,texture:z,size:new ce(C,G)},r.set(d,S),d.addEventListener("dispose",D)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)g.getUniforms().setValue(o,"morphTexture",h.morphTexture,i);else{let M=0;for(let R=0;R<m.length;R++)M+=m[R];const b=d.morphTargetsRelative?1:1-M;g.getUniforms().setValue(o,"morphTargetBaseInfluence",b),g.getUniforms().setValue(o,"morphTargetInfluences",m)}g.getUniforms().setValue(o,"morphTargetsTexture",S.texture,i),g.getUniforms().setValue(o,"morphTargetsTextureSize",S.size)}return{update:f}}function sT(o,e,i,r){let u=new WeakMap;function f(g){const m=r.render.frame,v=g.geometry,p=e.get(g,v);if(u.get(p)!==m&&(e.update(p),u.set(p,m)),g.isInstancedMesh&&(g.hasEventListener("dispose",d)===!1&&g.addEventListener("dispose",d),u.get(g)!==m&&(i.update(g.instanceMatrix,o.ARRAY_BUFFER),g.instanceColor!==null&&i.update(g.instanceColor,o.ARRAY_BUFFER),u.set(g,m))),g.isSkinnedMesh){const S=g.skeleton;u.get(S)!==m&&(S.update(),u.set(S,m))}return p}function h(){u=new WeakMap}function d(g){const m=g.target;m.removeEventListener("dispose",d),i.remove(m.instanceMatrix),m.instanceColor!==null&&i.remove(m.instanceColor)}return{update:f,dispose:h}}const u_=new Bn,c_=new Ym(1,1),f_=new Tm,h_=new uy,d_=new km,p_=[],m_=[],__=new Float32Array(16),g_=new Float32Array(9),v_=new Float32Array(4);function br(o,e,i){const r=o[0];if(r<=0||r>0)return o;const u=e*i;let f=p_[u];if(f===void 0&&(f=new Float32Array(u),p_[u]=f),e!==0){r.toArray(f,0);for(let h=1,d=0;h!==e;++h)d+=i,o[h].toArray(f,d)}return f}function mn(o,e){if(o.length!==e.length)return!1;for(let i=0,r=o.length;i<r;i++)if(o[i]!==e[i])return!1;return!0}function _n(o,e){for(let i=0,r=e.length;i<r;i++)o[i]=e[i]}function Jl(o,e){let i=m_[e];i===void 0&&(i=new Int32Array(e),m_[e]=i);for(let r=0;r!==e;++r)i[r]=o.allocateTextureUnit();return i}function rT(o,e){const i=this.cache;i[0]!==e&&(o.uniform1f(this.addr,e),i[0]=e)}function oT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(mn(i,e))return;o.uniform2fv(this.addr,e),_n(i,e)}}function lT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(mn(i,e))return;o.uniform3fv(this.addr,e),_n(i,e)}}function uT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(mn(i,e))return;o.uniform4fv(this.addr,e),_n(i,e)}}function cT(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(mn(i,e))return;o.uniformMatrix2fv(this.addr,!1,e),_n(i,e)}else{if(mn(i,r))return;v_.set(r),o.uniformMatrix2fv(this.addr,!1,v_),_n(i,r)}}function fT(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(mn(i,e))return;o.uniformMatrix3fv(this.addr,!1,e),_n(i,e)}else{if(mn(i,r))return;g_.set(r),o.uniformMatrix3fv(this.addr,!1,g_),_n(i,r)}}function hT(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(mn(i,e))return;o.uniformMatrix4fv(this.addr,!1,e),_n(i,e)}else{if(mn(i,r))return;__.set(r),o.uniformMatrix4fv(this.addr,!1,__),_n(i,r)}}function dT(o,e){const i=this.cache;i[0]!==e&&(o.uniform1i(this.addr,e),i[0]=e)}function pT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(mn(i,e))return;o.uniform2iv(this.addr,e),_n(i,e)}}function mT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(mn(i,e))return;o.uniform3iv(this.addr,e),_n(i,e)}}function _T(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(mn(i,e))return;o.uniform4iv(this.addr,e),_n(i,e)}}function gT(o,e){const i=this.cache;i[0]!==e&&(o.uniform1ui(this.addr,e),i[0]=e)}function vT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(mn(i,e))return;o.uniform2uiv(this.addr,e),_n(i,e)}}function ST(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(mn(i,e))return;o.uniform3uiv(this.addr,e),_n(i,e)}}function xT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(mn(i,e))return;o.uniform4uiv(this.addr,e),_n(i,e)}}function yT(o,e,i){const r=this.cache,u=i.allocateTextureUnit();r[0]!==u&&(o.uniform1i(this.addr,u),r[0]=u);let f;this.type===o.SAMPLER_2D_SHADOW?(c_.compareFunction=pm,f=c_):f=u_,i.setTexture2D(e||f,u)}function MT(o,e,i){const r=this.cache,u=i.allocateTextureUnit();r[0]!==u&&(o.uniform1i(this.addr,u),r[0]=u),i.setTexture3D(e||h_,u)}function ET(o,e,i){const r=this.cache,u=i.allocateTextureUnit();r[0]!==u&&(o.uniform1i(this.addr,u),r[0]=u),i.setTextureCube(e||d_,u)}function TT(o,e,i){const r=this.cache,u=i.allocateTextureUnit();r[0]!==u&&(o.uniform1i(this.addr,u),r[0]=u),i.setTexture2DArray(e||f_,u)}function bT(o){switch(o){case 5126:return rT;case 35664:return oT;case 35665:return lT;case 35666:return uT;case 35674:return cT;case 35675:return fT;case 35676:return hT;case 5124:case 35670:return dT;case 35667:case 35671:return pT;case 35668:case 35672:return mT;case 35669:case 35673:return _T;case 5125:return gT;case 36294:return vT;case 36295:return ST;case 36296:return xT;case 35678:case 36198:case 36298:case 36306:case 35682:return yT;case 35679:case 36299:case 36307:return MT;case 35680:case 36300:case 36308:case 36293:return ET;case 36289:case 36303:case 36311:case 36292:return TT}}function AT(o,e){o.uniform1fv(this.addr,e)}function RT(o,e){const i=br(e,this.size,2);o.uniform2fv(this.addr,i)}function CT(o,e){const i=br(e,this.size,3);o.uniform3fv(this.addr,i)}function wT(o,e){const i=br(e,this.size,4);o.uniform4fv(this.addr,i)}function DT(o,e){const i=br(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function UT(o,e){const i=br(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function NT(o,e){const i=br(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function LT(o,e){o.uniform1iv(this.addr,e)}function OT(o,e){o.uniform2iv(this.addr,e)}function PT(o,e){o.uniform3iv(this.addr,e)}function zT(o,e){o.uniform4iv(this.addr,e)}function IT(o,e){o.uniform1uiv(this.addr,e)}function BT(o,e){o.uniform2uiv(this.addr,e)}function FT(o,e){o.uniform3uiv(this.addr,e)}function HT(o,e){o.uniform4uiv(this.addr,e)}function GT(o,e,i){const r=this.cache,u=e.length,f=Jl(i,u);mn(r,f)||(o.uniform1iv(this.addr,f),_n(r,f));for(let h=0;h!==u;++h)i.setTexture2D(e[h]||u_,f[h])}function VT(o,e,i){const r=this.cache,u=e.length,f=Jl(i,u);mn(r,f)||(o.uniform1iv(this.addr,f),_n(r,f));for(let h=0;h!==u;++h)i.setTexture3D(e[h]||h_,f[h])}function XT(o,e,i){const r=this.cache,u=e.length,f=Jl(i,u);mn(r,f)||(o.uniform1iv(this.addr,f),_n(r,f));for(let h=0;h!==u;++h)i.setTextureCube(e[h]||d_,f[h])}function kT(o,e,i){const r=this.cache,u=e.length,f=Jl(i,u);mn(r,f)||(o.uniform1iv(this.addr,f),_n(r,f));for(let h=0;h!==u;++h)i.setTexture2DArray(e[h]||f_,f[h])}function YT(o){switch(o){case 5126:return AT;case 35664:return RT;case 35665:return CT;case 35666:return wT;case 35674:return DT;case 35675:return UT;case 35676:return NT;case 5124:case 35670:return LT;case 35667:case 35671:return OT;case 35668:case 35672:return PT;case 35669:case 35673:return zT;case 5125:return IT;case 36294:return BT;case 36295:return FT;case 36296:return HT;case 35678:case 36198:case 36298:case 36306:case 35682:return GT;case 35679:case 36299:case 36307:return VT;case 35680:case 36300:case 36308:case 36293:return XT;case 36289:case 36303:case 36311:case 36292:return kT}}class qT{constructor(e,i,r){this.id=e,this.addr=r,this.cache=[],this.type=i.type,this.setValue=bT(i.type)}}class WT{constructor(e,i,r){this.id=e,this.addr=r,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=YT(i.type)}}class jT{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,r){const u=this.seq;for(let f=0,h=u.length;f!==h;++f){const d=u[f];d.setValue(e,i[d.id],r)}}}const ch=/(\w+)(\])?(\[|\.)?/g;function S_(o,e){o.seq.push(e),o.map[e.id]=e}function ZT(o,e,i){const r=o.name,u=r.length;for(ch.lastIndex=0;;){const f=ch.exec(r),h=ch.lastIndex;let d=f[1];const g=f[2]==="]",m=f[3];if(g&&(d=d|0),m===void 0||m==="["&&h+2===u){S_(i,m===void 0?new qT(d,o,e):new WT(d,o,e));break}else{let p=i.map[d];p===void 0&&(p=new jT(d),S_(i,p)),i=p}}}class $l{constructor(e,i){this.seq=[],this.map={};const r=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let u=0;u<r;++u){const f=e.getActiveUniform(i,u),h=e.getUniformLocation(i,f.name);ZT(f,h,this)}}setValue(e,i,r,u){const f=this.map[i];f!==void 0&&f.setValue(e,r,u)}setOptional(e,i,r){const u=i[r];u!==void 0&&this.setValue(e,r,u)}static upload(e,i,r,u){for(let f=0,h=i.length;f!==h;++f){const d=i[f],g=r[d.id];g.needsUpdate!==!1&&d.setValue(e,g.value,u)}}static seqWithValue(e,i){const r=[];for(let u=0,f=e.length;u!==f;++u){const h=e[u];h.id in i&&r.push(h)}return r}}function x_(o,e,i){const r=o.createShader(e);return o.shaderSource(r,i),o.compileShader(r),r}const KT=37297;let QT=0;function JT(o,e){const i=o.split(`
`),r=[],u=Math.max(e-6,0),f=Math.min(e+6,i.length);for(let h=u;h<f;h++){const d=h+1;r.push(`${d===e?">":" "} ${d}: ${i[h]}`)}return r.join(`
`)}const y_=new pe;function $T(o){Ce._getMatrix(y_,Ce.workingColorSpace,o);const e=`mat3( ${y_.elements.map(i=>i.toFixed(4))} )`;switch(Ce.getTransfer(o)){case Cl:return[e,"LinearTransferOETF"];case Ge:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function M_(o,e,i){const r=o.getShaderParameter(e,o.COMPILE_STATUS),f=(o.getShaderInfoLog(e)||"").trim();if(r&&f==="")return"";const h=/ERROR: 0:(\d+)/.exec(f);if(h){const d=parseInt(h[1]);return i.toUpperCase()+`

`+f+`

`+JT(o.getShaderSource(e),d)}else return f}function tb(o,e){const i=$T(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function eb(o,e){let i;switch(e){case Mx:i="Linear";break;case Ex:i="Reinhard";break;case Tx:i="Cineon";break;case bx:i="ACESFilmic";break;case Rx:i="AgX";break;case Cx:i="Neutral";break;case Ax:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),i="Linear"}return"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const tu=new Q;function nb(){Ce.getLuminanceCoefficients(tu);const o=tu.x.toFixed(4),e=tu.y.toFixed(4),i=tu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ib(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Do).join(`
`)}function ab(o){const e=[];for(const i in o){const r=o[i];r!==!1&&e.push("#define "+i+" "+r)}return e.join(`
`)}function sb(o,e){const i={},r=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let u=0;u<r;u++){const f=o.getActiveAttrib(e,u),h=f.name;let d=1;f.type===o.FLOAT_MAT2&&(d=2),f.type===o.FLOAT_MAT3&&(d=3),f.type===o.FLOAT_MAT4&&(d=4),i[h]={type:f.type,location:o.getAttribLocation(e,h),locationSize:d}}return i}function Do(o){return o!==""}function E_(o,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function T_(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const rb=/^[ \t]*#include +<([\w\d./]+)>/gm;function fh(o){return o.replace(rb,lb)}const ob=new Map;function lb(o,e){let i=me[e];if(i===void 0){const r=ob.get(e);if(r!==void 0)i=me[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return fh(i)}const ub=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function b_(o){return o.replace(ub,cb)}function cb(o,e,i,r){let u="";for(let f=parseInt(e);f<parseInt(i);f++)u+=r.replace(/\[\s*i\s*\]/g,"[ "+f+" ]").replace(/UNROLLED_LOOP_INDEX/g,f);return u}function A_(o){let e=`precision ${o.precision} float;
	precision ${o.precision} int;
	precision ${o.precision} sampler2D;
	precision ${o.precision} samplerCube;
	precision ${o.precision} sampler3D;
	precision ${o.precision} sampler2DArray;
	precision ${o.precision} sampler2DShadow;
	precision ${o.precision} samplerCubeShadow;
	precision ${o.precision} sampler2DArrayShadow;
	precision ${o.precision} isampler2D;
	precision ${o.precision} isampler3D;
	precision ${o.precision} isamplerCube;
	precision ${o.precision} isampler2DArray;
	precision ${o.precision} usampler2D;
	precision ${o.precision} usampler3D;
	precision ${o.precision} usamplerCube;
	precision ${o.precision} usampler2DArray;
	`;return o.precision==="highp"?e+=`
#define HIGH_PRECISION`:o.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function fb(o){let e="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===Jp?e="SHADOWMAP_TYPE_PCF":o.shadowMapType===ex?e="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===$i&&(e="SHADOWMAP_TYPE_VSM"),e}function hb(o){let e="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case er:case nr:e="ENVMAP_TYPE_CUBE";break;case Ml:e="ENVMAP_TYPE_CUBE_UV";break}return e}function db(o){let e="ENVMAP_MODE_REFLECTION";return o.envMap&&o.envMapMode===nr&&(e="ENVMAP_MODE_REFRACTION"),e}function pb(o){let e="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case nm:e="ENVMAP_BLENDING_MULTIPLY";break;case xx:e="ENVMAP_BLENDING_MIX";break;case yx:e="ENVMAP_BLENDING_ADD";break}return e}function mb(o){const e=o.envMapCubeUVHeight;if(e===null)return null;const i=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:r,maxMip:i}}function _b(o,e,i,r){const u=o.getContext(),f=i.defines;let h=i.vertexShader,d=i.fragmentShader;const g=fb(i),m=hb(i),v=db(i),p=pb(i),S=mb(i),M=ib(i),b=ab(f),R=u.createProgram();let y,x,P=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(y=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b].filter(Do).join(`
`),y.length>0&&(y+=`
`),x=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b].filter(Do).join(`
`),x.length>0&&(x+=`
`)):(y=[A_(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+v:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+g:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Do).join(`
`),x=[A_(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+m:"",i.envMap?"#define "+v:"",i.envMap?"#define "+p:"",S?"#define CUBEUV_TEXEL_WIDTH "+S.texelWidth:"",S?"#define CUBEUV_TEXEL_HEIGHT "+S.texelHeight:"",S?"#define CUBEUV_MAX_MIP "+S.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+g:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==Aa?"#define TONE_MAPPING":"",i.toneMapping!==Aa?me.tonemapping_pars_fragment:"",i.toneMapping!==Aa?eb("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",me.colorspace_pars_fragment,tb("linearToOutputTexel",i.outputColorSpace),nb(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Do).join(`
`)),h=fh(h),h=E_(h,i),h=T_(h,i),d=fh(d),d=E_(d,i),d=T_(d,i),h=b_(h),d=b_(d),i.isRawShaderMaterial!==!0&&(P=`#version 300 es
`,y=[M,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,x=["#define varying in",i.glslVersion===_m?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===_m?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);const L=P+y+h,C=P+x+d,G=x_(u,u.VERTEX_SHADER,L),B=x_(u,u.FRAGMENT_SHADER,C);u.attachShader(R,G),u.attachShader(R,B),i.index0AttributeName!==void 0?u.bindAttribLocation(R,0,i.index0AttributeName):i.morphTargets===!0&&u.bindAttribLocation(R,0,"position"),u.linkProgram(R);function z(X){if(o.debug.checkShaderErrors){const rt=u.getProgramInfoLog(R)||"",ct=u.getShaderInfoLog(G)||"",K=u.getShaderInfoLog(B)||"",it=rt.trim(),F=ct.trim(),ot=K.trim();let k=!0,_t=!0;if(u.getProgramParameter(R,u.LINK_STATUS)===!1)if(k=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(u,R,G,B);else{const vt=M_(u,G,"vertex"),wt=M_(u,B,"fragment");console.error("THREE.WebGLProgram: Shader Error "+u.getError()+" - VALIDATE_STATUS "+u.getProgramParameter(R,u.VALIDATE_STATUS)+`

Material Name: `+X.name+`
Material Type: `+X.type+`

Program Info Log: `+it+`
`+vt+`
`+wt)}else it!==""?console.warn("THREE.WebGLProgram: Program Info Log:",it):(F===""||ot==="")&&(_t=!1);_t&&(X.diagnostics={runnable:k,programLog:it,vertexShader:{log:F,prefix:y},fragmentShader:{log:ot,prefix:x}})}u.deleteShader(G),u.deleteShader(B),q=new $l(u,R),D=sb(u,R)}let q;this.getUniforms=function(){return q===void 0&&z(this),q};let D;this.getAttributes=function(){return D===void 0&&z(this),D};let w=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=u.getProgramParameter(R,KT)),w},this.destroy=function(){r.releaseStatesOfProgram(this),u.deleteProgram(R),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=QT++,this.cacheKey=e,this.usedTimes=1,this.program=R,this.vertexShader=G,this.fragmentShader=B,this}let gb=0;class vb{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const i=e.vertexShader,r=e.fragmentShader,u=this._getShaderStage(i),f=this._getShaderStage(r),h=this._getShaderCacheForMaterial(e);return h.has(u)===!1&&(h.add(u),u.usedTimes++),h.has(f)===!1&&(h.add(f),f.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const r of i)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let r=i.get(e);return r===void 0&&(r=new Set,i.set(e,r)),r}_getShaderStage(e){const i=this.shaderCache;let r=i.get(e);return r===void 0&&(r=new Sb(e),i.set(e,r)),r}}class Sb{constructor(e){this.id=gb++,this.code=e,this.usedTimes=0}}function xb(o,e,i,r,u,f,h){const d=new Hf,g=new vb,m=new Set,v=[],p=u.logarithmicDepthBuffer,S=u.vertexTextures;let M=u.precision;const b={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function R(D){return m.add(D),D===0?"uv":`uv${D}`}function y(D,w,X,rt,ct){const K=rt.fog,it=ct.geometry,F=D.isMeshStandardMaterial?rt.environment:null,ot=(D.isMeshStandardMaterial?i:e).get(D.envMap||F),k=ot&&ot.mapping===Ml?ot.image.height:null,_t=b[D.type];D.precision!==null&&(M=u.getMaxPrecision(D.precision),M!==D.precision&&console.warn("THREE.WebGLProgram.getParameters:",D.precision,"not supported, using",M,"instead."));const vt=it.morphAttributes.position||it.morphAttributes.normal||it.morphAttributes.color,wt=vt!==void 0?vt.length:0;let ee=0;it.morphAttributes.position!==void 0&&(ee=1),it.morphAttributes.normal!==void 0&&(ee=2),it.morphAttributes.color!==void 0&&(ee=3);let _e,I,ft,tt;if(_t){const Ee=Hi[_t];_e=Ee.vertexShader,I=Ee.fragmentShader}else _e=D.vertexShader,I=D.fragmentShader,g.update(D),ft=g.getVertexShaderID(D),tt=g.getFragmentShaderID(D);const st=o.getRenderTarget(),Mt=o.state.buffers.depth.getReversed(),Lt=ct.isInstancedMesh===!0,Rt=ct.isBatchedMesh===!0,Et=!!D.map,qt=!!D.matcap,O=!!ot,Xe=!!D.aoMap,re=!!D.lightMap,Qt=!!D.bumpMap,Ot=!!D.normalMap,ae=!!D.displacementMap,Ht=!!D.emissiveMap,le=!!D.metalnessMap,qe=!!D.roughnessMap,je=D.anisotropy>0,U=D.clearcoat>0,T=D.dispersion>0,nt=D.iridescence>0,pt=D.sheen>0,St=D.transmission>0,ht=je&&!!D.anisotropyMap,Xt=U&&!!D.clearcoatMap,Ct=U&&!!D.clearcoatNormalMap,jt=U&&!!D.clearcoatRoughnessMap,Kt=nt&&!!D.iridescenceMap,bt=nt&&!!D.iridescenceThicknessMap,zt=pt&&!!D.sheenColorMap,ie=pt&&!!D.sheenRoughnessMap,Zt=!!D.specularMap,It=!!D.specularColorMap,fe=!!D.specularIntensityMap,V=St&&!!D.transmissionMap,At=St&&!!D.thicknessMap,Ut=!!D.gradientMap,Vt=!!D.alphaMap,yt=D.alphaTest>0,gt=!!D.alphaHash,Wt=!!D.extensions;let ue=Aa;D.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(ue=o.toneMapping);const ke={shaderID:_t,shaderType:D.type,shaderName:D.name,vertexShader:_e,fragmentShader:I,defines:D.defines,customVertexShaderID:ft,customFragmentShaderID:tt,isRawShaderMaterial:D.isRawShaderMaterial===!0,glslVersion:D.glslVersion,precision:M,batching:Rt,batchingColor:Rt&&ct._colorsTexture!==null,instancing:Lt,instancingColor:Lt&&ct.instanceColor!==null,instancingMorph:Lt&&ct.morphTexture!==null,supportsVertexTextures:S,outputColorSpace:st===null?o.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:ir,alphaToCoverage:!!D.alphaToCoverage,map:Et,matcap:qt,envMap:O,envMapMode:O&&ot.mapping,envMapCubeUVHeight:k,aoMap:Xe,lightMap:re,bumpMap:Qt,normalMap:Ot,displacementMap:S&&ae,emissiveMap:Ht,normalMapObjectSpace:Ot&&D.normalMapType===Nx,normalMapTangentSpace:Ot&&D.normalMapType===hm,metalnessMap:le,roughnessMap:qe,anisotropy:je,anisotropyMap:ht,clearcoat:U,clearcoatMap:Xt,clearcoatNormalMap:Ct,clearcoatRoughnessMap:jt,dispersion:T,iridescence:nt,iridescenceMap:Kt,iridescenceThicknessMap:bt,sheen:pt,sheenColorMap:zt,sheenRoughnessMap:ie,specularMap:Zt,specularColorMap:It,specularIntensityMap:fe,transmission:St,transmissionMap:V,thicknessMap:At,gradientMap:Ut,opaque:D.transparent===!1&&D.blending===$s&&D.alphaToCoverage===!1,alphaMap:Vt,alphaTest:yt,alphaHash:gt,combine:D.combine,mapUv:Et&&R(D.map.channel),aoMapUv:Xe&&R(D.aoMap.channel),lightMapUv:re&&R(D.lightMap.channel),bumpMapUv:Qt&&R(D.bumpMap.channel),normalMapUv:Ot&&R(D.normalMap.channel),displacementMapUv:ae&&R(D.displacementMap.channel),emissiveMapUv:Ht&&R(D.emissiveMap.channel),metalnessMapUv:le&&R(D.metalnessMap.channel),roughnessMapUv:qe&&R(D.roughnessMap.channel),anisotropyMapUv:ht&&R(D.anisotropyMap.channel),clearcoatMapUv:Xt&&R(D.clearcoatMap.channel),clearcoatNormalMapUv:Ct&&R(D.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:jt&&R(D.clearcoatRoughnessMap.channel),iridescenceMapUv:Kt&&R(D.iridescenceMap.channel),iridescenceThicknessMapUv:bt&&R(D.iridescenceThicknessMap.channel),sheenColorMapUv:zt&&R(D.sheenColorMap.channel),sheenRoughnessMapUv:ie&&R(D.sheenRoughnessMap.channel),specularMapUv:Zt&&R(D.specularMap.channel),specularColorMapUv:It&&R(D.specularColorMap.channel),specularIntensityMapUv:fe&&R(D.specularIntensityMap.channel),transmissionMapUv:V&&R(D.transmissionMap.channel),thicknessMapUv:At&&R(D.thicknessMap.channel),alphaMapUv:Vt&&R(D.alphaMap.channel),vertexTangents:!!it.attributes.tangent&&(Ot||je),vertexColors:D.vertexColors,vertexAlphas:D.vertexColors===!0&&!!it.attributes.color&&it.attributes.color.itemSize===4,pointsUvs:ct.isPoints===!0&&!!it.attributes.uv&&(Et||Vt),fog:!!K,useFog:D.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:D.flatShading===!0&&D.wireframe===!1,sizeAttenuation:D.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:Mt,skinning:ct.isSkinnedMesh===!0,morphTargets:it.morphAttributes.position!==void 0,morphNormals:it.morphAttributes.normal!==void 0,morphColors:it.morphAttributes.color!==void 0,morphTargetsCount:wt,morphTextureStride:ee,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:h.numPlanes,numClipIntersection:h.numIntersection,dithering:D.dithering,shadowMapEnabled:o.shadowMap.enabled&&X.length>0,shadowMapType:o.shadowMap.type,toneMapping:ue,decodeVideoTexture:Et&&D.map.isVideoTexture===!0&&Ce.getTransfer(D.map.colorSpace)===Ge,decodeVideoTextureEmissive:Ht&&D.emissiveMap.isVideoTexture===!0&&Ce.getTransfer(D.emissiveMap.colorSpace)===Ge,premultipliedAlpha:D.premultipliedAlpha,doubleSided:D.side===ta,flipSided:D.side===Yn,useDepthPacking:D.depthPacking>=0,depthPacking:D.depthPacking||0,index0AttributeName:D.index0AttributeName,extensionClipCullDistance:Wt&&D.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Wt&&D.extensions.multiDraw===!0||Rt)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:D.customProgramCacheKey()};return ke.vertexUv1s=m.has(1),ke.vertexUv2s=m.has(2),ke.vertexUv3s=m.has(3),m.clear(),ke}function x(D){const w=[];if(D.shaderID?w.push(D.shaderID):(w.push(D.customVertexShaderID),w.push(D.customFragmentShaderID)),D.defines!==void 0)for(const X in D.defines)w.push(X),w.push(D.defines[X]);return D.isRawShaderMaterial===!1&&(P(w,D),L(w,D),w.push(o.outputColorSpace)),w.push(D.customProgramCacheKey),w.join()}function P(D,w){D.push(w.precision),D.push(w.outputColorSpace),D.push(w.envMapMode),D.push(w.envMapCubeUVHeight),D.push(w.mapUv),D.push(w.alphaMapUv),D.push(w.lightMapUv),D.push(w.aoMapUv),D.push(w.bumpMapUv),D.push(w.normalMapUv),D.push(w.displacementMapUv),D.push(w.emissiveMapUv),D.push(w.metalnessMapUv),D.push(w.roughnessMapUv),D.push(w.anisotropyMapUv),D.push(w.clearcoatMapUv),D.push(w.clearcoatNormalMapUv),D.push(w.clearcoatRoughnessMapUv),D.push(w.iridescenceMapUv),D.push(w.iridescenceThicknessMapUv),D.push(w.sheenColorMapUv),D.push(w.sheenRoughnessMapUv),D.push(w.specularMapUv),D.push(w.specularColorMapUv),D.push(w.specularIntensityMapUv),D.push(w.transmissionMapUv),D.push(w.thicknessMapUv),D.push(w.combine),D.push(w.fogExp2),D.push(w.sizeAttenuation),D.push(w.morphTargetsCount),D.push(w.morphAttributeCount),D.push(w.numDirLights),D.push(w.numPointLights),D.push(w.numSpotLights),D.push(w.numSpotLightMaps),D.push(w.numHemiLights),D.push(w.numRectAreaLights),D.push(w.numDirLightShadows),D.push(w.numPointLightShadows),D.push(w.numSpotLightShadows),D.push(w.numSpotLightShadowsWithMaps),D.push(w.numLightProbes),D.push(w.shadowMapType),D.push(w.toneMapping),D.push(w.numClippingPlanes),D.push(w.numClipIntersection),D.push(w.depthPacking)}function L(D,w){d.disableAll(),w.supportsVertexTextures&&d.enable(0),w.instancing&&d.enable(1),w.instancingColor&&d.enable(2),w.instancingMorph&&d.enable(3),w.matcap&&d.enable(4),w.envMap&&d.enable(5),w.normalMapObjectSpace&&d.enable(6),w.normalMapTangentSpace&&d.enable(7),w.clearcoat&&d.enable(8),w.iridescence&&d.enable(9),w.alphaTest&&d.enable(10),w.vertexColors&&d.enable(11),w.vertexAlphas&&d.enable(12),w.vertexUv1s&&d.enable(13),w.vertexUv2s&&d.enable(14),w.vertexUv3s&&d.enable(15),w.vertexTangents&&d.enable(16),w.anisotropy&&d.enable(17),w.alphaHash&&d.enable(18),w.batching&&d.enable(19),w.dispersion&&d.enable(20),w.batchingColor&&d.enable(21),w.gradientMap&&d.enable(22),D.push(d.mask),d.disableAll(),w.fog&&d.enable(0),w.useFog&&d.enable(1),w.flatShading&&d.enable(2),w.logarithmicDepthBuffer&&d.enable(3),w.reversedDepthBuffer&&d.enable(4),w.skinning&&d.enable(5),w.morphTargets&&d.enable(6),w.morphNormals&&d.enable(7),w.morphColors&&d.enable(8),w.premultipliedAlpha&&d.enable(9),w.shadowMapEnabled&&d.enable(10),w.doubleSided&&d.enable(11),w.flipSided&&d.enable(12),w.useDepthPacking&&d.enable(13),w.dithering&&d.enable(14),w.transmission&&d.enable(15),w.sheen&&d.enable(16),w.opaque&&d.enable(17),w.pointsUvs&&d.enable(18),w.decodeVideoTexture&&d.enable(19),w.decodeVideoTextureEmissive&&d.enable(20),w.alphaToCoverage&&d.enable(21),D.push(d.mask)}function C(D){const w=b[D.type];let X;if(w){const rt=Hi[w];X=My.clone(rt.uniforms)}else X=D.uniforms;return X}function G(D,w){let X;for(let rt=0,ct=v.length;rt<ct;rt++){const K=v[rt];if(K.cacheKey===w){X=K,++X.usedTimes;break}}return X===void 0&&(X=new _b(o,w,D,f),v.push(X)),X}function B(D){if(--D.usedTimes===0){const w=v.indexOf(D);v[w]=v[v.length-1],v.pop(),D.destroy()}}function z(D){g.remove(D)}function q(){g.dispose()}return{getParameters:y,getProgramCacheKey:x,getUniforms:C,acquireProgram:G,releaseProgram:B,releaseShaderCache:z,programs:v,dispose:q}}function yb(){let o=new WeakMap;function e(h){return o.has(h)}function i(h){let d=o.get(h);return d===void 0&&(d={},o.set(h,d)),d}function r(h){o.delete(h)}function u(h,d,g){o.get(h)[d]=g}function f(){o=new WeakMap}return{has:e,get:i,remove:r,update:u,dispose:f}}function Mb(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.z!==e.z?o.z-e.z:o.id-e.id}function R_(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function C_(){const o=[];let e=0;const i=[],r=[],u=[];function f(){e=0,i.length=0,r.length=0,u.length=0}function h(p,S,M,b,R,y){let x=o[e];return x===void 0?(x={id:p.id,object:p,geometry:S,material:M,groupOrder:b,renderOrder:p.renderOrder,z:R,group:y},o[e]=x):(x.id=p.id,x.object=p,x.geometry=S,x.material=M,x.groupOrder=b,x.renderOrder=p.renderOrder,x.z=R,x.group=y),e++,x}function d(p,S,M,b,R,y){const x=h(p,S,M,b,R,y);M.transmission>0?r.push(x):M.transparent===!0?u.push(x):i.push(x)}function g(p,S,M,b,R,y){const x=h(p,S,M,b,R,y);M.transmission>0?r.unshift(x):M.transparent===!0?u.unshift(x):i.unshift(x)}function m(p,S){i.length>1&&i.sort(p||Mb),r.length>1&&r.sort(S||R_),u.length>1&&u.sort(S||R_)}function v(){for(let p=e,S=o.length;p<S;p++){const M=o[p];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:i,transmissive:r,transparent:u,init:f,push:d,unshift:g,finish:v,sort:m}}function Eb(){let o=new WeakMap;function e(r,u){const f=o.get(r);let h;return f===void 0?(h=new C_,o.set(r,[h])):u>=f.length?(h=new C_,f.push(h)):h=f[u],h}function i(){o=new WeakMap}return{get:e,dispose:i}}function Tb(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={direction:new Q,color:new Re};break;case"SpotLight":i={position:new Q,direction:new Q,color:new Re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new Q,color:new Re,distance:0,decay:0};break;case"HemisphereLight":i={direction:new Q,skyColor:new Re,groundColor:new Re};break;case"RectAreaLight":i={color:new Re,position:new Q,halfWidth:new Q,halfHeight:new Q};break}return o[e.id]=i,i}}}function bb(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=i,i}}}let Ab=0;function Rb(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function Cb(o){const e=new Tb,i=bb(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)r.probe.push(new Q);const u=new Q,f=new an,h=new an;function d(m){let v=0,p=0,S=0;for(let D=0;D<9;D++)r.probe[D].set(0,0,0);let M=0,b=0,R=0,y=0,x=0,P=0,L=0,C=0,G=0,B=0,z=0;m.sort(Rb);for(let D=0,w=m.length;D<w;D++){const X=m[D],rt=X.color,ct=X.intensity,K=X.distance,it=X.shadow&&X.shadow.map?X.shadow.map.texture:null;if(X.isAmbientLight)v+=rt.r*ct,p+=rt.g*ct,S+=rt.b*ct;else if(X.isLightProbe){for(let F=0;F<9;F++)r.probe[F].addScaledVector(X.sh.coefficients[F],ct);z++}else if(X.isDirectionalLight){const F=e.get(X);if(F.color.copy(X.color).multiplyScalar(X.intensity),X.castShadow){const ot=X.shadow,k=i.get(X);k.shadowIntensity=ot.intensity,k.shadowBias=ot.bias,k.shadowNormalBias=ot.normalBias,k.shadowRadius=ot.radius,k.shadowMapSize=ot.mapSize,r.directionalShadow[M]=k,r.directionalShadowMap[M]=it,r.directionalShadowMatrix[M]=X.shadow.matrix,P++}r.directional[M]=F,M++}else if(X.isSpotLight){const F=e.get(X);F.position.setFromMatrixPosition(X.matrixWorld),F.color.copy(rt).multiplyScalar(ct),F.distance=K,F.coneCos=Math.cos(X.angle),F.penumbraCos=Math.cos(X.angle*(1-X.penumbra)),F.decay=X.decay,r.spot[R]=F;const ot=X.shadow;if(X.map&&(r.spotLightMap[G]=X.map,G++,ot.updateMatrices(X),X.castShadow&&B++),r.spotLightMatrix[R]=ot.matrix,X.castShadow){const k=i.get(X);k.shadowIntensity=ot.intensity,k.shadowBias=ot.bias,k.shadowNormalBias=ot.normalBias,k.shadowRadius=ot.radius,k.shadowMapSize=ot.mapSize,r.spotShadow[R]=k,r.spotShadowMap[R]=it,C++}R++}else if(X.isRectAreaLight){const F=e.get(X);F.color.copy(rt).multiplyScalar(ct),F.halfWidth.set(X.width*.5,0,0),F.halfHeight.set(0,X.height*.5,0),r.rectArea[y]=F,y++}else if(X.isPointLight){const F=e.get(X);if(F.color.copy(X.color).multiplyScalar(X.intensity),F.distance=X.distance,F.decay=X.decay,X.castShadow){const ot=X.shadow,k=i.get(X);k.shadowIntensity=ot.intensity,k.shadowBias=ot.bias,k.shadowNormalBias=ot.normalBias,k.shadowRadius=ot.radius,k.shadowMapSize=ot.mapSize,k.shadowCameraNear=ot.camera.near,k.shadowCameraFar=ot.camera.far,r.pointShadow[b]=k,r.pointShadowMap[b]=it,r.pointShadowMatrix[b]=X.shadow.matrix,L++}r.point[b]=F,b++}else if(X.isHemisphereLight){const F=e.get(X);F.skyColor.copy(X.color).multiplyScalar(ct),F.groundColor.copy(X.groundColor).multiplyScalar(ct),r.hemi[x]=F,x++}}y>0&&(o.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Pt.LTC_FLOAT_1,r.rectAreaLTC2=Pt.LTC_FLOAT_2):(r.rectAreaLTC1=Pt.LTC_HALF_1,r.rectAreaLTC2=Pt.LTC_HALF_2)),r.ambient[0]=v,r.ambient[1]=p,r.ambient[2]=S;const q=r.hash;(q.directionalLength!==M||q.pointLength!==b||q.spotLength!==R||q.rectAreaLength!==y||q.hemiLength!==x||q.numDirectionalShadows!==P||q.numPointShadows!==L||q.numSpotShadows!==C||q.numSpotMaps!==G||q.numLightProbes!==z)&&(r.directional.length=M,r.spot.length=R,r.rectArea.length=y,r.point.length=b,r.hemi.length=x,r.directionalShadow.length=P,r.directionalShadowMap.length=P,r.pointShadow.length=L,r.pointShadowMap.length=L,r.spotShadow.length=C,r.spotShadowMap.length=C,r.directionalShadowMatrix.length=P,r.pointShadowMatrix.length=L,r.spotLightMatrix.length=C+G-B,r.spotLightMap.length=G,r.numSpotLightShadowsWithMaps=B,r.numLightProbes=z,q.directionalLength=M,q.pointLength=b,q.spotLength=R,q.rectAreaLength=y,q.hemiLength=x,q.numDirectionalShadows=P,q.numPointShadows=L,q.numSpotShadows=C,q.numSpotMaps=G,q.numLightProbes=z,r.version=Ab++)}function g(m,v){let p=0,S=0,M=0,b=0,R=0;const y=v.matrixWorldInverse;for(let x=0,P=m.length;x<P;x++){const L=m[x];if(L.isDirectionalLight){const C=r.directional[p];C.direction.setFromMatrixPosition(L.matrixWorld),u.setFromMatrixPosition(L.target.matrixWorld),C.direction.sub(u),C.direction.transformDirection(y),p++}else if(L.isSpotLight){const C=r.spot[M];C.position.setFromMatrixPosition(L.matrixWorld),C.position.applyMatrix4(y),C.direction.setFromMatrixPosition(L.matrixWorld),u.setFromMatrixPosition(L.target.matrixWorld),C.direction.sub(u),C.direction.transformDirection(y),M++}else if(L.isRectAreaLight){const C=r.rectArea[b];C.position.setFromMatrixPosition(L.matrixWorld),C.position.applyMatrix4(y),h.identity(),f.copy(L.matrixWorld),f.premultiply(y),h.extractRotation(f),C.halfWidth.set(L.width*.5,0,0),C.halfHeight.set(0,L.height*.5,0),C.halfWidth.applyMatrix4(h),C.halfHeight.applyMatrix4(h),b++}else if(L.isPointLight){const C=r.point[S];C.position.setFromMatrixPosition(L.matrixWorld),C.position.applyMatrix4(y),S++}else if(L.isHemisphereLight){const C=r.hemi[R];C.direction.setFromMatrixPosition(L.matrixWorld),C.direction.transformDirection(y),R++}}}return{setup:d,setupView:g,state:r}}function w_(o){const e=new Cb(o),i=[],r=[];function u(v){m.camera=v,i.length=0,r.length=0}function f(v){i.push(v)}function h(v){r.push(v)}function d(){e.setup(i)}function g(v){e.setupView(i,v)}const m={lightsArray:i,shadowsArray:r,camera:null,lights:e,transmissionRenderTarget:{}};return{init:u,state:m,setupLights:d,setupLightsView:g,pushLight:f,pushShadow:h}}function wb(o){let e=new WeakMap;function i(u,f=0){const h=e.get(u);let d;return h===void 0?(d=new w_(o),e.set(u,[d])):f>=h.length?(d=new w_(o),h.push(d)):d=h[f],d}function r(){e=new WeakMap}return{get:i,dispose:r}}const Db=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ub=`uniform sampler2D shadow_pass;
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
}`;function Nb(o,e,i){let r=new th;const u=new ce,f=new ce,h=new nn,d=new Ly({depthPacking:Ux}),g=new Oy,m={},v=i.maxTextureSize,p={[Ta]:Yn,[Yn]:Ta,[ta]:ta},S=new La({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ce},radius:{value:4}},vertexShader:Db,fragmentShader:Ub}),M=S.clone();M.defines.HORIZONTAL_PASS=1;const b=new xs;b.setAttribute("position",new Bi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const R=new Fi(b,S),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Jp;let x=this.type;this.render=function(B,z,q){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||B.length===0)return;const D=o.getRenderTarget(),w=o.getActiveCubeFace(),X=o.getActiveMipmapLevel(),rt=o.state;rt.setBlending(ba),rt.buffers.depth.getReversed()===!0?rt.buffers.color.setClear(0,0,0,0):rt.buffers.color.setClear(1,1,1,1),rt.buffers.depth.setTest(!0),rt.setScissorTest(!1);const ct=x!==$i&&this.type===$i,K=x===$i&&this.type!==$i;for(let it=0,F=B.length;it<F;it++){const ot=B[it],k=ot.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",ot,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;u.copy(k.mapSize);const _t=k.getFrameExtents();if(u.multiply(_t),f.copy(k.mapSize),(u.x>v||u.y>v)&&(u.x>v&&(f.x=Math.floor(v/_t.x),u.x=f.x*_t.x,k.mapSize.x=f.x),u.y>v&&(f.y=Math.floor(v/_t.y),u.y=f.y*_t.y,k.mapSize.y=f.y)),k.map===null||ct===!0||K===!0){const wt=this.type!==$i?{minFilter:yi,magFilter:yi}:{};k.map!==null&&k.map.dispose(),k.map=new _s(u.x,u.y,wt),k.map.texture.name=ot.name+".shadowMap",k.camera.updateProjectionMatrix()}o.setRenderTarget(k.map),o.clear();const vt=k.getViewportCount();for(let wt=0;wt<vt;wt++){const ee=k.getViewport(wt);h.set(f.x*ee.x,f.y*ee.y,f.x*ee.z,f.y*ee.w),rt.viewport(h),k.updateMatrices(ot,wt),r=k.getFrustum(),C(z,q,k.camera,ot,this.type)}k.isPointLightShadow!==!0&&this.type===$i&&P(k,q),k.needsUpdate=!1}x=this.type,y.needsUpdate=!1,o.setRenderTarget(D,w,X)};function P(B,z){const q=e.update(R);S.defines.VSM_SAMPLES!==B.blurSamples&&(S.defines.VSM_SAMPLES=B.blurSamples,M.defines.VSM_SAMPLES=B.blurSamples,S.needsUpdate=!0,M.needsUpdate=!0),B.mapPass===null&&(B.mapPass=new _s(u.x,u.y)),S.uniforms.shadow_pass.value=B.map.texture,S.uniforms.resolution.value=B.mapSize,S.uniforms.radius.value=B.radius,o.setRenderTarget(B.mapPass),o.clear(),o.renderBufferDirect(z,null,q,S,R,null),M.uniforms.shadow_pass.value=B.mapPass.texture,M.uniforms.resolution.value=B.mapSize,M.uniforms.radius.value=B.radius,o.setRenderTarget(B.map),o.clear(),o.renderBufferDirect(z,null,q,M,R,null)}function L(B,z,q,D){let w=null;const X=q.isPointLight===!0?B.customDistanceMaterial:B.customDepthMaterial;if(X!==void 0)w=X;else if(w=q.isPointLight===!0?g:d,o.localClippingEnabled&&z.clipShadows===!0&&Array.isArray(z.clippingPlanes)&&z.clippingPlanes.length!==0||z.displacementMap&&z.displacementScale!==0||z.alphaMap&&z.alphaTest>0||z.map&&z.alphaTest>0||z.alphaToCoverage===!0){const rt=w.uuid,ct=z.uuid;let K=m[rt];K===void 0&&(K={},m[rt]=K);let it=K[ct];it===void 0&&(it=w.clone(),K[ct]=it,z.addEventListener("dispose",G)),w=it}if(w.visible=z.visible,w.wireframe=z.wireframe,D===$i?w.side=z.shadowSide!==null?z.shadowSide:z.side:w.side=z.shadowSide!==null?z.shadowSide:p[z.side],w.alphaMap=z.alphaMap,w.alphaTest=z.alphaToCoverage===!0?.5:z.alphaTest,w.map=z.map,w.clipShadows=z.clipShadows,w.clippingPlanes=z.clippingPlanes,w.clipIntersection=z.clipIntersection,w.displacementMap=z.displacementMap,w.displacementScale=z.displacementScale,w.displacementBias=z.displacementBias,w.wireframeLinewidth=z.wireframeLinewidth,w.linewidth=z.linewidth,q.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const rt=o.properties.get(w);rt.light=q}return w}function C(B,z,q,D,w){if(B.visible===!1)return;if(B.layers.test(z.layers)&&(B.isMesh||B.isLine||B.isPoints)&&(B.castShadow||B.receiveShadow&&w===$i)&&(!B.frustumCulled||r.intersectsObject(B))){B.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,B.matrixWorld);const ct=e.update(B),K=B.material;if(Array.isArray(K)){const it=ct.groups;for(let F=0,ot=it.length;F<ot;F++){const k=it[F],_t=K[k.materialIndex];if(_t&&_t.visible){const vt=L(B,_t,D,w);B.onBeforeShadow(o,B,z,q,ct,vt,k),o.renderBufferDirect(q,null,ct,vt,B,k),B.onAfterShadow(o,B,z,q,ct,vt,k)}}}else if(K.visible){const it=L(B,K,D,w);B.onBeforeShadow(o,B,z,q,ct,it,null),o.renderBufferDirect(q,null,ct,it,B,null),B.onAfterShadow(o,B,z,q,ct,it,null)}}const rt=B.children;for(let ct=0,K=rt.length;ct<K;ct++)C(rt[ct],z,q,D,w)}function G(B){B.target.removeEventListener("dispose",G);for(const q in m){const D=m[q],w=B.target.uuid;w in D&&(D[w].dispose(),delete D[w])}}}const Lb={[Pc]:zc,[Ic]:Hc,[Bc]:Gc,[tr]:Fc,[zc]:Pc,[Hc]:Ic,[Gc]:Bc,[Fc]:tr};function Ob(o,e){function i(){let V=!1;const At=new nn;let Ut=null;const Vt=new nn(0,0,0,0);return{setMask:function(yt){Ut!==yt&&!V&&(o.colorMask(yt,yt,yt,yt),Ut=yt)},setLocked:function(yt){V=yt},setClear:function(yt,gt,Wt,ue,ke){ke===!0&&(yt*=ue,gt*=ue,Wt*=ue),At.set(yt,gt,Wt,ue),Vt.equals(At)===!1&&(o.clearColor(yt,gt,Wt,ue),Vt.copy(At))},reset:function(){V=!1,Ut=null,Vt.set(-1,0,0,0)}}}function r(){let V=!1,At=!1,Ut=null,Vt=null,yt=null;return{setReversed:function(gt){if(At!==gt){const Wt=e.get("EXT_clip_control");gt?Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.ZERO_TO_ONE_EXT):Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.NEGATIVE_ONE_TO_ONE_EXT),At=gt;const ue=yt;yt=null,this.setClear(ue)}},getReversed:function(){return At},setTest:function(gt){gt?st(o.DEPTH_TEST):Mt(o.DEPTH_TEST)},setMask:function(gt){Ut!==gt&&!V&&(o.depthMask(gt),Ut=gt)},setFunc:function(gt){if(At&&(gt=Lb[gt]),Vt!==gt){switch(gt){case Pc:o.depthFunc(o.NEVER);break;case zc:o.depthFunc(o.ALWAYS);break;case Ic:o.depthFunc(o.LESS);break;case tr:o.depthFunc(o.LEQUAL);break;case Bc:o.depthFunc(o.EQUAL);break;case Fc:o.depthFunc(o.GEQUAL);break;case Hc:o.depthFunc(o.GREATER);break;case Gc:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}Vt=gt}},setLocked:function(gt){V=gt},setClear:function(gt){yt!==gt&&(At&&(gt=1-gt),o.clearDepth(gt),yt=gt)},reset:function(){V=!1,Ut=null,Vt=null,yt=null,At=!1}}}function u(){let V=!1,At=null,Ut=null,Vt=null,yt=null,gt=null,Wt=null,ue=null,ke=null;return{setTest:function(Ee){V||(Ee?st(o.STENCIL_TEST):Mt(o.STENCIL_TEST))},setMask:function(Ee){At!==Ee&&!V&&(o.stencilMask(Ee),At=Ee)},setFunc:function(Ee,tn,vn){(Ut!==Ee||Vt!==tn||yt!==vn)&&(o.stencilFunc(Ee,tn,vn),Ut=Ee,Vt=tn,yt=vn)},setOp:function(Ee,tn,vn){(gt!==Ee||Wt!==tn||ue!==vn)&&(o.stencilOp(Ee,tn,vn),gt=Ee,Wt=tn,ue=vn)},setLocked:function(Ee){V=Ee},setClear:function(Ee){ke!==Ee&&(o.clearStencil(Ee),ke=Ee)},reset:function(){V=!1,At=null,Ut=null,Vt=null,yt=null,gt=null,Wt=null,ue=null,ke=null}}}const f=new i,h=new r,d=new u,g=new WeakMap,m=new WeakMap;let v={},p={},S=new WeakMap,M=[],b=null,R=!1,y=null,x=null,P=null,L=null,C=null,G=null,B=null,z=new Re(0,0,0),q=0,D=!1,w=null,X=null,rt=null,ct=null,K=null;const it=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let F=!1,ot=0;const k=o.getParameter(o.VERSION);k.indexOf("WebGL")!==-1?(ot=parseFloat(/^WebGL (\d)/.exec(k)[1]),F=ot>=1):k.indexOf("OpenGL ES")!==-1&&(ot=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),F=ot>=2);let _t=null,vt={};const wt=o.getParameter(o.SCISSOR_BOX),ee=o.getParameter(o.VIEWPORT),_e=new nn().fromArray(wt),I=new nn().fromArray(ee);function ft(V,At,Ut,Vt){const yt=new Uint8Array(4),gt=o.createTexture();o.bindTexture(V,gt),o.texParameteri(V,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(V,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let Wt=0;Wt<Ut;Wt++)V===o.TEXTURE_3D||V===o.TEXTURE_2D_ARRAY?o.texImage3D(At,0,o.RGBA,1,1,Vt,0,o.RGBA,o.UNSIGNED_BYTE,yt):o.texImage2D(At+Wt,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,yt);return gt}const tt={};tt[o.TEXTURE_2D]=ft(o.TEXTURE_2D,o.TEXTURE_2D,1),tt[o.TEXTURE_CUBE_MAP]=ft(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),tt[o.TEXTURE_2D_ARRAY]=ft(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),tt[o.TEXTURE_3D]=ft(o.TEXTURE_3D,o.TEXTURE_3D,1,1),f.setClear(0,0,0,1),h.setClear(1),d.setClear(0),st(o.DEPTH_TEST),h.setFunc(tr),Qt(!1),Ot(Qp),st(o.CULL_FACE),Xe(ba);function st(V){v[V]!==!0&&(o.enable(V),v[V]=!0)}function Mt(V){v[V]!==!1&&(o.disable(V),v[V]=!1)}function Lt(V,At){return p[V]!==At?(o.bindFramebuffer(V,At),p[V]=At,V===o.DRAW_FRAMEBUFFER&&(p[o.FRAMEBUFFER]=At),V===o.FRAMEBUFFER&&(p[o.DRAW_FRAMEBUFFER]=At),!0):!1}function Rt(V,At){let Ut=M,Vt=!1;if(V){Ut=S.get(At),Ut===void 0&&(Ut=[],S.set(At,Ut));const yt=V.textures;if(Ut.length!==yt.length||Ut[0]!==o.COLOR_ATTACHMENT0){for(let gt=0,Wt=yt.length;gt<Wt;gt++)Ut[gt]=o.COLOR_ATTACHMENT0+gt;Ut.length=yt.length,Vt=!0}}else Ut[0]!==o.BACK&&(Ut[0]=o.BACK,Vt=!0);Vt&&o.drawBuffers(Ut)}function Et(V){return b!==V?(o.useProgram(V),b=V,!0):!1}const qt={[cs]:o.FUNC_ADD,[ix]:o.FUNC_SUBTRACT,[ax]:o.FUNC_REVERSE_SUBTRACT};qt[sx]=o.MIN,qt[rx]=o.MAX;const O={[ox]:o.ZERO,[lx]:o.ONE,[ux]:o.SRC_COLOR,[Lc]:o.SRC_ALPHA,[mx]:o.SRC_ALPHA_SATURATE,[dx]:o.DST_COLOR,[fx]:o.DST_ALPHA,[cx]:o.ONE_MINUS_SRC_COLOR,[Oc]:o.ONE_MINUS_SRC_ALPHA,[px]:o.ONE_MINUS_DST_COLOR,[hx]:o.ONE_MINUS_DST_ALPHA,[_x]:o.CONSTANT_COLOR,[gx]:o.ONE_MINUS_CONSTANT_COLOR,[vx]:o.CONSTANT_ALPHA,[Sx]:o.ONE_MINUS_CONSTANT_ALPHA};function Xe(V,At,Ut,Vt,yt,gt,Wt,ue,ke,Ee){if(V===ba){R===!0&&(Mt(o.BLEND),R=!1);return}if(R===!1&&(st(o.BLEND),R=!0),V!==nx){if(V!==y||Ee!==D){if((x!==cs||C!==cs)&&(o.blendEquation(o.FUNC_ADD),x=cs,C=cs),Ee)switch(V){case $s:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case $p:o.blendFunc(o.ONE,o.ONE);break;case tm:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case em:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case $s:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case $p:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case tm:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case em:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}P=null,L=null,G=null,B=null,z.set(0,0,0),q=0,y=V,D=Ee}return}yt=yt||At,gt=gt||Ut,Wt=Wt||Vt,(At!==x||yt!==C)&&(o.blendEquationSeparate(qt[At],qt[yt]),x=At,C=yt),(Ut!==P||Vt!==L||gt!==G||Wt!==B)&&(o.blendFuncSeparate(O[Ut],O[Vt],O[gt],O[Wt]),P=Ut,L=Vt,G=gt,B=Wt),(ue.equals(z)===!1||ke!==q)&&(o.blendColor(ue.r,ue.g,ue.b,ke),z.copy(ue),q=ke),y=V,D=!1}function re(V,At){V.side===ta?Mt(o.CULL_FACE):st(o.CULL_FACE);let Ut=V.side===Yn;At&&(Ut=!Ut),Qt(Ut),V.blending===$s&&V.transparent===!1?Xe(ba):Xe(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),h.setFunc(V.depthFunc),h.setTest(V.depthTest),h.setMask(V.depthWrite),f.setMask(V.colorWrite);const Vt=V.stencilWrite;d.setTest(Vt),Vt&&(d.setMask(V.stencilWriteMask),d.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),d.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),Ht(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?st(o.SAMPLE_ALPHA_TO_COVERAGE):Mt(o.SAMPLE_ALPHA_TO_COVERAGE)}function Qt(V){w!==V&&(V?o.frontFace(o.CW):o.frontFace(o.CCW),w=V)}function Ot(V){V!==$S?(st(o.CULL_FACE),V!==X&&(V===Qp?o.cullFace(o.BACK):V===tx?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Mt(o.CULL_FACE),X=V}function ae(V){V!==rt&&(F&&o.lineWidth(V),rt=V)}function Ht(V,At,Ut){V?(st(o.POLYGON_OFFSET_FILL),(ct!==At||K!==Ut)&&(o.polygonOffset(At,Ut),ct=At,K=Ut)):Mt(o.POLYGON_OFFSET_FILL)}function le(V){V?st(o.SCISSOR_TEST):Mt(o.SCISSOR_TEST)}function qe(V){V===void 0&&(V=o.TEXTURE0+it-1),_t!==V&&(o.activeTexture(V),_t=V)}function je(V,At,Ut){Ut===void 0&&(_t===null?Ut=o.TEXTURE0+it-1:Ut=_t);let Vt=vt[Ut];Vt===void 0&&(Vt={type:void 0,texture:void 0},vt[Ut]=Vt),(Vt.type!==V||Vt.texture!==At)&&(_t!==Ut&&(o.activeTexture(Ut),_t=Ut),o.bindTexture(V,At||tt[V]),Vt.type=V,Vt.texture=At)}function U(){const V=vt[_t];V!==void 0&&V.type!==void 0&&(o.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function T(){try{o.compressedTexImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function nt(){try{o.compressedTexImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function pt(){try{o.texSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function St(){try{o.texSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ht(){try{o.compressedTexSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Xt(){try{o.compressedTexSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ct(){try{o.texStorage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function jt(){try{o.texStorage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Kt(){try{o.texImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function bt(){try{o.texImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function zt(V){_e.equals(V)===!1&&(o.scissor(V.x,V.y,V.z,V.w),_e.copy(V))}function ie(V){I.equals(V)===!1&&(o.viewport(V.x,V.y,V.z,V.w),I.copy(V))}function Zt(V,At){let Ut=m.get(At);Ut===void 0&&(Ut=new WeakMap,m.set(At,Ut));let Vt=Ut.get(V);Vt===void 0&&(Vt=o.getUniformBlockIndex(At,V.name),Ut.set(V,Vt))}function It(V,At){const Vt=m.get(At).get(V);g.get(At)!==Vt&&(o.uniformBlockBinding(At,Vt,V.__bindingPointIndex),g.set(At,Vt))}function fe(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),h.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),v={},_t=null,vt={},p={},S=new WeakMap,M=[],b=null,R=!1,y=null,x=null,P=null,L=null,C=null,G=null,B=null,z=new Re(0,0,0),q=0,D=!1,w=null,X=null,rt=null,ct=null,K=null,_e.set(0,0,o.canvas.width,o.canvas.height),I.set(0,0,o.canvas.width,o.canvas.height),f.reset(),h.reset(),d.reset()}return{buffers:{color:f,depth:h,stencil:d},enable:st,disable:Mt,bindFramebuffer:Lt,drawBuffers:Rt,useProgram:Et,setBlending:Xe,setMaterial:re,setFlipSided:Qt,setCullFace:Ot,setLineWidth:ae,setPolygonOffset:Ht,setScissorTest:le,activeTexture:qe,bindTexture:je,unbindTexture:U,compressedTexImage2D:T,compressedTexImage3D:nt,texImage2D:Kt,texImage3D:bt,updateUBOMapping:Zt,uniformBlockBinding:It,texStorage2D:Ct,texStorage3D:jt,texSubImage2D:pt,texSubImage3D:St,compressedTexSubImage2D:ht,compressedTexSubImage3D:Xt,scissor:zt,viewport:ie,reset:fe}}function Pb(o,e,i,r,u,f,h){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,g=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new ce,v=new WeakMap;let p;const S=new WeakMap;let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(U,T){return M?new OffscreenCanvas(U,T):Dl("canvas")}function R(U,T,nt){let pt=1;const St=je(U);if((St.width>nt||St.height>nt)&&(pt=nt/Math.max(St.width,St.height)),pt<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){const ht=Math.floor(pt*St.width),Xt=Math.floor(pt*St.height);p===void 0&&(p=b(ht,Xt));const Ct=T?b(ht,Xt):p;return Ct.width=ht,Ct.height=Xt,Ct.getContext("2d").drawImage(U,0,0,ht,Xt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+St.width+"x"+St.height+") to ("+ht+"x"+Xt+")."),Ct}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+St.width+"x"+St.height+")."),U;return U}function y(U){return U.generateMipmaps}function x(U){o.generateMipmap(U)}function P(U){return U.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?o.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function L(U,T,nt,pt,St=!1){if(U!==null){if(o[U]!==void 0)return o[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let ht=T;if(T===o.RED&&(nt===o.FLOAT&&(ht=o.R32F),nt===o.HALF_FLOAT&&(ht=o.R16F),nt===o.UNSIGNED_BYTE&&(ht=o.R8)),T===o.RED_INTEGER&&(nt===o.UNSIGNED_BYTE&&(ht=o.R8UI),nt===o.UNSIGNED_SHORT&&(ht=o.R16UI),nt===o.UNSIGNED_INT&&(ht=o.R32UI),nt===o.BYTE&&(ht=o.R8I),nt===o.SHORT&&(ht=o.R16I),nt===o.INT&&(ht=o.R32I)),T===o.RG&&(nt===o.FLOAT&&(ht=o.RG32F),nt===o.HALF_FLOAT&&(ht=o.RG16F),nt===o.UNSIGNED_BYTE&&(ht=o.RG8)),T===o.RG_INTEGER&&(nt===o.UNSIGNED_BYTE&&(ht=o.RG8UI),nt===o.UNSIGNED_SHORT&&(ht=o.RG16UI),nt===o.UNSIGNED_INT&&(ht=o.RG32UI),nt===o.BYTE&&(ht=o.RG8I),nt===o.SHORT&&(ht=o.RG16I),nt===o.INT&&(ht=o.RG32I)),T===o.RGB_INTEGER&&(nt===o.UNSIGNED_BYTE&&(ht=o.RGB8UI),nt===o.UNSIGNED_SHORT&&(ht=o.RGB16UI),nt===o.UNSIGNED_INT&&(ht=o.RGB32UI),nt===o.BYTE&&(ht=o.RGB8I),nt===o.SHORT&&(ht=o.RGB16I),nt===o.INT&&(ht=o.RGB32I)),T===o.RGBA_INTEGER&&(nt===o.UNSIGNED_BYTE&&(ht=o.RGBA8UI),nt===o.UNSIGNED_SHORT&&(ht=o.RGBA16UI),nt===o.UNSIGNED_INT&&(ht=o.RGBA32UI),nt===o.BYTE&&(ht=o.RGBA8I),nt===o.SHORT&&(ht=o.RGBA16I),nt===o.INT&&(ht=o.RGBA32I)),T===o.RGB&&(nt===o.UNSIGNED_INT_5_9_9_9_REV&&(ht=o.RGB9_E5),nt===o.UNSIGNED_INT_10F_11F_11F_REV&&(ht=o.R11F_G11F_B10F)),T===o.RGBA){const Xt=St?Cl:Ce.getTransfer(pt);nt===o.FLOAT&&(ht=o.RGBA32F),nt===o.HALF_FLOAT&&(ht=o.RGBA16F),nt===o.UNSIGNED_BYTE&&(ht=Xt===Ge?o.SRGB8_ALPHA8:o.RGBA8),nt===o.UNSIGNED_SHORT_4_4_4_4&&(ht=o.RGBA4),nt===o.UNSIGNED_SHORT_5_5_5_1&&(ht=o.RGB5_A1)}return(ht===o.R16F||ht===o.R32F||ht===o.RG16F||ht===o.RG32F||ht===o.RGBA16F||ht===o.RGBA32F)&&e.get("EXT_color_buffer_float"),ht}function C(U,T){let nt;return U?T===null||T===ds||T===vo?nt=o.DEPTH24_STENCIL8:T===ea?nt=o.DEPTH32F_STENCIL8:T===_o&&(nt=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===ds||T===vo?nt=o.DEPTH_COMPONENT24:T===ea?nt=o.DEPTH_COMPONENT32F:T===_o&&(nt=o.DEPTH_COMPONENT16),nt}function G(U,T){return y(U)===!0||U.isFramebufferTexture&&U.minFilter!==yi&&U.minFilter!==Oi?Math.log2(Math.max(T.width,T.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?T.mipmaps.length:1}function B(U){const T=U.target;T.removeEventListener("dispose",B),q(T),T.isVideoTexture&&v.delete(T)}function z(U){const T=U.target;T.removeEventListener("dispose",z),w(T)}function q(U){const T=r.get(U);if(T.__webglInit===void 0)return;const nt=U.source,pt=S.get(nt);if(pt){const St=pt[T.__cacheKey];St.usedTimes--,St.usedTimes===0&&D(U),Object.keys(pt).length===0&&S.delete(nt)}r.remove(U)}function D(U){const T=r.get(U);o.deleteTexture(T.__webglTexture);const nt=U.source,pt=S.get(nt);delete pt[T.__cacheKey],h.memory.textures--}function w(U){const T=r.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),r.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let pt=0;pt<6;pt++){if(Array.isArray(T.__webglFramebuffer[pt]))for(let St=0;St<T.__webglFramebuffer[pt].length;St++)o.deleteFramebuffer(T.__webglFramebuffer[pt][St]);else o.deleteFramebuffer(T.__webglFramebuffer[pt]);T.__webglDepthbuffer&&o.deleteRenderbuffer(T.__webglDepthbuffer[pt])}else{if(Array.isArray(T.__webglFramebuffer))for(let pt=0;pt<T.__webglFramebuffer.length;pt++)o.deleteFramebuffer(T.__webglFramebuffer[pt]);else o.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&o.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&o.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let pt=0;pt<T.__webglColorRenderbuffer.length;pt++)T.__webglColorRenderbuffer[pt]&&o.deleteRenderbuffer(T.__webglColorRenderbuffer[pt]);T.__webglDepthRenderbuffer&&o.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const nt=U.textures;for(let pt=0,St=nt.length;pt<St;pt++){const ht=r.get(nt[pt]);ht.__webglTexture&&(o.deleteTexture(ht.__webglTexture),h.memory.textures--),r.remove(nt[pt])}r.remove(U)}let X=0;function rt(){X=0}function ct(){const U=X;return U>=u.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+u.maxTextures),X+=1,U}function K(U){const T=[];return T.push(U.wrapS),T.push(U.wrapT),T.push(U.wrapR||0),T.push(U.magFilter),T.push(U.minFilter),T.push(U.anisotropy),T.push(U.internalFormat),T.push(U.format),T.push(U.type),T.push(U.generateMipmaps),T.push(U.premultiplyAlpha),T.push(U.flipY),T.push(U.unpackAlignment),T.push(U.colorSpace),T.join()}function it(U,T){const nt=r.get(U);if(U.isVideoTexture&&le(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&nt.__version!==U.version){const pt=U.image;if(pt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(pt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{tt(nt,U,T);return}}else U.isExternalTexture&&(nt.__webglTexture=U.sourceTexture?U.sourceTexture:null);i.bindTexture(o.TEXTURE_2D,nt.__webglTexture,o.TEXTURE0+T)}function F(U,T){const nt=r.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&nt.__version!==U.version){tt(nt,U,T);return}i.bindTexture(o.TEXTURE_2D_ARRAY,nt.__webglTexture,o.TEXTURE0+T)}function ot(U,T){const nt=r.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&nt.__version!==U.version){tt(nt,U,T);return}i.bindTexture(o.TEXTURE_3D,nt.__webglTexture,o.TEXTURE0+T)}function k(U,T){const nt=r.get(U);if(U.version>0&&nt.__version!==U.version){st(nt,U,T);return}i.bindTexture(o.TEXTURE_CUBE_MAP,nt.__webglTexture,o.TEXTURE0+T)}const _t={[mo]:o.REPEAT,[fs]:o.CLAMP_TO_EDGE,[kc]:o.MIRRORED_REPEAT},vt={[yi]:o.NEAREST,[wx]:o.NEAREST_MIPMAP_NEAREST,[El]:o.NEAREST_MIPMAP_LINEAR,[Oi]:o.LINEAR,[Yc]:o.LINEAR_MIPMAP_NEAREST,[hs]:o.LINEAR_MIPMAP_LINEAR},wt={[Lx]:o.NEVER,[Fx]:o.ALWAYS,[Ox]:o.LESS,[pm]:o.LEQUAL,[Px]:o.EQUAL,[Bx]:o.GEQUAL,[zx]:o.GREATER,[Ix]:o.NOTEQUAL};function ee(U,T){if(T.type===ea&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Oi||T.magFilter===Yc||T.magFilter===El||T.magFilter===hs||T.minFilter===Oi||T.minFilter===Yc||T.minFilter===El||T.minFilter===hs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(U,o.TEXTURE_WRAP_S,_t[T.wrapS]),o.texParameteri(U,o.TEXTURE_WRAP_T,_t[T.wrapT]),(U===o.TEXTURE_3D||U===o.TEXTURE_2D_ARRAY)&&o.texParameteri(U,o.TEXTURE_WRAP_R,_t[T.wrapR]),o.texParameteri(U,o.TEXTURE_MAG_FILTER,vt[T.magFilter]),o.texParameteri(U,o.TEXTURE_MIN_FILTER,vt[T.minFilter]),T.compareFunction&&(o.texParameteri(U,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(U,o.TEXTURE_COMPARE_FUNC,wt[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===yi||T.minFilter!==El&&T.minFilter!==hs||T.type===ea&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||r.get(T).__currentAnisotropy){const nt=e.get("EXT_texture_filter_anisotropic");o.texParameterf(U,nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,u.getMaxAnisotropy())),r.get(T).__currentAnisotropy=T.anisotropy}}}function _e(U,T){let nt=!1;U.__webglInit===void 0&&(U.__webglInit=!0,T.addEventListener("dispose",B));const pt=T.source;let St=S.get(pt);St===void 0&&(St={},S.set(pt,St));const ht=K(T);if(ht!==U.__cacheKey){St[ht]===void 0&&(St[ht]={texture:o.createTexture(),usedTimes:0},h.memory.textures++,nt=!0),St[ht].usedTimes++;const Xt=St[U.__cacheKey];Xt!==void 0&&(St[U.__cacheKey].usedTimes--,Xt.usedTimes===0&&D(T)),U.__cacheKey=ht,U.__webglTexture=St[ht].texture}return nt}function I(U,T,nt){return Math.floor(Math.floor(U/nt)/T)}function ft(U,T,nt,pt){const ht=U.updateRanges;if(ht.length===0)i.texSubImage2D(o.TEXTURE_2D,0,0,0,T.width,T.height,nt,pt,T.data);else{ht.sort((bt,zt)=>bt.start-zt.start);let Xt=0;for(let bt=1;bt<ht.length;bt++){const zt=ht[Xt],ie=ht[bt],Zt=zt.start+zt.count,It=I(ie.start,T.width,4),fe=I(zt.start,T.width,4);ie.start<=Zt+1&&It===fe&&I(ie.start+ie.count-1,T.width,4)===It?zt.count=Math.max(zt.count,ie.start+ie.count-zt.start):(++Xt,ht[Xt]=ie)}ht.length=Xt+1;const Ct=o.getParameter(o.UNPACK_ROW_LENGTH),jt=o.getParameter(o.UNPACK_SKIP_PIXELS),Kt=o.getParameter(o.UNPACK_SKIP_ROWS);o.pixelStorei(o.UNPACK_ROW_LENGTH,T.width);for(let bt=0,zt=ht.length;bt<zt;bt++){const ie=ht[bt],Zt=Math.floor(ie.start/4),It=Math.ceil(ie.count/4),fe=Zt%T.width,V=Math.floor(Zt/T.width),At=It,Ut=1;o.pixelStorei(o.UNPACK_SKIP_PIXELS,fe),o.pixelStorei(o.UNPACK_SKIP_ROWS,V),i.texSubImage2D(o.TEXTURE_2D,0,fe,V,At,Ut,nt,pt,T.data)}U.clearUpdateRanges(),o.pixelStorei(o.UNPACK_ROW_LENGTH,Ct),o.pixelStorei(o.UNPACK_SKIP_PIXELS,jt),o.pixelStorei(o.UNPACK_SKIP_ROWS,Kt)}}function tt(U,T,nt){let pt=o.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(pt=o.TEXTURE_2D_ARRAY),T.isData3DTexture&&(pt=o.TEXTURE_3D);const St=_e(U,T),ht=T.source;i.bindTexture(pt,U.__webglTexture,o.TEXTURE0+nt);const Xt=r.get(ht);if(ht.version!==Xt.__version||St===!0){i.activeTexture(o.TEXTURE0+nt);const Ct=Ce.getPrimaries(Ce.workingColorSpace),jt=T.colorSpace===Ra?null:Ce.getPrimaries(T.colorSpace),Kt=T.colorSpace===Ra||Ct===jt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,T.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,T.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt);let bt=R(T.image,!1,u.maxTextureSize);bt=qe(T,bt);const zt=f.convert(T.format,T.colorSpace),ie=f.convert(T.type);let Zt=L(T.internalFormat,zt,ie,T.colorSpace,T.isVideoTexture);ee(pt,T);let It;const fe=T.mipmaps,V=T.isVideoTexture!==!0,At=Xt.__version===void 0||St===!0,Ut=ht.dataReady,Vt=G(T,bt);if(T.isDepthTexture)Zt=C(T.format===xo,T.type),At&&(V?i.texStorage2D(o.TEXTURE_2D,1,Zt,bt.width,bt.height):i.texImage2D(o.TEXTURE_2D,0,Zt,bt.width,bt.height,0,zt,ie,null));else if(T.isDataTexture)if(fe.length>0){V&&At&&i.texStorage2D(o.TEXTURE_2D,Vt,Zt,fe[0].width,fe[0].height);for(let yt=0,gt=fe.length;yt<gt;yt++)It=fe[yt],V?Ut&&i.texSubImage2D(o.TEXTURE_2D,yt,0,0,It.width,It.height,zt,ie,It.data):i.texImage2D(o.TEXTURE_2D,yt,Zt,It.width,It.height,0,zt,ie,It.data);T.generateMipmaps=!1}else V?(At&&i.texStorage2D(o.TEXTURE_2D,Vt,Zt,bt.width,bt.height),Ut&&ft(T,bt,zt,ie)):i.texImage2D(o.TEXTURE_2D,0,Zt,bt.width,bt.height,0,zt,ie,bt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){V&&At&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Vt,Zt,fe[0].width,fe[0].height,bt.depth);for(let yt=0,gt=fe.length;yt<gt;yt++)if(It=fe[yt],T.format!==Mi)if(zt!==null)if(V){if(Ut)if(T.layerUpdates.size>0){const Wt=t_(It.width,It.height,T.format,T.type);for(const ue of T.layerUpdates){const ke=It.data.subarray(ue*Wt/It.data.BYTES_PER_ELEMENT,(ue+1)*Wt/It.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,yt,0,0,ue,It.width,It.height,1,zt,ke)}T.clearLayerUpdates()}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,yt,0,0,0,It.width,It.height,bt.depth,zt,It.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,yt,Zt,It.width,It.height,bt.depth,0,It.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else V?Ut&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,yt,0,0,0,It.width,It.height,bt.depth,zt,ie,It.data):i.texImage3D(o.TEXTURE_2D_ARRAY,yt,Zt,It.width,It.height,bt.depth,0,zt,ie,It.data)}else{V&&At&&i.texStorage2D(o.TEXTURE_2D,Vt,Zt,fe[0].width,fe[0].height);for(let yt=0,gt=fe.length;yt<gt;yt++)It=fe[yt],T.format!==Mi?zt!==null?V?Ut&&i.compressedTexSubImage2D(o.TEXTURE_2D,yt,0,0,It.width,It.height,zt,It.data):i.compressedTexImage2D(o.TEXTURE_2D,yt,Zt,It.width,It.height,0,It.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):V?Ut&&i.texSubImage2D(o.TEXTURE_2D,yt,0,0,It.width,It.height,zt,ie,It.data):i.texImage2D(o.TEXTURE_2D,yt,Zt,It.width,It.height,0,zt,ie,It.data)}else if(T.isDataArrayTexture)if(V){if(At&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Vt,Zt,bt.width,bt.height,bt.depth),Ut)if(T.layerUpdates.size>0){const yt=t_(bt.width,bt.height,T.format,T.type);for(const gt of T.layerUpdates){const Wt=bt.data.subarray(gt*yt/bt.data.BYTES_PER_ELEMENT,(gt+1)*yt/bt.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,gt,bt.width,bt.height,1,zt,ie,Wt)}T.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,bt.width,bt.height,bt.depth,zt,ie,bt.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,Zt,bt.width,bt.height,bt.depth,0,zt,ie,bt.data);else if(T.isData3DTexture)V?(At&&i.texStorage3D(o.TEXTURE_3D,Vt,Zt,bt.width,bt.height,bt.depth),Ut&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,bt.width,bt.height,bt.depth,zt,ie,bt.data)):i.texImage3D(o.TEXTURE_3D,0,Zt,bt.width,bt.height,bt.depth,0,zt,ie,bt.data);else if(T.isFramebufferTexture){if(At)if(V)i.texStorage2D(o.TEXTURE_2D,Vt,Zt,bt.width,bt.height);else{let yt=bt.width,gt=bt.height;for(let Wt=0;Wt<Vt;Wt++)i.texImage2D(o.TEXTURE_2D,Wt,Zt,yt,gt,0,zt,ie,null),yt>>=1,gt>>=1}}else if(fe.length>0){if(V&&At){const yt=je(fe[0]);i.texStorage2D(o.TEXTURE_2D,Vt,Zt,yt.width,yt.height)}for(let yt=0,gt=fe.length;yt<gt;yt++)It=fe[yt],V?Ut&&i.texSubImage2D(o.TEXTURE_2D,yt,0,0,zt,ie,It):i.texImage2D(o.TEXTURE_2D,yt,Zt,zt,ie,It);T.generateMipmaps=!1}else if(V){if(At){const yt=je(bt);i.texStorage2D(o.TEXTURE_2D,Vt,Zt,yt.width,yt.height)}Ut&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,zt,ie,bt)}else i.texImage2D(o.TEXTURE_2D,0,Zt,zt,ie,bt);y(T)&&x(pt),Xt.__version=ht.version,T.onUpdate&&T.onUpdate(T)}U.__version=T.version}function st(U,T,nt){if(T.image.length!==6)return;const pt=_e(U,T),St=T.source;i.bindTexture(o.TEXTURE_CUBE_MAP,U.__webglTexture,o.TEXTURE0+nt);const ht=r.get(St);if(St.version!==ht.__version||pt===!0){i.activeTexture(o.TEXTURE0+nt);const Xt=Ce.getPrimaries(Ce.workingColorSpace),Ct=T.colorSpace===Ra?null:Ce.getPrimaries(T.colorSpace),jt=T.colorSpace===Ra||Xt===Ct?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,T.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,T.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,jt);const Kt=T.isCompressedTexture||T.image[0].isCompressedTexture,bt=T.image[0]&&T.image[0].isDataTexture,zt=[];for(let gt=0;gt<6;gt++)!Kt&&!bt?zt[gt]=R(T.image[gt],!0,u.maxCubemapSize):zt[gt]=bt?T.image[gt].image:T.image[gt],zt[gt]=qe(T,zt[gt]);const ie=zt[0],Zt=f.convert(T.format,T.colorSpace),It=f.convert(T.type),fe=L(T.internalFormat,Zt,It,T.colorSpace),V=T.isVideoTexture!==!0,At=ht.__version===void 0||pt===!0,Ut=St.dataReady;let Vt=G(T,ie);ee(o.TEXTURE_CUBE_MAP,T);let yt;if(Kt){V&&At&&i.texStorage2D(o.TEXTURE_CUBE_MAP,Vt,fe,ie.width,ie.height);for(let gt=0;gt<6;gt++){yt=zt[gt].mipmaps;for(let Wt=0;Wt<yt.length;Wt++){const ue=yt[Wt];T.format!==Mi?Zt!==null?V?Ut&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Wt,0,0,ue.width,ue.height,Zt,ue.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Wt,fe,ue.width,ue.height,0,ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):V?Ut&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Wt,0,0,ue.width,ue.height,Zt,It,ue.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Wt,fe,ue.width,ue.height,0,Zt,It,ue.data)}}}else{if(yt=T.mipmaps,V&&At){yt.length>0&&Vt++;const gt=je(zt[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,Vt,fe,gt.width,gt.height)}for(let gt=0;gt<6;gt++)if(bt){V?Ut&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,zt[gt].width,zt[gt].height,Zt,It,zt[gt].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,fe,zt[gt].width,zt[gt].height,0,Zt,It,zt[gt].data);for(let Wt=0;Wt<yt.length;Wt++){const ke=yt[Wt].image[gt].image;V?Ut&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Wt+1,0,0,ke.width,ke.height,Zt,It,ke.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Wt+1,fe,ke.width,ke.height,0,Zt,It,ke.data)}}else{V?Ut&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,Zt,It,zt[gt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,fe,Zt,It,zt[gt]);for(let Wt=0;Wt<yt.length;Wt++){const ue=yt[Wt];V?Ut&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Wt+1,0,0,Zt,It,ue.image[gt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Wt+1,fe,Zt,It,ue.image[gt])}}}y(T)&&x(o.TEXTURE_CUBE_MAP),ht.__version=St.version,T.onUpdate&&T.onUpdate(T)}U.__version=T.version}function Mt(U,T,nt,pt,St,ht){const Xt=f.convert(nt.format,nt.colorSpace),Ct=f.convert(nt.type),jt=L(nt.internalFormat,Xt,Ct,nt.colorSpace),Kt=r.get(T),bt=r.get(nt);if(bt.__renderTarget=T,!Kt.__hasExternalTextures){const zt=Math.max(1,T.width>>ht),ie=Math.max(1,T.height>>ht);St===o.TEXTURE_3D||St===o.TEXTURE_2D_ARRAY?i.texImage3D(St,ht,jt,zt,ie,T.depth,0,Xt,Ct,null):i.texImage2D(St,ht,jt,zt,ie,0,Xt,Ct,null)}i.bindFramebuffer(o.FRAMEBUFFER,U),Ht(T)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,pt,St,bt.__webglTexture,0,ae(T)):(St===o.TEXTURE_2D||St>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&St<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,pt,St,bt.__webglTexture,ht),i.bindFramebuffer(o.FRAMEBUFFER,null)}function Lt(U,T,nt){if(o.bindRenderbuffer(o.RENDERBUFFER,U),T.depthBuffer){const pt=T.depthTexture,St=pt&&pt.isDepthTexture?pt.type:null,ht=C(T.stencilBuffer,St),Xt=T.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Ct=ae(T);Ht(T)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Ct,ht,T.width,T.height):nt?o.renderbufferStorageMultisample(o.RENDERBUFFER,Ct,ht,T.width,T.height):o.renderbufferStorage(o.RENDERBUFFER,ht,T.width,T.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Xt,o.RENDERBUFFER,U)}else{const pt=T.textures;for(let St=0;St<pt.length;St++){const ht=pt[St],Xt=f.convert(ht.format,ht.colorSpace),Ct=f.convert(ht.type),jt=L(ht.internalFormat,Xt,Ct,ht.colorSpace),Kt=ae(T);nt&&Ht(T)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,Kt,jt,T.width,T.height):Ht(T)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Kt,jt,T.width,T.height):o.renderbufferStorage(o.RENDERBUFFER,jt,T.width,T.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Rt(U,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(o.FRAMEBUFFER,U),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const pt=r.get(T.depthTexture);pt.__renderTarget=T,(!pt.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),it(T.depthTexture,0);const St=pt.__webglTexture,ht=ae(T);if(T.depthTexture.format===So)Ht(T)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,St,0,ht):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,St,0);else if(T.depthTexture.format===xo)Ht(T)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,St,0,ht):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,St,0);else throw new Error("Unknown depthTexture format")}function Et(U){const T=r.get(U),nt=U.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==U.depthTexture){const pt=U.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),pt){const St=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,pt.removeEventListener("dispose",St)};pt.addEventListener("dispose",St),T.__depthDisposeCallback=St}T.__boundDepthTexture=pt}if(U.depthTexture&&!T.__autoAllocateDepthBuffer){if(nt)throw new Error("target.depthTexture not supported in Cube render targets");const pt=U.texture.mipmaps;pt&&pt.length>0?Rt(T.__webglFramebuffer[0],U):Rt(T.__webglFramebuffer,U)}else if(nt){T.__webglDepthbuffer=[];for(let pt=0;pt<6;pt++)if(i.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer[pt]),T.__webglDepthbuffer[pt]===void 0)T.__webglDepthbuffer[pt]=o.createRenderbuffer(),Lt(T.__webglDepthbuffer[pt],U,!1);else{const St=U.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,ht=T.__webglDepthbuffer[pt];o.bindRenderbuffer(o.RENDERBUFFER,ht),o.framebufferRenderbuffer(o.FRAMEBUFFER,St,o.RENDERBUFFER,ht)}}else{const pt=U.texture.mipmaps;if(pt&&pt.length>0?i.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer[0]):i.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=o.createRenderbuffer(),Lt(T.__webglDepthbuffer,U,!1);else{const St=U.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,ht=T.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,ht),o.framebufferRenderbuffer(o.FRAMEBUFFER,St,o.RENDERBUFFER,ht)}}i.bindFramebuffer(o.FRAMEBUFFER,null)}function qt(U,T,nt){const pt=r.get(U);T!==void 0&&Mt(pt.__webglFramebuffer,U,U.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),nt!==void 0&&Et(U)}function O(U){const T=U.texture,nt=r.get(U),pt=r.get(T);U.addEventListener("dispose",z);const St=U.textures,ht=U.isWebGLCubeRenderTarget===!0,Xt=St.length>1;if(Xt||(pt.__webglTexture===void 0&&(pt.__webglTexture=o.createTexture()),pt.__version=T.version,h.memory.textures++),ht){nt.__webglFramebuffer=[];for(let Ct=0;Ct<6;Ct++)if(T.mipmaps&&T.mipmaps.length>0){nt.__webglFramebuffer[Ct]=[];for(let jt=0;jt<T.mipmaps.length;jt++)nt.__webglFramebuffer[Ct][jt]=o.createFramebuffer()}else nt.__webglFramebuffer[Ct]=o.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){nt.__webglFramebuffer=[];for(let Ct=0;Ct<T.mipmaps.length;Ct++)nt.__webglFramebuffer[Ct]=o.createFramebuffer()}else nt.__webglFramebuffer=o.createFramebuffer();if(Xt)for(let Ct=0,jt=St.length;Ct<jt;Ct++){const Kt=r.get(St[Ct]);Kt.__webglTexture===void 0&&(Kt.__webglTexture=o.createTexture(),h.memory.textures++)}if(U.samples>0&&Ht(U)===!1){nt.__webglMultisampledFramebuffer=o.createFramebuffer(),nt.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,nt.__webglMultisampledFramebuffer);for(let Ct=0;Ct<St.length;Ct++){const jt=St[Ct];nt.__webglColorRenderbuffer[Ct]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,nt.__webglColorRenderbuffer[Ct]);const Kt=f.convert(jt.format,jt.colorSpace),bt=f.convert(jt.type),zt=L(jt.internalFormat,Kt,bt,jt.colorSpace,U.isXRRenderTarget===!0),ie=ae(U);o.renderbufferStorageMultisample(o.RENDERBUFFER,ie,zt,U.width,U.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ct,o.RENDERBUFFER,nt.__webglColorRenderbuffer[Ct])}o.bindRenderbuffer(o.RENDERBUFFER,null),U.depthBuffer&&(nt.__webglDepthRenderbuffer=o.createRenderbuffer(),Lt(nt.__webglDepthRenderbuffer,U,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(ht){i.bindTexture(o.TEXTURE_CUBE_MAP,pt.__webglTexture),ee(o.TEXTURE_CUBE_MAP,T);for(let Ct=0;Ct<6;Ct++)if(T.mipmaps&&T.mipmaps.length>0)for(let jt=0;jt<T.mipmaps.length;jt++)Mt(nt.__webglFramebuffer[Ct][jt],U,T,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,jt);else Mt(nt.__webglFramebuffer[Ct],U,T,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0);y(T)&&x(o.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(Xt){for(let Ct=0,jt=St.length;Ct<jt;Ct++){const Kt=St[Ct],bt=r.get(Kt);let zt=o.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(zt=U.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(zt,bt.__webglTexture),ee(zt,Kt),Mt(nt.__webglFramebuffer,U,Kt,o.COLOR_ATTACHMENT0+Ct,zt,0),y(Kt)&&x(zt)}i.unbindTexture()}else{let Ct=o.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(Ct=U.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(Ct,pt.__webglTexture),ee(Ct,T),T.mipmaps&&T.mipmaps.length>0)for(let jt=0;jt<T.mipmaps.length;jt++)Mt(nt.__webglFramebuffer[jt],U,T,o.COLOR_ATTACHMENT0,Ct,jt);else Mt(nt.__webglFramebuffer,U,T,o.COLOR_ATTACHMENT0,Ct,0);y(T)&&x(Ct),i.unbindTexture()}U.depthBuffer&&Et(U)}function Xe(U){const T=U.textures;for(let nt=0,pt=T.length;nt<pt;nt++){const St=T[nt];if(y(St)){const ht=P(U),Xt=r.get(St).__webglTexture;i.bindTexture(ht,Xt),x(ht),i.unbindTexture()}}}const re=[],Qt=[];function Ot(U){if(U.samples>0){if(Ht(U)===!1){const T=U.textures,nt=U.width,pt=U.height;let St=o.COLOR_BUFFER_BIT;const ht=U.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Xt=r.get(U),Ct=T.length>1;if(Ct)for(let Kt=0;Kt<T.length;Kt++)i.bindFramebuffer(o.FRAMEBUFFER,Xt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Kt,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,Xt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Kt,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,Xt.__webglMultisampledFramebuffer);const jt=U.texture.mipmaps;jt&&jt.length>0?i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Xt.__webglFramebuffer[0]):i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Xt.__webglFramebuffer);for(let Kt=0;Kt<T.length;Kt++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(St|=o.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(St|=o.STENCIL_BUFFER_BIT)),Ct){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Xt.__webglColorRenderbuffer[Kt]);const bt=r.get(T[Kt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,bt,0)}o.blitFramebuffer(0,0,nt,pt,0,0,nt,pt,St,o.NEAREST),g===!0&&(re.length=0,Qt.length=0,re.push(o.COLOR_ATTACHMENT0+Kt),U.depthBuffer&&U.resolveDepthBuffer===!1&&(re.push(ht),Qt.push(ht),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,Qt)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,re))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Ct)for(let Kt=0;Kt<T.length;Kt++){i.bindFramebuffer(o.FRAMEBUFFER,Xt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Kt,o.RENDERBUFFER,Xt.__webglColorRenderbuffer[Kt]);const bt=r.get(T[Kt]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,Xt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Kt,o.TEXTURE_2D,bt,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Xt.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&g){const T=U.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[T])}}}function ae(U){return Math.min(u.maxSamples,U.samples)}function Ht(U){const T=r.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function le(U){const T=h.render.frame;v.get(U)!==T&&(v.set(U,T),U.update())}function qe(U,T){const nt=U.colorSpace,pt=U.format,St=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||nt!==ir&&nt!==Ra&&(Ce.getTransfer(nt)===Ge?(pt!==Mi||St!==Pi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",nt)),T}function je(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(m.width=U.naturalWidth||U.width,m.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(m.width=U.displayWidth,m.height=U.displayHeight):(m.width=U.width,m.height=U.height),m}this.allocateTextureUnit=ct,this.resetTextureUnits=rt,this.setTexture2D=it,this.setTexture2DArray=F,this.setTexture3D=ot,this.setTextureCube=k,this.rebindTextures=qt,this.setupRenderTarget=O,this.updateRenderTargetMipmap=Xe,this.updateMultisampleRenderTarget=Ot,this.setupDepthRenderbuffer=Et,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=Ht}function zb(o,e){function i(r,u=Ra){let f;const h=Ce.getTransfer(u);if(r===Pi)return o.UNSIGNED_BYTE;if(r===Wc)return o.UNSIGNED_SHORT_4_4_4_4;if(r===jc)return o.UNSIGNED_SHORT_5_5_5_1;if(r===rm)return o.UNSIGNED_INT_5_9_9_9_REV;if(r===om)return o.UNSIGNED_INT_10F_11F_11F_REV;if(r===am)return o.BYTE;if(r===sm)return o.SHORT;if(r===_o)return o.UNSIGNED_SHORT;if(r===qc)return o.INT;if(r===ds)return o.UNSIGNED_INT;if(r===ea)return o.FLOAT;if(r===go)return o.HALF_FLOAT;if(r===lm)return o.ALPHA;if(r===um)return o.RGB;if(r===Mi)return o.RGBA;if(r===So)return o.DEPTH_COMPONENT;if(r===xo)return o.DEPTH_STENCIL;if(r===cm)return o.RED;if(r===Zc)return o.RED_INTEGER;if(r===fm)return o.RG;if(r===Kc)return o.RG_INTEGER;if(r===Qc)return o.RGBA_INTEGER;if(r===Tl||r===bl||r===Al||r===Rl)if(h===Ge)if(f=e.get("WEBGL_compressed_texture_s3tc_srgb"),f!==null){if(r===Tl)return f.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===bl)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Al)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Rl)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(f=e.get("WEBGL_compressed_texture_s3tc"),f!==null){if(r===Tl)return f.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===bl)return f.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Al)return f.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Rl)return f.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Jc||r===$c||r===tf||r===ef)if(f=e.get("WEBGL_compressed_texture_pvrtc"),f!==null){if(r===Jc)return f.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===$c)return f.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===tf)return f.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===ef)return f.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===nf||r===af||r===sf)if(f=e.get("WEBGL_compressed_texture_etc"),f!==null){if(r===nf||r===af)return h===Ge?f.COMPRESSED_SRGB8_ETC2:f.COMPRESSED_RGB8_ETC2;if(r===sf)return h===Ge?f.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:f.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===rf||r===of||r===lf||r===uf||r===cf||r===ff||r===hf||r===df||r===pf||r===mf||r===_f||r===gf||r===vf||r===Sf)if(f=e.get("WEBGL_compressed_texture_astc"),f!==null){if(r===rf)return h===Ge?f.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:f.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===of)return h===Ge?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:f.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===lf)return h===Ge?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:f.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===uf)return h===Ge?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:f.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===cf)return h===Ge?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:f.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===ff)return h===Ge?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:f.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===hf)return h===Ge?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:f.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===df)return h===Ge?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:f.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===pf)return h===Ge?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:f.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===mf)return h===Ge?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:f.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===_f)return h===Ge?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:f.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===gf)return h===Ge?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:f.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===vf)return h===Ge?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:f.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Sf)return h===Ge?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:f.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===xf||r===yf||r===Mf)if(f=e.get("EXT_texture_compression_bptc"),f!==null){if(r===xf)return h===Ge?f.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:f.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===yf)return f.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Mf)return f.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Ef||r===Tf||r===bf||r===Af)if(f=e.get("EXT_texture_compression_rgtc"),f!==null){if(r===Ef)return f.COMPRESSED_RED_RGTC1_EXT;if(r===Tf)return f.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===bf)return f.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Af)return f.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===vo?o.UNSIGNED_INT_24_8:o[r]!==void 0?o[r]:null}return{convert:i}}const Ib=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Bb=`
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

}`;class Fb{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i){if(this.texture===null){const r=new qm(e.texture);(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,r=new La({vertexShader:Ib,fragmentShader:Bb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new Fi(new Zl(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Hb extends ps{constructor(e,i){super();const r=this;let u=null,f=1,h=null,d="local-floor",g=1,m=null,v=null,p=null,S=null,M=null,b=null;const R=typeof XRWebGLBinding<"u",y=new Fb,x={},P=i.getContextAttributes();let L=null,C=null;const G=[],B=[],z=new ce;let q=null;const D=new Ri;D.viewport=new nn;const w=new Ri;w.viewport=new nn;const X=[D,w],rt=new Fy;let ct=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let st=G[tt];return st===void 0&&(st=new Jf,G[tt]=st),st.getTargetRaySpace()},this.getControllerGrip=function(tt){let st=G[tt];return st===void 0&&(st=new Jf,G[tt]=st),st.getGripSpace()},this.getHand=function(tt){let st=G[tt];return st===void 0&&(st=new Jf,G[tt]=st),st.getHandSpace()};function it(tt){const st=B.indexOf(tt.inputSource);if(st===-1)return;const Mt=G[st];Mt!==void 0&&(Mt.update(tt.inputSource,tt.frame,m||h),Mt.dispatchEvent({type:tt.type,data:tt.inputSource}))}function F(){u.removeEventListener("select",it),u.removeEventListener("selectstart",it),u.removeEventListener("selectend",it),u.removeEventListener("squeeze",it),u.removeEventListener("squeezestart",it),u.removeEventListener("squeezeend",it),u.removeEventListener("end",F),u.removeEventListener("inputsourceschange",ot);for(let tt=0;tt<G.length;tt++){const st=B[tt];st!==null&&(B[tt]=null,G[tt].disconnect(st))}ct=null,K=null,y.reset();for(const tt in x)delete x[tt];e.setRenderTarget(L),M=null,S=null,p=null,u=null,C=null,ft.stop(),r.isPresenting=!1,e.setPixelRatio(q),e.setSize(z.width,z.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){f=tt,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){d=tt,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||h},this.setReferenceSpace=function(tt){m=tt},this.getBaseLayer=function(){return S!==null?S:M},this.getBinding=function(){return p===null&&R&&(p=new XRWebGLBinding(u,i)),p},this.getFrame=function(){return b},this.getSession=function(){return u},this.setSession=async function(tt){if(u=tt,u!==null){if(L=e.getRenderTarget(),u.addEventListener("select",it),u.addEventListener("selectstart",it),u.addEventListener("selectend",it),u.addEventListener("squeeze",it),u.addEventListener("squeezestart",it),u.addEventListener("squeezeend",it),u.addEventListener("end",F),u.addEventListener("inputsourceschange",ot),P.xrCompatible!==!0&&await i.makeXRCompatible(),q=e.getPixelRatio(),e.getSize(z),R&&"createProjectionLayer"in XRWebGLBinding.prototype){let Mt=null,Lt=null,Rt=null;P.depth&&(Rt=P.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,Mt=P.stencil?xo:So,Lt=P.stencil?vo:ds);const Et={colorFormat:i.RGBA8,depthFormat:Rt,scaleFactor:f};p=this.getBinding(),S=p.createProjectionLayer(Et),u.updateRenderState({layers:[S]}),e.setPixelRatio(1),e.setSize(S.textureWidth,S.textureHeight,!1),C=new _s(S.textureWidth,S.textureHeight,{format:Mi,type:Pi,depthTexture:new Ym(S.textureWidth,S.textureHeight,Lt,void 0,void 0,void 0,void 0,void 0,void 0,Mt),stencilBuffer:P.stencil,colorSpace:e.outputColorSpace,samples:P.antialias?4:0,resolveDepthBuffer:S.ignoreDepthValues===!1,resolveStencilBuffer:S.ignoreDepthValues===!1})}else{const Mt={antialias:P.antialias,alpha:!0,depth:P.depth,stencil:P.stencil,framebufferScaleFactor:f};M=new XRWebGLLayer(u,i,Mt),u.updateRenderState({baseLayer:M}),e.setPixelRatio(1),e.setSize(M.framebufferWidth,M.framebufferHeight,!1),C=new _s(M.framebufferWidth,M.framebufferHeight,{format:Mi,type:Pi,colorSpace:e.outputColorSpace,stencilBuffer:P.stencil,resolveDepthBuffer:M.ignoreDepthValues===!1,resolveStencilBuffer:M.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(g),m=null,h=await u.requestReferenceSpace(d),ft.setContext(u),ft.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(u!==null)return u.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function ot(tt){for(let st=0;st<tt.removed.length;st++){const Mt=tt.removed[st],Lt=B.indexOf(Mt);Lt>=0&&(B[Lt]=null,G[Lt].disconnect(Mt))}for(let st=0;st<tt.added.length;st++){const Mt=tt.added[st];let Lt=B.indexOf(Mt);if(Lt===-1){for(let Et=0;Et<G.length;Et++)if(Et>=B.length){B.push(Mt),Lt=Et;break}else if(B[Et]===null){B[Et]=Mt,Lt=Et;break}if(Lt===-1)break}const Rt=G[Lt];Rt&&Rt.connect(Mt)}}const k=new Q,_t=new Q;function vt(tt,st,Mt){k.setFromMatrixPosition(st.matrixWorld),_t.setFromMatrixPosition(Mt.matrixWorld);const Lt=k.distanceTo(_t),Rt=st.projectionMatrix.elements,Et=Mt.projectionMatrix.elements,qt=Rt[14]/(Rt[10]-1),O=Rt[14]/(Rt[10]+1),Xe=(Rt[9]+1)/Rt[5],re=(Rt[9]-1)/Rt[5],Qt=(Rt[8]-1)/Rt[0],Ot=(Et[8]+1)/Et[0],ae=qt*Qt,Ht=qt*Ot,le=Lt/(-Qt+Ot),qe=le*-Qt;if(st.matrixWorld.decompose(tt.position,tt.quaternion,tt.scale),tt.translateX(qe),tt.translateZ(le),tt.matrixWorld.compose(tt.position,tt.quaternion,tt.scale),tt.matrixWorldInverse.copy(tt.matrixWorld).invert(),Rt[10]===-1)tt.projectionMatrix.copy(st.projectionMatrix),tt.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{const je=qt+le,U=O+le,T=ae-qe,nt=Ht+(Lt-qe),pt=Xe*O/U*je,St=re*O/U*je;tt.projectionMatrix.makePerspective(T,nt,pt,St,je,U),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert()}}function wt(tt,st){st===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(st.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(u===null)return;let st=tt.near,Mt=tt.far;y.texture!==null&&(y.depthNear>0&&(st=y.depthNear),y.depthFar>0&&(Mt=y.depthFar)),rt.near=w.near=D.near=st,rt.far=w.far=D.far=Mt,(ct!==rt.near||K!==rt.far)&&(u.updateRenderState({depthNear:rt.near,depthFar:rt.far}),ct=rt.near,K=rt.far),rt.layers.mask=tt.layers.mask|6,D.layers.mask=rt.layers.mask&3,w.layers.mask=rt.layers.mask&5;const Lt=tt.parent,Rt=rt.cameras;wt(rt,Lt);for(let Et=0;Et<Rt.length;Et++)wt(Rt[Et],Lt);Rt.length===2?vt(rt,D,w):rt.projectionMatrix.copy(D.projectionMatrix),ee(tt,rt,Lt)};function ee(tt,st,Mt){Mt===null?tt.matrix.copy(st.matrixWorld):(tt.matrix.copy(Mt.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(st.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(st.projectionMatrix),tt.projectionMatrixInverse.copy(st.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=Mo*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return rt},this.getFoveation=function(){if(!(S===null&&M===null))return g},this.setFoveation=function(tt){g=tt,S!==null&&(S.fixedFoveation=tt),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=tt)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(rt)},this.getCameraTexture=function(tt){return x[tt]};let _e=null;function I(tt,st){if(v=st.getViewerPose(m||h),b=st,v!==null){const Mt=v.views;M!==null&&(e.setRenderTargetFramebuffer(C,M.framebuffer),e.setRenderTarget(C));let Lt=!1;Mt.length!==rt.cameras.length&&(rt.cameras.length=0,Lt=!0);for(let O=0;O<Mt.length;O++){const Xe=Mt[O];let re=null;if(M!==null)re=M.getViewport(Xe);else{const Ot=p.getViewSubImage(S,Xe);re=Ot.viewport,O===0&&(e.setRenderTargetTextures(C,Ot.colorTexture,Ot.depthStencilTexture),e.setRenderTarget(C))}let Qt=X[O];Qt===void 0&&(Qt=new Ri,Qt.layers.enable(O),Qt.viewport=new nn,X[O]=Qt),Qt.matrix.fromArray(Xe.transform.matrix),Qt.matrix.decompose(Qt.position,Qt.quaternion,Qt.scale),Qt.projectionMatrix.fromArray(Xe.projectionMatrix),Qt.projectionMatrixInverse.copy(Qt.projectionMatrix).invert(),Qt.viewport.set(re.x,re.y,re.width,re.height),O===0&&(rt.matrix.copy(Qt.matrix),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale)),Lt===!0&&rt.cameras.push(Qt)}const Rt=u.enabledFeatures;if(Rt&&Rt.includes("depth-sensing")&&u.depthUsage=="gpu-optimized"&&R){p=r.getBinding();const O=p.getDepthInformation(Mt[0]);O&&O.isValid&&O.texture&&y.init(O,u.renderState)}if(Rt&&Rt.includes("camera-access")&&R){e.state.unbindTexture(),p=r.getBinding();for(let O=0;O<Mt.length;O++){const Xe=Mt[O].camera;if(Xe){let re=x[Xe];re||(re=new qm,x[Xe]=re);const Qt=p.getCameraImage(Xe);re.sourceTexture=Qt}}}}for(let Mt=0;Mt<G.length;Mt++){const Lt=B[Mt],Rt=G[Mt];Lt!==null&&Rt!==void 0&&Rt.update(Lt,st,m||h)}_e&&_e(tt,st),st.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:st}),b=null}const ft=new e_;ft.setAnimationLoop(I),this.setAnimationLoop=function(tt){_e=tt},this.dispose=function(){}}}const As=new Ii,Gb=new an;function Vb(o,e){function i(y,x){y.matrixAutoUpdate===!0&&y.updateMatrix(),x.value.copy(y.matrix)}function r(y,x){x.color.getRGB(y.fogColor.value,Hm(o)),x.isFog?(y.fogNear.value=x.near,y.fogFar.value=x.far):x.isFogExp2&&(y.fogDensity.value=x.density)}function u(y,x,P,L,C){x.isMeshBasicMaterial||x.isMeshLambertMaterial?f(y,x):x.isMeshToonMaterial?(f(y,x),p(y,x)):x.isMeshPhongMaterial?(f(y,x),v(y,x)):x.isMeshStandardMaterial?(f(y,x),S(y,x),x.isMeshPhysicalMaterial&&M(y,x,C)):x.isMeshMatcapMaterial?(f(y,x),b(y,x)):x.isMeshDepthMaterial?f(y,x):x.isMeshDistanceMaterial?(f(y,x),R(y,x)):x.isMeshNormalMaterial?f(y,x):x.isLineBasicMaterial?(h(y,x),x.isLineDashedMaterial&&d(y,x)):x.isPointsMaterial?g(y,x,P,L):x.isSpriteMaterial?m(y,x):x.isShadowMaterial?(y.color.value.copy(x.color),y.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function f(y,x){y.opacity.value=x.opacity,x.color&&y.diffuse.value.copy(x.color),x.emissive&&y.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(y.map.value=x.map,i(x.map,y.mapTransform)),x.alphaMap&&(y.alphaMap.value=x.alphaMap,i(x.alphaMap,y.alphaMapTransform)),x.bumpMap&&(y.bumpMap.value=x.bumpMap,i(x.bumpMap,y.bumpMapTransform),y.bumpScale.value=x.bumpScale,x.side===Yn&&(y.bumpScale.value*=-1)),x.normalMap&&(y.normalMap.value=x.normalMap,i(x.normalMap,y.normalMapTransform),y.normalScale.value.copy(x.normalScale),x.side===Yn&&y.normalScale.value.negate()),x.displacementMap&&(y.displacementMap.value=x.displacementMap,i(x.displacementMap,y.displacementMapTransform),y.displacementScale.value=x.displacementScale,y.displacementBias.value=x.displacementBias),x.emissiveMap&&(y.emissiveMap.value=x.emissiveMap,i(x.emissiveMap,y.emissiveMapTransform)),x.specularMap&&(y.specularMap.value=x.specularMap,i(x.specularMap,y.specularMapTransform)),x.alphaTest>0&&(y.alphaTest.value=x.alphaTest);const P=e.get(x),L=P.envMap,C=P.envMapRotation;L&&(y.envMap.value=L,As.copy(C),As.x*=-1,As.y*=-1,As.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(As.y*=-1,As.z*=-1),y.envMapRotation.value.setFromMatrix4(Gb.makeRotationFromEuler(As)),y.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=x.reflectivity,y.ior.value=x.ior,y.refractionRatio.value=x.refractionRatio),x.lightMap&&(y.lightMap.value=x.lightMap,y.lightMapIntensity.value=x.lightMapIntensity,i(x.lightMap,y.lightMapTransform)),x.aoMap&&(y.aoMap.value=x.aoMap,y.aoMapIntensity.value=x.aoMapIntensity,i(x.aoMap,y.aoMapTransform))}function h(y,x){y.diffuse.value.copy(x.color),y.opacity.value=x.opacity,x.map&&(y.map.value=x.map,i(x.map,y.mapTransform))}function d(y,x){y.dashSize.value=x.dashSize,y.totalSize.value=x.dashSize+x.gapSize,y.scale.value=x.scale}function g(y,x,P,L){y.diffuse.value.copy(x.color),y.opacity.value=x.opacity,y.size.value=x.size*P,y.scale.value=L*.5,x.map&&(y.map.value=x.map,i(x.map,y.uvTransform)),x.alphaMap&&(y.alphaMap.value=x.alphaMap,i(x.alphaMap,y.alphaMapTransform)),x.alphaTest>0&&(y.alphaTest.value=x.alphaTest)}function m(y,x){y.diffuse.value.copy(x.color),y.opacity.value=x.opacity,y.rotation.value=x.rotation,x.map&&(y.map.value=x.map,i(x.map,y.mapTransform)),x.alphaMap&&(y.alphaMap.value=x.alphaMap,i(x.alphaMap,y.alphaMapTransform)),x.alphaTest>0&&(y.alphaTest.value=x.alphaTest)}function v(y,x){y.specular.value.copy(x.specular),y.shininess.value=Math.max(x.shininess,1e-4)}function p(y,x){x.gradientMap&&(y.gradientMap.value=x.gradientMap)}function S(y,x){y.metalness.value=x.metalness,x.metalnessMap&&(y.metalnessMap.value=x.metalnessMap,i(x.metalnessMap,y.metalnessMapTransform)),y.roughness.value=x.roughness,x.roughnessMap&&(y.roughnessMap.value=x.roughnessMap,i(x.roughnessMap,y.roughnessMapTransform)),x.envMap&&(y.envMapIntensity.value=x.envMapIntensity)}function M(y,x,P){y.ior.value=x.ior,x.sheen>0&&(y.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),y.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(y.sheenColorMap.value=x.sheenColorMap,i(x.sheenColorMap,y.sheenColorMapTransform)),x.sheenRoughnessMap&&(y.sheenRoughnessMap.value=x.sheenRoughnessMap,i(x.sheenRoughnessMap,y.sheenRoughnessMapTransform))),x.clearcoat>0&&(y.clearcoat.value=x.clearcoat,y.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(y.clearcoatMap.value=x.clearcoatMap,i(x.clearcoatMap,y.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,i(x.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(y.clearcoatNormalMap.value=x.clearcoatNormalMap,i(x.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Yn&&y.clearcoatNormalScale.value.negate())),x.dispersion>0&&(y.dispersion.value=x.dispersion),x.iridescence>0&&(y.iridescence.value=x.iridescence,y.iridescenceIOR.value=x.iridescenceIOR,y.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap&&(y.iridescenceMap.value=x.iridescenceMap,i(x.iridescenceMap,y.iridescenceMapTransform)),x.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=x.iridescenceThicknessMap,i(x.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),x.transmission>0&&(y.transmission.value=x.transmission,y.transmissionSamplerMap.value=P.texture,y.transmissionSamplerSize.value.set(P.width,P.height),x.transmissionMap&&(y.transmissionMap.value=x.transmissionMap,i(x.transmissionMap,y.transmissionMapTransform)),y.thickness.value=x.thickness,x.thicknessMap&&(y.thicknessMap.value=x.thicknessMap,i(x.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=x.attenuationDistance,y.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(y.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(y.anisotropyMap.value=x.anisotropyMap,i(x.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=x.specularIntensity,y.specularColor.value.copy(x.specularColor),x.specularColorMap&&(y.specularColorMap.value=x.specularColorMap,i(x.specularColorMap,y.specularColorMapTransform)),x.specularIntensityMap&&(y.specularIntensityMap.value=x.specularIntensityMap,i(x.specularIntensityMap,y.specularIntensityMapTransform))}function b(y,x){x.matcap&&(y.matcap.value=x.matcap)}function R(y,x){const P=e.get(x).light;y.referencePosition.value.setFromMatrixPosition(P.matrixWorld),y.nearDistance.value=P.shadow.camera.near,y.farDistance.value=P.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:u}}function Xb(o,e,i,r){let u={},f={},h=[];const d=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function g(P,L){const C=L.program;r.uniformBlockBinding(P,C)}function m(P,L){let C=u[P.id];C===void 0&&(b(P),C=v(P),u[P.id]=C,P.addEventListener("dispose",y));const G=L.program;r.updateUBOMapping(P,G);const B=e.render.frame;f[P.id]!==B&&(S(P),f[P.id]=B)}function v(P){const L=p();P.__bindingPointIndex=L;const C=o.createBuffer(),G=P.__size,B=P.usage;return o.bindBuffer(o.UNIFORM_BUFFER,C),o.bufferData(o.UNIFORM_BUFFER,G,B),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,L,C),C}function p(){for(let P=0;P<d;P++)if(h.indexOf(P)===-1)return h.push(P),P;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function S(P){const L=u[P.id],C=P.uniforms,G=P.__cache;o.bindBuffer(o.UNIFORM_BUFFER,L);for(let B=0,z=C.length;B<z;B++){const q=Array.isArray(C[B])?C[B]:[C[B]];for(let D=0,w=q.length;D<w;D++){const X=q[D];if(M(X,B,D,G)===!0){const rt=X.__offset,ct=Array.isArray(X.value)?X.value:[X.value];let K=0;for(let it=0;it<ct.length;it++){const F=ct[it],ot=R(F);typeof F=="number"||typeof F=="boolean"?(X.__data[0]=F,o.bufferSubData(o.UNIFORM_BUFFER,rt+K,X.__data)):F.isMatrix3?(X.__data[0]=F.elements[0],X.__data[1]=F.elements[1],X.__data[2]=F.elements[2],X.__data[3]=0,X.__data[4]=F.elements[3],X.__data[5]=F.elements[4],X.__data[6]=F.elements[5],X.__data[7]=0,X.__data[8]=F.elements[6],X.__data[9]=F.elements[7],X.__data[10]=F.elements[8],X.__data[11]=0):(F.toArray(X.__data,K),K+=ot.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,rt,X.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function M(P,L,C,G){const B=P.value,z=L+"_"+C;if(G[z]===void 0)return typeof B=="number"||typeof B=="boolean"?G[z]=B:G[z]=B.clone(),!0;{const q=G[z];if(typeof B=="number"||typeof B=="boolean"){if(q!==B)return G[z]=B,!0}else if(q.equals(B)===!1)return q.copy(B),!0}return!1}function b(P){const L=P.uniforms;let C=0;const G=16;for(let z=0,q=L.length;z<q;z++){const D=Array.isArray(L[z])?L[z]:[L[z]];for(let w=0,X=D.length;w<X;w++){const rt=D[w],ct=Array.isArray(rt.value)?rt.value:[rt.value];for(let K=0,it=ct.length;K<it;K++){const F=ct[K],ot=R(F),k=C%G,_t=k%ot.boundary,vt=k+_t;C+=_t,vt!==0&&G-vt<ot.storage&&(C+=G-vt),rt.__data=new Float32Array(ot.storage/Float32Array.BYTES_PER_ELEMENT),rt.__offset=C,C+=ot.storage}}}const B=C%G;return B>0&&(C+=G-B),P.__size=C,P.__cache={},this}function R(P){const L={boundary:0,storage:0};return typeof P=="number"||typeof P=="boolean"?(L.boundary=4,L.storage=4):P.isVector2?(L.boundary=8,L.storage=8):P.isVector3||P.isColor?(L.boundary=16,L.storage=12):P.isVector4?(L.boundary=16,L.storage=16):P.isMatrix3?(L.boundary=48,L.storage=48):P.isMatrix4?(L.boundary=64,L.storage=64):P.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",P),L}function y(P){const L=P.target;L.removeEventListener("dispose",y);const C=h.indexOf(L.__bindingPointIndex);h.splice(C,1),o.deleteBuffer(u[L.id]),delete u[L.id],delete f[L.id]}function x(){for(const P in u)o.deleteBuffer(u[P]);h=[],u={},f={}}return{bind:g,update:m,dispose:x}}class kb{constructor(e={}){const{canvas:i=ny(),context:r=null,depth:u=!0,stencil:f=!1,alpha:h=!1,antialias:d=!1,premultipliedAlpha:g=!0,preserveDrawingBuffer:m=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:S=!1}=e;this.isWebGLRenderer=!0;let M;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=r.getContextAttributes().alpha}else M=h;const b=new Uint32Array(4),R=new Int32Array(4);let y=null,x=null;const P=[],L=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Aa,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const C=this;let G=!1;this._outputColorSpace=qn;let B=0,z=0,q=null,D=-1,w=null;const X=new nn,rt=new nn;let ct=null;const K=new Re(0);let it=0,F=i.width,ot=i.height,k=1,_t=null,vt=null;const wt=new nn(0,0,F,ot),ee=new nn(0,0,F,ot);let _e=!1;const I=new th;let ft=!1,tt=!1;const st=new an,Mt=new Q,Lt=new nn,Rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Et=!1;function qt(){return q===null?k:1}let O=r;function Xe(A,Z){return i.getContext(A,Z)}try{const A={alpha:!0,depth:u,stencil:f,antialias:d,premultipliedAlpha:g,preserveDrawingBuffer:m,powerPreference:v,failIfMajorPerformanceCaveat:p};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${Nc}`),i.addEventListener("webglcontextlost",Ut,!1),i.addEventListener("webglcontextrestored",Vt,!1),i.addEventListener("webglcontextcreationerror",yt,!1),O===null){const Z="webgl2";if(O=Xe(Z,A),O===null)throw Xe(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let re,Qt,Ot,ae,Ht,le,qe,je,U,T,nt,pt,St,ht,Xt,Ct,jt,Kt,bt,zt,ie,Zt,It,fe;function V(){re=new tT(O),re.init(),Zt=new zb(O,re),Qt=new WE(O,re,e,Zt),Ot=new Ob(O,re),Qt.reversedDepthBuffer&&S&&Ot.buffers.depth.setReversed(!0),ae=new iT(O),Ht=new yb,le=new Pb(O,re,Ot,Ht,Qt,Zt,ae),qe=new ZE(C),je=new $E(C),U=new Xy(O),It=new YE(O,U),T=new eT(O,U,ae,It),nt=new sT(O,T,U,ae),bt=new aT(O,Qt,le),Ct=new jE(Ht),pt=new xb(C,qe,je,re,Qt,It,Ct),St=new Vb(C,Ht),ht=new Eb,Xt=new wb(re),Kt=new kE(C,qe,je,Ot,nt,M,g),jt=new Nb(C,nt,Qt),fe=new Xb(O,ae,Qt,Ot),zt=new qE(O,re,ae),ie=new nT(O,re,ae),ae.programs=pt.programs,C.capabilities=Qt,C.extensions=re,C.properties=Ht,C.renderLists=ht,C.shadowMap=jt,C.state=Ot,C.info=ae}V();const At=new Hb(C,O);this.xr=At,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const A=re.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=re.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(A){A!==void 0&&(k=A,this.setSize(F,ot,!1))},this.getSize=function(A){return A.set(F,ot)},this.setSize=function(A,Z,lt=!0){if(At.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=A,ot=Z,i.width=Math.floor(A*k),i.height=Math.floor(Z*k),lt===!0&&(i.style.width=A+"px",i.style.height=Z+"px"),this.setViewport(0,0,A,Z)},this.getDrawingBufferSize=function(A){return A.set(F*k,ot*k).floor()},this.setDrawingBufferSize=function(A,Z,lt){F=A,ot=Z,k=lt,i.width=Math.floor(A*lt),i.height=Math.floor(Z*lt),this.setViewport(0,0,A,Z)},this.getCurrentViewport=function(A){return A.copy(X)},this.getViewport=function(A){return A.copy(wt)},this.setViewport=function(A,Z,lt,ut){A.isVector4?wt.set(A.x,A.y,A.z,A.w):wt.set(A,Z,lt,ut),Ot.viewport(X.copy(wt).multiplyScalar(k).round())},this.getScissor=function(A){return A.copy(ee)},this.setScissor=function(A,Z,lt,ut){A.isVector4?ee.set(A.x,A.y,A.z,A.w):ee.set(A,Z,lt,ut),Ot.scissor(rt.copy(ee).multiplyScalar(k).round())},this.getScissorTest=function(){return _e},this.setScissorTest=function(A){Ot.setScissorTest(_e=A)},this.setOpaqueSort=function(A){_t=A},this.setTransparentSort=function(A){vt=A},this.getClearColor=function(A){return A.copy(Kt.getClearColor())},this.setClearColor=function(){Kt.setClearColor(...arguments)},this.getClearAlpha=function(){return Kt.getClearAlpha()},this.setClearAlpha=function(){Kt.setClearAlpha(...arguments)},this.clear=function(A=!0,Z=!0,lt=!0){let ut=0;if(A){let J=!1;if(q!==null){const Tt=q.texture.format;J=Tt===Qc||Tt===Kc||Tt===Zc}if(J){const Tt=q.texture.type,Bt=Tt===Pi||Tt===ds||Tt===_o||Tt===vo||Tt===Wc||Tt===jc,Ft=Kt.getClearColor(),Dt=Kt.getClearAlpha(),kt=Ft.r,ne=Ft.g,$t=Ft.b;Bt?(b[0]=kt,b[1]=ne,b[2]=$t,b[3]=Dt,O.clearBufferuiv(O.COLOR,0,b)):(R[0]=kt,R[1]=ne,R[2]=$t,R[3]=Dt,O.clearBufferiv(O.COLOR,0,R))}else ut|=O.COLOR_BUFFER_BIT}Z&&(ut|=O.DEPTH_BUFFER_BIT),lt&&(ut|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(ut)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",Ut,!1),i.removeEventListener("webglcontextrestored",Vt,!1),i.removeEventListener("webglcontextcreationerror",yt,!1),Kt.dispose(),ht.dispose(),Xt.dispose(),Ht.dispose(),qe.dispose(),je.dispose(),nt.dispose(),It.dispose(),fe.dispose(),pt.dispose(),At.dispose(),At.removeEventListener("sessionstart",vn),At.removeEventListener("sessionend",On),la.stop()};function Ut(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),G=!0}function Vt(){console.log("THREE.WebGLRenderer: Context Restored."),G=!1;const A=ae.autoReset,Z=jt.enabled,lt=jt.autoUpdate,ut=jt.needsUpdate,J=jt.type;V(),ae.autoReset=A,jt.enabled=Z,jt.autoUpdate=lt,jt.needsUpdate=ut,jt.type=J}function yt(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function gt(A){const Z=A.target;Z.removeEventListener("dispose",gt),Wt(Z)}function Wt(A){ue(A),Ht.remove(A)}function ue(A){const Z=Ht.get(A).programs;Z!==void 0&&(Z.forEach(function(lt){pt.releaseProgram(lt)}),A.isShaderMaterial&&pt.releaseShaderCache(A))}this.renderBufferDirect=function(A,Z,lt,ut,J,Tt){Z===null&&(Z=Rt);const Bt=J.isMesh&&J.matrixWorld.determinant()<0,Ft=iu(A,Z,lt,ut,J);Ot.setMaterial(ut,Bt);let Dt=lt.index,kt=1;if(ut.wireframe===!0){if(Dt=T.getWireframeAttribute(lt),Dt===void 0)return;kt=2}const ne=lt.drawRange,$t=lt.attributes.position;let xe=ne.start*kt,Pe=(ne.start+ne.count)*kt;Tt!==null&&(xe=Math.max(xe,Tt.start*kt),Pe=Math.min(Pe,(Tt.start+Tt.count)*kt)),Dt!==null?(xe=Math.max(xe,0),Pe=Math.min(Pe,Dt.count)):$t!=null&&(xe=Math.max(xe,0),Pe=Math.min(Pe,$t.count));const Je=Pe-xe;if(Je<0||Je===1/0)return;It.setup(J,ut,Ft,lt,Dt);let Ne,we=zt;if(Dt!==null&&(Ne=U.get(Dt),we=ie,we.setIndex(Ne)),J.isMesh)ut.wireframe===!0?(Ot.setLineWidth(ut.wireframeLinewidth*qt()),we.setMode(O.LINES)):we.setMode(O.TRIANGLES);else if(J.isLine){let te=ut.linewidth;te===void 0&&(te=1),Ot.setLineWidth(te*qt()),J.isLineSegments?we.setMode(O.LINES):J.isLineLoop?we.setMode(O.LINE_LOOP):we.setMode(O.LINE_STRIP)}else J.isPoints?we.setMode(O.POINTS):J.isSprite&&we.setMode(O.TRIANGLES);if(J.isBatchedMesh)if(J._multiDrawInstances!==null)To("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),we.renderMultiDrawInstances(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount,J._multiDrawInstances);else if(re.get("WEBGL_multi_draw"))we.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{const te=J._multiDrawStarts,Le=J._multiDrawCounts,ge=J._multiDrawCount,Sn=Dt?U.get(Dt).bytesPerElement:1,ei=Ht.get(ut).currentProgram.getUniforms();for(let De=0;De<ge;De++)ei.setValue(O,"_gl_DrawID",De),we.render(te[De]/Sn,Le[De])}else if(J.isInstancedMesh)we.renderInstances(xe,Je,J.count);else if(lt.isInstancedBufferGeometry){const te=lt._maxInstanceCount!==void 0?lt._maxInstanceCount:1/0,Le=Math.min(lt.instanceCount,te);we.renderInstances(xe,Je,Le)}else we.render(xe,Je)};function ke(A,Z,lt){A.transparent===!0&&A.side===ta&&A.forceSinglePass===!1?(A.side=Yn,A.needsUpdate=!0,fi(A,Z,lt),A.side=Ta,A.needsUpdate=!0,fi(A,Z,lt),A.side=ta):fi(A,Z,lt)}this.compile=function(A,Z,lt=null){lt===null&&(lt=A),x=Xt.get(lt),x.init(Z),L.push(x),lt.traverseVisible(function(J){J.isLight&&J.layers.test(Z.layers)&&(x.pushLight(J),J.castShadow&&x.pushShadow(J))}),A!==lt&&A.traverseVisible(function(J){J.isLight&&J.layers.test(Z.layers)&&(x.pushLight(J),J.castShadow&&x.pushShadow(J))}),x.setupLights();const ut=new Set;return A.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;const Tt=J.material;if(Tt)if(Array.isArray(Tt))for(let Bt=0;Bt<Tt.length;Bt++){const Ft=Tt[Bt];ke(Ft,lt,J),ut.add(Ft)}else ke(Tt,lt,J),ut.add(Tt)}),x=L.pop(),ut},this.compileAsync=function(A,Z,lt=null){const ut=this.compile(A,Z,lt);return new Promise(J=>{function Tt(){if(ut.forEach(function(Bt){Ht.get(Bt).currentProgram.isReady()&&ut.delete(Bt)}),ut.size===0){J(A);return}setTimeout(Tt,10)}re.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let Ee=null;function tn(A){Ee&&Ee(A)}function vn(){la.stop()}function On(){la.start()}const la=new e_;la.setAnimationLoop(tn),typeof self<"u"&&la.setContext(self),this.setAnimationLoop=function(A){Ee=A,At.setAnimationLoop(A),A===null?la.stop():la.start()},At.addEventListener("sessionstart",vn),At.addEventListener("sessionend",On),this.render=function(A,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(G===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),At.enabled===!0&&At.isPresenting===!0&&(At.cameraAutoUpdate===!0&&At.updateCamera(Z),Z=At.getCamera()),A.isScene===!0&&A.onBeforeRender(C,A,Z,q),x=Xt.get(A,L.length),x.init(Z),L.push(x),st.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),I.setFromProjectionMatrix(st,zi,Z.reversedDepth),tt=this.localClippingEnabled,ft=Ct.init(this.clippingPlanes,tt),y=ht.get(A,P.length),y.init(),P.push(y),At.enabled===!0&&At.isPresenting===!0){const Tt=C.xr.getDepthSensingMesh();Tt!==null&&No(Tt,Z,-1/0,C.sortObjects)}No(A,Z,0,C.sortObjects),y.finish(),C.sortObjects===!0&&y.sort(_t,vt),Et=At.enabled===!1||At.isPresenting===!1||At.hasDepthSensing()===!1,Et&&Kt.addToRenderList(y,A),this.info.render.frame++,ft===!0&&Ct.beginShadows();const lt=x.state.shadowsArray;jt.render(lt,A,Z),ft===!0&&Ct.endShadows(),this.info.autoReset===!0&&this.info.reset();const ut=y.opaque,J=y.transmissive;if(x.setupLights(),Z.isArrayCamera){const Tt=Z.cameras;if(J.length>0)for(let Bt=0,Ft=Tt.length;Bt<Ft;Bt++){const Dt=Tt[Bt];Rs(ut,J,A,Dt)}Et&&Kt.render(A);for(let Bt=0,Ft=Tt.length;Bt<Ft;Bt++){const Dt=Tt[Bt];nu(y,A,Dt,Dt.viewport)}}else J.length>0&&Rs(ut,J,A,Z),Et&&Kt.render(A),nu(y,A,Z);q!==null&&z===0&&(le.updateMultisampleRenderTarget(q),le.updateRenderTargetMipmap(q)),A.isScene===!0&&A.onAfterRender(C,A,Z),It.resetDefaultState(),D=-1,w=null,L.pop(),L.length>0?(x=L[L.length-1],ft===!0&&Ct.setGlobalState(C.clippingPlanes,x.state.camera)):x=null,P.pop(),P.length>0?y=P[P.length-1]:y=null};function No(A,Z,lt,ut){if(A.visible===!1)return;if(A.layers.test(Z.layers)){if(A.isGroup)lt=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(Z);else if(A.isLight)x.pushLight(A),A.castShadow&&x.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||I.intersectsSprite(A)){ut&&Lt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(st);const Bt=nt.update(A),Ft=A.material;Ft.visible&&y.push(A,Bt,Ft,lt,Lt.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||I.intersectsObject(A))){const Bt=nt.update(A),Ft=A.material;if(ut&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Lt.copy(A.boundingSphere.center)):(Bt.boundingSphere===null&&Bt.computeBoundingSphere(),Lt.copy(Bt.boundingSphere.center)),Lt.applyMatrix4(A.matrixWorld).applyMatrix4(st)),Array.isArray(Ft)){const Dt=Bt.groups;for(let kt=0,ne=Dt.length;kt<ne;kt++){const $t=Dt[kt],xe=Ft[$t.materialIndex];xe&&xe.visible&&y.push(A,Bt,xe,lt,Lt.z,$t)}}else Ft.visible&&y.push(A,Bt,Ft,lt,Lt.z,null)}}const Tt=A.children;for(let Bt=0,Ft=Tt.length;Bt<Ft;Bt++)No(Tt[Bt],Z,lt,ut)}function nu(A,Z,lt,ut){const J=A.opaque,Tt=A.transmissive,Bt=A.transparent;x.setupLightsView(lt),ft===!0&&Ct.setGlobalState(C.clippingPlanes,lt),ut&&Ot.viewport(X.copy(ut)),J.length>0&&ua(J,Z,lt),Tt.length>0&&ua(Tt,Z,lt),Bt.length>0&&ua(Bt,Z,lt),Ot.buffers.depth.setTest(!0),Ot.buffers.depth.setMask(!0),Ot.buffers.color.setMask(!0),Ot.setPolygonOffset(!1)}function Rs(A,Z,lt,ut){if((lt.isScene===!0?lt.overrideMaterial:null)!==null)return;x.state.transmissionRenderTarget[ut.id]===void 0&&(x.state.transmissionRenderTarget[ut.id]=new _s(1,1,{generateMipmaps:!0,type:re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float")?go:Pi,minFilter:hs,samples:4,stencilBuffer:f,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ce.workingColorSpace}));const Tt=x.state.transmissionRenderTarget[ut.id],Bt=ut.viewport||X;Tt.setSize(Bt.z*C.transmissionResolutionScale,Bt.w*C.transmissionResolutionScale);const Ft=C.getRenderTarget(),Dt=C.getActiveCubeFace(),kt=C.getActiveMipmapLevel();C.setRenderTarget(Tt),C.getClearColor(K),it=C.getClearAlpha(),it<1&&C.setClearColor(16777215,.5),C.clear(),Et&&Kt.render(lt);const ne=C.toneMapping;C.toneMapping=Aa;const $t=ut.viewport;if(ut.viewport!==void 0&&(ut.viewport=void 0),x.setupLightsView(ut),ft===!0&&Ct.setGlobalState(C.clippingPlanes,ut),ua(A,lt,ut),le.updateMultisampleRenderTarget(Tt),le.updateRenderTargetMipmap(Tt),re.has("WEBGL_multisampled_render_to_texture")===!1){let xe=!1;for(let Pe=0,Je=Z.length;Pe<Je;Pe++){const Ne=Z[Pe],we=Ne.object,te=Ne.geometry,Le=Ne.material,ge=Ne.group;if(Le.side===ta&&we.layers.test(ut.layers)){const Sn=Le.side;Le.side=Yn,Le.needsUpdate=!0,Cs(we,lt,ut,te,Le,ge),Le.side=Sn,Le.needsUpdate=!0,xe=!0}}xe===!0&&(le.updateMultisampleRenderTarget(Tt),le.updateRenderTargetMipmap(Tt))}C.setRenderTarget(Ft,Dt,kt),C.setClearColor(K,it),$t!==void 0&&(ut.viewport=$t),C.toneMapping=ne}function ua(A,Z,lt){const ut=Z.isScene===!0?Z.overrideMaterial:null;for(let J=0,Tt=A.length;J<Tt;J++){const Bt=A[J],Ft=Bt.object,Dt=Bt.geometry,kt=Bt.group;let ne=Bt.material;ne.allowOverride===!0&&ut!==null&&(ne=ut),Ft.layers.test(lt.layers)&&Cs(Ft,Z,lt,Dt,ne,kt)}}function Cs(A,Z,lt,ut,J,Tt){A.onBeforeRender(C,Z,lt,ut,J,Tt),A.modelViewMatrix.multiplyMatrices(lt.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),J.onBeforeRender(C,Z,lt,ut,A,Tt),J.transparent===!0&&J.side===ta&&J.forceSinglePass===!1?(J.side=Yn,J.needsUpdate=!0,C.renderBufferDirect(lt,Z,ut,J,A,Tt),J.side=Ta,J.needsUpdate=!0,C.renderBufferDirect(lt,Z,ut,J,A,Tt),J.side=ta):C.renderBufferDirect(lt,Z,ut,J,A,Tt),A.onAfterRender(C,Z,lt,ut,J,Tt)}function fi(A,Z,lt){Z.isScene!==!0&&(Z=Rt);const ut=Ht.get(A),J=x.state.lights,Tt=x.state.shadowsArray,Bt=J.state.version,Ft=pt.getParameters(A,J.state,Tt,Z,lt),Dt=pt.getProgramCacheKey(Ft);let kt=ut.programs;ut.environment=A.isMeshStandardMaterial?Z.environment:null,ut.fog=Z.fog,ut.envMap=(A.isMeshStandardMaterial?je:qe).get(A.envMap||ut.environment),ut.envMapRotation=ut.environment!==null&&A.envMap===null?Z.environmentRotation:A.envMapRotation,kt===void 0&&(A.addEventListener("dispose",gt),kt=new Map,ut.programs=kt);let ne=kt.get(Dt);if(ne!==void 0){if(ut.currentProgram===ne&&ut.lightsStateVersion===Bt)return za(A,Ft),ne}else Ft.uniforms=pt.getUniforms(A),A.onBeforeCompile(Ft,C),ne=pt.acquireProgram(Ft,Dt),kt.set(Dt,ne),ut.uniforms=Ft.uniforms;const $t=ut.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&($t.clippingPlanes=Ct.uniform),za(A,Ft),ut.needsLights=au(A),ut.lightsStateVersion=Bt,ut.needsLights&&($t.ambientLightColor.value=J.state.ambient,$t.lightProbe.value=J.state.probe,$t.directionalLights.value=J.state.directional,$t.directionalLightShadows.value=J.state.directionalShadow,$t.spotLights.value=J.state.spot,$t.spotLightShadows.value=J.state.spotShadow,$t.rectAreaLights.value=J.state.rectArea,$t.ltc_1.value=J.state.rectAreaLTC1,$t.ltc_2.value=J.state.rectAreaLTC2,$t.pointLights.value=J.state.point,$t.pointLightShadows.value=J.state.pointShadow,$t.hemisphereLights.value=J.state.hemi,$t.directionalShadowMap.value=J.state.directionalShadowMap,$t.directionalShadowMatrix.value=J.state.directionalShadowMatrix,$t.spotShadowMap.value=J.state.spotShadowMap,$t.spotLightMatrix.value=J.state.spotLightMatrix,$t.spotLightMap.value=J.state.spotLightMap,$t.pointShadowMap.value=J.state.pointShadowMap,$t.pointShadowMatrix.value=J.state.pointShadowMatrix),ut.currentProgram=ne,ut.uniformsList=null,ne}function ws(A){if(A.uniformsList===null){const Z=A.currentProgram.getUniforms();A.uniformsList=$l.seqWithValue(Z.seq,A.uniforms)}return A.uniformsList}function za(A,Z){const lt=Ht.get(A);lt.outputColorSpace=Z.outputColorSpace,lt.batching=Z.batching,lt.batchingColor=Z.batchingColor,lt.instancing=Z.instancing,lt.instancingColor=Z.instancingColor,lt.instancingMorph=Z.instancingMorph,lt.skinning=Z.skinning,lt.morphTargets=Z.morphTargets,lt.morphNormals=Z.morphNormals,lt.morphColors=Z.morphColors,lt.morphTargetsCount=Z.morphTargetsCount,lt.numClippingPlanes=Z.numClippingPlanes,lt.numIntersection=Z.numClipIntersection,lt.vertexAlphas=Z.vertexAlphas,lt.vertexTangents=Z.vertexTangents,lt.toneMapping=Z.toneMapping}function iu(A,Z,lt,ut,J){Z.isScene!==!0&&(Z=Rt),le.resetTextureUnits();const Tt=Z.fog,Bt=ut.isMeshStandardMaterial?Z.environment:null,Ft=q===null?C.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:ir,Dt=(ut.isMeshStandardMaterial?je:qe).get(ut.envMap||Bt),kt=ut.vertexColors===!0&&!!lt.attributes.color&&lt.attributes.color.itemSize===4,ne=!!lt.attributes.tangent&&(!!ut.normalMap||ut.anisotropy>0),$t=!!lt.morphAttributes.position,xe=!!lt.morphAttributes.normal,Pe=!!lt.morphAttributes.color;let Je=Aa;ut.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(Je=C.toneMapping);const Ne=lt.morphAttributes.position||lt.morphAttributes.normal||lt.morphAttributes.color,we=Ne!==void 0?Ne.length:0,te=Ht.get(ut),Le=x.state.lights;if(ft===!0&&(tt===!0||A!==w)){const sn=A===w&&ut.id===D;Ct.setState(ut,A,sn)}let ge=!1;ut.version===te.__version?(te.needsLights&&te.lightsStateVersion!==Le.state.version||te.outputColorSpace!==Ft||J.isBatchedMesh&&te.batching===!1||!J.isBatchedMesh&&te.batching===!0||J.isBatchedMesh&&te.batchingColor===!0&&J.colorTexture===null||J.isBatchedMesh&&te.batchingColor===!1&&J.colorTexture!==null||J.isInstancedMesh&&te.instancing===!1||!J.isInstancedMesh&&te.instancing===!0||J.isSkinnedMesh&&te.skinning===!1||!J.isSkinnedMesh&&te.skinning===!0||J.isInstancedMesh&&te.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&te.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&te.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&te.instancingMorph===!1&&J.morphTexture!==null||te.envMap!==Dt||ut.fog===!0&&te.fog!==Tt||te.numClippingPlanes!==void 0&&(te.numClippingPlanes!==Ct.numPlanes||te.numIntersection!==Ct.numIntersection)||te.vertexAlphas!==kt||te.vertexTangents!==ne||te.morphTargets!==$t||te.morphNormals!==xe||te.morphColors!==Pe||te.toneMapping!==Je||te.morphTargetsCount!==we)&&(ge=!0):(ge=!0,te.__version=ut.version);let Sn=te.currentProgram;ge===!0&&(Sn=fi(ut,Z,J));let ei=!1,De=!1,Ia=!1;const Ze=Sn.getUniforms(),Hn=te.uniforms;if(Ot.useProgram(Sn.program)&&(ei=!0,De=!0,Ia=!0),ut.id!==D&&(D=ut.id,De=!0),ei||w!==A){Ot.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Ze.setValue(O,"projectionMatrix",A.projectionMatrix),Ze.setValue(O,"viewMatrix",A.matrixWorldInverse);const Pn=Ze.map.cameraPosition;Pn!==void 0&&Pn.setValue(O,Mt.setFromMatrixPosition(A.matrixWorld)),Qt.logarithmicDepthBuffer&&Ze.setValue(O,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(ut.isMeshPhongMaterial||ut.isMeshToonMaterial||ut.isMeshLambertMaterial||ut.isMeshBasicMaterial||ut.isMeshStandardMaterial||ut.isShaderMaterial)&&Ze.setValue(O,"isOrthographic",A.isOrthographicCamera===!0),w!==A&&(w=A,De=!0,Ia=!0)}if(J.isSkinnedMesh){Ze.setOptional(O,J,"bindMatrix"),Ze.setOptional(O,J,"bindMatrixInverse");const sn=J.skeleton;sn&&(sn.boneTexture===null&&sn.computeBoneTexture(),Ze.setValue(O,"boneTexture",sn.boneTexture,le))}J.isBatchedMesh&&(Ze.setOptional(O,J,"batchingTexture"),Ze.setValue(O,"batchingTexture",J._matricesTexture,le),Ze.setOptional(O,J,"batchingIdTexture"),Ze.setValue(O,"batchingIdTexture",J._indirectTexture,le),Ze.setOptional(O,J,"batchingColorTexture"),J._colorsTexture!==null&&Ze.setValue(O,"batchingColorTexture",J._colorsTexture,le));const cn=lt.morphAttributes;if((cn.position!==void 0||cn.normal!==void 0||cn.color!==void 0)&&bt.update(J,lt,Sn),(De||te.receiveShadow!==J.receiveShadow)&&(te.receiveShadow=J.receiveShadow,Ze.setValue(O,"receiveShadow",J.receiveShadow)),ut.isMeshGouraudMaterial&&ut.envMap!==null&&(Hn.envMap.value=Dt,Hn.flipEnvMap.value=Dt.isCubeTexture&&Dt.isRenderTargetTexture===!1?-1:1),ut.isMeshStandardMaterial&&ut.envMap===null&&Z.environment!==null&&(Hn.envMapIntensity.value=Z.environmentIntensity),De&&(Ze.setValue(O,"toneMappingExposure",C.toneMappingExposure),te.needsLights&&mh(Hn,Ia),Tt&&ut.fog===!0&&St.refreshFogUniforms(Hn,Tt),St.refreshMaterialUniforms(Hn,ut,k,ot,x.state.transmissionRenderTarget[A.id]),$l.upload(O,ws(te),Hn,le)),ut.isShaderMaterial&&ut.uniformsNeedUpdate===!0&&($l.upload(O,ws(te),Hn,le),ut.uniformsNeedUpdate=!1),ut.isSpriteMaterial&&Ze.setValue(O,"center",J.center),Ze.setValue(O,"modelViewMatrix",J.modelViewMatrix),Ze.setValue(O,"normalMatrix",J.normalMatrix),Ze.setValue(O,"modelMatrix",J.matrixWorld),ut.isShaderMaterial||ut.isRawShaderMaterial){const sn=ut.uniformsGroups;for(let Pn=0,Ar=sn.length;Pn<Ar;Pn++){const Gi=sn[Pn];fe.update(Gi,Sn),fe.bind(Gi,Sn)}}return Sn}function mh(A,Z){A.ambientLightColor.needsUpdate=Z,A.lightProbe.needsUpdate=Z,A.directionalLights.needsUpdate=Z,A.directionalLightShadows.needsUpdate=Z,A.pointLights.needsUpdate=Z,A.pointLightShadows.needsUpdate=Z,A.spotLights.needsUpdate=Z,A.spotLightShadows.needsUpdate=Z,A.rectAreaLights.needsUpdate=Z,A.hemisphereLights.needsUpdate=Z}function au(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(A,Z,lt){const ut=Ht.get(A);ut.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,ut.__autoAllocateDepthBuffer===!1&&(ut.__useRenderToTexture=!1),Ht.get(A.texture).__webglTexture=Z,Ht.get(A.depthTexture).__webglTexture=ut.__autoAllocateDepthBuffer?void 0:lt,ut.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,Z){const lt=Ht.get(A);lt.__webglFramebuffer=Z,lt.__useDefaultFramebuffer=Z===void 0};const Lo=O.createFramebuffer();this.setRenderTarget=function(A,Z=0,lt=0){q=A,B=Z,z=lt;let ut=!0,J=null,Tt=!1,Bt=!1;if(A){const Dt=Ht.get(A);if(Dt.__useDefaultFramebuffer!==void 0)Ot.bindFramebuffer(O.FRAMEBUFFER,null),ut=!1;else if(Dt.__webglFramebuffer===void 0)le.setupRenderTarget(A);else if(Dt.__hasExternalTextures)le.rebindTextures(A,Ht.get(A.texture).__webglTexture,Ht.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const $t=A.depthTexture;if(Dt.__boundDepthTexture!==$t){if($t!==null&&Ht.has($t)&&(A.width!==$t.image.width||A.height!==$t.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");le.setupDepthRenderbuffer(A)}}const kt=A.texture;(kt.isData3DTexture||kt.isDataArrayTexture||kt.isCompressedArrayTexture)&&(Bt=!0);const ne=Ht.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(ne[Z])?J=ne[Z][lt]:J=ne[Z],Tt=!0):A.samples>0&&le.useMultisampledRTT(A)===!1?J=Ht.get(A).__webglMultisampledFramebuffer:Array.isArray(ne)?J=ne[lt]:J=ne,X.copy(A.viewport),rt.copy(A.scissor),ct=A.scissorTest}else X.copy(wt).multiplyScalar(k).floor(),rt.copy(ee).multiplyScalar(k).floor(),ct=_e;if(lt!==0&&(J=Lo),Ot.bindFramebuffer(O.FRAMEBUFFER,J)&&ut&&Ot.drawBuffers(A,J),Ot.viewport(X),Ot.scissor(rt),Ot.setScissorTest(ct),Tt){const Dt=Ht.get(A.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Dt.__webglTexture,lt)}else if(Bt){const Dt=Z;for(let kt=0;kt<A.textures.length;kt++){const ne=Ht.get(A.textures[kt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+kt,ne.__webglTexture,lt,Dt)}}else if(A!==null&&lt!==0){const Dt=Ht.get(A.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Dt.__webglTexture,lt)}D=-1},this.readRenderTargetPixels=function(A,Z,lt,ut,J,Tt,Bt,Ft=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=Ht.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Bt!==void 0&&(Dt=Dt[Bt]),Dt){Ot.bindFramebuffer(O.FRAMEBUFFER,Dt);try{const kt=A.textures[Ft],ne=kt.format,$t=kt.type;if(!Qt.textureFormatReadable(ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Qt.textureTypeReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=A.width-ut&&lt>=0&&lt<=A.height-J&&(A.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Ft),O.readPixels(Z,lt,ut,J,Zt.convert(ne),Zt.convert($t),Tt))}finally{const kt=q!==null?Ht.get(q).__webglFramebuffer:null;Ot.bindFramebuffer(O.FRAMEBUFFER,kt)}}},this.readRenderTargetPixelsAsync=async function(A,Z,lt,ut,J,Tt,Bt,Ft=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=Ht.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Bt!==void 0&&(Dt=Dt[Bt]),Dt)if(Z>=0&&Z<=A.width-ut&&lt>=0&&lt<=A.height-J){Ot.bindFramebuffer(O.FRAMEBUFFER,Dt);const kt=A.textures[Ft],ne=kt.format,$t=kt.type;if(!Qt.textureFormatReadable(ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Qt.textureTypeReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const xe=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,xe),O.bufferData(O.PIXEL_PACK_BUFFER,Tt.byteLength,O.STREAM_READ),A.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Ft),O.readPixels(Z,lt,ut,J,Zt.convert(ne),Zt.convert($t),0);const Pe=q!==null?Ht.get(q).__webglFramebuffer:null;Ot.bindFramebuffer(O.FRAMEBUFFER,Pe);const Je=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await iy(O,Je,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,xe),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,Tt),O.deleteBuffer(xe),O.deleteSync(Je),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,Z=null,lt=0){const ut=Math.pow(2,-lt),J=Math.floor(A.image.width*ut),Tt=Math.floor(A.image.height*ut),Bt=Z!==null?Z.x:0,Ft=Z!==null?Z.y:0;le.setTexture2D(A,0),O.copyTexSubImage2D(O.TEXTURE_2D,lt,0,0,Bt,Ft,J,Tt),Ot.unbindTexture()};const Ds=O.createFramebuffer(),_h=O.createFramebuffer();this.copyTextureToTexture=function(A,Z,lt=null,ut=null,J=0,Tt=null){Tt===null&&(J!==0?(To("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Tt=J,J=0):Tt=0);let Bt,Ft,Dt,kt,ne,$t,xe,Pe,Je;const Ne=A.isCompressedTexture?A.mipmaps[Tt]:A.image;if(lt!==null)Bt=lt.max.x-lt.min.x,Ft=lt.max.y-lt.min.y,Dt=lt.isBox3?lt.max.z-lt.min.z:1,kt=lt.min.x,ne=lt.min.y,$t=lt.isBox3?lt.min.z:0;else{const cn=Math.pow(2,-J);Bt=Math.floor(Ne.width*cn),Ft=Math.floor(Ne.height*cn),A.isDataArrayTexture?Dt=Ne.depth:A.isData3DTexture?Dt=Math.floor(Ne.depth*cn):Dt=1,kt=0,ne=0,$t=0}ut!==null?(xe=ut.x,Pe=ut.y,Je=ut.z):(xe=0,Pe=0,Je=0);const we=Zt.convert(Z.format),te=Zt.convert(Z.type);let Le;Z.isData3DTexture?(le.setTexture3D(Z,0),Le=O.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(le.setTexture2DArray(Z,0),Le=O.TEXTURE_2D_ARRAY):(le.setTexture2D(Z,0),Le=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,Z.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,Z.unpackAlignment);const ge=O.getParameter(O.UNPACK_ROW_LENGTH),Sn=O.getParameter(O.UNPACK_IMAGE_HEIGHT),ei=O.getParameter(O.UNPACK_SKIP_PIXELS),De=O.getParameter(O.UNPACK_SKIP_ROWS),Ia=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,Ne.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Ne.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,kt),O.pixelStorei(O.UNPACK_SKIP_ROWS,ne),O.pixelStorei(O.UNPACK_SKIP_IMAGES,$t);const Ze=A.isDataArrayTexture||A.isData3DTexture,Hn=Z.isDataArrayTexture||Z.isData3DTexture;if(A.isDepthTexture){const cn=Ht.get(A),sn=Ht.get(Z),Pn=Ht.get(cn.__renderTarget),Ar=Ht.get(sn.__renderTarget);Ot.bindFramebuffer(O.READ_FRAMEBUFFER,Pn.__webglFramebuffer),Ot.bindFramebuffer(O.DRAW_FRAMEBUFFER,Ar.__webglFramebuffer);for(let Gi=0;Gi<Dt;Gi++)Ze&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ht.get(A).__webglTexture,J,$t+Gi),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ht.get(Z).__webglTexture,Tt,Je+Gi)),O.blitFramebuffer(kt,ne,Bt,Ft,xe,Pe,Bt,Ft,O.DEPTH_BUFFER_BIT,O.NEAREST);Ot.bindFramebuffer(O.READ_FRAMEBUFFER,null),Ot.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(J!==0||A.isRenderTargetTexture||Ht.has(A)){const cn=Ht.get(A),sn=Ht.get(Z);Ot.bindFramebuffer(O.READ_FRAMEBUFFER,Ds),Ot.bindFramebuffer(O.DRAW_FRAMEBUFFER,_h);for(let Pn=0;Pn<Dt;Pn++)Ze?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,cn.__webglTexture,J,$t+Pn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,cn.__webglTexture,J),Hn?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,sn.__webglTexture,Tt,Je+Pn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,sn.__webglTexture,Tt),J!==0?O.blitFramebuffer(kt,ne,Bt,Ft,xe,Pe,Bt,Ft,O.COLOR_BUFFER_BIT,O.NEAREST):Hn?O.copyTexSubImage3D(Le,Tt,xe,Pe,Je+Pn,kt,ne,Bt,Ft):O.copyTexSubImage2D(Le,Tt,xe,Pe,kt,ne,Bt,Ft);Ot.bindFramebuffer(O.READ_FRAMEBUFFER,null),Ot.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Hn?A.isDataTexture||A.isData3DTexture?O.texSubImage3D(Le,Tt,xe,Pe,Je,Bt,Ft,Dt,we,te,Ne.data):Z.isCompressedArrayTexture?O.compressedTexSubImage3D(Le,Tt,xe,Pe,Je,Bt,Ft,Dt,we,Ne.data):O.texSubImage3D(Le,Tt,xe,Pe,Je,Bt,Ft,Dt,we,te,Ne):A.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,Tt,xe,Pe,Bt,Ft,we,te,Ne.data):A.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,Tt,xe,Pe,Ne.width,Ne.height,we,Ne.data):O.texSubImage2D(O.TEXTURE_2D,Tt,xe,Pe,Bt,Ft,we,te,Ne);O.pixelStorei(O.UNPACK_ROW_LENGTH,ge),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Sn),O.pixelStorei(O.UNPACK_SKIP_PIXELS,ei),O.pixelStorei(O.UNPACK_SKIP_ROWS,De),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Ia),Tt===0&&Z.generateMipmaps&&O.generateMipmap(Le),Ot.unbindTexture()},this.initRenderTarget=function(A){Ht.get(A).__webglFramebuffer===void 0&&le.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?le.setTextureCube(A,0):A.isData3DTexture?le.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?le.setTexture2DArray(A,0):le.setTexture2D(A,0),Ot.unbindTexture()},this.resetState=function(){B=0,z=0,q=null,Ot.reset(),It.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorSpace=Ce._getDrawingBufferColorSpace(e),i.unpackColorSpace=Ce._getUnpackColorSpace()}}const D_={type:"change"},hh={type:"start"},U_={type:"end"},eu=new Ff,N_=new Pa,Yb=Math.cos(70*vm.DEG2RAD),gn=new Q,Wn=2*Math.PI,Ve={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},dh=1e-6;class qb extends Gy{constructor(e,i=null){super(e,i),this.state=Ve.NONE,this.target=new Q,this.cursor=new Q,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Qs.ROTATE,MIDDLE:Qs.DOLLY,RIGHT:Qs.PAN},this.touches={ONE:Js.ROTATE,TWO:Js.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new Q,this._lastQuaternion=new ms,this._lastTargetPosition=new Q,this._quat=new ms().setFromUnitVectors(e.up,new Q(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new $m,this._sphericalDelta=new $m,this._scale=1,this._panOffset=new Q,this._rotateStart=new ce,this._rotateEnd=new ce,this._rotateDelta=new ce,this._panStart=new ce,this._panEnd=new ce,this._panDelta=new ce,this._dollyStart=new ce,this._dollyEnd=new ce,this._dollyDelta=new ce,this._dollyDirection=new Q,this._mouse=new ce,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=jb.bind(this),this._onPointerDown=Wb.bind(this),this._onPointerUp=Zb.bind(this),this._onContextMenu=nA.bind(this),this._onMouseWheel=Jb.bind(this),this._onKeyDown=$b.bind(this),this._onTouchStart=tA.bind(this),this._onTouchMove=eA.bind(this),this._onMouseDown=Kb.bind(this),this._onMouseMove=Qb.bind(this),this._interceptControlDown=iA.bind(this),this._interceptControlUp=aA.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(D_),this.update(),this.state=Ve.NONE}update(e=null){const i=this.object.position;gn.copy(i).sub(this.target),gn.applyQuaternion(this._quat),this._spherical.setFromVector3(gn),this.autoRotate&&this.state===Ve.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let r=this.minAzimuthAngle,u=this.maxAzimuthAngle;isFinite(r)&&isFinite(u)&&(r<-Math.PI?r+=Wn:r>Math.PI&&(r-=Wn),u<-Math.PI?u+=Wn:u>Math.PI&&(u-=Wn),r<=u?this._spherical.theta=Math.max(r,Math.min(u,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(r+u)/2?Math.max(r,this._spherical.theta):Math.min(u,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let f=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const h=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),f=h!=this._spherical.radius}if(gn.setFromSpherical(this._spherical),gn.applyQuaternion(this._quatInverse),i.copy(this.target).add(gn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let h=null;if(this.object.isPerspectiveCamera){const d=gn.length();h=this._clampDistance(d*this._scale);const g=d-h;this.object.position.addScaledVector(this._dollyDirection,g),this.object.updateMatrixWorld(),f=!!g}else if(this.object.isOrthographicCamera){const d=new Q(this._mouse.x,this._mouse.y,0);d.unproject(this.object);const g=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),f=g!==this.object.zoom;const m=new Q(this._mouse.x,this._mouse.y,0);m.unproject(this.object),this.object.position.sub(m).add(d),this.object.updateMatrixWorld(),h=gn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;h!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(h).add(this.object.position):(eu.origin.copy(this.object.position),eu.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(eu.direction))<Yb?this.object.lookAt(this.target):(N_.setFromNormalAndCoplanarPoint(this.object.up,this.target),eu.intersectPlane(N_,this.target))))}else if(this.object.isOrthographicCamera){const h=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),h!==this.object.zoom&&(this.object.updateProjectionMatrix(),f=!0)}return this._scale=1,this._performCursorZoom=!1,f||this._lastPosition.distanceToSquared(this.object.position)>dh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>dh||this._lastTargetPosition.distanceToSquared(this.target)>dh?(this.dispatchEvent(D_),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Wn/60*this.autoRotateSpeed*e:Wn/60/60*this.autoRotateSpeed}_getZoomScale(e){const i=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*i)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,i){gn.setFromMatrixColumn(i,0),gn.multiplyScalar(-e),this._panOffset.add(gn)}_panUp(e,i){this.screenSpacePanning===!0?gn.setFromMatrixColumn(i,1):(gn.setFromMatrixColumn(i,0),gn.crossVectors(this.object.up,gn)),gn.multiplyScalar(e),this._panOffset.add(gn)}_pan(e,i){const r=this.domElement;if(this.object.isPerspectiveCamera){const u=this.object.position;gn.copy(u).sub(this.target);let f=gn.length();f*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*f/r.clientHeight,this.object.matrix),this._panUp(2*i*f/r.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/r.clientWidth,this.object.matrix),this._panUp(i*(this.object.top-this.object.bottom)/this.object.zoom/r.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,i){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const r=this.domElement.getBoundingClientRect(),u=e-r.left,f=i-r.top,h=r.width,d=r.height;this._mouse.x=u/h*2-1,this._mouse.y=-(f/d)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const i=this.domElement;this._rotateLeft(Wn*this._rotateDelta.x/i.clientHeight),this._rotateUp(Wn*this._rotateDelta.y/i.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let i=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Wn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),i=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Wn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),i=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Wn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),i=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Wn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),i=!0;break}i&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),u=.5*(e.pageY+i.y);this._rotateStart.set(r,u)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),u=.5*(e.pageY+i.y);this._panStart.set(r,u)}}_handleTouchStartDolly(e){const i=this._getSecondPointerPosition(e),r=e.pageX-i.x,u=e.pageY-i.y,f=Math.sqrt(r*r+u*u);this._dollyStart.set(0,f)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const r=this._getSecondPointerPosition(e),u=.5*(e.pageX+r.x),f=.5*(e.pageY+r.y);this._rotateEnd.set(u,f)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const i=this.domElement;this._rotateLeft(Wn*this._rotateDelta.x/i.clientHeight),this._rotateUp(Wn*this._rotateDelta.y/i.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),u=.5*(e.pageY+i.y);this._panEnd.set(r,u)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const i=this._getSecondPointerPosition(e),r=e.pageX-i.x,u=e.pageY-i.y,f=Math.sqrt(r*r+u*u);this._dollyEnd.set(0,f),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const h=(e.pageX+i.x)*.5,d=(e.pageY+i.y)*.5;this._updateZoomParameters(h,d)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let i=0;i<this._pointers.length;i++)if(this._pointers[i]==e.pointerId){this._pointers.splice(i,1);return}}_isTrackingPointer(e){for(let i=0;i<this._pointers.length;i++)if(this._pointers[i]==e.pointerId)return!0;return!1}_trackPointer(e){let i=this._pointerPositions[e.pointerId];i===void 0&&(i=new ce,this._pointerPositions[e.pointerId]=i),i.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const i=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[i]}_customWheelEvent(e){const i=e.deltaMode,r={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(i){case 1:r.deltaY*=16;break;case 2:r.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(r.deltaY*=10),r}}function Wb(o){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(o.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(o)&&(this._addPointer(o),o.pointerType==="touch"?this._onTouchStart(o):this._onMouseDown(o)))}function jb(o){this.enabled!==!1&&(o.pointerType==="touch"?this._onTouchMove(o):this._onMouseMove(o))}function Zb(o){switch(this._removePointer(o),this._pointers.length){case 0:this.domElement.releasePointerCapture(o.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(U_),this.state=Ve.NONE;break;case 1:const e=this._pointers[0],i=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:i.x,pageY:i.y});break}}function Kb(o){let e;switch(o.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Qs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(o),this.state=Ve.DOLLY;break;case Qs.ROTATE:if(o.ctrlKey||o.metaKey||o.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(o),this.state=Ve.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(o),this.state=Ve.ROTATE}break;case Qs.PAN:if(o.ctrlKey||o.metaKey||o.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(o),this.state=Ve.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(o),this.state=Ve.PAN}break;default:this.state=Ve.NONE}this.state!==Ve.NONE&&this.dispatchEvent(hh)}function Qb(o){switch(this.state){case Ve.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(o);break;case Ve.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(o);break;case Ve.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(o);break}}function Jb(o){this.enabled===!1||this.enableZoom===!1||this.state!==Ve.NONE||(o.preventDefault(),this.dispatchEvent(hh),this._handleMouseWheel(this._customWheelEvent(o)),this.dispatchEvent(U_))}function $b(o){this.enabled!==!1&&this._handleKeyDown(o)}function tA(o){switch(this._trackPointer(o),this._pointers.length){case 1:switch(this.touches.ONE){case Js.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(o),this.state=Ve.TOUCH_ROTATE;break;case Js.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(o),this.state=Ve.TOUCH_PAN;break;default:this.state=Ve.NONE}break;case 2:switch(this.touches.TWO){case Js.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(o),this.state=Ve.TOUCH_DOLLY_PAN;break;case Js.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(o),this.state=Ve.TOUCH_DOLLY_ROTATE;break;default:this.state=Ve.NONE}break;default:this.state=Ve.NONE}this.state!==Ve.NONE&&this.dispatchEvent(hh)}function eA(o){switch(this._trackPointer(o),this.state){case Ve.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(o),this.update();break;case Ve.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(o),this.update();break;case Ve.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(o),this.update();break;case Ve.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(o),this.update();break;default:this.state=Ve.NONE}}function nA(o){this.enabled!==!1&&o.preventDefault()}function iA(o){o.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function aA(o){o.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const L_="",Uo={iso:{label:"Isometric",direction:new Q(1,.72,-1)},front:{label:"Front",direction:new Q(0,0,-1)},back:{label:"Back",direction:new Q(0,0,1)},left:{label:"Left",direction:new Q(-1,0,0)},right:{label:"Right",direction:new Q(1,0,0)},top:{label:"Top",direction:new Q(0,1,0)},bottom:{label:"Bottom",direction:new Q(0,-1,0)}};for(const o of Object.values(Uo))o.direction.normalize();function sA({activeView:o,onView:e}){const[i,r]=He.useState({x:-24,y:-35}),[u,f]=He.useState({x:12,y:12}),h=He.useRef(null),d=He.useRef(!1),g=He.useRef(null),m=[["front","Front"],["back","Back"],["left","Left"],["right","Right"],["top","Top"],["bottom","Bottom"]];He.useEffect(()=>{(()=>{const y=g.current;if(!y)return;const x=Array.from(y.querySelectorAll(".orientation-face"));for(const P of x)P.style.pointerEvents="auto";requestAnimationFrame(()=>{for(const P of x){const L=P.getBoundingClientRect(),C=document.elementFromPoint(L.left+L.width/2,L.top+L.height/2);P.style.pointerEvents=C===P?"auto":"none"}})})()},[i]);const v=R=>{R.button===0&&(R.currentTarget.setPointerCapture(R.pointerId),h.current={kind:"cube",pointerId:R.pointerId,startX:R.clientX,startY:R.clientY,rotationX:i.x,rotationY:i.y,moved:!1})},p=R=>{R.button===0&&(R.currentTarget.setPointerCapture(R.pointerId),h.current={kind:"widget",pointerId:R.pointerId,startX:R.clientX,startY:R.clientY,positionX:u.x,positionY:u.y,moved:!1})},S=R=>{const y=h.current;if(!y||y.pointerId!==R.pointerId)return;const x=R.clientX-y.startX,P=R.clientY-y.startY;Math.abs(x)+Math.abs(P)>3&&(y.moved=!0),y.kind==="cube"?r({x:Math.max(-180,Math.min(180,y.rotationX-P*.45)),y:y.rotationY+x*.45}):f({x:Math.max(8,y.positionX+x),y:Math.max(8,y.positionY+P)})},M=R=>{const y=h.current;y?.pointerId===R.pointerId&&(d.current=y.moved,h.current=null,window.setTimeout(()=>{d.current=!1},y.kind==="cube"?250:0))},b=(R,y)=>{const x=h.current;x?.kind==="cube"&&x.pointerId===y.pointerId&&(x.moved||e(R),d.current=!0,window.setTimeout(()=>{d.current=!1},250))};return xt.jsxs("div",{className:"orientation-cube-wrap",style:{left:u.x,top:u.y,right:"auto",bottom:"auto"},children:[xt.jsx("div",{className:"orientation-cube-label",title:"Drag to move the orientation cube",onPointerDown:p,onPointerMove:S,onPointerUp:M,onPointerCancel:M,children:"View"}),xt.jsx("div",{className:"orientation-cube",ref:g,"aria-label":"Standard model views",style:{transform:`rotateX(${i.x}deg) rotateY(${i.y}deg)`},onPointerMove:S,onPointerUp:M,onPointerCancel:M,children:m.map(([R,y])=>xt.jsx("button",{className:`orientation-face orientation-face-${R} ${o===R?"active":""}`,onPointerDown:v,onPointerUp:x=>b(R,x),onClick:x=>{if(d.current){x.preventDefault();return}e(R)},title:`${y} view`,"aria-label":`${y} view`,children:y},R))})]})}async function O_(o){const e=await fetch(`${L_}${o}`);if(!e.ok)throw new Error(`Request failed: ${e.status}`);return e.json()}async function P_(o,e){const i=await fetch(`${L_}${o}`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)}),r=await i.json();if(!i.ok)throw new Error(r.error||`Request failed: ${i.status}`);return r}function rA(o="rift-sawn-white-oak"){const e=document.createElement("canvas");e.width=1024,e.height=1024;const i=e.getContext("2d");i.fillStyle=o==="hard-maple"?"#d9b382":"#c9b58f",i.fillRect(0,0,e.width,e.height);let r=o==="hard-maple"?719:1937;const u=()=>(r=(r*9301+49297)%233280,r/233280);for(let h=0;h<130;h++){const d=u()*e.width,g=(u()-.5)*(o==="hard-maple"?16:34);i.beginPath(),i.moveTo(d,-20),i.bezierCurveTo(d+g*.1,250,d+g,720,d+g*.25,1044),i.strokeStyle=u()>.5?`rgba(82,58,34,${.035+u()*.1})`:`rgba(255,244,210,${.06+u()*.12})`,i.lineWidth=o==="hard-maple"?.8+u()*3:1.2+u()*5,i.stroke()}const f=new Ny(e);return f.wrapS=mo,f.wrapT=mo,f.colorSpace=qn,f.anisotropy=8,f}const ph={};function z_(o){return ph[o]||(ph[o]=rA(o)),ph[o]}function oA(o){const e=o.name.match(/(?:Base|Upper)_Cabinet_(\d+)/i)||o.name.match(/(?:Base|Upper)_Faceframe_(\d+)/i)||o.name.match(/(?:Base|Upper)_Door_(\d+)/i)||o.name.match(/Slide_Mount_(\d+)/i)||o.name.match(/Drawer_(?:Front|Box)_(\d+)/i);if(!e)return null;const i=Number(e[1]);return o.name.match(/^Drawer_/i)?Math.ceil(i/3):i}function lA(o){const e=oA(o),i=o.name.toLowerCase(),r=(o.type||"").toLowerCase();let u="Cabinets",f=e?`Cabinet ${String(e).padStart(2,"0")}`:"Other",h=o.type||"Other";return i.includes("upper")?f=e?`Upper Cabinet ${String(e).padStart(2,"0")}`:"Upper Cabinets":i.includes("base")?f=e?`Base Cabinet ${String(e).padStart(2,"0")}`:"Base Cabinets":r==="countertop"?(u="Room",f="Countertop"):r==="toe kick"||r==="seam panel"?(u="Room",f="Toe Kicks"):(r==="wall"||r==="floor")&&(u="Room",f="Room References"),r==="drawer front"||r==="drawer box"||i.includes("drawer")?h="Drawers":r==="faceframe"?h="Faceframe":r==="back panel"?h="Back Panels":r==="brace"||r==="slide mount"?h="Braces":r==="cabinet carcass"?h="Carcass":r==="door"&&(h="Doors"),{root:u,cabinet:f,category:h}}function uA(o){const e={};for(const i of o){const r=lA(i);e[r.root]||={},e[r.root][r.cabinet]||={},e[r.root][r.cabinet][r.category]||=[],e[r.root][r.cabinet][r.category].push(i)}return e}function I_({hidden:o}){return o?xt.jsxs("svg",{viewBox:"0 0 24 12","aria-hidden":"true",children:[xt.jsx("path",{d:"M2 6 Q12 1 22 6 Q12 11 2 6"}),xt.jsx("path",{d:"M4 9l-1 2M8 10l-.5 2M12 11v2M16 10l.5 2M20 9l1 2"})]}):xt.jsxs("svg",{viewBox:"0 0 24 16","aria-hidden":"true",children:[xt.jsx("path",{d:"M2 8 Q12 0 22 8 Q12 16 2 8"}),xt.jsx("circle",{cx:"12",cy:"8",r:"3"})]})}function cA({parts:o,hiddenIds:e,selectedId:i,onSelect:r,onReady:u,onViewChange:f}){const h=He.useRef(null),d=He.useRef({scene:null,camera:null,renderer:null,controls:null,meshes:new Map,fit:null});return He.useEffect(()=>{const g=h.current,m=new Cy;m.background=new Re("#faf7f2");const v=new nh(-100,100,100,-100,.1,1e4);v.position.set(220,170,220);const p=new kb({antialias:!0});p.setPixelRatio(Math.min(window.devicePixelRatio,2)),p.setSize(g.clientWidth,g.clientHeight),p.outputColorSpace=qn,g.appendChild(p.domElement);const S=new qb(v,p.domElement);S.enableDamping=!0,S.dampingFactor=.08,S.target.set(0,25,0);const M=()=>{const C=v.position.clone().sub(S.target).normalize();let G="iso",B=-1/0;for(const[z,q]of Object.entries(Uo)){const D=C.dot(q.direction);D>B&&(G=z,B=D)}f(B>.9995?G:"iso")};S.addEventListener("change",M),m.add(new Py(16777215,6245173,2.2));const b=new By(16777215,2.3);b.position.set(180,260,180),m.add(b),d.current={scene:m,camera:v,renderer:p,controls:S,meshes:new Map};const R=()=>{v.updateProjectionMatrix(),p.setSize(g.clientWidth,g.clientHeight),d.current.fit?.()},y=new ResizeObserver(R);y.observe(g);const x=()=>{const C=new ur;for(const _t of d.current.meshes.values())C.expandByObject(_t);if(C.isEmpty())return;const G=C.getCenter(new Q),z=C.getSize(new Q).length()/2,q=Uo.iso.direction.clone(),D=z*4;v.up.set(0,1,0),S.target.copy(G),v.position.copy(G).add(q.clone().multiplyScalar(D)),v.lookAt(S.target),v.updateMatrixWorld(!0);const w=new Q(1,0,0).applyQuaternion(v.quaternion),X=new Q(0,1,0).applyQuaternion(v.quaternion),rt=[new Q(C.min.x,C.min.y,C.min.z),new Q(C.min.x,C.min.y,C.max.z),new Q(C.min.x,C.max.y,C.min.z),new Q(C.min.x,C.max.y,C.max.z),new Q(C.max.x,C.min.y,C.min.z),new Q(C.max.x,C.min.y,C.max.z),new Q(C.max.x,C.max.y,C.min.z),new Q(C.max.x,C.max.y,C.max.z)];let ct=0,K=0;for(const _t of rt){const vt=_t.sub(G);ct=Math.max(ct,Math.abs(vt.dot(w))),K=Math.max(K,Math.abs(vt.dot(X)))}const it=g.clientWidth/g.clientHeight,F=Math.max(K*2,ct*2/it)*1.15,ot=F*.08,k=G.clone().sub(X.multiplyScalar(ot));S.target.copy(k),v.position.copy(k).add(q.clone().multiplyScalar(D)),v.lookAt(k),v.left=-F*it/2,v.right=F*it/2,v.top=F/2,v.bottom=-F/2,v.zoom=1,v.near=Math.max(.1,D/1e3),v.far=Math.max(1e4,D*20),v.updateProjectionMatrix(),S.update(),Object.assign(window,{__cameraDebug:{camera:v,controls:S,radius:z,distance:D,target:S.target.toArray(),position:v.position.toArray(),left:v.left,right:v.right,top:v.top,bottom:v.bottom}})};let P;const L=()=>{S.update(),p.render(m,v),P=requestAnimationFrame(L)};return L(),d.current.fit=x,u?.({fit:x,setView:C=>{const G=Uo[C];if(!G)return;const B=v.position.distanceTo(S.target);v.up.copy(C==="top"?new Q(0,0,-1):C==="bottom"?new Q(0,0,1):new Q(0,1,0)),v.position.copy(S.target).addScaledVector(G.direction,B),v.lookAt(S.target),v.updateProjectionMatrix(),S.update(),f(C)},zoom:C=>{if(v.isOrthographicCamera){v.zoom=vm.clamp(v.zoom/C,.25,4),v.updateProjectionMatrix(),S.update();return}const G=v.position.clone().sub(S.target);G.multiplyScalar(C),v.position.copy(S.target).add(G),S.update()}}),()=>{cancelAnimationFrame(P),y.disconnect(),S.removeEventListener("change",M),S.dispose(),p.dispose(),g.removeChild(p.domElement)}},[]),He.useEffect(()=>{const{scene:g,meshes:m}=d.current;if(g){for(const[v,p]of m)g.remove(p),p.geometry.dispose(),p.material.dispose();m.clear();for(const v of o){const p=new Sr(v.width,v.height,v.length),S=v.texture==="rift-sawn-white-oak"?z_("rift-sawn-white-oak"):v.texture==="hard-maple"?z_("hard-maple"):null,M=S?new Wm({map:S,color:v.color||"#ffffff",roughness:.78}):new Wm({color:v.color||"#e6cfa8",roughness:.82}),b=new Fi(p,M);b.position.set(v.x+v.width/2,v.y+v.height/2,v.z+v.length/2),b.userData.partId=v.id,b.visible=!e.has(v.id),g.add(b),m.set(v.id,b)}d.current.fit?.(),requestAnimationFrame(()=>d.current.fit?.())}},[o,e]),He.useEffect(()=>{const{meshes:g}=d.current;for(const[m,v]of g)v.material.emissive?.set(m===i?"#8f5424":"#000000"),v.material.emissiveIntensity=m===i?.18:0},[i]),He.useEffect(()=>{const g=h.current,m=d.current.renderer;if(!g||!m)return;const v=p=>{const S=g.getBoundingClientRect(),M=new ce((p.clientX-S.left)/S.width*2-1,-((p.clientY-S.top)/S.height)*2+1),b=new Hy;b.setFromCamera(M,d.current.camera);const R=b.intersectObjects(Array.from(d.current.meshes.values()).filter(y=>y.visible));R[0]&&r(R[0].object.userData.partId)};return m.domElement.addEventListener("click",v),()=>m.domElement.removeEventListener("click",v)},[r]),xt.jsx("div",{className:"three-viewport",ref:h})}function fA({part:o,onChange:e,onApply:i,onDelete:r}){const[u,f]=He.useState(!0);return o?xt.jsxs("details",{className:"inspector-section",open:u,onToggle:h=>f(h.currentTarget.open),children:[xt.jsx("summary",{children:"Part Details"}),xt.jsxs("div",{className:"inspector-section-content",children:[xt.jsxs("label",{children:["Part Name",xt.jsx("input",{value:o.name,onChange:h=>e("name",h.target.value)})]}),xt.jsx("div",{className:"inspector-grid",children:["width","length","height","x","y","z"].map(h=>xt.jsxs("label",{children:[h==="length"?"Depth / L (in)":`${h.toUpperCase()} (in)`,xt.jsx("input",{type:"number",step:"0.125",value:o[h],onChange:d=>e(h,Number(d.target.value))})]},h))}),xt.jsxs("label",{children:["Material",xt.jsxs("select",{value:o.material||"Birch Plywood",onChange:h=>e("material",h.target.value),children:[xt.jsx("option",{children:"Birch Plywood"}),xt.jsx("option",{children:"Hard Maple"}),xt.jsx("option",{children:"Poplar"}),xt.jsx("option",{children:"White Oak"}),xt.jsx("option",{children:"Rift-Sawn White Oak"})]})]}),xt.jsxs("label",{children:["Notes",xt.jsx("textarea",{rows:2,value:o.notes||"",onChange:h=>e("notes",h.target.value)})]}),xt.jsxs("div",{className:"inspector-actions",children:[xt.jsx("button",{className:"btn primary",onClick:i,children:"Apply Changes"}),xt.jsx("button",{className:"btn",onClick:r,children:"Delete"})]})]})]}):null}function hA(){const[o,e]=He.useState(null),[i,r]=He.useState([]),[u,f]=He.useState(null),[h,d]=He.useState(()=>new Set),[g,m]=He.useState(()=>new Set),[v,p]=He.useState(""),[S,M]=He.useState(!1),[b,R]=He.useState(null),[y,x]=He.useState(null),[P,L]=He.useState("iso"),C=He.useMemo(()=>uA(i),[i]),G=He.useCallback(K=>L(K),[]);He.useEffect(()=>{const K=new URLSearchParams(window.location.search);(async()=>{try{const F=await O_("/api/projects"),ot=K.get("job")||F.projects?.[0]?.slug;if(!ot)throw new Error("No projects found.");const k=await O_(`/api/projects/${encodeURIComponent(ot)}`);e(k.project),r(k.model?.parts||[]),f(k.model?.parts?.[0]?.id||null)}catch(F){p(F.message)}})()},[]),He.useEffect(()=>{const K=i.find(it=>it.id===u);x(K?{...K}:null)},[u,i]),He.useEffect(()=>{const K=[];for(const[it,F]of Object.entries(C))for(const[ot,k]of Object.entries(F))for(const _t of Object.keys(k))K.push(`category:${it}:${ot}:${_t}`);m(it=>new Set([...it,...K]))},[C]);const B=i.find(K=>K.id===u),z=(K,it)=>x(F=>({...F,[K]:it})),q=()=>{r(K=>K.map(it=>it.id===y.id?{...y,texture:y.material==="Hard Maple"?"hard-maple":y.material==="Rift-Sawn White Oak"?"rift-sawn-white-oak":""}:it)),M(!0)},D=async()=>{try{const K=await P_(`/api/projects/${o.slug}/model`,{model:{schemaVersion:1,assemblies:[],parts:i,dimensions:[]}});r(K.model?.parts||i),M(!1),p("3D model saved.")}catch(K){p(K.message)}},w=async()=>{if(!(S&&!window.confirm("Generate from 2D and discard your unsaved 3D edits?")))try{const K=await P_(`/api/projects/${o.slug}/generate-3d`,{defaultDepthIn:24});r(K.model?.parts||[]),f(K.model?.parts?.[0]?.id||null),M(!1),p(`Generated ${K.model?.parts?.length||0} 3D part(s).`)}catch(K){p(K.message)}},X=K=>d(it=>{const F=new Set(it);return F.has(K)?F.delete(K):F.add(K),F}),rt=K=>m(it=>{const F=new Set(it);return F.has(K)?F.delete(K):F.add(K),F}),ct=(K,it,F,ot,k=!0)=>{const _t=g.has(ot),vt=it.every(wt=>h.has(wt.id));return xt.jsxs("div",{className:`tree-folder level-${F}`,children:[xt.jsxs("div",{className:"tree-folder-header",children:[xt.jsx("button",{className:"icon-button",onClick:()=>rt(ot),"aria-label":_t?"Expand":"Collapse",children:_t?"▶":"▼"}),xt.jsx("button",{className:"visibility-button",onClick:()=>d(wt=>{const ee=new Set(wt);return it.forEach(_e=>vt?ee.delete(_e.id):ee.add(_e.id)),ee}),"aria-label":vt?"Show folder":"Hide folder",children:xt.jsx(I_,{hidden:vt})}),xt.jsx("span",{className:"folder-icon",children:"▰"}),xt.jsx("strong",{children:K}),xt.jsxs("span",{className:"tree-count",children:[it.filter(wt=>!h.has(wt.id)).length,"/",it.length]})]}),!_t&&k&&it.map(wt=>xt.jsxs("div",{className:`tree-part ${wt.id===u?"active":""}`,children:[xt.jsx("button",{className:"visibility-button",onClick:()=>X(wt.id),"aria-label":h.has(wt.id)?"Show part":"Hide part",children:xt.jsx(I_,{hidden:h.has(wt.id)})}),xt.jsx("button",{className:"part-select",onClick:()=>f(wt.id),children:wt.name})]},wt.id))]},ot)};return xt.jsxs("div",{className:"app-shell",children:[xt.jsxs("header",{className:"topbar",children:[xt.jsx("div",{className:"brand",children:"SketchUp Shop Documents — 3D Model View"}),xt.jsx("div",{className:"meta",children:o?`Job: ${o.slug} | Units: ${o.units}`:"Loading job..."})]}),xt.jsxs("div",{className:"main-layout",children:[xt.jsxs("nav",{className:"sidebar",children:[xt.jsx("h3",{children:"Workspace"}),xt.jsxs("ul",{className:"nav-list",children:[xt.jsx("li",{children:xt.jsx("a",{href:"index.html",children:"1. Project Hub"})}),xt.jsx("li",{children:xt.jsx("a",{href:o?`sketch.html?job=${encodeURIComponent(o.slug)}`:"sketch.html",children:"2. 2D Sketch"})}),xt.jsx("li",{children:xt.jsx("a",{className:"active",href:o?`model3d.html?job=${encodeURIComponent(o.slug)}`:"model3d.html",children:"3. 3D Model View"})}),xt.jsx("li",{children:xt.jsx("a",{className:"disabled",href:"#",children:"4. Floor Plan (Next)"})}),xt.jsx("li",{children:xt.jsx("a",{className:"disabled",href:"#",children:"5. Exploded View (Next)"})}),xt.jsx("li",{children:xt.jsx("a",{className:"disabled",href:"#",children:"6. Cut List (Next)"})}),xt.jsx("li",{children:xt.jsx("a",{className:"disabled",href:"#",children:"7. Heuristic Layout (Next)"})}),xt.jsx("li",{children:xt.jsx("a",{className:"disabled",href:"#",children:"8. Material Buy List (Next)"})}),xt.jsx("li",{children:xt.jsx("a",{className:"disabled",href:"#",children:"9. Materials Catalog (Next)"})}),xt.jsx("li",{children:xt.jsx("a",{className:"disabled",href:"#",children:"10. Build Book (Next)"})})]})]}),xt.jsxs("main",{className:"content",children:[xt.jsxs("div",{className:"page-header",children:[xt.jsxs("div",{children:[xt.jsx("h1",{children:o?`3D Model — ${o.name}`:"3D Model View"}),xt.jsx("p",{children:"Rotate, zoom, and inspect each cabinet part."})]}),xt.jsxs("div",{className:"header-actions",children:[xt.jsx("button",{className:"btn",onClick:w,children:"Generate from 2D"}),xt.jsx("button",{className:"btn primary",onClick:D,children:"Save 3D Model"})]})]}),v&&xt.jsx("div",{className:"notice",children:v}),xt.jsxs("div",{className:"three-layout",children:[xt.jsxs("div",{className:"three-stage",children:[xt.jsx(cA,{parts:i,hiddenIds:h,selectedId:u,onSelect:f,onReady:R,onViewChange:G}),xt.jsxs("div",{className:"three-toolbar",children:[xt.jsxs("label",{className:"view-preset-control",children:[xt.jsx("span",{children:"View"}),xt.jsx("select",{value:P,onChange:K=>b?.setView(K.target.value),children:Object.entries(Uo).map(([K,it])=>xt.jsx("option",{value:K,children:it.label},K))})]}),xt.jsx("button",{className:"btn",onClick:()=>b?.fit(),children:"Fit to View"}),xt.jsx("button",{className:"btn",onClick:()=>b?.zoom(.82),children:"Zoom In"}),xt.jsx("button",{className:"btn",onClick:()=>b?.zoom(1.22),children:"Zoom Out"})]}),xt.jsx(sA,{activeView:P,onView:K=>b?.setView(K)})]}),xt.jsxs("aside",{className:"panel",children:[xt.jsx("h2",{children:"Cabinet Parts"}),xt.jsx("div",{className:"part-tree",children:Object.entries(C).map(([K,it])=>{const F=Object.values(it).flatMap(k=>Object.values(k).flat()),ot=`root:${K}`;return xt.jsxs("div",{className:"tree-root",children:[ct(K,F,0,ot,!1),!g.has(ot)&&Object.entries(it).map(([k,_t])=>{const vt=Object.values(_t).flat(),wt=`cabinet:${K}:${k}`;return xt.jsxs("div",{className:"tree-cabinet",children:[ct(k,vt,1,wt,!1),!g.has(wt)&&Object.entries(_t).map(([ee,_e])=>ct(ee,_e,2,`category:${K}:${k}:${ee}`))]},k)})]},K)})}),B&&xt.jsx(fA,{part:y||B,onChange:z,onApply:q,onDelete:()=>{r(K=>K.filter(it=>it.id!==u)),f(null),M(!0)}})]})]})]})]})]})}JS.createRoot(document.getElementById("model3d-root")).render(xt.jsx(hA,{}))})();
