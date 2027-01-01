(function(){"use strict";var Tc={exports:{}},ho={};var Hp;function VS(){if(Hp)return ho;Hp=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(r,u,f){var h=null;if(f!==void 0&&(h=""+f),u.key!==void 0&&(h=""+u.key),"key"in u){f={};for(var d in u)d!=="key"&&(f[d]=u[d])}else f=u;return u=f.ref,{$$typeof:o,type:r,key:h,ref:u!==void 0?u:null,props:f}}return ho.Fragment=e,ho.jsx=i,ho.jsxs=i,ho}var Gp;function XS(){return Gp||(Gp=1,Tc.exports=VS()),Tc.exports}var Lt=XS(),bc={exports:{}},oe={};var Vp;function kS(){if(Vp)return oe;Vp=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),u=Symbol.for("react.profiler"),f=Symbol.for("react.consumer"),h=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),g=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),m=Symbol.for("react.activity"),y=Symbol.for("react.view_transition"),M=Symbol.iterator;function A(B){return B===null||typeof B!="object"?null:(B=M&&B[M]||B["@@iterator"],typeof B=="function"?B:null)}var C={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},x=Object.assign,S={};function L(B,ft,$){this.props=B,this.context=ft,this.refs=S,this.updater=$||C}L.prototype.isReactComponent={},L.prototype.setState=function(B,ft){if(typeof B!="object"&&typeof B!="function"&&B!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,B,ft,"setState")},L.prototype.forceUpdate=function(B){this.updater.enqueueForceUpdate(this,B,"forceUpdate")};function P(){}P.prototype=L.prototype;function D(B,ft,$){this.props=B,this.context=ft,this.refs=S,this.updater=$||C}var X=D.prototype=new P;X.constructor=D,x(X,L.prototype),X.isPureReactComponent=!0;var F=Array.isArray;function I(){}var q={H:null,A:null,T:null,S:null},w=Object.prototype.hasOwnProperty;function R(B,ft,$){var st=$.ref;return{$$typeof:o,type:B,key:ft,ref:st!==void 0?st:null,props:$}}function O(B,ft){return R(B.type,ft,B.props)}function Z(B){return typeof B=="object"&&B!==null&&B.$$typeof===o}function it(B){var ft={"=":"=0",":":"=2"};return"$"+B.replace(/[=:]/g,function($){return ft[$]})}var ct=/\/+/g;function rt(B,ft){return typeof B=="object"&&B!==null&&B.key!=null?it(""+B.key):ft.toString(36)}function V(B){switch(B.status){case"fulfilled":return B.value;case"rejected":throw B.reason;default:switch(typeof B.status=="string"?B.then(I,I):(B.status="pending",B.then(function(ft){B.status==="pending"&&(B.status="fulfilled",B.value=ft)},function(ft){B.status==="pending"&&(B.status="rejected",B.reason=ft)})),B.status){case"fulfilled":return B.value;case"rejected":throw B.reason}}throw B}function ut(B,ft,$,st,xt){var Ut=typeof B;(Ut==="undefined"||Ut==="boolean")&&(B=null);var At=!1;if(B===null)At=!0;else switch(Ut){case"bigint":case"string":case"number":At=!0;break;case"object":switch(B.$$typeof){case o:case e:At=!0;break;case v:return At=B._init,ut(At(B._payload),ft,$,st,xt)}}if(At)return xt=xt(B),At=st===""?"."+rt(B,0):st,F(xt)?($="",At!=null&&($=At.replace(ct,"$&/")+"/"),ut(xt,ft,$,"",function(z){return z})):xt!=null&&(Z(xt)&&(xt=O(xt,$+(xt.key==null||B&&B.key===xt.key?"":(""+xt.key).replace(ct,"$&/")+"/")+At)),ft.push(xt)),1;At=0;var Mt=st===""?".":st+":";if(F(B))for(var qt=0;qt<B.length;qt++)st=B[qt],Ut=Mt+rt(st,qt),At+=ut(st,ft,$,Ut,xt);else if(qt=A(B),typeof qt=="function")for(B=qt.call(B),qt=0;!(st=B.next()).done;)st=st.value,Ut=Mt+rt(st,qt++),At+=ut(st,ft,$,Ut,xt);else if(Ut==="object"){if(typeof B.then=="function")return ut(V(B),ft,$,st,xt);throw ft=String(B),Error("Objects are not valid as a React child (found: "+(ft==="[object Object]"?"object with keys {"+Object.keys(B).join(", ")+"}":ft)+"). If you meant to render a collection of children, use an array instead.")}return At}function k(B,ft,$){if(B==null)return B;var st=[],xt=0;return ut(B,st,"","",function(Ut){return ft.call($,Ut,xt++)}),st}function gt(B){if(B._status===-1){var ft=B._result,$=ft();$.then(function(st){(B._status===0||B._status===-1)&&(B._status=1,B._result=st,$.status===void 0&&($.status="fulfilled",$.value=st))},function(st){(B._status===0||B._status===-1)&&(B._status=2,B._result=st,$.status===void 0&&($.status="rejected",$.reason=st))}),B._status===-1&&(B._status=0,B._result=$)}if(B._status===1)return B._result.default;throw B._result}var vt=typeof reportError=="function"?reportError:function(B){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var ft=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof B=="object"&&B!==null&&typeof B.message=="string"?String(B.message):String(B),error:B});if(!window.dispatchEvent(ft))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",B);return}console.error(B)};function Gt(B){var ft=q.T,$={};$.types=ft!==null?ft.types:null,q.T=$;try{var st=B(),xt=q.S;xt!==null&&xt($,st),typeof st=="object"&&st!==null&&typeof st.then=="function"&&st.then(I,vt)}catch(Ut){vt(Ut)}finally{ft!==null&&$.types!==null&&(ft.types=$.types),q.T=ft}}function re(B){var ft=q.T;if(ft!==null){var $=ft.types;$===null?ft.types=[B]:$.indexOf(B)===-1&&$.push(B)}else Gt(re.bind(null,B))}var be={map:k,forEach:function(B,ft,$){k(B,function(){ft.apply(this,arguments)},$)},count:function(B){var ft=0;return k(B,function(){ft++}),ft},toArray:function(B){return k(B,function(ft){return ft})||[]},only:function(B){if(!Z(B))throw Error("React.Children.only expected to receive a single React element child.");return B}};return oe.Activity=m,oe.Children=be,oe.Component=L,oe.Fragment=i,oe.Profiler=u,oe.PureComponent=D,oe.StrictMode=r,oe.Suspense=g,oe.ViewTransition=y,oe.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=q,oe.__COMPILER_RUNTIME={__proto__:null,c:function(B){return q.H.useMemoCache(B)}},oe.addTransitionType=re,oe.cache=function(B){return function(){return B.apply(null,arguments)}},oe.cacheSignal=function(){return null},oe.cloneElement=function(B,ft,$){if(B==null)throw Error("The argument must be a React element, but you passed "+B+".");var st=x({},B.props),xt=B.key;if(ft!=null)for(Ut in ft.key!==void 0&&(xt=""+ft.key),ft)!w.call(ft,Ut)||Ut==="key"||Ut==="__self"||Ut==="__source"||Ut==="ref"&&ft.ref===void 0||(st[Ut]=ft[Ut]);var Ut=arguments.length-2;if(Ut===1)st.children=$;else if(1<Ut){for(var At=Array(Ut),Mt=0;Mt<Ut;Mt++)At[Mt]=arguments[Mt+2];st.children=At}return R(B.type,xt,st)},oe.createContext=function(B){return B={$$typeof:h,_currentValue:B,_currentValue2:B,_threadCount:0,Provider:null,Consumer:null},B.Provider=B,B.Consumer={$$typeof:f,_context:B},B},oe.createElement=function(B,ft,$){var st,xt={},Ut=null;if(ft!=null)for(st in ft.key!==void 0&&(Ut=""+ft.key),ft)w.call(ft,st)&&st!=="key"&&st!=="__self"&&st!=="__source"&&(xt[st]=ft[st]);var At=arguments.length-2;if(At===1)xt.children=$;else if(1<At){for(var Mt=Array(At),qt=0;qt<At;qt++)Mt[qt]=arguments[qt+2];xt.children=Mt}if(B&&B.defaultProps)for(st in At=B.defaultProps,At)xt[st]===void 0&&(xt[st]=At[st]);return R(B,Ut,xt)},oe.createRef=function(){return{current:null}},oe.forwardRef=function(B){return{$$typeof:d,render:B}},oe.isValidElement=Z,oe.lazy=function(B){return{$$typeof:v,_payload:{_status:-1,_result:B},_init:gt}},oe.memo=function(B,ft){return{$$typeof:p,type:B,compare:ft===void 0?null:ft}},oe.startTransition=Gt,oe.unstable_useCacheRefresh=function(){return q.H.useCacheRefresh()},oe.use=function(B){return q.H.use(B)},oe.useActionState=function(B,ft,$){return q.H.useActionState(B,ft,$)},oe.useCallback=function(B,ft){return q.H.useCallback(B,ft)},oe.useContext=function(B){return q.H.useContext(B)},oe.useDebugValue=function(){},oe.useDeferredValue=function(B,ft){return q.H.useDeferredValue(B,ft)},oe.useEffect=function(B,ft){return q.H.useEffect(B,ft)},oe.useEffectEvent=function(B){return q.H.useEffectEvent(B)},oe.useId=function(){return q.H.useId()},oe.useImperativeHandle=function(B,ft,$){return q.H.useImperativeHandle(B,ft,$)},oe.useInsertionEffect=function(B,ft){return q.H.useInsertionEffect(B,ft)},oe.useLayoutEffect=function(B,ft){return q.H.useLayoutEffect(B,ft)},oe.useMemo=function(B,ft){return q.H.useMemo(B,ft)},oe.useOptimistic=function(B,ft){return q.H.useOptimistic(B,ft)},oe.useReducer=function(B,ft,$){return q.H.useReducer(B,ft,$)},oe.useRef=function(B){return q.H.useRef(B)},oe.useState=function(B){return q.H.useState(B)},oe.useSyncExternalStore=function(B,ft,$){return q.H.useSyncExternalStore(B,ft,$)},oe.useTransition=function(){return q.H.useTransition()},oe.version="19.3.1",oe}var Xp;function Ac(){return Xp||(Xp=1,bc.exports=kS()),bc.exports}var ln=Ac(),Rc={exports:{}},po={},Cc={exports:{}},wc={};var kp;function YS(){return kp||(kp=1,(function(o){function e(V,ut){var k=V.length;V.push(ut);t:for(;0<k;){var gt=k-1>>>1,vt=V[gt];if(0<u(vt,ut))V[gt]=ut,V[k]=vt,k=gt;else break t}}function i(V){return V.length===0?null:V[0]}function r(V){if(V.length===0)return null;var ut=V[0],k=V.pop();if(k!==ut){V[0]=k;t:for(var gt=0,vt=V.length,Gt=vt>>>1;gt<Gt;){var re=2*(gt+1)-1,be=V[re],B=re+1,ft=V[B];if(0>u(be,k))B<vt&&0>u(ft,be)?(V[gt]=ft,V[B]=k,gt=B):(V[gt]=be,V[re]=k,gt=re);else if(B<vt&&0>u(ft,k))V[gt]=ft,V[B]=k,gt=B;else break t}}return ut}function u(V,ut){var k=V.sortIndex-ut.sortIndex;return k!==0?k:V.id-ut.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var f=performance;o.unstable_now=function(){return f.now()}}else{var h=Date,d=h.now();o.unstable_now=function(){return h.now()-d}}var g=[],p=[],v=1,m=null,y=3,M=!1,A=!1,C=!1,x=!1,S=typeof setTimeout=="function"?setTimeout:null,L=typeof clearTimeout=="function"?clearTimeout:null,P=typeof setImmediate<"u"?setImmediate:null;function D(V){for(var ut=i(p);ut!==null;){if(ut.callback===null)r(p);else if(ut.startTime<=V)r(p),ut.sortIndex=ut.expirationTime,e(g,ut);else break;ut=i(p)}}function X(V){if(C=!1,D(V),!A)if(i(g)!==null)A=!0,F||(F=!0,Z());else{var ut=i(p);ut!==null&&rt(X,ut.startTime-V)}}var F=!1,I=-1,q=5,w=-1;function R(){return x?!0:!(o.unstable_now()-w<q)}function O(){if(x=!1,F){var V=o.unstable_now();w=V;var ut=!0;try{t:{A=!1,C&&(C=!1,L(I),I=-1),M=!0;var k=y;try{e:{for(D(V),m=i(g);m!==null&&!(m.expirationTime>V&&R());){var gt=m.callback;if(typeof gt=="function"){m.callback=null,y=m.priorityLevel;var vt=gt(m.expirationTime<=V);if(V=o.unstable_now(),typeof vt=="function"){m.callback=vt,D(V),ut=!0;break e}m===i(g)&&r(g),D(V)}else r(g);m=i(g)}if(m!==null)ut=!0;else{var Gt=i(p);Gt!==null&&rt(X,Gt.startTime-V),ut=!1}}break t}finally{m=null,y=k,M=!1}ut=void 0}}finally{ut?Z():F=!1}}}var Z;if(typeof P=="function")Z=function(){P(O)};else if(typeof MessageChannel<"u"){var it=new MessageChannel,ct=it.port2;it.port1.onmessage=O,Z=function(){ct.postMessage(null)}}else Z=function(){S(O,0)};function rt(V,ut){I=S(function(){V(o.unstable_now())},ut)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(V){V.callback=null},o.unstable_forceFrameRate=function(V){0>V||125<V?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):q=0<V?Math.floor(1e3/V):5},o.unstable_getCurrentPriorityLevel=function(){return y},o.unstable_next=function(V){switch(y){case 1:case 2:case 3:var ut=3;break;default:ut=y}var k=y;y=ut;try{return V()}finally{y=k}},o.unstable_requestPaint=function(){x=!0},o.unstable_runWithPriority=function(V,ut){switch(V){case 1:case 2:case 3:case 4:case 5:break;default:V=3}var k=y;y=V;try{return ut()}finally{y=k}},o.unstable_scheduleCallback=function(V,ut,k){var gt=o.unstable_now();switch(typeof k=="object"&&k!==null?(k=k.delay,k=typeof k=="number"&&0<k?gt+k:gt):k=gt,V){case 1:var vt=-1;break;case 2:vt=250;break;case 5:vt=1073741823;break;case 4:vt=1e4;break;default:vt=5e3}return vt=k+vt,V={id:v++,callback:ut,priorityLevel:V,startTime:k,expirationTime:vt,sortIndex:-1},k>gt?(V.sortIndex=k,e(p,V),i(g)===null&&V===i(p)&&(C?(L(I),I=-1):C=!0,rt(X,k-gt))):(V.sortIndex=vt,e(g,V),A||M||(A=!0,F||(F=!0,Z()))),V},o.unstable_shouldYield=R,o.unstable_wrapCallback=function(V){var ut=y;return function(){var k=y;y=ut;try{return V.apply(this,arguments)}finally{y=k}}}})(wc)),wc}var Yp;function qS(){return Yp||(Yp=1,Cc.exports=YS()),Cc.exports}var Dc={exports:{}},bn={};var qp;function WS(){if(qp)return bn;qp=1;var o=Ac();function e(v){var m="https://react.dev/errors/"+v;if(1<arguments.length){m+="?args[]="+encodeURIComponent(arguments[1]);for(var y=2;y<arguments.length;y++)m+="&args[]="+encodeURIComponent(arguments[y])}return"Minified React error #"+v+"; visit "+m+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var r={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},u=Symbol.for("react.portal"),f=Symbol.for("react.recoverable"),h=Symbol.for("react.optimistic_key");function d(v,m,y){var M=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:u,key:M==null?null:M===h?h:""+M,children:v,containerInfo:m,implementation:y}}var g=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function p(v,m){if(v==="font")return"";if(typeof m=="string")return m==="use-credentials"?m:""}return bn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=r,bn.browser=function(v){return{$$typeof:f,_reason:v}},bn.createPortal=function(v,m){var y=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!m||m.nodeType!==1&&m.nodeType!==9&&m.nodeType!==11)throw Error(e(299));return d(v,m,null,y)},bn.flushSync=function(v){var m=g.T,y=r.p;try{if(g.T=null,r.p=2,v)return v()}finally{g.T=m,r.p=y,r.d.f()}},bn.preconnect=function(v,m){typeof v=="string"&&(m?(m=m.crossOrigin,m=typeof m=="string"?m==="use-credentials"?m:"":void 0):m=null,r.d.C(v,m))},bn.prefetchDNS=function(v){typeof v=="string"&&r.d.D(v)},bn.preinit=function(v,m){if(typeof v=="string"&&m&&typeof m.as=="string"){var y=m.as,M=p(y,m.crossOrigin),A=typeof m.integrity=="string"?m.integrity:void 0,C=typeof m.fetchPriority=="string"?m.fetchPriority:void 0;y==="style"?r.d.S(v,typeof m.precedence=="string"?m.precedence:void 0,{crossOrigin:M,integrity:A,fetchPriority:C}):y==="script"&&r.d.X(v,{crossOrigin:M,integrity:A,fetchPriority:C,nonce:typeof m.nonce=="string"?m.nonce:void 0})}},bn.preinitModule=function(v,m){if(typeof v=="string")if(typeof m=="object"&&m!==null){if(m.as==null||m.as==="script"){var y=p(m.as,m.crossOrigin);r.d.M(v,{crossOrigin:y,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0})}}else m==null&&r.d.M(v)},bn.preload=function(v,m){if(typeof v=="string"&&typeof m=="object"&&m!==null&&typeof m.as=="string"){var y=m.as,M=p(y,m.crossOrigin);r.d.L(v,y,{crossOrigin:M,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,type:typeof m.type=="string"?m.type:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0,referrerPolicy:typeof m.referrerPolicy=="string"?m.referrerPolicy:void 0,imageSrcSet:typeof m.imageSrcSet=="string"?m.imageSrcSet:void 0,imageSizes:typeof m.imageSizes=="string"?m.imageSizes:void 0,media:typeof m.media=="string"?m.media:void 0})}},bn.preloadModule=function(v,m){if(typeof v=="string")if(m){var y=p(m.as,m.crossOrigin);r.d.m(v,{as:typeof m.as=="string"&&m.as!=="script"?m.as:void 0,crossOrigin:y,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0})}else r.d.m(v)},bn.requestFormReset=function(v){r.d.r(v)},bn.unstable_batchedUpdates=function(v,m){return v(m)},bn.useFormState=function(v,m,y){return g.H.useFormState(v,m,y)},bn.useFormStatus=function(){return g.H.useHostTransitionStatus()},bn.version="19.3.1",bn}var Wp;function jS(){if(Wp)return Dc.exports;Wp=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),Dc.exports=WS(),Dc.exports}var jp;function ZS(){if(jp)return po;jp=1;var o=qS(),e=Ac(),i=jS();function r(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function u(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function f(t){for(var n=t,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(t=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function h(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function d(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function g(t){if(f(t)!==t)throw Error(r(188))}function p(t){var n=t.alternate;if(!n){if(n=f(t),n===null)throw Error(r(188));return n!==t?null:t}for(var a=t,s=n;;){var l=a.return;if(l===null)break;var c=l.alternate;if(c===null){if(s=l.return,s!==null){a=s;continue}break}if(l.child===c.child){for(c=l.child;c;){if(c===a)return g(l),t;if(c===s)return g(l),n;c=c.sibling}throw Error(r(188))}if(a.return!==s.return)a=l,s=c;else{for(var _=!1,E=l.child;E;){if(E===a){_=!0,a=l,s=c;break}if(E===s){_=!0,s=l,a=c;break}E=E.sibling}if(!_){for(E=c.child;E;){if(E===a){_=!0,a=c,s=l;break}if(E===s){_=!0,s=c,a=l;break}E=E.sibling}if(!_)throw Error(r(189))}}if(a.alternate!==s)throw Error(r(190))}if(a.tag!==3)throw Error(r(188));return a.stateNode.current===a?t:n}function v(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=v(t),n!==null)return n;t=t.sibling}return null}function m(t,n,a,s,l,c){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,s,l,c)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&m(t.child,n,a,s,l,c))return!0;t=t.sibling}return!1}function y(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function M(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function A(t){var n=[null,null],a=y(t);return a===null||C(n,t,a.child,{foundSelf:!1}),n}function C(t,n,a,s){for(;a!==null;){if(a===n)s.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(s.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&C(t,n,a.child,s))return!0;a=a.sibling}return!1}function x(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(r(559))}}var S=null,L=null;function P(t,n,a){return t===a?!0:t===n?(S=t,!0):!1}function D(t,n,a){return t===a?(L=t,!1):t===n?(L!==null&&(S=t),!0):!1}function X(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function F(t,n,a){for(var s=0,l=t;l;l=a(l))s++;l=0;for(var c=n;c;c=a(c))l++;for(;0<s-l;)t=a(t),s--;for(;0<l-s;)n=a(n),l--;for(;s--;){if(t===n||n!==null&&t===n.alternate)return t;t=a(t),n=a(n)}return null}var I=Object.assign,q=Symbol.for("react.element"),w=Symbol.for("react.transitional.element"),R=Symbol.for("react.portal"),O=Symbol.for("react.fragment"),Z=Symbol.for("react.strict_mode"),it=Symbol.for("react.profiler"),ct=Symbol.for("react.consumer"),rt=Symbol.for("react.context"),V=Symbol.for("react.forward_ref"),ut=Symbol.for("react.suspense"),k=Symbol.for("react.suspense_list"),gt=Symbol.for("react.memo"),vt=Symbol.for("react.lazy"),Gt=Symbol.for("react.activity"),re=Symbol.for("react.legacy_hidden"),be=Symbol.for("react.memo_cache_sentinel"),B=Symbol.for("react.view_transition"),ft=Symbol.for("react.recoverable"),$=Symbol.iterator;function st(t){return t===null||typeof t!="object"?null:(t=$&&t[$]||t["@@iterator"],typeof t=="function"?t:null)}var xt=Symbol.for("react.client.reference");function Ut(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===xt?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case O:return"Fragment";case it:return"Profiler";case Z:return"StrictMode";case ut:return"Suspense";case k:return"SuspenseList";case Gt:return"Activity";case B:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case R:return"Portal";case rt:return t.displayName||"Context";case ct:return(t._context.displayName||"Context")+".Consumer";case V:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case gt:return n=t.displayName||null,n!==null?n:Ut(t.type)||"Memo";case vt:n=t._payload,t=t._init;try{return Ut(t(n))}catch{}}return null}var At=Array.isArray,Mt=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,qt=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,z={pending:!1,data:null,method:null,action:null},Ve=[],se=-1;function Qt(t){return{current:t}}function Nt(t){0>se||(t.current=Ve[se],Ve[se]=null,se--)}function ie(t,n){se++,Ve[se]=t.current,t.current=n}var Ft=Qt(null),le=Qt(null),Ye=Qt(null),We=Qt(null);function U(t,n){switch(ie(Ye,n),ie(le,t),ie(Ft,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?Q0(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=Q0(n),t=J0(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Nt(Ft),ie(Ft,t)}function T(){Nt(Ft),Nt(le),Nt(Ye)}function nt(t){var n=t.memoizedState;n!==null&&(uo._currentValue=n.memoizedState,ie(We,t)),n=Ft.current;var a=J0(n,t.type);n!==a&&(ie(le,t),ie(Ft,a))}function pt(t){le.current===t&&(Nt(Ft),Nt(le)),We.current===t&&(Nt(We),uo._currentValue=z)}var St,ht;function Xt(t){if(St===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);St=n&&n[1]||"",ht=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+St+t+ht}var Rt=!1;function jt(t,n){if(!t||Rt)return"";Rt=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var s={DetermineComponentFrameRoot:function(){try{if(n){var mt=function(){throw Error()};if(Object.defineProperty(mt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(mt,[])}catch(Dt){var Y=Dt}Reflect.construct(t,[],mt)}else{try{mt.call()}catch(Dt){Y=Dt}mt=!1;try{var et=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),mt=!0,new t}finally{mt&&(et!==void 0?Object.defineProperty(t.prototype,"props",et):delete t.prototype.props)}}}else{try{throw Error()}catch(Dt){Y=Dt}(mt=t())&&typeof mt.catch=="function"&&mt.catch(function(){})}}catch(Dt){if(Dt&&Y&&typeof Dt.stack=="string")return[Dt.stack,Y.stack]}return[null,null]}};s.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(s.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(s.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var c=s.DetermineComponentFrameRoot(),_=c[0],E=c[1];if(_&&E){var N=_.split(`
`),j=E.split(`
`);for(l=s=0;s<N.length&&!N[s].includes("DetermineComponentFrameRoot");)s++;for(;l<j.length&&!j[l].includes("DetermineComponentFrameRoot");)l++;if(s===N.length||l===j.length)for(s=N.length-1,l=j.length-1;1<=s&&0<=l&&N[s]!==j[l];)l--;for(;1<=s&&0<=l;s--,l--)if(N[s]!==j[l]){if(s!==1||l!==1)do if(s--,l--,0>l||N[s]!==j[l]){var at=`
`+N[s].replace(" at new "," at ");return t.displayName&&at.includes("<anonymous>")&&(at=at.replace("<anonymous>",t.displayName)),at}while(1<=s&&0<=l);break}}}finally{Rt=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?Xt(a):""}function Kt(t,n){switch(t.tag){case 26:case 27:case 5:return Xt(t.type);case 16:return Xt("Lazy");case 13:return t.child!==n&&n!==null?Xt("Suspense Fallback"):Xt("Suspense");case 19:return Xt("SuspenseList");case 0:case 15:return jt(t.type,!1);case 11:return jt(t.type.render,!1);case 1:return jt(t.type,!0);case 31:return Xt("Activity");case 30:return Xt("ViewTransition");default:return""}}function Tt(t){try{var n="",a=null;do n+=Kt(t,a),a=t,t=t.return;while(t);return n}catch(s){return`
Error generating stack: `+s.message+`
`+s.stack}}var Pt=Object.prototype.hasOwnProperty,ne=o.unstable_scheduleCallback,Zt=o.unstable_cancelCallback,zt=o.unstable_shouldYield,fe=o.unstable_requestPaint,G=o.unstable_now,bt=o.unstable_getCurrentPriorityLevel,wt=o.unstable_ImmediatePriority,Vt=o.unstable_UserBlockingPriority,yt=o.unstable_NormalPriority,_t=o.unstable_LowPriority,Wt=o.unstable_IdlePriority,ue=o.log,Xe=o.unstable_setDisableYieldValue,Me=null,$e=null;function vn(t){if(typeof ue=="function"&&Xe(t),$e&&typeof $e.setStrictMode=="function")try{$e.setStrictMode(Me,t)}catch{}}var On=Math.clz32?Math.clz32:eu,la=Math.log,Uo=Math.LN2;function eu(t){return t>>>=0,t===0?32:31-(la(t)/Uo|0)|0}var Rs=256,ua=262144,Cs=4194304;function fi(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function ws(t,n,a){var s=t.pendingLanes;if(s===0)return 0;var l=0,c=t.suspendedLanes,_=t.pingedLanes;t=t.warmLanes;var E=s&134217727;return E!==0?(s=E&~c,s!==0?l=fi(s):(_&=E,_!==0?l=fi(_):a||(a=E&~t,a!==0&&(l=fi(a))))):(E=s&~c,E!==0?l=fi(E):_!==0?l=fi(_):a||(a=s&~t,a!==0&&(l=fi(a)))),l===0?0:n!==0&&n!==l&&(n&c)===0&&(c=l&-l,a=n&-n,c>=a||c===32&&(a&4194048)!==0)?n:l}function za(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function nu(t,n){(n&8)!==0&&(n|=n&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=n;0<a;){var s=31-On(a),l=1<<s;n|=t[s],a&=~l}return n}function ph(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function iu(){var t=Cs;return Cs<<=1,(Cs&62914560)===0&&(Cs=4194304),t}function No(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function Ds(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function mh(t,n,a,s,l,c){var _=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var E=t.entanglements,N=t.expirationTimes,j=t.hiddenUpdates;for(a=_&~a;0<a;){var at=31-On(a),mt=1<<at;E[at]=0,N[at]=-1;var Y=j[at];if(Y!==null)for(j[at]=null,at=0;at<Y.length;at++){var et=Y[at];et!==null&&(et.lane&=-536870913)}a&=~mt}s!==0&&b(t,s,0),c!==0&&l===0&&t.tag!==0&&(t.suspendedLanes|=c&~(_&~n))}function b(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var s=31-On(n);t.entangledLanes|=n,t.entanglements[s]=t.entanglements[s]|1073741824|a&261930}function K(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var s=31-On(a),l=1<<s;l&n|t[s]&n&&(t[s]|=n),a&=~l}}function ot(t,n){var a=n&-n;return a=(a&42)!==0?1:lt(a),(a&(t.suspendedLanes|n))!==0?0:a}function lt(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function Q(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function Et(){var t=qt.p;return t!==0?t:(t=window.event,t===void 0?32:PS(t.type))}function It(t,n){var a=qt.p;try{return qt.p=t,n()}finally{qt.p=a}}var Bt=Math.random().toString(36).slice(2),Ct="__reactFiber$"+Bt,kt="__reactProps$"+Bt,ee="__reactContainer$"+Bt,$t="__reactEvents$"+Bt,Se="__reactListeners$"+Bt,Pe="__reactHandles$"+Bt,Qe="__reactResources$"+Bt,Ne="__reactMarker$"+Bt,we="__reactLoad$"+Bt;function te(t){delete t[Ct],delete t[kt],delete t[Se],delete t[Pe]}function Le(t){var n;if(n=t[Ct])return n;for(var a=t.parentNode;a;){if(n=a[ee]||a[Ct]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=mS(t);t!==null;){if(a=t[Ct])return a;t=mS(t)}return n}t=a,a=t.parentNode}return null}function _e(t){if(t=t[Ct]||t[ee]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function Sn(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(r(33))}function ei(t){var n=t[Qe];return n||(n=t[Qe]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function De(t){t[Ne]=!0}function Ia(t){t[we]=void 0}var je=new Set,Hn={};function cn(t,n){an(t,n),an(t+"Capture",n)}function an(t,n){for(Hn[t]=n,t=0;t<n.length;t++)je.add(n[t])}var Pn=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Ar={},Gi={};function fA(t){return Pt.call(Gi,t)?!0:Pt.call(Ar,t)?!1:Pn.test(t)?Gi[t]=!0:(Ar[t]=!0,!1)}var Ue=!1;function I_(){var t=Ue;return Ue=!1,t}function au(t,n,a){if(fA(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var s=n.toLowerCase().slice(0,5);if(s!=="data-"&&s!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,a)}}function su(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,a)}}function ca(t,n,a,s){if(s===null)t.removeAttribute(a);else{switch(typeof s){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,s)}}function ni(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function B_(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function hA(t,n,a){var s=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof s<"u"&&typeof s.get=="function"&&typeof s.set=="function"){var l=s.get,c=s.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return l.call(this)},set:function(_){a=""+_,c.call(this,_)}}),Object.defineProperty(t,n,{enumerable:s.enumerable}),{getValue:function(){return a},setValue:function(_){a=""+_},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function _h(t){if(!t._valueTracker){var n=B_(t)?"checked":"value";t._valueTracker=hA(t,n,""+t[n])}}function F_(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),s="";return t&&(s=B_(t)?t.checked?"true":"false":t.value),t=s,t!==a?(n.setValue(t),!0):!1}var dA=/[\n"\\]/g;function hi(t){return t.replace(dA,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function gh(t,n,a,s,l,c,_,E){t.name="",_!=null&&typeof _!="function"&&typeof _!="symbol"&&typeof _!="boolean"?t.type=_:t.removeAttribute("type"),n!=null?_==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+ni(n)):t.value!==""+ni(n)&&(t.value=""+ni(n)):_!=="submit"&&_!=="reset"||t.removeAttribute("value"),n!=null?_==="number"&&t.value==n?vh(t,ni(t.value)):vh(t,ni(n)):a!=null?vh(t,ni(a)):s!=null&&t.removeAttribute("value"),l==null&&c!=null&&(t.defaultChecked=!!c),l!=null&&(t.checked=l&&typeof l!="function"&&typeof l!="symbol"),E!=null&&typeof E!="function"&&typeof E!="symbol"&&typeof E!="boolean"?t.name=""+ni(E):t.removeAttribute("name")}function H_(t,n,a,s,l,c,_,E){if(c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"&&(t.type=c),n!=null||a!=null){if(!(c!=="submit"&&c!=="reset"||n!=null)){_h(t);return}a=a!=null?""+ni(a):"",n=n!=null?""+ni(n):a,E||n===t.value||(t.value=n),t.defaultValue=n}s=s??l,s=typeof s!="function"&&typeof s!="symbol"&&!!s,t.checked=E?t.checked:!!s,t.defaultChecked=!!s,_!=null&&typeof _!="function"&&typeof _!="symbol"&&typeof _!="boolean"&&(t.name=_),_h(t)}function vh(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function Rr(t,n,a,s){if(t=t.options,n){n={};for(var l=0;l<a.length;l++)n["$"+a[l]]=!0;for(a=0;a<t.length;a++)l=n.hasOwnProperty("$"+t[a].value),t[a].selected!==l&&(t[a].selected=l),l&&s&&(t[a].defaultSelected=!0)}else{for(a=""+ni(a),n=null,l=0;l<t.length;l++){if(t[l].value===a){t[l].selected=!0,s&&(t[l].defaultSelected=!0);return}n!==null||t[l].disabled||(n=t[l])}n!==null&&(n.selected=!0)}}function G_(t,n,a){if(n!=null&&(n=""+ni(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+ni(a):""}function V_(t,n,a,s){if(n==null){if(s!=null){if(a!=null)throw Error(r(92));if(At(s)){if(1<s.length)throw Error(r(93));s=s[0]}a=s}a==null&&(a=""),n=a}a=ni(n),t.defaultValue=a,s=t.textContent,s===a&&s!==""&&s!==null&&(t.value=s),_h(t)}function Cr(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var pA=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function X_(t,n,a){var s=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?s?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":s?t.setProperty(n,a):typeof a!="number"||a===0||pA.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function k_(t,n,a){if(n!=null&&typeof n!="object")throw Error(r(62));if(t=t.style,a!=null){for(var s in a)!a.hasOwnProperty(s)||n!=null&&n.hasOwnProperty(s)||(s.indexOf("--")===0?t.setProperty(s,""):s==="float"?t.cssFloat="":t[s]="",Ue=!0);for(var l in n)s=n[l],n.hasOwnProperty(l)&&a[l]!==s&&(X_(t,l,s),Ue=!0)}else for(var c in n)n.hasOwnProperty(c)&&X_(t,c,n[c])}function Sh(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var mA=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),_A=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function ru(t){return _A.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Vi(){}var yh=null;function xh(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var wr=null,Dr=null;function Y_(t){var n=_e(t);if(n&&(t=n.stateNode)){var a=t[kt]||null;t:switch(t=n.stateNode,n.type){case"input":if(gh(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+hi(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var s=a[n];if(s!==t&&s.form===t.form){var l=s[kt]||null;if(!l)throw Error(r(90));gh(s,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(n=0;n<a.length;n++)s=a[n],s.form===t.form&&F_(s)}break t;case"textarea":G_(t,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&Rr(t,!!a.multiple,n,!1)}}}var Mh=!1;function q_(t,n,a){if(Mh)return t(n,a);Mh=!0;try{var s=t(n);return s}finally{if(Mh=!1,(wr!==null||Dr!==null)&&(rc(),wr&&(n=wr,t=Dr,Dr=wr=null,Y_(n),t)))for(n=0;n<t.length;n++)Y_(t[n])}}function Lo(t,n){var a=t.stateNode;if(a===null)return null;var s=a[kt]||null;if(s===null)return null;a=s[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(s=!s.disabled)||(t=t.type,s=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!s;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(r(231,n,typeof a));return a}var fa=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Eh=!1;if(fa)try{var Oo={};Object.defineProperty(Oo,"passive",{get:function(){Eh=!0}}),window.addEventListener("test",Oo,Oo),window.removeEventListener("test",Oo,Oo)}catch{Eh=!1}var Ba=null,Th=null,ou=null;function W_(){if(ou)return ou;var t,n=Th,a=n.length,s,l="value"in Ba?Ba.value:Ba.textContent,c=l.length;for(t=0;t<a&&n[t]===l[t];t++);var _=a-t;for(s=1;s<=_&&n[a-s]===l[c-s];s++);return ou=l.slice(t,1<s?1-s:void 0)}function lu(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function uu(){return!0}function j_(){return!1}function Gn(t){function n(a,s,l,c,_){this._reactName=a,this._targetInst=l,this.type=s,this.nativeEvent=c,this.target=_,this.currentTarget=null;for(var E in t)t.hasOwnProperty(E)&&(a=t[E],this[E]=a?a(c):c[E]);return this.isDefaultPrevented=(c.defaultPrevented!=null?c.defaultPrevented:c.returnValue===!1)?uu:j_,this.isPropagationStopped=j_,this}return I(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=uu)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=uu)},persist:function(){},isPersistent:uu}),n}var Fa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},cu=Gn(Fa),Po=I({},Fa,{view:0,detail:0}),gA=Gn(Po),bh,Ah,zo,fu=I({},Po,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Ch,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==zo&&(zo&&t.type==="mousemove"?(bh=t.screenX-zo.screenX,Ah=t.screenY-zo.screenY):Ah=bh=0,zo=t),bh)},movementY:function(t){return"movementY"in t?t.movementY:Ah}}),Z_=Gn(fu),vA=I({},fu,{dataTransfer:0}),SA=Gn(vA),yA=I({},Po,{relatedTarget:0}),Rh=Gn(yA),xA=I({},Fa,{animationName:0,elapsedTime:0,pseudoElement:0}),MA=Gn(xA),EA=I({},Fa,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),TA=Gn(EA),bA=I({},Fa,{data:0}),K_=Gn(bA),AA={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},RA={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},CA={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function wA(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=CA[t])?!!n[t]:!1}function Ch(){return wA}var DA=I({},Po,{key:function(t){if(t.key){var n=AA[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=lu(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?RA[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Ch,charCode:function(t){return t.type==="keypress"?lu(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?lu(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),UA=Gn(DA),NA=I({},fu,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Q_=Gn(NA),LA=I({},Fa,{submitter:0}),OA=Gn(LA),PA=I({},Po,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Ch}),zA=Gn(PA),IA=I({},Fa,{propertyName:0,elapsedTime:0,pseudoElement:0}),BA=Gn(IA),FA=I({},fu,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),HA=Gn(FA),GA=I({},Fa,{newState:0,oldState:0,source:0}),VA=Gn(GA),XA=[9,13,27,32],wh=fa&&"CompositionEvent"in window,Io=null;fa&&"documentMode"in document&&(Io=document.documentMode);var kA=fa&&"TextEvent"in window&&!Io,J_=fa&&(!wh||Io&&8<Io&&11>=Io),$_=" ",tg=!1;function eg(t,n){switch(t){case"keyup":return XA.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function ng(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Ur=!1;function YA(t,n){switch(t){case"compositionend":return ng(n);case"keypress":return n.which!==32?null:(tg=!0,$_);case"textInput":return t=n.data,t===$_&&tg?null:t;default:return null}}function qA(t,n){if(Ur)return t==="compositionend"||!wh&&eg(t,n)?(t=W_(),ou=Th=Ba=null,Ur=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return J_&&n.locale!=="ko"?null:n.data;default:return null}}var WA={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function ig(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!WA[t.type]:n==="textarea"}function ag(t,n,a,s){wr?Dr?Dr.push(s):Dr=[s]:wr=s,n=hc(n,"onChange"),0<n.length&&(a=new cu("onChange","change",null,a,s),t.push({event:a,listeners:n}))}var Bo=null,Fo=null;function jA(t){Y0(t,0)}function hu(t){var n=Sn(t);if(F_(n))return t}function sg(t,n){if(t==="change")return n}var rg=!1;if(fa){var Dh;if(fa){var Uh="oninput"in document;if(!Uh){var og=document.createElement("div");og.setAttribute("oninput","return;"),Uh=typeof og.oninput=="function"}Dh=Uh}else Dh=!1;rg=Dh&&(!document.documentMode||9<document.documentMode)}function lg(){Bo&&(Bo.detachEvent("onpropertychange",ug),Fo=Bo=null)}function ug(t){if(t.propertyName==="value"&&hu(Fo)){var n=[];ag(n,Fo,t,xh(t)),q_(jA,n)}}function ZA(t,n,a){t==="focusin"?(lg(),Bo=n,Fo=a,Bo.attachEvent("onpropertychange",ug)):t==="focusout"&&lg()}function KA(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return hu(Fo)}function QA(t,n){if(t==="click")return hu(n)}function JA(t,n){if(t==="input"||t==="change")return hu(n)}function $A(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var ii=typeof Object.is=="function"?Object.is:$A;function Ho(t,n){if(ii(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),s=Object.keys(n);if(a.length!==s.length)return!1;for(s=0;s<a.length;s++){var l=a[s];if(!Pt.call(n,l)||!ii(t[l],n[l]))return!1}return!0}function Nh(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function cg(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function fg(t,n){var a=cg(t);t=0;for(var s;a;){if(a.nodeType===3){if(s=t+a.textContent.length,t<=n&&s>=n)return{node:a,offset:n-t};t=s}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=cg(a)}}function hg(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?hg(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function dg(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=Nh(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=Nh(t.document)}return n}function Lh(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var t1=fa&&"documentMode"in document&&11>=document.documentMode,Nr=null,Oh=null,Go=null,Ph=!1;function pg(t,n,a){var s=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Ph||Nr==null||Nr!==Nh(s)||(s=Nr,"selectionStart"in s&&Lh(s)?s={start:s.selectionStart,end:s.selectionEnd}:(s=(s.ownerDocument&&s.ownerDocument.defaultView||window).getSelection(),s={anchorNode:s.anchorNode,anchorOffset:s.anchorOffset,focusNode:s.focusNode,focusOffset:s.focusOffset}),Go&&Ho(Go,s)||(Go=s,s=hc(Oh,"onSelect"),0<s.length&&(n=new cu("onSelect","select",null,n,a),t.push({event:n,listeners:s}),n.target=Nr)))}function Us(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var Lr={animationend:Us("Animation","AnimationEnd"),animationiteration:Us("Animation","AnimationIteration"),animationstart:Us("Animation","AnimationStart"),transitionrun:Us("Transition","TransitionRun"),transitionstart:Us("Transition","TransitionStart"),transitioncancel:Us("Transition","TransitionCancel"),transitionend:Us("Transition","TransitionEnd")},zh={},mg={};fa&&(mg=document.createElement("div").style,"AnimationEvent"in window||(delete Lr.animationend.animation,delete Lr.animationiteration.animation,delete Lr.animationstart.animation),"TransitionEvent"in window||delete Lr.transitionend.transition);function Ns(t){if(zh[t])return zh[t];if(!Lr[t])return t;var n=Lr[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in mg)return zh[t]=n[a];return t}var _g=Ns("animationend"),gg=Ns("animationiteration"),vg=Ns("animationstart"),e1=Ns("transitionrun"),n1=Ns("transitionstart"),i1=Ns("transitioncancel"),Sg=Ns("transitionend"),yg=new Map,Ih="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Ih.push("scrollEnd");function Ci(t,n){yg.set(t,n),cn(n,[t])}var a1=0;function ha(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=Ni.identifierPrefix;var a=a1++;return t="_"+t+"t_"+a.toString(32)+"_",n.autoName=t}function xg(t){if(t==null||typeof t=="string")return t;var n=null,a=$r;if(a!==null)for(var s=0;s<a.length;s++){var l=t[a[s]];if(l!=null){if(l==="none")return"none";n=n==null?l:n+(" "+l)}}return n??t.default}function da(t,n){return t=xg(t),n=xg(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var du=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},di=[],Or=0,Bh=0;function pu(){for(var t=Or,n=Bh=Or=0;n<t;){var a=di[n];di[n++]=null;var s=di[n];di[n++]=null;var l=di[n];di[n++]=null;var c=di[n];if(di[n++]=null,s!==null&&l!==null){var _=s.pending;_===null?l.next=l:(l.next=_.next,_.next=l),s.pending=l}c!==0&&Mg(a,l,c)}}function mu(t,n,a,s){di[Or++]=t,di[Or++]=n,di[Or++]=a,di[Or++]=s,Bh|=s,t.lanes|=s,t=t.alternate,t!==null&&(t.lanes|=s)}function Fh(t,n,a,s){return mu(t,n,a,s),_u(t)}function Ls(t,n){return mu(t,null,null,n),_u(t)}function Mg(t,n,a){t.lanes|=a;var s=t.alternate;s!==null&&(s.lanes|=a);for(var l=!1,c=t.return;c!==null;)c.childLanes|=a,s=c.alternate,s!==null&&(s.childLanes|=a),c.tag===22&&(t=c.stateNode,t===null||t._visibility&1||(l=!0)),t=c,c=c.return;return t.tag===3?(c=t.stateNode,l&&n!==null&&(l=31-On(a),t=c.hiddenUpdates,s=t[l],s===null?t[l]=[n]:s.push(n),n.lane=a|536870912),c):null}function _u(t){if(50<ul)throw ul=0,sc=null,Error(r(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var Pr={};function s1(t,n,a,s){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=s,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function jn(t,n,a,s){return new s1(t,n,a,s)}function Hh(t){return t=t.prototype,!(!t||!t.isReactComponent)}function pa(t,n){var a=t.alternate;return a===null?(a=jn(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function Eg(t,n){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function gu(t,n,a,s,l,c){var _=0;if(s=t,typeof s=="function")Hh(s)&&(_=1);else if(typeof s=="string")_=LR(t,a,Ft.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(s){case Gt:return t=jn(31,a,n,l),t.elementType=Gt,t.lanes=c,t;case O:return Os(a.children,l,c,n);case Z:_=8,l|=24;break;case it:return t=jn(12,a,n,l|2),t.elementType=it,t.lanes=c,t;case ut:return t=jn(13,a,n,l),t.elementType=ut,t.lanes=c,t;case k:return t=jn(19,a,n,l),t.elementType=k,t.lanes=c,t;case re:case B:return t=l|32,t=jn(30,a,n,t),t.elementType=B,t.lanes=c,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof s=="object"&&s!==null)switch(s.$$typeof){case rt:_=10;break t;case ct:_=9;break t;case V:_=11;break t;case gt:_=14;break t;case vt:_=16,s=null;break t}_=29,a=Error(r(130,t===null?"null":typeof t,"")),s=null}return n=jn(_,a,n,l),n.elementType=t,n.type=s,n.lanes=c,n}function Os(t,n,a,s){return t=jn(7,t,s,n),t.lanes=a,t}function Gh(t,n,a){return t=jn(6,t,null,n),t.lanes=a,t}function Tg(t){var n=jn(18,null,null,0);return n.stateNode=t,n}function Vh(t,n,a){return n=jn(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var bg=new WeakMap;function pi(t,n){if(typeof t=="object"&&t!==null){var a=bg.get(t);return a!==void 0?a:(n={value:t,source:n,stack:Tt(n)},bg.set(t,n),n)}return{value:t,source:n,stack:Tt(n)}}var zr=[],Ir=0,vu=null,Vo=0,mi=[],_i=0,Ha=null,Xi=1,ki="";function ma(t,n){zr[Ir++]=Vo,zr[Ir++]=vu,vu=t,Vo=n}function Ag(t,n,a){mi[_i++]=Xi,mi[_i++]=ki,mi[_i++]=Ha,Ha=t;var s=Xi;t=ki;var l=32-On(s)-1;s&=~(1<<l),a+=1;var c=32-On(n)+l;if(30<c){var _=l-l%5;c=(s&(1<<_)-1).toString(32),s>>=_,l-=_,Xi=1<<32-On(n)+l|a<<l|s,ki=c+t}else Xi=1<<c|a<<l|s,ki=t}function Su(t){t.return!==null&&(ma(t,1),Ag(t,1,0))}function Xh(t){for(;t===vu;)vu=zr[--Ir],zr[Ir]=null,Vo=zr[--Ir],zr[Ir]=null;for(;t===Ha;)Ha=mi[--_i],mi[_i]=null,ki=mi[--_i],mi[_i]=null,Xi=mi[--_i],mi[_i]=null}function Rg(t,n){mi[_i++]=Xi,mi[_i++]=ki,mi[_i++]=Ha,Xi=n.id,ki=n.overflow,Ha=t}var Mn=null,Ze=null,ge=!1,Ga=null,gi=!1,kh=Error(r(519));function Va(t){var n=Error(r(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Xo(pi(n,t)),kh}function Cg(t){var n=t.stateNode,a=t.type,s=t.memoizedProps;switch(n[Ct]=t,n[kt]=s,a){case"dialog":xe("cancel",n),xe("close",n);break;case"iframe":case"object":case"embed":xe("load",n);break;case"video":case"audio":for(a=0;a<fl.length;a++)xe(fl[a],n);break;case"source":xe("error",n);break;case"img":case"image":case"link":xe("error",n),xe("load",n);break;case"details":xe("toggle",n);break;case"input":xe("invalid",n),H_(n,s.value,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name,!0);break;case"select":xe("invalid",n);break;case"textarea":xe("invalid",n),V_(n,s.value,s.defaultValue,s.children)}a=s.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||s.suppressHydrationWarning===!0||Z0(n.textContent,a)?(s.popover!=null&&(xe("beforetoggle",n),xe("toggle",n)),s.onScroll!=null&&xe("scroll",n),s.onScrollEnd!=null&&xe("scrollend",n),s.onClick!=null&&(n.onclick=Vi),n=!0):n=!1,n||Va(t,!0)}function yu(t){for(Mn=t.return;Mn;)switch(Mn.tag){case 5:case 31:case 13:gi=!1;return;case 27:case 3:gi=!0;return;default:Mn=Mn.return}}function Br(t){if(t!==Mn)return!1;if(!ge)return yu(t),ge=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||yp(t.type,t.memoizedProps)),a=!a),a&&Ze&&Va(t),yu(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));Ze=pS(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));Ze=pS(t)}else n===27?(n=Ze,as(t.type)?(t=wp,wp=null,Ze=t):Ze=n):Ze=Mn?Si(t.stateNode.nextSibling):null;return!0}function Ps(){Ze=Mn=null,ge=!1}function Yh(){var t=Ga;return t!==null&&(Qn===null?Qn=t:Qn.push.apply(Qn,t),Ga=null),t}function Xo(t){Ga===null?Ga=[t]:Ga.push(t)}var qh=Qt(null),zs=null,_a=null;function Xa(t,n,a){ie(qh,n._currentValue),n._currentValue=a}function ga(t){t._currentValue=qh.current,Nt(qh)}function xu(t,n,a){for(;t!==null;){var s=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,s!==null&&(s.childLanes|=n)):s!==null&&(s.childLanes&n)!==n&&(s.childLanes|=n),t===a)break;t=t.return}}function Wh(t,n,a,s){var l=t.child;for(l!==null&&(l.return=t);l!==null;){var c=l.dependencies;if(c!==null){var _=l.child;c=c.firstContext;t:for(;c!==null;){var E=c;c=l;for(var N=0;N<n.length;N++)if(E.context===n[N]){c.lanes|=a,E=c.alternate,E!==null&&(E.lanes|=a),xu(c.return,a,t),s||(_=null);break t}c=E.next}}else if(l.tag===18){if(_=l.return,_===null)throw Error(r(341));_.lanes|=a,c=_.alternate,c!==null&&(c.lanes|=a),xu(_,a,t),_=null}else l.tag===13&&l.memoizedState!==null&&l.memoizedState.dehydrated===null?(l.lanes|=a,_=l.alternate,_!==null&&(_.lanes|=a),xu(l.return,a,t),_=l.child,_=_!==null?_.sibling:null):_=l.child;if(_!==null)_.return=l;else for(_=l;_!==null;){if(_===t){_=null;break}if(l=_.sibling,l!==null){l.return=_.return,_=l;break}_=_.return}l=_}}function Is(t,n,a,s){t=null;for(var l=n,c=!1;l!==null;){if(!c){if((l.flags&524288)!==0)c=!0;else if((l.flags&262144)!==0)break}if(l.tag===10){var _=l.alternate;if(_===null)throw Error(r(387));if(_=_.memoizedProps,_!==null){var E=l.type;ii(l.pendingProps.value,_.value)||(t!==null?t.push(E):t=[E])}}else if(l===We.current){if(_=l.alternate,_===null)throw Error(r(387));_.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(t!==null?t.push(uo):t=[uo])}l=l.return}return t!==null&&Wh(n,t,a,s),n.flags|=262144,t!==null}function Mu(t){for(t=t.firstContext;t!==null;){if(!ii(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Bs(t){zs=t,_a=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Rn(t){return wg(zs,t)}function Eu(t,n){return zs===null&&Bs(t),wg(t,n)}function wg(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},_a===null){if(t===null)throw Error(r(308));_a=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else _a=_a.next=n;return a}var r1=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,s){t.push(s)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},o1=o.unstable_scheduleCallback,l1=o.unstable_NormalPriority,fn={$$typeof:rt,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function jh(){return{controller:new r1,data:new Map,refCount:0}}function ko(t){t.refCount--,t.refCount===0&&o1(l1,function(){t.controller.abort()})}function Dg(t,n){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<n.length;t++){var s=n[t];a.indexOf(s)===-1&&a.push(s)}}}var Yo=null;function u1(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var qo=null,Zh=0,Fs=0,Fr=null;function c1(t,n){if(qo===null){var a=qo=[];Zh=0,Fs=fp(),Fr={status:"pending",value:void 0,then:function(s){a.push(s)}}}return Zh++,n.then(Ug,Ug),n}function Ug(){if(--Zh===0&&(Yo=null,qo!==null)){Fr!==null&&(Fr.status="fulfilled");var t=qo;qo=null,Fs=0,Fr=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function f1(t,n){var a=[],s={status:"pending",value:null,reason:null,then:function(l){a.push(l)}};return t.then(function(){s.status="fulfilled",s.value=n;for(var l=0;l<a.length;l++)(0,a[l])(n)},function(l){for(s.status="rejected",s.reason=l,l=0;l<a.length;l++)(0,a[l])(void 0)}),s}var Ng=Mt.S;Mt.S=function(t,n){if(T0=G(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&c1(t,n),Yo!==null)for(var a=io;a!==null;)Dg(a,Yo),a=a.next;if(a=t.types,a!==null){for(var s=io;s!==null;)Dg(s,a),s=s.next;if(Fs!==0){s=Yo,s===null&&(s=Yo=[]);for(var l=0;l<a.length;l++){var c=a[l];s.indexOf(c)===-1&&s.push(c)}}}Ng!==null&&Ng(t,n)};var Hs=Qt(null);function Kh(){var t=Hs.current;return t!==null?t:qe.pooledCache}function Tu(t,n){n===null?ie(Hs,Hs.current):ie(Hs,n.pool)}function Lg(){var t=Kh();return t===null?null:{parent:fn._currentValue,pool:t}}var Hr=Error(r(460)),Qh=Error(r(474)),bu=Error(r(542)),Au={then:function(){}};function Og(t){return t=t.status,t==="fulfilled"||t==="rejected"}function Pg(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(Vi,Vi),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,Ig(t),t===void 0&&!("reason"in n)?Error(r(600)):t;default:if(typeof n.status=="string")n.then(Vi,Vi);else{if(t=qe,t!==null&&100<t.shellSuspendCounter)throw Error(r(482));t=n,t.status="pending",t.then(function(s){if(n.status==="pending"){var l=n;l.status="fulfilled",l.value=s}},function(s){if(n.status==="pending"){var l=n;l.status="rejected",l.reason=s}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,Ig(t),t}throw Vs=n,Hr}}function Gs(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Vs=a,Hr):a}}var Vs=null;function zg(){if(Vs===null)throw Error(r(459));var t=Vs;return Vs=null,t}function Ig(t){if(t===Hr||t===bu)throw Error(r(483))}var Gr=null,Wo=0;function Ru(t){var n=Wo;return Wo+=1,Gr===null&&(Gr=[]),Pg(Gr,t,n)}function ka(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function Cu(t,n){throw n.$$typeof===q?Error(r(525)):(t=Object.prototype.toString.call(n),Error(r(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function Bg(t){function n(W,H){if(t){var J=W.deletions;J===null?(W.deletions=[H],W.flags|=16):J.push(H)}}function a(W,H){if(!t)return null;for(;H!==null;)n(W,H),H=H.sibling;return null}function s(W){for(var H=new Map;W!==null;)W.key===null?H.set(W.index,W):H.set(W.key,W),W=W.sibling;return H}function l(W,H){return W=pa(W,H),W.index=0,W.sibling=null,W}function c(W,H,J){return W.index=J,t?(J=W.alternate,J!==null?(J=J.index,J<H?(W.flags|=2,H):J):(W.flags|=134217730,H)):(W.flags|=1048576,H)}function _(W){return t&&W.alternate===null&&(W.flags|=134217730),W}function E(W,H,J,dt){return H===null||H.tag!==6?(H=Gh(J,W.mode,dt),H.return=W,H):(H=l(H,J),H.return=W,H)}function N(W,H,J,dt){var Ht=J.type;return Ht===O?(W=at(W,H,J.props.children,dt,J.key),ka(W,J),W):H!==null&&(H.elementType===Ht||typeof Ht=="object"&&Ht!==null&&Ht.$$typeof===vt&&Gs(Ht)===H.type)?(H=l(H,J.props),ka(H,J),H.return=W,H):(H=gu(J.type,J.key,J.props,null,W.mode,dt),ka(H,J),H.return=W,H)}function j(W,H,J,dt){return H===null||H.tag!==4||H.stateNode.containerInfo!==J.containerInfo||H.stateNode.implementation!==J.implementation?(H=Vh(J,W.mode,dt),H.return=W,H):(H=l(H,J.children||[]),H.return=W,H)}function at(W,H,J,dt,Ht){return H===null||H.tag!==7?(H=Os(J,W.mode,dt,Ht),H.return=W,H):(H=l(H,J),H.return=W,H)}function mt(W,H,J){if(typeof H=="string"&&H!==""||typeof H=="number"||typeof H=="bigint")return H=Gh(""+H,W.mode,J),H.return=W,H;if(typeof H=="object"&&H!==null){switch(H.$$typeof){case w:return J=gu(H.type,H.key,H.props,null,W.mode,J),ka(J,H),J.return=W,J;case R:return H=Vh(H,W.mode,J),H.return=W,H;case vt:return H=Gs(H),mt(W,H,J)}if(At(H)||st(H))return H=Os(H,W.mode,J,null),H.return=W,H;if(typeof H.then=="function")return mt(W,Ru(H),J);if(H.$$typeof===rt)return mt(W,Eu(W,H),J);Cu(W,H)}return null}function Y(W,H,J,dt){var Ht=H!==null?H.key:null;if(typeof J=="string"&&J!==""||typeof J=="number"||typeof J=="bigint")return Ht!==null?null:E(W,H,""+J,dt);if(typeof J=="object"&&J!==null){switch(J.$$typeof){case w:return J.key===Ht?N(W,H,J,dt):null;case R:return J.key===Ht?j(W,H,J,dt):null;case vt:return J=Gs(J),Y(W,H,J,dt)}if(At(J)||st(J))return Ht!==null?null:at(W,H,J,dt,null);if(typeof J.then=="function")return Y(W,H,Ru(J),dt);if(J.$$typeof===rt)return Y(W,H,Eu(W,J),dt);Cu(W,J)}return null}function et(W,H,J,dt,Ht){if(typeof dt=="string"&&dt!==""||typeof dt=="number"||typeof dt=="bigint")return W=W.get(J)||null,E(H,W,""+dt,Ht);if(typeof dt=="object"&&dt!==null){switch(dt.$$typeof){case w:return W=W.get(dt.key===null?J:dt.key)||null,N(H,W,dt,Ht);case R:return W=W.get(dt.key===null?J:dt.key)||null,j(H,W,dt,Ht);case vt:return dt=Gs(dt),et(W,H,J,dt,Ht)}if(At(dt)||st(dt))return W=W.get(J)||null,at(H,W,dt,Ht,null);if(typeof dt.then=="function")return et(W,H,J,Ru(dt),Ht);if(dt.$$typeof===rt)return et(W,H,J,Eu(H,dt),Ht);Cu(H,dt)}return null}function Dt(W,H,J,dt){for(var Ht=null,Te=null,Jt=H,ae=H=0,pn=null;Jt!==null&&ae<J.length;ae++){Jt.index>ae?(pn=Jt,Jt=null):pn=Jt.sibling;var Ae=Y(W,Jt,J[ae],dt);if(Ae===null){Jt===null&&(Jt=pn);break}t&&Jt&&Ae.alternate===null&&n(W,Jt),H=c(Ae,H,ae),Te===null?Ht=Ae:Te.sibling=Ae,Te=Ae,Jt=pn}if(ae===J.length)return a(W,Jt),ge&&ma(W,ae),Ht;if(Jt===null){for(;ae<J.length;ae++)Jt=mt(W,J[ae],dt),Jt!==null&&(H=c(Jt,H,ae),Te===null?Ht=Jt:Te.sibling=Jt,Te=Jt);return ge&&ma(W,ae),Ht}for(Jt=s(Jt);ae<J.length;ae++)pn=et(Jt,W,ae,J[ae],dt),pn!==null&&(t&&(Ae=pn.alternate,Ae!==null&&Jt.delete(Ae.key===null?ae:Ae.key)),H=c(pn,H,ae),Te===null?Ht=pn:Te.sibling=pn,Te=pn);return t&&Jt.forEach(function(us){return n(W,us)}),ge&&ma(W,ae),Ht}function Yt(W,H,J,dt){if(J==null)throw Error(r(151));for(var Ht=null,Te=null,Jt=H,ae=H=0,pn=null,Ae=J.next();Jt!==null&&!Ae.done;ae++,Ae=J.next()){Jt.index>ae?(pn=Jt,Jt=null):pn=Jt.sibling;var us=Y(W,Jt,Ae.value,dt);if(us===null){Jt===null&&(Jt=pn);break}t&&Jt&&us.alternate===null&&n(W,Jt),H=c(us,H,ae),Te===null?Ht=us:Te.sibling=us,Te=us,Jt=pn}if(Ae.done)return a(W,Jt),ge&&ma(W,ae),Ht;if(Jt===null){for(;!Ae.done;ae++,Ae=J.next())Ae=mt(W,Ae.value,dt),Ae!==null&&(H=c(Ae,H,ae),Te===null?Ht=Ae:Te.sibling=Ae,Te=Ae);return ge&&ma(W,ae),Ht}for(Jt=s(Jt);!Ae.done;ae++,Ae=J.next())Ae=et(Jt,W,ae,Ae.value,dt),Ae!==null&&(t&&(pn=Ae.alternate,pn!==null&&Jt.delete(pn.key===null?ae:pn.key)),H=c(Ae,H,ae),Te===null?Ht=Ae:Te.sibling=Ae,Te=Ae);return t&&Jt.forEach(function(YR){return n(W,YR)}),ge&&ma(W,ae),Ht}function de(W,H,J,dt){if(typeof J=="object"&&J!==null&&J.type===O&&J.key===null&&J.props.ref===void 0&&(J=J.props.children),typeof J=="object"&&J!==null){switch(J.$$typeof){case w:t:{for(var Ht=J.key;H!==null;){if(H.key===Ht){if(Ht=J.type,Ht===O){if(H.tag===7){a(W,H.sibling),dt=l(H,J.props.children),ka(dt,J),dt.return=W,W=dt;break t}}else if(H.elementType===Ht||typeof Ht=="object"&&Ht!==null&&Ht.$$typeof===vt&&Gs(Ht)===H.type){a(W,H.sibling),dt=l(H,J.props),ka(dt,J),dt.return=W,W=dt;break t}a(W,H);break}else n(W,H);H=H.sibling}J.type===O?(dt=Os(J.props.children,W.mode,dt,J.key),ka(dt,J),dt.return=W,W=dt):(dt=gu(J.type,J.key,J.props,null,W.mode,dt),ka(dt,J),dt.return=W,W=dt)}return _(W);case R:t:{for(Ht=J.key;H!==null;){if(H.key===Ht)if(H.tag===4&&H.stateNode.containerInfo===J.containerInfo&&H.stateNode.implementation===J.implementation){a(W,H.sibling),dt=l(H,J.children||[]),dt.return=W,W=dt;break t}else{a(W,H);break}else n(W,H);H=H.sibling}dt=Vh(J,W.mode,dt),dt.return=W,W=dt}return _(W);case vt:return J=Gs(J),de(W,H,J,dt)}if(At(J))return Dt(W,H,J,dt);if(st(J)){if(Ht=st(J),typeof Ht!="function")throw Error(r(150));return J=Ht.call(J),Yt(W,H,J,dt)}if(typeof J.then=="function")return de(W,H,Ru(J),dt);if(J.$$typeof===rt)return de(W,H,Eu(W,J),dt);Cu(W,J)}return typeof J=="string"&&J!==""||typeof J=="number"||typeof J=="bigint"?(J=""+J,H!==null&&H.tag===6?(a(W,H.sibling),dt=l(H,J),dt.return=W,W=dt):(a(W,H),dt=Gh(J,W.mode,dt),dt.return=W,W=dt),_(W)):a(W,H)}return function(W,H,J,dt){try{Wo=0;var Ht=de(W,H,J,dt);return Gr=null,Ht}catch(Jt){if(Jt===Hr||Jt===bu)throw Jt;var Te=jn(29,Jt,null,W.mode);return Te.lanes=dt,Te.return=W,Te}}}var Xs=Bg(!0),Fg=Bg(!1),Ya=!1;function Jh(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function $h(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function qa(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Wa(t,n,a){var s=t.updateQueue;if(s===null)return null;if(s=s.shared,(Oe&2)!==0){var l=s.pending;return l===null?n.next=n:(n.next=l.next,l.next=n),s.pending=n,n=_u(t),Mg(t,null,a),n}return mu(t,s,n,a),_u(t)}function jo(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var s=n.lanes;s&=t.pendingLanes,a|=s,n.lanes=a,K(t,a)}}function td(t,n){var a=t.updateQueue,s=t.alternate;if(s!==null&&(s=s.updateQueue,a===s)){var l=null,c=null;if(a=a.firstBaseUpdate,a!==null){do{var _={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};c===null?l=c=_:c=c.next=_,a=a.next}while(a!==null);c===null?l=c=n:c=c.next=n}else l=c=n;a={baseState:s.baseState,firstBaseUpdate:l,lastBaseUpdate:c,shared:s.shared,callbacks:s.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var ed=!1;function Zo(){if(ed){var t=Fr;if(t!==null)throw t}}function Ko(t,n,a,s){ed=!1;var l=t.updateQueue;Ya=!1;var c=l.firstBaseUpdate,_=l.lastBaseUpdate,E=l.shared.pending;if(E!==null){l.shared.pending=null;var N=E,j=N.next;N.next=null,_===null?c=j:_.next=j,_=N;var at=t.alternate;at!==null&&(at=at.updateQueue,E=at.lastBaseUpdate,E!==_&&(E===null?at.firstBaseUpdate=j:E.next=j,at.lastBaseUpdate=N))}if(c!==null){var mt=l.baseState;_=0,at=j=N=null,E=c;do{var Y=E.lane&-536870913,et=Y!==E.lane;if(et?(Ee&Y)===Y:(s&Y)===Y){Y!==0&&Y===Fs&&(ed=!0),at!==null&&(at=at.next={lane:0,tag:E.tag,payload:E.payload,callback:null,next:null});t:{var Dt=t,Yt=E;Y=n;var de=a;switch(Yt.tag){case 1:if(Dt=Yt.payload,typeof Dt=="function"){mt=Dt.call(de,mt,Y);break t}mt=Dt;break t;case 3:Dt.flags=Dt.flags&-65537|128;case 0:if(Dt=Yt.payload,Y=typeof Dt=="function"?Dt.call(de,mt,Y):Dt,Y==null)break t;mt=I({},mt,Y);break t;case 2:Ya=!0}}Y=E.callback,Y!==null&&(t.flags|=64,et&&(t.flags|=8192),et=l.callbacks,et===null?l.callbacks=[Y]:et.push(Y))}else et={lane:Y,tag:E.tag,payload:E.payload,callback:E.callback,next:null},at===null?(j=at=et,N=mt):at=at.next=et,_|=Y;if(E=E.next,E===null){if(E=l.shared.pending,E===null)break;et=E,E=et.next,et.next=null,l.lastBaseUpdate=et,l.shared.pending=null}}while(!0);at===null&&(N=mt),l.baseState=N,l.firstBaseUpdate=j,l.lastBaseUpdate=at,c===null&&(l.shared.lanes=0),ts|=_,t.lanes=_,t.memoizedState=mt}}function Hg(t,n){if(typeof t!="function")throw Error(r(191,t));t.call(n)}function Gg(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)Hg(a[t],n)}var ja=Qt(null),wu=Qt(0);function Vg(t,n){t=Ma,ie(wu,t),ie(ja,n),Ma=t|n.baseLanes}function nd(){ie(wu,Ma),ie(ja,ja.current)}function id(){Ma=wu.current,Nt(ja),Nt(wu)}var Cn=Qt(null),zn=null;function Za(t){var n=t.alternate;ie(wn,wn.current&1),ie(Cn,t),zn===null&&(n===null||ja.current!==null||n.memoizedState!==null)&&(zn=t)}function ad(t){ie(wn,wn.current),ie(Cn,t),zn===null&&(zn=t)}function Xg(t){t.tag===22?(ie(wn,wn.current),ie(Cn,t),zn===null&&(zn=t)):Ka()}function Ka(){ie(wn,wn.current),ie(Cn,Cn.current)}function ai(t){Nt(Cn),zn===t&&(zn=null),Nt(wn)}var wn=Qt(0);function Qo(t,n){ie(Cn,Cn.current),ie(wn,n)}function sd(t){Nt(wn),Nt(Cn),zn===t&&(zn=null)}function Du(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||Rp(a)||Cp(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var va=0,he=null,ke=null,hn=null,Uu=!1,Vr=!1,ks=!1,Nu=0,Jo=0,Xr=null,h1=0;function sn(){throw Error(r(321))}function rd(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!ii(t[a],n[a]))return!1;return!0}function od(t,n,a,s,l,c){return va=c,he=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,Mt.H=t===null||t.memoizedState===null?Av:Rv,ks=!1,c=a(s,l),ks=!1,Vr&&(c=Yg(n,a,s,l)),kg(t),c}function kg(t){Mt.H=Fu;var n=ke!==null&&ke.next!==null;if(va=0,hn=ke=he=null,Uu=!1,Jo=0,Xr=null,n)throw Error(r(300));t===null||dn||(t=t.dependencies,t!==null&&Mu(t)&&(dn=!0))}function Yg(t,n,a,s){he=t;var l=0;do{if(Vr&&(Xr=null),Jo=0,Vr=!1,25<=l)throw Error(r(301));if(l+=1,hn=ke=null,t.updateQueue!=null){var c=t.updateQueue;c.lastEffect=null,c.events=null,c.stores=null,c.memoCache!=null&&(c.memoCache.index=0)}Mt.H=y1,c=n(a,s)}while(Vr);return c}function d1(){var t=Mt.H,n=t.useState()[0];return n=typeof n.then=="function"?$o(n):n,t=t.useState()[0],(ke!==null?ke.memoizedState:null)!==t&&(he.flags|=1024),n}function ld(){var t=Nu!==0;return Nu=0,t}function ud(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function cd(t){if(Uu){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}Uu=!1}va=0,hn=ke=he=null,Vr=!1,Jo=Nu=0,Xr=null}function Vn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return hn===null?he.memoizedState=hn=t:hn=hn.next=t,hn}function on(){if(ke===null){var t=he.alternate;t=t!==null?t.memoizedState:null}else t=ke.next;var n=hn===null?he.memoizedState:hn.next;if(n!==null)hn=n,ke=t;else{if(t===null)throw he.alternate===null?Error(r(467)):Error(r(310));ke=t,t={memoizedState:ke.memoizedState,baseState:ke.baseState,baseQueue:ke.baseQueue,queue:ke.queue,next:null},hn===null?he.memoizedState=hn=t:hn=hn.next=t}return hn}function Lu(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function $o(t){var n=Jo;return Jo+=1,Xr===null&&(Xr=[]),t=Pg(Xr,t,n),n=he,(hn===null?n.memoizedState:hn.next)===null&&(n=n.alternate,Mt.H=n===null||n.memoizedState===null?Av:Rv),t}function Ou(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return $o(t);if(t.$$typeof===ft)return;if(t.$$typeof===rt)return Rn(t)}throw Error(r(438,String(t)))}function fd(t){var n=null,a=he.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var s=he.alternate;s!==null&&(s=s.updateQueue,s!==null&&(s=s.memoCache,s!=null&&(n={data:s.data.map(function(l){return l.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=Lu(),he.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),s=0;s<t;s++)a[s]=be;return n.index++,a}function Sa(t,n){return typeof n=="function"?n(t):n}function Pu(t){var n=on();return hd(n,ke,t)}function hd(t,n,a){var s=t.queue;if(s===null)throw Error(r(311));s.lastRenderedReducer=a;var l=t.baseQueue,c=s.pending;if(c!==null){if(l!==null){var _=l.next;l.next=c.next,c.next=_}n.baseQueue=l=c,s.pending=null}if(c=t.baseState,l===null)t.memoizedState=c;else{n=l.next;var E=_=null,N=null,j=n,at=!1;do{var mt=j.lane&-536870913;if(mt!==j.lane?(Ee&mt)===mt:(va&mt)===mt){var Y=j.revertLane;if(Y===0)N!==null&&(N=N.next={lane:0,revertLane:0,gesture:null,action:j.action,hasEagerState:j.hasEagerState,eagerState:j.eagerState,next:null}),mt===Fs&&(at=!0);else if((va&Y)===Y){j=j.next,Y===Fs&&(at=!0);continue}else mt={lane:0,revertLane:j.revertLane,gesture:null,action:j.action,hasEagerState:j.hasEagerState,eagerState:j.eagerState,next:null},N===null?(E=N=mt,_=c):N=N.next=mt,he.lanes|=Y,ts|=Y;mt=j.action,ks&&a(c,mt),c=j.hasEagerState?j.eagerState:a(c,mt)}else Y={lane:mt,revertLane:j.revertLane,gesture:j.gesture,action:j.action,hasEagerState:j.hasEagerState,eagerState:j.eagerState,next:null},N===null?(E=N=Y,_=c):N=N.next=Y,he.lanes|=mt,ts|=mt;j=j.next}while(j!==null&&j!==n);if(N===null?_=c:N.next=E,!ii(c,t.memoizedState)&&(dn=!0,at&&(a=Fr,a!==null)))throw a;t.memoizedState=c,t.baseState=_,t.baseQueue=N,s.lastRenderedState=c}return l===null&&(s.lanes=0),[t.memoizedState,s.dispatch]}function dd(t){var n=on(),a=n.queue;if(a===null)throw Error(r(311));a.lastRenderedReducer=t;var s=a.dispatch,l=a.pending,c=n.memoizedState;if(l!==null){a.pending=null;var _=l=l.next;do c=t(c,_.action),_=_.next;while(_!==l);ii(c,n.memoizedState)||(dn=!0),n.memoizedState=c,n.baseQueue===null&&(n.baseState=c),a.lastRenderedState=c}return[c,s]}function qg(t,n,a){var s=he,l=on(),c=ge;if(c){if(a===void 0)throw Error(r(407));a=a()}else a=n();var _=!ii((ke||l).memoizedState,a);if(_&&(l.memoizedState=a,dn=!0),l=l.queue,_d(Zg.bind(null,s,l,t),[t]),t=l.getSnapshot!==n||_||hn!==null&&(hn.memoizedState.tag&1)!==0,kr(t?9:8,{destroy:void 0},jg.bind(null,s,l,a,n),null),t){if(s.flags|=2048,qe===null)throw Error(r(349));c||(va&127)!==0||Wg(s,n,a)}return a}function Wg(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=he.updateQueue,n===null?(n=Lu(),he.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function jg(t,n,a,s){n.value=a,n.getSnapshot=s,Kg(n)&&Qg(t)}function Zg(t,n,a){return a(function(){Kg(n)&&Qg(t)})}function Kg(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!ii(t,a)}catch{return!0}}function Qg(t){var n=Ls(t,2);n!==null&&Jn(n,t,2)}function pd(t){var n=Vn();if(typeof t=="function"){var a=t;if(t=a(),ks){vn(!0);try{a()}finally{vn(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Sa,lastRenderedState:t},n}function Jg(t,n,a,s){return t.baseState=a,hd(t,ke,typeof s=="function"?s:Sa)}function p1(t,n,a,s,l){if(Bu(t))throw Error(r(485));if(t=n.action,t!==null){var c={payload:l,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(_){c.listeners.push(_)}};Mt.T!==null?a(!0):c.isTransition=!1,s(c),a=n.pending,a===null?(c.next=n.pending=c,$g(n,c)):(c.next=a.next,n.pending=a.next=c)}}function $g(t,n){var a=n.action,s=n.payload,l=t.state;if(n.isTransition){var c=Mt.T,_={};_.types=c!==null?c.types:null,Mt.T=_;try{var E=a(l,s),N=Mt.S;N!==null&&N(_,E),tv(t,n,E)}catch(j){md(t,n,j)}finally{c!==null&&_.types!==null&&(c.types=_.types),Mt.T=c}}else try{c=a(l,s),tv(t,n,c)}catch(j){md(t,n,j)}}function tv(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(s){ev(t,n,s)},function(s){return md(t,n,s)}):ev(t,n,a)}function ev(t,n,a){n.status="fulfilled",n.value=a,nv(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,$g(t,a)))}function md(t,n,a){var s=t.pending;if(t.pending=null,s!==null){s=s.next;do n.status="rejected",n.reason=a,nv(n),n=n.next;while(n!==s)}t.action=null}function nv(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function iv(t,n){return n}function av(t,n){if(ge){var a=qe.formState;if(a!==null){t:{var s=he;if(ge){if(Ze){e:{for(var l=Ze,c=gi;l.nodeType!==8;){if(!c){l=null;break e}if(l=Si(l.nextSibling),l===null){l=null;break e}}c=l.data,l=c==="F!"||c==="F"?l:null}if(l){Ze=Si(l.nextSibling),s=l.data==="F!";break t}}Va(s)}s=!1}s&&(n=a[0])}}return a=Vn(),a.memoizedState=a.baseState=n,s={pending:null,lanes:0,dispatch:null,lastRenderedReducer:iv,lastRenderedState:n},a.queue=s,a=Ev.bind(null,he,s),s.dispatch=a,s=pd(!1),c=xd.bind(null,he,!1,s.queue),s=Vn(),l={state:n,dispatch:null,action:t,pending:null},s.queue=l,a=p1.bind(null,he,l,c,a),l.dispatch=a,s.memoizedState=t,[n,a,!1]}function sv(t){var n=on();return rv(n,ke,t)}function rv(t,n,a){if(n=hd(t,n,iv)[0],t=Pu(Sa)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var s=$o(n)}catch(_){throw _===Hr?bu:_}else s=n;n=on();var l=n.queue,c=l.dispatch;return a!==n.memoizedState&&(he.flags|=2048,kr(9,{destroy:void 0},m1.bind(null,l,a),null)),[s,c,t]}function m1(t,n){t.action=n}function ov(t){var n=on(),a=ke;if(a!==null)return rv(n,a,t);on(),n=n.memoizedState,a=on();var s=a.queue.dispatch;return a.memoizedState=t,[n,s,!1]}function kr(t,n,a,s){return t={tag:t,create:a,deps:s,inst:n,next:null},n=he.updateQueue,n===null&&(n=Lu(),he.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(s=a.next,a.next=t,t.next=s,n.lastEffect=t),t}function lv(){return on().memoizedState}function zu(t,n,a,s){var l=Vn();he.flags|=t,l.memoizedState=kr(1|n,{destroy:void 0},a,s===void 0?null:s)}function Iu(t,n,a,s){var l=on();s=s===void 0?null:s;var c=l.memoizedState.inst;ke!==null&&s!==null&&rd(s,ke.memoizedState.deps)?l.memoizedState=kr(n,c,a,s):(he.flags|=t,l.memoizedState=kr(1|n,c,a,s))}function uv(t,n){zu(8390656,8,t,n)}function _d(t,n){Iu(2048,8,t,n)}function _1(t){he.flags|=4;var n=he.updateQueue;if(n===null)n=Lu(),he.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function cv(t){var n=on().memoizedState;return _1({ref:n,nextImpl:t}),function(){if((Oe&2)!==0)throw Error(r(440));return n.impl.apply(void 0,arguments)}}function fv(t,n){return Iu(4,2,t,n)}function hv(t,n){return Iu(4,4,t,n)}function dv(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function pv(t,n,a){a=a!=null?a.concat([t]):null,Iu(4,4,dv.bind(null,n,t),a)}function gd(){}function mv(t,n){var a=on();n=n===void 0?null:n;var s=a.memoizedState;return n!==null&&rd(n,s[1])?s[0]:(a.memoizedState=[t,n],t)}function _v(t,n){var a=on();n=n===void 0?null:n;var s=a.memoizedState;if(n!==null&&rd(n,s[1]))return s[0];if(s=t(),ks){vn(!0);try{t()}finally{vn(!1)}}return a.memoizedState=[s,n],s}function vd(t,n,a){return a===void 0||(va&1073741824)!==0&&(Ee&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=A0(),he.lanes|=t,ts|=t,a)}function gv(t,n,a,s){return ii(a,n)?a:ja.current!==null?(t=vd(t,a,s),ii(t,n)||(dn=!0),t):(va&106)===0||(va&1073741824)!==0&&(Ee&261930)===0?(dn=!0,t.memoizedState=a):(t=A0(),he.lanes|=t,ts|=t,n)}function vv(t,n,a,s,l){var c=qt.p;qt.p=c!==0&&8>c?c:8;var _=Mt.T,E={};E.types=_!==null?_.types:null,Mt.T=E,xd(t,!1,n,a);try{var N=l(),j=Mt.S;if(j!==null&&j(E,N),N!==null&&typeof N=="object"&&typeof N.then=="function"){var at=f1(N,s);tl(t,n,at,li(t))}else tl(t,n,s,li(t))}catch(mt){tl(t,n,{then:function(){},status:"rejected",reason:mt},li())}finally{qt.p=c,_!==null&&E.types!==null&&(_.types=E.types),Mt.T=_}}function g1(){}function Sd(t,n,a,s){if(t.tag!==5)throw Error(r(476));var l=Sv(t).queue;vv(t,l,n,z,a===null?g1:function(){return yv(t),a(s)})}function Sv(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:z,baseState:z,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Sa,lastRenderedState:z},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Sa,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function yv(t){var n=Sv(t);n.next===null&&(n=t.alternate.memoizedState),tl(t,n.next.queue,{},li())}function yd(){return Rn(uo)}function xv(){return on().memoizedState}function Mv(){return on().memoizedState}function v1(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=li();t=qa(a);var s=Wa(n,t,a);s!==null&&(Jn(s,n,a),jo(s,n,a)),n={cache:jh()},t.payload=n;return}n=n.return}}function S1(t,n,a){var s=li();a={lane:s,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Bu(t)?Tv(n,a):(a=Fh(t,n,a,s),a!==null&&(Jn(a,t,s),bv(a,n,s)))}function Ev(t,n,a){var s=li();tl(t,n,a,s)}function tl(t,n,a,s){var l={lane:s,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(Bu(t))Tv(n,l);else{var c=t.alternate;if(t.lanes===0&&(c===null||c.lanes===0)&&(c=n.lastRenderedReducer,c!==null))try{var _=n.lastRenderedState,E=c(_,a);if(l.hasEagerState=!0,l.eagerState=E,ii(E,_))return mu(t,n,l,0),qe===null&&pu(),!1}catch{}if(a=Fh(t,n,l,s),a!==null)return Jn(a,t,s),bv(a,n,s),!0}return!1}function xd(t,n,a,s){if(s={lane:2,revertLane:fp(),gesture:null,action:s,hasEagerState:!1,eagerState:null,next:null},Bu(t)){if(n)throw Error(r(479))}else n=Fh(t,a,s,2),n!==null&&Jn(n,t,2)}function Bu(t){var n=t.alternate;return t===he||n!==null&&n===he}function Tv(t,n){Vr=Uu=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function bv(t,n,a){if((a&4194048)!==0){var s=n.lanes;s&=t.pendingLanes,a|=s,n.lanes=a,K(t,a)}}var Fu={readContext:Rn,use:Ou,useCallback:sn,useContext:sn,useEffect:sn,useImperativeHandle:sn,useLayoutEffect:sn,useInsertionEffect:sn,useMemo:sn,useReducer:sn,useRef:sn,useState:sn,useDebugValue:sn,useDeferredValue:sn,useTransition:sn,useSyncExternalStore:sn,useId:sn,useHostTransitionStatus:sn,useFormState:sn,useActionState:sn,useOptimistic:sn,useMemoCache:sn,useCacheRefresh:sn,useEffectEvent:sn},Av={readContext:Rn,use:Ou,useCallback:function(t,n){return Vn().memoizedState=[t,n===void 0?null:n],t},useContext:Rn,useEffect:uv,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,zu(4194308,4,dv.bind(null,n,t),a)},useLayoutEffect:function(t,n){return zu(4194308,4,t,n)},useInsertionEffect:function(t,n){zu(4,2,t,n)},useMemo:function(t,n){var a=Vn();n=n===void 0?null:n;var s=t();if(ks){vn(!0);try{t()}finally{vn(!1)}}return a.memoizedState=[s,n],s},useReducer:function(t,n,a){var s=Vn();if(a!==void 0){var l=a(n);if(ks){vn(!0);try{a(n)}finally{vn(!1)}}}else l=n;return s.memoizedState=s.baseState=l,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:l},s.queue=t,t=t.dispatch=S1.bind(null,he,t),[s.memoizedState,t]},useRef:function(t){var n=Vn();return t={current:t},n.memoizedState=t},useState:function(t){t=pd(t);var n=t.queue,a=Ev.bind(null,he,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:gd,useDeferredValue:function(t,n){var a=Vn();return vd(a,t,n)},useTransition:function(){var t=pd(!1);return t=vv.bind(null,he,t.queue,!0,!1),Vn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var s=he,l=Vn();if(ge){if(a===void 0)throw Error(r(407));a=a()}else{if(a=n(),qe===null)throw Error(r(349));(Ee&127)!==0||Wg(s,n,a)}l.memoizedState=a;var c={value:a,getSnapshot:n};return l.queue=c,uv(Zg.bind(null,s,c,t),[t]),s.flags|=2048,kr(9,{destroy:void 0},jg.bind(null,s,c,a,n),null),a},useId:function(){var t=Vn(),n=qe.identifierPrefix;if(ge){var a=ki,s=Xi;a=(s&~(1<<32-On(s)-1)).toString(32)+a,n="_"+n+"R_"+a,a=Nu++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=h1++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:yd,useFormState:av,useActionState:av,useOptimistic:function(t){var n=Vn();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=xd.bind(null,he,!0,a),a.dispatch=n,[t,n]},useMemoCache:fd,useCacheRefresh:function(){return Vn().memoizedState=v1.bind(null,he)},useEffectEvent:function(t){var n=Vn(),a={impl:t};return n.memoizedState=a,function(){if((Oe&2)!==0)throw Error(r(440));return a.impl.apply(void 0,arguments)}}},Rv={readContext:Rn,use:Ou,useCallback:mv,useContext:Rn,useEffect:_d,useImperativeHandle:pv,useInsertionEffect:fv,useLayoutEffect:hv,useMemo:_v,useReducer:Pu,useRef:lv,useState:function(){return Pu(Sa)},useDebugValue:gd,useDeferredValue:function(t,n){var a=on();return gv(a,ke.memoizedState,t,n)},useTransition:function(){var t=Pu(Sa)[0],n=on().memoizedState;return[typeof t=="boolean"?t:$o(t),n]},useSyncExternalStore:qg,useId:xv,useHostTransitionStatus:yd,useFormState:sv,useActionState:sv,useOptimistic:function(t,n){var a=on();return Jg(a,ke,t,n)},useMemoCache:fd,useCacheRefresh:Mv,useEffectEvent:cv},y1={readContext:Rn,use:Ou,useCallback:mv,useContext:Rn,useEffect:_d,useImperativeHandle:pv,useInsertionEffect:fv,useLayoutEffect:hv,useMemo:_v,useReducer:dd,useRef:lv,useState:function(){return dd(Sa)},useDebugValue:gd,useDeferredValue:function(t,n){var a=on();return ke===null?vd(a,t,n):gv(a,ke.memoizedState,t,n)},useTransition:function(){var t=dd(Sa)[0],n=on().memoizedState;return[typeof t=="boolean"?t:$o(t),n]},useSyncExternalStore:qg,useId:xv,useHostTransitionStatus:yd,useFormState:ov,useActionState:ov,useOptimistic:function(t,n){var a=on();return ke!==null?Jg(a,ke,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:fd,useCacheRefresh:Mv,useEffectEvent:cv};function Md(t,n,a,s){n=t.memoizedState,a=a(s,n),a=a==null?n:I({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var Ed={enqueueSetState:function(t,n,a){t=t._reactInternals;var s=li(),l=qa(s);l.payload=n,a!=null&&(l.callback=a),n=Wa(t,l,s),n!==null&&(Jn(n,t,s),jo(n,t,s))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var s=li(),l=qa(s);l.tag=1,l.payload=n,a!=null&&(l.callback=a),n=Wa(t,l,s),n!==null&&(Jn(n,t,s),jo(n,t,s))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=li(),s=qa(a);s.tag=2,n!=null&&(s.callback=n),n=Wa(t,s,a),n!==null&&(Jn(n,t,a),jo(n,t,a))}};function Cv(t,n,a,s,l,c,_){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(s,c,_):n.prototype&&n.prototype.isPureReactComponent?!Ho(a,s)||!Ho(l,c):!0}function wv(t,n,a,s){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,s),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,s),n.state!==t&&Ed.enqueueReplaceState(n,n.state,null)}function Ys(t,n){var a=n;if("ref"in n){a={};for(var s in n)s!=="ref"&&(a[s]=n[s])}if(t=t.defaultProps){a===n&&(a=I({},a));for(var l in t)a[l]===void 0&&(a[l]=t[l])}return a}function Dv(t){du(t)}function Uv(t){console.error(t)}function Nv(t){du(t)}function Hu(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(s){setTimeout(function(){throw s})}}function Lv(t,n,a){try{var s=t.onCaughtError;s(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function Td(t,n,a){return a=qa(a),a.tag=3,a.payload={element:null},a.callback=function(){Hu(t,n)},a}function Ov(t){return t=qa(t),t.tag=3,t}function Pv(t,n,a,s){var l=a.type.getDerivedStateFromError;if(typeof l=="function"){var c=s.value;t.payload=function(){return l(c)},t.callback=function(){Lv(n,a,s)}}var _=a.stateNode;_!==null&&typeof _.componentDidCatch=="function"&&(t.callback=function(){Lv(n,a,s),typeof l!="function"&&(es===null?es=new Set([this]):es.add(this));var E=s.stack;this.componentDidCatch(s.value,{componentStack:E!==null?E:""})})}function x1(t,n,a,s,l){if(a.flags|=32768,s!==null&&typeof s=="object"&&typeof s.then=="function"){if(n=a.alternate,n!==null&&Is(n,a,l,!0),a=Cn.current,a!==null){switch(a.tag){case 31:case 13:case 19:return zn===null?oc():a.alternate===null&&rn===0&&(rn=3),a.flags&=-257,a.flags|=65536,a.lanes=l,s===Au?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([s]):n.add(s),lp(t,s,l)),!1;case 22:return a.flags|=65536,s===Au?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([s])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([s]):a.add(s)),lp(t,s,l)),!1}throw Error(r(435,a.tag))}return lp(t,s,l),oc(),!1}if(ge)return n=Cn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=l,s!==kh&&(t=Error(r(422),{cause:s}),Xo(pi(t,a)))):(s!==kh&&(n=Error(r(423),{cause:s}),Xo(pi(n,a))),t=t.current.alternate,t.flags|=65536,l&=-l,t.lanes|=l,s=pi(s,a),l=Td(t.stateNode,s,l),td(t,l),rn!==4&&(rn=2)),!1;var c=Error(r(520),{cause:s});if(c=pi(c,a),ll===null?ll=[c]:ll.push(c),rn!==4&&(rn=2),n===null)return!0;s=pi(s,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=l&-l,a.lanes|=t,t=Td(a.stateNode,s,t),td(a,t),!1;case 1:if(n=a.type,c=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||c!==null&&typeof c.componentDidCatch=="function"&&(es===null||!es.has(c))))return a.flags|=65536,l&=-l,a.lanes|=l,l=Ov(l),Pv(l,t,a,s),td(a,l),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var bd=Error(r(461)),dn=!1;function yn(t,n,a,s){n.child=t===null?Fg(n,null,a,s):Xs(n,t.child,a,s)}function zv(t,n,a,s,l){a=a.render;var c=n.ref;if("ref"in s){var _={};for(var E in s)E!=="ref"&&(_[E]=s[E])}else _=s;return Bs(n),s=od(t,n,a,_,c,l),E=ld(),t!==null&&!dn?(ud(t,n,l),ya(t,n,l)):(ge&&E&&Su(n),n.flags|=1,yn(t,n,s,l),n.child)}function Iv(t,n,a,s,l){if(t===null){var c=a.type;return typeof c=="function"&&!Hh(c)&&c.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=c,Bv(t,n,c,s,l)):(t=gu(a.type,null,s,n,n.mode,l),t.ref=n.ref,t.return=n,n.child=t)}if(c=t.child,!Ld(t,l)){var _=c.memoizedProps;if(a=a.compare,a=a!==null?a:Ho,a(_,s)&&t.ref===n.ref)return ya(t,n,l)}return n.flags|=1,t=pa(c,s),t.ref=n.ref,t.return=n,n.child=t}function Bv(t,n,a,s,l){if(t!==null){var c=t.memoizedProps;if(Ho(c,s)&&t.ref===n.ref)if(dn=!1,n.pendingProps=s=c,Ld(t,l))(t.flags&131072)!==0&&(dn=!0);else return n.lanes=t.lanes,ya(t,n,l)}return Ad(t,n,a,s,l)}function Fv(t,n,a,s){var l=s.children,c=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),s.mode==="hidden"){if((n.flags&128)!==0){if(c=c!==null?c.baseLanes|a:a,t!==null){for(s=n.child=t.child,l=0;s!==null;)l=l|s.lanes|s.childLanes,s=s.sibling;s=l&~c}else s=0,n.child=null;return Hv(t,n,c,a,s)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&Tu(n,c!==null?c.cachePool:null),c!==null?Vg(n,c):nd(),Xg(n);else return s=n.lanes=536870912,Hv(t,n,c!==null?c.baseLanes|a:a,a,s)}else c!==null?(Tu(n,c.cachePool),Vg(n,c),Ka(),n.memoizedState=null):(t!==null&&Tu(n,null),nd(),Ka());return yn(t,n,l,a),n.child}function el(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function Hv(t,n,a,s,l){var c=Kh();return c=c===null?null:{parent:fn._currentValue,pool:c},n.memoizedState={baseLanes:a,cachePool:c},t!==null&&Tu(n,null),nd(),Xg(n),t!==null&&Is(t,n,s,!0),n.childLanes=l,null}function Gu(t,n){return n=Vu({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function Gv(t,n,a){return Xs(n,t.child,null,a),t=Gu(n,n.pendingProps),t.flags|=2,ai(n),n.memoizedState=null,t}function M1(t,n,a){var s=n.pendingProps,l=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(ge){if(s.mode==="hidden")return t=Gu(n,s),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},el(null,t);if(ad(n),(t=Ze)?(t=dS(t,gi),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Ha!==null?{id:Xi,overflow:ki}:null,retryLane:536870912,hydrationErrors:null},a=Tg(t),a.return=n,n.child=a,Mn=n,Ze=null)):t=null,t===null)throw Va(n);return n.lanes=536870912,null}return Gu(n,s)}var c=t.memoizedState;if(c!==null){var _=c.dehydrated;if(ad(n),l)if(n.flags&256)n.flags&=-257,n=Gv(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(r(558));else if(dn||Is(t,n,a,!1),l=(a&t.childLanes)!==0,dn||l){if(ja.current===null){if(s=qe,s!==null&&(_=ot(s,a),_!==0&&_!==c.retryLane))throw c.retryLane=_,Ls(t,_),Jn(s,t,_),bd;oc()}n=Gv(t,n,a)}else t=c.treeContext,Ze=Si(_.nextSibling),Mn=n,ge=!0,Ga=null,gi=!1,t!==null&&Rg(n,t),n=Gu(n,s),n.flags|=134221824;return n}return t=pa(t.child,{mode:s.mode,children:s.children}),t.ref=n.ref,n.child=t,t.return=n,t}function Yr(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(r(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function Ad(t,n,a,s,l){return Bs(n),a=od(t,n,a,s,void 0,l),s=ld(),t!==null&&!dn?(ud(t,n,l),ya(t,n,l)):(ge&&s&&Su(n),n.flags|=1,yn(t,n,a,l),n.child)}function Vv(t,n,a,s,l,c){return Bs(n),n.updateQueue=null,a=Yg(n,s,a,l),kg(t),s=ld(),t!==null&&!dn?(ud(t,n,c),ya(t,n,c)):(ge&&s&&Su(n),n.flags|=1,yn(t,n,a,c),n.child)}function Xv(t,n,a,s,l){if(Bs(n),n.stateNode===null){var c=Pr,_=a.contextType;typeof _=="object"&&_!==null&&(c=Rn(_)),c=new a(s,c),n.memoizedState=c.state!==null&&c.state!==void 0?c.state:null,c.updater=Ed,n.stateNode=c,c._reactInternals=n,c=n.stateNode,c.props=s,c.state=n.memoizedState,c.refs={},Jh(n),_=a.contextType,c.context=typeof _=="object"&&_!==null?Rn(_):Pr,c.state=n.memoizedState,_=a.getDerivedStateFromProps,typeof _=="function"&&(Md(n,a,_,s),c.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof c.getSnapshotBeforeUpdate=="function"||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(_=c.state,typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount(),_!==c.state&&Ed.enqueueReplaceState(c,c.state,null),Ko(n,s,c,l),Zo(),c.state=n.memoizedState),typeof c.componentDidMount=="function"&&(n.flags|=4194308),s=!0}else if(t===null){c=n.stateNode;var E=n.memoizedProps,N=Ys(a,E);c.props=N;var j=c.context,at=a.contextType;_=Pr,typeof at=="object"&&at!==null&&(_=Rn(at));var mt=a.getDerivedStateFromProps;at=typeof mt=="function"||typeof c.getSnapshotBeforeUpdate=="function",E=n.pendingProps!==E,at||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(E||j!==_)&&wv(n,c,s,_),Ya=!1;var Y=n.memoizedState;c.state=Y,Ko(n,s,c,l),Zo(),j=n.memoizedState,E||Y!==j||Ya?(typeof mt=="function"&&(Md(n,a,mt,s),j=n.memoizedState),(N=Ya||Cv(n,a,N,s,Y,j,_))?(at||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount()),typeof c.componentDidMount=="function"&&(n.flags|=4194308)):(typeof c.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=s,n.memoizedState=j),c.props=s,c.state=j,c.context=_,s=N):(typeof c.componentDidMount=="function"&&(n.flags|=4194308),s=!1)}else{c=n.stateNode,$h(t,n),_=n.memoizedProps,at=Ys(a,_),c.props=at,mt=n.pendingProps,Y=c.context,j=a.contextType,N=Pr,typeof j=="object"&&j!==null&&(N=Rn(j)),E=a.getDerivedStateFromProps,(j=typeof E=="function"||typeof c.getSnapshotBeforeUpdate=="function")||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(_!==mt||Y!==N)&&wv(n,c,s,N),Ya=!1,Y=n.memoizedState,c.state=Y,Ko(n,s,c,l),Zo();var et=n.memoizedState;_!==mt||Y!==et||Ya||t!==null&&t.dependencies!==null&&Mu(t.dependencies)?(typeof E=="function"&&(Md(n,a,E,s),et=n.memoizedState),(at=Ya||Cv(n,a,at,s,Y,et,N)||t!==null&&t.dependencies!==null&&Mu(t.dependencies))?(j||typeof c.UNSAFE_componentWillUpdate!="function"&&typeof c.componentWillUpdate!="function"||(typeof c.componentWillUpdate=="function"&&c.componentWillUpdate(s,et,N),typeof c.UNSAFE_componentWillUpdate=="function"&&c.UNSAFE_componentWillUpdate(s,et,N)),typeof c.componentDidUpdate=="function"&&(n.flags|=4),typeof c.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof c.componentDidUpdate!="function"||_===t.memoizedProps&&Y===t.memoizedState||(n.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||_===t.memoizedProps&&Y===t.memoizedState||(n.flags|=1024),n.memoizedProps=s,n.memoizedState=et),c.props=s,c.state=et,c.context=N,s=at):(typeof c.componentDidUpdate!="function"||_===t.memoizedProps&&Y===t.memoizedState||(n.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||_===t.memoizedProps&&Y===t.memoizedState||(n.flags|=1024),s=!1)}return c=s,Yr(t,n),s=(n.flags&128)!==0,c||s?(c=n.stateNode,a=s&&typeof a.getDerivedStateFromError!="function"?null:c.render(),n.flags|=1,t!==null&&s?(n.child=Xs(n,t.child,null,l),n.child=Xs(n,null,a,l)):yn(t,n,a,l),n.memoizedState=c.state,t=n.child):t=ya(t,n,l),t}function kv(t,n,a,s){return Ps(),n.flags|=256,yn(t,n,a,s),n.child}var Rd={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Cd(t){return{baseLanes:t,cachePool:Lg()}}function wd(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=oi),t}function Yv(t,n,a){var s=n.pendingProps,l=!1,c=(n.flags&128)!==0,_;if((_=c)||(_=t!==null&&t.memoizedState===null?!1:(wn.current&2)!==0),_&&(l=!0,n.flags&=-129),_=(n.flags&32)!==0,n.flags&=-33,t===null){if(ge){if(l?Za(n):Ka(),(t=Ze)?(t=dS(t,gi),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Ha!==null?{id:Xi,overflow:ki}:null,retryLane:536870912,hydrationErrors:null},a=Tg(t),a.return=n,n.child=a,Mn=n,Ze=null)):t=null,t===null)throw Va(n);return Cp(t)?n.lanes=32:n.lanes=536870912,null}return c=s.children,s=s.fallback,l?(Ka(),l=n.mode,c=Vu({mode:"hidden",children:c},l),s=Os(s,l,a,null),c.return=n,s.return=n,c.sibling=s,n.child=c,s=n.child,s.memoizedState=Cd(a),s.childLanes=wd(t,_,a),n.memoizedState=Rd,el(null,s)):(Za(n),Dd(n,c))}var E=t.memoizedState;if(E!==null){var N=E.dehydrated;if(N!==null)return E1(t,n,c,_,s,N,E,a)}return l?(Ka(),l=s.fallback,c=n.mode,E=t.child,N=E.sibling,s=pa(E,{mode:"hidden",children:s.children}),s.subtreeFlags=E.subtreeFlags&1206910976,N!==null?l=pa(N,l):(l=Os(l,c,a,null),l.flags|=2),l.return=n,s.return=n,s.sibling=l,n.child=s,el(null,s),s=n.child,l=t.child.memoizedState,l===null?l=Cd(a):(c=l.cachePool,c!==null?(E=fn._currentValue,c=c.parent!==E?{parent:E,pool:E}:c):c=Lg(),l={baseLanes:l.baseLanes|a,cachePool:c}),s.memoizedState=l,s.childLanes=wd(t,_,a),n.memoizedState=Rd,el(t.child,s)):(Za(n),a=t.child,t=a.sibling,a=pa(a,{mode:"visible",children:s.children}),a.return=n,a.sibling=null,t!==null&&(_=n.deletions,_===null?(n.deletions=[t],n.flags|=16):_.push(t)),n.child=a,n.memoizedState=null,a)}function Dd(t,n){return n=Vu({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function Vu(t,n){return t=jn(22,t,null,n),t.lanes=0,t}function Xu(t,n,a){return Xs(n,t.child,null,a),t=Dd(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function E1(t,n,a,s,l,c,_,E){if(a)return n.flags&256?(Za(n),n.flags&=-257,Xu(t,n,E)):n.memoizedState!==null?(Ka(),n.child=t.child,n.flags|=128,null):(Ka(),c=l.fallback,_=n.mode,l=Vu({mode:"visible",children:l.children},_),c=Os(c,_,E,null),c.flags|=2,l.return=n,c.return=n,l.sibling=c,n.child=l,Xs(n,t.child,null,E),l=n.child,l.memoizedState=Cd(E),l.childLanes=wd(t,s,E),n.memoizedState=Rd,el(null,l));if(Za(n),Cp(c)){if(s=c.nextSibling&&c.nextSibling.dataset,s)var N=s.dgst;return s=N,s!==""&&(l=Error(r(419)),l.stack="",l.digest=s,Xo({value:l,source:null,stack:null})),Xu(t,n,E)}if(dn||Is(t,n,E,!1),s=(E&t.childLanes)!==0,dn||s){if(ja.current!==null)return Xu(t,n,E);if(s=qe,s!==null&&(l=ot(s,E),l!==0&&l!==_.retryLane))throw _.retryLane=l,Ls(t,l),Jn(s,t,l),bd;return Rp(c)||oc(),Xu(t,n,E)}return Rp(c)?(n.flags|=192,n.child=t.child,null):(t=_.treeContext,Ze=Si(c.nextSibling),Mn=n,ge=!0,Ga=null,gi=!1,t!==null&&Rg(n,t),n=Dd(n,l.children),n.flags|=134221824,n)}function qv(t,n,a){t.lanes|=n;var s=t.alternate;s!==null&&(s.lanes|=n),xu(t.return,n,a)}function Wv(t){for(var n=null;t!==null;){var a=t.alternate;a!==null&&Du(a)===null&&(n=t),t=t.sibling}return n}function ku(t,n,a,s,l,c){var _=t.memoizedState;_===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:s,tail:a,tailMode:l,treeForkCount:c}:(_.isBackwards=n,_.rendering=null,_.renderingStartTime=0,_.last=s,_.tail=a,_.tailMode=l,_.treeForkCount=c)}function Ud(t){var n=t.child;for(t.child=null;n!==null;){var a=n.sibling;n.sibling=t.child,t.child=n,n=a}}function Nd(t,n,a){var s=n.pendingProps,l=s.revealOrder,c=s.tail;s=s.children;var _=wn.current;if(n.flags&128)return Qo(n,_),null;var E=(_&2)!==0;if(E?(_=_&1|2,n.flags|=128):_&=1,Qo(n,_),l==="backwards"&&t!==null?(Ud(t),yn(t,n,s,a),Ud(t)):yn(t,n,s,a),s=ge?Vo:0,!E&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&qv(t,a,n);else if(t.tag===19)qv(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(l){case"backwards":a=Wv(n.child),a===null?(l=n.child,n.child=null):(l=a.sibling,a.sibling=null,Ud(n)),ku(n,!0,l,null,c,s);break;case"unstable_legacy-backwards":for(a=null,l=n.child,n.child=null;l!==null;){if(t=l.alternate,t!==null&&Du(t)===null){n.child=l;break}t=l.sibling,l.sibling=a,a=l,l=t}ku(n,!0,a,null,c,s);break;case"together":ku(n,!1,null,null,void 0,s);break;case"independent":n.memoizedState=null;break;default:a=Wv(n.child),a===null?(l=n.child,n.child=null):(l=a.sibling,a.sibling=null),ku(n,!1,l,a,c,s)}return n.child}function jv(t,n,a){var s=n.pendingProps;return Xa(n,n.type,s.value),yn(t,n,s.children,a),n.child}function ya(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),ts|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(Is(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(r(153));if(n.child!==null){for(t=n.child,a=pa(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=pa(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function Ld(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&Mu(t)))}function T1(t,n,a){switch(n.tag){case 3:U(n,n.stateNode.containerInfo),Xa(n,fn,t.memoizedState.cache),Ps();break;case 27:case 5:nt(n);break;case 4:U(n,n.stateNode.containerInfo);break;case 10:Xa(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,ad(n),null;break;case 13:var s=n.memoizedState;if(s!==null){if(s.dehydrated!==null)return Za(n),n.flags|=128,null;s=Is(t,n,a,!1);var l=n.child.childLanes;return s||(a&l)!==0?Yv(t,n,a):(Za(n),t=ya(t,n,a),t!==null?t.sibling:null)}Za(n);break;case 19:if(n.flags&128)return Nd(t,n,a);if(l=(t.flags&128)!==0,s=(a&n.childLanes)!==0,s||(Is(t,n,a,!1),s=(a&n.childLanes)!==0),l){if(s)return Nd(t,n,a);n.flags|=128}if(l=n.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),Qo(n,wn.current),s)break;return null;case 22:return n.lanes=0,Fv(t,n,a,n.pendingProps);case 24:Xa(n,fn,t.memoizedState.cache)}return ya(t,n,a)}function Zv(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)dn=!0;else{if(!Ld(t,a)&&(n.flags&128)===0)return dn=!1,T1(t,n,a);dn=(t.flags&131072)!==0}else dn=!1,ge&&(n.flags&1048576)!==0&&Ag(n,Vo,n.index);switch(n.lanes=0,n.tag){case 16:t:{var s=n.pendingProps;if(t=Gs(n.elementType),n.type=t,typeof t=="function")Hh(t)?(s=Ys(t,s),n.tag=1,n=Xv(null,n,t,s,a)):(n.tag=0,n=Ad(null,n,t,s,a));else{if(t!=null){var l=t.$$typeof;if(l===V){n.tag=11,n=zv(null,n,t,s,a);break t}else if(l===gt){n.tag=14,n=Iv(null,n,t,s,a);break t}else if(l===rt){n.tag=10,n.type=t,n=jv(null,n,a);break t}}throw n=Ut(t)||t,Error(r(306,n,""))}}return n;case 0:return Ad(t,n,n.type,n.pendingProps,a);case 1:return s=n.type,l=Ys(s,n.pendingProps),Xv(t,n,s,l,a);case 3:t:{if(U(n,n.stateNode.containerInfo),t===null)throw Error(r(387));s=n.pendingProps;var c=n.memoizedState;l=c.element,$h(t,n),Ko(n,s,null,a);var _=n.memoizedState;if(s=_.cache,Xa(n,fn,s),s!==c.cache&&Wh(n,[fn],a,!0),Zo(),s=_.element,c.isDehydrated)if(c={element:s,isDehydrated:!1,cache:_.cache},n.updateQueue.baseState=c,n.memoizedState=c,n.flags&256){n=kv(t,n,s,a);break t}else if(s!==l){l=pi(Error(r(424)),n),Xo(l),n=kv(t,n,s,a);break t}else for(t=n.stateNode.containerInfo,t.nodeType===9?t=t.body:t=t.nodeName==="HTML"?t.ownerDocument.body:t,Ze=Si(t.firstChild),Mn=n,ge=!0,Ga=null,gi=!0,a=Fg(n,null,s,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling;else{if(Ps(),s===l){n=ya(t,n,a);break t}yn(t,n,s,a)}n=n.child}return n;case 26:return Yr(t,n),t===null?(a=yS(n.type,null,n.pendingProps,null))?n.memoizedState=a:ge||(n.stateNode=$0(n.type,n.pendingProps,Ye.current,n)):n.memoizedState=yS(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return nt(n),t===null&&ge&&(s=n.stateNode=_S(n.type,n.pendingProps,Ye.current),Mn=n,gi=!0,l=Ze,as(n.type)?(wp=l,Ze=Si(s.firstChild)):Ze=l),yn(t,n,n.pendingProps.children,a),Yr(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&ge&&((l=s=Ze)&&(s=vR(s,n.type,n.pendingProps,gi),s!==null?(n.stateNode=s,Mn=n,Ze=Si(s.firstChild),gi=!1,l=!0):l=!1),l||Va(n)),nt(n),l=n.type,c=n.pendingProps,_=t!==null?t.memoizedProps:null,s=c.children,yp(l,c)?s=null:_!==null&&yp(l,_)&&(n.flags|=32),n.memoizedState!==null&&(l=od(t,n,d1,null,null,a),uo._currentValue=l),Yr(t,n),yn(t,n,s,a),n.child;case 6:return t===null&&ge&&((t=a=Ze)&&(a=SR(a,n.pendingProps,gi),a!==null?(n.stateNode=a,Mn=n,Ze=null,t=!0):t=!1),t||Va(n)),null;case 13:return Yv(t,n,a);case 4:return U(n,n.stateNode.containerInfo),s=n.pendingProps,t===null?n.child=Xs(n,null,s,a):yn(t,n,s,a),n.child;case 11:return zv(t,n,n.type,n.pendingProps,a);case 7:return s=n.pendingProps,Yr(t,n),yn(t,n,s,a),n.child;case 8:return yn(t,n,n.pendingProps.children,a),n.child;case 12:return yn(t,n,n.pendingProps.children,a),n.child;case 10:return jv(t,n,a);case 9:return l=n.type._context,s=n.pendingProps.children,Bs(n),l=Rn(l),s=s(l),n.flags|=1,yn(t,n,s,a),n.child;case 14:return Iv(t,n,n.type,n.pendingProps,a);case 15:return Bv(t,n,n.type,n.pendingProps,a);case 19:return Nd(t,n,a);case 31:return M1(t,n,a);case 22:return Fv(t,n,a,n.pendingProps);case 24:return Bs(n),s=Rn(fn),t===null?(l=Kh(),l===null&&(l=qe,c=jh(),l.pooledCache=c,c.refCount++,c!==null&&(l.pooledCacheLanes|=a),l=c),n.memoizedState={parent:s,cache:l},Jh(n),Xa(n,fn,l)):((t.lanes&a)!==0&&($h(t,n),Ko(n,null,null,a),Zo()),l=t.memoizedState,c=n.memoizedState,l.parent!==s?(l={parent:s,cache:s},n.memoizedState=l,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=l),Xa(n,fn,s)):(s=c.cache,Xa(n,fn,s),s!==l.cache&&Wh(n,[fn],a,!0))),yn(t,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),s=n.pendingProps,s.name!=null&&s.name!=="auto"?n.flags|=t===null?18882560:18874368:ge&&Su(n),t!==null&&t.memoizedProps.name!==s.name?n.flags|=4194816:Yr(t,n),yn(t,n,s.children,a),n.child;case 29:throw n.pendingProps}throw Error(r(156,n.tag))}function xa(t){t.flags|=4}function Od(t,n,a,s,l){var c;if((c=(t.mode&32)!==0)&&(c=a===null?TS(n,s):TS(n,s)&&(s.src!==a.src||s.srcSet!==a.srcSet)),c){if(t.flags|=16777216,(l&335544128)===l)if(t.stateNode.complete)t.flags|=8192;else if(D0())t.flags|=8192;else throw Vs=Au,Qh}else t.flags&=-16777217}function Kv(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!bS(n))if(D0())t.flags|=8192;else throw Vs=Au,Qh}function Yu(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?iu():536870912,t.lanes|=n,Kr|=n)}function nl(t,n){if(!ge)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,s=null;a!==null;)a.alternate!==null&&(s=a),a=a.sibling;s===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:s.sibling=null;break;default:for(n=t.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null}}function Ke(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,s=0;if(n)for(var l=t.child;l!==null;)a|=l.lanes|l.childLanes,s|=l.subtreeFlags&1206910976,s|=l.flags&1206910976,l.return=t,l=l.sibling;else for(l=t.child;l!==null;)a|=l.lanes|l.childLanes,s|=l.subtreeFlags,s|=l.flags,l.return=t,l=l.sibling;return t.subtreeFlags|=s,t.childLanes=a,n}function b1(t,n,a){var s=n.pendingProps;switch(Xh(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ke(n),null;case 1:return Ke(n),null;case 3:return a=n.stateNode,s=null,t!==null&&(s=t.memoizedState.cache),n.memoizedState.cache!==s&&(n.flags|=2048),ga(fn),T(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(Br(n)?xa(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,Yh())),Ke(n),null;case 26:var l=n.type,c=n.memoizedState;return t===null?(xa(n),c!==null?(Ke(n),Kv(n,c)):(Ke(n),Od(n,l,null,s,a))):c?c!==t.memoizedState?(xa(n),Ke(n),Kv(n,c)):(Ke(n),n.flags&=-16777217):(t=t.memoizedProps,t!==s&&xa(n),Ke(n),Od(n,l,t,s,a)),null;case 27:if(pt(n),a=Ye.current,l=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==s&&xa(n);else{if(!s){if(n.stateNode===null)throw Error(r(166));return Ke(n),n.subtreeFlags&=-33554433,null}t=Ft.current,Br(n)?Cg(n):(t=_S(l,s,a),n.stateNode=t,xa(n))}return Ke(n),n.subtreeFlags&=-33554433,null;case 5:if(pt(n),l=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==s&&xa(n);else{if(!s){if(n.stateNode===null)throw Error(r(166));return Ke(n),n.subtreeFlags&=-33554433,null}if(c=Ft.current,Br(n))Cg(n);else{var _=dl(Ye.current);switch(c){case 1:c=_.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:c=_.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":c=_.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":c=_.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":c=_.createElement("div"),c.innerHTML="<script><\/script>",c=c.removeChild(c.firstChild);break;case"select":c=typeof s.is=="string"?_.createElement("select",{is:s.is}):_.createElement("select"),s.multiple?c.multiple=!0:s.size&&(c.size=s.size);break;default:c=typeof s.is=="string"?_.createElement(l,{is:s.is}):_.createElement(l)}}c[Ct]=n,c[kt]=s;t:for(_=n.child;_!==null;){if(_.tag===5||_.tag===6)c.appendChild(_.stateNode);else if(_.tag!==4&&_.tag!==27&&_.child!==null){_.child.return=_,_=_.child;continue}if(_===n)break t;for(;_.sibling===null;){if(_.return===null||_.return===n)break t;_=_.return}_.sibling.return=_.return,_=_.sibling}n.stateNode=c;t:switch(Un(c,l,s),l){case"button":case"input":case"select":case"textarea":s=!!s.autoFocus;break t;case"img":s=!0;break t;default:s=!1}s&&xa(n)}}return Ke(n),n.subtreeFlags&=-33554433,Od(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==s&&xa(n);else{if(typeof s!="string"&&n.stateNode===null)throw Error(r(166));if(t=Ye.current,Br(n)){if(t=n.stateNode,a=n.memoizedProps,s=null,l=Mn,l!==null)switch(l.tag){case 27:case 5:s=l.memoizedProps}t[Ct]=n,t=!!(t.nodeValue===a||s!==null&&s.suppressHydrationWarning===!0||Z0(t.nodeValue,a)),t||Va(n,!0)}else t=dl(t).createTextNode(s),t[Ct]=n,n.stateNode=t}return Ke(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(s=Br(n),a!==null){if(t===null){if(!s)throw Error(r(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(557));t[Ct]=n}else Ps(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Ke(n),t=!1}else a=Yh(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(ai(n),n):(ai(n),null);if((n.flags&128)!==0)throw Error(r(558))}return Ke(n),null;case 13:if(s=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(l=Br(n),s!==null&&s.dehydrated!==null){if(t===null){if(!l)throw Error(r(318));if(l=n.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(r(317));l[Ct]=n}else Ps(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Ke(n),l=!1}else l=Yh(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=l),l=!0;if(!l)return n.flags&256?(ai(n),n):(ai(n),null)}return ai(n),(n.flags&128)!==0?(n.lanes=a,n):(a=s!==null,t=t!==null&&t.memoizedState!==null,a&&(s=n.child,l=null,s.alternate!==null&&s.alternate.memoizedState!==null&&s.alternate.memoizedState.cachePool!==null&&(l=s.alternate.memoizedState.cachePool.pool),c=null,s.memoizedState!==null&&s.memoizedState.cachePool!==null&&(c=s.memoizedState.cachePool.pool),c!==l&&(s.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),Yu(n,n.updateQueue),Ke(n),null);case 4:return T(),t===null&&mp(n.stateNode.containerInfo),n.flags|=67108864,Ke(n),null;case 10:return ga(n.type),Ke(n),null;case 19:if(sd(n),s=n.memoizedState,s===null)return Ke(n),null;if(l=(n.flags&128)!==0,c=s.rendering,c===null)if(l)nl(s,!1);else{if(rn!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(c=Du(t),c!==null){for(n.flags|=128,nl(s,!1),t=c.updateQueue,n.updateQueue=t,Yu(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)Eg(a,t),a=a.sibling;return Qo(n,wn.current&1|2),ge&&ma(n,s.treeForkCount),n.child}t=t.sibling}s.tail!==null&&G()>ic&&(n.flags|=128,l=!0,nl(s,!1),n.lanes=4194304)}else{if(!l)if(t=Du(c),t!==null){if(n.flags|=128,l=!0,t=t.updateQueue,n.updateQueue=t,Yu(n,t),nl(s,!0),s.tail===null&&s.tailMode!=="collapsed"&&s.tailMode!=="visible"&&!c.alternate&&!ge)return Ke(n),null}else 2*G()-s.renderingStartTime>ic&&a!==536870912&&(n.flags|=128,l=!0,nl(s,!1),n.lanes=4194304);s.isBackwards?(c.sibling=n.child,n.child=c):(t=s.last,t!==null?t.sibling=c:n.child=c,s.last=c)}if(s.tail!==null){t=s.tail;t:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return s.rendering=t,s.tail=t.sibling,s.renderingStartTime=G(),t.sibling=null,c=wn.current,c=l?c&1|2:c&1,s.tailMode==="visible"||s.tailMode==="collapsed"||!a||ge?Qo(n,c):(a=c,ie(Cn,n),ie(wn,a),zn===null&&(zn=n)),ge&&ma(n,s.treeForkCount),t}return Ke(n),null;case 22:case 23:return ai(n),id(),s=n.memoizedState!==null,t!==null?t.memoizedState!==null!==s&&(n.flags|=8192):s&&(n.flags|=8192),s?(a&536870912)!==0&&(n.flags&128)===0&&(Ke(n),n.subtreeFlags&6&&(n.flags|=8192)):Ke(n),a=n.updateQueue,a!==null&&Yu(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),s=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(s=n.memoizedState.cachePool.pool),s!==a&&(n.flags|=2048),t!==null&&Nt(Hs),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),ga(fn),Ke(n),null;case 25:return null;case 30:return n.flags|=33554432,Ke(n),null}throw Error(r(156,n.tag))}function A1(t,n){switch(Xh(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return ga(fn),T(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return pt(n),null;case 31:if(n.memoizedState!==null){if(ai(n),n.alternate===null)throw Error(r(340));Ps()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(ai(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(r(340));Ps()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return sd(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return T(),null;case 10:return ga(n.type),null;case 22:case 23:return ai(n),id(),t!==null&&Nt(Hs),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return ga(fn),null;case 25:return null;default:return null}}function Qv(t,n){switch(Xh(n),n.tag){case 3:ga(fn),T();break;case 26:case 27:case 5:pt(n);break;case 4:T();break;case 31:n.memoizedState!==null&&ai(n);break;case 13:ai(n);break;case 19:sd(n);break;case 10:ga(n.type);break;case 22:case 23:ai(n),id(),t!==null&&Nt(Hs);break;case 24:ga(fn)}}function il(t,n){try{var a=n.updateQueue,s=a!==null?a.lastEffect:null;if(s!==null){var l=s.next;a=l;do{if((a.tag&t)===t){s=void 0;var c=a.create,_=a.inst;s=c(),_.destroy=s}a=a.next}while(a!==l)}}catch(E){Be(n,n.return,E)}}function Qa(t,n,a){try{var s=n.updateQueue,l=s!==null?s.lastEffect:null;if(l!==null){var c=l.next;s=c;do{if((s.tag&t)===t){var _=s.inst,E=_.destroy;if(E!==void 0){_.destroy=void 0,l=n;var N=a,j=E;try{j()}catch(at){Be(l,N,at)}}}s=s.next}while(s!==c)}}catch(at){Be(n,n.return,at)}}function Jv(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{Gg(n,a)}catch(s){Be(t,t.return,s)}}}function $v(t,n,a){a.props=Ys(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(s){Be(t,n,s)}}function Yi(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var s=t.stateNode;break;case 30:var l=t.stateNode,c=ha(t.memoizedProps,l);(l.ref===null||l.ref.name!==c)&&(l.ref=rS(c)),s=l.ref;break;case 7:if(t.stateNode===null){var _=new ui(t);m(t.child,!1,_R,_,void 0,void 0),t.stateNode=_}s=t.stateNode;break;default:s=t.stateNode}typeof a=="function"?t.refCleanup=a(s):a.current=s}}catch(E){Be(t,n,E)}}function Dn(t,n){var a=t.ref,s=t.refCleanup;if(a!==null)if(typeof s=="function")try{s()}catch(l){Be(t,n,l)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(l){Be(t,n,l)}else a.current=null}function qu(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var a=0;a<n.length;a++)hS(t.stateNode,n[a])}function t0(t){for(var n=t.return;n!==null&&(zd(n)&&hS(t.stateNode,n.stateNode),!Pd(n));)n=n.return}function al(t){for(var n=t.return;n!==null&&(zd(n)&&gR(t.stateNode,n.stateNode),!Pd(n));)n=n.return}function Pd(t){return t.tag===5||t.tag===3||t.tag===27}function zd(t){return t&&t.tag===7&&t.stateNode!==null}function Id(t){var n=t.type,a=t.memoizedProps,s=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&s.focus();break t;case"img":a.src?s.src=a.src:a.srcSet&&(s.srcset=a.srcSet)}}catch(l){Be(t,t.return,l)}}function Bd(t,n,a){try{var s=t.stateNode;J1(s,t.type,a,n),s[kt]=n}catch(l){Be(t,t.return,l)}}function e0(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&as(t.type)||t.tag===4}function Fd(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||e0(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&as(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Hd(t,n,a,s){var l=t.tag;if(l===5||l===6)l=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(l,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(l),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Vi)),qu(t,s),Ue=!0;else if(l!==4&&(l===27&&(qu(t,s),s=null,as(t.type)&&(a=t.stateNode,n=null)),t=t.child,t!==null))for(Hd(t,n,a,s),t=t.sibling;t!==null;)Hd(t,n,a,s),t=t.sibling}function Wu(t,n,a,s){var l=t.tag;if(l===5||l===6)l=t.stateNode,n?a.insertBefore(l,n):a.appendChild(l),qu(t,s),Ue=!0;else if(l!==4&&(l===27&&(qu(t,s),s=null,as(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(Wu(t,n,a,s),t=t.sibling;t!==null;)Wu(t,n,a,s),t=t.sibling}function n0(t){var n=t.stateNode,a=t.memoizedProps;try{for(var s=t.type,l=n.attributes;l.length;)n.removeAttributeNode(l[0]);Un(n,s,a),n[Ct]=t,n[kt]=a}catch(c){Be(t,t.return,c)}}var ju=!1,si=null;function i0(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(ju=!0)}var qi=null;function a0(){var t=qi;return qi=null,t}var Zn=0;function qr(t,n,a,s,l){return Zn=0,s0(t.child,n,a,s,l)}function s0(t,n,a,s,l){for(var c=!1;t!==null;){if(t.tag===5){var _=t.stateNode;if(s!==null){var E=Ep(_);s.push(E),E.view&&(c=!0)}else c||Ep(_).view&&(c=!0);ju=!0,aS(_,Zn===0?n:n+"_"+Zn,a),Zn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&l||s0(t.child,n,a,s,l)&&(c=!0));t=t.sibling}return c}function Wi(t,n){for(;t!==null;)t.tag===5?sS(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||Wi(t.child,n)),t=t.sibling}function Zu(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(Zu(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(r(544));var a=n.name;n=da(n.default,n.share),n!=="none"&&(qr(t,a,n,null,!1)||Wi(t.child,!1))}t=t.sibling}}function Gd(t,n){if(t.tag===30){var a=t.stateNode,s=t.memoizedProps,l=ha(s,a),c=da(s.default,a.paired?s.share:s.enter);c!=="none"?qr(t,l,c,null,!1)?(Zu(t),a.paired||n||to(t,s.onEnter)):Wi(t.child,!1):Zu(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Gd(t,n),t=t.sibling;else Zu(t)}function Vd(t){if(si!==null&&si.size!==0){var n=si;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,s=a.name;if(s!=null&&s!=="auto"){var l=n.get(s);if(l!==void 0){var c=da(a.default,a.share);if(c!=="none"&&(qr(t,s,c,null,!1)?(c=t.stateNode,l.paired=c,c.paired=l,to(t,a.onShare)):Wi(t.child,!1)),n.delete(s),n.size===0)break}}}Vd(t)}t=t.sibling}}}function Xd(t){if(t.tag===30){var n=t.memoizedProps,a=ha(n,t.stateNode),s=si!==null?si.get(a):void 0,l=da(n.default,s!==void 0?n.share:n.exit);l!=="none"&&(qr(t,a,l,null,!1)?s!==void 0?(l=t.stateNode,s.paired=l,l.paired=s,si.delete(a),to(t,n.onShare)):to(t,n.onExit):Wi(t.child,!1)),si!==null&&Vd(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Xd(t),t=t.sibling;else si!==null&&Vd(t)}function r0(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,a=ha(n,t.stateNode);n=da(n.default,n.update),t.flags&=-5,n!=="none"&&qr(t,a,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&r0(t);t=t.sibling}}function kd(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,Wi(t.child,!1))}kd(t)}t=t.sibling}}function Ku(t){if(t.tag===30)t.stateNode.paired=null,Wi(t.child,!1),kd(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Ku(t),t=t.sibling;else kd(t)}function o0(t){for(t=t.child;t!==null;)t.tag===30?Wi(t.child,!1):(t.subtreeFlags&33554432)!==0&&o0(t),t=t.sibling}function Yd(t,n,a,s,l,c,_){for(var E=!1;n!==null;){if(n.tag===5){var N=n.stateNode;if(c!==null&&Zn<c.length){var j=c[Zn],at=Ep(N);(j.view||at.view)&&(E=!0);var mt;if(mt=(t.flags&4)===0)if(at.clip)mt=!0;else{mt=j.rect;var Y=at.rect;mt=mt.y!==Y.y||mt.x!==Y.x||mt.height!==Y.height||mt.width!==Y.width}mt&&(t.flags|=4),at.abs?at=!j.abs:(j=j.rect,at=at.rect,at=j.height!==at.height||j.width!==at.width),at&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&aS(N,Zn===0?a:a+"_"+Zn,l),E&&(t.flags&4)!==0||(qi===null&&(qi=[]),qi.push(N,Zn===0?s:s+"_"+Zn,n.memoizedProps)),Zn++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&_?t.flags|=n.flags&32:Yd(t,n.child,a,s,l,c,_)&&(E=!0));n=n.sibling}return E}function l0(t,n){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,s=t.stateNode,l=ha(a,s),c=da(a.default,a.update),_;_=t.memoizedState,t.memoizedState=null,s=t;var E=t.child;Zn=0,l=Yd(s,E,l,l,c,_,!1),(t.flags&4)!==0&&l&&to(t,a.onUpdate)}else(t.subtreeFlags&33554432)!==0&&l0(t);t=t.sibling}}var En=!1,ze=!1,ji=!1,qd=!1,u0=typeof WeakSet=="function"?WeakSet:Set,Tn=null,Zi=!1,sl=!1,Qu=!1,Wd=!1;function R1(t,n,a){if(t=t.containerInfo,vp=co,t=dg(t),Lh(t)){if("selectionStart"in t)var s={start:t.selectionStart,end:t.selectionEnd};else t:{s=(s=t.ownerDocument)&&s.defaultView||window;var l=s.getSelection&&s.getSelection();if(l&&l.rangeCount!==0){s=l.anchorNode;var c=l.anchorOffset,_=l.focusNode;l=l.focusOffset;try{s.nodeType,_.nodeType}catch{s=null;break t}var E=0,N=-1,j=-1,at=0,mt=0,Y=t,et=null;e:for(;;){for(var Dt;Y!==s||c!==0&&Y.nodeType!==3||(N=E+c),Y!==_||l!==0&&Y.nodeType!==3||(j=E+l),Y.nodeType===3&&(E+=Y.nodeValue.length),(Dt=Y.firstChild)!==null;)et=Y,Y=Dt;for(;;){if(Y===t)break e;if(et===s&&++at===c&&(N=E),et===_&&++mt===l&&(j=E),(Dt=Y.nextSibling)!==null)break;Y=et,et=Y.parentNode}Y=Dt}s=N===-1||j===-1?null:{start:N,end:j}}else s=null}s=s||{start:0,end:0}}else s=null;for(Sp={focusedElem:t,selectionRange:s},co=!1,a=(a&335544064)===a,Tn=n,n=a?9270:1024;Tn!==null;){if(t=Tn,a&&(s=t.deletions,s!==null))for(c=0;c<s.length;c++)a&&Xd(s[c]);if(t.alternate===null&&(t.flags&2)!==0)a&&i0(t),Ju(a);else{if(t.tag===22){if(s=t.alternate,t.memoizedState!==null){s!==null&&s.memoizedState===null&&a&&Xd(s),Ju(a);continue}else if(s!==null&&s.memoizedState!==null){a&&i0(t),Ju(a);continue}}s=t.child,(t.subtreeFlags&n)!==0&&s!==null?(s.return=t,Tn=s):(a&&r0(t),Ju(a))}}si=null}function Ju(t){for(;Tn!==null;){var n=Tn,a=t,s=n.alternate,l=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((l&1024)!==0&&s!==null){a=void 0,l=s.memoizedProps,s=s.memoizedState;var c=n.stateNode;try{var _=Ys(n.type,l);a=c.getSnapshotBeforeUpdate(_,s),c.__reactInternalSnapshotBeforeUpdate=a}catch(E){Be(n,n.return,E)}}break;case 3:if((l&1024)!==0){if(s=n.stateNode.containerInfo,a=s.nodeType,a===9)Ap(s);else if(a===1)switch(s.nodeName){case"HEAD":case"HTML":case"BODY":Ap(s);break;default:s.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&s!==null&&(a=ha(s.memoizedProps,s.stateNode),l=n.memoizedProps,l=da(l.default,l.update),l!=="none"&&qr(s,a,l,s.memoizedState=[],!0));break;default:if((l&1024)!==0)throw Error(r(163))}if(s=n.sibling,s!==null){s.return=n.return,Tn=s;break}Tn=n.return}}function c0(t,n,a){var s=a.flags;switch(a.tag){case 0:case 11:case 15:Ki(t,a),s&4&&il(5,a);break;case 1:if(Ki(t,a),s&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(_){Be(a,a.return,_)}else{var l=Ys(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(l,n,t.__reactInternalSnapshotBeforeUpdate)}catch(_){Be(a,a.return,_)}}s&64&&Jv(a),s&512&&Yi(a,a.return);break;case 3:if(Ki(t,a),s&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{Gg(t,n)}catch(_){Be(a,a.return,_)}}break;case 27:n===null&&s&4&&n0(a);case 26:case 5:Ki(t,a),n===null&&s&4&&Id(a),s&512&&Yi(a,a.return);break;case 12:Ki(t,a);break;case 31:Ki(t,a),s&4&&p0(t,a);break;case 13:Ki(t,a),s&4&&m0(t,a),s&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=F1.bind(null,a),yR(t,a))));break;case 22:if(s=a.memoizedState!==null||En,!s){var c=n!==null&&n.memoizedState!==null||ze;n=En,l=ze,En=s,(ze=c)&&!l?(s=2,(a.subtreeFlags&8772)!==0&&(s|=1),Ui(t,a,s)):Ki(t,a),En=n,ze=l}break;case 30:Ki(t,a),s&512&&Yi(a,a.return);break;case 7:s&512&&Yi(a,a.return);default:Ki(t,a)}}function jd(t,n){for(t=t.child;t!==null;)f0(t,n),t=t.sibling}function f0(t,n){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(n){var s=a.style;typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"}else{var l=t.stateNode,c=t.memoizedProps.style,_=c!=null&&c.hasOwnProperty("display")?c.display:null;l.style.display=_==null||typeof _=="boolean"?"":(""+_).trim()}}catch(N){Be(t,t.return,N)}Zd(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,Ue=!0}catch(N){Be(t,t.return,N)}break;case 18:try{var E=t.stateNode;n?iS(E,!0):iS(t.stateNode,!1)}catch(N){Be(t,t.return,N)}break;case 22:case 23:t.memoizedState===null&&jd(t,n);break;default:jd(t,n)}}function Zd(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var a=t,s=n;switch(a.tag){case 4:f0(a,s);break t;case 22:a.memoizedState===null&&Zd(a,s);break t;default:Zd(a,s)}}t=t.sibling}}function h0(t){var n=t.alternate;n!==null&&(t.alternate=null,h0(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&te(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var Je=null,Kn=!1;function wi(t,n,a){for(a=a.child;a!==null;)d0(t,n,a),a=a.sibling}function d0(t,n,a){if($e&&typeof $e.onCommitFiberUnmount=="function")try{$e.onCommitFiberUnmount(Me,a)}catch{}switch(a.tag){case 26:ze||Dn(a,n),wi(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!ze&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:ze||Dn(a,n),al(a);var s=Je,l=Kn;as(a.type)&&(Je=a.stateNode,Kn=!1),wi(t,n,a),gS(a.stateNode,a.type,a.memoizedProps),Je=s,Kn=l;break;case 5:ze||Dn(a,n),al(a);case 6:if(a.tag===6&&al(a),s=Je,l=Kn,Je=null,wi(t,n,a),Je=s,Kn=l,Je!==null)if(Kn)try{(Je.nodeType===9?Je.body:Je.nodeName==="HTML"?Je.ownerDocument.body:Je).removeChild(a.stateNode),Ue=!0}catch(c){Be(a,n,c)}else try{Je.removeChild(a.stateNode),Ue=!0}catch(c){Be(a,n,c)}break;case 18:Je!==null&&(Kn?(t=Je,nS(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),fo(t)):nS(Je,a.stateNode));break;case 4:s=Je,l=Kn,Je=a.stateNode.containerInfo,Kn=!0,wi(t,n,a),Je=s,Kn=l;break;case 0:case 11:case 14:case 15:Qa(2,a,n),ze||Qa(4,a,n),wi(t,n,a);break;case 1:ze||(Dn(a,n),s=a.stateNode,typeof s.componentWillUnmount=="function"&&$v(a,n,s)),wi(t,n,a);break;case 21:wi(t,n,a);break;case 22:ze=(s=ze)||a.memoizedState!==null,wi(t,n,a),ze=s;break;case 30:Dn(a,n),wi(t,n,a);break;case 7:ze||Dn(a,n),wi(t,n,a);break;default:wi(t,n,a)}}function p0(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{fo(t)}catch(a){Be(n,n.return,a)}}}function m0(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{fo(t)}catch(a){Be(n,n.return,a)}}function C1(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new u0),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new u0),n;default:throw Error(r(435,t.tag))}}function $u(t,n){var a=C1(t);n.forEach(function(s){if(!a.has(s)){a.add(s);var l=H1.bind(null,t,s);s.then(l,l)}})}function Xn(t,n,a){var s=n.deletions;if(s!==null)for(var l=0;l<s.length;l++){var c=s[l],_=t,E=n,N=E;t:for(;N!==null;){switch(N.tag){case 27:if(as(N.type)){Je=N.stateNode,Kn=!1;break t}break;case 5:Je=N.stateNode,Kn=!1;break t;case 3:case 4:Je=N.stateNode.containerInfo,Kn=!0;break t}N=N.return}if(Je===null)throw Error(r(160));d0(_,E,c),Je=null,Kn=!1,_=c.alternate,_!==null&&(_.return=null),c.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)_0(n,t,a),n=n.sibling}var Di=null;function _0(t,n,a){var s=t.alternate,l=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(l&4&&(s=t.updateQueue,s=s!==null?s.events:null,s!==null))for(var c=0;c<s.length;c++){var _=s[c];_.ref.impl=_.nextImpl}Xn(n,t,a),kn(t),l&4&&(Qa(3,t,t.return),il(3,t),Qa(5,t,t.return));break;case 1:Xn(n,t,a),kn(t),l&512&&(ze||s===null||Dn(s,s.return)),l&64&&En&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(c=Di,Xn(n,t,a),kn(t),l&512&&(ze||s===null||Dn(s,s.return)),l&4)if(l=s!==null?s.memoizedState:null,a=t.memoizedState,s===null)if(a===null)if(t.stateNode===null)if(En)t.stateNode=$0(t.type,t.memoizedProps,n.containerInfo,t);else{t:{n=t.type,a=t.memoizedProps,l=c.ownerDocument||c;e:switch(n){case"title":s=l.getElementsByTagName("title")[0],(!s||s[Ne]||s[Ct]||s.namespaceURI==="http://www.w3.org/2000/svg"||s.hasAttribute("itemprop"))&&(s=l.createElement(n),l.head.insertBefore(s,l.querySelector("head > title"))),Un(s,n,a),s[Ct]=t,De(s),n=s;break t;case"link":if(c=ES("link","href",l).get(n+(a.href||""))){for(_=0;_<c.length;_++)if(s=c[_],s.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&s.getAttribute("rel")===(a.rel==null?null:a.rel)&&s.getAttribute("title")===(a.title==null?null:a.title)&&s.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){c.splice(_,1);break e}}s=l.createElement(n),Un(s,n,a),l.head.appendChild(s);break;case"meta":if(c=ES("meta","content",l).get(n+(a.content||""))){for(_=0;_<c.length;_++)if(s=c[_],s.getAttribute("content")===(a.content==null?null:""+a.content)&&s.getAttribute("name")===(a.name==null?null:a.name)&&s.getAttribute("property")===(a.property==null?null:a.property)&&s.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&s.getAttribute("charset")===(a.charSet==null?null:a.charSet)){c.splice(_,1);break e}}s=l.createElement(n),Un(s,n,a),l.head.appendChild(s);break;default:throw Error(r(468,n))}s[Ct]=t,De(s),n=s}t.stateNode=n}else En||Lp(c,t.type,t.stateNode);else t.stateNode=MS(c,a,t.memoizedProps);else l!==a?(l===null?(n=s.stateNode,n===null||ze||n.parentNode.removeChild(n)):l.count--,a===null?En||Lp(c,t.type,t.stateNode):MS(c,a,t.memoizedProps)):a===null&&t.stateNode!==null&&Bd(t,t.memoizedProps,s.memoizedProps);break;case 27:Xn(n,t,a),kn(t),l&512&&(ze||s===null||Dn(s,s.return)),s!==null&&l&4&&Bd(t,t.memoizedProps,s.memoizedProps);break;case 5:if(c=ji,ji=!1,Xn(n,t,a),ji=c,kn(t),l&512&&(ze||s===null||Dn(s,s.return)),t.flags&32){n=t.stateNode;try{Cr(n,""),Ue=!0}catch(at){Be(t,t.return,at)}}l&4&&t.stateNode!=null&&(n=t.memoizedProps,Bd(t,n,s!==null?s.memoizedProps:n)),l&1024&&(qd=!0);break;case 6:if(Xn(n,t,a),kn(t),l&4){if(t.stateNode===null)throw Error(r(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n,Ue=!0}catch(at){Be(t,t.return,at)}}break;case 3:if(Ue=!1,pc=null,c=Di,Di=pl(n.containerInfo),Xn(n,t,a),Di=c,kn(t),l&4&&s!==null&&s.memoizedState.isDehydrated)try{fo(n.containerInfo)}catch(at){Be(t,t.return,at)}qd&&(qd=!1,g0(t)),Ue=!1;break;case 4:l=ji,ji=En,s=I_(),c=Di,Di=pl(t.stateNode.containerInfo),Xn(n,t,a),kn(t),Di=c,Ue&&sl&&(Qu=!0),Ue=s,ji=l;break;case 12:Xn(n,t,a),kn(t);break;case 31:Xn(n,t,a),kn(t),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,$u(t,n)));break;case 13:Xn(n,t,a),kn(t),t.child.flags&8192&&t.memoizedState!==null!=(s!==null&&s.memoizedState!==null)&&(nc=G()),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,$u(t,n)));break;case 22:c=t.memoizedState!==null,_=s!==null&&s.memoizedState!==null;var E=En,N=ze,j=ji;En=E||c,ji=j||c,ze=N||_,Xn(n,t,a),ze=N,ji=j,En=E,kn(t),l&8192&&(n=t.stateNode,n._visibility=c?n._visibility&-2:n._visibility|1,!c||s===null||_||En||ze||(n=_||ze,a=En,s=ze,En=c||En,ze=n,Ja(t,2),En=a,ze=s),!c&&ji||jd(t,c)),l&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,$u(t,a))));break;case 19:Xn(n,t,a),kn(t),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,$u(t,n)));break;case 30:l&512&&(ze||s===null||Dn(s,s.return)),l=I_(),c=sl,_=(a&335544064)===a,E=t.memoizedProps,sl=_&&da(E.default,E.update)!=="none",Xn(n,t,a),kn(t),_&&s!==null&&Ue&&(t.flags|=4),sl=c,Ue=l;break;case 21:break;case 7:l&512&&(ze||s===null||Dn(s,s.return)),s&&s.stateNode!==null&&(s.stateNode._fragmentFiber=t);default:Xn(n,t,a),kn(t)}}function kn(t){var n=t.flags;if(n&2){try{for(var a,s=t.return;s!==null;){if(e0(s)){a=s;break}s=s.return}s=null;for(var l=t.return;l!==null;){if(zd(l)){var c=l.stateNode;s===null?s=[c]:s.push(c)}if(Pd(l))break;l=l.return}var _=s;if(a==null)throw Error(r(160));switch(a.tag){case 27:var E=a.stateNode,N=Fd(t);Wu(t,N,E,_);break;case 5:var j=a.stateNode;a.flags&32&&(Cr(j,""),a.flags&=-33);var at=Fd(t);Wu(t,at,j,_);break;case 3:case 4:var mt=a.stateNode.containerInfo,Y=Fd(t);Hd(t,Y,mt,_);break;default:throw Error(r(161))}}catch(et){Be(t,t.return,et)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function g0(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;g0(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,co=!0,n.reset(),co=!1),t=t.sibling}}function Wr(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)v0(n,t),n=n.sibling;else l0(n)}function v0(t,n){var a=t.alternate;if(a===null)Gd(t,!1);else switch(t.tag){case 3:if(Wd=Zi=!1,a0(),Wr(n,t),!Zi&&!Qu){if(t=qi,t!==null)for(var s=0;s<t.length;s+=3){a=t[s];var l=t[s+1];sS(a,t[s+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+l+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Wd=!0}qi=null;break;case 5:Wr(n,t);break;case 4:s=Zi,Zi=!1,Wr(n,t),Zi&&(Qu=!0),Zi=s;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?Gd(t,!1):Wr(n,t));break;case 30:s=Zi,l=a0(),Zi=!1,Wr(n,t),Zi&&(t.flags|=4);var c=t.memoizedProps,_=t.stateNode;n=ha(c,_),_=ha(a.memoizedProps,_);var E=da(c.default,c.update);E==="none"?n=!1:(c=a.memoizedState,a.memoizedState=null,a=t.child,Zn=0,n=Yd(t,a,n,_,E,c,!0),Zn!==(c===null?0:c.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(to(t,t.memoizedProps.onUpdate),qi=l):l!==null&&(l.push.apply(l,qi),qi=l),Zi=(t.flags&32)!==0?!0:s;break;default:Wr(n,t)}}function Ki(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)c0(t,n.alternate,n),n=n.sibling}function Ja(t,n){for(t=t.child;t!==null;){var a=t,s=n;switch(a.tag){case 0:case 11:case 14:case 15:Qa(4,a,a.return),Ja(a,s);break;case 1:Dn(a,a.return);var l=a.stateNode;typeof l.componentWillUnmount=="function"&&$v(a,a.return,l),Ja(a,s);break;case 27:(s&2)!==0&&gS(a.stateNode,a.type,a.memoizedProps);case 5:Dn(a,a.return),a.tag!==5&&a.tag!==27||al(a),Ja(a,s);break;case 6:al(a);break;case 26:Dn(a,a.return),l=a.stateNode,a.memoizedState!==null||l===null||ze||l.parentNode.removeChild(l),Ja(a,s);break;case 22:a.memoizedState===null&&Ja(a,s);break;case 30:Dn(a,a.return),Ja(a,s);break;case 7:Dn(a,a.return);default:Ja(a,s)}t=t.sibling}}function Ui(t,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var s=n.alternate,l=t,c=n,_=c.flags,E=(a&1)!==0;switch(c.tag){case 0:case 11:case 15:Ui(l,c,a),il(4,c);break;case 1:if(Ui(l,c,a),s=c,l=s.stateNode,typeof l.componentDidMount=="function")try{l.componentDidMount()}catch(at){Be(s,s.return,at)}if(s=c,l=s.updateQueue,l!==null){var N=s.stateNode;try{var j=l.shared.hiddenCallbacks;if(j!==null)for(l.shared.hiddenCallbacks=null,l=0;l<j.length;l++)Hg(j[l],N)}catch(at){Be(s,s.return,at)}}E&&_&64&&Jv(c),Yi(c,c.return);break;case 27:(a&2)!==0&&n0(c);case 5:c.tag!==5&&c.tag!==27||t0(c),Ui(l,c,a),E&&s===null&&_&4&&Id(c),Yi(c,c.return);break;case 6:t0(c);break;case 26:N=c.stateNode,c.memoizedState!==null||N===null||En||Lp(pl(N.ownerDocument),c.type,N),Ui(l,c,a),E&&s===null&&_&4&&Id(c),Yi(c,c.return);break;case 12:Ui(l,c,a);break;case 31:Ui(l,c,a),E&&_&4&&p0(l,c);break;case 13:Ui(l,c,a),E&&_&4&&m0(l,c);break;case 22:c.memoizedState===null&&Ui(l,c,a),Yi(c,c.return);break;case 30:Ui(l,c,a),Yi(c,c.return);break;case 7:Yi(c,c.return);default:Ui(l,c,a)}n=n.sibling}}function Kd(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&ko(a))}function Qd(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&ko(t))}function vi(t,n,a,s){var l=(a&335544064)===a;if(n.subtreeFlags&(l?10262:10256))for(n=n.child;n!==null;)S0(t,n,a,s),n=n.sibling;else l&&o0(n)}function S0(t,n,a,s){var l=(a&335544064)===a;l&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&Ku(n);var c=n.flags;switch(n.tag){case 0:case 11:case 15:vi(t,n,a,s),c&2048&&il(9,n);break;case 1:vi(t,n,a,s);break;case 3:vi(t,n,a,s),l&&Wd&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),c&2048&&(c=null,n.alternate!==null&&(c=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==c&&(n.refCount++,c!=null&&ko(c)));break;case 12:if(c&2048){vi(t,n,a,s),c=n.stateNode;try{var _=n.memoizedProps,E=_.id,N=_.onPostCommit;typeof N=="function"&&N(E,n.alternate===null?"mount":"update",c.passiveEffectDuration,-0)}catch(j){Be(n,n.return,j)}}else vi(t,n,a,s);break;case 31:vi(t,n,a,s);break;case 13:vi(t,n,a,s);break;case 23:break;case 22:_=n.stateNode,E=n.alternate,n.memoizedState!==null?(l&&E!==null&&E.memoizedState===null&&Ku(E),_._visibility&2?vi(t,n,a,s):rl(t,n)):(l&&E!==null&&E.memoizedState!==null&&Ku(n),_._visibility&2?vi(t,n,a,s):(_._visibility|=2,jr(t,n,a,s,(n.subtreeFlags&10256)!==0||!1))),c&2048&&Kd(E,n);break;case 24:vi(t,n,a,s),c&2048&&Qd(n.alternate,n);break;case 30:l&&(c=n.alternate,c!==null&&(Wi(c.child,!0),Wi(n.child,!0))),vi(t,n,a,s);break;default:vi(t,n,a,s)}}function jr(t,n,a,s,l){for(l=l&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var c=t,_=n,E=a,N=s,j=_.flags;switch(_.tag){case 0:case 11:case 15:jr(c,_,E,N,l),il(8,_);break;case 23:break;case 22:var at=_.stateNode;_.memoizedState!==null?at._visibility&2?jr(c,_,E,N,l):rl(c,_):(at._visibility|=2,jr(c,_,E,N,l)),l&&j&2048&&Kd(_.alternate,_);break;case 24:jr(c,_,E,N,l),l&&j&2048&&Qd(_.alternate,_);break;default:jr(c,_,E,N,l)}n=n.sibling}}function rl(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,s=n,l=s.flags;switch(s.tag){case 22:rl(a,s),l&2048&&Kd(s.alternate,s);break;case 24:rl(a,s),l&2048&&Qd(s.alternate,s);break;default:rl(a,s)}n=n.sibling}}var qs=8192;function Ws(t,n,a){if(t.subtreeFlags&qs)for(t=t.child;t!==null;)y0(t,n,a),t=t.sibling}function y0(t,n,a){switch(t.tag){case 26:Ws(t,n,a),t.flags&qs&&(t.memoizedState!==null?OR(a,Di,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&RS(a,t)));break;case 5:Ws(t,n,a),t.flags&qs&&(t=t.stateNode,(n&335544128)===n&&RS(a,t));break;case 3:case 4:var s=Di;Di=pl(t.stateNode.containerInfo),Ws(t,n,a),Di=s;break;case 22:t.memoizedState===null&&(s=t.alternate,s!==null&&s.memoizedState!==null?(s=qs,qs=16777216,Ws(t,n,a),qs=s):Ws(t,n,a));break;case 30:if((t.flags&qs)!==0&&(s=t.memoizedProps.name,s!=null&&s!=="auto")){var l=t.stateNode;l.paired=null,si===null&&(si=new Map),si.set(s,l)}Ws(t,n,a);break;default:Ws(t,n,a)}}function x0(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function ol(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var s=n[a];Tn=s,E0(s,t)}x0(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)M0(t),t=t.sibling}function M0(t){switch(t.tag){case 0:case 11:case 15:ol(t),t.flags&2048&&Qa(9,t,t.return);break;case 3:ol(t);break;case 12:ol(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,tc(t)):ol(t);break;default:ol(t)}}function tc(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var s=n[a];Tn=s,E0(s,t)}x0(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:Qa(8,n,n.return),tc(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,tc(n));break;default:tc(n)}t=t.sibling}}function E0(t,n){for(;Tn!==null;){var a=Tn;switch(a.tag){case 0:case 11:case 15:Qa(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var s=a.memoizedState.cachePool.pool;s!=null&&s.refCount++}break;case 24:ko(a.memoizedState.cache)}if(s=a.child,s!==null)s.return=a,Tn=s;else t:for(a=t;Tn!==null;){s=Tn;var l=s.sibling,c=s.return;if(h0(s),s===a){Tn=null;break t}if(l!==null){l.return=c,Tn=l;break t}Tn=c}}}var w1={getCacheForType:function(t){var n=Rn(fn),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return Rn(fn).controller.signal}},D1=typeof WeakMap=="function"?WeakMap:Map,Oe=0,qe=null,ye=null,Ee=0,Ie=0,ri=null,$a=!1,Zr=!1,Jd=!1,Ma=0,rn=0,ts=0,js=0,ec=0,oi=0,Kr=0,ll=null,Qn=null,$d=!1,nc=0,T0=0,ic=1/0,ac=null,es=null,tn=0,Ni=null,Zs=null,Qi=0,tp=0,ep=null,b0=null,Qr=null,Jr=null,$r=null,ul=0,sc=null;function li(){return(Oe&2)!==0&&Ee!==0?Ee&-Ee:Mt.T!==null?fp():Et()}function A0(){if(oi===0)if((Ee&536870912)===0||ge){var t=ua;ua<<=1,(ua&3932160)===0&&(ua=262144),oi=t}else oi=536870912;return t=Cn.current,t!==null&&(t.flags|=32),oi}function to(t,n){if(n!=null){var a=t.stateNode,s=a.ref;s===null&&(s=a.ref=rS(ha(t.memoizedProps,a))),Jr===null&&(Jr=[]),Jr.push(n.bind(null,s))}}function Jn(t,n,a){(t===qe&&(Ie===2||Ie===9)||t.cancelPendingCommit!==null)&&(eo(t,0),ns(t,Ee,oi,!1)),Ds(t,a),((Oe&2)===0||t!==qe)&&(t===qe&&((Oe&2)===0&&(js|=a),rn===4&&ns(t,Ee,oi,!1)),Ji(t))}function R0(t,n,a){if((Oe&6)!==0)throw Error(r(327));var s=!a&&(n&127)===0&&(n&t.expiredLanes)===0||za(t,n),l=s?L1(t,n):ip(t,n,!0),c=s;do{if(l===0){Zr&&!s&&ns(t,n,0,!1);break}else{if(a=t.current.alternate,c&&!U1(a)){l=ip(t,n,!1),c=!1;continue}if(l===2){if(c=n,t.errorRecoveryDisabledLanes&c)var _=0;else _=t.pendingLanes&-536870913,_=_!==0?_:_&536870912?536870912:0;if(_!==0){n=_;t:{var E=t;l=ll;var N=E.current.memoizedState.isDehydrated;if(N&&(eo(E,_).flags|=256),_=ip(E,_,!1),_!==2&&_!==6){if(Jd&&!N){E.errorRecoveryDisabledLanes|=c,js|=c,l=4;break t}c=Qn,Qn=l,c!==null&&(Qn===null?Qn=c:Qn.push.apply(Qn,c))}l=_}if(c=!1,l!==2)continue}}if(l===1){eo(t,0),ns(t,n,0,!0);break}t:{switch(s=t,c=l,c){case 0:case 1:throw Error(r(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:ns(s,n,oi,!$a);break t;case 2:Qn=null;break;case 3:case 5:break;default:throw Error(r(329))}if((n&62914560)===n&&(l=nc+300-G(),10<l)){if(ns(s,n,oi,!$a),ws(s,0,!0)!==0)break t;Qi=n,s.timeoutHandle=Mp(C0.bind(null,s,a,Qn,ac,$d,n,oi,js,Kr,$a,c,"Throttled",-0,0),l);break t}C0(s,a,Qn,ac,$d,n,oi,js,Kr,$a,c,null,-0,0)}}break}while(!0);Ji(t)}function C0(t,n,a,s,l,c,_,E,N,j,at,mt,Y,et){t.timeoutHandle=-1;var Dt=n.subtreeFlags,Yt=(c&335544064)===c;if(mt=null,(Yt||Dt&8192||(Dt&16785408)===16785408)&&(mt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Vi},si=null,y0(n,c,mt),Yt&&(Dt=mt,Yt=t.containerInfo,Yt=(Yt.nodeType===9?Yt:Yt.ownerDocument).__reactViewTransition,Yt!=null&&(Dt.count++,Dt.waitingForViewTransition=!0,Dt=gl.bind(Dt),Yt.finished.then(Dt,Dt))),Dt=(c&62914560)===c?nc-G():(c&4194048)===c?T0-G():0,Dt=PR(mt,Dt),Dt!==null)){Qi=c,t.cancelPendingCommit=Dt(z0.bind(null,t,n,c,a,s,l,_,E,N,j,at,mt,null,Y,et)),ns(t,c,_,!j);return}z0(t,n,c,a,s,l,_,E,N,j,at,mt)}function U1(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var s=0;s<a.length;s++){var l=a[s],c=l.getSnapshot;l=l.value;try{if(!ii(c(),l))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function ns(t,n,a,s){n=nu(t,n),n&=~ec,n&=~js,t.suspendedLanes|=n,t.pingedLanes&=~n,s&&(t.warmLanes|=n),s=t.expirationTimes;for(var l=n;0<l;){var c=31-On(l),_=1<<c;s[c]=-1,l&=~_}a!==0&&b(t,a,n)}function rc(){return(Oe&6)===0?(cl(0),!1):!0}function np(){if(ye!==null){if(Ie===0)var t=ye.return;else t=ye,_a=zs=null,cd(t),Gr=null,Wo=0,t=ye;for(;t!==null;)Qv(t.alternate,t),t=t.return;ye=null}}function eo(t,n){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,eR(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),Qi=0,np(),qe=t,ye=a=pa(t.current,null),Ee=n,Ie=0,ri=null,$a=!1,Zr=za(t,n),Jd=!1,Kr=oi=ec=js=ts=rn=0,Qn=ll=null,$d=!1,Ma=nu(t,n),pu(),a}function w0(t,n){he=null,Mt.H=Fu,n===Hr||n===bu?(n=zg(),Ie=3):n===Qh?(n=zg(),Ie=4):Ie=n===bd?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,ri=n,ye===null&&(rn=1,Hu(t,pi(n,t.current)))}function D0(){var t=Cn.current;return t===null?!0:(Ee&4194048)===Ee?zn===null:(Ee&62914560)===Ee||(Ee&536870912)!==0?t===zn:!1}function U0(){var t=Mt.H;return Mt.H=Fu,t===null?Fu:t}function N0(){var t=Mt.A;return Mt.A=w1,t}function oc(){rn=4,$a||(Ee&4194048)!==Ee&&Cn.current!==null||(Zr=!0),(ts&134217727)===0&&(js&134217727)===0||qe===null||ns(qe,Ee,oi,!1)}function ip(t,n,a){var s=Oe;Oe|=2;var l=U0(),c=N0();(qe!==t||Ee!==n)&&(ac=null,eo(t,n)),n=!1;var _=rn;t:do try{if(Ie!==0&&ye!==null){var E=ye,N=ri;switch(Ie){case 8:np(),_=6;break t;case 3:case 2:case 9:case 6:Cn.current===null&&(n=!0);var j=Ie;if(Ie=0,ri=null,no(t,E,N,j),a&&Zr){_=0;break t}break;default:j=Ie,Ie=0,ri=null,no(t,E,N,j)}}N1(),_=rn;break}catch(at){w0(t,at)}while(!0);return n&&t.shellSuspendCounter++,_a=zs=null,Oe=s,Mt.H=l,Mt.A=c,ye===null&&(qe=null,Ee=0,pu()),_}function N1(){for(;ye!==null;)L0(ye)}function L1(t,n){var a=Oe;Oe|=2;var s=U0(),l=N0();qe!==t||Ee!==n?(ac=null,ic=G()+500,eo(t,n)):Zr=za(t,n);t:do try{if(Ie!==0&&ye!==null){n=ye;var c=ri;e:switch(Ie){case 1:Ie=0,ri=null,no(t,n,c,1);break;case 2:case 9:if(Og(c)){Ie=0,ri=null,O0(n);break}n=function(){Ie!==2&&Ie!==9||qe!==t||(Ie=7),Ji(t)},c.then(n,n);break t;case 3:Ie=7;break t;case 4:Ie=5;break t;case 7:Og(c)?(Ie=0,ri=null,O0(n)):(Ie=0,ri=null,no(t,n,c,7));break;case 5:var _=null;switch(ye.tag){case 26:_=ye.memoizedState;case 5:case 27:var E=ye;if(_?bS(_):E.stateNode.complete){Ie=0,ri=null;var N=E.sibling;if(N!==null)ye=N;else{var j=E.return;j!==null?(ye=j,lc(j)):ye=null}break e}}Ie=0,ri=null,no(t,n,c,5);break;case 6:Ie=0,ri=null,no(t,n,c,6);break;case 8:np(),rn=6;break t;default:throw Error(r(462))}}O1();break}catch(at){w0(t,at)}while(!0);return _a=zs=null,Mt.H=s,Mt.A=l,Oe=a,ye!==null?0:(qe=null,Ee=0,pu(),rn)}function O1(){for(;ye!==null&&!zt();)L0(ye)}function L0(t){var n=Zv(t.alternate,t,Ma);t.memoizedProps=t.pendingProps,n===null?lc(t):ye=n}function O0(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=Vv(a,n,n.pendingProps,n.type,void 0,Ee);break;case 11:n=Vv(a,n,n.pendingProps,n.type.render,n.ref,Ee);break;case 5:cd(n);var s=n;s===Mn&&(ge?(yu(s),s.tag===5&&s.stateNode!=null&&(Ze=s.stateNode)):(yu(s),ge=!0));default:Qv(a,n),n=ye=Eg(n,Ma),n=Zv(a,n,Ma)}t.memoizedProps=t.pendingProps,n===null?lc(t):ye=n}function no(t,n,a,s){_a=zs=null,cd(n),Gr=null,Wo=0;var l=n.return;try{if(x1(t,l,n,a,Ee)){rn=1,Hu(t,pi(a,t.current)),ye=null;return}}catch(c){if(l!==null)throw ye=l,c;rn=1,Hu(t,pi(a,t.current)),ye=null;return}n.flags&32768?(ge||s===1?t=!0:Zr||(Ee&536870912)!==0?t=!1:($a=t=!0,(s===2||s===9||s===3||s===6)&&(s=Cn.current,s!==null&&s.tag===13&&(s.flags|=16384))),P0(n,t)):lc(n)}function lc(t){var n=t;do{if((n.flags&32768)!==0){P0(n,$a);return}t=n.return;var a=b1(n.alternate,n,Ma);if(a!==null){ye=a;return}if(n=n.sibling,n!==null){ye=n;return}ye=n=t}while(n!==null);rn===0&&(rn=5)}function P0(t,n){do{var a=A1(t.alternate,t);if(a!==null){a.flags&=32767,ye=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){ye=t;return}ye=t=a}while(t!==null);rn=6,ye=null}function z0(t,n,a,s,l,c,_,E,N,j,at,mt){t.cancelPendingCommit=null;do uc();while(tn!==0);if((Oe&6)!==0)throw Error(r(327));if(n!==null){if(n===t.current)throw Error(r(177));t===qe&&(ye=qe=null,Ee=0),Zs=n,Ni=t,Qi=a,ep=l,b0=s,P1(t,n,a,_,E,N,mt)}}function P1(t,n,a,s,l,c,_){var E=n.lanes|n.childLanes;if(tp=E,E|=Bh,mh(t,a,E,s,l,c),Jr=null,(a&335544064)===a?($r=u1(t),s=10262):($r=null,s=10256),(n.subtreeFlags&s)!==0||(n.flags&s)!==0?(t.callbackNode=null,t.callbackPriority=0,G1(yt,function(){return op(),null})):(t.callbackNode=null,t.callbackPriority=0),ju=!1,s=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||s){s=Mt.T,Mt.T=null,l=qt.p,qt.p=2,c=Oe,Oe|=4;try{R1(t,n,a)}finally{Oe=c,qt.p=l,Mt.T=s}}tn=1,ju?Qr=oR(_,t.containerInfo,$r,ap,sp,I1,rp,op,z1):(ap(),sp(),rp())}function z1(t){if(tn!==0){var n=Ni.onRecoverableError;n(t,{componentStack:null})}}function I1(){tn===3&&(tn=0,v0(Zs,Ni),tn=4)}function ap(){if(tn===1){tn=0;var t=Ni,n=Zs,a=Qi,s=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||s){s=Mt.T,Mt.T=null;var l=qt.p;qt.p=2;var c=Oe;Oe|=4;try{sl=Qu=!1,_0(n,t,a),a=Sp;var _=dg(t.containerInfo),E=a.focusedElem,N=a.selectionRange;if(_!==E&&E&&E.ownerDocument&&hg(E.ownerDocument.documentElement,E)){if(N!==null&&Lh(E)){var j=N.start,at=N.end;if(at===void 0&&(at=j),"selectionStart"in E)E.selectionStart=j,E.selectionEnd=Math.min(at,E.value.length);else{var mt=E.ownerDocument||document,Y=mt&&mt.defaultView||window;if(Y.getSelection){var et=Y.getSelection(),Dt=E.textContent.length,Yt=Math.min(N.start,Dt),de=N.end===void 0?Yt:Math.min(N.end,Dt);!et.extend&&Yt>de&&(_=de,de=Yt,Yt=_);var W=fg(E,Yt),H=fg(E,de);if(W&&H&&(et.rangeCount!==1||et.anchorNode!==W.node||et.anchorOffset!==W.offset||et.focusNode!==H.node||et.focusOffset!==H.offset)){var J=mt.createRange();J.setStart(W.node,W.offset),et.removeAllRanges(),Yt>de?(et.addRange(J),et.extend(H.node,H.offset)):(J.setEnd(H.node,H.offset),et.addRange(J))}}}}for(mt=[],et=E;et=et.parentNode;)et.nodeType===1&&mt.push({element:et,left:et.scrollLeft,top:et.scrollTop});for(typeof E.focus=="function"&&E.focus(),E=0;E<mt.length;E++){var dt=mt[E];dt.element.scrollLeft=dt.left,dt.element.scrollTop=dt.top}}co=!!vp,Sp=vp=null}finally{Oe=c,qt.p=l,Mt.T=s}}t.current=n,tn=2}}function sp(){if(tn===2){tn=0;var t=Ni,n=Zs,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=Mt.T,Mt.T=null;var s=qt.p;qt.p=2;var l=Oe;Oe|=4;try{c0(t,n.alternate,n)}finally{Oe=l,qt.p=s,Mt.T=a}}tn=3}}function rp(){if(tn===4||tn===3){tn=0;var t=Qr;Qr=null,fe();var n=Ni,a=Zs,s=Qi,l=b0,c=(s&335544064)===s?10262:10256;if((a.subtreeFlags&c)!==0||(a.flags&c)!==0?tn=5:(tn=0,Zs=Ni=null,I0(n,n.pendingLanes)),c=n.pendingLanes,c===0&&(es=null),Q(s),a=a.stateNode,$e&&typeof $e.onCommitFiberRoot=="function")try{$e.onCommitFiberRoot(Me,a,void 0,(a.current.flags&128)===128)}catch{}if(l!==null){a=Mt.T,c=qt.p,qt.p=2,Mt.T=null;try{for(var _=n.onRecoverableError,E=0;E<l.length;E++){var N=l[E];_(N.value,{componentStack:N.stack})}}finally{Mt.T=a,qt.p=c}}if(l=Jr,_=$r,$r=null,l!==null&&(Jr=null,_===null&&(_=[]),t!==null))for(N=0;N<l.length;N++)a=(0,l[N])(_),a!==void 0&&t.finished.finally(a);(Qi&3)!==0&&uc(),Ji(n),c=n.pendingLanes,(s&261930)!==0&&(c&42)!==0?n===sc?ul++:(ul=0,sc=n):(ul=0,sc=null),cl(0)}}function I0(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,ko(n)))}function uc(){return Qr!==null&&(Qr.skipTransition(),Qr=null),ap(),sp(),rp(),op()}function op(){if(tn!==5)return!1;var t=Ni,n=tp;tp=0;var a=Q(Qi),s=Mt.T,l=qt.p;try{qt.p=32>a?32:a,Mt.T=null,a=ep,ep=null;var c=Ni,_=Qi;if(tn=0,Zs=Ni=null,Qi=0,(Oe&6)!==0)throw Error(r(331));var E=Oe;if(Oe|=4,M0(c.current),S0(c,c.current,_,a),Oe=E,cl(0,!1),$e&&typeof $e.onPostCommitFiberRoot=="function")try{$e.onPostCommitFiberRoot(Me,c)}catch{}return!0}finally{qt.p=l,Mt.T=s,I0(t,n)}}function B0(t,n,a){n=pi(a,n),n=Td(t.stateNode,n,2),t=Wa(t,n,2),t!==null&&(Ds(t,2),Ji(t))}function Be(t,n,a){if(t.tag===3)B0(t,t,a);else for(;n!==null;){if(n.tag===3){B0(n,t,a);break}else if(n.tag===1){var s=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof s.componentDidCatch=="function"&&(es===null||!es.has(s))){t=pi(a,t),a=Ov(2),s=Wa(n,a,2),s!==null&&(Pv(a,s,n,t),Ds(s,2),Ji(s));break}}n=n.return}}function lp(t,n,a){var s=t.pingCache;if(s===null){s=t.pingCache=new D1;var l=new Set;s.set(n,l)}else l=s.get(n),l===void 0&&(l=new Set,s.set(n,l));l.has(a)||(Jd=!0,l.add(a),t=B1.bind(null,t,n,a),n.then(t,t))}function B1(t,n,a){var s=t.pingCache;s!==null&&s.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,qe===t&&(Ee&a)===a&&((rn===4||rn===3&&(Ee&62914560)===Ee&&300>G()-nc)&&(Oe&2)===0?eo(t,0):ec|=a,Kr===Ee&&(Kr=0)),Ji(t)}function F0(t,n){n===0&&(n=iu()),t=Ls(t,n),t!==null&&(Ds(t,n),Ji(t))}function F1(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),F0(t,a)}function H1(t,n){var a=0;switch(t.tag){case 31:case 13:var s=t.stateNode,l=t.memoizedState;l!==null&&(a=l.retryLane);break;case 19:s=t.stateNode;break;case 22:s=t.stateNode._retryCache;break;default:throw Error(r(314))}s!==null&&s.delete(n),F0(t,a)}function G1(t,n){return ne(t,n)}var io=null,ao=null,up=!1,cc=!1,cp=!1,is=0;function Ji(t){t!==ao&&t.next===null&&(ao===null?io=ao=t:ao=ao.next=t),cc=!0,up||(up=!0,X1())}function cl(t,n){if(!cp&&cc){cp=!0;do for(var a=!1,s=io;s!==null;){if(t!==0){var l=s.pendingLanes;if(l===0)var c=0;else{var _=s.suspendedLanes,E=s.pingedLanes;c=(1<<31-On(42|t)+1)-1,c&=l&~(_&~E),c=c&201326741?c&201326741|1:c?c|2:0}c!==0&&(a=!0,X0(s,c))}else c=Ee,c=ws(s,s===qe?c:0,s.cancelPendingCommit!==null||s.timeoutHandle!==-1),(c&3)===0||za(s,c)||(a=!0,X0(s,c));s=s.next}while(a);cp=!1}}function V1(){H0()}function H0(){cc=up=!1;var t=0;is!==0&&tR()&&(t=is);for(var n=G(),a=null,s=io;s!==null;){var l=s.next,c=G0(s,n);c===0?(s.next=null,a===null?io=l:a.next=l,l===null&&(ao=a)):(a=s,(t!==0||(c&3)!==0)&&(cc=!0)),s=l}tn!==0&&tn!==5||cl(t),is!==0&&(is=0)}function G0(t,n){for(var a=t.suspendedLanes,s=t.pingedLanes,l=t.expirationTimes,c=t.pendingLanes&-62914561;0<c;){var _=31-On(c),E=1<<_,N=l[_];N===-1?((E&a)===0||(E&s)!==0)&&(l[_]=ph(E,n)):N<=n&&(t.expiredLanes|=E),c&=~E}if(n=qe,a=Ee,a=ws(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),s=t.callbackNode,a===0||t===n&&(Ie===2||Ie===9)||t.cancelPendingCommit!==null)return s!==null&&s!==null&&Zt(s),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||za(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(s!==null&&Zt(s),Q(a)){case 2:case 8:a=Vt;break;case 32:a=yt;break;case 268435456:a=Wt;break;default:a=yt}return s=V0.bind(null,t),a=ne(a,s),t.callbackPriority=n,t.callbackNode=a,n}return s!==null&&s!==null&&Zt(s),t.callbackPriority=2,t.callbackNode=null,2}function V0(t,n){if(tn!==0&&tn!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(uc()&&t.callbackNode!==a)return null;var s=Ee;return s=ws(t,t===qe?s:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),s===0?null:(R0(t,s,n),G0(t,G()),t.callbackNode!=null&&t.callbackNode===a?V0.bind(null,t):null)}function X0(t,n){if(uc())return null;R0(t,n,!0)}function X1(){nR(function(){(Oe&6)!==0?ne(wt,V1):H0()})}function fp(){if(is===0){var t=Fs;t===0&&(t=Rs,Rs<<=1,(Rs&261888)===0&&(Rs=256)),is=t}return is}function k0(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:ru(t)}function k1(t,n,a,s,l){if(n==="submit"&&a&&a.stateNode===l){var c=k0((l[kt]||null).action),_=s.submitter;_&&(n=(n=_[kt]||null)?k0(n.formAction):_.getAttribute("formAction"),n!==null&&(c=n,_=null));var E=new cu("action","action",null,s,l);t.push({event:E,listeners:[{instance:null,listener:function(){if(s.defaultPrevented){if(is!==0){var N=new FormData(l,_);Sd(a,{pending:!0,data:N,method:l.method,action:c},null,N)}}else typeof c=="function"&&(E.preventDefault(),N=new FormData(l,_),Sd(a,{pending:!0,data:N,method:l.method,action:c},c,N))},currentTarget:l}]})}}for(var hp=0;hp<Ih.length;hp++){var dp=Ih[hp],Y1=dp.toLowerCase(),q1=dp[0].toUpperCase()+dp.slice(1);Ci(Y1,"on"+q1)}Ci(_g,"onAnimationEnd"),Ci(gg,"onAnimationIteration"),Ci(vg,"onAnimationStart"),Ci("dblclick","onDoubleClick"),Ci("focusin","onFocus"),Ci("focusout","onBlur"),Ci(e1,"onTransitionRun"),Ci(n1,"onTransitionStart"),Ci(i1,"onTransitionCancel"),Ci(Sg,"onTransitionEnd"),an("onMouseEnter",["mouseout","mouseover"]),an("onMouseLeave",["mouseout","mouseover"]),an("onPointerEnter",["pointerout","pointerover"]),an("onPointerLeave",["pointerout","pointerover"]),cn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),cn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),cn("onBeforeInput",["compositionend","keypress","textInput","paste"]),cn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),cn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),cn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var fl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),W1=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(fl));function Y0(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var s=t[a],l=s.event;s=s.listeners;t:{var c=void 0;if(n)for(var _=s.length-1;0<=_;_--){var E=s[_],N=E.instance,j=E.currentTarget;if(E=E.listener,N!==c&&l.isPropagationStopped())break t;c=E,l.currentTarget=j;try{c(l)}catch(at){du(at)}l.currentTarget=null,c=N}else for(_=0;_<s.length;_++){if(E=s[_],N=E.instance,j=E.currentTarget,E=E.listener,N!==c&&l.isPropagationStopped())break t;c=E,l.currentTarget=j;try{c(l)}catch(at){du(at)}l.currentTarget=null,c=N}}}}function xe(t,n){var a=n[$t];a===void 0&&(a=n[$t]=new Set);var s=t+"__bubble";a.has(s)||(q0(n,t,2,!1),a.add(s))}function pp(t,n,a){var s=0;n&&(s|=4),q0(a,t,s,n)}var fc="_reactListening"+Math.random().toString(36).slice(2);function mp(t){if(!t[fc]){t[fc]=!0,je.forEach(function(a){a!=="selectionchange"&&(W1.has(a)||pp(a,!1,t),pp(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[fc]||(n[fc]=!0,pp("selectionchange",!1,n))}}function q0(t,n,a,s){switch(PS(n)){case 2:var l=FR;break;case 8:l=HR;break;default:l=Pp}a=l.bind(null,n,a,t),l=void 0,!Eh||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(l=!0),s?l!==void 0?t.addEventListener(n,a,{capture:!0,passive:l}):t.addEventListener(n,a,!0):l!==void 0?t.addEventListener(n,a,{passive:l}):t.addEventListener(n,a,!1)}function _p(t,n,a,s,l){var c=s;if((n&1)===0&&(n&2)===0&&s!==null)t:for(;;){if(s===null)return;var _=s.tag;if(_===3||_===4){var E=s.stateNode.containerInfo;if(E===l)break;if(_===4)for(_=s.return;_!==null;){var N=_.tag;if((N===3||N===4)&&_.stateNode.containerInfo===l)return;_=_.return}for(;E!==null;){if(_=Le(E),_===null)return;if(N=_.tag,N===5||N===6||N===26||N===27){s=c=_;continue t}E=E.parentNode}}s=s.return}q_(function(){var j=c,at=xh(a),mt=[];t:{var Y=yg.get(t);if(Y!==void 0){var et=cu,Dt=t;switch(t){case"keypress":if(lu(a)===0)break t;case"keydown":case"keyup":et=UA;break;case"focusin":Dt="focus",et=Rh;break;case"focusout":Dt="blur",et=Rh;break;case"beforeblur":case"afterblur":et=Rh;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":et=Z_;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":et=SA;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":et=zA;break;case _g:case gg:case vg:et=MA;break;case Sg:et=BA;break;case"scroll":case"scrollend":et=gA;break;case"wheel":et=HA;break;case"copy":case"cut":case"paste":et=TA;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":et=Q_;break;case"submit":et=OA;break;case"toggle":case"beforetoggle":et=VA}var Yt=(n&4)!==0,de=!Yt&&(t==="scroll"||t==="scrollend"),W=Yt?Y!==null?Y+"Capture":null:Y;Yt=[];for(var H=j,J;H!==null;){var dt=H;if(J=dt.stateNode,dt=dt.tag,dt!==5&&dt!==26&&dt!==27||J===null||W===null||(dt=Lo(H,W),dt!=null&&Yt.push(hl(H,dt,J))),de)break;H=H.return}0<Yt.length&&(Y=new et(Y,Dt,null,a,at),mt.push({event:Y,listeners:Yt}))}}if((n&7)===0){t:{if(et=t==="mouseover"||t==="pointerover",Y=t==="mouseout"||t==="pointerout",et&&a!==yh&&(Dt=a.relatedTarget||a.fromElement)&&(Le(Dt)||Dt[ee]))break t;(Y||et)&&(Dt=at.window===at?at:(et=at.ownerDocument)?et.defaultView||et.parentWindow:window,Y?(et=a.relatedTarget||a.toElement,Y=j,et=et?Le(et):null,et!==null&&(de=f(et),Yt=et.tag,et!==de||Yt!==5&&Yt!==27&&Yt!==6)&&(et=null)):(Y=null,et=j),Y!==et&&(Yt=Z_,dt="onMouseLeave",W="onMouseEnter",H="mouse",(t==="pointerout"||t==="pointerover")&&(Yt=Q_,dt="onPointerLeave",W="onPointerEnter",H="pointer"),de=Y==null?Dt:Sn(Y),J=et==null?Dt:Sn(et),Dt=new Yt(dt,H+"leave",Y,a,at),Dt.target=de,Dt.relatedTarget=J,dt=null,Le(at)===j&&(Yt=new Yt(W,H+"enter",et,a,at),Yt.target=J,Yt.relatedTarget=de,dt=Yt),de=dt,Yt=Y&&et?F(Y,et,j1):null,Y!==null&&W0(mt,Dt,Y,Yt,!1),et!==null&&de!==null&&W0(mt,de,et,Yt,!0)))}t:{if(Y=j?Sn(j):window,et=Y.nodeName&&Y.nodeName.toLowerCase(),et==="select"||et==="input"&&Y.type==="file")var Ht=sg;else if(ig(Y))if(rg)Ht=JA;else{Ht=KA;var Te=ZA}else et=Y.nodeName,!et||et.toLowerCase()!=="input"||Y.type!=="checkbox"&&Y.type!=="radio"?j&&Sh(j.elementType)&&(Ht=sg):Ht=QA;if(Ht&&(Ht=Ht(t,j))){ag(mt,Ht,a,at);break t}Te&&Te(t,Y,j)}switch(Te=j?Sn(j):window,t){case"focusin":(ig(Te)||Te.contentEditable==="true")&&(Nr=Te,Oh=j,Go=null);break;case"focusout":Go=Oh=Nr=null;break;case"mousedown":Ph=!0;break;case"contextmenu":case"mouseup":case"dragend":Ph=!1,pg(mt,a,at);break;case"selectionchange":if(t1)break;case"keydown":case"keyup":pg(mt,a,at)}var Jt;if(wh)t:{switch(t){case"compositionstart":var ae="onCompositionStart";break t;case"compositionend":ae="onCompositionEnd";break t;case"compositionupdate":ae="onCompositionUpdate";break t}ae=void 0}else Ur?eg(t,a)&&(ae="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(ae="onCompositionStart");ae&&(J_&&a.locale!=="ko"&&(Ur||ae!=="onCompositionStart"?ae==="onCompositionEnd"&&Ur&&(Jt=W_()):(Ba=at,Th="value"in Ba?Ba.value:Ba.textContent,Ur=!0)),Te=hc(j,ae),0<Te.length&&(ae=new K_(ae,t,null,a,at),mt.push({event:ae,listeners:Te}),Jt?ae.data=Jt:(Jt=ng(a),Jt!==null&&(ae.data=Jt)))),(Jt=kA?YA(t,a):qA(t,a))&&(ae=hc(j,"onBeforeInput"),0<ae.length&&(Te=new K_("onBeforeInput","beforeinput",null,a,at),mt.push({event:Te,listeners:ae}),Te.data=Jt)),k1(mt,t,j,a,at)}Y0(mt,n)})}function hl(t,n,a){return{instance:t,listener:n,currentTarget:a}}function hc(t,n){for(var a=n+"Capture",s=[];t!==null;){var l=t,c=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||c===null||(l=Lo(t,a),l!=null&&s.unshift(hl(t,l,c)),l=Lo(t,n),l!=null&&s.push(hl(t,l,c))),t.tag===3)return s;t=t.return}return[]}function j1(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function W0(t,n,a,s,l){for(var c=n._reactName,_=[];a!==null&&a!==s;){var E=a,N=E.alternate,j=E.stateNode;if(E=E.tag,N!==null&&N===s)break;E!==5&&E!==26&&E!==27||j===null||(N=j,l?(j=Lo(a,c),j!=null&&_.unshift(hl(a,j,N))):l||(j=Lo(a,c),j!=null&&_.push(hl(a,j,N)))),a=a.return}_.length!==0&&t.push({event:n,listeners:_})}var Z1=/\r\n?/g,K1=/\u0000|\uFFFD/g;function j0(t){return(typeof t=="string"?t:""+t).replace(Z1,`
`).replace(K1,"")}function Z0(t,n){return n=j0(n),j0(t)===n}function Fe(t,n,a,s,l,c){switch(a){case"children":if(typeof s=="string")n==="body"||n==="textarea"&&s===""||Cr(t,s);else if(typeof s=="number"||typeof s=="bigint")n!=="body"&&Cr(t,""+s);else return;break;case"className":su(t,"class",s);break;case"tabIndex":su(t,"tabindex",s);break;case"dir":case"role":case"viewBox":case"width":case"height":su(t,a,s);break;case"style":k_(t,s,c);return;case"data":if(n!=="object"){su(t,"data",s);break}case"src":case"href":if(s===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(s==null||typeof s=="function"||typeof s=="symbol"||typeof s=="boolean"){t.removeAttribute(a);break}s=ru(s),t.setAttribute(a,s);break;case"action":case"formAction":if(typeof s=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof c=="function"&&(a==="formAction"?(n!=="input"&&Fe(t,n,"name",l.name,l,null),Fe(t,n,"formEncType",l.formEncType,l,null),Fe(t,n,"formMethod",l.formMethod,l,null),Fe(t,n,"formTarget",l.formTarget,l,null)):(Fe(t,n,"encType",l.encType,l,null),Fe(t,n,"method",l.method,l,null),Fe(t,n,"target",l.target,l,null)));if(s==null||typeof s=="symbol"||typeof s=="boolean"){t.removeAttribute(a);break}s=ru(s),t.setAttribute(a,s);break;case"onClick":s!=null&&(t.onclick=Vi);return;case"onScroll":s!=null&&xe("scroll",t);return;case"onScrollEnd":s!=null&&xe("scrollend",t);return;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(r(61));if(a=s.__html,a!=null){if(l.children!=null)throw Error(r(60));c?.__html!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=s&&typeof s!="function"&&typeof s!="symbol";break;case"muted":t.muted=s&&typeof s!="function"&&typeof s!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(s==null||typeof s=="function"||typeof s=="boolean"||typeof s=="symbol"){t.removeAttribute("xlink:href");break}a=ru(s),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":s!=null&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,s):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":s&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":s===!0?t.setAttribute(a,""):s!==!1&&s!=null&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,s):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":s!=null&&typeof s!="function"&&typeof s!="symbol"&&!isNaN(s)&&1<=s?t.setAttribute(a,s):t.removeAttribute(a);break;case"rowSpan":case"start":s==null||typeof s=="function"||typeof s=="symbol"||isNaN(s)?t.removeAttribute(a):t.setAttribute(a,s);break;case"popover":xe("beforetoggle",t),xe("toggle",t),au(t,"popover",s);break;case"xlinkActuate":ca(t,"http://www.w3.org/1999/xlink","xlink:actuate",s);break;case"xlinkArcrole":ca(t,"http://www.w3.org/1999/xlink","xlink:arcrole",s);break;case"xlinkRole":ca(t,"http://www.w3.org/1999/xlink","xlink:role",s);break;case"xlinkShow":ca(t,"http://www.w3.org/1999/xlink","xlink:show",s);break;case"xlinkTitle":ca(t,"http://www.w3.org/1999/xlink","xlink:title",s);break;case"xlinkType":ca(t,"http://www.w3.org/1999/xlink","xlink:type",s);break;case"xmlBase":ca(t,"http://www.w3.org/XML/1998/namespace","xml:base",s);break;case"xmlLang":ca(t,"http://www.w3.org/XML/1998/namespace","xml:lang",s);break;case"xmlSpace":ca(t,"http://www.w3.org/XML/1998/namespace","xml:space",s);break;case"is":au(t,"is",s);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=mA.get(a)||a,au(t,a,s);else return}Ue=!0}function gp(t,n,a,s,l,c){switch(a){case"style":k_(t,s,c);return;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(r(61));if(a=s.__html,a!=null){if(l.children!=null)throw Error(r(60));c?.__html!==a&&(t.innerHTML=a)}}break;case"children":if(typeof s=="string")Cr(t,s);else if(typeof s=="number"||typeof s=="bigint")Cr(t,""+s);else return;break;case"onScroll":s!=null&&xe("scroll",t);return;case"onScrollEnd":s!=null&&xe("scrollend",t);return;case"onClick":s!=null&&(t.onclick=Vi);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Hn.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(l=a.endsWith("Capture"),c=a.slice(2,l?a.length-7:void 0),n=t[kt]||null,n=n!=null?n[a]:null,typeof n=="function"&&t.removeEventListener(c,n,l),typeof s=="function")){typeof n!="function"&&n!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(c,s,l);break t}Ue=!0,a in t?t[a]=s:s===!0?t.setAttribute(a,""):au(t,a,s)}return}Ue=!0}function Un(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":xe("error",t),xe("load",t);var s=!1,l=!1,c;for(c in a)if(a.hasOwnProperty(c)){var _=a[c];if(_!=null)switch(c){case"src":s=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:Fe(t,n,c,_,a,null)}}l&&Fe(t,n,"srcSet",a.srcSet,a,null),s&&Fe(t,n,"src",a.src,a,null);return;case"input":xe("invalid",t);var E=c=_=l=null,N=null,j=null;for(s in a)if(a.hasOwnProperty(s)){var at=a[s];if(at!=null)switch(s){case"name":l=at;break;case"type":_=at;break;case"checked":N=at;break;case"defaultChecked":j=at;break;case"value":c=at;break;case"defaultValue":E=at;break;case"children":case"dangerouslySetInnerHTML":if(at!=null)throw Error(r(137,n));break;default:Fe(t,n,s,at,a,null)}}H_(t,c,E,N,j,_,l,!1);return;case"select":xe("invalid",t),s=_=c=null;for(l in a)if(a.hasOwnProperty(l)&&(E=a[l],E!=null))switch(l){case"value":c=E;break;case"defaultValue":_=E;break;case"multiple":s=E;default:Fe(t,n,l,E,a,null)}n=c,a=_,t.multiple=!!s,n!=null?Rr(t,!!s,n,!1):a!=null&&Rr(t,!!s,a,!0);return;case"textarea":xe("invalid",t),c=l=s=null;for(_ in a)if(a.hasOwnProperty(_)&&(E=a[_],E!=null))switch(_){case"value":s=E;break;case"defaultValue":l=E;break;case"children":c=E;break;case"dangerouslySetInnerHTML":if(E!=null)throw Error(r(91));break;default:Fe(t,n,_,E,a,null)}V_(t,s,l,c);return;case"option":for(N in a)a.hasOwnProperty(N)&&(s=a[N],s!=null)&&(N==="selected"?t.selected=s&&typeof s!="function"&&typeof s!="symbol":Fe(t,n,N,s,a,null));return;case"dialog":xe("beforetoggle",t),xe("toggle",t),xe("cancel",t),xe("close",t);break;case"iframe":case"object":xe("load",t);break;case"video":case"audio":for(s=0;s<fl.length;s++)xe(fl[s],t);break;case"image":xe("error",t),xe("load",t);break;case"details":xe("toggle",t);break;case"embed":case"source":case"link":xe("error",t),xe("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(j in a)if(a.hasOwnProperty(j)&&(s=a[j],s!=null))switch(j){case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:Fe(t,n,j,s,a,null)}return;default:if(Sh(n)){for(at in a)a.hasOwnProperty(at)&&(s=a[at],s!==void 0&&gp(t,n,at,s,a,void 0));return}}for(E in a)a.hasOwnProperty(E)&&(s=a[E],s!=null&&Fe(t,n,E,s,a,null))}var Q1={};function J1(t,n,a,s){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,c=null,_=null,E=null,N=null,j=null,at=null;for(et in a){var mt=a[et];if(a.hasOwnProperty(et)&&mt!=null)switch(et){case"checked":break;case"value":break;case"defaultValue":N=mt;default:s.hasOwnProperty(et)||Fe(t,n,et,null,s,mt)}}for(var Y in s){var et=s[Y];if(mt=a[Y],s.hasOwnProperty(Y)&&(et!=null||mt!=null))switch(Y){case"type":et!==mt&&(Ue=!0),c=et;break;case"name":et!==mt&&(Ue=!0),l=et;break;case"checked":et!==mt&&(Ue=!0),j=et;break;case"defaultChecked":et!==mt&&(Ue=!0),at=et;break;case"value":et!==mt&&(Ue=!0),_=et;break;case"defaultValue":et!==mt&&(Ue=!0),E=et;break;case"children":case"dangerouslySetInnerHTML":if(et!=null)throw Error(r(137,n));break;default:et!==mt&&Fe(t,n,Y,et,s,mt)}}gh(t,_,E,N,j,at,c,l);return;case"select":et=_=E=Y=null;for(c in a)if(N=a[c],a.hasOwnProperty(c)&&N!=null)switch(c){case"value":break;case"multiple":et=N;default:s.hasOwnProperty(c)||Fe(t,n,c,null,s,N)}for(l in s)if(c=s[l],N=a[l],s.hasOwnProperty(l)&&(c!=null||N!=null))switch(l){case"value":c!==N&&(Ue=!0),Y=c;break;case"defaultValue":c!==N&&(Ue=!0),E=c;break;case"multiple":c!==N&&(Ue=!0),_=c;default:c!==N&&Fe(t,n,l,c,s,N)}n=E,a=_,s=et,Y!=null?Rr(t,!!a,Y,!1):!!s!=!!a&&(n!=null?Rr(t,!!a,n,!0):Rr(t,!!a,a?[]:"",!1));return;case"textarea":et=Y=null;for(E in a)if(l=a[E],a.hasOwnProperty(E)&&l!=null&&!s.hasOwnProperty(E))switch(E){case"value":break;case"children":break;default:Fe(t,n,E,null,s,l)}for(_ in s)if(l=s[_],c=a[_],s.hasOwnProperty(_)&&(l!=null||c!=null))switch(_){case"value":l!==c&&(Ue=!0),Y=l;break;case"defaultValue":l!==c&&(Ue=!0),et=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(r(91));break;default:l!==c&&Fe(t,n,_,l,s,c)}G_(t,Y,et);return;case"option":for(var Dt in a)Y=a[Dt],a.hasOwnProperty(Dt)&&Y!=null&&!s.hasOwnProperty(Dt)&&(Dt==="selected"?t.selected=!1:Fe(t,n,Dt,null,s,Y));for(N in s)Y=s[N],et=a[N],s.hasOwnProperty(N)&&Y!==et&&(Y!=null||et!=null)&&(N==="selected"?(Y!==et&&(Ue=!0),t.selected=Y&&typeof Y!="function"&&typeof Y!="symbol"):Fe(t,n,N,Y,s,et));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Yt in a)Y=a[Yt],a.hasOwnProperty(Yt)&&Y!=null&&!s.hasOwnProperty(Yt)&&Fe(t,n,Yt,null,s,Y);for(j in s)if(Y=s[j],et=a[j],s.hasOwnProperty(j)&&Y!==et&&(Y!=null||et!=null))switch(j){case"children":case"dangerouslySetInnerHTML":if(Y!=null)throw Error(r(137,n));break;default:Fe(t,n,j,Y,s,et)}return;default:if(Sh(n)){for(var de in a)Y=a[de],a.hasOwnProperty(de)&&Y!==void 0&&!s.hasOwnProperty(de)&&gp(t,n,de,void 0,s,Y);for(at in s)Y=s[at],et=a[at],!s.hasOwnProperty(at)||Y===et||Y===void 0&&et===void 0||gp(t,n,at,Y,s,et);return}}for(var W in a)Y=a[W],a.hasOwnProperty(W)&&Y!=null&&!s.hasOwnProperty(W)&&Fe(t,n,W,null,s,Y);for(mt in s)Y=s[mt],et=a[mt],!s.hasOwnProperty(mt)||Y===et||Y==null&&et==null||Fe(t,n,mt,Y,s,et)}function K0(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function $1(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),s=0;s<a.length;s++){var l=a[s],c=l.transferSize,_=l.initiatorType,E=l.duration;if(c&&E&&K0(_)){for(_=0,E=l.responseEnd,s+=1;s<a.length;s++){var N=a[s],j=N.startTime;if(j>E)break;var at=N.transferSize,mt=N.initiatorType;at&&K0(mt)&&(N=N.responseEnd,_+=at*(N<E?1:(E-j)/(N-j)))}if(--s,n+=8*(c+_)/(l.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var vp=null,Sp=null;function dl(t){return t.nodeType===9?t:t.ownerDocument}function Q0(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function J0(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function $0(t,n,a,s){return a=dl(a).createElement(t),a[Ct]=s,a[kt]=n,Un(a,t,n),De(a),a}function yp(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var xp=null;function tR(){var t=window.event;return t&&t.type==="popstate"?t===xp?!1:(xp=t,!0):(xp=null,!1)}var Mp=typeof setTimeout=="function"?setTimeout:void 0,eR=typeof clearTimeout=="function"?clearTimeout:void 0,tS=typeof Promise=="function"?Promise:void 0,eS=typeof requestAnimationFrame=="function"?requestAnimationFrame:Mp,nR=typeof queueMicrotask=="function"?queueMicrotask:typeof tS<"u"?function(t){return tS.resolve(null).then(t).catch(iR)}:Mp;function iR(t){setTimeout(function(){throw t})}function as(t){return t==="head"}function nS(t,n){var a=n,s=0;do{var l=a.nextSibling;if(t.removeChild(a),l&&l.nodeType===8)if(a=l.data,a==="/$"||a==="/&"){if(s===0){t.removeChild(l),fo(n);return}s--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")s++;else if(a==="html")Dp(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,Dp(a);for(var c=a.firstChild;c;){var _=c.nextSibling,E=c.nodeName;c[Ne]||E==="SCRIPT"||E==="STYLE"||E==="LINK"&&c.rel.toLowerCase()==="stylesheet"||a.removeChild(c),c=_}}else a==="body"&&Dp(t.ownerDocument.body);a=l}while(a);fo(n)}function iS(t,n){var a=t;t=0;do{var s=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),s&&s.nodeType===8)if(a=s.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=s}while(a)}function aS(t,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(n=t.getClientRects(),n.length===1)var s=1;else for(var l=s=0;l<n.length;l++){var c=n[l];0<c.width&&0<c.height&&s++}s===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function sS(t,n){t=t.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(a=n.display,t.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?t.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function aR(t,n,a){return a=a.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function Ep(t){var n=t.getBoundingClientRect(),a=getComputedStyle(t);return aR(n,a,t)}function sR(t){return t.documentElement.clientHeight}function rR(t){this.addEventListener("load",t),this.addEventListener("error",t)}function oR(t,n,a,s,l,c,_,E,N){var j=n.nodeType===9?n:n.ownerDocument;try{var at=j.startViewTransition({update:function(){var Y=j.defaultView,et=Y.navigation&&Y.navigation.transition,Dt=j.fonts.status;s();var Yt=[];if(Dt==="loaded"&&(sR(j),j.fonts.status==="loading"&&Yt.push(j.fonts.ready)),Dt=Yt.length,t!==null)for(var de=t.suspenseyImages,W=0,H=0;H<de.length;H++){var J=de[H];if(!J.complete){var dt=J.getBoundingClientRect();if(0<dt.bottom&&0<dt.right&&dt.top<Y.innerHeight&&dt.left<Y.innerWidth){if(W+=AS(J),W>mc){Yt.length=Dt;break}J=new Promise(rR.bind(J)),Yt.push(J)}}}if(0<Yt.length)return Y=Promise.race([Promise.all(Yt),new Promise(function(Ht){return setTimeout(Ht,500)})]).then(l,l),(et?Promise.allSettled([et.finished,Y]):Y).then(c,c);if(l(),et)return et.finished.then(c,c);c()},types:a});j.__reactViewTransition=at;var mt=[];return at.ready.then(function(){for(var Y=j.documentElement.getAnimations({subtree:!0}),et=0;et<Y.length;et++){var Dt=Y[et],Yt=Dt.effect,de=Yt.pseudoElement;if(de!=null&&de.startsWith("::view-transition")){mt.push(Dt),Dt=Yt.getKeyframes();for(var W=de=void 0,H=!0,J=0;J<Dt.length;J++){var dt=Dt[J],Ht=dt.width;if(de===void 0)de=Ht;else if(de!==Ht){H=!1;break}if(Ht=dt.height,W===void 0)W=Ht;else if(W!==Ht){H=!1;break}delete dt.width,delete dt.height,dt.transform==="none"&&delete dt.transform}H&&de!==void 0&&W!==void 0&&(Yt.setKeyframes(Dt),H=getComputedStyle(Yt.target,Yt.pseudoElement),H.width!==de||H.height!==W)&&(H=Dt[0],H.width=de,H.height=W,H=Dt[Dt.length-1],H.width=de,H.height=W,Yt.setKeyframes(Dt))}}_()},function(Y){j.__reactViewTransition===at&&(j.__reactViewTransition=null);try{typeof Y=="object"&&Y!==null&&Y.name==="InvalidStateError"&&(Y.message==="View transition was skipped because document visibility state is hidden."||Y.message==="Skipping view transition because document visibility state has become hidden."||Y.message==="Skipping view transition because viewport size changed."||Y.message==="Transition was aborted because of invalid state")&&(Y=null),Y!==null&&N(Y)}finally{s(),l(),_()}}),at.finished.finally(function(){for(var Y=0;Y<mt.length;Y++)mt[Y].cancel();j.__reactViewTransition===at&&(j.__reactViewTransition=null),E()}),at}catch{return s(),l(),_(),null}}function Ks(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}Ks.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:I({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},Ks.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,a=t.getAnimations({subtree:!0}),s=[],l=0;l<a.length;l++){var c=a[l].effect;c!==null&&c.target===t&&c.pseudoElement===n&&s.push(a[l])}return s},Ks.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function rS(t){return{name:t,group:new Ks("group",t),imagePair:new Ks("image-pair",t),old:new Ks("old",t),new:new Ks("new",t)}}function ui(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}ui.prototype.addEventListener=function(t,n,a){var s=null,l=null;if(!(a!=null&&typeof a!="boolean"&&(s=a.signal||null,s!==null&&s.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var c=this._eventListeners;if(lS(c,t,n,a)===-1){var _=this,E=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(E=function(N){_.removeEventListener(t,n,a),typeof n=="function"?n.call(this,N):n.handleEvent(N)}),s!==null&&(l=_.removeEventListener.bind(_,t,n,a),s.addEventListener("abort",l,{once:!0}),l=s.removeEventListener.bind(s,"abort",l)),s=so(a),c.push({type:t,listener:n,optionsOrUseCapture:a,attachedListener:E,cleanup:l}),m(this._fragmentFiber.child,!1,lR,t,E,s)}this._eventListeners=c}};function lR(t,n,a,s){return x(t).addEventListener(n,a,s),!1}ui.prototype.removeEventListener=function(t,n,a){var s=this._eventListeners;if(s!==null&&(n=lS(s,t,n,a),n!==-1)){var l=s[n];a=l.attachedListener;var c=l.cleanup;l=so(l.optionsOrUseCapture),m(this._fragmentFiber.child,!1,uR,t,a,l),s.splice(n,1),c!==null&&c()}};function uR(t,n,a,s){return x(t).removeEventListener(n,a,s),!1}function so(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function oS(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function lS(t,n,a,s){if(t.length===0)return-1;s=oS(s);for(var l=0;l<t.length;l++){var c=t[l];if(c.type===n&&c.listener===a&&oS(c.optionsOrUseCapture)===s)return l}return-1}ui.prototype.dispatchEvent=function(t){var n=y(this._fragmentFiber);if(n===null)return!0;n=x(n);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var s=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var l=0;l<a.length;l++){var c=a[l];s.addEventListener(c.type,c.attachedListener,so(c.optionsOrUseCapture))}if(n.appendChild(s),t=s.dispatchEvent(t),a)for(l=0;l<a.length;l++)c=a[l],s.removeEventListener(c.type,c.attachedListener,so(c.optionsOrUseCapture));return n.removeChild(s),t}return n.dispatchEvent(t)},ui.prototype.focus=function(t){m(this._fragmentFiber.child,!0,uS,t,void 0,void 0)};function uS(t,n){return t.tag===6?!1:(t=x(t),xR(t,n))}ui.prototype.focusLast=function(t){var n=[];m(this._fragmentFiber.child,!0,Tp,n,void 0,void 0);for(var a=n.length-1;0<=a&&!uS(n[a],t);a--);};function Tp(t,n){return n.push(t),!1}ui.prototype.blur=function(){var t=y(this._fragmentFiber);t!==null&&(t=x(t),t=dl(t).activeElement,t!==null&&m(this._fragmentFiber.child,!1,cR,t,void 0,void 0))};function cR(t,n){return t.tag===6?!1:(t=x(t),t===n||t.contains(n)?(n.blur(),!0):!1)}ui.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),m(this._fragmentFiber.child,!1,fR,t,void 0,void 0)};function fR(t,n){return t.tag===6||(t=x(t),n.observe(t)),!1}ui.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),m(this._fragmentFiber.child,!1,hR,t,void 0,void 0);for(var a=n=0;a<Li.length;a++){var s=Li[a];s.fragmentInstance===this&&s.observer===t?t.unobserve(s.instance):Li[n++]=s}Li.length=n}};function hR(t,n){return t.tag===6||(t=x(t),n.unobserve(t)),!1}var Li=[],bp=!1;function dR(t,n,a){Li.push({fragmentInstance:t,observer:n,instance:a}),bp||(bp=!0,MR(function(){bp=!1;var s=Li;Li=[];for(var l=0;l<s.length;l++){var c=s[l];c.observer.unobserve(c.instance)}}))}ui.prototype.getClientRects=function(){var t=[];return m(this._fragmentFiber.child,!1,pR,t,void 0,void 0),t};function pR(t,n){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),n.push.apply(n,a.getClientRects())}else t=x(t),n.push.apply(n,t.getClientRects());return!1}ui.prototype.getRootNode=function(t){var n=y(this._fragmentFiber);return n===null?this:x(n).getRootNode(t)},ui.prototype.compareDocumentPosition=function(t){var n=y(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];m(this._fragmentFiber.child,!1,Tp,a,void 0,void 0);var s=x(n);if(a.length===0){if(a=s,M(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var l=s=a.compareDocumentPosition(t);return a===t?l=Node.DOCUMENT_POSITION_CONTAINS:s&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=A(n)[1],a===null?l=Node.DOCUMENT_POSITION_PRECEDING:(t=x(a).compareDocumentPosition(t),l=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),l|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=x(a[0]),l=x(a[a.length-1]);var c=M(this._fragmentFiber)?n.parentElement:s;if(c==null)return Node.DOCUMENT_POSITION_DISCONNECTED;s=c.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,c=c.compareDocumentPosition(l)&Node.DOCUMENT_POSITION_CONTAINED_BY;var _=n.compareDocumentPosition(t),E=l.compareDocumentPosition(t),N=_&Node.DOCUMENT_POSITION_CONTAINED_BY||E&Node.DOCUMENT_POSITION_CONTAINED_BY;return E=s&&c&&_&Node.DOCUMENT_POSITION_FOLLOWING&&E&Node.DOCUMENT_POSITION_PRECEDING,n=s&&n===t||c&&l===t||N||E?Node.DOCUMENT_POSITION_CONTAINED_BY:!s&&n===t||!c&&l===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:_,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||mR(n,this._fragmentFiber,a[0],a[a.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function mR(t,n,a,s,l){var c=Le(l);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!c)t:{for(;c!==null;){if(c.tag===7&&(c===n||c.alternate===n)){a=!0;break t}c=c.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(c===null)return c=l.ownerDocument,l===c||l===c.documentElement||l===c.body;t:{for(c=n,n=y(n);c!==null;){if(!(c.tag!==5&&c.tag!==3&&c.tag!==27||c!==n&&c.alternate!==n)){c=!0;break t}c=c.return}c=!1}return c}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!c)&&!(n=c===a)&&(n=F(a,c,X),n===null?n=!1:(m(n,!0,P,c,a),c=S,S=null,n=c!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!c)&&!(n=c===s)&&(n=F(s,c,X),n===null?n=!1:(m(n,!0,D,c,s),c=S,L=S=null,n=c!==null)),n):!1}function cS(t,n){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}ui.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(r(566));var n=[];m(this._fragmentFiber.child,!1,Tp,n,void 0,void 0);var a=t!==!1;if(n.length===0){var s=A(this._fragmentFiber);if(s=a?s[1]||s[0]||y(this._fragmentFiber):s[0]||s[1],s===null)return;if(s.tag===6){t=x(s),cS(t,a);return}if(s=x(s),s.nodeType!==9){if(s.nodeType===11){a="host"in s?s.host:null,a!==null&&a.scrollIntoView(t);return}s.scrollIntoView(t)}}for(s=a?n.length-1:0;s!==(a?-1:n.length);){var l=n[s];l.tag===6?(l=x(l),cS(l,a)):x(l).scrollIntoView(t),s+=a?-1:1}};function _R(t,n){return t=x(t),fS(t,n),!1}function fS(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function hS(t,n){var a=n._eventListeners;if(a!==null)for(var s=0;s<a.length;s++){var l=a[s];t.addEventListener(l.type,l.attachedListener,so(l.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(c){for(var _=0,E=0;E<Li.length;E++){var N=Li[E];(N.fragmentInstance!==n||N.observer!==c||N.instance!==t)&&(Li[_++]=N)}Li.length=_,c.observe(t)}),fS(t,n))}function gR(t,n){var a=n._eventListeners;if(a!==null)for(var s=0;s<a.length;s++){var l=a[s];t.removeEventListener(l.type,l.attachedListener,so(l.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(c){typeof c.rootMargin=="string"?dR(n,c,t):c.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function Ap(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":Ap(a),te(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function vR(t,n,a,s){for(;t.nodeType===1;){var l=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!s&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(s){if(!t[Ne])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(c=t.getAttribute("rel"),c==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(c!==l.rel||t.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||t.getAttribute("title")!==(l.title==null?null:l.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(c=t.getAttribute("src"),(c!==(l.src==null?null:l.src)||t.getAttribute("type")!==(l.type==null?null:l.type)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&c&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var c=l.name==null?null:""+l.name;if(l.type==="hidden"&&t.getAttribute("name")===c)return t}else return t;if(t=Si(t.nextSibling),t===null)break}return null}function SR(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=Si(t.nextSibling),t===null))return null;return t}function dS(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=Si(t.nextSibling),t===null))return null;return t}function Rp(t){return t.data==="$?"||t.data==="$~"}function Cp(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function yR(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var s=function(){n(),a.removeEventListener("DOMContentLoaded",s)};a.addEventListener("DOMContentLoaded",s),t._reactRetry=s}}function Si(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var wp=null;function pS(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return Si(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function mS(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function xR(t,n){function a(){s=!0}if(t.ownerDocument.activeElement===t)return!0;var s=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return s}function MR(t){eS(function(){eS(function(n){return t(n)})})}function _S(t,n,a){switch(n=dl(a),t){case"html":if(t=n.documentElement,!t)throw Error(r(452));return t;case"head":if(t=n.head,!t)throw Error(r(453));return t;case"body":if(t=n.body,!t)throw Error(r(454));return t;default:throw Error(r(451))}}function gS(t,n,a){for(var s in a){var l=a[s];a.hasOwnProperty(s)&&l!=null&&Fe(t,n,s,null,Q1,l)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Vi&&(t.onclick=null),te(t)}function Dp(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);te(t)}var yi=new Map,vS=new Set;function pl(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var Ea=qt.d;qt.d={f:ER,r:TR,D:bR,C:AR,L:RR,m:CR,X:DR,S:wR,M:UR};function ER(){var t=Ea.f(),n=rc();return t||n}function TR(t){var n=_e(t);n!==null&&n.tag===5&&n.type==="form"?yv(n):Ea.r(t)}var ro=typeof document>"u"?null:document;function SS(t,n,a){var s=ro;if(s&&typeof n=="string"&&n){var l=hi(n);l='link[rel="'+t+'"][href="'+l+'"]',typeof a=="string"&&(l+='[crossorigin="'+a+'"]'),vS.has(l)||(vS.add(l),t={rel:t,crossOrigin:a,href:n},s.querySelector(l)===null&&(n=s.createElement("link"),Un(n,"link",t),De(n),s.head.appendChild(n)))}}function bR(t){Ea.D(t),SS("dns-prefetch",t,null)}function AR(t,n){Ea.C(t,n),SS("preconnect",t,n)}function RR(t,n,a){Ea.L(t,n,a);var s=ro;if(s&&t&&n){var l='link[rel="preload"][as="'+hi(n)+'"]';n==="image"&&a&&a.imageSrcSet?(l+='[imagesrcset="'+hi(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(l+='[imagesizes="'+hi(a.imageSizes)+'"]')):l+='[href="'+hi(t)+'"]';var c=l;switch(n){case"style":c=oo(t);break;case"script":c=lo(t)}if(!(yi.has(c)||(t=I({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),yi.set(c,t),s.querySelector(l)!==null||n==="style"&&s.querySelector(ml(c))||n==="script"&&s.querySelector(_l(c))))){var _=s.createElement("link");Un(_,"link",t),n==="style"&&(_[we]=!0,_.onload=_.onerror=function(){Ia(_)}),De(_),s.head.appendChild(_)}}}function CR(t,n){Ea.m(t,n);var a=ro;if(a&&t){var s=n&&typeof n.as=="string"?n.as:"script",l='link[rel="modulepreload"][as="'+hi(s)+'"][href="'+hi(t)+'"]',c=l;switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":c=lo(t)}if(!yi.has(c)&&(t=I({rel:"modulepreload",href:t},n),yi.set(c,t),a.querySelector(l)===null)){switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(_l(c)))return}s=a.createElement("link"),Un(s,"link",t),De(s),a.head.appendChild(s)}}}function wR(t,n,a){Ea.S(t,n,a);var s=ro;if(s&&t){var l=ei(s).hoistableStyles,c=oo(t);n=n||"default";var _=l.get(c);if(!_){var E={loading:0,preload:null};if(_=s.querySelector(ml(c)))E.loading=5;else{t=I({rel:"stylesheet",href:t,"data-precedence":n},a),(a=yi.get(c))&&Up(t,a);var N=_=s.createElement("link");De(N),Un(N,"link",t),N._p=new Promise(function(j,at){N.onload=j,N.onerror=at}),N.addEventListener("load",function(){E.loading|=1}),N.addEventListener("error",function(){E.loading|=2}),E.loading|=4,dc(_,n,s)}_={type:"stylesheet",instance:_,count:1,state:E},l.set(c,_)}}}function DR(t,n){Ea.X(t,n);var a=ro;if(a&&t){var s=ei(a).hoistableScripts,l=lo(t),c=s.get(l);c||(c=a.querySelector(_l(l)),c||(t=I({src:t,async:!0},n),(n=yi.get(l))&&Np(t,n),c=a.createElement("script"),De(c),Un(c,"link",t),a.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},s.set(l,c))}}function UR(t,n){Ea.M(t,n);var a=ro;if(a&&t){var s=ei(a).hoistableScripts,l=lo(t),c=s.get(l);c||(c=a.querySelector(_l(l)),c||(t=I({src:t,async:!0,type:"module"},n),(n=yi.get(l))&&Np(t,n),c=a.createElement("script"),De(c),Un(c,"link",t),a.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},s.set(l,c))}}function yS(t,n,a,s){var l=(l=Ye.current)?pl(l):null;if(!l)throw Error(r(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=oo(a.href),n=ei(l).hoistableStyles,s=n.get(a),s||(s={type:"style",instance:null,count:0,state:null},n.set(a,s)),s):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=oo(a.href);var c=ei(l).hoistableStyles,_=c.get(t);if(_||(l=l.ownerDocument||l,_={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},c.set(t,_),(c=l.querySelector(ml(t)))?c._p||(_.instance=c,_.state.loading=5):(c=yi.get(t),c||(c={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},yi.set(t,c)),NR(l,t,c,_.state))),n&&s===null)throw Error(r(528,""));return _}if(n&&s!==null)throw Error(r(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=lo(a),n=ei(l).hoistableScripts,s=n.get(a),s||(s={type:"script",instance:null,count:0,state:null},n.set(a,s)),s):{type:"void",instance:null,count:0,state:null};default:throw Error(r(444,t))}}function oo(t){return'href="'+hi(t)+'"'}function ml(t){return'link[rel="stylesheet"]['+t+"]"}function xS(t){return I({},t,{"data-precedence":t.precedence,precedence:null})}function NR(t,n,a,s){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[we]!==!0){s.loading=1;return}}else n=t.createElement("link"),n[we]=!0,n.onload=n.onerror=Ia.bind(null,n),Un(n,"link",a),De(n),t.head.appendChild(n);s.preload=n,n.addEventListener("load",function(){return s.loading|=1}),n.addEventListener("error",function(){return s.loading|=2})}function lo(t){return'[src="'+hi(t)+'"]'}function _l(t){return"script[async]"+t}function MS(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var s=t.querySelector('style[data-href~="'+hi(a.href)+'"]');if(s)return n.instance=s,De(s),s;var l=I({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return s=(t.ownerDocument||t).createElement("style"),De(s),Un(s,"style",l),dc(s,a.precedence,t),n.instance=s;case"stylesheet":l=oo(a.href);var c=t.querySelector(ml(l));if(c)return n.state.loading|=4,n.instance=c,De(c),c;s=xS(a),(l=yi.get(l))&&Up(s,l),c=(t.ownerDocument||t).createElement("link"),De(c);var _=c;return _._p=new Promise(function(E,N){_.onload=E,_.onerror=N}),Un(c,"link",s),n.state.loading|=4,dc(c,a.precedence,t),n.instance=c;case"script":return c=lo(a.src),(l=t.querySelector(_l(c)))?(n.instance=l,De(l),l):(s=a,(l=yi.get(c))&&(s=I({},a),Np(s,l)),t=t.ownerDocument||t,l=t.createElement("script"),De(l),Un(l,"link",s),t.head.appendChild(l),n.instance=l);case"void":return null;default:throw Error(r(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(s=n.instance,n.state.loading|=4,dc(s,a.precedence,t));return n.instance}function dc(t,n,a){for(var s=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=s.length?s[s.length-1]:null,c=l,_=0;_<s.length;_++){var E=s[_];if(E.dataset.precedence===n)c=E;else if(c!==l)break}c?c.parentNode.insertBefore(t,c.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function Up(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function Np(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var pc=null;function ES(t,n,a){if(pc===null){var s=new Map,l=pc=new Map;l.set(a,s)}else l=pc,s=l.get(a),s||(s=new Map,l.set(a,s));if(s.has(t))return s;for(s.set(t,null),a=a.getElementsByTagName(t),l=0;l<a.length;l++){var c=a[l];if(!(c[Ne]||c[Ct]||t==="link"&&c.getAttribute("rel")==="stylesheet")&&c.namespaceURI!=="http://www.w3.org/2000/svg"){var _=c.getAttribute(n)||"";_=t+_;var E=s.get(_);E?E.push(c):s.set(_,[c])}}return s}function Lp(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function LR(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;return n.rel==="stylesheet"?(t=n.disabled,typeof n.precedence=="string"&&t==null):!0;case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function TS(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function bS(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function AS(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function RS(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=AS(n),t.suspenseyImages.push(n)),t=zR.bind(t),n.decode().then(t,t))}function OR(t,n,a,s){if(a.type==="stylesheet"&&(typeof s.media!="string"||matchMedia(s.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var l=oo(s.href),c=n.querySelector(ml(l));if(c){n=c._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=gl.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=c,De(c);return}c=n.ownerDocument||n,s=xS(s),(l=yi.get(l))&&Up(s,l),c=c.createElement("link"),De(c);var _=c;_._p=new Promise(function(E,N){_.onload=E,_.onerror=N}),Un(c,"link",s),a.instance=c}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=gl.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var mc=0;function PR(t,n){return t.stylesheets&&t.count===0&&gc(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var s=setTimeout(function(){if(t.stylesheets&&gc(t,t.stylesheets),t.unsuspend){var c=t.unsuspend;t.unsuspend=null,c()}},6e4+n);0<t.imgBytes&&mc===0&&(mc=62500*$1());var l=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&gc(t,t.stylesheets),t.unsuspend)){var c=t.unsuspend;t.unsuspend=null,c()}},(t.imgBytes>mc?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(s),clearTimeout(l)}}:null}function CS(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)gc(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function gl(){this.count--,CS(this)}function zR(){this.imgCount--,CS(this)}var _c=null;function gc(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,_c=new Map,n.forEach(IR,t),_c=null,gl.call(t))}function IR(t,n){if(!(n.state.loading&4)){var a=_c.get(t);if(a)var s=a.get(null);else{a=new Map,_c.set(t,a);for(var l=t.querySelectorAll("link[data-precedence],style[data-precedence]"),c=0;c<l.length;c++){var _=l[c];(_.nodeName==="LINK"||_.getAttribute("media")!=="not all")&&(a.set(_.dataset.precedence,_),s=_)}s&&a.set(null,s)}l=n.instance,_=l.getAttribute("data-precedence"),c=a.get(_)||s,c===s&&a.set(null,l),a.set(_,l),this.count++,s=gl.bind(this),l.addEventListener("load",s),l.addEventListener("error",s),c?c.parentNode.insertBefore(l,c.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(l,t.firstChild)),n.state.loading|=4}}var uo={$$typeof:rt,Provider:null,Consumer:null,_currentValue:z,_currentValue2:z,_threadCount:0};function BR(t,n,a,s,l,c,_,E,N){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=No(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=No(0),this.hiddenUpdates=No(null),this.identifierPrefix=s,this.onUncaughtError=l,this.onCaughtError=c,this.onRecoverableError=_,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=N,this.transitionTypes=null,this.incompleteTransitions=new Map}function wS(t,n,a,s,l,c,_,E,N,j,at,mt){return t=new BR(t,n,a,_,N,j,at,mt,E),n=1,c===!0&&(n|=24),c=jn(3,null,null,n),t.current=c,c.stateNode=t,n=jh(),n.refCount++,t.pooledCache=n,n.refCount++,c.memoizedState={element:s,isDehydrated:a,cache:n},Jh(c),t}function DS(t){return t?(t=Pr,t):Pr}function US(t,n,a,s,l,c){l=DS(l),s.context===null?s.context=l:s.pendingContext=l,s=qa(n),s.payload={element:a},c=c===void 0?null:c,c!==null&&(s.callback=c),a=Wa(t,s,n),a!==null&&(Jn(a,t,n),jo(a,t,n))}function NS(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function Op(t,n){NS(t,n),(t=t.alternate)&&NS(t,n)}function LS(t){if(t.tag===13||t.tag===31){var n=Ls(t,67108864);n!==null&&Jn(n,t,67108864),Op(t,67108864)}}function OS(t){if(t.tag===13||t.tag===31){var n=li();n=lt(n);var a=Ls(t,n);a!==null&&Jn(a,t,n),Op(t,n)}}var co=!0;function FR(t,n,a,s){var l=Mt.T;Mt.T=null;var c=qt.p;try{qt.p=2,Pp(t,n,a,s)}finally{qt.p=c,Mt.T=l}}function HR(t,n,a,s){var l=Mt.T;Mt.T=null;var c=qt.p;try{qt.p=8,Pp(t,n,a,s)}finally{qt.p=c,Mt.T=l}}function Pp(t,n,a,s){if(co){var l=zp(s);if(l===null)_p(t,n,s,vc,a),zS(t,s);else if(VR(l,t,n,a,s))s.stopPropagation();else if(zS(t,s),n&4&&-1<GR.indexOf(t)){for(;l!==null;){var c=_e(l);if(c!==null)switch(c.tag){case 3:if(c=c.stateNode,c.current.memoizedState.isDehydrated){var _=fi(c.pendingLanes);if(_!==0){var E=c;for(E.pendingLanes|=2,E.entangledLanes|=2;_;){var N=1<<31-On(_);E.entanglements[1]|=N,_&=~N}Ji(c),(Oe&6)===0&&(ic=G()+500,cl(0))}}break;case 31:case 13:E=Ls(c,2),E!==null&&Jn(E,c,2),rc(),Op(c,2)}if(c=zp(s),c===null&&_p(t,n,s,vc,a),c===l)break;l=c}l!==null&&s.stopPropagation()}else _p(t,n,s,null,a)}}function zp(t){return t=xh(t),Ip(t)}var vc=null;function Ip(t){if(vc=null,t=Le(t),t!==null){var n=f(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=h(n),t!==null)return t;t=null}else if(a===31){if(t=d(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return vc=t,null}function PS(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(bt()){case wt:return 2;case Vt:return 8;case yt:case _t:return 32;case Wt:return 268435456;default:return 32}default:return 32}}var Bp=!1,ss=null,rs=null,os=null,vl=new Map,Sl=new Map,ls=[],GR="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function zS(t,n){switch(t){case"focusin":case"focusout":ss=null;break;case"dragenter":case"dragleave":rs=null;break;case"mouseover":case"mouseout":os=null;break;case"pointerover":case"pointerout":vl.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":Sl.delete(n.pointerId)}}function yl(t,n,a,s,l,c){return t===null||t.nativeEvent!==c?(t={blockedOn:n,domEventName:a,eventSystemFlags:s,nativeEvent:c,targetContainers:[l]},n!==null&&(n=_e(n),n!==null&&LS(n)),t):(t.eventSystemFlags|=s,n=t.targetContainers,l!==null&&n.indexOf(l)===-1&&n.push(l),t)}function VR(t,n,a,s,l){switch(n){case"focusin":return ss=yl(ss,t,n,a,s,l),!0;case"dragenter":return rs=yl(rs,t,n,a,s,l),!0;case"mouseover":return os=yl(os,t,n,a,s,l),!0;case"pointerover":var c=l.pointerId;return vl.set(c,yl(vl.get(c)||null,t,n,a,s,l)),!0;case"gotpointercapture":return c=l.pointerId,Sl.set(c,yl(Sl.get(c)||null,t,n,a,s,l)),!0}return!1}function IS(t){var n=Le(t.target);if(n!==null){var a=f(n);if(a!==null){if(n=a.tag,n===13){if(n=h(a),n!==null){t.blockedOn=n,It(t.priority,function(){OS(a)});return}}else if(n===31){if(n=d(a),n!==null){t.blockedOn=n,It(t.priority,function(){OS(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Sc(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=zp(t.nativeEvent);if(a===null){a=t.nativeEvent;var s=new a.constructor(a.type,a);yh=s,a.target.dispatchEvent(s),yh=null}else return n=_e(a),n!==null&&LS(n),t.blockedOn=a,!1;n.shift()}return!0}function BS(t,n,a){Sc(t)&&a.delete(n)}function XR(){Bp=!1,ss!==null&&Sc(ss)&&(ss=null),rs!==null&&Sc(rs)&&(rs=null),os!==null&&Sc(os)&&(os=null),vl.forEach(BS),Sl.forEach(BS)}function yc(t,n){t.blockedOn===n&&(t.blockedOn=null,Bp||(Bp=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,XR)))}var xc=null;function FS(t){xc!==t&&(xc=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){xc===t&&(xc=null);for(var n=0;n<t.length;n+=3){var a=t[n],s=t[n+1],l=t[n+2];if(typeof s!="function"){if(Ip(s||a)===null)continue;break}var c=_e(a);c!==null&&(t.splice(n,3),n-=3,Sd(c,{pending:!0,data:l,method:a.method,action:s},s,l))}}))}function fo(t){function n(N){return yc(N,t)}ss!==null&&yc(ss,t),rs!==null&&yc(rs,t),os!==null&&yc(os,t),vl.forEach(n),Sl.forEach(n);for(var a=0;a<ls.length;a++){var s=ls[a];s.blockedOn===t&&(s.blockedOn=null)}for(;0<ls.length&&(a=ls[0],a.blockedOn===null);)IS(a),a.blockedOn===null&&ls.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(s=0;s<a.length;s+=3){var l=a[s],c=a[s+1],_=l[kt]||null;if(typeof c=="function")_||FS(a);else if(_){var E=null;if(c&&c.hasAttribute("formAction")){if(l=c,_=c[kt]||null)E=_.formAction;else if(Ip(l)!==null)continue}else E=_.action;typeof E=="function"?a[s+1]=E:(a.splice(s,3),s-=3),FS(a)}}}function HS(){function t(c){c.canIntercept&&c.info==="react-transition"&&c.intercept({handler:function(){return new Promise(function(_){return l=_})},focusReset:"manual",scroll:"manual"})}function n(){l!==null&&(l(),l=null),s||setTimeout(a,20)}function a(){if(!s&&!navigation.transition){var c=navigation.currentEntry;c&&c.url!=null&&navigation.navigate(c.url,{state:c.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var s=!1,l=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){s=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),l!==null&&(l(),l=null)}}}function Fp(t){this._internalRoot=t}Mc.prototype.render=Fp.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(r(409));var a=n.current,s=li();US(a,s,t,n,null,null)},Mc.prototype.unmount=Fp.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;US(t.current,2,null,t,null,null),rc(),n[ee]=null}};function Mc(t){this._internalRoot=t}Mc.prototype.unstable_scheduleHydration=function(t){if(t){var n=Et();t={blockedOn:null,target:t,priority:n};for(var a=0;a<ls.length&&n!==0&&n<ls[a].priority;a++);ls.splice(a,0,t),a===0&&IS(t)}};var GS=e.version;if(GS!=="19.3.1")throw Error(r(527,GS,"19.3.1"));qt.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(r(188)):(t=Object.keys(t).join(","),Error(r(268,t)));return t=p(n),t=t!==null?v(t):null,t=t===null?null:t.stateNode,t};var kR={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Mt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Ec=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Ec.isDisabled&&Ec.supportsFiber)try{Me=Ec.inject(kR),$e=Ec}catch{}}return po.createRoot=function(t,n){if(!u(t))throw Error(r(299));var a=!1,s="",l=Dv,c=Uv,_=Nv;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onUncaughtError!==void 0&&(l=n.onUncaughtError),n.onCaughtError!==void 0&&(c=n.onCaughtError),n.onRecoverableError!==void 0&&(_=n.onRecoverableError)),n=wS(t,1,!1,null,null,a,s,null,l,c,_,HS),t[ee]=n.current,mp(t),new Fp(n)},po.hydrateRoot=function(t,n,a){if(!u(t))throw Error(r(299));var s=!1,l="",c=Dv,_=Uv,E=Nv,N=null;return a!=null&&(a.unstable_strictMode===!0&&(s=!0),a.identifierPrefix!==void 0&&(l=a.identifierPrefix),a.onUncaughtError!==void 0&&(c=a.onUncaughtError),a.onCaughtError!==void 0&&(_=a.onCaughtError),a.onRecoverableError!==void 0&&(E=a.onRecoverableError),a.formState!==void 0&&(N=a.formState)),n=wS(t,1,!0,n,a??null,s,l,N,c,_,E,HS),n.context=DS(null),a=n.current,s=li(),s=lt(s),l=qa(s),l.callback=null,Wa(a,l,s),a=s,n.current.lanes=a,Ds(n,a),Ji(n),t[ee]=n.current,mp(t),new Mc(n)},po.version="19.3.1",po}var Zp;function KS(){if(Zp)return Rc.exports;Zp=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),Rc.exports=ZS(),Rc.exports}var QS=KS();const Uc="180",Qs={ROTATE:0,DOLLY:1,PAN:2},Js={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},JS=0,Kp=1,$S=2,Qp=1,ty=2,$i=3,Ta=0,Yn=1,ta=2,ba=0,$s=1,Jp=2,$p=3,tm=4,ey=5,cs=100,ny=101,iy=102,ay=103,sy=104,ry=200,oy=201,ly=202,uy=203,Nc=204,Lc=205,cy=206,fy=207,hy=208,dy=209,py=210,my=211,_y=212,gy=213,vy=214,Oc=0,Pc=1,zc=2,tr=3,Ic=4,Bc=5,Fc=6,Hc=7,em=0,Sy=1,yy=2,Aa=0,xy=1,My=2,Ey=3,Ty=4,by=5,Ay=6,Ry=7,nm=300,er=301,nr=302,Gc=303,Vc=304,xl=306,mo=1e3,fs=1001,Xc=1002,xi=1003,Cy=1004,Ml=1005,Oi=1006,kc=1007,hs=1008,Pi=1009,im=1010,am=1011,_o=1012,Yc=1013,ds=1014,ea=1015,go=1016,qc=1017,Wc=1018,vo=1020,sm=35902,rm=35899,om=1021,lm=1022,Mi=1023,So=1026,yo=1027,um=1028,jc=1029,cm=1030,Zc=1031,Kc=1033,El=33776,Tl=33777,bl=33778,Al=33779,Qc=35840,Jc=35841,$c=35842,tf=35843,ef=36196,nf=37492,af=37496,sf=37808,rf=37809,of=37810,lf=37811,uf=37812,cf=37813,ff=37814,hf=37815,df=37816,pf=37817,mf=37818,_f=37819,gf=37820,vf=37821,Sf=36492,yf=36494,xf=36495,Mf=36283,Ef=36284,Tf=36285,bf=36286,wy=3200,Dy=3201,fm=0,Uy=1,Ra="",qn="srgb",ir="srgb-linear",Rl="linear",He="srgb",ar=7680,hm=519,Ny=512,Ly=513,Oy=514,dm=515,Py=516,zy=517,Iy=518,By=519,pm=35044,mm="300 es",zi=2e3,Cl=2001;class ps{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(i)===-1&&r[e].push(i)}hasEventListener(e,i){const r=this._listeners;return r===void 0?!1:r[e]!==void 0&&r[e].indexOf(i)!==-1}removeEventListener(e,i){const r=this._listeners;if(r===void 0)return;const u=r[e];if(u!==void 0){const f=u.indexOf(i);f!==-1&&u.splice(f,1)}}dispatchEvent(e){const i=this._listeners;if(i===void 0)return;const r=i[e.type];if(r!==void 0){e.target=this;const u=r.slice(0);for(let f=0,h=u.length;f<h;f++)u[f].call(this,e);e.target=null}}}const Nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let _m=1234567;const xo=Math.PI/180,Mo=180/Math.PI;function sr(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Nn[o&255]+Nn[o>>8&255]+Nn[o>>16&255]+Nn[o>>24&255]+"-"+Nn[e&255]+Nn[e>>8&255]+"-"+Nn[e>>16&15|64]+Nn[e>>24&255]+"-"+Nn[i&63|128]+Nn[i>>8&255]+"-"+Nn[i>>16&255]+Nn[i>>24&255]+Nn[r&255]+Nn[r>>8&255]+Nn[r>>16&255]+Nn[r>>24&255]).toLowerCase()}function ve(o,e,i){return Math.max(e,Math.min(i,o))}function Af(o,e){return(o%e+e)%e}function Fy(o,e,i,r,u){return r+(o-e)*(u-r)/(i-e)}function Hy(o,e,i){return o!==e?(i-o)/(e-o):0}function Eo(o,e,i){return(1-i)*o+i*e}function Gy(o,e,i,r){return Eo(o,e,1-Math.exp(-i*r))}function Vy(o,e=1){return e-Math.abs(Af(o,e*2)-e)}function Xy(o,e,i){return o<=e?0:o>=i?1:(o=(o-e)/(i-e),o*o*(3-2*o))}function ky(o,e,i){return o<=e?0:o>=i?1:(o=(o-e)/(i-e),o*o*o*(o*(o*6-15)+10))}function Yy(o,e){return o+Math.floor(Math.random()*(e-o+1))}function qy(o,e){return o+Math.random()*(e-o)}function Wy(o){return o*(.5-Math.random())}function jy(o){o!==void 0&&(_m=o);let e=_m+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Zy(o){return o*xo}function Ky(o){return o*Mo}function Qy(o){return(o&o-1)===0&&o!==0}function Jy(o){return Math.pow(2,Math.ceil(Math.log(o)/Math.LN2))}function $y(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function tx(o,e,i,r,u){const f=Math.cos,h=Math.sin,d=f(i/2),g=h(i/2),p=f((e+r)/2),v=h((e+r)/2),m=f((e-r)/2),y=h((e-r)/2),M=f((r-e)/2),A=h((r-e)/2);switch(u){case"XYX":o.set(d*v,g*m,g*y,d*p);break;case"YZY":o.set(g*y,d*v,g*m,d*p);break;case"ZXZ":o.set(g*m,g*y,d*v,d*p);break;case"XZX":o.set(d*v,g*A,g*M,d*p);break;case"YXY":o.set(g*M,d*v,g*A,d*p);break;case"ZYZ":o.set(g*A,g*M,d*v,d*p);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+u)}}function rr(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function In(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}const gm={DEG2RAD:xo,RAD2DEG:Mo,generateUUID:sr,clamp:ve,euclideanModulo:Af,mapLinear:Fy,inverseLerp:Hy,lerp:Eo,damp:Gy,pingpong:Vy,smoothstep:Xy,smootherstep:ky,randInt:Yy,randFloat:qy,randFloatSpread:Wy,seededRandom:jy,degToRad:Zy,radToDeg:Ky,isPowerOfTwo:Qy,ceilPowerOfTwo:Jy,floorPowerOfTwo:$y,setQuaternionFromProperEuler:tx,normalize:In,denormalize:rr};class ce{constructor(e=0,i=0){ce.prototype.isVector2=!0,this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,r=this.y,u=e.elements;return this.x=u[0]*i+u[3]*r+u[6],this.y=u[1]*i+u[4]*r+u[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=ve(this.x,e.x,i.x),this.y=ve(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=ve(this.x,e,i),this.y=ve(this.y,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(ve(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(e)/i;return Math.acos(ve(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,r=this.y-e.y;return i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const r=Math.cos(i),u=Math.sin(i),f=this.x-e.x,h=this.y-e.y;return this.x=f*r-h*u+e.x,this.y=f*u+h*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ms{constructor(e=0,i=0,r=0,u=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=r,this._w=u}static slerpFlat(e,i,r,u,f,h,d){let g=r[u+0],p=r[u+1],v=r[u+2],m=r[u+3];const y=f[h+0],M=f[h+1],A=f[h+2],C=f[h+3];if(d===0){e[i+0]=g,e[i+1]=p,e[i+2]=v,e[i+3]=m;return}if(d===1){e[i+0]=y,e[i+1]=M,e[i+2]=A,e[i+3]=C;return}if(m!==C||g!==y||p!==M||v!==A){let x=1-d;const S=g*y+p*M+v*A+m*C,L=S>=0?1:-1,P=1-S*S;if(P>Number.EPSILON){const X=Math.sqrt(P),F=Math.atan2(X,S*L);x=Math.sin(x*F)/X,d=Math.sin(d*F)/X}const D=d*L;if(g=g*x+y*D,p=p*x+M*D,v=v*x+A*D,m=m*x+C*D,x===1-d){const X=1/Math.sqrt(g*g+p*p+v*v+m*m);g*=X,p*=X,v*=X,m*=X}}e[i]=g,e[i+1]=p,e[i+2]=v,e[i+3]=m}static multiplyQuaternionsFlat(e,i,r,u,f,h){const d=r[u],g=r[u+1],p=r[u+2],v=r[u+3],m=f[h],y=f[h+1],M=f[h+2],A=f[h+3];return e[i]=d*A+v*m+g*M-p*y,e[i+1]=g*A+v*y+p*m-d*M,e[i+2]=p*A+v*M+d*y-g*m,e[i+3]=v*A-d*m-g*y-p*M,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,r,u){return this._x=e,this._y=i,this._z=r,this._w=u,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const r=e._x,u=e._y,f=e._z,h=e._order,d=Math.cos,g=Math.sin,p=d(r/2),v=d(u/2),m=d(f/2),y=g(r/2),M=g(u/2),A=g(f/2);switch(h){case"XYZ":this._x=y*v*m+p*M*A,this._y=p*M*m-y*v*A,this._z=p*v*A+y*M*m,this._w=p*v*m-y*M*A;break;case"YXZ":this._x=y*v*m+p*M*A,this._y=p*M*m-y*v*A,this._z=p*v*A-y*M*m,this._w=p*v*m+y*M*A;break;case"ZXY":this._x=y*v*m-p*M*A,this._y=p*M*m+y*v*A,this._z=p*v*A+y*M*m,this._w=p*v*m-y*M*A;break;case"ZYX":this._x=y*v*m-p*M*A,this._y=p*M*m+y*v*A,this._z=p*v*A-y*M*m,this._w=p*v*m+y*M*A;break;case"YZX":this._x=y*v*m+p*M*A,this._y=p*M*m+y*v*A,this._z=p*v*A-y*M*m,this._w=p*v*m-y*M*A;break;case"XZY":this._x=y*v*m-p*M*A,this._y=p*M*m-y*v*A,this._z=p*v*A+y*M*m,this._w=p*v*m+y*M*A;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+h)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const r=i/2,u=Math.sin(r);return this._x=e.x*u,this._y=e.y*u,this._z=e.z*u,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,r=i[0],u=i[4],f=i[8],h=i[1],d=i[5],g=i[9],p=i[2],v=i[6],m=i[10],y=r+d+m;if(y>0){const M=.5/Math.sqrt(y+1);this._w=.25/M,this._x=(v-g)*M,this._y=(f-p)*M,this._z=(h-u)*M}else if(r>d&&r>m){const M=2*Math.sqrt(1+r-d-m);this._w=(v-g)/M,this._x=.25*M,this._y=(u+h)/M,this._z=(f+p)/M}else if(d>m){const M=2*Math.sqrt(1+d-r-m);this._w=(f-p)/M,this._x=(u+h)/M,this._y=.25*M,this._z=(g+v)/M}else{const M=2*Math.sqrt(1+m-r-d);this._w=(h-u)/M,this._x=(f+p)/M,this._y=(g+v)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let r=e.dot(i)+1;return r<1e-8?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ve(this.dot(e),-1,1)))}rotateTowards(e,i){const r=this.angleTo(e);if(r===0)return this;const u=Math.min(1,i/r);return this.slerp(e,u),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const r=e._x,u=e._y,f=e._z,h=e._w,d=i._x,g=i._y,p=i._z,v=i._w;return this._x=r*v+h*d+u*p-f*g,this._y=u*v+h*g+f*d-r*p,this._z=f*v+h*p+r*g-u*d,this._w=h*v-r*d-u*g-f*p,this._onChangeCallback(),this}slerp(e,i){if(i===0)return this;if(i===1)return this.copy(e);const r=this._x,u=this._y,f=this._z,h=this._w;let d=h*e._w+r*e._x+u*e._y+f*e._z;if(d<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,d=-d):this.copy(e),d>=1)return this._w=h,this._x=r,this._y=u,this._z=f,this;const g=1-d*d;if(g<=Number.EPSILON){const M=1-i;return this._w=M*h+i*this._w,this._x=M*r+i*this._x,this._y=M*u+i*this._y,this._z=M*f+i*this._z,this.normalize(),this}const p=Math.sqrt(g),v=Math.atan2(p,d),m=Math.sin((1-i)*v)/p,y=Math.sin(i*v)/p;return this._w=h*m+this._w*y,this._x=r*m+this._x*y,this._y=u*m+this._y*y,this._z=f*m+this._z*y,this._onChangeCallback(),this}slerpQuaternions(e,i,r){return this.copy(e).slerp(i,r)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),r=Math.random(),u=Math.sqrt(1-r),f=Math.sqrt(r);return this.set(u*Math.sin(e),u*Math.cos(e),f*Math.sin(i),f*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class tt{constructor(e=0,i=0,r=0){tt.prototype.isVector3=!0,this.x=e,this.y=i,this.z=r}set(e,i,r){return r===void 0&&(r=this.z),this.x=e,this.y=i,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(vm.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(vm.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,r=this.y,u=this.z,f=e.elements;return this.x=f[0]*i+f[3]*r+f[6]*u,this.y=f[1]*i+f[4]*r+f[7]*u,this.z=f[2]*i+f[5]*r+f[8]*u,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,r=this.y,u=this.z,f=e.elements,h=1/(f[3]*i+f[7]*r+f[11]*u+f[15]);return this.x=(f[0]*i+f[4]*r+f[8]*u+f[12])*h,this.y=(f[1]*i+f[5]*r+f[9]*u+f[13])*h,this.z=(f[2]*i+f[6]*r+f[10]*u+f[14])*h,this}applyQuaternion(e){const i=this.x,r=this.y,u=this.z,f=e.x,h=e.y,d=e.z,g=e.w,p=2*(h*u-d*r),v=2*(d*i-f*u),m=2*(f*r-h*i);return this.x=i+g*p+h*m-d*v,this.y=r+g*v+d*p-f*m,this.z=u+g*m+f*v-h*p,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,r=this.y,u=this.z,f=e.elements;return this.x=f[0]*i+f[4]*r+f[8]*u,this.y=f[1]*i+f[5]*r+f[9]*u,this.z=f[2]*i+f[6]*r+f[10]*u,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=ve(this.x,e.x,i.x),this.y=ve(this.y,e.y,i.y),this.z=ve(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=ve(this.x,e,i),this.y=ve(this.y,e,i),this.z=ve(this.z,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(ve(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const r=e.x,u=e.y,f=e.z,h=i.x,d=i.y,g=i.z;return this.x=u*g-f*d,this.y=f*h-r*g,this.z=r*d-u*h,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const r=e.dot(this)/i;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return Rf.copy(this).projectOnVector(e),this.sub(Rf)}reflect(e){return this.sub(Rf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(e)/i;return Math.acos(ve(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,r=this.y-e.y,u=this.z-e.z;return i*i+r*r+u*u}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,r){const u=Math.sin(i)*e;return this.x=u*Math.sin(r),this.y=Math.cos(i)*e,this.z=u*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,r){return this.x=e*Math.sin(i),this.y=r,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),u=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=r,this.z=u,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,r=Math.sqrt(1-i*i);return this.x=r*Math.cos(e),this.y=i,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Rf=new tt,vm=new ms;class pe{constructor(e,i,r,u,f,h,d,g,p){pe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,r,u,f,h,d,g,p)}set(e,i,r,u,f,h,d,g,p){const v=this.elements;return v[0]=e,v[1]=u,v[2]=d,v[3]=i,v[4]=f,v[5]=g,v[6]=r,v[7]=h,v[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(e,i,r){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const r=e.elements,u=i.elements,f=this.elements,h=r[0],d=r[3],g=r[6],p=r[1],v=r[4],m=r[7],y=r[2],M=r[5],A=r[8],C=u[0],x=u[3],S=u[6],L=u[1],P=u[4],D=u[7],X=u[2],F=u[5],I=u[8];return f[0]=h*C+d*L+g*X,f[3]=h*x+d*P+g*F,f[6]=h*S+d*D+g*I,f[1]=p*C+v*L+m*X,f[4]=p*x+v*P+m*F,f[7]=p*S+v*D+m*I,f[2]=y*C+M*L+A*X,f[5]=y*x+M*P+A*F,f[8]=y*S+M*D+A*I,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],r=e[1],u=e[2],f=e[3],h=e[4],d=e[5],g=e[6],p=e[7],v=e[8];return i*h*v-i*d*p-r*f*v+r*d*g+u*f*p-u*h*g}invert(){const e=this.elements,i=e[0],r=e[1],u=e[2],f=e[3],h=e[4],d=e[5],g=e[6],p=e[7],v=e[8],m=v*h-d*p,y=d*g-v*f,M=p*f-h*g,A=i*m+r*y+u*M;if(A===0)return this.set(0,0,0,0,0,0,0,0,0);const C=1/A;return e[0]=m*C,e[1]=(u*p-v*r)*C,e[2]=(d*r-u*h)*C,e[3]=y*C,e[4]=(v*i-u*g)*C,e[5]=(u*f-d*i)*C,e[6]=M*C,e[7]=(r*g-p*i)*C,e[8]=(h*i-r*f)*C,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,r,u,f,h,d){const g=Math.cos(f),p=Math.sin(f);return this.set(r*g,r*p,-r*(g*h+p*d)+h+e,-u*p,u*g,-u*(-p*h+g*d)+d+i,0,0,1),this}scale(e,i){return this.premultiply(Cf.makeScale(e,i)),this}rotate(e){return this.premultiply(Cf.makeRotation(-e)),this}translate(e,i){return this.premultiply(Cf.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,r=e.elements;for(let u=0;u<9;u++)if(i[u]!==r[u])return!1;return!0}fromArray(e,i=0){for(let r=0;r<9;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){const r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Cf=new pe;function Sm(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function wl(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function ex(){const o=wl("canvas");return o.style.display="block",o}const ym={};function To(o){o in ym||(ym[o]=!0,console.warn(o))}function nx(o,e,i){return new Promise(function(r,u){function f(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:u();break;case o.TIMEOUT_EXPIRED:setTimeout(f,i);break;default:r()}}setTimeout(f,i)})}const xm=new pe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Mm=new pe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ix(){const o={enabled:!0,workingColorSpace:ir,spaces:{},convert:function(u,f,h){return this.enabled===!1||f===h||!f||!h||(this.spaces[f].transfer===He&&(u.r=na(u.r),u.g=na(u.g),u.b=na(u.b)),this.spaces[f].primaries!==this.spaces[h].primaries&&(u.applyMatrix3(this.spaces[f].toXYZ),u.applyMatrix3(this.spaces[h].fromXYZ)),this.spaces[h].transfer===He&&(u.r=or(u.r),u.g=or(u.g),u.b=or(u.b))),u},workingToColorSpace:function(u,f){return this.convert(u,this.workingColorSpace,f)},colorSpaceToWorking:function(u,f){return this.convert(u,f,this.workingColorSpace)},getPrimaries:function(u){return this.spaces[u].primaries},getTransfer:function(u){return u===Ra?Rl:this.spaces[u].transfer},getToneMappingMode:function(u){return this.spaces[u].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(u,f=this.workingColorSpace){return u.fromArray(this.spaces[f].luminanceCoefficients)},define:function(u){Object.assign(this.spaces,u)},_getMatrix:function(u,f,h){return u.copy(this.spaces[f].toXYZ).multiply(this.spaces[h].fromXYZ)},_getDrawingBufferColorSpace:function(u){return this.spaces[u].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(u=this.workingColorSpace){return this.spaces[u].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(u,f){return To("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),o.workingToColorSpace(u,f)},toWorkingColorSpace:function(u,f){return To("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),o.colorSpaceToWorking(u,f)}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],r=[.3127,.329];return o.define({[ir]:{primaries:e,whitePoint:r,transfer:Rl,toXYZ:xm,fromXYZ:Mm,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:qn},outputColorSpaceConfig:{drawingBufferColorSpace:qn}},[qn]:{primaries:e,whitePoint:r,transfer:He,toXYZ:xm,fromXYZ:Mm,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:qn}}}),o}const Ce=ix();function na(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function or(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let lr;class ax{static getDataURL(e,i="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let r;if(e instanceof HTMLCanvasElement)r=e;else{lr===void 0&&(lr=wl("canvas")),lr.width=e.width,lr.height=e.height;const u=lr.getContext("2d");e instanceof ImageData?u.putImageData(e,0,0):u.drawImage(e,0,0,e.width,e.height),r=lr}return r.toDataURL(i)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=wl("canvas");i.width=e.width,i.height=e.height;const r=i.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const u=r.getImageData(0,0,e.width,e.height),f=u.data;for(let h=0;h<f.length;h++)f[h]=na(f[h]/255)*255;return r.putImageData(u,0,0),i}else if(e.data){const i=e.data.slice(0);for(let r=0;r<i.length;r++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[r]=Math.floor(na(i[r]/255)*255):i[r]=na(i[r]);return{data:i,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let sx=0;class wf{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:sx++}),this.uuid=sr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const i=this.data;return typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement?e.set(i.videoWidth,i.videoHeight,0):i instanceof VideoFrame?e.set(i.displayHeight,i.displayWidth,0):i!==null?e.set(i.width,i.height,i.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},u=this.data;if(u!==null){let f;if(Array.isArray(u)){f=[];for(let h=0,d=u.length;h<d;h++)u[h].isDataTexture?f.push(Df(u[h].image)):f.push(Df(u[h]))}else f=Df(u);r.url=f}return i||(e.images[this.uuid]=r),r}}function Df(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?ax.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let rx=0;const Uf=new tt;class Bn extends ps{constructor(e=Bn.DEFAULT_IMAGE,i=Bn.DEFAULT_MAPPING,r=fs,u=fs,f=Oi,h=hs,d=Mi,g=Pi,p=Bn.DEFAULT_ANISOTROPY,v=Ra){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:rx++}),this.uuid=sr(),this.name="",this.source=new wf(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=u,this.magFilter=f,this.minFilter=h,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=g,this.offset=new ce(0,0),this.repeat=new ce(1,1),this.center=new ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Uf).x}get height(){return this.source.getSize(Uf).y}get depth(){return this.source.getSize(Uf).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const i in e){const r=e[i];if(r===void 0){console.warn(`THREE.Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const u=this[i];if(u===void 0){console.warn(`THREE.Texture.setValues(): property '${i}' does not exist.`);continue}u&&r&&u.isVector2&&r.isVector2||u&&r&&u.isVector3&&r.isVector3||u&&r&&u.isMatrix3&&r.isMatrix3?u.copy(r):this[i]=r}}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==nm)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case mo:e.x=e.x-Math.floor(e.x);break;case fs:e.x=e.x<0?0:1;break;case Xc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case mo:e.y=e.y-Math.floor(e.y);break;case fs:e.y=e.y<0?0:1;break;case Xc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Bn.DEFAULT_IMAGE=null,Bn.DEFAULT_MAPPING=nm,Bn.DEFAULT_ANISOTROPY=1;class en{constructor(e=0,i=0,r=0,u=1){en.prototype.isVector4=!0,this.x=e,this.y=i,this.z=r,this.w=u}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,r,u){return this.x=e,this.y=i,this.z=r,this.w=u,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,r=this.y,u=this.z,f=this.w,h=e.elements;return this.x=h[0]*i+h[4]*r+h[8]*u+h[12]*f,this.y=h[1]*i+h[5]*r+h[9]*u+h[13]*f,this.z=h[2]*i+h[6]*r+h[10]*u+h[14]*f,this.w=h[3]*i+h[7]*r+h[11]*u+h[15]*f,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,r,u,f;const g=e.elements,p=g[0],v=g[4],m=g[8],y=g[1],M=g[5],A=g[9],C=g[2],x=g[6],S=g[10];if(Math.abs(v-y)<.01&&Math.abs(m-C)<.01&&Math.abs(A-x)<.01){if(Math.abs(v+y)<.1&&Math.abs(m+C)<.1&&Math.abs(A+x)<.1&&Math.abs(p+M+S-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const P=(p+1)/2,D=(M+1)/2,X=(S+1)/2,F=(v+y)/4,I=(m+C)/4,q=(A+x)/4;return P>D&&P>X?P<.01?(r=0,u=.707106781,f=.707106781):(r=Math.sqrt(P),u=F/r,f=I/r):D>X?D<.01?(r=.707106781,u=0,f=.707106781):(u=Math.sqrt(D),r=F/u,f=q/u):X<.01?(r=.707106781,u=.707106781,f=0):(f=Math.sqrt(X),r=I/f,u=q/f),this.set(r,u,f,i),this}let L=Math.sqrt((x-A)*(x-A)+(m-C)*(m-C)+(y-v)*(y-v));return Math.abs(L)<.001&&(L=1),this.x=(x-A)/L,this.y=(m-C)/L,this.z=(y-v)/L,this.w=Math.acos((p+M+S-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=ve(this.x,e.x,i.x),this.y=ve(this.y,e.y,i.y),this.z=ve(this.z,e.z,i.z),this.w=ve(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=ve(this.x,e,i),this.y=ve(this.y,e,i),this.z=ve(this.z,e,i),this.w=ve(this.w,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(ve(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this.w=e.w+(i.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class ox extends ps{constructor(e=1,i=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Oi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},r),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=r.depth,this.scissor=new en(0,0,e,i),this.scissorTest=!1,this.viewport=new en(0,0,e,i);const u={width:e,height:i,depth:r.depth},f=new Bn(u);this.textures=[];const h=r.count;for(let d=0;d<h;d++)this.textures[d]=f.clone(),this.textures[d].isRenderTargetTexture=!0,this.textures[d].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview}_setTextureOptions(e={}){const i={minFilter:Oi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(i.mapping=e.mapping),e.wrapS!==void 0&&(i.wrapS=e.wrapS),e.wrapT!==void 0&&(i.wrapT=e.wrapT),e.wrapR!==void 0&&(i.wrapR=e.wrapR),e.magFilter!==void 0&&(i.magFilter=e.magFilter),e.minFilter!==void 0&&(i.minFilter=e.minFilter),e.format!==void 0&&(i.format=e.format),e.type!==void 0&&(i.type=e.type),e.anisotropy!==void 0&&(i.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(i.colorSpace=e.colorSpace),e.flipY!==void 0&&(i.flipY=e.flipY),e.generateMipmaps!==void 0&&(i.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(i.internalFormat=e.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(i)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,r=1){if(this.width!==e||this.height!==i||this.depth!==r){this.width=e,this.height=i,this.depth=r;for(let u=0,f=this.textures.length;u<f;u++)this.textures[u].image.width=e,this.textures[u].image.height=i,this.textures[u].image.depth=r,this.textures[u].isArrayTexture=this.textures[u].image.depth>1;this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++){this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const u=Object.assign({},e.textures[i].image);this.textures[i].source=new wf(u)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class _s extends ox{constructor(e=1,i=1,r={}){super(e,i,r),this.isWebGLRenderTarget=!0}}class Em extends Bn{constructor(e=null,i=1,r=1,u=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:r,depth:u},this.magFilter=xi,this.minFilter=xi,this.wrapR=fs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class lx extends Bn{constructor(e=null,i=1,r=1,u=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:r,depth:u},this.magFilter=xi,this.minFilter=xi,this.wrapR=fs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ur{constructor(e=new tt(1/0,1/0,1/0),i=new tt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,r=e.length;i<r;i+=3)this.expandByPoint(Ei.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,r=e.count;i<r;i++)this.expandByPoint(Ei.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,r=e.length;i<r;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const r=Ei.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const f=r.getAttribute("position");if(i===!0&&f!==void 0&&e.isInstancedMesh!==!0)for(let h=0,d=f.count;h<d;h++)e.isMesh===!0?e.getVertexPosition(h,Ei):Ei.fromBufferAttribute(f,h),Ei.applyMatrix4(e.matrixWorld),this.expandByPoint(Ei);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Dl.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),Dl.copy(r.boundingBox)),Dl.applyMatrix4(e.matrixWorld),this.union(Dl)}const u=e.children;for(let f=0,h=u.length;f<h;f++)this.expandByObject(u[f],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ei),Ei.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,r;return e.normal.x>0?(i=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),i<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(bo),Ul.subVectors(this.max,bo),cr.subVectors(e.a,bo),fr.subVectors(e.b,bo),hr.subVectors(e.c,bo),Ca.subVectors(fr,cr),wa.subVectors(hr,fr),gs.subVectors(cr,hr);let i=[0,-Ca.z,Ca.y,0,-wa.z,wa.y,0,-gs.z,gs.y,Ca.z,0,-Ca.x,wa.z,0,-wa.x,gs.z,0,-gs.x,-Ca.y,Ca.x,0,-wa.y,wa.x,0,-gs.y,gs.x,0];return!Nf(i,cr,fr,hr,Ul)||(i=[1,0,0,0,1,0,0,0,1],!Nf(i,cr,fr,hr,Ul))?!1:(Nl.crossVectors(Ca,wa),i=[Nl.x,Nl.y,Nl.z],Nf(i,cr,fr,hr,Ul))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ei).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ei).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ia[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ia[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ia[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ia[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ia[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ia[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ia[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ia[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ia),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ia=[new tt,new tt,new tt,new tt,new tt,new tt,new tt,new tt],Ei=new tt,Dl=new ur,cr=new tt,fr=new tt,hr=new tt,Ca=new tt,wa=new tt,gs=new tt,bo=new tt,Ul=new tt,Nl=new tt,vs=new tt;function Nf(o,e,i,r,u){for(let f=0,h=o.length-3;f<=h;f+=3){vs.fromArray(o,f);const d=u.x*Math.abs(vs.x)+u.y*Math.abs(vs.y)+u.z*Math.abs(vs.z),g=e.dot(vs),p=i.dot(vs),v=r.dot(vs);if(Math.max(-Math.max(g,p,v),Math.min(g,p,v))>d)return!1}return!0}const ux=new ur,Ao=new tt,Lf=new tt;class Of{constructor(e=new tt,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const r=this.center;i!==void 0?r.copy(i):ux.setFromPoints(e).getCenter(r);let u=0;for(let f=0,h=e.length;f<h;f++)u=Math.max(u,r.distanceToSquared(e[f]));return this.radius=Math.sqrt(u),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const r=this.center.distanceToSquared(e);return i.copy(e),r>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ao.subVectors(e,this.center);const i=Ao.lengthSq();if(i>this.radius*this.radius){const r=Math.sqrt(i),u=(r-this.radius)*.5;this.center.addScaledVector(Ao,u/r),this.radius+=u}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Lf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ao.copy(e.center).add(Lf)),this.expandByPoint(Ao.copy(e.center).sub(Lf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const aa=new tt,Pf=new tt,Ll=new tt,Da=new tt,zf=new tt,Ol=new tt,If=new tt;class Bf{constructor(e=new tt,i=new tt(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,aa)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const r=i.dot(this.direction);return r<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=aa.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(aa.copy(this.origin).addScaledVector(this.direction,i),aa.distanceToSquared(e))}distanceSqToSegment(e,i,r,u){Pf.copy(e).add(i).multiplyScalar(.5),Ll.copy(i).sub(e).normalize(),Da.copy(this.origin).sub(Pf);const f=e.distanceTo(i)*.5,h=-this.direction.dot(Ll),d=Da.dot(this.direction),g=-Da.dot(Ll),p=Da.lengthSq(),v=Math.abs(1-h*h);let m,y,M,A;if(v>0)if(m=h*g-d,y=h*d-g,A=f*v,m>=0)if(y>=-A)if(y<=A){const C=1/v;m*=C,y*=C,M=m*(m+h*y+2*d)+y*(h*m+y+2*g)+p}else y=f,m=Math.max(0,-(h*y+d)),M=-m*m+y*(y+2*g)+p;else y=-f,m=Math.max(0,-(h*y+d)),M=-m*m+y*(y+2*g)+p;else y<=-A?(m=Math.max(0,-(-h*f+d)),y=m>0?-f:Math.min(Math.max(-f,-g),f),M=-m*m+y*(y+2*g)+p):y<=A?(m=0,y=Math.min(Math.max(-f,-g),f),M=y*(y+2*g)+p):(m=Math.max(0,-(h*f+d)),y=m>0?f:Math.min(Math.max(-f,-g),f),M=-m*m+y*(y+2*g)+p);else y=h>0?-f:f,m=Math.max(0,-(h*y+d)),M=-m*m+y*(y+2*g)+p;return r&&r.copy(this.origin).addScaledVector(this.direction,m),u&&u.copy(Pf).addScaledVector(Ll,y),M}intersectSphere(e,i){aa.subVectors(e.center,this.origin);const r=aa.dot(this.direction),u=aa.dot(aa)-r*r,f=e.radius*e.radius;if(u>f)return null;const h=Math.sqrt(f-u),d=r-h,g=r+h;return g<0?null:d<0?this.at(g,i):this.at(d,i)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/i;return r>=0?r:null}intersectPlane(e,i){const r=this.distanceToPlane(e);return r===null?null:this.at(r,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let r,u,f,h,d,g;const p=1/this.direction.x,v=1/this.direction.y,m=1/this.direction.z,y=this.origin;return p>=0?(r=(e.min.x-y.x)*p,u=(e.max.x-y.x)*p):(r=(e.max.x-y.x)*p,u=(e.min.x-y.x)*p),v>=0?(f=(e.min.y-y.y)*v,h=(e.max.y-y.y)*v):(f=(e.max.y-y.y)*v,h=(e.min.y-y.y)*v),r>h||f>u||((f>r||isNaN(r))&&(r=f),(h<u||isNaN(u))&&(u=h),m>=0?(d=(e.min.z-y.z)*m,g=(e.max.z-y.z)*m):(d=(e.max.z-y.z)*m,g=(e.min.z-y.z)*m),r>g||d>u)||((d>r||r!==r)&&(r=d),(g<u||u!==u)&&(u=g),u<0)?null:this.at(r>=0?r:u,i)}intersectsBox(e){return this.intersectBox(e,aa)!==null}intersectTriangle(e,i,r,u,f){zf.subVectors(i,e),Ol.subVectors(r,e),If.crossVectors(zf,Ol);let h=this.direction.dot(If),d;if(h>0){if(u)return null;d=1}else if(h<0)d=-1,h=-h;else return null;Da.subVectors(this.origin,e);const g=d*this.direction.dot(Ol.crossVectors(Da,Ol));if(g<0)return null;const p=d*this.direction.dot(zf.cross(Da));if(p<0||g+p>h)return null;const v=-d*Da.dot(If);return v<0?null:this.at(v/h,f)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class nn{constructor(e,i,r,u,f,h,d,g,p,v,m,y,M,A,C,x){nn.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,r,u,f,h,d,g,p,v,m,y,M,A,C,x)}set(e,i,r,u,f,h,d,g,p,v,m,y,M,A,C,x){const S=this.elements;return S[0]=e,S[4]=i,S[8]=r,S[12]=u,S[1]=f,S[5]=h,S[9]=d,S[13]=g,S[2]=p,S[6]=v,S[10]=m,S[14]=y,S[3]=M,S[7]=A,S[11]=C,S[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new nn().fromArray(this.elements)}copy(e){const i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(e){const i=this.elements,r=e.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,r){return e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(e,i,r){return this.set(e.x,i.x,r.x,0,e.y,i.y,r.y,0,e.z,i.z,r.z,0,0,0,0,1),this}extractRotation(e){const i=this.elements,r=e.elements,u=1/dr.setFromMatrixColumn(e,0).length(),f=1/dr.setFromMatrixColumn(e,1).length(),h=1/dr.setFromMatrixColumn(e,2).length();return i[0]=r[0]*u,i[1]=r[1]*u,i[2]=r[2]*u,i[3]=0,i[4]=r[4]*f,i[5]=r[5]*f,i[6]=r[6]*f,i[7]=0,i[8]=r[8]*h,i[9]=r[9]*h,i[10]=r[10]*h,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,r=e.x,u=e.y,f=e.z,h=Math.cos(r),d=Math.sin(r),g=Math.cos(u),p=Math.sin(u),v=Math.cos(f),m=Math.sin(f);if(e.order==="XYZ"){const y=h*v,M=h*m,A=d*v,C=d*m;i[0]=g*v,i[4]=-g*m,i[8]=p,i[1]=M+A*p,i[5]=y-C*p,i[9]=-d*g,i[2]=C-y*p,i[6]=A+M*p,i[10]=h*g}else if(e.order==="YXZ"){const y=g*v,M=g*m,A=p*v,C=p*m;i[0]=y+C*d,i[4]=A*d-M,i[8]=h*p,i[1]=h*m,i[5]=h*v,i[9]=-d,i[2]=M*d-A,i[6]=C+y*d,i[10]=h*g}else if(e.order==="ZXY"){const y=g*v,M=g*m,A=p*v,C=p*m;i[0]=y-C*d,i[4]=-h*m,i[8]=A+M*d,i[1]=M+A*d,i[5]=h*v,i[9]=C-y*d,i[2]=-h*p,i[6]=d,i[10]=h*g}else if(e.order==="ZYX"){const y=h*v,M=h*m,A=d*v,C=d*m;i[0]=g*v,i[4]=A*p-M,i[8]=y*p+C,i[1]=g*m,i[5]=C*p+y,i[9]=M*p-A,i[2]=-p,i[6]=d*g,i[10]=h*g}else if(e.order==="YZX"){const y=h*g,M=h*p,A=d*g,C=d*p;i[0]=g*v,i[4]=C-y*m,i[8]=A*m+M,i[1]=m,i[5]=h*v,i[9]=-d*v,i[2]=-p*v,i[6]=M*m+A,i[10]=y-C*m}else if(e.order==="XZY"){const y=h*g,M=h*p,A=d*g,C=d*p;i[0]=g*v,i[4]=-m,i[8]=p*v,i[1]=y*m+C,i[5]=h*v,i[9]=M*m-A,i[2]=A*m-M,i[6]=d*v,i[10]=C*m+y}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(cx,e,fx)}lookAt(e,i,r){const u=this.elements;return $n.subVectors(e,i),$n.lengthSq()===0&&($n.z=1),$n.normalize(),Ua.crossVectors(r,$n),Ua.lengthSq()===0&&(Math.abs(r.z)===1?$n.x+=1e-4:$n.z+=1e-4,$n.normalize(),Ua.crossVectors(r,$n)),Ua.normalize(),Pl.crossVectors($n,Ua),u[0]=Ua.x,u[4]=Pl.x,u[8]=$n.x,u[1]=Ua.y,u[5]=Pl.y,u[9]=$n.y,u[2]=Ua.z,u[6]=Pl.z,u[10]=$n.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const r=e.elements,u=i.elements,f=this.elements,h=r[0],d=r[4],g=r[8],p=r[12],v=r[1],m=r[5],y=r[9],M=r[13],A=r[2],C=r[6],x=r[10],S=r[14],L=r[3],P=r[7],D=r[11],X=r[15],F=u[0],I=u[4],q=u[8],w=u[12],R=u[1],O=u[5],Z=u[9],it=u[13],ct=u[2],rt=u[6],V=u[10],ut=u[14],k=u[3],gt=u[7],vt=u[11],Gt=u[15];return f[0]=h*F+d*R+g*ct+p*k,f[4]=h*I+d*O+g*rt+p*gt,f[8]=h*q+d*Z+g*V+p*vt,f[12]=h*w+d*it+g*ut+p*Gt,f[1]=v*F+m*R+y*ct+M*k,f[5]=v*I+m*O+y*rt+M*gt,f[9]=v*q+m*Z+y*V+M*vt,f[13]=v*w+m*it+y*ut+M*Gt,f[2]=A*F+C*R+x*ct+S*k,f[6]=A*I+C*O+x*rt+S*gt,f[10]=A*q+C*Z+x*V+S*vt,f[14]=A*w+C*it+x*ut+S*Gt,f[3]=L*F+P*R+D*ct+X*k,f[7]=L*I+P*O+D*rt+X*gt,f[11]=L*q+P*Z+D*V+X*vt,f[15]=L*w+P*it+D*ut+X*Gt,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],r=e[4],u=e[8],f=e[12],h=e[1],d=e[5],g=e[9],p=e[13],v=e[2],m=e[6],y=e[10],M=e[14],A=e[3],C=e[7],x=e[11],S=e[15];return A*(+f*g*m-u*p*m-f*d*y+r*p*y+u*d*M-r*g*M)+C*(+i*g*M-i*p*y+f*h*y-u*h*M+u*p*v-f*g*v)+x*(+i*p*m-i*d*M-f*h*m+r*h*M+f*d*v-r*p*v)+S*(-u*d*v-i*g*m+i*d*y+u*h*m-r*h*y+r*g*v)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,r){const u=this.elements;return e.isVector3?(u[12]=e.x,u[13]=e.y,u[14]=e.z):(u[12]=e,u[13]=i,u[14]=r),this}invert(){const e=this.elements,i=e[0],r=e[1],u=e[2],f=e[3],h=e[4],d=e[5],g=e[6],p=e[7],v=e[8],m=e[9],y=e[10],M=e[11],A=e[12],C=e[13],x=e[14],S=e[15],L=m*x*p-C*y*p+C*g*M-d*x*M-m*g*S+d*y*S,P=A*y*p-v*x*p-A*g*M+h*x*M+v*g*S-h*y*S,D=v*C*p-A*m*p+A*d*M-h*C*M-v*d*S+h*m*S,X=A*m*g-v*C*g-A*d*y+h*C*y+v*d*x-h*m*x,F=i*L+r*P+u*D+f*X;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const I=1/F;return e[0]=L*I,e[1]=(C*y*f-m*x*f-C*u*M+r*x*M+m*u*S-r*y*S)*I,e[2]=(d*x*f-C*g*f+C*u*p-r*x*p-d*u*S+r*g*S)*I,e[3]=(m*g*f-d*y*f-m*u*p+r*y*p+d*u*M-r*g*M)*I,e[4]=P*I,e[5]=(v*x*f-A*y*f+A*u*M-i*x*M-v*u*S+i*y*S)*I,e[6]=(A*g*f-h*x*f-A*u*p+i*x*p+h*u*S-i*g*S)*I,e[7]=(h*y*f-v*g*f+v*u*p-i*y*p-h*u*M+i*g*M)*I,e[8]=D*I,e[9]=(A*m*f-v*C*f-A*r*M+i*C*M+v*r*S-i*m*S)*I,e[10]=(h*C*f-A*d*f+A*r*p-i*C*p-h*r*S+i*d*S)*I,e[11]=(v*d*f-h*m*f-v*r*p+i*m*p+h*r*M-i*d*M)*I,e[12]=X*I,e[13]=(v*C*u-A*m*u+A*r*y-i*C*y-v*r*x+i*m*x)*I,e[14]=(A*d*u-h*C*u-A*r*g+i*C*g+h*r*x-i*d*x)*I,e[15]=(h*m*u-v*d*u+v*r*g-i*m*g-h*r*y+i*d*y)*I,this}scale(e){const i=this.elements,r=e.x,u=e.y,f=e.z;return i[0]*=r,i[4]*=u,i[8]*=f,i[1]*=r,i[5]*=u,i[9]*=f,i[2]*=r,i[6]*=u,i[10]*=f,i[3]*=r,i[7]*=u,i[11]*=f,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],u=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,r,u))}makeTranslation(e,i,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const r=Math.cos(i),u=Math.sin(i),f=1-r,h=e.x,d=e.y,g=e.z,p=f*h,v=f*d;return this.set(p*h+r,p*d-u*g,p*g+u*d,0,p*d+u*g,v*d+r,v*g-u*h,0,p*g-u*d,v*g+u*h,f*g*g+r,0,0,0,0,1),this}makeScale(e,i,r){return this.set(e,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,i,r,u,f,h){return this.set(1,r,f,0,e,1,h,0,i,u,1,0,0,0,0,1),this}compose(e,i,r){const u=this.elements,f=i._x,h=i._y,d=i._z,g=i._w,p=f+f,v=h+h,m=d+d,y=f*p,M=f*v,A=f*m,C=h*v,x=h*m,S=d*m,L=g*p,P=g*v,D=g*m,X=r.x,F=r.y,I=r.z;return u[0]=(1-(C+S))*X,u[1]=(M+D)*X,u[2]=(A-P)*X,u[3]=0,u[4]=(M-D)*F,u[5]=(1-(y+S))*F,u[6]=(x+L)*F,u[7]=0,u[8]=(A+P)*I,u[9]=(x-L)*I,u[10]=(1-(y+C))*I,u[11]=0,u[12]=e.x,u[13]=e.y,u[14]=e.z,u[15]=1,this}decompose(e,i,r){const u=this.elements;let f=dr.set(u[0],u[1],u[2]).length();const h=dr.set(u[4],u[5],u[6]).length(),d=dr.set(u[8],u[9],u[10]).length();this.determinant()<0&&(f=-f),e.x=u[12],e.y=u[13],e.z=u[14],Ti.copy(this);const p=1/f,v=1/h,m=1/d;return Ti.elements[0]*=p,Ti.elements[1]*=p,Ti.elements[2]*=p,Ti.elements[4]*=v,Ti.elements[5]*=v,Ti.elements[6]*=v,Ti.elements[8]*=m,Ti.elements[9]*=m,Ti.elements[10]*=m,i.setFromRotationMatrix(Ti),r.x=f,r.y=h,r.z=d,this}makePerspective(e,i,r,u,f,h,d=zi,g=!1){const p=this.elements,v=2*f/(i-e),m=2*f/(r-u),y=(i+e)/(i-e),M=(r+u)/(r-u);let A,C;if(g)A=f/(h-f),C=h*f/(h-f);else if(d===zi)A=-(h+f)/(h-f),C=-2*h*f/(h-f);else if(d===Cl)A=-h/(h-f),C=-h*f/(h-f);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return p[0]=v,p[4]=0,p[8]=y,p[12]=0,p[1]=0,p[5]=m,p[9]=M,p[13]=0,p[2]=0,p[6]=0,p[10]=A,p[14]=C,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,i,r,u,f,h,d=zi,g=!1){const p=this.elements,v=2/(i-e),m=2/(r-u),y=-(i+e)/(i-e),M=-(r+u)/(r-u);let A,C;if(g)A=1/(h-f),C=h/(h-f);else if(d===zi)A=-2/(h-f),C=-(h+f)/(h-f);else if(d===Cl)A=-1/(h-f),C=-f/(h-f);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return p[0]=v,p[4]=0,p[8]=0,p[12]=y,p[1]=0,p[5]=m,p[9]=0,p[13]=M,p[2]=0,p[6]=0,p[10]=A,p[14]=C,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const i=this.elements,r=e.elements;for(let u=0;u<16;u++)if(i[u]!==r[u])return!1;return!0}fromArray(e,i=0){for(let r=0;r<16;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){const r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e[i+9]=r[9],e[i+10]=r[10],e[i+11]=r[11],e[i+12]=r[12],e[i+13]=r[13],e[i+14]=r[14],e[i+15]=r[15],e}}const dr=new tt,Ti=new nn,cx=new tt(0,0,0),fx=new tt(1,1,1),Ua=new tt,Pl=new tt,$n=new tt,Tm=new nn,bm=new ms;class Ii{constructor(e=0,i=0,r=0,u=Ii.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=r,this._order=u}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,r,u=this._order){return this._x=e,this._y=i,this._z=r,this._order=u,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,r=!0){const u=e.elements,f=u[0],h=u[4],d=u[8],g=u[1],p=u[5],v=u[9],m=u[2],y=u[6],M=u[10];switch(i){case"XYZ":this._y=Math.asin(ve(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-v,M),this._z=Math.atan2(-h,f)):(this._x=Math.atan2(y,p),this._z=0);break;case"YXZ":this._x=Math.asin(-ve(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(d,M),this._z=Math.atan2(g,p)):(this._y=Math.atan2(-m,f),this._z=0);break;case"ZXY":this._x=Math.asin(ve(y,-1,1)),Math.abs(y)<.9999999?(this._y=Math.atan2(-m,M),this._z=Math.atan2(-h,p)):(this._y=0,this._z=Math.atan2(g,f));break;case"ZYX":this._y=Math.asin(-ve(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(y,M),this._z=Math.atan2(g,f)):(this._x=0,this._z=Math.atan2(-h,p));break;case"YZX":this._z=Math.asin(ve(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(-v,p),this._y=Math.atan2(-m,f)):(this._x=0,this._y=Math.atan2(d,M));break;case"XZY":this._z=Math.asin(-ve(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(y,p),this._y=Math.atan2(d,f)):(this._x=Math.atan2(-v,M),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,r){return Tm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Tm,i,r)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return bm.setFromEuler(this),this.setFromQuaternion(bm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ii.DEFAULT_ORDER="XYZ";class Ff{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let hx=0;const Am=new tt,pr=new ms,sa=new nn,zl=new tt,Ro=new tt,dx=new tt,px=new ms,Rm=new tt(1,0,0),Cm=new tt(0,1,0),wm=new tt(0,0,1),Dm={type:"added"},mx={type:"removed"},mr={type:"childadded",child:null},Hf={type:"childremoved",child:null};class An extends ps{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hx++}),this.uuid=sr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=An.DEFAULT_UP.clone();const e=new tt,i=new Ii,r=new ms,u=new tt(1,1,1);function f(){r.setFromEuler(i,!1)}function h(){i.setFromQuaternion(r,void 0,!1)}i._onChange(f),r._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:u},modelViewMatrix:{value:new nn},normalMatrix:{value:new pe}}),this.matrix=new nn,this.matrixWorld=new nn,this.matrixAutoUpdate=An.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=An.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ff,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return pr.setFromAxisAngle(e,i),this.quaternion.multiply(pr),this}rotateOnWorldAxis(e,i){return pr.setFromAxisAngle(e,i),this.quaternion.premultiply(pr),this}rotateX(e){return this.rotateOnAxis(Rm,e)}rotateY(e){return this.rotateOnAxis(Cm,e)}rotateZ(e){return this.rotateOnAxis(wm,e)}translateOnAxis(e,i){return Am.copy(e).applyQuaternion(this.quaternion),this.position.add(Am.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(Rm,e)}translateY(e){return this.translateOnAxis(Cm,e)}translateZ(e){return this.translateOnAxis(wm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(sa.copy(this.matrixWorld).invert())}lookAt(e,i,r){e.isVector3?zl.copy(e):zl.set(e,i,r);const u=this.parent;this.updateWorldMatrix(!0,!1),Ro.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?sa.lookAt(Ro,zl,this.up):sa.lookAt(zl,Ro,this.up),this.quaternion.setFromRotationMatrix(sa),u&&(sa.extractRotation(u.matrixWorld),pr.setFromRotationMatrix(sa),this.quaternion.premultiply(pr.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Dm),mr.child=e,this.dispatchEvent(mr),mr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(mx),Hf.child=e,this.dispatchEvent(Hf),Hf.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),sa.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),sa.multiply(e.parent.matrixWorld)),e.applyMatrix4(sa),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Dm),mr.child=e,this.dispatchEvent(mr),mr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let r=0,u=this.children.length;r<u;r++){const h=this.children[r].getObjectByProperty(e,i);if(h!==void 0)return h}}getObjectsByProperty(e,i,r=[]){this[e]===i&&r.push(this);const u=this.children;for(let f=0,h=u.length;f<h;f++)u[f].getObjectsByProperty(e,i,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ro,e,dx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ro,px,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(e){e(this);const i=this.children;for(let r=0,u=i.length;r<u;r++)i[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let r=0,u=i.length;r<u;r++)i[r].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let r=0,u=i.length;r<u;r++)i[r].updateMatrixWorld(e)}updateWorldMatrix(e,i){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const u=this.children;for(let f=0,h=u.length;f<h;f++)u[f].updateWorldMatrix(!1,!0)}}toJSON(e){const i=e===void 0||typeof e=="string",r={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const u={};u.uuid=this.uuid,u.type=this.type,this.name!==""&&(u.name=this.name),this.castShadow===!0&&(u.castShadow=!0),this.receiveShadow===!0&&(u.receiveShadow=!0),this.visible===!1&&(u.visible=!1),this.frustumCulled===!1&&(u.frustumCulled=!1),this.renderOrder!==0&&(u.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(u.userData=this.userData),u.layers=this.layers.mask,u.matrix=this.matrix.toArray(),u.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(u.matrixAutoUpdate=!1),this.isInstancedMesh&&(u.type="InstancedMesh",u.count=this.count,u.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(u.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(u.type="BatchedMesh",u.perObjectFrustumCulled=this.perObjectFrustumCulled,u.sortObjects=this.sortObjects,u.drawRanges=this._drawRanges,u.reservedRanges=this._reservedRanges,u.geometryInfo=this._geometryInfo.map(d=>({...d,boundingBox:d.boundingBox?d.boundingBox.toJSON():void 0,boundingSphere:d.boundingSphere?d.boundingSphere.toJSON():void 0})),u.instanceInfo=this._instanceInfo.map(d=>({...d})),u.availableInstanceIds=this._availableInstanceIds.slice(),u.availableGeometryIds=this._availableGeometryIds.slice(),u.nextIndexStart=this._nextIndexStart,u.nextVertexStart=this._nextVertexStart,u.geometryCount=this._geometryCount,u.maxInstanceCount=this._maxInstanceCount,u.maxVertexCount=this._maxVertexCount,u.maxIndexCount=this._maxIndexCount,u.geometryInitialized=this._geometryInitialized,u.matricesTexture=this._matricesTexture.toJSON(e),u.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(u.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(u.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(u.boundingBox=this.boundingBox.toJSON()));function f(d,g){return d[g.uuid]===void 0&&(d[g.uuid]=g.toJSON(e)),g.uuid}if(this.isScene)this.background&&(this.background.isColor?u.background=this.background.toJSON():this.background.isTexture&&(u.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(u.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){u.geometry=f(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const g=d.shapes;if(Array.isArray(g))for(let p=0,v=g.length;p<v;p++){const m=g[p];f(e.shapes,m)}else f(e.shapes,g)}}if(this.isSkinnedMesh&&(u.bindMode=this.bindMode,u.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(f(e.skeletons,this.skeleton),u.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let g=0,p=this.material.length;g<p;g++)d.push(f(e.materials,this.material[g]));u.material=d}else u.material=f(e.materials,this.material);if(this.children.length>0){u.children=[];for(let d=0;d<this.children.length;d++)u.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){u.animations=[];for(let d=0;d<this.animations.length;d++){const g=this.animations[d];u.animations.push(f(e.animations,g))}}if(i){const d=h(e.geometries),g=h(e.materials),p=h(e.textures),v=h(e.images),m=h(e.shapes),y=h(e.skeletons),M=h(e.animations),A=h(e.nodes);d.length>0&&(r.geometries=d),g.length>0&&(r.materials=g),p.length>0&&(r.textures=p),v.length>0&&(r.images=v),m.length>0&&(r.shapes=m),y.length>0&&(r.skeletons=y),M.length>0&&(r.animations=M),A.length>0&&(r.nodes=A)}return r.object=u,r;function h(d){const g=[];for(const p in d){const v=d[p];delete v.metadata,g.push(v)}return g}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let r=0;r<e.children.length;r++){const u=e.children[r];this.add(u.clone())}return this}}An.DEFAULT_UP=new tt(0,1,0),An.DEFAULT_MATRIX_AUTO_UPDATE=!0,An.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const bi=new tt,ra=new tt,Gf=new tt,oa=new tt,_r=new tt,gr=new tt,Um=new tt,Vf=new tt,Xf=new tt,kf=new tt,Yf=new en,qf=new en,Wf=new en;class Ai{constructor(e=new tt,i=new tt,r=new tt){this.a=e,this.b=i,this.c=r}static getNormal(e,i,r,u){u.subVectors(r,i),bi.subVectors(e,i),u.cross(bi);const f=u.lengthSq();return f>0?u.multiplyScalar(1/Math.sqrt(f)):u.set(0,0,0)}static getBarycoord(e,i,r,u,f){bi.subVectors(u,i),ra.subVectors(r,i),Gf.subVectors(e,i);const h=bi.dot(bi),d=bi.dot(ra),g=bi.dot(Gf),p=ra.dot(ra),v=ra.dot(Gf),m=h*p-d*d;if(m===0)return f.set(0,0,0),null;const y=1/m,M=(p*g-d*v)*y,A=(h*v-d*g)*y;return f.set(1-M-A,A,M)}static containsPoint(e,i,r,u){return this.getBarycoord(e,i,r,u,oa)===null?!1:oa.x>=0&&oa.y>=0&&oa.x+oa.y<=1}static getInterpolation(e,i,r,u,f,h,d,g){return this.getBarycoord(e,i,r,u,oa)===null?(g.x=0,g.y=0,"z"in g&&(g.z=0),"w"in g&&(g.w=0),null):(g.setScalar(0),g.addScaledVector(f,oa.x),g.addScaledVector(h,oa.y),g.addScaledVector(d,oa.z),g)}static getInterpolatedAttribute(e,i,r,u,f,h){return Yf.setScalar(0),qf.setScalar(0),Wf.setScalar(0),Yf.fromBufferAttribute(e,i),qf.fromBufferAttribute(e,r),Wf.fromBufferAttribute(e,u),h.setScalar(0),h.addScaledVector(Yf,f.x),h.addScaledVector(qf,f.y),h.addScaledVector(Wf,f.z),h}static isFrontFacing(e,i,r,u){return bi.subVectors(r,i),ra.subVectors(e,i),bi.cross(ra).dot(u)<0}set(e,i,r){return this.a.copy(e),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(e,i,r,u){return this.a.copy(e[i]),this.b.copy(e[r]),this.c.copy(e[u]),this}setFromAttributeAndIndices(e,i,r,u){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,u),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return bi.subVectors(this.c,this.b),ra.subVectors(this.a,this.b),bi.cross(ra).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ai.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return Ai.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,r,u,f){return Ai.getInterpolation(e,this.a,this.b,this.c,i,r,u,f)}containsPoint(e){return Ai.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ai.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const r=this.a,u=this.b,f=this.c;let h,d;_r.subVectors(u,r),gr.subVectors(f,r),Vf.subVectors(e,r);const g=_r.dot(Vf),p=gr.dot(Vf);if(g<=0&&p<=0)return i.copy(r);Xf.subVectors(e,u);const v=_r.dot(Xf),m=gr.dot(Xf);if(v>=0&&m<=v)return i.copy(u);const y=g*m-v*p;if(y<=0&&g>=0&&v<=0)return h=g/(g-v),i.copy(r).addScaledVector(_r,h);kf.subVectors(e,f);const M=_r.dot(kf),A=gr.dot(kf);if(A>=0&&M<=A)return i.copy(f);const C=M*p-g*A;if(C<=0&&p>=0&&A<=0)return d=p/(p-A),i.copy(r).addScaledVector(gr,d);const x=v*A-M*m;if(x<=0&&m-v>=0&&M-A>=0)return Um.subVectors(f,u),d=(m-v)/(m-v+(M-A)),i.copy(u).addScaledVector(Um,d);const S=1/(x+C+y);return h=C*S,d=y*S,i.copy(r).addScaledVector(_r,h).addScaledVector(gr,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Nm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Na={h:0,s:0,l:0},Il={h:0,s:0,l:0};function jf(o,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(e-o)*6*i:i<1/2?e:i<2/3?o+(e-o)*6*(2/3-i):o}class Re{constructor(e,i,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,r)}set(e,i,r){if(i===void 0&&r===void 0){const u=e;u&&u.isColor?this.copy(u):typeof u=="number"?this.setHex(u):typeof u=="string"&&this.setStyle(u)}else this.setRGB(e,i,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=qn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ce.colorSpaceToWorking(this,i),this}setRGB(e,i,r,u=Ce.workingColorSpace){return this.r=e,this.g=i,this.b=r,Ce.colorSpaceToWorking(this,u),this}setHSL(e,i,r,u=Ce.workingColorSpace){if(e=Af(e,1),i=ve(i,0,1),r=ve(r,0,1),i===0)this.r=this.g=this.b=r;else{const f=r<=.5?r*(1+i):r+i-r*i,h=2*r-f;this.r=jf(h,f,e+1/3),this.g=jf(h,f,e),this.b=jf(h,f,e-1/3)}return Ce.colorSpaceToWorking(this,u),this}setStyle(e,i=qn){function r(f){f!==void 0&&parseFloat(f)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let u;if(u=/^(\w+)\(([^\)]*)\)/.exec(e)){let f;const h=u[1],d=u[2];switch(h){case"rgb":case"rgba":if(f=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(f[4]),this.setRGB(Math.min(255,parseInt(f[1],10))/255,Math.min(255,parseInt(f[2],10))/255,Math.min(255,parseInt(f[3],10))/255,i);if(f=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(f[4]),this.setRGB(Math.min(100,parseInt(f[1],10))/100,Math.min(100,parseInt(f[2],10))/100,Math.min(100,parseInt(f[3],10))/100,i);break;case"hsl":case"hsla":if(f=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(f[4]),this.setHSL(parseFloat(f[1])/360,parseFloat(f[2])/100,parseFloat(f[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(u=/^\#([A-Fa-f\d]+)$/.exec(e)){const f=u[1],h=f.length;if(h===3)return this.setRGB(parseInt(f.charAt(0),16)/15,parseInt(f.charAt(1),16)/15,parseInt(f.charAt(2),16)/15,i);if(h===6)return this.setHex(parseInt(f,16),i);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=qn){const r=Nm[e.toLowerCase()];return r!==void 0?this.setHex(r,i):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=na(e.r),this.g=na(e.g),this.b=na(e.b),this}copyLinearToSRGB(e){return this.r=or(e.r),this.g=or(e.g),this.b=or(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=qn){return Ce.workingToColorSpace(Ln.copy(this),e),Math.round(ve(Ln.r*255,0,255))*65536+Math.round(ve(Ln.g*255,0,255))*256+Math.round(ve(Ln.b*255,0,255))}getHexString(e=qn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=Ce.workingColorSpace){Ce.workingToColorSpace(Ln.copy(this),i);const r=Ln.r,u=Ln.g,f=Ln.b,h=Math.max(r,u,f),d=Math.min(r,u,f);let g,p;const v=(d+h)/2;if(d===h)g=0,p=0;else{const m=h-d;switch(p=v<=.5?m/(h+d):m/(2-h-d),h){case r:g=(u-f)/m+(u<f?6:0);break;case u:g=(f-r)/m+2;break;case f:g=(r-u)/m+4;break}g/=6}return e.h=g,e.s=p,e.l=v,e}getRGB(e,i=Ce.workingColorSpace){return Ce.workingToColorSpace(Ln.copy(this),i),e.r=Ln.r,e.g=Ln.g,e.b=Ln.b,e}getStyle(e=qn){Ce.workingToColorSpace(Ln.copy(this),e);const i=Ln.r,r=Ln.g,u=Ln.b;return e!==qn?`color(${e} ${i.toFixed(3)} ${r.toFixed(3)} ${u.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(r*255)},${Math.round(u*255)})`}offsetHSL(e,i,r){return this.getHSL(Na),this.setHSL(Na.h+e,Na.s+i,Na.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,r){return this.r=e.r+(i.r-e.r)*r,this.g=e.g+(i.g-e.g)*r,this.b=e.b+(i.b-e.b)*r,this}lerpHSL(e,i){this.getHSL(Na),e.getHSL(Il);const r=Eo(Na.h,Il.h,i),u=Eo(Na.s,Il.s,i),f=Eo(Na.l,Il.l,i);return this.setHSL(r,u,f),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,r=this.g,u=this.b,f=e.elements;return this.r=f[0]*i+f[3]*r+f[6]*u,this.g=f[1]*i+f[4]*r+f[7]*u,this.b=f[2]*i+f[5]*r+f[8]*u,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ln=new Re;Re.NAMES=Nm;let _x=0;class Co extends ps{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_x++}),this.uuid=sr(),this.name="",this.type="Material",this.blending=$s,this.side=Ta,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nc,this.blendDst=Lc,this.blendEquation=cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Re(0,0,0),this.blendAlpha=0,this.depthFunc=tr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ar,this.stencilZFail=ar,this.stencilZPass=ar,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const r=e[i];if(r===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}const u=this[i];if(u===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}u&&u.isColor?u.set(r):u&&u.isVector3&&r&&r.isVector3?u.copy(r):this[i]=r}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(r.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(r.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==$s&&(r.blending=this.blending),this.side!==Ta&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==Nc&&(r.blendSrc=this.blendSrc),this.blendDst!==Lc&&(r.blendDst=this.blendDst),this.blendEquation!==cs&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==tr&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==hm&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ar&&(r.stencilFail=this.stencilFail),this.stencilZFail!==ar&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==ar&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function u(f){const h=[];for(const d in f){const g=f[d];delete g.metadata,h.push(g)}return h}if(i){const f=u(e.textures),h=u(e.images);f.length>0&&(r.textures=f),h.length>0&&(r.images=h)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let r=null;if(i!==null){const u=i.length;r=new Array(u);for(let f=0;f!==u;++f)r[f]=i[f].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Lm extends Co{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.combine=em,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const un=new tt,Bl=new ce;let gx=0;class Bi{constructor(e,i,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:gx++}),this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=r,this.usage=pm,this.updateRanges=[],this.gpuType=ea,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,i,r){e*=this.itemSize,r*=i.itemSize;for(let u=0,f=this.itemSize;u<f;u++)this.array[e+u]=i.array[r+u];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,r=this.count;i<r;i++)Bl.fromBufferAttribute(this,i),Bl.applyMatrix3(e),this.setXY(i,Bl.x,Bl.y);else if(this.itemSize===3)for(let i=0,r=this.count;i<r;i++)un.fromBufferAttribute(this,i),un.applyMatrix3(e),this.setXYZ(i,un.x,un.y,un.z);return this}applyMatrix4(e){for(let i=0,r=this.count;i<r;i++)un.fromBufferAttribute(this,i),un.applyMatrix4(e),this.setXYZ(i,un.x,un.y,un.z);return this}applyNormalMatrix(e){for(let i=0,r=this.count;i<r;i++)un.fromBufferAttribute(this,i),un.applyNormalMatrix(e),this.setXYZ(i,un.x,un.y,un.z);return this}transformDirection(e){for(let i=0,r=this.count;i<r;i++)un.fromBufferAttribute(this,i),un.transformDirection(e),this.setXYZ(i,un.x,un.y,un.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let r=this.array[e*this.itemSize+i];return this.normalized&&(r=rr(r,this.array)),r}setComponent(e,i,r){return this.normalized&&(r=In(r,this.array)),this.array[e*this.itemSize+i]=r,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=rr(i,this.array)),i}setX(e,i){return this.normalized&&(i=In(i,this.array)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=rr(i,this.array)),i}setY(e,i){return this.normalized&&(i=In(i,this.array)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=rr(i,this.array)),i}setZ(e,i){return this.normalized&&(i=In(i,this.array)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=rr(i,this.array)),i}setW(e,i){return this.normalized&&(i=In(i,this.array)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,r){return e*=this.itemSize,this.normalized&&(i=In(i,this.array),r=In(r,this.array)),this.array[e+0]=i,this.array[e+1]=r,this}setXYZ(e,i,r,u){return e*=this.itemSize,this.normalized&&(i=In(i,this.array),r=In(r,this.array),u=In(u,this.array)),this.array[e+0]=i,this.array[e+1]=r,this.array[e+2]=u,this}setXYZW(e,i,r,u,f){return e*=this.itemSize,this.normalized&&(i=In(i,this.array),r=In(r,this.array),u=In(u,this.array),f=In(f,this.array)),this.array[e+0]=i,this.array[e+1]=r,this.array[e+2]=u,this.array[e+3]=f,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==pm&&(e.usage=this.usage),e}}class Om extends Bi{constructor(e,i,r){super(new Uint16Array(e),i,r)}}class Pm extends Bi{constructor(e,i,r){super(new Uint32Array(e),i,r)}}class Ss extends Bi{constructor(e,i,r){super(new Float32Array(e),i,r)}}let vx=0;const ci=new nn,Zf=new An,vr=new tt,ti=new ur,wo=new ur,xn=new tt;class ys extends ps{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vx++}),this.uuid=sr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Sm(e)?Pm:Om)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,r=0){this.groups.push({start:e,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const f=new pe().getNormalMatrix(e);r.applyNormalMatrix(f),r.needsUpdate=!0}const u=this.attributes.tangent;return u!==void 0&&(u.transformDirection(e),u.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ci.makeRotationFromQuaternion(e),this.applyMatrix4(ci),this}rotateX(e){return ci.makeRotationX(e),this.applyMatrix4(ci),this}rotateY(e){return ci.makeRotationY(e),this.applyMatrix4(ci),this}rotateZ(e){return ci.makeRotationZ(e),this.applyMatrix4(ci),this}translate(e,i,r){return ci.makeTranslation(e,i,r),this.applyMatrix4(ci),this}scale(e,i,r){return ci.makeScale(e,i,r),this.applyMatrix4(ci),this}lookAt(e){return Zf.lookAt(e),Zf.updateMatrix(),this.applyMatrix4(Zf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vr).negate(),this.translate(vr.x,vr.y,vr.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const r=[];for(let u=0,f=e.length;u<f;u++){const h=e[u];r.push(h.x,h.y,h.z||0)}this.setAttribute("position",new Ss(r,3))}else{const r=Math.min(e.length,i.count);for(let u=0;u<r;u++){const f=e[u];i.setXYZ(u,f.x,f.y,f.z||0)}e.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ur);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new tt(-1/0,-1/0,-1/0),new tt(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let r=0,u=i.length;r<u;r++){const f=i[r];ti.setFromBufferAttribute(f),this.morphTargetsRelative?(xn.addVectors(this.boundingBox.min,ti.min),this.boundingBox.expandByPoint(xn),xn.addVectors(this.boundingBox.max,ti.max),this.boundingBox.expandByPoint(xn)):(this.boundingBox.expandByPoint(ti.min),this.boundingBox.expandByPoint(ti.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Of);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new tt,1/0);return}if(e){const r=this.boundingSphere.center;if(ti.setFromBufferAttribute(e),i)for(let f=0,h=i.length;f<h;f++){const d=i[f];wo.setFromBufferAttribute(d),this.morphTargetsRelative?(xn.addVectors(ti.min,wo.min),ti.expandByPoint(xn),xn.addVectors(ti.max,wo.max),ti.expandByPoint(xn)):(ti.expandByPoint(wo.min),ti.expandByPoint(wo.max))}ti.getCenter(r);let u=0;for(let f=0,h=e.count;f<h;f++)xn.fromBufferAttribute(e,f),u=Math.max(u,r.distanceToSquared(xn));if(i)for(let f=0,h=i.length;f<h;f++){const d=i[f],g=this.morphTargetsRelative;for(let p=0,v=d.count;p<v;p++)xn.fromBufferAttribute(d,p),g&&(vr.fromBufferAttribute(e,p),xn.add(vr)),u=Math.max(u,r.distanceToSquared(xn))}this.boundingSphere.radius=Math.sqrt(u),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=i.position,u=i.normal,f=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Bi(new Float32Array(4*r.count),4));const h=this.getAttribute("tangent"),d=[],g=[];for(let q=0;q<r.count;q++)d[q]=new tt,g[q]=new tt;const p=new tt,v=new tt,m=new tt,y=new ce,M=new ce,A=new ce,C=new tt,x=new tt;function S(q,w,R){p.fromBufferAttribute(r,q),v.fromBufferAttribute(r,w),m.fromBufferAttribute(r,R),y.fromBufferAttribute(f,q),M.fromBufferAttribute(f,w),A.fromBufferAttribute(f,R),v.sub(p),m.sub(p),M.sub(y),A.sub(y);const O=1/(M.x*A.y-A.x*M.y);isFinite(O)&&(C.copy(v).multiplyScalar(A.y).addScaledVector(m,-M.y).multiplyScalar(O),x.copy(m).multiplyScalar(M.x).addScaledVector(v,-A.x).multiplyScalar(O),d[q].add(C),d[w].add(C),d[R].add(C),g[q].add(x),g[w].add(x),g[R].add(x))}let L=this.groups;L.length===0&&(L=[{start:0,count:e.count}]);for(let q=0,w=L.length;q<w;++q){const R=L[q],O=R.start,Z=R.count;for(let it=O,ct=O+Z;it<ct;it+=3)S(e.getX(it+0),e.getX(it+1),e.getX(it+2))}const P=new tt,D=new tt,X=new tt,F=new tt;function I(q){X.fromBufferAttribute(u,q),F.copy(X);const w=d[q];P.copy(w),P.sub(X.multiplyScalar(X.dot(w))).normalize(),D.crossVectors(F,w);const O=D.dot(g[q])<0?-1:1;h.setXYZW(q,P.x,P.y,P.z,O)}for(let q=0,w=L.length;q<w;++q){const R=L[q],O=R.start,Z=R.count;for(let it=O,ct=O+Z;it<ct;it+=3)I(e.getX(it+0)),I(e.getX(it+1)),I(e.getX(it+2))}}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new Bi(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let y=0,M=r.count;y<M;y++)r.setXYZ(y,0,0,0);const u=new tt,f=new tt,h=new tt,d=new tt,g=new tt,p=new tt,v=new tt,m=new tt;if(e)for(let y=0,M=e.count;y<M;y+=3){const A=e.getX(y+0),C=e.getX(y+1),x=e.getX(y+2);u.fromBufferAttribute(i,A),f.fromBufferAttribute(i,C),h.fromBufferAttribute(i,x),v.subVectors(h,f),m.subVectors(u,f),v.cross(m),d.fromBufferAttribute(r,A),g.fromBufferAttribute(r,C),p.fromBufferAttribute(r,x),d.add(v),g.add(v),p.add(v),r.setXYZ(A,d.x,d.y,d.z),r.setXYZ(C,g.x,g.y,g.z),r.setXYZ(x,p.x,p.y,p.z)}else for(let y=0,M=i.count;y<M;y+=3)u.fromBufferAttribute(i,y+0),f.fromBufferAttribute(i,y+1),h.fromBufferAttribute(i,y+2),v.subVectors(h,f),m.subVectors(u,f),v.cross(m),r.setXYZ(y+0,v.x,v.y,v.z),r.setXYZ(y+1,v.x,v.y,v.z),r.setXYZ(y+2,v.x,v.y,v.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,r=e.count;i<r;i++)xn.fromBufferAttribute(e,i),xn.normalize(),e.setXYZ(i,xn.x,xn.y,xn.z)}toNonIndexed(){function e(d,g){const p=d.array,v=d.itemSize,m=d.normalized,y=new p.constructor(g.length*v);let M=0,A=0;for(let C=0,x=g.length;C<x;C++){d.isInterleavedBufferAttribute?M=g[C]*d.data.stride+d.offset:M=g[C]*v;for(let S=0;S<v;S++)y[A++]=p[M++]}return new Bi(y,v,m)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new ys,r=this.index.array,u=this.attributes;for(const d in u){const g=u[d],p=e(g,r);i.setAttribute(d,p)}const f=this.morphAttributes;for(const d in f){const g=[],p=f[d];for(let v=0,m=p.length;v<m;v++){const y=p[v],M=e(y,r);g.push(M)}i.morphAttributes[d]=g}i.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let d=0,g=h.length;d<g;d++){const p=h[d];i.addGroup(p.start,p.count,p.materialIndex)}return i}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const g=this.parameters;for(const p in g)g[p]!==void 0&&(e[p]=g[p]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const r=this.attributes;for(const g in r){const p=r[g];e.data.attributes[g]=p.toJSON(e.data)}const u={};let f=!1;for(const g in this.morphAttributes){const p=this.morphAttributes[g],v=[];for(let m=0,y=p.length;m<y;m++){const M=p[m];v.push(M.toJSON(e.data))}v.length>0&&(u[g]=v,f=!0)}f&&(e.data.morphAttributes=u,e.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(e.data.groups=JSON.parse(JSON.stringify(h)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere=d.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone());const u=e.attributes;for(const p in u){const v=u[p];this.setAttribute(p,v.clone(i))}const f=e.morphAttributes;for(const p in f){const v=[],m=f[p];for(let y=0,M=m.length;y<M;y++)v.push(m[y].clone(i));this.morphAttributes[p]=v}this.morphTargetsRelative=e.morphTargetsRelative;const h=e.groups;for(let p=0,v=h.length;p<v;p++){const m=h[p];this.addGroup(m.start,m.count,m.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const g=e.boundingSphere;return g!==null&&(this.boundingSphere=g.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const zm=new nn,xs=new Bf,Fl=new Of,Im=new tt,Hl=new tt,Gl=new tt,Vl=new tt,Kf=new tt,Xl=new tt,Bm=new tt,kl=new tt;class Fi extends An{constructor(e=new ys,i=new Lm){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const u=i[r[0]];if(u!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,h=u.length;f<h;f++){const d=u[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=f}}}}getVertexPosition(e,i){const r=this.geometry,u=r.attributes.position,f=r.morphAttributes.position,h=r.morphTargetsRelative;i.fromBufferAttribute(u,e);const d=this.morphTargetInfluences;if(f&&d){Xl.set(0,0,0);for(let g=0,p=f.length;g<p;g++){const v=d[g],m=f[g];v!==0&&(Kf.fromBufferAttribute(m,e),h?Xl.addScaledVector(Kf,v):Xl.addScaledVector(Kf.sub(i),v))}i.add(Xl)}return i}raycast(e,i){const r=this.geometry,u=this.material,f=this.matrixWorld;u!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),Fl.copy(r.boundingSphere),Fl.applyMatrix4(f),xs.copy(e.ray).recast(e.near),!(Fl.containsPoint(xs.origin)===!1&&(xs.intersectSphere(Fl,Im)===null||xs.origin.distanceToSquared(Im)>(e.far-e.near)**2))&&(zm.copy(f).invert(),xs.copy(e.ray).applyMatrix4(zm),!(r.boundingBox!==null&&xs.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,i,xs)))}_computeIntersections(e,i,r){let u;const f=this.geometry,h=this.material,d=f.index,g=f.attributes.position,p=f.attributes.uv,v=f.attributes.uv1,m=f.attributes.normal,y=f.groups,M=f.drawRange;if(d!==null)if(Array.isArray(h))for(let A=0,C=y.length;A<C;A++){const x=y[A],S=h[x.materialIndex],L=Math.max(x.start,M.start),P=Math.min(d.count,Math.min(x.start+x.count,M.start+M.count));for(let D=L,X=P;D<X;D+=3){const F=d.getX(D),I=d.getX(D+1),q=d.getX(D+2);u=Yl(this,S,e,r,p,v,m,F,I,q),u&&(u.faceIndex=Math.floor(D/3),u.face.materialIndex=x.materialIndex,i.push(u))}}else{const A=Math.max(0,M.start),C=Math.min(d.count,M.start+M.count);for(let x=A,S=C;x<S;x+=3){const L=d.getX(x),P=d.getX(x+1),D=d.getX(x+2);u=Yl(this,h,e,r,p,v,m,L,P,D),u&&(u.faceIndex=Math.floor(x/3),i.push(u))}}else if(g!==void 0)if(Array.isArray(h))for(let A=0,C=y.length;A<C;A++){const x=y[A],S=h[x.materialIndex],L=Math.max(x.start,M.start),P=Math.min(g.count,Math.min(x.start+x.count,M.start+M.count));for(let D=L,X=P;D<X;D+=3){const F=D,I=D+1,q=D+2;u=Yl(this,S,e,r,p,v,m,F,I,q),u&&(u.faceIndex=Math.floor(D/3),u.face.materialIndex=x.materialIndex,i.push(u))}}else{const A=Math.max(0,M.start),C=Math.min(g.count,M.start+M.count);for(let x=A,S=C;x<S;x+=3){const L=x,P=x+1,D=x+2;u=Yl(this,h,e,r,p,v,m,L,P,D),u&&(u.faceIndex=Math.floor(x/3),i.push(u))}}}}function Sx(o,e,i,r,u,f,h,d){let g;if(e.side===Yn?g=r.intersectTriangle(h,f,u,!0,d):g=r.intersectTriangle(u,f,h,e.side===Ta,d),g===null)return null;kl.copy(d),kl.applyMatrix4(o.matrixWorld);const p=i.ray.origin.distanceTo(kl);return p<i.near||p>i.far?null:{distance:p,point:kl.clone(),object:o}}function Yl(o,e,i,r,u,f,h,d,g,p){o.getVertexPosition(d,Hl),o.getVertexPosition(g,Gl),o.getVertexPosition(p,Vl);const v=Sx(o,e,i,r,Hl,Gl,Vl,Bm);if(v){const m=new tt;Ai.getBarycoord(Bm,Hl,Gl,Vl,m),u&&(v.uv=Ai.getInterpolatedAttribute(u,d,g,p,m,new ce)),f&&(v.uv1=Ai.getInterpolatedAttribute(f,d,g,p,m,new ce)),h&&(v.normal=Ai.getInterpolatedAttribute(h,d,g,p,m,new tt),v.normal.dot(r.direction)>0&&v.normal.multiplyScalar(-1));const y={a:d,b:g,c:p,normal:new tt,materialIndex:0};Ai.getNormal(Hl,Gl,Vl,y.normal),v.face=y,v.barycoord=m}return v}class Sr extends ys{constructor(e=1,i=1,r=1,u=1,f=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:r,widthSegments:u,heightSegments:f,depthSegments:h};const d=this;u=Math.floor(u),f=Math.floor(f),h=Math.floor(h);const g=[],p=[],v=[],m=[];let y=0,M=0;A("z","y","x",-1,-1,r,i,e,h,f,0),A("z","y","x",1,-1,r,i,-e,h,f,1),A("x","z","y",1,1,e,r,i,u,h,2),A("x","z","y",1,-1,e,r,-i,u,h,3),A("x","y","z",1,-1,e,i,r,u,f,4),A("x","y","z",-1,-1,e,i,-r,u,f,5),this.setIndex(g),this.setAttribute("position",new Ss(p,3)),this.setAttribute("normal",new Ss(v,3)),this.setAttribute("uv",new Ss(m,2));function A(C,x,S,L,P,D,X,F,I,q,w){const R=D/I,O=X/q,Z=D/2,it=X/2,ct=F/2,rt=I+1,V=q+1;let ut=0,k=0;const gt=new tt;for(let vt=0;vt<V;vt++){const Gt=vt*O-it;for(let re=0;re<rt;re++){const be=re*R-Z;gt[C]=be*L,gt[x]=Gt*P,gt[S]=ct,p.push(gt.x,gt.y,gt.z),gt[C]=0,gt[x]=0,gt[S]=F>0?1:-1,v.push(gt.x,gt.y,gt.z),m.push(re/I),m.push(1-vt/q),ut+=1}}for(let vt=0;vt<q;vt++)for(let Gt=0;Gt<I;Gt++){const re=y+Gt+rt*vt,be=y+Gt+rt*(vt+1),B=y+(Gt+1)+rt*(vt+1),ft=y+(Gt+1)+rt*vt;g.push(re,be,ft),g.push(be,B,ft),k+=6}d.addGroup(M,k,w),M+=k,y+=ut}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Sr(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function yr(o){const e={};for(const i in o){e[i]={};for(const r in o[i]){const u=o[i][r];u&&(u.isColor||u.isMatrix3||u.isMatrix4||u.isVector2||u.isVector3||u.isVector4||u.isTexture||u.isQuaternion)?u.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][r]=null):e[i][r]=u.clone():Array.isArray(u)?e[i][r]=u.slice():e[i][r]=u}}return e}function Fn(o){const e={};for(let i=0;i<o.length;i++){const r=yr(o[i]);for(const u in r)e[u]=r[u]}return e}function yx(o){const e=[];for(let i=0;i<o.length;i++)e.push(o[i].clone());return e}function Fm(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ce.workingColorSpace}const xx={clone:yr,merge:Fn};var Mx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ex=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class La extends Co{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Mx,this.fragmentShader=Ex,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=yr(e.uniforms),this.uniformsGroups=yx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const u in this.uniforms){const h=this.uniforms[u].value;h&&h.isTexture?i.uniforms[u]={type:"t",value:h.toJSON(e).uuid}:h&&h.isColor?i.uniforms[u]={type:"c",value:h.getHex()}:h&&h.isVector2?i.uniforms[u]={type:"v2",value:h.toArray()}:h&&h.isVector3?i.uniforms[u]={type:"v3",value:h.toArray()}:h&&h.isVector4?i.uniforms[u]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?i.uniforms[u]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?i.uniforms[u]={type:"m4",value:h.toArray()}:i.uniforms[u]={value:h}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const r={};for(const u in this.extensions)this.extensions[u]===!0&&(r[u]=!0);return Object.keys(r).length>0&&(i.extensions=r),i}}class Hm extends An{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new nn,this.projectionMatrix=new nn,this.projectionMatrixInverse=new nn,this.coordinateSystem=zi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,i){super.updateWorldMatrix(e,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Oa=new tt,Gm=new ce,Vm=new ce;class Ri extends Hm{constructor(e=50,i=1,r=.1,u=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=u,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=Mo*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(xo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Mo*2*Math.atan(Math.tan(xo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,r){Oa.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Oa.x,Oa.y).multiplyScalar(-e/Oa.z),Oa.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(Oa.x,Oa.y).multiplyScalar(-e/Oa.z)}getViewSize(e,i){return this.getViewBounds(e,Gm,Vm),i.subVectors(Vm,Gm)}setViewOffset(e,i,r,u,f,h){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=u,this.view.width=f,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(xo*.5*this.fov)/this.zoom,r=2*i,u=this.aspect*r,f=-.5*u;const h=this.view;if(this.view!==null&&this.view.enabled){const g=h.fullWidth,p=h.fullHeight;f+=h.offsetX*u/g,i-=h.offsetY*r/p,u*=h.width/g,r*=h.height/p}const d=this.filmOffset;d!==0&&(f+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(f,f+u,i,i-r,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const xr=-90,Mr=1;class Tx extends An{constructor(e,i,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const u=new Ri(xr,Mr,e,i);u.layers=this.layers,this.add(u);const f=new Ri(xr,Mr,e,i);f.layers=this.layers,this.add(f);const h=new Ri(xr,Mr,e,i);h.layers=this.layers,this.add(h);const d=new Ri(xr,Mr,e,i);d.layers=this.layers,this.add(d);const g=new Ri(xr,Mr,e,i);g.layers=this.layers,this.add(g);const p=new Ri(xr,Mr,e,i);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[r,u,f,h,d,g]=i;for(const p of i)this.remove(p);if(e===zi)r.up.set(0,1,0),r.lookAt(1,0,0),u.up.set(0,1,0),u.lookAt(-1,0,0),f.up.set(0,0,-1),f.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),g.up.set(0,1,0),g.lookAt(0,0,-1);else if(e===Cl)r.up.set(0,-1,0),r.lookAt(-1,0,0),u.up.set(0,-1,0),u.lookAt(1,0,0),f.up.set(0,0,1),f.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),g.up.set(0,-1,0),g.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const p of i)this.add(p),p.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:u}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[f,h,d,g,p,v]=this.children,m=e.getRenderTarget(),y=e.getActiveCubeFace(),M=e.getActiveMipmapLevel(),A=e.xr.enabled;e.xr.enabled=!1;const C=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,u),e.render(i,f),e.setRenderTarget(r,1,u),e.render(i,h),e.setRenderTarget(r,2,u),e.render(i,d),e.setRenderTarget(r,3,u),e.render(i,g),e.setRenderTarget(r,4,u),e.render(i,p),r.texture.generateMipmaps=C,e.setRenderTarget(r,5,u),e.render(i,v),e.setRenderTarget(m,y,M),e.xr.enabled=A,r.texture.needsPMREMUpdate=!0}}class Xm extends Bn{constructor(e=[],i=er,r,u,f,h,d,g,p,v){super(e,i,r,u,f,h,d,g,p,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class bx extends _s{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},u=[r,r,r,r,r,r];this.texture=new Xm(u),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},u=new Sr(5,5,5),f=new La({name:"CubemapFromEquirect",uniforms:yr(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:Yn,blending:ba});f.uniforms.tEquirect.value=i;const h=new Fi(u,f),d=i.minFilter;return i.minFilter===hs&&(i.minFilter=Oi),new Tx(1,10,this).update(e,h),i.minFilter=d,h.geometry.dispose(),h.material.dispose(),this}clear(e,i=!0,r=!0,u=!0){const f=e.getRenderTarget();for(let h=0;h<6;h++)e.setRenderTarget(this,h),e.clear(i,r,u);e.setRenderTarget(f)}}class ql extends An{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Ax={type:"move"};class Qf{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ql,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ql,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new tt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new tt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ql,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new tt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new tt),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const r of e.hand.values())this._getHandJoint(i,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,r){let u=null,f=null,h=null;const d=this._targetRay,g=this._grip,p=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(p&&e.hand){h=!0;for(const C of e.hand.values()){const x=i.getJointPose(C,r),S=this._getHandJoint(p,C);x!==null&&(S.matrix.fromArray(x.transform.matrix),S.matrix.decompose(S.position,S.rotation,S.scale),S.matrixWorldNeedsUpdate=!0,S.jointRadius=x.radius),S.visible=x!==null}const v=p.joints["index-finger-tip"],m=p.joints["thumb-tip"],y=v.position.distanceTo(m.position),M=.02,A=.005;p.inputState.pinching&&y>M+A?(p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!p.inputState.pinching&&y<=M-A&&(p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else g!==null&&e.gripSpace&&(f=i.getPose(e.gripSpace,r),f!==null&&(g.matrix.fromArray(f.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,f.linearVelocity?(g.hasLinearVelocity=!0,g.linearVelocity.copy(f.linearVelocity)):g.hasLinearVelocity=!1,f.angularVelocity?(g.hasAngularVelocity=!0,g.angularVelocity.copy(f.angularVelocity)):g.hasAngularVelocity=!1));d!==null&&(u=i.getPose(e.targetRaySpace,r),u===null&&f!==null&&(u=f),u!==null&&(d.matrix.fromArray(u.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,u.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(u.linearVelocity)):d.hasLinearVelocity=!1,u.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(u.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(Ax)))}return d!==null&&(d.visible=u!==null),g!==null&&(g.visible=f!==null),p!==null&&(p.visible=h!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const r=new ql;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[i.jointName]=r,e.add(r)}return e.joints[i.jointName]}}class Rx extends An{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ii,this.environmentIntensity=1,this.environmentRotation=new Ii,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}const Jf=new tt,Cx=new tt,wx=new pe;class Pa{constructor(e=new tt(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,r,u){return this.normal.set(e,i,r),this.constant=u,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,r){const u=Jf.subVectors(r,i).cross(Cx.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(u,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i){const r=e.delta(Jf),u=this.normal.dot(r);if(u===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const f=-(e.start.dot(this.normal)+this.constant)/u;return f<0||f>1?null:i.copy(e.start).addScaledVector(r,f)}intersectsLine(e){const i=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return i<0&&r>0||r<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const r=i||wx.getNormalMatrix(e),u=this.coplanarPoint(Jf).applyMatrix4(e),f=this.normal.applyMatrix3(r).normalize();return this.constant=-u.dot(f),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ms=new Of,Dx=new ce(.5,.5),Wl=new tt;class $f{constructor(e=new Pa,i=new Pa,r=new Pa,u=new Pa,f=new Pa,h=new Pa){this.planes=[e,i,r,u,f,h]}set(e,i,r,u,f,h){const d=this.planes;return d[0].copy(e),d[1].copy(i),d[2].copy(r),d[3].copy(u),d[4].copy(f),d[5].copy(h),this}copy(e){const i=this.planes;for(let r=0;r<6;r++)i[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,i=zi,r=!1){const u=this.planes,f=e.elements,h=f[0],d=f[1],g=f[2],p=f[3],v=f[4],m=f[5],y=f[6],M=f[7],A=f[8],C=f[9],x=f[10],S=f[11],L=f[12],P=f[13],D=f[14],X=f[15];if(u[0].setComponents(p-h,M-v,S-A,X-L).normalize(),u[1].setComponents(p+h,M+v,S+A,X+L).normalize(),u[2].setComponents(p+d,M+m,S+C,X+P).normalize(),u[3].setComponents(p-d,M-m,S-C,X-P).normalize(),r)u[4].setComponents(g,y,x,D).normalize(),u[5].setComponents(p-g,M-y,S-x,X-D).normalize();else if(u[4].setComponents(p-g,M-y,S-x,X-D).normalize(),i===zi)u[5].setComponents(p+g,M+y,S+x,X+D).normalize();else if(i===Cl)u[5].setComponents(g,y,x,D).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ms.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),Ms.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ms)}intersectsSprite(e){Ms.center.set(0,0,0);const i=Dx.distanceTo(e.center);return Ms.radius=.7071067811865476+i,Ms.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ms)}intersectsSphere(e){const i=this.planes,r=e.center,u=-e.radius;for(let f=0;f<6;f++)if(i[f].distanceToPoint(r)<u)return!1;return!0}intersectsBox(e){const i=this.planes;for(let r=0;r<6;r++){const u=i[r];if(Wl.x=u.normal.x>0?e.max.x:e.min.x,Wl.y=u.normal.y>0?e.max.y:e.min.y,Wl.z=u.normal.z>0?e.max.z:e.min.z,u.distanceToPoint(Wl)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let r=0;r<6;r++)if(i[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Ux extends Bn{constructor(e,i,r,u,f,h,d,g,p){super(e,i,r,u,f,h,d,g,p),this.isCanvasTexture=!0,this.needsUpdate=!0}}class km extends Bn{constructor(e,i,r=ds,u,f,h,d=xi,g=xi,p,v=So,m=1){if(v!==So&&v!==yo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const y={width:e,height:i,depth:m};super(y,u,f,h,d,g,v,r,p),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new wf(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}class Ym extends Bn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class jl extends ys{constructor(e=1,i=1,r=1,u=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:r,heightSegments:u};const f=e/2,h=i/2,d=Math.floor(r),g=Math.floor(u),p=d+1,v=g+1,m=e/d,y=i/g,M=[],A=[],C=[],x=[];for(let S=0;S<v;S++){const L=S*y-h;for(let P=0;P<p;P++){const D=P*m-f;A.push(D,-L,0),C.push(0,0,1),x.push(P/d),x.push(1-S/g)}}for(let S=0;S<g;S++)for(let L=0;L<d;L++){const P=L+p*S,D=L+p*(S+1),X=L+1+p*(S+1),F=L+1+p*S;M.push(P,D,F),M.push(D,X,F)}this.setIndex(M),this.setAttribute("position",new Ss(A,3)),this.setAttribute("normal",new Ss(C,3)),this.setAttribute("uv",new Ss(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new jl(e.width,e.height,e.widthSegments,e.heightSegments)}}class qm extends Co{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fm,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Nx extends Co{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=wy,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Lx extends Co{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Wm extends An{constructor(e,i=1){super(),this.isLight=!0,this.type="Light",this.color=new Re(e),this.intensity=i}dispose(){}copy(e,i){return super.copy(e,i),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const i=super.toJSON(e);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,this.groundColor!==void 0&&(i.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(i.object.distance=this.distance),this.angle!==void 0&&(i.object.angle=this.angle),this.decay!==void 0&&(i.object.decay=this.decay),this.penumbra!==void 0&&(i.object.penumbra=this.penumbra),this.shadow!==void 0&&(i.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(i.object.target=this.target.uuid),i}}class Ox extends Wm{constructor(e,i,r){super(e,r),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(An.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Re(i)}copy(e,i){return super.copy(e,i),this.groundColor.copy(e.groundColor),this}}const th=new nn,jm=new tt,Zm=new tt;class Px{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ce(512,512),this.mapType=Pi,this.map=null,this.mapPass=null,this.matrix=new nn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $f,this._frameExtents=new ce(1,1),this._viewportCount=1,this._viewports=[new en(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const i=this.camera,r=this.matrix;jm.setFromMatrixPosition(e.matrixWorld),i.position.copy(jm),Zm.setFromMatrixPosition(e.target.matrixWorld),i.lookAt(Zm),i.updateMatrixWorld(),th.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(th,i.coordinateSystem,i.reversedDepth),i.reversedDepth?r.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(th)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class eh extends Hm{constructor(e=-1,i=1,r=1,u=-1,f=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=r,this.bottom=u,this.near=f,this.far=h,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,r,u,f,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=u,this.view.width=f,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,u=(this.top+this.bottom)/2;let f=r-e,h=r+e,d=u+i,g=u-i;if(this.view!==null&&this.view.enabled){const p=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;f+=p*this.view.offsetX,h=f+p*this.view.width,d-=v*this.view.offsetY,g=d-v*this.view.height}this.projectionMatrix.makeOrthographic(f,h,d,g,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class zx extends Px{constructor(){super(new eh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ix extends Wm{constructor(e,i){super(e,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(An.DEFAULT_UP),this.updateMatrix(),this.target=new An,this.shadow=new zx}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Bx extends Ri{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const Km=new nn;class Fx{constructor(e,i,r=0,u=1/0){this.ray=new Bf(e,i),this.near=r,this.far=u,this.camera=null,this.layers=new Ff,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,i){this.ray.set(e,i)}setFromCamera(e,i){i.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(i.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(i).sub(this.ray.origin).normalize(),this.camera=i):i.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(i.near+i.far)/(i.near-i.far)).unproject(i),this.ray.direction.set(0,0,-1).transformDirection(i.matrixWorld),this.camera=i):console.error("THREE.Raycaster: Unsupported camera type: "+i.type)}setFromXRController(e){return Km.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Km),this}intersectObject(e,i=!0,r=[]){return nh(e,this,r,i),r.sort(Qm),r}intersectObjects(e,i=!0,r=[]){for(let u=0,f=e.length;u<f;u++)nh(e[u],this,r,i);return r.sort(Qm),r}}function Qm(o,e){return o.distance-e.distance}function nh(o,e,i,r){let u=!0;if(o.layers.test(e.layers)&&o.raycast(e,i)===!1&&(u=!1),u===!0&&r===!0){const f=o.children;for(let h=0,d=f.length;h<d;h++)nh(f[h],e,i,!0)}}class Jm{constructor(e=1,i=0,r=0){this.radius=e,this.phi=i,this.theta=r}set(e,i,r){return this.radius=e,this.phi=i,this.theta=r,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=ve(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,i,r){return this.radius=Math.sqrt(e*e+i*i+r*r),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,r),this.phi=Math.acos(ve(i/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Hx extends ps{constructor(e,i=null){super(),this.object=e,this.domElement=i,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function $m(o,e,i,r){const u=Gx(r);switch(i){case om:return o*e;case um:return o*e/u.components*u.byteLength;case jc:return o*e/u.components*u.byteLength;case cm:return o*e*2/u.components*u.byteLength;case Zc:return o*e*2/u.components*u.byteLength;case lm:return o*e*3/u.components*u.byteLength;case Mi:return o*e*4/u.components*u.byteLength;case Kc:return o*e*4/u.components*u.byteLength;case El:case Tl:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case bl:case Al:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Jc:case tf:return Math.max(o,16)*Math.max(e,8)/4;case Qc:case $c:return Math.max(o,8)*Math.max(e,8)/2;case ef:case nf:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case af:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case sf:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case rf:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case of:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case lf:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case uf:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case cf:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case ff:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case hf:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case df:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case pf:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case mf:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case _f:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case gf:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case vf:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case Sf:case yf:case xf:return Math.ceil(o/4)*Math.ceil(e/4)*16;case Mf:case Ef:return Math.ceil(o/4)*Math.ceil(e/4)*8;case Tf:case bf:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function Gx(o){switch(o){case Pi:case im:return{byteLength:1,components:1};case _o:case am:case go:return{byteLength:2,components:1};case qc:case Wc:return{byteLength:2,components:4};case ds:case Yc:case ea:return{byteLength:4,components:1};case sm:case rm:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Uc}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Uc);function t_(){let o=null,e=!1,i=null,r=null;function u(f,h){i(f,h),r=o.requestAnimationFrame(u)}return{start:function(){e!==!0&&i!==null&&(r=o.requestAnimationFrame(u),e=!0)},stop:function(){o.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(f){i=f},setContext:function(f){o=f}}}function Vx(o){const e=new WeakMap;function i(d,g){const p=d.array,v=d.usage,m=p.byteLength,y=o.createBuffer();o.bindBuffer(g,y),o.bufferData(g,p,v),d.onUploadCallback();let M;if(p instanceof Float32Array)M=o.FLOAT;else if(typeof Float16Array<"u"&&p instanceof Float16Array)M=o.HALF_FLOAT;else if(p instanceof Uint16Array)d.isFloat16BufferAttribute?M=o.HALF_FLOAT:M=o.UNSIGNED_SHORT;else if(p instanceof Int16Array)M=o.SHORT;else if(p instanceof Uint32Array)M=o.UNSIGNED_INT;else if(p instanceof Int32Array)M=o.INT;else if(p instanceof Int8Array)M=o.BYTE;else if(p instanceof Uint8Array)M=o.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)M=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:y,type:M,bytesPerElement:p.BYTES_PER_ELEMENT,version:d.version,size:m}}function r(d,g,p){const v=g.array,m=g.updateRanges;if(o.bindBuffer(p,d),m.length===0)o.bufferSubData(p,0,v);else{m.sort((M,A)=>M.start-A.start);let y=0;for(let M=1;M<m.length;M++){const A=m[y],C=m[M];C.start<=A.start+A.count+1?A.count=Math.max(A.count,C.start+C.count-A.start):(++y,m[y]=C)}m.length=y+1;for(let M=0,A=m.length;M<A;M++){const C=m[M];o.bufferSubData(p,C.start*v.BYTES_PER_ELEMENT,v,C.start,C.count)}g.clearUpdateRanges()}g.onUploadCallback()}function u(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function f(d){d.isInterleavedBufferAttribute&&(d=d.data);const g=e.get(d);g&&(o.deleteBuffer(g.buffer),e.delete(d))}function h(d,g){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const v=e.get(d);(!v||v.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const p=e.get(d);if(p===void 0)e.set(d,i(d,g));else if(p.version<d.version){if(p.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(p.buffer,d,g),p.version=d.version}}return{get:u,remove:f,update:h}}var Xx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,kx=`#ifdef USE_ALPHAHASH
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
#endif`,Yx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,qx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Zx=`#ifdef USE_AOMAP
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
#endif`,Kx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Qx=`#ifdef USE_BATCHING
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
#endif`,Jx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$x=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,tM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,eM=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,nM=`#ifdef USE_IRIDESCENCE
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
#endif`,iM=`#ifdef USE_BUMPMAP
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
#endif`,aM=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,sM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,rM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,oM=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,lM=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,uM=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,cM=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,fM=`#if defined( USE_COLOR_ALPHA )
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
#endif`,hM=`#define PI 3.141592653589793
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
} // validated`,dM=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,pM=`vec3 transformedNormal = objectNormal;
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
#endif`,mM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_M=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,gM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,vM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,SM="gl_FragColor = linearToOutputTexel( gl_FragColor );",yM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,xM=`#ifdef USE_ENVMAP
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
#endif`,MM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,EM=`#ifdef USE_ENVMAP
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
#endif`,TM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bM=`#ifdef USE_ENVMAP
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
#endif`,AM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,RM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,CM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,wM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,DM=`#ifdef USE_GRADIENTMAP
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
}`,UM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,NM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,LM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,OM=`uniform bool receiveShadow;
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
#endif`,PM=`#ifdef USE_ENVMAP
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
#endif`,zM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,IM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,BM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,FM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,HM=`PhysicalMaterial material;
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
#endif`,GM=`struct PhysicalMaterial {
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
}`,VM=`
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
#endif`,XM=`#if defined( RE_IndirectDiffuse )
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
#endif`,kM=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,YM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,WM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ZM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,KM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,QM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,JM=`#if defined( USE_POINTS_UV )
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
#endif`,$M=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,tE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,eE=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,nE=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,iE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,aE=`#ifdef USE_MORPHTARGETS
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
#endif`,sE=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rE=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,oE=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,lE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,uE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cE=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,fE=`#ifdef USE_NORMALMAP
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
#endif`,hE=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,dE=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,pE=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,mE=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_E=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,gE=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,vE=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,SE=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,yE=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,xE=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ME=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,EE=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,TE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,AE=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,RE=`float getShadowMask() {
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
}`,CE=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wE=`#ifdef USE_SKINNING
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
#endif`,DE=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,UE=`#ifdef USE_SKINNING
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
#endif`,NE=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,LE=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,OE=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,PE=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,zE=`#ifdef USE_TRANSMISSION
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
#endif`,IE=`#ifdef USE_TRANSMISSION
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
#endif`,BE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,FE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,HE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,GE=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const me={alphahash_fragment:Xx,alphahash_pars_fragment:kx,alphamap_fragment:Yx,alphamap_pars_fragment:qx,alphatest_fragment:Wx,alphatest_pars_fragment:jx,aomap_fragment:Zx,aomap_pars_fragment:Kx,batching_pars_vertex:Qx,batching_vertex:Jx,begin_vertex:$x,beginnormal_vertex:tM,bsdfs:eM,iridescence_fragment:nM,bumpmap_pars_fragment:iM,clipping_planes_fragment:aM,clipping_planes_pars_fragment:sM,clipping_planes_pars_vertex:rM,clipping_planes_vertex:oM,color_fragment:lM,color_pars_fragment:uM,color_pars_vertex:cM,color_vertex:fM,common:hM,cube_uv_reflection_fragment:dM,defaultnormal_vertex:pM,displacementmap_pars_vertex:mM,displacementmap_vertex:_M,emissivemap_fragment:gM,emissivemap_pars_fragment:vM,colorspace_fragment:SM,colorspace_pars_fragment:yM,envmap_fragment:xM,envmap_common_pars_fragment:MM,envmap_pars_fragment:EM,envmap_pars_vertex:TM,envmap_physical_pars_fragment:PM,envmap_vertex:bM,fog_vertex:AM,fog_pars_vertex:RM,fog_fragment:CM,fog_pars_fragment:wM,gradientmap_pars_fragment:DM,lightmap_pars_fragment:UM,lights_lambert_fragment:NM,lights_lambert_pars_fragment:LM,lights_pars_begin:OM,lights_toon_fragment:zM,lights_toon_pars_fragment:IM,lights_phong_fragment:BM,lights_phong_pars_fragment:FM,lights_physical_fragment:HM,lights_physical_pars_fragment:GM,lights_fragment_begin:VM,lights_fragment_maps:XM,lights_fragment_end:kM,logdepthbuf_fragment:YM,logdepthbuf_pars_fragment:qM,logdepthbuf_pars_vertex:WM,logdepthbuf_vertex:jM,map_fragment:ZM,map_pars_fragment:KM,map_particle_fragment:QM,map_particle_pars_fragment:JM,metalnessmap_fragment:$M,metalnessmap_pars_fragment:tE,morphinstance_vertex:eE,morphcolor_vertex:nE,morphnormal_vertex:iE,morphtarget_pars_vertex:aE,morphtarget_vertex:sE,normal_fragment_begin:rE,normal_fragment_maps:oE,normal_pars_fragment:lE,normal_pars_vertex:uE,normal_vertex:cE,normalmap_pars_fragment:fE,clearcoat_normal_fragment_begin:hE,clearcoat_normal_fragment_maps:dE,clearcoat_pars_fragment:pE,iridescence_pars_fragment:mE,opaque_fragment:_E,packing:gE,premultiplied_alpha_fragment:vE,project_vertex:SE,dithering_fragment:yE,dithering_pars_fragment:xE,roughnessmap_fragment:ME,roughnessmap_pars_fragment:EE,shadowmap_pars_fragment:TE,shadowmap_pars_vertex:bE,shadowmap_vertex:AE,shadowmask_pars_fragment:RE,skinbase_vertex:CE,skinning_pars_vertex:wE,skinning_vertex:DE,skinnormal_vertex:UE,specularmap_fragment:NE,specularmap_pars_fragment:LE,tonemapping_fragment:OE,tonemapping_pars_fragment:PE,transmission_fragment:zE,transmission_pars_fragment:IE,uv_pars_fragment:BE,uv_pars_vertex:FE,uv_vertex:HE,worldpos_vertex:GE,background_vert:`varying vec2 vUv;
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
}`},Ot={common:{diffuse:{value:new Re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pe}},envmap:{envMap:{value:null},envMapRotation:{value:new pe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pe},normalScale:{value:new ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Re(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0},uvTransform:{value:new pe}},sprite:{diffuse:{value:new Re(16777215)},opacity:{value:1},center:{value:new ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}}},Hi={basic:{uniforms:Fn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.fog]),vertexShader:me.meshbasic_vert,fragmentShader:me.meshbasic_frag},lambert:{uniforms:Fn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new Re(0)}}]),vertexShader:me.meshlambert_vert,fragmentShader:me.meshlambert_frag},phong:{uniforms:Fn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new Re(0)},specular:{value:new Re(1118481)},shininess:{value:30}}]),vertexShader:me.meshphong_vert,fragmentShader:me.meshphong_frag},standard:{uniforms:Fn([Ot.common,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.roughnessmap,Ot.metalnessmap,Ot.fog,Ot.lights,{emissive:{value:new Re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag},toon:{uniforms:Fn([Ot.common,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.gradientmap,Ot.fog,Ot.lights,{emissive:{value:new Re(0)}}]),vertexShader:me.meshtoon_vert,fragmentShader:me.meshtoon_frag},matcap:{uniforms:Fn([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,{matcap:{value:null}}]),vertexShader:me.meshmatcap_vert,fragmentShader:me.meshmatcap_frag},points:{uniforms:Fn([Ot.points,Ot.fog]),vertexShader:me.points_vert,fragmentShader:me.points_frag},dashed:{uniforms:Fn([Ot.common,Ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:me.linedashed_vert,fragmentShader:me.linedashed_frag},depth:{uniforms:Fn([Ot.common,Ot.displacementmap]),vertexShader:me.depth_vert,fragmentShader:me.depth_frag},normal:{uniforms:Fn([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,{opacity:{value:1}}]),vertexShader:me.meshnormal_vert,fragmentShader:me.meshnormal_frag},sprite:{uniforms:Fn([Ot.sprite,Ot.fog]),vertexShader:me.sprite_vert,fragmentShader:me.sprite_frag},background:{uniforms:{uvTransform:{value:new pe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:me.background_vert,fragmentShader:me.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new pe}},vertexShader:me.backgroundCube_vert,fragmentShader:me.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:me.cube_vert,fragmentShader:me.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:me.equirect_vert,fragmentShader:me.equirect_frag},distanceRGBA:{uniforms:Fn([Ot.common,Ot.displacementmap,{referencePosition:{value:new tt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:me.distanceRGBA_vert,fragmentShader:me.distanceRGBA_frag},shadow:{uniforms:Fn([Ot.lights,Ot.fog,{color:{value:new Re(0)},opacity:{value:1}}]),vertexShader:me.shadow_vert,fragmentShader:me.shadow_frag}};Hi.physical={uniforms:Fn([Hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pe},clearcoatNormalScale:{value:new ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pe},sheen:{value:0},sheenColor:{value:new Re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pe},transmissionSamplerSize:{value:new ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pe},attenuationDistance:{value:0},attenuationColor:{value:new Re(0)},specularColor:{value:new Re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pe},anisotropyVector:{value:new ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pe}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag};const Zl={r:0,b:0,g:0},Es=new Ii,VE=new nn;function XE(o,e,i,r,u,f,h){const d=new Re(0);let g=f===!0?0:1,p,v,m=null,y=0,M=null;function A(P){let D=P.isScene===!0?P.background:null;return D&&D.isTexture&&(D=(P.backgroundBlurriness>0?i:e).get(D)),D}function C(P){let D=!1;const X=A(P);X===null?S(d,g):X&&X.isColor&&(S(X,1),D=!0);const F=o.xr.getEnvironmentBlendMode();F==="additive"?r.buffers.color.setClear(0,0,0,1,h):F==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,h),(o.autoClear||D)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function x(P,D){const X=A(D);X&&(X.isCubeTexture||X.mapping===xl)?(v===void 0&&(v=new Fi(new Sr(1,1,1),new La({name:"BackgroundCubeMaterial",uniforms:yr(Hi.backgroundCube.uniforms),vertexShader:Hi.backgroundCube.vertexShader,fragmentShader:Hi.backgroundCube.fragmentShader,side:Yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),v.geometry.deleteAttribute("normal"),v.geometry.deleteAttribute("uv"),v.onBeforeRender=function(F,I,q){this.matrixWorld.copyPosition(q.matrixWorld)},Object.defineProperty(v.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),u.update(v)),Es.copy(D.backgroundRotation),Es.x*=-1,Es.y*=-1,Es.z*=-1,X.isCubeTexture&&X.isRenderTargetTexture===!1&&(Es.y*=-1,Es.z*=-1),v.material.uniforms.envMap.value=X,v.material.uniforms.flipEnvMap.value=X.isCubeTexture&&X.isRenderTargetTexture===!1?-1:1,v.material.uniforms.backgroundBlurriness.value=D.backgroundBlurriness,v.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,v.material.uniforms.backgroundRotation.value.setFromMatrix4(VE.makeRotationFromEuler(Es)),v.material.toneMapped=Ce.getTransfer(X.colorSpace)!==He,(m!==X||y!==X.version||M!==o.toneMapping)&&(v.material.needsUpdate=!0,m=X,y=X.version,M=o.toneMapping),v.layers.enableAll(),P.unshift(v,v.geometry,v.material,0,0,null)):X&&X.isTexture&&(p===void 0&&(p=new Fi(new jl(2,2),new La({name:"BackgroundMaterial",uniforms:yr(Hi.background.uniforms),vertexShader:Hi.background.vertexShader,fragmentShader:Hi.background.fragmentShader,side:Ta,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),u.update(p)),p.material.uniforms.t2D.value=X,p.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,p.material.toneMapped=Ce.getTransfer(X.colorSpace)!==He,X.matrixAutoUpdate===!0&&X.updateMatrix(),p.material.uniforms.uvTransform.value.copy(X.matrix),(m!==X||y!==X.version||M!==o.toneMapping)&&(p.material.needsUpdate=!0,m=X,y=X.version,M=o.toneMapping),p.layers.enableAll(),P.unshift(p,p.geometry,p.material,0,0,null))}function S(P,D){P.getRGB(Zl,Fm(o)),r.buffers.color.setClear(Zl.r,Zl.g,Zl.b,D,h)}function L(){v!==void 0&&(v.geometry.dispose(),v.material.dispose(),v=void 0),p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0)}return{getClearColor:function(){return d},setClearColor:function(P,D=1){d.set(P),g=D,S(d,g)},getClearAlpha:function(){return g},setClearAlpha:function(P){g=P,S(d,g)},render:C,addToRenderList:x,dispose:L}}function kE(o,e){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),r={},u=y(null);let f=u,h=!1;function d(R,O,Z,it,ct){let rt=!1;const V=m(it,Z,O);f!==V&&(f=V,p(f.object)),rt=M(R,it,Z,ct),rt&&A(R,it,Z,ct),ct!==null&&e.update(ct,o.ELEMENT_ARRAY_BUFFER),(rt||h)&&(h=!1,D(R,O,Z,it),ct!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(ct).buffer))}function g(){return o.createVertexArray()}function p(R){return o.bindVertexArray(R)}function v(R){return o.deleteVertexArray(R)}function m(R,O,Z){const it=Z.wireframe===!0;let ct=r[R.id];ct===void 0&&(ct={},r[R.id]=ct);let rt=ct[O.id];rt===void 0&&(rt={},ct[O.id]=rt);let V=rt[it];return V===void 0&&(V=y(g()),rt[it]=V),V}function y(R){const O=[],Z=[],it=[];for(let ct=0;ct<i;ct++)O[ct]=0,Z[ct]=0,it[ct]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:Z,attributeDivisors:it,object:R,attributes:{},index:null}}function M(R,O,Z,it){const ct=f.attributes,rt=O.attributes;let V=0;const ut=Z.getAttributes();for(const k in ut)if(ut[k].location>=0){const vt=ct[k];let Gt=rt[k];if(Gt===void 0&&(k==="instanceMatrix"&&R.instanceMatrix&&(Gt=R.instanceMatrix),k==="instanceColor"&&R.instanceColor&&(Gt=R.instanceColor)),vt===void 0||vt.attribute!==Gt||Gt&&vt.data!==Gt.data)return!0;V++}return f.attributesNum!==V||f.index!==it}function A(R,O,Z,it){const ct={},rt=O.attributes;let V=0;const ut=Z.getAttributes();for(const k in ut)if(ut[k].location>=0){let vt=rt[k];vt===void 0&&(k==="instanceMatrix"&&R.instanceMatrix&&(vt=R.instanceMatrix),k==="instanceColor"&&R.instanceColor&&(vt=R.instanceColor));const Gt={};Gt.attribute=vt,vt&&vt.data&&(Gt.data=vt.data),ct[k]=Gt,V++}f.attributes=ct,f.attributesNum=V,f.index=it}function C(){const R=f.newAttributes;for(let O=0,Z=R.length;O<Z;O++)R[O]=0}function x(R){S(R,0)}function S(R,O){const Z=f.newAttributes,it=f.enabledAttributes,ct=f.attributeDivisors;Z[R]=1,it[R]===0&&(o.enableVertexAttribArray(R),it[R]=1),ct[R]!==O&&(o.vertexAttribDivisor(R,O),ct[R]=O)}function L(){const R=f.newAttributes,O=f.enabledAttributes;for(let Z=0,it=O.length;Z<it;Z++)O[Z]!==R[Z]&&(o.disableVertexAttribArray(Z),O[Z]=0)}function P(R,O,Z,it,ct,rt,V){V===!0?o.vertexAttribIPointer(R,O,Z,ct,rt):o.vertexAttribPointer(R,O,Z,it,ct,rt)}function D(R,O,Z,it){C();const ct=it.attributes,rt=Z.getAttributes(),V=O.defaultAttributeValues;for(const ut in rt){const k=rt[ut];if(k.location>=0){let gt=ct[ut];if(gt===void 0&&(ut==="instanceMatrix"&&R.instanceMatrix&&(gt=R.instanceMatrix),ut==="instanceColor"&&R.instanceColor&&(gt=R.instanceColor)),gt!==void 0){const vt=gt.normalized,Gt=gt.itemSize,re=e.get(gt);if(re===void 0)continue;const be=re.buffer,B=re.type,ft=re.bytesPerElement,$=B===o.INT||B===o.UNSIGNED_INT||gt.gpuType===Yc;if(gt.isInterleavedBufferAttribute){const st=gt.data,xt=st.stride,Ut=gt.offset;if(st.isInstancedInterleavedBuffer){for(let At=0;At<k.locationSize;At++)S(k.location+At,st.meshPerAttribute);R.isInstancedMesh!==!0&&it._maxInstanceCount===void 0&&(it._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let At=0;At<k.locationSize;At++)x(k.location+At);o.bindBuffer(o.ARRAY_BUFFER,be);for(let At=0;At<k.locationSize;At++)P(k.location+At,Gt/k.locationSize,B,vt,xt*ft,(Ut+Gt/k.locationSize*At)*ft,$)}else{if(gt.isInstancedBufferAttribute){for(let st=0;st<k.locationSize;st++)S(k.location+st,gt.meshPerAttribute);R.isInstancedMesh!==!0&&it._maxInstanceCount===void 0&&(it._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let st=0;st<k.locationSize;st++)x(k.location+st);o.bindBuffer(o.ARRAY_BUFFER,be);for(let st=0;st<k.locationSize;st++)P(k.location+st,Gt/k.locationSize,B,vt,Gt*ft,Gt/k.locationSize*st*ft,$)}}else if(V!==void 0){const vt=V[ut];if(vt!==void 0)switch(vt.length){case 2:o.vertexAttrib2fv(k.location,vt);break;case 3:o.vertexAttrib3fv(k.location,vt);break;case 4:o.vertexAttrib4fv(k.location,vt);break;default:o.vertexAttrib1fv(k.location,vt)}}}}L()}function X(){q();for(const R in r){const O=r[R];for(const Z in O){const it=O[Z];for(const ct in it)v(it[ct].object),delete it[ct];delete O[Z]}delete r[R]}}function F(R){if(r[R.id]===void 0)return;const O=r[R.id];for(const Z in O){const it=O[Z];for(const ct in it)v(it[ct].object),delete it[ct];delete O[Z]}delete r[R.id]}function I(R){for(const O in r){const Z=r[O];if(Z[R.id]===void 0)continue;const it=Z[R.id];for(const ct in it)v(it[ct].object),delete it[ct];delete Z[R.id]}}function q(){w(),h=!0,f!==u&&(f=u,p(f.object))}function w(){u.geometry=null,u.program=null,u.wireframe=!1}return{setup:d,reset:q,resetDefaultState:w,dispose:X,releaseStatesOfGeometry:F,releaseStatesOfProgram:I,initAttributes:C,enableAttribute:x,disableUnusedAttributes:L}}function YE(o,e,i){let r;function u(p){r=p}function f(p,v){o.drawArrays(r,p,v),i.update(v,r,1)}function h(p,v,m){m!==0&&(o.drawArraysInstanced(r,p,v,m),i.update(v,r,m))}function d(p,v,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,p,0,v,0,m);let M=0;for(let A=0;A<m;A++)M+=v[A];i.update(M,r,1)}function g(p,v,m,y){if(m===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let A=0;A<p.length;A++)h(p[A],v[A],y[A]);else{M.multiDrawArraysInstancedWEBGL(r,p,0,v,0,y,0,m);let A=0;for(let C=0;C<m;C++)A+=v[C]*y[C];i.update(A,r,1)}}this.setMode=u,this.render=f,this.renderInstances=h,this.renderMultiDraw=d,this.renderMultiDrawInstances=g}function qE(o,e,i,r){let u;function f(){if(u!==void 0)return u;if(e.has("EXT_texture_filter_anisotropic")===!0){const I=e.get("EXT_texture_filter_anisotropic");u=o.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else u=0;return u}function h(I){return!(I!==Mi&&r.convert(I)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(I){const q=I===go&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(I!==Pi&&r.convert(I)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==ea&&!q)}function g(I){if(I==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let p=i.precision!==void 0?i.precision:"highp";const v=g(p);v!==p&&(console.warn("THREE.WebGLRenderer:",p,"not supported, using",v,"instead."),p=v);const m=i.logarithmicDepthBuffer===!0,y=i.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),M=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),A=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),C=o.getParameter(o.MAX_TEXTURE_SIZE),x=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),S=o.getParameter(o.MAX_VERTEX_ATTRIBS),L=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),P=o.getParameter(o.MAX_VARYING_VECTORS),D=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),X=A>0,F=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:f,getMaxPrecision:g,textureFormatReadable:h,textureTypeReadable:d,precision:p,logarithmicDepthBuffer:m,reversedDepthBuffer:y,maxTextures:M,maxVertexTextures:A,maxTextureSize:C,maxCubemapSize:x,maxAttributes:S,maxVertexUniforms:L,maxVaryings:P,maxFragmentUniforms:D,vertexTextures:X,maxSamples:F}}function WE(o){const e=this;let i=null,r=0,u=!1,f=!1;const h=new Pa,d=new pe,g={value:null,needsUpdate:!1};this.uniform=g,this.numPlanes=0,this.numIntersection=0,this.init=function(m,y){const M=m.length!==0||y||r!==0||u;return u=y,r=m.length,M},this.beginShadows=function(){f=!0,v(null)},this.endShadows=function(){f=!1},this.setGlobalState=function(m,y){i=v(m,y,0)},this.setState=function(m,y,M){const A=m.clippingPlanes,C=m.clipIntersection,x=m.clipShadows,S=o.get(m);if(!u||A===null||A.length===0||f&&!x)f?v(null):p();else{const L=f?0:r,P=L*4;let D=S.clippingState||null;g.value=D,D=v(A,y,P,M);for(let X=0;X!==P;++X)D[X]=i[X];S.clippingState=D,this.numIntersection=C?this.numPlanes:0,this.numPlanes+=L}};function p(){g.value!==i&&(g.value=i,g.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function v(m,y,M,A){const C=m!==null?m.length:0;let x=null;if(C!==0){if(x=g.value,A!==!0||x===null){const S=M+C*4,L=y.matrixWorldInverse;d.getNormalMatrix(L),(x===null||x.length<S)&&(x=new Float32Array(S));for(let P=0,D=M;P!==C;++P,D+=4)h.copy(m[P]).applyMatrix4(L,d),h.normal.toArray(x,D),x[D+3]=h.constant}g.value=x,g.needsUpdate=!0}return e.numPlanes=C,e.numIntersection=0,x}}function jE(o){let e=new WeakMap;function i(h,d){return d===Gc?h.mapping=er:d===Vc&&(h.mapping=nr),h}function r(h){if(h&&h.isTexture){const d=h.mapping;if(d===Gc||d===Vc)if(e.has(h)){const g=e.get(h).texture;return i(g,h.mapping)}else{const g=h.image;if(g&&g.height>0){const p=new bx(g.height);return p.fromEquirectangularTexture(o,h),e.set(h,p),h.addEventListener("dispose",u),i(p.texture,h.mapping)}else return null}}return h}function u(h){const d=h.target;d.removeEventListener("dispose",u);const g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function f(){e=new WeakMap}return{get:r,dispose:f}}const Er=4,e_=[.125,.215,.35,.446,.526,.582],Ts=20,ih=new eh,n_=new Re;let ah=null,sh=0,rh=0,oh=!1;const bs=(1+Math.sqrt(5))/2,Tr=1/bs,i_=[new tt(-bs,Tr,0),new tt(bs,Tr,0),new tt(-Tr,0,bs),new tt(Tr,0,bs),new tt(0,bs,-Tr),new tt(0,bs,Tr),new tt(-1,1,-1),new tt(1,1,-1),new tt(-1,1,1),new tt(1,1,1)],ZE=new tt;class a_{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,i=0,r=.1,u=100,f={}){const{size:h=256,position:d=ZE}=f;ah=this._renderer.getRenderTarget(),sh=this._renderer.getActiveCubeFace(),rh=this._renderer.getActiveMipmapLevel(),oh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(h);const g=this._allocateTargets();return g.depthBuffer=!0,this._sceneToCubeUV(e,r,u,g,d),i>0&&this._blur(g,0,0,i),this._applyPMREM(g),this._cleanup(g),g}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=o_(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=r_(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ah,sh,rh),this._renderer.xr.enabled=oh,e.scissorTest=!1,Kl(e,0,0,e.width,e.height)}_fromTexture(e,i){e.mapping===er||e.mapping===nr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ah=this._renderer.getRenderTarget(),sh=this._renderer.getActiveCubeFace(),rh=this._renderer.getActiveMipmapLevel(),oh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=i||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,r={magFilter:Oi,minFilter:Oi,generateMipmaps:!1,type:go,format:Mi,colorSpace:ir,depthBuffer:!1},u=s_(e,i,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=s_(e,i,r);const{_lodMax:f}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=KE(f)),this._blurMaterial=QE(f,e,i)}return u}_compileMaterial(e){const i=new Fi(this._lodPlanes[0],e);this._renderer.compile(i,ih)}_sceneToCubeUV(e,i,r,u,f){const g=new Ri(90,1,i,r),p=[1,-1,1,1,1,1],v=[1,1,1,-1,-1,-1],m=this._renderer,y=m.autoClear,M=m.toneMapping;m.getClearColor(n_),m.toneMapping=Aa,m.autoClear=!1,m.state.buffers.depth.getReversed()&&(m.setRenderTarget(u),m.clearDepth(),m.setRenderTarget(null));const C=new Lm({name:"PMREM.Background",side:Yn,depthWrite:!1,depthTest:!1}),x=new Fi(new Sr,C);let S=!1;const L=e.background;L?L.isColor&&(C.color.copy(L),e.background=null,S=!0):(C.color.copy(n_),S=!0);for(let P=0;P<6;P++){const D=P%3;D===0?(g.up.set(0,p[P],0),g.position.set(f.x,f.y,f.z),g.lookAt(f.x+v[P],f.y,f.z)):D===1?(g.up.set(0,0,p[P]),g.position.set(f.x,f.y,f.z),g.lookAt(f.x,f.y+v[P],f.z)):(g.up.set(0,p[P],0),g.position.set(f.x,f.y,f.z),g.lookAt(f.x,f.y,f.z+v[P]));const X=this._cubeSize;Kl(u,D*X,P>2?X:0,X,X),m.setRenderTarget(u),S&&m.render(x,g),m.render(e,g)}x.geometry.dispose(),x.material.dispose(),m.toneMapping=M,m.autoClear=y,e.background=L}_textureToCubeUV(e,i){const r=this._renderer,u=e.mapping===er||e.mapping===nr;u?(this._cubemapMaterial===null&&(this._cubemapMaterial=o_()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=r_());const f=u?this._cubemapMaterial:this._equirectMaterial,h=new Fi(this._lodPlanes[0],f),d=f.uniforms;d.envMap.value=e;const g=this._cubeSize;Kl(i,0,0,3*g,2*g),r.setRenderTarget(i),r.render(h,ih)}_applyPMREM(e){const i=this._renderer,r=i.autoClear;i.autoClear=!1;const u=this._lodPlanes.length;for(let f=1;f<u;f++){const h=Math.sqrt(this._sigmas[f]*this._sigmas[f]-this._sigmas[f-1]*this._sigmas[f-1]),d=i_[(u-f-1)%i_.length];this._blur(e,f-1,f,h,d)}i.autoClear=r}_blur(e,i,r,u,f){const h=this._pingPongRenderTarget;this._halfBlur(e,h,i,r,u,"latitudinal",f),this._halfBlur(h,e,r,r,u,"longitudinal",f)}_halfBlur(e,i,r,u,f,h,d){const g=this._renderer,p=this._blurMaterial;h!=="latitudinal"&&h!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const v=3,m=new Fi(this._lodPlanes[u],p),y=p.uniforms,M=this._sizeLods[r]-1,A=isFinite(f)?Math.PI/(2*M):2*Math.PI/(2*Ts-1),C=f/A,x=isFinite(f)?1+Math.floor(v*C):Ts;x>Ts&&console.warn(`sigmaRadians, ${f}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${Ts}`);const S=[];let L=0;for(let I=0;I<Ts;++I){const q=I/C,w=Math.exp(-q*q/2);S.push(w),I===0?L+=w:I<x&&(L+=2*w)}for(let I=0;I<S.length;I++)S[I]=S[I]/L;y.envMap.value=e.texture,y.samples.value=x,y.weights.value=S,y.latitudinal.value=h==="latitudinal",d&&(y.poleAxis.value=d);const{_lodMax:P}=this;y.dTheta.value=A,y.mipInt.value=P-r;const D=this._sizeLods[u],X=3*D*(u>P-Er?u-P+Er:0),F=4*(this._cubeSize-D);Kl(i,X,F,3*D,2*D),g.setRenderTarget(i),g.render(m,ih)}}function KE(o){const e=[],i=[],r=[];let u=o;const f=o-Er+1+e_.length;for(let h=0;h<f;h++){const d=Math.pow(2,u);i.push(d);let g=1/d;h>o-Er?g=e_[h-o+Er-1]:h===0&&(g=0),r.push(g);const p=1/(d-2),v=-p,m=1+p,y=[v,v,m,v,m,m,v,v,m,m,v,m],M=6,A=6,C=3,x=2,S=1,L=new Float32Array(C*A*M),P=new Float32Array(x*A*M),D=new Float32Array(S*A*M);for(let F=0;F<M;F++){const I=F%3*2/3-1,q=F>2?0:-1,w=[I,q,0,I+2/3,q,0,I+2/3,q+1,0,I,q,0,I+2/3,q+1,0,I,q+1,0];L.set(w,C*A*F),P.set(y,x*A*F);const R=[F,F,F,F,F,F];D.set(R,S*A*F)}const X=new ys;X.setAttribute("position",new Bi(L,C)),X.setAttribute("uv",new Bi(P,x)),X.setAttribute("faceIndex",new Bi(D,S)),e.push(X),u>Er&&u--}return{lodPlanes:e,sizeLods:i,sigmas:r}}function s_(o,e,i){const r=new _s(o,e,i);return r.texture.mapping=xl,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function Kl(o,e,i,r,u){o.viewport.set(e,i,r,u),o.scissor.set(e,i,r,u)}function QE(o,e,i){const r=new Float32Array(Ts),u=new tt(0,1,0);return new La({name:"SphericalGaussianBlur",defines:{n:Ts,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:u}},vertexShader:lh(),fragmentShader:`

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
		`,blending:ba,depthTest:!1,depthWrite:!1})}function r_(){return new La({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:lh(),fragmentShader:`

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
		`,blending:ba,depthTest:!1,depthWrite:!1})}function o_(){return new La({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:lh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ba,depthTest:!1,depthWrite:!1})}function lh(){return`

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
	`}function JE(o){let e=new WeakMap,i=null;function r(d){if(d&&d.isTexture){const g=d.mapping,p=g===Gc||g===Vc,v=g===er||g===nr;if(p||v){let m=e.get(d);const y=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==y)return i===null&&(i=new a_(o)),m=p?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{const M=d.image;return p&&M&&M.height>0||v&&M&&u(M)?(i===null&&(i=new a_(o)),m=p?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",f),m.texture):null}}}return d}function u(d){let g=0;const p=6;for(let v=0;v<p;v++)d[v]!==void 0&&g++;return g===p}function f(d){const g=d.target;g.removeEventListener("dispose",f);const p=e.get(g);p!==void 0&&(e.delete(g),p.dispose())}function h(){e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:h}}function $E(o){const e={};function i(r){if(e[r]!==void 0)return e[r];let u;switch(r){case"WEBGL_depth_texture":u=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":u=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":u=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":u=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:u=o.getExtension(r)}return e[r]=u,u}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){const u=i(r);return u===null&&To("THREE.WebGLRenderer: "+r+" extension not supported."),u}}}function tT(o,e,i,r){const u={},f=new WeakMap;function h(m){const y=m.target;y.index!==null&&e.remove(y.index);for(const A in y.attributes)e.remove(y.attributes[A]);y.removeEventListener("dispose",h),delete u[y.id];const M=f.get(y);M&&(e.remove(M),f.delete(y)),r.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,i.memory.geometries--}function d(m,y){return u[y.id]===!0||(y.addEventListener("dispose",h),u[y.id]=!0,i.memory.geometries++),y}function g(m){const y=m.attributes;for(const M in y)e.update(y[M],o.ARRAY_BUFFER)}function p(m){const y=[],M=m.index,A=m.attributes.position;let C=0;if(M!==null){const L=M.array;C=M.version;for(let P=0,D=L.length;P<D;P+=3){const X=L[P+0],F=L[P+1],I=L[P+2];y.push(X,F,F,I,I,X)}}else if(A!==void 0){const L=A.array;C=A.version;for(let P=0,D=L.length/3-1;P<D;P+=3){const X=P+0,F=P+1,I=P+2;y.push(X,F,F,I,I,X)}}else return;const x=new(Sm(y)?Pm:Om)(y,1);x.version=C;const S=f.get(m);S&&e.remove(S),f.set(m,x)}function v(m){const y=f.get(m);if(y){const M=m.index;M!==null&&y.version<M.version&&p(m)}else p(m);return f.get(m)}return{get:d,update:g,getWireframeAttribute:v}}function eT(o,e,i){let r;function u(y){r=y}let f,h;function d(y){f=y.type,h=y.bytesPerElement}function g(y,M){o.drawElements(r,M,f,y*h),i.update(M,r,1)}function p(y,M,A){A!==0&&(o.drawElementsInstanced(r,M,f,y*h,A),i.update(M,r,A))}function v(y,M,A){if(A===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,M,0,f,y,0,A);let x=0;for(let S=0;S<A;S++)x+=M[S];i.update(x,r,1)}function m(y,M,A,C){if(A===0)return;const x=e.get("WEBGL_multi_draw");if(x===null)for(let S=0;S<y.length;S++)p(y[S]/h,M[S],C[S]);else{x.multiDrawElementsInstancedWEBGL(r,M,0,f,y,0,C,0,A);let S=0;for(let L=0;L<A;L++)S+=M[L]*C[L];i.update(S,r,1)}}this.setMode=u,this.setIndex=d,this.render=g,this.renderInstances=p,this.renderMultiDraw=v,this.renderMultiDrawInstances=m}function nT(o){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(f,h,d){switch(i.calls++,h){case o.TRIANGLES:i.triangles+=d*(f/3);break;case o.LINES:i.lines+=d*(f/2);break;case o.LINE_STRIP:i.lines+=d*(f-1);break;case o.LINE_LOOP:i.lines+=d*f;break;case o.POINTS:i.points+=d*f;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",h);break}}function u(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:u,update:r}}function iT(o,e,i){const r=new WeakMap,u=new en;function f(h,d,g){const p=h.morphTargetInfluences,v=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,m=v!==void 0?v.length:0;let y=r.get(d);if(y===void 0||y.count!==m){let w=function(){I.dispose(),r.delete(d),d.removeEventListener("dispose",w)};y!==void 0&&y.texture.dispose();const M=d.morphAttributes.position!==void 0,A=d.morphAttributes.normal!==void 0,C=d.morphAttributes.color!==void 0,x=d.morphAttributes.position||[],S=d.morphAttributes.normal||[],L=d.morphAttributes.color||[];let P=0;M===!0&&(P=1),A===!0&&(P=2),C===!0&&(P=3);let D=d.attributes.position.count*P,X=1;D>e.maxTextureSize&&(X=Math.ceil(D/e.maxTextureSize),D=e.maxTextureSize);const F=new Float32Array(D*X*4*m),I=new Em(F,D,X,m);I.type=ea,I.needsUpdate=!0;const q=P*4;for(let R=0;R<m;R++){const O=x[R],Z=S[R],it=L[R],ct=D*X*4*R;for(let rt=0;rt<O.count;rt++){const V=rt*q;M===!0&&(u.fromBufferAttribute(O,rt),F[ct+V+0]=u.x,F[ct+V+1]=u.y,F[ct+V+2]=u.z,F[ct+V+3]=0),A===!0&&(u.fromBufferAttribute(Z,rt),F[ct+V+4]=u.x,F[ct+V+5]=u.y,F[ct+V+6]=u.z,F[ct+V+7]=0),C===!0&&(u.fromBufferAttribute(it,rt),F[ct+V+8]=u.x,F[ct+V+9]=u.y,F[ct+V+10]=u.z,F[ct+V+11]=it.itemSize===4?u.w:1)}}y={count:m,texture:I,size:new ce(D,X)},r.set(d,y),d.addEventListener("dispose",w)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)g.getUniforms().setValue(o,"morphTexture",h.morphTexture,i);else{let M=0;for(let C=0;C<p.length;C++)M+=p[C];const A=d.morphTargetsRelative?1:1-M;g.getUniforms().setValue(o,"morphTargetBaseInfluence",A),g.getUniforms().setValue(o,"morphTargetInfluences",p)}g.getUniforms().setValue(o,"morphTargetsTexture",y.texture,i),g.getUniforms().setValue(o,"morphTargetsTextureSize",y.size)}return{update:f}}function aT(o,e,i,r){let u=new WeakMap;function f(g){const p=r.render.frame,v=g.geometry,m=e.get(g,v);if(u.get(m)!==p&&(e.update(m),u.set(m,p)),g.isInstancedMesh&&(g.hasEventListener("dispose",d)===!1&&g.addEventListener("dispose",d),u.get(g)!==p&&(i.update(g.instanceMatrix,o.ARRAY_BUFFER),g.instanceColor!==null&&i.update(g.instanceColor,o.ARRAY_BUFFER),u.set(g,p))),g.isSkinnedMesh){const y=g.skeleton;u.get(y)!==p&&(y.update(),u.set(y,p))}return m}function h(){u=new WeakMap}function d(g){const p=g.target;p.removeEventListener("dispose",d),i.remove(p.instanceMatrix),p.instanceColor!==null&&i.remove(p.instanceColor)}return{update:f,dispose:h}}const l_=new Bn,u_=new km(1,1),c_=new Em,f_=new lx,h_=new Xm,d_=[],p_=[],m_=new Float32Array(16),__=new Float32Array(9),g_=new Float32Array(4);function br(o,e,i){const r=o[0];if(r<=0||r>0)return o;const u=e*i;let f=d_[u];if(f===void 0&&(f=new Float32Array(u),d_[u]=f),e!==0){r.toArray(f,0);for(let h=1,d=0;h!==e;++h)d+=i,o[h].toArray(f,d)}return f}function mn(o,e){if(o.length!==e.length)return!1;for(let i=0,r=o.length;i<r;i++)if(o[i]!==e[i])return!1;return!0}function _n(o,e){for(let i=0,r=e.length;i<r;i++)o[i]=e[i]}function Ql(o,e){let i=p_[e];i===void 0&&(i=new Int32Array(e),p_[e]=i);for(let r=0;r!==e;++r)i[r]=o.allocateTextureUnit();return i}function sT(o,e){const i=this.cache;i[0]!==e&&(o.uniform1f(this.addr,e),i[0]=e)}function rT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(mn(i,e))return;o.uniform2fv(this.addr,e),_n(i,e)}}function oT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(mn(i,e))return;o.uniform3fv(this.addr,e),_n(i,e)}}function lT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(mn(i,e))return;o.uniform4fv(this.addr,e),_n(i,e)}}function uT(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(mn(i,e))return;o.uniformMatrix2fv(this.addr,!1,e),_n(i,e)}else{if(mn(i,r))return;g_.set(r),o.uniformMatrix2fv(this.addr,!1,g_),_n(i,r)}}function cT(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(mn(i,e))return;o.uniformMatrix3fv(this.addr,!1,e),_n(i,e)}else{if(mn(i,r))return;__.set(r),o.uniformMatrix3fv(this.addr,!1,__),_n(i,r)}}function fT(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(mn(i,e))return;o.uniformMatrix4fv(this.addr,!1,e),_n(i,e)}else{if(mn(i,r))return;m_.set(r),o.uniformMatrix4fv(this.addr,!1,m_),_n(i,r)}}function hT(o,e){const i=this.cache;i[0]!==e&&(o.uniform1i(this.addr,e),i[0]=e)}function dT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(mn(i,e))return;o.uniform2iv(this.addr,e),_n(i,e)}}function pT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(mn(i,e))return;o.uniform3iv(this.addr,e),_n(i,e)}}function mT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(mn(i,e))return;o.uniform4iv(this.addr,e),_n(i,e)}}function _T(o,e){const i=this.cache;i[0]!==e&&(o.uniform1ui(this.addr,e),i[0]=e)}function gT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(mn(i,e))return;o.uniform2uiv(this.addr,e),_n(i,e)}}function vT(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(mn(i,e))return;o.uniform3uiv(this.addr,e),_n(i,e)}}function ST(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(mn(i,e))return;o.uniform4uiv(this.addr,e),_n(i,e)}}function yT(o,e,i){const r=this.cache,u=i.allocateTextureUnit();r[0]!==u&&(o.uniform1i(this.addr,u),r[0]=u);let f;this.type===o.SAMPLER_2D_SHADOW?(u_.compareFunction=dm,f=u_):f=l_,i.setTexture2D(e||f,u)}function xT(o,e,i){const r=this.cache,u=i.allocateTextureUnit();r[0]!==u&&(o.uniform1i(this.addr,u),r[0]=u),i.setTexture3D(e||f_,u)}function MT(o,e,i){const r=this.cache,u=i.allocateTextureUnit();r[0]!==u&&(o.uniform1i(this.addr,u),r[0]=u),i.setTextureCube(e||h_,u)}function ET(o,e,i){const r=this.cache,u=i.allocateTextureUnit();r[0]!==u&&(o.uniform1i(this.addr,u),r[0]=u),i.setTexture2DArray(e||c_,u)}function TT(o){switch(o){case 5126:return sT;case 35664:return rT;case 35665:return oT;case 35666:return lT;case 35674:return uT;case 35675:return cT;case 35676:return fT;case 5124:case 35670:return hT;case 35667:case 35671:return dT;case 35668:case 35672:return pT;case 35669:case 35673:return mT;case 5125:return _T;case 36294:return gT;case 36295:return vT;case 36296:return ST;case 35678:case 36198:case 36298:case 36306:case 35682:return yT;case 35679:case 36299:case 36307:return xT;case 35680:case 36300:case 36308:case 36293:return MT;case 36289:case 36303:case 36311:case 36292:return ET}}function bT(o,e){o.uniform1fv(this.addr,e)}function AT(o,e){const i=br(e,this.size,2);o.uniform2fv(this.addr,i)}function RT(o,e){const i=br(e,this.size,3);o.uniform3fv(this.addr,i)}function CT(o,e){const i=br(e,this.size,4);o.uniform4fv(this.addr,i)}function wT(o,e){const i=br(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function DT(o,e){const i=br(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function UT(o,e){const i=br(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function NT(o,e){o.uniform1iv(this.addr,e)}function LT(o,e){o.uniform2iv(this.addr,e)}function OT(o,e){o.uniform3iv(this.addr,e)}function PT(o,e){o.uniform4iv(this.addr,e)}function zT(o,e){o.uniform1uiv(this.addr,e)}function IT(o,e){o.uniform2uiv(this.addr,e)}function BT(o,e){o.uniform3uiv(this.addr,e)}function FT(o,e){o.uniform4uiv(this.addr,e)}function HT(o,e,i){const r=this.cache,u=e.length,f=Ql(i,u);mn(r,f)||(o.uniform1iv(this.addr,f),_n(r,f));for(let h=0;h!==u;++h)i.setTexture2D(e[h]||l_,f[h])}function GT(o,e,i){const r=this.cache,u=e.length,f=Ql(i,u);mn(r,f)||(o.uniform1iv(this.addr,f),_n(r,f));for(let h=0;h!==u;++h)i.setTexture3D(e[h]||f_,f[h])}function VT(o,e,i){const r=this.cache,u=e.length,f=Ql(i,u);mn(r,f)||(o.uniform1iv(this.addr,f),_n(r,f));for(let h=0;h!==u;++h)i.setTextureCube(e[h]||h_,f[h])}function XT(o,e,i){const r=this.cache,u=e.length,f=Ql(i,u);mn(r,f)||(o.uniform1iv(this.addr,f),_n(r,f));for(let h=0;h!==u;++h)i.setTexture2DArray(e[h]||c_,f[h])}function kT(o){switch(o){case 5126:return bT;case 35664:return AT;case 35665:return RT;case 35666:return CT;case 35674:return wT;case 35675:return DT;case 35676:return UT;case 5124:case 35670:return NT;case 35667:case 35671:return LT;case 35668:case 35672:return OT;case 35669:case 35673:return PT;case 5125:return zT;case 36294:return IT;case 36295:return BT;case 36296:return FT;case 35678:case 36198:case 36298:case 36306:case 35682:return HT;case 35679:case 36299:case 36307:return GT;case 35680:case 36300:case 36308:case 36293:return VT;case 36289:case 36303:case 36311:case 36292:return XT}}class YT{constructor(e,i,r){this.id=e,this.addr=r,this.cache=[],this.type=i.type,this.setValue=TT(i.type)}}class qT{constructor(e,i,r){this.id=e,this.addr=r,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=kT(i.type)}}class WT{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,r){const u=this.seq;for(let f=0,h=u.length;f!==h;++f){const d=u[f];d.setValue(e,i[d.id],r)}}}const uh=/(\w+)(\])?(\[|\.)?/g;function v_(o,e){o.seq.push(e),o.map[e.id]=e}function jT(o,e,i){const r=o.name,u=r.length;for(uh.lastIndex=0;;){const f=uh.exec(r),h=uh.lastIndex;let d=f[1];const g=f[2]==="]",p=f[3];if(g&&(d=d|0),p===void 0||p==="["&&h+2===u){v_(i,p===void 0?new YT(d,o,e):new qT(d,o,e));break}else{let m=i.map[d];m===void 0&&(m=new WT(d),v_(i,m)),i=m}}}class Jl{constructor(e,i){this.seq=[],this.map={};const r=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let u=0;u<r;++u){const f=e.getActiveUniform(i,u),h=e.getUniformLocation(i,f.name);jT(f,h,this)}}setValue(e,i,r,u){const f=this.map[i];f!==void 0&&f.setValue(e,r,u)}setOptional(e,i,r){const u=i[r];u!==void 0&&this.setValue(e,r,u)}static upload(e,i,r,u){for(let f=0,h=i.length;f!==h;++f){const d=i[f],g=r[d.id];g.needsUpdate!==!1&&d.setValue(e,g.value,u)}}static seqWithValue(e,i){const r=[];for(let u=0,f=e.length;u!==f;++u){const h=e[u];h.id in i&&r.push(h)}return r}}function S_(o,e,i){const r=o.createShader(e);return o.shaderSource(r,i),o.compileShader(r),r}const ZT=37297;let KT=0;function QT(o,e){const i=o.split(`
`),r=[],u=Math.max(e-6,0),f=Math.min(e+6,i.length);for(let h=u;h<f;h++){const d=h+1;r.push(`${d===e?">":" "} ${d}: ${i[h]}`)}return r.join(`
`)}const y_=new pe;function JT(o){Ce._getMatrix(y_,Ce.workingColorSpace,o);const e=`mat3( ${y_.elements.map(i=>i.toFixed(4))} )`;switch(Ce.getTransfer(o)){case Rl:return[e,"LinearTransferOETF"];case He:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function x_(o,e,i){const r=o.getShaderParameter(e,o.COMPILE_STATUS),f=(o.getShaderInfoLog(e)||"").trim();if(r&&f==="")return"";const h=/ERROR: 0:(\d+)/.exec(f);if(h){const d=parseInt(h[1]);return i.toUpperCase()+`

`+f+`

`+QT(o.getShaderSource(e),d)}else return f}function $T(o,e){const i=JT(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function tb(o,e){let i;switch(e){case xy:i="Linear";break;case My:i="Reinhard";break;case Ey:i="Cineon";break;case Ty:i="ACESFilmic";break;case Ay:i="AgX";break;case Ry:i="Neutral";break;case by:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),i="Linear"}return"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const $l=new tt;function eb(){Ce.getLuminanceCoefficients($l);const o=$l.x.toFixed(4),e=$l.y.toFixed(4),i=$l.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function nb(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Do).join(`
`)}function ib(o){const e=[];for(const i in o){const r=o[i];r!==!1&&e.push("#define "+i+" "+r)}return e.join(`
`)}function ab(o,e){const i={},r=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let u=0;u<r;u++){const f=o.getActiveAttrib(e,u),h=f.name;let d=1;f.type===o.FLOAT_MAT2&&(d=2),f.type===o.FLOAT_MAT3&&(d=3),f.type===o.FLOAT_MAT4&&(d=4),i[h]={type:f.type,location:o.getAttribLocation(e,h),locationSize:d}}return i}function Do(o){return o!==""}function M_(o,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function E_(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const sb=/^[ \t]*#include +<([\w\d./]+)>/gm;function ch(o){return o.replace(sb,ob)}const rb=new Map;function ob(o,e){let i=me[e];if(i===void 0){const r=rb.get(e);if(r!==void 0)i=me[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return ch(i)}const lb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function T_(o){return o.replace(lb,ub)}function ub(o,e,i,r){let u="";for(let f=parseInt(e);f<parseInt(i);f++)u+=r.replace(/\[\s*i\s*\]/g,"[ "+f+" ]").replace(/UNROLLED_LOOP_INDEX/g,f);return u}function b_(o){let e=`precision ${o.precision} float;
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
#define LOW_PRECISION`),e}function cb(o){let e="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===Qp?e="SHADOWMAP_TYPE_PCF":o.shadowMapType===ty?e="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===$i&&(e="SHADOWMAP_TYPE_VSM"),e}function fb(o){let e="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case er:case nr:e="ENVMAP_TYPE_CUBE";break;case xl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function hb(o){let e="ENVMAP_MODE_REFLECTION";return o.envMap&&o.envMapMode===nr&&(e="ENVMAP_MODE_REFRACTION"),e}function db(o){let e="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case em:e="ENVMAP_BLENDING_MULTIPLY";break;case Sy:e="ENVMAP_BLENDING_MIX";break;case yy:e="ENVMAP_BLENDING_ADD";break}return e}function pb(o){const e=o.envMapCubeUVHeight;if(e===null)return null;const i=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:r,maxMip:i}}function mb(o,e,i,r){const u=o.getContext(),f=i.defines;let h=i.vertexShader,d=i.fragmentShader;const g=cb(i),p=fb(i),v=hb(i),m=db(i),y=pb(i),M=nb(i),A=ib(f),C=u.createProgram();let x,S,L=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(x=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,A].filter(Do).join(`
`),x.length>0&&(x+=`
`),S=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,A].filter(Do).join(`
`),S.length>0&&(S+=`
`)):(x=[b_(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,A,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+v:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+g:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Do).join(`
`),S=[b_(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,A,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+p:"",i.envMap?"#define "+v:"",i.envMap?"#define "+m:"",y?"#define CUBEUV_TEXEL_WIDTH "+y.texelWidth:"",y?"#define CUBEUV_TEXEL_HEIGHT "+y.texelHeight:"",y?"#define CUBEUV_MAX_MIP "+y.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+g:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==Aa?"#define TONE_MAPPING":"",i.toneMapping!==Aa?me.tonemapping_pars_fragment:"",i.toneMapping!==Aa?tb("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",me.colorspace_pars_fragment,$T("linearToOutputTexel",i.outputColorSpace),eb(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Do).join(`
`)),h=ch(h),h=M_(h,i),h=E_(h,i),d=ch(d),d=M_(d,i),d=E_(d,i),h=T_(h),d=T_(d),i.isRawShaderMaterial!==!0&&(L=`#version 300 es
`,x=[M,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,S=["#define varying in",i.glslVersion===mm?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===mm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+S);const P=L+x+h,D=L+S+d,X=S_(u,u.VERTEX_SHADER,P),F=S_(u,u.FRAGMENT_SHADER,D);u.attachShader(C,X),u.attachShader(C,F),i.index0AttributeName!==void 0?u.bindAttribLocation(C,0,i.index0AttributeName):i.morphTargets===!0&&u.bindAttribLocation(C,0,"position"),u.linkProgram(C);function I(O){if(o.debug.checkShaderErrors){const Z=u.getProgramInfoLog(C)||"",it=u.getShaderInfoLog(X)||"",ct=u.getShaderInfoLog(F)||"",rt=Z.trim(),V=it.trim(),ut=ct.trim();let k=!0,gt=!0;if(u.getProgramParameter(C,u.LINK_STATUS)===!1)if(k=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(u,C,X,F);else{const vt=x_(u,X,"vertex"),Gt=x_(u,F,"fragment");console.error("THREE.WebGLProgram: Shader Error "+u.getError()+" - VALIDATE_STATUS "+u.getProgramParameter(C,u.VALIDATE_STATUS)+`

Material Name: `+O.name+`
Material Type: `+O.type+`

Program Info Log: `+rt+`
`+vt+`
`+Gt)}else rt!==""?console.warn("THREE.WebGLProgram: Program Info Log:",rt):(V===""||ut==="")&&(gt=!1);gt&&(O.diagnostics={runnable:k,programLog:rt,vertexShader:{log:V,prefix:x},fragmentShader:{log:ut,prefix:S}})}u.deleteShader(X),u.deleteShader(F),q=new Jl(u,C),w=ab(u,C)}let q;this.getUniforms=function(){return q===void 0&&I(this),q};let w;this.getAttributes=function(){return w===void 0&&I(this),w};let R=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=u.getProgramParameter(C,ZT)),R},this.destroy=function(){r.releaseStatesOfProgram(this),u.deleteProgram(C),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=KT++,this.cacheKey=e,this.usedTimes=1,this.program=C,this.vertexShader=X,this.fragmentShader=F,this}let _b=0;class gb{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const i=e.vertexShader,r=e.fragmentShader,u=this._getShaderStage(i),f=this._getShaderStage(r),h=this._getShaderCacheForMaterial(e);return h.has(u)===!1&&(h.add(u),u.usedTimes++),h.has(f)===!1&&(h.add(f),f.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const r of i)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let r=i.get(e);return r===void 0&&(r=new Set,i.set(e,r)),r}_getShaderStage(e){const i=this.shaderCache;let r=i.get(e);return r===void 0&&(r=new vb(e),i.set(e,r)),r}}class vb{constructor(e){this.id=_b++,this.code=e,this.usedTimes=0}}function Sb(o,e,i,r,u,f,h){const d=new Ff,g=new gb,p=new Set,v=[],m=u.logarithmicDepthBuffer,y=u.vertexTextures;let M=u.precision;const A={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function C(w){return p.add(w),w===0?"uv":`uv${w}`}function x(w,R,O,Z,it){const ct=Z.fog,rt=it.geometry,V=w.isMeshStandardMaterial?Z.environment:null,ut=(w.isMeshStandardMaterial?i:e).get(w.envMap||V),k=ut&&ut.mapping===xl?ut.image.height:null,gt=A[w.type];w.precision!==null&&(M=u.getMaxPrecision(w.precision),M!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",M,"instead."));const vt=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,Gt=vt!==void 0?vt.length:0;let re=0;rt.morphAttributes.position!==void 0&&(re=1),rt.morphAttributes.normal!==void 0&&(re=2),rt.morphAttributes.color!==void 0&&(re=3);let be,B,ft,$;if(gt){const Me=Hi[gt];be=Me.vertexShader,B=Me.fragmentShader}else be=w.vertexShader,B=w.fragmentShader,g.update(w),ft=g.getVertexShaderID(w),$=g.getFragmentShaderID(w);const st=o.getRenderTarget(),xt=o.state.buffers.depth.getReversed(),Ut=it.isInstancedMesh===!0,At=it.isBatchedMesh===!0,Mt=!!w.map,qt=!!w.matcap,z=!!ut,Ve=!!w.aoMap,se=!!w.lightMap,Qt=!!w.bumpMap,Nt=!!w.normalMap,ie=!!w.displacementMap,Ft=!!w.emissiveMap,le=!!w.metalnessMap,Ye=!!w.roughnessMap,We=w.anisotropy>0,U=w.clearcoat>0,T=w.dispersion>0,nt=w.iridescence>0,pt=w.sheen>0,St=w.transmission>0,ht=We&&!!w.anisotropyMap,Xt=U&&!!w.clearcoatMap,Rt=U&&!!w.clearcoatNormalMap,jt=U&&!!w.clearcoatRoughnessMap,Kt=nt&&!!w.iridescenceMap,Tt=nt&&!!w.iridescenceThicknessMap,Pt=pt&&!!w.sheenColorMap,ne=pt&&!!w.sheenRoughnessMap,Zt=!!w.specularMap,zt=!!w.specularColorMap,fe=!!w.specularIntensityMap,G=St&&!!w.transmissionMap,bt=St&&!!w.thicknessMap,wt=!!w.gradientMap,Vt=!!w.alphaMap,yt=w.alphaTest>0,_t=!!w.alphaHash,Wt=!!w.extensions;let ue=Aa;w.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(ue=o.toneMapping);const Xe={shaderID:gt,shaderType:w.type,shaderName:w.name,vertexShader:be,fragmentShader:B,defines:w.defines,customVertexShaderID:ft,customFragmentShaderID:$,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:M,batching:At,batchingColor:At&&it._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&it.instanceColor!==null,instancingMorph:Ut&&it.morphTexture!==null,supportsVertexTextures:y,outputColorSpace:st===null?o.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:ir,alphaToCoverage:!!w.alphaToCoverage,map:Mt,matcap:qt,envMap:z,envMapMode:z&&ut.mapping,envMapCubeUVHeight:k,aoMap:Ve,lightMap:se,bumpMap:Qt,normalMap:Nt,displacementMap:y&&ie,emissiveMap:Ft,normalMapObjectSpace:Nt&&w.normalMapType===Uy,normalMapTangentSpace:Nt&&w.normalMapType===fm,metalnessMap:le,roughnessMap:Ye,anisotropy:We,anisotropyMap:ht,clearcoat:U,clearcoatMap:Xt,clearcoatNormalMap:Rt,clearcoatRoughnessMap:jt,dispersion:T,iridescence:nt,iridescenceMap:Kt,iridescenceThicknessMap:Tt,sheen:pt,sheenColorMap:Pt,sheenRoughnessMap:ne,specularMap:Zt,specularColorMap:zt,specularIntensityMap:fe,transmission:St,transmissionMap:G,thicknessMap:bt,gradientMap:wt,opaque:w.transparent===!1&&w.blending===$s&&w.alphaToCoverage===!1,alphaMap:Vt,alphaTest:yt,alphaHash:_t,combine:w.combine,mapUv:Mt&&C(w.map.channel),aoMapUv:Ve&&C(w.aoMap.channel),lightMapUv:se&&C(w.lightMap.channel),bumpMapUv:Qt&&C(w.bumpMap.channel),normalMapUv:Nt&&C(w.normalMap.channel),displacementMapUv:ie&&C(w.displacementMap.channel),emissiveMapUv:Ft&&C(w.emissiveMap.channel),metalnessMapUv:le&&C(w.metalnessMap.channel),roughnessMapUv:Ye&&C(w.roughnessMap.channel),anisotropyMapUv:ht&&C(w.anisotropyMap.channel),clearcoatMapUv:Xt&&C(w.clearcoatMap.channel),clearcoatNormalMapUv:Rt&&C(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:jt&&C(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Kt&&C(w.iridescenceMap.channel),iridescenceThicknessMapUv:Tt&&C(w.iridescenceThicknessMap.channel),sheenColorMapUv:Pt&&C(w.sheenColorMap.channel),sheenRoughnessMapUv:ne&&C(w.sheenRoughnessMap.channel),specularMapUv:Zt&&C(w.specularMap.channel),specularColorMapUv:zt&&C(w.specularColorMap.channel),specularIntensityMapUv:fe&&C(w.specularIntensityMap.channel),transmissionMapUv:G&&C(w.transmissionMap.channel),thicknessMapUv:bt&&C(w.thicknessMap.channel),alphaMapUv:Vt&&C(w.alphaMap.channel),vertexTangents:!!rt.attributes.tangent&&(Nt||We),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,pointsUvs:it.isPoints===!0&&!!rt.attributes.uv&&(Mt||Vt),fog:!!ct,useFog:w.fog===!0,fogExp2:!!ct&&ct.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:xt,skinning:it.isSkinnedMesh===!0,morphTargets:rt.morphAttributes.position!==void 0,morphNormals:rt.morphAttributes.normal!==void 0,morphColors:rt.morphAttributes.color!==void 0,morphTargetsCount:Gt,morphTextureStride:re,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numClippingPlanes:h.numPlanes,numClipIntersection:h.numIntersection,dithering:w.dithering,shadowMapEnabled:o.shadowMap.enabled&&O.length>0,shadowMapType:o.shadowMap.type,toneMapping:ue,decodeVideoTexture:Mt&&w.map.isVideoTexture===!0&&Ce.getTransfer(w.map.colorSpace)===He,decodeVideoTextureEmissive:Ft&&w.emissiveMap.isVideoTexture===!0&&Ce.getTransfer(w.emissiveMap.colorSpace)===He,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===ta,flipSided:w.side===Yn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Wt&&w.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Wt&&w.extensions.multiDraw===!0||At)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Xe.vertexUv1s=p.has(1),Xe.vertexUv2s=p.has(2),Xe.vertexUv3s=p.has(3),p.clear(),Xe}function S(w){const R=[];if(w.shaderID?R.push(w.shaderID):(R.push(w.customVertexShaderID),R.push(w.customFragmentShaderID)),w.defines!==void 0)for(const O in w.defines)R.push(O),R.push(w.defines[O]);return w.isRawShaderMaterial===!1&&(L(R,w),P(R,w),R.push(o.outputColorSpace)),R.push(w.customProgramCacheKey),R.join()}function L(w,R){w.push(R.precision),w.push(R.outputColorSpace),w.push(R.envMapMode),w.push(R.envMapCubeUVHeight),w.push(R.mapUv),w.push(R.alphaMapUv),w.push(R.lightMapUv),w.push(R.aoMapUv),w.push(R.bumpMapUv),w.push(R.normalMapUv),w.push(R.displacementMapUv),w.push(R.emissiveMapUv),w.push(R.metalnessMapUv),w.push(R.roughnessMapUv),w.push(R.anisotropyMapUv),w.push(R.clearcoatMapUv),w.push(R.clearcoatNormalMapUv),w.push(R.clearcoatRoughnessMapUv),w.push(R.iridescenceMapUv),w.push(R.iridescenceThicknessMapUv),w.push(R.sheenColorMapUv),w.push(R.sheenRoughnessMapUv),w.push(R.specularMapUv),w.push(R.specularColorMapUv),w.push(R.specularIntensityMapUv),w.push(R.transmissionMapUv),w.push(R.thicknessMapUv),w.push(R.combine),w.push(R.fogExp2),w.push(R.sizeAttenuation),w.push(R.morphTargetsCount),w.push(R.morphAttributeCount),w.push(R.numDirLights),w.push(R.numPointLights),w.push(R.numSpotLights),w.push(R.numSpotLightMaps),w.push(R.numHemiLights),w.push(R.numRectAreaLights),w.push(R.numDirLightShadows),w.push(R.numPointLightShadows),w.push(R.numSpotLightShadows),w.push(R.numSpotLightShadowsWithMaps),w.push(R.numLightProbes),w.push(R.shadowMapType),w.push(R.toneMapping),w.push(R.numClippingPlanes),w.push(R.numClipIntersection),w.push(R.depthPacking)}function P(w,R){d.disableAll(),R.supportsVertexTextures&&d.enable(0),R.instancing&&d.enable(1),R.instancingColor&&d.enable(2),R.instancingMorph&&d.enable(3),R.matcap&&d.enable(4),R.envMap&&d.enable(5),R.normalMapObjectSpace&&d.enable(6),R.normalMapTangentSpace&&d.enable(7),R.clearcoat&&d.enable(8),R.iridescence&&d.enable(9),R.alphaTest&&d.enable(10),R.vertexColors&&d.enable(11),R.vertexAlphas&&d.enable(12),R.vertexUv1s&&d.enable(13),R.vertexUv2s&&d.enable(14),R.vertexUv3s&&d.enable(15),R.vertexTangents&&d.enable(16),R.anisotropy&&d.enable(17),R.alphaHash&&d.enable(18),R.batching&&d.enable(19),R.dispersion&&d.enable(20),R.batchingColor&&d.enable(21),R.gradientMap&&d.enable(22),w.push(d.mask),d.disableAll(),R.fog&&d.enable(0),R.useFog&&d.enable(1),R.flatShading&&d.enable(2),R.logarithmicDepthBuffer&&d.enable(3),R.reversedDepthBuffer&&d.enable(4),R.skinning&&d.enable(5),R.morphTargets&&d.enable(6),R.morphNormals&&d.enable(7),R.morphColors&&d.enable(8),R.premultipliedAlpha&&d.enable(9),R.shadowMapEnabled&&d.enable(10),R.doubleSided&&d.enable(11),R.flipSided&&d.enable(12),R.useDepthPacking&&d.enable(13),R.dithering&&d.enable(14),R.transmission&&d.enable(15),R.sheen&&d.enable(16),R.opaque&&d.enable(17),R.pointsUvs&&d.enable(18),R.decodeVideoTexture&&d.enable(19),R.decodeVideoTextureEmissive&&d.enable(20),R.alphaToCoverage&&d.enable(21),w.push(d.mask)}function D(w){const R=A[w.type];let O;if(R){const Z=Hi[R];O=xx.clone(Z.uniforms)}else O=w.uniforms;return O}function X(w,R){let O;for(let Z=0,it=v.length;Z<it;Z++){const ct=v[Z];if(ct.cacheKey===R){O=ct,++O.usedTimes;break}}return O===void 0&&(O=new mb(o,R,w,f),v.push(O)),O}function F(w){if(--w.usedTimes===0){const R=v.indexOf(w);v[R]=v[v.length-1],v.pop(),w.destroy()}}function I(w){g.remove(w)}function q(){g.dispose()}return{getParameters:x,getProgramCacheKey:S,getUniforms:D,acquireProgram:X,releaseProgram:F,releaseShaderCache:I,programs:v,dispose:q}}function yb(){let o=new WeakMap;function e(h){return o.has(h)}function i(h){let d=o.get(h);return d===void 0&&(d={},o.set(h,d)),d}function r(h){o.delete(h)}function u(h,d,g){o.get(h)[d]=g}function f(){o=new WeakMap}return{has:e,get:i,remove:r,update:u,dispose:f}}function xb(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.z!==e.z?o.z-e.z:o.id-e.id}function A_(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function R_(){const o=[];let e=0;const i=[],r=[],u=[];function f(){e=0,i.length=0,r.length=0,u.length=0}function h(m,y,M,A,C,x){let S=o[e];return S===void 0?(S={id:m.id,object:m,geometry:y,material:M,groupOrder:A,renderOrder:m.renderOrder,z:C,group:x},o[e]=S):(S.id=m.id,S.object=m,S.geometry=y,S.material=M,S.groupOrder=A,S.renderOrder=m.renderOrder,S.z=C,S.group=x),e++,S}function d(m,y,M,A,C,x){const S=h(m,y,M,A,C,x);M.transmission>0?r.push(S):M.transparent===!0?u.push(S):i.push(S)}function g(m,y,M,A,C,x){const S=h(m,y,M,A,C,x);M.transmission>0?r.unshift(S):M.transparent===!0?u.unshift(S):i.unshift(S)}function p(m,y){i.length>1&&i.sort(m||xb),r.length>1&&r.sort(y||A_),u.length>1&&u.sort(y||A_)}function v(){for(let m=e,y=o.length;m<y;m++){const M=o[m];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:i,transmissive:r,transparent:u,init:f,push:d,unshift:g,finish:v,sort:p}}function Mb(){let o=new WeakMap;function e(r,u){const f=o.get(r);let h;return f===void 0?(h=new R_,o.set(r,[h])):u>=f.length?(h=new R_,f.push(h)):h=f[u],h}function i(){o=new WeakMap}return{get:e,dispose:i}}function Eb(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={direction:new tt,color:new Re};break;case"SpotLight":i={position:new tt,direction:new tt,color:new Re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new tt,color:new Re,distance:0,decay:0};break;case"HemisphereLight":i={direction:new tt,skyColor:new Re,groundColor:new Re};break;case"RectAreaLight":i={color:new Re,position:new tt,halfWidth:new tt,halfHeight:new tt};break}return o[e.id]=i,i}}}function Tb(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=i,i}}}let bb=0;function Ab(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function Rb(o){const e=new Eb,i=Tb(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let p=0;p<9;p++)r.probe.push(new tt);const u=new tt,f=new nn,h=new nn;function d(p){let v=0,m=0,y=0;for(let w=0;w<9;w++)r.probe[w].set(0,0,0);let M=0,A=0,C=0,x=0,S=0,L=0,P=0,D=0,X=0,F=0,I=0;p.sort(Ab);for(let w=0,R=p.length;w<R;w++){const O=p[w],Z=O.color,it=O.intensity,ct=O.distance,rt=O.shadow&&O.shadow.map?O.shadow.map.texture:null;if(O.isAmbientLight)v+=Z.r*it,m+=Z.g*it,y+=Z.b*it;else if(O.isLightProbe){for(let V=0;V<9;V++)r.probe[V].addScaledVector(O.sh.coefficients[V],it);I++}else if(O.isDirectionalLight){const V=e.get(O);if(V.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){const ut=O.shadow,k=i.get(O);k.shadowIntensity=ut.intensity,k.shadowBias=ut.bias,k.shadowNormalBias=ut.normalBias,k.shadowRadius=ut.radius,k.shadowMapSize=ut.mapSize,r.directionalShadow[M]=k,r.directionalShadowMap[M]=rt,r.directionalShadowMatrix[M]=O.shadow.matrix,L++}r.directional[M]=V,M++}else if(O.isSpotLight){const V=e.get(O);V.position.setFromMatrixPosition(O.matrixWorld),V.color.copy(Z).multiplyScalar(it),V.distance=ct,V.coneCos=Math.cos(O.angle),V.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),V.decay=O.decay,r.spot[C]=V;const ut=O.shadow;if(O.map&&(r.spotLightMap[X]=O.map,X++,ut.updateMatrices(O),O.castShadow&&F++),r.spotLightMatrix[C]=ut.matrix,O.castShadow){const k=i.get(O);k.shadowIntensity=ut.intensity,k.shadowBias=ut.bias,k.shadowNormalBias=ut.normalBias,k.shadowRadius=ut.radius,k.shadowMapSize=ut.mapSize,r.spotShadow[C]=k,r.spotShadowMap[C]=rt,D++}C++}else if(O.isRectAreaLight){const V=e.get(O);V.color.copy(Z).multiplyScalar(it),V.halfWidth.set(O.width*.5,0,0),V.halfHeight.set(0,O.height*.5,0),r.rectArea[x]=V,x++}else if(O.isPointLight){const V=e.get(O);if(V.color.copy(O.color).multiplyScalar(O.intensity),V.distance=O.distance,V.decay=O.decay,O.castShadow){const ut=O.shadow,k=i.get(O);k.shadowIntensity=ut.intensity,k.shadowBias=ut.bias,k.shadowNormalBias=ut.normalBias,k.shadowRadius=ut.radius,k.shadowMapSize=ut.mapSize,k.shadowCameraNear=ut.camera.near,k.shadowCameraFar=ut.camera.far,r.pointShadow[A]=k,r.pointShadowMap[A]=rt,r.pointShadowMatrix[A]=O.shadow.matrix,P++}r.point[A]=V,A++}else if(O.isHemisphereLight){const V=e.get(O);V.skyColor.copy(O.color).multiplyScalar(it),V.groundColor.copy(O.groundColor).multiplyScalar(it),r.hemi[S]=V,S++}}x>0&&(o.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Ot.LTC_FLOAT_1,r.rectAreaLTC2=Ot.LTC_FLOAT_2):(r.rectAreaLTC1=Ot.LTC_HALF_1,r.rectAreaLTC2=Ot.LTC_HALF_2)),r.ambient[0]=v,r.ambient[1]=m,r.ambient[2]=y;const q=r.hash;(q.directionalLength!==M||q.pointLength!==A||q.spotLength!==C||q.rectAreaLength!==x||q.hemiLength!==S||q.numDirectionalShadows!==L||q.numPointShadows!==P||q.numSpotShadows!==D||q.numSpotMaps!==X||q.numLightProbes!==I)&&(r.directional.length=M,r.spot.length=C,r.rectArea.length=x,r.point.length=A,r.hemi.length=S,r.directionalShadow.length=L,r.directionalShadowMap.length=L,r.pointShadow.length=P,r.pointShadowMap.length=P,r.spotShadow.length=D,r.spotShadowMap.length=D,r.directionalShadowMatrix.length=L,r.pointShadowMatrix.length=P,r.spotLightMatrix.length=D+X-F,r.spotLightMap.length=X,r.numSpotLightShadowsWithMaps=F,r.numLightProbes=I,q.directionalLength=M,q.pointLength=A,q.spotLength=C,q.rectAreaLength=x,q.hemiLength=S,q.numDirectionalShadows=L,q.numPointShadows=P,q.numSpotShadows=D,q.numSpotMaps=X,q.numLightProbes=I,r.version=bb++)}function g(p,v){let m=0,y=0,M=0,A=0,C=0;const x=v.matrixWorldInverse;for(let S=0,L=p.length;S<L;S++){const P=p[S];if(P.isDirectionalLight){const D=r.directional[m];D.direction.setFromMatrixPosition(P.matrixWorld),u.setFromMatrixPosition(P.target.matrixWorld),D.direction.sub(u),D.direction.transformDirection(x),m++}else if(P.isSpotLight){const D=r.spot[M];D.position.setFromMatrixPosition(P.matrixWorld),D.position.applyMatrix4(x),D.direction.setFromMatrixPosition(P.matrixWorld),u.setFromMatrixPosition(P.target.matrixWorld),D.direction.sub(u),D.direction.transformDirection(x),M++}else if(P.isRectAreaLight){const D=r.rectArea[A];D.position.setFromMatrixPosition(P.matrixWorld),D.position.applyMatrix4(x),h.identity(),f.copy(P.matrixWorld),f.premultiply(x),h.extractRotation(f),D.halfWidth.set(P.width*.5,0,0),D.halfHeight.set(0,P.height*.5,0),D.halfWidth.applyMatrix4(h),D.halfHeight.applyMatrix4(h),A++}else if(P.isPointLight){const D=r.point[y];D.position.setFromMatrixPosition(P.matrixWorld),D.position.applyMatrix4(x),y++}else if(P.isHemisphereLight){const D=r.hemi[C];D.direction.setFromMatrixPosition(P.matrixWorld),D.direction.transformDirection(x),C++}}}return{setup:d,setupView:g,state:r}}function C_(o){const e=new Rb(o),i=[],r=[];function u(v){p.camera=v,i.length=0,r.length=0}function f(v){i.push(v)}function h(v){r.push(v)}function d(){e.setup(i)}function g(v){e.setupView(i,v)}const p={lightsArray:i,shadowsArray:r,camera:null,lights:e,transmissionRenderTarget:{}};return{init:u,state:p,setupLights:d,setupLightsView:g,pushLight:f,pushShadow:h}}function Cb(o){let e=new WeakMap;function i(u,f=0){const h=e.get(u);let d;return h===void 0?(d=new C_(o),e.set(u,[d])):f>=h.length?(d=new C_(o),h.push(d)):d=h[f],d}function r(){e=new WeakMap}return{get:i,dispose:r}}const wb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Db=`uniform sampler2D shadow_pass;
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
}`;function Ub(o,e,i){let r=new $f;const u=new ce,f=new ce,h=new en,d=new Nx({depthPacking:Dy}),g=new Lx,p={},v=i.maxTextureSize,m={[Ta]:Yn,[Yn]:Ta,[ta]:ta},y=new La({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ce},radius:{value:4}},vertexShader:wb,fragmentShader:Db}),M=y.clone();M.defines.HORIZONTAL_PASS=1;const A=new ys;A.setAttribute("position",new Bi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const C=new Fi(A,y),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qp;let S=this.type;this.render=function(F,I,q){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||F.length===0)return;const w=o.getRenderTarget(),R=o.getActiveCubeFace(),O=o.getActiveMipmapLevel(),Z=o.state;Z.setBlending(ba),Z.buffers.depth.getReversed()===!0?Z.buffers.color.setClear(0,0,0,0):Z.buffers.color.setClear(1,1,1,1),Z.buffers.depth.setTest(!0),Z.setScissorTest(!1);const it=S!==$i&&this.type===$i,ct=S===$i&&this.type!==$i;for(let rt=0,V=F.length;rt<V;rt++){const ut=F[rt],k=ut.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",ut,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;u.copy(k.mapSize);const gt=k.getFrameExtents();if(u.multiply(gt),f.copy(k.mapSize),(u.x>v||u.y>v)&&(u.x>v&&(f.x=Math.floor(v/gt.x),u.x=f.x*gt.x,k.mapSize.x=f.x),u.y>v&&(f.y=Math.floor(v/gt.y),u.y=f.y*gt.y,k.mapSize.y=f.y)),k.map===null||it===!0||ct===!0){const Gt=this.type!==$i?{minFilter:xi,magFilter:xi}:{};k.map!==null&&k.map.dispose(),k.map=new _s(u.x,u.y,Gt),k.map.texture.name=ut.name+".shadowMap",k.camera.updateProjectionMatrix()}o.setRenderTarget(k.map),o.clear();const vt=k.getViewportCount();for(let Gt=0;Gt<vt;Gt++){const re=k.getViewport(Gt);h.set(f.x*re.x,f.y*re.y,f.x*re.z,f.y*re.w),Z.viewport(h),k.updateMatrices(ut,Gt),r=k.getFrustum(),D(I,q,k.camera,ut,this.type)}k.isPointLightShadow!==!0&&this.type===$i&&L(k,q),k.needsUpdate=!1}S=this.type,x.needsUpdate=!1,o.setRenderTarget(w,R,O)};function L(F,I){const q=e.update(C);y.defines.VSM_SAMPLES!==F.blurSamples&&(y.defines.VSM_SAMPLES=F.blurSamples,M.defines.VSM_SAMPLES=F.blurSamples,y.needsUpdate=!0,M.needsUpdate=!0),F.mapPass===null&&(F.mapPass=new _s(u.x,u.y)),y.uniforms.shadow_pass.value=F.map.texture,y.uniforms.resolution.value=F.mapSize,y.uniforms.radius.value=F.radius,o.setRenderTarget(F.mapPass),o.clear(),o.renderBufferDirect(I,null,q,y,C,null),M.uniforms.shadow_pass.value=F.mapPass.texture,M.uniforms.resolution.value=F.mapSize,M.uniforms.radius.value=F.radius,o.setRenderTarget(F.map),o.clear(),o.renderBufferDirect(I,null,q,M,C,null)}function P(F,I,q,w){let R=null;const O=q.isPointLight===!0?F.customDistanceMaterial:F.customDepthMaterial;if(O!==void 0)R=O;else if(R=q.isPointLight===!0?g:d,o.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){const Z=R.uuid,it=I.uuid;let ct=p[Z];ct===void 0&&(ct={},p[Z]=ct);let rt=ct[it];rt===void 0&&(rt=R.clone(),ct[it]=rt,I.addEventListener("dispose",X)),R=rt}if(R.visible=I.visible,R.wireframe=I.wireframe,w===$i?R.side=I.shadowSide!==null?I.shadowSide:I.side:R.side=I.shadowSide!==null?I.shadowSide:m[I.side],R.alphaMap=I.alphaMap,R.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,R.map=I.map,R.clipShadows=I.clipShadows,R.clippingPlanes=I.clippingPlanes,R.clipIntersection=I.clipIntersection,R.displacementMap=I.displacementMap,R.displacementScale=I.displacementScale,R.displacementBias=I.displacementBias,R.wireframeLinewidth=I.wireframeLinewidth,R.linewidth=I.linewidth,q.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const Z=o.properties.get(R);Z.light=q}return R}function D(F,I,q,w,R){if(F.visible===!1)return;if(F.layers.test(I.layers)&&(F.isMesh||F.isLine||F.isPoints)&&(F.castShadow||F.receiveShadow&&R===$i)&&(!F.frustumCulled||r.intersectsObject(F))){F.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,F.matrixWorld);const it=e.update(F),ct=F.material;if(Array.isArray(ct)){const rt=it.groups;for(let V=0,ut=rt.length;V<ut;V++){const k=rt[V],gt=ct[k.materialIndex];if(gt&&gt.visible){const vt=P(F,gt,w,R);F.onBeforeShadow(o,F,I,q,it,vt,k),o.renderBufferDirect(q,null,it,vt,F,k),F.onAfterShadow(o,F,I,q,it,vt,k)}}}else if(ct.visible){const rt=P(F,ct,w,R);F.onBeforeShadow(o,F,I,q,it,rt,null),o.renderBufferDirect(q,null,it,rt,F,null),F.onAfterShadow(o,F,I,q,it,rt,null)}}const Z=F.children;for(let it=0,ct=Z.length;it<ct;it++)D(Z[it],I,q,w,R)}function X(F){F.target.removeEventListener("dispose",X);for(const q in p){const w=p[q],R=F.target.uuid;R in w&&(w[R].dispose(),delete w[R])}}}const Nb={[Oc]:Pc,[zc]:Fc,[Ic]:Hc,[tr]:Bc,[Pc]:Oc,[Fc]:zc,[Hc]:Ic,[Bc]:tr};function Lb(o,e){function i(){let G=!1;const bt=new en;let wt=null;const Vt=new en(0,0,0,0);return{setMask:function(yt){wt!==yt&&!G&&(o.colorMask(yt,yt,yt,yt),wt=yt)},setLocked:function(yt){G=yt},setClear:function(yt,_t,Wt,ue,Xe){Xe===!0&&(yt*=ue,_t*=ue,Wt*=ue),bt.set(yt,_t,Wt,ue),Vt.equals(bt)===!1&&(o.clearColor(yt,_t,Wt,ue),Vt.copy(bt))},reset:function(){G=!1,wt=null,Vt.set(-1,0,0,0)}}}function r(){let G=!1,bt=!1,wt=null,Vt=null,yt=null;return{setReversed:function(_t){if(bt!==_t){const Wt=e.get("EXT_clip_control");_t?Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.ZERO_TO_ONE_EXT):Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.NEGATIVE_ONE_TO_ONE_EXT),bt=_t;const ue=yt;yt=null,this.setClear(ue)}},getReversed:function(){return bt},setTest:function(_t){_t?st(o.DEPTH_TEST):xt(o.DEPTH_TEST)},setMask:function(_t){wt!==_t&&!G&&(o.depthMask(_t),wt=_t)},setFunc:function(_t){if(bt&&(_t=Nb[_t]),Vt!==_t){switch(_t){case Oc:o.depthFunc(o.NEVER);break;case Pc:o.depthFunc(o.ALWAYS);break;case zc:o.depthFunc(o.LESS);break;case tr:o.depthFunc(o.LEQUAL);break;case Ic:o.depthFunc(o.EQUAL);break;case Bc:o.depthFunc(o.GEQUAL);break;case Fc:o.depthFunc(o.GREATER);break;case Hc:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}Vt=_t}},setLocked:function(_t){G=_t},setClear:function(_t){yt!==_t&&(bt&&(_t=1-_t),o.clearDepth(_t),yt=_t)},reset:function(){G=!1,wt=null,Vt=null,yt=null,bt=!1}}}function u(){let G=!1,bt=null,wt=null,Vt=null,yt=null,_t=null,Wt=null,ue=null,Xe=null;return{setTest:function(Me){G||(Me?st(o.STENCIL_TEST):xt(o.STENCIL_TEST))},setMask:function(Me){bt!==Me&&!G&&(o.stencilMask(Me),bt=Me)},setFunc:function(Me,$e,vn){(wt!==Me||Vt!==$e||yt!==vn)&&(o.stencilFunc(Me,$e,vn),wt=Me,Vt=$e,yt=vn)},setOp:function(Me,$e,vn){(_t!==Me||Wt!==$e||ue!==vn)&&(o.stencilOp(Me,$e,vn),_t=Me,Wt=$e,ue=vn)},setLocked:function(Me){G=Me},setClear:function(Me){Xe!==Me&&(o.clearStencil(Me),Xe=Me)},reset:function(){G=!1,bt=null,wt=null,Vt=null,yt=null,_t=null,Wt=null,ue=null,Xe=null}}}const f=new i,h=new r,d=new u,g=new WeakMap,p=new WeakMap;let v={},m={},y=new WeakMap,M=[],A=null,C=!1,x=null,S=null,L=null,P=null,D=null,X=null,F=null,I=new Re(0,0,0),q=0,w=!1,R=null,O=null,Z=null,it=null,ct=null;const rt=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,ut=0;const k=o.getParameter(o.VERSION);k.indexOf("WebGL")!==-1?(ut=parseFloat(/^WebGL (\d)/.exec(k)[1]),V=ut>=1):k.indexOf("OpenGL ES")!==-1&&(ut=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),V=ut>=2);let gt=null,vt={};const Gt=o.getParameter(o.SCISSOR_BOX),re=o.getParameter(o.VIEWPORT),be=new en().fromArray(Gt),B=new en().fromArray(re);function ft(G,bt,wt,Vt){const yt=new Uint8Array(4),_t=o.createTexture();o.bindTexture(G,_t),o.texParameteri(G,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(G,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let Wt=0;Wt<wt;Wt++)G===o.TEXTURE_3D||G===o.TEXTURE_2D_ARRAY?o.texImage3D(bt,0,o.RGBA,1,1,Vt,0,o.RGBA,o.UNSIGNED_BYTE,yt):o.texImage2D(bt+Wt,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,yt);return _t}const $={};$[o.TEXTURE_2D]=ft(o.TEXTURE_2D,o.TEXTURE_2D,1),$[o.TEXTURE_CUBE_MAP]=ft(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[o.TEXTURE_2D_ARRAY]=ft(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),$[o.TEXTURE_3D]=ft(o.TEXTURE_3D,o.TEXTURE_3D,1,1),f.setClear(0,0,0,1),h.setClear(1),d.setClear(0),st(o.DEPTH_TEST),h.setFunc(tr),Qt(!1),Nt(Kp),st(o.CULL_FACE),Ve(ba);function st(G){v[G]!==!0&&(o.enable(G),v[G]=!0)}function xt(G){v[G]!==!1&&(o.disable(G),v[G]=!1)}function Ut(G,bt){return m[G]!==bt?(o.bindFramebuffer(G,bt),m[G]=bt,G===o.DRAW_FRAMEBUFFER&&(m[o.FRAMEBUFFER]=bt),G===o.FRAMEBUFFER&&(m[o.DRAW_FRAMEBUFFER]=bt),!0):!1}function At(G,bt){let wt=M,Vt=!1;if(G){wt=y.get(bt),wt===void 0&&(wt=[],y.set(bt,wt));const yt=G.textures;if(wt.length!==yt.length||wt[0]!==o.COLOR_ATTACHMENT0){for(let _t=0,Wt=yt.length;_t<Wt;_t++)wt[_t]=o.COLOR_ATTACHMENT0+_t;wt.length=yt.length,Vt=!0}}else wt[0]!==o.BACK&&(wt[0]=o.BACK,Vt=!0);Vt&&o.drawBuffers(wt)}function Mt(G){return A!==G?(o.useProgram(G),A=G,!0):!1}const qt={[cs]:o.FUNC_ADD,[ny]:o.FUNC_SUBTRACT,[iy]:o.FUNC_REVERSE_SUBTRACT};qt[ay]=o.MIN,qt[sy]=o.MAX;const z={[ry]:o.ZERO,[oy]:o.ONE,[ly]:o.SRC_COLOR,[Nc]:o.SRC_ALPHA,[py]:o.SRC_ALPHA_SATURATE,[hy]:o.DST_COLOR,[cy]:o.DST_ALPHA,[uy]:o.ONE_MINUS_SRC_COLOR,[Lc]:o.ONE_MINUS_SRC_ALPHA,[dy]:o.ONE_MINUS_DST_COLOR,[fy]:o.ONE_MINUS_DST_ALPHA,[my]:o.CONSTANT_COLOR,[_y]:o.ONE_MINUS_CONSTANT_COLOR,[gy]:o.CONSTANT_ALPHA,[vy]:o.ONE_MINUS_CONSTANT_ALPHA};function Ve(G,bt,wt,Vt,yt,_t,Wt,ue,Xe,Me){if(G===ba){C===!0&&(xt(o.BLEND),C=!1);return}if(C===!1&&(st(o.BLEND),C=!0),G!==ey){if(G!==x||Me!==w){if((S!==cs||D!==cs)&&(o.blendEquation(o.FUNC_ADD),S=cs,D=cs),Me)switch(G){case $s:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Jp:o.blendFunc(o.ONE,o.ONE);break;case $p:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case tm:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case $s:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Jp:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case $p:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case tm:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}L=null,P=null,X=null,F=null,I.set(0,0,0),q=0,x=G,w=Me}return}yt=yt||bt,_t=_t||wt,Wt=Wt||Vt,(bt!==S||yt!==D)&&(o.blendEquationSeparate(qt[bt],qt[yt]),S=bt,D=yt),(wt!==L||Vt!==P||_t!==X||Wt!==F)&&(o.blendFuncSeparate(z[wt],z[Vt],z[_t],z[Wt]),L=wt,P=Vt,X=_t,F=Wt),(ue.equals(I)===!1||Xe!==q)&&(o.blendColor(ue.r,ue.g,ue.b,Xe),I.copy(ue),q=Xe),x=G,w=!1}function se(G,bt){G.side===ta?xt(o.CULL_FACE):st(o.CULL_FACE);let wt=G.side===Yn;bt&&(wt=!wt),Qt(wt),G.blending===$s&&G.transparent===!1?Ve(ba):Ve(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),h.setFunc(G.depthFunc),h.setTest(G.depthTest),h.setMask(G.depthWrite),f.setMask(G.colorWrite);const Vt=G.stencilWrite;d.setTest(Vt),Vt&&(d.setMask(G.stencilWriteMask),d.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),d.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),Ft(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?st(o.SAMPLE_ALPHA_TO_COVERAGE):xt(o.SAMPLE_ALPHA_TO_COVERAGE)}function Qt(G){R!==G&&(G?o.frontFace(o.CW):o.frontFace(o.CCW),R=G)}function Nt(G){G!==JS?(st(o.CULL_FACE),G!==O&&(G===Kp?o.cullFace(o.BACK):G===$S?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):xt(o.CULL_FACE),O=G}function ie(G){G!==Z&&(V&&o.lineWidth(G),Z=G)}function Ft(G,bt,wt){G?(st(o.POLYGON_OFFSET_FILL),(it!==bt||ct!==wt)&&(o.polygonOffset(bt,wt),it=bt,ct=wt)):xt(o.POLYGON_OFFSET_FILL)}function le(G){G?st(o.SCISSOR_TEST):xt(o.SCISSOR_TEST)}function Ye(G){G===void 0&&(G=o.TEXTURE0+rt-1),gt!==G&&(o.activeTexture(G),gt=G)}function We(G,bt,wt){wt===void 0&&(gt===null?wt=o.TEXTURE0+rt-1:wt=gt);let Vt=vt[wt];Vt===void 0&&(Vt={type:void 0,texture:void 0},vt[wt]=Vt),(Vt.type!==G||Vt.texture!==bt)&&(gt!==wt&&(o.activeTexture(wt),gt=wt),o.bindTexture(G,bt||$[G]),Vt.type=G,Vt.texture=bt)}function U(){const G=vt[gt];G!==void 0&&G.type!==void 0&&(o.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function T(){try{o.compressedTexImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function nt(){try{o.compressedTexImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function pt(){try{o.texSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function St(){try{o.texSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ht(){try{o.compressedTexSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Xt(){try{o.compressedTexSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Rt(){try{o.texStorage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function jt(){try{o.texStorage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Kt(){try{o.texImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Tt(){try{o.texImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Pt(G){be.equals(G)===!1&&(o.scissor(G.x,G.y,G.z,G.w),be.copy(G))}function ne(G){B.equals(G)===!1&&(o.viewport(G.x,G.y,G.z,G.w),B.copy(G))}function Zt(G,bt){let wt=p.get(bt);wt===void 0&&(wt=new WeakMap,p.set(bt,wt));let Vt=wt.get(G);Vt===void 0&&(Vt=o.getUniformBlockIndex(bt,G.name),wt.set(G,Vt))}function zt(G,bt){const Vt=p.get(bt).get(G);g.get(bt)!==Vt&&(o.uniformBlockBinding(bt,Vt,G.__bindingPointIndex),g.set(bt,Vt))}function fe(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),h.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),v={},gt=null,vt={},m={},y=new WeakMap,M=[],A=null,C=!1,x=null,S=null,L=null,P=null,D=null,X=null,F=null,I=new Re(0,0,0),q=0,w=!1,R=null,O=null,Z=null,it=null,ct=null,be.set(0,0,o.canvas.width,o.canvas.height),B.set(0,0,o.canvas.width,o.canvas.height),f.reset(),h.reset(),d.reset()}return{buffers:{color:f,depth:h,stencil:d},enable:st,disable:xt,bindFramebuffer:Ut,drawBuffers:At,useProgram:Mt,setBlending:Ve,setMaterial:se,setFlipSided:Qt,setCullFace:Nt,setLineWidth:ie,setPolygonOffset:Ft,setScissorTest:le,activeTexture:Ye,bindTexture:We,unbindTexture:U,compressedTexImage2D:T,compressedTexImage3D:nt,texImage2D:Kt,texImage3D:Tt,updateUBOMapping:Zt,uniformBlockBinding:zt,texStorage2D:Rt,texStorage3D:jt,texSubImage2D:pt,texSubImage3D:St,compressedTexSubImage2D:ht,compressedTexSubImage3D:Xt,scissor:Pt,viewport:ne,reset:fe}}function Ob(o,e,i,r,u,f,h){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,g=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new ce,v=new WeakMap;let m;const y=new WeakMap;let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function A(U,T){return M?new OffscreenCanvas(U,T):wl("canvas")}function C(U,T,nt){let pt=1;const St=We(U);if((St.width>nt||St.height>nt)&&(pt=nt/Math.max(St.width,St.height)),pt<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){const ht=Math.floor(pt*St.width),Xt=Math.floor(pt*St.height);m===void 0&&(m=A(ht,Xt));const Rt=T?A(ht,Xt):m;return Rt.width=ht,Rt.height=Xt,Rt.getContext("2d").drawImage(U,0,0,ht,Xt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+St.width+"x"+St.height+") to ("+ht+"x"+Xt+")."),Rt}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+St.width+"x"+St.height+")."),U;return U}function x(U){return U.generateMipmaps}function S(U){o.generateMipmap(U)}function L(U){return U.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?o.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function P(U,T,nt,pt,St=!1){if(U!==null){if(o[U]!==void 0)return o[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let ht=T;if(T===o.RED&&(nt===o.FLOAT&&(ht=o.R32F),nt===o.HALF_FLOAT&&(ht=o.R16F),nt===o.UNSIGNED_BYTE&&(ht=o.R8)),T===o.RED_INTEGER&&(nt===o.UNSIGNED_BYTE&&(ht=o.R8UI),nt===o.UNSIGNED_SHORT&&(ht=o.R16UI),nt===o.UNSIGNED_INT&&(ht=o.R32UI),nt===o.BYTE&&(ht=o.R8I),nt===o.SHORT&&(ht=o.R16I),nt===o.INT&&(ht=o.R32I)),T===o.RG&&(nt===o.FLOAT&&(ht=o.RG32F),nt===o.HALF_FLOAT&&(ht=o.RG16F),nt===o.UNSIGNED_BYTE&&(ht=o.RG8)),T===o.RG_INTEGER&&(nt===o.UNSIGNED_BYTE&&(ht=o.RG8UI),nt===o.UNSIGNED_SHORT&&(ht=o.RG16UI),nt===o.UNSIGNED_INT&&(ht=o.RG32UI),nt===o.BYTE&&(ht=o.RG8I),nt===o.SHORT&&(ht=o.RG16I),nt===o.INT&&(ht=o.RG32I)),T===o.RGB_INTEGER&&(nt===o.UNSIGNED_BYTE&&(ht=o.RGB8UI),nt===o.UNSIGNED_SHORT&&(ht=o.RGB16UI),nt===o.UNSIGNED_INT&&(ht=o.RGB32UI),nt===o.BYTE&&(ht=o.RGB8I),nt===o.SHORT&&(ht=o.RGB16I),nt===o.INT&&(ht=o.RGB32I)),T===o.RGBA_INTEGER&&(nt===o.UNSIGNED_BYTE&&(ht=o.RGBA8UI),nt===o.UNSIGNED_SHORT&&(ht=o.RGBA16UI),nt===o.UNSIGNED_INT&&(ht=o.RGBA32UI),nt===o.BYTE&&(ht=o.RGBA8I),nt===o.SHORT&&(ht=o.RGBA16I),nt===o.INT&&(ht=o.RGBA32I)),T===o.RGB&&(nt===o.UNSIGNED_INT_5_9_9_9_REV&&(ht=o.RGB9_E5),nt===o.UNSIGNED_INT_10F_11F_11F_REV&&(ht=o.R11F_G11F_B10F)),T===o.RGBA){const Xt=St?Rl:Ce.getTransfer(pt);nt===o.FLOAT&&(ht=o.RGBA32F),nt===o.HALF_FLOAT&&(ht=o.RGBA16F),nt===o.UNSIGNED_BYTE&&(ht=Xt===He?o.SRGB8_ALPHA8:o.RGBA8),nt===o.UNSIGNED_SHORT_4_4_4_4&&(ht=o.RGBA4),nt===o.UNSIGNED_SHORT_5_5_5_1&&(ht=o.RGB5_A1)}return(ht===o.R16F||ht===o.R32F||ht===o.RG16F||ht===o.RG32F||ht===o.RGBA16F||ht===o.RGBA32F)&&e.get("EXT_color_buffer_float"),ht}function D(U,T){let nt;return U?T===null||T===ds||T===vo?nt=o.DEPTH24_STENCIL8:T===ea?nt=o.DEPTH32F_STENCIL8:T===_o&&(nt=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===ds||T===vo?nt=o.DEPTH_COMPONENT24:T===ea?nt=o.DEPTH_COMPONENT32F:T===_o&&(nt=o.DEPTH_COMPONENT16),nt}function X(U,T){return x(U)===!0||U.isFramebufferTexture&&U.minFilter!==xi&&U.minFilter!==Oi?Math.log2(Math.max(T.width,T.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?T.mipmaps.length:1}function F(U){const T=U.target;T.removeEventListener("dispose",F),q(T),T.isVideoTexture&&v.delete(T)}function I(U){const T=U.target;T.removeEventListener("dispose",I),R(T)}function q(U){const T=r.get(U);if(T.__webglInit===void 0)return;const nt=U.source,pt=y.get(nt);if(pt){const St=pt[T.__cacheKey];St.usedTimes--,St.usedTimes===0&&w(U),Object.keys(pt).length===0&&y.delete(nt)}r.remove(U)}function w(U){const T=r.get(U);o.deleteTexture(T.__webglTexture);const nt=U.source,pt=y.get(nt);delete pt[T.__cacheKey],h.memory.textures--}function R(U){const T=r.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),r.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let pt=0;pt<6;pt++){if(Array.isArray(T.__webglFramebuffer[pt]))for(let St=0;St<T.__webglFramebuffer[pt].length;St++)o.deleteFramebuffer(T.__webglFramebuffer[pt][St]);else o.deleteFramebuffer(T.__webglFramebuffer[pt]);T.__webglDepthbuffer&&o.deleteRenderbuffer(T.__webglDepthbuffer[pt])}else{if(Array.isArray(T.__webglFramebuffer))for(let pt=0;pt<T.__webglFramebuffer.length;pt++)o.deleteFramebuffer(T.__webglFramebuffer[pt]);else o.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&o.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&o.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let pt=0;pt<T.__webglColorRenderbuffer.length;pt++)T.__webglColorRenderbuffer[pt]&&o.deleteRenderbuffer(T.__webglColorRenderbuffer[pt]);T.__webglDepthRenderbuffer&&o.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const nt=U.textures;for(let pt=0,St=nt.length;pt<St;pt++){const ht=r.get(nt[pt]);ht.__webglTexture&&(o.deleteTexture(ht.__webglTexture),h.memory.textures--),r.remove(nt[pt])}r.remove(U)}let O=0;function Z(){O=0}function it(){const U=O;return U>=u.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+u.maxTextures),O+=1,U}function ct(U){const T=[];return T.push(U.wrapS),T.push(U.wrapT),T.push(U.wrapR||0),T.push(U.magFilter),T.push(U.minFilter),T.push(U.anisotropy),T.push(U.internalFormat),T.push(U.format),T.push(U.type),T.push(U.generateMipmaps),T.push(U.premultiplyAlpha),T.push(U.flipY),T.push(U.unpackAlignment),T.push(U.colorSpace),T.join()}function rt(U,T){const nt=r.get(U);if(U.isVideoTexture&&le(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&nt.__version!==U.version){const pt=U.image;if(pt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(pt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(nt,U,T);return}}else U.isExternalTexture&&(nt.__webglTexture=U.sourceTexture?U.sourceTexture:null);i.bindTexture(o.TEXTURE_2D,nt.__webglTexture,o.TEXTURE0+T)}function V(U,T){const nt=r.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&nt.__version!==U.version){$(nt,U,T);return}i.bindTexture(o.TEXTURE_2D_ARRAY,nt.__webglTexture,o.TEXTURE0+T)}function ut(U,T){const nt=r.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&nt.__version!==U.version){$(nt,U,T);return}i.bindTexture(o.TEXTURE_3D,nt.__webglTexture,o.TEXTURE0+T)}function k(U,T){const nt=r.get(U);if(U.version>0&&nt.__version!==U.version){st(nt,U,T);return}i.bindTexture(o.TEXTURE_CUBE_MAP,nt.__webglTexture,o.TEXTURE0+T)}const gt={[mo]:o.REPEAT,[fs]:o.CLAMP_TO_EDGE,[Xc]:o.MIRRORED_REPEAT},vt={[xi]:o.NEAREST,[Cy]:o.NEAREST_MIPMAP_NEAREST,[Ml]:o.NEAREST_MIPMAP_LINEAR,[Oi]:o.LINEAR,[kc]:o.LINEAR_MIPMAP_NEAREST,[hs]:o.LINEAR_MIPMAP_LINEAR},Gt={[Ny]:o.NEVER,[By]:o.ALWAYS,[Ly]:o.LESS,[dm]:o.LEQUAL,[Oy]:o.EQUAL,[Iy]:o.GEQUAL,[Py]:o.GREATER,[zy]:o.NOTEQUAL};function re(U,T){if(T.type===ea&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Oi||T.magFilter===kc||T.magFilter===Ml||T.magFilter===hs||T.minFilter===Oi||T.minFilter===kc||T.minFilter===Ml||T.minFilter===hs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(U,o.TEXTURE_WRAP_S,gt[T.wrapS]),o.texParameteri(U,o.TEXTURE_WRAP_T,gt[T.wrapT]),(U===o.TEXTURE_3D||U===o.TEXTURE_2D_ARRAY)&&o.texParameteri(U,o.TEXTURE_WRAP_R,gt[T.wrapR]),o.texParameteri(U,o.TEXTURE_MAG_FILTER,vt[T.magFilter]),o.texParameteri(U,o.TEXTURE_MIN_FILTER,vt[T.minFilter]),T.compareFunction&&(o.texParameteri(U,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(U,o.TEXTURE_COMPARE_FUNC,Gt[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===xi||T.minFilter!==Ml&&T.minFilter!==hs||T.type===ea&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||r.get(T).__currentAnisotropy){const nt=e.get("EXT_texture_filter_anisotropic");o.texParameterf(U,nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,u.getMaxAnisotropy())),r.get(T).__currentAnisotropy=T.anisotropy}}}function be(U,T){let nt=!1;U.__webglInit===void 0&&(U.__webglInit=!0,T.addEventListener("dispose",F));const pt=T.source;let St=y.get(pt);St===void 0&&(St={},y.set(pt,St));const ht=ct(T);if(ht!==U.__cacheKey){St[ht]===void 0&&(St[ht]={texture:o.createTexture(),usedTimes:0},h.memory.textures++,nt=!0),St[ht].usedTimes++;const Xt=St[U.__cacheKey];Xt!==void 0&&(St[U.__cacheKey].usedTimes--,Xt.usedTimes===0&&w(T)),U.__cacheKey=ht,U.__webglTexture=St[ht].texture}return nt}function B(U,T,nt){return Math.floor(Math.floor(U/nt)/T)}function ft(U,T,nt,pt){const ht=U.updateRanges;if(ht.length===0)i.texSubImage2D(o.TEXTURE_2D,0,0,0,T.width,T.height,nt,pt,T.data);else{ht.sort((Tt,Pt)=>Tt.start-Pt.start);let Xt=0;for(let Tt=1;Tt<ht.length;Tt++){const Pt=ht[Xt],ne=ht[Tt],Zt=Pt.start+Pt.count,zt=B(ne.start,T.width,4),fe=B(Pt.start,T.width,4);ne.start<=Zt+1&&zt===fe&&B(ne.start+ne.count-1,T.width,4)===zt?Pt.count=Math.max(Pt.count,ne.start+ne.count-Pt.start):(++Xt,ht[Xt]=ne)}ht.length=Xt+1;const Rt=o.getParameter(o.UNPACK_ROW_LENGTH),jt=o.getParameter(o.UNPACK_SKIP_PIXELS),Kt=o.getParameter(o.UNPACK_SKIP_ROWS);o.pixelStorei(o.UNPACK_ROW_LENGTH,T.width);for(let Tt=0,Pt=ht.length;Tt<Pt;Tt++){const ne=ht[Tt],Zt=Math.floor(ne.start/4),zt=Math.ceil(ne.count/4),fe=Zt%T.width,G=Math.floor(Zt/T.width),bt=zt,wt=1;o.pixelStorei(o.UNPACK_SKIP_PIXELS,fe),o.pixelStorei(o.UNPACK_SKIP_ROWS,G),i.texSubImage2D(o.TEXTURE_2D,0,fe,G,bt,wt,nt,pt,T.data)}U.clearUpdateRanges(),o.pixelStorei(o.UNPACK_ROW_LENGTH,Rt),o.pixelStorei(o.UNPACK_SKIP_PIXELS,jt),o.pixelStorei(o.UNPACK_SKIP_ROWS,Kt)}}function $(U,T,nt){let pt=o.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(pt=o.TEXTURE_2D_ARRAY),T.isData3DTexture&&(pt=o.TEXTURE_3D);const St=be(U,T),ht=T.source;i.bindTexture(pt,U.__webglTexture,o.TEXTURE0+nt);const Xt=r.get(ht);if(ht.version!==Xt.__version||St===!0){i.activeTexture(o.TEXTURE0+nt);const Rt=Ce.getPrimaries(Ce.workingColorSpace),jt=T.colorSpace===Ra?null:Ce.getPrimaries(T.colorSpace),Kt=T.colorSpace===Ra||Rt===jt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,T.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,T.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt);let Tt=C(T.image,!1,u.maxTextureSize);Tt=Ye(T,Tt);const Pt=f.convert(T.format,T.colorSpace),ne=f.convert(T.type);let Zt=P(T.internalFormat,Pt,ne,T.colorSpace,T.isVideoTexture);re(pt,T);let zt;const fe=T.mipmaps,G=T.isVideoTexture!==!0,bt=Xt.__version===void 0||St===!0,wt=ht.dataReady,Vt=X(T,Tt);if(T.isDepthTexture)Zt=D(T.format===yo,T.type),bt&&(G?i.texStorage2D(o.TEXTURE_2D,1,Zt,Tt.width,Tt.height):i.texImage2D(o.TEXTURE_2D,0,Zt,Tt.width,Tt.height,0,Pt,ne,null));else if(T.isDataTexture)if(fe.length>0){G&&bt&&i.texStorage2D(o.TEXTURE_2D,Vt,Zt,fe[0].width,fe[0].height);for(let yt=0,_t=fe.length;yt<_t;yt++)zt=fe[yt],G?wt&&i.texSubImage2D(o.TEXTURE_2D,yt,0,0,zt.width,zt.height,Pt,ne,zt.data):i.texImage2D(o.TEXTURE_2D,yt,Zt,zt.width,zt.height,0,Pt,ne,zt.data);T.generateMipmaps=!1}else G?(bt&&i.texStorage2D(o.TEXTURE_2D,Vt,Zt,Tt.width,Tt.height),wt&&ft(T,Tt,Pt,ne)):i.texImage2D(o.TEXTURE_2D,0,Zt,Tt.width,Tt.height,0,Pt,ne,Tt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){G&&bt&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Vt,Zt,fe[0].width,fe[0].height,Tt.depth);for(let yt=0,_t=fe.length;yt<_t;yt++)if(zt=fe[yt],T.format!==Mi)if(Pt!==null)if(G){if(wt)if(T.layerUpdates.size>0){const Wt=$m(zt.width,zt.height,T.format,T.type);for(const ue of T.layerUpdates){const Xe=zt.data.subarray(ue*Wt/zt.data.BYTES_PER_ELEMENT,(ue+1)*Wt/zt.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,yt,0,0,ue,zt.width,zt.height,1,Pt,Xe)}T.clearLayerUpdates()}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,yt,0,0,0,zt.width,zt.height,Tt.depth,Pt,zt.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,yt,Zt,zt.width,zt.height,Tt.depth,0,zt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else G?wt&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,yt,0,0,0,zt.width,zt.height,Tt.depth,Pt,ne,zt.data):i.texImage3D(o.TEXTURE_2D_ARRAY,yt,Zt,zt.width,zt.height,Tt.depth,0,Pt,ne,zt.data)}else{G&&bt&&i.texStorage2D(o.TEXTURE_2D,Vt,Zt,fe[0].width,fe[0].height);for(let yt=0,_t=fe.length;yt<_t;yt++)zt=fe[yt],T.format!==Mi?Pt!==null?G?wt&&i.compressedTexSubImage2D(o.TEXTURE_2D,yt,0,0,zt.width,zt.height,Pt,zt.data):i.compressedTexImage2D(o.TEXTURE_2D,yt,Zt,zt.width,zt.height,0,zt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):G?wt&&i.texSubImage2D(o.TEXTURE_2D,yt,0,0,zt.width,zt.height,Pt,ne,zt.data):i.texImage2D(o.TEXTURE_2D,yt,Zt,zt.width,zt.height,0,Pt,ne,zt.data)}else if(T.isDataArrayTexture)if(G){if(bt&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Vt,Zt,Tt.width,Tt.height,Tt.depth),wt)if(T.layerUpdates.size>0){const yt=$m(Tt.width,Tt.height,T.format,T.type);for(const _t of T.layerUpdates){const Wt=Tt.data.subarray(_t*yt/Tt.data.BYTES_PER_ELEMENT,(_t+1)*yt/Tt.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,_t,Tt.width,Tt.height,1,Pt,ne,Wt)}T.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,Tt.width,Tt.height,Tt.depth,Pt,ne,Tt.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,Zt,Tt.width,Tt.height,Tt.depth,0,Pt,ne,Tt.data);else if(T.isData3DTexture)G?(bt&&i.texStorage3D(o.TEXTURE_3D,Vt,Zt,Tt.width,Tt.height,Tt.depth),wt&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,Tt.width,Tt.height,Tt.depth,Pt,ne,Tt.data)):i.texImage3D(o.TEXTURE_3D,0,Zt,Tt.width,Tt.height,Tt.depth,0,Pt,ne,Tt.data);else if(T.isFramebufferTexture){if(bt)if(G)i.texStorage2D(o.TEXTURE_2D,Vt,Zt,Tt.width,Tt.height);else{let yt=Tt.width,_t=Tt.height;for(let Wt=0;Wt<Vt;Wt++)i.texImage2D(o.TEXTURE_2D,Wt,Zt,yt,_t,0,Pt,ne,null),yt>>=1,_t>>=1}}else if(fe.length>0){if(G&&bt){const yt=We(fe[0]);i.texStorage2D(o.TEXTURE_2D,Vt,Zt,yt.width,yt.height)}for(let yt=0,_t=fe.length;yt<_t;yt++)zt=fe[yt],G?wt&&i.texSubImage2D(o.TEXTURE_2D,yt,0,0,Pt,ne,zt):i.texImage2D(o.TEXTURE_2D,yt,Zt,Pt,ne,zt);T.generateMipmaps=!1}else if(G){if(bt){const yt=We(Tt);i.texStorage2D(o.TEXTURE_2D,Vt,Zt,yt.width,yt.height)}wt&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Pt,ne,Tt)}else i.texImage2D(o.TEXTURE_2D,0,Zt,Pt,ne,Tt);x(T)&&S(pt),Xt.__version=ht.version,T.onUpdate&&T.onUpdate(T)}U.__version=T.version}function st(U,T,nt){if(T.image.length!==6)return;const pt=be(U,T),St=T.source;i.bindTexture(o.TEXTURE_CUBE_MAP,U.__webglTexture,o.TEXTURE0+nt);const ht=r.get(St);if(St.version!==ht.__version||pt===!0){i.activeTexture(o.TEXTURE0+nt);const Xt=Ce.getPrimaries(Ce.workingColorSpace),Rt=T.colorSpace===Ra?null:Ce.getPrimaries(T.colorSpace),jt=T.colorSpace===Ra||Xt===Rt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,T.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,T.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,jt);const Kt=T.isCompressedTexture||T.image[0].isCompressedTexture,Tt=T.image[0]&&T.image[0].isDataTexture,Pt=[];for(let _t=0;_t<6;_t++)!Kt&&!Tt?Pt[_t]=C(T.image[_t],!0,u.maxCubemapSize):Pt[_t]=Tt?T.image[_t].image:T.image[_t],Pt[_t]=Ye(T,Pt[_t]);const ne=Pt[0],Zt=f.convert(T.format,T.colorSpace),zt=f.convert(T.type),fe=P(T.internalFormat,Zt,zt,T.colorSpace),G=T.isVideoTexture!==!0,bt=ht.__version===void 0||pt===!0,wt=St.dataReady;let Vt=X(T,ne);re(o.TEXTURE_CUBE_MAP,T);let yt;if(Kt){G&&bt&&i.texStorage2D(o.TEXTURE_CUBE_MAP,Vt,fe,ne.width,ne.height);for(let _t=0;_t<6;_t++){yt=Pt[_t].mipmaps;for(let Wt=0;Wt<yt.length;Wt++){const ue=yt[Wt];T.format!==Mi?Zt!==null?G?wt&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Wt,0,0,ue.width,ue.height,Zt,ue.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Wt,fe,ue.width,ue.height,0,ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):G?wt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Wt,0,0,ue.width,ue.height,Zt,zt,ue.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Wt,fe,ue.width,ue.height,0,Zt,zt,ue.data)}}}else{if(yt=T.mipmaps,G&&bt){yt.length>0&&Vt++;const _t=We(Pt[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,Vt,fe,_t.width,_t.height)}for(let _t=0;_t<6;_t++)if(Tt){G?wt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,Pt[_t].width,Pt[_t].height,Zt,zt,Pt[_t].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,fe,Pt[_t].width,Pt[_t].height,0,Zt,zt,Pt[_t].data);for(let Wt=0;Wt<yt.length;Wt++){const Xe=yt[Wt].image[_t].image;G?wt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Wt+1,0,0,Xe.width,Xe.height,Zt,zt,Xe.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Wt+1,fe,Xe.width,Xe.height,0,Zt,zt,Xe.data)}}else{G?wt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,Zt,zt,Pt[_t]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,fe,Zt,zt,Pt[_t]);for(let Wt=0;Wt<yt.length;Wt++){const ue=yt[Wt];G?wt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Wt+1,0,0,Zt,zt,ue.image[_t]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Wt+1,fe,Zt,zt,ue.image[_t])}}}x(T)&&S(o.TEXTURE_CUBE_MAP),ht.__version=St.version,T.onUpdate&&T.onUpdate(T)}U.__version=T.version}function xt(U,T,nt,pt,St,ht){const Xt=f.convert(nt.format,nt.colorSpace),Rt=f.convert(nt.type),jt=P(nt.internalFormat,Xt,Rt,nt.colorSpace),Kt=r.get(T),Tt=r.get(nt);if(Tt.__renderTarget=T,!Kt.__hasExternalTextures){const Pt=Math.max(1,T.width>>ht),ne=Math.max(1,T.height>>ht);St===o.TEXTURE_3D||St===o.TEXTURE_2D_ARRAY?i.texImage3D(St,ht,jt,Pt,ne,T.depth,0,Xt,Rt,null):i.texImage2D(St,ht,jt,Pt,ne,0,Xt,Rt,null)}i.bindFramebuffer(o.FRAMEBUFFER,U),Ft(T)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,pt,St,Tt.__webglTexture,0,ie(T)):(St===o.TEXTURE_2D||St>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&St<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,pt,St,Tt.__webglTexture,ht),i.bindFramebuffer(o.FRAMEBUFFER,null)}function Ut(U,T,nt){if(o.bindRenderbuffer(o.RENDERBUFFER,U),T.depthBuffer){const pt=T.depthTexture,St=pt&&pt.isDepthTexture?pt.type:null,ht=D(T.stencilBuffer,St),Xt=T.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Rt=ie(T);Ft(T)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Rt,ht,T.width,T.height):nt?o.renderbufferStorageMultisample(o.RENDERBUFFER,Rt,ht,T.width,T.height):o.renderbufferStorage(o.RENDERBUFFER,ht,T.width,T.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Xt,o.RENDERBUFFER,U)}else{const pt=T.textures;for(let St=0;St<pt.length;St++){const ht=pt[St],Xt=f.convert(ht.format,ht.colorSpace),Rt=f.convert(ht.type),jt=P(ht.internalFormat,Xt,Rt,ht.colorSpace),Kt=ie(T);nt&&Ft(T)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,Kt,jt,T.width,T.height):Ft(T)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Kt,jt,T.width,T.height):o.renderbufferStorage(o.RENDERBUFFER,jt,T.width,T.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function At(U,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(o.FRAMEBUFFER,U),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const pt=r.get(T.depthTexture);pt.__renderTarget=T,(!pt.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),rt(T.depthTexture,0);const St=pt.__webglTexture,ht=ie(T);if(T.depthTexture.format===So)Ft(T)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,St,0,ht):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,St,0);else if(T.depthTexture.format===yo)Ft(T)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,St,0,ht):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,St,0);else throw new Error("Unknown depthTexture format")}function Mt(U){const T=r.get(U),nt=U.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==U.depthTexture){const pt=U.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),pt){const St=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,pt.removeEventListener("dispose",St)};pt.addEventListener("dispose",St),T.__depthDisposeCallback=St}T.__boundDepthTexture=pt}if(U.depthTexture&&!T.__autoAllocateDepthBuffer){if(nt)throw new Error("target.depthTexture not supported in Cube render targets");const pt=U.texture.mipmaps;pt&&pt.length>0?At(T.__webglFramebuffer[0],U):At(T.__webglFramebuffer,U)}else if(nt){T.__webglDepthbuffer=[];for(let pt=0;pt<6;pt++)if(i.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer[pt]),T.__webglDepthbuffer[pt]===void 0)T.__webglDepthbuffer[pt]=o.createRenderbuffer(),Ut(T.__webglDepthbuffer[pt],U,!1);else{const St=U.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,ht=T.__webglDepthbuffer[pt];o.bindRenderbuffer(o.RENDERBUFFER,ht),o.framebufferRenderbuffer(o.FRAMEBUFFER,St,o.RENDERBUFFER,ht)}}else{const pt=U.texture.mipmaps;if(pt&&pt.length>0?i.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer[0]):i.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=o.createRenderbuffer(),Ut(T.__webglDepthbuffer,U,!1);else{const St=U.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,ht=T.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,ht),o.framebufferRenderbuffer(o.FRAMEBUFFER,St,o.RENDERBUFFER,ht)}}i.bindFramebuffer(o.FRAMEBUFFER,null)}function qt(U,T,nt){const pt=r.get(U);T!==void 0&&xt(pt.__webglFramebuffer,U,U.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),nt!==void 0&&Mt(U)}function z(U){const T=U.texture,nt=r.get(U),pt=r.get(T);U.addEventListener("dispose",I);const St=U.textures,ht=U.isWebGLCubeRenderTarget===!0,Xt=St.length>1;if(Xt||(pt.__webglTexture===void 0&&(pt.__webglTexture=o.createTexture()),pt.__version=T.version,h.memory.textures++),ht){nt.__webglFramebuffer=[];for(let Rt=0;Rt<6;Rt++)if(T.mipmaps&&T.mipmaps.length>0){nt.__webglFramebuffer[Rt]=[];for(let jt=0;jt<T.mipmaps.length;jt++)nt.__webglFramebuffer[Rt][jt]=o.createFramebuffer()}else nt.__webglFramebuffer[Rt]=o.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){nt.__webglFramebuffer=[];for(let Rt=0;Rt<T.mipmaps.length;Rt++)nt.__webglFramebuffer[Rt]=o.createFramebuffer()}else nt.__webglFramebuffer=o.createFramebuffer();if(Xt)for(let Rt=0,jt=St.length;Rt<jt;Rt++){const Kt=r.get(St[Rt]);Kt.__webglTexture===void 0&&(Kt.__webglTexture=o.createTexture(),h.memory.textures++)}if(U.samples>0&&Ft(U)===!1){nt.__webglMultisampledFramebuffer=o.createFramebuffer(),nt.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,nt.__webglMultisampledFramebuffer);for(let Rt=0;Rt<St.length;Rt++){const jt=St[Rt];nt.__webglColorRenderbuffer[Rt]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,nt.__webglColorRenderbuffer[Rt]);const Kt=f.convert(jt.format,jt.colorSpace),Tt=f.convert(jt.type),Pt=P(jt.internalFormat,Kt,Tt,jt.colorSpace,U.isXRRenderTarget===!0),ne=ie(U);o.renderbufferStorageMultisample(o.RENDERBUFFER,ne,Pt,U.width,U.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Rt,o.RENDERBUFFER,nt.__webglColorRenderbuffer[Rt])}o.bindRenderbuffer(o.RENDERBUFFER,null),U.depthBuffer&&(nt.__webglDepthRenderbuffer=o.createRenderbuffer(),Ut(nt.__webglDepthRenderbuffer,U,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(ht){i.bindTexture(o.TEXTURE_CUBE_MAP,pt.__webglTexture),re(o.TEXTURE_CUBE_MAP,T);for(let Rt=0;Rt<6;Rt++)if(T.mipmaps&&T.mipmaps.length>0)for(let jt=0;jt<T.mipmaps.length;jt++)xt(nt.__webglFramebuffer[Rt][jt],U,T,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,jt);else xt(nt.__webglFramebuffer[Rt],U,T,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0);x(T)&&S(o.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(Xt){for(let Rt=0,jt=St.length;Rt<jt;Rt++){const Kt=St[Rt],Tt=r.get(Kt);let Pt=o.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(Pt=U.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(Pt,Tt.__webglTexture),re(Pt,Kt),xt(nt.__webglFramebuffer,U,Kt,o.COLOR_ATTACHMENT0+Rt,Pt,0),x(Kt)&&S(Pt)}i.unbindTexture()}else{let Rt=o.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(Rt=U.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(Rt,pt.__webglTexture),re(Rt,T),T.mipmaps&&T.mipmaps.length>0)for(let jt=0;jt<T.mipmaps.length;jt++)xt(nt.__webglFramebuffer[jt],U,T,o.COLOR_ATTACHMENT0,Rt,jt);else xt(nt.__webglFramebuffer,U,T,o.COLOR_ATTACHMENT0,Rt,0);x(T)&&S(Rt),i.unbindTexture()}U.depthBuffer&&Mt(U)}function Ve(U){const T=U.textures;for(let nt=0,pt=T.length;nt<pt;nt++){const St=T[nt];if(x(St)){const ht=L(U),Xt=r.get(St).__webglTexture;i.bindTexture(ht,Xt),S(ht),i.unbindTexture()}}}const se=[],Qt=[];function Nt(U){if(U.samples>0){if(Ft(U)===!1){const T=U.textures,nt=U.width,pt=U.height;let St=o.COLOR_BUFFER_BIT;const ht=U.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Xt=r.get(U),Rt=T.length>1;if(Rt)for(let Kt=0;Kt<T.length;Kt++)i.bindFramebuffer(o.FRAMEBUFFER,Xt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Kt,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,Xt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Kt,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,Xt.__webglMultisampledFramebuffer);const jt=U.texture.mipmaps;jt&&jt.length>0?i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Xt.__webglFramebuffer[0]):i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Xt.__webglFramebuffer);for(let Kt=0;Kt<T.length;Kt++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(St|=o.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(St|=o.STENCIL_BUFFER_BIT)),Rt){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Xt.__webglColorRenderbuffer[Kt]);const Tt=r.get(T[Kt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,Tt,0)}o.blitFramebuffer(0,0,nt,pt,0,0,nt,pt,St,o.NEAREST),g===!0&&(se.length=0,Qt.length=0,se.push(o.COLOR_ATTACHMENT0+Kt),U.depthBuffer&&U.resolveDepthBuffer===!1&&(se.push(ht),Qt.push(ht),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,Qt)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,se))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Rt)for(let Kt=0;Kt<T.length;Kt++){i.bindFramebuffer(o.FRAMEBUFFER,Xt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Kt,o.RENDERBUFFER,Xt.__webglColorRenderbuffer[Kt]);const Tt=r.get(T[Kt]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,Xt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Kt,o.TEXTURE_2D,Tt,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Xt.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&g){const T=U.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[T])}}}function ie(U){return Math.min(u.maxSamples,U.samples)}function Ft(U){const T=r.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function le(U){const T=h.render.frame;v.get(U)!==T&&(v.set(U,T),U.update())}function Ye(U,T){const nt=U.colorSpace,pt=U.format,St=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||nt!==ir&&nt!==Ra&&(Ce.getTransfer(nt)===He?(pt!==Mi||St!==Pi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",nt)),T}function We(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(p.width=U.naturalWidth||U.width,p.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(p.width=U.displayWidth,p.height=U.displayHeight):(p.width=U.width,p.height=U.height),p}this.allocateTextureUnit=it,this.resetTextureUnits=Z,this.setTexture2D=rt,this.setTexture2DArray=V,this.setTexture3D=ut,this.setTextureCube=k,this.rebindTextures=qt,this.setupRenderTarget=z,this.updateRenderTargetMipmap=Ve,this.updateMultisampleRenderTarget=Nt,this.setupDepthRenderbuffer=Mt,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=Ft}function Pb(o,e){function i(r,u=Ra){let f;const h=Ce.getTransfer(u);if(r===Pi)return o.UNSIGNED_BYTE;if(r===qc)return o.UNSIGNED_SHORT_4_4_4_4;if(r===Wc)return o.UNSIGNED_SHORT_5_5_5_1;if(r===sm)return o.UNSIGNED_INT_5_9_9_9_REV;if(r===rm)return o.UNSIGNED_INT_10F_11F_11F_REV;if(r===im)return o.BYTE;if(r===am)return o.SHORT;if(r===_o)return o.UNSIGNED_SHORT;if(r===Yc)return o.INT;if(r===ds)return o.UNSIGNED_INT;if(r===ea)return o.FLOAT;if(r===go)return o.HALF_FLOAT;if(r===om)return o.ALPHA;if(r===lm)return o.RGB;if(r===Mi)return o.RGBA;if(r===So)return o.DEPTH_COMPONENT;if(r===yo)return o.DEPTH_STENCIL;if(r===um)return o.RED;if(r===jc)return o.RED_INTEGER;if(r===cm)return o.RG;if(r===Zc)return o.RG_INTEGER;if(r===Kc)return o.RGBA_INTEGER;if(r===El||r===Tl||r===bl||r===Al)if(h===He)if(f=e.get("WEBGL_compressed_texture_s3tc_srgb"),f!==null){if(r===El)return f.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Tl)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===bl)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Al)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(f=e.get("WEBGL_compressed_texture_s3tc"),f!==null){if(r===El)return f.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Tl)return f.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===bl)return f.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Al)return f.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Qc||r===Jc||r===$c||r===tf)if(f=e.get("WEBGL_compressed_texture_pvrtc"),f!==null){if(r===Qc)return f.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Jc)return f.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===$c)return f.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===tf)return f.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===ef||r===nf||r===af)if(f=e.get("WEBGL_compressed_texture_etc"),f!==null){if(r===ef||r===nf)return h===He?f.COMPRESSED_SRGB8_ETC2:f.COMPRESSED_RGB8_ETC2;if(r===af)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:f.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===sf||r===rf||r===of||r===lf||r===uf||r===cf||r===ff||r===hf||r===df||r===pf||r===mf||r===_f||r===gf||r===vf)if(f=e.get("WEBGL_compressed_texture_astc"),f!==null){if(r===sf)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:f.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===rf)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:f.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===of)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:f.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===lf)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:f.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===uf)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:f.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===cf)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:f.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===ff)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:f.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===hf)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:f.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===df)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:f.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===pf)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:f.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===mf)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:f.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===_f)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:f.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===gf)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:f.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===vf)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:f.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Sf||r===yf||r===xf)if(f=e.get("EXT_texture_compression_bptc"),f!==null){if(r===Sf)return h===He?f.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:f.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===yf)return f.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===xf)return f.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Mf||r===Ef||r===Tf||r===bf)if(f=e.get("EXT_texture_compression_rgtc"),f!==null){if(r===Mf)return f.COMPRESSED_RED_RGTC1_EXT;if(r===Ef)return f.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Tf)return f.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===bf)return f.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===vo?o.UNSIGNED_INT_24_8:o[r]!==void 0?o[r]:null}return{convert:i}}const zb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ib=`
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

}`;class Bb{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i){if(this.texture===null){const r=new Ym(e.texture);(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,r=new La({vertexShader:zb,fragmentShader:Ib,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new Fi(new jl(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Fb extends ps{constructor(e,i){super();const r=this;let u=null,f=1,h=null,d="local-floor",g=1,p=null,v=null,m=null,y=null,M=null,A=null;const C=typeof XRWebGLBinding<"u",x=new Bb,S={},L=i.getContextAttributes();let P=null,D=null;const X=[],F=[],I=new ce;let q=null;const w=new Ri;w.viewport=new en;const R=new Ri;R.viewport=new en;const O=[w,R],Z=new Bx;let it=null,ct=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let st=X[$];return st===void 0&&(st=new Qf,X[$]=st),st.getTargetRaySpace()},this.getControllerGrip=function($){let st=X[$];return st===void 0&&(st=new Qf,X[$]=st),st.getGripSpace()},this.getHand=function($){let st=X[$];return st===void 0&&(st=new Qf,X[$]=st),st.getHandSpace()};function rt($){const st=F.indexOf($.inputSource);if(st===-1)return;const xt=X[st];xt!==void 0&&(xt.update($.inputSource,$.frame,p||h),xt.dispatchEvent({type:$.type,data:$.inputSource}))}function V(){u.removeEventListener("select",rt),u.removeEventListener("selectstart",rt),u.removeEventListener("selectend",rt),u.removeEventListener("squeeze",rt),u.removeEventListener("squeezestart",rt),u.removeEventListener("squeezeend",rt),u.removeEventListener("end",V),u.removeEventListener("inputsourceschange",ut);for(let $=0;$<X.length;$++){const st=F[$];st!==null&&(F[$]=null,X[$].disconnect(st))}it=null,ct=null,x.reset();for(const $ in S)delete S[$];e.setRenderTarget(P),M=null,y=null,m=null,u=null,D=null,ft.stop(),r.isPresenting=!1,e.setPixelRatio(q),e.setSize(I.width,I.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){f=$,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){d=$,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||h},this.setReferenceSpace=function($){p=$},this.getBaseLayer=function(){return y!==null?y:M},this.getBinding=function(){return m===null&&C&&(m=new XRWebGLBinding(u,i)),m},this.getFrame=function(){return A},this.getSession=function(){return u},this.setSession=async function($){if(u=$,u!==null){if(P=e.getRenderTarget(),u.addEventListener("select",rt),u.addEventListener("selectstart",rt),u.addEventListener("selectend",rt),u.addEventListener("squeeze",rt),u.addEventListener("squeezestart",rt),u.addEventListener("squeezeend",rt),u.addEventListener("end",V),u.addEventListener("inputsourceschange",ut),L.xrCompatible!==!0&&await i.makeXRCompatible(),q=e.getPixelRatio(),e.getSize(I),C&&"createProjectionLayer"in XRWebGLBinding.prototype){let xt=null,Ut=null,At=null;L.depth&&(At=L.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,xt=L.stencil?yo:So,Ut=L.stencil?vo:ds);const Mt={colorFormat:i.RGBA8,depthFormat:At,scaleFactor:f};m=this.getBinding(),y=m.createProjectionLayer(Mt),u.updateRenderState({layers:[y]}),e.setPixelRatio(1),e.setSize(y.textureWidth,y.textureHeight,!1),D=new _s(y.textureWidth,y.textureHeight,{format:Mi,type:Pi,depthTexture:new km(y.textureWidth,y.textureHeight,Ut,void 0,void 0,void 0,void 0,void 0,void 0,xt),stencilBuffer:L.stencil,colorSpace:e.outputColorSpace,samples:L.antialias?4:0,resolveDepthBuffer:y.ignoreDepthValues===!1,resolveStencilBuffer:y.ignoreDepthValues===!1})}else{const xt={antialias:L.antialias,alpha:!0,depth:L.depth,stencil:L.stencil,framebufferScaleFactor:f};M=new XRWebGLLayer(u,i,xt),u.updateRenderState({baseLayer:M}),e.setPixelRatio(1),e.setSize(M.framebufferWidth,M.framebufferHeight,!1),D=new _s(M.framebufferWidth,M.framebufferHeight,{format:Mi,type:Pi,colorSpace:e.outputColorSpace,stencilBuffer:L.stencil,resolveDepthBuffer:M.ignoreDepthValues===!1,resolveStencilBuffer:M.ignoreDepthValues===!1})}D.isXRRenderTarget=!0,this.setFoveation(g),p=null,h=await u.requestReferenceSpace(d),ft.setContext(u),ft.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(u!==null)return u.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function ut($){for(let st=0;st<$.removed.length;st++){const xt=$.removed[st],Ut=F.indexOf(xt);Ut>=0&&(F[Ut]=null,X[Ut].disconnect(xt))}for(let st=0;st<$.added.length;st++){const xt=$.added[st];let Ut=F.indexOf(xt);if(Ut===-1){for(let Mt=0;Mt<X.length;Mt++)if(Mt>=F.length){F.push(xt),Ut=Mt;break}else if(F[Mt]===null){F[Mt]=xt,Ut=Mt;break}if(Ut===-1)break}const At=X[Ut];At&&At.connect(xt)}}const k=new tt,gt=new tt;function vt($,st,xt){k.setFromMatrixPosition(st.matrixWorld),gt.setFromMatrixPosition(xt.matrixWorld);const Ut=k.distanceTo(gt),At=st.projectionMatrix.elements,Mt=xt.projectionMatrix.elements,qt=At[14]/(At[10]-1),z=At[14]/(At[10]+1),Ve=(At[9]+1)/At[5],se=(At[9]-1)/At[5],Qt=(At[8]-1)/At[0],Nt=(Mt[8]+1)/Mt[0],ie=qt*Qt,Ft=qt*Nt,le=Ut/(-Qt+Nt),Ye=le*-Qt;if(st.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Ye),$.translateZ(le),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),At[10]===-1)$.projectionMatrix.copy(st.projectionMatrix),$.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{const We=qt+le,U=z+le,T=ie-Ye,nt=Ft+(Ut-Ye),pt=Ve*z/U*We,St=se*z/U*We;$.projectionMatrix.makePerspective(T,nt,pt,St,We,U),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function Gt($,st){st===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(st.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(u===null)return;let st=$.near,xt=$.far;x.texture!==null&&(x.depthNear>0&&(st=x.depthNear),x.depthFar>0&&(xt=x.depthFar)),Z.near=R.near=w.near=st,Z.far=R.far=w.far=xt,(it!==Z.near||ct!==Z.far)&&(u.updateRenderState({depthNear:Z.near,depthFar:Z.far}),it=Z.near,ct=Z.far),Z.layers.mask=$.layers.mask|6,w.layers.mask=Z.layers.mask&3,R.layers.mask=Z.layers.mask&5;const Ut=$.parent,At=Z.cameras;Gt(Z,Ut);for(let Mt=0;Mt<At.length;Mt++)Gt(At[Mt],Ut);At.length===2?vt(Z,w,R):Z.projectionMatrix.copy(w.projectionMatrix),re($,Z,Ut)};function re($,st,xt){xt===null?$.matrix.copy(st.matrixWorld):($.matrix.copy(xt.matrixWorld),$.matrix.invert(),$.matrix.multiply(st.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(st.projectionMatrix),$.projectionMatrixInverse.copy(st.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Mo*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return Z},this.getFoveation=function(){if(!(y===null&&M===null))return g},this.setFoveation=function($){g=$,y!==null&&(y.fixedFoveation=$),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=$)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(Z)},this.getCameraTexture=function($){return S[$]};let be=null;function B($,st){if(v=st.getViewerPose(p||h),A=st,v!==null){const xt=v.views;M!==null&&(e.setRenderTargetFramebuffer(D,M.framebuffer),e.setRenderTarget(D));let Ut=!1;xt.length!==Z.cameras.length&&(Z.cameras.length=0,Ut=!0);for(let z=0;z<xt.length;z++){const Ve=xt[z];let se=null;if(M!==null)se=M.getViewport(Ve);else{const Nt=m.getViewSubImage(y,Ve);se=Nt.viewport,z===0&&(e.setRenderTargetTextures(D,Nt.colorTexture,Nt.depthStencilTexture),e.setRenderTarget(D))}let Qt=O[z];Qt===void 0&&(Qt=new Ri,Qt.layers.enable(z),Qt.viewport=new en,O[z]=Qt),Qt.matrix.fromArray(Ve.transform.matrix),Qt.matrix.decompose(Qt.position,Qt.quaternion,Qt.scale),Qt.projectionMatrix.fromArray(Ve.projectionMatrix),Qt.projectionMatrixInverse.copy(Qt.projectionMatrix).invert(),Qt.viewport.set(se.x,se.y,se.width,se.height),z===0&&(Z.matrix.copy(Qt.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale)),Ut===!0&&Z.cameras.push(Qt)}const At=u.enabledFeatures;if(At&&At.includes("depth-sensing")&&u.depthUsage=="gpu-optimized"&&C){m=r.getBinding();const z=m.getDepthInformation(xt[0]);z&&z.isValid&&z.texture&&x.init(z,u.renderState)}if(At&&At.includes("camera-access")&&C){e.state.unbindTexture(),m=r.getBinding();for(let z=0;z<xt.length;z++){const Ve=xt[z].camera;if(Ve){let se=S[Ve];se||(se=new Ym,S[Ve]=se);const Qt=m.getCameraImage(Ve);se.sourceTexture=Qt}}}}for(let xt=0;xt<X.length;xt++){const Ut=F[xt],At=X[xt];Ut!==null&&At!==void 0&&At.update(Ut,st,p||h)}be&&be($,st),st.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:st}),A=null}const ft=new t_;ft.setAnimationLoop(B),this.setAnimationLoop=function($){be=$},this.dispose=function(){}}}const As=new Ii,Hb=new nn;function Gb(o,e){function i(x,S){x.matrixAutoUpdate===!0&&x.updateMatrix(),S.value.copy(x.matrix)}function r(x,S){S.color.getRGB(x.fogColor.value,Fm(o)),S.isFog?(x.fogNear.value=S.near,x.fogFar.value=S.far):S.isFogExp2&&(x.fogDensity.value=S.density)}function u(x,S,L,P,D){S.isMeshBasicMaterial||S.isMeshLambertMaterial?f(x,S):S.isMeshToonMaterial?(f(x,S),m(x,S)):S.isMeshPhongMaterial?(f(x,S),v(x,S)):S.isMeshStandardMaterial?(f(x,S),y(x,S),S.isMeshPhysicalMaterial&&M(x,S,D)):S.isMeshMatcapMaterial?(f(x,S),A(x,S)):S.isMeshDepthMaterial?f(x,S):S.isMeshDistanceMaterial?(f(x,S),C(x,S)):S.isMeshNormalMaterial?f(x,S):S.isLineBasicMaterial?(h(x,S),S.isLineDashedMaterial&&d(x,S)):S.isPointsMaterial?g(x,S,L,P):S.isSpriteMaterial?p(x,S):S.isShadowMaterial?(x.color.value.copy(S.color),x.opacity.value=S.opacity):S.isShaderMaterial&&(S.uniformsNeedUpdate=!1)}function f(x,S){x.opacity.value=S.opacity,S.color&&x.diffuse.value.copy(S.color),S.emissive&&x.emissive.value.copy(S.emissive).multiplyScalar(S.emissiveIntensity),S.map&&(x.map.value=S.map,i(S.map,x.mapTransform)),S.alphaMap&&(x.alphaMap.value=S.alphaMap,i(S.alphaMap,x.alphaMapTransform)),S.bumpMap&&(x.bumpMap.value=S.bumpMap,i(S.bumpMap,x.bumpMapTransform),x.bumpScale.value=S.bumpScale,S.side===Yn&&(x.bumpScale.value*=-1)),S.normalMap&&(x.normalMap.value=S.normalMap,i(S.normalMap,x.normalMapTransform),x.normalScale.value.copy(S.normalScale),S.side===Yn&&x.normalScale.value.negate()),S.displacementMap&&(x.displacementMap.value=S.displacementMap,i(S.displacementMap,x.displacementMapTransform),x.displacementScale.value=S.displacementScale,x.displacementBias.value=S.displacementBias),S.emissiveMap&&(x.emissiveMap.value=S.emissiveMap,i(S.emissiveMap,x.emissiveMapTransform)),S.specularMap&&(x.specularMap.value=S.specularMap,i(S.specularMap,x.specularMapTransform)),S.alphaTest>0&&(x.alphaTest.value=S.alphaTest);const L=e.get(S),P=L.envMap,D=L.envMapRotation;P&&(x.envMap.value=P,As.copy(D),As.x*=-1,As.y*=-1,As.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(As.y*=-1,As.z*=-1),x.envMapRotation.value.setFromMatrix4(Hb.makeRotationFromEuler(As)),x.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=S.reflectivity,x.ior.value=S.ior,x.refractionRatio.value=S.refractionRatio),S.lightMap&&(x.lightMap.value=S.lightMap,x.lightMapIntensity.value=S.lightMapIntensity,i(S.lightMap,x.lightMapTransform)),S.aoMap&&(x.aoMap.value=S.aoMap,x.aoMapIntensity.value=S.aoMapIntensity,i(S.aoMap,x.aoMapTransform))}function h(x,S){x.diffuse.value.copy(S.color),x.opacity.value=S.opacity,S.map&&(x.map.value=S.map,i(S.map,x.mapTransform))}function d(x,S){x.dashSize.value=S.dashSize,x.totalSize.value=S.dashSize+S.gapSize,x.scale.value=S.scale}function g(x,S,L,P){x.diffuse.value.copy(S.color),x.opacity.value=S.opacity,x.size.value=S.size*L,x.scale.value=P*.5,S.map&&(x.map.value=S.map,i(S.map,x.uvTransform)),S.alphaMap&&(x.alphaMap.value=S.alphaMap,i(S.alphaMap,x.alphaMapTransform)),S.alphaTest>0&&(x.alphaTest.value=S.alphaTest)}function p(x,S){x.diffuse.value.copy(S.color),x.opacity.value=S.opacity,x.rotation.value=S.rotation,S.map&&(x.map.value=S.map,i(S.map,x.mapTransform)),S.alphaMap&&(x.alphaMap.value=S.alphaMap,i(S.alphaMap,x.alphaMapTransform)),S.alphaTest>0&&(x.alphaTest.value=S.alphaTest)}function v(x,S){x.specular.value.copy(S.specular),x.shininess.value=Math.max(S.shininess,1e-4)}function m(x,S){S.gradientMap&&(x.gradientMap.value=S.gradientMap)}function y(x,S){x.metalness.value=S.metalness,S.metalnessMap&&(x.metalnessMap.value=S.metalnessMap,i(S.metalnessMap,x.metalnessMapTransform)),x.roughness.value=S.roughness,S.roughnessMap&&(x.roughnessMap.value=S.roughnessMap,i(S.roughnessMap,x.roughnessMapTransform)),S.envMap&&(x.envMapIntensity.value=S.envMapIntensity)}function M(x,S,L){x.ior.value=S.ior,S.sheen>0&&(x.sheenColor.value.copy(S.sheenColor).multiplyScalar(S.sheen),x.sheenRoughness.value=S.sheenRoughness,S.sheenColorMap&&(x.sheenColorMap.value=S.sheenColorMap,i(S.sheenColorMap,x.sheenColorMapTransform)),S.sheenRoughnessMap&&(x.sheenRoughnessMap.value=S.sheenRoughnessMap,i(S.sheenRoughnessMap,x.sheenRoughnessMapTransform))),S.clearcoat>0&&(x.clearcoat.value=S.clearcoat,x.clearcoatRoughness.value=S.clearcoatRoughness,S.clearcoatMap&&(x.clearcoatMap.value=S.clearcoatMap,i(S.clearcoatMap,x.clearcoatMapTransform)),S.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=S.clearcoatRoughnessMap,i(S.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),S.clearcoatNormalMap&&(x.clearcoatNormalMap.value=S.clearcoatNormalMap,i(S.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(S.clearcoatNormalScale),S.side===Yn&&x.clearcoatNormalScale.value.negate())),S.dispersion>0&&(x.dispersion.value=S.dispersion),S.iridescence>0&&(x.iridescence.value=S.iridescence,x.iridescenceIOR.value=S.iridescenceIOR,x.iridescenceThicknessMinimum.value=S.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=S.iridescenceThicknessRange[1],S.iridescenceMap&&(x.iridescenceMap.value=S.iridescenceMap,i(S.iridescenceMap,x.iridescenceMapTransform)),S.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=S.iridescenceThicknessMap,i(S.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),S.transmission>0&&(x.transmission.value=S.transmission,x.transmissionSamplerMap.value=L.texture,x.transmissionSamplerSize.value.set(L.width,L.height),S.transmissionMap&&(x.transmissionMap.value=S.transmissionMap,i(S.transmissionMap,x.transmissionMapTransform)),x.thickness.value=S.thickness,S.thicknessMap&&(x.thicknessMap.value=S.thicknessMap,i(S.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=S.attenuationDistance,x.attenuationColor.value.copy(S.attenuationColor)),S.anisotropy>0&&(x.anisotropyVector.value.set(S.anisotropy*Math.cos(S.anisotropyRotation),S.anisotropy*Math.sin(S.anisotropyRotation)),S.anisotropyMap&&(x.anisotropyMap.value=S.anisotropyMap,i(S.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=S.specularIntensity,x.specularColor.value.copy(S.specularColor),S.specularColorMap&&(x.specularColorMap.value=S.specularColorMap,i(S.specularColorMap,x.specularColorMapTransform)),S.specularIntensityMap&&(x.specularIntensityMap.value=S.specularIntensityMap,i(S.specularIntensityMap,x.specularIntensityMapTransform))}function A(x,S){S.matcap&&(x.matcap.value=S.matcap)}function C(x,S){const L=e.get(S).light;x.referencePosition.value.setFromMatrixPosition(L.matrixWorld),x.nearDistance.value=L.shadow.camera.near,x.farDistance.value=L.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:u}}function Vb(o,e,i,r){let u={},f={},h=[];const d=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function g(L,P){const D=P.program;r.uniformBlockBinding(L,D)}function p(L,P){let D=u[L.id];D===void 0&&(A(L),D=v(L),u[L.id]=D,L.addEventListener("dispose",x));const X=P.program;r.updateUBOMapping(L,X);const F=e.render.frame;f[L.id]!==F&&(y(L),f[L.id]=F)}function v(L){const P=m();L.__bindingPointIndex=P;const D=o.createBuffer(),X=L.__size,F=L.usage;return o.bindBuffer(o.UNIFORM_BUFFER,D),o.bufferData(o.UNIFORM_BUFFER,X,F),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,P,D),D}function m(){for(let L=0;L<d;L++)if(h.indexOf(L)===-1)return h.push(L),L;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function y(L){const P=u[L.id],D=L.uniforms,X=L.__cache;o.bindBuffer(o.UNIFORM_BUFFER,P);for(let F=0,I=D.length;F<I;F++){const q=Array.isArray(D[F])?D[F]:[D[F]];for(let w=0,R=q.length;w<R;w++){const O=q[w];if(M(O,F,w,X)===!0){const Z=O.__offset,it=Array.isArray(O.value)?O.value:[O.value];let ct=0;for(let rt=0;rt<it.length;rt++){const V=it[rt],ut=C(V);typeof V=="number"||typeof V=="boolean"?(O.__data[0]=V,o.bufferSubData(o.UNIFORM_BUFFER,Z+ct,O.__data)):V.isMatrix3?(O.__data[0]=V.elements[0],O.__data[1]=V.elements[1],O.__data[2]=V.elements[2],O.__data[3]=0,O.__data[4]=V.elements[3],O.__data[5]=V.elements[4],O.__data[6]=V.elements[5],O.__data[7]=0,O.__data[8]=V.elements[6],O.__data[9]=V.elements[7],O.__data[10]=V.elements[8],O.__data[11]=0):(V.toArray(O.__data,ct),ct+=ut.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,Z,O.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function M(L,P,D,X){const F=L.value,I=P+"_"+D;if(X[I]===void 0)return typeof F=="number"||typeof F=="boolean"?X[I]=F:X[I]=F.clone(),!0;{const q=X[I];if(typeof F=="number"||typeof F=="boolean"){if(q!==F)return X[I]=F,!0}else if(q.equals(F)===!1)return q.copy(F),!0}return!1}function A(L){const P=L.uniforms;let D=0;const X=16;for(let I=0,q=P.length;I<q;I++){const w=Array.isArray(P[I])?P[I]:[P[I]];for(let R=0,O=w.length;R<O;R++){const Z=w[R],it=Array.isArray(Z.value)?Z.value:[Z.value];for(let ct=0,rt=it.length;ct<rt;ct++){const V=it[ct],ut=C(V),k=D%X,gt=k%ut.boundary,vt=k+gt;D+=gt,vt!==0&&X-vt<ut.storage&&(D+=X-vt),Z.__data=new Float32Array(ut.storage/Float32Array.BYTES_PER_ELEMENT),Z.__offset=D,D+=ut.storage}}}const F=D%X;return F>0&&(D+=X-F),L.__size=D,L.__cache={},this}function C(L){const P={boundary:0,storage:0};return typeof L=="number"||typeof L=="boolean"?(P.boundary=4,P.storage=4):L.isVector2?(P.boundary=8,P.storage=8):L.isVector3||L.isColor?(P.boundary=16,P.storage=12):L.isVector4?(P.boundary=16,P.storage=16):L.isMatrix3?(P.boundary=48,P.storage=48):L.isMatrix4?(P.boundary=64,P.storage=64):L.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",L),P}function x(L){const P=L.target;P.removeEventListener("dispose",x);const D=h.indexOf(P.__bindingPointIndex);h.splice(D,1),o.deleteBuffer(u[P.id]),delete u[P.id],delete f[P.id]}function S(){for(const L in u)o.deleteBuffer(u[L]);h=[],u={},f={}}return{bind:g,update:p,dispose:S}}class Xb{constructor(e={}){const{canvas:i=ex(),context:r=null,depth:u=!0,stencil:f=!1,alpha:h=!1,antialias:d=!1,premultipliedAlpha:g=!0,preserveDrawingBuffer:p=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:y=!1}=e;this.isWebGLRenderer=!0;let M;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=r.getContextAttributes().alpha}else M=h;const A=new Uint32Array(4),C=new Int32Array(4);let x=null,S=null;const L=[],P=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Aa,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const D=this;let X=!1;this._outputColorSpace=qn;let F=0,I=0,q=null,w=-1,R=null;const O=new en,Z=new en;let it=null;const ct=new Re(0);let rt=0,V=i.width,ut=i.height,k=1,gt=null,vt=null;const Gt=new en(0,0,V,ut),re=new en(0,0,V,ut);let be=!1;const B=new $f;let ft=!1,$=!1;const st=new nn,xt=new tt,Ut=new en,At={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Mt=!1;function qt(){return q===null?k:1}let z=r;function Ve(b,K){return i.getContext(b,K)}try{const b={alpha:!0,depth:u,stencil:f,antialias:d,premultipliedAlpha:g,preserveDrawingBuffer:p,powerPreference:v,failIfMajorPerformanceCaveat:m};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${Uc}`),i.addEventListener("webglcontextlost",wt,!1),i.addEventListener("webglcontextrestored",Vt,!1),i.addEventListener("webglcontextcreationerror",yt,!1),z===null){const K="webgl2";if(z=Ve(K,b),z===null)throw Ve(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let se,Qt,Nt,ie,Ft,le,Ye,We,U,T,nt,pt,St,ht,Xt,Rt,jt,Kt,Tt,Pt,ne,Zt,zt,fe;function G(){se=new $E(z),se.init(),Zt=new Pb(z,se),Qt=new qE(z,se,e,Zt),Nt=new Lb(z,se),Qt.reversedDepthBuffer&&y&&Nt.buffers.depth.setReversed(!0),ie=new nT(z),Ft=new yb,le=new Ob(z,se,Nt,Ft,Qt,Zt,ie),Ye=new jE(D),We=new JE(D),U=new Vx(z),zt=new kE(z,U),T=new tT(z,U,ie,zt),nt=new aT(z,T,U,ie),Tt=new iT(z,Qt,le),Rt=new WE(Ft),pt=new Sb(D,Ye,We,se,Qt,zt,Rt),St=new Gb(D,Ft),ht=new Mb,Xt=new Cb(se),Kt=new XE(D,Ye,We,Nt,nt,M,g),jt=new Ub(D,nt,Qt),fe=new Vb(z,ie,Qt,Nt),Pt=new YE(z,se,ie),ne=new eT(z,se,ie),ie.programs=pt.programs,D.capabilities=Qt,D.extensions=se,D.properties=Ft,D.renderLists=ht,D.shadowMap=jt,D.state=Nt,D.info=ie}G();const bt=new Fb(D,z);this.xr=bt,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const b=se.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=se.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(b){b!==void 0&&(k=b,this.setSize(V,ut,!1))},this.getSize=function(b){return b.set(V,ut)},this.setSize=function(b,K,ot=!0){if(bt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=b,ut=K,i.width=Math.floor(b*k),i.height=Math.floor(K*k),ot===!0&&(i.style.width=b+"px",i.style.height=K+"px"),this.setViewport(0,0,b,K)},this.getDrawingBufferSize=function(b){return b.set(V*k,ut*k).floor()},this.setDrawingBufferSize=function(b,K,ot){V=b,ut=K,k=ot,i.width=Math.floor(b*ot),i.height=Math.floor(K*ot),this.setViewport(0,0,b,K)},this.getCurrentViewport=function(b){return b.copy(O)},this.getViewport=function(b){return b.copy(Gt)},this.setViewport=function(b,K,ot,lt){b.isVector4?Gt.set(b.x,b.y,b.z,b.w):Gt.set(b,K,ot,lt),Nt.viewport(O.copy(Gt).multiplyScalar(k).round())},this.getScissor=function(b){return b.copy(re)},this.setScissor=function(b,K,ot,lt){b.isVector4?re.set(b.x,b.y,b.z,b.w):re.set(b,K,ot,lt),Nt.scissor(Z.copy(re).multiplyScalar(k).round())},this.getScissorTest=function(){return be},this.setScissorTest=function(b){Nt.setScissorTest(be=b)},this.setOpaqueSort=function(b){gt=b},this.setTransparentSort=function(b){vt=b},this.getClearColor=function(b){return b.copy(Kt.getClearColor())},this.setClearColor=function(){Kt.setClearColor(...arguments)},this.getClearAlpha=function(){return Kt.getClearAlpha()},this.setClearAlpha=function(){Kt.setClearAlpha(...arguments)},this.clear=function(b=!0,K=!0,ot=!0){let lt=0;if(b){let Q=!1;if(q!==null){const Et=q.texture.format;Q=Et===Kc||Et===Zc||Et===jc}if(Q){const Et=q.texture.type,It=Et===Pi||Et===ds||Et===_o||Et===vo||Et===qc||Et===Wc,Bt=Kt.getClearColor(),Ct=Kt.getClearAlpha(),kt=Bt.r,ee=Bt.g,$t=Bt.b;It?(A[0]=kt,A[1]=ee,A[2]=$t,A[3]=Ct,z.clearBufferuiv(z.COLOR,0,A)):(C[0]=kt,C[1]=ee,C[2]=$t,C[3]=Ct,z.clearBufferiv(z.COLOR,0,C))}else lt|=z.COLOR_BUFFER_BIT}K&&(lt|=z.DEPTH_BUFFER_BIT),ot&&(lt|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(lt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",wt,!1),i.removeEventListener("webglcontextrestored",Vt,!1),i.removeEventListener("webglcontextcreationerror",yt,!1),Kt.dispose(),ht.dispose(),Xt.dispose(),Ft.dispose(),Ye.dispose(),We.dispose(),nt.dispose(),zt.dispose(),fe.dispose(),pt.dispose(),bt.dispose(),bt.removeEventListener("sessionstart",vn),bt.removeEventListener("sessionend",On),la.stop()};function wt(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),X=!0}function Vt(){console.log("THREE.WebGLRenderer: Context Restored."),X=!1;const b=ie.autoReset,K=jt.enabled,ot=jt.autoUpdate,lt=jt.needsUpdate,Q=jt.type;G(),ie.autoReset=b,jt.enabled=K,jt.autoUpdate=ot,jt.needsUpdate=lt,jt.type=Q}function yt(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function _t(b){const K=b.target;K.removeEventListener("dispose",_t),Wt(K)}function Wt(b){ue(b),Ft.remove(b)}function ue(b){const K=Ft.get(b).programs;K!==void 0&&(K.forEach(function(ot){pt.releaseProgram(ot)}),b.isShaderMaterial&&pt.releaseShaderCache(b))}this.renderBufferDirect=function(b,K,ot,lt,Q,Et){K===null&&(K=At);const It=Q.isMesh&&Q.matrixWorld.determinant()<0,Bt=nu(b,K,ot,lt,Q);Nt.setMaterial(lt,It);let Ct=ot.index,kt=1;if(lt.wireframe===!0){if(Ct=T.getWireframeAttribute(ot),Ct===void 0)return;kt=2}const ee=ot.drawRange,$t=ot.attributes.position;let Se=ee.start*kt,Pe=(ee.start+ee.count)*kt;Et!==null&&(Se=Math.max(Se,Et.start*kt),Pe=Math.min(Pe,(Et.start+Et.count)*kt)),Ct!==null?(Se=Math.max(Se,0),Pe=Math.min(Pe,Ct.count)):$t!=null&&(Se=Math.max(Se,0),Pe=Math.min(Pe,$t.count));const Qe=Pe-Se;if(Qe<0||Qe===1/0)return;zt.setup(Q,lt,Bt,ot,Ct);let Ne,we=Pt;if(Ct!==null&&(Ne=U.get(Ct),we=ne,we.setIndex(Ne)),Q.isMesh)lt.wireframe===!0?(Nt.setLineWidth(lt.wireframeLinewidth*qt()),we.setMode(z.LINES)):we.setMode(z.TRIANGLES);else if(Q.isLine){let te=lt.linewidth;te===void 0&&(te=1),Nt.setLineWidth(te*qt()),Q.isLineSegments?we.setMode(z.LINES):Q.isLineLoop?we.setMode(z.LINE_LOOP):we.setMode(z.LINE_STRIP)}else Q.isPoints?we.setMode(z.POINTS):Q.isSprite&&we.setMode(z.TRIANGLES);if(Q.isBatchedMesh)if(Q._multiDrawInstances!==null)To("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),we.renderMultiDrawInstances(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount,Q._multiDrawInstances);else if(se.get("WEBGL_multi_draw"))we.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{const te=Q._multiDrawStarts,Le=Q._multiDrawCounts,_e=Q._multiDrawCount,Sn=Ct?U.get(Ct).bytesPerElement:1,ei=Ft.get(lt).currentProgram.getUniforms();for(let De=0;De<_e;De++)ei.setValue(z,"_gl_DrawID",De),we.render(te[De]/Sn,Le[De])}else if(Q.isInstancedMesh)we.renderInstances(Se,Qe,Q.count);else if(ot.isInstancedBufferGeometry){const te=ot._maxInstanceCount!==void 0?ot._maxInstanceCount:1/0,Le=Math.min(ot.instanceCount,te);we.renderInstances(Se,Qe,Le)}else we.render(Se,Qe)};function Xe(b,K,ot){b.transparent===!0&&b.side===ta&&b.forceSinglePass===!1?(b.side=Yn,b.needsUpdate=!0,fi(b,K,ot),b.side=Ta,b.needsUpdate=!0,fi(b,K,ot),b.side=ta):fi(b,K,ot)}this.compile=function(b,K,ot=null){ot===null&&(ot=b),S=Xt.get(ot),S.init(K),P.push(S),ot.traverseVisible(function(Q){Q.isLight&&Q.layers.test(K.layers)&&(S.pushLight(Q),Q.castShadow&&S.pushShadow(Q))}),b!==ot&&b.traverseVisible(function(Q){Q.isLight&&Q.layers.test(K.layers)&&(S.pushLight(Q),Q.castShadow&&S.pushShadow(Q))}),S.setupLights();const lt=new Set;return b.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;const Et=Q.material;if(Et)if(Array.isArray(Et))for(let It=0;It<Et.length;It++){const Bt=Et[It];Xe(Bt,ot,Q),lt.add(Bt)}else Xe(Et,ot,Q),lt.add(Et)}),S=P.pop(),lt},this.compileAsync=function(b,K,ot=null){const lt=this.compile(b,K,ot);return new Promise(Q=>{function Et(){if(lt.forEach(function(It){Ft.get(It).currentProgram.isReady()&&lt.delete(It)}),lt.size===0){Q(b);return}setTimeout(Et,10)}se.get("KHR_parallel_shader_compile")!==null?Et():setTimeout(Et,10)})};let Me=null;function $e(b){Me&&Me(b)}function vn(){la.stop()}function On(){la.start()}const la=new t_;la.setAnimationLoop($e),typeof self<"u"&&la.setContext(self),this.setAnimationLoop=function(b){Me=b,bt.setAnimationLoop(b),b===null?la.stop():la.start()},bt.addEventListener("sessionstart",vn),bt.addEventListener("sessionend",On),this.render=function(b,K){if(K!==void 0&&K.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(X===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),bt.enabled===!0&&bt.isPresenting===!0&&(bt.cameraAutoUpdate===!0&&bt.updateCamera(K),K=bt.getCamera()),b.isScene===!0&&b.onBeforeRender(D,b,K,q),S=Xt.get(b,P.length),S.init(K),P.push(S),st.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),B.setFromProjectionMatrix(st,zi,K.reversedDepth),$=this.localClippingEnabled,ft=Rt.init(this.clippingPlanes,$),x=ht.get(b,L.length),x.init(),L.push(x),bt.enabled===!0&&bt.isPresenting===!0){const Et=D.xr.getDepthSensingMesh();Et!==null&&Uo(Et,K,-1/0,D.sortObjects)}Uo(b,K,0,D.sortObjects),x.finish(),D.sortObjects===!0&&x.sort(gt,vt),Mt=bt.enabled===!1||bt.isPresenting===!1||bt.hasDepthSensing()===!1,Mt&&Kt.addToRenderList(x,b),this.info.render.frame++,ft===!0&&Rt.beginShadows();const ot=S.state.shadowsArray;jt.render(ot,b,K),ft===!0&&Rt.endShadows(),this.info.autoReset===!0&&this.info.reset();const lt=x.opaque,Q=x.transmissive;if(S.setupLights(),K.isArrayCamera){const Et=K.cameras;if(Q.length>0)for(let It=0,Bt=Et.length;It<Bt;It++){const Ct=Et[It];Rs(lt,Q,b,Ct)}Mt&&Kt.render(b);for(let It=0,Bt=Et.length;It<Bt;It++){const Ct=Et[It];eu(x,b,Ct,Ct.viewport)}}else Q.length>0&&Rs(lt,Q,b,K),Mt&&Kt.render(b),eu(x,b,K);q!==null&&I===0&&(le.updateMultisampleRenderTarget(q),le.updateRenderTargetMipmap(q)),b.isScene===!0&&b.onAfterRender(D,b,K),zt.resetDefaultState(),w=-1,R=null,P.pop(),P.length>0?(S=P[P.length-1],ft===!0&&Rt.setGlobalState(D.clippingPlanes,S.state.camera)):S=null,L.pop(),L.length>0?x=L[L.length-1]:x=null};function Uo(b,K,ot,lt){if(b.visible===!1)return;if(b.layers.test(K.layers)){if(b.isGroup)ot=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(K);else if(b.isLight)S.pushLight(b),b.castShadow&&S.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||B.intersectsSprite(b)){lt&&Ut.setFromMatrixPosition(b.matrixWorld).applyMatrix4(st);const It=nt.update(b),Bt=b.material;Bt.visible&&x.push(b,It,Bt,ot,Ut.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||B.intersectsObject(b))){const It=nt.update(b),Bt=b.material;if(lt&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Ut.copy(b.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),Ut.copy(It.boundingSphere.center)),Ut.applyMatrix4(b.matrixWorld).applyMatrix4(st)),Array.isArray(Bt)){const Ct=It.groups;for(let kt=0,ee=Ct.length;kt<ee;kt++){const $t=Ct[kt],Se=Bt[$t.materialIndex];Se&&Se.visible&&x.push(b,It,Se,ot,Ut.z,$t)}}else Bt.visible&&x.push(b,It,Bt,ot,Ut.z,null)}}const Et=b.children;for(let It=0,Bt=Et.length;It<Bt;It++)Uo(Et[It],K,ot,lt)}function eu(b,K,ot,lt){const Q=b.opaque,Et=b.transmissive,It=b.transparent;S.setupLightsView(ot),ft===!0&&Rt.setGlobalState(D.clippingPlanes,ot),lt&&Nt.viewport(O.copy(lt)),Q.length>0&&ua(Q,K,ot),Et.length>0&&ua(Et,K,ot),It.length>0&&ua(It,K,ot),Nt.buffers.depth.setTest(!0),Nt.buffers.depth.setMask(!0),Nt.buffers.color.setMask(!0),Nt.setPolygonOffset(!1)}function Rs(b,K,ot,lt){if((ot.isScene===!0?ot.overrideMaterial:null)!==null)return;S.state.transmissionRenderTarget[lt.id]===void 0&&(S.state.transmissionRenderTarget[lt.id]=new _s(1,1,{generateMipmaps:!0,type:se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float")?go:Pi,minFilter:hs,samples:4,stencilBuffer:f,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ce.workingColorSpace}));const Et=S.state.transmissionRenderTarget[lt.id],It=lt.viewport||O;Et.setSize(It.z*D.transmissionResolutionScale,It.w*D.transmissionResolutionScale);const Bt=D.getRenderTarget(),Ct=D.getActiveCubeFace(),kt=D.getActiveMipmapLevel();D.setRenderTarget(Et),D.getClearColor(ct),rt=D.getClearAlpha(),rt<1&&D.setClearColor(16777215,.5),D.clear(),Mt&&Kt.render(ot);const ee=D.toneMapping;D.toneMapping=Aa;const $t=lt.viewport;if(lt.viewport!==void 0&&(lt.viewport=void 0),S.setupLightsView(lt),ft===!0&&Rt.setGlobalState(D.clippingPlanes,lt),ua(b,ot,lt),le.updateMultisampleRenderTarget(Et),le.updateRenderTargetMipmap(Et),se.has("WEBGL_multisampled_render_to_texture")===!1){let Se=!1;for(let Pe=0,Qe=K.length;Pe<Qe;Pe++){const Ne=K[Pe],we=Ne.object,te=Ne.geometry,Le=Ne.material,_e=Ne.group;if(Le.side===ta&&we.layers.test(lt.layers)){const Sn=Le.side;Le.side=Yn,Le.needsUpdate=!0,Cs(we,ot,lt,te,Le,_e),Le.side=Sn,Le.needsUpdate=!0,Se=!0}}Se===!0&&(le.updateMultisampleRenderTarget(Et),le.updateRenderTargetMipmap(Et))}D.setRenderTarget(Bt,Ct,kt),D.setClearColor(ct,rt),$t!==void 0&&(lt.viewport=$t),D.toneMapping=ee}function ua(b,K,ot){const lt=K.isScene===!0?K.overrideMaterial:null;for(let Q=0,Et=b.length;Q<Et;Q++){const It=b[Q],Bt=It.object,Ct=It.geometry,kt=It.group;let ee=It.material;ee.allowOverride===!0&&lt!==null&&(ee=lt),Bt.layers.test(ot.layers)&&Cs(Bt,K,ot,Ct,ee,kt)}}function Cs(b,K,ot,lt,Q,Et){b.onBeforeRender(D,K,ot,lt,Q,Et),b.modelViewMatrix.multiplyMatrices(ot.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),Q.onBeforeRender(D,K,ot,lt,b,Et),Q.transparent===!0&&Q.side===ta&&Q.forceSinglePass===!1?(Q.side=Yn,Q.needsUpdate=!0,D.renderBufferDirect(ot,K,lt,Q,b,Et),Q.side=Ta,Q.needsUpdate=!0,D.renderBufferDirect(ot,K,lt,Q,b,Et),Q.side=ta):D.renderBufferDirect(ot,K,lt,Q,b,Et),b.onAfterRender(D,K,ot,lt,Q,Et)}function fi(b,K,ot){K.isScene!==!0&&(K=At);const lt=Ft.get(b),Q=S.state.lights,Et=S.state.shadowsArray,It=Q.state.version,Bt=pt.getParameters(b,Q.state,Et,K,ot),Ct=pt.getProgramCacheKey(Bt);let kt=lt.programs;lt.environment=b.isMeshStandardMaterial?K.environment:null,lt.fog=K.fog,lt.envMap=(b.isMeshStandardMaterial?We:Ye).get(b.envMap||lt.environment),lt.envMapRotation=lt.environment!==null&&b.envMap===null?K.environmentRotation:b.envMapRotation,kt===void 0&&(b.addEventListener("dispose",_t),kt=new Map,lt.programs=kt);let ee=kt.get(Ct);if(ee!==void 0){if(lt.currentProgram===ee&&lt.lightsStateVersion===It)return za(b,Bt),ee}else Bt.uniforms=pt.getUniforms(b),b.onBeforeCompile(Bt,D),ee=pt.acquireProgram(Bt,Ct),kt.set(Ct,ee),lt.uniforms=Bt.uniforms;const $t=lt.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&($t.clippingPlanes=Rt.uniform),za(b,Bt),lt.needsLights=iu(b),lt.lightsStateVersion=It,lt.needsLights&&($t.ambientLightColor.value=Q.state.ambient,$t.lightProbe.value=Q.state.probe,$t.directionalLights.value=Q.state.directional,$t.directionalLightShadows.value=Q.state.directionalShadow,$t.spotLights.value=Q.state.spot,$t.spotLightShadows.value=Q.state.spotShadow,$t.rectAreaLights.value=Q.state.rectArea,$t.ltc_1.value=Q.state.rectAreaLTC1,$t.ltc_2.value=Q.state.rectAreaLTC2,$t.pointLights.value=Q.state.point,$t.pointLightShadows.value=Q.state.pointShadow,$t.hemisphereLights.value=Q.state.hemi,$t.directionalShadowMap.value=Q.state.directionalShadowMap,$t.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,$t.spotShadowMap.value=Q.state.spotShadowMap,$t.spotLightMatrix.value=Q.state.spotLightMatrix,$t.spotLightMap.value=Q.state.spotLightMap,$t.pointShadowMap.value=Q.state.pointShadowMap,$t.pointShadowMatrix.value=Q.state.pointShadowMatrix),lt.currentProgram=ee,lt.uniformsList=null,ee}function ws(b){if(b.uniformsList===null){const K=b.currentProgram.getUniforms();b.uniformsList=Jl.seqWithValue(K.seq,b.uniforms)}return b.uniformsList}function za(b,K){const ot=Ft.get(b);ot.outputColorSpace=K.outputColorSpace,ot.batching=K.batching,ot.batchingColor=K.batchingColor,ot.instancing=K.instancing,ot.instancingColor=K.instancingColor,ot.instancingMorph=K.instancingMorph,ot.skinning=K.skinning,ot.morphTargets=K.morphTargets,ot.morphNormals=K.morphNormals,ot.morphColors=K.morphColors,ot.morphTargetsCount=K.morphTargetsCount,ot.numClippingPlanes=K.numClippingPlanes,ot.numIntersection=K.numClipIntersection,ot.vertexAlphas=K.vertexAlphas,ot.vertexTangents=K.vertexTangents,ot.toneMapping=K.toneMapping}function nu(b,K,ot,lt,Q){K.isScene!==!0&&(K=At),le.resetTextureUnits();const Et=K.fog,It=lt.isMeshStandardMaterial?K.environment:null,Bt=q===null?D.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:ir,Ct=(lt.isMeshStandardMaterial?We:Ye).get(lt.envMap||It),kt=lt.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,ee=!!ot.attributes.tangent&&(!!lt.normalMap||lt.anisotropy>0),$t=!!ot.morphAttributes.position,Se=!!ot.morphAttributes.normal,Pe=!!ot.morphAttributes.color;let Qe=Aa;lt.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(Qe=D.toneMapping);const Ne=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,we=Ne!==void 0?Ne.length:0,te=Ft.get(lt),Le=S.state.lights;if(ft===!0&&($===!0||b!==R)){const an=b===R&&lt.id===w;Rt.setState(lt,b,an)}let _e=!1;lt.version===te.__version?(te.needsLights&&te.lightsStateVersion!==Le.state.version||te.outputColorSpace!==Bt||Q.isBatchedMesh&&te.batching===!1||!Q.isBatchedMesh&&te.batching===!0||Q.isBatchedMesh&&te.batchingColor===!0&&Q.colorTexture===null||Q.isBatchedMesh&&te.batchingColor===!1&&Q.colorTexture!==null||Q.isInstancedMesh&&te.instancing===!1||!Q.isInstancedMesh&&te.instancing===!0||Q.isSkinnedMesh&&te.skinning===!1||!Q.isSkinnedMesh&&te.skinning===!0||Q.isInstancedMesh&&te.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&te.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&te.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&te.instancingMorph===!1&&Q.morphTexture!==null||te.envMap!==Ct||lt.fog===!0&&te.fog!==Et||te.numClippingPlanes!==void 0&&(te.numClippingPlanes!==Rt.numPlanes||te.numIntersection!==Rt.numIntersection)||te.vertexAlphas!==kt||te.vertexTangents!==ee||te.morphTargets!==$t||te.morphNormals!==Se||te.morphColors!==Pe||te.toneMapping!==Qe||te.morphTargetsCount!==we)&&(_e=!0):(_e=!0,te.__version=lt.version);let Sn=te.currentProgram;_e===!0&&(Sn=fi(lt,K,Q));let ei=!1,De=!1,Ia=!1;const je=Sn.getUniforms(),Hn=te.uniforms;if(Nt.useProgram(Sn.program)&&(ei=!0,De=!0,Ia=!0),lt.id!==w&&(w=lt.id,De=!0),ei||R!==b){Nt.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),je.setValue(z,"projectionMatrix",b.projectionMatrix),je.setValue(z,"viewMatrix",b.matrixWorldInverse);const Pn=je.map.cameraPosition;Pn!==void 0&&Pn.setValue(z,xt.setFromMatrixPosition(b.matrixWorld)),Qt.logarithmicDepthBuffer&&je.setValue(z,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(lt.isMeshPhongMaterial||lt.isMeshToonMaterial||lt.isMeshLambertMaterial||lt.isMeshBasicMaterial||lt.isMeshStandardMaterial||lt.isShaderMaterial)&&je.setValue(z,"isOrthographic",b.isOrthographicCamera===!0),R!==b&&(R=b,De=!0,Ia=!0)}if(Q.isSkinnedMesh){je.setOptional(z,Q,"bindMatrix"),je.setOptional(z,Q,"bindMatrixInverse");const an=Q.skeleton;an&&(an.boneTexture===null&&an.computeBoneTexture(),je.setValue(z,"boneTexture",an.boneTexture,le))}Q.isBatchedMesh&&(je.setOptional(z,Q,"batchingTexture"),je.setValue(z,"batchingTexture",Q._matricesTexture,le),je.setOptional(z,Q,"batchingIdTexture"),je.setValue(z,"batchingIdTexture",Q._indirectTexture,le),je.setOptional(z,Q,"batchingColorTexture"),Q._colorsTexture!==null&&je.setValue(z,"batchingColorTexture",Q._colorsTexture,le));const cn=ot.morphAttributes;if((cn.position!==void 0||cn.normal!==void 0||cn.color!==void 0)&&Tt.update(Q,ot,Sn),(De||te.receiveShadow!==Q.receiveShadow)&&(te.receiveShadow=Q.receiveShadow,je.setValue(z,"receiveShadow",Q.receiveShadow)),lt.isMeshGouraudMaterial&&lt.envMap!==null&&(Hn.envMap.value=Ct,Hn.flipEnvMap.value=Ct.isCubeTexture&&Ct.isRenderTargetTexture===!1?-1:1),lt.isMeshStandardMaterial&&lt.envMap===null&&K.environment!==null&&(Hn.envMapIntensity.value=K.environmentIntensity),De&&(je.setValue(z,"toneMappingExposure",D.toneMappingExposure),te.needsLights&&ph(Hn,Ia),Et&&lt.fog===!0&&St.refreshFogUniforms(Hn,Et),St.refreshMaterialUniforms(Hn,lt,k,ut,S.state.transmissionRenderTarget[b.id]),Jl.upload(z,ws(te),Hn,le)),lt.isShaderMaterial&&lt.uniformsNeedUpdate===!0&&(Jl.upload(z,ws(te),Hn,le),lt.uniformsNeedUpdate=!1),lt.isSpriteMaterial&&je.setValue(z,"center",Q.center),je.setValue(z,"modelViewMatrix",Q.modelViewMatrix),je.setValue(z,"normalMatrix",Q.normalMatrix),je.setValue(z,"modelMatrix",Q.matrixWorld),lt.isShaderMaterial||lt.isRawShaderMaterial){const an=lt.uniformsGroups;for(let Pn=0,Ar=an.length;Pn<Ar;Pn++){const Gi=an[Pn];fe.update(Gi,Sn),fe.bind(Gi,Sn)}}return Sn}function ph(b,K){b.ambientLightColor.needsUpdate=K,b.lightProbe.needsUpdate=K,b.directionalLights.needsUpdate=K,b.directionalLightShadows.needsUpdate=K,b.pointLights.needsUpdate=K,b.pointLightShadows.needsUpdate=K,b.spotLights.needsUpdate=K,b.spotLightShadows.needsUpdate=K,b.rectAreaLights.needsUpdate=K,b.hemisphereLights.needsUpdate=K}function iu(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(b,K,ot){const lt=Ft.get(b);lt.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,lt.__autoAllocateDepthBuffer===!1&&(lt.__useRenderToTexture=!1),Ft.get(b.texture).__webglTexture=K,Ft.get(b.depthTexture).__webglTexture=lt.__autoAllocateDepthBuffer?void 0:ot,lt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,K){const ot=Ft.get(b);ot.__webglFramebuffer=K,ot.__useDefaultFramebuffer=K===void 0};const No=z.createFramebuffer();this.setRenderTarget=function(b,K=0,ot=0){q=b,F=K,I=ot;let lt=!0,Q=null,Et=!1,It=!1;if(b){const Ct=Ft.get(b);if(Ct.__useDefaultFramebuffer!==void 0)Nt.bindFramebuffer(z.FRAMEBUFFER,null),lt=!1;else if(Ct.__webglFramebuffer===void 0)le.setupRenderTarget(b);else if(Ct.__hasExternalTextures)le.rebindTextures(b,Ft.get(b.texture).__webglTexture,Ft.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const $t=b.depthTexture;if(Ct.__boundDepthTexture!==$t){if($t!==null&&Ft.has($t)&&(b.width!==$t.image.width||b.height!==$t.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");le.setupDepthRenderbuffer(b)}}const kt=b.texture;(kt.isData3DTexture||kt.isDataArrayTexture||kt.isCompressedArrayTexture)&&(It=!0);const ee=Ft.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(ee[K])?Q=ee[K][ot]:Q=ee[K],Et=!0):b.samples>0&&le.useMultisampledRTT(b)===!1?Q=Ft.get(b).__webglMultisampledFramebuffer:Array.isArray(ee)?Q=ee[ot]:Q=ee,O.copy(b.viewport),Z.copy(b.scissor),it=b.scissorTest}else O.copy(Gt).multiplyScalar(k).floor(),Z.copy(re).multiplyScalar(k).floor(),it=be;if(ot!==0&&(Q=No),Nt.bindFramebuffer(z.FRAMEBUFFER,Q)&&lt&&Nt.drawBuffers(b,Q),Nt.viewport(O),Nt.scissor(Z),Nt.setScissorTest(it),Et){const Ct=Ft.get(b.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ct.__webglTexture,ot)}else if(It){const Ct=K;for(let kt=0;kt<b.textures.length;kt++){const ee=Ft.get(b.textures[kt]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+kt,ee.__webglTexture,ot,Ct)}}else if(b!==null&&ot!==0){const Ct=Ft.get(b.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Ct.__webglTexture,ot)}w=-1},this.readRenderTargetPixels=function(b,K,ot,lt,Q,Et,It,Bt=0){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=Ft.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&It!==void 0&&(Ct=Ct[It]),Ct){Nt.bindFramebuffer(z.FRAMEBUFFER,Ct);try{const kt=b.textures[Bt],ee=kt.format,$t=kt.type;if(!Qt.textureFormatReadable(ee)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Qt.textureTypeReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=b.width-lt&&ot>=0&&ot<=b.height-Q&&(b.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Bt),z.readPixels(K,ot,lt,Q,Zt.convert(ee),Zt.convert($t),Et))}finally{const kt=q!==null?Ft.get(q).__webglFramebuffer:null;Nt.bindFramebuffer(z.FRAMEBUFFER,kt)}}},this.readRenderTargetPixelsAsync=async function(b,K,ot,lt,Q,Et,It,Bt=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=Ft.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&It!==void 0&&(Ct=Ct[It]),Ct)if(K>=0&&K<=b.width-lt&&ot>=0&&ot<=b.height-Q){Nt.bindFramebuffer(z.FRAMEBUFFER,Ct);const kt=b.textures[Bt],ee=kt.format,$t=kt.type;if(!Qt.textureFormatReadable(ee))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Qt.textureTypeReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Se=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Se),z.bufferData(z.PIXEL_PACK_BUFFER,Et.byteLength,z.STREAM_READ),b.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Bt),z.readPixels(K,ot,lt,Q,Zt.convert(ee),Zt.convert($t),0);const Pe=q!==null?Ft.get(q).__webglFramebuffer:null;Nt.bindFramebuffer(z.FRAMEBUFFER,Pe);const Qe=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await nx(z,Qe,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Se),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Et),z.deleteBuffer(Se),z.deleteSync(Qe),Et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,K=null,ot=0){const lt=Math.pow(2,-ot),Q=Math.floor(b.image.width*lt),Et=Math.floor(b.image.height*lt),It=K!==null?K.x:0,Bt=K!==null?K.y:0;le.setTexture2D(b,0),z.copyTexSubImage2D(z.TEXTURE_2D,ot,0,0,It,Bt,Q,Et),Nt.unbindTexture()};const Ds=z.createFramebuffer(),mh=z.createFramebuffer();this.copyTextureToTexture=function(b,K,ot=null,lt=null,Q=0,Et=null){Et===null&&(Q!==0?(To("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Et=Q,Q=0):Et=0);let It,Bt,Ct,kt,ee,$t,Se,Pe,Qe;const Ne=b.isCompressedTexture?b.mipmaps[Et]:b.image;if(ot!==null)It=ot.max.x-ot.min.x,Bt=ot.max.y-ot.min.y,Ct=ot.isBox3?ot.max.z-ot.min.z:1,kt=ot.min.x,ee=ot.min.y,$t=ot.isBox3?ot.min.z:0;else{const cn=Math.pow(2,-Q);It=Math.floor(Ne.width*cn),Bt=Math.floor(Ne.height*cn),b.isDataArrayTexture?Ct=Ne.depth:b.isData3DTexture?Ct=Math.floor(Ne.depth*cn):Ct=1,kt=0,ee=0,$t=0}lt!==null?(Se=lt.x,Pe=lt.y,Qe=lt.z):(Se=0,Pe=0,Qe=0);const we=Zt.convert(K.format),te=Zt.convert(K.type);let Le;K.isData3DTexture?(le.setTexture3D(K,0),Le=z.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(le.setTexture2DArray(K,0),Le=z.TEXTURE_2D_ARRAY):(le.setTexture2D(K,0),Le=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,K.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,K.unpackAlignment);const _e=z.getParameter(z.UNPACK_ROW_LENGTH),Sn=z.getParameter(z.UNPACK_IMAGE_HEIGHT),ei=z.getParameter(z.UNPACK_SKIP_PIXELS),De=z.getParameter(z.UNPACK_SKIP_ROWS),Ia=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,Ne.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Ne.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,kt),z.pixelStorei(z.UNPACK_SKIP_ROWS,ee),z.pixelStorei(z.UNPACK_SKIP_IMAGES,$t);const je=b.isDataArrayTexture||b.isData3DTexture,Hn=K.isDataArrayTexture||K.isData3DTexture;if(b.isDepthTexture){const cn=Ft.get(b),an=Ft.get(K),Pn=Ft.get(cn.__renderTarget),Ar=Ft.get(an.__renderTarget);Nt.bindFramebuffer(z.READ_FRAMEBUFFER,Pn.__webglFramebuffer),Nt.bindFramebuffer(z.DRAW_FRAMEBUFFER,Ar.__webglFramebuffer);for(let Gi=0;Gi<Ct;Gi++)je&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ft.get(b).__webglTexture,Q,$t+Gi),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ft.get(K).__webglTexture,Et,Qe+Gi)),z.blitFramebuffer(kt,ee,It,Bt,Se,Pe,It,Bt,z.DEPTH_BUFFER_BIT,z.NEAREST);Nt.bindFramebuffer(z.READ_FRAMEBUFFER,null),Nt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(Q!==0||b.isRenderTargetTexture||Ft.has(b)){const cn=Ft.get(b),an=Ft.get(K);Nt.bindFramebuffer(z.READ_FRAMEBUFFER,Ds),Nt.bindFramebuffer(z.DRAW_FRAMEBUFFER,mh);for(let Pn=0;Pn<Ct;Pn++)je?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,cn.__webglTexture,Q,$t+Pn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,cn.__webglTexture,Q),Hn?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,an.__webglTexture,Et,Qe+Pn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,an.__webglTexture,Et),Q!==0?z.blitFramebuffer(kt,ee,It,Bt,Se,Pe,It,Bt,z.COLOR_BUFFER_BIT,z.NEAREST):Hn?z.copyTexSubImage3D(Le,Et,Se,Pe,Qe+Pn,kt,ee,It,Bt):z.copyTexSubImage2D(Le,Et,Se,Pe,kt,ee,It,Bt);Nt.bindFramebuffer(z.READ_FRAMEBUFFER,null),Nt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Hn?b.isDataTexture||b.isData3DTexture?z.texSubImage3D(Le,Et,Se,Pe,Qe,It,Bt,Ct,we,te,Ne.data):K.isCompressedArrayTexture?z.compressedTexSubImage3D(Le,Et,Se,Pe,Qe,It,Bt,Ct,we,Ne.data):z.texSubImage3D(Le,Et,Se,Pe,Qe,It,Bt,Ct,we,te,Ne):b.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Et,Se,Pe,It,Bt,we,te,Ne.data):b.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Et,Se,Pe,Ne.width,Ne.height,we,Ne.data):z.texSubImage2D(z.TEXTURE_2D,Et,Se,Pe,It,Bt,we,te,Ne);z.pixelStorei(z.UNPACK_ROW_LENGTH,_e),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Sn),z.pixelStorei(z.UNPACK_SKIP_PIXELS,ei),z.pixelStorei(z.UNPACK_SKIP_ROWS,De),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Ia),Et===0&&K.generateMipmaps&&z.generateMipmap(Le),Nt.unbindTexture()},this.initRenderTarget=function(b){Ft.get(b).__webglFramebuffer===void 0&&le.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?le.setTextureCube(b,0):b.isData3DTexture?le.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?le.setTexture2DArray(b,0):le.setTexture2D(b,0),Nt.unbindTexture()},this.resetState=function(){F=0,I=0,q=null,Nt.reset(),zt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorSpace=Ce._getDrawingBufferColorSpace(e),i.unpackColorSpace=Ce._getUnpackColorSpace()}}const w_={type:"change"},fh={type:"start"},D_={type:"end"},tu=new Bf,U_=new Pa,kb=Math.cos(70*gm.DEG2RAD),gn=new tt,Wn=2*Math.PI,Ge={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},hh=1e-6;class Yb extends Hx{constructor(e,i=null){super(e,i),this.state=Ge.NONE,this.target=new tt,this.cursor=new tt,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Qs.ROTATE,MIDDLE:Qs.DOLLY,RIGHT:Qs.PAN},this.touches={ONE:Js.ROTATE,TWO:Js.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new tt,this._lastQuaternion=new ms,this._lastTargetPosition=new tt,this._quat=new ms().setFromUnitVectors(e.up,new tt(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Jm,this._sphericalDelta=new Jm,this._scale=1,this._panOffset=new tt,this._rotateStart=new ce,this._rotateEnd=new ce,this._rotateDelta=new ce,this._panStart=new ce,this._panEnd=new ce,this._panDelta=new ce,this._dollyStart=new ce,this._dollyEnd=new ce,this._dollyDelta=new ce,this._dollyDirection=new tt,this._mouse=new ce,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Wb.bind(this),this._onPointerDown=qb.bind(this),this._onPointerUp=jb.bind(this),this._onContextMenu=eA.bind(this),this._onMouseWheel=Qb.bind(this),this._onKeyDown=Jb.bind(this),this._onTouchStart=$b.bind(this),this._onTouchMove=tA.bind(this),this._onMouseDown=Zb.bind(this),this._onMouseMove=Kb.bind(this),this._interceptControlDown=nA.bind(this),this._interceptControlUp=iA.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(w_),this.update(),this.state=Ge.NONE}update(e=null){const i=this.object.position;gn.copy(i).sub(this.target),gn.applyQuaternion(this._quat),this._spherical.setFromVector3(gn),this.autoRotate&&this.state===Ge.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let r=this.minAzimuthAngle,u=this.maxAzimuthAngle;isFinite(r)&&isFinite(u)&&(r<-Math.PI?r+=Wn:r>Math.PI&&(r-=Wn),u<-Math.PI?u+=Wn:u>Math.PI&&(u-=Wn),r<=u?this._spherical.theta=Math.max(r,Math.min(u,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(r+u)/2?Math.max(r,this._spherical.theta):Math.min(u,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let f=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const h=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),f=h!=this._spherical.radius}if(gn.setFromSpherical(this._spherical),gn.applyQuaternion(this._quatInverse),i.copy(this.target).add(gn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let h=null;if(this.object.isPerspectiveCamera){const d=gn.length();h=this._clampDistance(d*this._scale);const g=d-h;this.object.position.addScaledVector(this._dollyDirection,g),this.object.updateMatrixWorld(),f=!!g}else if(this.object.isOrthographicCamera){const d=new tt(this._mouse.x,this._mouse.y,0);d.unproject(this.object);const g=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),f=g!==this.object.zoom;const p=new tt(this._mouse.x,this._mouse.y,0);p.unproject(this.object),this.object.position.sub(p).add(d),this.object.updateMatrixWorld(),h=gn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;h!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(h).add(this.object.position):(tu.origin.copy(this.object.position),tu.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(tu.direction))<kb?this.object.lookAt(this.target):(U_.setFromNormalAndCoplanarPoint(this.object.up,this.target),tu.intersectPlane(U_,this.target))))}else if(this.object.isOrthographicCamera){const h=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),h!==this.object.zoom&&(this.object.updateProjectionMatrix(),f=!0)}return this._scale=1,this._performCursorZoom=!1,f||this._lastPosition.distanceToSquared(this.object.position)>hh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>hh||this._lastTargetPosition.distanceToSquared(this.target)>hh?(this.dispatchEvent(w_),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Wn/60*this.autoRotateSpeed*e:Wn/60/60*this.autoRotateSpeed}_getZoomScale(e){const i=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*i)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,i){gn.setFromMatrixColumn(i,0),gn.multiplyScalar(-e),this._panOffset.add(gn)}_panUp(e,i){this.screenSpacePanning===!0?gn.setFromMatrixColumn(i,1):(gn.setFromMatrixColumn(i,0),gn.crossVectors(this.object.up,gn)),gn.multiplyScalar(e),this._panOffset.add(gn)}_pan(e,i){const r=this.domElement;if(this.object.isPerspectiveCamera){const u=this.object.position;gn.copy(u).sub(this.target);let f=gn.length();f*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*f/r.clientHeight,this.object.matrix),this._panUp(2*i*f/r.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/r.clientWidth,this.object.matrix),this._panUp(i*(this.object.top-this.object.bottom)/this.object.zoom/r.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,i){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const r=this.domElement.getBoundingClientRect(),u=e-r.left,f=i-r.top,h=r.width,d=r.height;this._mouse.x=u/h*2-1,this._mouse.y=-(f/d)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const i=this.domElement;this._rotateLeft(Wn*this._rotateDelta.x/i.clientHeight),this._rotateUp(Wn*this._rotateDelta.y/i.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let i=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Wn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),i=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Wn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),i=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Wn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),i=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Wn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),i=!0;break}i&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),u=.5*(e.pageY+i.y);this._rotateStart.set(r,u)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),u=.5*(e.pageY+i.y);this._panStart.set(r,u)}}_handleTouchStartDolly(e){const i=this._getSecondPointerPosition(e),r=e.pageX-i.x,u=e.pageY-i.y,f=Math.sqrt(r*r+u*u);this._dollyStart.set(0,f)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const r=this._getSecondPointerPosition(e),u=.5*(e.pageX+r.x),f=.5*(e.pageY+r.y);this._rotateEnd.set(u,f)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const i=this.domElement;this._rotateLeft(Wn*this._rotateDelta.x/i.clientHeight),this._rotateUp(Wn*this._rotateDelta.y/i.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),u=.5*(e.pageY+i.y);this._panEnd.set(r,u)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const i=this._getSecondPointerPosition(e),r=e.pageX-i.x,u=e.pageY-i.y,f=Math.sqrt(r*r+u*u);this._dollyEnd.set(0,f),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const h=(e.pageX+i.x)*.5,d=(e.pageY+i.y)*.5;this._updateZoomParameters(h,d)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let i=0;i<this._pointers.length;i++)if(this._pointers[i]==e.pointerId){this._pointers.splice(i,1);return}}_isTrackingPointer(e){for(let i=0;i<this._pointers.length;i++)if(this._pointers[i]==e.pointerId)return!0;return!1}_trackPointer(e){let i=this._pointerPositions[e.pointerId];i===void 0&&(i=new ce,this._pointerPositions[e.pointerId]=i),i.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const i=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[i]}_customWheelEvent(e){const i=e.deltaMode,r={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(i){case 1:r.deltaY*=16;break;case 2:r.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(r.deltaY*=10),r}}function qb(o){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(o.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(o)&&(this._addPointer(o),o.pointerType==="touch"?this._onTouchStart(o):this._onMouseDown(o)))}function Wb(o){this.enabled!==!1&&(o.pointerType==="touch"?this._onTouchMove(o):this._onMouseMove(o))}function jb(o){switch(this._removePointer(o),this._pointers.length){case 0:this.domElement.releasePointerCapture(o.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(D_),this.state=Ge.NONE;break;case 1:const e=this._pointers[0],i=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:i.x,pageY:i.y});break}}function Zb(o){let e;switch(o.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Qs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(o),this.state=Ge.DOLLY;break;case Qs.ROTATE:if(o.ctrlKey||o.metaKey||o.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(o),this.state=Ge.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(o),this.state=Ge.ROTATE}break;case Qs.PAN:if(o.ctrlKey||o.metaKey||o.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(o),this.state=Ge.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(o),this.state=Ge.PAN}break;default:this.state=Ge.NONE}this.state!==Ge.NONE&&this.dispatchEvent(fh)}function Kb(o){switch(this.state){case Ge.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(o);break;case Ge.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(o);break;case Ge.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(o);break}}function Qb(o){this.enabled===!1||this.enableZoom===!1||this.state!==Ge.NONE||(o.preventDefault(),this.dispatchEvent(fh),this._handleMouseWheel(this._customWheelEvent(o)),this.dispatchEvent(D_))}function Jb(o){this.enabled!==!1&&this._handleKeyDown(o)}function $b(o){switch(this._trackPointer(o),this._pointers.length){case 1:switch(this.touches.ONE){case Js.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(o),this.state=Ge.TOUCH_ROTATE;break;case Js.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(o),this.state=Ge.TOUCH_PAN;break;default:this.state=Ge.NONE}break;case 2:switch(this.touches.TWO){case Js.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(o),this.state=Ge.TOUCH_DOLLY_PAN;break;case Js.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(o),this.state=Ge.TOUCH_DOLLY_ROTATE;break;default:this.state=Ge.NONE}break;default:this.state=Ge.NONE}this.state!==Ge.NONE&&this.dispatchEvent(fh)}function tA(o){switch(this._trackPointer(o),this.state){case Ge.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(o),this.update();break;case Ge.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(o),this.update();break;case Ge.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(o),this.update();break;case Ge.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(o),this.update();break;default:this.state=Ge.NONE}}function eA(o){this.enabled!==!1&&o.preventDefault()}function nA(o){o.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function iA(o){o.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const N_="";async function L_(o){const e=await fetch(`${N_}${o}`);if(!e.ok)throw new Error(`Request failed: ${e.status}`);return e.json()}async function O_(o,e){const i=await fetch(`${N_}${o}`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)}),r=await i.json();if(!i.ok)throw new Error(r.error||`Request failed: ${i.status}`);return r}function aA(o="rift-sawn-white-oak"){const e=document.createElement("canvas");e.width=1024,e.height=1024;const i=e.getContext("2d");i.fillStyle=o==="hard-maple"?"#d9b382":"#c9b58f",i.fillRect(0,0,e.width,e.height);let r=o==="hard-maple"?719:1937;const u=()=>(r=(r*9301+49297)%233280,r/233280);for(let h=0;h<130;h++){const d=u()*e.width,g=(u()-.5)*(o==="hard-maple"?16:34);i.beginPath(),i.moveTo(d,-20),i.bezierCurveTo(d+g*.1,250,d+g,720,d+g*.25,1044),i.strokeStyle=u()>.5?`rgba(82,58,34,${.035+u()*.1})`:`rgba(255,244,210,${.06+u()*.12})`,i.lineWidth=o==="hard-maple"?.8+u()*3:1.2+u()*5,i.stroke()}const f=new Ux(e);return f.wrapS=mo,f.wrapT=mo,f.colorSpace=qn,f.anisotropy=8,f}const dh={};function P_(o){return dh[o]||(dh[o]=aA(o)),dh[o]}function sA(o){const e=o.name.match(/(?:Base|Upper)_Cabinet_(\d+)/i)||o.name.match(/(?:Base|Upper)_Faceframe_(\d+)/i)||o.name.match(/(?:Base|Upper)_Door_(\d+)/i)||o.name.match(/Slide_Mount_(\d+)/i)||o.name.match(/Drawer_(?:Front|Box)_(\d+)/i);if(!e)return null;const i=Number(e[1]);return o.name.match(/^Drawer_/i)?Math.ceil(i/3):i}function rA(o){const e=sA(o),i=o.name.toLowerCase(),r=(o.type||"").toLowerCase();let u="Cabinets",f=e?`Cabinet ${String(e).padStart(2,"0")}`:"Other",h=o.type||"Other";return i.includes("upper")?f=e?`Upper Cabinet ${String(e).padStart(2,"0")}`:"Upper Cabinets":i.includes("base")?f=e?`Base Cabinet ${String(e).padStart(2,"0")}`:"Base Cabinets":r==="countertop"?(u="Room",f="Countertop"):r==="toe kick"||r==="seam panel"?(u="Room",f="Toe Kicks"):(r==="wall"||r==="floor")&&(u="Room",f="Room References"),r==="drawer front"||r==="drawer box"||i.includes("drawer")?h="Drawers":r==="faceframe"?h="Faceframe":r==="back panel"?h="Back Panels":r==="brace"||r==="slide mount"?h="Braces":r==="cabinet carcass"?h="Carcass":r==="door"&&(h="Doors"),{root:u,cabinet:f,category:h}}function oA(o){const e={};for(const i of o){const r=rA(i);e[r.root]||={},e[r.root][r.cabinet]||={},e[r.root][r.cabinet][r.category]||=[],e[r.root][r.cabinet][r.category].push(i)}return e}function z_({hidden:o}){return o?Lt.jsxs("svg",{viewBox:"0 0 24 12","aria-hidden":"true",children:[Lt.jsx("path",{d:"M2 6 Q12 1 22 6 Q12 11 2 6"}),Lt.jsx("path",{d:"M4 9l-1 2M8 10l-.5 2M12 11v2M16 10l.5 2M20 9l1 2"})]}):Lt.jsxs("svg",{viewBox:"0 0 24 16","aria-hidden":"true",children:[Lt.jsx("path",{d:"M2 8 Q12 0 22 8 Q12 16 2 8"}),Lt.jsx("circle",{cx:"12",cy:"8",r:"3"})]})}function lA({parts:o,hiddenIds:e,selectedId:i,onSelect:r,onReady:u}){const f=ln.useRef(null),h=ln.useRef({scene:null,camera:null,renderer:null,controls:null,meshes:new Map,fit:null});return ln.useEffect(()=>{const d=f.current,g=new Rx;g.background=new Re("#faf7f2");const p=new eh(-100,100,100,-100,.1,1e4);p.position.set(220,170,220);const v=new Xb({antialias:!0});v.setPixelRatio(Math.min(window.devicePixelRatio,2)),v.setSize(d.clientWidth,d.clientHeight),v.outputColorSpace=qn,d.appendChild(v.domElement);const m=new Yb(p,v.domElement);m.enableDamping=!0,m.dampingFactor=.08,m.target.set(0,25,0),g.add(new Ox(16777215,6245173,2.2));const y=new Ix(16777215,2.3);y.position.set(180,260,180),g.add(y),h.current={scene:g,camera:p,renderer:v,controls:m,meshes:new Map};const M=()=>{p.updateProjectionMatrix(),v.setSize(d.clientWidth,d.clientHeight),h.current.fit?.()},A=new ResizeObserver(M);A.observe(d);const C=()=>{const L=new ur;for(const rt of h.current.meshes.values())L.expandByObject(rt);if(L.isEmpty())return;const P=L.getCenter(new tt),X=L.getSize(new tt).length()/2,F=new tt(1,.72,-1).normalize(),I=X*4;m.target.copy(P),p.position.copy(P).add(F.multiplyScalar(I)),p.lookAt(P),p.updateMatrixWorld(!0);const q=new tt(1,0,0).applyQuaternion(p.quaternion),w=new tt(0,1,0).applyQuaternion(p.quaternion),R=[new tt(L.min.x,L.min.y,L.min.z),new tt(L.min.x,L.min.y,L.max.z),new tt(L.min.x,L.max.y,L.min.z),new tt(L.min.x,L.max.y,L.max.z),new tt(L.max.x,L.min.y,L.min.z),new tt(L.max.x,L.min.y,L.max.z),new tt(L.max.x,L.max.y,L.min.z),new tt(L.max.x,L.max.y,L.max.z)];let O=0,Z=0;for(const rt of R){const V=rt.sub(P);O=Math.max(O,Math.abs(V.dot(q))),Z=Math.max(Z,Math.abs(V.dot(w)))}const it=d.clientWidth/d.clientHeight,ct=Math.max(Z*2,O*2/it)*1.15;p.left=-ct*it/2,p.right=ct*it/2,p.top=ct/2,p.bottom=-ct/2,p.zoom=1,p.near=Math.max(.1,I/1e3),p.far=Math.max(1e4,I*20),p.updateProjectionMatrix(),m.update()};let x;const S=()=>{m.update(),v.render(g,p),x=requestAnimationFrame(S)};return S(),h.current.fit=C,u?.({fit:C,zoom:L=>{if(p.isOrthographicCamera){p.zoom=gm.clamp(p.zoom/L,.25,4),p.updateProjectionMatrix(),m.update();return}const P=p.position.clone().sub(m.target);P.multiplyScalar(L),p.position.copy(m.target).add(P),m.update()}}),()=>{cancelAnimationFrame(x),A.disconnect(),m.dispose(),v.dispose(),d.removeChild(v.domElement)}},[]),ln.useEffect(()=>{const{scene:d,meshes:g}=h.current;if(d){for(const[p,v]of g)d.remove(v),v.geometry.dispose(),v.material.dispose();g.clear();for(const p of o){const v=new Sr(p.width,p.height,p.length),m=p.texture==="rift-sawn-white-oak"?P_("rift-sawn-white-oak"):p.texture==="hard-maple"?P_("hard-maple"):null,y=m?new qm({map:m,color:p.color||"#ffffff",roughness:.78}):new qm({color:p.color||"#e6cfa8",roughness:.82}),M=new Fi(v,y);M.position.set(p.x+p.width/2,p.y+p.height/2,p.z+p.length/2),M.userData.partId=p.id,M.visible=!e.has(p.id),d.add(M),g.set(p.id,M)}h.current.fit?.()}},[o,e]),ln.useEffect(()=>{const{meshes:d}=h.current;for(const[g,p]of d)p.material.emissive?.set(g===i?"#8f5424":"#000000"),p.material.emissiveIntensity=g===i?.18:0},[i]),ln.useEffect(()=>{const d=f.current,g=h.current.renderer;if(!d||!g)return;const p=v=>{const m=d.getBoundingClientRect(),y=new ce((v.clientX-m.left)/m.width*2-1,-((v.clientY-m.top)/m.height)*2+1),M=new Fx;M.setFromCamera(y,h.current.camera);const A=M.intersectObjects(Array.from(h.current.meshes.values()).filter(C=>C.visible));A[0]&&r(A[0].object.userData.partId)};return g.domElement.addEventListener("click",p),()=>g.domElement.removeEventListener("click",p)},[r]),Lt.jsx("div",{className:"three-viewport",ref:f})}function uA({part:o,onChange:e,onApply:i,onDelete:r}){const[u,f]=ln.useState(!0);return o?Lt.jsxs("details",{className:"inspector-section",open:u,onToggle:h=>f(h.currentTarget.open),children:[Lt.jsx("summary",{children:"Part Details"}),Lt.jsxs("div",{className:"inspector-section-content",children:[Lt.jsxs("label",{children:["Part Name",Lt.jsx("input",{value:o.name,onChange:h=>e("name",h.target.value)})]}),Lt.jsx("div",{className:"inspector-grid",children:["width","length","height","x","y","z"].map(h=>Lt.jsxs("label",{children:[h==="length"?"Depth / L (in)":`${h.toUpperCase()} (in)`,Lt.jsx("input",{type:"number",step:"0.125",value:o[h],onChange:d=>e(h,Number(d.target.value))})]},h))}),Lt.jsxs("label",{children:["Material",Lt.jsxs("select",{value:o.material||"Birch Plywood",onChange:h=>e("material",h.target.value),children:[Lt.jsx("option",{children:"Birch Plywood"}),Lt.jsx("option",{children:"Hard Maple"}),Lt.jsx("option",{children:"Poplar"}),Lt.jsx("option",{children:"White Oak"}),Lt.jsx("option",{children:"Rift-Sawn White Oak"})]})]}),Lt.jsxs("label",{children:["Notes",Lt.jsx("textarea",{rows:2,value:o.notes||"",onChange:h=>e("notes",h.target.value)})]}),Lt.jsxs("div",{className:"inspector-actions",children:[Lt.jsx("button",{className:"btn primary",onClick:i,children:"Apply Changes"}),Lt.jsx("button",{className:"btn",onClick:r,children:"Delete"})]})]})]}):null}function cA(){const[o,e]=ln.useState(null),[i,r]=ln.useState([]),[u,f]=ln.useState(null),[h,d]=ln.useState(()=>new Set),[g,p]=ln.useState(()=>new Set),[v,m]=ln.useState(""),[y,M]=ln.useState(!1),[A,C]=ln.useState(null),[x,S]=ln.useState(null),L=ln.useMemo(()=>oA(i),[i]);ln.useEffect(()=>{const O=new URLSearchParams(window.location.search);(async()=>{try{const it=await L_("/api/projects"),ct=O.get("job")||it.projects?.[0]?.slug;if(!ct)throw new Error("No projects found.");const rt=await L_(`/api/projects/${encodeURIComponent(ct)}`);e(rt.project),r(rt.model?.parts||[]),f(rt.model?.parts?.[0]?.id||null)}catch(it){m(it.message)}})()},[]),ln.useEffect(()=>{const O=i.find(Z=>Z.id===u);S(O?{...O}:null)},[u,i]),ln.useEffect(()=>{const O=[];for(const[Z,it]of Object.entries(L))for(const[ct,rt]of Object.entries(it))for(const V of Object.keys(rt))O.push(`category:${Z}:${ct}:${V}`);p(Z=>new Set([...Z,...O]))},[L]);const P=i.find(O=>O.id===u),D=(O,Z)=>S(it=>({...it,[O]:Z})),X=()=>{r(O=>O.map(Z=>Z.id===x.id?{...x,texture:x.material==="Hard Maple"?"hard-maple":x.material==="Rift-Sawn White Oak"?"rift-sawn-white-oak":""}:Z)),M(!0)},F=async()=>{try{const O=await O_(`/api/projects/${o.slug}/model`,{model:{schemaVersion:1,assemblies:[],parts:i,dimensions:[]}});r(O.model?.parts||i),M(!1),m("3D model saved.")}catch(O){m(O.message)}},I=async()=>{if(!(y&&!window.confirm("Generate from 2D and discard your unsaved 3D edits?")))try{const O=await O_(`/api/projects/${o.slug}/generate-3d`,{defaultDepthIn:24});r(O.model?.parts||[]),f(O.model?.parts?.[0]?.id||null),M(!1),m(`Generated ${O.model?.parts?.length||0} 3D part(s).`)}catch(O){m(O.message)}},q=O=>d(Z=>{const it=new Set(Z);return it.has(O)?it.delete(O):it.add(O),it}),w=O=>p(Z=>{const it=new Set(Z);return it.has(O)?it.delete(O):it.add(O),it}),R=(O,Z,it,ct,rt=!0)=>{const V=g.has(ct),ut=Z.every(k=>h.has(k.id));return Lt.jsxs("div",{className:`tree-folder level-${it}`,children:[Lt.jsxs("div",{className:"tree-folder-header",children:[Lt.jsx("button",{className:"icon-button",onClick:()=>w(ct),"aria-label":V?"Expand":"Collapse",children:V?"▶":"▼"}),Lt.jsx("button",{className:"visibility-button",onClick:()=>d(k=>{const gt=new Set(k);return Z.forEach(vt=>ut?gt.delete(vt.id):gt.add(vt.id)),gt}),"aria-label":ut?"Show folder":"Hide folder",children:Lt.jsx(z_,{hidden:ut})}),Lt.jsx("span",{className:"folder-icon",children:"▰"}),Lt.jsx("strong",{children:O}),Lt.jsxs("span",{className:"tree-count",children:[Z.filter(k=>!h.has(k.id)).length,"/",Z.length]})]}),!V&&rt&&Z.map(k=>Lt.jsxs("div",{className:`tree-part ${k.id===u?"active":""}`,children:[Lt.jsx("button",{className:"visibility-button",onClick:()=>q(k.id),"aria-label":h.has(k.id)?"Show part":"Hide part",children:Lt.jsx(z_,{hidden:h.has(k.id)})}),Lt.jsx("button",{className:"part-select",onClick:()=>f(k.id),children:k.name})]},k.id))]},ct)};return Lt.jsxs("div",{className:"app-shell",children:[Lt.jsxs("header",{className:"topbar",children:[Lt.jsx("div",{className:"brand",children:"SketchUp Shop Documents — 3D Model View"}),Lt.jsx("div",{className:"meta",children:o?`Job: ${o.slug} | Units: ${o.units}`:"Loading job..."})]}),Lt.jsxs("div",{className:"main-layout",children:[Lt.jsxs("nav",{className:"sidebar",children:[Lt.jsx("h3",{children:"Workspace"}),Lt.jsxs("ul",{className:"nav-list",children:[Lt.jsx("li",{children:Lt.jsx("a",{href:"index.html",children:"1. Project Hub"})}),Lt.jsx("li",{children:Lt.jsx("a",{href:o?`sketch.html?job=${encodeURIComponent(o.slug)}`:"sketch.html",children:"2. 2D Sketch"})}),Lt.jsx("li",{children:Lt.jsx("a",{className:"active",href:"model3d.html",children:"3. 3D Model View"})})]})]}),Lt.jsxs("main",{className:"content",children:[Lt.jsxs("div",{className:"page-header",children:[Lt.jsxs("div",{children:[Lt.jsx("h1",{children:o?`3D Model — ${o.name}`:"3D Model View"}),Lt.jsx("p",{children:"Rotate, zoom, and inspect each cabinet part."})]}),Lt.jsxs("div",{className:"header-actions",children:[Lt.jsx("button",{className:"btn",onClick:I,children:"Generate from 2D"}),Lt.jsx("button",{className:"btn primary",onClick:F,children:"Save 3D Model"})]})]}),v&&Lt.jsx("div",{className:"notice",children:v}),Lt.jsxs("div",{className:"three-layout",children:[Lt.jsxs("div",{className:"three-stage",children:[Lt.jsx(lA,{parts:i,hiddenIds:h,selectedId:u,onSelect:f,onReady:C}),Lt.jsxs("div",{className:"three-toolbar",children:[Lt.jsx("button",{className:"btn",onClick:()=>A?.fit(),children:"Fit to View"}),Lt.jsx("button",{className:"btn",onClick:()=>A?.zoom(.82),children:"Zoom In"}),Lt.jsx("button",{className:"btn",onClick:()=>A?.zoom(1.22),children:"Zoom Out"})]})]}),Lt.jsxs("aside",{className:"panel",children:[Lt.jsx("h2",{children:"Cabinet Parts"}),Lt.jsx("div",{className:"part-tree",children:Object.entries(L).map(([O,Z])=>{const it=Object.values(Z).flatMap(rt=>Object.values(rt).flat()),ct=`root:${O}`;return Lt.jsxs("div",{className:"tree-root",children:[R(O,it,0,ct,!1),!g.has(ct)&&Object.entries(Z).map(([rt,V])=>{const ut=Object.values(V).flat(),k=`cabinet:${O}:${rt}`;return Lt.jsxs("div",{className:"tree-cabinet",children:[R(rt,ut,1,k,!1),!g.has(k)&&Object.entries(V).map(([gt,vt])=>R(gt,vt,2,`category:${O}:${rt}:${gt}`))]},rt)})]},O)})}),P&&Lt.jsx(uA,{part:x||P,onChange:D,onApply:X,onDelete:()=>{r(O=>O.filter(Z=>Z.id!==u)),f(null),M(!0)}})]})]})]})]})]})}QS.createRoot(document.getElementById("model3d-root")).render(Lt.jsx(cA,{}))})();
